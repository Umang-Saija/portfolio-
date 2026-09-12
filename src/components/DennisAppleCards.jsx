import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projectsData';
import ProjectModal from './ProjectModal';
import { Layers, ArrowUpRight } from 'lucide-react';

export default function DennisAppleCards() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="bg-[#FAFBFD] text-[#1C1D20] py-14 sm:py-28 px-5 sm:px-12 md:px-20 border-t border-[#1C1D20]/10 relative overflow-hidden">
      {/* Delicate Architectural Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1c1d200d_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5% 0px' }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#1C1D20]/10 shadow-sm text-xs font-mono text-[#999D9E] mb-3">
              <Layers className="w-3.5 h-3.5 text-[#455CE9]" />
              <span>Architecture Case Studies</span>
            </div>
            <h3 className="text-2xl sm:text-5xl font-normal tracking-tight text-[#1C1D20]">
              Detailed Technical Breakdowns
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#999D9E] max-w-sm font-normal">
            Select any flagship project below for in-depth system architecture, test strategies, and business outcomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.slice(0, 4).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-2xl sm:rounded-3xl bg-white border border-[#1C1D20]/10 hover:border-[#455CE9]/40 p-5 sm:p-8 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:-translate-y-1.5"
            >
              <div>
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] mb-6 bg-zinc-100 border border-black/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-mono text-[#1C1D20] shadow-sm">
                    {project.category}
                  </div>
                </div>

                <h4 className="text-xl sm:text-2xl font-medium tracking-tight text-[#1C1D20] group-hover:text-[#455CE9] transition-colors">
                  {project.title}
                </h4>

                <p className="mt-3 text-sm text-[#1C1D20]/75 line-clamp-3 leading-relaxed font-light">
                  {project.summary}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#1C1D20]/10 flex items-center justify-between text-xs font-mono text-[#999D9E]">
                <span className="font-medium text-[#1C1D20]">
                  {project.metrics[0]?.value} {project.metrics[0]?.label}
                </span>
                <span className="text-[#455CE9] font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
