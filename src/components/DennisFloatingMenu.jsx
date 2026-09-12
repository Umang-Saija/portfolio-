import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileDown, ArrowUpRight } from 'lucide-react';
import MagneticElement from './MagneticElement';
import { usePageTransition } from './CurvedPageTransition';

export default function DennisFloatingMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    const handleScroll = () => {
      // Show floating button when scrolled past hero (180px)
      setShowFloatingButton(window.scrollY > 180);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { number: '01', title: 'Work', id: 'work' },
    { number: '02', title: 'Journey', id: 'journey' },
    { number: '03', title: 'Skills', id: 'skills' },
    { number: '04', title: 'About', id: 'about' },
    { number: '05', title: 'Credentials', id: 'certifications' },
    { number: '06', title: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id, title) => {
    setIsOpen(false);
    navigateWithTransition(id, title);
  };

  return (
    <>
      {/* 1. Floating Circular Magnetic Hamburger Button (Dennis Snellenberg Signature) */}
      <AnimatePresence>
        {showFloatingButton && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            className="fixed top-6 right-6 sm:top-8 sm:right-8 z-50 pointer-events-auto"
          >
            <MagneticElement strength={0.4}>
              <button
                onClick={() => setIsOpen(!isOpen)}
                data-cursor
                aria-label="Toggle full menu"
                className="w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-[#1C1D20] text-white flex flex-col items-center justify-center shadow-2xl shadow-black/50 border border-white/10 hover:border-white/25 hover:bg-[#28292D] transition-all duration-300 group cursor-pointer"
              >
                <div className="w-6 h-4 relative flex flex-col justify-between">
                  <span
                    className={`block w-full h-[1.5px] bg-white transition-all duration-300 ${
                      isOpen ? 'rotate-45 translate-y-[7px]' : 'group-hover:w-4 self-end'
                    }`}
                  />
                  <span
                    className={`block w-full h-[1.5px] bg-white transition-all duration-300 ${
                      isOpen ? '-rotate-45 -translate-y-[7px]' : ''
                    }`}
                  />
                </div>
              </button>
            </MagneticElement>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Curved Navigation Drawer Overlay with Animated SVG Left Edge */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9900]"
            />

            {/* Menu Panel with Dennis Curved Border */}
            <MenuPanel
              navLinks={navLinks}
              onClose={() => setIsOpen(false)}
              onLinkClick={handleLinkClick}
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function MenuPanel({ navLinks, onClose, onLinkClick }) {
  // Animated SVG Curve on the left border of the menu
  const initialCurve = 'M100 0 L200 0 L200 100 L100 100 Q-100 50 100 0 Z';
  const targetCurve = 'M100 0 L200 0 L200 100 L100 100 Q100 50 100 0 Z';

  const curveVariants = {
    initial: { d: initialCurve },
    enter: {
      d: targetCurve,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: initialCurve,
      transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
    },
  };

  const menuVariants = {
    initial: { x: 'calc(100% + 100px)' },
    enter: {
      x: '0%',
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      x: 'calc(100% + 100px)',
      transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <motion.div
      variants={menuVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className="fixed top-0 right-0 h-screen w-full sm:w-[500px] md:w-[560px] bg-[#1C1D20] z-[9910] text-white flex flex-col justify-between p-8 sm:p-14 shadow-2xl overflow-hidden"
    >
      {/* Dynamic SVG Left Morphing Curve */}
      <svg className="absolute top-0 -left-[99px] w-[100px] h-full fill-[#1C1D20] pointer-events-none">
        <motion.path
          variants={curveVariants}
          initial="initial"
          animate="enter"
          exit="exit"
        />
      </svg>

      {/* Header with Navigation Label & Close Button */}
      <div className="flex items-center justify-between pb-6 border-b border-white/10 relative z-10">
        <span className="text-xs font-mono uppercase tracking-widest text-[#999D9E]">
          Navigation
        </span>
        <button
          onClick={onClose}
          className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Links with Dennis Typography & Hover Indicator */}
      <nav className="my-auto py-6 space-y-3 sm:space-y-4 relative z-10">
        {navLinks.map((link, idx) => (
          <motion.div
            key={link.id}
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              delay: 0.15 + idx * 0.05,
              duration: 0.5,
              ease: [0.33, 1, 0.68, 1],
            }}
          >
            <button
              onClick={() => onLinkClick(link.id, link.title)}
              className="group flex items-baseline gap-4 sm:gap-6 text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-white/90 hover:text-white transition-all text-left cursor-pointer w-full"
              style={{ fontFamily: "'Neue Montreal', -apple-system, sans-serif" }}
            >
              <span className="text-xs sm:text-sm font-mono text-[#999D9E] group-hover:text-[#455CE9] transition-colors">
                {link.number}
              </span>
              <span className="relative overflow-hidden">
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-3">
                  {link.title}
                </span>
              </span>
              {/* Dennis animated magnetic dot */}
              <span className="w-2 h-2 rounded-full bg-[#455CE9] opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 self-center" />
            </button>
          </motion.div>
        ))}
      </nav>

      {/* Footer: Socials & Résumé */}
      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-white/50 relative z-10">
        <div className="flex items-center gap-4">
          <a
            href="https://linkedin.com/in/umang-saija-694589201"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={12} />
          </a>
          <a
            href="mailto:saijaumang9@gmail.com"
            className="hover:text-white transition-colors flex items-center gap-1"
          >
            <span>Email</span>
            <ArrowUpRight size={12} />
          </a>
        </div>

        <a
          href="/resume.pdf"
          download="Umang-Saija-Resume.pdf"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#455CE9] hover:bg-[#334BD3] text-white text-xs font-semibold shadow-md shadow-[#455CE9]/25 transition-all"
        >
          <FileDown size={14} />
          <span>Download CV</span>
        </a>
      </div>
    </motion.div>
  );
}
