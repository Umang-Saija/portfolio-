import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { cases, files } from '../data/content';
import { stopScroll, startScroll } from '../lib/scroll';
import { Close, ArrowUpRight } from './Icons';

/**
 * The case file: a dossier that grows out of the button that opened it, in the case's own colourway.
 * Scope and assertions come from the diagram data; the résumé line is quoted verbatim.
 */
export default function CaseFile({ id, origin, onClose, onGo }) {
  const root = useRef(null);
  const idx = cases.findIndex((c) => c.id === id);
  const c = cases[idx];
  const f = files[id];

  useEffect(() => {
    const el = root.current;
    stopScroll();
    const prevFocus = document.activeElement;
    const r = origin || { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      gsap.fromTo(el, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${cx}px ${cy}px)`, duration: 0.85, ease: 'expo.inOut', clearProps: 'clipPath' });
      gsap.fromTo(el.querySelectorAll('[data-in]'), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06, ease: 'expo.out', delay: 0.35, clearProps: 'transform,opacity,visibility' });
    }
    el.scrollTop = 0;
    el.querySelector('.cf__close').focus({ preventScroll: true });
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onGo(1);
      if (e.key === 'ArrowLeft') onGo(-1);
      if (e.key === 'Tab') {
        const f2 = [...el.querySelectorAll('button, a[href]')];
        const first = f2[0], last = f2[f2.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => { gsap.killTweensOf([el, ...el.querySelectorAll('[data-in]')]); window.removeEventListener('keydown', key); startScroll(); prevFocus?.focus?.({ preventScroll: true }); };
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const prev = cases[(idx + cases.length - 1) % cases.length];
  const next = cases[(idx + 1) % cases.length];

  return (
    <div
      ref={root}
      className="cf"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cf-h"
      style={{ '--bg': c.bg, '--fg': c.fg, '--ac': c.accent, '--acfg': c.accent === '#ffd84a' ? '#0b0c12' : '#ffffff' }}
    >
      <span className="cf__big" aria-hidden="true">{c.big}</span>
      <div className="cf__in">
        <header className="cf__top" data-in>
          <span className="cf__tab">Case file · {String(idx + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}</span>
          <button type="button" className="cf__close" onClick={onClose}><Close /> Close</button>
        </header>

        <h3 id="cf-h" className="cf__title disp" data-in>{c.title}</h3>
        <p className="cf__sub" data-in>{c.sub}</p>

        <dl className="cf__facts" data-in>
          {f.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>

        <div className="cf__grid">
          <section data-in>
            <h4>Where it breaks</h4>
            <ul className="cf__risks">{f.risks.map((r) => <li key={r}>{r}</li>)}</ul>
          </section>
          <section data-in>
            <h4>How I work it</h4>
            <ol className="cf__plan">{f.plan.map((p) => <li key={p}>{p}</li>)}</ol>
          </section>
        </div>

        <section className="cf__scope" data-in>
          <h4>{c.diagram.title}</h4>
          {c.diagram.nodes ? (
            <ul>
              {c.diagram.nodes.map((n, i) => (
                <li key={n.label}>
                  <span className="cf__n">{String(i + 1).padStart(2, '0')}</span>
                  <b>{n.label}</b>
                  <span className="cf__s">{n.sub}</span>
                  <code>{n.check}</code>
                </li>
              ))}
            </ul>
          ) : (
            <p className="cf__s">{c.diagram.rows.join(', ')} across {c.diagram.cols.join(', ').toLowerCase()}: every combination ticked off, site by site.</p>
          )}
        </section>

        <blockquote className="cf__quote" data-in>
          <span>From my résumé</span>
          {f.resume}
        </blockquote>

        <section data-in>
          <h4>From the toolbox</h4>
          <ul className="cf__tools">{f.toolbox.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>

        <footer className="cf__nav" data-in>
          <button type="button" onClick={() => onGo(-1)}>← {prev.title}</button>
          <button type="button" onClick={() => onGo(1)}>{next.title} →</button>
        </footer>
      </div>
    </div>
  );
}
