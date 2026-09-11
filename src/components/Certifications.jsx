import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { certifications } from '../data/certificationsData';
import { Award, CheckCircle, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Salesforce', 'AI & Anthropic', 'Quality Engineering', 'E-Commerce'];

  const filteredCerts =
    activeCategory === 'All'
      ? certifications
      : certifications.filter((c) => c.category === activeCategory);

  return (
    <section id="certifications" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">
            <Award className="w-4 h-4" />
            <span>Credentials // 11 Certifications + Ecosystem Honor</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            Certified across the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400">
              Enterprise Stack.
            </span>
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-dark-800/80 text-zinc-400 hover:text-white hover:bg-dark-700/80 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Holographic Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredCerts.map((cert) => (
            <motion.div
              layout
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="holographic-sheen group relative rounded-3xl bg-gradient-to-b from-dark-850 to-dark-900 border border-white/10 hover:border-blue-500/40 p-6 flex flex-col justify-between shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div>
                {/* Badge Icon & Date Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-dark-950 p-2 border border-white/10 flex items-center justify-center overflow-hidden shadow-inner group-hover:scale-105 transition-transform">
                    <img
                      src={cert.badge}
                      alt={cert.title}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-zinc-500">
                      {cert.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      <CheckCircle className="w-3 h-3" />
                      {cert.status}
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-base sm:text-lg font-display font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                  {cert.title}
                </h3>
                <div className="text-xs font-mono text-zinc-500 mt-1 mb-3">
                  Issuer: {cert.issuer}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                  {cert.description}
                </p>
              </div>

              {/* Card Footer Tag */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>{cert.category}</span>
                <span className="text-zinc-400 group-hover:text-blue-400 transition-colors">
                  Credential Valid ✓
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
