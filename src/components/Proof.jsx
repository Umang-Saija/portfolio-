import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap';
import { Burst } from './Icons';
import { proof, industries } from '../data/content';

/** One giant sentence; the numerals count up once as it scrolls into view. */
export default function Proof() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const nums = gsap.utils.toArray('.pf__n', root.current);
        nums.forEach((el) => {
          const to = Number(el.dataset.n);
          const o = { v: 0 };
          el.textContent = '0';
          gsap.to(o, {
            v: to, duration: 1.8, ease: 'power3.out',
            onUpdate: () => { el.textContent = String(Math.round(o.v)); },
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });
        // The industries belt leans into the scroll: skew follows scroll velocity, then settles.
        const belt = root.current.querySelector('.belt');
        const skew = gsap.quickTo(belt, 'skewX', { duration: 0.7, ease: 'power3' });
        let idle = 0;
        const st = ScrollTrigger.create({
          trigger: root.current, start: 'top bottom', end: 'bottom top',
          onUpdate: (self) => {
            skew(gsap.utils.clamp(-9, 9, self.getVelocity() / -260));
            clearTimeout(idle);
            idle = setTimeout(() => skew(0), 90);
          },
        });
        gsap.from('.pf__hit', {
          scale: 0.6, rotate: -6, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.8)',
          scrollTrigger: { trigger: '.pf__hit', start: 'top 85%', once: true },
        });
        return () => { clearTimeout(idle); st.kill(); };
      });
    },
    { scope: root },
  );

  return (
    <section id="proof" ref={root} className="sheet sheet--ink proof" data-bg="ZERO" data-tone="dark" data-rail="tests" aria-label="Track record">
      <p className="pf">
        {proof.map((p, i) =>
          typeof p === 'string' ? (
            p
          ) : (
            <span key={i} className={`pf__chunk ${p.word ? 'pf__hit' : ''}`}>
              {p.word ? (
                <b className="pf__num">{p.word}</b>
              ) : (
                <b className="pf__num"><span className="pf__n" data-n={p.n}>{p.n}</span>{p.suffix}</b>
              )}{' '}
              <span className="pf__lab">{p.label}</span>
            </span>
          ),
        )}
      </p>
      <p className="pf__foot">
        P1 escape: a critical defect that slips past testing into production. None have, across all enterprise release cycles on my watch.
      </p>

      <div className="belt" role="img" aria-label={`Sectors covered: ${industries.join(', ')}`}>
        <div className="belt__track" aria-hidden="true">
          {[0, 1].map((k) => (
            <ul key={k} className="belt__set">
              {[...industries, ...industries].map((it, i) => <li key={i}>{it}<Burst /></li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
