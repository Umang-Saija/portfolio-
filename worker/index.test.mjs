// Run with: node --test worker/
import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { Loves } from './index.js';

const KEY = 'cal_live_SECRET_TEST_KEY';
const env = { CAL_API_KEY: KEY, CAL_USERNAME: 'umang-saija-tazqba', CAL_EVENT_SLUG: '30min', ASSETS: { fetch: async () => new Response('asset') } };
const base = 'https://umangsaija.in';
const day = 86400000;
const iso = (ms) => new Date(ms).toISOString();
const inDays = (n, h = 4, m = 30) => { const d = new Date(Date.now() + n * day); d.setUTCHours(h, m, 0, 0); return d; };

const realFetch = globalThis.fetch;
const calls = [];
const mock = (fn) => { calls.length = 0; globalThis.fetch = async (url, init) => { calls.push({ url: String(url), init }); return fn(String(url), init); }; };
test.afterEach(() => { globalThis.fetch = realFetch; });
const req = (path, init = {}) => new Request(base + path, { ...init, headers: { 'sec-fetch-site': 'same-origin', ...(init.headers || {}) } });
const post = (body, ip = '1.1.1.1') => req('/api/book', { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip }, body: JSON.stringify(body) });
const goodBook = (over = {}) => ({ start: iso(inDays(3).getTime()), name: 'Asha Mehta', email: 'asha@example.com', notes: 'Slow checkout', tz: 'Asia/Kolkata', ...over });

test('anything that is not /api goes to the static site', async () => {
  const r = await worker.fetch(req('/'), env);
  assert.equal(await r.text(), 'asset');
});

test('says "not configured" instead of crashing when the secret is missing', async () => {
  const r = await worker.fetch(req('/api/slots?from=2026-10-01&to=2026-10-10'), { ...env, CAL_API_KEY: undefined });
  assert.equal(r.status, 503);
});

test('refuses requests that come from another website', async () => {
  const r = await worker.fetch(req('/api/slots?from=2026-10-01&to=2026-10-10', { headers: { 'sec-fetch-site': 'cross-site' } }), env);
  assert.equal(r.status, 403);
});

test('slots: asks Cal.com with the key and returns sorted UTC times', async () => {
  const a = inDays(2, 10, 0); const b = inDays(2, 10, 30); const c = inDays(3, 11, 0);
  const ist = (d) => iso(d.getTime()).replace('Z', '+00:00'); // Cal.com may answer with any offset; the Worker normalises
  mock(async () => new Response(JSON.stringify({ status: 'success', data: { [iso(a.getTime()).slice(0, 10)]: [{ start: ist(b) }, { start: ist(a) }], [iso(c.getTime()).slice(0, 10)]: [{ start: ist(c) }] } })));
  const r = await worker.fetch(req(`/api/slots?from=${iso(Date.now())}&to=${iso(Date.now() + 10 * day)}`), env);
  assert.equal(r.status, 200);
  const { slots } = await r.json();
  assert.deepEqual(slots, [iso(a.getTime()), iso(b.getTime()), iso(c.getTime())]);
  const first = calls[0];
  assert.match(first.url, /^https:\/\/api\.cal\.com\/v2\/slots\?/);
  assert.match(first.url, /username=umang-saija-tazqba/);
  assert.match(first.url, /eventTypeSlug=30min/);
  assert.equal(first.init.headers.authorization, `Bearer ${KEY}`);
  assert.equal(first.init.headers['cal-api-version'], '2024-09-04');
});

test('slots: never asks about the past or more than ~2 months ahead', async () => {
  mock(async () => new Response(JSON.stringify({ data: {} })));
  await worker.fetch(req(`/api/slots?from=2020-01-01&to=2099-01-01`), env);
  const today = iso(Date.now()).slice(0, 10);
  assert.ok(calls.length <= 5, `asked ${calls.length} times`);
  assert.ok(calls.every((c) => new URL(c.url).searchParams.get('start') >= today));
});

