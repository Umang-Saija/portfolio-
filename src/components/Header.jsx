import { useEffect, useRef } from 'react';
import { ScrollTrigger } from '../lib/gsap';
import { scrollToId } from '../lib/scroll';
import { useLocalTime } from '../lib/hooks';
import { Monogram } from './Icons';

export default function Header({ menuOpen, onMenu }) {
  const time = useLocalTime();
  const hdr = useRef(null);

  // Hide on the way down, return on the way up.
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const hide = self.direction === 1 && self.scroll() > 240;
        hdr.current?.toggleAttribute('data-hidden', hide);
      },
    });
    return () => st.kill();
  }, []);

  return (
    <header ref={hdr} className="hdr" data-menu={menuOpen ? 'open' : 'closed'}>
      <a
        className="hdr__brand"
        href="#top"
        aria-label="Umang Saija — back to top"
        onClick={(e) => { e.preventDefault(); scrollToId('top'); }}
      >
        <Monogram />
        <span>Umang Saija</span>
      </a>

      <p className="hdr__clock mono" aria-hidden="true">
        <span className="hdr__pulse" /> Ahmedabad <time>{time}</time> IST
      </p>

      <div className="hdr__right">
        <button
          type="button"
          className="hdr__menu"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={onMenu}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="hdr__burger" aria-hidden="true"><i /><i /></span>
        </button>
      </div>
    </header>
  );
}
