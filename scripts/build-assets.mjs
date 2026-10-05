// Generates the optimised images the site uses. Run: node scripts/build-assets.mjs
// Source images stay where they are; outputs land in public/assets/v3.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const out = 'public/assets/v3';
await mkdir(path.join(out, 'badges'), { recursive: true });

// 1. Certification badges -> 560px WebP (keeps alpha).
const badges = [
  'istqb-ctfl', 'salesforce-associate', 'salesforce-administrator', 'salesforce-business-analyst',
  'copado-robotic-testing', 'salesforce-ai-associate', 'data-cloud-consultant',
  'shopify-solution-planning', 'agentforce-specialist', 'b2b-commerce-admin',
];
for (const name of badges) {
  await sharp(`public/assets/certifications/${name}.png`)
    .resize({ width: 560, height: 560, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 92 })
    .toFile(path.join(out, 'badges', `${name}.webp`));
}
// The Anthropic badge ships on a solid white square: flood-fill the background from the
// edges (the cream lettering inside the badge is enclosed, so it is untouched).
{
  const { data, info } = await sharp('public/assets/certifications/claude-architect.png').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const near = (i) => Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) > 226 || data[i * 4 + 3] < 8;
  const seen = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) { stack.push(x, (h - 1) * w + x); }
  for (let y = 0; y < h; y++) { stack.push(y * w, y * w + w - 1); }
  while (stack.length) {
    const i = stack.pop();
    if (seen[i] || !near(i)) continue;
    seen[i] = 1;
    const x = i % w, y = (i - x) / w;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  // clear the background and soften the fringe: pixels touching it fade by how light they are
  for (let i = 0; i < w * h; i++) {
    if (seen[i]) { data[i * 4 + 3] = 0; continue; }
    const x = i % w, y = (i - x) / w;
    const edge = (x > 0 && seen[i - 1]) || (x < w - 1 && seen[i + 1]) || (y > 0 && seen[i - w]) || (y < h - 1 && seen[i + w]);
    if (edge) {
      const light = Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
      data[i * 4 + 3] = Math.round(255 * Math.max(0, Math.min(1, (235 - light) / 90)));
    }
  }
  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .resize({ width: 560, withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 95 })
    .toFile(path.join(out, 'badges', 'claude-architect.webp'));
}

await sharp('public/assets/certifications/Agentforce-Legend.png')
  .resize({ width: 640, withoutEnlargement: true })
  .webp({ quality: 88, alphaQuality: 92 })
  .toFile(path.join(out, 'badges', 'agentforce-legend.webp'));

// 2. Portrait cut-out (real alpha) -> WebP.
const cutout = 'public/umang_dennis_cutout.png';
await sharp(cutout).resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 84, alphaQuality: 90 })
  .toFile(path.join(out, 'umang-cutout.webp'));

// 3. "Inspect" scan of the portrait: edge-detected, lime on transparent.
{
  const base = sharp(cutout).resize({ width: 760, withoutEnlargement: true });
  const { data: rgba, info } = await base.clone().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  // luminance
  const lum = new Float32Array(w * h);
  const alpha = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    lum[i] = 0.2126 * rgba[i * 4] + 0.7152 * rgba[i * 4 + 1] + 0.0722 * rgba[i * 4 + 2];
    alpha[i] = rgba[i * 4 + 3] / 255;
  }
  // slight blur then Sobel
  const blur = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x;
    blur[i] = (lum[i] * 4 + lum[i - 1] + lum[i + 1] + lum[i - w] + lum[i + w]) / 8;
  }
  const px = Buffer.alloc(w * h * 4);
  const lime = [198, 255, 61];
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    const i = y * w + x;
    const gx = -blur[i - w - 1] - 2 * blur[i - 1] - blur[i + w - 1] + blur[i - w + 1] + 2 * blur[i + 1] + blur[i + w + 1];
    const gy = -blur[i - w - 1] - 2 * blur[i - w] - blur[i - w + 1] + blur[i + w - 1] + 2 * blur[i + w] + blur[i + w + 1];
    const mag = Math.min(1, Math.sqrt(gx * gx + gy * gy) / 120);
    // silhouette rim: where alpha changes
    const ga = Math.abs(alpha[i + 1] - alpha[i - 1]) + Math.abs(alpha[i + w] - alpha[i - w]);
    const rim = Math.min(1, ga * 1.6);
    // faint tonal fill so it reads as a body, not just lines
    const tone = Math.pow(1 - lum[i] / 255, 1.4) * 0.22;
    const a = Math.min(1, (Math.pow(mag, 0.8) * 0.95 + rim + tone) * alpha[i]);
    px[i * 4] = lime[0]; px[i * 4 + 1] = lime[1]; px[i * 4 + 2] = lime[2]; px[i * 4 + 3] = Math.round(a * 255);
  }
  await sharp(px, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 64, alphaQuality: 70 })
    .toFile(path.join(out, 'umang-scan.webp'));
}

// 4. Studio portrait for the contact section.
await sharp('public/assets/portraits/umang-footer-studio.png')
  .resize({ width: 760, withoutEnlargement: true }).webp({ quality: 82 })
  .toFile(path.join(out, 'umang-studio.webp'));

// 5. Recommendation avatars.
for (const [src, name] of [['public/assets/testimonials/sara-goez.jpg', 'sara-goez'], ['public/assets/testimonials/aaron-maass.png', 'aaron-maass']]) {
  await sharp(src).resize({ width: 240, height: 240, fit: 'cover', position: 'attention' }).webp({ quality: 84 })
    .toFile(path.join(out, `${name}.webp`));
}

console.log('assets written to', out);
