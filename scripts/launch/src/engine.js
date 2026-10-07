// Rendering core for the launch film: renderer, the post chain (MSAA scene -> depth of field -> bloom -> grade), paper
// materials, printed textures and extruded type. Nothing here knows about the story.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// ?res=0.5 renders the 3D at half size (fast previews); the page and captions stay 1080x1350.
export const RES = Number(new URLSearchParams(location.search).get('res')) || 1;
// ?wide=1: a 16:9 film (rendered at 1600x900, shown at 1280x720) instead of the 4:5 LinkedIn frame.
export const WIDE = new URLSearchParams(location.search).get('wide') === '1';
export const W = Math.round((WIDE ? 1600 : 1080) * RES);
export const H = Math.round((WIDE ? 900 : 1350) * RES);
export const FPS = 30;

export const PAL = {
  ink: '#0b0c12', ink2: '#1a1c28', sun: '#ffd84a', cobalt: '#2a3bff', tangerine: '#ff5a1f', teal: '#0a8396',
  chalk: '#f4f6fb', white: '#ffffff', blush: '#ffb7cb', pass: '#17b26a', red: '#ff3b5c', cream: '#f3ead2',
};

/* ------------------------------------------------------------------ maths */
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const E = {
  lin: (p) => p,
  in: (p) => p * p * p,
  out: (p) => 1 - (1 - p) ** 3,
  io: (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2),
  io2: (p) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2),
  expoOut: (p) => (p >= 1 ? 1 : 1 - 2 ** (-10 * p)),
  expoIn: (p) => (p <= 0 ? 0 : 2 ** (10 * p - 10)),
  expoIo: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 2 ** (20 * p - 10) / 2 : (2 - 2 ** (-20 * p + 10)) / 2),
  back: (p, s = 1.9) => 1 + (s + 1) * (p - 1) ** 3 + s * (p - 1) ** 2,
  elastic: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : 2 ** (-10 * p) * Math.sin((p * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1),
  bounce: (p) => { const n = 7.5625, d = 2.75; if (p < 1 / d) return n * p * p; if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75; if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375; return n * (p -= 2.625 / d) * p + 0.984375; },
};
export const tween = (t, a, b, from, to, ease = E.io) => lerp(from, to, ease(seg(t, a, b)));
export function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
/** Smooth deterministic wobble in [-1, 1], used for handheld camera and idle motion. */
export const wob = (t, seed = 0) => (Math.sin(t * 1.13 + seed * 1.7) * 0.5 + Math.sin(t * 2.31 + seed * 4.1) * 0.3 + Math.sin(t * 4.07 + seed * 2.9) * 0.2);

/* ------------------------------------------------------------------ renderer + post */
const DOF_FRAG = /* glsl */`
#include <packing>
uniform sampler2D tColor; uniform sampler2D tDepth; uniform vec2 px; uniform float near; uniform float far;
uniform float focus; uniform float scale; uniform float maxBlur; uniform float ortho;
varying vec2 vUv;
float viewDepth(vec2 uv) { float d = texture2D(tDepth, uv).x; return -perspectiveDepthToViewZ(d, near, far); }
float blurSize(float depth) { float coc = clamp((1.0 / focus - 1.0 / depth) * scale, -1.0, 1.0); return abs(coc) * maxBlur; }
void main() {
  float cd = viewDepth(vUv);
  float cs = blurSize(cd);
  vec3 col = texture2D(tColor, vUv).rgb;
  if (maxBlur < 0.5) { gl_FragColor = vec4(col, 1.0); return; }
  float tot = 1.0;
  float radius = 0.9;
  float ang = 0.0;
  for (int i = 0; i < 160; i++) {
    if (radius >= maxBlur) break;
    vec2 tc = vUv + vec2(cos(ang), sin(ang)) * px * radius;
    vec3 sc = texture2D(tColor, tc).rgb;
    float sd = viewDepth(tc);
    float ss = blurSize(sd);
    if (sd > cd) ss = clamp(ss, 0.0, cs * 2.0);
    float m = smoothstep(radius - 0.5, radius + 0.5, ss);
    float lum = dot(sc, vec3(0.3, 0.59, 0.11));
    float w = 1.0 + smoothstep(0.9, 2.5, lum) * 2.0 * m;           // bright points bloom into bokeh discs
    col += mix(col / tot, sc, m) * w;
    tot += w;
    ang += 2.39996323;
    radius += 1.6 / radius;
  }
  gl_FragColor = vec4(col / tot, 1.0);
}`;

