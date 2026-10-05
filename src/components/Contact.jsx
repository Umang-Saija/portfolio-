import { useRef, useState } from 'react';
import { useGSAP, MQ, gsap } from '../lib/gsap';
import { pointerParallax } from '../lib/fx';
import { profile } from '../data/content';
import { useLocalTime } from '../lib/hooks';
import { scrollToId } from '../lib/scroll';
import { asset } from '../lib/asset';
import { ArrowUpRight, ArrowDown, CopyIcon, Tick } from './Icons';

export default function Contact() {
  const root = useRef(null);
  const time = useLocalTime();
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => pointerParallax(root.current, root.current.querySelector('.ct__me'), 12));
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

  return (
    <footer id="contact" ref={root} className="sheet sheet--ink ct" data-bg="HELLO" data-tone="dark" data-rail="contact" aria-labelledby="ct-h">
      <div className="inner ct__grid">
        <div className="ct__main">
          <h2 id="ct-h" className="disp ct__h" data-stretch>
            <span className="ln">Launching</span> <span className="ln">something</span> <span className="ln">that</span> <span className="ln"><mark>can’t fail?</mark></span>
          </h2>

          <div className="ct__mailrow">
            <a className="ct__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="btn btn--sun ct__copy" data-magnet="" onClick={copy} aria-label="Copy email address">
              {copied ? <Tick /> : <CopyIcon />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <ul className="ct__links">
            <li><a className="btn btn--white" data-magnet="" href={profile.calendly} target="_blank" rel="noopener noreferrer">Book a 30-min call <ArrowUpRight /></a></li>
            <li><a className="btn btn--line" data-magnet="" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight /></a></li>
            <li><a className="btn btn--line" data-magnet="" href={asset(profile.resume)} target="_blank" rel="noopener noreferrer">Résumé, PDF <ArrowUpRight /></a></li>
            <li><a className="btn btn--line" data-magnet="" href={`tel:${profile.phoneHref}`}>{profile.phone}</a></li>
          </ul>

          <div className="ct__meta">
            <span>{profile.location} · {time} IST</span>
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>Built by hand with React and GSAP</span>
            <button type="button" className="ct__top" onClick={() => scrollToId('top')}>
              Back to top <ArrowDown style={{ transform: 'rotate(180deg)' }} />
            </button>
          </div>
        </div>

        <div className="ct__me"><img src={asset('assets/v4/umang-suit.webp')} alt="Umang Saija in a navy suit" width="760" height="929" loading="lazy" decoding="async" /></div>
      </div>
      <div className="ct__wordwrap"><p className="ct__word" aria-hidden="true">Umang Saija</p></div>
    </footer>
  );
}
