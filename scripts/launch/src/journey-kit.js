// THE JOURNEY OF AN ORDER: the pieces. A pop-up book whose leaves really turn, the parcel, and every paper prop it meets.
// All sizes are in book units: a page is 17.6 x 23.6, the book lies on the desk with its spine on x = 0, and the pages' top
// surface sits at y = TOP. Props are built standing on y = 0 so they can be parented to a page and folded flat.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { PAL, paper, slab, word, canvasTex, rng, roundRectShape } from './engine.js';

export const PX = 64;
export const tex = (w, h, draw) => canvasTex(Math.round(w * PX), Math.round(h * PX), draw);
export const TOP = 1.06;
export const PAGE = { w: 17.2, d: 23.2, cx: 9.0 };   // the printed area of a page; page centres sit at x = +-9
export const CREAM = '#f6efdc';
export const NIGHT = '#1a2350';

const shadows = (g, receive = false) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; if (receive) o.receiveShadow = true; } }); return g; };
const basic = (c) => new THREE.MeshBasicMaterial({ color: c });

/** A standing card: a slab turned upright, print facing +z, bottom edge on y = 0 (or on a stake). */
export function card(w, h, { color = '#ffffff', edge = '#e8e2d2', thick = 0.12, radius = 0.18, print, stake = 0, stakeColor = '#7a5236' } = {}) {
  const g = new THREE.Group();
  const s = slab(w, h, { color, edge, thick, radius, print }); s.rotation.x = Math.PI / 2; s.position.set(0, stake + h / 2, -thick / 2); g.add(s);
  if (stake) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, stake + 0.4, 12), paper(stakeColor, { rough: 0.6 })); st.position.set(0, (stake + 0.4) / 2, -thick - 0.1); g.add(st); }
  return shadows(g, true);
}
const printed = (w, h, draw) => tex(w, h, (c, cw, ch) => { c.clearRect(0, 0, cw, ch); draw(c, cw, ch); });

