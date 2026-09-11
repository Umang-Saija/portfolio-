import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const greetings = ['Hello', 'Bonjour', 'स्वागत हे', 'Ciao'];

// Precision Apple-Style Cursive Handwriting Paths for "Umang"
// Designed to match Apple's "hello" signature calligraphy animation (viewBox: 0 0 640 260)
// Stroke width: 13, rounded caps & joins.
const pathU =
  'M 75 52 C 65 38, 92 28, 108 34 C 118 38, 116 75, 114 115 C 112 145, 124 165, 145 165 C 165 165, 176 142, 184 105 C 190 75, 194 45, 196 36 C 197 30, 192 28, 186 32 C 180 36, 178 52, 178 78 C 178 115, 176 150, 178 165 C 180 170, 188 165, 198 145';

const pathMANG =
  'M 198 145 C 206 130, 212 98, 222 92 C 230 84, 238 86, 240 102 C 242 120, 238 148, 238 165 C 240 142, 246 98, 258 92 C 266 84, 274 86, 276 102 C 278 120, 274 148, 274 165 C 276 142, 282 98, 294 92 C 302 84, 310 88, 310 106 C 310 128, 308 152, 308 165 C 310 170, 316 162, 325 145 C 335 128, 345 96, 360 92 C 372 88, 378 98, 376 115 C 374 128, 362 138, 348 138 C 330 138, 324 148, 324 158 C 324 165, 332 168, 345 168 C 358 168, 368 158, 374 142 C 376 132, 378 115, 378 98 C 378 118, 376 148, 378 165 C 380 170, 386 162, 395 145 C 402 130, 408 98, 418 92 C 426 84, 434 86, 436 102 C 438 120, 434 148, 434 165 C 436 142, 442 98, 454 92 C 462 84, 470 88, 470 106 C 470 128, 468 152, 468 165 C 470 170, 476 162, 485 145 C 495 128, 505 96, 520 92 C 532 88, 538 98, 536 115 C 534 128, 522 138, 508 138 C 490 138, 484 148, 484 158 C 484 165, 492 168, 505 168 C 518 168, 528 158, 534 142 C 536 132, 538 115, 538 98 C 538 125, 538 175, 538 200 C 538 218, 528 230, 510 230 C 495 230, 484 220, 490 210 C 496 200, 514 192, 538 182 C 552 176, 570 166, 588 155';

export default function Preloader({ onComplete }) {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [showAppleCursive, setShowAppleCursive] = useState(false);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });

    // Step 1: Cycle greetings swiftly
    const timer = setInterval(() => {
      setGreetingIndex((prev) => {
        if (prev < greetings.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            setShowAppleCursive(true);
          }, 180);
          return prev;
        }
      });
    }, 180);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (showAppleCursive) {
      // Hold the Apple handwriting cursive reveal for 3.2s so the user experiences the full writing effect
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 3200);
      return () => clearTimeout(completeTimer);
    }
  }, [showAppleCursive, onComplete]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  const curveVariants = {
    initial: {
      d: initialPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.15 },
    },
  };

  return (
    <motion.div
      variants={{
        initial: { top: 0 },
        exit: {
          top: '-100vh',
          transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
        },
      }}
      initial="initial"
      exit="exit"
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#0D0E12] text-white cursor-wait overflow-hidden select-none"
    >
      {/* Ambient background glow */}
      <div className="absolute w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-[#455CE9]/25 via-sky-500/15 to-transparent blur-[160px] pointer-events-none" />

      {/* Step 1: Multilingual Greeting Loop */}
      {!showAppleCursive && (
        <div className="relative z-10 flex items-center gap-3 text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight">
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
          <motion.p
            key={greetings[greetingIndex]}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.16 }}
          >
            {greetings[greetingIndex]}
          </motion.p>
        </div>
      )}

      {/* Step 2: Apple Cursive Handwriting Stroke Animation for "Umang" */}
      <AnimatePresence>
        {showAppleCursive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(14px)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-2xl"
          >
            {/* Apple Liquid Glass Floating Capsule */}
            <div className="relative w-full px-6 sm:px-14 py-10 sm:py-14 rounded-[36px] bg-white/[0.04] border border-white/20 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col items-center">
              {/* Specular Diagonal Light Shimmer Beam */}
              <div
                className="absolute inset-0 w-[200%] h-full pointer-events-none -translate-x-full animate-[shimmer_2.4s_infinite]"
                style={{
                  background:
                    'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.04) 60%, transparent 80%)',
                }}
              />

              {/* Status pill */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-[#999D9E] mb-6 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Astound Digital · Consultant QA</span>
              </motion.div>

              {/* Apple Cursive Handwriting SVG for "Umang" */}
              <div className="relative w-full max-w-[480px] sm:max-w-[540px] h-[130px] sm:h-[160px] flex items-center justify-center">
                <svg
                  viewBox="0 0 640 260"
                  fill="none"
                  className="w-full h-full overflow-visible"
                >
                  <defs>
                    {/* Apple Liquid Glass Gradient */}
                    <linearGradient id="appleLiquidGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="25%" stopColor="#E0F2FE" />
                      <stop offset="55%" stopColor="#60A5FA" />
                      <stop offset="85%" stopColor="#455CE9" />
                      <stop offset="100%" stopColor="#C084FC" />
                    </linearGradient>

                    {/* Volumetric Liquid Glow Filter */}
                    <filter id="liquidGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#60A5FA" floodOpacity="0.55" />
                      <feDropShadow dx="0" dy="6" stdDeviation="14" floodColor="#455CE9" floodOpacity="0.4" />
                    </filter>
                  </defs>

                  {/* Stroke 1: Capital Cursive 'U' */}
                  <motion.path
                    d={pathU}
                    stroke="url(#appleLiquidGlass)"
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#liquidGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      pathLength: { duration: 0.7, ease: [0.65, 0, 0.35, 1], delay: 0.2 },
                      opacity: { duration: 0.2, delay: 0.15 },
                    }}
                  />

                  {/* Stroke 2: Connected Lowercase 'mang' */}
                  <motion.path
                    d={pathMANG}
                    stroke="url(#appleLiquidGlass)"
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#liquidGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      pathLength: { duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.75 },
                      opacity: { duration: 0.2, delay: 0.7 },
                    }}
                  />
                </svg>
              </div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.6 }}
                className="mt-6 text-xs sm:text-sm font-mono text-[#999D9E] tracking-wider"
              >
                Consultant QA · Enterprise Quality Architecture
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Morphing Liquid SVG Arch Curtain */}
      {dimension.width > 0 && (
        <svg className="absolute top-0 w-full h-[calc(100%+300px)] pointer-events-none fill-[#0D0E12]">
          <motion.path variants={curveVariants} initial="initial" exit="exit" />
        </svg>
      )}
    </motion.div>
  );
}
