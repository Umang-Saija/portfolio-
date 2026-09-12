import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';
import { projects } from '../data/projectsData';
import ProjectModal from './ProjectModal';
import { ArrowUpRight } from 'lucide-react';

export default function DennisWorkList({ onOpenDedicatedProject }) {
  const [modalActive, setModalActive] = useState(false);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('All');

  // Vertical spring tracking for preview dock (positioned cleanly on the right half so text is never covered)
  const springY = useSpring(0, { stiffness: 300, damping: 26 });
  const tiltMotion = useMotionValue(0);
  const smoothTilt = useSpring(tiltMotion, { stiffness: 280, damping: 20 });
  const lastMouseY = useRef(0);

  // Micro cursor indicator (non-intrusive)
  const cursorX = useSpring(0, { stiffness: 450, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 450, damping: 28 });

  useEffect(() => {
    // Only track mouse on desktop screens (>= lg) with fine pointers
    if (typeof window === 'undefined' || window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let tiltTimer = null;
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      // Track vertical position for the right-side preview stage
      springY.set(e.clientY);

      // Calculate vertical velocity for natural card tilt
      const deltaY = e.clientY - lastMouseY.current;
      lastMouseY.current = e.clientY;
      const tiltVal = Math.min(Math.max(deltaY * 0.3, -8), 8);
      tiltMotion.set(tiltVal);

      if (tiltTimer) clearTimeout(tiltTimer);
      tiltTimer = setTimeout(() => {
        tiltMotion.set(0);
      }, 100);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (tiltTimer) clearTimeout(tiltTimer);
    };
  }, [springY, cursorX, cursorY, tiltMotion]);

  const categories = ['All', 'Salesforce B2B', 'Data Cloud', 'Headless', 'SFCC Multi-Site'];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => {
          const term = filter.toLowerCase();
          if (term === 'sfcc multi-site' || term === 'sfcc') {
            return (
              p.title.toLowerCase().includes('sfcc') ||
              p.category.toLowerCase().includes('sfcc') ||
              p.tags.some((t) => t.toLowerCase().includes('sfcc'))
            );
          }
          return (
            p.title.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term) ||
            p.tags.some((t) => t.toLowerCase().includes(term))
          );
        });

  return (
    <section
      id="work"
      className="relative bg-[#FAFBFD] text-[#1C1D20] py-28 sm:py-36 px-6 sm:px-12 md:px-20 overflow-hidden"
    >
      {/* Subtle ambient light gradient in background */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Category Toggles */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-[#1C1D20]/15 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#999D9E] block mb-2">
              Recent Engagements // 01 - 05
            </span>
            <h3 className="text-3xl sm:text-5xl font-normal tracking-tight text-[#1C1D20]">
              Featured Client Work
            </h3>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all duration-300 ${
                  filter === cat
                    ? 'bg-[#1C1D20] text-white shadow-md'
                    : 'bg-white text-[#1C1D20]/70 hover:text-[#1C1D20] hover:bg-[#F0F2F5] border border-black/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Project List with Adaptive Mobile Visual Layout */}
        <div
          onMouseEnter={() => setModalActive(true)}
          onMouseLeave={() => setModalActive(false)}
          className="divide-y divide-[#1C1D20]/10"
        >
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              onMouseEnter={() => setActiveProjectIndex(idx)}
              onClick={() => setSelectedProject(project)}
              className="group py-5 sm:py-12 lg:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 cursor-pointer hover:px-4 sm:hover:px-6 rounded-2xl transition-all duration-300 relative"
            >
              {/* Background Hover Highlight Pill */}
              <div className="absolute inset-0 bg-[#EFF2F6]/80 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

              {/* Mobile Card Layout (Visible only on mobile/tablet < lg) */}
              <div className="flex lg:hidden items-center gap-4 justify-between w-full">
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-black/10 bg-zinc-200">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono text-[#999D9E]">
                        {project.number}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/5 text-[#1C1D20]/70 truncate">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-2xl font-normal tracking-tight text-[#1C1D20] truncate group-hover:text-[#455CE9] transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#1C1D20]/20 flex items-center justify-center shrink-0 text-xs sm:text-sm text-[#1C1D20] group-hover:bg-[#455CE9] group-hover:text-white group-hover:border-[#455CE9] transition-colors shadow-sm">
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </div>

              {/* Desktop Row Layout (Visible on lg+) */}
              <div className="hidden lg:flex items-center gap-6 sm:gap-10 max-w-2xl">
                <span className="text-xs font-mono text-[#999D9E] group-hover:text-[#455CE9] transition-colors shrink-0">
                  {project.number}
                </span>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#1C1D20] group-hover:translate-x-3 group-hover:text-[#455CE9] transition-all duration-300">
                  {project.title}
                </h3>
              </div>

              {/* Desktop Right Column: Metadata & Action Arrow (Visible on lg+) */}
              <div className="hidden lg:flex items-center gap-6 sm:gap-10 text-sm sm:text-base text-[#1C1D20]/60 group-hover:text-[#1C1D20] transition-colors">
                <span className="font-normal">{project.category}</span>
                <span className="font-mono text-xs">{project.year}</span>
                <div className="w-10 h-10 rounded-full border border-[#1C1D20]/20 flex items-center justify-center group-hover:bg-[#455CE9] group-hover:border-[#455CE9] group-hover:text-white transition-all text-base shadow-sm">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modern Offset Preview Dock (Fixed in Right Quadrant - NEVER Obstructs Text) */}
      <motion.div
        style={{
          y: springY,
          rotate: smoothTilt,
          translateY: '-50%',
        }}
        animate={{
          scale: modalActive ? 1 : 0,
          opacity: modalActive ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 25 }}
        className="pointer-events-none fixed right-10 lg:right-24 z-30 w-[340px] lg:w-[420px] h-[240px] lg:h-[280px] rounded-3xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.25)] bg-[#1C1D20] border-2 border-white/40 hidden lg:block"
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

      {/* Sleek Compact Cursor Badge (Follows cursor cleanly without blocking view) */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '18px',
          translateY: '18px',
        }}
        animate={{
          scale: modalActive ? 1 : 0,
          opacity: modalActive ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 480, damping: 28 }}
        className="pointer-events-none fixed top-0 left-0 z-40 px-3.5 py-1.5 rounded-full bg-[#455CE9] text-white text-[11px] font-mono tracking-wider font-semibold shadow-xl hidden md:flex items-center gap-1.5"
      >
        <span>View Project</span>
        <ArrowUpRight className="w-3 h-3" />
      </motion.div>

      {/* Deep Case Study Modal Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onOpenDedicatedPage={onOpenDedicatedProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
