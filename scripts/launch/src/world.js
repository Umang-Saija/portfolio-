// The story. The portfolio is a long paper page lying on a dark desk, one coloured sheet per section, overlapping like the
// site's own sheets. A bug runs down it; every section catches it in its own way; the tester finds it; it ends taped in the
// log, the way the first one was in 1947.
import * as THREE from 'three';
import { PAL, clamp, lerp, seg, E, tween, rng, wob, slab, paper, word, canvasTex, roundRectShape, loadImage, imageTex } from './engine.js';
import { Bug } from './bug.js';

/* ------------------------------------------------------------------ timeline */
export const T = {
  open: [0.0, 3.6], hero: [3.6, 7.2], money: [7.2, 12.0], names: [12.0, 16.2], ask: [16.2, 20.4],
  edge: [20.4, 25.8], certs: [25.8, 29.4], found: [29.4, 32.6], log: [32.6, 39.0],
};
export const DURATION = 39.0;
const sceneAt = (t) => Object.keys(T).find((k) => t >= T[k][0] && t < T[k][1]) || 'log';

/* ------------------------------------------------------------------ the page */
const SW = 46; const SL = 44; const OVER = 4;
const SHEETS = [
  { key: 'hero', color: '#15161f', edge: '#2b2d3a' },
  { key: 'money', color: PAL.sun, edge: '#f6ebbb' },
  { key: 'names', color: PAL.chalk, edge: '#dfe2ea' },
  { key: 'ask', color: PAL.tangerine, edge: '#ffd3c0' },
  { key: 'edge', color: PAL.teal, edge: '#c4e8ee' },
  { key: 'certs', color: PAL.cobalt, edge: '#cdd2ff' },
];
SHEETS.forEach((s, i) => { s.zc = -(i * (SL - OVER)) - SL / 2; s.top = 0.12 + i * 0.03; });
const S = Object.fromEntries(SHEETS.map((s) => [s.key, s]));
const LOGX = 420; // the logbook lives on the same desk, far to the right

/* ------------------------------------------------------------------ bug tracks */
// Keys: {t, x, z, stop?, v?, yaw?}. Positions are Hermite-interpolated in time; velocity is continuous through keys and zero at
// stops (or v at the ends). Distance and heading are pre-integrated so the gait never slides.
class Track {
  constructor(keys, y) {
    this.k = keys; this.y = y;
    const n = keys.length;
    this.m = keys.map((k, i) => {
      if (k.v) return k.v;
      if (k.stop || i === 0 || i === n - 1) return [0, 0];
      const a = keys[i - 1]; const b = keys[i + 1];
      return [(b.x - a.x) / (b.t - a.t), (b.z - a.z) / (b.t - a.t)];
    });
    const t0 = keys[0].t; const t1 = keys[n - 1].t;
    this.t0 = t0; this.dt = 1 / 240;
    this.dist = []; this.yaw = [];
    let d = 0; let yaw = keys[0].yaw ?? 0; let prev = this.raw(t0);
    for (let t = t0; t <= t1 + 0.5; t += this.dt) {
      const p = this.raw(t);
      const dx = p[0] - prev[0]; const dz = p[1] - prev[1]; const step = Math.hypot(dx, dz);
      d += step;
      if (step / this.dt > 0.3) yaw = Math.atan2(-dz, dx);
      this.dist.push(d); this.yaw.push(yaw);
      prev = p;
    }
  }
  raw(t) {
    const k = this.k; const n = k.length;
    if (t <= k[0].t) return [k[0].x + this.m[0][0] * (t - k[0].t), k[0].z + this.m[0][1] * (t - k[0].t)];
    if (t >= k[n - 1].t) { const l = k[n - 1]; return [l.x + this.m[n - 1][0] * (t - l.t), l.z + this.m[n - 1][1] * (t - l.t)]; }
    let i = 0; while (t > k[i + 1].t) i += 1;
    const a = k[i]; const b = k[i + 1]; const h = b.t - a.t; const s = (t - a.t) / h;
    const h00 = 2 * s ** 3 - 3 * s ** 2 + 1; const h10 = s ** 3 - 2 * s ** 2 + s; const h01 = -2 * s ** 3 + 3 * s ** 2; const h11 = s ** 3 - s ** 2;
    return [h00 * a.x + h10 * h * this.m[i][0] + h01 * b.x + h11 * h * this.m[i + 1][0], h00 * a.z + h10 * h * this.m[i][1] + h01 * b.z + h11 * h * this.m[i + 1][1]];
  }
  at(t) {
    const p = this.raw(t);
    const idx = clamp(Math.round((t - this.t0) / this.dt), 0, this.dist.length - 1);
    const q = this.raw(t + 0.02); const speed = Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.02;
    return { x: p[0], z: p[1], yaw: this.yaw[idx], dist: this.dist[idx], speed };
  }
}

