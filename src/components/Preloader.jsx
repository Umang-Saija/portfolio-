import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ArrowRight, Globe, RotateCw, Flashlight, Camera } from 'lucide-react';

// Precision Apple-Style Cursive Handwriting Paths for "Umang" (viewBox: 0 0 640 260)
const pathU =
  'M 75 52 C 65 38, 92 28, 108 34 C 118 38, 116 75, 114 115 C 112 145, 124 165, 145 165 C 165 165, 176 142, 184 105 C 190 75, 194 45, 196 36 C 197 30, 192 28, 186 32 C 180 36, 178 52, 178 78 C 178 115, 176 150, 178 165 C 180 170, 188 165, 198 145';

const pathMANG =
  'M 198 145 C 206 130, 212 98, 222 92 C 230 84, 238 86, 240 102 C 242 120, 238 148, 238 165 C 240 142, 246 98, 258 92 C 266 84, 274 86, 276 102 C 278 120, 274 148, 274 165 C 276 142, 282 98, 294 92 C 302 84, 310 88, 310 106 C 310 128, 308 152, 308 165 C 310 170, 316 162, 325 145 C 335 128, 345 96, 360 92 C 372 88, 378 98, 376 115 C 374 128, 362 138, 348 138 C 330 138, 324 148, 324 158 C 324 165, 332 168, 345 168 C 358 168, 368 158, 374 142 C 376 132, 378 115, 378 98 C 378 118, 376 148, 378 165 C 380 170, 386 162, 395 145 C 402 130, 408 98, 418 92 C 426 84, 434 86, 436 102 C 438 120, 434 148, 434 165 C 436 142, 442 98, 454 92 C 462 84, 470 88, 470 106 C 470 128, 468 152, 468 165 C 470 170, 476 162, 485 145 C 495 128, 505 96, 520 92 C 532 88, 538 98, 536 115 C 534 128, 522 138, 508 138 C 490 138, 484 148, 484 158 C 484 165, 492 168, 505 168 C 518 168, 528 158, 534 142 C 536 132, 538 115, 538 98 C 538 125, 538 175, 538 200 C 538 218, 528 230, 510 230 C 495 230, 484 220, 490 210 C 496 200, 514 192, 538 182 C 552 176, 570 166, 588 155';

// Multilingual Greetings for Closed Cover Screen (Consistent, flicker-free typography)
const COVER_GREETINGS = [
  { text: 'Hello', sub: 'English' },
  { text: 'नमस्ते', sub: 'Namaste · Hindi' },
  { text: 'Bonjour', sub: 'French' },
  { text: 'Hola', sub: 'Spanish' },
  { text: 'Ciao', sub: 'Italian' },
  { text: 'Welcome', sub: 'Global' },
];

const TARGET_URL = 'umangsaija.in';

