// "A premiere for one person", against a pretend store and a pretend site. The real setup code is not known here, so claiming is tested with a changed one.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { DEMO, slugOf } from './premiere.js';

const CODE = 'aaaaa-bbbbb-ccccc', file = new URL('./premiere.js', import.meta.url), text = await readFile(file, 'utf8');
const { writeFile, rm } = await import('node:fs/promises'), tmp = new URL('./.premiere.tmp.mjs', import.meta.url), tmpi = new URL('./.index.tmp.mjs', import.meta.url);
await writeFile(tmp, text.replace(/SETUP = '[0-9a-f]{64}'/, `SETUP = '${createHash('sha256').update(CODE).digest('hex')}'`)); await writeFile(tmpi, (await readFile(new URL('./index.js', import.meta.url), 'utf8')).replace("'./premiere.js'", "'./.premiere.tmp.mjs'"));
const { default: worker, Loves } = await import(tmpi.href); test.after(async () => { await rm(tmp); await rm(tmpi); });

const PAGE = '<html><head><title>A premiere by Umang Saija</title><!--og--></head><script type="application/json" id="pd">{}</script></html>';
const world = () => {
  const boxes = new Map(), objs = new Map(), mk = (n) => { const box = boxes.get(n) || boxes.set(n, new Map()).get(n); return new Loves({ storage: { get: async (k) => structuredClone(box.get(k)), put: async (k, v) => void box.set(k, structuredClone(v)), delete: async (k) => void box.delete(k), list: async ({ prefix }) => new Map([...box].filter(([k]) => k.startsWith(prefix)).map(([k, v]) => [k, structuredClone(v)])) } }, env); };
  const env = { LOVES: { idFromName: (n) => n, get: (n) => { if (!objs.has(n)) objs.set(n, mk(n)); return { fetch: (u, o) => objs.get(n).fetch(new Request(u, o)) }; } }, ASSETS: { fetch: async (r) => { const p = new URL(r.url).pathname; return p === '/for/' ? new Response(PAGE) : p === '/404' ? new Response('<h1>404 page</h1>') : new Response('x', { status: 404 }); } } };
  let jar = ''; const head = (o = {}) => ({ 'sec-fetch-site': 'same-origin', 'cf-connecting-ip': o.ip || '9.9.9.9', ...(o.out ? {} : jar ? { cookie: jar } : {}), ...o.head });
  const post = async (body, o = {}) => { const r = await worker.fetch(new Request('https://umangsaija.in/api/premiere', { method: 'POST', headers: head(o), body: JSON.stringify(body) }), env, {}), s = r.headers.get('set-cookie'); if (s && !o.out) jar = s.split(';')[0]; return { s: r.status, set: s, j: await r.json() }; };
  const put = async (path, bytes, o = {}) => (await worker.fetch(new Request(`https://umangsaija.in/api/premiere/${path}`, { method: 'POST', headers: head(o), body: bytes }), env, {})).status;
  const get = (path) => worker.fetch(new Request(`https://umangsaija.in${path}`), env, {});
  return { post, put, get, box: () => boxes.get('premiere:store'), again: () => objs.clear() };
};
const film = async (r) => JSON.parse(/id="pd">(.*?)<\/script>/s.exec(await r.text())[1]);
const WEBP = new Uint8Array([0x52, 0x49, 0x46, 0x46, 4, 0, 0, 0, 0x57, 0x45, 0x42, 0x50, 1, 2, 3]);

test('premiere: names become plain addresses', () => {
  for (const [a, b] of [['Allbirds', 'allbirds'], ['The Whole Truth Foods', 'the-whole-truth-foods'], ['D2C & Co.', 'd2c-and-co'], ["Levi's", 'levis'], ['Fernández-Muñoz', 'fernandez-munoz'], ['  --  ', ''], ['हिमालया', ''], ['a/../b', 'a-b']]) assert.equal(slugOf(a), b);
});

test('premiere: nobody gets in without the setup code and then the password', async () => {
  const w = world(); assert.deepEqual((await w.post({ op: 'me' })).j, { in: false, claimed: false });
  for (const op of ['list', 'save', 'delete', 'shoot', 'one', 'nonsense']) assert.equal((await w.post({ op, slug: 'x', name: 'X' })).s, 401, op);
  assert.equal((await w.put('x/wide.webp', WEBP)), 401);
  assert.equal((await w.post({ op: 'login', password: 'whatever12' })).j.error, 'unclaimed'); assert.equal((await w.post({ op: 'claim', code: 'nope', password: 'long enough' })).j.error, 'wrong_code'); assert.equal((await w.post({ op: 'claim', code: CODE, password: 'short' })).j.error, 'short');
  const c = await w.post({ op: 'claim', code: ` ${CODE.toUpperCase()} `, password: 'a good password' }); assert.equal(c.s, 200); assert.equal(c.j.token, undefined); assert.match(c.set, /HttpOnly/); assert.match(c.set, /Secure/); assert.match(c.set, /SameSite=Strict/);
  assert.equal((await w.post({ op: 'list' })).s, 200); assert.equal((await w.post({ op: 'claim', code: CODE, password: 'another password' }, { out: 1 })).j.error, 'claimed');
  const all = JSON.stringify([...w.box()]); assert.ok(!all.includes('a good password') && !all.includes(CODE) && !all.includes(c.set.slice(3, 67)), 'nothing readable is kept');
  await w.post({ op: 'logout' }); assert.equal((await w.post({ op: 'list' })).s, 401);
  assert.equal((await w.post({ op: 'login', password: 'wrong password' })).j.error, 'wrong'); assert.equal((await w.post({ op: 'login', password: 'a good password' })).s, 200);
});

