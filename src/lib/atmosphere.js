/**
 * The Atmosphere: one fixed WebGL2 canvas behind the whole page.
 *
 *  1. A domain-warped flow field, graded with three mood colours.
 *  2. Thousands of GL_POINTS ("requests") drifting upward. Their position is
 *     computed entirely in the vertex shader from a static seed buffer, so
 *     there is no per-particle CPU work. Scroll parallaxes them; scroll
 *     velocity stretches their speed; the inspect lens turns the ones it
 *     touches lime ("verified").
 *
 * Moods are tweened by GSAP from the section that is currently in view.
 */

const VERT_QUAD = `#version 300 es
in vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG_QUAD = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
uniform float uInt;
uniform float uScroll;
out vec4 o;

float hash(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++){ v += a * vnoise(p); p = m * p; a *= .5; }
  return v;
}

void main(){
  vec2 frag = gl_FragCoord.xy;
  vec2 p = (frag - .5 * uRes) / uRes.y;
  vec2 m = (uMouse - .5 * uRes) / uRes.y;
  float t = uTime * .055;

  p.y += uScroll * .35;
  vec2 q = vec2(fbm(p * 1.15 + vec2(0., t)), fbm(p * 1.15 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 1.6 + 2. * q + vec2(1.7, 9.2) + t * .7), fbm(p * 1.6 + 2. * q + vec2(8.3, 2.8) - t * .6));
  float f = fbm(p * 1.3 + 2.4 * r);

  vec3 base = vec3(.012, .014, .03);
  vec3 col = base;
  col = mix(col, uA, smoothstep(.18, .82, f) * .78);
  col = mix(col, uB, smoothstep(.32, .95, r.x) * .62);
  col += uC * pow(smoothstep(.38, 1., q.y * r.y * 2.2), 2.) * .55;

  float d = length(p - m * 1.0);
  col += mix(uB, uC, .5) * exp(-d * d * 7.) * .16;

  float vig = 1. - dot(p * .62, p * .62);
  col *= clamp(vig, .35, 1.);
  col *= uInt;

  // keep the field dark enough for white type, and dither away banding
  col = col / (1. + col * .55);
  col += (hash(frag + uTime) - .5) * .018;
  o = vec4(col, 1.);
}`;

const VERT_PTS = `#version 300 es
in vec3 aSeed;
uniform float uTime;
uniform float uScroll;
uniform float uVel;
uniform vec2 uRes;
uniform vec2 uLens;
uniform float uLensR;
uniform float uPx;
out float vA;
out float vLens;
out float vHue;
void main(){
  float depth = aSeed.z;
  float spd = .018 + depth * .05;
  float y = fract(aSeed.y + uTime * spd * (1. + uVel) - uScroll * (.35 + depth * .9));
  float x = aSeed.x + .035 * sin(uTime * (.15 + depth * .5) + aSeed.y * 24.) + .02 * sin(y * 6.28 + aSeed.x * 9.);
  vec2 pos = vec2(fract(x), y) * 2. - 1.;
  vec2 px = (pos * .5 + .5) * uRes;
  float dl = distance(px, uLens);
  vLens = uLensR > 1. ? smoothstep(uLensR, uLensR * .55, dl) : 0.;
  vA = (.18 + .7 * depth) * sin(y * 3.14159) * (.55 + .45 * sin(uTime * (.6 + depth) + aSeed.x * 40.));
  vHue = fract(aSeed.x * 7.13 + aSeed.y * 3.7);
  gl_Position = vec4(pos, 0., 1.);
  gl_PointSize = (1.1 + depth * 3.1 + vLens * 2.) * uPx;
}`;

const FRAG_PTS = `#version 300 es
precision highp float;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
in float vA;
in float vLens;
in float vHue;
out vec4 o;
void main(){
  vec2 c = gl_PointCoord - .5;
  float d = length(c);
  float a = smoothstep(.5, .0, d);
  a *= a;
  vec3 tint = vHue < .33 ? uA : (vHue < .66 ? uB : uC);
  tint = mix(vec3(1.), tint, .55);
  vec3 lime = vec3(.776, 1., .239);
  vec3 col = mix(tint, lime, vLens);
  o = vec4(col, a * (vA + vLens * .6));
}`;

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error(log || 'shader compile failed');
  }
  return sh;
}

function program(gl, vs, fs) {
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'link failed');
  return prog;
}

