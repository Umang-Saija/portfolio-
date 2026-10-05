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

export default function Header({ menuOpen, onMenu }) {
  const time = useLocalTime();
  const hdr = useRef(null);
  const found = useBugs().length;
  const [here, setHere] = useState('Hello');
  const fill = useRef(null);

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
        if (fill.current) fill.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
        el.toggleAttribute('data-hidden', self.direction === 1 && self.scroll() > 320);
        el.toggleAttribute('data-cta', self.scroll() > window.innerHeight * 0.7);
      },
    });
    return () => st.kill();
  }, []);

  return (
    <header ref={hdr} className="hdr" data-tone="dark" data-menu={menuOpen ? 'open' : 'closed'}>
      <a className="pill pill--brand" href="#top" aria-label="Umang Saija, back to top" onClick={(e) => { e.preventDefault(); scrollToId('top'); }}>
        Umang Saija
      </a>

      <button type="button" className="pill pill--dock" onClick={onMenu} aria-label={`You are in: ${here}. Open menu`}>
        <span className="hdr__pulse" aria-hidden="true" />
        <span className="dock__here" aria-hidden="true"><span key={here} className="dock__word">{here}</span></span>
        <span className="dock__track" aria-hidden="true"><i ref={fill} /></span>
        <time className="dock__time" aria-hidden="true">{time}</time>
      </button>

      <div className="hdr__right">
        {found > 0 && (
          <a className="pill pill--bug" href="#bench" onClick={(e) => { e.preventDefault(); scrollToId('bench'); }}>
            <Bug /> <span>{found}/{TOTAL_BUGS}<span className="sr-only"> bugs found</span></span>
          </a>
        )}
        <a className="pill pill--cta" href={profile.calendly} target="_blank" rel="noopener noreferrer">Book a call</a>
        <button type="button" className="pill pill--menu" aria-expanded={menuOpen} aria-controls="menu" onClick={onMenu}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
