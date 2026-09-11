import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projectsData';
import ProjectModal from './ProjectModal';
import { ArrowUpRight, Grid, List } from 'lucide-react';

export default function DennisWorkPage({ onBackToHome }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('All');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [isHoveringList, setIsHoveringList] = useState(false);

  // Floating mouse cursor image preview for List view
  const cursorX = useSpring(0, { stiffness: 350, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 350, damping: 28 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY]);

  const categories = ['All', 'Salesforce B2B', 'Data Cloud', 'Headless', 'SFCC Multi-Site'];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter(
          (p) =>
            p.category.toLowerCase().includes(filter.toLowerCase()) ||
            p.tags.some((t) => t.toLowerCase().includes(filter.toLowerCase()))
        );

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#1C1D20] pt-36 pb-28 px-6 sm:px-12 md:px-20 relative overflow-hidden select-none">
      {/* Subtle architectural dot pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#1c1d200d_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Dennis Snellenberg Editorial Work Header */}
        <div className="pb-16 border-b border-[#1C1D20]/15">
          <div className="flex items-center justify-between mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-[#999D9E]">
              Portfolio // Work Archive
            </span>
            {onBackToHome && (
              <button
                onClick={onBackToHome}
                className="text-xs font-mono text-[#455CE9] hover:underline flex items-center gap-1 cursor-pointer"
              >
                ← Return to Home
              </button>
            )}
          </div>

          <h1
            style={{ fontFamily: "'Neue Montreal', -apple-system, sans-serif" }}
            className="text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#1C1D20] leading-[1.08] max-w-4xl"
          >
            Architecting next-level enterprise quality &amp; digital products.
          </h1>

          {/* Filter Bar & View Mode Switcher */}
          <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-8 border-t border-[#1C1D20]/10">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-mono transition-all duration-300 ${
                    filter === cat
                      ? 'bg-[#1C1D20] text-white shadow-md'
                      : 'bg-white text-[#1C1D20]/75 hover:text-[#1C1D20] hover:bg-[#F0F2F5] border border-black/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* View Mode Toggle: List vs Grid */}
            <div className="flex items-center gap-1.5 p-1 bg-white border border-[#1C1D20]/10 rounded-full shadow-sm">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-full transition-all ${
                  viewMode === 'list'
                    ? 'bg-[#1C1D20] text-white shadow-sm'
                    : 'text-[#1C1D20]/60 hover:text-[#1C1D20]'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[#1C1D20] text-white shadow-sm'
                    : 'text-[#1C1D20]/60 hover:text-[#1C1D20]'
                }`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* View Mode: Editorial Rows (Dennis List Mode) */}
        {viewMode === 'list' && (
          <div
            onMouseEnter={() => setIsHoveringList(true)}
            onMouseLeave={() => setIsHoveringList(false)}
            className="divide-y divide-[#1C1D20]/10 mt-6"
          >
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onMouseEnter={() => setActiveProjectIndex(idx)}
                onClick={() => setSelectedProject(project)}
                className="group py-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6 cursor-pointer hover:px-6 rounded-2xl transition-all duration-300 relative"
              >
                {/* Background Hover Highlight Pill */}
                <div className="absolute inset-0 bg-[#EFF2F6]/80 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

                {/* Left Column: Number & Title */}
                <div className="flex items-center gap-6 sm:gap-10 max-w-2xl">
                  <span className="text-xs font-mono text-[#999D9E] group-hover:text-[#455CE9] transition-colors shrink-0">
                    {project.number}
                  </span>
                  <h3
                    style={{ fontFamily: "'Neue Montreal', sans-serif" }}
                    className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#1C1D20] group-hover:translate-x-3 group-hover:text-[#455CE9] transition-all duration-300"
                  >
                    {project.title}
                  </h3>
                </div>

                {/* Right Column: Category, Year, Arrow */}
                <div className="flex items-center gap-6 sm:gap-10 text-sm sm:text-base text-[#1C1D20]/60 group-hover:text-[#1C1D20] transition-colors">
                  <span className="font-normal hidden sm:inline">{project.category}</span>
                  <span className="font-mono text-xs">{project.year}</span>
                  <div className="w-10 h-10 rounded-full border border-[#1C1D20]/20 flex items-center justify-center group-hover:bg-[#455CE9] group-hover:border-[#455CE9] group-hover:text-white transition-all text-base shadow-sm">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* View Mode: 2-Column Visual Tiles (Dennis Grid Mode) */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 mt-12">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-3xl bg-white border border-[#1C1D20]/10 hover:border-[#455CE9]/40 p-6 sm:p-8 transition-all duration-300 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] flex flex-col justify-between hover:-translate-y-2"
              >
                <div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] mb-6 bg-zinc-100 border border-black/5">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-mono text-[#1C1D20] shadow-sm">
                      {project.category}
                    </div>
                  </div>

                  <h4
                    style={{ fontFamily: "'Neue Montreal', sans-serif" }}
                    className="text-2xl sm:text-3xl font-normal tracking-tight text-[#1C1D20] group-hover:text-[#455CE9] transition-colors"
                  >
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
        )}
      </div>

      {/* Floating Mouse Cursor Image Dock (Dennis Snellenberg signature hover effect) */}
      <AnimatePresence>
        {isHoveringList && viewMode === 'list' && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 26 }}
            style={{
              x: cursorX,
              y: cursorY,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="pointer-events-none fixed top-0 left-0 z-40 w-[380px] h-[260px] rounded-3xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.3)] bg-[#1C1D20] border-2 border-white/50 hidden lg:block"
          >
            <div
              style={{
                transform: `translateY(-${activeProjectIndex * 100}%)`,
                transition: 'transform 0.45s cubic-bezier(0.76, 0, 0.24, 1)',
              }}
              className="w-full h-full"
            >
              {filteredProjects.map((proj) => (
                <div key={proj.id} className="w-full h-full relative">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-white/90">
                    <span>{proj.title}</span>
                    <span className="text-[#455CE9] font-bold">Explore ↗</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Deep Case Study Modal Drawer */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
