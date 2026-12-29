// Runs the real Google script (google/Code.gs) against a pretend Calendar and Gmail, through the real Worker.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import worker from './index.js';
import { firstName, guestMail, hostMail } from './email.js';
import { open, starts } from './google.js';

const code = readFileSync(new URL('../google/Code.gs', import.meta.url), 'utf8');
/** A small stand-in for the Google services the script uses. */
export function pretend({ busy = [], mailDown = false } = {}) {
  const g = { events: {}, mails: [], native: [], busy, mailDown, props: {}, log: [] };
  const say = (o) => { if (o?.sendUpdates !== 'none') g.native.push(o?.sendUpdates); };
  const live = () => Object.values(g.events).filter((e) => e.status !== 'cancelled');
  const ctx = {
    console: { log: (m) => g.log.push(m), error: () => {} },
    Utilities: { getUuid: () => crypto.randomUUID(), sleep: () => {}, newBlob: (data, type, name) => ({ data, type, name }), formatDate: (d) => new Date(+d + 198e5).toISOString().slice(0, 10) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => g.props[k] ?? null, setProperty: (k, v) => { g.props[k] = String(v); } }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (t) => ({ t, setMimeType() { return this; } }) },
    Session: { getEffectiveUser: () => ({ getEmail: () => 'saijaumang@gmail.com' }) },
    MailApp: { sendEmail: (m) => { if (g.mailDown) throw new Error('Service invoked too many times for one day: email.'); g.mails.push(m); } },
    Calendar: {
      CalendarList: { list: () => ({ items: [{ id: 'me', primary: true }, { id: 'other', selected: true }] }) },
      Freebusy: { query: (q) => ({ calendars: { me: { busy: live().map((e) => ({ start: e.start.dateTime, end: e.end.dateTime })).concat(g.busy).filter((b) => new Date(b.start) < new Date(q.timeMax) && new Date(b.end) > new Date(q.timeMin)) }, other: { errors: [{ reason: 'x' }] } } }) },
      Events: {
        insert: (e, cal, o) => { if (g.events[e.id]) throw new Error('duplicate'); say(o); return (g.events[e.id] = { ...e, iCalUID: `${e.id}@google.com`, sequence: 0, status: 'confirmed', hangoutLink: 'https://meet.google.com/abc-defg-hij' }); },
        get: (cal, id) => { const e = g.events[id]; if (!e) throw new Error('API call to calendar.events.get failed with error: Not Found'); return e; },
        patch: (p, cal, id, o) => { say(o); return (g.events[id] = { ...g.events[id], ...p, sequence: g.events[id].sequence + 1 }); },
        remove: (cal, id, o) => { say(o); g.events[id].status = 'cancelled'; },
        list: (cal, o) => ({ items: live().filter((e) => `guest=${e.extendedProperties.private.guest}` === o.privateExtendedProperty) }),
      },
    },
  };
  vm.runInNewContext(code, ctx); g.setup = () => ctx.setup(); g.post = (body) => ctx.doPost({ postData: { contents: body } }).t; g.setup(); g.events = {}; g.mails.length = 0;
  return g;
}

