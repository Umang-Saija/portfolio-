// Style frames for "THE LENS": bright studio sets in the site's colours, giant type, one glass sphere.
import * as THREE from 'three';
import { createRenderer, W, H } from './post.js';
import { glass, canvasTex, v3 } from './kit.js';

const F = Number(new URLSearchParams(location.search).get('f')) || 1;
await Promise.all([document.fonts.load('900 100px Anybody'), document.fonts.load('800 40px "JB Mono"'), document.fonts.load('600 40px "Schibsted Grotesk"')]);
const { renderer, frame } = createRenderer(document.getElementById('gl'));
renderer.shadowMap.type = THREE.PCFShadowMap;

const COL = { cobalt: '#2a3bff', sun: '#ffd84a', tangerine: '#ff5a1f', teal: '#0a8396', ink: '#0b0c12', chalk: '#f4f6fb', blush: '#ffb7cb' };

/** Environment for reflections: the studio's own colour all round, with soft boxes. */
function envFor(color) {
  const s = new THREE.Scene(); s.background = new THREE.Color(color).multiplyScalar(0.55);
  const box = (w, h, x, y, z, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(16, 6, 0, 14, 4, '#ffffff', 5); box(3, 14, -14, 4, 6, '#ffffff', 3); box(3, 14, 14, 4, -2, '#fff4e6', 2.2); box(40, 8, 0, -6, 0, color, 1.2);
  const pm = new THREE.PMREMGenerator(renderer); const t = pm.fromScene(s, 0.03).texture; pm.dispose(); return t;
}
/** Seamless studio sweep: floor curving up into a wall. */
function cyc(color, { width = 60, depth = 24, height = 22, r = 5 } = {}) {
  const profile = []; // (z, y) from front of floor to top of wall
  for (let i = 0; i <= 20; i += 1) profile.push([depth - (i / 20) * depth, 0]);
  for (let i = 1; i <= 24; i += 1) { const a = (i / 24) * Math.PI / 2; profile.push([-Math.sin(a) * r, r - Math.cos(a) * r]); }
  for (let i = 1; i <= 20; i += 1) profile.push([-r, r + (i / 20) * (height - r)]);
  const n = profile.length; const geo = new THREE.PlaneGeometry(width, 1, 60, n - 1); const p = geo.attributes.position;
  for (let j = 0; j < n; j += 1) for (let i = 0; i <= 60; i += 1) { const k = j * 61 + i; p.setXYZ(k, (i / 60 - 0.5) * width, profile[n - 1 - j][1], profile[n - 1 - j][0]); }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0, side: THREE.DoubleSide }));
  m.receiveShadow = true; return m;
}
/** Type printed on the wall (a plane a hair in front of it). */
function wallType(lines, { h = 3, color = '#f4f6fb', font = (px) => `900 ${px}px Anybody`, px = 300, stretch = 'extra-expanded', lh = 0.86, align = 'center', extra } = {}) {
  const probe = document.createElement('canvas').getContext('2d'); probe.font = font(px); try { probe.fontStretch = stretch; } catch {}
  const w = Math.ceil(Math.max(...lines.map((l) => probe.measureText(l).width)) + px * 0.2); const hpx = Math.ceil(px * (lines.length * lh + 0.25));
  const tex = canvasTex(w, hpx, (g) => { g.font = font(px); try { g.fontStretch = stretch; } catch {} g.fillStyle = color; g.textBaseline = 'alphabetic'; g.textAlign = align; lines.forEach((l, i) => g.fillText(l, align === 'center' ? w / 2 : px * 0.1, px * (0.86 + i * lh))); extra?.(g, w, hpx); });
  const ww = (w / hpx) * h;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(ww, h), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.75, alphaTest: 0.02 }));
  m.receiveShadow = true; return m;
}
function contact(r = 1.1, a = 0.55) {
  const t = canvasTex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, `rgba(0,0,10,${a})`); gr.addColorStop(0.35, `rgba(0,0,10,${a * 0.5})`); gr.addColorStop(1, 'rgba(0,0,10,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.004; return m;
}

const color = F === 2 ? COL.sun : COL.cobalt;
const scene = new THREE.Scene(); scene.background = new THREE.Color(color);
const env = envFor(color); scene.environment = env;
scene.add(cyc(color));
const hemi = new THREE.HemisphereLight('#ffffff', new THREE.Color(color).multiplyScalar(0.6), 1.6); scene.add(hemi);
const key = new THREE.DirectionalLight('#fff6ea', 2.4); key.position.set(-6, 14, 9); key.target.position.set(0, 0, -2);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 10; key.shadow.blurSamples = 16; key.shadow.bias = -0.0004;
Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 50 }); scene.add(key, key.target);
const R = 1.25;
const sphere = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 96), glass(env, { thickness: 2.6, ior: 1.52, dispersion: 6, att: '#ffffff', attDist: 30, rough: 0.0 }));
sphere.castShadow = true; scene.add(sphere);
const cam = new THREE.PerspectiveCamera(26, 16 / 9, 0.1, 200);
let look = { focus: 14, scale: 2, maxBlur: 6, bloom: 0.12, bloomThreshold: 1.6, streak: 0, bars: 0, grain: 0.03, vig: 0.28, ca: 0.001, sat: 1.0 };