const hex = (h) => {
  const n = parseInt(h.replace('#', ''), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

/** Mood palettes: three colours + overall intensity. */
export const MOODS = {
  hero:       { a: '#2a1a8f', b: '#c4267f', c: '#1ec8ff', i: 1.05 },
  profile:    { a: '#1a2a86', b: '#5a2fb8', c: '#2fa6ff', i: 0.95 },
  b2b:        { a: '#6b0f2d', b: '#d98324', c: '#ff5f4a', i: 1.1 },
  datacloud:  { a: '#0b3cc4', b: '#0aa6d6', c: '#7a5cff', i: 1.05 },
  shopify:    { a: '#0a6b4a', b: '#17b86a', c: '#c6ff3d', i: 1.0 },
  sfcc:       { a: '#9a2a6a', b: '#ff7a8f', c: '#ffb08a', i: 1.0 },
  travel:     { a: '#0b5f73', b: '#16b9a8', c: '#ff8a3d', i: 1.05 },
  experience: { a: '#3a1f8f', b: '#6a3cff', c: '#ff5aa5', i: 0.95 },
  toolkit:    { a: '#0b4a6e', b: '#1b7fd1', c: '#37e0c2', i: 0.95 },
  credentials:{ a: '#2b1c85', b: '#8a3dff', c: '#2fc4ff', i: 1.0 },
  legend:     { a: '#6d3a05', b: '#e0a020', c: '#a05cff', i: 1.1 },
  voices:     { a: '#6a1b5a', b: '#e0408a', c: '#ff9a6a', i: 0.98 },
  contact:    { a: '#2a1a8f', b: '#c4267f', c: '#c6ff3d', i: 1.05 },
};

export function createAtmosphere(canvas, { particles = 9000 } = {}) {
  const gl = canvas.getContext('webgl2', {
    antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance',
  });
  if (!gl) return null;

  let quad;
  let pts;
  try {
    quad = program(gl, VERT_QUAD, FRAG_QUAD);
    pts = program(gl, VERT_PTS, FRAG_PTS);
  } catch (err) {
    console.warn('[atmosphere] unavailable, using CSS fallback:', err.message);
    return null;
  }

  const U = (prog, names) => Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(prog, n)]));
  const uq = U(quad, ['uRes', 'uTime', 'uMouse', 'uA', 'uB', 'uC', 'uInt', 'uScroll']);
  const up = U(pts, ['uTime', 'uScroll', 'uVel', 'uRes', 'uLens', 'uLensR', 'uPx', 'uA', 'uB', 'uC']);

  // Full-screen triangle
  const triBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, triBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const quadVao = gl.createVertexArray();
  gl.bindVertexArray(quadVao);
  const qLoc = gl.getAttribLocation(quad, 'p');
  gl.enableVertexAttribArray(qLoc);
  gl.vertexAttribPointer(qLoc, 2, gl.FLOAT, false, 0, 0);

  // Particle seeds (static)
  const seeds = new Float32Array(particles * 3);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  const seedBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  const ptsVao = gl.createVertexArray();
  gl.bindVertexArray(ptsVao);
  const sLoc = gl.getAttribLocation(pts, 'aSeed');
  gl.enableVertexAttribArray(sLoc);
  gl.vertexAttribPointer(sLoc, 3, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  let lost = false;
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; });

  // Current mood (tweened from outside)
  const mood = { a: hex(MOODS.hero.a), b: hex(MOODS.hero.b), c: hex(MOODS.hero.c), i: MOODS.hero.i };

  return {
    mood,
    get lost() { return lost; },
    resize(w, h, scale) {
      const W = Math.max(2, Math.round(w * scale));
      const H = Math.max(2, Math.round(h * scale));
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
        gl.viewport(0, 0, W, H);
      }
    },
    render({ time, mouseX, mouseY, scroll, vel, lensX, lensY, lensR, pointScale }) {
      if (lost) return;
      const W = canvas.width;
      const H = canvas.height;
      const sx = W / canvas.clientWidth;
      const sy = H / canvas.clientHeight;

      gl.disable(gl.BLEND);
      gl.useProgram(quad);
      gl.bindVertexArray(quadVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, triBuf);
      gl.uniform2f(uq.uRes, W, H);
      gl.uniform1f(uq.uTime, time);
      gl.uniform2f(uq.uMouse, mouseX * sx, (canvas.clientHeight - mouseY) * sy);
      gl.uniform3fv(uq.uA, mood.a);
      gl.uniform3fv(uq.uB, mood.b);
      gl.uniform3fv(uq.uC, mood.c);
      gl.uniform1f(uq.uInt, mood.i);
      gl.uniform1f(uq.uScroll, scroll);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.useProgram(pts);
      gl.bindVertexArray(ptsVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
      gl.uniform1f(up.uTime, time);
      gl.uniform1f(up.uScroll, scroll);
      gl.uniform1f(up.uVel, vel);
      gl.uniform2f(up.uRes, W, H);
      gl.uniform2f(up.uLens, lensX * sx, (canvas.clientHeight - lensY) * sy);
      gl.uniform1f(up.uLensR, lensR * sx);
      gl.uniform1f(up.uPx, pointScale);
      gl.uniform3fv(up.uA, mood.a);
      gl.uniform3fv(up.uB, mood.b);
      gl.uniform3fv(up.uC, mood.c);
      gl.drawArrays(gl.POINTS, 0, particles);
    },
    destroy() {
      // Do not lose the context: React StrictMode remounts onto the same canvas.
      gl.deleteProgram(quad);
      gl.deleteProgram(pts);
      gl.deleteBuffer(triBuf);
      gl.deleteBuffer(seedBuf);
      gl.deleteVertexArray(quadVao);
      gl.deleteVertexArray(ptsVao);
    },
  };
}

export const moodTarget = (name) => {
  const m = MOODS[name] || MOODS.hero;
  return { a: hex(m.a), b: hex(m.b), c: hex(m.c), i: m.i };
};
