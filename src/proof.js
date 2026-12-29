// The visitor's page, set again as one long paper proof: its own words, pictures and buttons, in their own order.
// Only text is copied (never code), so nothing from the page can run here.
import { nameOf, picture } from './checks.js';
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const clean = (t) => (t || '').replace(/\s+/g, ' ').trim(), cut = (t, n) => (t = clean(t), t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t);
const SKIP = 'script,style,template,noscript,svg,canvas,iframe,object,embed,dialog,[hidden],[aria-hidden="true"]', BTN = 'button,[role="button"],input[type="submit"],a[class*="btn"],a[class*="button"],a[class*="Button"],a.bt,a[class*="cta"]', FIELD = 'input,select,textarea', BLOCK = 'div,p,section,article,ul,ol,li,h1,h2,h3,h4,h5,h6,img,picture,form,table,figure,header,footer,main,nav,aside';
const ASIDE = /(^|[\s_-])(drawer|modal|popup|cart-notification|predictive-search|quick-?(view|add|shop)|lightbox|cookie|consent|localization|country-selector|price__sale|unit-price|badge)/i, FUSS = /^((previous|next|prev|slide (left|right)|pause|play|close|open|zoom|load|loading)\b.{0,24}|[\d/ ]+|\/ ?of ?\d*|regular price|sale price|unit price|\/ ?per|per|sold out|quantity|add|menu|search)$/i;
const off = (e) => e.matches(SKIP) || /(^|;)\s*(display\s*:\s*none|visibility\s*:\s*hidden)/i.test(e.getAttribute('style') || '') || /(^|\s)(visually-hidden|sr-only|screen-reader-text|skip-link|skip-to-content|hidden|hide|d-none)(\s|$)/.test(e.getAttribute('class') || '');
export const WIDE = 720;

