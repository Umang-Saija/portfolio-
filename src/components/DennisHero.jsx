import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LiveWaveCanvas from './LiveWaveCanvas';
import HeroAurora from './HeroAurora';
import { ArrowDownRight } from 'lucide-react';

function SignalOrigin() {
  const [ist, setIst] = useState('');

  useEffect(() => {
    const tick = () => {
      setIst(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute left-3 sm:left-8 md:left-12 top-[12%] sm:top-[40%] -translate-y-1/2 z-30 pointer-events-none select-none">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-4 sm:gap-5"
      >
        {/* Radar lock — no card, just signal geometry */}
        <div className="relative h-[72px] w-[72px] sm:h-[88px] sm:w-[88px] shrink-0">
          <span className="absolute inset-0 rounded-full border border-white/25" />
          <span className="absolute inset-[14%] rounded-full border border-white/20" />
          <span className="absolute inset-[28%] rounded-full border border-emerald-400/35" />
          <motion.span
            className="absolute left-1/2 top-1/2 h-[1px] w-1/2 origin-left bg-gradient-to-r from-emerald-400/90 to-transparent"
            style={{ marginTop: -0.5 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
          />
          <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_14px_#34D399]" />
          <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300/50 animate-ping" />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-white/70">
              Live · IST
            </span>
          </div>

          <p
            className="text-[1.65rem] sm:text-[2.15rem] font-medium leading-none tracking-tight text-white"
            style={{ fontFamily: "'Neue Montreal', -apple-system, sans-serif" }}
          >
            Ahmedabad
          </p>

          <p className="font-mono text-[11px] tabular-nums tracking-wide text-white/65">
            23°02′N&nbsp;&nbsp;72°57′E
          </p>

          <p className="font-mono text-sm tabular-nums tracking-tight text-white/90">
            {ist || '--:--:--'}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function DennisHero() {
  const containerRef = useRef(null);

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
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <HeroAurora intensity={0.9} />
      </div>

      <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
        <LiveWaveCanvas
          opacity={0.32}
          colorScheme="dennis"
          waveCount={4}
          speed={0.007}
          amplitudeScale={1.1}
        />
      </div>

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

      <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-20">
        <motion.img
          src="/umang_dennis_cutout.png"
          alt="Umang Saija"
          style={{
            y: portraitY,
            maskImage:
              'linear-gradient(to bottom, black 80%, rgba(0,0,0,0.85) 92%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 80%, rgba(0,0,0,0.85) 92%, transparent 100%)',
          }}
          className="h-[80vh] sm:h-[84vh] md:h-[86vh] max-h-[920px] w-auto object-cover object-bottom select-none"
        />
      </div>

      <SignalOrigin />

      <div className="absolute right-4 sm:right-10 md:right-16 top-[16%] sm:top-[38%] -translate-y-1/2 z-30 text-white text-right sm:text-left flex flex-col items-end sm:items-start select-none pointer-events-auto">
        <button
          onClick={scrollToWork}
          data-cursor
          data-cursor-text="WORK"
          aria-label="Scroll to featured work"
          className="group mb-2 sm:mb-4 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#14161B]/95 hover:bg-white text-white hover:text-[#1C1D20] border border-white/20 hover:border-white flex items-center justify-center shadow-xl backdrop-blur-2xl transition-colors duration-300 cursor-pointer"
        >
          <ArrowDownRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </button>

        <h4 className="text-base sm:text-3xl md:text-4xl font-normal leading-tight tracking-tight">
          <span className="block font-light text-white/90">Consultant QA</span>
          <span className="block text-white font-medium">Quality Architect</span>
        </h4>

        <p className="text-[10px] sm:text-xs font-mono text-white/70 mt-1 sm:mt-2">
          Enterprise Commerce &amp; AI Systems
        </p>
      </div>
    </section>
  );
}
