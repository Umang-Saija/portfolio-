import { useEffect, useRef } from 'react';
import { ScrollTrigger } from '../lib/gsap';
import { scrollToId } from '../lib/scroll';
import { useLocalTime } from '../lib/hooks';
import { useBugs, TOTAL_BUGS } from '../lib/bugs';
import { Bug } from './Icons';

/**
 * Three solid pills (brand, clock, menu) that flip light/dark with the sheet underneath.
 * Tone flips are plain attribute writes from ScrollTrigger: no React renders while scrolling.
 */
export default function Header({ menuOpen, onMenu }) {
  const time = useLocalTime();
  const hdr = useRef(null);
  const found = useBugs().length;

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
      const tone = hit >= 0 ? secs[hit].dataset.tone : 'dark';
      if (tone !== last) { last = tone; el.dataset.tone = tone; }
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
        el.toggleAttribute('data-hidden', self.direction === 1 && self.scroll() > 320);
      },
    });
    return () => st.kill();
  }, []);

  return (
    <header ref={hdr} className="hdr" data-tone="dark" data-menu={menuOpen ? 'open' : 'closed'}>
      <a className="pill pill--brand" href="#top" aria-label="Umang Saija, back to top" onClick={(e) => { e.preventDefault(); scrollToId('top'); }}>
        Umang Saija
      </a>

      <p className="pill pill--clock" aria-hidden="true">
        <span className="hdr__pulse" />
        Ahmedabad <time>{time}</time>
      </p>

      <div className="hdr__right">
        {found > 0 && (
          <a className="pill pill--bug" href="#bench" onClick={(e) => { e.preventDefault(); scrollToId('bench'); }}>
            <Bug /> <span>{found}/{TOTAL_BUGS}<span className="sr-only"> bugs found</span></span>
          </a>
        )}
        <button type="button" className="pill pill--menu" aria-expanded={menuOpen} aria-controls="menu" onClick={onMenu}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
