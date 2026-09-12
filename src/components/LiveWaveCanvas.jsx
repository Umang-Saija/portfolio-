import React from 'react';

export default function LiveWaveCanvas({
  className = '',
  opacity = 0.45,
  colorScheme = 'dennis',
}) {
  const isBlue = colorScheme === 'blue';

  return (
    <div
      style={{ opacity }}
      className={`absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none ${className}`}
    >
      <svg
        className="w-full h-full min-w-[1440px]"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="dennisWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={isBlue ? '#455CE9' : '#FFFFFF'} stopOpacity="0.1" />
            <stop offset="50%" stopColor={isBlue ? '#60A5FA' : '#E2E8F0'} stopOpacity="0.4" />
            <stop offset="100%" stopColor={isBlue ? '#455CE9' : '#FFFFFF'} stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="dennisWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={isBlue ? '#38BDF8' : '#455CE9'} stopOpacity="0.05" />
            <stop offset="50%" stopColor={isBlue ? '#38BDF8' : '#455CE9'} stopOpacity="0.35" />
            <stop offset="100%" stopColor={isBlue ? '#38BDF8' : '#455CE9'} stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Wave 1 - Harmonic Sine Curve */}
        <path
          d="M-100,430 C240,360 480,500 840,430 C1200,360 1440,490 1600,430"
          stroke="url(#dennisWaveGrad1)"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="animate-[pulse_8s_ease-in-out_infinite]"
        />

        {/* Wave 2 - Counter Harmonic Sine Curve */}
        <path
          d="M-100,480 C200,540 560,420 920,490 C1280,560 1480,440 1600,470"
          stroke="url(#dennisWaveGrad2)"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="animate-[pulse_6s_ease-in-out_infinite]"
          style={{ animationDelay: '1.5s' }}
        />

        {/* Wave 3 - Soft Ambient Depth Line */}
        <path
          d="M-100,520 C300,460 620,560 980,510 C1340,460 1500,530 1600,500"
          stroke="url(#dennisWaveGrad1)"
          strokeWidth="1.2"
          strokeOpacity="0.5"
          className="animate-[pulse_10s_ease-in-out_infinite]"
          style={{ animationDelay: '3s' }}
        />
      </svg>
    </div>
  );
}
