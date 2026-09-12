import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function MagneticCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default'); // 'default' | 'hover' | 'view'
  const [cursorText, setCursorText] = useState('');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 24, stiffness: 280, mass: 0.2 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Disable completely on touch devices
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor], input, [role="button"]');
      if (target) {
        const customText = target.getAttribute('data-cursor-text');
        if (customText) {
          setCursorText(customText);
          setCursorVariant('view');
        } else {
          setCursorVariant('hover');
        }
      } else {
        setCursorVariant('default');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden md:block">
      {/* Outer Magnetic Ring */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorVariant === 'view' ? 80 : cursorVariant === 'hover' ? 52 : 36,
          height: cursorVariant === 'view' ? 80 : cursorVariant === 'hover' ? 52 : 36,
          backgroundColor:
            cursorVariant === 'view'
              ? '#455CE9'
              : cursorVariant === 'hover'
              ? 'rgba(255, 255, 255, 0.15)'
              : 'transparent',
          borderColor:
            cursorVariant === 'view'
              ? 'transparent'
              : cursorVariant === 'hover'
              ? 'rgba(255, 255, 255, 0.4)'
              : 'rgba(255, 255, 255, 0.3)',
          borderWidth: cursorVariant === 'view' ? 0 : 1.5,
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 220 }}
        className="rounded-full flex items-center justify-center text-white backdrop-blur-[2px] will-change-transform"
      >
        {cursorVariant === 'view' && (
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-white">
            {cursorText || 'View'}
          </span>
        )}
      </motion.div>

      {/* Inner Pin Dot */}
      {cursorVariant !== 'view' && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            scale: cursorVariant === 'hover' ? 0 : 1,
            opacity: cursorVariant === 'hover' ? 0 : 1,
          }}
          transition={{ duration: 0.15 }}
          className="w-2 h-2 rounded-full bg-white fixed shadow-sm pointer-events-none will-change-transform"
        />
      )}
    </div>
  );
}