test('premiere: guessing the password stops after five tries, for that visitor only', async () => {
  const w = world(); await w.post({ op: 'claim', code: CODE, password: 'a good password' });
  for (let i = 0; i < 5; i++) assert.equal((await w.post({ op: 'login', password: `guess number ${i}` }, { out: 1, ip: '6.6.6.6' })).j.error, 'wrong');
  assert.equal((await w.post({ op: 'login', password: 'a good password' }, { out: 1, ip: '6.6.6.6' })).j.error, 'wait'); assert.equal((await w.post({ op: 'login', password: 'a good password' }, { out: 1 })).s, 200);
});

test('premiere: other websites cannot use his sign-in', async () => {
  const w = world(); await w.post({ op: 'claim', code: CODE, password: 'a good password' });
  assert.equal((await w.post({ op: 'list' }, { head: { 'sec-fetch-site': 'cross-site' } })).s, 403); assert.equal((await w.post({ op: 'list' }, { head: { origin: 'https://evil.com' } })).s, 403);
});

test('premiere: make one, open it, change it, delete it', async () => {
  const w = world(); await w.post({ op: 'claim', code: CODE, password: 'a good password' });
  assert.equal((await w.post({ op: 'save', name: '  ' })).j.error, 'name'); assert.equal((await w.post({ op: 'save', name: 'A', site: 'http://127.0.0.1/' })).j.error, 'site');
  const s = await w.post({ op: 'save', name: 'All</script>birds "&"', person: 'Priya', site: 'allbirds.com', note: 'One.\n\nTwo $& $1.', work: ['shopify', 'wine', 'wine', 'evil', 'travel', 'data'] }), f = s.j.film; assert.equal(s.s, 200); assert.equal(f.slug, 'all-script-birds-and'); assert.deepEqual(f.work, ['shopify', 'wine', 'travel']);
  const r = await w.get(`/for/${f.slug}`), t = await r.clone().text(); assert.equal(r.status, 200); assert.match(r.headers.get('x-robots-tag'), /noindex/); assert.equal(t.match(/<\/script>/g).length, 1); assert.match(t, /og:title" content="Umang Saija, for All&#60;\/script&#62;birds/);
  const d = await film(r); assert.equal(d.name, 'All</script>birds "&"'); assert.equal(d.note, 'One.\nTwo $& $1.'); assert.equal(d.wide, undefined); assert.equal(d.at, undefined);
  assert.equal((await w.get(`/api/premiere/${f.slug}/wide.webp`)).status, 404); assert.equal(await w.put(`${f.slug}/wide.webp`, new Uint8Array([60, 104, 116, 109, 108])), 415); assert.equal(await w.put(`${f.slug}/evil.html`, WEBP), 404); assert.equal(await w.put('nobody/wide.webp', WEBP), 404); assert.equal(await w.put(`${f.slug}/wide.webp`, WEBP), 200);
  w.again(); const p = await w.get(`/api/premiere/${f.slug}/wide.webp?v=1`); assert.equal(p.headers.get('content-type'), 'image/webp'); assert.deepEqual(new Uint8Array(await p.arrayBuffer()), WEBP); assert.match((await film(await w.get(`/for/${f.slug}`))).wide, /wide\.webp\?v=\d+$/);
  const e = await w.post({ op: 'save', slug: f.slug, name: 'Allbirds', site: 'https://allbirds.com/', note: 'New.', work: [] }); assert.equal(e.j.film.slug, f.slug, 'a sent link keeps working'); assert.ok(e.j.film.pic.wide, 'same website, same picture');
  assert.deepEqual((await w.post({ op: 'save', slug: f.slug, name: 'Allbirds', site: 'https://other.com/' })).j.film.pic, {}, 'another website, no old picture'); assert.equal((await w.get(`/api/premiere/${f.slug}/wide.webp`)).status, 404);
  assert.equal((await w.post({ op: 'delete', slug: f.slug })).s, 200); assert.equal((await w.get(`/for/${f.slug}`)).status, 404); assert.equal((await w.post({ op: 'list' })).j.films.length, 0);
});

test('premiere: two people with one name, names without Latin letters, hidden addresses', async () => {
  const w = world(); await w.post({ op: 'claim', code: CODE, password: 'a good password' }); const mk = async (o) => (await w.post({ op: 'save', ...o })).j.film.slug;
  assert.equal(await mk({ name: 'Priya' }), 'priya'); assert.equal(await mk({ name: 'Priya' }), 'priya-2'); assert.equal(await mk({ name: 'हिमालया', site: 'www.himalayawellness.in' }), 'himalayawellness'); assert.match(await mk({ name: '日本' }), /^[a-z0-9]{6}$/); assert.match(await mk({ name: 'Priya', secret: true }), /^priya-[a-z0-9]{5}$/); assert.equal(await mk({ name: 'Demo' }), 'demo-1');
});

test('premiere: the practice film, wrong names and untidy addresses', async () => {
  const w = world(); const d = await film(await w.get('/for/demo')); assert.equal(d.name, DEMO.name); assert.equal(d.wide, DEMO.wide);
  for (const p of ['/for/nobody', '/for/%2e%2e%2fsecret', '/for/%E0%A4', '/for/a b']) { const r = await w.get(p); assert.equal(r.status, 404, p); assert.match(await r.text(), /404 page/); }
  const r = await w.get('/for/DEMO/?a=1'); assert.equal(r.status, 302); assert.equal(r.headers.get('location'), 'https://umangsaija.in/for/demo?a=1');
});
