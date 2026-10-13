import { useEffect, useState } from 'react';
import { gsap, ScrollTrigger, MQ, reducedMotion } from './lib/gsap';
import Header from './components/Header';
import Rail from './components/Rail';
import Intro from './components/Intro';
import { initFx } from './lib/fx';
import Menu from './components/Menu';
import Booking from './components/Booking';
import { profile } from './data/content';
import Hero from './components/Hero';
import Tests from './components/Tests';
import Proof from './components/Proof';
import Film from './components/Film';
import Work from './components/Work';
import Experience from './components/Experience';
import Bench from './components/Bench';
import Toolkit from './components/Toolkit';
import Credentials from './components/Credentials';
import Recognition from './components/Recognition';
import Voices from './components/Voices';
import Contact from './components/Contact';

export default function App() {
  const [menu, setMenu] = useState(false);
  // /#book (used by the blog's "Book a call" links) opens the booking sheet straight away.
  const [book, setBook] = useState(() => window.location.hash === '#book');
  // The intro plays once per session, never with reduced motion or when arriving to book. Hero reads this flag before it animates in.
  const [intro, setIntro] = useState(() => {
    let seen = false;
    try { seen = sessionStorage.getItem('intro') === '1'; } catch { /* private mode */ }
    const on = !seen && !reducedMotion() && window.location.hash !== '#book';
    if (on) document.documentElement.dataset.intro = 'on';
    return on;
  });
  const introDone = () => {
    try { sessionStorage.setItem('intro', '1'); } catch { /* private mode */ }
    delete document.documentElement.dataset.intro;
    setIntro(false);
  };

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

  // Every link to the Calendly page opens the on-site booking sheet. Modified clicks and the link inside the sheet still go to Calendly.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.href !== profile.calendly || a.closest('.book')) return;
      e.preventDefault();
      setMenu(false);
      setBook(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Arriving at /#book opens the sheet; closing it drops the #book so a reload shows the page.
  useEffect(() => {
    const onHash = () => { if (window.location.hash === '#book') { setMenu(false); setBook(true); } };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const closeBook = () => {
    setBook(false);
    if (window.location.hash === '#book') window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  // Pointer effects (tilt, magnet) are delegated from one pair of listeners.
  useEffect(() => initFx(), []);

  // Section headings stretch in once (variable-font width axis), desktop only so mobile line breaks never move.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
      gsap.utils.toArray('[data-stretch]').forEach((el) => {
        gsap.from(el, {
          fontStretch: '58%', duration: 1.25, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <>
      {intro && <Intro onDone={introDone} />}
      <a className="skip" href="#main">Skip to content</a>
      <Header menuOpen={menu} onMenu={() => setMenu((m) => !m)} />
      <Menu open={menu} onClose={() => setMenu(false)} />
      <Booking open={book} onClose={closeBook} />
      <Rail />
      <main id="main">
        <Hero />
        <Tests />
        <Proof />
        <Film />
        <Work />
        <Experience />
        <Bench />
        <Toolkit />
        <Credentials />
        <Recognition />
        <Voices />
        <Contact />
      </main>
    </>
  );
}
