import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, reducedMotion, finePointer } from '../lib/gsap';
import { profile, lede } from '../data/content';
import { useMood } from '../lib/useMood';
import { asset } from '../lib/asset';
import Inspectable from './Inspectable';
import HeroGL from './HeroGL';
import Words from './Words';

const CHIPS = [
  { k: 'commerce', label: 'Commerce', sub: 'SFCC · B2B · Shopify', color: '#ffb347', d: 30 },
  { k: 'data', label: 'Data Cloud', sub: 'BYOL · DMOs · RFM', color: '#4cc9ff', d: -38 },
  { k: 'agents', label: 'Agentforce', sub: 'Agentblazer Legend ×2', color: '#a58bff', d: 22 },
];

const Chars = ({ text }) => (
  <span className="hf__word" aria-hidden="true">
    {[...text].map((c, i) => (
      <span className="chm" key={i}>
        <span className="ch">{c}</span>
      </span>
    ))}
  </span>
);

function HeroFace({ mode }) {
  const inspect = mode === 'inspect';
  const Name = inspect ? 'div' : 'h1';
  return (
    <div className={`hf hf--${mode}`}>
      {!inspect && <div className="hf__glow" aria-hidden="true" />}

      <div className="hf__bar">
        <span className="label hf__tag">{inspect ? 'layer 02 · inspect' : 'layer 01 · surface'}</span>
        <span className="label">{profile.location}</span>
      </div>

      <div className="hf__top">
        <p className="hf__lede serif dt" data-dt="p.lede">
          <Words parts={lede} mode={mode} penDelay={1.9} />
        </p>
        <dl className="hf__meta dt" data-dt="dl.meta">
          <div><dt>Role</dt><dd>{profile.role}</dd></div>
          <div><dt>At</dt><dd>{profile.company}</dd></div>
          <div><dt>Works on</dt><dd>Commerce · Data Cloud · Agentforce</dd></div>
          <div><dt>Since</dt><dd>Sep 2022</dd></div>
        </dl>
      </div>

      <div className="hf__stage">
        <Name className="hf__name dt" data-dt="h1.name">
          {!inspect && <span className="sr-only">{profile.name}</span>}
          <Chars text="UMANG" />
          <Chars text="SAIJA" />
        </Name>

        <div className="hf__pwrap dt" data-dt="img.portrait">
          {inspect ? (
            <img className="hf__photo" src={asset('assets/v3/umang-scan.webp')} width="896" height="1200" alt="" decoding="async" draggable="false" />
          ) : (
            <>
              <img className="hf__photo" src={asset('assets/v3/umang-cutout.webp')} width="896" height="1200" alt="Portrait of Umang Saija" decoding="async" fetchpriority="high" draggable="false" />
              <img className="hf__scan" src={asset('assets/v3/umang-scan.webp')} width="896" height="1200" alt="" aria-hidden="true" decoding="async" draggable="false" />
              <i className="hf__beam" aria-hidden="true" />
            </>
          )}
          <ul className="hf__chips" aria-label={inspect ? undefined : 'Areas of focus'}>
            {CHIPS.map((c) => (
              <li key={c.k} className={`hf__chip hf__chip--${c.k}`} data-d={c.d} style={{ '--c': c.color }}>
                <span className="hf__chipin glass">
                  <i className="hf__chipdot" />
                  <b>{c.label}</b>
                  <small className="mono">{c.sub}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hf__foot">
        <p className="hf__proof mono">
          <b>0</b> P1 escapes <i>/</i> <b>6+</b> enterprise engagements
        </p>
        <span className="hf__cue label">
          Scroll <span className="hf__cue-line" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

export default function Hero({ ready }) {
  const root = useRef(null);
  const gl = useRef(null);
  const played = useRef(false);
  const [P] = useState(() => ({ hp: 0, x: 0, y: 0, render: () => {} }));
  useMood(root, 'hero');

  // Hide the entrance targets before first paint; reveal when the preloader hands over.
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const s = '.hf--surface';
      gsap.set(`${s} .ch`, { yPercent: 118, filter: 'blur(14px)' });
      gsap.set(`${s} .hf__photo`, { clipPath: 'inset(0% 0% 100% 0%)' });
      gsap.set(`${s} .hf__scan`, { autoAlpha: 0 });
      gsap.set(`${s} .wd__in`, { yPercent: 115 });
      gsap.set(`${s} .hf__chipin`, { autoAlpha: 0, scale: 0.6 });
      gsap.set(`${s} .hf__glow`, { autoAlpha: 0 });
      gsap.set([`${s} .hf__bar`, `${s} .hf__meta`, `${s} .hf__foot`], { autoAlpha: 0, y: 14 });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!ready || played.current || reducedMotion()) return;
      played.current = true;
      const s = '.hf--surface';
      const sweep = { p: 0 };
      const photo = root.current.querySelector(`${s} .hf__photo`);
      const scan = root.current.querySelector(`${s} .hf__scan`);
      const beam = root.current.querySelector(`${s} .hf__beam`);
      const paint = () => {
        photo.style.clipPath = `inset(0% 0% ${(100 - sweep.p).toFixed(2)}% 0%)`;
        scan.style.clipPath = `inset(${sweep.p.toFixed(2)}% 0% 0% 0%)`;
        beam.style.top = `${sweep.p.toFixed(2)}%`;
      };

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.to(`${s} .hf__glow`, { autoAlpha: 1, duration: 2.2, ease: 'power2.out' }, 0)
        .to(`${s} .ch`, { yPercent: 0, filter: 'blur(0px)', duration: 1.3, stagger: 0.045 }, 0.05)
        // the scan: an x-ray portrait, swept into the photograph by a beam of light
        .set(scan, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)' }, 0.2)
        .set(photo, { clipPath: 'inset(0% 0% 100% 0%)' }, 0.2)
        .to(beam, { autoAlpha: 1, duration: 0.25, ease: 'none' }, 0.3)
        .to(sweep, { p: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: paint }, 0.4)
        .to(beam, { autoAlpha: 0, duration: 0.3, ease: 'none' }, 2.0)
        .to(scan, { autoAlpha: 0, duration: 0.4, ease: 'none' }, 2.05)
        .to(`${s} .wd__in`, { yPercent: 0, duration: 1.1, stagger: 0.024 }, 0.55)
        .to([`${s} .hf__bar`, `${s} .hf__meta`, `${s} .hf__foot`], { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 1.0)
        .to(`${s} .hf__chipin`, { autoAlpha: 1, scale: 1, duration: 0.9, stagger: 0.1, ease: 'back.out(1.6)' }, 1.5);
    },
    { scope: root, dependencies: [ready] },
  );

  // Scroll: one CSS variable drives both layers so they never drift apart.
  useGSAP(
    () => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => { P.hp = self.progress; P.render(); },
      });
      return () => st.kill();
    },
    { scope: root },
  );

  // Depth: scroll + pointer parallax. Written straight onto the handful of elements that
  // move (both layers), never as inherited CSS variables, which would restyle the whole hero.
  useEffect(() => {
    const el = root.current;
    const q = (sel) => [...el.querySelectorAll(sel)];
    const els = {
      top: q('.hf__top'), name: q('.hf__name'), pwrap: q('.hf__pwrap'), glow: q('.hf__glow'),
      chips: q('.hf__chip').map((n) => ({ n, d: Number(n.dataset.d) || 0 })),
    };
    P.render = () => {
      const { hp, x, y } = P;
      const vh = window.innerHeight / 100;
      els.top.forEach((n) => { n.style.transform = `translate3d(0,${(-hp * 6 * vh).toFixed(1)}px,0)`; n.style.opacity = Math.max(0, 1 - hp * 1.25).toFixed(3); });
      els.name.forEach((n) => { n.style.transform = `translate3d(${(-14 * x).toFixed(1)}px,${(-9 * hp * vh - 8 * y).toFixed(1)}px,0)`; });
      els.pwrap.forEach((n) => { n.style.transform = `translate3d(calc(-50% + ${(12 * x).toFixed(1)}px),${(7 * hp * vh + 8 * y).toFixed(1)}px,0)`; });
      els.glow.forEach((n) => { n.style.transform = `translate3d(${(28 * x).toFixed(1)}px,${(18 * y).toFixed(1)}px,0)`; });
      els.chips.forEach(({ n, d }) => { n.style.transform = `translate3d(${(x * d).toFixed(1)}px,${(y * d * 0.7).toFixed(1)}px,0)`; });
    };
    P.render();
    if (reducedMotion() || !finePointer()) return () => { P.render = () => {}; };

    const s = { tx: 0, ty: 0, vis: true };
    const io = new IntersectionObserver(([e]) => { s.vis = e.isIntersecting; });
    io.observe(el);
    const onMove = (e) => { s.tx = (e.clientX / window.innerWidth) * 2 - 1; s.ty = (e.clientY / window.innerHeight) * 2 - 1; };
    window.addEventListener('pointermove', onMove, { passive: true });
    const tick = () => {
      if (!s.vis) return;
      const dx = s.tx - P.x;
      const dy = s.ty - P.y;
      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return; // idle: no writes at all
      P.x += dx * 0.07;
      P.y += dy * 0.07;
      P.render();
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); window.removeEventListener('pointermove', onMove); io.disconnect(); P.render = () => {}; };
  }, []);

  // DevTools-style measurements: real rendered sizes, mirrored into the inspect layer.
  useEffect(() => {
    const el = root.current;
    const measure = () => {
      el.querySelectorAll('.hf--surface [data-dt]').forEach((node) => {
        const r = node.getBoundingClientRect();
        const dim = `${Math.round(r.width)} × ${Math.round(r.height)}`;
        const key = node.dataset.dt;
        el.querySelectorAll(`[data-dt="${key}"]`).forEach((n) => { n.dataset.dim = dim; });
      });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    measure();
    return () => ro.disconnect();
  }, []);

  return (
    <section id="top" ref={root} className="hero" aria-label="Introduction">
      <Inspectable
        className="hero__insp"
        toggleLabel="Inspect view"
        toggleClass="insp__toggle--hero"
        onFrame={(f) => gl.current && gl.current.draw(f)}
        surface={<HeroFace mode="surface" />}
        inspect={
          <>
            <HeroGL ref={gl} />
            <HeroFace mode="inspect" />
          </>
        }
      />
    </section>
  );
}
