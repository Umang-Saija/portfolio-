import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LiveWaveCanvas from './LiveWaveCanvas';
import HeroAurora from './HeroAurora';
import { ArrowDownRight } from 'lucide-react';

export default function DennisHero() {
  const containerRef = useRef(null);

  // Parallax on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const scrollToWork = () => {
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100vh] min-h-[640px] max-h-[1080px] bg-[#8F9496] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* 1. Procedural Colour Field (studio grey base, drifting blue/cyan/amber) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <HeroAurora intensity={0.9} />
      </div>

      {/* 1b. Live Fluid Wave Canvas layered over the colour field */}
      <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
        <LiveWaveCanvas
          opacity={0.32}
          colorScheme="dennis"
          waveCount={4}
          speed={0.007}
          amplitudeScale={1.1}
        />
      </div>

      {/* 2. Giant Horizontal Sliding Typography */}
      <div className="absolute bottom-[16vh] sm:bottom-[18vh] md:bottom-[21vh] left-0 w-full overflow-hidden pointer-events-none z-10 select-none pb-2">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 24,
              ease: 'linear',
            },
          }}
          style={{ fontFamily: "'Neue Montreal', -apple-system, sans-serif" }}
          className="flex whitespace-nowrap w-max text-[14vw] sm:text-[13vw] md:text-[11.5vw] font-normal tracking-tight text-white leading-none will-change-transform"
        >
          {/* Loop Segment 1 */}
          <div className="flex shrink-0 items-center">
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">·</span>
            </span>
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">·</span>
            </span>
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">·</span>
            </span>
          </div>

          {/* Loop Segment 2 (Exact Duplicate for Seamless Infinite Marquee) */}
          <div className="flex shrink-0 items-center">
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">·</span>
            </span>
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">·</span>
            </span>
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">·</span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* 3. Center Portrait: Umang in Studio Attire */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-20">
        <motion.img
          src="/umang_dennis_cutout.png"
          alt="Umang Saija"
          style={{
            y: portraitY,
            maskImage: 'linear-gradient(to bottom, black 80%, rgba(0,0,0,0.85) 92%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 80%, rgba(0,0,0,0.85) 92%, transparent 100%)',
          }}
          className="h-[80vh] sm:h-[84vh] md:h-[86vh] max-h-[920px] w-auto object-cover object-bottom select-none"
        />
      </div>

      {/* 4. Left Stationary Dennis Snellenberg Location Pod (Fixed Dimensions, Zero Shift, No Clock) */}
      <div className="absolute left-4 sm:left-8 md:left-14 top-[16%] sm:top-[44%] -translate-y-1/2 z-30 flex items-center pointer-events-auto">
        <div className="h-12 sm:h-14 px-4 sm:px-5 bg-[#14161B]/95 backdrop-blur-2xl text-white rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.45)] flex items-center gap-3.5 border border-white/15 hover:border-white/30 transition-colors duration-300">
          {/* Miniature 3D Gyroscope Radar Orb */}
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-700 flex items-center justify-center overflow-hidden shrink-0 border border-white/20 shadow-inner">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.35)_0%,_transparent_70%)]" />
            <div className="absolute inset-1 rounded-full border border-sky-400/40 animate-[spin_10s_linear_infinite]" />
            <div
              className="absolute inset-1.5 rounded-full border border-emerald-400/50 animate-[spin_14s_linear_infinite_reverse]"
              style={{ transform: 'rotateX(55deg)' }}
            />
            {/* Center Core Beacon */}
            <div className="relative z-10 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
          </div>

          {/* Location & Practice Info (Rock Solid Fixed Geometry) */}
          <div className="flex flex-col text-left select-none pr-1">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-medium tracking-tight text-white">
                Located in India
              </span>
              {/* Subtle Indian Tricolor Pip */}
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-mono text-white/60 tracking-tight">
              Lead Practice / Global Delivery
            </span>
          </div>
        </div>
      </div>

      {/* 5. Right Stationary Role Block (Dennis Snellenberg Typography & Scroll Action on Arrow Button Only) */}
      <div className="absolute right-4 sm:right-10 md:right-16 top-[16%] sm:top-[38%] -translate-y-1/2 z-30 text-white text-right sm:text-left flex flex-col items-end sm:items-start select-none pointer-events-auto">
        {/* Dennis Signature Arrow Button (Clicks to Scroll to #work without moving on hover) */}
        <button
          onClick={scrollToWork}
          data-cursor
          data-cursor-text="WORK"
          aria-label="Scroll to featured work"
          className="group mb-2 sm:mb-4 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#14161B]/95 hover:bg-white text-white hover:text-[#1C1D20] border border-white/20 hover:border-white flex items-center justify-center shadow-xl backdrop-blur-2xl transition-colors duration-300 cursor-pointer"
        >
          <ArrowDownRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </button>

        {/* Role title in exact Dennis typography scale */}
        <h4 className="text-base sm:text-3xl md:text-4xl font-normal leading-tight tracking-tight">
          <span className="block font-light text-white/90">
            Consultant QA
          </span>
          <span className="block text-white font-medium">
            Quality Architect
          </span>
        </h4>

        {/* Subtitle */}
        <p className="text-[10px] sm:text-xs font-mono text-white/70 mt-1 sm:mt-2">
          Enterprise Commerce &amp; AI Systems
        </p>
      </div>
    </section>
  );
}
