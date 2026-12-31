/**
 * "Let me look at your store" (/look/). The visitor gives one address; this opens that public page once, the way any
 * visitor would, and hands its code to the visitor's own browser, which does the checking (src/look/checks.js).
 *
 *   POST /api/look   { url }     the page's code as plain text, with facts about the answer in the x-look header
 *   POST /api/walk   { url }     a real phone-size Chrome walks the store (worker/walk.js); answers line by line as it goes
 *   POST /api/probe  { items }   up to 16 addresses from that page: do they answer, how heavy are they
 *
 * It is not a general-purpose proxy: only same-site requests, only public web addresses, no cookies or logins, HTML only,
 * a size limit, and a small allowance per visitor and per day. It says who it is, and if a site does not want robots it
 * stops there. Nothing about the address or the page is stored.
 */
import { walk } from './walk.js';

const AGENT = 'Mozilla/5.0 (compatible; UmangSaijaLook/1.0; +https://umangsaija.in/look/)';
export const MAX_BYTES = 4 * 1024 * 1024;
const ITEMS = 16, HOPS = 5, OWN = /^(www\.)?umangsaija\.in$/;

/** A public web address, or null. No logins in it, no odd ports, no machine names or bare IPs. */
export function publicUrl(input, base) {
  let s = String(input || '').trim(); if (!s || s.length > 2000 || /\s/.test(s)) return null;
  if (!base && !/^[a-z][a-z0-9+.-]*:/i.test(s)) s = `https://${s}`;
  let u; try { u = new URL(s, base); } catch { return null; }
  if (!/^https?:$/.test(u.protocol) || u.username || u.password || u.port) return null;
  const h = u.hostname.toLowerCase().replace(/\.$/, '');
  if (!/^([a-z0-9_]([a-z0-9_-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(h)) return null; // needs a dot and a real ending, so no IPs
  if (/(^|\.)(localhost|local|internal|intranet|lan|home|corp|test|invalid|example|onion|arpa)$/.test(h)) return null;
  u.hash = ''; return u;
}

/** Follows redirects by hand, so every stop on the way is a public address too. */
async function go(url, env, { method = 'GET', accept, ms = 12000, hops = HOPS, budget } = {}) {
  let u = url; const signal = AbortSignal.timeout(ms), way = [];
  for (let i = 0; ; i++) {
    if (budget && budget.left-- <= 0) throw new Error('budget');
    const own = OWN.test(u.hostname), req = new Request(u, { method, redirect: 'manual', signal, headers: { 'user-agent': AGENT, accept, 'accept-language': 'en' } });
    if (own && u.protocol === 'http:') throw new Error('own'); // read from storage, so it cannot tell what the open door does
    if (own && u.pathname.startsWith('/api/')) return { res: new Response('', { status: 404 }), url: u, way };
    const res = own ? await env.ASSETS.fetch(req) : await fetch(req), to = res.headers.get('location');
    if (res.status < 300 || res.status > 399 || !to) return { res, url: u, way };
    if (hops === 0) return { res, url: u, way, to: publicUrl(to, u)?.href || '' };
    if (i >= hops) throw new Error('loop');
    const n = publicUrl(to, u); if (!n) throw new Error('bad_url'); res.body?.cancel().catch(() => {}); way.push({ s: res.status, to: n.href }); u = n;
  }
}
const failed = (e) => (e?.name === 'TimeoutError' || e?.name === 'AbortError' ? 'timeout' : ['loop', 'bad_url'].includes(e?.message) ? e.message : 'no_answer');

const who = async (request, env) => { const ip = request.headers.get('cf-connecting-ip') || 'unknown', b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${env.LOVE_SALT || 'umangsaija.in look'}|${ip}`)); return [...new Uint8Array(b)].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join(''); };
/** The allowance is kept by one Durable Object: 12 looks an hour for each visitor, 1,500 a day for everyone, 6 probes for each look. */
export async function allowed(request, env, take) {
  if (!env.LOVES) return true;
  const r = await env.LOVES.get(env.LOVES.idFromName('look:allowance')).fetch('https://look.internal/', { method: 'POST', body: JSON.stringify({ op: 'allow', take, who: await who(request, env) }) });
  return (await r.json()).ok;
}

export async function look(request, env, json) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const url = publicUrl(b?.url); if (!url) return json({ error: 'bad_url' }, 400);
  if (!(await allowed(request, env, 'look'))) return json({ error: 'slow_down' }, 429);
  const t0 = Date.now(); let r;
  try { r = await go(url, env, { accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.5' }); } catch (e) { return json({ error: failed(e) }, 200); }
  const { res } = r, ms = Date.now() - t0, s = res.status, h = res.headers, end = (error) => { res.body?.cancel().catch(() => {}); return json({ error, status: s, url: r.url.href }); };
  if (h.get('cf-mitigated') === 'challenge' || [403, 405, 406, 429, 430].includes(s)) return end('blocked');
  if (s === 401) return end('locked');
  if (s === 530 || s === 523) return end('no_answer');
  if (s === 404 || s === 410) return end('gone');
  if (s >= 500) return end('down');
  if (s !== 200) return end('blocked');
  const type = h.get('content-type') || ''; if (!/html/i.test(type)) return end('not_html');
  let n = 0; const cut = new TransformStream({ transform(c, k) { n += c.byteLength; if (n > MAX_BYTES) k.terminate(); else k.enqueue(c); } });
  const facts = { url: r.url.href, ms, type, way: r.way, robots: h.get('x-robots-tag') || '', by: h.get('x-shopid') || /shopify/i.test(h.get('powered-by') || h.get('server-timing') || '') ? 'shopify' : '' };
  return new Response(res.body.pipeThrough(cut), { headers: { 'content-type': 'text/plain; charset=x-user-defined', 'x-content-type-options': 'nosniff', 'content-security-policy': "sandbox; default-src 'none'", 'cross-origin-resource-policy': 'same-origin', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-look': encodeURIComponent(JSON.stringify(facts)) } });
}

/** One address. A bad answer is asked for a second time in full, because some servers only stumble over the short question. */
async function one(it, env, budget) {
  const u = publicUrl(it?.u); if (!u) return { s: 0 };
  const kind = String(it.k || 'link'), accept = kind === 'img' ? 'image/avif,image/webp,image/*;q=0.9,*/*;q=0.5' : 'text/html,*/*;q=0.8', opt = { accept, ms: 8000, budget };
  const t0 = Date.now(), pack = (r) => ({ s: r.res.status, ms: Date.now() - t0, len: +(r.res.headers.get('content-length') || 0), type: (r.res.headers.get('content-type') || '').split(';')[0], end: r.url.href, to: r.to, wall: r.res.headers.get('cf-mitigated') === 'challenge' || undefined });
  try {
    if (kind === 'text') { const r = await go(u, env, opt), p = pack(r); if (r.res.ok && /text\/plain/.test(p.type)) p.text = (await r.res.text()).slice(0, 6000); else r.res.body?.cancel().catch(() => {}); return p; }
    if (kind === 'hop') { const r = await go(u, env, { ...opt, hops: 0 }); r.res.body?.cancel().catch(() => {}); return pack(r); }
    if (kind === 'time') { const r = await go(u, env, { ...opt, ms: 12000 }); r.res.body?.cancel().catch(() => {}); return pack(r); }
    let r = await go(u, env, { ...opt, method: 'HEAD' });
    if (r.res.status >= 400 || (kind === 'img' && !r.res.headers.get('content-length'))) { r = await go(u, env, opt); r.res.body?.cancel().catch(() => {}); }
    return pack(r);
  } catch (e) { return { s: 0, why: failed(e) }; }
}

export async function probe(request, env, json) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const items = Array.isArray(b?.items) ? b.items.slice(0, ITEMS) : []; if (!items.length) return json({ error: 'bad_items' }, 400);
  if (!(await allowed(request, env, 'probe'))) return json({ error: 'slow_down' }, 429);
  const out = new Array(items.length), budget = { left: 44 }; let i = 0; // the free plan lets one request open 50 addresses
  await Promise.all(Array.from({ length: 6 }, async () => { while (i < items.length) { const k = i++; out[k] = await one(items[k], env, budget); } }));
  return json({ items: out });
}

/** Runs inside the Durable Object. Counts live in memory; only the day's total is written down. */
export async function allow(box, storage, { take, who: w }) {
  const now = Date.now(), v = (box.get(w) || []).filter((x) => now - x.t < 3600000);
  if (take === 'walk') { const l = v.filter((x) => x.w).length, n = v[v.length - 1]; if (!n || n.w || l >= 4) return false; n.w = 1; return true; } // a visitor gets four of these an hour
  if (take === 'paper') { const k = `pp:${w}`, h = (box.get(k) || []).filter((t) => now - t < 3600000), dy = new Date(now).toISOString().slice(0, 10), u = (await storage.get('paper:day')) || {}, m = u.day === dy ? u.n : 0; if (h.length >= 6 || m >= 90) return false; h.push(now); box.set(k, h); await storage.put('paper:day', { day: dy, n: m + 1 }); return true; } // six books an hour for one visitor
  if (take === 'probe') { const l = v[v.length - 1]; if (!l || l.p <= 0) return false; l.p--; return true; }
  const day = new Date(now).toISOString().slice(0, 10), d = (await storage.get('look:day')) || {}, n = d.day === day ? d.n : 0;
  if (v.length >= 12 || n >= 1500) return false;
  v.push({ t: now, p: 6 }); box.set(w, v); if (box.size > 5000) box.clear(); await storage.put('look:day', { day, n: n + 1 }); return true;
}

// ───────── the walk ─────────
/** Hands the address to the Durable Object that owns the browser, and passes its lines straight on. */
export async function walkRoute(request, env, json) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const url = publicUrl(b?.url); if (!url) return json({ error: 'bad_url' }, 400);
  if (!env.BROWSER || !env.LOVES) return json({ error: 'no_browser' }, 503);
  if (!(await allowed(request, env, 'walk'))) return json({ error: 'slow_down' }, 429);
  return env.LOVES.get(env.LOVES.idFromName('look:walk')).fetch('https://look.internal/', { method: 'POST', body: JSON.stringify({ op: 'walk', url: url.href }) });
}
const HOST = 'https://browser.internal/v1/devtools/browser';
let axe = null, last = 0;
/** Runs inside the Durable Object, which may think for longer than a Worker. One browser at a time: the free plan gives ten minutes a day. */
export function walkHere(url, env, job) {
  const { readable, writable } = new TransformStream(), w = writable.getWriter(), enc = new TextEncoder(); let gone = false, ws = null;
  const emit = (o) => { if (!gone) w.write(enc.encode(`${JSON.stringify(o)}\n`)).catch(() => { gone = true; if (!job) try { ws?.close(); } catch {} }); };
  (async () => {
    try {
      const pause = last + 21000 - Date.now(); last = Math.max(Date.now(), last + 21000); if (pause > 45000) { emit({ t: 'end', error: 'busy' }); return; } if (pause > 0) { emit({ t: 'queue', ms: pause }); await new Promise((r) => setTimeout(r, pause)); }
      if (gone && !job) return; if (!job && !axe) axe = await (await env.ASSETS.fetch('https://umangsaija.in/look/axe.js')).text();
      let a, t; for (let i = 0; ; i++) { a = await env.BROWSER.fetch(HOST, { method: 'POST' }); t = await a.text(); const s = +a.headers.get('retry-after') || 21; if (a.status !== 429 || /time limit|exceeded for today/i.test(t) || i > 1 || s > 40 || (gone && !job)) { if (a.status === 429 && !/time limit/i.test(t)) t = `${t} (time limit for today? wait ${s})`; break; } emit({ t: 'queue', ms: s * 1000 }); await new Promise((r) => setTimeout(r, s * 1000)); last = Date.now(); }
      if (a.status !== 200) { emit({ t: 'end', error: /time limit|exceeded for today/i.test(t) ? 'used_up' : a.status === 429 ? 'busy' : 'no_browser', why: t.slice(0, 160) }); return; }
      const id = JSON.parse(t).sessionId, r = await env.BROWSER.fetch(`${HOST}/${id}`, { headers: { Upgrade: 'websocket' } }); ws = r.webSocket; if (!ws) { emit({ t: 'end', error: 'no_browser', why: `connect ${r.status}` }); return; } ws.accept();
      const conn = { send: (d) => ws.send(d) }; ws.addEventListener('message', (e) => conn.onmessage?.(e.data)); ws.addEventListener('close', () => conn.onclose?.());
      const cap = setTimeout(() => { try { ws.close(); } catch {} }, 115000);
      try { await (job ? job(conn, emit) : walk(conn, url, emit, { axe, limit: 95000 })); } finally { clearTimeout(cap); try { ws.send(JSON.stringify({ id: 999999, method: 'Browser.close' })); } catch {} setTimeout(() => { try { ws.close(); } catch {} }, 300); await env.BROWSER.fetch(`${HOST}/${id}`, { method: 'DELETE' }).catch(() => {}); }
    } catch (e) { emit({ t: 'end', error: 'broke', why: String(e?.message || e).slice(0, 200) }); } finally { w.close().catch(() => {}); }
  })();
  return new Response(readable, { headers: { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'content-encoding': 'identity' } });
}
