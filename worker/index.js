/**
 * Booking API for umangsaija.in, running on the same Cloudflare Worker that serves the site.
 *
 *   GET  /api/slots?from=<ISO>&to=<ISO>   open 30-minute starts as UTC ISO strings
 *   POST /api/book  { start, name, email, notes, tz }
 *   GET  /api/love?note=<slug>&v=<id>     { count, loved } for a field note
 *   POST /api/love  { note, on, v }       love or un-love it; one heart per visitor per note
 *
 *   POST /api/call  { id, op, start }     the change page: op is get, move or cancel
 *   /for/<name>, /api/premiere              "A premiere for one person" (worker/premiere.js)
 *   POST /api/paper { url }                 "Your website, in paper" (worker/paper.js)
 *   POST /api/look, /probe, /walk           "Let me look at your store" (worker/look.js)
 *
 * Bookings go straight into Umang's Google Calendar through his own script (worker/google.js, google/Code.gs), which also
 * sends the one email in the site's design. Until its two secrets are set, Cal.com does the job as before.
 * Everything else is passed to the static site (ASSETS).
 */
import * as google from './google.js';
import { allow, look, probe, walkHere, walkRoute } from './look.js';
import * as premiere from './premiere.js';
import * as paper from './paper.js';

const CAL_DEFAULT = 'https://api.cal.com/v2';
const calBase = (env) => env.CAL_BASE || CAL_DEFAULT; // CAL_BASE is only ever set in local tests
const SLOTS_VERSION = '2024-09-04';
const BOOKINGS_VERSION = '2024-08-13';
const DAY = 86400000;
const MAX_DAYS = 62;
const EMAIL = /^[^\s@,;:<>()"[\]\\]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });

// Browsers still report a few old names for the same zone (Chrome says Asia/Calcutta); use the current ones
const ZONE_ALIAS = { 'Asia/Calcutta': 'Asia/Kolkata', 'Asia/Katmandu': 'Asia/Kathmandu', 'Asia/Saigon': 'Asia/Ho_Chi_Minh', 'Asia/Rangoon': 'Asia/Yangon', 'Europe/Kiev': 'Europe/Kyiv', 'America/Buenos_Aires': 'America/Argentina/Buenos_Aires' };
const validZone = (tz) => { try { new Intl.DateTimeFormat('en', { timeZone: tz }); return true; } catch { return false; } };
const isoDay = (ms) => new Date(ms).toISOString().slice(0, 10);

/** Same-site requests only: stops other websites from using this endpoint through a visitor's browser. */
const sameSite = (request) => {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return false;
  const origin = request.headers.get('origin');
  return !origin || origin === new URL(request.url).origin;
};

const calHeaders = (env, version) => ({ authorization: `Bearer ${env.CAL_API_KEY}`, 'cal-api-version': version, 'content-type': 'application/json' });

/** Cal.com answers per day: { "2026-10-08": [{ start: "2026-10-08T10:00:00.000+05:30" }] }. Flatten to UTC ISO starts. */
const flatten = (data) => Object.values(data || {}).flat().map((s) => (typeof s === 'string' ? s : s.start)).filter(Boolean).map((s) => new Date(s).toISOString());

async function slots(url, env, ctx) {
  const from = Date.parse(url.searchParams.get('from') || '');
  const to = Date.parse(url.searchParams.get('to') || '');
  if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) return json({ error: 'bad_range' }, 400);
  const start = Math.max(from, Date.now()); // never ask about the past
  const end = Math.min(to, Date.now() + MAX_DAYS * DAY);
  if (end <= start) return json({ slots: [] });

  // Ask Cal.com in two-week pieces and keep each answer for 15 seconds, so a busy page cannot use up the API limit
  const out = new Set();
  for (let a = Math.floor(start / DAY) * DAY; a < end; a += 14 * DAY) {
    const b = Math.min(a + 14 * DAY, Math.ceil(end / DAY) * DAY);
    const q = new URLSearchParams({ username: env.CAL_USERNAME, eventTypeSlug: env.CAL_EVENT_SLUG, start: isoDay(a), end: isoDay(b), timeZone: 'UTC' });
    const key = new Request(`https://cache.internal/cal-slots?${q}`);
    let res = typeof caches !== 'undefined' ? await caches.default.match(key) : undefined;
    if (!res) {
      const r = await fetch(`${calBase(env)}/slots?${q}`, { headers: calHeaders(env, SLOTS_VERSION) });
      if (!r.ok) return json({ error: 'upstream', status: r.status }, 502);
      res = new Response(await r.text(), { headers: { 'cache-control': 'max-age=15', 'content-type': 'application/json' } });
      if (typeof caches !== 'undefined') ctx?.waitUntil(caches.default.put(key, res.clone()));
    }
    flatten((await res.json()).data).forEach((s) => out.add(s));
  }
  const now = Date.now();
  return json({ slots: [...out].filter((s) => Date.parse(s) >= now && Date.parse(s) <= end).sort() });
}

