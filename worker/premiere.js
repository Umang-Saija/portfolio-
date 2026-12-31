/**
 * "A premiere for one person": umangsaija.in/for/<name>. Umang makes each one himself on /make/.
 *
 *   GET  /for/<name>                        the film page, with that person's words inside
 *   GET  /api/premiere/<name>/<file>        wide.webp, tall.webp (their front page) or cover.jpg (for the link preview)
 *   POST /api/premiere  { op, ... }         me, claim, login, logout; and, signed in only: list, save, shoot, delete
 *   POST /api/premiere/<name>/<file>        a picture he made or chose himself, signed in only
 *
 * Everything lives in one Durable Object, "premiere:store". The first visit needs the setup code that was given to Umang;
 * only its fingerprint is here. He then picks a password, which is kept only as a salted hash. Lost password: put the
 * fingerprint of a new code below and publish. Who opens a link is not counted or stored.
 */
import { publicUrl, walkHere } from './look.js';
import { photograph } from './photo.js';

export const SETUP = 'fd3ae604f393c56bcc8ddbb4eedee792428cb8b8dc3528653cf7f955ca6bb25d';
export const WORKS = ['wine', 'data', 'shopify', 'countries', 'travel'], FILES = { 'wide.webp': 'image/webp', 'tall.webp': 'image/webp', 'cover.jpg': 'image/jpeg' };
const DAY = 86400000, STAY = 180 * DAY, MOST = 300, BIG = 1900000, KEPT = /^(demo|draft|new|make|api|index)$/, SLUG = /^[a-z0-9](?:[a-z0-9-]{0,58}[a-z0-9])?$/;
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''), enc = (s) => new TextEncoder().encode(s), sha = async (s) => hex(await crypto.subtle.digest('SHA-256', enc(s))), rnd = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const short = (n) => { const a = 'abcdefghjkmnpqrstuvwxyz23456789'; return [...crypto.getRandomValues(new Uint8Array(n))].map((x) => a[x % a.length]).join(''); };
const same = (a, b) => { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const lock = async (pw, salt) => { const k = await crypto.subtle.importKey('raw', enc(pw), 'PBKDF2', false, ['deriveBits']); return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc(salt), iterations: 100000 }, k, 256)); };
const J = (o, status = 200, headers = {}) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', ...headers } });
const line = (t, n) => String(t ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n).trim();
export const slugOf = (t) => String(t || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');

/** The practice one, so anyone at Umang's side can see the film without signing in. The store is made up. */
export const DEMO = { slug: 'demo', name: 'Odd Drawer', person: 'Meera', site: 'https://odd-drawer.example/', note: 'Hi Meera. I spent an evening in your store. The brass key made me smile. The bag forgot it twice. I find things like that before your customers do. I would love to be the last pair of eyes before your launch.', work: ['shopify', 'wine', 'travel'], wide: '/premiere/demo-wide.webp', tall: '/premiere/demo-tall.webp' };
/** What the film page is told. Nothing else about the record leaves the store. */
const shown = (r) => ({ name: r.name, person: r.person, site: r.site, note: r.note, work: r.work, ...(r.pic?.wide ? { wide: `/api/premiere/${r.slug}/wide.webp?v=${r.pic.wide}` } : {}), ...(r.pic?.tall ? { tall: `/api/premiere/${r.slug}/tall.webp?v=${r.pic.tall}` } : {}) });

// ───────── inside the Durable Object ─────────
export async function store(request, storage, box) {
  const url = new URL(request.url), [, , op, slug, file] = url.pathname.split('/'), now = Date.now(), who = request.headers.get('x-who') || '-', token = request.headers.get('x-token') || '';
  const signed = async () => { if (!token) return false; const k = `s:${await sha(token)}`, e = await storage.get(k); if (!e) return false; if (e < now) { await storage.delete(k); return false; } return true; };
  if (op === 'film') { const r = await storage.get(`p:${slug}`); return r ? J({ film: shown(r), cover: r.pic?.cover || 0 }) : J({ error: 'none' }, 404); }
  if (op === 'file' && request.method === 'GET') { const b = await storage.get(`f:${slug}:${file}`); return b ? new Response(b) : J({ error: 'none' }, 404); }
  if (op === 'put') { // from the photographer, which runs next door and has been let in already
    const r = await storage.get(`p:${slug}`); if (!r) return J({ error: 'none' }, 404); const b = await request.arrayBuffer(); if (!b.byteLength || b.byteLength > BIG) return J({ error: 'too_big' }, 413); await storage.put(`f:${slug}:${file}`, b); const k = file.split('.')[0]; r.pic = { ...r.pic, [k]: now }; if (k !== 'cover') r.shot = now; await storage.put(`p:${slug}`, r); return J({ film: r });
  }
  if (op !== 'ask') return J({ error: 'not_found' }, 404);
  const m = await request.json(), me = await signed(), claimed = (await storage.get('claimed')) === SETUP;
  if (m.op === 'me') return J({ in: me, claimed });
  if (m.op === 'claim' || m.op === 'login') {
    // five wrong tries from one place, or forty from everywhere, and the door stays shut for a while
    const tries = (k, n) => { const v = (box.get(k) || []).filter((t) => now - t < 900000); box.set(k, v); return v.length >= n; }, wrong = () => { for (const k of [`w:${who}`, 'w:all']) box.get(k).push(now); };
    const a = tries(`w:${who}`, 5), b = tries('w:all', 40); if (a || b) return J({ error: 'wait' }, 429); const pw = String(m.password || ''); if (pw.length > 200) return J({ error: 'wrong' }, 403);
    if (m.op === 'claim') {
      if (claimed) return J({ error: 'claimed' }, 409); if (!same(await sha(String(m.code || '').trim().toLowerCase()), SETUP)) { wrong(); return J({ error: 'wrong_code' }, 403); } if (pw.length < 10) return J({ error: 'short' }, 400);
      const salt = rnd(16); for (const k of (await storage.list({ prefix: 's:' })).keys()) await storage.delete(k); await storage.put('pw', { salt, hash: await lock(pw, salt) }); await storage.put('claimed', SETUP);
    } else { const p = await storage.get('pw'); if (!claimed || !p) return J({ error: 'unclaimed' }, 409); if (!same(await lock(pw, p.salt), p.hash)) { wrong(); return J({ error: 'wrong' }, 403); } }
    const t = rnd(32); for (const [k, e] of await storage.list({ prefix: 's:' })) if (e < now) await storage.delete(k); await storage.put(`s:${await sha(t)}`, now + STAY); return J({ in: true, claimed: true, token: t });
  }
  if (!me) return J({ error: 'login' }, 401);
  if (m.op === 'logout') { await storage.delete(`s:${await sha(token)}`); return J({ in: false, claimed }); }
  if (m.op === 'list') return J({ films: [...(await storage.list({ prefix: 'p:' })).values()].sort((a, b) => b.at - a.at) });
  if (m.op === 'one') { const r = SLUG.test(m.slug || '') && await storage.get(`p:${m.slug}`); return r ? J({ film: r }) : J({ error: 'none' }, 404); }
  if (m.op === 'delete') { const s = String(m.slug || ''); if (!SLUG.test(s) || !(await storage.get(`p:${s}`))) return J({ error: 'none' }, 404); for (const k of [`p:${s}`, ...Object.keys(FILES).map((f) => `f:${s}:${f}`)]) await storage.delete(k); return J({ ok: true }); }
  if (m.op === 'save') {
    const name = line(m.name, 40), person = line(m.person, 30), note = String(m.note ?? '').split(/\n+/).map((s) => line(s, 700)).filter(Boolean).join('\n').slice(0, 700), work = [...new Set(Array.isArray(m.work) ? m.work : [])].filter((w) => WORKS.includes(w)).slice(0, 3); if (!name) return J({ error: 'name' }, 400);
    let site = ''; if (line(m.site, 500)) { const u = publicUrl(line(m.site, 500)); if (!u) return J({ error: 'site' }, 400); site = u.href; }
    const old = m.slug ? SLUG.test(m.slug) && await storage.get(`p:${m.slug}`) : null; if (m.slug && !old) return J({ error: 'none' }, 404);
    if (old) { const moved = old.site !== site; const r = { ...old, name, person, note, work, site, edit: now }; if (moved && old.pic) { r.pic = {}; r.shot = 0; for (const f of Object.keys(FILES)) await storage.delete(`f:${old.slug}:${f}`); } await storage.put(`p:${old.slug}`, r); return J({ film: r }); }
    if ((await storage.list({ prefix: 'p:' })).size >= MOST) return J({ error: 'full' }, 409);
    let base = slugOf(name) || slugOf(site && new URL(site).hostname.replace(/^www\./, '').split('.')[0]) || short(6); if (KEPT.test(base)) base = `${base}-1`; let s = m.secret ? `${base}-${short(5)}` : base; for (let i = 2; await storage.get(`p:${s}`); i++) s = m.secret ? `${base}-${short(5)}` : `${base}-${i}`;
    const r = { slug: s, name, person, note, work, site, pic: {}, shot: 0, at: now, edit: now }; await storage.put(`p:${s}`, r); return J({ film: r });
  }
  return J({ error: 'bad_op' }, 400);
}

// ───────── in the Worker ─────────
const home = (env) => env.LOVES.get(env.LOVES.idFromName('premiere:store'));
const tokenOf = (request) => /(?:^|;\s*)pm=([0-9a-f]{64})(?:;|$)/.exec(request.headers.get('cookie') || '')?.[1] || '';
const cookie = (t, s) => `pm=${t}; Path=/api/; Max-Age=${s}; HttpOnly; Secure; SameSite=Strict`;
async function ask(env, request, m) { const ip = request.headers.get('cf-connecting-ip') || 'unknown'; return home(env).fetch('https://premiere.internal/pm/ask', { method: 'POST', headers: { 'x-who': (await sha(`${env.LOVE_SALT || 'umangsaija.in premiere'}|${ip}`)).slice(0, 24), 'x-token': tokenOf(request) }, body: JSON.stringify(m) }); }

export async function api(request, env) {
  if (!env.LOVES) return J({ error: 'not_configured' }, 503);
  const [, , , slug, file, more] = new URL(request.url).pathname.split('/');
  if (slug) {
    if (!SLUG.test(slug) || !FILES[file] || more) return J({ error: 'not_found' }, 404); const at = `https://premiere.internal/pm/file/${slug}/${file}`;
    if (request.method === 'GET') { const r = await home(env).fetch(at); if (!r.ok) return J({ error: 'not_found' }, 404); return new Response(r.body, { headers: { 'content-type': FILES[file], 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex', 'cache-control': new URL(request.url).searchParams.has('v') ? 'public, max-age=2592000, immutable' : 'public, max-age=300' } }); }
    if (request.method !== 'POST') return J({ error: 'not_found' }, 404);
    if ((await (await ask(env, request, { op: 'me' })).json()).in !== true) return J({ error: 'login' }, 401);
    const b = new Uint8Array(await request.arrayBuffer()), webp = b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 && b[9] === 0x45, jpg = b[0] === 0xff && b[1] === 0xd8; if (b.length > BIG) return J({ error: 'too_big' }, 413); if (!(FILES[file] === 'image/webp' ? webp : jpg)) return J({ error: 'not_a_picture' }, 415);
    return pass(await home(env).fetch(at.replace('/file/', '/put/'), { method: 'POST', body: b }));
  }
  if (request.method !== 'POST') return J({ error: 'not_found' }, 404);
  let m; try { m = await request.json(); } catch { return J({ error: 'bad_json' }, 400); } if (!m || typeof m !== 'object') return J({ error: 'bad_json' }, 400);
  if (m.op === 'shoot') { // photographs the saved address, once
    const r = await ask(env, request, { op: 'one', slug: m.slug }); if (!r.ok) return pass(r); const { film } = await r.json(); if (!film.site) return J({ error: 'site' }, 400); if (!env.BROWSER) return J({ error: 'no_browser' }, 503);
    return env.LOVES.get(env.LOVES.idFromName('look:walk')).fetch('https://look.internal/', { method: 'POST', body: JSON.stringify({ op: 'photo', url: film.site, slug: film.slug }) });
  }
  const r = await ask(env, request, m), o = await r.json(); let set = {}; if (o.token) { set = { 'set-cookie': cookie(o.token, STAY / 1000) }; delete o.token; } if (m.op === 'logout') set = { 'set-cookie': cookie('', 0) };
  return J(o, r.status, set);
}
const pass = async (r) => J(await r.json(), r.status);
/** Runs next to the browser, inside the Durable Object that owns it, and hands the pictures to the store. */
export const photoHere = (m, env) => walkHere(m.url, env, async (conn, emit) => {
  try { const o = await photograph(conn, m.url, emit); let film = null; for (const k of ['wide', 'tall']) if (o[k]) { const r = await home(env).fetch(`https://premiere.internal/pm/put/${m.slug}/${k}.webp`, { method: 'POST', body: o[k].pic }); if (!r.ok) throw new Error('store'); film = (await r.json()).film; } emit({ t: 'end', film }); } catch (e) { emit({ t: 'end', error: e.why || 'broke', why: String(e.note || e.message || '').slice(0, 160) }); }
});

const H = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** The film page for one name. An unknown name gets the site's own 404 page. */
export async function page(request, env) {
  const url = new URL(request.url), m = /^\/for\/([^/]+)\/?$/.exec(url.pathname); if (!m) return env.ASSETS.fetch(request);
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
  let slug = m[1]; try { slug = decodeURIComponent(slug); } catch {} slug = slug.toLowerCase(); let film = null, cover = 0;
  if (slug === 'demo') { film = shown(DEMO); film.wide = DEMO.wide; film.tall = DEMO.tall; } else if (SLUG.test(slug) && env.LOVES) { const r = await home(env).fetch(`https://premiere.internal/pm/film/${slug}`); if (r.ok) ({ film, cover } = await r.json()); }
  if (!film) { const r = await env.ASSETS.fetch(new Request(new URL('/404', url))), b = await r.text(); return new Response(request.method === 'HEAD' ? null : b, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } }); }
  if (url.pathname !== `/for/${slug}`) return Response.redirect(`${url.origin}/for/${slug}${url.search}`, 302);
  const t = `Umang Saija, for ${film.name}`, d = 'A short film, made for one person. It takes a minute.', pic = cover ? `${url.origin}/api/premiere/${slug}/cover.jpg?v=${cover}` : `${url.origin}/premiere/cover.jpg`;
  const og = `<meta property="og:type" content="website"><meta property="og:site_name" content="Umang Saija"><meta property="og:title" content="${H(t)}"><meta property="og:description" content="${d}"><meta property="og:url" content="${url.origin}/for/${slug}"><meta property="og:image" content="${H(pic)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`;
  const src = await (await env.ASSETS.fetch(new Request(new URL('/for/', url)))).text(), html = src.replace(/<title>[^<]*<\/title>/, () => `<title>${H(t)}</title>`).replace('<!--og-->', () => og).replace('id="pd">{}', () => `id="pd">${JSON.stringify(film).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ')}`);
  return new Response(request.method === 'HEAD' ? null : html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'x-robots-tag': 'noindex, nofollow', 'referrer-policy': 'no-referrer', 'content-security-policy': "frame-ancestors 'self'", 'x-content-type-options': 'nosniff' } });
}
