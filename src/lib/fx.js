import { gsap } from './gsap';

const fine = () =>
  typeof matchMedia === 'function' &&
  matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Light-touch pointer effects, wired by delegation so nothing runs per element until the pointer is on it:
 *   [data-tilt="6"]   card leans toward the pointer (degrees)
 *   [data-glare]      with data-tilt: writes --gx/--gy (0..100) on the element for a moving shine
 *   [data-magnet]     button drifts a little toward the pointer
 * Only active with a mouse and when motion is allowed.
 */
export function initFx() {
  if (!fine()) return () => {};

  const onMove = (e) => {
    const t = e.target.closest?.('[data-tilt]');
    if (t) {
      const r = t.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const k = Number(t.dataset.tilt) || 6;
      gsap.to(t, { rotationY: px * k * 2, rotationX: -py * k * 2, transformPerspective: 900, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
      if (t.hasAttribute('data-glare')) {
        t.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);
        t.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
      }
    }
    const m = e.target.closest?.('[data-magnet]');
    if (m) {
      const r = m.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      gsap.to(m, { x: dx * 0.28, y: dy * 0.4, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
    }
  };

  const onOut = (e) => {
    const t = e.target.closest?.('[data-tilt]');
    if (t && !t.contains(e.relatedTarget)) {
      gsap.to(t, { rotationX: 0, rotationY: 0, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
      if (t.hasAttribute('data-glare')) { t.style.setProperty('--gx', '50%'); t.style.setProperty('--gy', '50%'); }
    }
    const m = e.target.closest?.('[data-magnet]');
    if (m && !m.contains(e.relatedTarget)) gsap.to(m, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' });
  };

  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerout', onOut, { passive: true });
  return () => {
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerout', onOut);
  };
}

/** Section-wide pointer parallax: `target` drifts opposite the pointer by up to `amp` px. */
export function pointerParallax(root, target, amp = 14) {
  if (!fine() || !root || !target) return () => {};
  const xTo = gsap.quickTo(target, 'x', { duration: 1, ease: 'power3' });
  const yTo = gsap.quickTo(target, 'y', { duration: 1, ease: 'power3' });
  const move = (e) => {
    const r = root.getBoundingClientRect();
    xTo(-((e.clientX - r.left) / r.width - 0.5) * amp * 2);
    yTo(-((e.clientY - r.top) / r.height - 0.5) * amp * 2);
  };
  const leave = () => { xTo(0); yTo(0); };
  root.addEventListener('pointermove', move, { passive: true });
  root.addEventListener('pointerleave', leave);
  return () => { root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', leave); };
}
