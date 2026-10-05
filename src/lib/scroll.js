import { reducedMotion } from './gsap';

/**
 * Native scrolling. Smooth-scroll libraries add input lag; the browser's own
 * compositor-driven scroll is the most responsive thing we can offer, and
 * ScrollTrigger reads it directly.
 */
export function initScroll() { return null; }
export function destroyScroll() {}
export const getLenis = () => null;

export function stopScroll() { document.documentElement.style.overflow = 'hidden'; }
export function startScroll() { document.documentElement.style.overflow = ''; }

/** Scroll to a section id (or 'top' / 'bottom'). */
export function scrollToId(id) {
  const behavior = reducedMotion() ? 'auto' : 'smooth';
  if (id === 'top') return window.scrollTo({ top: 0, behavior });
  if (id === 'bottom' || id === 'contact') return window.scrollTo({ top: document.documentElement.scrollHeight, behavior });
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior });
  return undefined;
}
