import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';
import LiveWaveCanvas from './LiveWaveCanvas';

export default function DennisFooter() {
  const [copied, setCopied] = useState(false);
  const [timeString, setTimeString] = useState('');
  const buttonRef = useRef(null);

  const email = 'saijaumang@gmail.com';

  // Magnetic button physics
  const btnX = useSpring(0, { stiffness: 180, damping: 14 });
  const btnY = useSpring(0, { stiffness: 180, damping: 14 });

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Pull button towards cursor if within 220px
    if (Math.hypot(distanceX, distanceY) < 220) {
      btnX.set(distanceX * 0.4);
      btnY.set(distanceY * 0.4);
    } else {
      btnX.set(0);
      btnY.set(0);
    }
  };

  const handleMouseLeave = () => {
    btnX.set(0);
    btnY.set(0);
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      };
      setTimeString(`${new Intl.DateTimeFormat('en-GB', options).format(now)} IST`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer
      id="contact"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-[#1C1D20] text-white pt-20 pb-12 overflow-hidden"
    >
      {/* Exact Dennis Snellenberg Curved Rounded-Div Dome Bridge */}
      <div className="overflow-hidden h-20 sm:h-32 -mt-20 sm:-mt-32 pointer-events-none relative w-full">
        <div className="w-[140%] left-[-20%] h-[700%] rounded-[50%] bg-[#1C1D20] absolute top-0" />
      </div>

      {/* Live Wave Canvas (Organic liquid waves pulsing under footer CTA) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <LiveWaveCanvas opacity={0.35} colorScheme="blue" waveCount={3} speed={0.006} amplitudeScale={0.8} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-12 md:px-20 relative z-10 flex flex-col justify-between min-h-[75vh] sm:min-h-[85vh]">
        {/* Main Content Area */}
        <div className="pt-4 sm:pt-6">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 mb-8 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-white/20 shrink-0">
                  <img
                    src="/assets/portraits/umang-footer-studio.png"
                    alt="Umang Saija"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs font-mono text-[#999D9E] uppercase tracking-wider block">
                    Enterprise QA Leadership
                  </span>
                  <h3 className="text-base sm:text-xl font-normal text-white">
                    Let's make something great together.
                  </h3>
                </div>
              </div>

              <h2 className="text-[12vw] sm:text-[9.5vw] font-normal tracking-tight text-white leading-[0.92] select-none">
                Let’s work <br />
                <span className="text-[#999D9E] hover:text-white transition-colors duration-500">
                  together.
                </span>
              </h2>
            </div>

            {/* Studio portrait — same green sweater as hero, contact-page frame */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative mx-auto w-full max-w-[320px] lg:mx-0 lg:justify-self-end"
            >
              <div className="overflow-hidden rounded-[28px] border border-white/15 bg-[#121316] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
                <img
                  src="/assets/portraits/umang-footer-studio.png"
                  alt="Umang Saija in studio"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <p className="mt-3 text-center text-[11px] font-mono text-[#999D9E] lg:text-right">
                Based in Ahmedabad · Open for the next release
              </p>
            </motion.div>
          </div>

          {/* Giant Magnetic Circular Blue Button */}
          <div className="my-10 sm:my-16 flex items-center justify-center">
            <motion.a
              ref={buttonRef}
              style={{ x: btnX, y: btnY }}
              href={`mailto:${email}`}
              className="w-36 h-36 sm:w-60 sm:h-60 rounded-full bg-[#455CE9] hover:bg-[#334BD3] text-white flex flex-col items-center justify-center font-normal text-base sm:text-2xl shadow-2xl transition-colors duration-300 group cursor-pointer"
            >
              <span>Get in touch</span>
              <span className="text-[10px] sm:text-xs font-mono text-white/70 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform mt-0.5 sm:mt-1">
                Direct Email ↗
              </span>
            </motion.a>
          </div>

          {/* Action Pills */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-4 mt-6 sm:mt-8">
            <button
              onClick={handleCopy}
              className="px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full border border-white/20 hover:border-white/50 text-xs sm:text-sm font-mono text-white transition-colors cursor-pointer"
            >
              {copied ? '✓ saijaumang@gmail.com (Copied!)' : `${email} 📋`}
            </button>

            <a
              href="https://www.linkedin.com/in/umang-saija-141358245/"
              target="_blank"
              rel="noreferrer"
              className="px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full border border-white/20 hover:border-white/50 text-xs sm:text-sm font-mono text-white transition-colors cursor-pointer"
            >
              LinkedIn Profile ↗
            </a>

            <a
              href="https://calendly.com/saijaumang/30min"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-full border border-white/20 hover:border-white/50 text-sm font-mono text-white transition-colors cursor-pointer"
            >
              Schedule 30m Call ↗
            </a>
          </div>
        </div>

        {/* Bottom Bar (Dennis Snellenberg format) */}
        <div className="pt-16 mt-16 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#999D9E]">
          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} Umangkumar Saija</span>
            <span>Astound Digital</span>
          </div>

          <div className="flex items-center gap-6">
            <span>Ahmedabad, India</span>
            <span>{timeString}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
