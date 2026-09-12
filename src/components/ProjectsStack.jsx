import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { projects } from '../data/projectsData';
import ProjectModal from './ProjectModal';
import { ArrowUpRight, Sparkles, ExternalLink } from 'lucide-react';

function TiltProjectCard({ project, onSelect }) {
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      data-cursor="view"
      className="group relative rounded-3xl bg-gradient-to-b from-dark-850 to-dark-900 border border-white/10 hover:border-blue-500/40 p-6 sm:p-8 cursor-pointer transition-all duration-300 shadow-2xl hover:shadow-blue-500/10 overflow-hidden"
    >
      {/* Dynamic Sheen overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-blue-500/[0.04] pointer-events-none rounded-3xl" />

      <div className="flex flex-col lg:flex-row items-center gap-8 relative z-10">
        {/* Left Project Info */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {project.category}
              </span>
              <span className="text-xs font-mono text-zinc-500">
                // {project.year}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
              {project.title}
            </h3>

            <p className="mt-4 text-sm text-zinc-400 leading-relaxed font-normal">
              {project.summary}
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10">
              {project.metrics.map((metric, idx) => (
                <div key={idx}>
                  <div className="text-lg font-display font-bold text-white group-hover:text-blue-400 transition-colors">
                    {metric.value}
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500 mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Chips */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.tags.slice(0, 4).map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-dark-950/80 text-zinc-400 border border-white/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">
            <span>View Architecture Case Study</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </div>
        </div>

        {/* Right Preview Image with 3D Depth */}
        <div className="w-full lg:w-1/2">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-[16/10] bg-dark-950 group-hover:scale-[1.02] transition-transform duration-500">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-zinc-300">
              <span className="px-2.5 py-1 rounded-md bg-dark-900/90 border border-white/10 backdrop-blur-md">
                Astound Digital Delivery
              </span>
              <span className="px-2.5 py-1 rounded-md bg-blue-600/90 text-white backdrop-blur-md">
                Verified Enterprise Outcome
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsStack() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block mb-3">
            Selected Work // 01 - 05
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            Enterprise Engagements &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Case Studies.
            </span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm text-zinc-400 max-w-md font-normal leading-relaxed">
          High-stakes Salesforce Commerce Cloud, Data Cloud, and headless e-commerce rollouts engineered for zero defect leakage.
        </p>
      </div>

      {/* 3D Stack of Cards */}
      <div className="space-y-8">
        {projects.map((project) => (
          <TiltProjectCard
            key={project.id}
            project={project}
            onSelect={(proj) => setSelectedProject(proj)}
          />
        ))}
      </div>

      {/* Dennis Snellenberg Editorial Table Directory */}
      <div className="mt-20 pt-12 border-t border-white/10">
        <div className="flex items-center justify-between mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Quick Project Directory
          </span>
          <span className="text-xs font-mono text-zinc-500">
            5 Flagship Engagements
          </span>
        </div>

        <div className="divide-y divide-white/5">
          {projects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              data-cursor="view"
              className="group py-5 flex items-center justify-between cursor-pointer hover:px-4 rounded-xl hover:bg-dark-900/60 transition-all duration-300"
            >
              <div className="flex items-center gap-6">
                <span className="text-xs font-mono text-zinc-600 group-hover:text-blue-400 transition-colors">
                  {proj.number}
                </span>
                <span className="text-base sm:text-lg font-display font-bold text-white group-hover:text-blue-300 transition-colors">
                  {proj.title}
                </span>
              </div>

              <div className="flex items-center gap-6">
                <span className="text-xs font-mono text-zinc-400 hidden sm:inline">
                  {proj.category}
                </span>
                <span className="text-xs font-mono text-zinc-500">
                  {proj.year}
                </span>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:border-blue-500 group-hover:text-blue-400 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Drawer */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