const FINAL_FRAG = /* glsl */`
uniform sampler2D tColor; uniform vec2 px; uniform float exposure; uniform float seed; uniform float grain; uniform float vig;
uniform float ca; uniform vec2 smear; uniform float lift; uniform float sat; uniform vec3 tint; uniform float fade;
varying vec2 vUv;
vec3 neutral(vec3 c) {
  const float start = 0.76; const float desat = 0.15;
  float x = min(c.r, min(c.g, c.b));
  float off = x < 0.08 ? x - 6.25 * x * x : 0.04;
  c -= off;
  float peak = max(c.r, max(c.g, c.b));
  if (peak < start) return c;
  float d = 1.0 - start;
  float np = 1.0 - d * d / (peak + d - start);
  c *= np / peak;
  float g = 1.0 - 1.0 / (desat * (peak - np) + 1.0);
  return mix(c, vec3(np), g);
}
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
vec3 fetch(vec2 uv) {
  vec2 d = (uv - 0.5);
  vec3 c;
  c.r = texture2D(tColor, uv - d * ca).r;
  c.g = texture2D(tColor, uv).g;
  c.b = texture2D(tColor, uv + d * ca).b;
  return c;
}
void main() {
  vec3 c = vec3(0.0);
  if (length(smear) > 0.0001) {             // whip-pan motion blur along the move
    for (int i = 0; i < 24; i++) { float k = float(i) / 23.0 - 0.5; c += fetch(vUv + smear * k); }
    c /= 24.0;
  } else c = fetch(vUv);
  c *= exposure * tint;
  c = neutral(c);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, sat);
  c = c + lift * (1.0 - c);
  vec2 q = vUv - 0.5; q.x *= ${(W / H).toFixed(4)};
  c *= 1.0 - vig * smoothstep(0.32, 0.95, length(q) * 1.25);
  c = srgb(clamp(c, 0.0, 1.0));
  float n = hash(vUv * vec2(1080.0, 1350.0) + seed * 17.13) - 0.5;
  c += n * grain * (1.0 - 0.6 * c);
  c *= 1.0 - fade;
  gl_FragColor = vec4(c, 1.0);
}`;

const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

export function createRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;

  const rtScene = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
  rtScene.depthTexture = new THREE.DepthTexture(W, H);
  rtScene.depthTexture.type = THREE.UnsignedIntType;
  const rtDof = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });

  const dof = new FullScreenQuad(new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: DOF_FRAG, depthTest: false, depthWrite: false,
    uniforms: { tColor: { value: rtScene.texture }, tDepth: { value: rtScene.depthTexture }, px: { value: new THREE.Vector2(1 / W, 1 / H) },
      near: { value: 0.1 }, far: { value: 1000 }, focus: { value: 10 }, scale: { value: 1 }, maxBlur: { value: 18 }, ortho: { value: 0 } },
  }));
  const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.35, 0.6, 0.92);
  const fin = new FullScreenQuad(new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FINAL_FRAG, depthTest: false, depthWrite: false,
    uniforms: { tColor: { value: rtDof.texture }, px: { value: new THREE.Vector2(1 / W, 1 / H) }, exposure: { value: 1 }, seed: { value: 0 },
      grain: { value: 0.05 }, vig: { value: 0.55 }, ca: { value: 0.0025 }, smear: { value: new THREE.Vector2() }, lift: { value: 0.0 },
      sat: { value: 1.0 }, tint: { value: new THREE.Vector3(1, 1, 1) }, fade: { value: 0 } },
  }));

  /** Renders one frame. look: { focus, scale, maxBlur, bloom, exposure, grain, vig, ca, smear:[x,y], lift, sat, tint:[r,g,b], fade, seed } */
  const gl = renderer.getContext();
  const stamp = (k, b) => { if (b) { gl.finish(); b[k] = performance.now(); } };
  function frame(scene, camera, look) {
    const b = look.bench ? {} : null;
    stamp('t0', b);
    renderer.setRenderTarget(rtScene);
    renderer.clear();
    renderer.render(scene, camera);
    stamp('scene', b);
    const u = dof.material.uniforms;
    u.near.value = camera.near; u.far.value = camera.far;
    u.focus.value = Math.max(0.05, look.focus); u.scale.value = look.scale ?? 1; u.maxBlur.value = (window.__dbg?.nodof ? 0 : (look.maxBlur ?? 16) * RES);
    renderer.setRenderTarget(rtDof);
    dof.render(renderer);
    stamp('dof', b);
    bloom.strength = window.__dbg?.nobloom ? 0 : look.bloom ?? 0.35;
    bloom.threshold = look.bloomThreshold ?? 0.92;
    if (bloom.strength > 0.001) bloom.render(renderer, null, rtDof, 0, false);
    stamp('bloom', b);
    const f = fin.material.uniforms;
    f.exposure.value = look.exposure ?? 1; f.seed.value = look.seed ?? 0; f.grain.value = look.grain ?? 0.05; f.vig.value = look.vig ?? 0.55;
    f.ca.value = look.ca ?? 0.0025; f.smear.value.set(...(look.smear || [0, 0])); f.lift.value = look.lift ?? 0; f.sat.value = look.sat ?? 1;
    f.tint.value.set(...(look.tint || [1, 1, 1])); f.fade.value = look.fade ?? 0;
    renderer.setRenderTarget(null);
    fin.render(renderer);
    stamp('final', b);
    if (b) window.__bench = { scene: b.scene - b.t0, dof: b.dof - b.scene, bloom: b.bloom - b.dof, final: b.final - b.bloom };
  }
  return { renderer, frame };
}

