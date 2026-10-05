import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { stopScroll, startScroll } from '../lib/scroll';
import { profile } from '../data/content';

const NAME = [['U', 'M', 'A', 'N', 'G'], ['S', 'A', 'I', 'J', 'A']];
const BUGS = [
  { id: 'BUG-01', label: 'Layout', note: 'Glyph squashed' },
  { id: 'BUG-02', label: 'Glyph', note: 'J upside down' },
  { id: 'BUG-03', label: 'Contrast', note: 'Fails 4.5:1' },
];

/**
 * First-visit intro, built from the job: the hero arrives *broken* (a squashed letter, an upside-down J, a washed-out line),
 * a tester's inspector box finds three defects one by one, logs them, and each snaps fixed. Then the stamp: 0 P1 escapes.
 * The broken name is the real hero name in the same place, so when the cover lifts nothing jumps.
 * Plays once per session; any click or key fast-forwards. Transforms and colour only.
 */
export default function Intro({ onDone }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    stopScroll();
    let tl;
    let done = false;
    let dead = false;
    const finish = () => {
      if (done) return;
      done = true;
      startScroll();
      window.dispatchEvent(new Event('introdone'));
      onDone();
    };

    const build = () => {
      const q = gsap.utils.selector(el);
      const base = el.getBoundingClientRect();
      const box = (node) => {
        const r = node.getBoundingClientRect();
        const pad = 14;
        return { x: r.left - base.left - pad, y: r.top - base.top - pad, width: r.width + pad * 2, height: r.height + pad * 2 };
      };
      const chars = q('.ch');
      const N = chars[3];
      const J = chars[8];
      const line2 = q('.hero__line')[1];
      const targets = [N, J, line2];

      // Broken build
      gsap.set(N, { scaleX: 0.5, skewX: 20, transformOrigin: '50% 100%' });
      gsap.set(J, { rotate: 180 });
      gsap.set(line2, { color: '#8e99ff' });
      gsap.set(q('.intro__lens'), { ...box(N), autoAlpha: 0 });
      gsap.set(q('.intro__row'), { autoAlpha: 0, y: 16 });
      gsap.set(q('.intro__stamp'), { autoAlpha: 0 });

      const chip = q('.intro__chip')[0];
      const chipText = (i) => { chip.textContent = `${BUGS[i].id} · ${BUGS[i].label}`; };
      const lens = q('.intro__lens')[0];

      tl = gsap.timeline({ onComplete: finish });
      tl.timeScale(1.2);
      // 0 → 0.6: the broken build flickers in
      tl.fromTo(q('.hero__line'), { x: () => gsap.utils.random(-30, 30), skewX: -8, autoAlpha: 0 }, { x: 0, skewX: 0, autoAlpha: 1, duration: 0.45, stagger: 0.1, ease: 'steps(5)' }, 0)
        .fromTo(q('.hero__tag'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.2)
        .add(() => el.querySelector('.hero__name').classList.add('is-glitch'), 0.05)
        .add(() => el.querySelector('.hero__name').classList.remove('is-glitch'), 0.6);

      const hunt = (i, at, fix) => {
        tl.add(() => chipText(i), at)
          .to(lens, { ...box(targets[i]), autoAlpha: 1, duration: i === 0 ? 0.3 : 0.45, ease: 'expo.out' }, at)
          .fromTo(q('.intro__chip'), { scale: 0.6, y: 8 }, { scale: 1, y: 0, duration: 0.35, ease: 'back.out(2.4)' }, at + 0.1)
          .to(lens, { scale: 1.04, repeat: 1, yoyo: true, duration: 0.14, ease: 'power1.inOut' }, at + 0.35)
          .add(fix, at + 0.62)
          .to(q('.intro__row')[i], { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' }, at + 0.62)
          .fromTo(q('.intro__row i')[i], { scale: 0 }, { scale: 1, duration: 0.35, ease: 'back.out(3)' }, at + 0.7);
      };

      hunt(0, 0.7, () => gsap.to(N, { scaleX: 1, skewX: 0, duration: 0.5, ease: 'elastic.out(1,0.5)' }));
      hunt(1, 1.7, () => gsap.to(J, { rotate: 0, duration: 0.55, ease: 'back.out(2.6)' }));
      hunt(2, 2.7, () => gsap.to(line2, { color: '#ffd84a', duration: 0.45, ease: 'power2.out' }));

      // Verdict: the inspector frames the whole name, then the stamp lands and the cover lifts.
      tl.to(lens, { ...box(el.querySelector('.hero__name')), duration: 0.5, ease: 'expo.inOut' }, 3.7)
        .to(q('.intro__chip'), { autoAlpha: 0, duration: 0.2 }, 3.7)
        .fromTo(q('.intro__stamp'), { scale: 2.6, rotate: -26, autoAlpha: 0 }, { scale: 1, rotate: -5, autoAlpha: 1, duration: 0.4, ease: 'power4.in' }, 4.0)
        .add(() => window.dispatchEvent(new Event('introdone')), 4.75)
        .to(el, { autoAlpha: 0, duration: 0.55, ease: 'power2.inOut' }, 4.8);
    };

    const start = () => { if (!tl && !dead) build(); };
    const fonts = document.fonts?.ready;
    fonts ? fonts.then(start) : start();
    const bail = setTimeout(start, 900);

    const skip = () => { if (tl) tl.timeScale(8); };
    window.addEventListener('keydown', skip);
    el.addEventListener('pointerdown', skip);
    return () => { dead = true; clearTimeout(bail); window.removeEventListener('keydown', skip); tl?.kill(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={root} className="intro" role="status" aria-label="Running a quick test pass, then loading the portfolio">
      <div className="intro__stage">
        <p className="hero__tag">{profile.role} · {profile.company}</p>
        <div className="hero__name" aria-hidden="true">
          {NAME.map((word) => (
            <span key={word.join('')} className="hero__line">
              {word.map((c, i) => <span key={i} className="ch">{c}</span>)}
            </span>
          ))}
        </div>
      </div>

      <div className="intro__lens" aria-hidden="true">
        <i /><i /><i /><i />
        <span className="intro__chip">BUG-01 · Layout</span>
      </div>

      <ul className="intro__log" aria-hidden="true">
        {BUGS.map((b) => (
          <li key={b.id} className="intro__row"><i />{b.id} <b>{b.label}</b> <em>{b.note}</em> <span>fixed</span></li>
        ))}
      </ul>
      <span className="intro__stamp" aria-hidden="true">0 P1 escapes</span>
    </div>
  );
}
