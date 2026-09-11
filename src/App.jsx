import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import DennisNavbar from './components/DennisNavbar';
import DennisHero from './components/DennisHero';
import DennisIntro from './components/DennisIntro';
import DennisWorkList from './components/DennisWorkList';
import DennisAppleCards from './components/DennisAppleCards';
import CareerJourney from './components/CareerJourney';
import DennisSkills from './components/DennisSkills';
import DennisCertifications from './components/DennisCertifications';
import DennisTestimonials from './components/DennisTestimonials';
import DennisFooter from './components/DennisFooter';
import CurvedArchTransition from './components/CurvedArchTransition';

export default function App() {
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  useEffect(() => {
    // Ensure document body overflow is clear on load
    document.body.style.overflow = '';

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.start();
    window.__lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#121316] text-white selection:bg-[#455CE9] selection:text-white font-sans overflow-x-hidden">
      {/* 1. Liquid Curved SVG Preloader with Apple-style Glassy Name Reveal */}
      {!preloaderComplete && (
        <Preloader onComplete={() => setPreloaderComplete(true)} />
      )}

      {/* 2. Dennis Snellenberg Top Bar & Floating Hamburger */}
      <DennisNavbar />

      {/* Main Experience Narrative */}
      <main>
        {/* Hero with Studio Grey Canvas & 100% Fully Visible Marquee Line */}
        <DennisHero />

        {/* Fluid Curved Arch Transition: Studio Grey Hero -> Light Content */}
        <CurvedArchTransition fromDark={true} />

        {/* Intro Statement with Masked Line Word Reveal & Round Magnetic CV Button */}
        <DennisIntro />

        {/* Recent Work with Offset Right-Stage Preview */}
        <DennisWorkList />

        {/* Apple Architecture Product Breakdown Cards */}
        <DennisAppleCards />

        {/* Fluid Curved Arch Transition: Light Work -> Dark Sections */}
        <CurvedArchTransition fromDark={false} />

        {/* The Career Journey (Dark sleek design with live screenshot data) */}
        <CareerJourney />

        {/* The Complete Quality Toolkit (Rich Bento Grid with Exact Live Skills Data) */}
        <DennisSkills />

        {/* 11 Verified Certifications in 3D Holographic Vault with Specular Glare */}
        <DennisCertifications />

        {/* Colleague Testimonials */}
        <DennisTestimonials />
      </main>

      {/* Dennis Snellenberg Curved Footer with Giant Magnetic CTA */}
      <DennisFooter />
    </div>
  );
}