/* ------------------------------------------------------------------ textures */
export function canvasTex(w, h, draw, { srgb = true, repeat } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  t.userData.canvas = c; t.userData.g = g;
  return t;
}

/** Paper fibre: low-contrast value noise plus thousands of short fibres. Grey around 0.5, used as a bump map. */
export function paperBump(seed = 3) {
  const r = rng(seed);
  return canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i += 1) {               // soft blotches
      const x = r() * w; const y = r() * h; const s = 6 + r() * 30;
      g.fillStyle = `rgba(${r() < 0.5 ? 0 : 255},${r() < 0.5 ? 0 : 255},${r() < 0.5 ? 0 : 255},0.025)`;
      g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    }
    g.lineCap = 'round';
    for (let i = 0; i < 9000; i += 1) {               // fibres
      const x = r() * w; const y = r() * h; const a = r() * Math.PI; const l = 3 + r() * 14;
      g.strokeStyle = r() < 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.10)';
      g.lineWidth = 0.6 + r() * 0.9;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
    const id = g.getImageData(0, 0, w, h); const d = id.data;     // fine grain
    for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * 22; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    g.putImageData(id, 0, 0);
  }, { srgb: false, repeat: 1 });
}

let BUMP = null;
export const bump = () => (BUMP ||= paperBump());

/** Paper material. `printed` is an optional canvas texture for the top face. */
export function paper(color, { map, rough = 0.82, bumpScale = 1.2, emissive, emissiveIntensity = 0, repeat = 0.12, side, metal = 0, clearcoat } = {}) {
  const b = bump().clone(); b.needsUpdate = true; b.repeat.set(repeat, repeat);
  const opts = { color, roughness: rough, metalness: metal, bumpMap: b, bumpScale, side: side ?? THREE.FrontSide };
  if (map) opts.map = map;
  if (emissive) { opts.emissive = new THREE.Color(emissive); opts.emissiveIntensity = emissiveIntensity; }
  if (clearcoat) return new THREE.MeshPhysicalMaterial({ ...opts, clearcoat, clearcoatRoughness: 0.2 });
  return new THREE.MeshStandardMaterial(opts);
}

/* ------------------------------------------------------------------ geometry */
export function roundRectShape(w, h, r, { top = true, bottom = true } = {}) {
  const s = new THREE.Shape();
  const x0 = -w / 2; const y0 = -h / 2; const rt = top ? r : 0; const rb = bottom ? r : 0;
  s.moveTo(x0 + rb, y0);
  s.lineTo(x0 + w - rb, y0); if (rb) s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + rb);
  s.lineTo(x0 + w, y0 + h - rt); if (rt) s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - rt, y0 + h);
  s.lineTo(x0 + rt, y0 + h); if (rt) s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - rt);
  s.lineTo(x0, y0 + rb); if (rb) s.quadraticCurveTo(x0, y0, x0 + rb, y0);
  return s;
}

/**
 * A slab of card lying flat: top face at y = thickness, centred on x/z. `print` maps a canvas texture onto the top face with
 * correct orientation (texture up = -z). Returns a Group with .top (the printed mesh, if any).
 */
