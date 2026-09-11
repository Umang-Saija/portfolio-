import React, { useEffect, useRef } from 'react';

export default function LiveWaveCanvas({
  className = '',
  opacity = 0.45,
  waveCount = 3,
  speed = 0.008,
  amplitudeScale = 1,
  colorScheme = 'dennis', // 'dennis' | 'blue' | 'light'
}) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const timeRef = useRef(0);
  const animFrameId = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = canvas.offsetWidth * window.devicePixelRatio || 1);
    let height = (canvas.height = canvas.offsetHeight * window.devicePixelRatio || 1);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        mouseRef.current.targetX = (e.clientX - rect.left) / rect.width;
        mouseRef.current.targetY = (e.clientY - rect.top) / rect.height;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Multi-layered harmonic wave parameters
    const waves = [
      {
        baseFreq: 0.002,
        speed: 0.015,
        amp: 45 * amplitudeScale,
        yOffsetRatio: 0.52,
        color:
          colorScheme === 'dennis'
            ? 'rgba(255, 255, 255, 0.16)'
            : 'rgba(69, 92, 233, 0.25)',
        stroke:
          colorScheme === 'dennis'
            ? 'rgba(255, 255, 255, 0.45)'
            : 'rgba(69, 92, 233, 0.5)',
        lineWidth: 1.5,
      },
      {
        baseFreq: 0.0035,
        speed: -0.012,
        amp: 32 * amplitudeScale,
        yOffsetRatio: 0.58,
        color:
          colorScheme === 'dennis'
            ? 'rgba(69, 92, 233, 0.12)'
            : 'rgba(100, 180, 255, 0.18)',
        stroke:
          colorScheme === 'dennis'
            ? 'rgba(69, 92, 233, 0.4)'
            : 'rgba(100, 180, 255, 0.45)',
        lineWidth: 1.8,
      },
      {
        baseFreq: 0.0018,
        speed: 0.018,
        amp: 55 * amplitudeScale,
        yOffsetRatio: 0.64,
        color:
          colorScheme === 'dennis'
            ? 'rgba(255, 255, 255, 0.1)'
            : 'rgba(255, 255, 255, 0.15)',
        stroke:
          colorScheme === 'dennis'
            ? 'rgba(255, 255, 255, 0.35)'
            : 'rgba(255, 255, 255, 0.4)',
        lineWidth: 1.2,
      },
      {
        baseFreq: 0.0042,
        speed: -0.01,
        amp: 24 * amplitudeScale,
        yOffsetRatio: 0.46,
        color: 'rgba(255, 255, 255, 0.06)',
        stroke: 'rgba(255, 255, 255, 0.25)',
        lineWidth: 1,
      },
    ].slice(0, waveCount);

    const render = () => {
      timeRef.current += speed * 60;
      const t = timeRef.current;

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;
      const mouse = mouseRef.current;

      ctx.clearRect(0, 0, width, height);

      // Render each living harmonic wave
      waves.forEach((wave, idx) => {
        ctx.beginPath();
        const startY = height * wave.yOffsetRatio;

        // Start point
        ctx.moveTo(0, height);
        ctx.lineTo(0, startY);

        const step = 8 * window.devicePixelRatio;
        for (let x = 0; x <= width; x += step) {
          // Dynamic mouse influence
          const distToMouse = Math.abs(x / width - mouse.x);
          const mouseWavePush = Math.exp(-distToMouse * 4) * (mouse.y - 0.5) * 50 * window.devicePixelRatio;

          // Harmonic sine calculation
          const harmonic1 = Math.sin(x * wave.baseFreq + t * wave.speed);
          const harmonic2 = Math.cos(x * wave.baseFreq * 1.8 - t * wave.speed * 0.7) * 0.5;
          const harmonic3 = Math.sin(x * wave.baseFreq * 0.5 + t * 0.005) * 0.3;

          const totalAmp = (harmonic1 + harmonic2 + harmonic3) * wave.amp * window.devicePixelRatio;
          const y = startY + totalAmp + mouseWavePush;

          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();

        // Subtle gradient fill under the wave
        const grad = ctx.createLinearGradient(0, startY - 80, 0, height);
        grad.addColorStop(0, wave.color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fill();

        // Draw crisp luminous wave line on top
        ctx.beginPath();
        for (let x = 0; x <= width; x += step) {
          const distToMouse = Math.abs(x / width - mouse.x);
          const mouseWavePush = Math.exp(-distToMouse * 4) * (mouse.y - 0.5) * 50 * window.devicePixelRatio;

          const harmonic1 = Math.sin(x * wave.baseFreq + t * wave.speed);
          const harmonic2 = Math.cos(x * wave.baseFreq * 1.8 - t * wave.speed * 0.7) * 0.5;
          const harmonic3 = Math.sin(x * wave.baseFreq * 0.5 + t * 0.005) * 0.3;

          const totalAmp = (harmonic1 + harmonic2 + harmonic3) * wave.amp * window.devicePixelRatio;
          const y = startY + totalAmp + mouseWavePush;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.stroke;
        ctx.lineWidth = wave.lineWidth * window.devicePixelRatio;
        ctx.stroke();
      });

      animFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [amplitudeScale, colorScheme, speed, waveCount]);

  return (
    <canvas
      ref={canvasRef}
      style={{ opacity }}
      className={`w-full h-full pointer-events-none ${className}`}
    />
  );
}
