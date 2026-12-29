/**
 * Booking straight into Umang's Google Calendar, through his own script (google/Code.gs). No booking company in between.
 * On when both secrets are set: GOOGLE_SCRIPT_URL and GOOGLE_SCRIPT_KEY. The hours people can book are HOURS in wrangler.jsonc.
 */
import { changeUrl, guestMail, hostMail } from './email.js';

const MIN = 60000, DAY = 86400000;
export const usesGoogle = (env) => Boolean(env.GOOGLE_SCRIPT_URL && env.GOOGLE_SCRIPT_KEY);

const DEFAULTS = { days: [1, 2, 3, 4, 5], from: '09:00', to: '17:00', minutes: 30, notice_hours: 2, ahead_days: 28 };
const rules = (env) => ({ ...DEFAULTS, ...(env.HOURS || {}) });
const IST = 330 * MIN; // India has one time zone and no summer time
const mins = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

/** Every start the hours allow, before looking at the calendar. */
export function starts(env, now = Date.now()) {
  const r = rules(env), out = [], first = now + r.notice_hours * 60 * MIN, last = now + r.ahead_days * DAY, today = Math.floor((now + IST) / DAY) * DAY;
  for (let d = today; d - IST <= last; d += DAY) {
    if (!r.days.includes(new Date(d).getUTCDay())) continue;
    for (let m = mins(r.from); m + r.minutes <= mins(r.to); m += r.minutes) { const t = d - IST + m * MIN; if (t >= first && t <= last) out.push(t); }
  }
  return out;
}
export const open = (env, busy, now) => { const len = rules(env).minutes * MIN, b = busy.map(([a, z]) => [Date.parse(a), Date.parse(z)]); return starts(env, now).filter((t) => !b.some(([a, z]) => a < t + len && z > t)); };

/** Asks the script. Google answers through a redirect, which fetch follows. */
async function ask(env, op, body = {}) {
  const r = await fetch(env.GOOGLE_SCRIPT_URL, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...body, op, key: env.GOOGLE_SCRIPT_KEY }), signal: AbortSignal.timeout(28000) });
  let j; try { j = JSON.parse(await r.text()); } catch { throw new Error('script_answer'); }
  if (j.error === 'server' || j.error === 'forbidden' || j.error === 'bad_op') throw new Error(`script_${j.error}`);
  return j;
}

// Google needs a second or two, so the busy times are kept: fresh for a minute, and up to 15 minutes old while a newer
// answer is fetched behind the scenes. A time that was just taken is always caught by the script when booking.
const KEY = 'https://cache.internal/google-busy';
const store = () => (typeof caches !== 'undefined' ? caches.default : null);
async function fresh(env) {
  const now = Date.now(), { busy } = await ask(env, 'busy', { from: new Date(now).toISOString(), to: new Date(now + (rules(env).ahead_days + 1) * DAY).toISOString() });
  if (!Array.isArray(busy)) throw new Error('script_answer');
  await store()?.put(new Request(KEY), new Response(JSON.stringify({ at: now, busy }), { headers: { 'cache-control': 'max-age=900', 'content-type': 'application/json' } }));
  return busy;
}
async function busyTimes(env, ctx) {
  const hit = await store()?.match(new Request(KEY));
  if (!hit) return fresh(env);
  const { at, busy } = await hit.json();
  if (Date.now() - at > MIN) ctx?.waitUntil?.(fresh(env).catch(() => {}));
  return busy;
}
const forget = () => store()?.delete(new Request(KEY));

export async function slots(url, env, ctx, json) {
  const from = Date.parse(url.searchParams.get('from') || ''), to = Date.parse(url.searchParams.get('to') || '');
  if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) return json({ error: 'bad_range' }, 400);
  return json({ slots: open(env, await busyTimes(env, ctx)).filter((t) => t >= from && t <= to).map((t) => new Date(t).toISOString()) });
}

const STATUS = { taken: 409, too_many: 409, not_found: 404, full: 503 };
const answer = async (r, json) => { if (r.ok || r.error === 'taken') await forget(); return r.ok ? json({ ok: true }) : json({ error: STATUS[r.error] ? r.error : 'upstream' }, STATUS[r.error] || 502); };

export async function book({ name, email, notes, start, tz }, env, json) {
  if (!starts(env).includes(start)) return json({ error: 'taken' }, 409);
  const id = crypto.randomUUID().replace(/-/g, ''), b = { kind: 'booked', id, name, email, notes, tz, start: new Date(start).toISOString(), end: new Date(start + rules(env).minutes * MIN).toISOString() };
  const send = { id, name, email, tz, start: b.start, end: b.end, change: changeUrl(id), summary: `Call with ${name}`, description: [notes && `They wrote: ${notes}`, `Change or cancel: ${changeUrl(id)}`].filter(Boolean).join('\n\n'), guest: guestMail(b), host: hostMail(b) };
  let r; try { r = await ask(env, 'book', send); } catch (e) { r = await ask(env, 'get', { id }); if (!r.ok) throw e; } // the answer got lost, but the call may be booked
  return answer(r, json);
}

/** The change page: look at a call, move it or cancel it. The long id from the email is the key to it. */
export async function call(b, env, json) {
  const id = String(b.id || ''); if (!/^[0-9a-f]{32}$/.test(id)) return json({ error: 'not_found' }, 404);
  const c = await ask(env, 'get', { id }); if (!c.ok) return json({ error: 'not_found' }, 404);
  const start = Date.parse(c.start), past = !c.cancelled && Date.parse(c.end) < Date.now();
  if (b.op === 'get') return json({ start: Number.isFinite(start) ? new Date(start).toISOString() : null, end: c.end ? new Date(c.end).toISOString() : null, meet: c.cancelled || past ? '' : c.meet, cancelled: Boolean(c.cancelled), past });
  if (c.cancelled) return b.op === 'cancel' ? json({ ok: true }) : json({ error: 'not_found' }, 404);
  if (past) return json({ error: 'past' }, 409);
  const base = { id, name: c.name, email: c.email, tz: c.tz };
  if (b.op === 'cancel') { const m = { ...base, kind: 'cancelled', start: c.start, end: c.end }; return answer(await ask(env, 'cancel', { id, guest: guestMail(m), host: hostMail(m) }), json); }
  if (b.op !== 'move') return json({ error: 'bad_op' }, 400);
  const to = Date.parse(b.start || ''); if (!starts(env).includes(to)) return json({ error: 'taken' }, 409);
  const m = { ...base, kind: 'moved', start: new Date(to).toISOString(), end: new Date(to + rules(env).minutes * MIN).toISOString(), was: c.start };
  return answer(await ask(env, 'move', { id, start: m.start, end: m.end, change: changeUrl(id), guest: guestMail(m), host: hostMail(m) }), json);
}
