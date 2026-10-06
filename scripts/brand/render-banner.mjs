// Renders linkedin-banner.html to PNG at 1584x396 (LinkedIn's size) and 3168x792 (retina), plus a check image that
// overlays where LinkedIn draws the profile photo, so nothing important hides under it.
//   node scripts/brand/render-banner.mjs [out-dir] [check-dir] [type|portrait]
//   (out default: public/assets; check image only if check-dir is given; variant default: type = name only)
import { chromium } from '../film/node_modules/playwright-core/index.mjs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] || join(here, '..', '..', 'public', 'assets');
const check = process.argv[3];
const variant = process.argv[4] || 'type';
const suffix = variant === 'type' ? '' : `-${variant}`;

const browser = await chromium.launch();
for (const [scale, name] of [[1, `linkedin-banner${suffix}.png`], [2, `linkedin-banner${suffix}@2x.png`]]) {
  const page = await browser.newPage({ viewport: { width: 1584, height: 396 }, deviceScaleFactor: scale });
  await page.goto(pathToFileURL(join(here, 'linkedin-banner.html')).href + (variant === 'portrait' ? '#portrait' : ''));
  if (!(await page.evaluate(() => window.ready()))) throw new Error('fonts did not load');
  await page.screenshot({ path: join(out, name), clip: { x: 0, y: 0, width: 1584, height: 396 } });
  if (scale === 1) {
    // Desktop LinkedIn: the 160px profile photo sits 24px from the left and overlaps the banner's bottom edge.
    await page.evaluate(() => {
      const d = document.createElement('div');
      d.style.cssText = 'position:absolute;left:34px;top:262px;width:226px;height:226px;border-radius:50%;background:#7a8aa0;border:6px solid #fff;display:grid;place-items:center;font:700 22px sans-serif;color:#fff;z-index:99';
      d.textContent = 'your photo';
      document.getElementById('banner').appendChild(d);
    });
    if (check) await page.screenshot({ path: join(check, `banner-check${suffix}.png`), clip: { x: 0, y: 0, width: 1584, height: 396 } });
  }
  await page.close();
}
await browser.close();
console.log('wrote', join(out, `linkedin-banner${suffix}.png`), 'and @2x');
