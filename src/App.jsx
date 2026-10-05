import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger, reducedMotion } from './lib/gsap';
import { startScroll, stopScroll } from './lib/scroll';
import Preloader from './components/Preloader';
import Atmosphere from './components/Atmosphere';
import Header from './components/Header';
import Menu from './components/Menu';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Manifesto from './components/Manifesto';
import Facts from './components/Facts';
import Film from './components/Film';
import Work from './components/Work';
import Experience from './components/Experience';
import Toolkit from './components/Toolkit';
import Credentials from './components/Credentials';
import Legend from './components/Legend';
import Voices from './components/Voices';
import Contact from './components/Contact';

const seen = () => { try { return sessionStorage.getItem('pl') === '1'; } catch { return false; } };
const markSeen = () => { try { sessionStorage.setItem('pl', '1'); } catch { /* private mode */ } };

export default function App() {
  const skipIntro = reducedMotion();
  const [loaded, setLoaded] = useState(skipIntro);
  const [revealed, setRevealed] = useState(skipIntro);
  const [quick] = useState(seen);
  const [menu, setMenu] = useState(false);
  const bar = useRef(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (s) => { if (bar.current) bar.current.style.transform = `scaleX(${s.progress.toFixed(4)})`; },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (!loaded) stopScroll();
  }, [loaded]);

  // Scroll-linked animations measure the page once; fonts, images and wrapping move it afterwards.
  // Re-measure (debounced) whenever the document's height changes.
  useEffect(() => {
    let t;
    const refresh = () => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 160); };
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    const ro = new ResizeObserver(refresh);
    ro.observe(document.getElementById('main'));
    return () => { clearTimeout(t); window.removeEventListener('load', refresh); ro.disconnect(); };
  }, []);

  const done = useCallback(() => {
    markSeen();
    setRevealed(true);
    setLoaded(true);
    startScroll();
  }, []);

  useEffect(() => {
    // Fail-safe: never trap a visitor behind the intro.
    const id = setTimeout(done, 6000);
    return () => clearTimeout(id);
  }, [skipIntro, done]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Atmosphere />
      <div ref={bar} className="progress" aria-hidden="true" />
      {!loaded && <Preloader onDone={done} onReveal={() => setRevealed(true)} quick={quick} />}
      <Header menuOpen={menu} onMenu={() => setMenu((m) => !m)} />
      <Menu open={menu} onClose={() => setMenu(false)} />
      <main id="main">
        <Hero ready={revealed} />
        <Marquee />
        <Manifesto />
        <Facts />
        <Film />
        <Work />
        <Experience />
        <Toolkit />
        <Credentials />
        <Legend />
        <Voices />
        <Contact />
      </main>
    </>
  );
}
