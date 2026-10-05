import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { stopScroll, startScroll } from '../lib/scroll';

const CHECKS = ['Prices add up', 'Names are right', 'Questions get answered', 'Zero P1 escapes'];
const COLUMNS = ['#6e1230', '#2a3bff', '#0f6b47', '#ffb7cb', '#0a8396'];

/**
 * First-visit intro: a test run. Four checks tick off against a big counter, a PASS stamp lands, then five
 * case-study colourways sweep in and lift away to reveal the hero. About 2.6s, once per session, any key or click skips.
 * Transforms only. The hero waits for the `introdone` event before its own entrance.
 */
export default function Intro({ onDone }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    stopScroll();
    const num = el.querySelector('.intro__num');
    const o = { v: 0 };
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      tl.kill();
      startScroll();
      window.dispatchEvent(new Event('introdone'));
      onDone();
    };

    const tl = gsap.timeline({ onComplete: finish });
    tl.to(o, { v: 100, duration: 1.7, ease: 'power2.inOut', onUpdate: () => { num.textContent = String(Math.round(o.v)).padStart(3, '0'); } }, 0)
      .fromTo('.intro__chk', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.38, ease: 'power3.out' }, 0.15)
      .to('.intro__chk i', { scale: 1, duration: 0.3, stagger: 0.38, ease: 'back.out(3)' }, 0.35)
      .fromTo('.intro__pass', { scale: 2.4, rotate: -24, autoAlpha: 0 }, { scale: 1, rotate: -6, autoAlpha: 1, duration: 0.4, ease: 'power4.in' }, 1.7)
      .fromTo('.intro__col', { yPercent: 100 }, { yPercent: 0, duration: 0.55, stagger: 0.07, ease: 'expo.inOut' }, 2.15)
      .set('.intro__ui', { autoAlpha: 0 }, 2.9)
      .to('.intro__col', { yPercent: -100, duration: 0.7, stagger: 0.07, ease: 'expo.inOut' }, 3.0);

    const skip = () => { tl.timeScale(6); };
    window.addEventListener('keydown', skip);
    el.addEventListener('pointerdown', skip);
    return () => { window.removeEventListener('keydown', skip); tl.kill(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={root} className="intro" role="status" aria-label="Running checks, then loading the portfolio">
      <div className="intro__ui">
        <p className="intro__tag">Umang Saija · QA build</p>
        <p className="intro__num" aria-hidden="true">000</p>
        <ul className="intro__list" aria-hidden="true">
          {CHECKS.map((c) => <li key={c} className="intro__chk"><i />{c}</li>)}
        </ul>
        <span className="intro__pass" aria-hidden="true">Pass</span>
      </div>
      <div className="intro__cols" aria-hidden="true">
        {COLUMNS.map((c) => <i key={c} className="intro__col" style={{ background: c }} />)}
      </div>
    </div>
  );
}
