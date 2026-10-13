import { useEffect, useSyncExternalStore } from 'react';

/**
 * Love reacts. The Worker (/api/love) holds the real count, one heart per visitor per note. This store keeps every
 * heart on the page in step (the header pill and the panel at the end), updates at once on a click and settles on the
 * server's answer. If the API is unreachable (a local preview, an outage) the heart still works for this reader and is
 * remembered on this device, without a count.
 */
const state = new Map(); // note -> { count, loved, live, busy }
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());
const localKey = (note) => `love:${note}`;
const readLocal = (note) => { try { return localStorage.getItem(localKey(note)) === '1'; } catch { return false; } };
const writeLocal = (note, on) => { try { if (on) localStorage.setItem(localKey(note), '1'); else localStorage.removeItem(localKey(note)); } catch { /* private mode */ } };

// One stable object per note until it changes: useSyncExternalStore needs the same snapshot back between updates.
// A random id this browser keeps for the site, so a reader is one reader even when their phone changes network.
let visitor;
function visitorId() {
  if (visitor) return visitor;
  try { visitor = localStorage.getItem('love:visitor'); } catch { /* private mode */ }
  if (!visitor || !/^[A-Za-z0-9_-]{16,64}$/.test(visitor)) {
    visitor = (crypto.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`).replace(/[^A-Za-z0-9_-]/g, '');
    try { localStorage.setItem('love:visitor', visitor); } catch { /* private mode: one id per visit */ }
  }
  return visitor;
}

const get = (note) => {
  if (!state.has(note)) state.set(note, { count: null, loved: readLocal(note), live: false, busy: false, bumped: 0 });
  return state.get(note);
};
const set = (note, patch) => { state.set(note, { ...get(note), ...patch }); emit(); };
const asked = new Set();

async function load(note) {
  if (asked.has(note)) return;
  asked.add(note);
  try {
    const r = await fetch(`/api/love?note=${encodeURIComponent(note)}&v=${visitorId()}`, { headers: { accept: 'application/json' } });
    if (!r.ok) throw new Error(String(r.status));
    const { count, loved } = await r.json();
    set(note, { count, loved, live: true });
    writeLocal(note, loved);
  } catch {
    set(note, { live: false });
  }
}

export async function toggleLove(note) {
  const cur = get(note);
  if (cur.busy) return;
  const on = !cur.loved;
  set(note, { loved: on, busy: true, count: cur.count === null ? null : Math.max(0, cur.count + (on ? 1 : -1)), bumped: on ? Date.now() : cur.bumped });
  writeLocal(note, on);
  try {
    const r = await fetch('/api/love', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ note, on, v: visitorId() }) });
    if (!r.ok) throw new Error(String(r.status));
    const { count, loved } = await r.json();
    set(note, { count, loved, live: true, busy: false });
    writeLocal(note, loved);
  } catch {
    set(note, { busy: false, live: false });
  }
}

export function useLove(note) {
  useEffect(() => { load(note); }, [note]);
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l); },
    () => get(note),
    () => get(note),
  );
}
