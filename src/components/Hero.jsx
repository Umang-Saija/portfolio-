import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, Sparkles, Terminal, ChevronDown } from 'lucide-react';

export default function Hero() {
  const techPills = [
    { label: 'Salesforce B2B Commerce', color: 'border-blue-500/40 text-blue-300 bg-blue-500/10' },
    { label: 'Data Cloud & Snowflake BYOL', color: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10' },
    { label: 'Agentforce AI Specialization', color: 'border-purple-500/40 text-purple-300 bg-purple-500/10' },
    { label: 'Robot Framework Automation', color: 'border-amber-500/40 text-amber-300 bg-amber-500/10' },
    { label: 'Shopify Plus Headless', color: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10' },
    { label: 'ISTQB Certified Quality Lead', color: 'border-indigo-500/40 text-indigo-300 bg-indigo-500/10' },
  ];

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-indigo-600/10 blur-[120px] pointer-events-none rounded-full" />

      {/* Top Banner & Status */}
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-dark-900/80 border border-white/10 backdrop-blur-md mb-8 shadow-inner"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-xs font-mono text-zinc-300">
            Available for Enterprise Advisory & QA Leadership
          </span>
        </motion.div>

        {/* Main Kinetic Headline */}
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-extrabold tracking-tight text-white leading-[1.05]"
          >
            Engineering flawless releases for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300">
              global commerce.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg sm:text-2xl text-zinc-400 max-w-3xl font-light leading-relaxed"
          >
            Hi, I’m <span className="text-white font-medium">Umangkumar Saija</span> · Lead QA Engineer at{' '}
            <strong className="text-white font-semibold">Astound Digital</strong>. Specializing in Salesforce Commerce Cloud, 
            Data Cloud, Agentforce AI validation, and resilient multi-market automated pipelines.
          </motion.p>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm tracking-wide shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 flex items-center gap-2 transition-all duration-300"
            data-cursor="link"
          >
            <span>Explore Selected Work</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#qa-engine"
            className="px-6 py-3.5 rounded-full bg-dark-800/80 hover:bg-dark-700/80 text-zinc-200 hover:text-white font-semibold text-sm border border-white/10 hover:border-white/20 backdrop-blur-md flex items-center gap-2 transition-all duration-300"
            data-cursor="link"
          >
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>Try Interactive QA Simulator</span>
          </a>

          <a
            href="#contact"
            className="px-6 py-3.5 rounded-full text-zinc-400 hover:text-white font-medium text-sm transition-colors"
            data-cursor="link"
          >
            Get in touch →
          </a>
        </motion.div>

        {/* Draggable Interactive Skill Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-14"
        >
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-3 flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-blue-400" />
            <span>Interactive Core Domains (Drag &amp; Explore)</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {techPills.map((pill, idx) => (
              <motion.div
                key={idx}
                drag
                dragConstraints={{ left: -15, right: 15, top: -10, bottom: 10 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`cursor-grab active:cursor-grabbing px-4 py-2 rounded-full border text-xs font-mono font-medium backdrop-blur-md shadow-sm transition-shadow ${pill.color}`}
              >
                {pill.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Metric Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 mt-16 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6"
      >
        <div>
          <div className="text-3xl sm:text-4xl font-display font-bold text-white">5+ Years</div>
          <div className="text-xs font-mono text-zinc-400 mt-1">Enterprise QA Leadership</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-display font-bold text-blue-400">11</div>
          <div className="text-xs font-mono text-zinc-400 mt-1">Industry Certifications</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-display font-bold text-cyan-400">14</div>
          <div className="text-xs font-mono text-zinc-400 mt-1">Global Locales Launched</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-display font-bold text-emerald-400">0</div>
          <div className="text-xs font-mono text-zinc-400 mt-1">Critical Go-Live Defects</div>
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <div className="flex justify-center mt-6">
        <a
          href="#work"
          className="text-zinc-500 hover:text-zinc-300 transition-colors flex flex-col items-center gap-1"
          aria-label="Scroll to work"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
