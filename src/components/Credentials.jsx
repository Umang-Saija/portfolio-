import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, Draggable, useGSAP, reducedMotion } from '../lib/gsap';
import { certifications } from '../data/content';
import { asset } from '../lib/asset';
import { Tick } from './Icons';

const NUM = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
// Hand-placed tilt and size so the board reads as a loosely stuck sheet, not a grid.
const TILT = [-7, 5, -3, 8, -6, 3, -9, 6, -4, 7, -2];
const SIZE = [1.12, 0.96, 1, 1.04, 1.1, 0.94, 1, 1.08, 0.98, 1.04, 1.16];
const LIFT = [0, 26, -10, 18, -22, 12, 30, -14, 8, 24, -6];

// The tape runs Jun 2023 to Jun 2026: 36 months from the first certificate to the latest.
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
/** Months after Jun 2023. A year with no month (the Agentforce badge says only "2025") sits mid-year (July), and the slip shows just the year. */
const monthOf = (date) => {
  const m = /^([A-Z][a-z]{2}) (\d{4})$/.exec(date);
  return m ? (Number(m[2]) - 2023) * 12 + MON[m[1]] - 6 : (Number(date) - 2023) * 12 + 1;
};
// Two certificates in the same month (Mar 2024: Copado and Business Analyst) get a half-month step, so every pin has its own spot on the tape
const POS = certifications.map((c, i, all) => monthOf(c.date) + all.slice(0, i).filter((o) => monthOf(o.date) === monthOf(c.date)).length * 0.5);
const YEARS = [[2023, 0], [2024, 7], [2025, 19], [2026, 31]];
const issuers = new Set(certifications.map((c) => c.issuer)).size;

