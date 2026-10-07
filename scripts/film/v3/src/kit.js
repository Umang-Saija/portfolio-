// Building blocks for the v3 intro: studio light environment, materials, extruded type, light beams, particles, textures.
import * as THREE from 'three';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

export const PAL = { ink: '#0b0c12', sun: '#ffd84a', gold: '#ffb84a', cobalt: '#2a3bff', ice: '#9fc4ff', red: '#ff2d4b', chalk: '#f4f6fb', pass: '#17b26a' };

/* maths */
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const E = {
  lin: (p) => p, in: (p) => p * p * p, out: (p) => 1 - (1 - p) ** 3,
  io: (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2),
  io2: (p) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2),
  expoOut: (p) => (p >= 1 ? 1 : 1 - 2 ** (-10 * p)), expoIn: (p) => (p <= 0 ? 0 : 2 ** (10 * p - 10)),
  expoIo: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 2 ** (20 * p - 10) / 2 : (2 - 2 ** (-20 * p + 10)) / 2),
  back: (p, s = 1.7) => 1 + (s + 1) * (p - 1) ** 3 + s * (p - 1) ** 2,
  sine: (p) => -(Math.cos(Math.PI * p) - 1) / 2,
};
export const tween = (t, a, b, from, to, ease = E.io) => lerp(from, to, ease(seg(t, a, b)));
export function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
export const wob = (t, s = 0) => Math.sin(t * 1.13 + s * 1.7) * 0.5 + Math.sin(t * 2.31 + s * 4.1) * 0.3 + Math.sin(t * 4.07 + s * 2.9) * 0.2;
export const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* studio environment: soft boxes and strip lights, baked into a prefiltered map for reflections and refraction */
export function studioEnv(renderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color('#020205');
  const box = (w, h, x, y, z, color, intensity, ry = 0, rx = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.lookAt(0, 0, 0); s.add(m);
  };
  box(14, 3, 0, 12, -2, '#fff2dc', 6);             // overhead soft box, warm
  box(2, 16, -14, 2, 4, '#ffd9a0', 4);             // key strip left
  box(2, 16, 14, 2, -6, '#a9c4ff', 3.2);           // cool strip right
  box(30, 1.2, 0, -1, -16, '#ffb84a', 2.2);        // low horizon line behind (gold)
  box(6, 6, 6, 4, 14, '#ffffff', 1.4);             // front fill
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(s, 0.02).texture;
  pm.dispose();
  return env;
}

/* materials */
export const chrome = (env, tint = '#c9ced8', rough = 0.16) => new THREE.MeshPhysicalMaterial({ color: tint, metalness: 1, roughness: rough, envMap: env, envMapIntensity: 1.4, clearcoat: 1, clearcoatRoughness: 0.08 });
export const gold = (env, rough = 0.22) => new THREE.MeshPhysicalMaterial({ color: '#ffc46a', metalness: 1, roughness: rough, envMap: env, envMapIntensity: 1.5, clearcoat: 0.6 });
export const glass = (env, { tint = '#ffffff', thickness = 1.2, ior = 1.5, rough = 0.04, dispersion = 3, att = '#ffffff', attDist = 8, iri = 0 } = {}) => new THREE.MeshPhysicalMaterial({
  color: tint, metalness: 0, roughness: rough, transmission: 1, thickness, ior, dispersion, envMap: env, envMapIntensity: 1.3,
  attenuationColor: new THREE.Color(att), attenuationDistance: attDist, specularIntensity: 1, clearcoat: 1, clearcoatRoughness: 0.05,
  iridescence: iri, iridescenceIOR: 1.3, transparent: false,
});
export const blackGloss = (env) => new THREE.MeshPhysicalMaterial({ color: '#07070b', metalness: 0.2, roughness: 0.32, envMap: env, envMapIntensity: 0.55, clearcoat: 1, clearcoatRoughness: 0.18 });