test('slots: bad range is a 400, a Cal.com outage is a 502 that never leaks the key', async () => {
  assert.equal((await worker.fetch(req('/api/slots?from=nope&to=nope'), env)).status, 400);
  mock(async () => new Response('boom', { status: 500 }));
  const r = await worker.fetch(req(`/api/slots?from=${iso(Date.now())}&to=${iso(Date.now() + 5 * day)}`), env);
  assert.equal(r.status, 502);
  assert.ok(!(await r.text()).includes(KEY));
});

test('book: sends the right booking to Cal.com', async () => {
  mock(async () => new Response(JSON.stringify({ status: 'success', data: { uid: 'abc' } }), { status: 201 }));
  const body = goodBook();
  const r = await worker.fetch(post(body, '2.2.2.2'), env);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true });
  const c = calls[0]; const sent = JSON.parse(c.init.body);
  assert.equal(c.url, 'https://api.cal.com/v2/bookings');
  assert.equal(c.init.headers['cal-api-version'], '2024-08-13');
  assert.equal(sent.start, body.start);
  assert.deepEqual(sent.attendee, { name: 'Asha Mehta', email: 'asha@example.com', timeZone: 'Asia/Kolkata', language: 'en' });
  assert.equal(sent.eventTypeSlug, '30min');
  assert.equal(sent.username, 'umang-saija-tazqba');
  assert.deepEqual(sent.bookingFieldsResponses, { notes: 'Slow checkout' });
});

test('book: old browser zone names are sent to Cal.com under their current name', async () => {
  mock(async () => new Response('{}', { status: 201 }));
  const r = await worker.fetch(post(goodBook({ tz: 'Asia/Calcutta' }), '6.6.6.6'), env);
  assert.equal(r.status, 200);
  assert.equal(JSON.parse(calls[0].init.body).attendee.timeZone, 'Asia/Kolkata');
});

test('book: rejects bad input before calling Cal.com', async () => {
  mock(async () => { throw new Error('must not be called'); });
  for (const bad of [{ name: '' }, { email: 'asha@' }, { start: iso(Date.now() - day) }, { start: 'tomorrow' }, { tz: 'Mars/Base' }, { notes: 'x'.repeat(501) }, { start: iso(Date.now() + 400 * day) }]) {
    const r = await worker.fetch(post(goodBook(bad), '3.3.3.3'), env);
    assert.equal(r.status, 400, JSON.stringify(bad));
  }
  assert.equal(calls.length, 0);
});

test('book: a time someone else just took becomes "taken" (409)', async () => {
  mock(async () => new Response(JSON.stringify({ status: 'error', error: { message: 'User either already has booking at this time or is not available' } }), { status: 400 }));
  const r = await worker.fetch(post(goodBook(), '4.4.4.4'), env);
  assert.equal(r.status, 409);
  assert.deepEqual(await r.json(), { error: 'taken' });
});

test('book: other Cal.com failures are a 502, and the key is never echoed', async () => {
  mock(async () => new Response(`internal ${KEY}`, { status: 500 }));
  const r = await worker.fetch(post(goodBook(), '5.5.5.5'), env);
  assert.equal(r.status, 502);
  assert.ok(!(await r.text()).includes(KEY));
});

test('book: slows down one visitor who keeps trying', async () => {
  mock(async () => new Response('{}', { status: 201 }));
  const codes = [];
  for (let i = 0; i < 6; i += 1) codes.push((await worker.fetch(post(goodBook(), '9.9.9.9'), env)).status);
  assert.deepEqual(codes, [200, 200, 200, 200, 429, 429]);
});

test('unknown /api paths are 404', async () => {
  assert.equal((await worker.fetch(req('/api/nope'), env)).status, 404);
});

