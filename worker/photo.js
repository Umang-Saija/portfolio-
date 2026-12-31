/**
 * One photograph of a public front page, for "A premiere for one person" (worker/premiere.js): once as a computer sees
 * it and once as a phone does. Pop-ups are closed, slow pictures are waited for, and nothing on the page is changed or
 * bought. `photograph(conn, url, emit)` needs only a DevTools connection, so the tests run the same code.
 */
import { Cdp, PAGE, Tab } from './walk.js';
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), MOST = 1800000; // one stored value may hold 2 MB
const bytes = (b64) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
const KIND = { wide: { w: 1280, h: 800, k: 1.25, tall: 3264 }, tall: { w: 390, h: 844, k: 2, tall: 2040, phone: 1 } };
export const fail = (why, note = '') => Object.assign(new Error(why), { why, note });

export async function photograph(conn, url, emit = () => {}, { limit = 80000 } = {}) {
  const c = new Cdp(conn), t0 = Date.now(), left = () => limit - (Date.now() - t0), ver = await c.send('Browser.getVersion'), v = /Chrome\/([\d.]+)/.exec(ver.product + ver.userAgent)?.[1] || '130.0.0.0', out = {};
  for (const [id, K] of Object.entries(KIND)) {
    if (id === 'tall' && left() < 14000) break; emit({ t: 'step', id, s: 'go' });
    try { out[id] = await one(c, url, K, v); emit({ t: 'step', id, s: 'ok' }); } catch (e) { if (id === 'wide' || !out.wide) throw e; emit({ t: 'step', id, s: 'no' }); } // the wide one alone is enough
  }
  return out;
}

/** A clean tab with the page open in it: pop-ups closed, slow pictures there, and the window as tall as the part we want. */
export async function ready(c, url, K, v) {
  const b = await c.send('Target.createBrowserContext', { disposeOnDetach: true }).catch(() => ({})), t = await c.send('Target.createTarget', { url: 'about:blank', ...(b.browserContextId ? { browserContextId: b.browserContextId } : {}) }), s = await c.send('Target.attachToTarget', { targetId: t.targetId, flatten: true }), p = new Tab(c, s.sessionId);
  const size = (h, k) => p.send('Emulation.setDeviceMetricsOverride', { width: K.w, height: h, deviceScaleFactor: k, mobile: !!K.phone, screenWidth: K.w, screenHeight: h }); p.sharp = () => size(K.h, K.k);
  // the helpers were written for a phone; on a computer they get a computer's window
  let src = String(PAGE); if (!K.phone) src = src.replace(/\[60,\s*195,\s*330\]/g, '[80,360,640,920,1200]').replace(/\b390\b/g, String(K.w)).replace(/\b844\b/g, String(K.h));
  const agent = K.phone ? `Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${v} Mobile Safari/537.36 UmangSaijaLook/1.0 (+https://umangsaija.in/look/)` : `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${v} Safari/537.36 UmangSaijaLook/1.0 (+https://umangsaija.in/look/)`;
  await Promise.all([p.send('Page.enable'), p.send('Runtime.enable'), p.send('Network.enable'), p.sharp(), ...(K.phone ? [p.send('Emulation.setTouchEmulationEnabled', { enabled: true })] : []), p.send('Emulation.setScrollbarsHidden', { hidden: true }), p.send('Emulation.setUserAgentOverride', { userAgent: agent }), p.send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__name=window.__name||((f)=>f);(${src})();` })]); await c.send('Browser.setDownloadBehavior', { behavior: 'deny' }).catch(() => {});
  try { await p.open(url, 20000); } catch (e) { throw fail('open', e.why || e.message); }
  await wait(1600); const A = await p.ask('about'), doc = [...p.req.values()].filter((r) => r.k === 'Document' && r.s)[0]; if (A.wall || [401, 403, 405, 406, 429, 430, 503].includes(doc?.s)) throw fail('blocked', String(doc?.s || '')); if (A.lock) throw fail('password'); if (doc?.s >= 400) throw fail('open', String(doc.s));
  const shoo = async () => { for (let i = 0; i < 3; i++) { const x = await p.ask('shoo').catch(() => null); if (!x) break; await wait(650); } await p.ask(() => window.__us.drop()).catch(() => 0); };
  await shoo(); await p.settle(1500);
  // down and up once, so that pictures which wait for a scroll arrive and things that fade in have done so
  await p.ask(async (most) => { const nap = (ms) => new Promise((r) => setTimeout(r, ms)), step = Math.round(innerHeight * .6), end = Date.now() + 9000; for (let y = 0; y < most && Date.now() < end; y += step) { window.scrollTo({ top: y, behavior: 'instant' }); await nap(330); if (scrollY < y - 40) break; } window.scrollTo({ top: 0, behavior: 'instant' }); await nap(700); }, K.tall).catch(() => {});
  await shoo();
  // a taller window for the photo. What is as tall as the window by design keeps the height it had; what floats at the bottom steps aside
  const tall = await p.ask((most) => { const L = (window.__pin = []); for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(); if (r.height > innerHeight * .3 && r.top < most) L.push([e, r.height]); const s = getComputedStyle(e); if (s.position === 'fixed' && r.top > innerHeight * .4) e.style.setProperty('visibility', 'hidden', 'important'); } return Math.min(most, Math.max(innerHeight, document.documentElement.scrollHeight)); }, K.tall);
  await size(tall, K.k); await wait(500);
  await p.ask(() => { for (const [e, h] of window.__pin) { if (!e.isConnected || !(e instanceof HTMLElement)) continue; if (e.getBoundingClientRect().height > h * 1.04 + 8) { e.style.setProperty('min-height', '0', 'important'); e.style.setProperty('max-height', 'none', 'important'); e.style.setProperty('height', `${h}px`, 'important'); } } window.scrollTo(0, 0); }).catch(() => {});
  await p.ask(async () => { const end = Date.now() + 4000; while (Date.now() < end && [...document.images].some((i) => !i.complete && i.getBoundingClientRect().top < innerHeight)) await new Promise((r) => setTimeout(r, 150)); await new Promise((r) => setTimeout(r, 700)); }).catch(() => {}); await shoo(); await p.settle(1200);
  return { p, tall, shoo, size, close: () => c.send('Target.closeTarget', { targetId: t.targetId }).catch(() => {}) };
}

async function one(c, url, K, v) {
  const { p, tall, close } = await ready(c, url, K, v);
  if (await p.ask(() => document.body.innerText.trim().length < 20 && document.images.length < 2).catch(() => false)) throw fail('empty');
  let h = tall, pic = null; for (const [q, part] of [[80, 1], [62, 1], [48, 1], [55, .6], [45, .4]]) { h = Math.round(tall * part); const r = await p.photo({ format: 'webp', quality: q, clip: { x: 0, y: 0, width: K.w, height: h, scale: 1 } }, 20000); pic = bytes(r.data); if (pic.length < MOST) break; pic = null; }
  await close(); if (!pic) throw fail('empty', 'too heavy'); return { pic, w: Math.round(K.w * K.k), h: Math.round(h * K.k) };
}
