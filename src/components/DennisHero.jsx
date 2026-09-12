import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LiveWaveCanvas from './LiveWaveCanvas';

export default function DennisHero() {
  const containerRef = useRef(null);

  // Parallax on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100vh] min-h-[640px] max-h-[1080px] bg-[#8F9496] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* 1. Base Studio Grey Canvas (Matches dennissnellenberg.com) */}
      <div className="absolute inset-0 bg-[#8F9496] pointer-events-none" />

      {/* 1b. Live Fluid Wave Canvas (Harmonic sine waves undulating organically across hero) */}
      <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
        <LiveWaveCanvas
          opacity={0.55}
          colorScheme="dennis"
          waveCount={4}
          speed={0.007}
          amplitudeScale={1.1}
        />
      </div>

      {/* 2. Giant Horizontal Sliding Typography (100% Fully Visible Within Screen View, 20vh above bottom with ample breathing room) */}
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
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">—</span>
            </span>
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">—</span>
            </span>
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">—</span>
            </span>
          </div>

          {/* Loop Segment 2 (Exact Duplicate for Seamless Infinite Marquee) */}
          <div className="flex shrink-0 items-center">
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">—</span>
            </span>
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">—</span>
            </span>
            <span className="pr-8 sm:pr-14 md:pr-18 flex items-center">
              Umang Saija <span className="px-6 sm:px-10 font-light opacity-80">—</span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* 3. Center Portrait: Umang in Dennis's Attire with Clear-Frame Eyeglasses */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-20">
        <motion.img
          src="/umang_dennis_cutout.png"
          alt="Umang Saija"
          style={{
            y: portraitY,
            maskImage: 'linear-gradient(to bottom, black 82%, rgba(0,0,0,0.85) 94%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 82%, rgba(0,0,0,0.85) 94%, transparent 100%)',
          }}
          className="h-[74vh] sm:h-[84vh] md:h-[88vh] max-h-[940px] w-auto object-cover object-bottom select-none drop-shadow-[0_20px_35px_rgba(0,0,0,0.2)]"
        />
      </div>

      {/* 4. Left Dennis "Hanger" Badge: Located in India + Light Grey Wireframe Globe (Calibrated for mobile: non-colliding) */}
      <div className="absolute left-0 top-[18%] sm:top-[48%] -translate-y-1/2 z-30 flex items-center">
        <div className="relative pl-4 sm:pl-9 pr-2.5 sm:pr-4 py-2 sm:py-3.5 bg-[#1C1D20]/95 backdrop-blur-md text-white rounded-r-full shadow-2xl flex items-center gap-3 sm:gap-5 border-r border-t border-b border-white/10 hover:translate-x-1.5 transition-transform duration-300 overflow-hidden">
          {/* Indian Tricolor Accent Strip on Left Margin */}
          <div className="absolute left-0 top-0 bottom-0 w-[3px] sm:w-[4px] flex flex-col">
            <div className="flex-1 bg-[#FF9933]" title="Saffron" />
            <div className="flex-1 bg-white" title="White" />
            <div className="flex-1 bg-[#138808]" title="India Green" />
          </div>

          <div className="text-[11px] sm:text-sm font-normal leading-tight tracking-tight pr-0.5 select-none">
            <span className="block text-white/75">Located</span>
            <span className="block text-white/75">in</span>
            <span className="block font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] via-[#FFFFFF] to-[#138808] drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
              India
            </span>
          </div>

          {/* Light Grey Globe Disk matching Dennis Snellenberg */}
          <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#A2A8AC] text-[#1C1D20] flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
            <div className="relative w-5 h-5 sm:w-7 sm:h-7 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#1C1D20]/50" />
              <div
                className="absolute inset-0 rounded-full border border-[#1C1D20]/60 animate-[spin_6s_linear_infinite]"
                style={{ transform: 'rotateY(60deg)' }}
              />
              <div
                className="absolute inset-0 rounded-full border border-[#1C1D20]/60 animate-[spin_8s_linear_infinite_reverse]"
                style={{ transform: 'rotateY(120deg)' }}
              />
              <div className="absolute w-full h-[1px] bg-[#1C1D20]/60 top-1/2 -translate-y-1/2" />
              {/* Subtle Live Dot in Indian Saffron */}
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF9933] shadow-sm animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* 5. Right Role Description: Arrow + Consultant QA / Quality Architect (Responsive position & scale) */}
      <div className="absolute right-4 sm:right-16 md:right-24 top-[18%] sm:top-[38%] -translate-y-1/2 z-30 text-white text-right sm:text-left flex flex-col items-end sm:items-start select-none">
        {/* Dennis Arrow pointing down-right */}
        <div className="mb-2 sm:mb-4">
          <svg
            width="18"
            height="18"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="text-white transform rotate-90 sm:w-[22px] sm:h-[22px]"
          >
            <polyline points="2.76923077 0 12 0 12 9.23076923" />
            <line x1="12" y1="0" x2="0" y2="12" />
          </svg>
        </div>

        {/* Role title in exact Dennis typography scale */}
        <h4 className="text-base sm:text-3xl md:text-4xl font-normal text-white leading-tight tracking-tight">
          <span className="block font-light text-white/90">Consultant QA</span>
          <span className="block text-white">Quality Architect</span>
        </h4>
        <p className="text-[10px] sm:text-sm text-white/70 font-mono mt-1 sm:mt-2">
          Astound Digital
        </p>
      </div>
    </section>
  );
}
