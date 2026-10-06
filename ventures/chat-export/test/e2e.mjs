// End-to-end test: loads the real extension into Chromium, serves fixtures at the real chat hostnames
// (no network needed), and drives the popup and viewer.
//
// The shipped manifest has NO host permissions (activeTab only). In a test there is no toolbar click to grant
// activeTab, so the test copy of the extension adds host_permissions for the fixture hosts and a fixed key
// (so the extension id is known). Nothing else differs from what ships.
import { chromium } from 'playwright-core';
import { generateKeyPairSync, createHash } from 'node:crypto';
import { cpSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { extractConversation } from '../extension/lib/adapters.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fixture = (name) => readFileSync(join(root, 'test', 'fixtures', name), 'utf8');
const shots = join(root, 'store', 'screenshots');
mkdirSync(shots, { recursive: true });

// ---- build the test copy of the extension --------------------------------------------------------
const work = mkdtempSync(join(tmpdir(), 'threadport-e2e-'));
const extDir = join(work, 'extension');
cpSync(join(root, 'extension'), extDir, { recursive: true });
const { publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const der = publicKey.export({ type: 'spki', format: 'der' });
const extId = [...createHash('sha256').update(der).digest('hex').slice(0, 32)]
  .map((c) => String.fromCharCode(97 + parseInt(c, 16)))
  .join('');
const manifestPath = join(extDir, 'manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
manifest.key = der.toString('base64');
manifest.host_permissions = ['https://chatgpt.com/*', 'https://claude.ai/*', 'https://gemini.google.com/*'];
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

// ---- tiny harness ----------------------------------------------------------------------------------
let failed = 0;
async function step(name, fn) {
  try {
    await fn();
    console.log(`  ok   ${name}`);
  } catch (e) {
    failed += 1;
    console.log(`  FAIL ${name}\n       ${String(e.stack || e).split('\n').slice(0, 6).join('\n       ')}`);
  }
}

const context = await chromium.launchPersistentContext(join(work, 'profile'), {
  channel: 'chromium',
  headless: true,
  viewport: { width: 1280, height: 800 },
  acceptDownloads: true,
  args: [`--disable-extensions-except=${extDir}`, `--load-extension=${extDir}`],
});

const pages = {
  'https://chatgpt.com/c/demo': fixture('chatgpt.html'),
  'https://chatgpt.com/c/2026': fixture('chatgpt-2026.html'),
  'https://chatgpt.com/c/empty': '<!doctype html><title>ChatGPT</title><main></main>',
  'https://chatgpt.com/c/hostile': fixture('chatgpt-hostile.html'),
  'https://claude.ai/chat/demo': fixture('claude.html'),
  'https://gemini.google.com/app/demo': fixture('gemini.html'),
  'https://example.com/': '<!doctype html><title>Example</title><p>not a chat</p>',
};
await context.route(/^https:\/\/(chatgpt\.com|claude\.ai|gemini\.google\.com|example\.com)\//, (route) => {
  const body = pages[route.request().url()];
  return body
    ? route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body })
    : route.fulfill({ status: 404, body: 'not found' });
});

const open = async (url) => {
  const p = await context.newPage();
  await p.goto(url);
  return p;
};
const tabIdOf = async (helper, urlPattern) =>
  helper.evaluate(async (u) => (await chrome.tabs.query({ url: u }))[0].id, urlPattern);

// ---- adapters (the exact function the popup injects) ---------------------------------------------
console.log('adapters');
const EXPECTED_CHATGPT_ASSISTANT = [
  '## Sorting',
  '',
  'Use `sorted()` for a **new** list or *list.sort()* in place. See the [HowTo](https://docs.python.org/3/howto/sorting.html).',
  '',
  '1. Pick a key',
  '   - optional `key=len`',
  '2. Pass `reverse=True` if needed',
  '',
  '```python',
  'print(sorted([3, 1, 2]))',
  '',
  'print("done")',
  '```',
  '',
  '| Method | In place |',
  '| --- | --- |',
  '| sorted | no |',
  '| list.sort | yes |',
  '',
  '> Sorting is stable.',
  '',
  'Cost: $O(n \\log n)$',
].join('\n');

