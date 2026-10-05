import { useRef } from 'react';
import { gsap, useGSAP, MQ, reducedMotion } from '../lib/gsap';
import { useMood } from '../lib/useMood';
import { stats } from '../data/content';
import Pen from './Pen';

/**
 * Four numbers, all from the resume. They count up on entry; the zero
 * "counts down" from nine, the way defects do on a good release.
 */
export default function Facts() {
  const root = useRef(null);
  useMood(root, 'profile');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        root.current.querySelectorAll('[data-count]').forEach((el) => {
          const to = Number(el.dataset.count);
          const from = to === 0 ? 9 : 0;
          const o = { v: from };
          el.textContent = String(from);
          gsap.to(o, {
            v: to,
            duration: to === 0 ? 1.6 : 1.8,
            ease: 'power3.out',
            snap: { v: 1 },
            onUpdate: () => { el.textContent = String(Math.round(o.v)); },
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });
        gsap.from('.fx__cell', {
          y: 50, autoAlpha: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 80%', once: true },
        });
      });
    },
    { scope: root },
  );

  const noMotion = reducedMotion();

  return (
    <section ref={root} className="fx wrap" aria-label="Facts">
      <ul className="fx__grid">
        {stats.map((s) => (
          <li key={s.label} className={`fx__cell ${s.hero ? 'fx__cell--hero' : ''}`}>
            <p className="fx__num">
              {s.hero ? (
                <Pen shape="circle" delay={0.9}>
                  <span data-count={s.value}>{noMotion ? s.value : 9}</span>
                </Pen>
              ) : (
                <>
                  <span data-count={s.value}>{noMotion ? s.value : 0}</span>
                  <span className="fx__suf">{s.suffix}</span>
                </>
              )}
            </p>
            <p className="fx__label">{s.label}</p>
            <p className="fx__note mono">{s.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
