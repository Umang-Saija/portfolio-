import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ShieldCheck,
  Zap,
  Check,
  Plus,
  Play,
  CheckCircle2,
  Sliders,
  Sparkles,
  Terminal,
} from 'lucide-react';

export const appleSkillsData = [
  {
    id: 'sfcc',
    category: 'commerce',
    pillName: 'Salesforce Commerce Cloud (SFCC)',
    tag: 'B2C Enterprise Architecture',
    accentColor: '#FF9933',
    proficiency: 96,
    protocolId: 'SFCC-CART-96',
    verifiedReleases: '6 Global Retail Launches',
    headline: 'Peak Flash-Sale Cartridge Architecture',
    editorial:
      'Cartridge Architecture. End-to-end quality validation across SFCC B2C storefronts, Business Manager promotion cartridges, custom SCAPI/OCAPI endpoints, and payment gateway adapters under peak holiday flash sales.',
    telemetry: [
      { label: 'Defect Containment', value: '99.8%', percent: 99.8, color: '#10B981' },
      { label: 'Core Test Coverage', value: '94% Paths', percent: 94, color: '#06B6D4' },
      { label: 'P99 Cart Latency', value: '< 650ms', percent: 88, color: '#8B5CF6' },
    ],
    tools: ['Business Manager', 'SCAPI', 'OCAPI', 'ISML Cartridges', 'Adyen Payment', 'Page Designer'],
    productionImpact:
      'Protected millions in peak holiday transactions with zero Sev-1 checkout outages across 14 localized international markets.',
  },
  {
    id: 'b2b',
    category: 'commerce',
    pillName: 'Salesforce B2B Commerce',
    tag: 'LWR & Complex Buyer Orgs',
    accentColor: '#D97706',
    proficiency: 94,
    protocolId: 'B2B-LWR-94',
    verifiedReleases: 'Enterprise Beverage & Wholesale',
    headline: 'Multi-Tier Account Hierarchies & Pricing Rules',
    editorial:
      'Buyer Delegation. Architected automated test coverage for 8-level account hierarchies, 2,400+ tiered contract pricing rules, parent-child credit line inheritance, and real-time SAP ERP webhook order synchronization.',
    telemetry: [
      { label: 'Pricing Rules Audited', value: '2,400+ Rules', percent: 96, color: '#10B981' },
      { label: 'Hierarchy Depth', value: '8 Levels', percent: 92, color: '#06B6D4' },
      { label: 'ERP Order Sync', value: '100% Parity', percent: 100, color: '#8B5CF6' },
    ],
    tools: ['B2B LWR Storefront', 'Price Books', 'Buyer Groups', 'Robot Framework', 'SAP IDocs', 'Apex REST'],
    productionImpact:
      'Prevented critical race conditions on shared distributor credit limits and enforced strict state excise alcohol price floors before go-live.',
  },
  {
    id: 'data-cloud',
    category: 'commerce',
    pillName: 'Salesforce Data Cloud',
    tag: 'Snowflake BYOL Federation',
    accentColor: '#0284C7',
    proficiency: 95,
    protocolId: 'DATA-SNOW-95',
    verifiedReleases: 'Enterprise Retail Data Lakehouse',
    headline: 'Zero-Copy Lakehouse Federation & Identity Resolution',
    editorial:
      'Data Integrity. Led rigorous data reconciliation for 14M+ customer records across Snowflake BYOL zero-copy federation, Unified Individual DMO matching rules, and sub-2-minute Marketing Cloud activation triggers.',
    telemetry: [
      { label: 'Records Audited', value: '14M+ Records', percent: 98, color: '#10B981' },
      { label: 'Identity Match Rate', value: '99.4%', percent: 99.4, color: '#06B6D4' },
      { label: 'Activation Latency', value: '< 2 min', percent: 95, color: '#8B5CF6' },
    ],
    tools: ['Data Model Objects', 'Snowflake BYOL', 'PySpark', 'Calculated Insights', 'SQL Test Harness', 'Data Streams'],
    productionImpact:
      'Eliminated identity over-consolidation across 40,000 corporate profiles and fixed fractional-cent rounding drift in Customer Lifetime Value models.',
  },
  {
    id: 'agentforce',
    category: 'api_ai',
    pillName: 'Agentforce AI & LLM Grounding',
    tag: 'RAG Guardrails & Prompt QA',
    accentColor: '#6366F1',
    proficiency: 92,
    protocolId: 'AI-AGENT-92',
    verifiedReleases: 'Enterprise AI Pilot Deployments',
    headline: 'Autonomous RAG Grounding & Adversarial Guardrails',
    editorial:
      'AI Trust & Governance. Designed adversarial prompt evaluation suites with 120+ edge cases to validate LLM grounding against CRM knowledge bases, token context window boundaries, tool-call routing, and strict PII data masking.',
    telemetry: [
      { label: 'Adversarial Prompts', value: '120+ Tests', percent: 94, color: '#10B981' },
      { label: 'PII Leakage Rate', value: '0.00%', percent: 100, color: '#06B6D4' },
      { label: 'Agent Response SLA', value: '< 1.2s', percent: 91, color: '#8B5CF6' },
    ],
    tools: ['Agentforce Studio', 'Prompt Evaluation', 'Atlas Reasoning', 'Vector Embeddings', 'Python Evaluation', 'CRM Knowledge'],
    productionImpact:
      'Guaranteed deterministic customer service bot responses with zero hallucinated warranty policies and zero sensitive customer data leakage.',
  },
  {
    id: 'robot-framework',
    category: 'automation',
    pillName: 'Robot Framework & Python',
    tag: 'Keyword Automation Engineering',
    accentColor: '#455CE9',
    proficiency: 96,
    protocolId: 'AUTO-ROBOT-96',
    verifiedReleases: 'Core Enterprise Test Suites',
    headline: 'Autonomous Keyword-Driven Regression Frameworks',
    editorial:
      'Test Engineering. Developed modular, keyword-driven automated test frameworks in Python and Robot Framework that cut manual regression cycle durations by 45% while integrating directly into enterprise CI/CD quality gates.',
    telemetry: [
      { label: 'Cycle Reduction', value: '-45% Duration', percent: 95, color: '#10B981' },
      { label: 'Automated Tests', value: '480+ Scenarios', percent: 96, color: '#06B6D4' },
      { label: 'Pipeline Pass Rate', value: '99.6%', percent: 99.6, color: '#8B5CF6' },
    ],
    tools: ['Robot Framework', 'Python 3', 'Selenium WebDriver', 'RequestsLibrary', 'Jenkins', 'Docker'],
    productionImpact:
      'Enabled rapid, bi-weekly production cutovers with automated smoke verification and comprehensive HTML/XML execution reporting.',
  },
  {
    id: 'k6-playwright',
    category: 'automation',
    pillName: 'Playwright & k6 Concurrency',
    tag: 'Peak Virtual Load Testing',
    accentColor: '#10B981',
    proficiency: 93,
    protocolId: 'LOAD-K6-93',
    verifiedReleases: 'Black Friday High-Traffic Events',
    headline: 'High-Concurrency Stress & Device Matrix',
    editorial:
      'Concurrency Validation. Designed distributed load scenarios simulating 5,000 checkout requests per minute via k6, and executed parallel cross-browser regressions across 24+ physical and virtual mobile viewports.',
    telemetry: [
      { label: 'Simulated Load', value: '5,000 VUs', percent: 95, color: '#10B981' },
      { label: 'Cross-Device Matrix', value: '24+ Viewports', percent: 92, color: '#06B6D4' },
      { label: 'Platform Downtime', value: '0 min', percent: 100, color: '#8B5CF6' },
    ],
    tools: ['k6 Performance', 'Playwright', 'BrowserStack', 'GraphQL Inspector', 'Cypress', 'Lighthouse'],
    productionImpact:
      'Uncovered and fixed iOS Safari numeric keypad viewport reflow deadlocks and protected inventory locks during high-volume product drops.',
  },
  {
    id: 'mobile-matrix',
    category: 'automation',
    pillName: 'Mobile Testing & Device Cloud',
    tag: 'iOS & Android Real Devices',
    accentColor: '#EC4899',
    proficiency: 94,
    protocolId: 'MOB-DEVICE-94',
    verifiedReleases: 'Omnichannel Storefront Apps',
    headline: 'Real-Device Cloud & Native Viewport Reflow',
    editorial:
      'Cross-Device Assurance. Orchestrated continuous device-cloud matrix validations covering 30+ physical iOS and Android smartphones, validating biometric auth flows, complex swipe gestures, and responsive viewport reflow.',
    telemetry: [
      { label: 'Real Devices Covered', value: '30+ Models', percent: 94, color: '#10B981' },
      { label: 'OS Fragmentation', value: 'iOS & Android', percent: 96, color: '#06B6D4' },
      { label: 'Touch Gesture Parity', value: '100% Validated', percent: 100, color: '#8B5CF6' },
    ],
    tools: ['BrowserStack', 'SauceLabs', 'Appium', 'Safari Web Inspector', 'Chrome DevTools', 'Charles Proxy'],
    productionImpact:
      'Eliminated checkout form input freezing on older WebKit engines and ensured seamless Apple Pay one-touch authentication on mobile.',
  },
  {
    id: 'api-contract',
    category: 'api_ai',
    pillName: 'REST & GraphQL API Contract',
    tag: 'Schema & Webhook Validation',
    accentColor: '#8B5CF6',
    proficiency: 95,
    protocolId: 'API-REST-95',
    verifiedReleases: 'Microservices & ERP Integrations',
    headline: 'Strict Schema Contract & Webhook Fuzzing',
    editorial:
      'API Reliability. Built automated Newman/Postman CI collections and GraphQL schema contract validators verifying backward compatibility, SCAPI rate-limiting headers, ERP webhook retry queues, and idempotent payment payloads.',
    telemetry: [
      { label: 'Endpoints Audited', value: '160+ APIs', percent: 95, color: '#10B981' },
      { label: 'Schema Regression', value: '0 Breaking', percent: 100, color: '#06B6D4' },
      { label: 'Idempotency Match', value: '100% Enforced', percent: 100, color: '#8B5CF6' },
    ],
    tools: ['Postman / Newman', 'GraphQL Inspector', 'Swagger / OpenAPI', 'Charles Proxy', 'MockServer', 'cURL Harness'],
    productionImpact:
      'Prevented silent payload truncation between Salesforce order managers and SAP warehouse distribution microservices.',
  },
  {
    id: 'ci-cd-quality',
    category: 'governance',
    pillName: 'Copado Robotic & CI/CD Gates',
    tag: 'Release Governance & Traceability',
    accentColor: '#3B82F6',
    proficiency: 95,
    protocolId: 'GOV-CICD-95',
    verifiedReleases: 'Global Multi-Site Pipelines',
    headline: 'Automated Deployment Quality Gates & Governance',
    editorial:
      'Quality Governance. Orchestrated continuous quality verification pipelines enforcing zero-defect release criteria, automated smoke passes upon pull request creation, and living requirement traceability in Jira and Zephyr.',
    telemetry: [
      { label: 'Sev-1 Production Bugs', value: '0 Bugs', percent: 100, color: '#10B981' },
      { label: 'Quality Gate Pass', value: '100% Enforced', percent: 100, color: '#06B6D4' },
      { label: 'Traceability Coverage', value: '100% RTM', percent: 100, color: '#8B5CF6' },
    ],
    tools: ['Copado Robotic', 'Jira / Xray', 'GitHub Actions', 'Zephyr Enterprise', 'Bitbucket Pipelines', 'Confluence'],
    productionImpact:
      'Standardized quality gates across global multi-site engineering teams, safeguarding enterprise release stability and stakeholder trust.',
  },
  {
    id: 'a11y-security',
    category: 'governance',
    pillName: 'WCAG 2.1 AA & Security QA',
    tag: 'Accessibility & PCI-DSS Gates',
    accentColor: '#14B8A6',
    proficiency: 91,
    protocolId: 'SEC-WCAG-91',
    verifiedReleases: 'Public Luxury Commerce Portals',
    headline: 'Accessibility Compliance & 3DS2 Payment Security',
    editorial:
      'Compliance & Security. Enforced strict WCAG 2.1 AA screen reader navigation, keyboard accessibility traversal, color contrast ratios, PCI-DSS payment tokenization audits, and 3D Secure 2.0 multi-factor verification flows.',
    telemetry: [
      { label: 'WCAG 2.1 AA Score', value: '100% Compliant', percent: 100, color: '#10B981' },
      { label: 'Screen Reader Parity', value: 'VoiceOver/NVDA', percent: 96, color: '#06B6D4' },
      { label: '3DS2 Flow Pass', value: '99.9%', percent: 99.9, color: '#8B5CF6' },
    ],
    tools: ['axe-core', 'WAVE Evaluation', 'VoiceOver', 'NVDA', 'OWASP ZAP', 'PCI Token Inspector'],
    productionImpact:
      'Shielded brands from accessibility compliance lawsuits and guaranteed flawless 3DS2 multi-factor authorization during peak bank traffic.',
  },
];

