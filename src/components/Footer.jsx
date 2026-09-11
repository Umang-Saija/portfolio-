import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Calendar, Copy, Check, ArrowUpRight, Heart } from 'lucide-react';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const email = 'saijaumang@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="contact" className="relative pt-32 pb-16 bg-dark-950 text-white overflow-hidden">
      {/* Morphing Curved Wave Boundary (Dennis Snellenberg signature) */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
        <svg
          className="relative block w-full h-16 sm:h-24 text-dark-950"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,0 C300,90 900,90 1200,0 L1200,120 L0,120 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-20">
        {/* Main Big CTA */}
        <div className="flex flex-col items-center text-center">
          {/* Portrait Thumbnail */}
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-blue-500/30 p-1 bg-dark-900 shadow-2xl mb-8">
            <img
              src="/umang_photo.jpg"
              alt="Umangkumar Saija"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <span className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-4 block">
            Initiate Collaboration // Enterprise Quality
          </span>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight max-w-4xl leading-[1.08]">
            Let’s build something{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300">
              uncompromisingly flawless.
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-xl text-zinc-400 max-w-2xl font-light">
            Whether you’re planning a multi-million-dollar Salesforce Commerce Cloud launch, unifying Data Cloud architecture, or scaling automated regression pipelines.
          </p>

          {/* Giant Magnetic Circular Button */}
          <div className="my-12">
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              data-cursor="view"
              className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-display font-bold text-lg sm:text-xl flex flex-col items-center justify-center shadow-2xl shadow-blue-600/40 hover:shadow-blue-600/60 transition-all duration-300 group"
            >
              <span>Get in touch</span>
              <span className="text-xs font-mono font-normal opacity-80 mt-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex items-center gap-1">
                Direct Email ↗
              </span>
            </motion.a>
          </div>

          {/* Quick Contact & Scheduling Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Copy Email Button */}
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-dark-900 border border-white/10 hover:border-blue-500/40 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-lg"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Email Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-blue-400" />
                  <span>{email}</span>
                </>
              )}
            </button>

            {/* LinkedIn Profile */}
            <a
              href="https://www.linkedin.com/in/umang-saija-141358245/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-dark-900 border border-white/10 hover:border-blue-500/40 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-lg"
            >
              <Linkedin className="w-4 h-4 text-blue-400" />
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </a>

            {/* Calendly Booking */}
            <a
              href="https://calendly.com/saijaumang/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-dark-900 border border-white/10 hover:border-blue-500/40 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-lg"
            >
              <Calendar className="w-4 h-4 text-blue-400" />
              <span>Schedule 30-Min Call</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </a>
          </div>
        </div>

        {/* Bottom Subfooter */}
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            © {new Date().getFullYear()} Umangkumar Saija · Lead QA Engineer at Astound Digital
          </div>

          <div className="flex items-center gap-6">
            <span>Ahmedabad, Gujarat, India</span>
            <span>IST (UTC+5:30)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
