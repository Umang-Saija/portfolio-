import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Briefcase, ShieldCheck, CheckCircle } from 'lucide-react';

const authenticMilestones = [
  {
    phase: 'Phase 01',
    period: '2018 — 2022',
    tag: 'EDUCATION',
    title: 'Bachelor of Technology',
    subtitle: 'Computer Engineering · Marwadi University, Rajkot',
    description:
      'Built the foundation in software engineering, computer science, and database systems - focusing on quality, testing methodologies, and SDLC throughout the curriculum.',
    highlights: [
      'Foundational software engineering, data structures, and database management systems.',
      'Mastered core SDLC, STLC, boundary value analysis, and equivalence partitioning.',
      'Hands-on coursework in relational database integrity testing and automated test principles.',
    ],
    metrics: { label: 'Specialization', value: 'Computer Engineering' },
    icon: GraduationCap,
    accent: 'text-amber-400 border-amber-500/30',
  },
  {
    phase: 'Phase 02',
    period: 'SEP 2022',
    tag: 'JOINED ASTOUND DIGITAL',
    title: 'Associate QA Engineer',
    subtitle: 'Astound Digital · Ahmedabad',
    description:
      'Onboarded into the global QA practice. Got hands-on with Salesforce Commerce Cloud and core test management tools (JIRA, Zephyr, Confluence) on live enterprise programs.',
    highlights: [
      'Onboarded into Astound Digital’s premier digital commerce engineering practice.',
      'Hands-on validation with Salesforce Commerce Cloud storefront functional and regression suites.',
      'Logged, prioritized, and tracked high-priority defects across live enterprise client programs.',
    ],
    metrics: { label: 'Platform', value: 'Salesforce Commerce' },
    icon: Briefcase,
    accent: 'text-blue-400 border-blue-500/30',
  },
  {
    phase: 'Phase 03',
    period: 'JUL 2025',
    tag: 'PROMOTED TO CONSULTANT QA',
    title: 'Consultant QA Engineer',
    subtitle: 'Astound Digital',
    description:
      'Promoted to Consultant QA in recognition of consistent delivery and leadership. Mentoring junior QAs, conducting hiring interviews, and partnering with leadership to evolve the QA process - driving a quality-first engineering culture across the team.',
    highlights: [
      'Promoted to Consultant QA in recognition of consistent enterprise delivery and technical leadership.',
      'Mentors and leads QA engineers across Astound Digital while driving quality-first engineering culture.',
      'Conducts technical hiring interviews and partners with practice leadership to evolve QA processes.',
    ],
    metrics: { label: 'Launch Success', value: '100% Zero Defects' },
    icon: ShieldCheck,
    accent: 'text-[#455CE9] border-[#455CE9]/40',
  },
];

export default function CareerJourney() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative bg-[#121316] text-white py-28 sm:py-36 px-6 sm:px-12 md:px-20 overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] rounded-full bg-[#455CE9]/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[140px] pointer-events-none" />

      {/* Architectural Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Reveal Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-white/10 gap-6"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#455CE9] uppercase tracking-widest mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Career Trajectory // Education to Consultant QA</span>
            </div>
            <h3 className="text-3xl sm:text-5xl font-normal tracking-tight text-white">
              The Path to Quality Leadership
            </h3>
          </div>
          <p className="text-sm text-[#999D9E] max-w-md font-normal leading-relaxed">
            From Computer Engineering education and Associate QA to Consultant QA leading enterprise architecture at Astound Digital.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative mt-16 sm:mt-24">
          {/* Vertical Progress Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 hidden sm:block">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-amber-400 via-blue-500 to-[#455CE9] shadow-[0_0_14px_#455CE9]"
            />
          </div>

          {/* Timeline Milestones */}
          <div className="space-y-16 sm:space-y-24">
            {authenticMilestones.map((m, idx) => {
              const isEven = idx % 2 === 0;
              const Icon = m.icon;

              return (
                <div
                  key={m.phase}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } gap-8 sm:gap-16`}
                >
                  {/* Center Milestone Node Dot */}
                  <div className="hidden sm:flex absolute left-1/2 top-8 -translate-x-1/2 w-10 h-10 rounded-full bg-[#1C1D20] border-2 border-[#455CE9] items-center justify-center z-20 shadow-lg shadow-[#455CE9]/30">
                    <Icon className="w-4 h-4 text-white" />
                  </div>

                  {/* Content Card (Takes Half Width) */}
                  <div className="w-full sm:w-1/2">
                    <motion.div
                      initial={{ opacity: 0, y: 35 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="group rounded-3xl bg-[#1C1D20] border border-white/10 hover:border-[#455CE9]/50 p-8 transition-all duration-300 shadow-2xl hover:shadow-[0_20px_60px_rgba(69,92,233,0.15)] hover:-translate-y-1"
                    >
                      {/* Top Year & Tag Pill */}
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#999D9E]">
                          {m.period} · {m.tag}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-emerald-400 font-medium">
                            {m.metrics.value}
                          </span>
                          <span className="text-[11px] font-mono text-[#999D9E]">
                            ({m.metrics.label})
                          </span>
                        </div>
                      </div>

                      {/* Role & Title */}
                      <h4 className="text-xl sm:text-2xl font-normal text-white group-hover:text-[#455CE9] transition-colors leading-snug">
                        {m.title}
                      </h4>
                      <p className="text-xs font-mono text-[#999D9E] mt-1 mb-4">
                        {m.subtitle}
                      </p>

                      <p className="text-sm text-white/70 leading-relaxed font-light mb-6">
                        {m.description}
                      </p>

                      {/* Highlight Deliverables */}
                      <div className="space-y-2 pt-4 border-t border-white/5">
                        {m.highlights.map((h, hIdx) => (
                          <div
                            key={hIdx}
                            className="flex items-start gap-2.5 text-xs text-white/80 font-light"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Spacer for Alternate Side on Desktop */}
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