/* type */
let FONT = null;
export async function loadFont(url) { FONT = new FontLoader().parse(await (await fetch(url)).json()); return FONT; }
const glyphCache = new Map();
/** Extruded letters, one mesh per letter, origin bottom-centre at the front face; letters face +z. */
export function word(str, { cap = 2, depth = 0.4, bevel = 0.05, spacing = 0.06, face, side } = {}) {
  const hg = new THREE.ShapeGeometry(FONT.generateShapes('H', 1)); hg.computeBoundingBox();
  const size = cap / hg.boundingBox.max.y;
  const group = new THREE.Group(); const letters = []; let x = 0;
  for (const ch of str) {
    const gl = FONT.data.glyphs[ch] || FONT.data.glyphs['?'];
    const adv = (gl.ha / FONT.data.resolution) * size;
    if (ch === ' ') { x += adv * 0.65; continue; }
    const key = `${ch}|${size.toFixed(4)}|${depth}|${bevel}`;
    let geo = glyphCache.get(key);
    if (!geo) {
      geo = new TextGeometry(ch, { font: FONT, size, depth, curveSegments: 8, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.85, bevelSegments: 4 });
      geo.computeBoundingBox(); const bb = geo.boundingBox;
      geo.translate(-(bb.min.x + bb.max.x) / 2, 0, -depth);
      geo = mergeVertices(geo, 1e-4); geo.computeVertexNormals(); geo.computeBoundingBox();
      glyphCache.set(key, geo);
    }
    const w = geo.boundingBox.max.x - geo.boundingBox.min.x;
    const pivot = new THREE.Group(); const mesh = new THREE.Mesh(geo, [face, side || face]);
    mesh.castShadow = true; mesh.receiveShadow = true; pivot.add(mesh);
    pivot.position.x = x + w / 2; group.add(pivot);
    letters.push({ pivot, mesh, x: x + w / 2, w, ch });
    x += Math.max(adv, w) + spacing * cap;
  }
  const width = x - spacing * cap;
  for (const l of letters) { l.pivot.position.x -= width / 2; l.x -= width / 2; }
  return { group, letters, width };
}

/* textures */
export function canvasTex(w, h, draw, { srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.userData.g = g; t.userData.canvas = c; return t;
}
export async function loadImage(url) { const i = new Image(); i.src = url; await i.decode(); return i; }
export function imageTex(img) { const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; }
export const glowTex = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.2, 'rgba(255,255,255,.6)'); r.addColorStop(0.5, 'rgba(255,255,255,.12)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });

/* a soft volumetric light cone: additive, brightest on its axis, fading with distance from the source */
export function beam(length = 20, radius = 3, color = '#ffe3b0', intensity = 1) {
  const geo = new THREE.CylinderGeometry(0.05, radius, length, 48, 24, true); geo.translate(0, -length / 2, 0);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { color: { value: new THREE.Color(color) }, intensity: { value: intensity }, len: { value: length } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vec4 wp = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-wp.xyz); vY = position.y; gl_Position = projectionMatrix*wp; }',
    fragmentShader: 'uniform vec3 color; uniform float intensity; uniform float len; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(vN, vV)), 2.2); float along = clamp(-vY/len, 0.0, 1.0); float a = f * (1.0-along) * (0.25 + 0.75*smoothstep(0.0,0.08,along)) * intensity; gl_FragColor = vec4(color*a, 1.0); }',
  });
  return new THREE.Mesh(geo, mat);
}

/* GPU-light particle cloud: positions are set from JS every frame (deterministic), drawn as soft additive points */
export function particles(n, { size = 0.06, color = '#ffd28a', opacity = 1 } = {}) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  geo.setAttribute('a', new THREE.BufferAttribute(new Float32Array(n).fill(1), 1));
  geo.setAttribute('col', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { size: { value: size }, color: { value: new THREE.Color(color) }, opacity: { value: opacity }, map: { value: glowTex }, scale: { value: 600 } },
    vertexShader: 'attribute float a; attribute vec3 col; uniform float size; uniform float scale; varying float vA; varying vec3 vC; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); float d = -mv.z; gl_PointSize = clamp(size*scale/max(0.1,d), 0.0, 10.0 * scale / 720.0); vA = a * smoothstep(0.4, 1.6, d); vC = col; gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 color; uniform float opacity; uniform sampler2D map; varying float vA; varying vec3 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(color*vC*t.rgb*vA*opacity, 1.0); }',
  });
  const p = new THREE.Points(geo, mat); p.frustumCulled = false;
  return p;
}
