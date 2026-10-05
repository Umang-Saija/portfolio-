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
export default function Preloader({ onDone, onReveal, quick = false }) {
  const root = useRef(null);
  const num = useRef(null);

  useGSAP(
    () => {
      const counter = { v: 0 };
      const paint = () => { if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, '0'); };
      const k = quick ? 0.35 : 1;
      const tl = gsap.timeline({ onComplete: onDone });

      tl.from('.pl__brand', { autoAlpha: 0, y: 10, duration: 0.4 * k, ease: 'power3.out' }, 0)
        .from('.pl__line', { autoAlpha: 0, y: 12, duration: 0.4 * k, stagger: 0.24 * k, ease: 'power3.out' }, 0.08 * k)
        .fromTo('.pl__pass', { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3 * k, stagger: 0.24 * k, ease: 'back.out(3)' }, 0.3 * k)
        .to(counter, { v: 100, duration: 1.2 * k, ease: 'power2.inOut', onUpdate: paint }, 0)
        .to('.pl__bar', { scaleX: 1, duration: 1.2 * k, ease: 'power2.inOut' }, 0)
        .to('.pl__content', { autoAlpha: 0, y: -14, duration: 0.3 * k, ease: 'power2.in' }, `+=${0.1 * k}`)
        .addLabel('iris', '>-0.05')
        .call(() => onReveal && onReveal(), null, 'iris')
        .to(root.current, { '--hole': '165vmax', duration: 1.15 * k + 0.15, ease: 'expo.inOut' }, 'iris');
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