/* ------------------------------------------------------------------ pages */
/** Paper for one page. P(x, z) maps book coordinates on that page to canvas pixels, so prints line up with the 3D props. */
export function pageTex(side, draw, { night = false, seed = 1 } = {}) {
  const x0 = side * PAGE.cx - PAGE.w / 2;
  const P = (x, z) => [(x - x0) * PX, (z + PAGE.d / 2) * PX];
  return tex(PAGE.w, PAGE.d, (g, w, h) => {
    g.fillStyle = night ? NIGHT : CREAM; g.fillRect(0, 0, w, h);
    const r = rng(seed * 31 + (side > 0 ? 7 : 3));
    if (night) {
      for (let i = 0; i < 170; i += 1) { g.fillStyle = `rgba(255,236,190,${0.25 + r() * 0.7})`; g.beginPath(); g.arc(r() * w, r() * h * 0.62, 1 + r() * 3, 0, 7); g.fill(); }
    } else {
      for (let i = 0; i < 300; i += 1) { g.fillStyle = `rgba(140,100,40,${r() * 0.04})`; g.beginPath(); g.arc(r() * w, r() * h, r() * 50, 0, 7); g.fill(); }
    }
    draw?.(g, w, h, P);
    // the gutter darkens towards the spine
    const gx = side > 0 ? 0 : w; const gr = g.createLinearGradient(gx, 0, gx + side * 150, 0);
    gr.addColorStop(0, night ? 'rgba(0,0,10,.45)' : 'rgba(90,60,20,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}
/** A smooth dashed trail through book-space points, printed on a page canvas. */
export function trail(g, P, pts, { color = 'rgba(42,59,255,.55)', width = 9, dash = [22, 18] } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  g.strokeStyle = color; g.lineWidth = width; g.lineCap = 'round'; g.setLineDash(dash); g.beginPath();
  c.getPoints(160).forEach((p, i) => { const [cx, cy] = P(p.x, p.z); if (i) g.lineTo(cx, cy); else g.moveTo(cx, cy); });
  g.stroke(); g.setLineDash([]);
}

/**
 * The book. Each half is a group hinged on the spine at page height, so the front cover (left half) can swing shut over the
 * right half and the back cover (right half) over the left. One loose leaf turns between spreads; it bends as it flies.
 */
export function makeBook({ coverPrint, backPrint }) {
  const book = new THREE.Group();
  const half = {};
  for (const side of [-1, 1]) {
    const h = new THREE.Group(); h.position.y = TOP; book.add(h);
    const board = slab(18.7, 25.2, { color: PAL.cobalt, edge: '#1a27c9', thick: 0.3, radius: 0.5 }); board.position.set(side * 9.35, -TOP, 0); h.add(board);
    const block = slab(17.6, 23.6, { color: CREAM, edge: '#e3d9bd', thick: 0.75, radius: 0.25 }); block.position.set(side * 9.0, -TOP + 0.3, 0); h.add(block);
    // page edges: fine lines on the block's sides
    const top = new THREE.Mesh(new THREE.PlaneGeometry(PAGE.w, PAGE.d), paper('#ffffff', { rough: 0.9, bumpScale: 0.8 }));
    top.rotation.x = -Math.PI / 2; top.position.set(side * PAGE.cx, 0.003, 0); top.receiveShadow = true; h.add(top);
    const outer = new THREE.Mesh(new THREE.PlaneGeometry(18.1, 24.6), paper('#ffffff', { map: side < 0 ? coverPrint : backPrint, rough: 0.7, bumpScale: 0.8 }));
    outer.rotation.x = Math.PI / 2; outer.position.set(side * 9.35, -TOP - 0.004, 0); outer.receiveShadow = true; h.add(outer);
    half[side] = { group: h, top };
  }
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 23.6, 24), paper('#e3d9bd')); spine.rotation.x = Math.PI / 2; spine.position.y = 0.7; book.add(spine);

  // the turning leaf: two meshes on one bent sheet, front (FrontSide) and back (BackSide, mirrored uvs)
  const SEG = 56;
  const mk = (sideMode, mirror) => {
    const geo = new THREE.PlaneGeometry(PAGE.w, PAGE.d, SEG, 1);
    if (mirror) { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i += 1) uv.setX(i, 1 - uv.getX(i)); }
    const m = new THREE.Mesh(geo, paper('#ffffff', { rough: 0.9, bumpScale: 0.8, side: sideMode }));
    m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; return m;
  };
  const leaf = new THREE.Group(); leaf.position.y = TOP + 0.012; book.add(leaf);
  const front = mk(THREE.FrontSide, false); const back = mk(THREE.BackSide, true); leaf.add(front, back);
  const col = new Float32Array((SEG + 1) * 2);
  /** Bend the leaf: theta 0 = lying on the right page, PI = lying on the left. The free edge trails behind. */
  function bend(theta) {
    const c = 0.95 * Math.sin(theta);
    const L = 0.4 + PAGE.w;
    const phi = (s) => theta - c * (s / L) ** 1.6;
    let x = 0; let y = 0; const steps = 4;
    // inner hinge strip
    for (let k = 0; k < steps; k += 1) { const s = (k + 0.5) * (0.4 / steps); x += Math.cos(phi(s)) * 0.1; y += Math.sin(phi(s)) * 0.1; }
    const ds = PAGE.w / SEG;
    for (let i = 0; i <= SEG; i += 1) {
      col[i * 2] = x; col[i * 2 + 1] = y;
      const s = 0.4 + (i + 0.5) * ds; x += Math.cos(phi(s)) * ds; y += Math.sin(phi(s)) * ds;
    }
    for (const m of [front, back]) {
      const pos = m.geometry.attributes.position;
      for (let iy = 0; iy <= 1; iy += 1) for (let ix = 0; ix <= SEG; ix += 1) {
        const i = iy * (SEG + 1) + ix;
        pos.setXYZ(i, col[ix * 2], col[ix * 2 + 1], iy === 0 ? -PAGE.d / 2 : PAGE.d / 2);
      }
      pos.needsUpdate = true; m.geometry.computeVertexNormals();
    }
    // the angle of the sheet's middle, for props riding on it
    const mid = SEG >> 1; return Math.atan2(col[mid * 2 + 1], col[mid * 2]);
  }
  return { book, half, leaf, leafFront: front, leafBack: back, bend };
}

/** Cover art. Printed upside down because the cover is seen after its half has flipped over the spine. */
export function coverArt(draw) {
  return tex(18.1, 24.6, (c, w, h) => { c.translate(w, h); c.rotate(Math.PI); draw(c, w, h); });
}

/* ------------------------------------------------------------------ the parcel */
/** The hero: a kraft parcel with a face. root (position, yaw) > body (squash) > face parts. */
export function parcel() {
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const kraft = paper('#c99559', { rough: 0.85, bumpScale: 1.6 });
  const box = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.2, 1.2, 4, 0.12), kraft); box.position.y = 0.72; body.add(box);
  const tape = new THREE.Mesh(new RoundedBoxGeometry(0.34, 1.23, 1.23, 2, 0.05), paper(PAL.sun, { rough: 0.6 })); tape.position.set(0, 0.72, 0); body.add(tape);
  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.36), paper('#ffffff', { map: tex(0.55, 0.36, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(11,12,18,.6)'; for (let i = 0; i < 3; i += 1) c.fillRect(3, 4 + i * 6, w - 8 - i * 4, 2); }) }));
  label.position.set(-0.76, 0.85, 0.2); label.rotation.y = -Math.PI / 2; body.add(label);
  const white = new THREE.MeshPhysicalMaterial({ color: '#f7f5ef', roughness: 0.3, clearcoat: 0.6 });
  const ink = new THREE.MeshPhysicalMaterial({ color: '#0b0c12', roughness: 0.15, clearcoat: 1 });
  const eyes = []; const pupils = [];
  for (const x of [-0.27, 0.27]) {
    const eye = new THREE.Group(); eye.position.set(x, 0.84, 0.61); body.add(eye);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 18), white); ball.scale.set(1, 1.15, 0.5); eye.add(ball);
    const pupil = new THREE.Group(); pupil.position.set(0.02, -0.01, 0.07); eye.add(pupil);
    pupil.add(new THREE.Mesh(new THREE.SphereGeometry(0.075, 18, 14), ink));
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), basic('#ffffff')); glint.position.set(0.03, 0.04, 0.06); pupil.add(glint);
    const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), new THREE.MeshBasicMaterial({ color: '#ff8fa8', transparent: true, opacity: 0.55 })); cheek.position.set(x * 1.55, 0.6, 0.605); body.add(cheek);
    eyes.push(eye); pupils.push(pupil);
  }
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 20, Math.PI), ink); smile.rotation.z = Math.PI; smile.position.set(0, 0.63, 0.605); body.add(smile);
  const feet = [];
  for (const x of [-0.42, 0.42]) { const foot = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.14, 0.42, 2, 0.06), paper('#2a2018')); foot.position.set(x, 0.07, 0.08); root.add(foot); feet.push(foot); }
  shadows(root);
  return { root, body, eyes, pupils, smile, feet };
}

