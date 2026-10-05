import { useRef, Fragment } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { voices } from '../data/content';
import { asset } from '../lib/asset';
import { ArrowUpRight } from './Icons';

const PHOTO = { 'Nitin Solanki': 'nitin-solanki', 'Sara Góez': 'sara-goez', 'Aaron Maass, MBA, MPH': 'aaron-maass' };

/** Splits the quote around the phrases worth highlighting. */
function Marked({ text, marks = [] }) {
  const re = new RegExp(`(${marks.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return text.split(re).map((part, i) =>
    marks.includes(part) ? <mark key={i} className="mk">{part}</mark> : <Fragment key={i}>{part}</Fragment>,
  );
}

export default function Voices() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set('.mk', { backgroundSize: '0% 100%' });
        gsap.utils.toArray('.quote', root.current).forEach((q) => {
          gsap.to(q.querySelectorAll('.mk'), {
            backgroundSize: '100% 100%', duration: 1.1, stagger: 0.35, ease: 'power3.inOut',
            scrollTrigger: { trigger: q, start: 'top 62%', once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="voices" ref={root} className="sheet sheet--blush voices" data-tone="light" data-rail="credentials" aria-labelledby="vo-h">
      <div className="inner">
        <div className="voices__head">
          <h2 id="vo-h" className="disp h2" data-stretch>
            <span className="ln">In their</span> <span className="ln">words.</span>
          </h2>
          <div className="voices__side">
            <span className="voices__faces" aria-hidden="true">
              {voices.map((v) => (PHOTO[v.name] ? <img key={v.name} src={asset(`assets/v4/people/${PHOTO[v.name]}.webp`)} alt="" width="120" height="120" /> : <span key={v.name} className="quote__ini" aria-hidden="true">{v.initials}</span>))}
            </span>
            <p className="voices__note">Three recommendations from colleagues and leads, as written on LinkedIn.</p>
          </div>
        </div>

        <div className="quotes">
          {voices.map((v, i) => (
            <figure key={v.name} className={`quote ${v.featured ? 'quote--wide' : i % 2 ? 'quote--b' : ''}`} data-tilt="3">
              <blockquote className="quote__text">
                {v.quote.split('\n\n').map((para, k) => <p key={k}><Marked text={para} marks={v.marks} /></p>)}
              </blockquote>
              <figcaption className="quote__who">
                {PHOTO[v.name] ? <img src={asset(`assets/v4/people/${PHOTO[v.name]}.webp`)} alt="" width="120" height="120" loading="lazy" decoding="async" /> : <span className="quote__ini" aria-hidden="true">{v.initials}</span>}
                <span>
                  <b>{v.name}</b>
                  <small>{v.role}</small>
                  <small>{v.relation}</small>
                </span>
                {v.linkedin && <a className="quote__link" href={v.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${v.name} on LinkedIn`}>
                  LinkedIn <ArrowUpRight />
                </a>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
