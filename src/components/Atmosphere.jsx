import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/gsap';
import { createAtmosphere, moodTarget } from '../lib/atmosphere';

let setMoodImpl = null;
let pendingMood = 'hero';

/** Called by sections as they scroll into view. */
export function setMood(name) {
  pendingMood = name;
  if (setMoodImpl) setMoodImpl(name);
}

/**
 * The fixed WebGL background for the whole site (see lib/atmosphere.js).
 *
 * Built to be cheap: low internal resolution (the field is soft), a modest
 * particle count, half rate when nothing is scrolling, paused when the tab is
 * hidden — and adaptive: if the page's own frame interval degrades, quality
 * steps down (fewer particles → lower resolution → static gradient) instead
 * of ever making scrolling feel heavy.
 */
export default function Atmosphere() {
  const canvas = useRef(null);
  const [fallback, setFallback] = useState(false);
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    const el = canvas.current;
    const small = window.innerWidth < 900;
    const lowPower = (navigator.deviceMemory && navigator.deviceMemory <= 2) || navigator.connection?.saveData;
    const MAX = small || lowPower ? 2200 : 5500;
    const atmo = createAtmosphere(el, {
      particles: MAX,
      onLost: () => setFallback(true),
      onRestored: () => { setFallback(false); setEpoch((n) => n + 1); }, // rebuild programs on the restored context
    });
    if (!atmo) { setFallback(true); return undefined; }

    const still = reducedMotion();
    const Q = { level: 0, scale: small ? 0.45 : 0.55, count: MAX };
    const S = {
      mx: innerWidth * 0.6, my: innerHeight * 0.4, sx: innerWidth * 0.6, sy: innerHeight * 0.4,
      time: 20, vel: 0, last: window.scrollY, lastScrollAt: 0, dirty: true,
      ema: 16, slow: 0, born: performance.now(), frame: 0, off: false,
    };

    const resize = () => { atmo.resize(window.innerWidth, window.innerHeight, Q.scale); S.dirty = true; };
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
        t: 1, duration: still ? 0.01 : 1.6, ease: 'power2.inOut',
        onUpdate: () => {
          for (const k of ['a', 'b', 'c']) for (let i = 0; i < 3; i++) atmo.mood[k][i] = from[k][i] + (to[k][i] - from[k][i]) * o.t;
          atmo.mood.i = from.i + (to.i - from.i) * o.t;
          S.dirty = true;
        },
      });
    };
    setMoodImpl(pendingMood);

    const degrade = () => {
      Q.level += 1;
      if (Q.level === 1) { Q.count = Math.round(MAX * 0.4); Q.scale *= 0.8; resize(); }
      else if (Q.level === 2) { Q.count = 0; Q.scale *= 0.8; resize(); }
      else { S.off = true; setFallback(true); }
      S.ema = 16; S.slow = 0; S.born = performance.now() - 1500;
    };

    const tick = (_t, dtMs) => {
      if (document.hidden || atmo.lost || S.off) return;
      const now = performance.now();
      const dt = Math.min(dtMs, 50) / 1000;

      // adaptive quality, judged on the page's real frame interval after the intro
      if (!still && now - S.born > 4500) {
        S.ema += (dtMs - S.ema) * 0.06;
        S.slow = S.ema > 26 ? S.slow + dt : Math.max(0, S.slow - dt * 2);
        if (S.slow > 2.2) { degrade(); return; }
      }

      const y = window.scrollY;
      const dy = Math.abs(y - S.last);
      S.last = y;
      if (dy > 0) S.lastScrollAt = now;
      const scrolling = now - S.lastScrollAt < 220;

      if (still) {
        if (!S.dirty && dy === 0) return;
      } else {
        // half rate while idle; full rate while scrolling
        if (!scrolling && !S.dirty && (S.frame++ & 1)) return;
        S.time += dt;
      }
      S.vel += (Math.min(dy / Math.max(dt, 0.001) / 2600, 2.5) - S.vel) * (1 - Math.exp(-dt * 5));
      const k = 1 - Math.exp(-dt * 2.6);
      S.sx += (S.mx - S.sx) * k;
      S.sy += (S.my - S.sy) * k;
      atmo.render({
        time: S.time, mouseX: S.sx, mouseY: S.sy,
        scroll: y / Math.max(window.innerHeight, 1),
        vel: still ? 0 : S.vel,
        pointScale: Q.scale,
        count: Q.count,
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
  }, [epoch]);

  return (
    <>
      <div className={`atmo-fallback ${fallback ? 'is-on' : ''}`} aria-hidden="true" />
      <canvas ref={canvas} className={`atmo ${fallback ? 'atmo--off' : ''}`} aria-hidden="true" />
    </>
  );
}
