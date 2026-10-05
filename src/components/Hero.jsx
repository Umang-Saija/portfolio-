import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { pointerParallax } from '../lib/fx';
import { lede, marquee, profile } from '../data/content';
import { asset } from '../lib/asset';
import { Burst, Play, ArrowUpRight } from './Icons';
import { scrollToId } from '../lib/scroll';

const NAME = [['U', 'M', 'A', 'N', 'G'], ['S', 'A', 'I', 'J', 'A']];
/** The three things the hero line says I test, rolled one at a time. Same words as `lede`. */
const ROLL = lede.filter((p) => typeof p !== 'string').map((p) => p.hl);
const PLAIN = lede.map((p) => (typeof p === 'string' ? p : p.hl)).join('');

function Band({ items }) {
  // The list is doubled so the loop is seamless at translateX(-50%).
  const run = [...items, ...items];
  return (
    <div className="band band--a" aria-hidden="true">
      <div className="band__track">
        {run.map((t, i) => (
          <span key={i} className="band__item">{t}<Burst /></span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(root.current);
        gsap.set(q('.ch'), { yPercent: 108 });
        gsap.set(q('.hero__me'), { y: 160, rotate: 7, scale: 0.9, autoAlpha: 0 });
        gsap.set(q('.hero__tag, .hero__lede, .hero__cta > *'), { y: 26, autoAlpha: 0 });
        gsap.set(q('.band--a'), { xPercent: -110, rotation: -1.2 });

        let started = false;
        let tl;
        const play = () => {
          if (started) return;
          started = true;
          tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          tl.to(q('.ch'), { yPercent: 0, duration: 1.1, stagger: 0.05 }, 0)
            .to(q('.hero__me'), { y: 0, rotate: -2, scale: 1, autoAlpha: 1, duration: 1.5 }, 0.35)
            .to(q('.hero__tag'), { y: 0, autoAlpha: 1, duration: 0.9 }, 0.2)
            .to(q('.hero__lede'), { y: 0, autoAlpha: 1, duration: 1 }, 0.6)
            .to(q('.hero__cta > *'), { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1 }, 0.9)
            .to(q('.band--a'), { xPercent: 0, duration: 1.6 }, 0.5);
        };
        const waiting = document.documentElement.dataset.intro === 'on';
        const ready = () => document.fonts?.ready.then(play);
        if (waiting) window.addEventListener('introdone', ready, { once: true });
        else ready();
        const bail = setTimeout(play, waiting ? 6500 : 1400);

        const drift = gsap.to(q('.hero__me'), { yPercent: 7, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
        const unparallax = pointerParallax(root.current, q('.hero__stage')[0], 14);
        return () => { window.removeEventListener('introdone', ready); unparallax(); clearTimeout(bail); tl?.kill(); drift.scrollTrigger?.kill(); drift.kill(); };
      });
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="hero sheet sheet--hero" data-tone="dark" data-rail="top" aria-labelledby="hero-h">
      <p className="hero__tag">{profile.role} · {profile.company}</p>

      <h1 id="hero-h" className="hero__name" aria-label={profile.short}>
        {NAME.map((word) => (
          <span key={word.join('')} className="hero__line" aria-hidden="true">
            {word.map((c, i) => <span key={i} className="ch">{c}</span>)}
          </span>
        ))}
      </h1>

      <div className="hero__stage">
        <div className="hero__me">
          <img src={asset('assets/v4/umang-sticker.webp')} width="968" height="1237" alt="Portrait of Umang Saija" decoding="async"
            // eslint-disable-next-line react/no-unknown-property
            fetchpriority="high" />
        </div>
      </div>

      <div className="hero__copy">
        <p className="sr-only">{PLAIN}</p>
        <p className="hero__lede" aria-hidden="true">
          <span className="hero__lead">I test the systems that</span>
          <span className="roll">
            <span className="roll__in">
              {[...ROLL, ROLL[0]].map((t, i) => <span key={i} className={`roll__it roll__it--${i % 3}`}>{t}</span>)}
            </span>
          </span>
        </p>
        <div className="hero__cta">
          <a className="btn btn--sun" data-magnet="" href="#film" onClick={(e) => { e.preventDefault(); scrollToId('film'); }}>
            <Play /> Meet me <span className="hero__dur">0:40</span>
          </a>
          <a className="btn btn--line" data-magnet="" href={profile.calendly} target="_blank" rel="noopener noreferrer">
            Book a call <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="bands">
        <Band items={marquee} />
      </div>
    </section>
  );
}
