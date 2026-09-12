import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileDown, Menu, X, Clock, Sparkles } from 'lucide-react';
import MagneticElement from './MagneticElement';
import { usePageTransition } from './CurvedPageTransition';

export default function DennisNavbar() {
  const [navActive, setNavActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const { navigateWithTransition } = usePageTransition();

  const navItems = [
    { label: 'Work', href: 'work' },
    { label: 'Journey', href: 'journey' },
    { label: 'Skills', href: 'skills' },
    { label: 'About', href: 'about' },
    { label: 'Contact', href: 'contact' },
  ];

  // Live IST Time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const timer = setInterval(updateTime, 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 180);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id, label) => {
    setNavActive(false);
    navigateWithTransition(id, label);
  };

  return (
    <>
      {/* Top Navigation Bar: Smoothly slides up off-screen when scrolled, handing over to the floating circular hamburger */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-5 sm:px-12 py-3.5 sm:py-5 flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? '-translate-y-full opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100 bg-transparent'
        }`}
      >
        {/* Left: Code by Umang (Dennis Snellenberg format) */}
        <MagneticElement strength={0.25}>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('top', 'UMANG SAIJA');
            }}
            data-cursor
            className="group flex items-center gap-2 text-white text-base sm:text-lg font-normal tracking-tight text-left cursor-pointer select-none"
          >
            <span className="text-white/70">©</span>
            <div className="overflow-hidden h-6 flex flex-col justify-start">
              <span className="group-hover:-translate-y-6 transition-transform duration-300 font-medium">
                Code by Umang
              </span>
              <span className="text-white/70 group-hover:-translate-y-6 transition-transform duration-300">
                Umang Saija
              </span>
            </div>
          </a>
        </MagneticElement>

        {/* Right: Work, Journey, Skills, About, Contact + Actions */}
        <div className="flex items-center gap-6 sm:gap-10">
          <nav className="hidden md:flex items-center gap-6 sm:gap-8 text-sm sm:text-base font-normal text-white">
            {navItems.map((item) => (
              <MagneticElement key={item.label} strength={0.25}>
                <button
                  onClick={() => handleNavClick(item.href, item.label)}
                  data-cursor
                  className="hover:text-white/70 transition-colors cursor-pointer py-1 select-none"
                >
                  {item.label}
                </button>
              </MagneticElement>
            ))}
          </nav>

          <MagneticElement strength={0.3}>
            <a
              href="/resume.pdf"
              download="Umang-Saija-Resume.pdf"
              data-cursor
              data-cursor-text="PDF"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#455CE9] hover:bg-[#334BD3] text-white text-xs font-mono font-medium shadow-md shadow-[#455CE9]/25 transition-all cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Résumé</span>
              <span className="sm:hidden">CV</span>
            </a>
          </MagneticElement>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setNavActive(!navActive)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-white md:hidden hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {navActive ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-out Drawer */}
      <AnimatePresence>
        {navActive && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setNavActive(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 md:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[380px] bg-[#1C1D20] z-50 p-8 flex flex-col justify-between text-white shadow-2xl border-l border-white/10 md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-mono uppercase tracking-widest text-[#999D9E]">
                      Menu · {currentTime || 'IST'}
                    </span>
                  </div>
                  <button
                    onClick={() => setNavActive(false)}
                    className="p-2 rounded-full bg-white/5 text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <ul className="mt-8 space-y-4">
                  {navItems.map((item, idx) => (
                    <li key={item.label}>
                      <button
                        onClick={() => handleNavClick(item.href, item.label)}
                        className="text-2xl font-light tracking-tight hover:text-[#455CE9] transition-colors flex items-center gap-4 w-full text-left py-2"
                      >
                        <span className="text-xs font-mono text-[#999D9E]">0{idx + 1}</span>
                        <span>{item.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-3">
                <a
                  href="/resume.pdf"
                  download="Umang-Saija-Resume.pdf"
                  className="w-full py-3 rounded-xl bg-[#455CE9] text-white flex items-center justify-center gap-2 text-xs font-mono font-semibold"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download Résumé (PDF)</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