// Slow down bots: a few bookings per visitor in ten minutes. Per Worker instance, so it is a speed bump, not a wall.
const seen = new Map();
const throttled = (ip, most = 4) => {
  const now = Date.now(); const hits = (seen.get(ip) || []).filter((t) => now - t < 600000);
  hits.push(now); seen.set(ip, hits);
  if (seen.size > 500) seen.clear();
  return hits.length > most;
};

async function book(request, env) {
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const name = String(b.name || '').trim(); const email = String(b.email || '').trim(); const notes = String(b.notes || '').trim();
  const start = Date.parse(b.start || ''); const tz0 = String(b.tz || ''); const tz = ZONE_ALIAS[tz0] || tz0;
  if (!name || name.length > 80) return json({ error: 'bad_name' }, 400);
  if (!EMAIL.test(email) || email.length > 120) return json({ error: 'bad_email' }, 400);
  if (notes.length > 500) return json({ error: 'bad_notes' }, 400);
  if (!Number.isFinite(start) || start < Date.now() || start > Date.now() + MAX_DAYS * DAY) return json({ error: 'bad_start' }, 400);
  if (!validZone(tz)) return json({ error: 'bad_tz' }, 400);
  if (throttled(request.headers.get('cf-connecting-ip') || 'unknown')) return json({ error: 'slow_down' }, 429);
  if (google.usesGoogle(env)) return google.book({ name, email, notes, start, tz }, env, json);

  const body = {
    start: new Date(start).toISOString(),
    attendee: { name, email, timeZone: tz, language: 'en' },
    eventTypeSlug: env.CAL_EVENT_SLUG,
    username: env.CAL_USERNAME,
    ...(notes ? { bookingFieldsResponses: { notes } } : {}),
    metadata: { source: 'umangsaija.in' },
  };
  const r = await fetch(`${calBase(env)}/bookings`, { method: 'POST', headers: calHeaders(env, BOOKINGS_VERSION), body: JSON.stringify(body) });
  const text = await r.text();
  if (r.ok) return json({ ok: true });
  // Someone else got the time first (Cal.com words this a few ways)
  if (r.status === 409 || /already|not available|no_available|unavailable|booked/i.test(text)) return json({ error: 'taken' }, 409);
  return json({ error: 'upstream', status: r.status }, 502);
}

// ───────── Love reacts on the field notes ─────────
// One Durable Object per note holds its count and the hashed visitors who loved it. A visitor is the random id their
// browser keeps for this site (v), or, without one, their IP and user agent; either way it is stored only as a salted
// SHA-256 with the note, so the store never holds an IP or anything readable. The browser id matters: phones change IP
// as they move between networks, and an IP alone would count them twice.
export const NOTES = ['where-did-the-cent-go', 'testing-ai-agents'];
const loveHits = new Map();
const loveThrottled = (ip) => {
  const now = Date.now(); const hits = (loveHits.get(ip) || []).filter((t) => now - t < 600000);
  hits.push(now); loveHits.set(ip, hits);
  if (loveHits.size > 2000) loveHits.clear();
  return hits.length > 40;
};
const VISITOR = /^[A-Za-z0-9_-]{16,64}$/;
async function visitorId(request, note, env, v) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const ua = request.headers.get('user-agent') || '';
  const who = VISITOR.test(v || '') ? `v:${v}` : `ip:${ip}|${ua}`;
  const bytes = new TextEncoder().encode(`${env.LOVE_SALT || 'umangsaija.in field notes'}|${note}|${who}`);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
