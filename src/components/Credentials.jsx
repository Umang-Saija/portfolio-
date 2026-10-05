import { useRef } from 'react';
import { gsap, Draggable, useGSAP, MQ } from '../lib/gsap';
import { certifications } from '../data/content';
import { asset } from '../lib/asset';

const NUM = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
// Hand-placed tilt and size so the board reads as a loosely stuck sheet, not a grid.
const TILT = [-7, 5, -3, 8, -6, 3, -9, 6, -4, 7, -2];
const SIZE = [1.12, 0.96, 1, 1.04, 1.1, 0.94, 1, 1.08, 0.98, 1.04, 1.16];
const LIFT = [0, 26, -10, 18, -22, 12, 30, -14, 8, 24, -6];

export default function Credentials() {
  const root = useRef(null);
  const count = certifications.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop} and ${MQ.fine}`, () => {
        const stickers = gsap.utils.toArray('.stk', root.current);
        let z = 10;
        const drags = Draggable.create(stickers, {
          type: 'x,y',
          bounds: root.current.querySelector('.stk-board'),
          zIndexBoost: false,
          onPress() { this.target.style.zIndex = ++z; gsap.to(this.target, { scale: 1.1, duration: 0.25, ease: 'power3.out' }); },
          onRelease() { gsap.to(this.target, { scale: 1, duration: 0.6, ease: 'back.out(2.2)' }); },
        });
        const reset = root.current.querySelector('.stk-reset');
        const onReset = () => gsap.to(stickers, { x: 0, y: 0, scale: 1, duration: 0.9, ease: 'expo.out', stagger: 0.03 });
        reset?.addEventListener('click', onReset);
        return () => { reset?.removeEventListener('click', onReset); drags.forEach((d) => d.kill()); gsap.set(stickers, { clearProps: 'x,y,scale' }); };
      });

      mm.add(MQ.motion, () => {
        gsap.from('.stk', {
          y: -260, scale: 1.5, autoAlpha: 0, duration: 1.1, stagger: 0.07, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: '.stk-board', start: 'top 78%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="credentials" ref={root} className="sheet sheet--tangerine creds" data-bg="CERTIFIED" data-tone="light" data-rail="credentials" aria-labelledby="cr-h">
      <div className="inner">
        <div className="creds__head">
          <h2 id="cr-h" className="disp h2" data-stretch>
            <span className="ln">{NUM[count] || count}</span> <span className="ln">certifications.</span>
          </h2>
          <p className="creds__note">
            Jun 2023 to Jun 2026, across Salesforce, Shopify, Copado, ISTQB and Anthropic.
            <span className="creds__drag"> They’re stickers, so peel them off and move them around.</span>
          </p>
        </div>

        <ul className="stk-board">
          {certifications.map((c, i) => (
            <li key={c.id} className="stk" style={{ '--r': `${TILT[i % TILT.length]}deg`, '--s': SIZE[i % SIZE.length], '--y': `${LIFT[i % LIFT.length]}px` }}>
              <img
                src={asset(`assets/v4/stickers/${c.img}.webp`)}
                alt={`${c.full} certification badge`}
                width="472" height="472" loading="lazy" decoding="async" draggable="false"
              />
            </li>
          ))}
        </ul>
        <button type="button" className="stk-reset btn btn--line">Put them back</button>

        <ol className="clist" aria-label="Certifications in date order">
          {certifications.map((c) => (
            <li key={c.id}>
              <span className="clist__date">{c.date}</span>
              <span className="clist__name">{c.full}</span>
              <span className="clist__iss">{c.issuer}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
