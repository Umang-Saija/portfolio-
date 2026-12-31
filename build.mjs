// Builds dist/: bundles src/, stamps file names with their content, and copies pages/ and public/.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
const D = 'dist', hash = (b) => createHash('sha256').update(b).digest('hex').slice(0, 8);
await rm(D, { recursive: true, force: true }); await cp('public', D, { recursive: true });
const out = async (entry, opts = {}) => (await build({ entryPoints: [entry], bundle: true, minify: true, write: false, format: 'iife', loader: { '.html': 'text' }, target: 'es2020', legalComments: 'eof', ...opts })).outputFiles[0].contents;
const put = async (name, ext, bytes) => { const f = `/s/${name}.${hash(bytes)}.${ext}`; await mkdir(join(D, 's'), { recursive: true }); await writeFile(D + f, bytes); return f; };
const map = {
  '%APP%': await put('app', 'js', await out('src/app.js')),
  '%PAGE%': await put('page', 'js', await out('src/page.js')),
  '%PREMIERE%': await put('premiere', 'js', await out('src/premiere.page.js')),
  '%MAKE%': await put('make', 'js', await out('src/make.js')),
  '%PAPER%': await put('paper', 'js', await out('src/paper.js')),
  '%CSS%': await put('site', 'css', await out('src/site.css', { external: ['/s/*'] })),
};
// the four letter files, for the pages that do not use the big style sheet
const woff = (await readdir('public/s')).filter((f) => f.endsWith('.woff2')), face = (fam, f, w) => `@font-face{font-family:'${fam}';src:url(/s/${woff.find((x) => x.startsWith(`${f}.`))}) format('woff2');font-weight:${w};font-display:swap}`;
map['%FONTS%'] = face('Saija Text', 'sta', '200 599') + face('Saija Text', 'stb', '600 900') + face('Saija', 'sj', '700 900') + face('Zal', 'zal', '200 900');
let n = 0;
for (const f of await readdir('pages', { recursive: true })) {
  if (!f.endsWith('.html')) continue;
  let t = await readFile(join('pages', f), 'utf8'); for (const [k, v] of Object.entries(map)) t = t.replaceAll(k, v);
  await mkdir(dirname(join(D, f)), { recursive: true }); await writeFile(join(D, f), t); n++;
}
console.log(`${n} pages`, map);
