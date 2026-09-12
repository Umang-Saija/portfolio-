import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Layers,
  Database,
  ShoppingBag,
  Cloud,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Info,
} from 'lucide-react';

export const skillsCategories = [
  {
    id: 'ecommerce',
    number: '01',
    category: 'E-commerce',
    subTitle: 'Flagship Stack · 4 Platforms',
    icon: ShoppingBag,
    isFlagship: true,
    accent: '#FF9933', // Saffron / Gold Amber
    glowColor: 'rgba(255, 153, 51, 0.15)',
    description:
      'High-volume enterprise digital commerce ecosystems, specialized in multi-site architectures, custom pricing matrices, and ERP synchronization.',
    skills: [
      {
        name: 'Salesforce Commerce Cloud (SFCC)',
        level: 95,
        tag: 'B2C Architecture',
        desc: 'Deep Business Manager configuration, OCAPI / SCAPI validation, cartridge audits, and high-concurrency peak event stability.',
      },
      {
        name: 'Salesforce B2B Commerce',
        level: 88,
        isNew: true,
        tag: 'LWR & Buyer Orgs',
        desc: 'Complex buyer account hierarchies, contract price books, tier discounting, custom checkout flows, and back-office ERP order sync.',
      },
      {
        name: 'Shopify',
        level: 90,
        tag: 'Checkout Extensibility',
        desc: 'Liquid storefront validations, Shopify Checkout Extensibility APIs, third-party payment gateways, and app integrations.',
      },
      {
        name: 'Multi-site / Multi-locale',
        level: 88,
        tag: 'Global Operations',
        desc: 'Cross-border currency conversions, multi-region tax compliance, localized catalogs, and timezone synchronization.',
      },
    ],
  },
  {
    id: 'salesforce',
    number: '02',
    category: 'Salesforce Ecosystem',
    subTitle: '3 Core Clouds',
    icon: Cloud,
    accent: '#38BDF8', // Cyan / Sky Blue
    glowColor: 'rgba(56, 189, 248, 0.15)',
    description:
      'Multi-cloud data ingestion, real-time identity resolution, and omnichannel customer journey validation across Salesforce Clouds.',
    skills: [
      {
        name: 'Data Cloud',
        level: 92,
        tag: 'DMOs & Ingestion',
        desc: 'Data Model Objects (DMOs), Calculated Insights, identity resolution rule sets, and streaming event ingestion validation.',
      },
      {
        name: 'Service Cloud',
        level: 86,
        tag: 'Omni-Channel Routing',
        desc: 'Case lifecycle routing, Omni-channel presence, SLA escalation triggers, and agent productivity console verification.',
      },
      {
        name: 'Marketing Cloud',
        level: 84,
        tag: 'Journey Builder',
        desc: 'Automated Journey Builder workflows, subscriber segmentation, transactional email triggers, and behavioral sync.',
      },
    ],
  },
  {
    id: 'automation',
    number: '03',
    category: 'Automation & Tools',
    subTitle: '4 Core Capabilities',
    icon: Cpu,
    accent: '#455CE9', // Dennis Electric Blue
    glowColor: 'rgba(69, 92, 233, 0.18)',
    description:
      'Autonomous keyword-driven test frameworks and AI-assisted tooling built to accelerate regression cycles and eliminate escaped defects.',
    skills: [
      {
        name: 'Robot Framework',
        level: 92,
        tag: 'Keyword Automation',
        desc: 'Modular test suites, custom Python keyword libraries, headless browser execution, and automated regression reporting.',
      },
      {
        name: 'Copado Robotic Testing',
        level: 88,
        tag: 'Cloud Salesforce Testing',
        desc: 'Cloud-native AI testing for Salesforce, automated regression schedules, and CI/CD deployment verification.',
      },
      {
        name: 'Postman / API Testing',
        level: 94,
        tag: 'REST & Webhooks',
        desc: 'Comprehensive REST/SOAP collections, Newman CLI automation, authentication token flows, and contract regression.',
      },
      {
        name: 'ChatGPT & AI Tooling',
        level: 85,
        tag: 'Synthetic QA Scenarios',
        desc: 'Generative test case synthesis, complex regex crafting, prompt-driven edge scenario generation, and synthetic mock datasets.',
      },
    ],
  },
  {
    id: 'management',
    number: '04',
    category: 'Test Management',
    subTitle: '4 Enterprise Platforms',
    icon: Layers,
    accent: '#A78BFA', // Violet
    glowColor: 'rgba(167, 139, 250, 0.15)',
    description:
      'End-to-end quality governance, requirement traceability matrices, and seamless sprint coordination across distributed global teams.',
    skills: [
      {
        name: 'JIRA',
        level: 96,
        tag: 'Agile Governance',
        desc: 'Epic & sprint tracking, defect severity categorization, custom triage workflows, and release burndown dashboards.',
      },
      {
        name: 'Zephyr',
        level: 90,
        tag: 'RTM & Test Cycles',
        desc: 'Structured test cycle repositories, step-by-step execution metrics, requirement-to-defect traceability matrices (RTM).',
      },
      {
        name: 'Confluence',
        level: 92,
        tag: 'Living Knowledge Base',
        desc: 'Test strategies, release sign-off documentation, environment readiness checklists, and QA onboarding playbooks.',
      },
      {
        name: 'Bitbucket',
        level: 80,
        tag: 'Git & Pipelines',
        desc: 'Git branch lifecycle, pull request review gates, and automated test execution webhooks on code merge.',
      },
    ],
  },
  {
    id: 'database',
    number: '05',
    category: 'Database & Lakehouse',
    subTitle: '3 Data Systems',
    icon: Database,
    accent: '#34D399', // Emerald
    glowColor: 'rgba(52, 211, 153, 0.15)',
    description:
      'Transactional schema integrity, multi-table relation verification, and zero-copy data lakehouse validation.',
    skills: [
      {
        name: 'SQL',
        level: 90,
        tag: 'Complex Queries',
        desc: 'Advanced multi-table joins, subqueries, group aggregations, schema validation, and order data consistency checks.',
      },
      {
        name: 'MySQL',
        level: 86,
        tag: 'Relational Integrity',
        desc: 'Foreign key constraint validation, indexing analysis, and rollback transaction testing across stage environments.',
      },
      {
        name: 'Snowflake (BYOL)',
        level: 82,
        tag: 'Zero-Copy Data Lake',
        desc: 'Bring-Your-Own-Lake zero-copy data sharing validation, lakehouse table queries, and data ingestion pipeline audit.',
      },
    ],
  },
];

