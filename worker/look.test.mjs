// The store checker's server side, against pretend stores.
import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { Loves } from './index.js';
import { publicUrl } from './look.js';

const real = globalThis.fetch; test.afterEach(() => { globalThis.fetch = real; });
const world = (map) => {
  const seen = [], box = new Map(), objs = new Map();
  const LOVES = { idFromName: (n) => n, get: (n) => { if (!objs.has(n)) objs.set(n, new Loves({ storage: { get: async (k) => box.get(k), put: async (k, v) => void box.set(k, v), delete: async (k) => void box.delete(k) } })); return { fetch: (u, o) => objs.get(n).fetch(new Request(u, o)) }; } };
  globalThis.fetch = async (r) => { seen.push(`${r.method} ${r.url}`); const a = map[`${r.method} ${r.url}`] ?? map[r.url]; if (a instanceof Error) throw a; if (!a) throw new TypeError('no such host'); const x = typeof a === 'function' ? a(r) : a; return new Response(r.method === 'HEAD' ? null : x[1] ?? '', { status: x[0], headers: x[2] || { 'content-type': 'text/html; charset=utf-8' } }); };
  const env = { LOVES, ASSETS: { fetch: async (r) => new Response(new URL(r.url).pathname === '/' ? '<h1>own</h1>' : 'x', { status: new URL(r.url).pathname === '/' ? 200 : 404, headers: { 'content-type': 'text/html' } }) } };
  const post = async (path, body, ip = '9.9.9.9', head = {}) => worker.fetch(new Request(`https://umangsaija.in${path}`, { method: 'POST', headers: { 'sec-fetch-site': 'same-origin', 'cf-connecting-ip': ip, ...head }, body: JSON.stringify(body) }), env, {});
  return { seen, post, box };
};

test('look: only public web addresses get through', () => {
  for (const ok of ['shop.com', 'https://www.shop.co.uk/products/a?b=1#x', 'xn--caf-dma.com', 'HTTP://Shop.COM/']) assert.ok(publicUrl(ok), ok);
  for (const no of ['', 'localhost', 'http://127.0.0.1/', '10.0.0.8', 'http://[::1]/', 'http://2130706433/', 'http://0x7f.1/', 'http://shop.com:8080/', 'http://a:b@shop.com', 'ftp://shop.com', 'javascript:alert(1)', 'file:///etc/passwd', 'printer.local', 'db.internal', 'shop', 'a b.com', 'http://169.254.169.254/latest/']) assert.equal(publicUrl(no), null, no);
});

test('look: returns the page as harmless text, with the facts beside it, and says who is asking', async () => {
  let agent; const { post } = world({ 'https://shop.com/': [301, '', { location: 'https://www.shop.com/' }], 'https://www.shop.com/': (r) => { agent = r.headers.get('user-agent'); return [200, '<script>alert(1)</script>', { 'content-type': 'text/html; charset=iso-8859-1', 'x-robots-tag': 'noindex', 'set-cookie': 'a=1' }]; } });
  const r = await post('/api/look', { url: 'shop.com' }); assert.equal(r.status, 200); assert.equal(await r.text(), '<script>alert(1)</script>');
  assert.match(r.headers.get('content-type'), /^text\/plain/); assert.equal(r.headers.get('x-content-type-options'), 'nosniff'); assert.match(r.headers.get('content-security-policy'), /sandbox/); assert.equal(r.headers.get('set-cookie'), null);
  const f = JSON.parse(decodeURIComponent(r.headers.get('x-look'))); assert.equal(f.url, 'https://www.shop.com/'); assert.equal(f.robots, 'noindex'); assert.equal(f.way.length, 1); assert.match(agent, /umangsaija\.in\/look/);
});

test('look: a redirect to a private address is never followed', async () => {
  const { post, seen } = world({ 'https://trap.com/': [302, '', { location: 'http://169.254.169.254/latest/meta-data' }] });
  assert.deepEqual(await (await post('/api/look', { url: 'trap.com' })).json(), { error: 'bad_url' }); assert.deepEqual(seen, ['GET https://trap.com/']);
});

