import { useRef, useState } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { useMood } from '../lib/useMood';
import { profile } from '../data/content';
import { useLocalTime } from '../lib/hooks';
import { scrollToId } from '../lib/scroll';
import { asset } from '../lib/asset';
import Words from './Words';
import { ArrowUpRight, ArrowDown, CopyIcon, Tick } from './Icons';

/** The finale: contact, over the atmosphere. */
export default function Contact() {
  const root = useRef(null);
  const time = useLocalTime();
  const [copied, setCopied] = useState(false);
  useMood(root, 'contact');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from('.ct__h .wd__in, .ct__row > *, .ct__bottom > *', {
          yPercent: 0, y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.06, ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%', once: true },
        });
        gsap.fromTo('.ct__photo', { yPercent: 8, autoAlpha: 0 }, {
          yPercent: 0, autoAlpha: 1, duration: 1.6, ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%', once: true },
        });
      });
    },
    { scope: root },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" ref={root} className="ct" aria-labelledby="ct-h">
      <img className="ct__photo" src={asset('assets/v3/umang-studio.webp')} alt="" width="760" height="1014" loading="lazy" decoding="async" />
      <div className="ct__in wrap">
        <p className="eyebrow"><b>08</b> Contact</p>
        <h2 id="ct-h" className="ct__h">
          <Words parts="Launching something that" />
          <br />
          <span className="wd"><em className="wd__in">can’t fail?</em></span>
        </h2>

        <div className="ct__row">
          <div className="ct__mailwrap">
            <a className="ct__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="ct__copy" onClick={copy} aria-label="Copy email address" data-lens="small">
              {copied ? <Tick /> : <CopyIcon />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <ul className="ct__links">
            <li><a className="btn btn--solid" href={profile.calendly} target="_blank" rel="noopener noreferrer">Book a 30-min call <ArrowUpRight /></a></li>
            <li><a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight /></a></li>
            <li><a className="btn" href={asset(profile.resume)} target="_blank" rel="noopener noreferrer">Résumé · PDF <ArrowUpRight /></a></li>
            <li><a className="btn" href={`tel:${profile.phoneHref}`}>{profile.phone}</a></li>
          </ul>
        </div>

        <div className="ct__bottom mono">
          <span>{profile.location} · {time} IST</span>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="ct__built">React · GSAP · WebGL — hand-built</span>
          <button type="button" className="ct__top" onClick={() => scrollToId('top')}>
            Back to top <ArrowDown style={{ transform: 'rotate(180deg)' }} />
          </button>
        </div>
      </div>
    </footer>
  );
}
