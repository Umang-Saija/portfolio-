import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [cursorState, setCursorState] = useState({
    active: false,
    text: '',
    variant: 'default', // 'default' | 'view' | 'button'
  });

  const mouseX = useSpring(0, { stiffness: 450, damping: 28 });
  const mouseY = useSpring(0, { stiffness: 450, damping: 28 });

  const ringX = useSpring(0, { stiffness: 220, damping: 24 });
  const ringY = useSpring(0, { stiffness: 220, damping: 24 });

  useEffect(() => {
    // Only enable on desktop pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      if (!cursorState.active) {
        setCursorState((prev) => ({ ...prev, active: true }));
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const type = target.getAttribute('data-cursor');
        if (type === 'view') {
          setCursorState({ active: true, text: 'VIEW ↗', variant: 'view' });
        } else if (type === 'explore') {
          setCursorState({ active: true, text: 'EXPLORE', variant: 'view' });
        } else if (type === 'link') {
          setCursorState({ active: true, text: '', variant: 'link' });
        }
      } else {
        setCursorState({ active: true, text: '', variant: 'default' });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, ringX, ringY, cursorState.active]);

  if (!cursorState.active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden md:block">
      {/* Central Precision Dot */}
      {cursorState.variant === 'default' && (
        <motion.div
          style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
          className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]"
        />
      )}

      {/* Trailing Spring Ring / Dynamic Badge */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: cursorState.variant === 'view' ? 96 : cursorState.variant === 'link' ? 48 : 34,
          height: cursorState.variant === 'view' ? 96 : cursorState.variant === 'link' ? 48 : 34,
          backgroundColor:
            cursorState.variant === 'view'
              ? 'rgba(59, 130, 246, 0.95)'
              : cursorState.variant === 'link'
              ? 'rgba(255, 255, 255, 0.15)'
              : 'rgba(59, 130, 246, 0.05)',
          borderColor:
            cursorState.variant === 'view'
              ? 'rgba(255, 255, 255, 0.4)'
              : cursorState.variant === 'link'
              ? 'rgba(255, 255, 255, 0.6)'
              : 'rgba(59, 130, 246, 0.45)',
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="rounded-full border flex items-center justify-center backdrop-blur-[2px] transition-colors"
      >
        {cursorState.variant === 'view' && (
          <span className="text-white text-[11px] font-mono tracking-widest font-semibold select-none">
            {cursorState.text}
          </span>
        )}
      </motion.div>
    </div>
  );
}