/* ------------------------------------------------------------------ props */
export function phone({ night = false } = {}) {
  const g = new THREE.Group();
  const body = slab(5.4, 10.4, { color: '#15161d', edge: '#2a2c38', thick: 0.3, radius: 0.8 }); body.rotation.x = Math.PI / 2; body.position.y = 5.2; g.add(body);
  const screenTex = tex(4.8, 9.6, (c, w, h) => {
    c.fillStyle = '#f4f6fb'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#0b0c12'; c.font = '900 30px Anybody'; c.fillText('PARCEL & CO.', 22, 50);
    const gr = c.createLinearGradient(0, 70, 0, 300); gr.addColorStop(0, '#2a3bff'); gr.addColorStop(1, '#1a27c9'); c.fillStyle = gr; c.beginPath(); c.roundRect(22, 70, w - 44, 250, 18); c.fill();
    c.fillStyle = PAL.sun; c.beginPath(); c.arc(w / 2, 195, 70, 0, 7); c.fill();
    c.fillStyle = '#0b0c12'; c.font = '700 30px "Schibsted Grotesk"'; c.fillText('Linen shirt', 22, 370); c.font = '800 34px "JB Mono"'; c.fillText('$48.00', 22, 415);
    c.fillStyle = PAL.sun; c.beginPath(); c.roundRect(22, 490, w - 44, 92, 46); c.fill();
    c.fillStyle = '#0b0c12'; c.font = '900 50px Anybody'; c.textAlign = 'center'; c.fillText('BUY', w / 2, 552);
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 9.6), paper('#ffffff', { map: screenTex, emissive: '#ffffff', emissiveIntensity: night ? 0.55 : 0.08 }));
  screen.material.emissiveMap = screenTex;
  screen.position.set(0, 5.2, 0.31); g.add(screen);
  // the BUY button as its own pill so it can be pressed
  const pill = new THREE.Mesh(new RoundedBoxGeometry(4.1, 0.95, 0.16, 3, 0.07), paper(PAL.sun, { rough: 0.5, emissive: PAL.sun, emissiveIntensity: night ? 0.35 : 0.05, map: tex(4.1, 0.95, (c, w, h) => { c.fillStyle = PAL.sun; c.fillRect(0, 0, w, h); c.fillStyle = '#0b0c12'; c.font = '900 46px Anybody'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BUY', w / 2, h / 2 + 3); }) }));
  pill.position.set(0, 5.2 + 4.8 - 536 / 64, 0.38); g.add(pill);
  shadows(g);
  g.userData = { screen, pill, buy: pill.position.clone() };
  return g;
}

/** A finger in a cobalt sleeve. Origin at the fingertip; it points along -z. */
export function finger() {
  const g = new THREE.Group();
  const skin = paper('#e7b48f', { rough: 0.7, bumpScale: 0.5 });
  const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 2.6, 8, 20), skin); f.rotation.x = Math.PI / 2; f.position.z = 1.72; g.add(f);
  const nail = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), paper('#f6dccd', { rough: 0.3, clearcoat: 0.6 })); nail.scale.set(1, 0.35, 1.2); nail.position.set(0, 0.33, 0.6); g.add(nail);
  const hand = new THREE.Mesh(new RoundedBoxGeometry(2.0, 1.3, 2.6, 4, 0.5), skin); hand.position.set(-0.3, -0.35, 4.0); g.add(hand);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.15, 6, 24), paper(PAL.cobalt, { rough: 0.8 })); sleeve.rotation.x = Math.PI / 2; sleeve.position.set(-0.3, -0.3, 7.9); g.add(sleeve);
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.14, 10, 32), paper('#ffffff')); cuff.position.set(-0.3, -0.3, 4.95); g.add(cuff);
  return shadows(g);
}

