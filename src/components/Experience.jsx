import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap';
import { useMood } from '../lib/useMood';
import { experience, profile } from '../data/content';
import { useUptime } from '../lib/hooks';

export default function Experience() {
  const root = useRef(null);
  useMood(root, 'experience');
  const up = useUptime(profile.careerStart);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const line = root.current.querySelector('.xp__line');
        const st = ScrollTrigger.create({
          trigger: '.xp__list',
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: true,
          onUpdate: (s) => { line.style.transform = `scaleY(${s.progress.toFixed(4)})`; },
        });
        gsap.utils.toArray('.xp__item').forEach((item) => {
          gsap.from(item.querySelectorAll('.xp__what > *:not(.xp__pts), .xp__when > *'), {
            y: 28, autoAlpha: 0, duration: 1, stagger: 0.08, ease: 'expo.out',
            scrollTrigger: { trigger: item, start: 'top 78%', once: true },
          });
          gsap.from(item.querySelectorAll('.xp__pt'), {
            y: 22, autoAlpha: 0, duration: 0.9, stagger: 0.07, ease: 'expo.out',
            scrollTrigger: { trigger: item.querySelector('.xp__pts'), start: 'top 85%', once: true },
          });
        });
        return () => st.kill();
      });
      mm.add(MQ.reduce, () => { root.current.querySelector('.xp__line').style.transform = 'scaleY(1)'; });
    },
    { scope: root },
  );

  return (
    <section id="experience" ref={root} className="section wrap xp" aria-labelledby="xp-h">
      <p className="eyebrow"><b>03</b> Experience</p>
      <div className="xp__top">
        <h2 id="xp-h" className="h2">
          From QA Engineer<br />to <em>Consultant.</em>
        </h2>
        <div className="xp__up">
          <p className="label"><span className="xp__dot" aria-hidden="true" /> Uptime at Astound Digital</p>
          <p className="xp__clock mono">
            <b>{up.y}</b><span>y</span> <b>{String(up.m).padStart(2, '0')}</b><span>m</span>
          </p>
          <p className="xp__since mono">since Sep 2022 · and counting</p>
        </div>
      </div>

      <ol className="xp__list">
        <span className="xp__line" aria-hidden="true" />
        {experience.map((r) => (
          <li key={r.id} className="xp__item">
            <div className="xp__when">
              <p className="xp__dates mono">{r.from} <i>→</i> {r.to}</p>
              {r.badge && <span className="xp__badge">{r.badge}</span>}
            </div>
            <div className="xp__what">
              <h3 className="xp__role">{r.title}</h3>
              <p className="xp__co">{r.company} · {r.place}</p>
              <ul className="xp__pts">
                {r.points.map((p) => (
                  <li key={p} className="xp__pt">{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
