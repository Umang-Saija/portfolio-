import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/gsap';

const PATHS = {
  underline: { box: '0 0 120 12', d: 'M2 7 C 18 2, 34 11, 52 6 S 88 2, 118 7', w: 1.7 },
  circle: { box: '0 0 120 56', d: 'M64 4 C 104 -1 119 16 111 32 C 102 51 30 55 10 37 C -3 22 20 5 74 2', w: 1.5 },
};

/**
 * A red-pen mark drawn under / around its children when scrolled into view.
 * In an inspect layer (mode="inspect") it is drawn already complete.
 */
export default function Pen({ children, shape = 'underline', mode = 'surface', delay = 0, trigger = true }) {
  const root = useRef(null);
  const path = useRef(null);
  const def = PATHS[shape] || PATHS.underline;

  useGSAP(
    () => {
      if (mode !== 'surface' || !path.current) return;
      if (reducedMotion()) { gsap.set(path.current, { strokeDashoffset: 0 }); return; }
      gsap.set(path.current, { strokeDashoffset: 1 });
      gsap.to(path.current, {
        strokeDashoffset: 0,
        duration: shape === 'circle' ? 1.1 : 0.8,
        ease: 'power2.inOut',
        delay,
        paused: !trigger,
        scrollTrigger: trigger ? { trigger: root.current, start: 'top 85%', once: true } : undefined,
      });
    },
    { scope: root },
  );

  return (
    <span ref={root} className={`pen pen--${shape}`}>
      {children}
      <svg className="pen__mark" viewBox={def.box} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          ref={path}
          d={def.d}
          pathLength="1"
          fill="none"
          stroke="currentColor"
          strokeWidth={def.w}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1"
          strokeDashoffset={mode === 'surface' ? 1 : 0}
        />
      </svg>
    </span>
  );
}
