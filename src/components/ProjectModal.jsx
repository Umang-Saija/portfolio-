import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle, ArrowUpRight, ShieldCheck, Layers, Sparkles } from 'lucide-react';

export default function ProjectModal({ project, onClose, onOpenDedicatedPage }) {
  useEffect(() => {
    // ONLY lock scrolling when a project modal is actively open!
    if (!project) return;

    // 1. Pause Lenis background smooth scrolling
    if (typeof window !== 'undefined' && window.__lenis) {
      window.__lenis.stop();
    }

    // 2. Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      // 3. Resume Lenis smooth scrolling when modal closes
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.start();
      }
      document.body.style.overflow = originalOverflow || '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      data-lenis-prevent="true"
      data-lenis-prevent-wheel="true"
      data-lenis-prevent-touch="true"
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 md:p-10 select-none"
    >
      {/* Backdrop with Fluid Blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-2xl"
      />

      {/* Editorial Case Study Modal Window with Apple Keynote Spring Physics */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 35, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.94, y: 25, filter: 'blur(8px)' }}
        transition={{ type: 'spring', damping: 30, stiffness: 340 }}
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-5xl h-[90vh] max-h-[90vh] bg-[#1C1D20] text-white border border-white/15 rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-[0_35px_100px_rgba(0,0,0,0.9)] flex flex-col select-text"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 sm:py-6 border-b border-white/10 bg-[#141517]/90 backdrop-blur-md shrink-0 select-none">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-white/10 text-white border border-white/10 shrink-0">
              Case Study // {project.number}
            </span>
            <span className="text-xs font-mono text-[#999D9E] hidden sm:inline truncate">
              {project.category} · Enterprise Quality Engineering
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white text-[#999D9E] hover:text-[#1C1D20] transition-colors flex items-center justify-center border border-white/10 cursor-pointer shrink-0 ml-4"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Scrollable Editorial Content */}
        <div
          data-lenis-prevent="true"
          data-lenis-prevent-wheel="true"
          data-lenis-prevent-touch="true"
          onWheel={(e) => e.stopPropagation()}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-10 md:p-12 space-y-8 sm:space-y-10"
        >
          {/* Title Header */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#455CE9] uppercase tracking-widest mb-2.5 sm:mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Enterprise Architecture Showcase</span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-tight">
              {project.title}
            </h2>
            <p className="text-sm sm:text-lg text-[#999D9E] mt-3 font-light leading-relaxed max-w-3xl">
              {project.subtitle}
            </p>
          </div>

          {/* Hero Visual */}
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 aspect-video bg-[#141517] shadow-2xl">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1D20] via-transparent to-transparent opacity-60" />
          </div>

          {/* Impact Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {project.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-6 rounded-2xl bg-[#141517] border border-white/10"
              >
                <div className="text-xl sm:text-3xl font-normal text-white tracking-tight font-mono">
                  {metric.value}
                </div>
                <div className="text-[11px] sm:text-xs font-mono text-[#999D9E] mt-1.5 sm:mt-2">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#141517] border border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest mb-3 sm:mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>The Quality Challenge</span>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-white/80 font-light leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#141517] border border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-3 sm:mb-4">
                <Layers className="w-4 h-4" />
                <span>Architectural Solution</span>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-white/80 font-light leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Deliverables */}
          <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#141517] border border-white/10">
            <h3 className="text-base sm:text-lg font-normal text-white mb-5 sm:mb-6 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#455CE9]" />
              <span>Test Frameworks &amp; Engineering Deliverables</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {project.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-white/85 font-light"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="pt-5 sm:pt-6 border-t border-white/10 flex flex-wrap items-center gap-2 sm:gap-2.5">
            <span className="text-xs font-mono text-[#999D9E] mr-2">
              Stack &amp; Frameworks:
            </span>
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-white/90 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Bottom Action Bar */}
        <div className="px-6 sm:px-8 py-4 sm:py-5 border-t border-white/10 bg-[#141517]/90 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 select-none">
          <span className="text-xs font-mono text-[#999D9E] hidden sm:inline">
            Enterprise QA Case Study // Lead QA Architecture
          </span>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-white/15 text-xs font-mono text-white/80 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            >
              Close Preview
            </button>

            {onOpenDedicatedPage && (
              <button
                onClick={() => {
                  onClose();
                  onOpenDedicatedPage(project);
                }}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#455CE9] hover:bg-[#334BD3] text-white text-xs font-mono font-semibold shadow-lg shadow-[#455CE9]/30 transition-all cursor-pointer"
              >
                <span>Open Dedicated Page</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
