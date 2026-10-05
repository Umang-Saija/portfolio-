import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/gsap';
import { createAtmosphere, moodTarget } from '../lib/atmosphere';
import { lens } from '../lib/lens';

let setMoodImpl = null;
let pendingMood = 'hero';

/** Called by sections as they scroll into view. */
export function setMood(name) {
  pendingMood = name;
  if (setMoodImpl) setMoodImpl(name);
}

/**
 * The fixed WebGL background for the whole site. See lib/atmosphere.js.
 * Falls back to layered CSS gradients without WebGL2.
 */
export default function Atmosphere() {
  const canvas = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const small = window.innerWidth < 900;
    const lowPower = (navigator.deviceMemory && navigator.deviceMemory <= 2) || navigator.connection?.saveData;
    const atmo = createAtmosphere(el, { particles: small || lowPower ? 3200 : 9000 });
    if (!atmo) { setFallback(true); return undefined; }

    const still = reducedMotion();
    const scale = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5) * (small ? 0.75 : 0.85);
    const S = { mx: innerWidth * 0.6, my: innerHeight * 0.4, sx: innerWidth * 0.6, sy: innerHeight * 0.4, time: 20, vel: 0, last: window.scrollY, dirty: true };

    const resize = () => { atmo.resize(window.innerWidth, window.innerHeight, scale); S.dirty = true; };
    resize();
    window.addEventListener('resize', resize);
    const onMove = (e) => { if (e.pointerType !== 'touch') { S.mx = e.clientX; S.my = e.clientY; } };
    window.addEventListener('pointermove', onMove, { passive: true });

    let moodTween = null;
    setMoodImpl = (name) => {
      const to = moodTarget(name);
      const from = { a: [...atmo.mood.a], b: [...atmo.mood.b], c: [...atmo.mood.c], i: atmo.mood.i };
      moodTween?.kill();
      const o = { t: 0 };
      moodTween = gsap.to(o, {
        t: 1, duration: still ? 0.01 : 1.8, ease: 'power2.inOut',
        onUpdate: () => {
          for (const k of ['a', 'b', 'c']) for (let i = 0; i < 3; i++) atmo.mood[k][i] = from[k][i] + (to[k][i] - from[k][i]) * o.t;
          atmo.mood.i = from.i + (to.i - from.i) * o.t;
          S.dirty = true;
        },
      });
    };
    setMoodImpl(pendingMood);

    const tick = (_t, dtMs) => {
      if (document.hidden || atmo.lost) return;
      const dt = Math.min(dtMs, 50) / 1000;
      const y = window.scrollY;
      const dy = Math.abs(y - S.last);
      S.last = y;
      if (still) {
        if (!S.dirty && dy === 0) return;
      } else {
        S.time += dt;
      }
      S.vel += (Math.min(dy / Math.max(dt, 0.001) / 2600, 2.5) - S.vel) * (1 - Math.exp(-dt * 5));
      const k = 1 - Math.exp(-dt * 2.6);
      S.sx += (S.mx - S.sx) * k;
      S.sy += (S.my - S.sy) * k;
      const lensOn = lens.pointer && lens.enabled && lens.ready;
      atmo.render({
        time: S.time,
        mouseX: S.sx,
        mouseY: S.sy,
        scroll: y / Math.max(window.innerHeight, 1),
        vel: still ? 0 : S.vel,
        lensX: lens.x,
        lensY: lens.y,
        lensR: lensOn ? lens.r : 0,
        pointScale: scale,
      });
      S.dirty = false;
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      moodTween?.kill();
      setMoodImpl = null;
      atmo.destroy();
    };
  }, []);

  return (
    <>
      <div className={`atmo-fallback ${fallback ? 'is-on' : ''}`} aria-hidden="true" />
      <canvas ref={canvas} className={`atmo ${fallback ? 'atmo--off' : ''}`} aria-hidden="true" />
    </>
  );
}
