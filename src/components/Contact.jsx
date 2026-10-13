import { useRef, useState } from 'react';
import { useGSAP, MQ, gsap } from '../lib/gsap';
import { pointerParallax } from '../lib/fx';
import { profile } from '../data/content';
import { useLocalTime } from '../lib/hooks';
import { scrollToId } from '../lib/scroll';
import { asset } from '../lib/asset';
import { ArrowUpRight, ArrowDown, CopyIcon, Tick } from './Icons';

const today = () => new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: profile.timeZone }).format(new Date());

/**
 * Footer as the last artefact a tester produces: a test report you can act on.
 * An ID badge hangs from a lanyard over a perforated receipt; each result line is a real contact link.
 */
export default function Contact() {
  const root = useRef(null);
  const time = useLocalTime();
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const un = pointerParallax(root.current, root.current.querySelector('.rpt__badge'), 10);
        gsap.from('.rpt', { y: 80, rotate: 3, autoAlpha: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 60%', once: true } });
        gsap.from('.rpt__row', { x: -20, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 45%', once: true } });
        return un;
      });
    },
    { scope: root },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const rows = [
    { k: 'Book', v: '30-minute call', href: profile.calendly, ext: true },
    { k: 'Email', v: profile.email, href: `mailto:${profile.email}` },
    { k: 'LinkedIn', v: 'in/umang-saija', href: profile.linkedin, ext: true },
    { k: 'Résumé', v: 'PDF, 2 pages', href: asset(profile.resume), ext: true },
    { k: 'Notes', v: 'Field notes on testing', href: asset('/blog/') },
    { k: 'Phone', v: profile.phone, href: `tel:${profile.phoneHref}` },
  ];

  return (
    <footer id="contact" ref={root} className="sheet sheet--ink ct" data-tone="dark" data-rail="contact" aria-labelledby="ct-h">
      <div className="inner ct__grid">
        <div className="ct__main">
          <h2 id="ct-h" className="disp ct__h" data-stretch>
            <span className="ln">Launching</span> <span className="ln">something</span> <span className="ln">that</span> <span className="ln"><mark>can’t fail?</mark></span>
          </h2>
          <p className="ct__sub">Send me the build. I’ll send back a report you can act on.</p>
          <button type="button" className="btn btn--sun ct__copy" data-magnet="" onClick={copy} aria-label="Copy email address">
            {copied ? <Tick /> : <CopyIcon />}
            {copied ? 'Copied' : `Copy ${profile.email}`}
          </button>
          <div className="ct__meta">
            <span>{profile.location} · {time} IST</span>
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <button type="button" className="ct__top" onClick={() => scrollToId('top')}>
              Back to top <ArrowDown style={{ transform: 'rotate(180deg)' }} />
            </button>
          </div>
        </div>

        <aside className="rpt" data-tilt="4" aria-label="Test report and contact links">
          <div className="rpt__badge" aria-hidden="true"><div className="rpt__tag">
            <i className="rpt__lanyard" />
            <div className="rpt__id">
              <span className="rpt__slot" />
              <img src={asset('assets/v4/umang-suit.webp')} alt="" width="760" height="929" loading="eager" decoding="sync" />
              <b>Umang Saija</b>
              <small>QA · {profile.company}</small>
            </div>
          </div></div>

          <div className="rpt__paper">
          <header className="rpt__head">
            <h3>Test report</h3>
            <p>{today()} · build v4</p>
          </header>
          <dl className="rpt__meta">
            <div><dt>Tester</dt><dd>{profile.name}</dd></div>
            <div><dt>Scope</dt><dd>Commerce · Data · Agents</dd></div>
            <div><dt>Result</dt><dd className="rpt__pass"><Tick /> PASS · 0 P1 escapes</dd></div>
          </dl>

          <ul className="rpt__rows">
            {rows.map((r) => (
              <li key={r.k} className="rpt__row">
                <a href={r.href} {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="rpt__k">{r.k}</span>
                  <span className="rpt__v">{r.v}</span>
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
          <div className="rpt__bar" aria-hidden="true" />
          </div>
        </aside>
      </div>
      <div className="ct__wordwrap"><p className="ct__word" aria-hidden="true">Umang Saija</p></div>
    </footer>
  );
}
