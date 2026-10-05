import Lenis from 'lenis';
import { gsap, ScrollTrigger, reducedMotion } from './gsap';

let lenis = null;
let tick = null;

/**
 * One loop to rule them all: Lenis is driven from GSAP's ticker and
 * ScrollTrigger is updated on every Lenis scroll, so they never disagree.
 * With reduced motion we skip smooth-scroll entirely and use native scroll.
 */
export function initScroll() {
  if (lenis || reducedMotion()) return null;
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false, anchors: false });
  lenis.on('scroll', ScrollTrigger.update);
  tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;
  return lenis;
}

export function destroyScroll() {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
  tick = null;
  delete window.__lenis;
}

export const getLenis = () => lenis;

export function stopScroll() {
  if (lenis) lenis.stop();
  else document.documentElement.style.overflow = 'hidden';
}

export function startScroll() {
  if (lenis) lenis.start();
  else document.documentElement.style.overflow = '';
}

/** Smooth-scroll to a section id (or 'top' / 'bottom'). */
export function scrollToId(id, opts = {}) {
  const target = id === 'top' ? 0 : id === 'bottom' || id === 'contact' ? document.documentElement.scrollHeight : document.getElementById(id);
  if (target === null || target === undefined) return;
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts });
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target });
  } else {
    target.scrollIntoView();
  }
}
