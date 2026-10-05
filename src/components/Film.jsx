import { useRef, useState } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { useMood } from '../lib/useMood';
import { asset } from '../lib/asset';

/**
 * The intro film. Nothing downloads until Play is pressed (preload="none"),
 * so it costs the first load nothing. Native controls take over once playing,
 * which keeps seeking, captions support, volume and fullscreen accessible.
 */
export default function Film() {
  const root = useRef(null);
  const video = useRef(null);
  const [started, setStarted] = useState(false);
  useMood(root, 'profile');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo('.film__frame', { scale: 0.9 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: '.film__frame', start: 'top 95%', end: 'top 35%', scrub: true },
        });
        gsap.from('.film__head > *', {
          y: 36, autoAlpha: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 72%', once: true },
        });
      });
    },
    { scope: root },
  );

  const play = async () => {
    const v = video.current;
    setStarted(true);
    v.controls = true;
    try { await v.play(); } catch { /* the browser will show its own play control */ }
  };

  return (
    <section id="film" ref={root} className="section wrap film" aria-labelledby="film-h">
      <div className="film__head">
        <p className="eyebrow"><b>▶</b> Intro film</p>
        <h2 id="film-h" className="h2">
          Hear it <em>from me.</em>
        </h2>
        <p className="film__lede">A forty-second introduction. Sound on.</p>
      </div>

      <div className={`film__frame ${started ? 'is-playing' : ''}`}>
        <video
          ref={video}
          className="film__video"
          preload="none"
          playsInline
          poster={asset('assets/v3/film/poster.webp')}
          aria-label="Umang Saija introduction film, forty seconds"
        >
          <source src={asset('assets/v3/film/intro-720.mp4')} type='video/mp4; codecs="avc1.640020, mp4a.40.2"' />
          <source src={asset('assets/v3/film/intro-720.webm')} type='video/webm; codecs="vp9, opus"' />
        </video>
        {!started && (
          <button type="button" className="film__play" onClick={play} aria-label="Play the introduction film">
            <span className="film__btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="34" height="34"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            </span>
            <span className="film__cap mono">Play · 0:40</span>
          </button>
        )}
      </div>
    </section>
  );
}