if (F === 1) {
  const name = wallType(['UMANG', 'SAIJA'], { h: 6.4, px: 320 }); name.position.set(0, 5.4, -4.97); scene.add(name);
  const lab = wallType(['QA ANALYST · ANATTA DESIGN'], { h: 0.42, px: 120, font: (px) => `800 ${px}px "JB Mono"`, stretch: 'normal' }); lab.position.set(0, 1.55, -4.97); scene.add(lab);
  sphere.position.set(1.7, R, -1.2); const c = contact(1.6, 0.5); c.position.set(1.95, 0.004, -1.35); scene.add(c);
  cam.position.set(0, 3.6, 15.5); cam.lookAt(0, 3.4, -3);
  look.focus = 15.8;
} else if (F === 2) {
  // a receipt wall in fine print; one line of micro-text only legible through the lens
  const rec = wallType(['PARCEL & CO.'], { h: 0.9, px: 200, color: '#0b0c12' }); rec.position.set(-2.4, 7.2, -4.97); scene.add(rec);
  const rows = [['Linen shirt × 1', '$48.00'], ['Canvas tote × 1', '$22.00'], ['Subtotal', '$70.00'], ['Shipping', '$5.00'], ['Tax (8%)', '$5.60'], ['TOTAL', '$79.60']];
  rows.forEach(([a, b], i) => {
    const big = i === 5;
    const l = wallType([a], { h: big ? 0.62 : 0.46, px: 140, color: '#0b0c12', font: (px) => `${big ? 900 : 600} ${px}px ${big ? 'Anybody' : '"Schibsted Grotesk"'}`, stretch: big ? 'expanded' : 'normal', align: 'left' }); l.position.set(-4.6 + l.geometry.parameters.width / 2, 6.15 - i * 0.78 - (big ? 0.25 : 0), -4.97); scene.add(l);
    const r = wallType([b], { h: big ? 0.62 : 0.46, px: 140, color: '#0b0c12', font: (px) => `800 ${px}px "JB Mono"`, stretch: 'normal', align: 'left' }); r.position.set(0.4 - r.geometry.parameters.width / 2 + 2.2, 6.15 - i * 0.78 - (big ? 0.25 : 0), -4.97); scene.add(r);
  });
  const micro = wallType(['expected $80.60 · total is $1 short · BUG-01'], { h: 0.075, px: 120, color: '#d4142c', font: (px) => `800 ${px}px "JB Mono"`, stretch: 'normal' }); micro.position.set(0.9, 1.72, -4.97); scene.add(micro);
  const big = wallType(['MONEY'], { h: 2.6, px: 300, color: '#0b0c12' }); big.position.set(5.6, 3.0, -4.97); scene.add(big);
  sphere.position.set(1.1, R, -2.6 + 0.0); sphere.position.y = R; const c = contact(1.5, 0.45); c.position.set(1.35, 0.004, -2.75); scene.add(c);
  cam.position.set(-0.6, 2.2, 9.4); cam.lookAt(0.8, 2.1, -3.5);
  look.focus = 9.6; look.scale = 9.6 * 0.5; look.maxBlur = 8;
} else {
  const talk = wallType(["Let’s talk"], { h: 3.0, px: 320 }); talk.position.set(-1.0, 3.6, -4.97); scene.add(talk);
  const url = wallType(['UMANGSAIJA.IN'], { h: 0.5, px: 140, font: (px) => `800 ${px}px "JB Mono"`, stretch: 'normal', color: '#ffd84a' }); url.position.set(-1.0, 1.25, -4.97); scene.add(url);
  sphere.scale.setScalar(0.44); sphere.position.set(6.25, 0.55, -4.3); const c = contact(0.8, 0.5); c.position.set(6.35, 0.004, -4.38); scene.add(c);
  cam.position.set(0, 3.0, 15.5); cam.lookAt(0.6, 2.6, -3);
  look.focus = 19.5; look.scale = 2; look.maxBlur = 4;
}
cam.updateMatrixWorld();
window.go = () => { frame(scene, cam, look); renderer.getContext().finish(); return true; };
window.ok = true;
