import { useRef, useState } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { asset } from '../lib/asset';
import { Play } from './Icons';

/**
 * The intro film. Nothing downloads until Play is pressed (preload="none"), so it costs the first
 * load nothing. Native controls take over once playing, which keeps seeking, volume and fullscreen accessible.
 */
export default function Film() {
  const root = useRef(null);
  const video = useRef(null);
  const [started, setStarted] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo('.film__frame', { scale: 0.88, rotate: -2 }, {
          scale: 1, rotate: 0, ease: 'none',
          scrollTrigger: { trigger: '.film__frame', start: 'top 98%', end: 'top 38%', scrub: true },
        });
      });
    },
    { scope: root },
  );

  const play = async () => {
    const v = video.current;
    setStarted(true);
    v.controls = true;
    try { await v.play(); } catch { /* the browser shows its own play control */ }
  };

  return (
    <section id="film" ref={root} className="sheet sheet--tangerine film" data-tone="light" data-rail="tests" aria-labelledby="film-h">
      <div className="inner">
        <div className="film__head">
        <h2 id="film-h" className="disp h2" data-stretch>
          <span className="ln">47 seconds.</span> <span className="ln">Sound on.</span>
        </h2>
        <div className="hero__badge film__badge" aria-hidden="true">
          <svg viewBox="0 0 200 200" className="hero__badge-ring">
            <defs><path id="ring2" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" /></defs>
            <text><textPath href="#ring2" textLength="456" lengthAdjust="spacing">PRESS PLAY • SOUND ON • 0:47 •</textPath></text>
          </svg>
          <Play className="hero__badge-tick" />
        </div>
        </div>

        <div className={`film__frame ${started ? 'is-playing' : ''}`}>
          {!started && <span className="film__tape" aria-hidden="true">Press play, it’s short</span>}
          <video
            ref={video}
            className="film__video"
            preload="none"
            playsInline
            poster={asset('assets/v4/film/poster.webp')}
            aria-label="Umang Saija introduction film, forty-seven seconds"
          >
            <source src={asset('assets/v4/film/intro-720.mp4')} type='video/mp4; codecs="avc1.640020, mp4a.40.2"' />
            <source src={asset('assets/v4/film/intro-720.webm')} type='video/webm; codecs="vp9, opus"' />
            <track kind="captions" src={asset('assets/v4/film/intro.en.vtt')} srcLang="en" label="English" />
          </video>
          {!started && (
            <button type="button" className="film__play" data-magnet="" onClick={play} aria-label="Play the introduction film, forty-seven seconds">
              <span className="film__btn" aria-hidden="true"><Play /></span>
              <span className="film__cap">Play · 0:47</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