export const functionalSpecializations = [
  {
    name: 'Risk-Based Testing',
    isPrimary: true,
    desc: 'Aligning test priority and depth with core revenue workflows to guarantee zero business interruption.',
  },
  {
    name: 'Equivalence Partitioning',
    isPrimary: false,
    desc: 'Deconstructing infinite input spaces into rigorous classes to optimize test cycle duration.',
  },
  {
    name: 'Boundary Value Analysis',
    isPrimary: false,
    desc: 'Probing quantity limits, price maximums, and array thresholds where defects congregate.',
  },
  {
    name: 'Use Case Testing',
    isPrimary: false,
    desc: 'Simulating complex, multi-step customer and B2B buyer journeys across real transaction funnels.',
  },
  {
    name: 'Black / Gray Box',
    isPrimary: true,
    desc: 'Validating external user experience while corroborating internal logs, network traffic, and DB state.',
  },
  {
    name: 'Integration & System',
    isPrimary: false,
    desc: 'End-to-end synchronization tests linking storefront, OMS, payment processors, tax engines, and ERP.',
  },
  {
    name: 'UAT Orchestration',
    isPrimary: true,
    desc: 'Leading acceptance workshops with brand directors and trade partners to secure formal release sign-off.',
  },
  {
    name: 'Regression Strategy',
    isPrimary: true,
    desc: 'Continuous regression test passes safeguarding active production revenue during bi-weekly releases.',
  },
  {
    name: 'Exploratory Defect Hunting',
    isPrimary: false,
    desc: 'Unscripted, heuristic-driven quality tours uncovering latent state bugs that automated scripts miss.',
  },
  {
    name: 'Cross-Browser / Device',
    isPrimary: false,
    desc: 'Rigorous visual and functional verification across desktop, iOS Safari, Android Chrome, and tablets.',
  },
  {
    name: 'Agile · Scrum · Kanban',
    isPrimary: true,
    desc: 'Active sprint ceremony participation, daily standups, backlog refinement, and release retrospectives.',
  },
  {
    name: 'Iterative & Lean QA',
    isPrimary: false,
    desc: 'Rapid feedback loops embedded into dev sprints to catch bugs at the earliest possible lifecycle phase.',
  },
  {
    name: 'Test Plans & Reports',
    isPrimary: false,
    desc: 'Clear, executive-ready documentation detailing entry/exit criteria, scope, risks, and pass percentages.',
  },
  {
    name: 'Defect Logging & Triage',
    isPrimary: false,
    desc: 'Flawlessly documented bug reports with HAR logs, console outputs, and reproducible step-by-step videos.',
  },
  {
    name: 'Cross-Functional Leadership',
    isPrimary: false,
    desc: 'Bridging engineering, product owners, and client executives to foster a quality-first engineering culture.',
  },
];

