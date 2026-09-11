import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function CurvedArchTransition({ fromDark = true, className = '' }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Curve depth morphs dynamically as you scroll
  const curveHeight = useTransform(scrollYProgress, [0, 0.5, 1], [140, 50, 0]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden leading-none pointer-events-none z-20 ${className}`}
      style={{ height: '90px', marginTop: fromDark ? '-1px' : '-89px' }}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        fill={fromDark ? '#FFFFFF' : '#1C1D20'}
      >
        <motion.path
          d={
            fromDark
              ? 'M0,100 C360,20 1080,20 1440,100 L1440,100 L0,100 Z'
              : 'M0,0 C360,80 1080,80 1440,0 L1440,100 L0,100 Z'
          }
        />
      </svg>
    </div>
  );
}