export function proof(S, when) {
  const paper = el('div', 'lo-pp'), map = new Map(), boxes = new Map(), flow = []; let pics = 0, blocks = 0;
  let prev = null; const put = (e, node, into) => { if (!into && prev && e.className === prev.className && /^(P|SPAN|H\d)$/.test(e.tagName) && e.textContent && e.textContent === prev.textContent) { if (node) map.set(node, prev); return prev; } if (!into) prev = e; (into || paper).append(e); if (node) map.set(node, e); if (!into) flow.push([node, e]); blocks++; return e; };
  const img = (i, cls) => { const f = el('div', `lo-im ${cls || ''}`), p = picture(i, S.base), w = +i.getAttribute('width') || 0, h = +i.getAttribute('height') || 0, r = w > 20 && h > 20 ? Math.max(.7, Math.min(3.2, w / h)) : 1.4; f.style.aspectRatio = r.toFixed(3); f.append(el('span', '', cut(i.getAttribute('alt') || 'Picture', 60)));
    if (p && pics++ < 26) { const m = new Image(); m.referrerPolicy = 'no-referrer'; m.decoding = 'async'; m.alt = ''; m.onload = () => { if (m.naturalWidth > 2) f.classList.add('ok'); }; m.src = p.u; f.append(m); } return f; };
  // ---- the top: how the page looks before anyone opens it
  const parts = {}, top = el('div', 'lo-top'), host = S.url.hostname.replace(/^www\./, ''), bar = parts.address = el('div', 'lo-ad'); bar.append(parts.title = el('b', '', S.title ? cut(S.title, 34) : 'No title'), parts.path = el('span', '', cut(host + S.url.pathname.replace(/\/$/, ''), 54)));
  const g = parts.search = el('div', 'lo-gg'); g.append(el('small', '', 'In Google'), el('b', '', cut(S.title || host, 62)), el('p', '', cut(S.desc || 'No description', 150)));
  const w = parts.share = el('div', 'lo-wa'), wi = el('div', 'lo-im'); wi.append(el('span', '', S.share ? 'Picture' : 'No picture')); if (S.share) { const m = new Image(); m.referrerPolicy = 'no-referrer'; m.alt = ''; m.onload = () => wi.classList.add('ok'); m.src = S.share; wi.append(m); } w.append(el('small', '', 'Shared in a chat'), wi, el('b', '', cut(S.title || host, 40)));
  top.append(bar, g, w); paper.append(el('p', 'lo-sl', `Proof of ${host}, ${when}`), top); flow.push([null, top]);

  // ---- the page itself
  const links = (box, root, max, skip) => { let n = 0; const had = new Set([skip]); for (const a of root.querySelectorAll('a[href],button')) { if (n >= max) break; let o = a, bad = false; for (; o && o !== root; o = o.parentElement) if (off(o)) { bad = true; break; } const t = cut(nameOf(a), 24); if (bad || !t || had.has(t) || FUSS.test(t) || a.querySelector('img')) continue; had.add(t); n++; const s = el('span', '', t); box.append(s); map.set(a, s); } return n; };
  const brand = (L) => { const m = S.doc.querySelector('meta[property="og:site_name"]')?.getAttribute('content'), k = host.split('.')[0].replace(/[^a-z0-9]/gi, ''), c = [m, L?.getAttribute('alt'), ...S.title.split(/\s[|–—:·-]\s|[|:]/), host].map(clean).filter((t) => t && t.length < 28); if (m && clean(m).length < 28) return clean(m); return c.find((t) => t.toLowerCase().replace(/[^a-z0-9]/g, '').includes(k) || k.includes(t.toLowerCase().replace(/[^a-z0-9]/g, '')) && t.length > 2) || c[0] || host; };
  const nav = (h) => { const b = el('div', 'lo-nv'), L = [...h.querySelectorAll('img')].find((i) => !off(i) && picture(i, S.base)); const bn = brand(L); b.append(el('b', '', bn)); boxes.set(h, b); links(b, h, 7, bn); put(b, h); };
  const card = (li, row) => { const c = el('div', 'lo-cd'), i = [...li.querySelectorAll('img')].find((x) => !off(x)); if (i) { const f = img(i); c.append(f); map.set(i, f); } let n = 0; const had = new Set(), w2 = li.ownerDocument.createTreeWalker(li, 4); for (let t = w2.nextNode(); t && n < 4; t = w2.nextNode()) { const s = clean(t.data); if (s.length < 2 || !t.parentElement || FUSS.test(s) || had.has(s.toLowerCase())) continue; let o = t.parentElement, bad = false; for (; o && o !== li.parentElement; o = o.parentElement) if (off(o)) { bad = true; break; } if (bad) continue; had.add(s.toLowerCase()); const p = el(n ? 'p' : 'b', '', cut(s, 70)); c.append(p); if (!map.has(t.parentElement)) map.set(t.parentElement, p); n++; } boxes.set(li, c); map.set(li, c); row.append(c); blocks++; };
  const isCard = (e) => { if (!/^(li|article|div|a|section|figure)$/.test(e.localName) || !e.querySelector('img')) return false; const t = clean(e.textContent).length; return t > 3 && t < 420 && !e.querySelector('h1,header,footer,form[action*="search"]'); };
  const own = (n) => n.matches(BLOCK + ',' + BTN + ',' + FIELD + ',details,fieldset,video') || n.localName.includes('-') || !!n.querySelector(BLOCK + ',' + BTN + ',' + FIELD), text = (e) => clean([...e.childNodes].map((n) => (n.nodeType === 3 ? n.data : n.nodeType === 1 && !own(n) && !off(n) ? n.textContent : ' ')).join(''));
  const foots = [], MAX = 120; let full = false, headDone = false;
  const walk = (e, d = 0) => {
    if (off(e) || d > 60 || ASIDE.test(`${e.getAttribute('class') || ''} ${e.id}`) || e.localName.includes('-') && ASIDE.test(e.localName) || e.getAttribute('role') === 'dialog') return; if (blocks > MAX) { full = true; return; } const n = e.localName;
    if (n === 'footer' || e.getAttribute('role') === 'contentinfo') { foots.push(e); return; }
    if (n === 'header' || e.getAttribute('role') === 'banner' || (n === 'nav' && !headDone)) { if (!e.querySelector('h1') || e.querySelectorAll('a').length > 5) { if (headDone && !e.querySelector('a,button')) return; if (!headDone || n === 'header') { headDone = true; nav(e); } return; } }
    if (/^h[1-6]$/.test(n)) { const t = cut(e.textContent, 110); if (t) put(el('h' + Math.min(4, +n[1] + 1), `lo-h${Math.min(3, +n[1])}`, t), e); e.querySelectorAll('a').forEach((a) => map.set(a, map.get(e))); return; }
    if (n === 'img') { if (!/^data:/.test(e.getAttribute('src') || 'data:') || picture(e, S.base)) { const w3 = +e.getAttribute('width') || 999; put(img(e, w3 < 220 ? 'sm' : ''), e); } return; }
    if (n === 'video') { const f = el('div', 'lo-im'); f.style.aspectRatio = 1.9; f.append(el('span', '', 'Video')); put(f, e); return; }
    if (e.matches(BTN)) { const t = cut(nameOf(e), 40); if (t && !FUSS.test(t)) put(el('span', 'lo-bt', t), e); return; }
    if (e.matches(FIELD)) { if (/^(hidden|submit|checkbox|radio)$/.test(e.getAttribute('type') || '')) return; put(el('span', 'lo-fd', cut(e.getAttribute('placeholder') || nameOf(e) || ' ', 44)), e); return; }
    const kids = [...e.children].filter((c) => !off(c));
    // several alike things with pictures in a row: products, articles, categories
    const cards = kids.filter(isCard); if (cards.length >= 2 && cards.length >= kids.length * .6 && cards.every((c) => c.localName === cards[0].localName)) { const row = el('div', 'lo-rw'); put(row, e); boxes.set(e, row); cards.slice(0, 6).forEach((c) => card(c, row)); if (cards.length === 2 || cards.length === 4) row.classList.add('two'); return; }
    const t = text(e); if (t.length > 1 && !FUSS.test(t)) { const first = !kids.some((k) => k.matches(BLOCK) || k.querySelector(BLOCK)); const b = put(el('p', e.localName === 'a' ? 'lo-a' : t.length < 40 ? 'lo-sm' : '', cut(t, 230)), e); e.querySelectorAll('a,span,strong,em,b,i').forEach((a) => { if (!a.querySelector(BLOCK) && !map.has(a)) map.set(a, b); }); if (first && !e.querySelector(FIELD + ',' + BTN)) return; kids.filter(own).forEach((k) => walk(k, d + 1)); return; }
    kids.forEach((k) => walk(k, d + 1));
  };
  if (S.doc.body) walk(S.doc.body);
  if (!foots.length) { const f = S.doc.querySelector('footer,[class*="footer"]'); if (f && full) foots.push(f); }
  if (full) put(el('p', 'lo-mr', 'The proof is shortened here. The rest of the page was read too.'), foots[0] || null);
  for (const f of foots.slice(-1)) { const b = el('div', 'lo-ft'); boxes.set(f, b); links(b, f, 24); const n = [...f.querySelectorAll('*')].reverse().find((x) => /(©|\(c\)|copyright)[^]{0,40}20\d\d|20\d\d[^]{0,12}©/i.test(x.textContent) && clean(x.textContent).length < 160); if (n) { const s = el('p', '', cut(n.textContent, 90)); b.append(s); map.set(n, s); } put(b, f); }

  /** Where on the paper a piece of the page is. A piece that was not drawn gets its own small place, in the right order. */
  const place = (node) => {
    if (typeof node === 'string') return parts[node] || parts.address; if (map.has(node)) return map.get(node);
    const inn = [...node.querySelectorAll('*')].find((x) => map.has(x)); if (inn) return map.get(inn);
    const t = cut(nameOf(node) || node.textContent || '', 44), icon = node.matches(BTN + ',a'), chip = el('span', `lo-ch${t ? '' : ' no'}`, t || (icon ? 'No name' : node.localName === 'img' ? 'Picture' : 'Field')); map.set(node, chip);
    for (let p = node.parentElement; p; p = p.parentElement) { if (boxes.has(p)) { boxes.get(p).append(chip); return chip; } if (map.has(p) && !boxes.has(p) && p !== S.doc.body) { map.get(p).after(chip); return chip; } }
    let last = flow[0][1]; for (const [n, e] of flow) if (n && n.compareDocumentPosition(node) & 4) last = e; last.after(chip); return chip;
  };
  return { paper, place, host };
}

/** A loop drawn round something with a red pen: a little uneven, and it overshoots where it closes. */
export function loop(w, h, seed) {
  const r = (i) => { const v = Math.sin(seed * 91.7 + i * 37.3) * 43758.5; return v - Math.floor(v) - .5; }, N = 14, pts = [], k = w > h * 2.4 ? .62 : .72, sg = (v) => Math.sign(v) * Math.pow(Math.abs(v), k);
  for (let i = 0; i <= N + 1; i++) { const a = -2.2 + i / N * Math.PI * 2, o = 1 + r(i) * .05 + (i > N - 1 ? .03 * (i - N + 1) : 0); pts.push([w / 2 + sg(Math.cos(a)) * w / 2 * o, h / 2 + sg(Math.sin(a)) * h / 2 * (o + r(i + 20) * .06)]); }
  let d = `M${pts[0].map((v) => v.toFixed(1))}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += `C${[p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]].map((v) => v.toFixed(1))}`; } return d;
}
