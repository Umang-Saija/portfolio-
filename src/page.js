// What every page needs before its 3D arrives: a tiny template runner for the interactive bits, and the hearts on the notes.
class DCLogic { constructor(p) { this.props = p; this.state = {}; } setState(o) { Object.assign(this.state, o); this._up?.(); } }
const EV = { onclick: 'click', oninput: 'input', onchange: 'change', onsubmit: 'submit' };
const boot = (Page) => {
  const root = document.querySelector('#page'), c = new Page({}), ups = []; let vals = c.renderVals();
  const get = (p) => { p = p.trim(); return p === 'true' ? true : p === 'false' ? false : p.split('.').reduce((o, k) => (o == null ? o : o[k]), vals); };
  const walk = (n) => {
    if (n.nodeType !== 1) return;
    if (n.localName === 'x-t') { const f = () => { const v = String(get(n.dataset.k) ?? ''); if (n.textContent !== v) n.textContent = v; }; ups.push(f); f(); return; }
    if (n.localName === 'sc-if') { const f = () => { n.hidden = !get(n.getAttribute('value').replace(/[{}]/g, '')); }; ups.push(f); f(); }
    for (const a of [...n.attributes]) {
      const m = /^{{([^}]*)}}$/.exec(a.value); if (!m || n.localName === 'sc-if') continue;
      if (a.name === 'ref') { n.removeAttribute('ref'); get(m[1])(n); continue; }
      if (EV[a.name]) { n.removeAttribute(a.name); n.addEventListener(EV[a.name], (e) => get(m[1])(e)); continue; }
      const f = () => { const v = String(get(m[1]) ?? ''); if (a.name === 'value') { if (n.value !== v) n.value = v; } else if (n.getAttribute(a.name) !== v) n.setAttribute(a.name, v); }; ups.push(f); f();
    }
    [...n.children].forEach(walk);
  };
  c._up = () => { vals = c.renderVals(); ups.forEach((f) => f()); };
  walk(root); c.componentDidMount?.();
};
Object.assign(window, { DCLogic, boot });

// Hearts: the Worker (/api/love) keeps one per reader per note. Same storage keys as before, so earlier hearts still count.
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* private mode */ } } };
const visitor = () => { let v = store.get('love:visitor'); if (!v || !/^[A-Za-z0-9_-]{16,64}$/.test(v)) { v = (crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).replace(/[^A-Za-z0-9_-]/g, ''); store.set('love:visitor', v); } return v; };
document.addEventListener('DOMContentLoaded', () => {
  if (location.hash === '#book' && location.pathname === '/') { location.replace('/book/'); return; }
  document.querySelectorAll('[data-love]').forEach(async (box) => {
    const note = box.dataset.love, b = box.querySelector('button'), out = box.querySelector('.lvn'); let loved = store.get('love:' + note) === '1', count = null, busy = false;
    const draw = () => { b.setAttribute('aria-pressed', loved); b.querySelector('span').textContent = loved ? 'Loved, thank you' : 'Give it a heart'; out.textContent = count == null ? '' : count === 1 ? '1 heart so far' : count > 1 ? `${count} hearts so far` : ''; };
    const take = async (r) => { if (!r.ok) throw 0; const j = await r.json(); count = j.count; loved = j.loved; store.set('love:' + note, loved ? '1' : null); };
    draw(); b.addEventListener('click', async () => { if (busy) return; busy = true; loved = !loved; if (count != null) count = Math.max(0, count + (loved ? 1 : -1)); store.set('love:' + note, loved ? '1' : null); draw(); try { await take(await fetch('/api/love', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ note, on: loved, v: visitor() }) })); } catch { count = null; } busy = false; draw(); });
    try { await take(await fetch(`/api/love?note=${encodeURIComponent(note)}&v=${visitor()}`)); draw(); } catch { /* the heart still works on this device */ }
  });
});
