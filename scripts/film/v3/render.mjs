// Renders v3/film.html ("GLASS") frame by frame. Deterministic: every frame is a pure function of t.
//
//   node v3/render.mjs --work <dir> --res 0.5 --preview 2,7.5,10.4        stills (dir needs timing.json from v2/prepare.py)
//   node v3/render.mjs --work <dir> --events                              cues for the score -> <dir>/events.json
//   node v3/render.mjs --work <dir> [--res 1] [--step 4 --offset 0]       frames -> <dir>/frames (resumable, split across workers)
//   node v3/render.mjs --work <dir> --encode                              frames + <dir>/mix.wav -> master.mp4, intro-720.mp4/.webm, poster.webp
import { chromium } from '../node_modules/playwright-core/index.mjs';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const has = (n) => process.argv.includes(`--${n}`);
const work = arg('work'); if (!work) throw new Error('--work <dir> is required');
const FPS = 30;
const timing = JSON.parse(readFileSync(join(work, 'timing.json'), 'utf8'));
const ext = arg('format', 'jpg');

if (has('encode')) {
  const run = (a) => execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...a], { stdio: 'inherit' });
  const master = join(work, 'master.mp4');
  run(['-framerate', String(FPS), '-i', join(work, 'frames', `%05d.${ext}`), '-i', join(work, 'mix.wav'), '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', master]);
  run(['-i', master, '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-profile:v', 'high', '-level', '3.2', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', join(work, 'intro-720.mp4')]);
  run(['-i', master, '-c:v', 'libvpx-vp9', '-crf', '32', '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-c:a', 'libopus', '-b:a', '96k', join(work, 'intro-720.webm')]);
  run(['-ss', String(arg('poster', 6.0)), '-i', master, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '84', join(work, 'poster.webp')]);
  for (const f of ['master.mp4', 'intro-720.mp4', 'intro-720.webm', 'poster.webp']) console.log(f, (statSync(join(work, f)).size / 1048576).toFixed(1), 'MB');
  process.exit(0);
}

const root = join(here, '..', '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer((req, res) => {
  const p = normalize(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!p.startsWith(root) || !existsSync(p) || !statSync(p).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/scripts/film/v3/${arg('page', 'nobody.html')}?res=${arg('res', 1)}`;

let browser; let page;
async function open() {
  await browser?.close().catch(() => {});
  browser = await chromium.launch({ args: ['--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.error('console:', m.text().slice(0, 240)); });
  await page.goto(url);
  return page.evaluate((t) => window.build(t), timing);
}
const within = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(`${what} timed out`)), ms))]);
async function shot(t, type) {
  for (let a = 1; ; a += 1) {
    try { await within(page.evaluate((s) => window.renderAt(s), t), 90000, 'render'); return await within(page.screenshot(type === 'png' ? { type } : { type: 'jpeg', quality: 93 }), 30000, 'screenshot'); }
    catch (e) { if (a >= 4) throw e; console.error(`frame ${t.toFixed(3)} failed (${e.message}); restarting`); await within(open(), 180000, 'restart'); }
  }
}
const t0 = Date.now();
await open();
console.log(`built in ${((Date.now() - t0) / 1000).toFixed(1)}s, film ${timing.total}s`);
if (has('events')) {
  const events = await page.evaluate(() => window.__events); const T = await page.evaluate(() => window.__T);
  writeFileSync(join(work, 'events.json'), JSON.stringify({ duration: timing.total, T, events }, null, 1));
  console.log(`events: ${events.length}`);
} else if (arg('preview')) {
  for (const t of arg('preview').split(',').map(Number)) { const s = Date.now(); writeFileSync(join(work, `p-${t.toFixed(2)}.png`), await shot(t, 'png')); console.log(`preview ${t}s ${((Date.now() - s) / 1000).toFixed(1)}s`); }
} else {
  const dir = join(work, 'frames'); mkdirSync(dir, { recursive: true });
  const total = Math.ceil(timing.total * FPS);
  const from = Math.round(Number(arg('from', 0)) * FPS); const to = Math.min(total, Math.round(Number(arg('to', timing.total)) * FPS));
  const step = Number(arg('step', 1)); const offset = Number(arg('offset', 0));
  for (let f = from + offset; f < to; f += step) {
    const file = join(dir, `${String(f + 1).padStart(5, '0')}.${ext}`);
    if (existsSync(file) && statSync(file).size > 1000) continue;
    writeFileSync(file, await shot(f / FPS, ext));
    if (f % 60 === 0) console.log(`frame ${f}/${to} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  console.log('frames done');
}
await browser.close(); server.close();