await step('ChatGPT: roles, title, hidden roles skipped, rich Markdown', async () => {
  const p = await open('https://chatgpt.com/c/demo');
  const r = await p.evaluate(extractConversation);
  assert.equal(r.ok, true);
  const c = r.conversation;
  assert.equal(c.source, 'chatgpt');
  assert.equal(c.title, 'Sorting in Python');
  assert.deepEqual(c.messages.map((m) => m.role), ['user', 'assistant']);
  assert.equal(c.messages[0].markdown, 'How do I sort a list in Python?\nAlso show me a table.');
  assert.equal(c.messages[1].markdown, EXPECTED_CHATGPT_ASSISTANT);
  assert.equal(c.url, 'https://chatgpt.com/c/demo');
  await p.close();
});

await step('ChatGPT (Oct 2026 live layout): units keyed :user/:assistant, reasoning text left out, code label kept', async () => {
  const p = await open('https://chatgpt.com/c/2026');
  const r = await p.evaluate(extractConversation);
  assert.equal(r.ok, true, JSON.stringify(r));
  const c = r.conversation;
  assert.equal(c.source, 'chatgpt');
  assert.equal(c.title, 'Python sorting overview');
  assert.deepEqual(c.messages.map((m) => m.role), ['user', 'assistant']);
  assert.equal(c.messages[0].markdown, 'Give a short answer about sorting in Python. Include a heading and a table.');
  for (const leaked of ['Thought for', 'SR-ONLY-TEXT', 'SUGGESTION-CHIP-TEXT', 'Available next action', 'utm_source']) {
    assert.ok(!c.messages[1].markdown.includes(leaked), `page chrome leaked into the export: ${leaked}`);
  }
  assert.equal(
    c.messages[1].markdown,
    [
      '## Python Sorting',
      '',
      'Python provides built-in sorting. **`sorted()`** returns a new list, while `.sort()` modifies the original. [Python sorting documentation](https://docs.python.org/3/howto/sorting.html)',
      '',
      '1. Use `sorted()` when you want a new list.',
      '   - The original list remains unchanged.',
      '2. Use `.sort()` when modifying the existing list is acceptable.',
      '',
      '```python',
      'print(sorted([3, 1, 2]))',
      '',
      'print("done")',
      '```',
      '',
      '| Method | In place |',
      '| --- | --- |',
      '| sorted() | No |',
      '| .sort() | Yes |',
    ].join('\n'),
  );
  await p.close();
});

await step('Claude: nested response nodes are not duplicated; user paragraphs kept', async () => {
  const p = await open('https://claude.ai/chat/demo');
  const r = await p.evaluate(extractConversation);
  assert.equal(r.ok, true);
  const c = r.conversation;
  assert.equal(c.source, 'claude');
  assert.equal(c.title, 'Refactor plan');
  assert.equal(c.messages.length, 2);
  assert.equal(c.messages[0].markdown, 'Plan a refactor\n\nfor the auth module');
  assert.equal(c.messages[1].markdown, 'Here is a **plan**:\n\n- Split the module\n- Add tests\n\n```ts\nexport const a = 1;\n```');
  await p.close();
});

await step('Gemini: custom elements, generic title falls back to the first question', async () => {
  const p = await open('https://gemini.google.com/app/demo');
  const r = await p.evaluate(extractConversation);
  assert.equal(r.ok, true);
  assert.equal(r.conversation.source, 'gemini');
  assert.equal(r.conversation.title, 'Explain DNS in one line');
  assert.deepEqual(r.conversation.messages.map((m) => m.markdown), [
    'Explain DNS in one line',
    'DNS maps names to **IP addresses**.',
  ]);
  await p.close();
});

