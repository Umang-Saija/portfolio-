import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../data/testimonialsData';
import { MessageSquareQuote, CheckCircle, Linkedin, ExternalLink } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block mb-3">
            Peer Endorsements // Astound Digital
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            What Leaders Say About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Working Together.
            </span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm text-zinc-400 max-w-md font-normal leading-relaxed">
          Verbatim recommendations from project managers and technical leaders who have directly collaborated with Umang on enterprise releases.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="group rounded-3xl bg-gradient-to-b from-dark-850 to-dark-900 border border-white/10 hover:border-blue-500/40 p-8 sm:p-10 backdrop-blur-xl transition-all duration-300 shadow-xl flex flex-col justify-between"
          >
            <div>
              {/* Quote Icon Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <MessageSquareQuote className="w-6 h-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 px-3 py-1 rounded-full bg-dark-950/80 border border-white/5">
                  <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                  <span>Verified LinkedIn</span>
                </span>
              </div>

              {/* Quote Text */}
              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed italic font-light">
                "{item.quote}"
              </p>
            </div>

            {/* Author Meta */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-tr ${item.accentColor} text-white font-display font-bold flex items-center justify-center text-base shadow-lg`}
              >
                {item.initials}
              </div>

              <div>
                <h4 className="text-base font-display font-bold text-white">
                  {item.name}
                </h4>
                <p className="text-xs font-medium text-blue-400">
                  {item.role} · {item.company}
                </p>
                <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                  {item.relation}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