const categoryFilters = [
  { id: 'all', label: 'All Capabilities (10)' },
  { id: 'commerce', label: 'Salesforce & Commerce' },
  { id: 'automation', label: 'Automation & Performance' },
  { id: 'api_ai', label: 'API & Modern AI' },
  { id: 'governance', label: 'Governance & Security' },
];

export default function DennisSkills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkillId, setSelectedSkillId] = useState(appleSkillsData[0].id);
  const [probeRunning, setProbeRunning] = useState(false);
  const [probeResult, setProbeResult] = useState(null);

  const filteredSkills =
    activeCategory === 'all'
      ? appleSkillsData
      : appleSkillsData.filter((s) => s.category === activeCategory);

  const activeSkill =
    appleSkillsData.find((s) => s.id === selectedSkillId) || filteredSkills[0] || appleSkillsData[0];

  const handleRunProbe = () => {
    if (probeRunning) return;
    setProbeRunning(true);
    setProbeResult(null);

    setTimeout(() => {
      setProbeRunning(false);
      setProbeResult({
        assertions: '480 Passed',
        latency: '124ms',
        flaky: '0 Flaky',
        status: 'VERIFIED STABLE',
      });
    }, 900);
  };

  return (
    <section
      id="skills"
      className="relative bg-[#FAFBFD] text-[#1C1D20] py-24 sm:py-36 px-4 sm:px-10 md:px-16 lg:px-20 overflow-hidden"
    >
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/3 left-10 w-[550px] h-[550px] rounded-full bg-blue-500/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 sm:pb-10 border-b border-[#1C1D20]/15 gap-6 mb-8 sm:mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#999D9E] block mb-2">
              Enterprise QA Capabilities // 01 - 10
            </span>
            <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-[#1C1D20] leading-tight max-w-2xl">
              Quality Architecture &amp; Engineering Stack.
            </h2>
          </div>

          {/* Top Category Switcher Pills */}
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  const firstInCat =
                    cat.id === 'all'
                      ? appleSkillsData[0]
                      : appleSkillsData.find((s) => s.category === cat.id);
                  if (firstInCat) setSelectedSkillId(firstInCat.id);
                }}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#1C1D20] text-white shadow-md'
                    : 'bg-white text-[#1C1D20]/70 hover:text-[#1C1D20] hover:bg-[#F0F2F5] border border-black/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* APPLE KEYNOTE ARCHITECTURE TELEMETRY STUDIO INTERFACE                     */}
        {/* ========================================================================= */}
        <div className="rounded-[28px] sm:rounded-[36px] md:rounded-[40px] bg-[#101114] text-white border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.5)] p-4 sm:p-8 md:p-10 lg:p-12 overflow-hidden relative">
          
          {/* Top Master Studio Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/10 mb-6 sm:mb-8 text-xs font-mono">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-medium">
                Enterprise Telemetry Studio // Live Verification
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[11px]">
                {activeSkill.protocolId}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-semibold">
                Verified Proficiency: {activeSkill.proficiency}%
              </span>
            </div>
          </div>

          {/* Master 2-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            
            {/* LEFT COLUMN: Interactive Capability Selector & Editorial Note */}
            <div className="lg:col-span-5 flex flex-col space-y-5">
              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1 select-none">
                <span className="text-[10px] sm:text-[11px] font-mono text-white/40 uppercase tracking-wider block mb-2">
                  Select Architectural Practice ({filteredSkills.length} Available):
                </span>

                {filteredSkills.map((skill) => {
                  const isSelected = skill.id === activeSkill.id;
                  return (
                    <button
                      key={skill.id}
                      onClick={() => {
                        setSelectedSkillId(skill.id);
                        setProbeResult(null);
                      }}
                      className={`w-full text-left py-2.5 sm:py-3 px-3.5 sm:px-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                        isSelected
                          ? 'bg-white text-[#1C1D20] font-medium shadow-lg scale-[1.01] border-white'
                          : 'bg-white/[0.03] text-white/75 border-white/5 hover:bg-white/[0.08] hover:text-white hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <div
                          className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
                            isSelected
                              ? 'bg-[#1C1D20] text-white'
                              : 'bg-white/10 text-white/70 group-hover:bg-white/20'
                          }`}
                        >
                          {isSelected ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Plus className="w-3 h-3" />
                          )}
                        </div>
                        <span className="text-xs sm:text-sm tracking-tight truncate">
                          {skill.pillName}
                        </span>
                      </div>

                      {isSelected && (
                        <span className="text-[9px] sm:text-[10px] font-mono uppercase bg-[#1C1D20]/10 text-[#1C1D20] px-2 py-0.5 rounded-full font-semibold shrink-0 ml-2">
                          Active
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Editorial Quality Callout */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-xl space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/40">{activeSkill.verifiedReleases}</span>
                    <span className="text-emerald-400 font-semibold">{activeSkill.proficiency}% Master Level</span>
                  </div>

                  <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed">
                    {activeSkill.editorial}
                  </p>

                  <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-white/50">
                    <span>Quality Governance Track Record</span>
                    <span className="text-white font-medium">Zero Sev-1 Escape</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT COLUMN: COMPLETELY REDESIGNED UNIQUE TELEMETRY STUDIO & WAVEFORM ENGINE */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl sm:rounded-3xl bg-[#090A0D] border border-white/10 p-5 sm:p-7 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden min-h-[520px]"
                >
                  {/* Glowing Ambient Radial Backdrop */}
                  <div
                    style={{ backgroundColor: activeSkill.accentColor }}
                    className="absolute -top-24 -right-24 w-80 h-80 opacity-20 rounded-full blur-[110px] pointer-events-none"
                  />

                  {/* 1. Header: Live Status & Headline */}
                  <div className="relative z-10 pb-5 border-b border-white/10">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
                        <Activity className="w-3.5 h-3.5 animate-pulse" />
                        <span>Live Verification Stream</span>
                        <span className="text-white/30">/</span>
                        <span className="text-white/60">{activeSkill.protocolId}</span>
                      </div>

                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/80 whitespace-nowrap shadow-sm">
                        {activeSkill.tag}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight leading-snug">
                      {activeSkill.headline}
                    </h3>
                  </div>

                  {/* 2. DYNAMIC ARCHITECTURE WAVEFORM & NODE DATA-STREAM VISUALIZER */}
                  <div className="relative z-10 my-5 p-4 sm:p-5 rounded-2xl bg-black/60 border border-white/10 overflow-hidden shadow-inner">
                    {/* Visualizer Top Bar with Probe Trigger */}
                    <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3 text-[11px] font-mono">
                      <span className="text-white/50 flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-sky-400" />
                        <span>Real-Time Quality Assertion Engine</span>
                      </span>

                      <button
                        onClick={handleRunProbe}
                        disabled={probeRunning}
                        className={`group flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                          probeRunning
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse'
                            : 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30'
                        }`}
                      >
                        <Play className={`w-3 h-3 ${probeRunning ? 'animate-spin' : ''}`} />
                        <span>{probeRunning ? 'Auditing Nodes...' : 'Run Live Probe'}</span>
                      </button>
                    </div>

                    {/* Animated 3-Node Topology Stage */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-4 my-3 items-center text-center">
                      {/* Node 1: Ingestion Traffic */}
                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col items-center">
                        <span className="text-[9px] font-mono text-white/40 uppercase">Ingestion</span>
                        <span className="text-xs font-semibold text-white mt-0.5">Peak Traffic</span>
                        <span className="text-[10px] font-mono text-sky-400 mt-1">5,000 VUs</span>
                      </div>

                      {/* Node 2: Automated Quality Gate (Center) */}
                      <div className="p-2.5 rounded-xl bg-[#455CE9]/15 border border-[#455CE9]/30 flex flex-col items-center shadow-lg shadow-[#455CE9]/10 relative">
                        <span className="text-[9px] font-mono text-indigo-300 uppercase">Assertion Gate</span>
                        <span className="text-xs font-semibold text-white mt-0.5">Umang QA Engine</span>
                        <span className="text-[10px] font-mono text-emerald-400 mt-1">100% Validated</span>
                      </div>

                      {/* Node 3: Target Production */}
                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col items-center">
                        <span className="text-[9px] font-mono text-white/40 uppercase">Production</span>
                        <span className="text-xs font-semibold text-white mt-0.5">Zero Outages</span>
                        <span className="text-[10px] font-mono text-emerald-400 mt-1">0 Sev-1 Escape</span>
                      </div>
                    </div>

                    {/* Animated Sine Wave Latency Oscilloscope */}
                    <div className="relative h-12 w-full overflow-hidden flex items-center">
                      <svg className="w-full h-full" viewBox="0 0 400 48" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="waveGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#455CE9" stopOpacity="0.3" />
                            <stop offset="50%" stopColor="#10B981" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.3" />
                          </linearGradient>
                        </defs>
                        <motion.path
                          d="M 0 24 Q 50 8, 100 24 T 200 24 T 300 24 T 400 24"
                          fill="none"
                          stroke="url(#waveGlow)"
                          strokeWidth="2.5"
                          animate={{
                            d: [
                              'M 0 24 Q 50 6, 100 24 T 200 24 T 300 24 T 400 24',
                              'M 0 24 Q 50 38, 100 24 T 200 24 T 300 24 T 400 24',
                              'M 0 24 Q 50 6, 100 24 T 200 24 T 300 24 T 400 24',
                            ],
                          }}
                          transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                        />
                      </svg>
                    </div>

                    {/* Probe Result Readout */}
                    {probeResult && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-emerald-400"
                      >
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Audit Complete: {probeResult.assertions}</span>
                        </span>
                        <span>Latency: {probeResult.latency}</span>
                        <span className="text-white font-semibold">{probeResult.status}</span>
                      </motion.div>
                    )}
                  </div>

                  {/* 3. High-Precision Hairline Telemetry Benchmark Meters */}
                  <div className="relative z-10 mb-5 space-y-3">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider block">
                      Production Benchmarks &amp; Calibration:
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeSkill.telemetry.map((metric, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2"
                        >
                          <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
                            <span>{metric.label}</span>
                            <span className="text-white font-medium">{metric.value}</span>
                          </div>

                          {/* Hairline Calibration Progress Bar */}
                          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${metric.percent}%` }}
                              transition={{ duration: 0.8, ease: 'easeOut', delay: idx * 0.1 }}
                              style={{ backgroundColor: metric.color }}
                              className="h-full rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 4. Verified Protocols Strip */}
                  <div className="relative z-10 mb-5">
                    <span className="text-[10px] font-mono text-white/40 block mb-2">
                      Verified Tooling &amp; Protocols:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSkill.tools.map((tool, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-white/80 hover:border-white/25 transition-colors"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 5. Executive Production Business Impact Seal */}
                  <div className="relative z-10 p-3.5 sm:p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] sm:text-[11px] font-mono text-emerald-400 font-semibold block mb-0.5 uppercase tracking-wide">
                        Verified Production Impact:
                      </span>
                      <p className="text-xs text-white/90 font-light leading-relaxed">
                        {activeSkill.productionImpact}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