await step('empty chat page and unsupported site report distinct errors', async () => {
  const e = await open('https://chatgpt.com/c/empty');
  assert.deepEqual(await e.evaluate(extractConversation), { ok: false, error: 'no-messages' });
  await e.close();
  const u = await open('https://example.com/');
  assert.deepEqual(await u.evaluate(extractConversation), { ok: false, error: 'unsupported-site' });
  await u.close();
});

// ---- popup and viewer ------------------------------------------------------------------------------
console.log('popup and viewer');
const chat = await open('https://chatgpt.com/c/demo');
const helper = await context.newPage();
await helper.goto(`chrome-extension://${extId}/viewer.html`);
const chatTab = await tabIdOf(helper, 'https://chatgpt.com/c/demo');
// Chrome hides tabs we have no host permission for from tabs.query({ url }), so find this one by diffing ids.
const allTabIds = () => helper.evaluate(async () => (await chrome.tabs.query({})).map((t) => t.id));
const before = await allTabIds();
const other = await open('https://example.com/');
const otherTab = (await allTabIds()).find((id) => !before.includes(id));
assert.ok(otherTab, 'could not find the example.com tab id');

const popupFor = async (tabId) => {
  const p = await context.newPage();
  await p.setViewportSize({ width: 340, height: 460 });
  await p.goto(`chrome-extension://${extId}/popup.html?tabId=${tabId}`);
  return p;
};

await step('popup finds the chat and offers actions', async () => {
  const p = await popupFor(chatTab);
  await p.waitForSelector('#actions:not([hidden])');
  assert.equal(await p.textContent('#status'), 'Found a ChatGPT chat.');
  assert.equal(await p.textContent('#summary'), 'Sorting in Python · 2 messages');
  assert.match(await p.textContent('#handoff-info'), /Handoff prompt is about \d+ tokens/);
  await p.screenshot({ path: join(shots, 'popup.png') });
  await p.close();
});

