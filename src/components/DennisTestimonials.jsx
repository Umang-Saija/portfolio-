import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../data/testimonialsData';
import { Linkedin, ExternalLink, Sparkles } from 'lucide-react';

/**
 * Metal paperclip. Drawn rather than imported so it inherits the card's tilt
 * and stays crisp at any size.
 */
function Paperclip({ className = '' }) {
  return (
    <svg viewBox="0 0 40 84" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="clipSteel" x1="0%" y1="0%" x2="100%" y2="10%">
          <stop offset="0%" stopColor="#6E737A" />
          <stop offset="28%" stopColor="#E6EAEF" />
          <stop offset="52%" stopColor="#9BA2AA" />
          <stop offset="76%" stopColor="#F2F5F8" />
          <stop offset="100%" stopColor="#70757C" />
        </linearGradient>
      </defs>
      <path
        d="M13 74 V22 a10 10 0 0 1 20 0 v44 a16 16 0 0 1 -32 0 V26"
        fill="none"
        stroke="url(#clipSteel)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Polaroid-style pin under the paperclip — LinkedIn photo when available. */
function InitialsTag({ item }) {
  return (
    <div className="w-[132px] shrink-0 -rotate-[1.5deg] rounded-[2px] bg-[#EDE7DB] p-2.5 pb-3 shadow-[0_10px_24px_rgba(0,0,0,0.5)]">
      <div className="relative h-[112px] overflow-hidden bg-[#D8D2C6]">
        {item.photo ? (
          <img
            src={item.photo}
            alt={item.name}
            className="h-full w-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div
            className={`flex h-full items-center justify-center bg-gradient-to-br ${item.accentColor} text-3xl font-normal tracking-wide text-white/95`}
          >
            {item.initials}
          </div>
        )}
      </div>
      <p className="note-hand mt-2 text-center text-lg leading-none text-[#2A2723]">{item.name}</p>
      <p className="note-hand mt-1 text-center text-[13px] leading-tight text-[#6B655B]">
        {item.role} @ {item.company}
      </p>
    </div>
  );
}

function RecommendationNote({ item, index }) {
  const tilt = index % 2 === 0 ? -1.1 : 1.3;

  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, rotate: tilt * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex-1"
    >
      <Paperclip className="absolute -top-7 left-9 z-20 h-[74px] w-[34px] drop-shadow-[0_5px_8px_rgba(0,0,0,0.55)]" />

      <div className="note-paper relative flex gap-6 rounded-[3px] border border-white/[0.06] p-7 pt-9 shadow-[0_28px_70px_rgba(0,0,0,0.6)] sm:p-9 sm:pt-11">
        <InitialsTag item={item} />

        <div className="min-w-0 flex-1">
          <blockquote className="note-hand text-[21px] leading-[1.55] text-[#E9E2D4] sm:text-[23px]">
            {item.quote}
          </blockquote>

          <figcaption className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.07] pt-4">
            <span className="text-[11px] font-mono text-[#8C867A]">{item.relation}</span>
            <a
              href={item.linkedin || 'https://www.linkedin.com/in/umang-saija-141358245/'}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-[#B6BABC] transition-colors hover:bg-white/[0.09]"
            >
              <Linkedin className="h-3 w-3 text-[#0a66c2]" />
              Verified
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </figcaption>
        </div>
      </div>
    </motion.figure>
  );
}

export default function DennisTestimonials() {
  return (
    <section
      id="recommendations"
      className="relative overflow-hidden border-t border-white/10 bg-[#121316] px-4 py-20 text-white sm:px-12 sm:py-32 md:px-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      <div className="pointer-events-none absolute -top-20 left-1/3 h-[460px] w-[460px] rounded-full bg-[#455CE9]/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#6C82FF]">
            <Sparkles className="h-3.5 w-3.5" />
            Recommendations
          </span>
          <h3 className="mt-3 text-3xl font-normal tracking-tight text-white sm:text-5xl">
            what people say about me
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-sm font-light leading-relaxed text-[#999D9E]">
            A few words from the managers and technical leads I have shipped enterprise releases alongside.
          </p>
        </motion.div>

        <div className="mt-14 flex flex-col gap-12 sm:mt-20 lg:flex-row lg:gap-8">
          {testimonials.map((item, index) => (
            <RecommendationNote key={item.id} item={item} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-16 flex justify-center"
        >
          <a
            href="https://www.linkedin.com/in/umang-saija-141358245/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-7 py-3.5 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.14]"
          >
            <Linkedin className="h-4 w-4 text-[#0a66c2]" />
            <span>Read all recommendations on LinkedIn</span>
            <span className="text-white/60">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
