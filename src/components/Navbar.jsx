import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileDown, Menu, X, Sparkles, Clock } from 'lucide-react';

export default function Navbar() {
  const [timeString, setTimeString] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setTimeString(`${new Intl.DateTimeFormat('en-GB', options).format(now)} IST`);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);

    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'QA Engine', href: '#qa-engine' },
    { name: 'Credentials', href: '#certifications' },
    { name: 'Experience', href: '#experience' },
    { name: 'Praise', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-5 transition-all duration-300 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Brand / Logo */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 group"
          data-cursor="link"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-[1px] shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300">
            <div className="w-full h-full bg-dark-950 rounded-[11px] flex items-center justify-center">
              <span className="font-display font-bold text-white text-base">US</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm tracking-tight text-white group-hover:text-blue-400 transition-colors">
              Umang Saija
            </span>
            <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Astound Digital
            </span>
          </div>
        </motion.a>

        {/* Floating Island Navigation (Desktop) */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`hidden md:flex items-center gap-1 px-4 py-2 rounded-full backdrop-blur-xl border transition-all duration-300 ${
            scrolled
              ? 'bg-dark-900/80 border-white/10 shadow-2xl shadow-black/60'
              : 'bg-dark-900/50 border-white/5'
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/5 transition-all duration-200"
              data-cursor="link"
            >
              {link.name}
            </a>
          ))}
        </motion.nav>

        {/* Right Status & Action */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          {/* Live IST Time */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-900/60 border border-white/5 text-[11px] font-mono text-zinc-400">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>{timeString}</span>
          </div>

          {/* Resume Download Pill */}
          <a
            href="/resume.pdf"
            download="Umang-Saija-Resume.pdf"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold tracking-wide shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all duration-200"
            data-cursor="link"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Résumé</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-dark-900/80 border border-white/10 text-zinc-300 hover:text-white md:hidden"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-3 mx-2 p-5 rounded-2xl bg-dark-900/95 border border-white/10 backdrop-blur-2xl shadow-2xl flex flex-col gap-3 pointer-events-auto"
          >
            <div className="text-xs font-mono text-zinc-400 pb-2 border-b border-white/5 flex items-center justify-between">
              <span>Ahmedabad, IN</span>
              <span className="text-blue-400">{timeString}</span>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-200 hover:text-white hover:bg-white/5"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download="Umang-Saija-Resume.pdf"
              className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold"
            >
              <FileDown className="w-4 h-4" />
              Download Résumé (PDF)
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
