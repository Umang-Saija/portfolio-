/**
 * Inspect layers.
 *
 * An <Inspectable> has a "surface" and an "inspect" layer. The inspect layer is
 * revealed only on request (the Inspect button): a circular wipe that blooms from
 * the button across the whole element. Nothing here follows the pointer, and the
 * ticker does no work while nothing is animating.
 */
import { gsap } from './gsap';

const regs = new Set();
let ticking = false;
let clock = 0;

function tick(_t, dtMs) {
  clock += Math.min(dtMs, 50) / 1000;
  for (const reg of regs) {
    const active = reg.pin > 0.001;
    if (!active) {
      if (reg.shown) { reg.layer.style.visibility = 'hidden'; reg.shown = false; }
      continue;
    }
    if (!reg.visible) continue;
    const { w, h, ox, oy } = reg;
    const far = Math.max(Math.hypot(ox, oy), Math.hypot(w - ox, oy), Math.hypot(ox, h - oy), Math.hypot(w - ox, h - oy));
    const r = reg.pin * (far + 4);
    if (!reg.shown) { reg.layer.style.visibility = 'visible'; reg.shown = true; }
    const st = reg.layer.style;
    st.setProperty('--lx', `${ox.toFixed(1)}px`);
    st.setProperty('--ly', `${oy.toFixed(1)}px`);
    st.setProperty('--lr', `${r.toFixed(1)}px`);
    if (reg.onFrame) reg.onFrame({ lx: ox, ly: oy, r, w, h, speed: 0, shown: true, clock });
  }
}

function ensureTicker() {
  if (ticking) return;
  ticking = true;
  gsap.ticker.add(tick);
}

/** Register an inspectable. `layer` is the clipped inspect layer element. */
export function registerInspectable(el, layer, { onFrame = null } = {}) {
  const reg = { el, layer, onFrame, visible: false, pin: 0, ox: 0, oy: 0, w: 0, h: 0, shown: false };
  const io = new IntersectionObserver(([e]) => { reg.visible = e.isIntersecting; }, { rootMargin: '120px 0px' });
  io.observe(el);
  const ro = new ResizeObserver(([e]) => { reg.w = e.contentRect.width; reg.h = e.contentRect.height; });
  ro.observe(el);
  reg.w = el.clientWidth;
  reg.h = el.clientHeight;
  regs.add(reg);
  ensureTicker();
  return {
    setPinned(v, origin) {
      if (origin) { reg.ox = origin.x; reg.oy = origin.y; }
      else if (!reg.ox && !reg.oy) { reg.ox = reg.w / 2; reg.oy = reg.h / 2; }
      gsap.to(reg, { pin: v ? 1 : 0, duration: v ? 1.0 : 0.75, ease: 'power3.inOut', overwrite: true });
    },
    unregister() { io.disconnect(); ro.disconnect(); regs.delete(reg); },
  };
}
