import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../data/testimonialsData';
import { MessageSquareQuote, Linkedin } from 'lucide-react';

export default function DennisTestimonials() {
  return (
    <section className="bg-[#121316] text-white py-14 sm:py-32 px-4 sm:px-12 md:px-20 border-t border-white/10 relative overflow-hidden">
      {/* Delicate Architectural Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none opacity-50" />

      {/* Ambient soft glow */}
      <div className="absolute bottom-10 left-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-[#455CE9]/[0.05] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5% 0px' }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#999D9E] block mb-2">
            Praise // Astound Digital Colleagues
          </span>
          <h3 className="text-2xl sm:text-5xl font-normal tracking-tight text-white">
            Trusted by Enterprise Leaders
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-[#1C1D20] rounded-3xl p-8 sm:p-10 border border-white/10 hover:border-[#455CE9]/40 shadow-2xl hover:shadow-[0_25px_60px_rgba(69,92,233,0.15)] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-[#455CE9]/15 flex items-center justify-center text-[#455CE9]">
                    <MessageSquareQuote className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#999D9E] px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    <Linkedin className="w-3.5 h-3.5 text-[#455CE9]" />
                    <span>Verified Recommendation</span>
                  </span>
                </div>

                <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center font-medium text-sm border border-white/10">
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-base font-medium text-white">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#455CE9]">
                    {item.role} · {item.company}
                  </p>
                  <p className="text-[11px] font-mono text-[#999D9E] mt-0.5">
                    {item.relation}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
