import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/gsap';
import { profile } from '../data/content';
import { useLocalTime } from '../lib/hooks';
import { stopScroll, startScroll } from '../lib/scroll';
import { asset } from '../lib/asset';
import { ArrowUpRight, Close, Tick } from './Icons';
import Poster from './Poster';
import { bookingMode } from '../lib/booking';

const bring = [
  'A Shopify store you want checked before launch',
  'API calls that feel slow, and how to measure them',
  'Salesforce Commerce, Data Cloud or Agentforce testing',
  'Any QA question you would like a straight answer to',
];

// Calendly's own calendar, framed by this sheet. Left unpainted: custom embed colours are a paid Calendly feature.
const embedSrc = () => {
  const q = new URLSearchParams({ embed_domain: window.location.hostname, embed_type: 'Inline', hide_event_type_details: '1', hide_gdpr_banner: '1' });
  return `${profile.calendly}?${q}`;
};

/** Full-screen "book a call" sheet. Every Calendly link on the page opens this instead of leaving the site. */
export default function Booking({ open, onClose }) {
  const root = useRef(null);
  const tl = useRef(null);
  const closeBtn = useRef(null);
  const returnTo = useRef(null);
  const time = useLocalTime();
  const [src, setSrc] = useState('');
  const [seen, setSeen] = useState(false); // the poster (and its call to /api/slots) is created the first time the sheet opens
  const poster = bookingMode !== 'calendly';

  useGSAP(
    () => {
      const t = gsap.timeline({ paused: true });
      t.set(root.current, { visibility: 'visible' })
        .fromTo(root.current, { clipPath: 'inset(100% 0% 0% 0% round 40px 40px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)', duration: 0.85, ease: 'expo.inOut' }, 0);
      if (!poster) {
        t.fromTo('.book__in > *', { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07, ease: 'expo.out' }, 0.4)
          .fromTo('.book__cal', { autoAlpha: 0, y: 40, rotate: 1.2 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 0.95, ease: 'expo.out' }, 0.5);
      }
      t.eventCallback('onReverseComplete', () => gsap.set(root.current, { visibility: 'hidden' }));
      tl.current = t;
    },
    { scope: root },
  );

  useEffect(() => {
    const el = root.current;
    if (!tl.current) return;
    if (open) {
      returnTo.current = document.activeElement;
      setSeen(true);
      el.removeAttribute('inert');
      stopScroll();
      if (bookingMode === 'calendly') setSrc((s) => s || embedSrc()); // load Calendly the first time the sheet opens, not on page load
      if (reducedMotion()) tl.current.progress(1); else tl.current.timeScale(1).play();
      closeBtn.current?.focus({ preventScroll: true });
    } else {
      el.setAttribute('inert', '');
      startScroll();
      if (reducedMotion()) { tl.current.progress(0); gsap.set(el, { visibility: 'hidden' }); } else tl.current.timeScale(1.6).reverse();
      returnTo.current?.focus?.({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape' && !e.defaultPrevented) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div id="book" ref={root} className={`book${poster ? ' book--poster' : ''}`} data-open={open || undefined} role="dialog" aria-modal="true" aria-labelledby="book-h" inert="">
      <button ref={closeBtn} type="button" className="book__x" onClick={onClose} aria-label="Close booking">
        <Close /> <span>Close</span>
      </button>

      {poster ? (
        seen && <Poster open={open} onClose={onClose} />
      ) : (
        <div className="book__grid">
          <div className="book__in">
            <p className="book__kick"><i aria-hidden="true" /> 30-minute video call</p>
            <h2 id="book-h" className="disp book__h">Let’s talk <mark>quality.</mark></h2>
            <p className="book__lede">Pick a time that suits you. I’ll send the video link as soon as it’s booked.</p>

            <div className="book__list">
              <p>Good things to bring</p>
              <ul>
                {bring.map((b) => (
                  <li key={b}><i aria-hidden="true"><Tick /></i>{b}</li>
                ))}
              </ul>
            </div>

            <div className="book__me">
              <img src={asset('assets/v4/umang-suit.webp')} alt="" width="760" height="929" loading="lazy" decoding="async" />
              <div>
                <b>{profile.short}</b>
                <span>{profile.role} · {profile.company}</span>
                <small>{profile.location} · {time} IST</small>
              </div>
            </div>

            <p className="book__alt">
              Prefer email? <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span aria-hidden="true"> · </span>
              <a href={profile.calendly} target="_blank" rel="noopener noreferrer">Open in Calendly <ArrowUpRight /></a>
            </p>
          </div>

          <div className="book__cal">
            <p className="book__load" aria-hidden="true">Loading calendar…</p>
            {src && <iframe className="book__frame" src={src} title="Book a 30-minute call with Umang Saija" loading="lazy" allow="payment" />}
          </div>
        </div>
      )}
    </div>
  );
}