await step('popup downloads Markdown and JSON with safe file names', async () => {
  const p = await popupFor(chatTab);
  await p.waitForSelector('#actions:not([hidden])');
  const [md] = await Promise.all([p.waitForEvent('download'), p.click('#dl-md')]);
  assert.equal(md.suggestedFilename(), 'sorting-in-python.md');
  const text = readFileSync(await md.path(), 'utf8');
  assert.match(text, /^# Sorting in Python\n/);
  assert.match(text, /## You\n\nHow do I sort a list in Python\?/);
  assert.match(text, /## ChatGPT\n\n## Sorting/);
  const [js] = await Promise.all([p.waitForEvent('download'), p.click('#dl-json')]);
  assert.equal(JSON.parse(readFileSync(await js.path(), 'utf8')).messages.length, 2);
  await p.close();
});

await step('handoff button reports success', async () => {
  const p = await popupFor(chatTab);
  await p.waitForSelector('#actions:not([hidden])');
  await p.click('#handoff');
  await p.waitForFunction(() => /^Copied\./.test(document.getElementById('toast').textContent));
  await p.close();
});

await step('Save as PDF opens a viewer that renders the chat (screenshot saved for the store listing)', async () => {
  const p = await popupFor(chatTab);
  await p.waitForSelector('#actions:not([hidden])');
  const [viewer] = await Promise.all([context.waitForEvent('page'), p.click('#pdf')]);
  await viewer.waitForSelector('#doc h1');
  assert.equal(await viewer.textContent('#doc h1'), 'Sorting in Python');
  assert.equal(await viewer.locator('#doc section.msg').count(), 2);
  assert.equal(await viewer.locator('#doc table td').first().textContent(), 'sorted');
  assert.match(await viewer.locator('#doc pre code').first().textContent(), /print\(sorted/);
  await viewer.setViewportSize({ width: 1280, height: 800 });
  await viewer.screenshot({ path: join(shots, 'viewer.png') });
  await viewer.close();
  await p.close();
});

await step('popup on a non-chat tab explains itself instead of failing', async () => {
  const p = await popupFor(otherTab);
  await p.waitForFunction(() => document.getElementById('status').textContent.includes('works on ChatGPT'));
  assert.equal(await p.locator('#actions').isHidden(), true);
  await p.close();
});

await step('hostile chat content is shown as text and never executes', async () => {
  const bad = await open('https://chatgpt.com/c/hostile');
  const badTab = await tabIdOf(helper, 'https://chatgpt.com/c/hostile');
  const p = await popupFor(badTab);
  await p.waitForSelector('#actions:not([hidden])');
  const [viewer] = await Promise.all([context.waitForEvent('page'), p.click('#pdf')]);
  await viewer.waitForSelector('#doc h1');
  await viewer.waitForTimeout(400);
  assert.equal(await viewer.evaluate(() => window.__pwned), undefined, 'injected script ran');
  assert.equal(await viewer.locator('#doc img, #doc script').count(), 0, 'hostile tags became elements');
  assert.equal(await viewer.locator('#doc a[href^="javascript"]').count(), 0, 'javascript: link survived');
  assert.match(await viewer.textContent('#doc'), /<img src=x onerror=window\.__pwned=1>/);
  assert.equal(await viewer.locator('#doc a[href="https://ok.example/path"]').count(), 1);
  const [md] = await Promise.all([p.waitForEvent('download'), p.click('#dl-md')]);
  assert.match(readFileSync(await md.path(), 'utf8'), /<script>window\.__pwned=1<\/script>/);
  await viewer.close();
  await p.close();
  await bad.close();
});

await step('diagnostic snippet reports page structure only, never chat text', async () => {
  const p = await context.newPage();
  await p.addInitScript(() => {
    window.copy = (t) => {
      window.__copied = t;
    };
  });
  await p.goto('https://chatgpt.com/c/demo');
  await p.evaluate(() => {
    document.querySelector('.whitespace-pre-wrap').textContent = 'Give a short answer about sorting in Python. SECRET-USER-TEXT';
  });
  const returned = await p.evaluate(readFileSync(join(root, 'scripts', 'diagnose.js'), 'utf8'));
  assert.match(returned, /copied to your clipboard/);
  const report = await p.evaluate(() => window.__copied);
  assert.match(report, /host: chatgpt\.com/);
  assert.match(report, /\[data-message-author-role\]: 3/);
  assert.match(report, /your test prompt:[\s\S]*data-message-author-role="user"/);
  assert.match(report, /first code block \(pre\):[\s\S]*<pre>/);
  assert.match(report, /first table:[\s\S]*<table>/);
  for (const secret of ['SECRET-USER-TEXT', 'HowTo', 'hidden system note', 'print(sorted', 'list.sort']) {
    assert.ok(!report.includes(secret), `report leaked message text: ${secret}`);
  }
  await p.close();
});

await step('code-block diagnostic reports structure only, never chat text', async () => {
  const p = await context.newPage();
  await p.addInitScript(() => {
    window.copy = (t) => {
      window.__copied = t;
    };
  });
  await p.goto('https://chatgpt.com/c/2026');
  await p.evaluate(() => {
    document.querySelector('.cm-line').textContent = 'print(sorted([3, 1, 2]))  # SECRET-CODE-TEXT';
  });
  const returned = await p.evaluate(readFileSync(join(root, 'scripts', 'diagnose-code.js'), 'utf8'));
  assert.match(returned, /copied to your clipboard/);
  const report = await p.evaluate(() => window.__copied);
  assert.match(report, /\.cm-line: 3/);
  assert.match(report, /element 1 containing the code text:[\s\S]*class="cm-line"/);
  assert.match(report, /first numbered list:[\s\S]*<ol>/);
  for (const secret of ['SECRET-CODE-TEXT', 'Python provides', 'Thought for', 'original list remains']) {
    assert.ok(!report.includes(secret), `report leaked message text: ${secret}`);
  }
  await p.close();
});

await chat.close();
await other.close();
await helper.close();
await context.close();

console.log(failed ? `\n${failed} e2e step(s) failed` : '\nall e2e steps passed');
process.exit(failed ? 1 : 0);
