import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import DennisNavbar from './components/DennisNavbar';
import DennisFloatingMenu from './components/DennisFloatingMenu';
import MagneticCursor from './components/MagneticCursor';
import { PageTransitionProvider, usePageTransition } from './components/CurvedPageTransition';
import { shouldPlayIntro, markIntroPlayed } from './lib/introPolicy';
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
import DennisProjectDetail from './components/DennisProjectDetail';

function AppContent() {
  // Resolved before first paint so a returning visitor never sees a flash of
  // the intro overlay.
  const [preloaderComplete, setPreloaderComplete] = useState(() => !shouldPlayIntro());
  const [activeProject, setActiveProject] = useState(null);
  const { navigateWithTransition, registerNavigateHandler } = usePageTransition();

  // Reset activeProject whenever global navigation occurs (e.g. clicking logo, navbar links, menu items)
  useEffect(() => {
    if (typeof registerNavigateHandler === 'function') {
      return registerNavigateHandler((targetId) => {
        setActiveProject(null);
      });
    }
  }, [registerNavigateHandler]);

  // Recorded when the intro starts, not when it finishes, so refreshing or
  // leaving part way through still counts as seen.
  useEffect(() => {
    if (!preloaderComplete) markIntroPlayed();
  }, []);

  useEffect(() => {
    document.body.style.overflow = '';

    // Instant-response smooth inertia (Zero input delay, silky lerp dampening)
    const lenis = new Lenis({
      lerp: 0.1, // Reacts INSTANTLY on wheel tick (0ms delay) with smooth deceleration
      wheelMultiplier: 1.0,
      touchMultiplier: 1.0,
      smoothWheel: true,
      smoothTouch: false, // Let mobile touch scroll use native 120Hz GPU compositor
      syncTouch: false,
    });

    lenis.start();
    window.__lenis = lenis;

    let reqId;
    function raf(time) {
      lenis.raf(time);
      reqId = requestAnimationFrame(raf);
    }

    reqId = requestAnimationFrame(raf);

    return () => {
      if (reqId) cancelAnimationFrame(reqId);
      delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  const handleOpenDedicatedProject = (project) => {
    navigateWithTransition('top', project.title);
    setTimeout(() => {
      setActiveProject(project);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 450);
  };

  const handleBackToHome = () => {
    navigateWithTransition('work', 'RECENT WORK');
    setTimeout(() => {
      setActiveProject(null);
    }, 450);
  };

  return (
    /* overflow-x-clip, not hidden: hidden makes this a scroll container and
       breaks position:sticky for the pinned career timeline. */
    <div className="relative min-h-screen bg-[#121316] text-white selection:bg-[#455CE9] selection:text-white font-sans overflow-x-clip">
      {/* 0. Magnetic Cursor with Interactive States (Disabled on touch devices) */}
      <MagneticCursor />

      {/* 1. Liquid Curved SVG Preloader with Apple-style Glassy Name Reveal */}
      {!preloaderComplete && (
        <Preloader onComplete={() => setPreloaderComplete(true)} />
      )}

      {/* 2. Dennis Snellenberg Top Bar (Smoothly hides on scroll) */}
      <DennisNavbar />

      {/* 3. Dennis Snellenberg Floating Magnetic Menu Pill & Curved Drawer */}
      <DennisFloatingMenu />

      {/* Main Experience Narrative vs Dedicated Project Case Study */}
      {activeProject ? (
        <main>
          <DennisProjectDetail
            project={activeProject}
            onBack={handleBackToHome}
            onSelectProject={(nextProj) => {
              navigateWithTransition('top', nextProj.title);
              setTimeout(() => {
                setActiveProject(nextProj);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }, 450);
            }}
          />
        </main>
      ) : (
        <main>
          {/* Hero with Studio Grey Canvas & 100% Fully Visible Marquee Line */}
          <DennisHero />

          {/* Fluid Curved Arch Transition: Studio Grey Hero -> Light Content */}
          <CurvedArchTransition fromDark={true} />

          {/* Intro Statement with Masked Line Word Reveal & Round Magnetic CV Button */}
          <DennisIntro />

          {/* Recent Work with Modal First & Dedicated Page Flow */}
          <DennisWorkList onOpenDedicatedProject={handleOpenDedicatedProject} />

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
      )}

      {/* Dennis Snellenberg Curved Footer with Giant Magnetic CTA */}
      <DennisFooter />
    </div>
  );
}

export default function App() {
  return (
    <PageTransitionProvider>
      <AppContent />
    </PageTransitionProvider>
  );
}
