import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { useMood } from '../lib/useMood';
import { voices } from '../data/content';
import { asset } from '../lib/asset';
import { ArrowUpRight } from './Icons';

/* NOTE for the owner: these two recommendations came from the previous site
   (LinkedIn). They are not in the resume — please confirm they are verbatim. */
export default function Voices() {
  const root = useRef(null);
  useMood(root, 'voices');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from('.vc', {
          y: 50, autoAlpha: 0, duration: 1.2, stagger: 0.15, ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="voices" ref={root} className="section wrap vo" aria-labelledby="vo-h">
      <p className="eyebrow"><b>07</b> Voices</p>
      <h2 id="vo-h" className="h2">
        What colleagues <em>say.</em>
      </h2>
      <ul className="vo__grid">
        {voices.map((v) => (
          <li key={v.name} className="vc">
            <blockquote className="vc__q serif">“{v.quote}”</blockquote>
            <footer className="vc__who">
              <img src={asset(v.photo.replace('/assets/testimonials/', 'assets/v3/').replace(/\.(png|jpg)$/, '.webp'))} alt="" width="52" height="52" loading="lazy" />
              <div>
                <p className="vc__n">{v.name}</p>
                <p className="vc__r">{v.role}</p>
                <p className="vc__rel mono">{v.relation}</p>
              </div>
              <a className="vc__a" href={v.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${v.name} on LinkedIn`}>
                <ArrowUpRight />
              </a>
            </footer>
          </li>
        ))}
      </ul>
    </section>
  );
}
