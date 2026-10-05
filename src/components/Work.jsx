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


const S = { viewBox: '0 0 32 32', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
/** One small line icon per case, drawn for the card fan. */
const CASE_ICON = {
  b2b: <svg {...S}><path d="M10 4h12l-.8 8.2a5.2 5.2 0 0 1-10.4 0z" /><path d="M16 17.4V27M11.5 27h9" /><path d="M10.6 9.5h10.8" /></svg>,
  datacloud: <svg {...S}><path d="M9.5 21a5 5 0 0 1-.6-9.9A7 7 0 0 1 22.4 9.6 5.2 5.2 0 0 1 22.5 21" /><ellipse cx="16" cy="18" rx="4.6" ry="1.9" /><path d="M11.4 18v5c0 1 2 1.9 4.6 1.9s4.6-.9 4.6-1.9v-5" /></svg>,
  shopify: <svg {...S}><path d="M6.5 10h19l-1.4 15.2a1.6 1.6 0 0 1-1.6 1.4h-13a1.6 1.6 0 0 1-1.6-1.4z" /><path d="M11.5 13.5V9.2a4.5 4.5 0 0 1 9 0v4.3" /></svg>,
  'sfcc-pc': <svg {...S}><rect x="3.5" y="6" width="19" height="13" rx="2" /><path d="M9 24h8M13 19v5" /><rect x="22" y="12" width="6.5" height="12.5" rx="1.6" /></svg>,
  travel: <svg {...S}><path d="M3.5 17.2 28 5.5 23.8 26l-7-5.6-4.3 4.7-.6-6.4z" /><path d="m12.4 19 11.4-9.3" /></svg>,
};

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
                  <i className="fan__ico">{CASE_ICON[c.id]}</i>
                  <em className="fan__num">0{i + 1}</em>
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
