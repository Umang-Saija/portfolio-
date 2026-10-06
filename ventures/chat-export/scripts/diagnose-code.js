// Paste into the browser DevTools console on a chat that contains the test reply (the one with a Python code block).
// Read-only and structure-only, like diagnose.js: prints tags, ids, classes and data-* attributes, never message text.
(() => {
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
    return nodes.slice(-10).map((n, i) => `${'  '.repeat(i)}${describe(n)}`).join('\n');
  };
  const has = (e) => e.textContent.includes('sorted(');
  const hits = [...document.querySelectorAll('body *')].filter((e) => has(e) && ![...e.children].some(has)).slice(0, 5);

  const out = ['counts:'];
  for (const s of ['code', 'pre', '.cm-editor', '.cm-line', '[class*="code" i]', '[class*="Code"]', 'h1', 'h2', 'h3', 'ol', 'ul', 'a[href]']) {
    out.push(`  ${s}: ${document.querySelectorAll(s).length}`);
  }
  hits.forEach((h, i) => out.push('', `element ${i + 1} containing the code text:`, chain(h)));
  if (!hits.length) out.push('', 'No element contains the code text (the reply may have no code block, or it is scrolled out of view).');
  const first = (sel, label) => {
    const el = document.querySelector(sel);
    out.push('', `${label}:`, el ? chain(el) : '  NOT FOUND');
  };
  first('h1, h2, h3', 'first heading');
  first('ol', 'first numbered list');

  const text = out.join('\n');
  console.log(text);
  if (typeof copy === 'function') copy(text);
  return 'Report copied to your clipboard. Paste it into the chat.';
})()
