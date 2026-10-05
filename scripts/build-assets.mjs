// Prepares source images for the sticker pass and writes the small images the site uses directly.
// Run:  node scripts/build-assets.mjs && node scripts/build-stickers.mjs
// Originals stay where they are; intermediates land in scripts/.cache (git-ignored).
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const cache = 'scripts/.cache';
await mkdir(`${cache}/badges`, { recursive: true });
await mkdir('public/assets/v4/people', { recursive: true });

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
    .toFile(`${cache}/badges/${name}.webp`);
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
    .toFile(`${cache}/badges/claude-architect.webp`);
}

await sharp('public/assets/certifications/Agentforce-Legend.png')
  .resize({ width: 640, withoutEnlargement: true })
  .webp({ quality: 88, alphaQuality: 92 })
  .toFile(`${cache}/badges/agentforce-legend.webp`);

// 2. Portrait cut-out (real alpha) -> WebP, the source for the hero/contact sticker.
await sharp('public/umang_dennis_cutout.png').resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 84, alphaQuality: 90 })
  .toFile(`${cache}/umang-cutout.webp`);

// 3. Recommendation avatars.
for (const [src, name] of [['public/assets/testimonials/sara-goez.jpg', 'sara-goez'], ['public/assets/testimonials/aaron-maass.png', 'aaron-maass']]) {
  await sharp(src).resize({ width: 240, height: 240, fit: 'cover', position: 'attention' }).webp({ quality: 84 })
    .toFile(`public/assets/v4/people/${name}.webp`);
}

console.log('assets written');
