import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MaskedReveal from './MaskedReveal';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function DennisIntro() {
  const containerRef = useRef(null);

  // Parallax for magnetic round button
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const buttonY = useTransform(scrollYProgress, [0, 1], ['25%', '-25%']);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative bg-[#FAFBFD] text-[#1C1D20] py-16 sm:py-32 px-5 sm:px-12 md:px-20 overflow-hidden border-b border-[#1C1D20]/10"
    >
      {/* Delicate Architectural Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1c1d200d_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none opacity-70" />

      {/* Ambient soft radial glow */}
      <div className="absolute top-10 right-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-[#455CE9]/[0.04] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start relative z-10">
        {/* Big Editorial Statement with Word-by-Word Masked Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5% 0px' }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white border border-[#1C1D20]/10 shadow-sm text-xs font-mono text-[#999D9E] mb-4 sm:mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#455CE9]" />
            <span>Philosophy &amp; Quality Engineering</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.25] tracking-tight text-[#1C1D20]">
            <MaskedReveal
              text="Helping enterprise brands ship releases with uncompromising reliability. Together we set the new status quo."
              italicWord="reliability"
            />
          </h2>
        </motion.div>

        {/* Secondary Description & Round Magnetic Button */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-6 sm:gap-8 pt-1">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#1C1D20]/10 shadow-[0_15px_40px_rgba(0,0,0,0.03)]"
          >
            <p className="text-sm sm:text-base text-[#1C1D20]/80 font-normal leading-relaxed">
              As Consultant QA at <strong>Astound Digital</strong>, I lead quality architecture across premier global Salesforce Commerce Cloud, Data Cloud, and autonomous AI implementations. Quality isn't catching bugs late: it's engineering systems where defects cannot survive.
            </p>
          </motion.div>

          {/* Magnetic Parallax Button (Dennis Snellenberg signature) */}
          <div className="pt-1 flex sm:block justify-start">
            <motion.a
              href="/resume.pdf"
              download="Umang-Saija-Resume.pdf"
              style={{ y: buttonY }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="w-32 h-32 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full bg-[#1C1D20] text-white flex flex-col items-center justify-center text-xs sm:text-sm font-medium tracking-tight shadow-2xl hover:bg-[#455CE9] transition-colors duration-500 group select-none"
            >
              <div className="flex items-center gap-1">
                <span>Download CV</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#999D9E] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <span className="text-[10px] sm:text-xs text-[#999D9E] group-hover:text-white mt-1 font-mono">
                PDF Document
              </span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
