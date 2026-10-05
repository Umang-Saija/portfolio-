import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

const LINES = [
  ['commerce', 'takes people’s money'],
  ['data', 'remembers their names'],
  ['agents', 'answers their questions'],
];

/**
 * Three PASS lines, one per domain Umang tests — then the curtain lifts.
 * Replays quickly on repeat visits within a session.
 */
export default function Preloader({ onDone, quick = false }) {
  const root = useRef(null);
  const num = useRef(null);

  useGSAP(
    () => {
      const counter = { v: 0 };
      const paint = () => { if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, '0'); };
      const k = quick ? 0.35 : 1;
      const tl = gsap.timeline({ onComplete: onDone });

      tl.from('.pl__brand', { autoAlpha: 0, y: 10, duration: 0.5 * k, ease: 'power3.out' }, 0)
        .from('.pl__line', { autoAlpha: 0, y: 14, duration: 0.5 * k, stagger: 0.42 * k, ease: 'power3.out' }, 0.12 * k)
        .fromTo('.pl__pass', { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.35 * k, stagger: 0.42 * k, ease: 'back.out(3)' }, 0.5 * k)
        .to(counter, { v: 100, duration: 1.85 * k, ease: 'power2.inOut', onUpdate: paint }, 0)
        .to('.pl__bar', { scaleX: 1, duration: 1.85 * k, ease: 'power2.inOut' }, 0)
        .to('.pl__content', { autoAlpha: 0, y: -18, duration: 0.45 * k, ease: 'power2.in' }, `+=${0.18 * k}`)
        .to(root.current, { '--hole': '165vmax', duration: 1.5 * k + 0.2, ease: 'expo.inOut' }, '<0.1');
    },
    { scope: root },
  );

  return (
    <div ref={root} className="pl" role="status" aria-live="polite" aria-label="Loading">
      <div className="pl__content">
        <p className="pl__brand mono">umang-saija / portfolio · v3</p>
        <ul className="pl__lines mono">
          {LINES.map(([a, b]) => (
            <li key={a} className="pl__line">
              <span className="pl__pass">PASS</span>
              <span className="pl__a">{a}</span>
              <span className="pl__b">{b}</span>
            </li>
          ))}
        </ul>
        <div className="pl__foot">
          <span className="pl__num mono" ref={num}>000</span>
          <span className="pl__track"><i className="pl__bar" /></span>
        </div>
      </div>
    </div>
  );
}