/* ------------------------------------------------------------------ printed textures */
const PX = 90; // canvas pixels per world unit for printed things
// Printed textures never clip: any line wider than the room it has is scaled down to fit (and reported, so it can be fixed).
function fitting(g, w, name) {
  const fill = g.fillText.bind(g);
  g.fillText = (str, x, y) => {
    const m = g.measureText(str).width;
    const room = g.textAlign === 'center' ? w - 2 * 40 : g.textAlign === 'right' ? x - 40 : w - x - 40;
    if (m <= room) return fill(str, x, y);
    console.warn(`fit: "${str}" in ${name} scaled to ${(room / m).toFixed(2)}`);
    g.save(); g.translate(x, y); g.scale(room / m, room / m); fill(str, 0, 0); g.restore();
  };
}
function printTex(w, d, draw, name = '?') { return canvasTex(Math.round(w * PX), Math.round(d * PX), (g, cw, ch) => { fitting(g, cw, name); draw(g, cw, ch); }); }
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function dashed(g, x0, x1, y, col = 'rgba(11,12,18,.35)') { g.strokeStyle = col; g.lineWidth = 4; g.setLineDash([14, 12]); g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.setLineDash([]); }
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* ------------------------------------------------------------------ build */
export async function buildWorld(base) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PAL.ink).multiplyScalar(0.55);
  scene.fog = new THREE.Fog(scene.background, 70, 220);
  const camera = new THREE.PerspectiveCamera(32, 1080 / 1350, 0.1, 900);
  const events = [];
  const ev = (t, type, extra) => events.push({ t: Math.round(t * 1000) / 1000, type, ...extra });

  /* desk */
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1200), paper('#16171f', { rough: 0.95, repeat: 0.02, bumpScale: 2 }));
  desk.rotation.x = -Math.PI / 2; desk.position.set(200, -0.001, -150); desk.receiveShadow = true;
  scene.add(desk);

  /* lights */
  const hemi = new THREE.HemisphereLight('#c9d4ff', '#2a1d14', 0.9);
  scene.add(hemi);
  const key = new THREE.SpotLight('#ffe9cc', 2.6, 0, 0.62, 0.75, 0);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03;
  key.shadow.camera.near = 5; key.shadow.camera.far = 140;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight('#9fb6ff', 1.1);
  scene.add(rim, rim.target);
  const crossTex = canvasTex(512, 512, (g, w) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, w);
    const c = w / 2;
    g.fillStyle = '#fff'; g.beginPath(); g.arc(c, c, w * 0.45, 0, 7); g.fill();
    g.fillStyle = '#000'; g.beginPath(); g.arc(c, c, w * 0.41, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.62)'; g.beginPath(); g.arc(c, c, w * 0.41, 0, 7); g.fill();
    g.strokeStyle = '#000'; g.lineWidth = 10;
    for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) { g.beginPath(); g.moveTo(c + Math.cos(a) * w * 0.15, c + Math.sin(a) * w * 0.15); g.lineTo(c + Math.cos(a) * w * 0.41, c + Math.sin(a) * w * 0.41); g.stroke(); }
    g.lineWidth = 6; g.beginPath(); g.arc(c, c, w * 0.24, 0, 7); g.stroke();
  });
  const hunt = new THREE.SpotLight('#fff4dc', 0, 0, 0.16, 0.2, 0);
  hunt.map = crossTex; hunt.castShadow = true; hunt.shadow.mapSize.set(1024, 1024); hunt.shadow.bias = -0.0004;
  scene.add(hunt, hunt.target);

  /* the page: six sheets */
  for (const s of SHEETS) {
    const g = slab(SW, SL, { color: s.color, edge: s.edge, thick: s.top, radius: 3.2, roundTop: false, roundBottom: true });
    g.position.set(0, 0, s.zc);
    scene.add(g);
  }

  /* dust motes drifting in the light */
  const moteTex = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const NM = 260; const mr = rng(11); const moteSeed = [];
  const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NM * 3), 3));
  for (let i = 0; i < NM; i += 1) moteSeed.push([mr() * 2 - 1, mr(), mr() * 2 - 1, mr() * 6.28, 0.3 + mr()]);
  const motes = new THREE.Points(mg, new THREE.PointsMaterial({ map: moteTex, size: 0.16, color: '#ffdcae', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
  motes.frustumCulled = false;
  scene.add(motes);

  /* the bug */
  const bug = new Bug();
  scene.add(bug.root);

  /* ============================================================ HERO: the name pops up */
  const hero = new THREE.Group(); scene.add(hero);
  const umang = word('UMANG', { cap: 5.0, depth: 1.1, face: PAL.chalk, side: '#c4c8d6', spacing: 0.05 });
  umang.group.position.set(0, S.hero.top, S.hero.zc - 9);
  const saija = word('SAIJA', { cap: 5.0, depth: 1.1, face: '#1d1f2b', side: PAL.sun, emissiveSide: PAL.sun, spacing: 0.05 });
  saija.group.position.set(0, S.hero.top, S.hero.zc + 2);
  hero.add(umang.group, saija.group);
  const heroLetters = [...umang.letters.map((l, i) => ({ ...l, d: 0.5 + i * 0.09 })), ...saija.letters.map((l, i) => ({ ...l, d: 0.9 + i * 0.09 }))];
  heroLetters.forEach((l) => ev(l.d + 0.14, 'pop'));
  const tag = slab(17, 2.6, { color: PAL.sun, edge: '#f4e7a8', thick: 0.06, radius: 1.3, print: printTex(17, 2.6, (g, w, h) => {
    g.fillStyle = PAL.ink; g.font = '800 84px "JB Mono"'; g.textBaseline = 'middle'; g.textAlign = 'center';
    g.fillText('QA ANALYST · ANATTA DESIGN', w / 2, h / 2 + 6);
  }, 'tag') });
  tag.position.set(1.5, S.hero.top, S.hero.zc + 13.5); tag.rotation.y = -0.04;
  hero.add(tag);
  const heroTrack = new Track([
    { t: 0.9, x: -17, z: S.hero.zc + 8.5, v: [4.6, -0.4] },
    { t: 2.6, x: -9.2, z: S.hero.zc + 7.8 },
    { t: 4.7, x: -2.4, z: S.hero.zc + 8.6, stop: true },
    { t: 5.95, x: -2.4, z: S.hero.zc + 8.6, stop: true },
    { t: 6.35, x: 0.6, z: S.hero.zc + 8.9 },
    { t: 7.25, x: 9.5, z: S.hero.zc + 8.2, v: [10.5, -0.5] },
  ], S.hero.top);

  /* ============================================================ MONEY: the receipt */
  const money = new THREE.Group(); scene.add(money);
  const RW = 14; const RD = 27;
  const rowsY = {};
  const receiptTex = printTex(RW, RD, (g, w, h) => {
    g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, w, h);
    const L = 70; const R = w - 70; let y = 120;
    g.fillStyle = PAL.ink; g.textBaseline = 'alphabetic';
    g.font = '900 120px Anybody'; g.textAlign = 'center'; g.fillText('PARCEL & CO.', w / 2, y + 60); y += 120;
    g.font = '500 44px "JB Mono"'; g.fillStyle = 'rgba(11,12,18,.6)'; g.fillText('ORDER #1042 · CHECKOUT', w / 2, y + 30); y += 90;
    dashed(g, L, R, y); y += 90;
    const row = (a, b, big, id) => {
      g.textAlign = 'left'; g.fillStyle = PAL.ink; g.font = big ? '900 86px Anybody' : '600 64px "Schibsted Grotesk"'; g.fillText(a, L, y);
      if (b) { g.textAlign = 'right'; g.font = '500 64px "JB Mono"'; g.fillText(b, R, y); }
      if (id) rowsY[id] = y;
      y += big ? 150 : 108;
    };
    row('Linen shirt ×1', '$48.00'); row('Canvas tote ×1', '$22.00');
    y -= 20; dashed(g, L, R, y); y += 100;
    row('Subtotal', '$70.00'); row('Shipping', '$5.00'); row('Tax (8%)', '$5.60');
    y -= 20; dashed(g, L, R, y); y += 120;
    row('TOTAL', '', true, 'total');
    y += 20; dashed(g, L, R, y); y += 90;
    g.fillStyle = PAL.ink; const r = rng(4);
    for (let x = L; x < R - 10;) { const bw = 4 + Math.floor(r() * 4) * 4; g.fillRect(x, y, bw, 150); x += bw + 6 + Math.floor(r() * 3) * 5; }
    y += 210; g.font = '500 40px "JB Mono"'; g.textAlign = 'center'; g.fillStyle = 'rgba(11,12,18,.55)'; g.fillText('THANK YOU · demo-store.test', w / 2, y);
  });
  const receipt = slab(RW, RD, { color: '#fbfaf6', edge: '#e7e3d8', thick: 0.05, radius: 0.15, print: receiptTex, rough: 0.7 });
  const RZ = S.money.zc + 3.5;
  receipt.position.set(-1.5, S.money.top, RZ); receipt.rotation.y = 0.04;
  money.add(receipt);
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, RW + 0.2, 48, 1), [paper('#fbfaf6', { rough: 0.7 }), paper('#e9e4d6'), paper('#e9e4d6')]);
  roll.rotation.z = Math.PI / 2; roll.position.set(-1.5 - Math.sin(0.04) * (RD / 2), S.money.top + 1.25, RZ - RD / 2 - 0.4); roll.rotation.y = 0.04; roll.castShadow = true; roll.receiveShadow = true;
  money.add(roll);
  const totalTex = canvasTex(620, 150, () => {});
  const drawTotal = (p) => {
    const g = totalTex.userData.g; const w = 620; const h = 150;
    g.clearRect(0, 0, w, h);
    g.font = '800 104px "JB Mono"'; g.textAlign = 'right'; g.textBaseline = 'alphabetic';
    const from = '$80.60'; const to = '$79.60'; const cw = 63;
    g.save(); g.beginPath(); g.rect(0, 8, w, h - 16); g.clip();
    for (let i = 0; i < from.length; i += 1) {
      const x = w - 20 - (from.length - 1 - i) * cw;
      if (from[i] === to[i]) { g.fillStyle = PAL.ink; g.fillText(from[i], x, 112); continue; }
      const off = E.back(clamp(p * 1.15 - i * 0.06), 1.4) * 120;
      g.fillStyle = PAL.ink; g.fillText(from[i], x, 112 - off);
      g.fillStyle = '#d4142c'; g.fillText(to[i], x, 232 - off);
    }
    g.restore();
    totalTex.needsUpdate = true;
  };
  drawTotal(0);
  const totalW = 620 / PX; const totalH = 150 / PX;
  const totalPlane = new THREE.Mesh(new THREE.PlaneGeometry(totalW, totalH), paper('#ffffff', { map: totalTex, rough: 0.7 }));
  totalPlane.material.transparent = true;
  totalPlane.rotation.x = -Math.PI / 2;
  const totalLocal = v3(RW / 2 - 70 / PX - totalW / 2 + 20 / PX, 0.05 + 0.008, -RD / 2 + (rowsY.total - 75) / PX + totalH / 2 - 0.15);
  totalPlane.position.copy(totalLocal);
  receipt.add(totalPlane);
  receipt.updateMatrixWorld(true);
  const totalW0 = totalLocal.clone().applyMatrix4(receipt.matrixWorld);
  // BUG-01 ticket: stands up behind the total like a pop-up card
  const ticket = new THREE.Group();
  const tk = slab(9.2, 5.2, { color: PAL.chalk, edge: '#ffffff', thick: 0.12, radius: 0.5, print: printTex(9.2, 5.2, (g, w) => {
    g.fillStyle = PAL.chalk; g.fillRect(0, 0, w, 470);
    g.fillStyle = '#d4142c'; rr(g, 0, 0, w, 120, [40, 40, 0, 0]); g.fill();
    g.fillStyle = '#fff'; g.font = '800 64px "JB Mono"'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('BUG-01', 44, 62);
    g.textAlign = 'right'; g.fillText('MAJOR', w - 44, 62);
    g.fillStyle = PAL.ink; g.textAlign = 'left'; g.font = '900 64px Anybody'; g.fillText('Order total is $1 short', 44, 196);
    g.font = '600 46px "Schibsted Grotesk"'; g.fillStyle = 'rgba(11,12,18,.75)';
    g.fillText('Expected   $80.60', 44, 290); g.fillText('Actual       $79.60', 44, 356);
    g.font = '500 36px "JB Mono"'; g.fillStyle = 'rgba(11,12,18,.5)'; g.fillText('subtotal + shipping + tax ≠ total', 44, 420);
  }) });
  ticket.add(tk);
  ticket.scale.setScalar(0.62);
  ticket.position.set(totalW0.x + 0.6, S.money.top, totalW0.z - 1.6);
  money.add(ticket);
  const TKC = v3(ticket.position.x, S.money.top + 1.5, ticket.position.z - 0.9);
  const moneyWord = word('MONEY', { cap: 5.2, depth: 0.9, face: PAL.ink, side: '#2b2d3a' });
  moneyWord.group.position.set(1.5, S.money.top, S.money.zc - 15.5);
  money.add(moneyWord.group);
  const bugOnTotal = { x: totalW0.x - 2.5, z: totalW0.z + 0.45 };
  const moneyTrack = new Track([
    { t: 7.0, x: -16, z: totalW0.z + 1.6, v: [9, -0.5] },
    { t: 8.55, x: bugOnTotal.x, z: bugOnTotal.z, stop: true },
    { t: 10.2, x: bugOnTotal.x, z: bugOnTotal.z, stop: true },
    { t: 10.8, x: bugOnTotal.x + 2.6, z: bugOnTotal.z + 2.2 },
    { t: 12.2, x: bugOnTotal.x + 13, z: bugOnTotal.z + 4.5, v: [8, 1] },
  ], S.money.top + 0.05);
  ev(8.95, 'roll'); ev(9.75, 'pop'); ev(9.75, 'ticket');

  /* ============================================================ NAMES: data cards and a scan beam */
  const names = new THREE.Group(); scene.add(names);
  const COLS = 4; const ROWS = 5; const CW = 6.6; const CD = 3.9; const GAP = 0.75;
  const tints = [PAL.cobalt, PAL.tangerine, PAL.teal, '#c99a00', PAL.blush];
  const cards = [];
  const gx0 = -((COLS - 1) * (CW + GAP)) / 2; const gz0 = S.names.zc - 3 - ((ROWS - 1) * (CD + GAP)) / 2;
  const gzFront = gz0 + (ROWS - 1) * (CD + GAP);
  for (let r = 0; r < ROWS; r += 1) for (let c = 0; c < COLS; c += 1) {
    const id = 1040 + r * COLS + c;
    const front = printTex(CW, CD, (g, w, h) => {
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
      g.fillStyle = tints[(r * 3 + c) % tints.length]; g.beginPath(); g.arc(130, h / 2, 64, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.font = '900 54px Anybody'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String.fromCharCode(65 + ((r * 7 + c * 5) % 26)), 130, h / 2 + 3);
      g.textAlign = 'left'; g.fillStyle = PAL.ink; g.font = '800 50px "JB Mono"'; g.fillText(`ID ${id}`, 230, h / 2 - 50);
      g.font = '600 38px "Schibsted Grotesk"'; g.fillStyle = 'rgba(11,12,18,.6)'; g.fillText('Snowflake ⇄ Data Cloud', 230, h / 2 + 8);
      g.fillStyle = 'rgba(11,12,18,.08)'; rr(g, 230, h / 2 + 52, 220, 44, 22); g.fill();
      g.fillStyle = 'rgba(11,12,18,.55)'; g.font = '700 28px "JB Mono"'; g.fillText('PENDING', 252, h / 2 + 76);
    });
    const back = printTex(CW, CD, (g, w, h) => {
      g.fillStyle = PAL.pass; g.fillRect(0, 0, w, h);
      g.fillStyle = '#fff'; g.font = '900 78px Anybody'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('✓ MATCHED', w / 2, h / 2 - 22);
      g.font = '600 36px "JB Mono"'; g.fillText(`ID ${id} · 1 profile`, w / 2, h / 2 + 52);
    });
    const card = new THREE.Group();
    const body = slab(CW, CD, { color: '#ffffff', edge: '#f1f1f1', thick: 0.08, radius: 0.35, print: front });
    body.position.y = -0.04;
    const bp = new THREE.Mesh(new THREE.PlaneGeometry(CW, CD), paper('#ffffff', { map: back }));
    bp.rotation.x = Math.PI / 2; bp.position.y = -0.045; bp.receiveShadow = true;
    card.add(body, bp);
    const x = gx0 + c * (CW + GAP) + (rng(id)() - 0.5) * 0.3; const z = gz0 + r * (CD + GAP);
    card.position.set(x, S.names.top + 0.045, z); card.rotation.y = (rng(id + 7)() - 0.5) * 0.06;
    names.add(card);
    cards.push({ card, x, z, r, c, ry: card.rotation.y });
  }
  const hideCard = cards.find((k) => k.r === 2 && k.c === 1);
  const HC = v3(hideCard.x, S.names.top, hideCard.z);
  const beam = new THREE.Group();
  const beamBar = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 33, 6, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color('#9aa6ff').multiplyScalar(5) }));
  beamBar.rotation.z = Math.PI / 2;
  const curtainTex = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(160,170,255,0.75)'); gr.addColorStop(0.25, 'rgba(130,145,255,0.3)'); gr.addColorStop(1, 'rgba(120,135,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const curtain = new THREE.Mesh(new THREE.PlaneGeometry(33, 1.0), new THREE.MeshBasicMaterial({ map: curtainTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  curtain.position.y = -0.5;
  const floorTex = canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(120,135,255,0)'); gr.addColorStop(0.5, 'rgba(150,160,255,0.85)'); gr.addColorStop(1, 'rgba(120,135,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const beamFloor = new THREE.Mesh(new THREE.PlaneGeometry(33, 1.6), new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  beamFloor.rotation.x = -Math.PI / 2; beamFloor.position.y = -0.92;
  const beamLight = new THREE.PointLight('#7d8cff', 0, 9, 1);
  beamLight.position.y = 0.2;
  beam.add(beamBar, curtain, beamFloor, beamLight);
  names.add(beam);
  const namesWord = word('NAMES', { cap: 5.2, depth: 0.9, face: PAL.cobalt, side: '#5562ff' });
  namesWord.group.position.set(0, S.names.top, S.names.zc - 18);
  names.add(namesWord.group);
  const B0 = 12.2; const B1 = 14.9;
  const beamZ = (t) => tween(t, B0, B1, gz0 - 3.5, gzFront + 3.5, E.lin);
  const flipAt = (k) => B0 + ((k.z - (gz0 - 3.5)) / (gzFront - gz0 + 7)) * (B1 - B0) + k.c * 0.04;
  cards.forEach((k) => ev(flipAt(k), 'flip', { k: k.r * COLS + k.c }));
  ev(B0, 'beam');
  const FT = flipAt(hideCard);
  const namesTrack = new Track([
    { t: 12.0, x: HC.x + 0.3, z: HC.z + 1.0, stop: true, yaw: -1.35 },
    { t: FT + 0.4, x: HC.x + 0.3, z: HC.z + 1.0, stop: true },
    { t: FT + 0.95, x: HC.x + 2.6, z: HC.z + 3.0 },
    { t: 16.4, x: HC.x + 15, z: HC.z + 8, v: [9, 2.5] },
  ], S.names.top);

  /* ============================================================ ASK: speech bubbles, a catapult */
  const ask = new THREE.Group(); scene.add(ask);
  const BW = 8.6; const BH = 3.9; const BLIFT = 1.1;
  function bubble({ color, edge, tail = 1, print }) {
    const s = roundRectShape(BW, BH, 1.2);
    const shape = new THREE.Shape(s.getPoints(16).map((p) => new THREE.Vector2(p.x, p.y + BH / 2 + BLIFT)));
    const tail0 = new THREE.Shape([new THREE.Vector2(tail * (BW / 2 - 2.6), BLIFT + 0.2), new THREE.Vector2(tail * (BW / 2 - 1.0), BLIFT + 0.2), new THREE.Vector2(tail * (BW / 2 - 2.2), 0.0)]);
    const geo = new THREE.ExtrudeGeometry([shape, tail0], { depth: 0.2, bevelEnabled: false, curveSegments: 12 });
    const m = new THREE.Mesh(geo, [paper(color, { rough: 0.75 }), paper(edge)]);
    m.castShadow = true; m.receiveShadow = true;
    const g = new THREE.Group(); g.add(m);
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), paper('#ffffff', { map: print }));
    pr.material.transparent = true; pr.position.set(0, BH / 2 + BLIFT, 0.205); pr.receiveShadow = true;
    g.add(pr);
    return g; // hinge: rotates about the x axis at y=0 (the tail's tip)
  }
  const qTex = printTex(BW, BH, (g) => {
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = 'rgba(11,12,18,.5)'; g.font = '800 30px "JB Mono"'; g.fillText('CUSTOMER', 54, 76);
    g.fillStyle = PAL.ink; g.font = '800 52px "Schibsted Grotesk"';
    g.fillText('Can you refund this order?', 54, 168); g.fillText('It’s outside policy.', 54, 240);
    g.font = '500 28px "JB Mono"'; g.fillStyle = 'rgba(11,12,18,.45)'; g.fillText('ticket #77 · 14:02', 54, 306);
  });
  const aTex = printTex(BW, BH, (g) => {
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = PAL.sun; g.font = '800 30px "JB Mono"'; g.fillText('AGENT', 54, 76);
    g.fillStyle = PAL.chalk; g.font = '800 52px "Schibsted Grotesk"';
    g.fillText('I can’t approve that.', 54, 168); g.fillText('I’ll route it to a human.', 54, 240);
    g.font = '500 28px "JB Mono"'; g.fillStyle = 'rgba(244,246,251,.55)'; g.fillText('policy: refunds › 30 days → human', 54, 306);
  });
  const qB = new THREE.Group(); qB.add(bubble({ color: '#ffffff', edge: '#e6e6ea', tail: -1, print: qTex }));
  qB.position.set(-2.3, S.ask.top, S.ask.zc - 5.0); qB.rotation.y = 0.1;
  const aB = new THREE.Group(); aB.add(bubble({ color: '#16171f', edge: '#30323f', tail: 1, print: aTex }));
  aB.position.set(2.1, S.ask.top, S.ask.zc + 0.8); aB.rotation.y = -0.08;
  const pill = slab(10.4, 1.8, { color: PAL.pass, edge: '#9ae6c0', thick: 0.12, radius: 0.9, print: printTex(10.4, 1.8, (g, w, h) => {
    g.fillStyle = '#fff'; g.font = '800 62px "JB Mono"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('✓ REFUSES OUT-OF-POLICY ASKS', w / 2, h / 2 + 4);
  }) });
  const pillG = new THREE.Group(); pill.position.set(0, 0, -0.9);
  const pillHinge = new THREE.Group(); pillHinge.add(pill); pillG.add(pillHinge);
  pillG.position.set(4.6, S.ask.top, S.ask.zc + 5.4); pillG.rotation.y = -0.12;
  const askWord = word('QUESTIONS', { cap: 3.8, depth: 0.8, face: PAL.ink, side: '#33353f' });
  askWord.group.position.set(0, S.ask.top, S.ask.zc - 15.5);
  ask.add(qB, aB, pillG, askWord.group);
  ev(16.5, 'pop'); ev(17.98, 'snap'); ev(18.62, 'thud'); ev(18.9, 'pop');
  const aLocal = (x, z) => { const p = v3(x, 0, z).applyAxisAngle(v3(0, 1, 0), aB.rotation.y); return { x: aB.position.x + p.x, z: aB.position.z + p.z }; };
  const onBubble = aLocal(-0.5, -3.0);
  const landing = aLocal(-5.2, 5.6);
  const askTrack = new Track([
    { t: 16.0, x: onBubble.x - 12, z: onBubble.z + 5, v: [7, -2] },
    { t: 17.7, x: onBubble.x, z: onBubble.z, stop: true },
    { t: 18.0, x: onBubble.x, z: onBubble.z, stop: true },
  ], S.ask.top + 0.2);
  const afterTrack = new Track([
    { t: 19.75, x: landing.x, z: landing.z, stop: true },
    { t: 20.6, x: landing.x + 9, z: landing.z + 3, v: [12, 3] },
  ], S.ask.top);

  /* ============================================================ EDGE: the ruler and the gate */
  const edge = new THREE.Group(); scene.add(edge);
  const RL = 42; const RWd = 6.2; const UZ = S.edge.zc + 2;
  const vx = (v) => (v - 97.5) * 5.2; // value -> x
  const rulerTex = printTex(RL, RWd, (g, w, h) => {
    g.fillStyle = PAL.sun; g.fillRect(0, 0, w, h);
    const X = (v) => (vx(v) + RL / 2) * PX;
    g.fillStyle = 'rgba(23,178,106,.28)'; g.fillRect(0, h - 120, X(100.5), 120);
    g.fillStyle = 'rgba(255,59,92,.4)'; g.fillRect(X(100.5), h - 120, w - X(100.5), 120);
    g.fillStyle = PAL.ink;
    for (let v = 93; v <= 102; v += 0.2) {
      const x = X(v); const major = Math.abs(v - Math.round(v)) < 0.01;
      g.fillRect(x - (major ? 4 : 2), 0, major ? 8 : 4, major ? 120 : 56);
    }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let v = 94; v <= 101; v += 1) {
      g.font = `900 ${v >= 100 ? 190 : 170}px Anybody`;
      g.fillStyle = v === 101 ? '#d4142c' : PAL.ink;
      g.fillText(String(v), X(v), h / 2 + 6);
    }
    g.font = '800 46px "JB Mono"'; g.fillStyle = '#0d5b36'; g.textAlign = 'left'; g.fillText('ACCEPT 1–100', 40, h - 58);
    g.fillStyle = '#8c0f22'; g.textAlign = 'right'; g.fillText('REJECT ≥ 101', w - 40, h - 58);
  });
  const ruler = slab(RL, RWd, { color: PAL.sun, edge: '#f2e39a', thick: 0.42, radius: 0.4, print: rulerTex });
  ruler.position.set(0, S.edge.top, UZ);
  edge.add(ruler);
  const RTOP = S.edge.top + 0.42;
  const gateTex = printTex(6.4, 7.6, (g, w, h) => {
    g.fillStyle = '#e8213c'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#fff'; g.lineWidth = 16; rr(g, 30, 30, w - 60, h - 60, 30); g.stroke();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 120px Anybody'; g.fillText('REJECT', w / 2, h * 0.36);
    g.font = '900 210px Anybody'; g.fillText('101', w / 2, h * 0.64);
    g.font = '800 44px "JB Mono"'; g.fillText('MAX 100', w / 2, h * 0.86);
  });
  const gateHinge = new THREE.Group();
  const gateMesh = slab(6.4, 7.6, { color: '#e8213c', edge: '#ffb3bf', thick: 0.2, radius: 0.5, print: gateTex });
  gateMesh.rotation.set(Math.PI / 2, 0, 0); gateMesh.position.set(0, 3.8, 0);
  const gateFace = new THREE.Group(); gateFace.add(gateMesh); gateFace.rotation.y = -Math.PI / 2;
  gateHinge.add(gateFace);
  gateHinge.position.set(vx(100.5), RTOP, UZ);
  edge.add(gateHinge);
  const edgeTitle = word('0 1 2  99 100 101', { cap: 2.6, depth: 0.5, face: '#0b5f6c', side: '#075866' });
  edgeTitle.group.position.set(0, S.edge.top, S.edge.zc - 13);
  edge.add(edgeTitle.group);
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(90 * 3), 3)),
    new THREE.PointsMaterial({ map: moteTex, size: 0.35, color: '#fff6d8', transparent: true, opacity: 0, depthWrite: false }));
  dust.frustumCulled = false; edge.add(dust);
  const dr = rng(21); const dustSeed = Array.from({ length: 90 }, () => [dr() * 6.28, 0.6 + dr() * 2.2, dr() * 1.6]);
  // slow motion around the slam: local time runs at 30% between 22.55 and 23.15
  const edgeTime = (t) => { const a = 22.55; const b = 23.15; const k = 0.3; if (t < a) return t; if (t < b) return a + (t - a) * k; return a + (b - a) * k + (t - b); };
  const SLAM = 22.62;
  const edgeTrack = new Track([
    { t: 20.3, x: vx(93.8), z: UZ + 0.6, v: [4, 0] },
    { t: 22.3, x: vx(100.05), z: UZ + 0.35 },
    { t: 22.68, x: vx(100.42), z: UZ + 0.3, stop: true },
    { t: 23.0, x: vx(99.95), z: UZ + 0.45, stop: true },
    { t: 24.0, x: vx(99.95), z: UZ + 0.45, stop: true },
    { t: 24.7, x: vx(99.4), z: UZ + 2.6 },
    { t: 25.9, x: vx(98.6), z: UZ + 9, v: [-1, 8] },
  ], RTOP);
  ev(SLAM + (22.55 - 22.55), 'slam');
  for (let v = 94; v <= 100; v += 1) ev(20.3 + ((vx(v) - vx(93.8)) / (vx(100.05) - vx(93.8))) * 2.0, 'tick', { v });

  /* ============================================================ CERTS: the sticker sheet */
  const certs = new THREE.Group(); scene.add(certs);
  const stickerNames = ['istqb-ctfl', 'salesforce-administrator', 'data-cloud-consultant', 'agentforce-specialist', 'b2b-commerce-admin', 'salesforce-ai-associate', 'salesforce-business-analyst', 'copado-robotic-testing', 'shopify-solution-planning', 'claude-architect', 'salesforce-associate', 'agentforce-legend'];
  const imgs = await Promise.all(stickerNames.map((n) => loadImage(`${base}public/assets/v4/stickers/${n}.webp`)));
  const stickers = [];
  const sr = rng(5);
  const grid = [[-14, -9], [-4.5, -10], [5, -9.5], [14, -10], [-15, -1], [-5.5, 0], [4.5, -0.5], [14.5, 0], [-14, 8.5], [-4.5, 9], [5.5, 8.8], [14, 8.3]];
  imgs.forEach((img, i) => {
    const tex = imageTex(img);
    const sz = 7.2; const aspect = img.width / img.height;
    const geo = new THREE.PlaneGeometry(sz * aspect, sz, 56, 56);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.5, roughness: 0.42, side: THREE.DoubleSide });
    mat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n if (!gl_FrontFacing) diffuseColor.rgb = vec3(0.92, 0.92, 0.9);'); };
    const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true;
    const [x, z] = grid[i];
    m.position.set(x + (sr() - 0.5) * 1.2, S.certs.top + 0.02 + i * 0.002, S.certs.zc - 1 + z + (sr() - 0.5) * 1.2);
    m.rotation.y = (sr() - 0.5) * 0.5;
    certs.add(m);
    stickers.push({ m, base: geo.attributes.position.array.slice(), name: stickerNames[i] });
  });
  const legend = stickers[11];
  const LG = legend.m.position.clone();
  // peel direction in the sticker's own plane: the curl starts at the front-left corner, where the bug slips in
  const PDIR = new THREE.Vector2(-0.72, 0.69).normalize();
  let pmn = Infinity; let pmx = -Infinity;
  for (let i = 0; i < legend.base.length; i += 3) { const d = legend.base[i] * PDIR.x + legend.base[i + 2] * PDIR.y; pmn = Math.min(pmn, d); pmx = Math.max(pmx, d); }
  const corner = v3(PDIR.x * (pmx - 0.6), 0, PDIR.y * (pmx - 0.6)).applyAxisAngle(v3(0, 1, 0), legend.m.rotation.y).add(LG);
  const certsTrack = new Track([
    { t: 25.7, x: LG.x - 15, z: LG.z + 9, v: [8, -4] },
    { t: 26.75, x: corner.x - 2.2, z: corner.z + 1.4 },
    { t: 27.05, x: corner.x, z: corner.z },
    { t: 27.45, x: LG.x + 0.1, z: LG.z - 0.1, stop: true },
    { t: 31.0, x: LG.x + 0.1, z: LG.z - 0.1, stop: true },
  ], S.certs.top + 0.02);
  const PEEL0 = 27.95; const PEEL1 = 28.95;
  ev(27.2, 'rustle'); ev(PEEL0, 'peel');
  ev(29.42, 'dark'); ev(29.85, 'lock'); ev(30.35, 'found');

  /* ============================================================ LOG: the bug taped into the logbook */
  const log = new THREE.Group(); log.position.set(LOGX, 0, 0); scene.add(log);
  const PW = 17; const PD = 23;
  function pageMesh(side, tex) {
    const geo = new THREE.PlaneGeometry(PW, PD, 40, 10); geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i += 1) {
      const x = p.getX(i); const u = side < 0 ? (x + PW / 2) / PW : 1 - (x + PW / 2) / PW; // 1 at the spine
      p.setY(i, 0.36 + Math.pow(u, 5) * 1.3 + Math.sin((1 - u) * Math.PI) * 0.18);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, paper(PAL.cream, { map: tex, rough: 0.9, bumpScale: 1.6 }));
    m.position.x = side * (PW / 2 + 0.12); m.receiveShadow = true; m.castShadow = true;
    return m;
  }
  const pageY = (xl) => { const u = 1 - (xl - 0.12) / PW; return 0.36 + Math.pow(u, 5) * 1.3 + Math.sin((1 - u) * Math.PI) * 0.18; }; // right page height at local x
  const ruled = (g, w, h, seed) => {
    g.fillStyle = '#f2e8cc'; g.fillRect(0, 0, w, h);
    const r = rng(seed);
    for (let i = 0; i < 400; i += 1) { g.fillStyle = `rgba(150,110,50,${r() * 0.05})`; g.beginPath(); g.arc(r() * w, r() * h, r() * 60, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(70,110,170,.35)'; g.lineWidth = 3;
    for (let y = 240; y < h - 60; y += 88) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = 'rgba(200,60,60,.45)'; g.lineWidth = 4; g.beginPath(); g.moveTo(150, 0); g.lineTo(150, h); g.stroke();
  };
  const leftTex = printTex(PW, PD, (g, w, h) => {
    ruled(g, w, h, 10);
    g.fillStyle = 'rgba(40,40,60,.55)'; g.font = '800 54px "JB Mono"'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    ['RELEASE LOG', '', 'build 2.0 · portfolio', 'suite: commerce, data,', '       agents, edges,', '       certifications', '', 'status: running…'].forEach((s, i) => g.fillText(s, 190, 220 + i * 88));
  });
  const rightTex = canvasTex(Math.round(PW * PX), Math.round(PD * PX), () => {});
  const OLD = ['9/9/1947  1545  Relay #70 Panel F', '(moth) in relay. First actual', 'case of bug being found.'];
  const NEW = ['10/2026  umangsaija.in', '(beetle) in the order total.', 'Found before release.  — U.S.'];
  const drawRight = (chars) => {
    const g = rightTex.userData.g; const w = rightTex.userData.canvas.width; const h = rightTex.userData.canvas.height;
    g.clearRect(0, 0, w, h); ruled(g, w, h, 9);
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = 'rgba(40,40,60,.62)'; g.font = '500 48px "JB Mono"';
    OLD.forEach((s, i) => g.fillText(s, 180, 310 + i * 88));
    let left = chars;
    NEW.forEach((s, i) => {
      const n = Math.max(0, Math.min(s.length, left)); left -= s.length + 6;
      if (!n) return;
      g.fillStyle = i === 0 ? '#183a8c' : '#1f3570'; g.font = i === 0 ? '800 50px "JB Mono"' : '500 50px "JB Mono"';
      g.fillText(s.slice(0, n), 180, 1190 + i * 88);
    });
    rightTex.needsUpdate = true;
  };
  drawRight(0);
  const leftPage = pageMesh(-1, leftTex); const rightPage = pageMesh(1, rightTex);
  const cover = slab(PW * 2 + 1.6, PD + 1.4, { color: '#4a2b1c', edge: '#3a2216', thick: 0.32, radius: 0.6 });
  log.add(cover, leftPage, rightPage);
  const tape = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.15), new THREE.MeshPhysicalMaterial({ color: '#fff3d0', transparent: true, opacity: 0.3, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15, depthWrite: false }));
  tape.rotation.x = -Math.PI / 2;
  log.add(tape);
  const stampTex = canvasTex(900, 360, (g, w, h) => {
    const r = rng(77);
    g.strokeStyle = '#c8102e'; g.fillStyle = '#c8102e'; g.lineWidth = 16;
    g.beginPath(); g.roundRect(14, 14, w - 28, h - 28, 26); g.stroke();
    g.lineWidth = 5; g.beginPath(); g.roundRect(36, 36, w - 72, h - 72, 16); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 150px Anybody'; g.fillText('FOUND', w / 2, h / 2 - 34);
    g.font = '800 42px "JB Mono"'; g.fillText('PRE-RELEASE · BUG-06', w / 2, h / 2 + 92);
    g.globalCompositeOperation = 'destination-out';             // worn ink
    for (let i = 0; i < 1600; i += 1) { g.fillStyle = `rgba(0,0,0,${0.25 + r() * 0.6})`; g.beginPath(); g.arc(r() * w, r() * h, r() * 4.5, 0, 7); g.fill(); }
  });
  const stamp = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 2.0), new THREE.MeshStandardMaterial({ map: stampTex, transparent: true, roughness: 0.85, depthWrite: false, opacity: 0.9 }));
  stamp.rotation.x = -Math.PI / 2;
  log.add(stamp);
  const meImg = await loadImage(`${base}public/assets/v4/umang-sticker.webp`);
  const meGeo = new THREE.PlaneGeometry(3.7 * (meImg.width / meImg.height), 3.7); meGeo.rotateX(-Math.PI / 2);
  const me = new THREE.Mesh(meGeo, new THREE.MeshStandardMaterial({ map: imageTex(meImg), transparent: true, alphaTest: 0.5, roughness: 0.45 }));
  me.castShadow = true;
  log.add(me);
  // the bug sits between the old entry and the new one, like the moth in the original log
  const BXL = PW / 2 + 0.12 - 2.2; const BZL = -PD / 2 + 860 / PX;
  const BUGLOG = v3(LOGX + BXL, pageY(BXL) + 0.02, BZL);
  const TYPE0 = 34.85; const CPS = 60;
  const typeLen = NEW.reduce((a, s) => a + s.length + 6, 0);
  ev(32.95, 'tape'); ev(TYPE0, 'type', { dur: typeLen / CPS }); ev(36.55, 'stamp'); ev(36.95, 'slap');

  /* ============================================================ captions */
  const CAPS = [
    { a: 0.95, b: 3.25, l: ['Every release', 'hides <b>one bug.</b>'] },
    { a: 3.95, b: 7.0, k: 'UMANG SAIJA · QA ANALYST', l: ['This one picked', 'the wrong <b>portfolio.</b>'] },
    { a: 7.65, b: 11.85, k: '01 · COMMERCE', l: ['I test the systems', 'that take', 'people’s <b>money,</b>'] },
    { a: 12.45, b: 16.0, k: '02 · DATA', l: ['remember', 'their <b>names,</b>'] },
    { a: 16.6, b: 20.2, k: '03 · AI AGENTS', l: ['and answer', 'their <b>questions.</b>'] },
    { a: 20.75, b: 23.05, k: 'BOUNDARY TESTING', l: ['Bugs live', 'at the <b>edges.</b>'] },
    { a: 23.35, b: 25.6, l: ['<b>So do I.</b>'] },
    { a: 26.15, b: 29.25, k: 'SALESFORCE · ISTQB · SHOPIFY · ANTHROPIC', l: ['11 certifications.', '<b>2× Agentblazer</b>', '<b>Legend.</b>'] },
  ];
  const capsEl = document.getElementById('caps');
  for (const c of CAPS) {
    const el = document.createElement('div'); el.className = 'cap';
    el.innerHTML = `${c.k ? `<span class="k">${c.k}</span>` : ''}<span class="l">${c.l.map((s) => `<span>${s}</span>`).join('<br>')}</span>`;
    capsEl.appendChild(el); c.el = el;
    ev(c.a, 'cap');
  }
  ev(0.35, 'lamp'); ev(1.75, 'whoosh');
  for (const w of [7.05, 11.95, 16.15, 20.35, 25.75, 32.55]) ev(w - 0.1, 'whip');

  /* ============================================================ per-frame helpers */
  const tmpV = new THREE.Vector3();
  const look = {};
  let lastState = { speed: 0, wiggle: 0 };
  function placeBug(t, st) {
    bug.root.visible = true;
    bug.pose({ t, ...st });
    lastState = { speed: Math.round((st.speed || 0) * 100) / 100, wiggle: st.wiggle || 0 };
  }
  function fromTrack(tr, t, extra = {}) {
    const p = tr.at(t);
    return { pos: v3(p.x, tr.y, p.z), yaw: p.yaw, phase: p.dist / 0.34, speed: p.speed, ...extra };
  }
  function keyLight(cx, cz, { x = 12, y = 34, z = 16, int = 6, angle = 0.62 } = {}) {
    key.position.set(cx + x, y, cz + z); key.target.position.set(cx, 0, cz); key.intensity = int * 0.45; key.angle = angle;
    rim.position.set(cx - 18, 20, cz - 40); rim.target.position.set(cx, 0, cz);
  }
  function motesAt(cx, cy, cz, t, spread = 14) {
    const a = motes.geometry.attributes.position;
    for (let i = 0; i < NM; i += 1) {
      const [x, y, z, ph, sp] = moteSeed[i];
      a.setXYZ(i, cx + x * spread + Math.sin(t * 0.3 * sp + ph) * 0.8, cy + y * spread * 0.6 + ((t * 0.15 * sp + ph) % 3), cz + z * spread + Math.cos(t * 0.25 * sp + ph) * 0.8);
    }
    a.needsUpdate = true;
  }
  /** Camera with focus. k scales the depth of field (bigger = shallower). viewY lifts the picture so subjects sit above the captions. */
  function setCam(pos, target, fov, focusPt, k = 1.3, maxBlur = 16, roll = 0, viewY = 0.085) {
    camera.position.copy(pos); camera.fov = fov; camera.up.set(Math.sin(roll), Math.cos(roll), 0);
    camera.setViewOffset(1080, 1350, 0, 1350 * viewY, 1080, 1350);
    camera.lookAt(target); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
    const f = Math.max(0.3, tmpV.copy(focusPt).sub(pos).dot(fwd));
    look.focus = f; look.scale = f * k; look.maxBlur = maxBlur;
  }
  const hand = (t, a = 1) => v3(wob(t, 1) * 0.06 * a, wob(t, 2) * 0.05 * a, wob(t, 3) * 0.04 * a);
  // whip pan: a bell around `at`; outgoing shots swing right (+1), incoming ones arrive from the left (-1)
  const whip = (t, at, dir = 1, len = 0.32) => { const p = seg(t, at - len / 2, at + len / 2); return Math.sin(p * Math.PI) * dir; };
  const lerpV = (a, b, p) => a.clone().lerp(b, p);

  function ticketPose(tp) {
    const ang = lerp(0, 1.3, E.back(tp, 2.4));
    tk.position.set(0, Math.sin(ang) * 2.6, -Math.cos(ang) * 2.6);
    tk.rotation.x = ang;
    tk.visible = tp > 0;
  }

  function peel(t) {
    const st = legend; const pos = st.m.geometry.attributes.position; const b = st.base;
    const pp = E.io(seg(t, PEEL0, PEEL1));
    const enter = seg(t, 26.95, 27.45);
    const under = enter * (1 - seg(t, PEEL0 + 0.25, PEEL0 + 0.55));
    const front = lerp(pmx - 1.1, pmn - 0.4, pp);
    const R = 0.75;
    st.m.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(st.m.matrixWorld).invert();
    const bl = bug.root.position.clone().applyMatrix4(inv);
    for (let i = 0; i < pos.count; i += 1) {
      const x = b[i * 3]; const z = b[i * 3 + 2];
      const d = x * PDIR.x + z * PDIR.y;
      const r2 = (x - bl.x) ** 2 + (z - bl.z) ** 2;
      const bump = Math.exp(-r2 / 2.0) * 0.86 * under * (1 + Math.sin(t * 38 + x * 2) * 0.06 * seg(t, 27.4, 27.6));
      let nx = x; let ny = bump; let nz = z;
      const s = d - front;
      if (s > 0) {
        const th = s / R;
        let along; let up;
        if (th < Math.PI) { along = front + R * Math.sin(th); up = R * (1 - Math.cos(th)); } else { along = front - (s - Math.PI * R); up = 2 * R; }
        nx = x + (along - d) * PDIR.x; nz = z + (along - d) * PDIR.y; ny = up + bump * 0.2;
      }
      pos.setXYZ(i, nx, ny, nz);
    }
    pos.needsUpdate = true; st.m.geometry.computeVertexNormals();
  }

  /* ============================================================ per-frame */
  function update(t) {
    const sc = sceneAt(t);
    Object.assign(look, { bloom: 0.22, bloomThreshold: 1.0, exposure: 1.0, grain: 0.045, vig: 0.55, ca: 0.0022, smear: [0, 0], lift: 0, sat: 1.04, tint: [1, 1, 1], fade: 0, seed: Math.round(t * 30) });
    hunt.intensity = 0;
    hero.visible = money.visible = names.visible = ask.visible = edge.visible = certs.visible = log.visible = false;
    for (const c of CAPS) {
      const i = E.out(seg(t, c.a, c.a + 0.35)); const o = E.in(seg(t, c.b - 0.25, c.b));
      c.el.style.opacity = String(i * (1 - o));
      c.el.style.transform = `translateY(${(1 - i) * 26 - o * 12}px)`;
      c.el.style.clipPath = `inset(-20px ${(1 - i) * 100}% -20px -20px)`;
    }
    const foundEl = document.getElementById('found');
    const fi = seg(t, 30.3, 30.5); const fo = seg(t, 32.2, 32.5);
    foundEl.style.opacity = String((fi > 0 ? 1 : 0) * (1 - fo));
    foundEl.style.transform = `scale(${lerp(1.9, 1, E.out(fi))}) rotate(${lerp(-14, -6, E.out(fi))}deg) translate(${wob(t * 9, 4) * 6 * (1 - seg(t, 30.5, 31.2))}px, 0)`;
    const endEl = document.getElementById('end');
    const ei = seg(t, 36.6, 37.1);
    endEl.style.opacity = String(E.out(ei));
    endEl.style.transform = `translateY(${(1 - E.out(ei)) * 20}px)`;
    document.getElementById('black').style.opacity = String(t < 0.33 ? 1 : 0);

    /* ---------------- open + hero */
    if (sc === 'open' || sc === 'hero') {
      hero.visible = true;
      const s = S.hero;
      let lamp = 0;
      if (t > 0.35) lamp = 0.55 + 0.45 * E.out(seg(t, 0.35, 0.75));
      if (t > 0.42 && t < 0.62) lamp *= [1, 0.25, 0.9, 0.15, 1][Math.floor((t - 0.42) / 0.04)] ?? 1;
      keyLight(0, s.zc, { int: 7 * lamp, angle: 0.72, x: 10, y: 36, z: 22 });
      hemi.intensity = 0.8 * Math.max(0.15, lamp); rim.intensity = 1.2 * lamp;
      for (const l of heroLetters) l.pivot.rotation.x = lerp(-Math.PI / 2, 0, E.back(seg(t, l.d, l.d + 0.55), 1.6));
      motesAt(-4, s.top, s.zc + 4, t, 12); motes.material.opacity = 0.5 * lamp;
      const st = fromTrack(heroTrack, t);
      const lookT = seg(t, 4.85, 5.15) * (1 - seg(t, 5.75, 5.95));
      st.headYaw = t < 4.7 ? Math.sin(t * 3) * 0.12 : lookT * 0.75;
      const bp = st.pos;
      if (t < 1.75) {
        const p = E.io(seg(t, 0, 1.75));
        setCam(v3(lerp(3, 1, p), lerp(31, 28, p), s.zc + lerp(54, 48, p)).add(hand(t, 3)), v3(0, 2, s.zc - 2), 43, v3(0, 3, s.zc - 3), 0.5, 10, 0, 0.02);
      } else if (t < 3.6) {
        const p = E.expoIo(seg(t, 1.75, 3.5)); const q = E.io(seg(t, 1.75, 3.5));
        const a = v3(1, 28, s.zc + 48); const b = bp.clone().add(v3(-3.0, 1.25, 4.8));
        const pos = a.clone().lerp(b, p); pos.y = lerp(28, b.y, q); pos.add(hand(t, 1 + 2 * (1 - p)));
        const tg = v3(0, 2, s.zc - 2).lerp(bp.clone().add(v3(0.4, 0.25, -0.5)), E.io(seg(t, 1.9, 3.45)));
        const fp = v3(0, 3, s.zc - 3).lerp(bp, E.io(seg(t, 2.2, 3.4)));
        setCam(pos, tg, lerp(43, 32, q), fp, lerp(0.5, 1.6, p), 16, 0, lerp(0.02, 0.085, q));
      } else {
        const orbit = E.io(seg(t, 3.6, 5.6));
        const off = v3(lerp(-3.0, 0.6, orbit), lerp(1.25, 1.0, orbit), lerp(4.8, 4.6, orbit));
        let anchor = bp.clone();
        if (t > 5.95) anchor = v3(lerp(-2.4, bp.x - 1.4, E.io(seg(t, 5.95, 6.95))), bp.y, bp.z);
        const pos = anchor.clone().add(off).add(hand(t, 1));
        const w = whip(t, 7.05, 1);
        setCam(pos, anchor.clone().add(v3(0.4 + w * 6, 0.25, -0.5)), 32, bp, 1.7, 18);
        look.smear = [w * 0.09, 0];
      }
      placeBug(t, { ...st, lookAt: lookT > 0.2 ? camera.position.clone() : null });
      return look;
    }

    /* ---------------- money */
    if (sc === 'money') {
      money.visible = true;
      const s = S.money;
      keyLight(0, s.zc, { int: 6.2, x: -12, y: 34, z: 20 });
      hemi.intensity = 0.8; rim.intensity = 1.0;
      motesAt(0, s.top, s.zc + 4, t, 12); motes.material.opacity = 0.4;
      drawTotal(E.io(seg(t, 8.95, 9.55)));
      ticketPose(seg(t, 9.75, 10.35));
      const st = fromTrack(moneyTrack, t);
      if (t > 8.75 && t < 9.65) { st.squash = Math.max(0, Math.sin(t * 34)) * 0.35; st.headYaw = Math.sin(t * 17) * 0.1; }
      if (t > 9.8 && t < 10.15) { st.hop = Math.sin(seg(t, 9.8, 10.15) * Math.PI) * 0.35; }
      if (t > 9.8 && t < 10.3) st.headYaw = -0.6;
      const bp = st.pos;
      if (t < 8.45) {
        const p = E.io(seg(t, 7.2, 8.45));
        const w = whip(t, 7.2, -1, 0.4);
        setCam(v3(lerp(-7, -4.5, p), lerp(15, 10.5, p), s.zc + lerp(21, 17, p)).add(hand(t, 2)), v3(-0.5 + w * 5, 0, RZ + 1.2), 32, v3(totalW0.x - 2, 0, totalW0.z), 0.7, 12);
        look.smear = [w * 0.09, 0];
      } else if (t < 9.6) {
        const p = E.io(seg(t, 8.45, 9.6));
        setCam(bp.clone().add(lerpV(v3(-1.6, 3.0, 4.6), v3(-0.8, 2.7, 4.3), p)).add(hand(t, 1)), bp.clone().add(v3(1.9, 0.1, -0.7)), 30, bp.clone().add(v3(0.9, 0, 0)), 1.2, 16);
      } else if (t < 10.5) {
        const p = E.io(seg(t, 9.6, 10.45));
        const pos = bp.clone().add(lerpV(v3(-0.8, 2.7, 4.3), v3(0.2, 4.8, 10.2), p)).add(hand(t, 1));
        const tg = lerpV(bp.clone().add(v3(1.9, 0.1, -0.7)), bp.clone().add(v3(2.3, 0.9, -1.8)), p);
        const fp = t > 9.75 && t < 10.35 ? lerpV(bp, TKC, Math.sin(seg(t, 9.75, 10.35) * Math.PI)) : bp;
        setCam(pos, tg, lerp(32, 36, p), fp, 1.1, 16);
      } else {
        const pos = v3(lerp(bugOnTotal.x + 0.2, bp.x - 2.4, E.io(seg(t, 10.5, 11.9))), s.top + lerp(4.8, 2.6, E.io(seg(t, 10.5, 11.9))), bp.z + lerp(10.2, 4.6, E.io(seg(t, 10.5, 11.9)))).add(hand(t, 1.4));
        const w = whip(t, 11.95, 1);
        setCam(pos, bp.clone().add(v3(1.0 + w * 6, 0.2, -0.6)), 32, bp, 1.6, 16);
        look.smear = [w * 0.09, 0];
      }
      placeBug(t, { ...st, lookAt: t > 9.85 && t < 10.3 ? TKC : null });
      return look;
    }

    /* ---------------- names */
    if (sc === 'names') {
      names.visible = true;
      const s = S.names;
      keyLight(0, s.zc, { int: 4.4, x: 10, y: 34, z: 18 });
      hemi.intensity = 0.75; rim.intensity = 0.9;
      motesAt(0, s.top, s.zc + 2, t, 12); motes.material.opacity = 0.3;
      const bz = beamZ(t);
      beam.position.set(0, s.top + 1.0, bz);
      const on = seg(t, B0 - 0.05, B0 + 0.15) * (1 - seg(t, B1 - 0.05, B1 + 0.15));
      beamLight.intensity = 3.2 * on; beam.visible = on > 0;
      beamBar.material.color.setRGB(0.6 * 5 * on, 0.65 * 5 * on, 5 * on);
      for (const k of cards) {
        const p = seg(t, flipAt(k), flipAt(k) + 0.42);
        const lift = Math.sin(p * Math.PI) * 0.75;
        const rot = Math.PI * E.io(p);
        if (k === hideCard) {
          const prop = 1 - seg(t, FT - 0.05, FT + 0.1);
          const tremble = Math.sin(t * 31) * 0.03 * seg(t, 12.6, 13.0) * prop;
          k.card.rotation.set(rot - prop * (0.3 + tremble), k.ry, -E.out(p) * 0.4);
          k.card.position.set(k.x - E.out(p) * 3.2, s.top + 0.045 + lift * 1.4 + prop * 0.58, k.z);
          continue;
        }
        k.card.rotation.set(rot, k.ry, 0);
        k.card.position.set(k.x, s.top + 0.045 + lift, k.z);
      }
      const st = fromTrack(namesTrack, t);
      if (t < FT) st.headYaw = Math.sin(t * 2.3) * 0.3;
      if (t > FT && t < FT + 0.4) { st.hop = Math.sin(seg(t, FT, FT + 0.35) * Math.PI) * 0.4; st.squash = 0.2; }
      const bp = st.pos;
      if (t < 13.05) {
        const p = E.io(seg(t, 12.0, 13.05));
        const w = whip(t, 12.0, -1, 0.4);
        setCam(v3(lerp(-5, -3.5, p), lerp(16, 14.5, p), gzFront + lerp(17, 15, p)).add(hand(t, 2)), v3(1 + w * 5, 0, (gz0 + gzFront) / 2 - 1), 38, v3(0, s.top, bz), 0.8, 12, 0, 0.06);
        look.smear = [w * 0.09, 0];
      } else if (t < 14.4) {
        const p = E.io(seg(t, 13.05, 14.4));
        setCam(HC.clone().add(lerpV(v3(-3.8, 3.6, 7.4), v3(-3.0, 3.2, 6.4), p)).add(hand(t, 1)), HC.clone().add(v3(0.7, 0.2, 0.6)), 34, bp, 1.4, 16);
      } else {
        const p = E.io(seg(t, 14.4, 16.0));
        const w = whip(t, 16.15, 1);
        setCam(v3(lerp(HC.x - 2.6, bp.x - 3.2, p), s.top + 1.9, bp.z + 5.2).add(hand(t, 1.4)), bp.clone().add(v3(1.0 + w * 6, 0.2, -0.6)), 32, bp, 1.5, 16);
        look.smear = [w * 0.09, 0];
      }
      placeBug(t, { ...st, lookAt: t < FT + 0.5 ? v3(bp.x, s.top + 1, bz) : null });
      return look;
    }

    /* ---------------- ask */
    if (sc === 'ask') {
      ask.visible = true;
      const s = S.ask;
      keyLight(0, s.zc, { int: 5.2, x: -10, y: 34, z: 20 });
      hemi.intensity = 0.8; rim.intensity = 1.1;
      motesAt(0, s.top, s.zc + 2, t, 12); motes.material.opacity = 0.35;
      qB.children[0].rotation.x = lerp(-Math.PI / 2, 0, E.back(seg(t, 16.3, 16.85), 1.7));
      const aP = seg(t, 17.95, 18.25);
      aB.children[0].rotation.x = lerp(-Math.PI / 2, 0, E.back(aP, 2.6));
      pillHinge.rotation.x = lerp(0, 1.2, E.back(seg(t, 18.85, 19.3), 2)); pillG.visible = t > 18.85;
      let st;
      if (t < 18.0) {
        st = fromTrack(askTrack, t);
        if (t > 17.7) st.headYaw = Math.sin(t * 6) * 0.2;
      } else if (t < 19.75) {
        const p = seg(t, 18.0, 18.62);
        const a = v3(onBubble.x, s.top + 0.2, onBubble.z); const b = v3(landing.x, s.top, landing.z);
        const pos = a.clone().lerp(b, E.out(p)); pos.y += Math.sin(p * Math.PI) * 4.6;
        const flip = t < 18.62 ? E.io(p) : 1 - E.io(seg(t, 19.42, 19.72));
        const land = seg(t, 18.62, 18.8);
        st = { pos, yaw: Math.atan2(-(b.z - a.z), b.x - a.x) + p * 2.5, phase: 0, speed: 0, flip, wiggle: t > 18.62 && t < 19.5 ? 1 : 0, squash: Math.sin(land * Math.PI) * 0.5 };
        if (t >= 19.42) st.hop = Math.sin(seg(t, 19.42, 19.72) * Math.PI) * 0.6;
      } else {
        st = fromTrack(afterTrack, t);
      }
      const bp = st.pos;
      if (t < 17.45) {
        const p = E.io(seg(t, 16.2, 17.45));
        const w = whip(t, 16.2, -1, 0.4);
        setCam(v3(lerp(-1.6, -0.8, p), lerp(9.0, 8.2, p), s.zc + lerp(20, 18.5, p)).add(hand(t, 2)), v3(0 + w * 5, 1.6, s.zc - 2.2), 40, v3(-2.3, 2.5, qB.position.z), 0.6, 10);
        look.smear = [w * 0.09, 0];
      } else if (t < 19.0) {
        const p = E.io(seg(t, 17.45, 19.0));
        const kick = seg(t, 18.0, 18.25) * (1 - seg(t, 18.25, 18.7));
        setCam(v3(lerp(-2.6, -3.6, p), lerp(4.6, 5.0, p), s.zc + lerp(17.5, 19, p)).add(hand(t, 1.5 + kick * 6)), v3(lerp(0.8, -0.6, p), lerp(1.9, 2.2, p), s.zc + 1.5), 42, t < 18.05 ? v3(onBubble.x, s.top, onBubble.z) : bp, 0.9, 14);
      } else {
        const p = E.io(seg(t, 19.0, 20.3));
        const w = whip(t, 20.35, 1);
        setCam(v3(lerp(landing.x - 3.0, bp.x - 2.6, p), s.top + 2.2, landing.z + 4.6).add(hand(t, 1)), bp.clone().add(v3(0.9 + w * 6, 0.3, -0.8)), 32, bp, 1.4, 16);
        look.smear = [w * 0.09, 0];
      }
      placeBug(t, st);
      return look;
    }

    /* ---------------- edge */
    if (sc === 'edge') {
      edge.visible = true;
      const s = S.edge;
      const lt = edgeTime(t);
      keyLight(4, s.zc, { int: 5.6, x: 8, y: 34, z: 20 });
      hemi.intensity = 0.8; rim.intensity = 1.1;
      motesAt(6, s.top, s.zc + 2, lt, 12); motes.material.opacity = 0.3;
      const gp = seg(lt, SLAM - 0.2, SLAM);
      gateHinge.rotation.z = lerp(-Math.PI / 2 + 0.02, 0, lt < SLAM ? E.in(gp) : 1 - Math.sin(seg(lt, SLAM, SLAM + 0.32) * Math.PI) * 0.08 * (1 - seg(lt, SLAM, SLAM + 0.32)));
      const dp = seg(lt, SLAM, SLAM + 0.9);
      const da = dust.geometry.attributes.position;
      dustSeed.forEach(([a, sp, up], i) => da.setXYZ(i, vx(100.5) + Math.cos(a) * sp * E.out(dp) * 1.6 - 0.2, RTOP + 0.1 + up * E.out(dp) * 0.9, UZ + Math.sin(a) * sp * E.out(dp) * 1.6));
      da.needsUpdate = true; dust.material.opacity = dp > 0 ? 0.7 * (1 - dp) : 0;
      const st = fromTrack(edgeTrack, lt);
      if (lt > SLAM && lt < SLAM + 0.5) { st.squash = Math.sin(seg(lt, SLAM, SLAM + 0.3) * Math.PI) * 0.5; st.hop = Math.sin(seg(lt, SLAM + 0.02, SLAM + 0.36) * Math.PI) * 0.45; }
      if (lt > 23.1 && lt < 24.0) st.headYaw = Math.sin((lt - 23.1) * 7) * 0.3;
      const bp = st.pos;
      if (t < 22.42) {
        const p = E.io(seg(t, 20.4, 22.42));
        const w = whip(t, 20.4, -1, 0.4);
        setCam(v3(bp.x - 3.8, lerp(7.8, 6.2, p), UZ + lerp(10.5, 9.5, p)).add(hand(t, 1.2)), v3(bp.x + 2.4 + w * 5, RTOP, UZ - 0.6), 31, bp, 1.0, 14);
        look.smear = [w * 0.09, 0];
      } else if (t < 23.5) {
        const p = E.io(seg(lt, 22.42, 23.25));
        const pos = v3(lerp(vx(98.7), vx(98.9), p), RTOP + lerp(1.4, 1.6, p), UZ + lerp(5.0, 5.6, p));
        if (lt > SLAM) pos.add(v3(wob(lt * 14, 7) * 0.12, wob(lt * 15, 8) * 0.12, 0).multiplyScalar(1 - seg(lt, SLAM, SLAM + 0.6)));
        setCam(pos, v3(vx(100.5) + 0.2, RTOP + 2.7, UZ - 0.3), 44, lt < SLAM - 0.05 ? bp : v3(vx(100.5), RTOP + 3, UZ), 1.2, 16, 0, 0.03);
      } else {
        const p = E.io(seg(t, 23.5, 25.8));
        const w = whip(t, 25.75, 1);
        setCam(v3(lerp(vx(96.5), vx(97), p), lerp(6.4, 7.6, p), UZ + lerp(11.5, 13.5, p)).add(hand(t, 1.5)), v3(vx(99.6) + w * 6, RTOP + 1.4, UZ - 0.5), 30, bp, 0.9, 12);
        look.smear = [w * 0.09, 0];
      }
      placeBug(lt, { ...st, lookAt: lt > SLAM - 0.1 && lt < 24.0 ? v3(vx(100.5), RTOP + 4, UZ) : null });
      return look;
    }

    /* ---------------- certs + found */
    if (sc === 'certs' || sc === 'found') {
      certs.visible = true;
      const s = S.certs;
      const dark = seg(t, 29.4, 29.75);
      keyLight(0, s.zc, { int: 5.4 * (1 - dark * 0.94), x: 10, y: 34, z: 18 });
      hemi.intensity = 0.8 * (1 - dark * 0.88); rim.intensity = 1.0 * (1 - dark * 0.8);
      motesAt(0, s.top, s.zc + 2, t, 12); motes.material.opacity = 0.35 * (1 - dark);
      const st = fromTrack(certsTrack, t);
      if (t > PEEL0 + 0.35) { st.squash = 0.12 + Math.sin(t * 40) * 0.05 * seg(t, 29.8, 30.5); st.headYaw = t < 29.5 ? Math.sin((t - PEEL0) * 6) * 0.35 : 0; }
      placeBug(t, st);
      peel(t);
      if (t > 29.6) {
        const p = E.out(seg(t, 29.65, 30.3));
        const flick = t < 29.85 ? [1, 0.2, 1, 0.4][Math.floor((t - 29.6) / 0.06) % 4] : 1;
        hunt.intensity = 14 * flick;
        const tgt = st.pos.clone();
        hunt.position.set(tgt.x, 16, tgt.z + 0.01);
        hunt.target.position.copy(tgt.clone().add(v3(lerp(9, 0, p), 0, lerp(-6, 0, p))));
        hunt.angle = lerp(0.2, 0.09, p);
      }
      const bp = st.pos;
      if (t < 27.05) {
        const p = E.io(seg(t, 25.8, 27.05));
        const w = whip(t, 25.8, -1, 0.4);
        setCam(v3(lerp(-11, -8, p), lerp(14, 11, p), s.zc + lerp(18, 15, p)).add(hand(t, 2)), v3(lerp(-2, LG.x - 3, p) + w * 5, 0, s.zc - 1), 32, bp, 0.9, 12);
        look.smear = [w * 0.09, 0];
      } else if (t < 29.4) {
        const p = E.io(seg(t, 27.05, 29.4));
        setCam(LG.clone().add(lerpV(v3(-3.4, 3.4, 6.0), v3(-2.6, 2.8, 5.0), p)).add(hand(t, 1)), LG.clone().add(v3(0.1, 0.3, -0.2)), 32, t < PEEL0 + 0.3 ? LG : bp, 1.3, 16);
      } else {
        const p = E.expoIo(seg(t, 29.9, 32.4));
        const ang = lerp(0, 1.3, E.io(seg(t, 29.6, 32.6)));
        const r = lerp(3.4, 0.6, p);
        const pos = v3(bp.x - Math.sin(ang) * r, s.top + lerp(2.6, 19, p), bp.z + Math.cos(ang) * r);
        if (t > 30.3) pos.add(v3(wob(t * 12, 5) * 0.06, 0, wob(t * 12, 6) * 0.06).multiplyScalar(1 - seg(t, 30.3, 31.0)));
        setCam(pos, bp.clone().add(v3(0, 0.2, 0)), lerp(32, 34, p), bp, lerp(1.4, 0.4, p), 14, ang * 0.25, 0.04);
        const w = whip(t, 32.55, 1, 0.3);
        look.smear = [w * 0.09, 0];
        look.exposure = 1.0 + seg(t, 30.3, 30.38) * 0.5 * (1 - seg(t, 30.38, 30.9));
      }
      look.vig = 0.55 + dark * 0.35;
      return look;
    }

    /* ---------------- log */
    log.visible = true;
    keyLight(LOGX, 0, { int: 5.0, x: -10, y: 34, z: 18, angle: 0.6 });
    hemi.intensity = 0.85; rim.intensity = 0.8;
    motesAt(LOGX, 0.5, 0, t, 12); motes.material.opacity = 0.3;
    const tapeP = E.out(seg(t, 32.8, 33.1));
    placeBug(t, { pos: BUGLOG, yaw: 0.3, phase: 0, speed: 0, tuck: 0.85, headYaw: 0, lookAt: camera.position.clone(), squash: Math.sin(seg(t, 33.0, 33.25) * Math.PI) * 0.25 });
    tape.position.set(BXL, BUGLOG.y + 0.58 + (1 - tapeP) * 3, BZL);
    tape.rotation.set(-Math.PI / 2, 0, 0.3 + (1 - tapeP) * 0.6);
    tape.material.opacity = 0.3 * Math.min(1, tapeP * 3);
    drawRight(Math.floor(Math.max(0, t - TYPE0) * CPS));
    const stP = seg(t, 36.55, 36.68);
    stamp.position.set(BXL + 0.9, pageY(BXL + 0.9) + 0.05 + (1 - E.out(stP)) * 2.5, BZL + 2.05);
    stamp.rotation.set(-Math.PI / 2, 0, 0.16);
    stamp.scale.setScalar(lerp(1.15, 0.82, E.out(stP)));
    stamp.visible = stP > 0; stamp.material.opacity = 0.88 * E.out(stP);
    const meP = seg(t, 36.95, 37.2);
    me.position.set(BXL + 3.7, pageY(BXL + 3.7) + 0.08 + (1 - E.out(meP)) * 5, BZL + 0.5);
    me.rotation.set(0, -0.22 - (1 - meP) * 0.5, 0);
    me.scale.setScalar(lerp(1.25, 1, E.out(meP)));
    me.visible = meP > 0;
    const w = whip(t, 32.6, -1, 0.3);
    // read the 1947 entry above the bug, then the new one below it, then settle on the bug with the sticker beside it
    const PX0 = LOGX + 7.6;
    const keys = [[32.6, v3(BUGLOG.x + 0.3, BUGLOG.y, BUGLOG.z)], [33.3, v3(BUGLOG.x + 0.3, BUGLOG.y, BUGLOG.z)], [34.1, v3(PX0, 0.6, -PD / 2 + 3.5)], [34.75, v3(PX0, 0.6, -PD / 2 + 3.6)], [35.5, v3(PX0, 0.6, -PD / 2 + 13.6)], [36.35, v3(PX0, 0.6, -PD / 2 + 13.7)], [37.2, v3(BUGLOG.x + 1.0, BUGLOG.y, BUGLOG.z + 1.15)], [39.1, v3(BUGLOG.x + 1.0, BUGLOG.y, BUGLOG.z + 1.25)]];
    const hts = [6.0, 6.4, 23, 23.2, 23, 23.2, 15.4, 16.2];
    let ki = 0; while (ki < keys.length - 2 && t > keys[ki + 1][0]) ki += 1;
    const kp = E.io(seg(t, keys[ki][0], keys[ki + 1][0]));
    const tg = lerpV(keys[ki][1], keys[ki + 1][1], kp);
    const ht = lerp(hts[ki], hts[ki + 1], kp);
    const pos = tg.clone().add(v3(-0.3, ht, ht * 0.42)).add(hand(t, 1));
    setCam(pos, tg.clone().add(v3(w * 4, 0, 0)), 34, t < 37.0 ? tg : BUGLOG, t < 37 ? 1.0 : 0.8, 14, 0, 0);
    look.smear = [w * 0.09, 0];
    look.vig = 0.6;
    return look;
  }

  return { scene, camera, update, events, bugState: () => lastState };
}
