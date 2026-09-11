import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileDown, Menu, X } from 'lucide-react';

export default function DennisNavbar() {
  const [navActive, setNavActive] = useState(false);
  const [activeSection, setActiveSection] = useState('work');

  const navItems = [
    { label: 'Work', href: '#work' },
    { label: 'Journey', href: '#journey' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Credentials', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['work', 'journey', 'skills', 'about', 'certifications', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Persistent Sticky Navigation Bar (Seamless transparent over hero, frosted glass on scroll) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-6 sm:px-12 py-4 sm:py-5 flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? 'bg-[#121316]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Left: Code by Umang (Dennis Snellenberg format) */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-2 text-white text-base sm:text-lg font-normal tracking-tight text-left cursor-pointer"
        >
          <span>©</span>
          <div className="overflow-hidden h-6 flex flex-col justify-start">
            <span className="group-hover:-translate-y-6 transition-transform duration-300">
              Code by Umang
            </span>
            <span className="text-white/70 group-hover:-translate-y-6 transition-transform duration-300">
              Umang Saija
            </span>
          </div>
        </a>

        {/* Right: Work, Journey, Skills, About, Contact + Optional actions */}
        <div className="flex items-center gap-8 sm:gap-10">
          <nav className="hidden md:flex items-center gap-6 sm:gap-8 text-sm sm:text-base font-normal text-white">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white/70 transition-colors"
            >
              Work
            </a>
            <a
              href="#journey"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white/70 transition-colors"
            >
              Journey
            </a>
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white/70 transition-colors"
            >
              Skills
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white/70 transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white/70 transition-colors"
            >
              Contact
            </a>
          </nav>

          {isScrolled && (
            <a
              href="/resume.pdf"
              download="Umang-Saija-Resume.pdf"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#455CE9] hover:bg-[#334BD3] text-white text-xs font-mono font-medium shadow-md shadow-[#455CE9]/25 transition-all"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Résumé</span>
            </a>
          )}

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setNavActive(!navActive)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-white md:hidden hover:bg-white/10 transition-colors"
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
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setNavActive(false)}
              className="fixed inset-0 bg-black z-40"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 260 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[380px] bg-[#121316] z-50 p-10 flex flex-col justify-between text-white shadow-2xl border-l border-white/10"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#999D9E]">
                    Navigation
                  </span>
                  <button
                    onClick={() => setNavActive(false)}
                    className="p-1.5 rounded-full bg-white/5 text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <ul className="mt-10 space-y-6">
                  {navItems.map((item, idx) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => setNavActive(false)}
                        className="text-3xl font-light tracking-tight hover:text-[#455CE9] transition-colors flex items-center gap-4"
                      >
                        <span className="text-xs font-mono text-[#999D9E]">0{idx + 1}</span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-white/10">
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