/** The extruded price-tag outline, lying flat, with prints on top and underneath. */
export function priceTag({ w = 9.6, h = 3.4, top, under } = {}) {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2 + 1.2, -h / 2); shape.lineTo(w / 2, -h / 2); shape.lineTo(w / 2, h / 2); shape.lineTo(-w / 2 + 1.2, h / 2); shape.lineTo(-w / 2, 0); shape.closePath();
  const hole = new THREE.Path(); hole.absarc(-w / 2 + 1.05, 0, 0.28, 0, Math.PI * 2, true); shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, [paper('#ffffff'), paper('#ece6d6')]); g.add(m);
  const plane = (map, y, flip) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), paper('#ffffff', { map })); p.material.transparent = true; p.material.alphaTest = 0.02; p.rotation.x = flip ? Math.PI / 2 : -Math.PI / 2; p.position.y = y; g.add(p); return p; };
  if (top) g.userData.top = plane(top, 0.145, false);
  if (under) g.userData.under = plane(under, -0.006, true);
  return shadows(g, true);
}

export function stamp() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.35, 1.3, 3, 0.08), paper('#5a3b26', { rough: 0.6 })); base.position.y = 0.18; g.add(base);
  const rubber = new THREE.Mesh(new RoundedBoxGeometry(2.1, 0.12, 1.2, 2, 0.04), paper('#c8102e', { rough: 0.7 })); g.add(rubber);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.9, 24), paper('#7a5236', { rough: 0.5 })); neck.position.y = 0.8; g.add(neck);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), paper('#8a5d3c', { rough: 0.4, clearcoat: 0.5 })); knob.scale.y = 0.85; knob.position.y = 1.5; g.add(knob);
  return shadows(g);
}