test('look: a site that does not want robots is left alone, and other answers are told apart', async () => {
  const { post } = world({ 'https://a.com/': [403, 'no'], 'https://b.com/': [200, 'x', { 'cf-mitigated': 'challenge', 'content-type': 'text/html' }], 'https://c.com/': [404, ''], 'https://d.com/': [503, ''], 'https://e.com/': [200, '%PDF', { 'content-type': 'application/pdf' }], 'https://f.com/': [302, '', { location: 'https://f.com/' }], 'https://g.com/': Object.assign(new Error('t'), { name: 'TimeoutError' }), 'https://i.com/': [401, ''] });
  const want = { a: 'blocked', b: 'blocked', c: 'gone', d: 'down', e: 'not_html', f: 'loop', g: 'timeout', h: 'no_answer', i: 'locked' };
  for (const [k, v] of Object.entries(want)) assert.equal((await (await post('/api/look', { url: `${k}.com` })).json()).error, v, k);
});

test('look: his own site is read from his own files, and its api is off limits', async () => {
  const { post, seen } = world({}); assert.equal(await (await post('/api/look', { url: 'umangsaija.in' })).text(), '<h1>own</h1>'); assert.equal((await (await post('/api/look', { url: 'https://umangsaija.in/api/slots' })).json()).error, 'gone'); assert.deepEqual(seen, []);
});

test('look: other websites cannot use it, and one visitor cannot wear it out', async () => {
  const { post } = world({ 'https://shop.com/': [200, 'x'] }); assert.equal((await post('/api/look', { url: 'shop.com' }, '1.1.1.1', { 'sec-fetch-site': 'cross-site' })).status, 403);
  for (let i = 0; i < 12; i++) assert.equal((await post('/api/look', { url: 'shop.com' })).status, 200); assert.equal((await post('/api/look', { url: 'shop.com' })).status, 429); assert.equal((await post('/api/look', { url: 'shop.com' }, '2.2.2.2')).status, 200);
});

test('probe: needs a look first, tries a bad answer twice, and reads sizes, hops and robots.txt', async () => {
  const { post, seen } = world({ 'https://shop.com/': [200, 'x'], 'HEAD https://shop.com/odd': [404, ''], 'GET https://shop.com/odd': [200, 'fine'], 'https://shop.com/gone': [404, ''], 'https://cdn.com/a.jpg': [200, '', { 'content-type': 'image/jpeg', 'content-length': '900000' }], 'http://shop.com/': [301, '', { location: 'https://shop.com/' }], 'https://shop.com/robots.txt': [200, 'User-agent: *', { 'content-type': 'text/plain' }] });
  assert.equal((await post('/api/probe', { items: [{ u: 'https://shop.com/odd' }] })).status, 429); await post('/api/look', { url: 'shop.com' });
  const { items } = await (await post('/api/probe', { items: [{ u: 'https://shop.com/odd' }, { u: 'https://shop.com/gone' }, { u: 'https://cdn.com/a.jpg', k: 'img' }, { u: 'http://shop.com/', k: 'hop' }, { u: 'https://shop.com/robots.txt', k: 'text' }, { u: 'http://127.0.0.1/' }] })).json();
  assert.deepEqual(items.map((i) => i.s), [200, 404, 200, 301, 200, 0]); assert.equal(items[2].len, 900000); assert.equal(items[3].to, 'https://shop.com/'); assert.equal(items[4].text, 'User-agent: *'); assert.ok(!seen.some((x) => x.includes('127.0.0.1')));
  for (let i = 0; i < 5; i++) await post('/api/probe', { items: [{ u: 'https://shop.com/gone' }] }); assert.equal((await post('/api/probe', { items: [{ u: 'https://shop.com/gone' }] })).status, 429);
});

test('paper: refuses private addresses and other websites, says when there is no browser, and stops after six in an hour', async () => {
  const { post, box } = world({}); assert.equal((await post('/api/paper', { url: 'http://127.0.0.1/' })).status, 400); assert.equal((await post('/api/paper', { url: 'shop.com' }, '9.9.9.9', { 'sec-fetch-site': 'cross-site' })).status, 403); assert.equal((await (await post('/api/paper', { url: 'shop.com' })).json()).error, 'no_browser');
  const { allow } = await import('./look.js'), b = new Map(), st = { get: async (k) => box.get(k), put: async (k, v) => void box.set(k, v) }; for (let i = 0; i < 6; i++) assert.equal(await allow(b, st, { take: 'paper', who: 'a' }), true); assert.equal(await allow(b, st, { take: 'paper', who: 'a' }), false); assert.equal(await allow(b, st, { take: 'paper', who: 'b' }), true);
});
