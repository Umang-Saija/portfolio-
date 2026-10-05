import { reducedMotion } from './gsap';

/**
 * Native scrolling. Smooth-scroll libraries add input lag; the browser's own
 * compositor-driven scroll is the most responsive thing we can offer, and
 * ScrollTrigger reads it directly.
 */
export function stopScroll() { document.documentElement.style.overflow = 'hidden'; }
export function startScroll() { document.documentElement.style.overflow = ''; }

/** Scroll to a section id (or 'top'). */
export function scrollToId(id) {
  const behavior = reducedMotion() ? 'auto' : 'smooth';
  if (id === 'top') return window.scrollTo({ top: 0, behavior });
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior });
  return undefined;
}