export function house() {
  const g = new THREE.Group();
  const wallTex = tex(7, 5.2, (c, w, h) => {
    c.fillStyle = PAL.tangerine; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(0,0,0,.08)'; for (let y = 0; y < h; y += 26) c.fillRect(0, y, w, 3);
    c.fillStyle = '#ffd98a'; c.fillRect(w * 0.64, h * 0.22, w * 0.22, h * 0.26); c.strokeStyle = '#7a2a10'; c.lineWidth = 8; c.strokeRect(w * 0.64, h * 0.22, w * 0.22, h * 0.26); c.beginPath(); c.moveTo(w * 0.75, h * 0.22); c.lineTo(w * 0.75, h * 0.48); c.moveTo(w * 0.64, h * 0.35); c.lineTo(w * 0.86, h * 0.35); c.stroke();
    c.fillStyle = '#ffcf70'; c.fillRect(w * 0.2, h * 0.42, w * 0.24, h * 0.58);
  });
  const front = slab(7, 5.2, { color: PAL.tangerine, edge: '#ffd3c0', thick: 0.18, radius: 0.1, print: wallTex }); front.rotation.x = Math.PI / 2; front.position.set(0, 2.6, 0); g.add(front);
  const sideL = slab(4.4, 5.2, { color: '#d9481a', edge: '#ffd3c0', thick: 0.18, radius: 0.1 }); sideL.rotation.set(Math.PI / 2, 0, Math.PI / 2); sideL.position.set(-3.5, 2.6, -2.2); g.add(sideL);
  const gableS = new THREE.Shape([new THREE.Vector2(-3.5, 0), new THREE.Vector2(3.5, 0), new THREE.Vector2(0, 2.3)]);
  const gable = new THREE.Mesh(new THREE.ExtrudeGeometry(gableS, { depth: 0.18, bevelEnabled: false }), [paper(PAL.tangerine), paper('#ffd3c0')]); gable.position.set(0, 5.2, -0.18); g.add(gable);
  const A = 0.58; const L = 4.6;
  for (const s of [-1, 1]) { const roof = slab(L, 5.0, { color: PAL.ink, edge: '#3a3c48', thick: 0.22, radius: 0.12 }); roof.position.set(s * Math.cos(A) * L / 2, 7.55 - Math.sin(A) * L / 2, -2.1); roof.rotation.z = -s * A; g.add(roof); }
  const door = slab(1.6, 3.0, { color: PAL.cobalt, edge: '#9aa4ff', thick: 0.12, radius: 0.08 }); const hinge = new THREE.Group(); door.rotation.x = Math.PI / 2; door.position.set(0.8, 1.5, 0); hinge.add(door); hinge.position.set(-2.1, 0, 0.12); g.add(hinge);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), paper(PAL.sun, { rough: 0.3 })); knob.position.set(1.35, 1.45, 0.2); hinge.add(knob);
  const glow = new THREE.PointLight('#ffc070', 0, 7, 1.6); glow.position.set(-1.3, 1.4, 1.6); g.add(glow);
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.0), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.0, 0.45) })); inside.position.set(-1.3, 1.5, 0.05); g.add(inside);
  shadows(g, true);
  g.userData = { hinge, glow, inside };
  return g;
}

export const sparkle = (color = PAL.sun) => {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i += 1) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; const rr = i % 2 ? 0.16 : 0.42; if (i) s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), paper(color, { emissive: color, emissiveIntensity: 0.5 }));
};

/** A green check sticker standing on a short stem. */
export function check(color = PAL.pass) {
  const g = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.12, 32), paper(color, { rough: 0.6 })); disc.rotation.x = Math.PI / 2; disc.position.y = 1.05; g.add(disc);
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), paper('#ffffff', { map: printed(1, 1, (c, w, h) => { c.strokeStyle = '#ffffff'; c.lineWidth = 11; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(w * 0.24, h * 0.52); c.lineTo(w * 0.43, h * 0.7); c.lineTo(w * 0.77, h * 0.31); c.stroke(); }) }));
  mark.material.transparent = true; mark.position.set(0, 1.05, 0.065); g.add(mark);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.6, 8), paper('#d8cfb4')); stem.position.y = 0.3; g.add(stem);
  return shadows(g);
}

/** The QA lens: Umang's stand-in. A magnifying glass that walks ahead. Origin at the bottom of the handle. */
export function magnifier() {
  const g = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.17, 16, 48), paper(PAL.ink, { rough: 0.35, clearcoat: 0.8 })); rim.position.y = 3.25; g.add(rim);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(1.0, 48), new THREE.MeshPhysicalMaterial({ color: '#cfe0ff', roughness: 0.05, transparent: true, opacity: 0.28, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
  glass.position.y = 3.25; g.add(glass);
  const glint = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.045, 6, 24, 1.0), basic('#ffffff')); glint.position.set(0, 3.25, 0.03); glint.rotation.z = 1.9; g.add(glint);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.5, 12), paper(PAL.ink, { rough: 0.4 })); neck.position.y = 2.0; g.add(neck);
  const grip = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 1.3, 6, 16), paper(PAL.sun, { rough: 0.5, clearcoat: 0.4 })); grip.position.y = 0.95; g.add(grip);
  rim.castShadow = neck.castShadow = grip.castShadow = true;
  return g;
}