const real = globalThis.fetch; test.afterEach(() => { globalThis.fetch = real; });
const run = (opts) => {
  const g = pretend(opts), env = { GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/x/exec', GOOGLE_SCRIPT_KEY: g.props.KEY, ASSETS: { fetch: async () => new Response('asset') } };
  globalThis.fetch = async (u, o) => { assert.equal(u, env.GOOGLE_SCRIPT_URL); return new Response(g.post(o.body)); };
  let n = 0; const ip = Math.random();
  const post = async (path, body) => { const r = await worker.fetch(new Request(`https://umangsaija.in${path}`, { method: 'POST', headers: { 'sec-fetch-site': 'same-origin', 'cf-connecting-ip': `${ip}-${n++}` }, body: JSON.stringify(body) }), env, {}); return [r.status, await r.json()]; };
  const slots = async () => (await (await worker.fetch(new Request(`https://umangsaija.in/api/slots?${new URLSearchParams({ from: new Date().toISOString(), to: new Date(Date.now() + 28 * 864e5).toISOString() })}`, { headers: { 'sec-fetch-site': 'same-origin' } }), env, {})).json()).slots;
  return { g, env, post, slots, times: starts(env) };
};
const guest = (over = {}) => ({ name: 'Priya Shah', email: 'Priya@example.com', notes: 'Checkout <b>worries</b>', tz: 'Asia/Calcutta', ...over });

test('google: offers Monday to Friday, 9:00 to 17:00 in India, and hides busy times', async () => {
  const mon = Date.parse('2027-01-04T00:00:00Z'), all = starts({}, mon).map((t) => new Date(t + 198e5).toISOString().slice(0, 16));
  assert.equal(all[0], '2027-01-04T09:00'); assert.equal(all[15], '2027-01-04T16:30'); assert.equal(all[16], '2027-01-05T09:00');
  assert.ok(all.every((t) => { const d = new Date(`${t}Z`); return d.getUTCDay() > 0 && d.getUTCDay() < 6; }));
  assert.equal(starts({}, mon + 5 * 36e5)[0], mon + 7 * 36e5); // two hours' notice
  const left = open({}, [['2027-01-04T04:15:00Z', '2027-01-04T05:00:00Z']], mon).map((t) => new Date(t).toISOString());
  assert.ok(!left.includes('2027-01-04T04:00:00.000Z') && !left.includes('2027-01-04T04:30:00.000Z') && left.includes('2027-01-04T05:00:00.000Z'));
});

test('google: one booking makes one calendar event and one email to the guest, with everything in it', async () => {
  const { g, post, slots, times } = run(), start = new Date(times[20]).toISOString();
  assert.ok((await slots()).includes(start));
  assert.deepEqual(await post('/api/book', { ...guest(), start }), [200, { ok: true }]);
  const [ev] = Object.values(g.events); assert.equal(Object.keys(g.events).length, 1); assert.equal(ev.start.dateTime, start); assert.deepEqual(g.native, []);
  const toGuest = g.mails.filter((m) => m.to === 'Priya@example.com'), toHim = g.mails.filter((m) => m.to === 'saijaumang@gmail.com');
  assert.equal(toGuest.length, 1); assert.equal(toHim.length, 1); assert.equal(toHim[0].replyTo, 'Priya@example.com');
  const m = toGuest[0]; for (const t of ['Hi Priya, your call is set.', 'https://meet.google.com/abc-defg-hij', `/book/change/?c=${ev.id}`, 'calendar invite is attached']) assert.ok(m.htmlBody.includes(t), t);
  assert.ok(!/\{\{|Checkout/.test(m.htmlBody + m.body + m.attachments[0].data)); assert.ok(toHim[0].htmlBody.includes('Checkout &lt;b&gt;worries&lt;/b&gt;'));
  assert.equal(m.attachments[0].type, 'text/calendar; charset=UTF-8; method=REQUEST'); assert.ok(m.attachments[0].data.includes(`UID:${ev.iCalUID}\r\n`) && m.attachments[0].data.includes('SEQUENCE:0\r\n'));
  for (const l of m.attachments[0].data.split('\r\n')) assert.ok(new TextEncoder().encode(l).length <= 75, l);
  assert.ok(!(await slots()).includes(start)); assert.deepEqual(await post('/api/book', { ...guest({ email: 'b@example.com' }), start }), [409, { error: 'taken' }]); assert.equal(g.mails.length, 2);
});

test('google: a guest can look at, move and cancel the call, and gets one email each time', async () => {
  const { g, post, times } = run(), iso = (i) => new Date(times[i]).toISOString(); await post('/api/book', { ...guest(), start: iso(20) }); const { id } = Object.values(g.events)[0];
  const [, seen] = await post('/api/call', { op: 'get', id }); assert.equal(seen.start, iso(20)); assert.equal(seen.meet, 'https://meet.google.com/abc-defg-hij'); assert.ok(!JSON.stringify(seen).includes('example.com'));
  g.mails.length = 0; assert.deepEqual(await post('/api/call', { op: 'move', id, start: iso(25) }), [200, { ok: true }]);
  assert.equal(g.events[id].start.dateTime, iso(25)); assert.equal(g.mails.length, 2); assert.ok(g.mails[0].subject.startsWith('New time') && g.mails[0].attachments[0].data.includes('SEQUENCE:1')); assert.ok(g.mails[1].htmlBody.includes('Before:'));
  g.mails.length = 0; assert.deepEqual(await post('/api/call', { op: 'cancel', id }), [200, { ok: true }]);
  assert.equal(g.events[id].status, 'cancelled'); assert.ok(g.mails[0].subject.startsWith('Cancelled') && g.mails[0].attachments[0].data.includes('METHOD:CANCEL') && g.mails[0].attachments[0].data.includes('SEQUENCE:2')); assert.deepEqual(g.native, []);
  assert.equal((await post('/api/call', { op: 'get', id }))[1].cancelled, true); assert.equal((await post('/api/call', { op: 'move', id, start: iso(30) }))[0], 404);
});

test('google: his other calendar events can never be read or changed through the site', async () => {
  const { g, post, times } = run(), id = 'a'.repeat(32); g.events[id] = { id, status: 'confirmed', summary: 'Private', start: { dateTime: new Date(times[3]).toISOString() }, end: { dateTime: new Date(times[4]).toISOString() } };
  for (const op of ['get', 'move', 'cancel']) assert.deepEqual(await post('/api/call', { op, id, start: new Date(times[9]).toISOString() }), [404, { error: 'not_found' }]);
  assert.equal(g.events[id].status, 'confirmed'); assert.equal((await post('/api/call', { op: 'get', id: '../x' }))[0], 404);
});

test('google: the script answers nobody without the key', async () => {
  const g = pretend(); for (const key of [undefined, '', 'wrong']) assert.equal(g.post(JSON.stringify({ op: 'busy', key })), '{"error":"forbidden"}'); assert.equal(g.post('nope'), '{"error":"bad_json"}');
});

test('google: refuses times outside the hours, more than two calls per guest, and too many a day', async () => {
  const { g, post, times } = run(), at = (i) => new Date(times[i]).toISOString();
  assert.equal((await post('/api/book', { ...guest(), start: new Date(times[20] + 6e5).toISOString() }))[1].error, 'taken');
  await post('/api/book', { ...guest(), start: at(20) }); await post('/api/book', { ...guest(), start: at(21) }); assert.deepEqual(await post('/api/book', { ...guest(), start: at(22) }), [409, { error: 'too_many' }]);
  g.props.COUNT = g.props.COUNT.replace(/\d+$/, '40'); assert.deepEqual(await post('/api/book', { ...guest({ email: 'c@example.com' }), start: at(23) }), [503, { error: 'full' }]); assert.equal(Object.keys(g.events).length, 2);
  assert.equal((await post('/api/book', { ...guest({ email: 'a,b@example.com' }), start: at(24) }))[1].error, 'bad_email');
});

test('google: if Gmail cannot send, Google sends its own invitation, so a guest is never left without one', async () => {
  const { g, post, times } = run(); g.mailDown = true; assert.equal((await post('/api/book', { ...guest(), start: new Date(times[20]).toISOString() }))[0], 200); assert.deepEqual(g.native, ['all']);
});

test('google: a lost answer does not turn a real booking into an error', async () => {
  const { g, post, times } = run(), f = globalThis.fetch; let n = 0; globalThis.fetch = async (u, o) => { const r = await f(u, o); if (n++ === 0) throw new Error('timeout'); return r; };
  assert.deepEqual(await post('/api/book', { ...guest(), start: new Date(times[20]).toISOString() }), [200, { ok: true }]); assert.equal(Object.keys(g.events).length, 1);
});

test('email: says the time in the guest\'s own zone, and nothing a visitor types can carry a link', () => {
  const b = { kind: 'booked', id: 'a'.repeat(32), name: 'Priya Shah', email: 'p@example.com', tz: 'America/New_York', start: '2027-01-05T05:00:00.000Z', end: '2027-01-05T05:30:00.000Z' }, m = guestMail(b);
  assert.equal(m.subject, 'Your call with Umang, Tuesday 5 January at 00:00'); assert.ok(m.html.includes('/email/clock-1200.jpg') && m.html.includes('New York time'));
  assert.equal(firstName('evil.com click'), ''); assert.equal(firstName('José Díaz'), 'José'); assert.equal(firstName('उमंग'), 'उमंग');
  const x = guestMail({ ...b, name: 'https://evil.example', email: 'z@example.com\r\nATTENDEE:mailto:x@evil.example' }); assert.ok(!/evil/.test(x.html + x.text + x.subject)); assert.ok(!/\r\nATTENDEE:mailto/.test(x.ics));
  assert.ok(!/<script/.test(hostMail({ ...b, name: '<script>', notes: '<script>' }).html));
});
