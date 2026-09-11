import React from 'react';

export default function DigitalGlobe({ showText = false, className = '' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* 3D Wireframe Spinning Globe Sphere */}
      <div className="relative w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-white/35" />
        {/* Longitude Ring 1 */}
        <div
          className="absolute inset-0 rounded-full border border-white/40 animate-[spin_6s_linear_infinite]"
          style={{ transform: 'rotateY(60deg)' }}
        />
        {/* Longitude Ring 2 */}
        <div
          className="absolute inset-0 rounded-full border border-white/40 animate-[spin_8s_linear_infinite_reverse]"
          style={{ transform: 'rotateY(120deg)' }}
        />
        {/* Equator */}
        <div className="absolute w-full h-[1px] bg-white/40 top-1/2 -translate-y-1/2" />
        {/* Center Live Dot */}
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
      </div>

      {showText && (
        <span className="ml-3 text-xs font-mono text-[#999D9E]">
          Located in India
        </span>
      )}
    </div>
  );
}
