import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { certifications } from '../data/certificationsData';
import { Award, CheckCircle, ShieldCheck, X, ExternalLink } from 'lucide-react';

function HolographicCertCard({ cert, onInspect }) {
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 350, damping: 22 });
  const mouseYSpring = useSpring(y, { stiffness: 350, damping: 22 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 0.55 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onInspect(cert)}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="group relative rounded-3xl bg-[#1C1D20] border border-white/10 hover:border-[#455CE9]/60 p-7 flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(69,92,233,0.25)] perspective-[1000px] overflow-hidden hover:-translate-y-1.5"
    >
      {/* Specular Holographic Glare that tracks cursor */}
      <motion.div
        style={{
          left: glareX,
          top: glareY,
        }}
        className="absolute w-40 h-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-white/10 via-[#455CE9]/20 to-transparent blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative z-10">
        {/* Badge Icon & Date */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-16 h-16 rounded-2xl bg-[#141517] p-2.5 border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-300">
            <img
              src={cert.badge}
              alt={cert.title}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#999D9E]">
              {cert.date}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#455CE9]/15 text-[#455CE9] border border-[#455CE9]/30">
              <CheckCircle className="w-3 h-3" />
              {cert.status}
            </span>
          </div>
        </div>

        {/* Title & Issuer */}
        <h4 className="text-lg sm:text-xl font-normal text-white group-hover:text-[#455CE9] transition-colors leading-snug">
          {cert.title}
        </h4>
        <div className="text-xs font-mono text-[#999D9E] mt-1.5 mb-3">
          Issuer: {cert.issuer}
        </div>

        <p className="text-xs text-white/70 leading-relaxed font-light">
          {cert.description}
        </p>
      </div>

      {/* Card Footer Tag */}
      <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#999D9E]">
        <span>{cert.category}</span>
        <span className="text-white/60 group-hover:text-[#455CE9] group-hover:translate-x-1 transition-all flex items-center gap-1">
          Inspect ↗
        </span>
      </div>
    </motion.div>
  );
}

export default function DennisCertifications() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [inspectedCert, setInspectedCert] = useState(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const categories = ['All', 'Salesforce', 'AI & Anthropic', 'Quality Engineering', 'E-Commerce'];

  const filteredCerts =
    activeCategory === 'All'
      ? certifications
      : certifications.filter((c) => c.category === activeCategory);

  const displayedCerts =
    activeCategory === 'All' && !showAllMobile
      ? filteredCerts
      : filteredCerts;

  return (
    <section
      id="certifications"
      className="relative bg-[#141517] text-white py-14 sm:py-32 px-4 sm:px-12 md:px-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-16 gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#455CE9] uppercase tracking-widest mb-2">
              <Award className="w-4 h-4" />
              <span>Credentials // 11 Certifications + Ecosystem Honor</span>
            </div>
            <h3 className="text-2xl sm:text-5xl font-normal tracking-tight text-white">
              Enterprise Credentials Vault
            </h3>
          </div>

          {/* Category Filter Pills (Horizontal scroll on mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAllMobile(true);
                }}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-mono transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#455CE9] text-white shadow-lg shadow-[#455CE9]/30'
                    : 'bg-white/5 text-[#999D9E] hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Holographic Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {displayedCerts.map((cert, idx) => {
            // On small mobile screens, if activeCategory is All and !showAllMobile, hide beyond index 3
            const isHiddenOnMobile = activeCategory === 'All' && !showAllMobile && idx >= 4;
            return (
              <div key={cert.id} className={isHiddenOnMobile ? 'hidden sm:block' : 'block'}>
                <HolographicCertCard
                  cert={cert}
                  onInspect={(c) => setInspectedCert(c)}
                />
              </div>
            );
          })}
        </div>

        {/* Mobile View All Toggle Button */}
        {activeCategory === 'All' && !showAllMobile && (
          <div className="mt-8 flex sm:hidden justify-center">
            <button
              onClick={() => setShowAllMobile(true)}
              className="px-6 py-3 rounded-full bg-[#1C1D20] text-white border border-white/20 text-xs font-mono font-medium hover:bg-[#455CE9] hover:border-[#455CE9] transition-all shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <span>View All 11 Verified Credentials</span>
              <span className="text-white/60">↓</span>
            </button>
          </div>
        )}
      </div>

      {/* Certificate Inspection Modal Popup */}
      <AnimatePresence>
        {inspectedCert && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="relative w-full max-w-lg bg-[#1C1D20] border border-white/15 rounded-3xl p-8 text-white shadow-2xl"
            >
              <button
                onClick={() => setInspectedCert(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-2xl bg-[#141517] p-3 border border-white/10 flex items-center justify-center">
                  <img
                    src={inspectedCert.badge}
                    alt={inspectedCert.title}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#455CE9] block">
                    {inspectedCert.issuer} Verified
                  </span>
                  <h3 className="text-xl font-normal text-white">
                    {inspectedCert.title}
                  </h3>
                  <span className="text-xs font-mono text-[#999D9E]">
                    Earned: {inspectedCert.date}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#141517] border border-white/5 text-sm text-white/80 leading-relaxed mb-6">
                {inspectedCert.description}
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#999D9E] pt-4 border-t border-white/10">
                <span>Verification ID: VERIFIED-QA-{inspectedCert.id.toUpperCase()}</span>
                <span className="text-[#455CE9]">Active &amp; In Good Standing ✓</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
