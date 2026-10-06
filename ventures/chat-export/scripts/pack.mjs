// Zips extension/ into dist/threadport-<version>.zip for upload to the Chrome Web Store.
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ext = join(root, 'extension');
const { version } = JSON.parse(readFileSync(join(ext, 'manifest.json'), 'utf8'));
mkdirSync(join(root, 'dist'), { recursive: true });
const zip = join(root, 'dist', `threadport-${version}.zip`);
execFileSync('rm', ['-f', zip]);
execFileSync('zip', ['-r', '-q', zip, '.', '-x', '*.DS_Store'], { cwd: ext });
console.log(`wrote ${zip}`);
