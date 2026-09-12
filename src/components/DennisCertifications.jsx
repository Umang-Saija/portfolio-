import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { certifications } from '../data/certificationsData';
import {
  Award,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  CheckCircle2,
} from 'lucide-react';

const DURATION = 5000; // 5.0 seconds per tile auto-scroll

export default function DennisCertifications() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedCert, setSelectedCert] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [animKey, setAnimKey] = useState(0);

  // Responsive cards per tile: 3 on desktop, 2 on tablet, 1 on mobile
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 1024) {
        setCardsPerPage(3);
      } else if (width >= 640) {
        setCardsPerPage(2);
      } else {
        setCardsPerPage(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = Math.max(1, Math.ceil(certifications.length / cardsPerPage));

  // Keep currentPage within bounds when screen size changes
  useEffect(() => {
    if (currentPage >= totalPages) {
      setCurrentPage(0);
      setAnimKey((k) => k + 1);
    }
  }, [totalPages, currentPage]);

  const goToPage = (pageIndex) => {
    setDirection(pageIndex > currentPage ? 1 : -1);
    setAnimKey((k) => k + 1);
    setCurrentPage(pageIndex);
  };

  const handlePrev = () => {
    setDirection(-1);
    setAnimKey((k) => k + 1);
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setAnimKey((k) => k + 1);
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  // Slice certifications for current page
  const startIndex = currentPage * cardsPerPage;
  const currentCards = certifications.slice(startIndex, startIndex + cardsPerPage);

  // Animation variants for smooth tile page transition
  const pageVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -50 : 50,
      opacity: 0,
    }),
  };

  const isPaused = !isPlaying || isHovered || Boolean(selectedCert);

  return (
    <section
      id="certifications"
      className="relative bg-[#0A0B0E] text-white py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-16 overflow-hidden select-none"
    >
      {/* Inline Keyframes for Apple Filling Progress Bar */}
      <style>{`
        @keyframes appleBarProgress {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
      `}</style>

      {/* Subtle Ambient Studio Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_rgba(10,11,14,0.98)_60%,_#0A0B0E_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[280px] bg-sky-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Apple-Style Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-white/10 mb-8 sm:mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1.5">
              <Award className="w-4 h-4" />
              <span>Verified Industry Credentials // 01 to 12</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight">
              Why enterprise quality demands certified precision.
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-white/50 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>12 Globally Accredited Credentials</span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* APPLE-STYLE FROSTED GLASS PAGINATED TILES (Zero Cutouts, Perfect Fit)     */}
        {/* ========================================================================= */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative min-h-[400px] sm:min-h-[420px] flex items-center"
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentPage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, { offset }) => {
                if (offset.x < -40) handleNext();
                else if (offset.x > 40) handlePrev();
              }}
              className={`w-full grid gap-5 sm:gap-6 ${
                cardsPerPage === 3
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : cardsPerPage === 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1'
              }`}
            >
              {currentCards.map((cert) => (
                <div
                  key={cert.id}
                  className="h-[380px] sm:h-[400px] rounded-[28px] p-6 sm:p-7 flex flex-col justify-between relative group transition-all duration-300 bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] backdrop-blur-2xl border border-white/10 hover:border-white/25 shadow-[0_15px_45px_rgba(0,0,0,0.65)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
                >
                  {/* Top Subtle Specular Highlight Line */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

                  {/* Card Top Information - Real, Official Certificate Name */}
                  <div>
                    <span className="text-[11px] font-medium text-white/60 block mb-1.5 font-mono uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight leading-snug line-clamp-2">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-white/65 font-light mt-2 line-clamp-2 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  {/* Card Center: Floating Badge Graphic with Clean Glass Platform */}
                  <div className="my-auto flex items-center justify-center relative py-2">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[#0D0E12]/85 p-3.5 border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center justify-center relative transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={cert.badge}
                        alt={cert.title}
                        className="max-w-full max-h-full object-contain filter drop-shadow-[0_6px_14px_rgba(0,0,0,0.8)]"
                        loading="lazy"
                      />

                      {/* Verified Pill */}
                      <div className="absolute -bottom-2 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-[8px] font-mono text-emerald-400 font-semibold uppercase tracking-wider backdrop-blur-md">
                        {cert.status}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom: Date & Circular Plus Button */}
                  <div className="flex items-center justify-between pt-3.5 border-t border-white/10">
                    <div className="text-[11px] font-mono text-white/40">
                      <span>{cert.date}</span>
                    </div>

                    {/* Circular Plus Button (Apple Design Reference) */}
                    <button
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`View full details for ${cert.title}`}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all duration-300 border border-white/15 cursor-pointer shadow-md group-hover:scale-110 active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM NAVIGATION: APPLE FILLING PROGRESS PILL & BOTTOM-RIGHT ARROWS       */}
        {/* ========================================================================= */}
        <div className="mt-8 flex items-center justify-between relative flex-wrap gap-4">
          {/* Left: Tile Counter */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-white/40 w-36">
            <span className="text-white/70 font-medium">Tile {String(currentPage + 1).padStart(2, '0')}</span>
            <span>/</span>
            <span>{String(totalPages).padStart(2, '0')}</span>
          </div>

          {/* Center: Apple Pagination Pill with LIVE FILLING PROGRESS BAR + Play/Pause Button */}
          <div className="mx-auto flex items-center gap-3">
            {/* Apple Progress Pill Container */}
            <div className="h-10 px-4 rounded-full bg-white/[0.06] backdrop-blur-xl border border-white/10 flex items-center gap-2.5 shadow-inner">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const isCurrent = idx === currentPage;

                if (isCurrent) {
                  return (
                    <button
                      key={idx}
                      onClick={() => goToPage(idx)}
                      className="w-9 h-2 rounded-full bg-white/25 relative overflow-hidden transition-all duration-300 cursor-pointer"
                      aria-label={`Current tile ${idx + 1}`}
                    >
                      {/* Real-time filling progress indicator: tile stays until this bar fills, then auto-scrolls */}
                      <div
                        key={`bar-${currentPage}-${animKey}`}
                        className="h-full bg-white rounded-full origin-left"
                        style={{
                          animationName: 'appleBarProgress',
                          animationDuration: `${DURATION}ms`,
                          animationTimingFunction: 'linear',
                          animationFillMode: 'forwards',
                          animationPlayState: isPaused ? 'paused' : 'running',
                        }}
                        onAnimationEnd={() => {
                          // Exactly when the bar reaches 100%, advance to the next tile!
                          handleNext();
                        }}
                      />
                    </button>
                  );
                }

                return (
                  <button
                    key={idx}
                    onClick={() => goToPage(idx)}
                    className="w-2 h-2 rounded-full bg-white/35 hover:bg-white/70 transition-all cursor-pointer"
                    aria-label={`Go to tile ${idx + 1}`}
                  />
                );
              })}
            </div>

            {/* Circular Play / Pause Toggle Button */}
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? 'Stop auto-scrolling' : 'Start auto-scrolling'}
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white text-white hover:text-black flex items-center justify-center transition-all duration-300 cursor-pointer border border-white/10 shadow-md active:scale-95"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              )}
            </button>
          </div>

          {/* Right: Bottom-Right Circular Scroll Arrows */}
          <div className="flex items-center gap-2.5 sm:w-36 justify-end">
            <button
              onClick={handlePrev}
              aria-label="Previous tile"
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white text-white hover:text-black flex items-center justify-center transition-all duration-300 cursor-pointer border border-white/10 shadow-md active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2]" />
            </button>

            <button
              onClick={handleNext}
              aria-label="Next tile"
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white text-white hover:text-black flex items-center justify-center transition-all duration-300 cursor-pointer border border-white/10 shadow-md active:scale-95"
            >
              <ChevronRight className="w-5 h-5 stroke-[2]" />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* APPLE-STYLE FROSTED GLASS POPUP MODAL (Image 2 Reference)                 */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-2xl">
            {/* Backdrop click to dismiss */}
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={() => setSelectedCert(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative w-full max-w-xl bg-[#16181F]/95 backdrop-blur-3xl border border-white/15 rounded-[32px] p-7 sm:p-10 text-white shadow-[0_30px_100px_rgba(0,0,0,0.9)] overflow-hidden z-10"
            >
              {/* Circular Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer border border-white/10 shadow-sm"
                aria-label="Close details"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>

              {/* Modal Category Tag */}
              <span className="text-xs font-mono text-sky-400 font-bold uppercase tracking-wider block mb-1.5">
                {selectedCert.issuer} • {selectedCert.category}
              </span>

              {/* Modal Official Certificate Name */}
              <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-tight pr-8">
                {selectedCert.title}
              </h3>

              {/* Sub-header: Official Credential Status & Date */}
              <div className="flex items-center gap-2 text-xs font-mono text-white/50 mt-2 mb-5">
                <span className="text-emerald-400 font-medium">{selectedCert.status} Credential</span>
                <span>•</span>
                <span>Earned {selectedCert.date}</span>
              </div>

              {/* In-Depth Certificate Details & Syllabus Breakdown */}
              <div className="space-y-3.5 text-xs sm:text-sm text-white/75 font-light leading-relaxed">
                {selectedCert.details ? (
                  selectedCert.details.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))
                ) : (
                  <p>{selectedCert.description}</p>
                )}
              </div>

              {/* "Learn more >" Direct Link to Official Open Source / Vendor Article */}
              <div className="mt-6">
                <a
                  href={selectedCert.learnMoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 font-medium text-sm transition-colors cursor-pointer group"
                >
                  <span>Learn more</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Disclaimer / Status Note */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/40">
                <span>Official verification credential recorded on issuer registry</span>
                <span className="text-emerald-400 font-semibold shrink-0 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Validated
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