/** A flat paper person cut-out (a customer). */
export function person(color, seed = 1) {
  const g = new THREE.Group(); const r = rng(seed);
  const s = new THREE.Shape(); const w = 0.75 + r() * 0.15; const h = 1.7 + r() * 0.35;
  s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, h - w); s.absarc(0, h - w, w, 0, Math.PI, false); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false });
  g.add(new THREE.Mesh(geo, [paper(color), paper('#ffffff')]));
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.12, 28), [paper('#e7b48f'), paper('#f2c9a8'), paper('#f2c9a8')]); head.rotation.x = Math.PI / 2; head.position.set(0, h + 0.62, 0.06); g.add(head);
  for (const x of [-0.17, 0.17]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.06, 10), basic(PAL.ink)); e.position.set(x, h + 0.68, 0.125); g.add(e); }
  return shadows(g);
}

/** A swallow-tailed banner standing on two stakes. */
export function ribbon(text, { w = 11, h = 1.7, color = PAL.sun, ink = PAL.ink, size = 64, stake = 1.6 } = {}) {
  const g = new THREE.Group();
  const s = new THREE.Shape(); const n = 0.7;
  s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2 - n, 0); s.lineTo(w / 2, h / 2); s.lineTo(-w / 2, h / 2); s.lineTo(-w / 2 + n, 0); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false });
  const body = new THREE.Mesh(geo, [paper(color, { rough: 0.7 }), paper('#ffffff')]); body.position.y = stake + h / 2; g.add(body);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), paper('#ffffff', { map: printed(w, h, (c, cw, ch) => { c.fillStyle = ink; c.font = `900 ${size}px Anybody`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cw / 2, ch / 2 + 4); }) }));
  p.material.transparent = true; p.position.set(0, stake + h / 2, 0.125); g.add(p);
  for (const x of [-w / 2 + 1.4, w / 2 - 1.4]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, stake + 0.1, 8), paper('#7a5236')); st.position.set(x, (stake + 0.1) / 2, -0.05); g.add(st); }
  return shadows(g);
}

/** Speech bubble standing on y = 0 (tail at the bottom, toward tailX). */
export function bubble(w, h, draw, { color = '#ffffff', tailX = -0.3, lift = 1.2 } = {}) {
  const g = new THREE.Group();
  const s = roundRectShape(w, h, 0.5);
  const tail = new THREE.Shape(); const tx = tailX * w * 0.5;
  tail.moveTo(tx - 0.45, -h / 2 + 0.05); tail.lineTo(tx + 0.35, -h / 2 + 0.05); tail.lineTo(tx - 0.5, -h / 2 - 0.9); tail.closePath();
  const mat = [paper(color, { rough: 0.6 }), paper('#e8e2d2')];
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry([s, tail], { depth: 0.14, bevelEnabled: false }), mat); b.position.y = lift + h / 2; g.add(b);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), paper('#ffffff', { map: printed(w, h, draw) })); p.material.transparent = true; p.position.set(0, lift + h / 2, 0.145); g.add(p);
  return shadows(g);
}

/** An envelope pocket with a name on it; cards drop in from above, between the back plate and the front. */
export function pocket(name, color) {
  const g = new THREE.Group();
  const backPlate = card(3.6, 3.4, { color: '#ffffff', thick: 0.1, radius: 0.15 }); backPlate.position.z = -0.35; g.add(backPlate);
  const front = card(3.8, 2.4, { color, edge: '#ffffff', thick: 0.12, radius: 0.15, print: tex(3.8, 2.4, (c, w, h) => {
    c.fillStyle = color; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(w / 2, h * 0.42); c.lineTo(w, 0); c.stroke();
    c.fillStyle = '#ffffff'; c.font = '900 50px Anybody'; c.textAlign = 'center'; c.fillText(name, w / 2, h * 0.82);
  }) });
  front.position.z = 0.1; g.add(front);
  for (const x of [-1.85, 1.85]) { const side = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.4, 0.5), paper(color)); side.position.set(x, 1.2, -0.12); g.add(side); }
  return shadows(g);
}
export function nameCard(name, color) {
  return card(2.9, 1.8, { color: '#ffffff', thick: 0.06, radius: 0.12, print: tex(2.9, 1.8, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = color; c.fillRect(0, 0, w, 26);
    c.fillStyle = PAL.ink; c.font = '900 40px Anybody'; c.fillText(name, 18, h * 0.6);
    c.fillStyle = 'rgba(11,12,18,.35)'; c.fillRect(18, h * 0.72, w * 0.55, 6); c.fillRect(18, h * 0.82, w * 0.38, 6);
  }) });
}

