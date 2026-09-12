import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TransitionContext = createContext({
  navigateWithTransition: () => {},
  registerNavigateHandler: () => () => {},
});

export const usePageTransition = () => useContext(TransitionContext);

export function PageTransitionProvider({ children }) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [destinationTitle, setDestinationTitle] = useState('');
  const listenersRef = useRef(new Set());

  const registerNavigateHandler = (fn) => {
    listenersRef.current.add(fn);
    return () => listenersRef.current.delete(fn);
  };

  const navigateWithTransition = (targetId, title, onTransitionStart) => {
    if (isTransitioning) return;
    setDestinationTitle(title || targetId.toUpperCase());
    setIsTransitioning(true);

    // Notify any registered global navigation handlers (e.g. clear activeProject in App)
    listenersRef.current.forEach((fn) => {
      try {
        fn(targetId, title);
      } catch (err) {
        console.error('Navigation handler error:', err);
      }
    });

    if (typeof onTransitionStart === 'function') {
      try {
        onTransitionStart();
      } catch (err) {
        console.error('onTransitionStart error:', err);
      }
    }

    // After the curtain covers the screen (approx 450ms), scroll to target
    setTimeout(() => {
      if (targetId === 'top' || !targetId) {
        if (window.__lenis) {
          window.__lenis.scrollTo(0, { offset: 0, duration: 1.2 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          if (window.__lenis) {
            window.__lenis.scrollTo(el, { offset: 0, duration: 1.2, immediate: false });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        } else {
          // If element not found, scroll to top as safe fallback
          if (window.__lenis) {
            window.__lenis.scrollTo(0, { offset: 0, duration: 1.2 });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      }
    }, 450);

    // Finish transition and retract curtain
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1100);
  };

  return (
    <TransitionContext.Provider value={{ navigateWithTransition, registerNavigateHandler }}>
      {children}

      <AnimatePresence mode="wait">
        {isTransitioning && (
          <LiquidCurtain title={destinationTitle} />
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}

function LiquidCurtain({ title }) {
  // Dennis Snellenberg curved SVG path morphing
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, []);

  const { width, height } = dimensions;
  if (width === 0) return null;

  // Fluid SVG Bezier Curve Coordinates
  const initialPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + 260} 0 ${height} L0 0`;
  const targetPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 0`;
  const exitPath = `M0 0 L${width} 0 L${width} 0 Q${width / 2} 0 0 0 L0 0`;

  const curveVariants = {
    initial: {
      d: initialPath,
      transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
    },
    enter: {
      d: targetPath,
      transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: exitPath,
      transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
    },
  };

  const slideVariants = {
    initial: { top: '-100vh' },
    enter: {
      top: '0vh',
      transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      top: '-100vh',
      transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
    },
  };

  return (
    <motion.div
      variants={slideVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className="fixed inset-0 z-[9990] flex flex-col items-center justify-center pointer-events-auto"
      style={{ height: 'calc(100vh + 300px)' }}
    >
      {/* Background SVG Liquid Canvas */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none fill-[#1C1D20]">
        <motion.path
          variants={curveVariants}
          initial="initial"
          animate="enter"
          exit="exit"
        />
      </svg>

      {/* Center Destination Title with Dennis Editorial Typography */}
      <div className="relative z-20 flex flex-col items-center justify-center select-none text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-3"
        >
          <span className="w-2 h-2 rounded-full bg-[#FF9933] shadow-lg shadow-[#FF9933]/50 animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-[#999D9E] uppercase">
            Umang Saija · Quality Architect
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1], delay: 0.05 }}
          className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight flex items-center gap-3"
          style={{ fontFamily: "'Neue Montreal', -apple-system, sans-serif" }}
        >
          <span>{title}</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          className="text-xs font-mono text-white/40 mt-4 tracking-wider"
        >
          Navigating...
        </motion.div>
      </div>
    </motion.div>
  );
}

const CurvedPageTransition = PageTransitionProvider;
export default CurvedPageTransition;
