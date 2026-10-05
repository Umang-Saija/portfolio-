import { useEffect, useRef } from 'react';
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
              <li key={c.k} className={`hf__chip hf__chip--${c.k}`} style={{ '--c': c.color, '--d': c.d }}>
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
        <p className="hf__hint label">
          {inspect ? 'hold to deep-scan' : 'move your cursor to inspect · press I to toggle'}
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
      gsap.set(`${s} .hf__chip`, { autoAlpha: 0, scale: 0.6 });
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
        .to(`${s} .ch`, { yPercent: 0, filter: 'blur(0px)', duration: 1.6, stagger: 0.06 }, 0.1)
        // the scan: an x-ray portrait, swept into the photograph by a beam of light
        .set(scan, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)' }, 0.2)
        .set(photo, { clipPath: 'inset(0% 0% 100% 0%)' }, 0.2)
        .to(beam, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 0.55)
        .to(sweep, { p: 100, duration: 2.1, ease: 'power2.inOut', onUpdate: paint }, 0.7)
        .to(beam, { autoAlpha: 0, duration: 0.4, ease: 'none' }, 2.7)
        .to(scan, { autoAlpha: 0, duration: 0.5, ease: 'none' }, 2.75)
        .to(`${s} .wd__in`, { yPercent: 0, duration: 1.3, stagger: 0.028 }, 0.9)
        .to([`${s} .hf__bar`, `${s} .hf__meta`, `${s} .hf__foot`], { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 1.4)
        .to(`${s} .hf__chip`, { autoAlpha: 1, scale: 1, duration: 1.1, stagger: 0.14, ease: 'back.out(1.6)' }, 2.2);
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
        onUpdate: (self) => root.current.style.setProperty('--hp', self.progress.toFixed(4)),
      });
      return () => st.kill();
    },
    { scope: root },
  );

  // Pointer parallax (depth): shared CSS variables, both layers read them.
  useEffect(() => {
    if (reducedMotion() || !finePointer()) return undefined;
    const el = root.current;
    const s = { x: 0, y: 0, tx: 0, ty: 0, vis: true };
    const io = new IntersectionObserver(([e]) => { s.vis = e.isIntersecting; });
    io.observe(el);
    const onMove = (e) => { s.tx = (e.clientX / window.innerWidth) * 2 - 1; s.ty = (e.clientY / window.innerHeight) * 2 - 1; };
    window.addEventListener('pointermove', onMove, { passive: true });
    const tick = () => {
      if (!s.vis) return;
      s.x += (s.tx - s.x) * 0.07;
      s.y += (s.ty - s.y) * 0.07;
      el.style.setProperty('--mx', s.x.toFixed(3));
      el.style.setProperty('--my', s.y.toFixed(3));
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); window.removeEventListener('pointermove', onMove); io.disconnect(); };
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
        auto
        autoRadius={170}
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
