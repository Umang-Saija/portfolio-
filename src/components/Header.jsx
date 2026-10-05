import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '../lib/gsap';
import { scrollToId } from '../lib/scroll';
import { useLocalTime } from '../lib/hooks';
import { useBugs, TOTAL_BUGS } from '../lib/bugs';
import { profile } from '../data/content';
import { Bug } from './Icons';

/**
 * Three solid pills (brand, clock, menu) that flip light/dark with the sheet underneath.
 * Tone flips are plain attribute writes from ScrollTrigger: no React renders while scrolling.
 */
const LABELS = {
  top: 'Hello', tests: 'What I test', work: 'Selected work', experience: 'Experience',
  bench: 'Bug hunt', toolkit: 'Toolkit', credentials: 'Credentials', contact: 'Say hello',
};

const ORDER = Object.keys(LABELS);

export default function Header({ menuOpen, onMenu }) {
  const time = useLocalTime();
  const hdr = useRef(null);
  const found = useBugs().length;
  const [here, setHere] = useState('Hello');
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const el = hdr.current;
    let secs = [];
    let tops = [];
    let last = '';
    const measure = () => {
      secs = [...document.querySelectorAll('[data-tone]')];
      tops = secs.map((sec) => sec.getBoundingClientRect().top + window.scrollY);
    };
    // Sheets stack in DOM order, so whichever sheet *started last* above the header line is the one underneath it.
    const apply = (y) => {
      let hit = -1;
      for (let i = 0; i < tops.length; i++) if (tops[i] <= y + 44) hit = i;
      const sec = hit >= 0 ? secs[hit] : null;
      const tone = sec ? sec.dataset.tone : 'dark';
      const rail = sec ? sec.dataset.rail || '' : 'top';
      const key = `${tone}|${rail}`;
      if (key !== last) {
        last = key;
        el.dataset.tone = tone;
        window.__sheet = { tone, rail };
        window.dispatchEvent(new CustomEvent('sheetchange', { detail: window.__sheet }));
        setHere(LABELS[rail] || 'Hello');
        setIdx(Math.max(0, ORDER.indexOf(rail)));
      }
    };
    measure();
    apply(window.scrollY);
    // Hide on the way down, return on the way up.
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onRefresh: () => { measure(); apply(window.scrollY); },
      onUpdate: (self) => {
        apply(self.scroll());
        el.toggleAttribute('data-cta', self.scroll() > window.innerHeight * 0.7);
      },
    });
    return () => st.kill();
  }, []);

  return (
    <header ref={hdr} className="hdr" data-tone="dark" data-menu={menuOpen ? 'open' : 'closed'}>
      <a className="pill pill--brand" href="#top" aria-label="Umang Saija, back to top" onClick={(e) => { e.preventDefault(); scrollToId('top'); }}>
        <span className="brand__mark" aria-hidden="true">U</span>
        <span className="b-full">Umang <b>Saija</b></span>
      </a>

      <button type="button" className="pill pill--dock" onClick={onMenu} aria-label={`You are in: ${here}. Open menu`}>
        <span className="dock__no" aria-hidden="true"><span className="hdr__pulse" />{String(idx + 1).padStart(2, '0')}<small>/{String(ORDER.length).padStart(2, '0')}</small></span>
        <span className="dock__here" aria-hidden="true"><span key={here} className="dock__word">{here}</span></span>
        <span className="dock__segs" aria-hidden="true">
          {ORDER.map((k, i) => <i key={k} data-s={i < idx ? 'done' : i === idx ? 'now' : 'todo'} />)}
        </span>
      </button>

      <div className="hdr__right">
        {found > 0 && (
          <a className="pill pill--bug" href="#bench" onClick={(e) => { e.preventDefault(); scrollToId('bench'); }}>
            <Bug /> <span>{found}/{TOTAL_BUGS}<span className="sr-only"> bugs found</span></span>
          </a>
        )}
        <a className="pill pill--cta" href={profile.calendly} target="_blank" rel="noopener noreferrer">Book a call <span className="cta__arrow" aria-hidden="true">↗</span></a>
        <button type="button" className="pill pill--menu" aria-expanded={menuOpen} aria-controls="menu" onClick={onMenu}>
          <span className="burger" aria-hidden="true"><i /><i /></span>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
