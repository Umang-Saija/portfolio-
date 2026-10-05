import { useState } from 'react';
import { profile } from '../data/content';
import { useLocalTime } from '../lib/hooks';
import { scrollToId } from '../lib/scroll';
import { asset } from '../lib/asset';
import { ArrowUpRight, ArrowDown, CopyIcon, Tick } from './Icons';

export default function Contact() {
  const time = useLocalTime();
  const [copied, setCopied] = useState(false);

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
    <footer id="contact" className="sheet sheet--cobalt ct" data-tone="dark" aria-labelledby="ct-h">
      <img className="ct__me" src={asset('assets/v4/umang-sticker.webp')} alt="" width="968" height="1237" loading="lazy" decoding="async" />
      <div className="inner ct__in">
        <h2 id="ct-h" className="disp ct__h" data-stretch>
          <span className="ln">Launching</span> <span className="ln">something</span> <span className="ln">that <mark>can’t fail?</mark></span>
        </h2>

        <div className="ct__mailrow">
          <a className="ct__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <button type="button" className="btn btn--sun ct__copy" onClick={copy} aria-label="Copy email address">
            {copied ? <Tick /> : <CopyIcon />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <ul className="ct__links">
          <li><a className="btn btn--white" href={profile.calendly} target="_blank" rel="noopener noreferrer">Book a 30-min call <ArrowUpRight /></a></li>
          <li><a className="btn btn--line" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight /></a></li>
          <li><a className="btn btn--line" href={asset(profile.resume)} target="_blank" rel="noopener noreferrer">Résumé, PDF <ArrowUpRight /></a></li>
          <li><a className="btn btn--line" href={`tel:${profile.phoneHref}`}>{profile.phone}</a></li>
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
      <p className="ct__word" aria-hidden="true">Umang Saija</p>
    </footer>
  );
}