function SkillMeterItem({ skill, accentColor }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group/meter relative p-3 rounded-2xl transition-colors duration-200 hover:bg-white/[0.04]"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-white text-sm sm:text-base font-medium tracking-tight group-hover/meter:text-white transition-colors">
            {skill.name}
          </span>
          {skill.isNew && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#FF9933]/20 text-[#FF9933] border border-[#FF9933]/40 animate-pulse">
              New
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-[11px] text-white/40 tracking-wider font-mono">
            {skill.tag}
          </span>
          <span
            className="text-xs sm:text-sm font-semibold font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10"
            style={{ color: isHovered ? accentColor : '#EFEAE6' }}
          >
            {skill.level}%
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="relative h-2 w-full bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: '-5% 0px' }}
          transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
          className="h-full rounded-full relative"
          style={{
            background: `linear-gradient(90deg, ${accentColor}88, ${accentColor})`,
          }}
        >
          {/* Subtle animated shimmer highlight */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]" />
        </motion.div>
      </div>

      {/* Dynamic Context Tooltip on Hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="mt-2 text-xs text-white/70 bg-[#121316] border border-white/15 p-2.5 rounded-xl shadow-xl shadow-black/40 flex items-start gap-2"
          >
            <Info size={13} className="shrink-0 mt-0.5 text-white/50" />
            <p className="leading-relaxed">{skill.desc}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InteractiveSkillCard({ cat }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const Icon = cat.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative rounded-3xl p-6 sm:p-8 bg-[#1C1D20]/90 backdrop-blur-md border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
        cat.isFlagship
          ? 'border-[#FF9933]/40 shadow-[0_15px_40px_rgba(255,153,51,0.08)]'
          : 'border-white/10 hover:border-white/20'
      }`}
    >
      {/* Interactive Cursor Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${cat.glowColor}, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        {/* Card Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/10 bg-white/5 transition-transform duration-300 group-hover:scale-105"
              style={{ color: cat.accent }}
            >
              <Icon size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-white/40 tracking-wider">
                  {cat.number}
                </span>
                {cat.isFlagship && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FF9933]/15 text-[#FF9933] border border-[#FF9933]/30">
                    Flagship
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {cat.category}
              </h3>
            </div>
          </div>
          <span className="text-xs font-mono text-white/40 border border-white/10 px-2.5 py-1 rounded-full bg-white/[0.02]">
            {cat.subTitle}
          </span>
        </div>

        {/* Narrative Description */}
        <p className="text-sm text-white/60 leading-relaxed mb-6 font-light">
          {cat.description}
        </p>

        {/* Skills Meters */}
        <div className="space-y-1 divide-y divide-white/5">
          {cat.skills.map((skill, idx) => (
            <SkillMeterItem key={idx} skill={skill} accentColor={cat.accent} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function DennisSkills() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedMethodology, setSelectedMethodology] = useState(
    functionalSpecializations[0]
  );

  const tabs = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'ecommerce', label: 'E-commerce ★' },
    { id: 'salesforce', label: 'Salesforce' },
    { id: 'automation', label: 'Automation & Tools' },
    { id: 'management', label: 'Test Management' },
    { id: 'database', label: 'Database' },
    { id: 'functional', label: 'Functional' },
  ];

  const filteredCategories =
    activeTab === 'all'
      ? skillsCategories
      : skillsCategories.filter((c) => c.id === activeTab);

  return (
    <section
      id="skills"
      className="py-14 sm:py-32 bg-[#121316] text-white relative overflow-hidden selection:bg-[#455CE9] selection:text-white"
    >
      {/* Background Ambience & Dennis Mesh */}
      <div className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#455CE9]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#FF9933]/5 rounded-full blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-12 relative z-10">
        {/* Section Header with Dennis Snellenberg Editorial Layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-16 gap-6 sm:gap-8 border-b border-white/10 pb-6 sm:pb-10">
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#455CE9] animate-ping" />
              <span className="text-[11px] sm:text-sm font-mono tracking-widest uppercase text-white/50">
                (03) / Capabilities &amp; Architecture
              </span>
            </div>
            <h2 className="text-2xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.1]">
              A complete <span className="font-serif italic text-white/90">quality</span> toolkit.
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed mb-4">
              Technical &amp; functional capabilities, sharpened across 3+ years
              of enterprise delivery at Astound Digital. Purpose-built for high-concurrency commerce.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                28+ Core Disciplines
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                ISTQB Certified
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                0 P1 Escapes
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-[#455CE9] rounded-full shadow-lg shadow-[#455CE9]/30 -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Bento Grid: 5 Core Technical Categories */}
        {activeTab !== 'functional' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {filteredCategories.map((cat) => (
              <InteractiveSkillCard key={cat.id} cat={cat} />
            ))}
          </div>
        )}

        {/* Category 06: Functional Expertise & Testing Methodologies (Rich Bespoke Tactile Cloud) */}
        {(activeTab === 'all' || activeTab === 'functional') && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.65 }}
            className="rounded-3xl p-6 sm:p-10 bg-gradient-to-b from-[#1C1D20]/95 to-[#17181B]/95 border border-white/10 shadow-2xl relative overflow-hidden mb-12"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-white/10 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/10 bg-[#A78BFA]/10 text-[#A78BFA]">
                  <Sparkles size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-white/40 tracking-wider">
                      06
                    </span>
                    <span className="text-xs font-mono text-white/50 border border-white/10 px-2 py-0.5 rounded-full bg-white/5">
                      ISTQB Aligned
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    Functional Testing &amp; Engineering Methodologies
                  </h3>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-white/50 max-w-sm">
                15 foundational specializations spanning deterministic black-box testing,
                regression governance, and UAT leadership.
              </p>
            </div>

            {/* Interactive Tactile Tag Cloud */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-8">
              {functionalSpecializations.map((spec, idx) => {
                const isSelected = selectedMethodology.name === spec.name;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedMethodology(spec)}
                    onMouseEnter={() => setSelectedMethodology(spec)}
                    className={`group/tag relative px-4 py-2 rounded-2xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                      isSelected
                        ? 'bg-white text-black border-white shadow-lg shadow-white/20 -translate-y-0.5'
                        : spec.isPrimary
                        ? 'bg-white/[0.08] hover:bg-white/[0.14] text-white border-white/20 hover:border-white/40'
                        : 'bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white border-white/10'
                    }`}
                  >
                    {spec.isPrimary && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? 'bg-black' : 'bg-[#FF9933]'
                        }`}
                      />
                    )}
                    <span>{spec.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Methodology Spotlight Inspector */}
            <div className="rounded-2xl p-5 sm:p-6 bg-[#121316] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#455CE9]/20 text-[#455CE9] shrink-0">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#FF9933]">
                    Methodology Application · Astound Practice
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-white">
                    {selectedMethodology.name}
                  </h4>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-white/70 max-w-xl leading-relaxed">
                {selectedMethodology.desc}
              </p>
            </div>
          </motion.div>
        )}

        {/* Quality Telemetry & Certifications Jump CTA */}
        <div className="rounded-3xl p-6 sm:p-8 bg-white/[0.02] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 text-left">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
                100%
              </div>
              <div className="text-xs text-white/50 tracking-wide uppercase">
                UAT Acceptance Pass
              </div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-white/10" />
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
                11
              </div>
              <div className="text-xs text-white/50 tracking-wide uppercase">
                Official Certifications
              </div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-white/10" />
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
                0
              </div>
              <div className="text-xs text-white/50 tracking-wide uppercase">
                P1 Escapes in Production
              </div>
            </div>
          </div>

          <a
            href="#certifications"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group flex items-center gap-3 px-6 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-[#EFEAE6] transition-all duration-300 cursor-pointer shrink-0 shadow-lg shadow-white/10 hover:shadow-white/25"
          >
            <span>Inspect 11 Verified Credentials</span>
            <ArrowUpRight
              size={16}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
