// Die-cut "sticker" treatment: a white outline plus a baked soft shadow around any image with alpha.
// Run: node scripts/build-stickers.mjs   (needs scripts/build-assets.mjs to have produced scripts/.cache first)
//
// The outline is an exact Euclidean dilation (Felzenszwalb distance transform), anti-aliased,
// so curves stay round instead of stepping like a square morphology kernel would.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const out = 'public/assets/v4';
await mkdir(`${out}/stickers`, { recursive: true });
const INF = 1e20;

/** 1-D squared distance transform (Felzenszwalb & Huttenlocher). */
function edt1d(f, n, d, v, z) {
  let k = 0;
  v[0] = 0; z[0] = -INF; z[1] = INF;
  for (let q = 1; q < n; q++) {
    let s;
    for (;;) {
      const p = v[k];
      s = ((f[q] + q * q) - (f[p] + p * p)) / (2 * q - 2 * p);
      if (s > z[k]) break;
      k--;
    }
    k++; v[k] = q; z[k] = s; z[k + 1] = INF;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    const p = v[k];
    d[q] = (q - p) * (q - p) + f[p];
  }
}

/** Distance (px) from every pixel to the nearest "inside" pixel. Inside pixels read 0. */
function distanceToInside(inside, w, h) {
  const g = new Float64Array(w * h);
  for (let i = 0; i < g.length; i++) g[i] = inside[i] ? 0 : INF;
  const n = Math.max(w, h);
  const f = new Float64Array(n), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = g[y * w + x];
    edt1d(f, h, d, v, z);
    for (let y = 0; y < h; y++) g[y * w + x] = d[y];
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = g[y * w + x];
    edt1d(f, w, d, v, z);
    for (let x = 0; x < w; x++) g[y * w + x] = Math.sqrt(d[x]);
  }
  return g;
}

async function sticker(src, dst, { width, outline, pad, shadow = 0.3, flatBottom = false, quality = 86, enhance = false }) {
  const { data: rgba, info } = await sharp(src)
    .resize({ width, withoutEnlargement: true }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bottom = flatBottom ? 0 : pad;
  const W = info.width + pad * 2;
  const H = info.height + pad + bottom;
  const dy = Math.round(pad * 0.32); // shadow drop

  // Subject on the padded canvas.
  const subject = Buffer.alloc(W * H * 4);
  const inside = new Uint8Array(W * H);
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const s = (y * info.width + x) * 4;
      const t = ((y + pad) * W + (x + pad)) * 4;
      let r = rgba[s], g = rgba[s + 1], b = rgba[s + 2];
      if (enhance) {
        // Lift the mid-tones (the photo is dark and flat), add gentle contrast and a touch of warmth + saturation.
        const lift = (v) => { const n = Math.pow(v / 255, 0.78); return n * n * (3 - 2 * n) * 0.35 + n * 0.65; };
        const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        r = L + (r - L) * 1.14; g = L + (g - L) * 1.1; b = L + (b - L) * 1.06;
        r = Math.min(255, 255 * lift(Math.max(0, r)) * 1.03); g = Math.min(255, 255 * lift(Math.max(0, g))); b = Math.min(255, 255 * lift(Math.max(0, b)) * 0.985);
      }
      subject[t] = r; subject[t + 1] = g; subject[t + 2] = b; subject[t + 3] = rgba[s + 3];
      if (rgba[s + 3] > 40) inside[(y + pad) * W + (x + pad)] = 1;
    }
  }
  // A flat-bottomed sticker continues its silhouette past the canvas edge so the outline doesn't wrap under it.
  const dist = distanceToInside(inside, W, H);

  // White die-cut layer: opaque within `outline` px of the subject, 1px anti-aliased edge.
  const cut = Buffer.alloc(W * H);
  for (let i = 0; i < cut.length; i++) cut[i] = Math.round(255 * Math.max(0, Math.min(1, outline + 0.5 - dist[i])));
  const whiteRgba = Buffer.alloc(W * H * 4, 255);
  for (let i = 0; i < cut.length; i++) whiteRgba[i * 4 + 3] = cut[i];

  // Soft shadow: the cut shape, blurred, tinted ink, dropped a little.
  const shadowAlpha = await sharp(cut, { raw: { width: W, height: H, channels: 1 } })
    .blur(Math.max(1, pad * 0.3)).extractChannel(0).raw().toBuffer();
  const shadowRgba = Buffer.alloc(W * H * 4);
  for (let i = 0; i < shadowAlpha.length; i++) {
    shadowRgba[i * 4] = 11; shadowRgba[i * 4 + 1] = 12; shadowRgba[i * 4 + 2] = 18;
    shadowRgba[i * 4 + 3] = Math.max(0, Math.round((shadowAlpha[i] - 6) * shadow)); // floor the faint tail so it never shows a box edge
  }

  const raw = { width: W, height: H, channels: 4 };
  await sharp({ create: { width: W, height: H + dy, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: shadowRgba, raw, top: dy, left: 0 },
      { input: whiteRgba, raw, top: 0, left: 0 },
      { input: subject, raw, top: 0, left: 0 },
    ])
    .webp({ quality, alphaQuality: 100 })
    .toFile(dst);
  const meta = await sharp(dst).metadata();
  console.log(dst, `${meta.width}x${meta.height}`);
}

// Hero portrait: flat bottom so it can sit on the sheet's lower edge.
await sticker('scripts/.cache/umang-cutout.webp', `${out}/umang-sticker.webp`, { width: 880, outline: 18, pad: 44, shadow: 0.3, flatBottom: true, quality: 86, enhance: true });

// Certification stickers.
const ids = [
  'istqb-ctfl', 'salesforce-associate', 'salesforce-administrator', 'salesforce-business-analyst',
  'copado-robotic-testing', 'salesforce-ai-associate', 'data-cloud-consultant',
  'shopify-solution-planning', 'agentforce-specialist', 'b2b-commerce-admin', 'claude-architect', 'agentforce-legend',
];
for (const id of ids) {
  await sticker(`scripts/.cache/badges/${id}.webp`, `${out}/stickers/${id}.webp`, { width: 420, outline: 10, pad: 26, shadow: 0.32, quality: 84 });
}
