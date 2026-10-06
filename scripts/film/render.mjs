// Renders film.html to video. The GSAP timeline is paused and seeked frame by frame, so output is deterministic.
//
//   node render.mjs --work <dir> --events                 cue list for the sound design, into <dir>/events.json
//   node render.mjs --work <dir> [--preview 1.5,5,12]   stills only, into <dir>/preview-<t>.png
//   node render.mjs --work <dir>                          full render into <dir>/master.mp4 and web derivatives
//
// <dir> must hold timing.json (and, for a full render, mix.wav) from v2/prepare.py and v2/music.py. --page picks the
// film page (default v2/film.html).
import { chromium } from 'playwright-core';
import { spawn, execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};
const work = arg('work');
if (!work) throw new Error('--work <dir> is required');
const preview = arg('preview');
const FPS = 30;

const timing = JSON.parse(readFileSync(join(work, 'timing.json'), 'utf8'));

// Serve the repo over http so the page can read image pixels (canvas refuses file:// images as cross-origin).
const root = join(here, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const p = normalize(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!p.startsWith(root) || !existsSync(p) || !statSync(p).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
  res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const pageUrl = `http://127.0.0.1:${server.address().port}/scripts/film/${arg('page') || 'v2/film.html'}`;

// The headless browser occasionally dies mid-render. The timeline is deterministic, so on any failure we start a
// fresh browser, rebuild the page and re-render the same frame.
let browser;
let page;
async function open() {
  await browser?.close().catch(() => {});
  browser = await chromium.launch({ args: ['--disable-gpu', '--disable-dev-shm-usage'] });
  page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  await page.goto(pageUrl);
  const built = await page.evaluate((t) => window.build(t), timing);
  if (!(await page.evaluate(() => window.ready()))) throw new Error('fonts did not load');
  return built;
}
const within = (p, ms, what) =>
  Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(`${what} timed out`)), ms))]);

const built = await open();
console.log(`timeline ${built.duration.toFixed(2)}s, film ${timing.total}s`);

async function shot(t) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      await within(page.evaluate((s) => { window.__seek(s); }, t), 10000, 'seek');
      return await within(page.screenshot({ type: 'png' }), 15000, 'screenshot');
    } catch (e) {
      if (attempt >= 4) throw e;
      console.error(`frame at ${t.toFixed(3)}s failed (${e.message}); restarting browser, attempt ${attempt + 1}`);
      await within(open(), 60000, 'restart');
    }
  }
}

if (process.argv.includes('--events')) {
  const events = await page.evaluate(() => window.__events || []);
  writeFileSync(join(work, 'events.json'), JSON.stringify(events.sort((a, b) => a.t - b.t), null, 1));
  console.log(`events: ${events.length}`);
  await browser.close();
  server.close();
  process.exit(0);
}

if (preview !== undefined) {
  for (const t of preview.split(',').map(Number)) {
    writeFileSync(join(work, `preview-${t.toFixed(2)}.png`), await shot(t));
    console.log(`preview ${t}s`);
  }
  await browser.close();
  server.close();
  process.exit(0);
}

// Full render: PNG frames piped to ffmpeg with the loudness-normalised mix.
const master = join(work, 'master.mp4');
const ff = spawn('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
  '-i', join(work, 'mix.wav'),
  '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
  '-shortest', '-movflags', '+faststart', master,
], { stdio: ['pipe', 'inherit', 'inherit'] });
const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`)))));

const frames = Math.ceil(timing.total * FPS);
const t0 = Date.now();
for (let f = 0; f < frames; f += 1) {
  const buf = await shot(f / FPS);
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if (f % 150 === 0) console.log(`frame ${f}/${frames} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
}
ff.stdin.end();
await done;
await browser.close();
server.close();
console.log(`master written: ${master}`);

// Web derivatives, the shapes the Film section already expects.
const run = (args) => execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...args], { stdio: 'inherit' });
run(['-i', master, '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-profile:v', 'high', '-level', '3.2', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', join(work, 'intro-720.mp4')]);
run(['-i', master, '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libvpx-vp9', '-crf', '33', '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-c:a', 'libopus', '-b:a', '96k', join(work, 'intro-720.webm')]);
run(['-ss', String(timing.posterAt ?? 2.6), '-i', master, '-frames:v', '1', '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libwebp', '-quality', '82', join(work, 'poster.webp')]);

// Captions from the script's on-screen text.
const ts = (s) => {
  const ms = Math.round(s * 1000);
  const h = String(Math.floor(ms / 3600000)).padStart(2, '0');
  const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
  const sec = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
  return `${h}:${m}:${sec}.${String(ms % 1000).padStart(3, '0')}`;
};
const vtt = ['WEBVTT', '', ...timing.lines.flatMap((l, i) => [String(i + 1), `${ts(l.start)} --> ${ts(l.end + 0.3)}`, l.show, ''])].join('\n');
writeFileSync(join(work, 'intro.en.vtt'), vtt);
console.log('derivatives written: intro-720.mp4, intro-720.webm, poster.webp, intro.en.vtt');
