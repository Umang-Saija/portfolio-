import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, CheckCircle2, AlertCircle, Cpu, Zap, Activity, ShieldCheck, Database, Layers } from 'lucide-react';

const testSuites = [
  {
    id: 'b2b',
    name: 'Salesforce B2B Contract Pricing Matrix',
    icon: Layers,
    steps: [
      'Authenticating buyer portal session for Tier-1 distributor…',
      'Resolving 8-level account hierarchy credit limits…',
      'Executing 2,400 custom contract discount price calculations…',
      'Validating SAP ERP webhook payload dispatch & acknowledgment…',
      'Verifying multi-state excise tax deduction compliance…',
    ],
    duration: 380,
    status: 'Ready',
  },
  {
    id: 'data-cloud',
    name: 'Snowflake BYOL & Data Cloud Sync Audit',
    icon: Database,
    steps: [
      'Establishing zero-copy federated connection to Snowflake schema…',
      'Validating 14M customer record schema mapping across DMOs…',
      'Evaluating identity resolution deterministic & fuzzy matching rules…',
      'Verifying calculated insights propensity score triggers…',
      'Auditing real-time Marketing Cloud segment payload delivery…',
    ],
    duration: 410,
    status: 'Ready',
  },
  {
    id: 'agentforce',
    name: 'Agentforce AI Grounding & RAG Guardrails',
    icon: Cpu,
    steps: [
      'Injecting prompt evaluation harness with 120 adversarial prompts…',
      'Auditing LLM grounding against CRM knowledge bases…',
      'Validating token context window boundaries & tool-call routing…',
      'Enforcing strict enterprise PII data masking guardrails…',
      'Measuring agent response latency (< 1.2s target achieved)…',
    ],
    duration: 350,
    status: 'Ready',
  },
];

export default function QAPlayground() {
  const [activeSuiteIndex, setActiveSuiteIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [testStats, setTestStats] = useState({
    passed: 124,
    failed: 0,
    flaky: 0,
    coverage: '99.4%',
  });

  const currentSuite = testSuites[activeSuiteIndex];

  const runTest = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCompletedSteps([]);
    setCurrentStepIndex(0);

    const steps = currentSuite.steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      if (step <= steps.length) {
        setCompletedSteps(steps.slice(0, step));
        setCurrentStepIndex(step - 1);
      } else {
        clearInterval(interval);
        setIsRunning(false);
        setCurrentStepIndex(-1);
        setTestStats((prev) => ({
          ...prev,
          passed: prev.passed + steps.length,
        }));
      }
    }, 450);
  };

  const resetTest = () => {
    setIsRunning(false);
    setCompletedSteps([]);
    setCurrentStepIndex(-1);
  };

  return (
    <section id="qa-engine" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Interactive Quality Engineering Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            The Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">QA Engine.</span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm text-zinc-400 max-w-md font-normal leading-relaxed">
          Test automation shouldn’t be a black box. Select an enterprise test suite below and launch the simulated pipeline in real-time.
        </p>
      </div>

      {/* Simulator Container */}
      <div className="rounded-3xl bg-dark-900/90 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] pointer-events-none rounded-full" />

        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          {/* Suite Selectors */}
          <div className="flex flex-wrap items-center gap-2">
            {testSuites.map((suite, idx) => {
              const Icon = suite.icon;
              return (
                <button
                  key={suite.id}
                  onClick={() => {
                    if (!isRunning) {
                      setActiveSuiteIndex(idx);
                      resetTest();
                    }
                  }}
                  disabled={isRunning}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                    activeSuiteIndex === idx
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-semibold'
                      : 'bg-dark-800 text-zinc-400 hover:text-white hover:bg-dark-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{suite.name}</span>
                </button>
              );
            })}
          </div>

          {/* Action Trigger Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={runTest}
              disabled={isRunning}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs tracking-wide text-white transition-all shadow-lg ${
                isRunning
                  ? 'bg-zinc-700 cursor-not-allowed opacity-70'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 shadow-emerald-500/25 hover:shadow-emerald-500/40'
              }`}
            >
              <Play className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
              <span>{isRunning ? 'Executing Suite…' : 'Run Live Suite'}</span>
            </button>

            <button
              onClick={resetTest}
              disabled={isRunning}
              className="p-2.5 rounded-xl bg-dark-800 text-zinc-400 hover:text-white hover:bg-dark-700 transition-colors border border-white/5"
              aria-label="Reset test console"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Execution Console & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Left / Center Console Output */}
          <div className="lg:col-span-2 bg-dark-950/90 rounded-2xl p-5 border border-white/5 font-mono text-xs text-zinc-300 min-h-[260px] flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-white/5 text-[11px] text-zinc-500">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Umang QA Automation Engine v2.4 (Robot Framework / API Stream)
              </span>
              <span>Target SLA: &lt; 500ms</span>
            </div>

            <div className="space-y-2.5 my-4">
              {currentSuite.steps.map((stepText, idx) => {
                const isCompleted = completedSteps.includes(stepText);
                const isCurrent = currentStepIndex === idx;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex items-start gap-2.5 p-2 rounded-lg transition-colors ${
                      isCurrent
                        ? 'bg-blue-500/15 text-blue-200 border border-blue-500/30'
                        : isCompleted
                        ? 'text-emerald-300'
                        : 'text-zinc-600'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : isCurrent ? (
                      <Activity className="w-4 h-4 text-blue-400 shrink-0 mt-0.5 animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-zinc-700 shrink-0 mt-0.5 flex items-center justify-center text-[9px] text-zinc-600">
                        {idx + 1}
                      </div>
                    )}
                    <span className="leading-relaxed">{stepText}</span>
                    {isCompleted && (
                      <span className="ml-auto text-[10px] text-emerald-400 font-bold shrink-0">PASS ✓</span>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Status Bar */}
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-400">
              <span>Suite: {currentSuite.name}</span>
              <span className="text-emerald-400">
                {completedSteps.length === currentSuite.steps.length
                  ? 'All 5 Tests Passed · 0 Defects'
                  : isRunning
                  ? `Executing step ${currentStepIndex + 1} of ${currentSuite.steps.length}…`
                  : 'Ready to execute'}
              </span>
            </div>
          </div>

          {/* Right Metrics & Health Cards */}
          <div className="flex flex-col gap-4">
            <div className="bg-dark-950/80 rounded-2xl p-5 border border-white/5">
              <div className="text-xs font-mono text-zinc-400 mb-1">Pass Reliability</div>
              <div className="text-3xl font-display font-bold text-emerald-400 flex items-center gap-2">
                <span>100%</span>
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-[11px] text-zinc-500 mt-2">Zero flaky tests detected across regression</div>
            </div>

            <div className="bg-dark-950/80 rounded-2xl p-5 border border-white/5">
              <div className="text-xs font-mono text-zinc-400 mb-1">Execution Speed</div>
              <div className="text-3xl font-display font-bold text-cyan-400 flex items-center gap-2">
                <span>{currentSuite.duration}ms</span>
                <Zap className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-[11px] text-zinc-500 mt-2">Optimized parallel worker execution</div>
            </div>

            <div className="bg-dark-950/80 rounded-2xl p-5 border border-white/5">
              <div className="text-xs font-mono text-zinc-400 mb-1">Test Pipeline Coverage</div>
              <div className="text-3xl font-display font-bold text-blue-400">
                {testStats.coverage}
              </div>
              <div className="text-[11px] text-zinc-500 mt-2">API, Functional, and Data Contract validation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
