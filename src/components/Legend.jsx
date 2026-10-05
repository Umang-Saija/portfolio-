import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { useMood } from '../lib/useMood';
import { legend, education } from '../data/content';
import { asset } from '../lib/asset';

export default function Legend() {
  const root = useRef(null);
  useMood(root, 'legend');
  const badge = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo('.lg__word', { xPercent: 12 }, {
          xPercent: -12, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.from('.lg__badge', {
          scale: 0.7, rotate: -14, autoAlpha: 0, duration: 1.6, ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 60%', once: true },
        });
        gsap.from('.lg__copy > *, .lg__edu > *', {
          y: 36, autoAlpha: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out',
          scrollTrigger: { trigger: '.lg__copy', start: 'top 80%', once: true },
        });
      });
    },
    { scope: root },
  );

  const onMove = (e) => {
    const el = badge.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${(x * 28).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-y * 24).toFixed(2)}deg`);
  };
  const onLeave = () => {
    badge.current.style.setProperty('--ry', '0deg');
    badge.current.style.setProperty('--rx', '0deg');
  };

  return (
    <section id="recognition" ref={root} className="lg" aria-labelledby="lg-h">
      <span className="lg__word" aria-hidden="true">LEGEND · LEGEND · LEGEND</span>
      <div className="lg__in wrap">
        <p className="eyebrow"><b>06</b> Recognition</p>
        <div className="lg__grid">
          <div className="lg__stage" onPointerMove={onMove} onPointerLeave={onLeave}>
            <div ref={badge} className="lg__badge">
              <img src={asset('assets/v3/badges/agentforce-legend.webp')} alt="Salesforce Agentblazer Legend badge" loading="lazy" decoding="async" draggable="false" />
            </div>
          </div>
          <div className="lg__copy">
            <h2 id="lg-h" className="lg__h">
              {legend.title.replace('Salesforce ', '')}<br />
              <em>{legend.years}</em>
            </h2>
            <p className="lg__p">{legend.body}</p>
          </div>
        </div>

        <div className="lg__edu">
          <p className="label">Education</p>
          <h3 className="lg__deg">{education.degree}</h3>
          <p className="lg__sch">{education.school} <span className="mono">· {education.years}</span></p>
          <p className="lg__focus">{education.focus}</p>
        </div>
      </div>
    </section>
  );
}
