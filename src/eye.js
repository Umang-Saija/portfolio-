// A real eye: lids with thickness, lashes that follow them, a wet surface, light that stays where the window is
const P2 = (a, b, c, d, t) => { const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; };
const lerp1 = (a, b, t) => a + (b - a) * t;
const n1 = (v) => v.toFixed(2);
const rnd = (i, m) => { const r = Math.sin(i * m) * 43758.5; return r - Math.floor(r); };
const UL = Array.from({ length: 74 }, (_, i) => { const t = .10 + .895 * i / 73, q = rnd(i, 12.9), g = rnd(Math.floor(i / 3), 5.3); return { t, l: (2.6 + 9.4 * Math.pow(Math.sin(Math.min(1, t * 1.02) * Math.PI * .56), 1.7)) * (.66 + .34 * q), s: (g - .5) * .55 + (q - .5) * .12, w: .30 + .16 * q }; });
const LL = Array.from({ length: 34 }, (_, i) => { const t = .16 + .80 * i / 33, q = rnd(i, 7.7), g = rnd(Math.floor(i / 2), 3.1); return { t, l: (1.3 + 3 * t) * (.65 + .5 * q), s: (g - .5) * .5, w: .17 }; });
export const lids = (o) => { const I = [4.5, 41], O = [95.5, 31.5], k = Math.min(1.15, o);
  const a = [23, 42.5 - 33 * k], b = [64, 41 - 38 * k], c = [76, 42 + 13.5 * k], d = [36, 46 + 11.5 * k]; return { I, O, a, b, c, d, k }; };
export const eyePaths = (o) => { const L = lids(o), { I, O, a, b, c, d, k } = L, cu = (p, q, r) => `${n1(p[0])} ${n1(p[1])} ${n1(q[0])} ${n1(q[1])} ${n1(r[0])} ${n1(r[1])}`, up = `M${I} C${cu(a, b, O)}`, lo = `C${cu(c, d, I)}`;
  const t = 7.5 + 3.2 * k, sk = `M${n1(I[0] - 2.6)} ${n1(I[1] + .8)} C${cu([a[0] - 5, a[1] - t], [b[0] + 1, b[1] - t * 1.08], [O[0] + 3.4, O[1] - 1.6])} C${cu([c[0] + 3, c[1] + 5.2], [d[0] - 4, d[1] + 5], [I[0] - 2.6, I[1] + .8])}Z`;
  const cr = `M${n1(I[0] + 5)} ${n1(I[1] - 6.5 * k - .6)} C${cu([a[0] - 1, a[1] - t * .60], [b[0] + 1, b[1] - t * .66], [O[0] - 3 + k, O[1] - 1.6 - 3.4 * k])}`;
  const li = `${up} C${cu([b[0] + 1, b[1] - 3.3], [a[0] - 1, a[1] - 1.5], I)}Z`;
  // each lash leaves the lid forwards, then curls up (or lies down when the eye is shut)
  const lash = (S, p, q, r, s, u) => S.map((h) => { const [x, y] = P2(p, q, r, s, h.t), sw = (h.t - .40) * 1.7 + h.s, kk = Math.min(1, k), l = h.l * (u ? .62 + .38 * kk : 1), up1 = u ? lerp1(.75, -1, kk) : .9, m = Math.hypot(sw, 1), dx = sw / m * l, dy = up1 / m * l, tx = x + dx * 1.12, ty = y + dy, qx = x + dx * .62, qy = y + (u ? dy * .22 + .5 * kk : dy * .55), w = h.w; return `M${n1(x - w)} ${n1(y + .4)}Q${n1(qx - w * .5)} ${n1(qy)} ${n1(tx)} ${n1(ty)}Q${n1(qx + w * .7)} ${n1(qy + w)} ${n1(x + w)} ${n1(y + .4)}Z`; }).join('');
  return { ap: `${up} ${lo}Z`, up, lo: `M${O} ${lo}`, sk, cr, li, ul: lash(UL, I, a, b, O, 1), ll: lash(LL, I, d, c, O, 0) }; };
