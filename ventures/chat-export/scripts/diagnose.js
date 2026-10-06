// Paste into the browser DevTools console on a chat page that contains the test prompt.
// Read-only: it prints the page STRUCTURE (tag names, ids, classes, data-* attributes), never message text,
// makes no network requests and changes nothing on the page.
(() => {
  const PHRASE = 'Give a short answer about sorting in Python';
  const short = (v, n) => (v.length > n ? `${v.slice(0, n)}...` : v);
  const describe = (el) => {
    const bits = [];
    for (const a of el.attributes) {
      if (a.name === 'class') bits.push(`class="${short(a.value, 100)}"`);
      else if (/^(id|role|dir|data-.*|aria-.*)$/.test(a.name)) bits.push(`${a.name}="${short(a.value, 60)}"`);
    }
    return `<${el.tagName.toLowerCase()}${bits.length ? ` ${bits.join(' ')}` : ''}>`;
  };
  const chain = (el) => {
    const nodes = [];
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) nodes.unshift(n);
    return nodes.slice(-16).map((n, i) => `${'  '.repeat(i)}${describe(n)}`).join('\n');
  };
  const tally = (items) => {
    const m = new Map();
    items.forEach((k) => m.set(k, (m.get(k) || 0) + 1));
    return [...m].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, c]) => `  ${k}  x${c}`);
  };
  const deepest = (pred) => [...document.querySelectorAll('body *')].filter((e) => pred(e) && ![...e.children].some(pred))[0];

  const out = [`host: ${location.hostname}`, `title: ${document.title}`, `frames: ${window.frames.length}`, '', 'counts:'];
  for (const s of ['[data-message-author-role]', '[data-turn]', '[data-testid*="turn"]', '[data-testid*="message"]', '[data-message-id]', 'article', 'section', '.markdown', '.prose', '.whitespace-pre-wrap', 'user-query', 'model-response', 'pre', 'table', 'ol', 'main']) {
    out.push(`  ${s}: ${document.querySelectorAll(s).length}`);
  }
  out.push('', 'data-* attribute names on the page:', ...tally([...document.querySelectorAll('*')].flatMap((e) => [...e.attributes].map((a) => a.name).filter((n) => n.startsWith('data-')))));
  out.push('', 'data-testid values:', ...tally([...document.querySelectorAll('[data-testid]')].map((e) => e.getAttribute('data-testid').replace(/\d+/g, 'N'))));

  const show = (label, el) => out.push('', `${label}:`, el ? chain(el) : '  NOT FOUND (maybe inside a frame or shadow DOM)');
  show('your test prompt', deepest((e) => e.textContent.includes(PHRASE)));
  show('first code block (pre)', document.querySelector('pre'));
  show('first table', document.querySelector('table'));

  const text = out.join('\n');
  console.log(text);
  if (typeof copy === 'function') copy(text);
  return 'Report copied to your clipboard. Paste it into the chat.';
})()
