/**
 * "Your website, in paper" (/paper/): takes one public front page apart into the pieces of a pop-up book. A real browser
 * opens it once; every piece is cut out alone, with nothing behind it, so letters stay letters and not boxes.
 *
 * `cut(conn, url, emit)` needs only a DevTools connection. It emits, as they are ready:
 *   { t: 'facts', ... }                       name, colours, letters, and honest counts
 *   { t: 'piece', k, d, w, h, x }             k: logo, hero, head, button, pic, words or long; d: webp, base64
 *   { t: 'end' }  or  { t: 'end', error }
 */
import { Cdp } from './walk.js';
import { fail, ready } from './photo.js';
import { allowed, publicUrl, walkHere } from './look.js';
const K = { w: 1280, h: 800, k: 1, tall: 6400 };

/* Runs in the page: names the pieces worth cutting and measures them. */
function choose() {
  const U = window.__us, vis = U.vis, box = (e) => { const b = e.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; }, T = (e) => U.clean(e.innerText || ''), used = new Set(), out = [], keep = (k, e, self, x) => { const b = box(e); e.dataset.pp = out.length; if (!self) e.dataset.ppx = 1; out.push({ k, self, said: x || '', ...b }); used.add(e); }, all = [...document.body.querySelectorAll('*')].filter((e) => e instanceof HTMLElement || e instanceof SVGElement), px = (s) => parseFloat(s) || 0;
  const head = (e) => !!e.closest('header,[role="banner"],nav,[class*="header" i],[id*="header" i],[class*="announcement" i]'), clear = (c) => !c || c === 'transparent' || /, 0\)$/.test(c), ink = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgb = (c) => { ink.clearRect(0, 0, 1, 1); ink.fillStyle = '#000'; ink.fillStyle = c; ink.fillRect(0, 0, 1, 1); const d = ink.getImageData(0, 0, 1, 1).data; return d[3] < 40 ? [] : [d[0], d[1], d[2]]; };
  // the name at the top
  const brand = [...document.querySelectorAll('header a[href="/"],header a[href="' + location.origin + '/"],[class*="logo" i],[id*="logo" i],header h1')].map((e) => e.matches('img,svg') ? e : e.querySelector('img,svg') || e).filter((e) => { const b = box(e); return vis(e) && b.y < 260 && b.w > 24 && b.w < 520 && b.h > 10 && b.h < 200; })[0]; if (brand) keep('logo', brand);
  // the big picture near the top: a picture, a film, or a painted background
  const painted = (e) => { const s = getComputedStyle(e); return /url\(/.test(s.backgroundImage) && px(s.opacity) > .5; }, big = all.filter((e) => (e.matches('img,video,canvas,picture>img') || (e instanceof HTMLElement && painted(e))) && vis(e)).map((e) => [e, box(e)]).filter(([, b]) => b.y < 900 && b.w > 380 && b.h > 200).map(([e, b]) => [e, Math.min(b.w, 1280) * Math.min(b.h, 900) * (b.y < 420 ? 1 : .5)]).sort((a, b) => b[1] - a[1])[0]; if (big) keep('hero', big[0], !big[0].matches('img,video,canvas'));
  // the biggest words near the top
  const words = [...document.querySelectorAll('h1,h2,h3,p,span,strong,div')].filter((e) => !e.closest('[data-ppx]') && !head(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim().length > 1) && vis(e)).map((e) => { const s = getComputedStyle(e), t = T(e), b = box(e); return { e: e.closest('h1,h2,h3') || e, z: px(s.fontSize), t, b }; }).filter((o) => o.t.length > 2 && o.t.length < 110 && o.b.w > 90 && o.b.w <= 1290);
  const top = words.filter((o) => o.b.y < 1000).sort((a, b) => b.z * (b.e.localName === 'h1' ? 1.35 : 1) - a.z * (a.e.localName === 'h1' ? 1.35 : 1))[0] || words[0]; if (top) keep('head', top.e, false, T(top.e).slice(0, 110));
  // the buttons people press
  const B = [...document.querySelectorAll('a,button,[role="button"],input[type="submit"]')].filter((e) => !head(e) && !e.closest('footer,form[action*="search"]') && vis(e)).map((e) => { let q = e; const own = (n) => { const s = getComputedStyle(n); return !clear(s.backgroundColor) || px(s.borderTopWidth) > .9; }; if (!own(q) && q.firstElementChild && own(q.firstElementChild)) q = q.firstElementChild; const b = box(q); return { q, b, t: T(e) || e.value || '', ok: own(q) }; }).filter((o) => o.ok && o.t.length > 1 && o.t.length < 30 && o.b.w > 64 && o.b.w < 760 && o.b.h > 26 && o.b.h < 96 && o.b.y < 3600), seen = new Set(); for (const o of B) { const k = o.t.toLowerCase(); if (seen.has(k) || seen.size > 2 || o.q.closest('[data-ppx]')) continue; seen.add(k); keep('button', o.q, false, o.t); }
  // pictures for the shelves
  const src = new Set(), front = (e) => { const b = box(e), L = document.elementsFromPoint(b.x + b.w / 2, b.y + b.h / 2).filter((x) => x.matches('img,video') && vis(x)); return L.length ? L[0] : e; }, P = [...new Set(all.filter((e) => e.matches('img') && vis(e)).map(front))].filter((e) => e.matches('img,video') && !used.has(e) && vis(e)).map((e) => ({ e, b: box(e), s: (e.currentSrc || e.src || '').replace(/([?&])(w|width|h|height|q|quality|dpr|v|crop|auto|format|fm|fit)=[^&]*/g, '$1') })).filter((o) => o.b.w > 130 && o.b.h > 110 && o.b.w / o.b.h > .42 && o.b.w / o.b.h < 2.6 && o.b.y < 6000 && o.b.x > -20 && o.b.x + o.b.w < 1300 && !o.e.closest('footer')); P.sort((a, b) => (!!b.e.closest('a[href*="/product"]') - !!a.e.closest('a[href*="/product"]')) || a.b.y - b.b.y || a.b.x - b.b.x); let n = 0; for (const o of P) { if (n > 13) break; if (src.has(o.s)) continue; src.add(o.s); keep('pic', o.e, false, U.clean(o.e.alt || '').slice(0, 60)); n++; }
  // three more headlines, said further down
  const H = [...new Set(words.filter((o) => /^h[1-3]$/.test(o.e.localName) && !o.e.dataset.ppx && o.z >= 20).map((o) => o.e))].map((e) => ({ e, t: T(e), z: px(getComputedStyle(e).fontSize) })).filter((o) => o.t.length > 3 && o.t.length < 70 && !o.e.closest('footer') && !o.e.querySelector('[data-ppx]')), said = new Set([top ? T(top.e).toLowerCase() : '']); H.sort((a, b) => b.z - a.z); n = 0; for (const o of H) { if (n > 2) break; const k = o.t.toLowerCase(); if (said.has(k)) continue; said.add(k); keep('words', o.e, false, o.t); n++; }
  // the colours, by how much of the page they cover, with buttons counted for more
  const C = new Map(), add = (c, w) => { if (clear(c)) return; const v = rgb(c); if (v.length < 3 || c === 'rgb(0, 0, 238)' || c === 'rgb(85, 26, 139)') return; for (const [k, o] of C) if (Math.hypot(o.v[0] - v[0], o.v[1] - v[1], o.v[2] - v[2]) < 34) { o.w += w; return; } C.set(c, { v, w }); };
  for (const e of all.slice(0, 5000)) { const b = e.getBoundingClientRect(); if (b.width < 2 || b.height < 2 || b.top > 6400) continue; const s = getComputedStyle(e); if (s.visibility === 'hidden') continue; add(s.backgroundColor, Math.min(b.width * b.height, 6e5) * (e.matches('a,button,[role="button"]') ? 14 : 1)); if (e.childElementCount === 0 && e.textContent.trim()) add(s.color, e.textContent.trim().length * px(s.fontSize) * 9); if (e instanceof SVGElement && /^rgb/.test(s.fill)) add(s.fill, b.width * b.height * .5); }
  const page = getComputedStyle(document.body).backgroundColor; if (clear(page)) add('rgb(255, 255, 255)', 1e6);
  const colors = [...C.values()].sort((a, b) => b.w - a.w).slice(0, 14).map((o) => ({ v: o.v.map(Math.round), w: Math.round(o.w) }));
  const face = (e) => { if (!e) return ''; const L = getComputedStyle(e).fontFamily.split(',').map((f) => f.trim().replace(/^["']|["']$/g, '')); return L[0] || ''; }, fonts = [...new Set([face(top && top.e), face(document.querySelector('p') || document.body), face(document.body)].filter(Boolean))].slice(0, 3);
  const name = U.clean((document.querySelector('meta[property="og:site_name"]') || {}).content || '').slice(0, 40), text = document.body.innerText || '';
  return { out, facts: { name, title: U.clean(document.title).slice(0, 90), host: location.hostname.replace(/^www\./, ''), url: location.href, lang: (document.documentElement.lang || '').slice(0, 5), colors, fonts, words: (text.match(/[\p{L}\p{N}’'-]+/gu) || []).length, pics: [...document.images].filter((i) => i.getBoundingClientRect().width > 30).length, links: document.querySelectorAll('a[href]').length, tall: window.__full || document.documentElement.scrollHeight } };
}
/* Leaves one piece on an empty page. */
const alone = (i, self, sign) => { const D = document; let s = D.getElementById('pp-s'); if (!s) { s = D.createElement('style'); s.id = 'pp-s'; s.textContent = 'html.pp *,html.pp *::before,html.pp *::after{visibility:hidden!important;transition:none!important;animation-play-state:paused!important}html.pp,html.pp body{background:transparent!important}html.pp .ppv,html.pp .ppv::before,html.pp .ppv::after{visibility:visible!important}'; D.head.append(s); } D.querySelectorAll('.ppv').forEach((e) => e.classList.remove('ppv')); D.documentElement.classList.remove('pp'); const e = D.querySelector(`[data-pp="${i}"]`); if (!e) return null; const L = self ? [e] : [e, ...e.querySelectorAll('*')].filter((x) => getComputedStyle(x).visibility !== 'hidden'); L.forEach((x) => x.classList.add('ppv')); D.documentElement.classList.add('pp'); if (sign) { const g = D.createRange(); g.selectNodeContents(e); const a = g.getBoundingClientRect(), n = e.textContent.trim().split(/\s+/).length; if (a.width / a.height > sign * 1.42 && n > 2) { const w = Math.sqrt(a.width * a.height * 1.12 * sign); for (const [k, v] of [['width', `${Math.max(w, 120)}px`], ['max-width', 'none'], ['min-width', '0'], ['white-space', 'normal'], ['text-wrap', 'balance']]) e.style.setProperty(k, v, 'important'); e.querySelectorAll('br').forEach((x) => x.remove()); } const L2 = [...g.getClientRects()].filter((q) => q.width > 2), x0 = Math.min(...L2.map((q) => q.left)), y0 = Math.min(...L2.map((q) => q.top)), x1 = Math.max(...L2.map((q) => q.right)), y1 = Math.max(...L2.map((q) => q.bottom)); if (x1 > x0) return [x0 - 6, y0 - 4, x1 - x0 + 12, y1 - y0 + 8]; } const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; };
const whole = () => { document.documentElement.classList.remove('pp'); };

export async function cut(conn, url, emit) {
  const c = new Cdp(conn), ver = await c.send('Browser.getVersion'), v = /Chrome\/([\d.]+)/.exec(ver.product + ver.userAgent)?.[1] || '130.0.0.0'; emit({ t: 'step', s: 'open' });
  const { p, tall, close, shoo } = await ready(c, url, K, v); emit({ t: 'step', s: 'cut' });
  await p.ask((h) => { window.__full = Math.max(h, document.documentElement.scrollHeight); }, tall); let { out, facts } = await p.ask(choose);
  // some sites draw a curtain of their own first: wait for it to lift, then look again
  for (let i = 0; i < 2 && !out.some((o) => /^(hero|head)$/.test(o.k)); i++) { await new Promise((r) => setTimeout(r, 3500)); await shoo(); await p.ask(() => { document.querySelectorAll('[data-pp]').forEach((e) => { delete e.dataset.pp; delete e.dataset.ppx; }); }); ({ out, facts } = await p.ask(choose)); }
  const top = !out.some((o) => o.k === 'hero'); emit({ t: 'facts', ...facts });
  await p.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  let shown = 0;
  for (let i = 0; i < out.length; i++) {
    const o = out[i]; if (o.k === 'pic' && shown > 6) continue; try { const b = await p.ask(alone, i, !!o.self, o.k === 'head' ? 3.1 : o.k === 'words' ? 4.6 : 0); if (!b || b[2] < 6 || b[3] < 6) continue; const x = Math.max(0, b[0] - 4), y = Math.max(0, b[1] - 4), w = Math.min(1280 - x, b[2] + 8), h = Math.min(tall - y, b[3] + 8, o.k === 'hero' ? 900 : 1100); if (w < 8 || h < 8) continue; const most = { hero: 1500, head: 1500, pic: 620, logo: 640, button: 620, words: 1100 }[o.k], scale = Math.min(2.4, most / w, 1400 / h), take = () => p.photo({ format: 'webp', quality: 82, clip: { x, y, width: w, height: h, scale } }, 15000); let r = await take();
      // a picture that is painted by its neighbours comes out empty on its own: then it is photographed where it stands
      if ((o.k === 'pic' || o.k === 'hero') && r.data.length < w * scale * h * scale * .02) { await p.ask(whole); await p.send('Emulation.setDefaultBackgroundColorOverride', {}); const r2 = await take().catch(() => null); await p.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } }); if (r2 && r2.data.length > r.data.length * 1.5) r = r2; else if (o.k === 'pic') continue; }
      if (o.k === 'pic') shown++; emit({ t: 'piece', k: o.k, d: r.data, w: Math.round(w * scale), h: Math.round(h * scale), x: o.said }); } catch (e) { if (c.dead) throw e; }
  }
  await p.ask(whole); await p.send('Emulation.setDefaultBackgroundColorOverride', {}); if (top) { const r = await p.photo({ format: 'webp', quality: 80, clip: { x: 0, y: 0, width: 1280, height: Math.min(800, tall), scale: 1.1 } }, 15000).catch(() => null); if (r) emit({ t: 'piece', k: 'hero', d: r.data, w: 1408, h: Math.round(Math.min(800, tall) * 1.1), x: '' }); } // no single big picture: the first screen itself is the picture
  const long = await p.photo({ format: 'webp', quality: 70, clip: { x: 0, y: 0, width: 1280, height: tall, scale: .6 } }, 25000).catch(() => null); if (long) emit({ t: 'piece', k: 'long', d: long.data, w: 768, h: Math.round(tall * .6), x: '' });
  await close(); emit({ t: 'end' });
}

const TYPE = { 'content-type': 'application/x-ndjson; charset=utf-8', 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex' };
/** Cuts a page, or hands out the pieces cut earlier the same day. They stay in Cloudflare's cache for a day and nowhere else. */
export async function route(request, env, ctx, json) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const url = publicUrl(b?.url); for (const k of [...(url?.searchParams.keys() || [])]) if (/^(utm_|srsltid|gclid|gbraid|wbraid|gad_|fbclid|msclkid|ttclid|igsh|mc_|_ga|_gl|ref|si$)/i.test(k)) url.searchParams.delete(k); if (!url) return json({ error: 'bad_url' }, 400); if (!env.BROWSER || !env.LOVES) return json({ error: 'no_browser' }, 503);
  const store = typeof caches !== 'undefined' ? caches.default : null, key = new Request(`https://umangsaija.in/api/paper/cut?v=6&u=${encodeURIComponent(url.href)}`), old = store && await store.match(key); if (old) return new Response(old.body, { headers: { ...TYPE, 'cache-control': 'no-store', 'x-cut': 'earlier' } });
  if (!(await allowed(request, env, 'paper'))) return json({ error: 'slow_down' }, 429);
  const r = await env.LOVES.get(env.LOVES.idFromName('look:walk')).fetch('https://look.internal/', { method: 'POST', body: JSON.stringify({ op: 'paper', url: url.href }) }); if (!store || !ctx?.waitUntil) return r;
  const [a, z] = r.body.tee(); ctx.waitUntil((async () => { const t = await new Response(z).text(); if (/\{"t":"end"\}\s*$/.test(t)) await store.put(key, new Response(t.split('\n').filter((l) => !/^\{"t":"(queue|step)"/.test(l)).join('\n'), { headers: { ...TYPE, 'cache-control': 'public, max-age=86400' } })); })().catch(() => {})); return new Response(a, { headers: r.headers });
}
/** Runs next to the browser, inside the Durable Object that owns it. */
export const here = (m, env) => walkHere(m.url, env, async (conn, emit) => { try { await cut(conn, m.url, emit); } catch (e) { emit({ t: 'end', error: e.why || 'broke', why: String(e.note || e.message || '').slice(0, 160) }); } });
