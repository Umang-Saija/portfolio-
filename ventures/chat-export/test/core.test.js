import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConversation, safeFileName, speaker } from '../extension/lib/model.js';
import { toMarkdown, toJSON, toText, toHtml, renderConversationBody } from '../extension/lib/export.js';
import { markdownToHtml } from '../extension/lib/markdown-html.js';
import { buildHandoff, estimateTokens } from '../extension/lib/handoff.js';

const conv = {
  source: 'chatgpt',
  title: 'Sorting in Python',
  url: 'https://chatgpt.com/c/abc',
  exportedAt: '2026-10-12T09:30:00.000Z',
  messages: [
    { role: 'user', markdown: 'How do I sort a list?' },
    { role: 'assistant', markdown: 'Use `sorted()`:\n\n```python\nsorted([3, 1, 2])\n```' },
  ],
};

test('normalizeConversation drops empty messages, fixes roles, fills defaults', () => {
  const c = normalizeConversation({
    messages: [{ role: 'system', markdown: ' x ' }, { role: 'user', markdown: '   ' }, null, { role: 'user', markdown: 'hi\r\nthere' }],
  });
  assert.equal(c.title, 'Untitled conversation');
  assert.equal(c.source, 'unknown');
  assert.deepEqual(c.messages, [
    { role: 'assistant', markdown: 'x' },
    { role: 'user', markdown: 'hi\nthere' },
  ]);
  assert.equal(normalizeConversation(undefined).messages.length, 0);
});

test('speaker names', () => {
  assert.equal(speaker('user', 'claude'), 'You');
  assert.equal(speaker('assistant', 'claude'), 'Claude');
  assert.equal(speaker('assistant', 'gemini'), 'Gemini');
});

test('safeFileName slugifies and never returns an empty stem', () => {
  assert.equal(safeFileName('Sorting in Python!', 'md'), 'sorting-in-python.md');
  assert.equal(safeFileName('   ', 'json'), 'conversation.json');
  assert.equal(safeFileName('../../etc/passwd', 'md'), 'etc-passwd.md');
  assert.ok(safeFileName('x'.repeat(200), 'md').length <= 64);
});

test('toMarkdown layout', () => {
  const md = toMarkdown(conv);
  assert.match(md, /^# Sorting in Python\n/);
  assert.match(md, /Exported from ChatGPT on 2026-10-12/);
  assert.match(md, /Source: https:\/\/chatgpt\.com\/c\/abc/);
  assert.match(md, /## You\n\nHow do I sort a list\?/);
  assert.match(md, /## ChatGPT\n\nUse `sorted\(\)`:/);
  assert.ok(md.endsWith('```\n'));
});

test('toJSON round-trips through normalize', () => {
  const parsed = JSON.parse(toJSON(conv));
  assert.equal(parsed.messages.length, 2);
  assert.equal(parsed.title, 'Sorting in Python');
});

test('toText has speaker labels and no heading syntax added by us', () => {
  const t = toText(conv);
  assert.match(t, /\nYou:\nHow do I sort a list\?/);
  assert.match(t, /\nChatGPT:\nUse `sorted\(\)`/);
});

test('markdownToHtml: fenced code is escaped and language kept', () => {
  const html = markdownToHtml('```js\nif (a < b && c > d) {}\n```');
  assert.equal(html, '<pre><code class="language-js">if (a &lt; b &amp;&amp; c &gt; d) {}</code></pre>');
});

test('markdownToHtml: headings, emphasis, inline code, http links only', () => {
  const html = markdownToHtml('# T\n\nA **bold** and *it* with `x<y` and [ok](https://e.com/a?b=1&c=2) and [bad](javascript:alert(1)).');
  assert.match(html, /<h1>T<\/h1>/);
  assert.match(html, /<strong>bold<\/strong>/);
  assert.match(html, /<em>it<\/em>/);
  assert.match(html, /<code>x&lt;y<\/code>/);
  assert.match(html, /<a href="https:\/\/e\.com\/a\?b=1&amp;c=2" rel="noopener noreferrer">ok<\/a>/);
  assert.doesNotMatch(html, /href="javascript/);
  assert.doesNotMatch(html, /<a [^>]*>bad<\/a>/);
});

test('markdownToHtml: nested lists', () => {
  const html = markdownToHtml('- a\n  - a1\n  - a2\n- b\n\n1. one\n2. two');
  assert.equal(html, '<ul><li>a<ul><li>a1</li><li>a2</li></ul></li><li>b</li></ul>\n<ol><li>one</li><li>two</li></ol>');
});

test('markdownToHtml: table, blockquote, hr', () => {
  const html = markdownToHtml('| h1 | h2 |\n| --- | --- |\n| a | b |\n\n> quoted\n\n---');
  assert.match(html, /<table><thead><tr><th>h1<\/th><th>h2<\/th><\/tr><\/thead><tbody><tr><td>a<\/td><td>b<\/td><\/tr><\/tbody><\/table>/);
  assert.match(html, /<blockquote><p>quoted<\/p><\/blockquote>/);
  assert.match(html, /<hr>/);
});

test('HTML export never lets message or title content become live markup', () => {
  const evil = {
    source: 'claude',
    title: '<img src=x onerror=alert(1)>',
    messages: [
      { role: 'user', markdown: '<script>alert(1)</script> <b onclick="x()">hi</b>' },
      { role: 'assistant', markdown: '[x](https://a.com" onmouseover="alert(1))\n\n```\n</pre><script>1</script>\n```' },
    ],
  };
  const html = toHtml(evil);
  const body = renderConversationBody(evil);
  for (const out of [html, body]) {
    assert.doesNotMatch(out, /<script>alert/);
    assert.doesNotMatch(out, /<img src=x/);
    assert.doesNotMatch(out, /<b onclick/);
    assert.doesNotMatch(out, /<\/pre><script>/);
    assert.doesNotMatch(out, /href="https:\/\/a\.com" onmouseover/);
  }
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
});

test('buildHandoff: includes header, transcript and token estimate', () => {
  const h = buildHandoff(conv);
  assert.match(h.text, /continuing a conversation I started in ChatGPT/);
  assert.match(h.text, /User:\nHow do I sort a list\?/);
  assert.match(h.text, /Assistant:\nUse `sorted\(\)`/);
  assert.match(h.text, /--- END TRANSCRIPT ---\n$/);
  assert.equal(h.omitted, 0);
  assert.equal(h.tokens, estimateTokens(h.text));
});

test('buildHandoff: drops oldest messages first when over budget, keeps newest', () => {
  const long = {
    source: 'gemini',
    title: 'Long',
    messages: Array.from({ length: 40 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', markdown: `message ${i} ` + 'x'.repeat(400) })),
  };
  const h = buildHandoff(long, { maxTokens: 1500 });
  assert.ok(h.omitted > 0);
  assert.match(h.text, /earlier messages? left out/);
  assert.match(h.text, /message 39 /);
  assert.doesNotMatch(h.text, /message 0 /);
  assert.ok(h.tokens <= 1500, `tokens ${h.tokens}`);
});

test('buildHandoff: a single oversized message is cut from the front, not dropped', () => {
  const one = { source: 'claude', title: 'Big', messages: [{ role: 'user', markdown: 'START ' + 'y'.repeat(20000) + ' END' }] };
  const h = buildHandoff(one, { maxTokens: 1000 });
  assert.match(h.text, /earlier part of this message cut/);
  assert.match(h.text, / END\n/);
  assert.ok(h.tokens <= 1000, `tokens ${h.tokens}`);
});
