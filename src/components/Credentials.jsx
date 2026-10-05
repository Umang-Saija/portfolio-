import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useMood } from '../lib/useMood';
import { certifications } from '../data/content';
import { asset } from '../lib/asset';

const years = [...new Set(certifications.map((c) => c.year))].map((y) => ({
  y,
  at: certifications.findIndex((c) => c.year === y) / (certifications.length - 1),
}));

function tilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
  el.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`);
  el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
  el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
}
function untilt(e) {
  const el = e.currentTarget;
  ['--ry', '--rx'].forEach((k) => el.style.setProperty(k, '0deg'));
}

export default function Credentials() {
  const root = useRef(null);
  useMood(root, 'credentials');
  const track = useRef(null);
  const vp = useRef(null);
  const count = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { desk: '(min-width: 900px)', motion: '(prefers-reduced-motion: no-preference)' },
        (ctx) => {
          const { desk, motion } = ctx.conditions;
          if (!desk || !motion) return undefined;
          const dist = () => Math.max(0, track.current.scrollWidth - vp.current.clientWidth);
          const setH = () => { root.current.style.height = `${window.innerHeight + dist()}px`; };
          setH();
          const n = certifications.length;
          const fill = root.current.querySelector('.creds__line i');
          const tween = gsap.to(track.current, {
            x: () => -dist(),
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: () => `+=${dist()}`,
              scrub: true,
              invalidateOnRefresh: true,
              onRefresh: setH,
              onUpdate: (s) => {
                fill.style.transform = `scaleX(${s.progress.toFixed(4)})`;
                if (count.current) count.current.textContent = String(Math.min(n, Math.floor(s.progress * (n - 0.001)) + 1)).padStart(2, '0');
              },
            },
          });
          return () => {
            tween.scrollTrigger && tween.scrollTrigger.kill();
            tween.kill();
            root.current.style.height = '';
            gsap.set(track.current, { clearProps: 'transform' });
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <section id="credentials" ref={root} className="creds" aria-labelledby="cr-h">
      <div className="creds__sticky">
        <div className="creds__head wrap">
          <div>
            <p className="eyebrow"><b>05</b> Credentials</p>
            <h2 id="cr-h" className="h2 creds__h">
              Eleven credentials,<br /><em>one direction.</em>
            </h2>
          </div>
          <p className="creds__meta mono">
            <span ref={count}>01</span> / {String(certifications.length).padStart(2, '0')}
            <br /><span className="creds__range">Jun 2023 → Jun 2026</span>
          </p>
        </div>

        <div ref={vp} className="creds__vp">
          <ul ref={track} className="creds__track">
            {certifications.map((c, i) => (
              <li key={c.id} className="cc" onPointerMove={tilt} onPointerLeave={untilt}>
                <article className="cc__in">
                  <header className="cc__top">
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mono">{c.date}</span>
                  </header>
                  <div className={`cc__badge ${c.pad ? 'cc__badge--pad' : ''}`}>
                    <img src={asset(`assets/v3/badges/${c.img}.webp`)} alt={`${c.full} certification badge`} decoding="async" draggable="false" />
                  </div>
                  <footer>
                    <h3 className="cc__name">{c.name}</h3>
                    <p className="cc__iss">{c.issuer}</p>
                  </footer>
                  <i className="cc__holo" aria-hidden="true" />
                  <i className="cc__glare" aria-hidden="true" />
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div className="creds__axis wrap" aria-hidden="true">
          <div className="creds__line">
            <i />
            {years.map((y) => (
              <span key={y.y} className="creds__year mono" style={{ left: `${y.at * 100}%` }}>{y.y}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
