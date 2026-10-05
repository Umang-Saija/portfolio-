import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { nav, profile } from '../data/content';
import { scrollToId, stopScroll, startScroll } from '../lib/scroll';
import { ArrowUpRight } from './Icons';
import { asset } from '../lib/asset';

export default function Menu({ open, onClose }) {
  const root = useRef(null);
  const tl = useRef(null);
  const first = useRef(null);

  useGSAP(
    () => {
      const t = gsap.timeline({ paused: true });
      t.set(root.current, { visibility: 'visible' })
        .fromTo(root.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' }, 0)
        .fromTo('.menu__word', { yPercent: 112 }, { yPercent: 0, duration: 1.05, stagger: 0.07, ease: 'expo.out' }, 0.38)
        .fromTo('.menu__meta > *', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, 0.62);
      t.eventCallback('onReverseComplete', () => gsap.set(root.current, { visibility: 'hidden' }));
      tl.current = t;
    },
    { scope: root },
  );

  useEffect(() => {
    const el = root.current;
    if (!tl.current) return;
    if (open) {
      el.removeAttribute('inert');
      stopScroll();
      tl.current.timeScale(1).play();
      first.current?.focus({ preventScroll: true });
    } else {
      el.setAttribute('inert', '');
      startScroll();
      tl.current.timeScale(1.5).reverse();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const go = (e, id) => {
    e.preventDefault();
    onClose();
    setTimeout(() => scrollToId(id), 520);
  };

  return (
    <div id="menu" ref={root} className="menu theme-void" role="dialog" aria-modal="true" aria-label="Site menu" inert="">
      <nav className="menu__nav" aria-label="Primary">
        <ol>
          {nav.map((n, i) => (
            <li key={n.id} className="menu__item">
              <a ref={i === 0 ? first : null} href={`#${n.id}`} onClick={(e) => go(e, n.id)} data-lens="small">
                <span className="menu__no mono">0{i + 1}</span>
                <span className="menu__mask"><span className="menu__word">{n.label}</span></span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="menu__meta">
        <a href={`mailto:${profile.email}`} className="mono">{profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="mono">
          LinkedIn <ArrowUpRight />
        </a>
        <a href={asset(profile.resume)} target="_blank" rel="noopener noreferrer" className="mono">
          Résumé (PDF) <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}
