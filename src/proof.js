export const WIDE = 720;

/** A loop drawn round something with a red pen: a little uneven, and it overshoots where it closes. */
export function loop(w, h, seed) {
  const r = (i) => { const v = Math.sin(seed * 91.7 + i * 37.3) * 43758.5; return v - Math.floor(v) - .5; }, N = 14, pts = [], k = w > h * 2.4 ? .62 : .72, sg = (v) => Math.sign(v) * Math.pow(Math.abs(v), k);
  for (let i = 0; i <= N + 1; i++) { const a = -2.2 + i / N * Math.PI * 2, o = 1 + r(i) * .05 + (i > N - 1 ? .03 * (i - N + 1) : 0); pts.push([w / 2 + sg(Math.cos(a)) * w / 2 * o, h / 2 + sg(Math.sin(a)) * h / 2 * (o + r(i + 20) * .06)]); }
  let d = `M${pts[0].map((v) => v.toFixed(1))}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += `C${[p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]].map((v) => v.toFixed(1))}`; } return d;
}
