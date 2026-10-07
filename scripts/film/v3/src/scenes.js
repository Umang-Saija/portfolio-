// GLASS: the eight scenes, their cameras and light, cut to the voiceover's own line timings.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { PAL, clamp, lerp, seg, E, tween, rng, wob, v3, studioEnv, chrome, gold, glass, word, canvasTex, loadImage, imageTex, beam, particles, glowTex } from './kit.js';
import { fracture } from './fracture.js';

const X = { name: 0, three: 1000, corr: 2000, gate: 3000, cons: 4000, drop: 5000 };

/* ------------------------------------------------------------------ helpers */
/** Adds a world-height scan to a material: nothing above `uScan` is lit; a hot line sits on the scan itself. */
function scanned(mat, uni) {
  const m = mat.clone();
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uni);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; uniform float uScan; uniform vec3 uEdge;')
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\nfloat rv = smoothstep(uScan + 0.03, uScan - 0.03, vWP.y);\ngl_FragColor.rgb = gl_FragColor.rgb * rv + uEdge * exp(-abs(vWP.y - uScan) * 34.0);');
  };
  m.customProgramCacheKey = () => `scan-${mat.uuid}`;
  return m;
}

/** A flat line of text printed into a texture. `reveal` (0..1 left to right) wipes it in with a hot write head. */
function textPlane(str, { h = 0.3, font = '800 120px "JB Mono"', color = [1, 1, 1], tracking = 0, pad = 30, align = 'center', glow = 1 } = {}) {
  const probe = document.createElement('canvas').getContext('2d'); probe.font = font;
  const size = parseInt(font.match(/(\d+)px/)[1], 10);
  const tw = probe.measureText(str).width + tracking * str.length;
  const cw = Math.ceil(tw + pad * 2); const ch = Math.ceil(size * 1.35);
  const tex = canvasTex(cw, ch, (g) => {
    g.font = font; g.fillStyle = '#fff'; g.textBaseline = 'middle';
    if (tracking) { let x = pad; for (const c of str) { g.fillText(c, x, ch / 2); x += g.measureText(c).width + tracking; } } else { g.textAlign = 'left'; g.fillText(str, pad, ch / 2); }
  });
  const w = (cw / ch) * h;
  const uni = { map: { value: tex }, color: { value: new THREE.Color(...color) }, reveal: { value: 1 }, opacity: { value: 1 }, glow: { value: glow } };
  const mat = new THREE.ShaderMaterial({
    uniforms: uni, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform sampler2D map; uniform vec3 color; uniform float reveal; uniform float opacity; uniform float glow; varying vec2 vUv; void main(){ float a = texture2D(map, vUv).a; float m = smoothstep(reveal + 0.002, reveal - 0.002, vUv.x); float head = exp(-abs(vUv.x - reveal) * 60.0) * step(0.001, reveal) * step(reveal, 0.999); vec3 c = color * (1.0 + head * 6.0 * glow); gl_FragColor = vec4(c * a * m * opacity + vec3(1.0, 0.75, 0.4) * head * a * 2.0 * glow, a * m * opacity); }',
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  const off = align === 'left' ? w / 2 : align === 'right' ? -w / 2 : 0;
  mesh.geometry.translate(off, 0, 0);
  mesh.userData.w = w;
  return { mesh, uni };
}

/** Black stone floor with real reflections, a soft blur, and an optional gold ripple. */
function stoneFloor(size, resW, resH) {
  const shader = {
    name: 'StoneFloor',
    uniforms: { color: { value: new THREE.Color('#050508') }, tDiffuse: { value: null }, textureMatrix: { value: null }, strength: { value: 0.32 }, blur: { value: 0.004 },
      ripple: { value: -1 }, rippleC: { value: new THREE.Vector2() }, rippleCol: { value: new THREE.Color(4, 2.6, 1.0) } },
    vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vWP; void main(){ vUv = textureMatrix * vec4(position, 1.0); vWP = (modelMatrix*vec4(position,1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 color; uniform sampler2D tDiffuse; uniform float strength; uniform float blur; uniform float ripple; uniform vec2 rippleC; uniform vec3 rippleCol; varying vec4 vUv; varying vec3 vWP;
      void main(){
        vec2 uv = vUv.xy / vUv.w; vec3 r = vec3(0.0);
        for (int i = 0; i < 8; i++) { float a = float(i) * 0.785; r += texture2D(tDiffuse, uv + vec2(cos(a), sin(a)) * blur).rgb; }
        r = r / 8.0 * 0.6 + texture2D(tDiffuse, uv).rgb * 0.4;
        vec3 c = color + r * strength;
        if (ripple > 0.0) { float d = length(vWP.xz - rippleC); float ring = exp(-pow((d - ripple) * 3.2, 2.0)) * exp(-ripple * 0.32); c += rippleCol * ring * 0.9; }
        gl_FragColor = vec4(c, 1.0);
      }`,
  };
  const f = new Reflector(new THREE.PlaneGeometry(size, size), { textureWidth: resW, textureHeight: resH, clipBias: 0.003, shader, multisample: 0 });
  f.rotation.x = -Math.PI / 2;
  return f;
}

/* ------------------------------------------------------------------ build */
export async function buildScenes(renderer, timing, W, H) {
  const L = timing.lines.map((l) => ({ ...l }));
  const S = (i) => L[i].start; const Ed = (i) => L[i].end;
  // word times inside a line, by character position (the voice is close to an even pace)
  const at = (i, word, nth = 0) => { const s = L[i].show; let idx = -1; for (let k = 0; k <= nth; k += 1) idx = s.indexOf(word, idx + 1); return S(i) + (Ed(i) - S(i)) * (Math.max(0, idx) / s.length); };
  const T = {
    a: 0, b: S(0) - 0.16, c: S(2) - 0.25, d: S(3) - 0.2, e: S(4) - 0.2, f: S(5) - 0.25, g: S(6) - 0.3, h: S(7) - 0.02, end: timing.total,
  };
  const scene = new THREE.Scene();
  const env = studioEnv(renderer);
  scene.environment = env;
  scene.background = new THREE.Color('#010104');
  scene.fog = new THREE.FogExp2('#010104', 0.035);
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.05, 600);
  const events = []; const ev = (t, type, extra) => events.push({ t: Math.round(t * 1000) / 1000, type, ...extra });

  const hemi = new THREE.HemisphereLight('#7f95c8', '#0b0806', 0.25); scene.add(hemi);
  const key = new THREE.SpotLight('#ffe0b0', 0, 0, 0.42, 0.75, 1.2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0002; key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const rim = new THREE.SpotLight('#86a6ff', 0, 0, 0.6, 0.8, 1.2); scene.add(rim, rim.target);
  const look = {};
  const groups = {};
  const area = (k) => { const g = new THREE.Group(); g.position.x = X[k]; scene.add(g); groups[k] = g; return g; };
  const fx = particles(2400, { size: 0.028, color: '#ffd9a0', opacity: 0.55 }); scene.add(fx);
  const fxSeed = []; { const r = rng(9); for (let i = 0; i < 2400; i += 1) fxSeed.push([r() * 2 - 1, r(), r() * 2 - 1, r() * 6.28, 0.3 + r()]); }
  const dust = (cx, cy, cz, t, spread = 9, freeze = false) => {
    const a = fx.geometry.attributes.position; const tt = freeze ? 0 : t;
    for (let i = 0; i < 2400; i += 1) { const [x, y, z, ph, sp] = fxSeed[i]; a.setXYZ(i, cx + x * spread + Math.sin(tt * 0.21 * sp + ph) * 0.4, cy + y * spread * 0.45 + Math.sin(tt * 0.17 * sp + ph * 2) * 0.3, cz + z * spread + Math.cos(tt * 0.19 * sp + ph) * 0.4); }
    a.needsUpdate = true;
  };

  /* ============================================================ A + B: the name */
  const gName = area('name');
  const nameFloor = stoneFloor(80, Math.round(W / 2), Math.round(H / 2)); gName.add(nameFloor);
  const scanU = { uScan: { value: -1 }, uEdge: { value: new THREE.Color(5.0, 3.2, 1.2) } };
  const nm = word('UMANG SAIJA', { cap: 1.55, depth: 0.55, bevel: 0.065, spacing: 0.07, face: scanned(chrome(env, '#aab0bd', 0.09), scanU), side: scanned(gold(env, 0.16), scanU) });
  nm.group.position.set(0, 0.02, 0); gName.add(nm.group);
  const laser = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 34, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 6, 2.6) }));
  laser.rotation.z = Math.PI / 2; gName.add(laser);
  const laserLight = new THREE.PointLight('#ffcf80', 0, 9, 1.6); gName.add(laserLight);
  const spark = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(6, 4, 2), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); gName.add(spark);
  const sub = textPlane('QA ANALYST  ·  ANATTA DESIGN', { h: 0.34, font: '800 110px "JB Mono"', color: [3.2, 2.2, 1.0], tracking: 14 });
  sub.mesh.position.set(0, -0.0, 1.05); sub.mesh.rotation.x = -Math.PI / 2 + 0.0; gName.add(sub.mesh);
  const horizon = new THREE.Mesh(new THREE.PlaneGeometry(120, 1.2), new THREE.MeshBasicMaterial({ map: canvasTex(16, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,190,90,0)'); gr.addColorStop(0.5, 'rgba(255,190,90,1)'); gr.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(0.5, 0.36, 0.2) }));
  horizon.position.set(0, 0.5, -40); gName.add(horizon);
  ev(0.3, 'spark'); ev(T.b + 0.05, 'scan'); ev(at(1, 'QA') - 0.05, 'etch', { dur: 1.4 });

  /* ============================================================ C: three glass artefacts */
  const gThree = area('three');
  const threeFloor = stoneFloor(80, Math.round(W / 2), Math.round(H / 2)); gThree.add(threeFloor);
  const warmGlass = glass(env, { thickness: 0.9, dispersion: 4, att: '#ffe2b0', attDist: 3.5 });
  const iceGlass = glass(env, { thickness: 0.8, dispersion: 5, att: '#a9c8ff', attDist: 3 });
  const clearGlass = glass(env, { thickness: 1.6, dispersion: 6, att: '#e9f0ff', attDist: 5 });
  // shopping bag: body plus two arched handles
  const bagParts = [new THREE.BoxGeometry(1.45, 1.75, 0.72, 9, 11, 5)];
  for (const z of [0.2, -0.2]) { const hdl = new THREE.TorusGeometry(0.38, 0.045, 10, 40, Math.PI); hdl.translate(0, 0.875, z); bagParts.push(hdl); }
  const bag = fracture(bagParts, warmGlass, { shards: 60, seed: 3, impact: v3(0.4, 0.3, 0.36), speed: 2.4 });
  // API graph: glass nodes and rods
  const nodes = [[0, 0.9, 0], [-0.9, 0.35, 0.25], [0.95, 0.45, -0.2], [-0.45, -0.55, -0.2], [0.55, -0.6, 0.3], [0, -0.05, 0.75], [0.1, 0.15, -0.8]];
  const links = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [5, 0], [5, 3], [5, 4], [6, 1], [6, 2], [6, 4]];
  const apiParts = nodes.map((p) => new THREE.IcosahedronGeometry(0.24, 3).translate(...p));
  for (const [a, b] of links) {
    const pa = v3(...nodes[a]); const pb = v3(...nodes[b]); const len = pa.distanceTo(pb);
    const c = new THREE.CylinderGeometry(0.035, 0.035, len, 10, 6);
    const q = new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), pb.clone().sub(pa).normalize());
    c.applyQuaternion(q); const m = pa.clone().add(pb).multiplyScalar(0.5); c.translate(m.x, m.y, m.z); apiParts.push(c);
  }
  const api = fracture(apiParts, iceGlass, { shards: 46, seed: 5, impact: v3(0.2, 0.4, 0.5), speed: 2.6 });
  // AI: a glass sphere with a mind of light inside
  const ai = fracture([new THREE.IcosahedronGeometry(0.95, 5)], clearGlass, { shards: 80, seed: 7, impact: v3(0.5, 0.45, 0.65), speed: 2.2 });
  const arts = [
    { f: bag, x: -3.3, name: 'SHOPIFY STORES', word: at(2, 'Shopify'), tint: '#ffd9a0' },
    { f: api, x: 0, name: 'APIs', word: at(2, 'APIs'), tint: '#a9c8ff' },
    { f: ai, x: 3.3, name: 'IN-HOUSE AI', word: at(2, 'AI'), tint: '#ffffff' },
  ];
  const BASEY = 1.55;
  for (const a of arts) {
    const g = new THREE.Group(); g.position.set(a.x, BASEY, 0); g.add(a.f.mesh, a.f.lines); gThree.add(g); a.g = g;
    a.f.resolution(W, H);
    const lb = textPlane(a.name, { h: 0.2, font: '800 100px "JB Mono"', color: [2.4, 2.0, 1.4], tracking: 16 });
    lb.mesh.rotation.x = -Math.PI / 2; lb.mesh.position.set(a.x, 0.005, 1.25); gThree.add(lb.mesh); a.lb = lb;
    const bm = beam(9, 1.6, a.tint, 0.22); bm.position.set(a.x, 9.5, 0.2); gThree.add(bm); a.beam = bm;
    ev(a.word, 'on');
  }
  // the AI's inner light
  const mind = particles(1600, { size: 0.03, color: '#ffffff', opacity: 0.9 }); gThree.add(mind);
  const mindSeed = []; { const r = rng(17); for (let i = 0; i < 1600; i += 1) { const u = r() * 2 - 1; const th = r() * 6.283; const rad = Math.cbrt(r()) * 0.72; mindSeed.push([Math.sqrt(1 - u * u) * Math.cos(th) * rad, u * rad, Math.sqrt(1 - u * u) * Math.sin(th) * rad, r(), r() < 0.5 ? 1 : 0]); } }
  { const c = mind.geometry.attributes.col; for (let i = 0; i < 1600; i += 1) { if (mindSeed[i][4]) c.setXYZ(i, 0.45, 0.55, 1.6); else c.setXYZ(i, 1.6, 1.1, 0.5); } c.needsUpdate = true; }
  // API pulses running along the rods
  const pulses = particles(44, { size: 0.09, color: '#ffd28a', opacity: 1 }); gThree.add(pulses);
  const tCrack = at(2, 'before') - 0.15; const tShatter = tCrack + 0.75; const tRewind = tShatter + 0.95; const tWhole = Math.min(T.d - 0.2, tRewind + 0.95);
  ev(tCrack, 'crack'); ev(tShatter, 'shatter'); ev(tRewind, 'rewind'); ev(tWhole, 'seal');

  /* ============================================================ D: the corridor */
  const gCorr = area('corr');
  const paneGlass = glass(env, { thickness: 0.15, dispersion: 2, att: '#c8d6ff', attDist: 6, rough: 0.06 });
  const panes = [];
  const paneDefs = [
    { z: -14, x: -2.4, ry: 0.32, big: 'SEP 2022', small: 'QA ENGINEER · ASTOUND DIGITAL', t: at(3, 'nearly') },
    { z: -30, x: 2.5, ry: -0.32, big: 'JUL 2025', small: 'CONSULTANT QA ENGINEER', t: at(3, 'Astound') },
    { z: -46, x: -2.2, ry: 0.28, big: 'COMMERCE', small: 'SALESFORCE B2B · SFCC', t: at(3, 'commerce') },
    { z: -58, x: 2.3, ry: -0.28, big: 'DATA', small: 'DATA CLOUD · SNOWFLAKE', t: at(3, 'data') },
    { z: -70, x: -2.2, ry: 0.28, big: 'AI', small: 'AGENTFORCE', t: at(3, 'AI') },
    { z: -84, x: 2.4, ry: -0.3, big: 'SALESFORCE', small: 'COMMERCE · DATA · AGENTS', t: at(3, 'Salesforce') },
    { z: -98, x: -2.4, ry: 0.3, big: 'SHOPIFY', small: 'THEMES · APPS · CHECKOUT', t: at(3, 'Shopify') },
  ];
  for (const p of paneDefs) {
    const g = new THREE.Group(); g.position.set(p.x, 1.7, p.z); g.rotation.y = p.ry;
    const m = new THREE.Mesh(new RoundedBoxGeometry(4.6, 2.6, 0.08, 3, 0.12), paneGlass); g.add(m);
    const big = textPlane(p.big, { h: p.big.length > 6 ? 0.62 : 0.9, font: '900 150px Anybody', color: [3.0, 2.2, 1.1], tracking: 6 });
    big.mesh.position.set(0, 0.25, 0.06); g.add(big.mesh);
    const small = textPlane(p.small, { h: 0.17, font: '800 90px "JB Mono"', color: [1.6, 1.7, 2.2], tracking: 14 });
    small.mesh.position.set(0, -0.6, 0.06); g.add(small.mesh);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.64, 0.02, 0.1), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, 0.9) })); frame.position.set(0, -1.32, 0); g.add(frame);
    gCorr.add(g); panes.push({ ...p, g, big, small });
    ev(p.t - 0.35, 'pane');
  }
  const strips = new THREE.Group(); gCorr.add(strips);
  for (let i = 0; i < 46; i += 1) {
    const side = i % 2 ? 1 : -1; const z = -i * 2.6 - 4;
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 3.6, 0.03), new THREE.MeshBasicMaterial({ color: i % 4 < 2 ? new THREE.Color(2.4, 1.6, 0.7) : new THREE.Color(0.7, 0.9, 2.4) }));
    s.position.set(side * 6.2, 1.8, z); strips.add(s);
    const f = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.012, 0.012), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 0.42, 0.3) })); f.position.set(0, 0.01, z); strips.add(f);
  }
  const streaks = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(500 * 6), 3)), new THREE.LineBasicMaterial({ color: new THREE.Color(2.2, 1.8, 1.2), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
  streaks.frustumCulled = false; gCorr.add(streaks);
  const stSeed = []; { const r = rng(23); for (let i = 0; i < 500; i += 1) stSeed.push([(r() - 0.5) * 14, r() * 4.5, -r() * 120, 0.5 + r()]); }
  // camera z along the corridor, slowing as each pane is read
  const camZkeys = [[T.d, 6], ...paneDefs.map((p) => [p.t + 0.05, p.z + 6.5]), [T.e + 0.05, -112]];

  /* ============================================================ E: the production gate */
  const gGate = area('gate');
  const wall = new THREE.Mesh(new THREE.BoxGeometry(40, 16, 0.35), glass(env, { thickness: 0.35, dispersion: 1, att: '#9fb6ff', attDist: 4, rough: 0.05 }));
  wall.position.set(0, 8, 0); gGate.add(wall);
  const prodText = textPlane('PRODUCTION', { h: 1.05, font: '900 160px Anybody', color: [1.2, 1.3, 1.6], tracking: 40, glow: 0 });
  prodText.mesh.position.set(0, 5.9, 0.2); gGate.add(prodText.mesh);
  const gateLine = new THREE.Mesh(new THREE.BoxGeometry(40, 0.03, 0.03), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.8, 1.2) })); gateLine.position.set(0, 5.1, 0.2); gGate.add(gateLine);
  const NS = 2600; const swarmR = rng(31);
  const t0s = S(4) - 0.3; const t1s = at(4, 'reached') + 0.2;
  const sw = Array.from({ length: NS }, (_, i) => {
    const tHit = t0s + 0.35 + Math.pow(swarmR(), 0.8) * (t1s - t0s - 0.35);
    const sp = 14 + swarmR() * 14; const x = (swarmR() - 0.5) * 30; const y = 0.6 + swarmR() * 11;
    return { tHit, sp, x, y, dx: (swarmR() - 0.5) * 2, dy: (swarmR() - 0.5) * 1.2, ring: i % 4 === 0 };
  });
  const swarm = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(NS * 6), 3)), new THREE.LineBasicMaterial({ color: new THREE.Color(5, 0.5, 0.7), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  swarm.frustumCulled = false; gGate.add(swarm);
  const heads = particles(NS, { size: 0.12, color: '#ff2d4b', opacity: 1.6 }); gGate.add(heads);
  // impact rings on the glass
  const rings = sw.filter((s) => s.ring);
  const ringGeo = new THREE.PlaneGeometry(1, 1);
  const ringMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 } },
    vertexShader: 'attribute vec4 aHit; uniform float uT; varying vec2 vUv; varying float vA; void main(){ vUv = uv - 0.5; float age = uT - aHit.z; vA = age; float s = (0.15 + clamp(age, 0.0, 0.6) * 2.2) * aHit.w; vec3 p = vec3(aHit.x + position.x * s, aHit.y + position.y * s, 0.2); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
    fragmentShader: 'varying vec2 vUv; varying float vA; void main(){ if (vA < 0.0 || vA > 0.6) discard; float d = length(vUv) * 2.0; float ring = exp(-pow((d - 0.8) * 9.0, 2.0)); float core = exp(-d * 6.0) * exp(-vA * 14.0); float fade = 1.0 - vA / 0.6; gl_FragColor = vec4(vec3(4.0, 0.45, 0.6) * (ring * 0.9 + core * 3.0) * fade, 1.0); }' });
  const ringMesh = new THREE.InstancedMesh(ringGeo, ringMat, rings.length);
  const aHit = new Float32Array(rings.length * 4); rings.forEach((s, i) => aHit.set([s.x + s.dx * 0, s.y, s.tHit, 0.6 + (i % 5) * 0.12], i * 4));
  ringGeo.setAttribute('aHit', new THREE.InstancedBufferAttribute(aHit, 4));
  for (let i = 0; i < rings.length; i += 1) ringMesh.setMatrixAt(i, new THREE.Matrix4());
  ringMesh.frustumCulled = false; gGate.add(ringMesh);
  const redGlow = new THREE.PointLight('#ff2d4b', 0, 30, 1.2); redGlow.position.set(0, 5, -4); gGate.add(redGlow);
  const zero = word('0', { cap: 3.2, depth: 0.7, bevel: 0.09, face: gold(env, 0.14) });
  zero.group.position.set(0, 0, 3.2); gGate.add(zero.group);
  const zeroLbl = textPlane('P1 BUGS IN PRODUCTION', { h: 0.28, font: '800 100px "JB Mono"', color: [2.6, 2.0, 1.2], tracking: 18 });
  zeroLbl.mesh.position.set(0, 0.45, 3.6); gGate.add(zeroLbl.mesh);
  const tBig = at(4, 'single') + 0.05;
  for (let k = 0; k < 14; k += 1) ev(t0s + 0.45 + k * ((tBig - t0s - 0.45) / 14), 'hits');
  ev(tBig, 'bighit'); ev(at(4, 'reached'), 'zero');

  /* ============================================================ F: eleven certifications in glass */
  const gCons = area('cons');
  const certNames = ['istqb-ctfl', 'salesforce-administrator', 'data-cloud-consultant', 'agentforce-specialist', 'b2b-commerce-admin', 'salesforce-ai-associate', 'salesforce-business-analyst', 'copado-robotic-testing', 'shopify-solution-planning', 'claude-architect', 'salesforce-associate'];
  const base = '../../../public/assets/v4/stickers/';
  const imgs = await Promise.all([...certNames, 'agentforce-legend'].map((n) => loadImage(`${base}${n}.webp`)));
  const blockGlass = glass(env, { thickness: 0.4, dispersion: 3, att: '#ffffff', attDist: 10, rough: 0.03 });
  const blocks = [];
  const RING = 3.5; const CY = 2.3;
  imgs.forEach((img, i) => {
    const legendB = i === 11;
    const s = legendB ? 2.0 : 1.18;
    const g = new THREE.Group();
    const b = new THREE.Mesh(new RoundedBoxGeometry(s, s, s * 0.26, 4, s * 0.07), blockGlass); g.add(b);
    const tex = imageTex(img);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(s * 0.78 * (img.width / img.height), s * 0.78), new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.4, roughness: 0.5, envMap: env, envMapIntensity: 0.6, emissive: new THREE.Color('#ffffff'), emissiveMap: tex, emissiveIntensity: 0.35 }));
    g.add(pl);
    gCons.add(g);
    const ang = Math.PI / 2 - (i / 11) * Math.PI * 2;
    blocks.push({ g, i, legend: legendB, ang, home: legendB ? v3(0, CY, 0.4) : v3(Math.cos(ang) * RING, CY + Math.sin(ang) * RING, 0) });
  });
  const eleven = word('11', { cap: 4.2, depth: 0.6, bevel: 0.08, face: chrome(env, '#5b6070', 0.12), side: gold(env, 0.2) });
  eleven.group.position.set(0, CY - 2.1, -4.2); gCons.add(eleven.group);
  const legendLbl = textPlane('2×  AGENTBLAZER LEGEND', { h: 0.22, font: '800 100px "JB Mono"', color: [3.2, 2.3, 1.0], tracking: 16 });
  legendLbl.mesh.position.set(0, CY - 1.45, 0.75); gCons.add(legendLbl.mesh);
  const raysTex = canvasTex(512, 512, (g, w) => { const c = w / 2; for (let k = 0; k < 28; k += 1) { const a = (k / 28) * Math.PI * 2; const gr = g.createLinearGradient(c, c, c + Math.cos(a) * c, c + Math.sin(a) * c); gr.addColorStop(0, 'rgba(255,220,150,.9)'); gr.addColorStop(1, 'rgba(255,220,150,0)'); g.strokeStyle = gr; g.lineWidth = 3 + (k % 3) * 2; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * c, c + Math.sin(a) * c); g.stroke(); } });
  const rays = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: raysTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(1.6, 1.2, 0.7) }));
  rays.position.set(0, CY, -0.6); gCons.add(rays);
  const tIstqb = S(5) + 0.05; const tEleven = at(5, 'eleven'); const tLegend = at(5, 'Salesforce') - 0.2;
  ev(tIstqb, 'block'); for (let i = 1; i < 11; i += 1) ev(tEleven - 0.35 + i * 0.08, 'block'); ev(tLegend, 'legend');

  /* ============================================================ G + H: the drop, and the landing */
  const gDrop = area('drop');
  const dropFloor = stoneFloor(90, Math.round(W / 2), Math.round(H / 2)); gDrop.add(dropFloor);
  const orb = fracture([new THREE.IcosahedronGeometry(0.62, 5)], clearGlass, { shards: 60, seed: 41, impact: v3(0.3, 0.4, 0.5) });
  orb.resolution(W, H); orb.setT(0); orb.setCracks(9, [3.2, 2.1, 0.8], 1.6);
  const orbG = new THREE.Group(); orbG.add(orb.mesh, orb.lines); gDrop.add(orbG);
  const dropBeam = beam(14, 2.4, '#ffe2b8', 0.3); dropBeam.position.set(0, 14, 0); gDrop.add(dropBeam);
  const gridMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uS: { value: 0 }, uA: { value: 0 } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform float uS; uniform float uA; varying vec3 vP; void main(){ vec3 n = normalize(vP); float lat = asin(n.y); float lon = atan(n.z, n.x); float g = max(smoothstep(0.93, 1.0, abs(cos(lat * 12.0))), smoothstep(0.93, 1.0, abs(cos(lon * 12.0)))); float band = exp(-pow((n.y - uS) * 9.0, 2.0)); gl_FragColor = vec4(vec3(3.2, 2.2, 0.9) * (g * (0.25 + band * 2.0) + band * 0.25) * uA, 1.0); }' });
  const grid = new THREE.Mesh(new THREE.SphereGeometry(0.72, 64, 48), gridMat); orbG.add(grid);
  const talk = word('Let’s talk.', { cap: 0.95, depth: 0.32, bevel: 0.045, spacing: 0.05, face: chrome(env, '#c0c6d2', 0.08), side: gold(env, 0.16) });
  talk.group.position.set(0, 0, -2.6); gDrop.add(talk.group);
  const url = textPlane('umangsaija.in', { h: 0.36, font: '800 120px "JB Mono"', color: [3.4, 2.5, 1.1], tracking: 8 });
  url.mesh.rotation.x = -Math.PI / 2; url.mesh.position.set(0, 0.006, -1.0); gDrop.add(url.mesh);
  const tFreeze = T.h - 0.62; const tLand = T.h + 0.2;
  ev(T.g + 0.05, 'fall'); ev(tFreeze, 'freeze'); ev(tLand, 'land'); ev(tLand + 0.4, 'title');

  // point sizes follow the render size
  scene.traverse((o) => { if (o.isPoints && o.material.uniforms?.scale) o.material.uniforms.scale.value = H * 0.85; });

  /* ============================================================ captions + corner marks */
  const capEl = document.getElementById('cap'); const tcEl = document.getElementById('tc'); const trEl = document.getElementById('tr');

  /* ============================================================ per-frame */
  const tmp = new THREE.Vector3();
  function setCam(pos, target, fov, focusPt, k = 1.0, maxBlur = 12, roll = 0) {
    camera.position.copy(pos); camera.fov = fov; camera.up.set(Math.sin(roll), Math.cos(roll), 0);
    camera.lookAt(target); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
    const f = Math.max(0.2, tmp.copy(focusPt).sub(pos).dot(fwd));
    look.focus = f; look.scale = f * k; look.maxBlur = maxBlur;
  }
  const hand = (t, a = 1) => v3(wob(t, 1) * 0.025 * a, wob(t, 2) * 0.02 * a, wob(t, 3) * 0.015 * a);
  const W0 = (k, x, y, z) => v3(X[k] + x, y, z);
  function lights({ kx, ky, kz, tx, ty, tz, ki, ka = 0.42, rx, ry, rz, ri }) {
    key.position.set(kx, ky, kz); key.target.position.set(tx, ty, tz); key.intensity = ki; key.angle = ka;
    rim.position.set(rx, ry, rz); rim.target.position.set(tx, ty, tz); rim.intensity = ri;
  }

  function update(t) {
    Object.assign(look, { bloom: 0.55, bloomThreshold: 1.0, bloomRadius: 0.7, exposure: 1.0, grain: 0.035, vig: 0.62, ca: 0.0018, smear: [0, 0], lift: 0.0, sat: 1.05, tint: [1, 1, 1], fade: 0, streak: 0.9, streakThresh: 1.4, streakLen: 7, streakTint: [1.0, 0.78, 0.5], bars: 0.085, flash: 0, seed: Math.round(t * 30) });
    for (const k of Object.keys(groups)) groups[k].visible = false;
    fx.visible = true; key.castShadow = true;
    // captions in the letterbox
    let cap = ''; let ca = 0;
    for (const l of L) { if (t >= l.start - 0.1 && t <= l.end + 0.35) { cap = l.show; ca = clamp(Math.min((t - l.start + 0.1) / 0.15, (l.end + 0.35 - t) / 0.2)); } }
    capEl.textContent = cap; capEl.style.opacity = String(ca);
    const corner = seg(t, 1.0, 1.6) * (1 - seg(t, T.h, T.h + 0.4));
    tcEl.style.opacity = String(corner); trEl.style.opacity = String(corner);

    /* ---------------- A + B: name */
    if (t < T.c) {
      const g = groups.name; g.visible = true;
      const sY = tween(t, T.b - 0.05, T.b + 1.15, -0.25, 2.05, E.io);
      scanU.uScan.value = t < T.b - 0.05 ? -1 : sY;
      const lineA = seg(t, 0.32, 1.05);
      laser.visible = t > 0.28 && t < T.b + 1.4;
      laser.scale.y = E.expoOut(lineA) * (1 - seg(t, T.b + 1.15, T.b + 1.4));
      laser.position.set(0, t < T.b - 0.05 ? 0.06 : sY, 0.55);
      laserLight.position.set(0, laser.position.y, 1.2); laserLight.intensity = laser.visible ? 40 * laser.scale.y : 0;
      spark.position.set(0, 0.06, 0.6); const sk = seg(t, 0.25, 0.45) * (1 - seg(t, 0.9, 1.3)); spark.scale.setScalar(0.6 + sk * 1.4); spark.material.opacity = sk;
      const etch0 = at(1, 'QA') - 0.05; sub.uni.reveal.value = seg(t, etch0, etch0 + 1.4);
      const lightUp = seg(t, T.b + 0.6, T.b + 1.6);
      lights({ kx: -5, ky: 9, kz: 7, tx: 0, ty: 0.8, tz: 0, ki: 34 * lightUp, rx: 6, ry: 4, rz: -7, ri: 26 * lightUp });
      hemi.intensity = 0.06 + 0.2 * lightUp;
      horizon.material.color.setRGB(0.5 * lightUp, 0.36 * lightUp, 0.2 * lightUp);
      dust(0, 0, 0, t, 8); fx.material.uniforms.opacity.value = 0.45 * lightUp;
      const p = E.io(seg(t, 0, T.c));
      if (t < T.b + 1.9) {
        const q = E.sine(seg(t, 0, T.b + 1.9));
        setCam(v3(lerp(-0.5, 0.3, q), lerp(0.42, 0.95, q), lerp(23.5, 19.0, q)).add(hand(t)), v3(0, lerp(0.15, 0.78, q), 0), 30, v3(0, 0.8, 0.3), 0.55, 10);
      } else {
        const q = E.io(seg(t, T.b + 1.9, T.c));
        const ang = lerp(0.04, 0.62, q);
        setCam(v3(Math.sin(ang) * lerp(19.0, 8.2, q), lerp(0.95, 1.25, q), Math.cos(ang) * lerp(19.0, 8.2, q)).add(hand(t)), v3(lerp(0, 1.5, q), lerp(0.78, 0.55, q), lerp(0, 0.6, q)), lerp(30, 32, q), v3(lerp(0, 1.8, q), 0.5, lerp(0.3, 1.0, q)), 1.0, 12);
      }
      // transition: the laser whips across the lens
      const wp = seg(t, T.c - 0.28, T.c); look.flash = Math.sin(wp * Math.PI) * 0.7; look.smear = [Math.sin(wp * Math.PI) * 0.05, 0];
      look.fade = t < 0.3 ? 1 : 0;
      look.streak = 1.1;
      void p;
      return look;
    }

    /* ---------------- C: three artefacts */
    if (t < T.d) {
      const g = groups.three; g.visible = true;
      for (const a of arts) {
        const on = seg(t, a.word - 0.15, a.word + 0.35);
        a.beam.material.uniforms.intensity.value = 0.24 * on;
        a.lb.uni.reveal.value = seg(t, a.word, a.word + 0.7);
        a.g.position.y = BASEY + Math.sin(t * 0.9 + a.x) * 0.04;
        a.g.rotation.y = t * 0.25 + a.x * 0.3;
        // crack, shatter (slow motion), rewind (accelerating), whole again with gold seams
        let sim = 0;
        if (t >= tShatter && t < tRewind) sim = E.out(seg(t, tShatter, tRewind)) * 0.75;
        else if (t >= tRewind && t < tWhole) sim = (1 - E.in(seg(t, tRewind, tWhole - 0.12))) * 0.75;
        a.f.setT(sim);
        if (t < tShatter) a.f.setCracks(seg(t, tCrack, tShatter - 0.05) * a.f.maxD * 1.05, [4.5, 0.25, 0.35], 2.0);
        else if (t >= tWhole - 0.12) a.f.setCracks(99, [3.4 * (1 + 1.5 * Math.exp(-(t - tWhole) * 4)), 2.2, 0.75], 1.6);
      }
      // the mind inside the AI sphere, and the pulses on the API rods
      const ma = mind.geometry.attributes.position; const ai3 = arts[2];
      let burst = 0;
      if (t >= tShatter && t < tRewind) burst = E.out(seg(t, tShatter, tRewind)); else if (t >= tRewind && t < tWhole) burst = 1 - E.in(seg(t, tRewind, tWhole - 0.12));
      for (let i = 0; i < 1600; i += 1) {
        const [x, y, z, ph] = mindSeed[i]; const a = t * (0.6 + ph) + ph * 6;
        const c = Math.cos(a * 0.5); const s = Math.sin(a * 0.5);
        const rx = x * c - z * s; const rz = x * s + z * c;
        const k = 1 + burst * (2.5 + ph * 3);
        ma.setXYZ(i, ai3.x + rx * k, BASEY + y * k + Math.sin(a + ph) * 0.03, rz * k);
      }
      ma.needsUpdate = true; mind.material.uniforms.opacity.value = 0.25 + 0.75 * seg(t, ai3.word - 0.1, ai3.word + 0.5);
      const pa = pulses.geometry.attributes.position;
      links.forEach(([a, b], i) => { for (let k = 0; k < 4; k += 1) { const u = ((t * 0.7 + i * 0.37 + k * 0.25) % 1); const pA = v3(...nodes[a]); const pB = v3(...nodes[b]); const pp = pA.lerp(pB, u).applyAxisAngle(v3(0, 1, 0), arts[1].g.rotation.y); const idx = i * 4 + k; if (idx < 44) pa.setXYZ(idx, pp.x, pp.y + arts[1].g.position.y, pp.z); } });
      pa.needsUpdate = true; pulses.material.uniforms.opacity.value = 1.4 * seg(t, arts[1].word - 0.1, arts[1].word + 0.4) * (1 - burst);
      lights({ kx: X.three - 4, ky: 9, kz: 6, tx: X.three, ty: 1.2, tz: 0, ki: 26, rx: X.three + 5, ry: 4, rz: -8, ri: 30 });
      hemi.intensity = 0.12;
      dust(X.three, 0, 0, t, 8); fx.material.uniforms.opacity.value = 0.35;
      if (t < tCrack - 0.35) {
        const q = E.sine(seg(t, T.c, tCrack - 0.35));
        setCam(W0('three', lerp(-4.6, 3.6, q), lerp(1.95, 1.75, q), lerp(5.2, 5.6, q)).add(hand(t)), W0('three', lerp(-3.0, 3.6, q), 1.45, 0), 30, W0('three', lerp(-3.3, 3.3, E.io(q)), BASEY, 0), 1.2, 12);
      } else {
        const q = E.io(seg(t, tCrack - 0.35, tCrack + 0.4)); const z = E.io(seg(t, tRewind, T.d));
        setCam(W0('three', lerp(3.0, 0, q), lerp(1.8, 2.0, q), lerp(5.8, 9.4 - z * 1.6, q)).add(hand(t, 1 + 3 * seg(t, tShatter, tShatter + 0.15) * (1 - seg(t, tShatter + 0.15, tShatter + 0.6)))), W0('three', lerp(3.0, 0, q), 1.45, 0), lerp(30, 32, q), W0('three', 0, BASEY, 0.4), 0.6, 10);
      }
      look.flash = Math.max(Math.sin(seg(t, T.c, T.c + 0.25) * Math.PI) * 0.4, Math.exp(-Math.abs(t - tWhole) * 9) * 0.25, Math.exp(-Math.abs(t - tShatter) * 14) * 0.35);
      look.exposure = 1.0 + 0.25 * seg(t, tRewind, tWhole) * (1 - seg(t, tWhole, tWhole + 0.5));
      const wp = seg(t, T.d - 0.25, T.d); look.smear = [0, Math.sin(wp * Math.PI) * 0.05];
      return look;
    }

    /* ---------------- D: corridor */
    if (t < T.e) {
      const g = groups.corr; g.visible = true; key.castShadow = false;
      let i = 0; while (i < camZkeys.length - 2 && t > camZkeys[i + 1][0]) i += 1;
      const [ta, za] = camZkeys[i]; const [tb, zb] = camZkeys[i + 1];
      const z = lerp(za, zb, E.io2(seg(t, ta, tb)));
      for (const p of panes) {
        const r = seg(t, p.t - 0.55, p.t + 0.05);
        p.big.uni.reveal.value = r; p.small.uni.reveal.value = seg(t, p.t - 0.25, p.t + 0.35);
      }
      const sa = streaks.geometry.attributes.position; const spd = Math.abs((zb - za) / Math.max(0.1, tb - ta));
      for (let k = 0; k < 500; k += 1) { const [x, y, z0, s] = stSeed[k]; const zz = ((z0 + t * 9 * s) % 120 + 120) % 120 - 120 + Math.floor(z / 120) * 0; const len = 0.4 + spd * 0.12 * s; sa.setXYZ(k * 2, x, y, zz); sa.setXYZ(k * 2 + 1, x, y, zz - len); }
      sa.needsUpdate = true;
      lights({ kx: X.corr, ky: 8, kz: z + 2, tx: X.corr, ty: 1.5, tz: z - 8, ki: 14, ka: 0.6, rx: X.corr + 4, ry: 3, rz: z - 20, ri: 18 });
      hemi.intensity = 0.15;
      dust(X.corr, 0, z - 6, t, 7); fx.material.uniforms.opacity.value = 0.3;
      const sway = Math.sin(t * 0.8) * 0.35;
      setCam(W0('corr', sway, 1.75 + Math.sin(t * 1.3) * 0.05, z), W0('corr', sway * 0.4, 1.65, z - 10), 34, W0('corr', 0, 1.7, z - 6), 0.5, 9, Math.sin(t * 0.6) * 0.03);
      look.flash = Math.sin(seg(t, T.d, T.d + 0.22) * Math.PI) * 0.35 + Math.sin(seg(t, T.e - 0.25, T.e) * Math.PI) * 0.5;
      look.streakThresh = 1.2;
      return look;
    }

    /* ---------------- E: gate */
    if (t < T.f) {
      const g = groups.gate; g.visible = true; key.castShadow = false;
      // slow motion around the big hit
      const k0 = tBig - 0.5; const k1 = tBig + 0.5; const slow = 0.28;
      const lt = t < k0 ? t : t < k1 ? k0 + (t - k0) * slow : k0 + (k1 - k0) * slow + (t - k1);
      const ltBig = k0 + (tBig - k0) * slow;
      const sa = swarm.geometry.attributes.position; const ha = heads.geometry.attributes.position; const hc = heads.geometry.attributes.a;
      let hits = 0;
      sw.forEach((s, i) => {
        const tt = s.tHit - (s.tHit > tBig ? 0 : 0);
        const th = tt < k0 ? tt : tt < k1 ? k0 + (tt - k0) * slow : k0 + (k1 - k0) * slow + (tt - k1);
        const dt = th - lt; // seconds until impact (local)
        if (dt < 0 || dt > 4) { sa.setXYZ(i * 2, 0, -999, 0); sa.setXYZ(i * 2 + 1, 0, -999, 0); ha.setXYZ(i, 0, -999, 0); hc.setX(i, 0); if (dt < 0 && dt > -0.15) hits += 1; return; }
        const z = -0.2 - dt * s.sp; const x = s.x + s.dx * dt; const y = s.y + s.dy * dt;
        sa.setXYZ(i * 2, x, y, z); sa.setXYZ(i * 2 + 1, x - s.dx * 0.06, y - s.dy * 0.06, z - s.sp * 0.06);
        ha.setXYZ(i, x, y, z); hc.setX(i, 1);
      });
      sa.needsUpdate = true; ha.needsUpdate = true; hc.needsUpdate = true;
      ringMat.uniforms.uT.value = lt;
      // ring hit times live on the slowed clock too
      const ah = ringGeo.attributes.aHit;
      rings.forEach((s, i) => { const tt = s.tHit; ah.setZ(i, tt < k0 ? tt : tt < k1 ? k0 + (tt - k0) * slow : k0 + (k1 - k0) * slow + (tt - k1)); });
      ah.needsUpdate = true;
      redGlow.intensity = Math.min(60, hits * 5) * (1 - seg(t, at(4, 'reached'), T.f - 0.3));
      const zr = seg(t, at(4, 'reached') - 0.1, at(4, 'reached') + 0.6);
      zero.group.position.y = lerp(-3.6, 0.9, E.out(zr)); zero.group.visible = zr > 0;
      zeroLbl.uni.reveal.value = seg(t, at(4, 'reached') + 0.3, at(4, 'reached') + 1.0);
      lights({ kx: X.gate - 3, ky: 9, kz: 10, tx: X.gate, ty: 1.5, tz: 3, ki: 22 * zr, ka: 0.5, rx: X.gate + 6, ry: 6, rz: -6, ri: 20 });
      hemi.intensity = 0.12;
      dust(X.gate, 0, 4, t, 9); fx.material.uniforms.opacity.value = 0.25;
      const q = E.io(seg(t, T.e, T.f));
      const kick = Math.exp(-Math.abs(lt - ltBig) * 12) * (lt > ltBig - 0.02 ? 1 : 0);
      setCam(W0('gate', lerp(-1.2, 0.4, q) + wob(t * 9, 4) * 0.05 * kick, lerp(2.4, 1.8, q), lerp(15.5, 10.5, q)).add(hand(t, 1.2)), W0('gate', 0, lerp(4.2, 2.2, E.io(seg(t, at(4, 'reached') - 0.2, T.f))), 0), 32, W0('gate', 0, 3, lerp(0, 3.2, zr)), 0.8, 10);
      look.flash = kick * 0.45 + Math.sin(seg(t, T.e, T.e + 0.2) * Math.PI) * 0.4;
      look.streakTint = [1.0, 0.45, 0.5];
      look.tint = [1.0 + 0.04 * (1 - zr), 0.98, 1.0];
      return look;
    }

    /* ---------------- F: constellation */
    if (t < T.g) {
      const g = groups.cons; g.visible = true;
      const spin = (t - T.f) * 0.12;
      for (const b of blocks) {
        let pos; let sc = 1; let vis = true;
        if (b.legend) {
          const r = seg(t, tLegend, tLegend + 0.9);
          pos = v3(0, lerp(CY - 4.5, CY, E.out(r)), 0.4); vis = r > 0; sc = lerp(0.6, 1, E.back(r, 1.4));
        } else if (b.i === 0) {
          pos = b.home.clone();
        } else {
          const r = seg(t, tEleven - 0.35 + b.i * 0.08, tEleven + 0.25 + b.i * 0.08);
          const from = v3(Math.cos(b.ang) * 14, CY + Math.sin(b.ang) * 9, -8);
          pos = from.lerp(b.home, E.out(r)); vis = r > 0; sc = lerp(0.3, 1, E.out(r));
        }
        // the ring turns slowly around its centre
        const rel = pos.clone().sub(v3(0, CY, 0)); rel.applyAxisAngle(v3(0, 0, 1), b.legend ? 0 : -spin);
        b.g.position.copy(rel.add(v3(0, CY, 0)));
        b.g.rotation.set(Math.sin(t * 0.7 + b.i) * 0.12, Math.sin(t * 0.5 + b.i * 1.3) * 0.35 + (b.legend ? Math.sin(t * 0.8) * 0.2 : 0), 0);
        b.g.scale.setScalar(sc); b.g.visible = vis;
      }
      const er = seg(t, tEleven - 0.1, tEleven + 0.8); eleven.group.visible = er > 0;
      eleven.group.position.y = lerp(CY - 3.6, CY - 2.1, E.out(er));
      for (const l of eleven.letters) l.mesh.material[0].opacity = 1;
      const lr = seg(t, tLegend, tLegend + 1.0);
      rays.material.opacity = lr * (1 - seg(t, T.g - 0.4, T.g)) * 0.9; rays.rotation.z = t * 0.15; rays.visible = lr > 0;
      legendLbl.uni.reveal.value = seg(t, tLegend + 0.6, tLegend + 1.4);
      lights({ kx: X.cons - 4, ky: 8, kz: 8, tx: X.cons, ty: CY, tz: 0, ki: 26, ka: 0.6, rx: X.cons + 6, ry: 5, rz: -6, ri: 24 });
      hemi.intensity = 0.15;
      dust(X.cons, 0, 0, t, 9); fx.material.uniforms.opacity.value = 0.45;
      if (t < tEleven - 0.5) {
        const q = E.sine(seg(t, T.f, tEleven - 0.5));
        const h = blocks[0].g.position;
        setCam(W0('cons', h.x - 0.9 + q * 0.5, h.y + 0.1, lerp(2.6, 2.9, q)).add(hand(t)), W0('cons', h.x, h.y, 0), 30, W0('cons', h.x, h.y, 0), 1.6, 14);
      } else {
        const q = E.io(seg(t, tEleven - 0.5, tEleven + 1.2)); const r = E.io(seg(t, tLegend + 0.2, T.g));
        const h = blocks[0].g.position;
        setCam(W0('cons', lerp(h.x - 0.4, Math.sin(r * 0.5) * 3, q), lerp(h.y + 0.1, CY + 0.3 + r * 0.4, q), lerp(2.9, 12.5 - r * 3.2, q)).add(hand(t)), W0('cons', lerp(h.x, 0, q), lerp(h.y, CY, q), 0), lerp(30, 32, q), W0('cons', 0, CY, 0.4), lerp(1.6, 0.7, q), 12);
      }
      look.flash = Math.sin(seg(t, T.f, T.f + 0.25) * Math.PI) * 0.4 + Math.exp(-Math.abs(t - tLegend - 0.45) * 7) * 0.25;
      return look;
    }

    /* ---------------- G + H: drop and landing */
    const g = groups.drop; g.visible = true;
    // fall: slows as it nears the floor; frozen; then touches down
    const yTop = 7.5; const yRest = 0.62;
    let y;
    if (t < tFreeze) y = lerp(yTop, yRest + 0.012, E.out(seg(t, T.g, tFreeze)));
    else if (t < T.h) y = yRest + 0.012;
    else y = lerp(yRest + 0.012, yRest, E.io(seg(t, T.h, tLand)));
    const frozen = t >= tFreeze && t < T.h;
    orbG.position.set(0, y, 0); orbG.rotation.set(0.3, (frozen ? tFreeze : t) * 0.6, 0.1);
    orb.setCracks(9, [3.2, 2.1, 0.8], 1.5);
    gridMat.uniforms.uA.value = seg(t, tFreeze - 0.1, tFreeze + 0.15) * (1 - seg(t, T.h + 0.1, T.h + 0.5));
    gridMat.uniforms.uS.value = lerp(1.1, -1.1, seg(t, tFreeze, T.h + 0.1));
    dropFloor.material.uniforms.ripple.value = t > tLand ? (t - tLand) * 3.6 : -1;
    dropFloor.material.uniforms.rippleC.value.set(0, 0);
    const tr = seg(t, tLand + 0.35, tLand + 1.3);
    talk.group.visible = tr > 0;
    talk.letters.forEach((l, i) => { const r = seg(t, tLand + 0.35 + i * 0.05, tLand + 0.95 + i * 0.05); l.pivot.position.y = lerp(-1.2, 0, E.out(r)); l.pivot.rotation.x = lerp(0.9, 0, E.out(r)); });
    url.uni.reveal.value = seg(t, tLand + 0.9, tLand + 1.6);
    dropBeam.material.uniforms.intensity.value = 0.3;
    lights({ kx: X.drop + 0.2, ky: 12, kz: 0.6, tx: X.drop, ty: 0, tz: 0, ki: 40, ka: 0.28, rx: X.drop + 5, ry: 3, rz: -6, ri: 22 * (0.5 + 0.5 * seg(t, tLand, tLand + 0.6)) });
    hemi.intensity = 0.1 + 0.1 * seg(t, tLand, tLand + 1);
    dust(X.drop, 0, 0, frozen ? tFreeze : t, 7); fx.material.uniforms.opacity.value = 0.5;
    if (t < tFreeze) {
      const q = E.sine(seg(t, T.g, tFreeze));
      setCam(W0('drop', lerp(0.6, 0.2, q), 0.32, lerp(4.6, 3.6, q)).add(hand(t)), W0('drop', 0, lerp(2.6, 0.75, E.io(q)), 0), 34, W0('drop', 0, y, 0), 1.4, 14);
    } else if (t < T.h + 0.1) {
      const q = E.io(seg(t, tFreeze, T.h + 0.1)); const ang = lerp(0.12, 1.25, q);
      setCam(W0('drop', Math.sin(ang) * 3.4, lerp(0.32, 0.55, q), Math.cos(ang) * 3.4), W0('drop', 0, 0.72, 0), 34, W0('drop', 0, y, 0), 1.6, 14);
    } else {
      const q = E.io(seg(t, T.h + 0.1, T.end));
      const ang = lerp(1.25, 0.0, E.io(seg(t, T.h + 0.1, tLand + 1.0)));
      setCam(W0('drop', Math.sin(ang) * lerp(3.4, 6.6, q), lerp(0.55, 1.35, q), Math.cos(ang) * lerp(3.4, 6.6, q)), W0('drop', 0, lerp(0.72, 0.62, q), lerp(0, -1.4, q)), 34, W0('drop', 0, 0.62, lerp(0, -1.4, q)), lerp(1.6, 0.5, q), 12);
    }
    look.flash = Math.sin(seg(t, T.g, T.g + 0.25) * Math.PI) * 0.4 + Math.exp(-Math.abs(t - tLand) * 10) * 0.25 * (t > tLand ? 1 : 0);
    look.sat = frozen ? 0.85 : 1.05;
    look.tint = frozen ? [0.95, 0.98, 1.06] : [1, 1, 1];
    look.fade = seg(t, T.end - 0.25, T.end) * 0;
    return look;
  }

  return { scene, camera, update, events, T };
}
