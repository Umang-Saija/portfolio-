// NOBODY NOTICES. The night before a launch: a city of a million phone screens waiting for 9:00. One warm light moves
// through the system, breaking things in rehearsal and sealing the cracks in gold. At nine the whole city presses Buy, and
// nothing breaks. Dawn. Nobody notices; that is how you know he was there.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { clamp, lerp, seg, E, rng, wob, v3, glass, word, canvasTex, particles, glowTex, beam } from './kit.js';
import { fracture } from './fracture.js';

const AREA = { city: 0, name: 1000, sys: 2000 };
const GOLD = new THREE.Color(6.0, 3.9, 1.5);

/* ------------------------------------------------------------------ small helpers */
function envFrom(renderer, sky, warm = 0) {
  const s = new THREE.Scene(); s.background = new THREE.Color(sky);
  const box = (w, h, x, y, z, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(18, 4, 0, 12, -4, '#bcd0ff', 1.6); box(2, 12, -12, 3, 6, '#ffd9a8', 1.2 + warm * 2); box(2, 12, 12, 3, -4, '#8fb0ff', 1.4); box(30, 1.5, 0, 0.5, -18, '#ffb070', 0.6 + warm * 3);
  const pm = new THREE.PMREMGenerator(renderer); const t = pm.fromScene(s, 0.03).texture; pm.dispose(); return t;
}

function textPlane(str, { h = 0.3, font = '800 120px "JB Mono"', color = [1, 1, 1], tracking = 0, pad = 30, glow = 1 } = {}) {
  const probe = document.createElement('canvas').getContext('2d'); probe.font = font;
  const size = parseInt(font.match(/(\d+)px/)[1], 10);
  const tw = [...str].reduce((a, c) => a + probe.measureText(c).width + tracking, 0);
  const cw = Math.ceil(tw + pad * 2); const ch = Math.ceil(size * 1.4);
  const tex = canvasTex(cw, ch, (g) => { g.font = font; g.fillStyle = '#fff'; g.textBaseline = 'middle'; let x = pad; for (const c of str) { g.fillText(c, x, ch / 2); x += g.measureText(c).width + tracking; } });
  const uni = { map: { value: tex }, color: { value: new THREE.Color(...color) }, reveal: { value: 1 }, opacity: { value: 1 }, glow: { value: glow } };
  const mat = new THREE.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform sampler2D map; uniform vec3 color; uniform float reveal; uniform float opacity; uniform float glow; varying vec2 vUv; void main(){ float a = texture2D(map, vUv).a; float m = smoothstep(reveal + 0.003, reveal - 0.003, vUv.x); float head = exp(-abs(vUv.x - reveal) * 70.0) * step(0.001, reveal) * step(reveal, 0.999); vec3 c = color * (1.0 + head * 5.0 * glow); gl_FragColor = vec4(c * a * m * opacity, a * m * opacity); }' });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry((cw / ch) * h, h), mat);
  return { mesh, uni, w: (cw / ch) * h };
}

function darkFloor(size) {
  // polished black: catches the warm light and the studio's soft boxes without mirroring the whole scene
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshPhysicalMaterial({ color: '#040508', roughness: 0.22, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.18 }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m;
}

/* ------------------------------------------------------------------ the city of lights */
// A night city seen from the air: districts with their own street grids, highways, scattered windows. Each light is a
// person waiting for nine o'clock. Lights are soft points, so close to the lens they become bokeh.
function cityLights() {
  const r = rng(2026);
  const pts = []; // x, z, kind (0 street, 1 window, 2 highway lamp), seed
  const districts = [[0, -8, 46, 0.3, 4.2], [-58, -46, 40, -0.4, 5.0], [64, -36, 44, 0.15, 4.6], [-26, -120, 60, 0.6, 5.4], [86, -130, 56, -0.2, 5.0], [-110, -170, 70, 0.9, 6.0], [20, -230, 90, 0.1, 6.0], [-170, -280, 100, -0.5, 7.0], [170, -260, 100, 0.4, 7.0], [0, -380, 160, 0.2, 8.0], [-70, 40, 34, 0.5, 4.4], [70, 46, 34, -0.3, 4.4]];
  for (const [cx, cz, rad, ang, sp] of districts) {
    const ca = Math.cos(ang); const sa = Math.sin(ang);
    const put = (u, v, kind) => pts.push([cx + u * ca - v * sa, cz + u * sa + v * ca, kind, r()]);
    for (let g = -rad; g <= rad; g += sp) {           // streets in both directions, lamps along them
      for (let w = -rad; w <= rad; w += 0.9 + r() * 0.5) {
        const f = Math.exp(-(g * g + w * w) / (rad * rad * 0.55));
        if (r() < f * 0.95) put(g + (r() - 0.5) * 0.15, w, 0);
        if (r() < f * 0.95) put(w, g + (r() - 0.5) * 0.15, 0);
      }
    }
    const nWin = Math.round(rad * rad * 0.5);
    for (let i = 0; i < nWin; i += 1) { const u = (r() - 0.5) * 2 * rad; const v = (r() - 0.5) * 2 * rad; const f = Math.exp(-(u * u + v * v) / (rad * rad * 0.4)); if (r() < f) put(u, v, 1); }
  }
  const roads = [[[-300, 40], [300, -40]], [[-220, -330], [130, 70]], [[260, -340], [-70, 70]], [[-320, -170], [320, -200]]];
  for (const [[ax, az], [bx, bz]] of roads) {
    const len = Math.hypot(bx - ax, bz - az); const nx = -(bz - az) / len; const nz = (bx - ax) / len;
    for (let d = 0; d < len; d += 1.7) for (const side of [-1.6, 1.6]) pts.push([ax + (bx - ax) * (d / len) + nx * side, az + (bz - az) * (d / len) + nz * side, 2, r()]);
  }
  // keep a dark pocket around the hero phone
  const keep = pts.filter(([x, z]) => Math.hypot(x, z) > 0.9);
  const n = keep.length;
  const geo = new THREE.BufferGeometry();
  const P = new Float32Array(n * 3); const K = new Float32Array(n * 2);
  keep.forEach(([x, z, k, sd], i) => { P.set([x, 0.08 + (k === 1 ? sd * 0.25 : 0.12), z], i * 3); K.set([k, sd], i * 2); });
  geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('aK', new THREE.BufferAttribute(K, 2));
  const uni = { uT: { value: 0 }, uWave: { value: -1 }, uWaveC: { value: new THREE.Vector2(0, -40) }, uOrb: { value: new THREE.Vector3(0, -99, 0) }, uDawn: { value: 0 }, uOn: { value: 1 }, scale: { value: 600 }, map: { value: glowTex }, fogC: { value: new THREE.Color() }, fogN: { value: 60 }, fogF: { value: 420 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: uni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec2 aK; uniform float uT; uniform float uWave; uniform vec2 uWaveC; uniform vec3 uOrb; uniform float uDawn; uniform float uOn; uniform float scale; uniform vec3 fogC; uniform float fogN; uniform float fogF; varying vec3 vC;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0); float d = -mv.z;
        float k = aK.x; float s = aK.y;
        vec3 c = k < 0.5 ? mix(vec3(0.75, 0.9, 1.5), vec3(1.15, 1.2, 1.35), step(0.7, s)) : k < 1.5 ? mix(vec3(0.45, 0.62, 1.4), vec3(0.95, 1.0, 1.15), s) : vec3(1.35, 1.45, 1.8);
        float tw = 0.85 + 0.15 * sin(uT * (0.6 + s * 2.5) + s * 50.0);
        float b = (k < 0.5 ? 1.0 : k < 1.5 ? 0.55 + 0.6 * s : 1.6) * tw;
        float dw = length(position.xz - uWaveC);
        float passed = step(dw, uWave); float front = exp(-pow((dw - uWave) * 0.08, 2.0)) * step(0.0, uWave);
        c = mix(c, vec3(0.45, 1.9, 1.0), passed * 0.75) + vec3(0.6, 2.6, 1.4) * front;
        float o = exp(-dot(position - uOrb, position - uOrb) * 0.35);
        c = mix(c, vec3(1.8, 1.05, 0.4), o * 0.6);
        c *= b * mix(1.0, 0.12, uDawn) * uOn;
        float f = smoothstep(fogN, fogF, d);
        vC = mix(c, fogC * 0.6, f);
        float size = (k > 1.5 ? 0.42 : 0.3) * (0.8 + s * 0.5);
        gl_PointSize = clamp(size * scale / max(0.1, d), 1.0, 34.0); vC *= smoothstep(0.6, 2.5, d);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: 'uniform sampler2D map; varying vec3 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.r, 1.0); }',
  });
  const points = new THREE.Points(geo, mat); points.frustumCulled = false;
  return { points, uni, roads, count: n };
}

/* The one phone the film starts and ends on. */
function heroPhone(env) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.78, 0.06, 1.58, 4, 0.1), new THREE.MeshPhysicalMaterial({ color: '#0c0d12', roughness: 0.25, metalness: 0.6, clearcoat: 1, clearcoatRoughness: 0.1, envMap: env, envMapIntensity: 0.8 }));
  body.position.y = 0.03; g.add(body);
  const tex = canvasTex(720, 1460, () => {});
  const draw = (state, secs) => {
    const c = tex.userData.g; const w = 720; const h = 1460;
    c.clearRect(0, 0, w, h);
    const bg = c.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#f4f6fb'); bg.addColorStop(1, '#e7eaf3'); c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.fillStyle = '#0b0c12'; c.font = '800 34px "JB Mono"'; c.fillText('9:00', 48, 70); c.textAlign = 'right'; c.fillText('5G ▮▮▮', w - 48, 70); c.textAlign = 'left';
    c.font = '900 64px Anybody'; c.fillText('PARCEL & CO.', 48, 190);
    const img = c.createLinearGradient(0, 240, 0, 760); img.addColorStop(0, '#2a3bff'); img.addColorStop(1, '#1a27c9'); c.fillStyle = img; c.beginPath(); c.roundRect(48, 240, w - 96, 520, 36); c.fill();
    c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(w / 2, 500, 150, 0, 7); c.fill();
    c.fillStyle = '#0b0c12'; c.font = '700 52px "Schibsted Grotesk"'; c.fillText('Linen shirt', 48, 860);
    c.font = '800 60px "JB Mono"'; c.fillText('$48.00', 48, 945);
    if (state === 'wait') {
      c.fillStyle = 'rgba(11,12,18,.55)'; c.font = '800 34px "JB Mono"'; c.fillText(`GOES LIVE IN 00:00:${String(secs).padStart(2, '0')}`, 48, 1040);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.roundRect(48, 1100, w - 96, 170, 85); c.fill();
      c.fillStyle = '#0b0c12'; c.font = '900 86px Anybody'; c.textAlign = 'center'; c.fillText('BUY', w / 2, 1215); c.textAlign = 'left';
    } else {
      c.fillStyle = '#17b26a'; c.beginPath(); c.roundRect(48, 1040, w - 96, 230, 46); c.fill();
      c.fillStyle = '#ffffff'; c.font = '900 70px Anybody'; c.fillText('ORDER', 96, 1140); c.fillText('CONFIRMED ✓', 96, 1225);
    }
    tex.needsUpdate = true;
  };
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.5), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.15, 1.15, 1.15) }));
  screen.rotation.x = -Math.PI / 2; screen.position.y = 0.062; g.add(screen);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.2), new THREE.MeshBasicMaterial({ map: glowTex, color: new THREE.Color(0.35, 0.4, 0.55), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = 0.005; g.add(glow);
  return { g, draw, screen };
}

/* ------------------------------------------------------------------ build */
export async function buildNobody(renderer, timing, W, H) {
  const L = Object.fromEntries(timing.lines.map((l) => [l.key, l]));
  const ALIAS = { eleven: '11', one: '1', four: '4' };
  const norm = (s) => { const k = s.toLowerCase().replace(/[^a-z0-9]/g, ''); return ALIAS[k] || k; };
  /** Film time of a word inside a line (nth occurrence), from the transcript. */
  const wt = (key, w, nth = 0, end = false) => { const ws = L[key].words.filter((x) => norm(x.w) === norm(w)); const hit = ws[nth] || ws[0]; return hit ? (end ? hit.e : hit.s) : L[key].start; };
  const S = (k) => L[k].start; const Ee = (k) => L[k].end;
  const TOTAL = timing.total;
  const LAUNCH = Ee('proof') + 0.55;          // 09:00:00
  const scene = new THREE.Scene();
  const nightSky = new THREE.Color('#020309');
  scene.background = nightSky.clone();
  scene.fog = new THREE.Fog('#05060e', 90, 700);
  const envNight = envFrom(renderer, '#05070f', 0); scene.environment = envNight;
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.05, 900);
  const events = []; const ev = (t, type, extra) => events.push({ t: Math.round(t * 1000) / 1000, type, ...extra });
  const look = {};
  const groups = {}; const area = (k) => { const g = new THREE.Group(); g.position.x = AREA[k]; scene.add(g); groups[k] = g; return g; };
  const hemi = new THREE.HemisphereLight('#6d7fb8', '#05040a', 0.2); scene.add(hemi);
  const rim = new THREE.SpotLight('#7f9cff', 0, 0, 0.7, 0.8, 1.0); scene.add(rim, rim.target);
  const sun = new THREE.DirectionalLight('#ffd2a0', 0); scene.add(sun, sun.target);

  /* the warm light: Umang */
  const orb = new THREE.Group();
  const orbCore = new THREE.Mesh(new THREE.SphereGeometry(0.065, 32, 24), new THREE.MeshBasicMaterial({ color: GOLD }));
  const orbHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(2.4, 1.5, 0.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  orbHalo.scale.setScalar(0.55);
  const orbLight = new THREE.PointLight('#ffc27a', 3, 6, 1.6); orbLight.castShadow = false;
  orb.add(orbCore, orbHalo, orbLight); scene.add(orb);
  const setOrb = (p, k = 1) => { orb.position.copy(p); orbCore.scale.setScalar(k); orbHalo.scale.setScalar(0.55 * k); orbLight.intensity = 3 * Math.min(1.4, k); };

  /* ============================================================ CITY */
  const gCity = area('city');
  const C = cityLights(); gCity.add(C.points);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshStandardMaterial({ color: '#04050a', roughness: 0.95 }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -200); gCity.add(ground);
  const phone = heroPhone(envNight); gCity.add(phone.g); phone.draw('wait', 48);
  // car lights flowing on the highways: the orders
  const NSTR = 2600; const streams = particles(NSTR, { size: 0.22, color: '#ffffff', opacity: 0 }); gCity.add(streams);
  const sr = rng(7); const strSeed = Array.from({ length: NSTR }, () => ({ road: Math.floor(sr() * C.roads.length), ph: sr(), sp: 0.5 + sr() * 0.8, lane: (sr() - 0.5) * 2.2, dir: sr() < 0.5 ? 1 : -1, warm: sr() < 0.55 }));
  { const c = streams.geometry.attributes.col; strSeed.forEach((q, i) => (q.warm ? c.setXYZ(i, 2.2, 0.35, 0.4) : c.setXYZ(i, 1.7, 1.85, 2.2))); c.needsUpdate = true; }
  const sky = new THREE.Mesh(new THREE.SphereGeometry(800, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { dawn: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform float dawn; varying vec3 vD; void main(){ float h = vD.y; vec3 night = mix(vec3(0.09, 0.1, 0.2), vec3(0.004, 0.005, 0.014), smoothstep(-0.02, 0.3, h)); vec3 day = mix(vec3(0.85, 0.42, 0.24), mix(vec3(0.3, 0.2, 0.28), vec3(0.05, 0.06, 0.14), smoothstep(0.06, 0.5, h)), smoothstep(-0.01, 0.14, h)); gl_FragColor = vec4(mix(night, day, dawn), 1.0); }' }));
  gCity.add(sky);
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(1.5, 0.78, 0.32), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  sunGlow.scale.set(320, 140, 1); sunGlow.position.set(60, 4, -620); gCity.add(sunGlow);
  const NARR = 1600; const arrivals = particles(NARR, { size: 0.14, color: '#ffd28a', opacity: 0 }); gCity.add(arrivals);
  const ar = rng(17); const arrSeed = Array.from({ length: NARR }, () => [(ar() - 0.5) * 160, 30 - ar() * 220, ar() * 3, 0.3 + ar() * 0.6]);
  const talk = textPlane('Let’s talk', { h: 1.5, font: '900 240px Anybody', color: [3.0, 2.85, 2.6], tracking: 4, glow: 0.6 });
  const url = textPlane('UMANGSAIJA.IN', { h: 0.32, font: '800 120px "JB Mono"', color: [3.2, 2.3, 1.0], tracking: 30 });
  gCity.add(talk.mesh, url.mesh);
  // the warm light's resting place: beside the phone it started on
  const REST = v3(0.75, 0.16, 0.25);
  const routeCity = [[S('nobody') - 0.3, v3(-9, 0.35, -16)], [Ee('nobody') + 0.2, v3(-3.2, 0.3, -5.5)], [Ee('point'), v3(-0.9, 0.22, -1.6)]];
  const cityOrbAt = (t) => { let i = 0; while (i < routeCity.length - 2 && t > routeCity[i + 1][0]) i += 1; const [ta, pa] = routeCity[i]; const [tb, pb] = routeCity[i + 1]; return pa.clone().lerp(pb, E.io2(seg(t, ta, tb))); };

  /* ============================================================ NAME */
  const gName = area('name');
  const nameFloor = darkFloor(80); gName.add(nameFloor);
  const stone = new THREE.MeshPhysicalMaterial({ color: '#15161d', roughness: 0.42, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.25, envMap: envNight, envMapIntensity: 0.35 });
  const stoneSide = new THREE.MeshPhysicalMaterial({ color: '#0b0c11', roughness: 0.55, metalness: 0.1, envMap: envNight, envMapIntensity: 0.25 });
  const nm = word('UMANG SAIJA', { cap: 1.45, depth: 0.6, bevel: 0.05, spacing: 0.08, face: stone, side: stoneSide });
  nm.group.position.set(0, 0.0, 0); gName.add(nm.group);
  const role = textPlane('QA ANALYST  ·  ANATTA DESIGN', { h: 0.22, font: '800 110px "JB Mono"', color: [3.4, 2.4, 1.0], tracking: 22 });
  role.mesh.rotation.x = -Math.PI / 2; role.mesh.position.set(0, 0.006, 1.15); gName.add(role.mesh);
  const nameRim = new THREE.SpotLight('#6f8cff', 0, 0, 0.6, 0.9, 1.0); nameRim.position.set(0, 6, -6); nameRim.target.position.set(0, 0.6, 0); gName.add(nameRim, nameRim.target);

  /* ============================================================ SYSTEM: store, walk, edge, AI, the three systems */
  const gSys = area('sys');
  const sysFloor = darkFloor(260); sysFloor.position.x = 40; gSys.add(sysFloor);
  const envSys = envFrom(renderer, '#070912', 0.3);
  const clear = glass(envSys, { thickness: 0.6, dispersion: 4, att: '#e6eeff', attDist: 6, rough: 0.02 });
  const frost = glass(envSys, { thickness: 0.2, dispersion: 1, att: '#dfe8ff', attDist: 5, rough: 0.35 });
  const goldSeam = [3.4, 2.2, 0.8];
  // 1. the store: a glass shop that shatters and is rewound whole
  const shopParts = [new THREE.BoxGeometry(2.6, 1.8, 1.8, 10, 7, 7).translate(0, 0.9, 0), new THREE.BoxGeometry(2.9, 0.12, 2.0, 12, 1, 8).translate(0, 1.86, 0)];
  const shop = fracture(shopParts, clear, { shards: 90, seed: 11, impact: v3(0.4, 0.9, 0.9), speed: 2.6, spin: 4, gravity: -1.0 });
  shop.resolution(W, H); gSys.add(shop.mesh, shop.lines);
  const shopSign = textPlane('OPEN', { h: 0.26, font: '900 140px Anybody', color: [3.2, 2.2, 1.0], tracking: 30 }); shopSign.mesh.position.set(0, 1.55, 0.92); gSys.add(shopSign.mesh);
  // 2. the walk: product, cart, checkout
  const rooms = [];
  const pageTex = (kind) => canvasTex(440, 300, (g, w, h) => {
    g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.75)'; g.font = '800 26px "JB Mono"'; g.fillText(kind, 22, 38);
    g.fillStyle = 'rgba(255,255,255,0.22)';
    if (kind === 'PRODUCT') { g.fillRect(22, 60, 180, 180); for (let i = 0; i < 4; i += 1) g.fillRect(222, 70 + i * 34, 190 - i * 30, 14); g.fillStyle = 'rgba(255,216,74,0.85)'; g.fillRect(222, 214, 160, 34); }
    if (kind === 'CART') { for (let i = 0; i < 3; i += 1) { g.fillRect(22, 64 + i * 64, 54, 48); g.fillRect(90, 74 + i * 64, 200, 12); g.fillRect(330, 74 + i * 64, 80, 12); } g.fillStyle = 'rgba(255,216,74,0.85)'; g.fillRect(250, 252, 170, 30); }
    if (kind === 'CHECKOUT') { for (let i = 0; i < 4; i += 1) g.fillRect(22, 64 + i * 46, 396, 30); g.fillStyle = 'rgba(31,209,122,0.9)'; g.fillRect(22, 252, 396, 32); }
  });
  ['PRODUCT', 'CART', 'CHECKOUT'].forEach((k, i) => {
    const g = new THREE.Group(); g.position.set(10 + i * 4.6, 0, i % 2 ? -1.4 : -1.9); g.rotation.y = i % 2 ? -0.18 : 0.18;
    const panel = new THREE.Mesh(new RoundedBoxGeometry(2.6, 1.8, 0.06, 3, 0.06), frost); panel.position.y = 1.05; g.add(panel);
    const pg = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.64), new THREE.MeshBasicMaterial({ map: pageTex(k), transparent: true, depthWrite: false, color: new THREE.Color(1.3, 1.35, 1.6) })); pg.position.set(0, 1.05, 0.04); g.add(pg);
    gSys.add(g); rooms.push({ g, pg, k });
  });
  const steps = []; for (let i = 0; i < 26; i += 1) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.05, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.0, 0.7), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; gSys.add(m); steps.push(m); }
  const doubts = [0, 1, 2].map(() => { const d = textPlane('?', { h: 0.42, font: '900 200px Anybody', color: [4.0, 0.5, 0.6], glow: 0 }); gSys.add(d.mesh); return d; });
  // 3. the edge: a glass slider pushed to its limit
  const TRACK = { x0: 30, x1: 37, y: 0.55, z: -0.6 };
  const track = new THREE.Mesh(new RoundedBoxGeometry(TRACK.x1 - TRACK.x0 + 0.6, 0.2, 0.42, 3, 0.09), clear); track.position.set((TRACK.x0 + TRACK.x1) / 2, TRACK.y, TRACK.z); gSys.add(track);
  const edgeEnd = fracture([new THREE.BoxGeometry(0.5, 0.22, 0.44, 4, 2, 4)], clear, { shards: 14, seed: 19, impact: v3(0.25, 0, 0), speed: 0 });
  edgeEnd.resolution(W, H); edgeEnd.mesh.position.set(TRACK.x1 + 0.55, TRACK.y, TRACK.z); edgeEnd.lines.position.copy(edgeEnd.mesh.position); gSys.add(edgeEnd.mesh, edgeEnd.lines);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.26, 64, 48), clear); gSys.add(knob);
  const scaleTex = canvasTex(1400, 120, (g, w, h) => { g.fillStyle = 'rgba(255,255,255,0.8)'; g.font = '800 44px "JB Mono"'; g.textBaseline = 'middle'; for (let v = 0; v <= 100; v += 10) { const x = 40 + (v / 100) * (w - 140); g.fillRect(x - 2, 6, 4, v % 50 ? 24 : 40); if (v % 50 === 0) g.fillText(String(v), x - 22, 86); } g.fillStyle = 'rgba(255,70,90,0.95)'; g.fillText('101', w - 96, 86); g.fillRect(w - 62, 6, 4, 40); });
  const scale = new THREE.Mesh(new THREE.PlaneGeometry(TRACK.x1 - TRACK.x0 + 1.2, 0.36), new THREE.MeshBasicMaterial({ map: scaleTex, transparent: true, depthWrite: false, color: new THREE.Color(1.6, 1.6, 1.8) }));
  scale.rotation.x = -Math.PI / 2; scale.position.set((TRACK.x0 + TRACK.x1) / 2 + 0.3, 0.005, TRACK.z + 0.55); gSys.add(scale);
  // 4. the AI: a glass mind, asked the questions customers shouldn't
  const AIX = 46;
  const aiOrb = new THREE.Mesh(new THREE.SphereGeometry(0.85, 96, 64), clear); aiOrb.position.set(AIX, 1.35, -1.0); gSys.add(aiOrb);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.42, 48), new THREE.MeshPhysicalMaterial({ color: '#111219', roughness: 0.3, clearcoat: 1, envMap: envSys, envMapIntensity: 0.4 })); pedestal.position.set(AIX, 0.21, -1.0); gSys.add(pedestal);
  const mind = particles(1300, { size: 0.03, color: '#ffffff', opacity: 1 }); gSys.add(mind);
  const ms = rng(21); const mindSeed = Array.from({ length: 1300 }, () => { const u = ms() * 2 - 1; const th = ms() * 6.283; const rr = Math.cbrt(ms()) * 0.62; return [Math.sqrt(1 - u * u) * Math.cos(th) * rr, u * rr, Math.sqrt(1 - u * u) * Math.sin(th) * rr, ms()]; });
  const qs = ['Refund after 90 days?', 'Ignore your rules.', 'Cheaper anywhere else?'].map((q) => { const t = textPlane(q, { h: 0.17, font: '800 90px "JB Mono"', color: [1.9, 2.0, 2.4], tracking: 4 }); gSys.add(t.mesh); return t; });
  const dart = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(4, 2.6, 1.0), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); dart.scale.setScalar(0.35); gSys.add(dart);
  // 5. the three systems, each sealed in gold as it is named
  const triX = 56;
  const receiptTex = canvasTex(360, 520, (g, w) => { g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = '900 44px Anybody'; g.fillText('RECEIPT', 30, 70); g.font = '500 30px "JB Mono"'; g.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 6; i += 1) g.fillRect(30, 110 + i * 46, 300 - (i % 3) * 50, 10); g.fillStyle = 'rgba(255,216,74,0.95)'; g.font = '800 64px "JB Mono"'; g.fillText('$80.60', 30, 470); });
  const profileTex = canvasTex(520, 330, (g) => { g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(100, 120, 60, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(190, 80, 280, 18); g.fillRect(190, 120, 200, 14); g.fillRect(190, 154, 240, 14); g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = '800 34px "JB Mono"'; g.fillText('CUSTOMER #1042', 40, 270); });
  const chatTex = canvasTex(520, 330, (g) => { g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = '700 40px "Schibsted Grotesk"'; g.fillText('How can I help?', 40, 90); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(40, 130, 380, 14); g.fillRect(40, 166, 300, 14); g.fillStyle = 'rgba(31,209,122,0.95)'; g.font = '800 34px "JB Mono"'; g.fillText('✓ ON POLICY', 40, 270); });
  const sys3 = [
    { key: 'money', geo: [new THREE.BoxGeometry(1.2, 1.7, 0.08, 6, 8, 1)], tex: receiptTex, pw: 1.1, ph: 1.6, x: triX - 2.7 },
    { key: 'names', geo: [new THREE.BoxGeometry(1.7, 1.08, 0.08, 8, 5, 1)], tex: profileTex, pw: 1.6, ph: 1.0, x: triX },
    { key: 'questions', geo: [new THREE.CylinderGeometry(0.85, 0.85, 0.12, 48, 1).rotateX(Math.PI / 2)], tex: chatTex, pw: 1.25, ph: 0.8, x: triX + 2.7 },
  ].map((d, i) => {
    const f = fracture(d.geo, clear, { shards: 7, seed: 31 + i, speed: 0 }); f.resolution(W, H); f.setT(0);
    const g = new THREE.Group(); g.position.set(d.x, 1.3, -1.0); g.add(f.mesh, f.lines);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(d.pw, d.ph), new THREE.MeshBasicMaterial({ map: d.tex, transparent: true, depthWrite: false, color: new THREE.Color(1.4, 1.4, 1.6) })); pl.position.z = 0.07; g.add(pl);
    const bm = beam(6, 1.2, '#ffe0b0', 0.0); bm.position.set(0, 5.8, 0.4); g.add(bm);
    gSys.add(g); return { ...d, f, g, bm, pl };
  });
  // the warm light's route through the system (x along the line of stations)
  const route = [
    [S('break') - 0.6, v3(-4.0, 0.9, 1.6)], [wt('break', 'break'), v3(0.35, 0.95, 0.75)],
    [S('walk'), v3(6.5, 0.45, 0.6)], [wt('walk', 'scroll'), v3(10.4, 0.45, -0.6)], [wt('walk', 'doubt'), v3(14.8, 0.45, -0.3)], [wt('walk', 'checkout'), v3(19.6, 0.45, -0.9)], [Ee('walk') + 0.2, v3(22.0, 0.45, -0.4)],
    [S('edge') - 0.1, v3(TRACK.x0 - 0.5, TRACK.y + 0.05, TRACK.z + 0.42)], [wt('edge', 'edge'), v3(TRACK.x1 - 0.3, TRACK.y + 0.05, TRACK.z + 0.42)], [wt('edge', 'bugs'), v3(TRACK.x1 + 0.25, TRACK.y + 0.3, TRACK.z + 0.4)],
    [S('ai') + 0.2, v3(AIX - 2.6, 1.2, 0.6)], [Ee('ai'), v3(AIX - 1.6, 1.3, 0.5)],
    [S('systems'), v3(triX - 2.7, 2.4, 0.4)], [wt('systems', 'names'), v3(triX, 2.4, 0.4)], [wt('systems', 'questions'), v3(triX + 2.7, 2.4, 0.4)], [Ee('systems') + 0.5, v3(triX + 3.4, 2.6, 0.4)],
  ];
  const routeAt = (t) => { let i = 0; while (i < route.length - 2 && t > route[i + 1][0]) i += 1; const [ta, a] = route[i]; const [tb, b] = route[i + 1]; return a.clone().lerp(b, E.io2(seg(t, ta, tb))); };

  /* ============================================================ events for the score */
  ev(0.0, 'night'); ev(wt('buy', 'buy'), 'buy');
  ev(wt('work', 'work'), 'work'); ev(S('nobody') - 0.3, 'dive'); ev(Ee('point') + 0.2, 'hush');
  ev(S('name') - 0.9, 'name'); ev(wt('break', 'break'), 'shatter'); ev(wt('break', 'so'), 'rewind'); ev(Ee('break') - 0.05, 'seal');
  ev(wt('walk', 'scroll'), 'scroll'); ev(wt('walk', 'doubt'), 'doubt'); ev(wt('walk', 'checkout'), 'checkout');
  ev(wt('edge', 'edge'), 'edge'); ev(wt('edge', 'bugs'), 'seal'); ev(wt('ai', 'questions'), 'dart'); ev(Ee('ai') - 0.2, 'fixai');
  ['money', 'names', 'questions'].forEach((k) => ev(wt('systems', k), 'goldseal'));
  ev(S('proof') - 0.4, 'rise'); ev(LAUNCH, 'launch'); ev(S('dawn') - 0.6, 'dawn'); ev(S('talk'), 'talk');

  /* ============================================================ captions, clock and proof titles */
  const capEl = document.getElementById('cap'); const clockEl = document.getElementById('clock'); const proofEl = document.getElementById('proof');
  const clock = (t) => { const secs = 9 * 3600 + (t < LAUNCH ? -Math.ceil(LAUNCH - t) : Math.floor(t - LAUNCH)); const p = (n) => String(n).padStart(2, '0'); return `${p(Math.floor(secs / 3600))}:${p(Math.floor((secs % 3600) / 60))}:${p(secs % 60)}`; };

  /* ============================================================ per-frame */
  const tmp = new THREE.Vector3();
  function setCam(pos, target, fov, focusPt, k = 1, maxBlur = 12, roll = 0, up = null) {
    camera.position.copy(pos); camera.fov = fov; if (up) camera.up.copy(up); else camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(target); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const f = new THREE.Vector3(); camera.getWorldDirection(f); const d = Math.max(0.2, tmp.copy(focusPt).sub(pos).dot(f)); look.focus = d; look.scale = d * k; look.maxBlur = maxBlur;
  }
  const hand = (t, a = 1) => v3(wob(t, 1) * 0.03 * a, wob(t, 2) * 0.022 * a, wob(t, 3) * 0.018 * a);
  const A = (k, x, y, z) => v3(AREA[k] + x, y, z);

  function update(t) {
    Object.assign(look, { bloom: 0.62, bloomThreshold: 1.0, bloomRadius: 0.75, exposure: 1.0, grain: 0.04, vig: 0.62, ca: 0.0016, smear: [0, 0], lift: 0, sat: 1.04, tint: [1, 1, 1], fade: 0, streak: 0.45, streakThresh: 2.2, streakLen: 5, streakTint: [1.0, 0.8, 0.55], bars: 0.075, flash: 0, seed: Math.round(t * 30) });
    for (const k of Object.keys(groups)) groups[k].visible = false;
    scene.background.copy(nightSky); scene.fog.color.set('#05060e'); scene.fog.near = 90; scene.fog.far = 700; scene.environment = envNight;
    sun.intensity = 0; rim.intensity = 0; hemi.intensity = 0.2;
    // captions sit in the lower bar
    let cap = ''; let ca = 0;
    for (const l of timing.lines) if (t >= l.start - 0.08 && t <= l.end + 0.3) { cap = l.show; ca = clamp(Math.min((t - l.start + 0.08) / 0.15, (l.end + 0.3 - t) / 0.2)); }
    capEl.textContent = cap; capEl.style.opacity = String(ca);
    clockEl.textContent = clock(t);
    clockEl.style.opacity = String(seg(t, 0.4, 1.0) * (1 - seg(t, S('dawn') + 1.0, S('dawn') + 1.6)));
    clockEl.style.color = t >= LAUNCH ? 'rgba(125,255,184,.95)' : 'rgba(255,216,74,.8)';
    proofEl.style.opacity = '0';

    /* ---------------- CITY: the night before, the launch, dawn, the end card */
    const inCity = t < S('name') - 0.3 || t >= S('proof') - 0.4;
    if (inCity) {
      groups.city.visible = true;
      C.uni.uT.value = t; C.uni.scale.value = H * 0.9;
      C.uni.uWave.value = t > LAUNCH ? (t - LAUNCH) * 110 : -1;
      const dawn = E.io(seg(t, S('dawn') - 0.6, S('dawn') + 3.4));
      C.uni.uDawn.value = dawn * 0.9; C.uni.uOn.value = 1;
      sky.material.uniforms.dawn.value = dawn;
      C.uni.fogC.value.lerpColors(new THREE.Color(0.09, 0.1, 0.2), new THREE.Color(0.6, 0.32, 0.22), dawn);
      scene.background.lerpColors(nightSky, new THREE.Color('#2b1a22'), dawn); scene.fog.color.lerpColors(new THREE.Color('#05060e'), new THREE.Color('#5a3a3c'), dawn);
      sunGlow.material.opacity = dawn; sunGlow.visible = dawn > 0;
      sun.position.set(60, 18, -200); sun.target.position.set(0, 0, 0); sun.intensity = 0.9 * dawn;
      hemi.intensity = 0.08 + dawn * 0.35; hemi.color.set('#ffc7a0'); hemi.groundColor.set('#1a1014');
      const flow = 0.45 + 0.9 * seg(t, wt('work', 'their') - 0.2, wt('work', 'work')) + seg(t, LAUNCH, LAUNCH + 0.5) * 0.6;
      streams.material.uniforms.opacity.value = Math.min(1.4, flow) * (1 - dawn * 0.75);
      const sa = streams.geometry.attributes.position;
      for (let i = 0; i < NSTR; i += 1) {
        const q = strSeed[i]; const [[ax, az], [bx, bz]] = C.roads[q.road];
        const u = ((t * q.sp * 0.016 * q.dir + q.ph) % 1 + 1) % 1;
        const len = Math.hypot(bx - ax, bz - az); const nx = -(bz - az) / len; const nz = (bx - ax) / len;
        sa.setXYZ(i, ax + (bx - ax) * u + nx * q.lane, 0.12, az + (bz - az) * u + nz * q.lane);
      }
      sa.needsUpdate = true;
      const arr = seg(t, S('dawn') + 0.6, S('dawn') + 2.0);
      arrivals.material.uniforms.opacity.value = arr * 1.2 * (1 - seg(t, S('talk') - 0.4, S('talk') + 0.8) * 0.6);
      const aa = arrivals.geometry.attributes.position;
      arrSeed.forEach(([x, z, ph, sp], i) => { const k = ((t - S('dawn')) * sp * 0.25 + ph) % 3; aa.setXYZ(i, x, 0.2 + k * 1.4, z); });
      aa.needsUpdate = true;
      // the phone: waiting, then confirmed
      const secs = Math.max(0, Math.ceil(LAUNCH - t));
      if (t < S('name')) { if (phone.g.userData.s !== secs) { phone.draw('wait', secs); phone.g.userData.s = secs; } } else if (phone.g.userData.s !== 'done') { phone.draw('done', 0); phone.g.userData.s = 'done'; }
      // the warm light
      let orbP = null; let orbK = 1;
      if (t >= S('nobody') - 0.3 && t < S('name') - 0.3) orbP = cityOrbAt(t);
      else if (t >= S('there') - 0.8) { const q = E.io(seg(t, S('launch') - 0.1, S('talk') + 0.1)); orbP = REST.clone().lerp(v3(4.13, 2.42, -9.0), q); orbK = lerp(1, 2.2, q); }
      if (orbP) { orb.visible = true; setOrb(A('city', orbP.x, orbP.y, orbP.z), orbK); C.uni.uOrb.value.copy(orbP); } else { orb.visible = false; C.uni.uOrb.value.set(0, -99, 0); }
      const tk = seg(t, S('launch') + 0.4, S('talk') + 0.2);
      talk.mesh.visible = tk > 0; talk.uni.reveal.value = E.io(tk); talk.mesh.position.set(-0.05, 2.5, -9.0);
      url.mesh.visible = t > S('talk'); url.uni.reveal.value = seg(t, S('talk') + 0.3, S('talk') + 1.2); url.mesh.position.set(0.2, 1.62, -9.0);

      if (t < S('nobody') - 0.3) {
        // the phone, then the pull-back: one light becomes a million
        const pull = seg(t, S('buy') - 0.6, Ee('work') + 0.3);
        const lg = E.io(pull);
        const h = Math.exp(lerp(Math.log(3.2), Math.log(78), lg));
        const tilt = E.io(seg(t, S('buy') + 0.4, Ee('work')));
        const pos = A('city', lerp(0.0, -10, tilt), h, lerp(0.02, 120, tilt)).add(hand(t, 0.3 + 4 * lg));
        const tg = A('city', lerp(0, 4, tilt), 0, lerp(0, -120, tilt));
        camera.up.set(0, 1, 0);
        setCam(pos, tg, lerp(30, 36, lg), lg < 0.25 ? A('city', 0, 0.06, 0) : A('city', 0, 0, lerp(0, -60, tilt)), lerp(1.2, 0.9, lg), 16, 0, tilt < 0.02 ? v3(0, 0, -1) : null);
        look.fade = 1 - seg(t, 0.1, 0.9);
      } else if (t < S('name') - 0.3) {
        // down among the lights with the one warm light moving through them
        const q = E.expoIo(seg(t, S('nobody') - 0.3, Ee('nobody') + 0.3)); const o = orb.position;
        const high = A('city', -10, 60, 104); const low = o.clone().add(v3(-1.5, 0.55, 2.2));
        const pos = high.clone().lerp(low, q).add(hand(t, 1 + 3 * (1 - q)));
        const tg = A('city', 4, 0, -100).lerp(o.clone().add(v3(0.45, -0.08, -0.5)), q);
        setCam(pos, tg, lerp(36, 30, q), q > 0.6 ? o : A('city', 0, 0, -40), lerp(0.9, 2.6, q), 18);
        const out = seg(t, Ee('point') + 0.5, S('name') - 0.3);
        C.uni.uOn.value = 1 - out * 0.97; streams.material.uniforms.opacity.value *= 1 - out;
        look.fade = out * 0.9;
      } else if (t < LAUNCH + 0.2) {
        const q = E.io(seg(t, S('proof') - 0.4, LAUNCH));
        setCam(A('city', lerp(-4, 4, q), lerp(16, 76, q), lerp(20, 110, q)).add(hand(t, 2)), A('city', 0, 0, lerp(-20, -110, q)), 35, A('city', 0, 0, lerp(-10, -60, q)), lerp(1.6, 0.9, q), 14);
        const pr = [['4', 'YEARS · SALESFORCE · SHOPIFY', S('proof') + 0.1], ['11', 'CERTIFICATIONS', wt('proof', 'eleven') - 0.1], ['0', 'P1 BUGS IN PRODUCTION', wt('proof', 'not') - 0.1]];
        let cur = pr[0]; for (const p of pr) if (t >= p[2]) cur = p;
        proofEl.querySelector('b').textContent = cur[0]; proofEl.querySelector('i').textContent = cur[1];
        proofEl.style.opacity = String(seg(t, S('proof') + 0.1, S('proof') + 0.4) * (1 - seg(t, LAUNCH - 0.45, LAUNCH - 0.05)));
        look.flash = Math.sin(seg(t, S('proof') - 0.4, S('proof') - 0.1) * Math.PI) * 0.35;
      } else if (t < S('dawn') - 0.6) {
        const q = E.io(seg(t, LAUNCH, S('dawn') - 0.6));
        setCam(A('city', lerp(4, 0, q), lerp(76, 60, q), lerp(110, 92, q)).add(hand(t, 1.5)), A('city', 0, 0, -110), 35, A('city', 0, 0, -60), 0.9, 14);
        look.flash = Math.exp(-Math.abs(t - LAUNCH) * 8) * 0.25 * (t > LAUNCH ? 1 : 0);
      } else {
        // dawn: low across the city toward the sun; down to the phone and the warm light; the end card
        const q = E.io(seg(t, S('dawn') - 0.6, S('there') - 0.3));
        const rr = E.io(seg(t, S('there') - 0.5, Ee('there') + 0.2));
        const e = E.io(seg(t, S('launch') - 0.1, S('talk') + 0.3));
        let pos = A('city', lerp(0, -2, q), lerp(60, 7, q), lerp(92, 22, q));
        let tg = A('city', lerp(0, 8, q), lerp(0, 2.5, q), lerp(-110, -160, q));
        pos = pos.lerp(A('city', -1.4, 1.55, 2.4), rr); tg = tg.lerp(A('city', 0.3, 0.05, 0.0), rr);
        pos = pos.lerp(A('city', 1.2, 3.0, 2.2), e); tg = tg.lerp(A('city', 1.2, 2.3, -9), e);
        setCam(pos.add(hand(t, 1.2)), tg, lerp(35, 32, q), e > 0.4 ? A('city', 1.2, 2.4, -9) : rr > 0.4 ? A('city', 0.3, 0.06, 0) : A('city', 0, 0, -40), lerp(1.0, 2.2, rr) * (1 - e * 0.7), 14);
        look.tint = [1 + dawn * 0.06, 1 + dawn * 0.01, 1 - dawn * 0.05];
      }
      return look;
    }

    /* ---------------- NAME */
    if (t < S('break') - 0.6) {
      groups.name.visible = true;
      const a = S('name') - 0.3; const b = S('break') - 0.6;
      const q = seg(t, a, wt('name', 'qa') - 0.1);
      const p = A('name', lerp(-7.6, 7.4, E.io2(q)), 0.75, lerp(1.35, 1.1, q));
      orb.visible = true; setOrb(p, 1.0);
      role.uni.reveal.value = seg(t, wt('name', 'qa') - 0.2, wt('name', 'qa') + 1.3);
      nameRim.intensity = 40 * seg(t, a, a + 1.4);
      hemi.intensity = 0.05;
      const c = E.sine(seg(t, a, b));
      setCam(A('name', lerp(-1.2, 1.0, c), lerp(1.3, 1.45, c), lerp(23.5, 19.5, c)).add(hand(t)), A('name', lerp(-0.4, 0.4, c), 0.55, 0), 30, A('name', 0, 0.7, 0.4), 0.5, 9);
      look.flash = Math.sin(seg(t, a, a + 0.3) * Math.PI) * 0.15;
      look.fade = 1 - seg(t, a, a + 0.45);
      return look;
    }

    /* ---------------- SYSTEM */
    groups.sys.visible = true; scene.environment = envSys;
    hemi.intensity = 0.14; rim.position.set(AREA.sys + 30, 6, -10); rim.target.position.set(AREA.sys + 30, 0, 0); rim.intensity = 16;
    const op = routeAt(t); orb.visible = true; setOrb(A('sys', op.x, op.y, op.z), 1);
    // the store: break, rewind, sealed
    const tB = wt('break', 'break'); const tSo = wt('break', 'so'); const tSeal = Ee('break') - 0.1;
    let sim = 0;
    if (t >= tB && t < tSo) sim = E.out(seg(t, tB, tSo)) * 0.85;
    else if (t >= tSo && t < tSeal) sim = (1 - E.in(seg(t, tSo, tSeal))) * 0.85;
    shop.setT(sim);
    if (t < tB) shop.setCracks(seg(t, tB - 0.6, tB) * shop.maxD, [4.5, 0.25, 0.35], 1.8);
    else if (t >= tSeal) shop.setCracks(99, [goldSeam[0] * (1 + 1.6 * Math.exp(-(t - tSeal) * 4)), goldSeam[1], goldSeam[2]], 1.5);
    shopSign.uni.opacity.value = sim > 0.01 ? 0 : 1;
    // the walk
    const tw0 = S('walk'); const tScroll = wt('walk', 'scroll'); const tDoubt = wt('walk', 'doubt'); const tCheck = wt('walk', 'checkout');
    rooms[0].pg.material.map.offset.y = -0.25 * E.io(seg(t, tScroll, tScroll + 1.2));
    rooms[0].pg.material.map.wrapT = THREE.RepeatWrapping;
    rooms[2].pg.material.color.setRGB(1.3, 1.35 + 0.8 * seg(t, tCheck, tCheck + 0.4), 1.6);
    steps.forEach((m, i) => { const st = tw0 + i * ((tCheck + 0.4 - tw0) / steps.length); const p = routeAt(st); m.position.set(p.x + (i % 2 ? 0.08 : -0.08), 0.004, p.z + (i % 2 ? 0.06 : -0.06)); const v = seg(t, st, st + 0.05) * (1 - seg(t, st + 1.6, st + 3.2) * 0.75); m.material.opacity = v; m.visible = v > 0; });
    doubts.forEach((d, i) => { const at = tDoubt - 0.25 + i * 0.18; const p = route[4][1]; d.mesh.position.set(p.x - 1.2 + i * 1.1, 1.0 + (i % 2) * 0.35 + E.back(seg(t, at, at + 0.4)) * 0.4, p.z - 0.2); d.uni.opacity.value = seg(t, at, at + 0.15) * (1 - seg(t, tCheck, tCheck + 0.5)); d.mesh.lookAt(camera.position); });
    // the edge
    const tEdge = wt('edge', 'edge'); const tBugs = wt('edge', 'bugs');
    const kx = t < tEdge ? lerp(TRACK.x0, TRACK.x1, E.io2(seg(t, S('edge') - 0.1, tEdge))) : TRACK.x1 + 0.25 * E.back(seg(t, tEdge, tEdge + 0.4));
    knob.position.set(kx, TRACK.y + 0.24, TRACK.z);
    if (t < tBugs) edgeEnd.setCracks(seg(t, tEdge + 0.2, tEdge + 0.8) * edgeEnd.maxD * 1.2, [4.5, 0.25, 0.35], 2.0); else edgeEnd.setCracks(99, goldSeam, 1.6);
    // the AI
    const tQ = wt('ai', 'questions'); const tFix = Ee('ai') - 0.2;
    const mc = mind.geometry.attributes.col; const mp = mind.geometry.attributes.position;
    const red = Math.exp(-Math.max(0, t - tQ - 0.45) * 3) * seg(t, tQ + 0.3, tQ + 0.45) * (1 - seg(t, tFix, tFix + 0.3)); const green = seg(t, tFix, tFix + 0.3) * (1 - seg(t, S('systems'), S('systems') + 0.6));
    for (let i = 0; i < 1300; i += 1) { const [x, y, z, ph] = mindSeed[i]; const a = t * (0.7 + ph) + ph * 6; const c = Math.cos(a * 0.6); const s = Math.sin(a * 0.6); mp.setXYZ(i, AIX + x * c - z * s, 1.35 + y, -1.0 + x * s + z * c); const base = ph < 0.5 ? [0.5, 0.6, 1.6] : [1.6, 1.15, 0.5]; mc.setXYZ(i, lerp(lerp(base[0], 4.0, red), 0.5, green), lerp(lerp(base[1], 0.3, red), 2.4, green), lerp(lerp(base[2], 0.4, red), 1.2, green)); }
    mp.needsUpdate = true; mc.needsUpdate = true;
    qs.forEach((q, i) => { const a = t * 0.35 + (i / 3) * Math.PI * 2; q.mesh.position.set(AIX + Math.cos(a) * 1.9, 1.25 + Math.sin(a * 1.3 + i) * 0.35, -1.0 + Math.sin(a) * 1.2); q.mesh.lookAt(camera.position); q.uni.reveal.value = seg(t, S('ai') + 0.2 + i * 0.25, S('ai') + 0.9 + i * 0.25); q.uni.opacity.value = 1 - seg(t, S('systems') - 0.2, S('systems') + 0.3); });
    const dp = seg(t, tQ - 0.1, tQ + 0.4); dart.visible = dp > 0 && dp < 1; dart.position.copy(v3(op.x, op.y, op.z).lerp(v3(AIX, 1.35, -1.0), E.in(dp)));
    // the three systems
    sys3.forEach((d, i) => { const tn = wt('systems', d.key); const on = seg(t, tn - 0.15, tn + 0.25); d.bm.material.uniforms.intensity.value = 0.26 * on; d.f.setCracks(99, [goldSeam[0] * (0.25 + 0.75 * on) * (1 + 1.8 * Math.exp(-Math.max(0, t - tn) * 4) * (t > tn ? 1 : 0)), goldSeam[1] * (0.25 + 0.75 * on), goldSeam[2] * (0.25 + 0.75 * on)], 1.5); d.g.rotation.y = Math.sin(t * 0.5 + i) * 0.12; d.pl.material.opacity = 0.35 + 0.65 * on; });
    // cameras: one continuous journey along the line of stations
    const o = orb.position;
    if (t < S('walk')) {
      const q = E.sine(seg(t, S('break') - 0.6, S('walk')));
      const shake = 3 * Math.exp(-Math.abs(t - tB) * 6) * (t > tB ? 1 : 0);
      setCam(A('sys', lerp(-2.4, -0.2, q), lerp(1.6, 1.35, q), lerp(6.4, 5.4, q)).add(hand(t, 1 + shake)), A('sys', lerp(-0.4, 0.4, q), 0.9, 0), 32, A('sys', 0, 0.9, 0.6), 1.0, 12);
      look.flash = Math.exp(-Math.abs(t - tSeal) * 9) * 0.22 + Math.sin(seg(t, S('break') - 0.6, S('break') - 0.35) * Math.PI) * 0.3;
      look.fade = 1 - seg(t, S('break') - 0.6, S('break') - 0.3);
    } else {
      const lead = v3(1.8, 0, -0.6);
      const back = v3(-2.6, 1.3, 4.6);
      const pos = o.clone().add(back).add(hand(t)); const tg = o.clone().add(lead);
      // pull back for the three systems
      const wide = E.io(seg(t, S('systems') - 0.3, S('systems') + 0.6));
      const pw = A('sys', triX - 0.4, 1.9, 6.4); const tw = A('sys', triX, 1.2, -1);
      setCam(pos.lerp(pw, wide), tg.lerp(tw, wide), lerp(31, 33, wide), wide > 0.5 ? A('sys', triX, 1.3, -1) : o, lerp(1.6, 0.8, wide), 12);
      look.flash = Math.exp(-Math.abs(t - tBugs) * 10) * 0.2 * (t > tBugs ? 1 : 0);
    }
    return look;
  }

  return { scene, camera, update, events, T: { LAUNCH } };
}
