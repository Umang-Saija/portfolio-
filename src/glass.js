// Liquid glass: a rounded slab that really bends what is behind its edge. Chrome on a computer can bend the page itself;
// other browsers, phones included, get the same slab with frost and moving rims of light.
let BEND = /Chrom(e|ium)\//.test(navigator.userAgent) && matchMedia('(pointer: fine)').matches && window.CSS && CSS.supports('backdrop-filter', 'blur(1px)');
const FROST = 'blur(12px) saturate(1.7)', NS = 'http://www.w3.org/2000/svg';
let defs = null; const made = new Map();
// how far each point of the slab pushes the picture behind it: nothing in the middle, a lot at the rim
const lens = (w, h, r) => {
  const id = `lg${w}x${h}`; if (made.has(id)) return id; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data, b = Math.min(h * .5, 24), S = Math.min(64, h * .95);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const px = x + .5 - w / 2, py = y + .5 - h / 2, qx = Math.abs(px) - w / 2 + r, qy = Math.abs(py) - h / 2 + r, ox = Math.max(qx, 0), oy = Math.max(qy, 0), l = Math.hypot(ox, oy), sd = l + Math.min(Math.max(qx, qy), 0) - r; let nx = 0, ny = 0; if (l > 0) { nx = ox / l * Math.sign(px); ny = oy / l * Math.sign(py); } else if (qx > qy) nx = Math.sign(px); else ny = Math.sign(py); const t = Math.max(0, Math.min(1, 1 + sd / b)), m = 1 - Math.sqrt(1 - t * t * .985); d[i] = 128 - nx * m * 127; d[i + 1] = 128 - ny * m * 127; d[i + 2] = 128; d[i + 3] = 255; }
  g.putImageData(im, 0, 0); if (!defs) { const s = document.createElementNS(NS, 'svg'); s.setAttribute('aria-hidden', 'true'); s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; document.body.append(s); defs = s; }
  if (made.size > 40) { made.clear(); defs.innerHTML = ''; }
  const one = (n, k, row) => `<feDisplacementMap in="soft" in2="m" scale="${(S * k).toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="${n}0"/><feColorMatrix in="${n}0" values="${row}" result="${n}"/>`;
  const f = document.createElementNS(NS, 'filter'); for (const [k, v] of Object.entries({ id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' })) f.setAttribute(k, v);
  f.innerHTML = `<feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="soft"/>` + one('r', 1.10, '1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0') + one('g', 1, '0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0') + one('b', .90, '0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0') + '<feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen" result="all"/><feColorMatrix in="all" type="saturate" values="1.35"/>';
  defs.append(f); made.set(id, 1); return id;
};
const set = (e, v) => { e.style.backdropFilter = v; e.style.webkitBackdropFilter = v; };
export const glass = ({ root, on, off, touch, calm, hd, mbt }) => {
  // the slab behind the menu: the whole row at the top of a page, only the eye once you scroll
  const nav = hd.querySelector('nav'), gp = document.createElement('i'); gp.className = 'gp'; gp.setAttribute('aria-hidden', 'true'); hd.prepend(gp); const gLogo = gp.cloneNode(); gLogo.className = 'gp glogo'; hd.prepend(gLogo);
  const lay = () => { const e = mbt.getBoundingClientRect(), n = nav.getBoundingClientRect(), wide = nav.offsetParent !== null; hd.style.setProperty('--gf', (wide ? e.right - nav.offsetLeft - hd.getBoundingClientRect().left + 34 : e.width + 22).toFixed(0) + 'px'); hd.style.setProperty('--gl', (hd.querySelector('.nm0').offsetWidth + 36).toFixed(0) + 'px'); hd.style.setProperty('--gc', (e.width + 24).toFixed(0) + 'px'); };
  lay(); on(window, 'resize', lay); document.fonts?.ready.then(lay);
  const all = [gp, gLogo, ...root.querySelectorAll('.cap .go, .pf, .tl, .cur b, .lo-bar')]; all.forEach((e) => e.classList.add('gls'));
  const tm = new Map(), fit = (e) => { const w = Math.round(e.offsetWidth), h = Math.round(e.offsetHeight); if (w < 24 || h < 20) return; if (!BEND || w > 1900) return set(e, FROST); const r = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, h / 2, w / 2); set(e, `url(#${lens(w, h, r)})`); };
  const ro = new ResizeObserver((L) => L.forEach(({ target: e }) => { if (tm.has(e)) set(e, FROST); clearTimeout(tm.get(e)); tm.set(e, setTimeout(() => fit(e), 110)); })); all.forEach((e) => ro.observe(e)); off.push(() => ro.disconnect());
  // the light on the rim turns with the pointer, or with the scroll on a phone
  // smooth scrolling comes first: a device that cannot keep up gets plain frost, then a simple tint
  let la = -999, slow = 0, lvl = BEND ? 0 : 1; const ease = (dt) => { if (window.__glass || lvl > 1) return; slow = Math.max(0, Math.min(70, slow + (dt > .027 ? 1 : -1.5))); if (slow < 60) return; slow = 0; lvl++; BEND = false; if (lvl > 1) { root.classList.add('flat'); ro.disconnect(); } all.forEach((e) => set(e, lvl > 1 ? 'none' : FROST)); };
  return { frame(mx, my, dt) { ease(dt); const a = touch ? 210 + (scrollY * .12) % 360 : 200 + mx * 70 + my * 26; if (calm || Math.abs(a - la) < 1.5) return; la = a; root.style.setProperty('--la', a.toFixed(0) + 'deg'); } };
};
