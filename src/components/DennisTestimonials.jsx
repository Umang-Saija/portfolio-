import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../data/testimonialsData';
import { MessageSquareQuote, Linkedin, ExternalLink } from 'lucide-react';

export default function DennisTestimonials() {
  return (
    <section id="recommendations" className="relative bg-[#121316] text-white py-20 sm:py-36 px-4 sm:px-12 md:px-20 border-t border-white/10 overflow-hidden">
      {/* ─── Ethereal Live Motion Video Background (From Previous Theme) ─── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover filter grayscale-[12%] brightness-[0.65] contrast-[1.15]"
        >
          <source
            src="https://cdn.prod.website-files.com/696560bebdce86e38f979619/698212566957c270c227da2b_AdobeStock_1703567105_webm.webm"
            type="video/webm"
          />
        </video>

        {/* Ambient Vignette & Smooth Gradient Blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#121316] via-[#121316]/60 to-[#121316]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_0%,#121316_100%)]" />
        {/* Subtle dot texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* ─── Personal Manifesto Quote Card (From Previous Theme) ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl p-8 sm:p-12 mb-16 sm:mb-24 bg-white/[0.04] backdrop-blur-2xl border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          {/* Subtle decorative quotation glyph */}
          <span className="absolute -top-3 left-4 text-7xl sm:text-9xl font-serif text-white/[0.08] select-none pointer-events-none leading-none">
            “
          </span>
          <blockquote className="relative z-10 text-xl sm:text-2xl md:text-3xl font-light text-white leading-snug sm:leading-relaxed italic max-w-4xl">
            "Quality isn't about catching bugs: it's about building systems where they can't survive. Every release is a promise to the customer, and my job is to make sure that promise holds."
          </blockquote>
          <div className="mt-6 sm:mt-8 flex items-center gap-3 relative z-10">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <cite className="not-italic text-xs sm:text-sm font-mono text-[#A1A1AA] tracking-wider">
              <span className="text-white font-medium">Umangkumar Saija</span> · QA Engineer &amp; Architecture, Astound Digital
            </cite>
          </div>
        </motion.div>

        {/* ─── LinkedIn Recommendations Header ─── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono uppercase tracking-widest text-[#A1A1AA] block mb-2">
              Peer Endorsements // Astound Digital
            </span>
            <h3 className="text-3xl sm:text-5xl font-normal tracking-tight text-white">
              What Leaders Say About Working Together
            </h3>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 md:mt-0 text-sm sm:text-base text-[#A1A1AA] max-w-md font-light leading-relaxed"
          >
            Verbatim recommendations from project managers and technical leads who have directly collaborated with Umang on enterprise releases.
          </motion.p>
        </div>

        {/* ─── Frosted Glass Recommendation Cards Grid ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-[#1C1D20]/80 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 border border-white/10 hover:border-white/25 shadow-2xl hover:shadow-[0_25px_60px_rgba(69,92,233,0.15)] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white">
                    <MessageSquareQuote className="w-5 h-5" />
                  </div>
                  <a
                    href="https://www.linkedin.com/in/umang-saija-141358245/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D4D4D8] px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#0a66c2]" />
                    <span>Verified Recommendation</span>
                    <ExternalLink className="w-3 h-3 text-[#A1A1AA] ml-0.5" />
                  </a>
                </div>

                <p className="text-base sm:text-lg text-white/90 font-light leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-tr ${item.accentColor} text-white flex items-center justify-center font-medium text-sm shadow-md`}
                >
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-base font-medium text-white">
                    {item.name}
                  </h4>
                  <p className="text-xs text-blue-400 font-medium">
                    {item.role} · {item.company}
                  </p>
                  <p className="text-[11px] font-mono text-[#A1A1AA] mt-0.5">
                    {item.relation}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ─── Bottom CTA on Glass ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <a
            href="https://www.linkedin.com/in/umang-saija-141358245/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 hover:border-white/30 text-white text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <Linkedin className="w-4 h-4 text-[#0a66c2]" />
            <span>Read all recommendations on LinkedIn</span>
            <span className="text-white/60">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

