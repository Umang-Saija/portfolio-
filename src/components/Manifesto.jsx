import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { useMood } from '../lib/useMood';
import { manifesto } from '../data/content';
import Words from './Words';

const TRIAD = [
  {
    k: 'Commerce',
    t: 'Salesforce Commerce Cloud, B2B Commerce and Shopify. Storefronts, multi-site, multi-locale, distributor portals.',
  },
  {
    k: 'Data',
    t: 'Data Cloud with BYOL Snowflake federation. DMOs, Calculated Insights, RFM and propensity scoring.',
  },
  {
    k: 'Agents',
    t: 'Agentforce, and an Agentblazer Legend in both 2025 and 2026.',
  },
];

export default function Manifesto() {
  const root = useRef(null);
  useMood(root, 'profile');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          '.mf__text .wd__in',
          { opacity: 0.13 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: { trigger: '.mf__text', start: 'top 82%', end: 'bottom 52%', scrub: true },
          },
        );
        gsap.from('.mf__cell', {
          y: 36, autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'expo.out',
          scrollTrigger: { trigger: '.mf__triad', start: 'top 85%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="profile" ref={root} className="section mf wrap" aria-labelledby="mf-h">
      <p className="eyebrow"><b>01</b> Profile</p>
      <h2 id="mf-h" className="sr-only">Profile</h2>
      <p className="mf__text">
        <Words parts={manifesto} />
      </p>
      <ul className="mf__triad">
        {TRIAD.map((c, i) => (
          <li key={c.k} className="mf__cell">
            <span className="mf__no mono">0{i + 1}</span>
            <h3 className="mf__k">{c.k}</h3>
            <p className="mf__t">{c.t}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