/** A rounded box with a printed front: the store and the API. */
export function labelBox(label, color, { w = 3.4, h = 2.8, d = 2.6, sub } = {}) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, 0.18), paper(color, { rough: 0.7 })); b.position.y = h / 2; g.add(b);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, h - 0.4), paper('#ffffff', { map: printed(w - 0.4, h - 0.4, (c, cw, ch) => {
    const fitFont = (txt, weight, px, fam) => { c.font = `${weight} ${px}px ${fam}`; const m = c.measureText(txt).width; if (m > cw * 0.86) c.font = `${weight} ${Math.floor(px * cw * 0.86 / m)}px ${fam}`; };
    c.fillStyle = '#ffffff'; c.textAlign = 'center'; fitFont(label, 900, 64, 'Anybody'); c.fillText(label, cw / 2, ch * (sub ? 0.5 : 0.6));
    if (sub) { fitFont(sub, 800, 26, '"JB Mono"'); c.fillStyle = 'rgba(255,255,255,.8)'; c.fillText(sub, cw / 2, ch * 0.78); }
  }) }));
  p.material.transparent = true; p.position.set(0, h / 2, d / 2 + 0.01); g.add(p);
  return shadows(g);
}

/** A desk clock face standing up; userData.hand turns. */
export function clock() {
  const g = new THREE.Group();
  const face = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.2, 48), [paper('#ffffff'), paper('#ffffff', { map: printed(3.4, 3.4, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill();
    c.fillStyle = 'rgba(23,178,106,.28)'; c.beginPath(); c.moveTo(w / 2, h / 2); c.arc(w / 2, h / 2, w * 0.46, -Math.PI / 2, -Math.PI / 2 + 1.2); c.closePath(); c.fill();
    for (let i = 0; i < 12; i += 1) { const a = (i / 12) * Math.PI * 2; c.fillStyle = PAL.ink; c.save(); c.translate(w / 2, h / 2); c.rotate(a); c.fillRect(-3, -w * 0.44, 6, i % 3 ? 14 : 26); c.restore(); }
    c.fillStyle = PAL.ink; c.font = '800 24px "JB Mono"'; c.textAlign = 'center'; c.fillText('MS', w / 2, h * 0.72);
  }) }), paper('#ffffff')]);
  face.rotation.x = Math.PI / 2; face.position.y = 2.6; g.add(face);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.14, 12, 48), paper(PAL.teal, { rough: 0.4, clearcoat: 0.6 })); rim.position.y = 2.6; g.add(rim);
  const hand = new THREE.Group(); hand.position.set(0, 2.6, 0.13); g.add(hand);
  const hm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.35, 0.05), basic(PAL.red)); hm.position.y = 0.6; hand.add(hm);
  hand.add(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 16).rotateX(Math.PI / 2), basic(PAL.ink)));
  for (const x of [-0.8, 0.8]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.1, 8), paper(PAL.teal)); leg.position.set(x, 0.5, -0.1); leg.rotation.z = x > 0 ? -0.35 : 0.35; g.add(leg); }
  shadows(g);
  g.userData = { hand };
  return g;
}

