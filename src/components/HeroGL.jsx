import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { createFieldGL } from '../lib/fieldGL';
import { reducedMotion } from '../lib/gsap';

/**
 * The WebGL contour field that lives inside the hero's inspect layer.
 * Only draws while the Inspect view is showing it. Falls back to a CSS grid if
 * WebGL2 is unavailable or the context is lost.
 */
const HeroGL = forwardRef(function HeroGL(_props, ref) {
  const canvas = useRef(null);
  const glRef = useRef(null);
  const pulse = useRef(0);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const g = createFieldGL(canvas.current);
    if (!g) { setFallback(true); return undefined; }
    glRef.current = g;
    return () => { g.destroy(); glRef.current = null; };
  }, []);

  useImperativeHandle(ref, () => ({
    draw(f) {
      const g = glRef.current;
      if (!g || !f.shown) return;
      if (g.lost) { setFallback(true); return; }
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const scale = (f.w < 700 ? 0.55 : 0.7) * dpr;
      g.resize(f.w, f.h, scale);
      pulse.current = Math.max(pulse.current * 0.94, f.speed);
      g.render(reducedMotion() ? 14 : f.clock, f.lx, f.ly, pulse.current);
    },
  }));

  return <canvas ref={canvas} className={`field ${fallback ? 'field--off' : ''}`} aria-hidden="true" />;
});

export default HeroGL;