export function slab(w, d, { color = '#ffffff', edge = '#e9e6dc', thick = 0.12, radius = 0.6, print, rough, roundTop = true, roundBottom = true, cast = true } = {}) {
  const shape = roundRectShape(w, d, radius, { top: roundTop, bottom: roundBottom });
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 10 });
  geo.rotateX(-Math.PI / 2);          // shape xy -> world x,-z ; extrude along +y
  const g = new THREE.Group();
  const face = paper(color, { rough });
  const side = paper(edge, { rough: 0.9 });
  const m = new THREE.Mesh(geo, [face, side]);
  m.castShadow = cast; m.receiveShadow = true;
  g.add(m);
  if (print) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), paper('#ffffff', { map: print, rough: rough ?? 0.8 }));
    p.material.transparent = true; p.material.alphaTest = 0.02;
    p.rotation.x = -Math.PI / 2; p.position.y = thick + 0.004; p.receiveShadow = true;
    g.add(p); g.top = p;
  }
  g.userData.thick = thick;
  return g;
}

/* ------------------------------------------------------------------ type */
let FONT = null;
export async function loadFont(url) {
  const json = await (await fetch(url)).json();
  FONT = new FontLoader().parse(json);
  return FONT;
}

const glyphCache = new Map();
/**
 * Extruded letters, one mesh per letter so each can pop up on its own hinge (its baseline). Letter origin: bottom-centre of
 * the glyph at the front face; letters face +z. Returns { group, letters:[{mesh, x, w}], width }.
 */
export function word(str, { cap = 4, depth = 0.6, face = '#ffffff', side = '#dddddd', spacing = 0.06, bevel = 0.07, faceMat, sideMat, emissiveSide } = {}) {
  const H = FONT.generateShapes('H', 1);
  const hg = new THREE.ShapeGeometry(H); hg.computeBoundingBox();
  const capH = hg.boundingBox.max.y;
  const size = cap / capH;
  const fm = faceMat || paper(face, { rough: 0.62, bumpScale: 0.6 });
  const sm = sideMat || paper(side, { rough: 0.75, bumpScale: 0.4, emissive: emissiveSide, emissiveIntensity: emissiveSide ? 0.25 : 0 });
  const group = new THREE.Group();
  const letters = [];
  let x = 0;
  for (const ch of str) {
    const gl = FONT.data.glyphs[ch] || FONT.data.glyphs['?'];
    const adv = (gl.ha / FONT.data.resolution) * size;
    if (ch === ' ') { x += adv * 0.7; continue; }
    const key = `${ch}|${size}|${depth}|${bevel}`;
    let geo = glyphCache.get(key);
    if (!geo) {
      geo = new TextGeometry(ch, { font: FONT, size, depth, curveSegments: 7, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 3 });
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      geo.translate(-(bb.min.x + bb.max.x) / 2, 0, -depth);   // centre x, baseline at y=0, front face at z=0 (+bevel)
      geo = mergeVertices(geo, 1e-4); geo.computeVertexNormals();
      geo.computeBoundingBox();
      glyphCache.set(key, geo);
    }
    const w = geo.boundingBox.max.x - geo.boundingBox.min.x;
    const pivot = new THREE.Group();
    const mesh = new THREE.Mesh(geo, [fm, sm]);
    mesh.castShadow = true; mesh.receiveShadow = true;
    pivot.add(mesh);
    pivot.position.x = x + w / 2;
    group.add(pivot);
    letters.push({ pivot, mesh, x: x + w / 2, w, ch });
    x += Math.max(adv, w) + spacing * cap;
  }
  const width = x - spacing * cap;
  for (const l of letters) { l.pivot.position.x -= width / 2; l.x -= width / 2; }
  return { group, letters, width, cap };
}

/** Text printed onto a canvas: helper for receipts, cards, bubbles. */
export function font(px, { weight = 700, fam = 'Schibsted Grotesk', stretch } = {}) {
  return `${weight} ${px}px ${fam === 'disp' ? 'Anybody' : fam === 'mono' ? 'JB Mono' : fam}`;
}
export function setStretch(g, pct) { try { g.fontStretch = pct >= 120 ? 'extra-expanded' : pct >= 110 ? 'expanded' : pct >= 105 ? 'semi-expanded' : 'normal'; } catch {} }

export async function loadImage(url) {
  const img = new Image(); img.src = url; await img.decode(); return img;
}
export function imageTex(img) {
  const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t;
}
