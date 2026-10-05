import { useSyncExternalStore } from 'react';

/**
 * Tiny shared store for the "find the 5 bugs" game so the header pill and the
 * test bench stay in sync without lifting state through the whole app.
 */
export const TOTAL_BUGS = 5;
let found = [];
const subs = new Set();
const emit = () => subs.forEach((f) => f());

export const bugs = {
  get: () => found,
  add(id) { if (!found.includes(id)) { found = [...found, id]; emit(); } },
  reset() { found = []; emit(); },
  subscribe(f) { subs.add(f); return () => subs.delete(f); },
};

export const useBugs = () => useSyncExternalStore(bugs.subscribe, bugs.get, bugs.get);