export default function Preloader({ onComplete }) {
  const [stage, setStage] = useState('closed');
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [unfoldBlur, setUnfoldBlur] = useState(14);
  const [typedChars, setTypedChars] = useState('');
  const [activeKey, setActiveKey] = useState(null);
  const [goPressed, setGoPressed] = useState(false);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [currentTime, setCurrentTime] = useState(() => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  });
  const [currentDate, setCurrentDate] = useState(() => {
    const now = new Date();
    return now.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
  });
  const timersRef = useRef([]);

  const addTimer = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });

    // Live clock update
    const clockInterval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
      setCurrentDate(
        now.toLocaleDateString(undefined, {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
        })
      );
    }, 1000);

    // Smooth, calm cycling of multilingual greetings with zero flicker (750ms pace)
    const greetingInterval = setInterval(() => {
      setGreetingIdx((prev) => (prev + 1) % COVER_GREETINGS.length);
    }, 750);

    // Timeline Progression:
    // 0ms - 3200ms: Stage 1 - Closed cover screen cycling greetings on real wallpaper
    addTimer(() => {
      clearInterval(greetingInterval);
      setStage('unfolding');

      // Animate left panel depth blur from 18px to 0px as it unfolds to flat 180°
      let blurStep = 18;
      const blurInterval = setInterval(() => {
        blurStep -= 1.5;
        if (blurStep <= 0) {
          setUnfoldBlur(0);
          clearInterval(blurInterval);
        } else {
          setUnfoldBlur(Math.max(0, blurStep));
        }
      }, 55);
    }, 3200);

    // 3200ms - 4400ms: Stage 2 - Unfolding completes into seamless flat canvas
    addTimer(() => {
      setUnfoldBlur(0);
      setStage('liquid_writing');
    }, 4400);

    // 4400ms - 6800ms: Stage 3 - Liquid metal "Umang" writing over wallpaper
    addTimer(() => {
      setStage('browser_typing');
    }, 6800);

    return () => {
      clearInterval(clockInterval);
      clearInterval(greetingInterval);
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  // Keyboard typing effect when entering 'browser_typing' stage
  useEffect(() => {
    if (stage !== 'browser_typing') return;

    let current = '';
    const chars = TARGET_URL.split('');

    chars.forEach((char, index) => {
      addTimer(() => {
        current += char;
        setTypedChars(current);
        setActiveKey(char.toLowerCase());

        // Quick release of key press highlight
        addTimer(() => {
          setActiveKey(null);
        }, 110);

        // When all characters are typed
        if (index === chars.length - 1) {
          addTimer(() => {
            setGoPressed(true);
            // After loading progress bar completes, trigger exit zoom
            addTimer(() => {
              setStage('exit');
              addTimer(() => {
                onComplete();
              }, 700);
            }, 900);
          }, 350);
        }
      }, 500 + index * 120);
    });
  }, [stage, onComplete]);

  const handleSkip = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    setStage('exit');
    setTimeout(() => {
      onComplete();
    }, 300);
  };

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  const isUnfolded = stage === 'unfolding' || stage === 'liquid_writing' || stage === 'browser_typing' || stage === 'exit';

  return (
    <motion.div
      variants={{
        initial: { top: 0, opacity: 1 },
        exit: {
          top: '-100vh',
          opacity: 0,
          transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
        },
      }}
      initial="initial"
      animate={stage === 'exit' ? 'exit' : 'initial'}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#040407] text-white cursor-default overflow-hidden select-none"
    >
      {/* Cinematic Keynote Studio Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.06)_0%,_rgba(18,20,28,0.7)_45%,_#040407_100%)] pointer-events-none" />
      <div className="absolute w-[900px] h-[550px] rounded-full bg-gradient-to-r from-white/[0.04] via-slate-300/[0.07] to-white/[0.04] blur-[150px] pointer-events-none" />

      {/* Top Bar with Professional Status Badge & Skip Button (No Apple Duo tag) */}
      <div className="absolute top-6 left-6 right-6 z-50 flex items-center justify-between pointer-events-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-mono text-[#D4D4D8] backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>Umang Saija · Quality Architect</span>
        </div>

        <button
          onClick={handleSkip}
          className="group flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-mono text-white/80 hover:text-white transition-all cursor-pointer backdrop-blur-md"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* MAIN 3D CONTAINER */}
      <motion.div
        animate={
          stage === 'exit'
            ? { scale: 2.3, opacity: 0, filter: 'blur(20px)' }
            : { scale: 1, opacity: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 flex flex-col items-center justify-center w-full px-4"
      >
        {/* Dynamic Device Container */}
        <motion.div
          animate={{
            width: isUnfolded ? 'min(94vw, 700px)' : 'min(78vw, 300px)',
            height: isUnfolded ? 'min(62vw, 420px)' : 'min(135vw, 520px)',
          }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center [perspective:1500px]"
        >
          {/* Shadow underneath device on stage */}
          <motion.div
            animate={{
              width: isUnfolded ? '92%' : '75%',
              opacity: isUnfolded ? 0.95 : 0.6,
            }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -bottom-10 left-1/2 -translate-x-1/2 h-12 bg-black/90 blur-2xl rounded-full pointer-events-none"
          />

          {/* Hardware Titanium Edge Accents */}
          <div className="absolute -left-[5px] top-[26%] w-[4px] h-7 bg-[#4B4C52] rounded-l-sm shadow-sm" />
          <div className="absolute -left-[5px] top-[40%] w-[4px] h-11 bg-[#4B4C52] rounded-l-sm shadow-sm" />
          <div className="absolute -left-[5px] top-[56%] w-[4px] h-11 bg-[#4B4C52] rounded-l-sm shadow-sm" />
          <div className="absolute -right-[5px] top-[34%] w-[4px] h-14 bg-[#4B4C52] rounded-r-sm shadow-sm" />

          {/* ========================================================================= */}
          {/* SCENE 1: CLOSED COVER SCREEN (Silky Smooth Multilingual Crossfade)        */}
          {/* ========================================================================= */}
          {!isUnfolded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="relative w-full h-full rounded-[38px] bg-[#08090C] border-[4px] border-[#2E2F38] shadow-[0_25px_65px_rgba(0,0,0,0.95),inset_0_1px_1px_rgba(255,255,255,0.2)] overflow-hidden flex flex-col justify-between p-6"
            >
              {/* Authentic Apple iOS Wallpaper */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src="/assets/apple-fold-wallpaper.jpg"
                  alt="Apple iOS Wallpaper"
                  className="w-full h-full object-cover filter brightness-[0.78] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.5px]" />
              </div>

              {/* Sapphire Glass Sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.03] via-white/[0.07] to-transparent pointer-events-none z-10" />

              {/* Cover Screen Status Bar */}
              <div className="relative z-10 flex items-center justify-between text-xs font-medium text-white/90">
                <span>{currentTime}</span>
                <div className="w-20 h-4 rounded-full bg-black border border-white/10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1A1C24]" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold font-mono">5G</span>
                  <div className="w-4 h-2 rounded-[2px] border border-white/70 p-[1px]">
                    <div className="h-full w-full bg-emerald-400 rounded-[1px]" />
                  </div>
                </div>
              </div>

              {/* Cover Screen Lock & Date */}
              <div className="relative z-10 flex flex-col items-center mt-2">
                <div className="w-6 h-6 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center mb-2 shadow-sm">
                  <Lock className="w-3 h-3 text-white/90" />
                </div>
                <span className="text-[11px] font-mono text-white/70 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">{currentDate}</span>
                <span className="text-3xl sm:text-4xl font-light text-white tracking-tight mt-0.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">{currentTime}</span>
              </div>

              {/* Multilingual Cycling Greetings: Zero-Flicker Crossfade with Fixed Height */}
              <div className="relative z-10 my-auto w-full h-28 flex flex-col items-center justify-center overflow-hidden">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={greetingIdx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center justify-center text-center w-full"
                  >
                    <span
                      style={{ fontFamily: "'Neue Montreal', -apple-system, sans-serif" }}
                      className="text-4xl sm:text-5xl font-light tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-300 drop-shadow-[0_2px_14px_rgba(255,255,255,0.45)]"
                    >
                      {COVER_GREETINGS[greetingIdx].text}
                    </span>
                    <span className="text-[11px] font-mono text-white/70 tracking-widest uppercase mt-1.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                      {COVER_GREETINGS[greetingIdx].sub}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Cover Screen Bottom: iOS Lockscreen Flashlight, Home Indicator, and Camera */}
              <div className="relative z-10 flex items-center justify-between px-1">
                <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/90 shadow-lg">
                  <Flashlight className="w-4 h-4" />
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-[9px] font-mono text-white/60 tracking-wider">Unfolding experience</span>
                  <div className="w-24 h-1 rounded-full bg-white/70 shadow-sm" />
                </div>

                <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/90 shadow-lg">
                  <Camera className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* SCENE 2, 3 & 4: TRUE SEAMLESS UNFOLDED DISPLAY (No Crease Line)           */}
          {/* ========================================================================= */}
          {isUnfolded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative w-full h-full rounded-[32px] sm:rounded-[38px] bg-[#060709] border-[4px] border-[#2E2F38] shadow-[0_28px_80px_rgba(0,0,0,0.95),inset_0_1px_1px_rgba(255,255,255,0.15)] overflow-hidden flex [transform-style:preserve-3d]"
            >
              {/* Authentic Full-Width Apple Wallpaper across Unfolded Display */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src="/assets/apple-fold-wallpaper.jpg"
                  alt="Apple Foldable Wallpaper"
                  className="w-full h-full object-cover filter brightness-[0.82] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-black/25" />
              </div>

              {/* Seamless Sapphire Glass Sheen across entire display */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] via-white/[0.04] to-transparent pointer-events-none z-10" />

              {/* 3D Unfolding Mechanics: Left Leaf rotates with Dynamic Depth Blur over Wallpaper */}
              {stage === 'unfolding' && (
                <motion.div
                  initial={{ rotateY: 55, z: -25 }}
                  animate={{ rotateY: 0, z: 0 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  style={{ filter: `blur(${unfoldBlur}px)` }}
                  className="absolute inset-y-0 left-0 w-1/2 origin-right overflow-hidden z-20 pointer-events-none"
                >
                  <img
                    src="/assets/apple-fold-wallpaper.jpg"
                    alt="Wallpaper Fold Left"
                    className="absolute top-0 left-0 w-[200%] h-full object-cover object-left filter brightness-[0.82]"
                  />
                  <div className="absolute inset-0 bg-black/15" />
                </motion.div>
              )}

              {/* SEAMLESS DISPLAY: ZERO CREASE / ZERO SPLIT LINE */}
              <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6 overflow-hidden">
                {/* Unified Status Bar */}
                <div className="relative z-30 flex items-center justify-between text-white/90 px-2 sm:px-4">
                  <span className="font-semibold text-[11px] sm:text-xs tracking-tight">{currentTime}</span>

                  {/* Center Dynamic Island */}
                  <div className="flex items-center justify-between px-3 w-28 sm:w-32 h-5 sm:h-6 rounded-full bg-black border border-white/15 shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#121318] border border-white/20 flex items-center justify-center">
                      <div className="w-1 h-1 rounded-full bg-[#1A1C24]" />
                    </div>
                    <div className="flex gap-0.5 items-end h-2.5">
                      <span className="w-0.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      <span
                        className="w-0.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"
                        style={{ animationDelay: '150ms' }}
                      />
                      <span
                        className="w-0.5 h-2 bg-emerald-400 rounded-full animate-pulse"
                        style={{ animationDelay: '300ms' }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold font-mono tracking-tighter">5G</span>
                    <div className="w-5 h-2.5 rounded-[3px] border border-white/70 p-[1px] flex items-center">
                      <div className="h-full w-full bg-emerald-400 rounded-[1.5px]" />
                    </div>
                  </div>
                </div>

                {/* Center Canvas: Liquid Signature across UNINTERRUPTED continuous display */}
                {stage === 'liquid_writing' && (
                  <div className="my-auto w-full flex items-center justify-center pointer-events-none relative z-20">
                    <LiquidSvgSignature />
                  </div>
                )}

                {/* Bottom Home Indicator Bar */}
                <div className="relative z-30 flex justify-center pb-1">
                  <div className="w-28 sm:w-36 h-1 rounded-full bg-white/40 shadow-sm" />
                </div>
              </div>

              {/* Safari Browser Overlay & Keyboard */}
              {(stage === 'browser_typing' || stage === 'exit') && (
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 z-40 flex flex-col justify-between p-3 sm:p-5 pt-9 sm:pt-10 bg-[#121317]/95 backdrop-blur-xl rounded-[28px] sm:rounded-[34px] overflow-hidden"
                >
                  {/* Safari Top Address Bar */}
                  <div className="relative w-full">
                    <div className="w-full h-9 sm:h-10 rounded-xl bg-white/[0.08] border border-white/10 px-3 flex items-center justify-between text-xs font-mono shadow-inner">
                      <div className="flex items-center gap-2 text-white/50">
                        <Lock className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[11px] text-white/40">https://</span>
                      </div>

                      {/* Typed URL with Blinking Cursor */}
                      <div className="flex items-center text-sm font-sans text-white font-medium tracking-tight">
                        <span>{typedChars}</span>
                        <span className="w-[2px] h-4 bg-[#007AFF] ml-0.5 animate-[pulse_0.8s_infinite]" />
                      </div>

                      <div className="flex items-center gap-2 text-white/40">
                        <RotateCw className={`w-3.5 h-3.5 ${goPressed ? 'animate-spin text-[#007AFF]' : ''}`} />
                      </div>
                    </div>

                    {/* Loading Progress Bar */}
                    {goPressed && (
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 0.6, ease: 'easeInOut' }}
                        className="absolute -bottom-1 left-0 h-[2px] bg-[#007AFF] shadow-[0_0_8px_#007AFF]"
                      />
                    )}
                  </div>

                  {/* Center Web Page Preview */}
                  <div className="my-auto flex flex-col items-center justify-center text-center px-4">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70 mb-2"
                    >
                      <Globe className="w-3.5 h-3.5 text-[#007AFF]" />
                      <span>Opening Official Portfolio</span>
                    </motion.div>
                    <h3 className="text-lg sm:text-2xl font-light text-white tracking-tight">
                      Umangkumar Saija
                    </h3>
                    <p className="text-xs text-white/50 font-mono mt-1">
                      Lead QA Engineer &amp; Enterprise Architecture
                    </p>
                  </div>

                  {/* Virtual Keyboard */}
                  <div className="w-full max-w-[520px] mx-auto bg-black/60 backdrop-blur-md rounded-2xl p-1.5 sm:p-2 border border-white/10 shadow-2xl">
                    <div className="grid grid-cols-10 gap-1 mb-1">
                      {['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'].map((key) => {
                        const isHit = activeKey === key;
                        return (
                          <div
                            key={key}
                            className={`h-7 sm:h-8 rounded-md flex items-center justify-center text-xs font-medium uppercase transition-all duration-150 ${
                              isHit
                                ? 'bg-[#007AFF] text-white scale-110 shadow-lg shadow-[#007AFF]/50'
                                : 'bg-white/15 text-white/90'
                            }`}
                          >
                            {key}
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-9 gap-1 px-3 mb-1">
                      {['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'].map((key) => {
                        const isHit = activeKey === key;
                        return (
                          <div
                            key={key}
                            className={`h-7 sm:h-8 rounded-md flex items-center justify-center text-xs font-medium uppercase transition-all duration-150 ${
                              isHit
                                ? 'bg-[#007AFF] text-white scale-110 shadow-lg shadow-[#007AFF]/50'
                                : 'bg-white/15 text-white/90'
                            }`}
                          >
                            {key}
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-9 gap-1 mb-1">
                      <div className="h-7 sm:h-8 rounded-md bg-white/10 text-white/60 flex items-center justify-center text-[10px]">
                        Shift
                      </div>
                      {['z', 'x', 'c', 'v', 'b', 'n', 'm'].map((key) => {
                        const isHit = activeKey === key;
                        return (
                          <div
                            key={key}
                            className={`h-7 sm:h-8 rounded-md flex items-center justify-center text-xs font-medium uppercase transition-all duration-150 ${
                              isHit
                                ? 'bg-[#007AFF] text-white scale-110 shadow-lg shadow-[#007AFF]/50'
                                : 'bg-white/15 text-white/90'
                            }`}
                          >
                            {key}
                          </div>
                        );
                      })}
                      <div className="h-7 sm:h-8 rounded-md bg-white/10 text-white/60 flex items-center justify-center text-[10px]">
                        Backspace
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <div className="w-12 h-7 sm:h-8 rounded-md bg-white/10 text-white/70 flex items-center justify-center text-[10px] font-mono">
                        123
                      </div>
                      <div className="w-8 h-7 sm:h-8 rounded-md bg-white/10 text-white/70 flex items-center justify-center text-xs">
                        <Globe className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 h-7 sm:h-8 rounded-md bg-white/15 text-white/50 flex items-center justify-center text-[11px]">
                        space
                      </div>
                      <div
                        className={`w-8 h-7 sm:h-8 rounded-md flex items-center justify-center text-sm font-bold transition-all duration-150 ${
                          activeKey === '.'
                            ? 'bg-[#007AFF] text-white scale-110'
                            : 'bg-white/15 text-white/90'
                        }`}
                      >
                        .
                      </div>
                      <div
                        className={`w-14 h-7 sm:h-8 rounded-md flex items-center justify-center text-xs font-semibold tracking-wide transition-all duration-200 ${
                          goPressed
                            ? 'bg-white text-[#007AFF] scale-105 shadow-lg'
                            : 'bg-[#007AFF] text-white'
                        }`}
                      >
                        Go
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Stage Status Subtitle (No Apple Duo tag) */}
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex items-center gap-2 text-xs font-mono text-[#A1A1AA] tracking-wider"
        >
          {stage === 'closed' && <span>Welcome / Portfolio Showcase</span>}
          {stage === 'unfolding' && <span className="text-sky-400">Unfolding Seamless Retina Canvas...</span>}
          {stage === 'liquid_writing' && <span className="text-emerald-400">Molten Platinum Calligraphy</span>}
          {stage === 'browser_typing' && <span className="text-[#007AFF]">Opening Safari &amp; Loading Portfolio...</span>}
          {stage === 'exit' && <span>Entering Experience</span>}
        </motion.div>
      </motion.div>

      {/* Liquid Arch Transition Curtain */}
      {dimension.width > 0 && (
        <svg className="absolute top-0 w-full h-[calc(100%+300px)] pointer-events-none fill-[#040407]">
          <motion.path
            variants={{
              initial: { d: initialPath, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } },
              exit: { d: targetPath, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.15 } },
            }}
            initial="initial"
            exit="exit"
          />
        </svg>
      )}
    </motion.div>
  );
}

// Sub-component: Shining Apple Liquid Cursive Handwriting SVG
function LiquidSvgSignature() {
  return (
    <div className="relative w-full max-w-[540px] sm:max-w-[620px] h-[160px] sm:h-[190px] flex items-center justify-center overflow-visible px-4">
      <div
        className="absolute inset-0 w-[200%] h-full pointer-events-none -translate-x-full animate-[shimmer_2.2s_infinite]"
        style={{
          background:
            'linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.03) 42%, rgba(255,255,255,0.38) 50%, rgba(255,255,255,0.03) 58%, transparent 75%)',
        }}
      />

      <svg viewBox="0 0 640 260" fill="none" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="shiningAppleLiquid" x1="0%" y1="20%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="14%" stopColor="#F8FAFC" />
            <stop offset="28%" stopColor="#E2E8F0" />
            <stop offset="42%" stopColor="#FFFFFF" />
            <stop offset="56%" stopColor="#CBD5E1" />
            <stop offset="70%" stopColor="#F1F5F9" />
            <stop offset="85%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>

          <linearGradient id="appleSpecularRidge" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.9)" />
          </linearGradient>

          <filter id="appleLiquidGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#FFFFFF" floodOpacity="0.95" />
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#E2E8F0" floodOpacity="0.75" />
            <feDropShadow dx="0" dy="3" stdDeviation="16" floodColor="#CBD5E1" floodOpacity="0.4" />
          </filter>
        </defs>

        <motion.path
          d={pathU}
          stroke="url(#shiningAppleLiquid)"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.25"
          filter="blur(5px)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.25 }}
          transition={{
            pathLength: { duration: 0.75, ease: [0.65, 0, 0.35, 1], delay: 0.2 },
            opacity: { duration: 0.2, delay: 0.15 },
          }}
        />
        <motion.path
          d={pathMANG}
          stroke="url(#shiningAppleLiquid)"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.25"
          filter="blur(5px)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.25 }}
          transition={{
            pathLength: { duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.8 },
            opacity: { duration: 0.2, delay: 0.75 },
          }}
        />

        <motion.path
          d={pathU}
          stroke="url(#shiningAppleLiquid)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#appleLiquidGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 0.75, ease: [0.65, 0, 0.35, 1], delay: 0.2 },
            opacity: { duration: 0.2, delay: 0.15 },
          }}
        />
        <motion.path
          d={pathMANG}
          stroke="url(#shiningAppleLiquid)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#appleLiquidGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.8 },
            opacity: { duration: 0.2, delay: 0.75 },
          }}
        />

        <motion.path
          d={pathU}
          stroke="url(#appleSpecularRidge)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{
            pathLength: { duration: 0.75, ease: [0.65, 0, 0.35, 1], delay: 0.2 },
            opacity: { duration: 0.2, delay: 0.15 },
          }}
        />
        <motion.path
          d={pathMANG}
          stroke="url(#appleSpecularRidge)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{
            pathLength: { duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.8 },
            opacity: { duration: 0.2, delay: 0.75 },
          }}
        />
      </svg>
    </div>
  );
}
