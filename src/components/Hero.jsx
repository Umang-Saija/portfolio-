import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { pointerParallax } from '../lib/fx';
import { lede, marquee, profile } from '../data/content';
import { asset } from '../lib/asset';
import { Burst, Play, ArrowUpRight, Tick } from './Icons';
import { scrollToId } from '../lib/scroll';

const NAME = [['U', 'M', 'A', 'N', 'G'], ['S', 'A', 'I', 'J', 'A']];

function Band({ items, className }) {
  // The list is doubled so the loop is seamless at translateX(-50%).
  const run = [...items, ...items];
  return (
    <div className={`band ${className}`} aria-hidden="true">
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
        // Initial state is set before first paint (layout effect), then released once the type is ready.
        const waiting = document.documentElement.dataset.intro === 'on';
        // When the intro ran, the real name is already on screen under its cover, so only the rest of the hero animates in.
        if (!waiting) gsap.set(q('.ch'), { fontStretch: '42%', yPercent: 108 });
        gsap.set(q('.hero__me'), { y: 160, rotate: 7, scale: 0.9, autoAlpha: 0 });
        gsap.set(q('.hero__tag, .hero__lede, .hero__cta > *'), { y: 26, autoAlpha: 0 });
        gsap.set(q('.hl'), { backgroundSize: '0% 100%', color: '#ffffff' });
        gsap.set(q('.hero__badge'), { scale: 0.2, rotate: -90, autoAlpha: 0 });
        gsap.set(q('.band--a'), { xPercent: -110, rotation: -1.7 });
        gsap.set(q('.band--b'), { xPercent: 110, rotation: 1.3 });

        let started = false;
        let tl;
        const play = () => {
          if (started) return;
          started = true;
          tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          if (!waiting) {
            tl.to(q('.ch'), { yPercent: 0, duration: 1.15, stagger: 0.055 }, 0)
              .to(q('.ch'), { fontStretch: '118%', duration: 1.7, stagger: 0.055, ease: 'power4.out' }, 0.05);
          }
          tl
            .to(q('.hero__me'), { y: 0, rotate: -2, scale: 1, autoAlpha: 1, duration: 1.5 }, 0.45)
            .to(q('.hero__tag'), { y: 0, autoAlpha: 1, duration: 0.9 }, 0.2)
            .to(q('.hero__lede'), { y: 0, autoAlpha: 1, duration: 1 }, 0.75)
            .to(q('.hl'), { backgroundSize: '100% 100%', color: '#0b0c12', duration: 0.8, stagger: 0.16, ease: 'power3.inOut' }, 1.15)
            .to(q('.hero__badge'), { scale: 1, rotate: 8, autoAlpha: 1, duration: 1.2, ease: 'back.out(1.6)' }, 1.5)
            .to(q('.hero__cta > *'), { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1 }, 1.0)
            .to(q('.band--a'), { xPercent: 0, duration: 1.6 }, 0.55)
            .to(q('.band--b'), { xPercent: 0, duration: 1.6 }, 0.7);
        };
        const ready = () => document.fonts?.ready.then(play);
        if (waiting) window.addEventListener('introdone', ready, { once: true });
        else ready();
        const bail = setTimeout(play, waiting ? 6500 : 1400);

        // Scroll life: the two name lines drift apart, the portrait lags a little.
        const drift = [
          gsap.to(q('.hero__line:nth-child(1)'), { xPercent: -7, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } }),
          gsap.to(q('.hero__line:nth-child(2)'), { xPercent: 6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } }),
          gsap.to(q('.hero__me'), { yPercent: 7, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } }),
        ];
        const unparallax = pointerParallax(root.current, q('.hero__stage')[0], 14);
        return () => { window.removeEventListener('introdone', ready); unparallax(); clearTimeout(bail); tl?.kill(); drift.forEach((d) => { d.scrollTrigger?.kill(); d.kill(); }); };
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
      <img
        src={asset('assets/v4/umang-sticker.webp')}
        width="968"
        height="1237"
        alt="Portrait of Umang Saija"
        decoding="async"
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority="high"
      />
      <span className="scan" aria-hidden="true" />
      <span className="bbox" aria-hidden="true"><i /><i /><i /><i /></span>
      <ul className="pins" aria-hidden="true">
        <li className="pin pin--a"><span>QA Lead</span> Data Cloud</li>
        <li className="pin pin--b"><span>Certified</span> Agentforce</li>
        <li className="pin pin--c"><span>Legend</span> 2025 · 2026</li>
      </ul>
      </div>

      <div className="hero__run" aria-hidden="true">
        <p className="run__top"><i /> live run <span>build v4</span></p>
        <ul>
          <li style={{ '--d': 0 }}><b>PASS</b> cart total = subtotal + tax</li>
          <li style={{ '--d': 1 }}><b>PASS</b> contract price at the right tier</li>
          <li style={{ '--d': 2 }}><b>PASS</b> audience = approved segment</li>
          <li style={{ '--d': 3 }}><b>PASS</b> agent refuses the out-of-policy ask</li>
          <li style={{ '--d': 4 }} className="run__end"><b>0</b> P1 escapes</li>
        </ul>
      </div>

      <div className="hero__badge" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="hero__badge-ring">
          <defs><path id="ring" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" /></defs>
          <text><textPath href="#ring" textLength="456" lengthAdjust="spacing">ZERO P1 ESCAPES • 6+ ENGAGEMENTS •</textPath></text>
        </svg>
        <Tick className="hero__badge-tick" />
      </div>
      </div>

      <div className="hero__copy">
        <p className="hero__lede">
          {lede.map((p, i) =>
            typeof p === 'string' ? p : <span key={i} className="hl">{p.hl}</span>,
          )}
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
        <Band items={[...marquee].reverse()} className="band--b" />
        <Band items={marquee} className="band--a" />
      </div>
    </section>
  );
}
