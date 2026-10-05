import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap';
import { cases } from '../data/content';
import { useMedia } from '../lib/hooks';
import { scrollToId } from '../lib/scroll';
import CaseFile from './CaseFile';
import Pipeline from './diagrams/Pipeline';
import Deck from './diagrams/Deck';
import Matrix from './diagrams/Matrix';

const Diagram = ({ c, checks, wide }) => {
  const d = c.diagram;
  if (d.kind === 'layers' || d.kind === 'deck') return <Deck d={d} checks={checks} />;
  if (d.kind === 'matrix') return <Matrix d={d} checks={checks} />;
  return <Pipeline d={d} checks={checks} dir={c.layout === 'bottom' && wide ? 'h' : 'v'} />;
};

function Case({ c, onOpen }) {
  const root = useRef(null);
  const [checks, setChecks] = useState(false);
  const wide = useMedia(MQ.desktop);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { desk: MQ.desktop, motion: MQ.motion },
        (ctx) => {
          const { desk, motion } = ctx.conditions;
          const dgm = root.current.querySelector('.dgm');
          if (!motion) { dgm.style.setProperty('--p', '1'); return undefined; }
          let last = -1;
          const st = ScrollTrigger.create({
            trigger: root.current,
            start: desk ? 'top top' : 'top 70%',
            end: desk ? () => `+=${Math.round(window.innerHeight * 1.1)}` : 'bottom 62%',
            scrub: true,
            onUpdate: (self) => {
              const p = Math.round(self.progress * 400) / 400;
              if (p !== last) { last = p; dgm.style.setProperty('--p', p.toFixed(3)); }
            },
          });
          return () => st.kill();
        },
      );
    },
    { scope: root },
  );

  return (
    <article
      id={`case-${c.id}`}
      ref={root}
      className={`sheet case case--${c.layout}`}
      data-tone={c.tone}
      data-rail="work"
      aria-labelledby={`h-${c.id}`}
      style={{ '--bg': c.bg, '--fg': c.fg, '--ac': c.accent, '--acfg': c.accent === '#ffd84a' ? '#0b0c12' : '#ffffff' }}
    >
      <div className="case__stage">
        <span className="case__big" aria-hidden="true">{c.big}</span>
        <header className="case__head">
          <div className="case__lead">
          <ul className="chips">
            <li className="chip chip--solid">{c.role}</li>
            {c.status && <li className="chip chip--live">{c.status}</li>}
            <li className="chip">{c.platform}</li>
          </ul>
          <h3 className="case__title disp" id={`h-${c.id}`}>{c.title}</h3>
          <p className="case__sub">{c.sub}</p>
          </div>
          <div className="case__more">
            <p className="case__sum">{c.summary}</p>
            <button type="button" className="toggle" aria-pressed={checks} onClick={() => setChecks((v) => !v)}>
              <span className="toggle__sw" aria-hidden="true"><i /></span>
              {checks ? 'Showing the checks' : 'Show the checks'}
            </button>
            <button type="button" className="toggle toggle--file" data-magnet="" onClick={(e) => onOpen(c.id, e.currentTarget.getBoundingClientRect())}>
              Open case file <span aria-hidden="true">↗</span>
            </button>
          </div>
        </header>
        <div className="case__fig">
          <Diagram c={c} checks={checks} wide={wide} />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [file, setFile] = useState(null);
  const go = (d) => setFile((f) => ({ ...f, id: cases[(cases.findIndex((c) => c.id === f.id) + d + cases.length) % cases.length].id }));
  return (
    <section id="work" className="work" aria-labelledby="work-h">
      <div className="sheet sheet--ink work__intro" data-tone="dark" data-rail="work">
        <div className="inner work__introin">
          <h2 id="work-h" className="disp h2" data-stretch>
            <span className="ln">Selected</span> <span className="ln">work</span>
          </h2>
          <ul className="fan" aria-label="Jump to a case study">
            {cases.map((c, i) => (
              <li key={c.id} style={{ '--bg': c.bg, '--fg': c.fg, '--r': `${(i - 2) * 7}deg`, '--i': i }}>
                <a href={`#case-${c.id}`} onClick={(e) => { e.preventDefault(); scrollToId(`case-${c.id}`); }}>
                  <b>{c.big}</b>
                  <span>{c.sub}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="work__note">
            Five engagements, five colourways. Client names are withheld, and the diagrams show the <em>scope</em> of testing on each one, not client data.
            Flip <b>Show the checks</b> on any of them, or just hover a step, to see what actually gets asserted.
          </p>
        </div>
      </div>
      <div className="cases">
        {cases.map((c) => <Case key={c.id} c={c} onOpen={(id, origin) => setFile({ id, origin })} />)}
      </div>
      {file && <CaseFile id={file.id} origin={file.origin} onClose={() => setFile(null)} onGo={go} />}
    </section>
  );
}
