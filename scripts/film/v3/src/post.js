// Renderer and post chain for the v3 intro: MSAA HDR scene -> depth of field -> bloom -> anamorphic streaks + grade + grain.
// The page asks for ?res= to render smaller previews; the frame is always 16:9.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

export const RES = Number(new URLSearchParams(location.search).get('res')) || 1;
export const OUT_W = 1280; export const OUT_H = 720;      // the page size; the site plays 720p
export const SS = Number(new URLSearchParams(location.search).get('ss')) || 1.25; // supersampling for the final
export const W = Math.round(OUT_W * SS * RES);
export const H = Math.round(OUT_H * SS * RES);

const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const DOF = /* glsl */`
#include <packing>
uniform sampler2D tColor; uniform sampler2D tDepth; uniform vec2 px; uniform float near; uniform float far;
uniform float focus; uniform float scale; uniform float maxBlur;
varying vec2 vUv;
float vd(vec2 uv) { return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, near, far); }
float bs(float d) { return abs(clamp((1.0 / focus - 1.0 / d) * scale, -1.0, 1.0)) * maxBlur; }
void main() {
  float cd = vd(vUv); float cs = bs(cd);
  vec3 col = texture2D(tColor, vUv).rgb;
  if (maxBlur < 0.5) { gl_FragColor = vec4(col, 1.0); return; }
  float tot = 1.0; float radius = 0.9; float ang = 0.0;
  for (int i = 0; i < 140; i++) {
    if (radius >= maxBlur) break;
    vec2 tc = vUv + vec2(cos(ang), sin(ang)) * px * radius;
    vec3 sc = texture2D(tColor, tc).rgb;
    float sd = vd(tc); float ss = bs(sd);
    if (sd > cd) ss = clamp(ss, 0.0, cs * 2.0);
    float m = smoothstep(radius - 0.5, radius + 0.5, ss);
    float w = 1.0 + smoothstep(1.2, 4.0, dot(sc, vec3(0.3, 0.59, 0.11))) * 3.0 * m;   // hot points bloom into bokeh
    col += mix(col / tot, sc, m) * w; tot += w;
    ang += 2.39996323; radius += 1.7 / radius;
  }
  gl_FragColor = vec4(col / tot, 1.0);
}`;

// Horizontal streaks from the brightest points, the anamorphic-lens look.
const STREAK = /* glsl */`
uniform sampler2D tColor; uniform vec2 px; uniform float thresh; uniform float len;
varying vec2 vUv;
void main() {
  vec3 acc = vec3(0.0); float tot = 0.0;
  for (int i = -24; i <= 24; i++) {
    float k = float(i) / 24.0;
    vec3 c = texture2D(tColor, vUv + vec2(k * len * px.x * 24.0, 0.0)).rgb;
    float l = max(c.r, max(c.g, c.b));
    float w = exp(-abs(k) * 3.5);
    acc += max(c - thresh, 0.0) * w; tot += w;
  }
  gl_FragColor = vec4(acc / tot, 1.0);
}`;

const FINAL = /* glsl */`
uniform sampler2D tColor; uniform sampler2D tStreak; uniform float exposure; uniform float seed; uniform float grain; uniform float vig;
uniform float ca; uniform vec2 smear; uniform float lift; uniform float sat; uniform vec3 tint; uniform float fade; uniform float streak;
uniform vec3 streakTint; uniform float bars; uniform float flash; uniform float aspect;
varying vec2 vUv;
vec3 aces(vec3 c) { // Khronos PBR Neutral: keeps brand colours true
  const float start = 0.76; const float desat = 0.15;
  float x = min(c.r, min(c.g, c.b)); float off = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= off;
  float peak = max(c.r, max(c.g, c.b)); if (peak < start) return c;
  float d = 1.0 - start; float np = 1.0 - d * d / (peak + d - start); c *= np / peak;
  float g = 1.0 - 1.0 / (desat * (peak - np) + 1.0); return mix(c, vec3(np), g);
}
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
vec3 fetch(vec2 uv) { vec2 d = uv - 0.5; return vec3(texture2D(tColor, uv - d * ca).r, texture2D(tColor, uv).g, texture2D(tColor, uv + d * ca).b); }
void main() {
  vec3 c = vec3(0.0);
  if (length(smear) > 0.0001) { for (int i = 0; i < 20; i++) { float k = float(i) / 19.0 - 0.5; c += fetch(vUv + smear * k); } c /= 20.0; }
  else c = fetch(vUv);
  c += texture2D(tStreak, vUv).rgb * streak * streakTint;
  c *= exposure * tint;
  c += flash;
  c = aces(c);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, sat);
  c = c + lift * (1.0 - c) * (1.0 - l);
  vec2 q = vUv - 0.5; q.x *= aspect;
  c *= 1.0 - vig * smoothstep(0.35, 1.05, length(q) * 1.3);
  c = srgb(clamp(c, 0.0, 1.0));
  c += (hash(vUv * vec2(1280.0, 720.0) + seed * 17.13) - 0.5) * grain * (1.0 - 0.5 * c);
  c *= 1.0 - fade;
  float bar = step(vUv.y, bars) + step(1.0 - bars, vUv.y);
  c = mix(c, vec3(0.0), bar);
  gl_FragColor = vec4(c, 1.0);
}`;

