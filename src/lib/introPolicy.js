/**
 * Decides whether the folding-phone intro plays.
 *
 * A first-time visitor sees it once. Refreshing, navigating back, or returning
 * within the window below lands straight on the hero.
 *
 * Override with ?intro=replay to force it, or ?intro=skip to suppress it.
 */

const SESSION_KEY = 'umang:intro:played';
const SEEN_KEY = 'umang:intro:lastPlayed';

/** A return visit after this long gets the intro again. */
export const REPLAY_AFTER_MS = 7 * 24 * 60 * 60 * 1000;

// Private browsing and blocked-storage settings throw on access rather than
// returning null, so every read and write has to tolerate failure.
function readStore(store, key) {
  try {
    return window[store].getItem(key);
  } catch {
    return null;
  }
}

function writeStore(store, key, value) {
  try {
    window[store].setItem(key, value);
  } catch {
    /* storage unavailable; the intro simply plays again next visit */
  }
}

export function shouldPlayIntro() {
  if (typeof window === 'undefined') return false;

  const override = new URLSearchParams(window.location.search).get('intro');
  if (override === 'replay') return true;
  if (override === 'skip') return false;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

  if (readStore('sessionStorage', SESSION_KEY)) return false;

  const last = Number(readStore('localStorage', SEEN_KEY));
  if (last && Date.now() - last < REPLAY_AFTER_MS) return false;

  return true;
}

export function markIntroPlayed() {
  if (typeof window === 'undefined') return;
  writeStore('sessionStorage', SESSION_KEY, '1');
  writeStore('localStorage', SEEN_KEY, String(Date.now()));
}
