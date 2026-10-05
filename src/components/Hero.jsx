import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap';
import { pointerParallax } from '../lib/fx';
import { lede, profile } from '../data/content';
import { asset } from '../lib/asset';
import { Play, ArrowUpRight, Tick } from './Icons';
import { scrollToId } from '../lib/scroll';

const NAME = [['U', 'M', 'A', 'N', 'G'], ['S', 'A', 'I', 'J', 'A']];
/** The three things the hero line says I test, rolled one at a time. Same words as `lede`. */
const ROLL = lede.filter((p) => typeof p !== 'string').map((p) => p.hl);
const PLAIN = lede.map((p) => (typeof p === 'string' ? p : p.hl)).join('');

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(root.current);
        gsap.set(q('.ch'), { yPercent: 110 });
        gsap.set(q('.hero__me img'), { y: 70, autoAlpha: 0, scale: 0.97 });
        gsap.set(q('.dial'), { autoAlpha: 0, scale: 0.86 });
        gsap.set(q('.hero__tag, .hero__lede, .hero__cta > *, .hero__cue'), { y: 22, autoAlpha: 0 });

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
            .to(q('.hero__cue'), { y: 0, autoAlpha: 1, duration: 0.9 }, 1.3);
        };
        const waiting = document.documentElement.dataset.intro === 'on';
        const ready = () => document.fonts?.ready.then(play);
        if (waiting) window.addEventListener('introdone', ready, { once: true });
        else ready();
        const bail = setTimeout(play, waiting ? 6500 : 1400);

        const drift = gsap.to(q('.hero__me'), { yPercent: 6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
        // Cursor light: a warm pool that follows the pointer (a transform on one layer, so no repaint of the hero)
        const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
        const spot = q('.hero__spot')[0];
        const cleanups = [];
        if (fine && spot) {
          const sx = gsap.quickTo(spot, 'x', { duration: 0.9, ease: 'power3' });
          const sy = gsap.quickTo(spot, 'y', { duration: 0.9, ease: 'power3' });
          const mv = (e) => { const r = root.current.getBoundingClientRect(); sx(e.clientX - r.left); sy(e.clientY - r.top); };
          root.current.addEventListener('pointermove', mv, { passive: true });
          cleanups.push(() => root.current.removeEventListener('pointermove', mv));

          // Magnetic type: letters near the pointer open up along the font's width axis (125% -> 148%)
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
              const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
              tgt[i] = 125 + 23 * Math.max(0, 1 - d / 280);
            });
            if (!raf) raf = requestAnimationFrame(loop);
          };
          const rest = () => { tgt.fill(125); if (!raf) raf = requestAnimationFrame(loop); };
          const nameEl = q('.hero__name')[0];
          nameEl.addEventListener('pointermove', type, { passive: true });
          nameEl.addEventListener('pointerleave', rest);
          cleanups.push(() => { nameEl.removeEventListener('pointermove', type); nameEl.removeEventListener('pointerleave', rest); cancelAnimationFrame(raf); });
        }

        // Depth on scroll: each glass card drifts at its own speed
        const depth = q('.gcard').map((c, i) => gsap.to(c, { yPercent: [-30, 18, -50][i] ?? -20, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } }));
        cleanups.push(() => depth.forEach((d) => { d.scrollTrigger?.kill(); d.kill(); }));

        const un = [...cleanups, pointerParallax(root.current, q('.dial')[0], 14), ...q('.gcard').map((c) => pointerParallax(root.current, c, Number(c.dataset.amp) || 20))];
        gsap.set(q('.gcard'), { autoAlpha: 0, y: 40, scale: 0.94 });
        const cards = () => gsap.to(q('.gcard'), { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, stagger: 0.16, ease: 'expo.out', delay: 0.9 });
        if (waiting) window.addEventListener('introdone', cards, { once: true }); else cards();
        return () => { window.removeEventListener('introdone', ready); window.removeEventListener('introdone', cards); un.forEach((f) => f()); clearTimeout(bail); tl?.kill(); drift.scrollTrigger?.kill(); drift.kill(); };
      });
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="hero sheet sheet--hero" data-tone="dark" data-rail="top" aria-labelledby="hero-h">
      <p className="hero__tag">{profile.role}, {profile.company}</p>

      <h1 id="hero-h" className="hero__name" aria-label={profile.short}>
        {NAME.map((word) => (
          <span key={word.join('')} className="hero__line" aria-hidden="true">
            {word.map((c, i) => <span key={i} className="ch">{c}</span>)}
          </span>
        ))}
      </h1>

      <div className="hero__spot" aria-hidden="true" />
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

          <div className="gcard gcard--a" data-amp="34" aria-hidden="true">
            <div className="gcard__in">
              <b className="g0">0</b>
              <span><strong>P1 escapes</strong>across 6+ enterprise engagements</span>
            </div>
          </div>

          <div className="gcard gcard--b" data-amp="22" aria-hidden="true">
            <div className="gcard__in">
              <p className="gc__top"><i /> Live run <em>build v4</em></p>
              <ul>
                <li><Tick /> Contract price at the right tier</li>
                <li><Tick /> Audience equals the segment</li>
                <li><Tick /> Agent refuses the out-of-policy ask</li>
              </ul>
            </div>
          </div>

          <div className="gcard gcard--c" data-amp="46" aria-hidden="true">
            <div className="gcard__in">
              <span className="gc__badges">
                {['claude-architect', 'agentforce-specialist', 'data-cloud-consultant', 'istqb-ctfl'].map((id) => (
                  <img key={id} src={asset(`assets/v4/stickers/${id}.webp`)} alt="" width="472" height="472" loading="lazy" decoding="async" />
                ))}
              </span>
              <span><strong>11 certifications</strong>Salesforce · Shopify · Anthropic</span>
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
              {[...ROLL, ROLL[0]].map((t, i) => <span key={i} className="roll__it">{t}</span>)}
            </span>
          </span>
        </p>
        <div className="hero__cta">
          <a className="btn btn--white" data-magnet="" href="#film" onClick={(e) => { e.preventDefault(); scrollToId('film'); }}>
            <Play /> Meet me <span className="hero__dur">0:40</span>
          </a>
          <a className="btn btn--line" data-magnet="" href={profile.calendly} target="_blank" rel="noopener noreferrer">
            Book a call <ArrowUpRight />
          </a>
        </div>
      </div>

      <p className="hero__cue" aria-hidden="true"><i /> Scroll</p>
    </section>
  );
}