async function love(request, env, url) {
  if (!env.LOVES) return json({ error: 'not_configured' }, 503);
  let note = url.searchParams.get('note');
  let v = url.searchParams.get('v');
  let on;
  if (request.method === 'POST') {
    let b;
    try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
    note = b.note;
    on = b.on;
    v = b.v;
    if (typeof on !== 'boolean') return json({ error: 'bad_on' }, 400);
    if (loveThrottled(request.headers.get('cf-connecting-ip') || 'unknown')) return json({ error: 'slow_down' }, 429);
  }
  if (!NOTES.includes(note)) return json({ error: 'bad_note' }, 400);
  const who = await visitorId(request, note, env, v);
  // "v2:" names a fresh object per note: the first ones only ever held two launch-day test hearts, counted by IP
  const stub = env.LOVES.get(env.LOVES.idFromName(`v2:${note}`));
  const r = await stub.fetch('https://love.internal/', { method: 'POST', body: JSON.stringify({ op: on === undefined ? 'read' : 'set', who, on }) });
  return json(await r.json());
}

/** The Durable Object behind one note's hearts. Its storage is transactional, so concurrent loves never lose a count. */
export class Loves {
  constructor(state, env) { this.env = env; this.storage = state.storage; this.box = new Map(); }
  async fetch(request) {
    if (new URL(request.url).pathname.startsWith('/pm/')) return premiere.store(request, this.storage, this.box);
    const m = await request.json(), { op, who, on } = m;
    if (op === 'photo') return premiere.photoHere(m, this.env);
    if (op === 'paper') return paper.here(m, this.env);
    if (op === 'walk') return walkHere(m.url, this.env);
    if (op === 'allow') return new Response(JSON.stringify({ ok: await allow(this.box, this.storage, m) }), { headers: { 'content-type': 'application/json' } });
    const key = `v:${who}`;
    let count = (await this.storage.get('count')) || 0;
    let loved = Boolean(await this.storage.get(key));
    if (op === 'set' && on !== loved) {
      loved = on;
      count = Math.max(0, count + (on ? 1 : -1));
      if (on) await this.storage.put(key, 1); else await this.storage.delete(key);
      await this.storage.put('count', count);
    }
    return new Response(JSON.stringify({ count, loved }), { headers: { 'content-type': 'application/json' } });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    if (pathname.startsWith('/for/')) { try { return await premiere.page(request, env); } catch (e) { console.error('for', e?.message); return new Response('Something went wrong. Please open the link again in a minute.', { status: 500 }); } }
    if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (pathname === '/api/premiere' || pathname.startsWith('/api/premiere/')) {
      if (request.method !== 'GET' && !sameSite(request)) return json({ error: 'forbidden' }, 403);
      try { return await premiere.api(request, env); } catch (e) { console.error('premiere', e?.message); return json({ error: 'server' }, 500); }
    }
    if (pathname === '/api/love') {
      if (!sameSite(request)) return json({ error: 'forbidden' }, 403);
      if (request.method !== 'GET' && request.method !== 'POST') return json({ error: 'not_found' }, 404);
      try { return await love(request, env, url); } catch { return json({ error: 'server' }, 500); }
    }
    if (pathname === '/api/look' || pathname === '/api/probe' || pathname === '/api/walk') {
      if (!sameSite(request)) return json({ error: 'forbidden' }, 403);
      if (request.method !== 'POST') return json({ error: 'not_found' }, 404);
      try { return await ({ '/api/look': look, '/api/probe': probe, '/api/walk': walkRoute })[pathname](request, env, json); } catch (e) { console.error('look', e?.message); return json({ error: 'server' }, 500); }
    }
    if (pathname === '/api/paper') {
      if (!sameSite(request)) return json({ error: 'forbidden' }, 403);
      if (request.method !== 'POST') return json({ error: 'not_found' }, 404);
      try { return await paper.route(request, env, ctx, json); } catch (e) { console.error('paper', e?.message); return json({ error: 'server' }, 500); }
    }
    const own = google.usesGoogle(env);
    if (!own && !env.CAL_API_KEY) return json({ error: 'not_configured' }, 503);
    if (!sameSite(request)) return json({ error: 'forbidden' }, 403);
    try {
      if (own && pathname === '/api/slots' && request.method === 'GET') return await google.slots(url, env, ctx, json);
      if (own && pathname === '/api/call' && request.method === 'POST') {
        let b; try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
        if (throttled(`call ${request.headers.get('cf-connecting-ip') || 'unknown'}`, 20)) return json({ error: 'slow_down' }, 429);
        return await google.call(b || {}, env, json);
      }
      if (pathname === '/api/slots' && request.method === 'GET') return await slots(new URL(request.url), env, ctx);
      if (pathname === '/api/book' && request.method === 'POST') return await book(request, env);
      return json({ error: 'not_found' }, 404);
    } catch (e) {
      console.error('booking', e?.message);
      return json({ error: 'server' }, 500);
    }
  },
};
