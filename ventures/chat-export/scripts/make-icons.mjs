// Renders extension/icons/icon{16,48,128}.png from one SVG using the installed Chromium.
import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'extension', 'icons');
mkdirSync(out, { recursive: true });

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="100%" height="100%">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f46e5"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>
  <rect width="128" height="128" rx="28" fill="url(#g)"/>
  <path d="M26 30h56a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12H56L38 100V84h-12A12 12 0 0 1 14 72V42a12 12 0 0 1 12-12z" fill="#fff"/>
  <circle cx="94" cy="92" r="24" fill="#fbbf24"/>
  <path d="M82 92h20M94 80l12 12-12 12" fill="none" stroke="#1b1b1f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const browser = await chromium.launch();
try {
  for (const size of [16, 48, 128]) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block}</style>${svg}`);
    writeFileSync(join(out, `icon${size}.png`), await page.screenshot({ omitBackground: true, type: 'png' }));
    await page.close();
    console.log(`icon${size}.png`);
  }
} finally {
  await browser.close();
}
