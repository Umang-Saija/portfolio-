import { Live } from '../src/live.js';
window.__hq = 1; const cv = document.querySelector('canvas'), L = new Live(cv, { dpr: 1, keep: 1 }); let W, H;
window.setup = async (i, w, h) => { W = w; H = h; cv.style.width = w + 'px'; cv.style.height = h + 'px'; L.size(w, h); await L.warm(i); };
window.shot = (i, f, n, fps, side, zoom) => { L.t = 3 + f / fps * (i === 4 ? 1.7 : 1); const u = Math.max(0, f / (n - 1)), k = .10 + .86 * u; L.input(Math.sin(u * 3) * .35, Math.sin(u * 2.2) * .25, false, 1 / fps); L.draw(i, k, { side, zoom, dt: 1 / fps }); return cv.toDataURL('image/jpeg', .95); };
