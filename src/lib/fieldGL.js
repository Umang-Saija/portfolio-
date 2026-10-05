/**
 * The "inspect" field: a single fullscreen WebGL2 fragment shader.
 * Domain-warped fbm rendered as anti-aliased contour lines (like a topographic
 * map of "everything under the surface"), with a cursor bulge, a ripple that
 * follows pointer speed, a faint grid and a slow scan sweep.
 * No libraries: one triangle, one program, ~2KB of GLSL.
 */

const VERT = `#version 300 es
in vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uPulse;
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
  for (int i = 0; i < 5; i++){ v += a * vnoise(p); p = m * p; a *= .5; }
  return v;
}
float iso(float g, float w){
  float aa = max(fwidth(g), 1e-4);
  return 1. - clamp((abs(fract(g) - .5) / aa) - w, 0., 1.);
}

void main(){
  vec2 frag = gl_FragCoord.xy;
  float s = min(uRes.x, uRes.y);
  vec2 p = (frag - .5 * uRes) / s;
  vec2 m = (uMouse - .5 * uRes) / s;
  float t = uTime;

  vec2 q = vec2(fbm(p * 1.5 + vec2(0., t * .03)), fbm(p * 1.5 + vec2(5.2, 1.3) - t * .025));
  float d = length(p - m);
  float h = fbm(p * 1.9 + 2.2 * q + t * .02);
  h += .20 * exp(-d * d * 9.);
  h += uPulse * .05 * sin(d * 38. - t * 5.) * exp(-d * 3.);

  float g = h * 14.;
  float minor = iso(g, .35);
  float major = iso(g / 4., .6);

  vec3 lime = vec3(.776, 1., .239);
  vec3 col = vec3(.027, .031, .039);
  float spot = .38 + .62 * smoothstep(.8, .0, d);
  col += lime * (minor * .20 + major * .72) * spot;

  vec2 gp = frag / (s * .05);
  vec2 gl = abs(fract(gp) - .5) / max(fwidth(gp), vec2(1e-4));
  col += lime * (1. - min(min(gl.x, gl.y), 1.)) * .035;

  float sweep = fract(t * .07);
  float sy = frag.y / uRes.y;
  col += lime * exp(-pow((sy - (1. - sweep)) * 18., 2.)) * .07;

  col *= 1. - .35 * dot(p, p);
  col += (hash(frag + t) - .5) * .02;
  o = vec4(col, 1.);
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

export function createFieldGL(canvas) {
  const gl = canvas.getContext('webgl2', {
    antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance',
  });
  if (!gl) return null;

  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (err) {
    console.warn('[field] shader unavailable, using CSS fallback:', err.message);
    return null;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = {
    res: gl.getUniformLocation(prog, 'uRes'),
    time: gl.getUniformLocation(prog, 'uTime'),
    mouse: gl.getUniformLocation(prog, 'uMouse'),
    pulse: gl.getUniformLocation(prog, 'uPulse'),
  };

  let lost = false;
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; });

  return {
    get lost() { return lost; },
    resize(cssW, cssH, scale) {
      const w = Math.max(2, Math.round(cssW * scale));
      const h = Math.max(2, Math.round(cssH * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    },
    render(time, mouseX, mouseY, pulse) {
      if (lost) return;
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.time, time);
      gl.uniform2f(u.mouse, mouseX * (canvas.width / canvas.clientWidth), (canvas.clientHeight - mouseY) * (canvas.height / canvas.clientHeight));
      gl.uniform1f(u.pulse, pulse);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      // Do not lose the context: React StrictMode remounts onto the same canvas.
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    },
  };
}
