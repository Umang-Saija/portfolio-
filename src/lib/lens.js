/**
 * The inspect lens.
 *
 * One global lens (the pointer) reveals the "inspect" layer of every
 * registered <Inspectable>. A single ticker callback converts the lens into
 * per-element CSS variables, so the cost stays flat no matter how many
 * inspectables exist, and off-screen ones are skipped via IntersectionObserver.
 *
 * Touch / no-pointer: an inspectable marked `auto` drifts its own lens on a
 * slow Lissajous path. Reduced motion disables the drifting.
 */
import { gsap, reducedMotion } from './gsap';

const S = {
  x: -1000, y: -1000,        // smoothed lens centre (viewport px)
  tx: -1000, ty: -1000,      // target
  r: 0, tr: 0,               // smoothed / target radius
  base: 150,
  deep: 340,
  small: 38,
  down: false,
  hover: false,
  pointer: false,            // a fine pointer is currently inside the window
  enabled: true,
  ready: false,              // flips true once the preloader is done
  speed: 0,
  lastMoveAt: 0,
};

const regs = new Set();
const subscribers = new Set();
let started = false;
let stopFns = [];

export const lens = S;

export function subscribeLens(fn) {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

export function setLensReady(v) { S.ready = v; }

export function setLensEnabled(v) {
  S.enabled = v;
  document.documentElement.dataset.lens = v ? 'on' : 'off';
}

/**
 * Register an inspectable. `layer` is the clipped inspect layer element.
 * Returns a handle with `setPinned` and `unregister`.
 */
export function registerInspectable(el, layer, { auto = false, onFrame = null, autoRadius = 150 } = {}) {
  const reg = {
    el, layer, auto, onFrame, autoRadius,
    visible: false, pin: 0, sr: 0, shown: false, pinned: false,
    phase: Math.random() * 6.28,
  };
  const io = new IntersectionObserver(
    ([entry]) => { reg.visible = entry.isIntersecting; },
    { rootMargin: '120px 0px' },
  );
  io.observe(el);
  regs.add(reg);
  return {
    reg,
    setPinned(v) {
      reg.pinned = v;
      gsap.to(reg, { pin: v ? 1 : 0, duration: v ? 0.9 : 0.6, ease: v ? 'power3.inOut' : 'power3.out', overwrite: true });
    },
    unregister() { io.disconnect(); regs.delete(reg); },
  };
}

function isInteractive(t) {
  return !!(t && t.closest && t.closest('a, button, input, select, textarea, summary, [data-lens="small"]'));
}

export function startLens() {
  if (started) return () => {};
  started = true;
  document.documentElement.dataset.lens = S.enabled ? 'on' : 'off';

  const onMove = (e) => {
    if (e.pointerType === 'touch') return;
    S.pointer = true;
    const dx = e.clientX - S.tx;
    const dy = e.clientY - S.ty;
    S.speed = Math.min(1, Math.hypot(dx, dy) / 60);
    S.tx = e.clientX;
    S.ty = e.clientY;
    S.lastMoveAt = performance.now();
    if (S.x < -500) { S.x = S.tx; S.y = S.ty; } // first move: don't fly in from nowhere
  };
  const onOver = (e) => { S.hover = isInteractive(e.target); };
  const onDown = (e) => { if (e.pointerType !== 'touch' && e.button === 0 && !isInteractive(e.target)) S.down = true; };
  const onUp = () => { S.down = false; };
  const onLeave = () => { S.pointer = false; S.down = false; };
  const onKey = (e) => {
    if (e.key === 'i' && !e.metaKey && !e.ctrlKey && !e.altKey && !/input|textarea|select/i.test(e.target.tagName)) {
      setLensEnabled(!S.enabled);
    }
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerover', onOver, { passive: true });
  window.addEventListener('pointerdown', onDown, { passive: true });
  window.addEventListener('pointerup', onUp, { passive: true });
  window.addEventListener('pointercancel', onUp, { passive: true });
  document.documentElement.addEventListener('mouseleave', onLeave);
  window.addEventListener('keydown', onKey);
  window.addEventListener('blur', onLeave);

  const noAuto = reducedMotion();
  let clock = 0;

  const tick = (_time, dtMs) => {
    const dt = Math.min(dtMs, 50) / 1000;
    clock += dt;
    const k = 1 - Math.exp(-dt * 16);
    const kr = 1 - Math.exp(-dt * 11);

    S.speed *= Math.exp(-dt * 6);
    S.x += (S.tx - S.x) * k;
    S.y += (S.ty - S.y) * k;

    const pointerActive = S.pointer && S.enabled && S.ready;
    S.tr = pointerActive ? (S.down ? S.deep : S.hover ? S.small : S.base) : 0;
    S.r += (S.tr - S.r) * kr;

    for (const fn of subscribers) fn(S);

    for (const reg of regs) {
      if (!reg.visible) {
        if (reg.shown) { reg.layer.style.visibility = 'hidden'; reg.shown = false; }
        continue;
      }
      const rect = reg.el.getBoundingClientRect();
      const diag = Math.hypot(rect.width, rect.height);

      let gx = S.x, gy = S.y;
      let driven = pointerActive;
      if (pointerActive) {
        reg.sr = S.r; // keep continuity if the pointer leaves mid-reveal
      } else if (reg.auto && S.enabled && S.ready && !noAuto) {
        const t = clock * 0.55 + reg.phase;
        gx = rect.left + rect.width * (0.5 + 0.3 * Math.cos(t));
        gy = rect.top + rect.height * (0.46 + 0.2 * Math.sin(t * 1.55));
        driven = true;
        reg.sr += (reg.autoRadius - reg.sr) * kr;
      } else {
        reg.sr += (0 - reg.sr) * kr;
      }
      const base = reg.sr;

      // Pinned (user pressed "Inspect"): lens blooms to cover the whole element.
      const cx = rect.width / 2, cy = rect.height / 2;
      const lx0 = driven ? gx - rect.left : cx;
      const ly0 = driven ? gy - rect.top : cy;
      const r = base + (diag * 0.75 - base) * reg.pin;
      const lx = lx0 + (cx - lx0) * reg.pin;
      const ly = ly0 + (cy - ly0) * reg.pin;

      if (r < 0.75) {
        if (reg.shown) { reg.layer.style.visibility = 'hidden'; reg.shown = false; }
      } else {
        if (!reg.shown) { reg.layer.style.visibility = 'visible'; reg.shown = true; }
        const st = reg.layer.style;
        st.setProperty('--lx', lx.toFixed(1) + 'px');
        st.setProperty('--ly', ly.toFixed(1) + 'px');
        st.setProperty('--lr', r.toFixed(1) + 'px');
      }
      if (reg.onFrame) reg.onFrame({ lx, ly, r, w: rect.width, h: rect.height, speed: S.speed, shown: reg.shown, clock });
    }
  };

  gsap.ticker.add(tick);
  stopFns = [
    () => gsap.ticker.remove(tick),
    () => window.removeEventListener('pointermove', onMove),
    () => window.removeEventListener('pointerover', onOver),
    () => window.removeEventListener('pointerdown', onDown),
    () => window.removeEventListener('pointerup', onUp),
    () => window.removeEventListener('pointercancel', onUp),
    () => document.documentElement.removeEventListener('mouseleave', onLeave),
    () => window.removeEventListener('keydown', onKey),
    () => window.removeEventListener('blur', onLeave),
  ];
  return stopLens;
}

export function stopLens() {
  stopFns.forEach((f) => f());
  stopFns = [];
  started = false;
}
