import React, { useEffect, useRef, useState } from 'react';

/**
 * Domain-warped flow-noise colour field for the hero, drawn in raw WebGL so the
 * live bundle gains no dependencies.
 *
 * The palette is anchored to the hero's studio grey and only lifts toward the
 * site blue, so the white marquee type and the cutout portrait stay readable
 * over every frame of the loop.
 */

const VERT = `
  attribute vec2 aPos;
  void main() {
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG = `
  precision highp float;

  uniform float uTime;
  uniform vec2  uResolution;
  uniform vec2  uPointer;
  uniform float uIntensity;
  uniform vec3  uBase;
  uniform vec3  uDeep;
  uniform vec3  uBlue;
  uniform vec3  uWarm;
  uniform vec3  uCyan;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(11.3, 7.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    float t = uTime * 0.05;

    // Noise sampling noise: this is what folds the field instead of drifting
    // blobs across the screen.
    vec2 q = vec2(
      fbm(p * 1.6 + vec2(0.0, t)),
      fbm(p * 1.6 + vec2(5.2, 1.3 - t))
    );
    vec2 r = vec2(
      fbm(p * 1.9 + 3.0 * q + vec2(1.7, 9.2) + t * 0.6),
      fbm(p * 1.9 + 3.0 * q + vec2(8.3, 2.8) - t * 0.4)
    );
    float f = fbm(p * 2.2 + 3.4 * r);

    float pd = distance(p, vec2(uPointer.x * aspect * 0.5, uPointer.y * 0.5));
    float lift = smoothstep(0.85, 0.0, pd) * 0.30;

    float band = smoothstep(0.15, 0.95, f + lift);
    float veil = smoothstep(0.35, 1.0, length(r));

    vec3 col = uBase;
    col = mix(col, uDeep, clamp((1.0 - band) * 0.42, 0.0, 1.0));
    col = mix(col, uBlue, clamp(band * 0.50, 0.0, 1.0));
    col = mix(col, uWarm, clamp(veil * 0.14, 0.0, 1.0));
    col = mix(col, uCyan, clamp(pow(band, 3.0) * 0.38, 0.0, 1.0));

    float vig = smoothstep(1.30, 0.30, length(p));
    col *= mix(0.80, 1.0, vig);

    col = mix(uBase, col, uIntensity);

    // 8-bit gradients band badly across a field this smooth.
    float d = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(col + d, 1.0);
  }
`;

const PALETTE = {
  base: [0.561, 0.580, 0.588], // #8F9496 studio grey
  deep: [0.165, 0.208, 0.314],
  blue: [0.271, 0.361, 0.914], // #455CE9
  // Warm accent stays orange rather than yellow: any green in it turns olive
  // once it mixes down into the grey base.
  warm: [0.902, 0.565, 0.404],
  cyan: [0.310, 0.839, 0.878],
};

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function HeroAurora({ intensity = 1, className = '' }) {
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl =
      canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });

    if (!gl) {
      setFailed(true);
      return undefined;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      setFailed(true);
      return undefined;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFailed(true);
      return undefined;
    }
    gl.useProgram(program);

    // Single oversized triangle beats a quad: no shared edge to rasterise twice.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = {
      time: gl.getUniformLocation(program, 'uTime'),
      resolution: gl.getUniformLocation(program, 'uResolution'),
      pointer: gl.getUniformLocation(program, 'uPointer'),
      intensity: gl.getUniformLocation(program, 'uIntensity'),
    };
    gl.uniform3fv(gl.getUniformLocation(program, 'uBase'), PALETTE.base);
    gl.uniform3fv(gl.getUniformLocation(program, 'uDeep'), PALETTE.deep);
    gl.uniform3fv(gl.getUniformLocation(program, 'uBlue'), PALETTE.blue);
    gl.uniform3fv(gl.getUniformLocation(program, 'uWarm'), PALETTE.warm);
    gl.uniform3fv(gl.getUniformLocation(program, 'uCyan'), PALETTE.cyan);
    gl.uniform1f(u.intensity, intensity);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (w === width && h === height) return;
      width = w;
      height = h;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(u.resolution, w, h);
    };
    resize();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    let clock = 0;
    let last = performance.now();
    let frame = 0;
    let visible = true;

    const draw = () => {
      gl.uniform1f(u.time, clock);
      gl.uniform2f(u.pointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now) => {
      // Clamped delta: a stalled tab must not lurch the field when it resumes.
      const delta = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      clock += delta;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      resize();
      draw();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame || !visible || reduceMotion.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (!frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    if (reduceMotion.matches) {
      draw();
    } else {
      start();
    }

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    // The hero is one screen tall; once it is scrolled past there is no reason
    // to keep a full-screen fragment shader running.
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    const onMotionChange = () => {
      if (reduceMotion.matches) {
        stop();
        draw();
      } else {
        start();
      }
    };

    const onContextLost = (event) => {
      event.preventDefault();
      stop();
      setFailed(true);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('webglcontextlost', onContextLost);
    reduceMotion.addEventListener('change', onMotionChange);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      reduceMotion.removeEventListener('change', onMotionChange);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [intensity]);

  if (failed) {
    return <div className={`absolute inset-0 hero-aurora-fallback ${className}`} aria-hidden="true" />;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full block ${className}`}
    />
  );
}
