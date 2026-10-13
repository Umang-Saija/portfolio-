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
        .fromTo(root.current, { clipPath: 'inset(0% 0% 100% 0% round 0 0 40px 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0 0 0px 0px)', duration: 0.8, ease: 'expo.inOut' }, 0)
        .fromTo('.menu__word', { yPercent: 115 }, { yPercent: 0, duration: 0.95, stagger: 0.06, ease: 'expo.out' }, 0.28)
        .fromTo('.menu__meta > *', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'expo.out' }, 0.55);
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
    setTimeout(() => scrollToId(id), 480);
  };

  return (
    <div id="menu" ref={root} className="menu" role="dialog" aria-modal="true" aria-label="Site menu" inert="">
      <nav className="menu__nav" aria-label="Primary">
        <ol>
          {nav.map((n, i) => (
            <li key={n.id} className="menu__item">
              <a ref={i === 0 ? first : null} href={n.href ? asset(n.href) : `#${n.id}`} onClick={n.href ? undefined : (e) => go(e, n.id)}>
                <span className="menu__mask"><span className="menu__word">{n.label}</span></span>
                {n.tag && <span className="menu__tag">{n.tag}</span>}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="menu__meta">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight /></a>
        <a href={asset(profile.resume)} target="_blank" rel="noopener noreferrer">Résumé (PDF) <ArrowUpRight /></a>
      </div>
    </div>
  );
}