/** Eleven stickers you can move, and the same eleven stuck along a measuring tape. Point at one and its slip shows. */
export default function Credentials() {
  const root = useRef(null);
  const ins = useRef(null);
  const scroller = useRef(null);
  const pins = useRef([]);
  const board = useRef(null);
  const source = useRef('auto'); // who last changed the slip: auto, scroll or user
  const lock = useRef(0);        // ignore scroll events caused by our own scrollTo
  const raf = useRef(0);
  const pause = useRef(0);
  const touching = useRef(0);
  const count = certifications.length;
  const calm = reducedMotion();
  const [active, setActive] = useState(0);
  const [rove, setRove] = useState(0);        // the one pin that is a tab stop
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);       // a short pause after the visitor touches something
  const [userPaused, setUserPaused] = useState(false); // the Pause button
  const [focused, setFocused] = useState(false);       // focus is inside the tape

  const nudge = useCallback(() => {
    setPaused(true); clearTimeout(pause.current);
    pause.current = setTimeout(() => setPaused(false), 9000);
  }, []);
  const choose = useCallback((i, from = 'user') => { source.current = from; setActive(i); if (from === 'user') { setRove(i); nudge(); } }, [nudge]);
  useEffect(() => () => { clearTimeout(pause.current); cancelAnimationFrame(raf.current); }, []);

  // Only run the slideshow while the slip and tape are on screen (the section itself is taller than a short screen)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(ins.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || paused || userPaused || focused || calm) return undefined;
    const id = setInterval(() => { source.current = 'auto'; setActive((a) => (a + 1) % count); }, 2800);
    return () => clearInterval(id);
  }, [inView, paused, userPaused, focused, calm, count]);

  // On a phone the tape is wider than the screen: bring the chosen pin to the middle
  useEffect(() => {
    const sc = scroller.current; const pin = pins.current[active];
    if (!sc || !pin || sc.scrollWidth <= sc.clientWidth + 2 || source.current === 'scroll') return;
    const r = pin.getBoundingClientRect(); const s = sc.getBoundingClientRect();
    lock.current = Date.now() + 900;
    sc.scrollTo({ left: sc.scrollLeft + (r.left + r.width / 2) - (s.left + s.width / 2), behavior: calm ? 'auto' : 'smooth' });
  }, [active, calm]);

  // ...and while someone pulls the tape, the pin nearest the middle is the one on the slip.
  // A finger on the tape also stops the slideshow and releases our own scroll lock, so the two never fight.
  const touch = () => { touching.current = Date.now() + 700; lock.current = 0; nudge(); };
  const onScroll = () => {
    if (Date.now() < lock.current || Date.now() > touching.current) return;
    touching.current = Date.now() + 250;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const sc = scroller.current; if (!sc || sc.scrollWidth <= sc.clientWidth + 2) return;
      const mid = sc.getBoundingClientRect().left + sc.clientWidth / 2;
      let best = 0; let bd = Infinity;
      pins.current.forEach((p, i) => { const r = p.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
      setActive((cur) => { if (best !== cur) { source.current = 'scroll'; setRove(best); } return best; });
    });
  };

  // Left and right move along the tape from the pin that has focus. Up and down keep scrolling the page.
  const onKey = (e) => {
    const at = pins.current.indexOf(document.activeElement);
    const from = at < 0 ? active : at;
    const next = { ArrowRight: (from + 1) % count, ArrowLeft: (from - 1 + count) % count, Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose(next); pins.current[next]?.focus({ preventScroll: true });
  };

  useGSAP(
    () => {
      const stickers = gsap.utils.toArray('.stk', root.current);
      let dead = false; let drags = [];
      const settle = (d) => {
        const dist = Math.hypot(d.x, d.y);
        if (dist > 0.5 && dist < 78) gsap.to(d.target, { x: 0, y: 0, duration: 0.55, ease: 'back.out(2.4)', overwrite: 'auto' });
      };
      const make = (inertia) => {
        let z = 10;
        drags = Draggable.create(stickers, {
          type: 'x,y',
          bounds: root.current.querySelector('.inner'),
          inertia,
          zIndexBoost: false,
          onPress() { this.target.parentNode.style.zIndex = ++z; this.target.classList.add('is-held'); gsap.to(this.target, { scale: 1.1, duration: 0.25, ease: 'power3.out' }); },
          onRelease() { this.target.classList.remove('is-held'); gsap.to(this.target, { scale: 1, duration: 0.6, ease: 'back.out(2.2)' }); },
          onDragEnd() { if (!this.isThrowing) settle(this); },
          onThrowComplete() { settle(this); },
          onClick() { choose(stickers.indexOf(this.target)); },
        });
        // On touch screens a sideways drag moves a sticker, and a swipe that starts upward or downward still scrolls the page
        if (window.matchMedia('(pointer: coarse)').matches) drags.forEach((d) => { d.target.style.touchAction = 'pan-y'; });
      };
      // Stickers can be moved on any screen, with a little throw from the inertia plugin (loaded only when needed)
      import('gsap/InertiaPlugin')
        .then((m) => { gsap.registerPlugin(m.InertiaPlugin); if (!dead) make(!reducedMotion()); })
        .catch(() => { if (!dead) make(false); });

      const reset = root.current.querySelector('.stk-reset');
      const onReset = () => { gsap.killTweensOf(stickers, 'x,y,scale'); gsap.to(stickers, { x: 0, y: 0, scale: 1, duration: 0.9, ease: 'expo.out', stagger: 0.03 }); };
      reset?.addEventListener('click', onReset);

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(stickers, {
          y: -260, scale: 1.5, autoAlpha: 0, duration: 1.1, stagger: 0.07, ease: 'back.out(1.5)', clearProps: 'opacity,visibility',
          scrollTrigger: { trigger: board.current, start: 'top 78%', once: true },
        });
        // The tape is pulled out from its hook, and the pins pop on as it passes
        gsap.fromTo('.cr-rail', { clipPath: 'inset(-240px 100% -240px -40px)' }, {
          clipPath: 'inset(-240px -40px -240px -40px)', duration: 1.5, ease: 'expo.out',
          onComplete: () => gsap.set('.cr-rail', { clearProps: 'clipPath' }),
          scrollTrigger: { trigger: '.cr-ins', start: 'top 82%', once: true },
        });
        gsap.from('.cr-pin', {
          scale: 0, autoAlpha: 0, duration: 0.6, stagger: 0.09, delay: 0.25, ease: 'back.out(2.4)', clearProps: 'scale,opacity,visibility',
          scrollTrigger: { trigger: '.cr-ins', start: 'top 82%', once: true },
        });
      });
      // The sheet itself floats a little as it crosses the screen
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('.stk-sheet', { rotate: -1.4, y: 24 }, { rotate: 1.2, y: -24, ease: 'none', scrollTrigger: { trigger: '.stk-sheet', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
      });

      return () => {
        dead = true;
        reset?.removeEventListener('click', onReset);
        mm.revert();
        drags.forEach((d) => d.kill());
        gsap.set(stickers, { clearProps: 'x,y,scale' });
      };
    },
    { scope: root },
  );

  const cur = certifications[active];

  return (
    <section id="credentials" ref={root} className="sheet sheet--cobalt creds" data-tone="dark" data-rail="credentials" aria-labelledby="cr-h">
      <div className="cr-belts" aria-hidden="true">
        {[['a', 'Passed'], ['b', 'Certified']].map(([k, word]) => (
          <div key={k} className={`cr-belt cr-belt--${k}`}>
            <div className="cr-belt__track">
              {[0, 1].map((n) => (
                <ul key={n} className="cr-belt__set">
                  {Array.from({ length: 5 }, (_, i) => <li key={i}>{word}<Tick /></li>)}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="inner">
        <div className="creds__head">
          <h2 id="cr-h" className="disp h2" data-stretch>
            <span className="ln ln--hot">{NUM[count] || count}</span> <span className="ln">certifications<span className="cr-dot">.</span></span>
          </h2>
          <div className="creds__side">
            <p className="creds__note">
              Jun 2023 to Jun 2026, across Salesforce, Shopify, Copado, ISTQB and Anthropic.
              <span className="creds__drag creds__drag--fine"> They’re stickers, so peel them off and move them around.</span>
              <span className="creds__drag creds__drag--touch"> They’re stickers: drag them around, then explore the tape below.</span>
            </p>
            <ul className="cr-stats" aria-label="At a glance">
              <li><i aria-hidden="true" />{count} passed</li>
              <li>{issuers} issuers</li>
              <li>3 years</li>
            </ul>
          </div>
        </div>

        <div className="stk-sheet">
          <div className="stk-paper">
            <i className="stk-bg" aria-hidden="true" />
            <i className="stk-reg stk-reg--tl" aria-hidden="true" /><i className="stk-reg stk-reg--tr" aria-hidden="true" />
            <i className="stk-reg stk-reg--bl" aria-hidden="true" />
            <ul className="stk-board" ref={board}>
              {certifications.map((c, i) => (
                <li key={c.id} className="stk-slot" style={{ '--r': `${TILT[i % TILT.length]}deg`, '--s': SIZE[i % SIZE.length], '--y': `${LIFT[i % LIFT.length]}px` }}>
                  <img className="stk-ghost" src={asset(`assets/v4/stickers/${c.img}.webp`)} alt="" aria-hidden="true" width="472" height="472" loading="lazy" decoding="async" draggable="false" />
                  <div className="stk" data-hot={active === i || undefined}>
                    <img src={asset(`assets/v4/stickers/${c.img}.webp`)} alt={`${c.full} certification badge`} width="472" height="472" loading="lazy" decoding="async" draggable="false" />
                  </div>
                </li>
              ))}
            </ul>
            <p className="stk-print" aria-hidden="true"><i className="stk-code" />Sheet 01<span className="stk-print__long"> · Quality assurance</span> · {count} die-cuts</p>
            <p className="stk-peel" aria-hidden="true">Peel <span>↗</span></p>
          </div>
          <i className="stk-curl" aria-hidden="true" />
        </div>
        <div className="stk-bar">
          <button type="button" className="stk-reset btn btn--line">Put them back</button>
        </div>

        <div className="cr-ins" ref={ins}>
          <div className="cr-ins__l">
          <article className="cr-slip" key={active} data-from={source.current} aria-hidden="true">
            <p className="cr-slip__tag">Certificate <b>{String(active + 1).padStart(2, '0')}</b> / {count}</p>
            <div className="cr-slip__names">
              {certifications.map((c, i) => <h3 key={c.id} className="cr-slip__name" data-on={i === active || undefined}>{c.full}</h3>)}
            </div>
            <dl className="cr-slip__rows">
              <div><dt>Issued by</dt><dd>{certifications.map((c, i) => <span key={c.id} data-on={i === active || undefined}>{c.issuer}</span>)}</dd></div>
              <div><dt>Date</dt><dd>{certifications.map((c, i) => <span key={c.id} data-on={i === active || undefined}>{c.date}</span>)}</dd></div>
            </dl>
            <p className="cr-slip__res"><Tick /> PASS</p>
            <img className="cr-slip__img" src={asset(`assets/v4/stickers/${cur.img}.webp`)} alt="" width="472" height="472" loading="lazy" decoding="async" />
          </article>
          {!calm && (
            <button type="button" className="cr-pause" aria-pressed={userPaused} onClick={() => setUserPaused((u) => !u)}>
              <i aria-hidden="true" data-on={userPaused || undefined} />{userPaused ? 'Play slideshow' : 'Pause slideshow'}
            </button>
          )}
          </div>

          <div className="cr-tape" role="group" aria-label="Certifications on a timeline from June 2023 to June 2026" onKeyDown={onKey}
            onFocus={() => setFocused(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
            <div className="cr-tape__scroll" ref={scroller} onScroll={onScroll} onTouchStart={touch} onTouchMove={touch} onWheel={touch} onPointerDown={touch}>
              <div className="cr-tape__strip">
                <div className="cr-rail">
                  <div className="cr-rail__in">
                    <i className="cr-ticks" aria-hidden="true" />
                    {YEARS.map(([y, m]) => <b key={y} className="cr-year" style={{ '--m': m }} aria-hidden="true">{y}</b>)}
                    {certifications.map((c, i) => (
                      <button
                        key={c.id}
                        type="button"
                        ref={(el) => { pins.current[i] = el; }}
                        className="cr-pin"
                        data-side={i % 2 === 0 ? 'up' : 'down'}
                        data-on={active === i || undefined}
                        style={{ '--m': POS[i], '--r': `${TILT[i % TILT.length] / 2}deg` }}
                        tabIndex={rove === i ? 0 : -1}
                        aria-label={`${c.full}, ${c.issuer}, ${c.date}`}
                        aria-current={active === i ? 'true' : undefined}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && choose(i)}
                        onFocus={() => choose(i)}
                        onClick={() => choose(i)}
                      >
                        <img src={asset(`assets/v4/stickers/${c.img}.webp`)} alt="" width="472" height="472" loading="lazy" decoding="async" draggable="false" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <p className="cr-hint" aria-hidden="true">Pull the tape <span>→</span></p>
          </div>
        </div>

        <ol className="sr-only" aria-label="Certifications in date order">
          {certifications.map((c) => <li key={c.id}>{c.date}: {c.full}, {c.issuer}</li>)}
        </ol>
      </div>
    </section>
  );
}
