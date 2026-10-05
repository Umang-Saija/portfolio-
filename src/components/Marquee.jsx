import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap';
import { marquee } from '../data/content';

const Star = () => (
  <svg className="mq__star" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1.5 13.6 9l7.9-2.6L15.8 12l5.7 5.6L13.6 15 12 22.5 10.4 15l-7.9 2.6L8.2 12 2.5 6.4 10.4 9z" fill="currentColor" />
  </svg>
);

/**
 * Platforms and tools on a loop. Scroll velocity speeds the band up, flips its
 * direction with the scroll direction, and skews it — then it settles back.
 */
export default function Marquee() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const loop = gsap.to(track.current, { xPercent: -50, ease: 'none', duration: 46, repeat: -1 });
        const st = { speed: 1, skew: 0, tSpeed: 1, tSkew: 0, dir: 1, shown: 0 };
        const skewEl = root.current.querySelector('.mq__skew');

        const trig = ScrollTrigger.create({
          onUpdate: (self) => {
            const v = self.getVelocity();
            st.dir = self.direction;
            st.tSpeed = st.dir * (1 + Math.min(Math.abs(v) / 260, 9));
            st.tSkew = gsap.utils.clamp(-9, 9, v / -220);
          },
        });

        const tick = (_t, dt) => {
          const k = 1 - Math.exp((-dt / 1000) * 4.5);
          st.tSpeed += (st.dir - st.tSpeed) * k * 0.6;
          st.tSkew += (0 - st.tSkew) * k * 1.2;
          st.speed += (st.tSpeed - st.speed) * Math.min(1, k * 2);
          st.skew += (st.tSkew - st.skew) * Math.min(1, k * 2);
          loop.timeScale(st.speed);
          if (Math.abs(st.skew - st.shown) > 0.02) {
            st.shown = st.skew;
            skewEl.style.transform = `skewX(${st.skew.toFixed(2)}deg)`;
          }
        };
        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          trig.kill();
          loop.kill();
        };
      });
    },
    { scope: root },
  );

  const items = [...marquee, ...marquee];
  const row = () => (
    <ul className="mq__row" aria-hidden="true">
      {items.map((t, i) => (
        <li key={i} className={i % 2 ? 'mq__it mq__it--serif' : 'mq__it'}>
          <span>{t}</span>
          <Star />
        </li>
      ))}
    </ul>
  );

  return (
    <section ref={root} className="mq" aria-label="Platforms and tools">
      <p className="sr-only">{marquee.join(', ')}</p>
      <div className="mq__skew">
        <div ref={track} className="mq__track">
          {row()}
          {row()}
        </div>
      </div>
    </section>
  );
}
