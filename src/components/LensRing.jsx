import { useEffect, useRef } from 'react';
import { subscribeLens } from '../lib/lens';

/**
 * The visible half of the inspect lens: a ring with crosshair ticks and a
 * live coordinate readout. Pointer devices only; it never takes pointer events.
 */
export default function LensRing() {
  const ring = useRef(null);
  const tag = useRef(null);
  const last = useRef('');

  useEffect(() => {
    return subscribeLens((S) => {
      const on = S.pointer && S.enabled && S.ready && S.r > 6;
      const r = ring.current;
      const t = tag.current;
      if (!r) return;
      r.style.opacity = on ? '1' : '0';
      t.style.opacity = on ? '1' : '0';
      if (!on) return;
      r.style.transform = `translate3d(${S.x.toFixed(1)}px, ${S.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(S.r / 100).toFixed(3)})`;
      const off = S.r * 0.72;
      t.style.transform = `translate3d(${(S.x + off).toFixed(1)}px, ${(S.y + off).toFixed(1)}px, 0)`;
      const text = `x ${Math.round(S.x)}  y ${Math.round(S.y)}  r ${Math.round(S.r)}`;
      if (text !== last.current) { t.textContent = text; last.current = text; }
    });
  }, []);

  return (
    <div className="lens" aria-hidden="true">
      <svg ref={ring} className="lens__ring" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="99" fill="none" stroke="#fff" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d="M100 0v14M100 186v14M0 100h14M186 100h14" stroke="#fff" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <circle cx="100" cy="100" r="2" fill="#fff" />
      </svg>
      <span ref={tag} className="lens__tag mono" />
    </div>
  );
}
