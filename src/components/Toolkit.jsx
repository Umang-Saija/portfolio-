import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { useMood } from '../lib/useMood';
import { skillGroups } from '../data/content';
import BoundaryLab from './BoundaryLab';

function spot(e) {
  const row = e.target.closest?.('.tk__row');
  if (!row) return;
  const r = row.getBoundingClientRect();
  row.style.setProperty('--sx', `${e.clientX - r.left}px`);
  row.style.setProperty('--sy', `${e.clientY - r.top}px`);
}

export default function Toolkit() {
  const root = useRef(null);
  useMood(root, 'toolkit');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray('.tk__row').forEach((row) => {
          gsap.from(row.querySelector('.tk__rule'), {
            scaleX: 0, transformOrigin: '0 50%', duration: 1.3, ease: 'expo.out',
            scrollTrigger: { trigger: row, start: 'top 88%', once: true },
          });
          gsap.from(row.querySelectorAll('.tk__name, .tk__it'), {
            y: 22, autoAlpha: 0, duration: 0.9, stagger: 0.035, ease: 'expo.out',
            scrollTrigger: { trigger: row, start: 'top 88%', once: true },
          });
        });
        gsap.from('.lab', {
          y: 60, autoAlpha: 0, duration: 1.2, ease: 'expo.out',
          scrollTrigger: { trigger: '.lab', start: 'top 85%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="toolkit" ref={root} className="section wrap tk" aria-labelledby="tk-h">
      <p className="eyebrow"><b>04</b> Toolkit</p>
      <h2 id="tk-h" className="h2">
        The kit,<br /><em>by the book.</em>
      </h2>

      <dl className="tk__rows" onPointerMove={spot}>
        {skillGroups.map((g, i) => (
          <div key={g.name} className="tk__row">
            <span className="tk__rule" aria-hidden="true" />
            <dt className="tk__name">
              <span className="mono">0{i + 1}</span>
              {g.name}
            </dt>
            <dd className="tk__items">
              <ul>
                {g.items.map((it) => (
                  <li key={it} className="tk__it">{it}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <BoundaryLab />
    </section>
  );
}