export function createRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.transmissionResolutionScale = 0.6;

  const rtScene = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
  rtScene.depthTexture = new THREE.DepthTexture(W, H); rtScene.depthTexture.type = THREE.UnsignedIntType;
  const rtDof = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
  const rtStreak = new THREE.WebGLRenderTarget(Math.round(W / 2), Math.round(H / 2), { type: THREE.HalfFloatType });
  const px = new THREE.Vector2(1 / W, 1 / H);
  const dof = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: DOF, depthTest: false, depthWrite: false,
    uniforms: { tColor: { value: rtScene.texture }, tDepth: { value: rtScene.depthTexture }, px: { value: px }, near: { value: 0.1 }, far: { value: 1000 }, focus: { value: 10 }, scale: { value: 1 }, maxBlur: { value: 14 } } }));
  const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.5, 0.7, 1.0);
  const streak = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: STREAK, depthTest: false, depthWrite: false,
    uniforms: { tColor: { value: rtDof.texture }, px: { value: px }, thresh: { value: 1.6 }, len: { value: 6 } } }));
  const fin = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FINAL, depthTest: false, depthWrite: false,
    uniforms: { tColor: { value: rtDof.texture }, tStreak: { value: rtStreak.texture }, exposure: { value: 1 }, seed: { value: 0 }, grain: { value: 0.04 },
      vig: { value: 0.6 }, ca: { value: 0.002 }, smear: { value: new THREE.Vector2() }, lift: { value: 0 }, sat: { value: 1 }, tint: { value: new THREE.Vector3(1, 1, 1) },
      fade: { value: 0 }, streak: { value: 0.8 }, streakTint: { value: new THREE.Vector3(1.0, 0.8, 0.5) }, bars: { value: 0 }, flash: { value: 0 }, aspect: { value: W / H } } }));

  function frame(scene, camera, look) {
    renderer.setRenderTarget(rtScene); renderer.clear(); renderer.render(scene, camera);
    const u = dof.material.uniforms;
    u.near.value = camera.near; u.far.value = camera.far; u.focus.value = Math.max(0.05, look.focus ?? 10); u.scale.value = look.scale ?? 1; u.maxBlur.value = (look.maxBlur ?? 14) * RES * SS;
    renderer.setRenderTarget(rtDof); dof.render(renderer);
    bloom.strength = look.bloom ?? 0.5; bloom.threshold = look.bloomThreshold ?? 1.0; bloom.radius = look.bloomRadius ?? 0.7;
    if (bloom.strength > 0.001) bloom.render(renderer, null, rtDof, 0, false);
    const st = streak.material.uniforms; st.thresh.value = look.streakThresh ?? 1.6; st.len.value = (look.streakLen ?? 6) * RES * SS;
    renderer.setRenderTarget(rtStreak); streak.render(renderer);
    const f = fin.material.uniforms;
    f.exposure.value = look.exposure ?? 1; f.seed.value = look.seed ?? 0; f.grain.value = look.grain ?? 0.04; f.vig.value = look.vig ?? 0.6; f.ca.value = look.ca ?? 0.002;
    f.smear.value.set(...(look.smear || [0, 0])); f.lift.value = look.lift ?? 0; f.sat.value = look.sat ?? 1; f.tint.value.set(...(look.tint || [1, 1, 1]));
    f.fade.value = look.fade ?? 0; f.streak.value = look.streak ?? 0.8; f.streakTint.value.set(...(look.streakTint || [1.0, 0.8, 0.5])); f.bars.value = look.bars ?? 0; f.flash.value = look.flash ?? 0;
    renderer.setRenderTarget(null); fin.render(renderer);
  }
  return { renderer, frame };
}
