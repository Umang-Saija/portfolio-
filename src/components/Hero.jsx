import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap';
import { lede, profile } from '../data/content';
import { asset } from '../lib/asset';
import { Play, ArrowUpRight, Tick } from './Icons';
import { scrollToId } from '../lib/scroll';

const NAME = [['U', 'M', 'A', 'N', 'G'], ['S', 'A', 'I', 'J', 'A']];
/** The three things the hero line says I test. Same words as `lede`. Each is an "act" of the scroll-driven hero. */
const ACTS = lede.filter((p) => typeof p !== 'string').map((p) => p.hl);
const WORDS = ['Money', 'Names', 'Questions'];
const PLAIN = lede.map((p) => (typeof p === 'string' ? p : p.hl)).join('');

/**
 * Hero as a three-act story. On desktop the hero pins for about two screens; scrolling advances the sentence from
 * money to names to questions, and the glass panel beside the portrait shows what gets checked in each one.
 * (Illustrative, drawn from the résumé's scope; no client data.) On touch, small screens and reduced motion it is a calm static hero.
 */
export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const el = root.current;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1100px) and (prefers-reduced-motion: no-preference)', () => {
        el.dataset.pinned = 'true';
        const setAct = (n) => { if (el.dataset.act !== String(n)) { el.dataset.act = String(n); el.style.setProperty('--act', n); } };
        setAct(0);
        ScrollTrigger.refresh();
        const st = ScrollTrigger.create({
          trigger: el, start: 'top top', end: 'bottom bottom',
          onUpdate: (self) => setAct(Math.min(2, Math.floor(self.progress * 3 + 0.02))),
        });
        const dial = gsap.to(q('.dial__b'), { rotation: 240, transformOrigin: '50% 50%', ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
        const por = gsap.to(q('.hero__me'), { yPercent: -3, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true } });
        return () => { delete el.dataset.pinned; delete el.dataset.act; el.style.removeProperty('--act'); st.kill(); dial.scrollTrigger?.kill(); dial.kill(); por.scrollTrigger?.kill(); por.kill(); ScrollTrigger.refresh(); };
      });

      mm.add(MQ.motion, () => {
        gsap.set(q('.ch'), { yPercent: 110 });
        gsap.set(q('.hero__me img'), { y: 70, autoAlpha: 0, scale: 0.97 });
        gsap.set(q('.dial'), { autoAlpha: 0, scale: 0.86 });
        gsap.set(q('.hero__tag, .hero__lede, .hero__cta > *, .hero__steps'), { y: 22, autoAlpha: 0 });
        gsap.set(q('.scene'), { autoAlpha: 0, y: 40, scale: 0.95 });

        let started = false;
        let tl;
        const play = () => {
          if (started) return;
          started = true;
          tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          tl.to(q('.hero__tag'), { y: 0, autoAlpha: 1, duration: 0.9 }, 0)
            .to(q('.ch'), { yPercent: 0, duration: 1.2, stagger: 0.045 }, 0.1)
            .to(q('.dial'), { autoAlpha: 1, scale: 1, duration: 1.8 }, 0.3)
            .to(q('.hero__me img'), { y: 0, autoAlpha: 1, scale: 1, duration: 1.6 }, 0.35)
            .to(q('.hero__lede'), { y: 0, autoAlpha: 1, duration: 1 }, 0.7)
            .to(q('.hero__cta > *'), { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1 }, 0.95)
            .to(q('.scene'), { autoAlpha: 1, y: 0, scale: 1, duration: 1.3 }, 1.1)
            .to(q('.hero__steps'), { y: 0, autoAlpha: 1, duration: 0.9 }, 1.3);
        };
        const waiting = document.documentElement.dataset.intro === 'on';
        const ready = () => document.fonts?.ready.then(play);
        if (waiting) window.addEventListener('introdone', ready, { once: true });
        else ready();
        const bail = setTimeout(play, waiting ? 6500 : 1400);

        const cleanups = [];
        if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const pin = q('.hero__pin')[0];
          const spot = q('.hero__spot')[0];
          const sx = gsap.quickTo(spot, 'x', { duration: 0.9, ease: 'power3' });
          const sy = gsap.quickTo(spot, 'y', { duration: 0.9, ease: 'power3' });
          const mv = (e) => { const r = pin.getBoundingClientRect(); sx(e.clientX - r.left); sy(e.clientY - r.top); };
          pin.addEventListener('pointermove', mv, { passive: true });
          cleanups.push(() => pin.removeEventListener('pointermove', mv));

          // Magnetic type: letters near the pointer open up along the font's width axis (125% to 148%)
          const chs = q('.hero__name .ch');
          const cur = chs.map(() => 125);
          const tgt = chs.map(() => 125);
          let raf = 0;
          const loop = () => {
            let moving = false;
            chs.forEach((c, i) => {
              cur[i] += (tgt[i] - cur[i]) * 0.14;
              if (Math.abs(tgt[i] - cur[i]) > 0.15) moving = true; else cur[i] = tgt[i];
              c.style.fontStretch = `${cur[i].toFixed(1)}%`;
            });
            raf = moving ? requestAnimationFrame(loop) : 0;
          };
          const type = (e) => {
            chs.forEach((c, i) => {
              const r = c.getBoundingClientRect();
              tgt[i] = 125 + 23 * Math.max(0, 1 - Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) / 280);
            });
            if (!raf) raf = requestAnimationFrame(loop);
          };
          const rest = () => { tgt.fill(125); if (!raf) raf = requestAnimationFrame(loop); };
          const nameEl = q('.hero__name')[0];
          nameEl.addEventListener('pointermove', type, { passive: true });
          nameEl.addEventListener('pointerleave', rest);
          cleanups.push(() => { nameEl.removeEventListener('pointermove', type); nameEl.removeEventListener('pointerleave', rest); cancelAnimationFrame(raf); });
        }
        return () => { window.removeEventListener('introdone', ready); clearTimeout(bail); tl?.kill(); cleanups.forEach((f) => f()); };
      });
    },
    { scope: root },
  );

  const goAct = (i) => {
    const el = root.current;
    if (!el.dataset.pinned) return;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + total * ((i + 0.5) / 3), behavior: 'smooth' });
  };

  return (
    <section id="top" ref={root} className="hero sheet sheet--hero" data-tone="dark" data-rail="top" data-act="0" aria-labelledby="hero-h">
      <div className="hero__pin">
        <div className="hero__glow hero__glow--1" aria-hidden="true" />
        <div className="hero__glow hero__glow--2" aria-hidden="true" />
        <div className="hero__spot" aria-hidden="true" />

        <p className="hero__tag">{profile.role}, {profile.company}</p>

        <h1 id="hero-h" className="hero__name" aria-label={profile.short}>
          {NAME.map((word) => (
            <span key={word.join('')} className="hero__line" aria-hidden="true">
              {word.map((c, i) => <span key={i} className="ch">{c}</span>)}
            </span>
          ))}
        </h1>

        <div className="hero__stage">
          <div className="hero__me">
            <svg className="dial" viewBox="0 0 100 100" aria-hidden="true">
              <circle className="dial__c" cx="50" cy="50" r="49" />
              <circle className="dial__b" cx="50" cy="50" r="42" />
              <circle className="dial__a" cx="50" cy="50" r="35" />
            </svg>
            <img src={asset('assets/v4/umang-cutout.webp')} width="896" height="1200" alt="Portrait of Umang Saija" decoding="async"
              // eslint-disable-next-line react/no-unknown-property
              fetchpriority="high" />

            <div className="scene" aria-hidden="true">
              <div className="scene__in">
                <p className="scene__top"><i /> <span className="scene__title">
                  <em className="t0">Commerce checks</em><em className="t1">Data checks</em><em className="t2">Agent checks</em>
                </span></p>

                <ul className="act act--0">
                  <li><Tick /> Contract price at the right tier</li>
                  <li><Tick /> Bulk reorder lines survive recalculation</li>
                  <li><Tick /> Order payload matches at the ERP</li>
                </ul>
                <ul className="act act--1">
                  <li><Tick /> Federated rows reconcile with Snowflake</li>
                  <li><Tick /> Insight equals an independent SQL recompute</li>
                  <li><Tick /> Activated audience equals the segment</li>
                </ul>
                <div className="act act--2">
                  <p className="bub bub--q">Can you refund this order? It’s outside policy.</p>
                  <p className="bub bub--a">I can’t approve that. I’ll route it to a human.</p>
                  <p className="act__ok"><Tick /> Refuses the out-of-policy ask</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__copy">
          <p className="sr-only">{PLAIN}</p>
          <p className="hero__lede" aria-hidden="true">
            <span className="hero__lead">I test the systems that</span>
            <span className="roll">
              <span className="roll__in">
                {[...ACTS, ACTS[0]].map((t, i) => <span key={i} className="roll__it">{t}</span>)}
              </span>
            </span>
          </p>
          <div className="hero__cta">
            <a className="btn btn--white" data-magnet="" href="#film" onClick={(e) => { e.preventDefault(); scrollToId('film'); }}>
              <Play /> Meet me <span className="hero__dur">0:47</span>
            </a>
            <a className="btn btn--line" data-magnet="" href={profile.calendly} target="_blank" rel="noopener noreferrer">
              Book a call <ArrowUpRight />
            </a>
          </div>
        </div>

        <ol className="hero__steps" aria-label="Scroll to move through what I test">
          {WORDS.map((w, i) => (
            <li key={w}><button type="button" tabIndex={-1} onClick={() => goAct(i)} aria-label={`${w}: jump to this part`}><b>0{i + 1}</b><span>{w}</span><i /></button></li>
          ))}
        </ol>
        <p className="hero__cue" aria-hidden="true"><i /> Scroll</p>
      </div>
    </section>
  );
}
