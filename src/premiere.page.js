import { premiere } from './premiere.js';
const root = document.querySelector('.pm'), raw = document.getElementById('pd').textContent.trim(), clean = root.innerHTML; let now = null;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (raw && raw !== '{}') now = premiere(root, JSON.parse(raw));
else if (parent === window) location.replace('/');
else { // the preview on /make/: the same film, built again each time the words change
  document.addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault(); }, true);
  window.film = { get api() { return now; }, name: (v) => now?.name?.(v), show(data, at = 0, auto = false) { now?.end?.(); root.className = 'pm'; root.innerHTML = clean; now = premiere(root, data, { at, auto, tease: !at && !auto }); scrollTo(0, at * innerHeight); return now; } };
  parent.postMessage('film', location.origin);
}