// ───────── love reacts ─────────
// A pretend Durable Object namespace: one Loves instance per note, each with in-memory storage.
function lovesNamespace() {
  const objects = new Map();
  const storage = () => { const m = new Map(); return { get: async (k) => m.get(k), put: async (k, v) => { m.set(k, v); }, delete: async (k) => { m.delete(k); } }; };
  return {
    idFromName: (n) => n,
    get: (id) => {
      if (!objects.has(id)) objects.set(id, new Loves({ storage: storage() }));
      const o = objects.get(id);
      return { fetch: (u, init) => o.fetch(new Request(u, init)) };
    },
  };
}
const loveEnv = () => ({ ...env, LOVES: lovesNamespace() });
const lovePost = (body, ip = '2.2.2.2', ua = 'Firefox') => req('/api/love', { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip, 'user-agent': ua }, body: JSON.stringify(body) });
const loveGet = (note, ip = '2.2.2.2', ua = 'Firefox') => req(`/api/love?note=${note}`, { headers: { 'cf-connecting-ip': ip, 'user-agent': ua } });

test('love: counts one heart per visitor, and un-love takes it back', async () => {
  const e = loveEnv();
  assert.deepEqual(await (await worker.fetch(loveGet('testing-ai-agents'), e)).json(), { count: 0, loved: false });
  assert.deepEqual(await (await worker.fetch(lovePost({ note: 'testing-ai-agents', on: true }), e)).json(), { count: 1, loved: true });
  assert.deepEqual(await (await worker.fetch(lovePost({ note: 'testing-ai-agents', on: true }), e)).json(), { count: 1, loved: true }, 'loving twice is still one heart');
  assert.deepEqual(await (await worker.fetch(lovePost({ note: 'testing-ai-agents', on: true }, '3.3.3.3'), e)).json(), { count: 2, loved: true });
  assert.deepEqual(await (await worker.fetch(loveGet('testing-ai-agents', '9.9.9.9'), e)).json(), { count: 2, loved: false });
  assert.deepEqual(await (await worker.fetch(lovePost({ note: 'testing-ai-agents', on: false }), e)).json(), { count: 1, loved: false });
  assert.deepEqual(await (await worker.fetch(loveGet('where-did-the-cent-go'), e)).json(), { count: 0, loved: false }, 'each note counts on its own');
});

test('love: works without the booking key, refuses unknown notes, other sites and bad input', async () => {
  const e = { ...loveEnv(), CAL_API_KEY: undefined };
  assert.equal((await worker.fetch(loveGet('where-did-the-cent-go'), e)).status, 200);
  assert.equal((await worker.fetch(loveGet('not-a-note'), e)).status, 400);
  assert.equal((await worker.fetch(lovePost({ note: 'testing-ai-agents', on: 'yes' }), e)).status, 400);
  assert.equal((await worker.fetch(req('/api/love?note=testing-ai-agents', { headers: { 'sec-fetch-site': 'cross-site' } }), e)).status, 403);
  assert.equal((await worker.fetch(loveGet('testing-ai-agents'), { ...env, LOVES: undefined })).status, 503);
});

test('love: the browser id keeps one heart per reader even when their IP changes', async () => {
  const e = loveEnv();
  const v = 'reader_0123456789abcdef';
  const post = (on, ip) => req('/api/love', { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip }, body: JSON.stringify({ note: 'where-did-the-cent-go', on, v }) });
  assert.deepEqual(await (await worker.fetch(post(true, '10.0.0.1'), e)).json(), { count: 1, loved: true });
  assert.deepEqual(await (await worker.fetch(post(true, '10.0.0.2'), e)).json(), { count: 1, loved: true }, 'same reader on a new network');
  assert.deepEqual(await (await worker.fetch(req(`/api/love?note=where-did-the-cent-go&v=${v}`, { headers: { 'cf-connecting-ip': '10.0.0.3' } }), e)).json(), { count: 1, loved: true });
  assert.deepEqual(await (await worker.fetch(post(false, '10.0.0.4'), e)).json(), { count: 0, loved: false });
  // a malformed id falls back to IP + user agent instead of being trusted
  const bad = req('/api/love', { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': '10.0.0.9' }, body: JSON.stringify({ note: 'where-did-the-cent-go', on: true, v: 'x' }) });
  assert.deepEqual(await (await worker.fetch(bad, e)).json(), { count: 1, loved: true });
});
