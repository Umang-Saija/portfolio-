import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { cases } from '../data/content';
import { useMood } from '../lib/useMood';
import Inspectable from './Inspectable';
import Pipeline from './diagrams/Pipeline';
import Deck from './diagrams/Deck';
import Matrix from './diagrams/Matrix';

const Diagram = ({ d, mode }) => {
  if (d.kind === 'deck' || d.kind === 'layers') return <Deck d={d} mode={mode} />;
  if (d.kind === 'matrix') return <Matrix d={d} mode={mode} />;
  return <Pipeline d={d} mode={mode} />;
};

function Case({ c, total }) {
  const root = useRef(null);
  useMood(root, c.mood);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { desk: '(min-width: 900px)', motion: '(prefers-reduced-motion: no-preference)', still: '(prefers-reduced-motion: reduce)' },
        (ctx) => {
          const { desk, motion } = ctx.conditions;
          if (!motion) { root.current.querySelectorAll('.dgm').forEach((d) => d.style.setProperty('--p', '1')); return undefined; }

          let last = -1;
          const dgms = [...root.current.querySelectorAll('.dgm')];
          const st = ScrollTrigger.create({
            trigger: root.current,
            start: desk ? 'top top' : 'top 78%',
            end: desk ? 'bottom bottom' : 'bottom 62%',
            scrub: true,
            onUpdate: (self) => {
              const p = Math.round(self.progress * 500) / 500;
              if (p !== last) { last = p; const v = p.toFixed(3); dgms.forEach((d) => d.style.setProperty('--p', v)); }
            },
          });

          const intro = gsap.from(root.current.querySelectorAll('.case__head > *'), {
            y: 34, autoAlpha: 0, duration: 1.1, stagger: 0.07, ease: 'expo.out',
            scrollTrigger: { trigger: root.current, start: 'top 72%', once: true },
          });
          const bg = gsap.fromTo(
            root.current.querySelector('.case__bg'),
            { yPercent: 14 },
            { yPercent: -14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
          );
          return () => { st.kill(); intro.kill(); bg.kill(); };
        },
      );
    },
    { scope: root },
  );

  return (
    <article id={`case-${c.id}`} ref={root} className="case" aria-labelledby={`h-${c.id}`} style={{ '--accent': c.accent }}>
      <div className="case__sticky">
        <span className="case__bg mono" aria-hidden="true">{c.n}</span>
        <header className="case__head">
          <p className="case__no mono">{c.n}<i> / 0{total}</i></p>
          <h3 className="case__title" id={`h-${c.id}`}>{c.title}</h3>
          <p className="case__sub serif">{c.sub}</p>
          <ul className="case__chips">
            <li className="chip chip--role">{c.role}</li>
            {c.status && <li className="chip chip--live"><i aria-hidden="true" />{c.status}</li>}
            <li className="chip">{c.platform}</li>
          </ul>
          <p className="case__sum">{c.summary}</p>
        </header>

        <Inspectable
          className="case__stage"
          toggleLabel="Inspect"
          surface={<Diagram d={c.diagram} mode="surface" />}
          inspect={<Diagram d={c.diagram} mode="inspect" />}
        />
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-h">
      <div className="section wrap work__intro">
        <p className="eyebrow"><b>02</b> Selected work</p>
        <h2 id="work-h" className="h2">
          Five engagements,<br /><em>one standard.</em>
        </h2>
        <p className="work__note">
          Client names are withheld. The diagrams show the <em>scope</em> of testing on each engagement, not client data.
          Press Inspect on any diagram to see what gets asserted.
        </p>
      </div>
      {cases.map((c) => (
        <Case key={c.id} c={c} total={cases.length} />
      ))}
    </section>
  );
}