/** The paper robot: the AI agent. userData exposes head (shakes), eyes (blink/narrow) and the antenna bulb. */
export function robot() {
  const g = new THREE.Group();
  const shell = paper('#eef1f7', { rough: 0.55, clearcoat: 0.3 });
  const accent = paper(PAL.cobalt, { rough: 0.6 });
  const bodyM = new THREE.Mesh(new RoundedBoxGeometry(2.8, 2.6, 2.0, 4, 0.35), shell); bodyM.position.y = 1.7; g.add(bodyM);
  const belly = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), paper(PAL.sun, { emissive: PAL.sun, emissiveIntensity: 0.4 })); belly.position.set(0, 1.6, 1.01); g.add(belly);
  for (const x of [-0.75, 0.75]) { const leg = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.5, 0.9, 2, 0.15), accent); leg.position.set(x, 0.25, 0); g.add(leg); }
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * 1.5, 2.5, 0); g.add(sh);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 1.2, 6, 12), accent); arm.position.y = -0.7; sh.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), shell); hand.position.y = -1.45; sh.add(hand);
    sh.rotation.z = s * 0.25; arms.push(sh);
  }
  const head = new THREE.Group(); head.position.y = 3.05; g.add(head);
  const hm = new THREE.Mesh(new RoundedBoxGeometry(3.3, 2.3, 2.2, 4, 0.45), shell); hm.position.y = 1.2; head.add(hm);
  const screen = new THREE.Mesh(new RoundedBoxGeometry(2.6, 1.55, 0.1, 3, 0.3), paper('#10131c', { rough: 0.2, clearcoat: 1 })); screen.position.set(0, 1.2, 1.08); head.add(screen);
  const eyeM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 1.6, 1.5) });
  const eyes = [];
  for (const x of [-0.55, 0.55]) { const e = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.32, 6, 12), eyeM); e.position.set(x, 1.25, 1.15); head.add(e); eyes.push(e); }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 20, Math.PI), eyeM); mouth.rotation.z = Math.PI; mouth.position.set(0, 0.82, 1.15); head.add(mouth);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 8), paper(PAL.ink)); ant.position.y = 2.75; head.add(ant);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.4, 0.3) })); bulb.position.y = 3.2; head.add(bulb);
  for (const s of [-1, 1]) { const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.25, 20), accent); ear.rotation.z = Math.PI / 2; ear.position.set(s * 1.72, 1.2, 0); head.add(ear); }
  shadows(g);
  for (const o of [belly, ...eyes, mouth, bulb]) o.castShadow = false;
  g.userData = { head, eyes, mouth, bulb, arms };
  return g;
}

/** Extruded digits standing on the page; each letter pops on its own hinge. */
export function numeral(str, { cap = 6.5, face = PAL.sun, side = '#c9a21c', depth = 1.1 } = {}) {
  const w = word(str, { cap, depth, face, side, bevel: 0.1, spacing: 0.04 });
  w.group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return w;
}

/** A small placard on two legs: the label under a number. */
export function placard(text, { w = 8, h = 1.2, color = PAL.ink, ink = '#f4f6fb', size = 40 } = {}) {
  return card(w, h, { color, edge: '#2a2c38', thick: 0.1, radius: 0.2, stake: 0.5, stakeColor: PAL.ink, print: tex(w, h, (c, cw, ch) => {
    c.fillStyle = color; c.fillRect(0, 0, cw, ch); c.fillStyle = ink; c.font = `800 ${size}px "JB Mono"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cw / 2, ch / 2 + 2);
  }) });
}

/** A certification seal: a coloured rosette on a stem. */
export function seal(color, label, stem = 0) {
  const g = new THREE.Group();
  const s = new THREE.Shape(); const n = 16;
  for (let i = 0; i <= n * 2; i += 1) { const a = (i / (n * 2)) * Math.PI * 2; const r = i % 2 ? 0.62 : 0.72; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }), [paper(color, { rough: 0.5 }), paper('#ffffff')]); m.position.y = 1.3 + stem; g.add(m);
  if (stem) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, stem + 0.6, 8), paper('#d8cfb4')); st.position.set(0, (stem + 0.6) / 2, -0.06); g.add(st); }
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), paper('#ffffff', { map: printed(1.1, 1.1, (c, w, h) => {
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4; c.beginPath(); c.arc(w / 2, h / 2, w * 0.4, 0, 7); c.stroke();
    if (label) { c.fillStyle = '#ffffff'; c.font = '900 22px Anybody'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, w / 2, h / 2 + 1); return; }
    c.strokeStyle = '#ffffff'; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(w * 0.3, h * 0.52); c.lineTo(w * 0.45, h * 0.66); c.lineTo(w * 0.72, h * 0.36); c.stroke();
  }) }));
  p.material.transparent = true; p.position.set(0, 1.3 + stem, 0.11); g.add(p);
  for (const s2 of [-1, 1]) { const tail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.8, 0.05), paper(color)); tail.position.set(s2 * 0.22, 0.75 + stem, -0.02); tail.rotation.z = s2 * 0.25; g.add(tail); }
  return shadows(g);
}
