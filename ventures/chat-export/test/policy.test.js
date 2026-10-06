import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ext = join(dirname(fileURLToPath(import.meta.url)), '..', 'extension');
const manifest = JSON.parse(readFileSync(join(ext, 'manifest.json'), 'utf8'));

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

test('manifest is MV3 with the smallest permission set that works', () => {
  assert.equal(manifest.manifest_version, 3);
  assert.deepEqual([...manifest.permissions].sort(), ['activeTab', 'scripting', 'storage']);
  assert.equal(manifest.host_permissions, undefined, 'no host permissions: nothing is read until the user clicks');
  assert.equal(manifest.content_scripts, undefined, 'no always-on content scripts');
  assert.equal(manifest.background, undefined);
  assert.ok(manifest.icons && manifest.icons['128']);
});

test('extension code contains no network calls or remote code (privacy promise is enforced, not just claimed)', () => {
  const codeFiles = walk(ext).filter((p) => /\.(js|html)$/.test(p));
  assert.ok(codeFiles.length >= 6);
  const banned = [/\bfetch\s*\(/, /XMLHttpRequest/, /\bWebSocket\b/, /sendBeacon/, /importScripts/, /\beval\s*\(/, /new Function\(/, /<script[^>]+src=["']https?:/i, /https?:\/\/[^"'\s)]*\.(js|css)\b/];
  for (const file of codeFiles) {
    const src = readFileSync(file, 'utf8');
    for (const re of banned) assert.doesNotMatch(src, re, `${file} matches ${re}`);
  }
});

test('no inline scripts or inline event handlers in extension pages (MV3 CSP)', () => {
  for (const file of walk(ext).filter((p) => p.endsWith('.html'))) {
    const src = readFileSync(file, 'utf8');
    assert.doesNotMatch(src, /<script(?![^>]*\bsrc=)[^>]*>/i, `${file} has an inline script`);
    assert.doesNotMatch(src, /\son[a-z]+\s*=/i, `${file} has an inline handler`);
  }
});
