// Renders film.html frame by frame. The page is deterministic in t, so every render is identical.
//
//   node render.mjs --work <dir> --preview 1.2,5,9.4        stills into <dir>/p-<t>.png
//   node render.mjs --work <dir> --events                   sound cues + bug motion into <dir>/events.json
//   node render.mjs --work <dir> [--from 0 --to 39]         frames into <dir>/frames/00001.png ... (resumable)
//   node render.mjs --work <dir> --encode                   frames + <dir>/mix.wav -> <dir>/the-bug.mp4
//   add --page journey-film.html for the 16:9 site film (THE JOURNEY OF AN ORDER)
import { chromium } from '../film/node_modules/playwright-core/index.mjs';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const has = (n) => process.argv.includes(`--${n}`);
const work = arg('work');
if (!work) throw new Error('--work <dir> is required');
mkdirSync(work, { recursive: true });
const FPS = 30;

if (has('encode')) {
  const out = join(work, arg('out', 'the-bug.mp4'));
  execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(work, 'frames', `%05d.${arg('format', 'png')}`), '-i', join(arg('audio', work), 'mix.wav'),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-maxrate', '5.2M', '-bufsize', '10M', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '4.1',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' });
  console.log(`encoded ${out} (${(statSync(out).size / 1048576).toFixed(1)} MB)`);
  process.exit(0);
}

const root = join(here, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const p = normalize(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!p.startsWith(root) || !existsSync(p) || !statSync(p).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
  res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
// --page journey-film.html renders the 16:9 site film; the default is the 4:5 LinkedIn film
const pageName = arg('page', 'film.html');
const wide = pageName !== 'film.html';
const url = `http://127.0.0.1:${server.address().port}/scripts/launch/${pageName}?res=${arg('res', 1)}${wide ? '&wide=1' : ''}${arg('query', '')}`;

let browser; let page;
async function open() {
  await browser?.close().catch(() => {});
  browser = await chromium.launch({ args: ['--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  page = await browser.newPage({ viewport: wide ? { width: 1280, height: 720 } : { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.error('console:', m.text().slice(0, 300)); });
  await page.goto(url);
  return page.evaluate(() => window.build());
}
const within = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(`${what} timed out`)), ms))]);
async function shot(t, type = 'png') {
  const opts = type === 'jpeg' ? { type, quality: 92 } : { type };
  for (let attempt = 1; ; attempt += 1) {
    try {
      await within(page.evaluate((s) => window.renderAt(s), t), 60000, 'render');
      return await within(page.screenshot(opts), 30000, 'screenshot');
    } catch (e) {
      if (attempt >= 4) throw e;
      console.error(`frame at ${t.toFixed(3)}s failed (${e.message}); restarting, attempt ${attempt + 1}`);
      await within(open(), 120000, 'restart');
    }
  }
}

const t0 = Date.now();
const built = await open();
console.log(`built in ${((Date.now() - t0) / 1000).toFixed(1)}s, film ${built.duration}s`);

if (has('events')) {
  const events = await page.evaluate(() => window.__events);
  const motion = await page.evaluate(() => window.__motion());
  writeFileSync(join(work, 'events.json'), JSON.stringify({ duration: built.duration, fps: FPS, events, motion }));
  console.log(`events: ${events.length}, motion frames: ${motion.length}`);
} else if (arg('preview')) {
  for (const t of arg('preview').split(',').map(Number)) {
    const s = Date.now();
    writeFileSync(join(work, `p-${t.toFixed(2)}.png`), await shot(t));
    console.log(`preview ${t}s in ${((Date.now() - s) / 1000).toFixed(1)}s`);
  }
} else {
  const dir = join(work, 'frames'); mkdirSync(dir, { recursive: true });
  const ext = arg('format', 'png');
  const from = Math.round(Number(arg('from', 0)) * FPS); const to = Math.min(Math.ceil(built.duration * FPS), Math.round(Number(arg('to', built.duration)) * FPS));
  const step = Number(arg('step', 1)); const offset = Number(arg('offset', 0));
  for (let f = from + offset; f < to; f += step) {
    const file = join(dir, `${String(f + 1).padStart(5, '0')}.${ext}`);
    if (existsSync(file) && statSync(file).size > 1000) continue;
    writeFileSync(file, await shot(f / FPS, ext === 'jpg' ? 'jpeg' : 'png'));
    if (f % 30 === 0) console.log(`frame ${f}/${to} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  console.log('frames done');
}
await browser.close();
server.close();
