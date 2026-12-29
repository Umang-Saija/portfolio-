import URLS from './files.json';
export const url = (n) => URLS[n];
const seen = {};
export const load = (n) => seen[n] || (seen[n] = new Promise((y) => { const e = document.createElement('script'); e.src = url(n); e.async = true; e.onload = () => y(1); e.onerror = () => { e.remove(); if (load[n]) y(0); else { load[n] = 1; setTimeout(() => { const f = document.createElement('script'); f.src = url(n); f.onload = f.onerror = () => y(1); document.head.append(f); }, 800); } }; document.head.append(e); }));
