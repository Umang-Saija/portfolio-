// Renders the field-note film and its social card. The GSAP timeline in film.html is paused and seeked frame by frame,
// so the output is deterministic, and every number on screen comes from src/blog/money.js.
//
//   node scripts/blog-film/render.mjs --preview 3,9,20     stills only, into <out>/preview-<t>.png
//   node scripts/blog-film/render.mjs                      film (mp4 + webm + poster), og.png and the test-kit CSV
//
// Uses playwright-core from scripts/film (run `npm install` there first) and ffmpeg on the PATH.
// --out <dir> defaults to public/assets/blog/where-did-the-cent-go.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { readFileSync, existsSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const { chromium } = createRequire(join(root, 'scripts/film/package.json'))('playwright-core');

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};
const out = arg('out') || join(root, 'public/assets/blog/where-did-the-cent-go');
const preview = arg('preview');
const FPS = 30;
mkdirSync(out, { recursive: true });

// The test kit's CSV, for readers without JavaScript. The BOM makes Excel read it as UTF-8.
// (only for the money note's films; the agent note's CSV comes from src/blog/agent-kit.js)
if (!arg('page') || arg('page') === 'papercut.html') {
  const { toCSV } = await import(join(root, 'src/blog/kit.js'));
  writeFileSync(join(out, 'money-test-kit.csv'), `\ufeff${toCSV()}\r\n`);
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const p = normalize(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!p.startsWith(root) || !existsSync(p) || !statSync(p).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
  res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ args: ['--disable-gpu', '--disable-dev-shm-usage'] });
const open = async (path, w, h, dsf = 1) => {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dsf });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  await page.goto(`${base}${path}`);
  await page.waitForFunction(() => typeof window.ready === 'function');
  if (!(await page.evaluate(() => window.ready()))) throw new Error('fonts did not load');
  return page;
};

const ffmpeg = (args, input) => new Promise((resolve, reject) => {
  const p = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: [input ? 'pipe' : 'ignore', 'inherit', 'inherit'] });
  p.on('exit', (c) => (c === 0 ? resolve() : reject(new Error(`ffmpeg exited ${c}`))));
  if (input) input(p.stdin);
});

const film = await open(`/scripts/blog-film/${arg('page') || 'film.html'}`, 1280, 720, arg('stills') ? 1.5 : 1);
const duration = await film.evaluate(() => window.__duration);

if (process.argv.includes('--events')) {
  // the film's sound cues, for music.py
  writeFileSync(join(out, 'cues.json'), JSON.stringify({ duration, score: await film.evaluate(() => window.__score || 'cent'), scenes: await film.evaluate(() => window.__scenes || null), cues: await film.evaluate(() => window.__cues || []) }, null, 1));
  console.log('cues written');
} else if (arg('stills')) {
  // Chapter illustrations for the article: named moments of the film (in film seconds), without captions, at 1.5x,
  // as WebP:  --stills receipt:4.5,split:10.2  ->  <out>/illo-receipt.webp, <out>/illo-split.webp
  for (const item of arg('stills').split(',')) {
    const [name, t] = item.split(':');
    await film.evaluate((f) => { window.__seek(window.__toOut ? window.__toOut(f) : f); document.getElementById('cap').style.visibility = 'hidden'; }, Number(t));
    const png = join(tmpdir(), `illo-${name}.png`);
    writeFileSync(png, await film.screenshot({ type: 'png' }));
    await ffmpeg(['-i', png, '-c:v', 'libwebp', '-quality', '80', join(out, `illo-${name}.webp`)]);
    console.log(`illo-${name}.webp`);
  }
} else if (preview) {
  for (const t of preview.split(',').map(Number)) {
    await film.evaluate((s) => window.__seek(s), t);
    writeFileSync(join(out, `preview-${t}.png`), await film.screenshot({ type: 'png' }));
    console.log(`preview ${t}s`);
  }
} else {
  const master = join(tmpdir(), 'cent-film-master.mp4'); // high-quality intermediate, never published
  const frames = Math.round(duration * FPS);
  await ffmpeg(['-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', master], async (stdin) => {
    for (let f = 0; f < frames; f++) {
      await film.evaluate((s) => window.__seek(s), f / FPS);
      const png = await film.screenshot({ type: 'png' });
      if (!stdin.write(png)) await new Promise((r) => stdin.once('drain', r));
      if (f % 150 === 0) console.log(`frame ${f}/${frames}`);
    }
    stdin.end();
  });
  // --audio <wav> muxes a soundtrack in (music.py writes one); without it the film is silent.
  const audio = arg('audio');
  const aIn = audio ? ['-i', audio] : [];
  await ffmpeg(['-i', master, ...aIn, '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    ...(audio ? ['-c:a', 'aac', '-b:a', '160k', '-shortest'] : ['-an']), join(out, 'film-720.mp4')]);
  await ffmpeg(['-i', master, ...aIn, '-c:v', 'libvpx-vp9', '-crf', '36', '-b:v', '0', '-row-mt', '1',
    ...(audio ? ['-c:a', 'libopus', '-b:a', '128k', '-shortest'] : ['-an']), join(out, 'film-720.webm')]);
  // The poster is the receipt scene with the caption hidden, so the Play button never sits on top of a caption.
  await film.evaluate(() => { window.__seek(window.__poster ?? 13.5); document.getElementById('cap').style.visibility = 'hidden'; });
  const still = join(tmpdir(), 'cent-film-poster.png');
  writeFileSync(still, await film.screenshot({ type: 'png' }));
  await ffmpeg(['-i', still, '-c:v', 'libwebp', '-quality', '82', join(out, 'poster.webp')]);
  console.log('film done');

  if (!process.argv.includes('--no-og')) {
    const og = await open(`/scripts/blog-film/${arg('og') || 'og.html'}`, 1200, 630);
    writeFileSync(join(out, 'og.png'), await og.screenshot({ type: 'png' }));
    console.log('og.png done');
  }
}

await browser.close();
server.close();
