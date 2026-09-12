import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Sparkles,
  CheckCircle,
  Cpu,
  Calendar,
  Building,
  UserCheck,
  AlertTriangle,
  GitBranch,
  Terminal,
  Activity,
  Workflow,
  Copy,
  Check,
  Plus,
  FileCode,
  Award,
} from 'lucide-react';
import { projects } from '../data/projectsData';

export default function DennisProjectDetail({ project, onBack, onSelectProject }) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [activeModeId, setActiveModeId] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveStepIndex(0);
    setActiveModeId(project?.appleShowcase?.modes?.[0]?.id || null);
    setCopiedCode(false);
  }, [project]);

  if (!project) return null;

  // Find next project in the list for bottom navigation
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const handleCopyCode = () => {
    if (project.codeSnippet?.code) {
      navigator.clipboard.writeText(project.codeSnippet.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const activeStep = project.architectureFlow?.steps?.[activeStepIndex];
  const currentMode =
    project.appleShowcase?.modes?.find((m) => m.id === activeModeId) ||
    project.appleShowcase?.modes?.[0];

  return (
    <div className="min-h-screen bg-[#121316] text-white selection:bg-[#455CE9] selection:text-white pt-24 sm:pt-32 pb-24 px-5 sm:px-12 md:px-20 relative overflow-hidden">
      {/* Ambient background glows tailored to project accent */}
      <div
        style={{ backgroundColor: project.accentColor || '#455CE9' }}
        className="absolute top-10 left-1/4 w-96 h-96 opacity-10 rounded-full blur-3xl pointer-events-none"
      />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top Back Navigation Bar */}
        <div className="flex items-center justify-between pb-8 border-b border-white/10 mb-10 sm:mb-14">
          <button
            onClick={onBack}
            className="group flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 hover:text-white transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Return to Portfolio</span>
          </button>

          <div className="flex items-center gap-3 text-xs font-mono text-[#999D9E]">
            <span>Case Study // {project.number}</span>
            <span>·</span>
            <span>{project.year} Release</span>
          </div>
        </div>

        {/* Project Title & Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#455CE9]/15 border border-[#455CE9]/30 text-xs font-mono text-[#455CE9] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{project.category}</span>
          </div>

          <h1
            style={{ fontFamily: "'Neue Montreal', -apple-system, sans-serif" }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.08] max-w-5xl"
          >
            {project.title}
          </h1>

          <p className="text-base sm:text-xl text-white/70 font-light leading-relaxed mt-6 max-w-3xl">
            {project.summary}
          </p>

          {/* Metadata Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-8 pt-8 border-t border-white/10 text-xs font-mono">
            <div>
              <span className="text-white/40 block mb-1 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5" /> Client
              </span>
              <span className="text-white font-medium">{project.client}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5" /> QA Role
              </span>
              <span className="text-white font-medium">{project.role}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Timeline
              </span>
              <span className="text-white font-medium">{project.year} Release</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1 flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5" /> Verification Status
              </span>
              <span className="text-emerald-400 font-medium">Production Verified</span>
            </div>
          </div>
        </motion.div>

        {/* Wide Full-Resolution Hero Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative rounded-3xl overflow-hidden border border-white/15 aspect-[16/9] sm:aspect-[21/9] bg-[#1C1D20] shadow-2xl mb-14 sm:mb-20"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/80 via-transparent to-transparent" />
        </motion.div>

        {/* 4 Core Impact Metrics Bento */}
        <div className="mb-14 sm:mb-20">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#999D9E] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF9933]" />
            <span>Verified Quality &amp; Business Metrics</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.metrics.map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-[#1C1D20]/90 border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="text-2xl sm:text-4xl font-light text-white font-mono tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-xs font-medium text-white/80 mt-2">
                    {metric.label}
                  </div>
                </div>
                {metric.detail && (
                  <div className="text-[11px] font-mono text-white/50 mt-3 pt-3 border-t border-white/5 leading-snug">
                    {metric.detail}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* APPLE KEYNOTE ARCHITECTURE SHOWCASE (Modeled on Apple iPhone Duo Showcase) */}
        {/* ========================================================================= */}
        {project.appleShowcase && currentMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[32px] sm:rounded-[40px] bg-[#141518]/95 border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.5)] p-6 sm:p-10 mb-14 sm:mb-20 overflow-hidden relative"
          >
            {/* Top Bar inside Showcase */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8 text-xs font-mono">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white font-medium">{project.appleShowcase.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 hidden sm:inline">
                  {project.appleShowcase.badge}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#455CE9]/20 border border-[#455CE9]/40 text-[#455CE9]">
                  Mode {project.appleShowcase.modes.findIndex((m) => m.id === currentMode.id) + 1} of{' '}
                  {project.appleShowcase.modes.length}
                </span>
              </div>
            </div>

            {/* Two-column layout: Left (+) pills & editorial card vs Right dynamic visual */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2.5">
                  <span className="text-[11px] font-mono text-white/40 uppercase tracking-wider block mb-2">
                    Select Architecture Mode:
                  </span>
                  {project.appleShowcase.modes.map((mode) => {
                    const isSelected = mode.id === currentMode.id;
                    return (
                      <button
                        key={mode.id}
                        onClick={() => setActiveModeId(mode.id)}
                        className={`w-full text-left py-3 px-4 sm:px-5 rounded-full border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-white text-[#1C1D20] font-medium shadow-lg scale-[1.01] border-white'
                            : 'bg-white/[0.03] text-white/75 border-white/5 hover:bg-white/[0.08] hover:text-white hover:border-white/15'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                              isSelected
                                ? 'bg-[#1C1D20] text-white'
                                : 'bg-white/10 text-white/70 group-hover:bg-white/20'
                            }`}
                          >
                            {isSelected ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </div>
                          <span className="text-xs sm:text-sm tracking-tight">{mode.pillLabel}</span>
                        </div>
                        {isSelected && (
                          <span className="text-[10px] font-mono uppercase bg-[#1C1D20]/10 text-[#1C1D20] px-2 py-0.5 rounded-full font-semibold">
                            Active
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Apple-Style Editorial Callout Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMode.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 sm:p-7 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-xl space-y-4"
                  >
                    <span className="text-xs font-mono text-emerald-400 font-semibold block">
                      Architectural Capability Spotlight
                    </span>
                    <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed">
                      {currentMode.editorial}
                    </p>
                    <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-[10px] font-mono">
                      {currentMode.specs.map((spec, sIdx) => (
                        <div key={sIdx}>
                          <span className="text-white/40 block">{spec.label}</span>
                          <span className="text-white font-medium">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Column: Dynamic Architectural Visual */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMode.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.35 }}
                    className="relative rounded-3xl overflow-hidden border border-white/15 aspect-[16/10] bg-[#0A0B0D] shadow-2xl flex flex-col justify-between p-6 sm:p-8 min-h-[380px]"
                  >
                    {/* Visual Image Backdrop with Dark Film */}
                    <div className="absolute inset-0 pointer-events-none">
                      <img
                        src={currentMode.image}
                        alt={currentMode.headline}
                        className="w-full h-full object-cover object-center opacity-35 filter brightness-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/60 to-transparent" />
                    </div>

                    {/* Top Bar of Visual Card */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-black/60 border border-white/15 text-white/80 backdrop-blur-md">
                        Mode // {currentMode.pillLabel}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        <span className="text-xs font-mono text-emerald-400">Verified Safe</span>
                      </div>
                    </div>

                    {/* Bottom Content with Headline, Specs and QA Assertion */}
                    <div className="relative z-10 space-y-3 mt-auto pt-8">
                      <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight">
                        {currentMode.headline}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {currentMode.specs.map((spec, sIdx) => (
                          <div
                            key={sIdx}
                            className="px-3 py-1 rounded-xl bg-black/70 border border-white/10 text-xs font-mono text-white/90 backdrop-blur-md"
                          >
                            <span className="text-white/40 mr-1.5">{spec.label}:</span>
                            <span className="text-emerald-400 font-medium">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2">
                        <span className="text-[10px] font-mono text-sky-400 block mb-1">
                          Active QA Assertion:
                        </span>
                        <pre className="text-xs font-mono text-white/85 bg-black/80 p-2.5 rounded-xl border border-white/10 overflow-x-auto select-all">
                          <code>{currentMode.qaAssertion}</code>
                        </pre>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}

        {/* UNIQUE ELEMENT 1: Interactive Architecture & Verification Pipeline */}
        {project.architectureFlow && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 rounded-3xl bg-[#1C1D20]/90 border border-white/10 mb-14 sm:mb-20 relative overflow-hidden"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">
                  <Workflow className="w-4 h-4" />
                  <span>Interactive Architecture &amp; Verification Pipeline</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-light text-white">
                  {project.architectureFlow.title}
                </h3>
              </div>
              <span className="text-xs font-mono text-white/50 self-start md:self-auto bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                Click any step to inspect QA assertion
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white/60 font-mono mb-8 max-w-2xl">
              {project.architectureFlow.description}
            </p>

            {/* Interactive Steps Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 mb-8">
              {project.architectureFlow.steps.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isActive
                        ? 'bg-[#455CE9]/20 border-[#455CE9] shadow-lg shadow-[#455CE9]/15'
                        : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-md ${
                          isActive
                            ? 'bg-[#455CE9] text-white'
                            : 'bg-white/10 text-white/60'
                        }`}
                      >
                        Step {step.number}
                      </span>
                      {isActive && (
                        <div className="w-2 h-2 rounded-full bg-[#455CE9] animate-ping" />
                      )}
                    </div>
                    <span className="text-xs font-medium text-white/90 leading-tight">
                      {step.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Telemetry & QA Inspection Box */}
            {activeStep && (
              <motion.div
                key={activeStepIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-7 rounded-2xl bg-black/40 border border-white/10 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-[#FF9933] uppercase">
                      Subsystem:
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {activeStep.subsystem}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-white/40">Target SLA:</span>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-md border border-emerald-400/20">
                      {activeStep.sla}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-mono text-white/40 block mb-1.5">
                    Automated QA Gate &amp; Check:
                  </span>
                  <p className="text-sm text-white/85 font-light leading-relaxed">
                    {activeStep.qaCheck}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5">
                  <span className="text-[11px] font-mono text-sky-400 block mb-1.5">
                    Live Assertion Logic:
                  </span>
                  <pre className="text-xs font-mono text-white/90 bg-black/60 p-3.5 rounded-xl border border-white/10 overflow-x-auto select-all">
                    <code>{activeStep.assertion}</code>
                  </pre>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Deep Architecture: The Challenge vs The Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-14 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-[#1C1D20]/90 border border-white/10 relative overflow-hidden"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-[#FF9933] uppercase tracking-widest mb-5">
              <ShieldCheck className="w-4 h-4" />
              <span>The Quality Challenge</span>
            </div>
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed">
              {project.challenge}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-[#1C1D20]/90 border border-white/10 relative overflow-hidden"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-5">
              <Layers className="w-4 h-4" />
              <span>Architectural QA Solution</span>
            </div>
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed">
              {project.solution}
            </p>
          </motion.div>
        </div>

        {/* UNIQUE QA SECTION: Critical Defects Caught & Prevented Before Production */}
        {project.criticalBugsPrevented && project.criticalBugsPrevented.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 rounded-3xl bg-[#1C1D20]/90 border border-white/10 mb-14 sm:mb-20 relative overflow-hidden"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FF9933] mb-3">
              <AlertTriangle className="w-4 h-4" />
              <span>Defect Prevention Leadership: Critical Bugs Caught Pre-Production</span>
            </div>
            <p className="text-xs sm:text-sm text-white/50 font-mono mb-8 max-w-2xl">
              High-impact defects uncovered during automated stress tests, integration runs, and boundary matrix analysis that saved significant revenue and preserved client trust.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.criticalBugsPrevented.map((bug, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FF9933]/15 text-[#FF9933] text-[10px] font-mono mb-3">
                      {bug.impact}
                    </div>
                    <h4 className="text-sm sm:text-base font-medium text-white mb-2 leading-snug">
                      {bug.title}
                    </h4>
                    <p className="text-xs text-white/65 font-light leading-relaxed">
                      {bug.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* UNIQUE ELEMENT 2: Bespoke QA Verification Matrix */}
        {project.qaVerificationMatrix && project.qaVerificationMatrix.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 rounded-3xl bg-[#1C1D20]/90 border border-white/10 mb-14 sm:mb-20 relative overflow-hidden"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              <Activity className="w-4 h-4" />
              <span>Bespoke QA Verification Matrix</span>
            </div>
            <p className="text-xs sm:text-sm text-white/50 font-mono mb-8 max-w-2xl">
              Subsystem risk vectors and automated quality barriers engineered to ensure production resilience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.qaVerificationMatrix.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono text-white/50 uppercase">
                        Subsystem Boundary:
                      </span>
                      <span className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded-full border border-emerald-400/20">
                        Verified Safe
                      </span>
                    </div>
                    <h4 className="text-base font-medium text-white mb-3 leading-snug">
                      {item.boundary}
                    </h4>

                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="font-mono text-amber-400/80 block mb-1">
                          Risk Vector &amp; Edge Case:
                        </span>
                        <p className="text-white/70 font-light leading-relaxed">
                          {item.risk}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-white/5">
                        <span className="font-mono text-sky-400/80 block mb-1">
                          Automated QA Strategy:
                        </span>
                        <p className="text-white/70 font-light leading-relaxed">
                          {item.strategy}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <span className="text-[11px] font-mono text-emerald-400 block mb-1">
                      Validated Outcome:
                    </span>
                    <p className="text-xs text-white/90 font-medium leading-relaxed">
                      {item.result}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* UNIQUE ELEMENT 3: Interactive QA Automation Code & Terminal Inspector */}
        {project.codeSnippet && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 rounded-3xl bg-[#1C1D20]/90 border border-white/10 mb-14 sm:mb-20 relative overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#455CE9] mb-2">
                  <FileCode className="w-4 h-4" />
                  <span>Automated Test Script Artifact</span>
                </div>
                <h3 className="text-lg sm:text-xl font-light text-white">
                  {project.codeSnippet.filename}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-white/50 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  {project.codeSnippet.language}
                </span>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono text-white/90 transition-all cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-white/60" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs text-white/60 font-mono mb-4">
              // {project.codeSnippet.comment}
            </p>

            {/* Terminal Window */}
            <div className="rounded-2xl bg-[#0E0F12] border border-white/10 overflow-hidden shadow-2xl">
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10 text-xs font-mono text-white/40">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 text-white/60">{project.codeSnippet.filename}</span>
                </div>
                <span>QA Automation Suite</span>
              </div>

              {/* Code Content */}
              <div className="p-5 overflow-x-auto font-mono text-xs leading-relaxed text-white/85 selection:bg-[#455CE9]/40">
                <pre>
                  <code>{project.codeSnippet.code}</code>
                </pre>
              </div>
            </div>
          </motion.div>
        )}

        {/* UNIQUE QA SECTION: QA Architecture & Test Lifecycle Phases */}
        {project.testPhases && project.testPhases.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 rounded-3xl bg-[#1C1D20]/90 border border-white/10 mb-14 sm:mb-20"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400 mb-3">
              <Terminal className="w-4 h-4" />
              <span>Test Strategy &amp; Execution Lifecycle</span>
            </div>

            {project.qaArchitecture && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 pt-2">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-[10px] font-mono text-white/40 block mb-1">Methodology</span>
                  <span className="text-xs text-white font-medium">{project.qaArchitecture.methodology}</span>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-[10px] font-mono text-white/40 block mb-1">Automation Framework</span>
                  <span className="text-xs text-white font-medium">{project.qaArchitecture.automationStack}</span>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-[10px] font-mono text-white/40 block mb-1">Coverage Scope</span>
                  <span className="text-xs text-emerald-400 font-medium">{project.qaArchitecture.testCoverage}</span>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {project.testPhases.map((phase, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6 p-4 rounded-2xl bg-white/[0.02] border border-white/5"
                >
                  <span className="text-xs font-mono text-sky-400 font-semibold shrink-0 sm:w-64">
                    {phase.phase}
                  </span>
                  <span className="text-xs sm:text-sm text-white/80 font-light leading-relaxed">
                    {phase.focus}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* UNIQUE ELEMENT 4: Official QA Lead Quality Gate & Go-Live Certificate */}
        {project.qualityGate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#1C1D20] to-[#141518] border border-white/15 mb-14 sm:mb-20 shadow-2xl relative overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-white/50 block">
                    Enterprise Quality Gate Sign-Off
                  </span>
                  <h4 className="text-lg font-medium text-white">
                    {project.qualityGate.status}
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-emerald-400 font-semibold">
                  Signed Off by Umang Saija ({project.qualityGate.signOffRole})
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-mono text-white/40 block mb-1">
                  Regression Pass Rate
                </span>
                <span className="text-xl font-mono text-emerald-400 font-medium">
                  {project.qualityGate.passRate}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-mono text-white/40 block mb-1">
                  Severity-1 Defects
                </span>
                <span className="text-xl font-mono text-white font-medium">
                  {project.qualityGate.sev1Bugs}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-mono text-white/40 block mb-1">
                  Severity-2 Defects
                </span>
                <span className="text-xl font-mono text-white font-medium">
                  {project.qualityGate.sev2Bugs}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-mono text-white/40 block mb-1">
                  Automated Tests Run
                </span>
                <span className="text-xl font-mono text-sky-400 font-medium">
                  {project.qualityGate.automatedTests}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
              <span className="text-white/50">Performance &amp; Concurrency Benchmark:</span>
              <span className="text-white/90">{project.qualityGate.performanceBenchmark}</span>
            </div>
          </motion.div>
        )}

        {/* Engineering Deliverables & Verified Test Suites */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 sm:p-10 rounded-3xl bg-[#1C1D20]/90 border border-white/10 mb-14 sm:mb-20"
        >
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#455CE9] mb-6">
            <Cpu className="w-4 h-4" />
            <span>Key Deliverables &amp; Verified QA Automation Artifacts</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5"
              >
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-sm text-white/85 font-light leading-snug">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Technology Stack Tags */}
        <div className="pb-14 border-b border-white/10 mb-14">
          <span className="text-xs font-mono text-white/40 block mb-3">
            Technology &amp; Cloud Stack:
          </span>
          <div className="flex flex-wrap gap-2.5">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Next Project Teaser Bar */}
        <div className="rounded-3xl p-8 sm:p-12 bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#999D9E] block mb-2">
              Next Engagement // {nextProject.number}
            </span>
            <h3 className="text-2xl sm:text-3xl font-light text-white">
              {nextProject.title}
            </h3>
          </div>

          <button
            onClick={() => onSelectProject(nextProject)}
            className="group flex items-center gap-3 px-6 py-3 rounded-full bg-[#455CE9] hover:bg-[#334BD3] text-white font-medium text-sm transition-all cursor-pointer shrink-0"
          >
            <span>View Next Case Study</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
