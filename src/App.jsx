import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger, reducedMotion } from './lib/gsap';
import { initScroll, destroyScroll, startScroll, stopScroll } from './lib/scroll';
import { startLens, stopLens, setLensReady } from './lib/lens';
import Preloader from './components/Preloader';
import Atmosphere from './components/Atmosphere';
import LensRing from './components/LensRing';
import Header from './components/Header';
import Menu from './components/Menu';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Manifesto from './components/Manifesto';
import Facts from './components/Facts';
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
  const [quick] = useState(seen);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    initScroll();
    startLens();
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (s) => document.documentElement.style.setProperty('--sp', s.progress.toFixed(4)),
    });
    return () => { st.kill(); stopLens(); destroyScroll(); };
  }, []);

  useEffect(() => {
    if (!loaded) stopScroll();
  }, [loaded]);

  const done = useCallback(() => {
    markSeen();
    setLoaded(true);
    startScroll();
    setLensReady(true);
  }, []);

  useEffect(() => {
    if (skipIntro) setLensReady(true);
    // Fail-safe: never trap a visitor behind the intro.
    const id = setTimeout(done, 7000);
    return () => clearTimeout(id);
  }, [skipIntro, done]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Atmosphere />
      <div className="progress" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      {!loaded && <Preloader onDone={done} quick={quick} />}
      <Header menuOpen={menu} onMenu={() => setMenu((m) => !m)} />
      <Menu open={menu} onClose={() => setMenu(false)} />
      <LensRing />
      <main id="main">
        <Hero ready={loaded} />
        <Marquee />
        <Manifesto />
        <Facts />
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
