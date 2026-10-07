// THE JOURNEY OF AN ORDER: style frames. A pop-up storybook on a dark desk; the hero is a little paper parcel.
// ?f=1 cover · 2 the tap · 3 the price bridge · 4 delivered.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createRenderer, PAL, paper, slab, word, canvasTex, loadFont, rng, W, H } from './engine.js';

const F = Number(new URLSearchParams(location.search).get('f')) || 1;
await Promise.all(['900 64px Anybody', '700 40px "Schibsted Grotesk"', '800 40px "JB Mono"', '500 40px "JB Mono"'].map((f) => document.fonts.load(f)));
await loadFont('./assets/anybody-900-125.typeface.json');
const { frame } = createRenderer(document.getElementById('gl'));
const scene = new THREE.Scene();
scene.background = new THREE.Color('#06070b');
scene.fog = new THREE.Fog('#06070b', 40, 110);
const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.1, 400);

/* light: one warm desk lamp, a cool rim, a low fill */
scene.add(new THREE.HemisphereLight('#c3cdf0', '#24180f', 0.9));
const lamp = new THREE.SpotLight('#ffe2b8', 3.4, 0, 0.62, 0.7, 0);
lamp.position.set(-16, 30, 18); lamp.target.position.set(2, 0, 0); lamp.castShadow = true;
lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0004; lamp.shadow.normalBias = 0.03; lamp.shadow.camera.near = 10; lamp.shadow.camera.far = 90;
scene.add(lamp, lamp.target);
const rimL = new THREE.DirectionalLight('#9db4ff', 0.9); rimL.position.set(18, 14, -30); scene.add(rimL);

/* the desk */
const desk = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), paper('#1b1712', { rough: 0.9, repeat: 0.05, bumpScale: 2.5 }));
desk.rotation.x = -Math.PI / 2; desk.receiveShadow = true; scene.add(desk);

/* ------------------------------------------------------------------ printed pages */
const PX = 64;
const tex = (w, h, draw) => canvasTex(Math.round(w * PX), Math.round(h * PX), draw);
function pagePrint(kind) {
  return tex(17.4, 23.4, (g, w, h) => {
    g.fillStyle = kind === 'night' ? '#1a2350' : '#f6efdc'; g.fillRect(0, 0, w, h);
    const r = rng(kind.length * 7);
    if (kind === 'night') {
      for (let i = 0; i < 160; i += 1) { g.fillStyle = `rgba(255,236,190,${0.3 + r() * 0.7})`; g.beginPath(); g.arc(r() * w, r() * h * 0.7, 1 + r() * 3, 0, 7); g.fill(); }
      g.fillStyle = '#ffe9b0'; g.beginPath(); g.arc(w * 0.78, h * 0.16, 70, 0, 7); g.fill(); g.fillStyle = '#1a2350'; g.beginPath(); g.arc(w * 0.75, h * 0.14, 62, 0, 7); g.fill();
      return;
    }
    for (let i = 0; i < 300; i += 1) { g.fillStyle = `rgba(140,100,40,${r() * 0.04})`; g.beginPath(); g.arc(r() * w, r() * h, r() * 50, 0, 7); g.fill(); }
    if (kind === 'route') {
      g.strokeStyle = 'rgba(42,59,255,.55)'; g.lineWidth = 8; g.setLineDash([22, 18]); g.beginPath(); g.moveTo(40, h * 0.62); g.bezierCurveTo(w * 0.35, h * 0.3, w * 0.6, h * 0.95, w - 40, h * 0.55); g.stroke(); g.setLineDash([]);
      g.fillStyle = 'rgba(11,12,18,.55)'; g.font = '800 34px "JB Mono"'; g.fillText('PRICE  ·  PROFILE  ·  PAYMENT  ·  AI  ·  YOUR DOOR', 50, h - 60);
    }
    if (kind === 'river') {
      const rg = g.createLinearGradient(0, h * 0.42, 0, h * 0.62); rg.addColorStop(0, '#2a3bff'); rg.addColorStop(1, '#1a27c9'); g.fillStyle = rg;
      g.beginPath(); g.moveTo(0, h * 0.44); for (let x = 0; x <= w; x += 20) g.lineTo(x, h * 0.44 + Math.sin(x / 60) * 10); for (let x = w; x >= 0; x -= 20) g.lineTo(x, h * 0.6 + Math.sin(x / 50 + 1) * 10); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 4; for (let i = 0; i < 9; i += 1) { const y = h * (0.47 + i * 0.015); g.beginPath(); g.moveTo(r() * w * 0.3, y); g.lineTo(r() * w * 0.3 + 120, y); g.stroke(); }
      g.fillStyle = 'rgba(11,12,18,.6)'; g.font = '800 34px "JB Mono"'; g.fillText('CHECKOUT CANYON', 50, h - 60);
    }
  });
}
function book({ left = 'plain', right = 'plain', coverColor = PAL.cobalt } = {}) {
  const g = new THREE.Group();
  const board = slab(37.4, 25.2, { color: coverColor, edge: '#1a27c9', thick: 0.3, radius: 0.5 }); g.add(board);
  for (const [side, kind] of [[-1, left], [1, right]]) {
    const pg = slab(17.6, 23.6, { color: '#f6efdc', edge: '#e8dfc6', thick: 0.75, radius: 0.25, print: pagePrint(kind), rough: 0.9 });
    pg.position.set(side * 9.0, 0.3, 0); pg.rotation.z = side * 0.025; g.add(pg);
  }
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 23.6, 24), paper('#e8dfc6')); spine.rotation.x = Math.PI / 2; spine.position.y = 0.85; g.add(spine);
  return g;
}
const TOP = 1.06; // height of the page surface

/* ------------------------------------------------------------------ the parcel */
function parcel() {
  const g = new THREE.Group();
  const kraft = paper('#c99559', { rough: 0.85, bumpScale: 1.6 });
  const box = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.2, 1.2, 4, 0.12), kraft); box.position.y = 0.72; box.castShadow = true; box.receiveShadow = true; g.add(box);
  const tape = new THREE.Mesh(new RoundedBoxGeometry(0.34, 1.23, 1.23, 2, 0.05), paper(PAL.sun, { rough: 0.6 })); tape.position.set(0, 0.72, 0); g.add(tape);
  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.36), paper('#ffffff', { map: tex(0.55, 0.36, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(11,12,18,.6)'; for (let i = 0; i < 3; i += 1) c.fillRect(3, 4 + i * 6, w - 8 - i * 4, 2); }) }));
  label.position.set(-0.5, 1.01, 0.33); label.rotation.y = -Math.PI / 2; label.rotation.order = 'YXZ';
  // face on the front (+z)
  const white = new THREE.MeshPhysicalMaterial({ color: '#f7f5ef', roughness: 0.3, clearcoat: 0.6 });
  const ink = new THREE.MeshPhysicalMaterial({ color: '#0b0c12', roughness: 0.15, clearcoat: 1 });
  for (const x of [-0.27, 0.27]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 18), white); eye.scale.set(1, 1.15, 0.5); eye.position.set(x, 0.84, 0.61); g.add(eye);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.075, 18, 14), ink); pupil.position.set(x + 0.02, 0.83, 0.68); g.add(pupil);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })); glint.position.set(x + 0.05, 0.87, 0.74); g.add(glint);
    const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), new THREE.MeshBasicMaterial({ color: '#ff8fa8', transparent: true, opacity: 0.55 })); cheek.position.set(x * 1.55, 0.6, 0.605); g.add(cheek);
  }
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 20, Math.PI), ink); smile.rotation.z = Math.PI; smile.position.set(0, 0.63, 0.605); g.add(smile);
  for (const x of [-0.42, 0.42]) { const foot = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.14, 0.42, 2, 0.06), paper('#2a2018')); foot.position.set(x, 0.07, 0.08); foot.castShadow = true; g.add(foot); }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

/* ------------------------------------------------------------------ pop-up pieces */
function phoneCutout() {
  const g = new THREE.Group();
  const body = slab(5.4, 10.4, { color: '#15161d', edge: '#2a2c38', thick: 0.3, radius: 0.8 }); body.rotation.x = Math.PI / 2; body.position.y = 5.2; g.add(body);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 9.6), paper('#ffffff', { map: tex(4.8, 9.6, (c, w, h) => {
    c.fillStyle = '#f4f6fb'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#0b0c12'; c.font = '900 30px Anybody'; c.fillText('PARCEL & CO.', 22, 50);
    const gr = c.createLinearGradient(0, 70, 0, 300); gr.addColorStop(0, '#2a3bff'); gr.addColorStop(1, '#1a27c9'); c.fillStyle = gr; c.beginPath(); c.roundRect(22, 70, w - 44, 250, 18); c.fill();
    c.fillStyle = PAL.sun; c.beginPath(); c.arc(w / 2, 195, 70, 0, 7); c.fill();
    c.fillStyle = '#0b0c12'; c.font = '700 30px "Schibsted Grotesk"'; c.fillText('Linen shirt', 22, 370); c.font = '800 34px "JB Mono"'; c.fillText('$48.00', 22, 415);
    c.fillStyle = PAL.sun; c.beginPath(); c.roundRect(22, 490, w - 44, 92, 46); c.fill();
    c.fillStyle = '#0b0c12'; c.font = '900 50px Anybody'; c.textAlign = 'center'; c.fillText('BUY', w / 2, 552);
  }), emissive: '#ffffff', emissiveIntensity: 0.0 }));
  screen.position.set(0, 5.2, 0.31); g.add(screen);
  return g;
}
function priceTag() {
  const g = new THREE.Group();
  const shape = new THREE.Shape(); const w = 9.6; const h = 3.4;
  shape.moveTo(-w / 2 + 1.2, -h / 2); shape.lineTo(w / 2, -h / 2); shape.lineTo(w / 2, h / 2); shape.lineTo(-w / 2 + 1.2, h / 2); shape.lineTo(-w / 2, 0); shape.closePath();
  const hole = new THREE.Path(); hole.absarc(-w / 2 + 1.05, 0, 0.28, 0, Math.PI * 2, true); shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, [paper('#ffffff'), paper('#ece6d6')]); m.castShadow = true; m.receiveShadow = true; g.add(m);
  const print = new THREE.Mesh(new THREE.PlaneGeometry(w, h), paper('#ffffff', { map: tex(w, h, (c, cw, ch) => {
    c.clearRect(0, 0, cw, ch);
    c.fillStyle = '#0b0c12'; c.font = '900 78px Anybody'; c.fillText('$48.00', cw * 0.16, ch * 0.63);
    c.save(); c.translate(cw * 0.82, ch * 0.5); c.rotate(-0.2);
    c.strokeStyle = 'rgba(200,16,46,.85)'; c.lineWidth = 7; c.beginPath(); c.roundRect(-80, -50, 160, 100, 14); c.stroke();
    c.fillStyle = 'rgba(200,16,46,.85)'; c.font = '900 40px Anybody'; c.textAlign = 'center'; c.fillText('QA ✓', 0, 4); c.font = '800 20px "JB Mono"'; c.fillText('U.S.', 0, 34); c.restore();
  }) }));
  print.material.transparent = true; print.rotation.x = -Math.PI / 2; print.position.y = 0.145; g.add(print);
  return g;
}
function stamp() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.35, 1.3, 3, 0.08), paper('#5a3b26', { rough: 0.6 })); base.position.y = 0.18; g.add(base);
  const rubber = new THREE.Mesh(new RoundedBoxGeometry(2.1, 0.12, 1.2, 2, 0.04), paper('#c8102e', { rough: 0.7 })); rubber.position.y = 0.0; g.add(rubber);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.9, 24), paper('#7a5236', { rough: 0.5 })); neck.position.y = 0.8; g.add(neck);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), paper('#8a5d3c', { rough: 0.4, clearcoat: 0.5 })); knob.scale.y = 0.85; knob.position.y = 1.5; g.add(knob);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function house() {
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
  // the open door, warm light inside
  const door = slab(1.6, 3.0, { color: PAL.cobalt, edge: '#9aa4ff', thick: 0.12, radius: 0.08 }); const hinge = new THREE.Group(); door.rotation.x = Math.PI / 2; door.position.set(0.8, 1.5, 0); hinge.add(door); hinge.position.set(-2.1, 0, 0.12); hinge.rotation.y = -1.15; g.add(hinge);
  const glow = new THREE.PointLight('#ffc070', 8, 7, 1.6); glow.position.set(-1.3, 1.4, 1.6); g.add(glow);
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.0), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.0, 0.45) })); inside.position.set(-1.3, 1.5, 0.2); g.add(inside);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
const sparkle = (color = PAL.sun) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i += 1) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; const rr = i % 2 ? 0.16 : 0.42; if (i) s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), paper(color, { emissive: color, emissiveIntensity: 0.4 })); m.castShadow = true; return m; };

/* ------------------------------------------------------------------ compose the frame */
const look = { bloom: 0.25, bloomThreshold: 1.0, exposure: 1.0, grain: 0.04, vig: 0.62, ca: 0.0018, sat: 1.05 };
const setCam = (pos, tg, fov, focusPt, k = 1.3, maxBlur = 14) => {
  camera.position.copy(pos); camera.fov = fov; camera.lookAt(tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const f = new THREE.Vector3(); camera.getWorldDirection(f); const d = focusPt.clone().sub(pos).dot(f);
  look.focus = d; look.scale = d * k; look.maxBlur = maxBlur;
};
const cap = document.getElementById('cap');
if (F === 1) {
  // the closed book, its cover lifting; the parcel peeks out of the gap
  const g = new THREE.Group(); scene.add(g);
  const back = slab(18.7, 25.2, { color: PAL.cobalt, edge: '#1a27c9', thick: 0.3, radius: 0.5 }); g.add(back);
  const block = slab(17.8, 24.2, { color: '#f6efdc', edge: '#e8dfc6', thick: 1.3, radius: 0.25 }); block.position.y = 0.3; g.add(block);
  const coverTex = tex(18.7, 25.2, (c, w, h) => {
    c.fillStyle = PAL.cobalt; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,216,74,.85)'; c.lineWidth = 10; c.strokeRect(50, 50, w - 100, h - 100);
    c.fillStyle = PAL.sun; c.font = '900 150px Anybody'; c.textAlign = 'center';
    c.fillText('THE', w / 2, h * 0.3); c.fillText('JOURNEY', w / 2, h * 0.3 + 160); c.font = '900 92px Anybody'; c.fillText('OF AN ORDER', w / 2, h * 0.3 + 280);
    c.fillStyle = 'rgba(244,246,251,.85)'; c.font = '800 40px "JB Mono"'; c.fillText('A QA STORY  ·  UMANG SAIJA', w / 2, h * 0.86);
  });
  const coverHinge = new THREE.Group(); coverHinge.position.set(-9.35, 1.6, 0); coverHinge.rotation.z = 0.32; g.add(coverHinge);
  const cover = slab(18.7, 25.2, { color: PAL.cobalt, edge: '#1a27c9', thick: 0.3, radius: 0.5, print: coverTex }); cover.position.x = 9.35; coverHinge.add(cover);
  const inner = new THREE.PointLight('#ffd08a', 14, 12, 1.4); inner.position.set(6, 2.4, 3); g.add(inner);
  const p = parcel(); p.scale.setScalar(0.8); p.position.set(7.4, 1.62, 6.5); p.rotation.y = -0.35; g.add(p);
  coverHinge.rotation.z = 0.3;
  setCam(new THREE.Vector3(-2, 17, 40), new THREE.Vector3(1.5, 1.0, 1.5), 32, new THREE.Vector3(7.4, 2.0, 6.5), 0.8, 10);
  cap.textContent = 'Every order you’ve ever placed went on a journey.';
} else if (F === 2) {
  const b = book({ right: 'route' }); scene.add(b);
  const ph = phoneCutout(); ph.position.set(-9, TOP, -3.5); ph.rotation.y = 0.12; scene.add(ph);
  const p = parcel(); p.position.set(-6.0, TOP + 3.2, 3.4); p.rotation.set(-0.15, -0.35, 0.18); scene.add(p);
  for (let i = 0; i < 6; i += 1) { const s = sparkle(i % 2 ? PAL.sun : '#ffffff'); const a = i * 1.05; s.position.set(-6.0 + Math.cos(a) * 1.8, TOP + 3.4 + Math.sin(a) * 1.4, 3.6); s.rotation.z = a; scene.add(s); }
  for (let i = 0; i < 3; i += 1) { const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0 + i * 0.55, 0.05, 8, 64), paper(PAL.sun, { emissive: PAL.sun, emissiveIntensity: 0.6 - i * 0.15 })); ring.position.set(-9 + 0.0, TOP + 2.7, -3.25); ring.rotation.y = 0.12; scene.add(ring); }
  setCam(new THREE.Vector3(3.5, 9.5, 27), new THREE.Vector3(-5.6, 5.2, 0), 32, new THREE.Vector3(-6.0, 4.3, 3.4), 1.2, 14);
  cap.textContent = 'It starts with a single tap…';
} else if (F === 3) {
  const b = book({ left: 'route', right: 'river' }); scene.add(b);
  const tag = priceTag(); tag.position.set(9.2, TOP + 0.05, 1.0); tag.rotation.y = 0.04; scene.add(tag);
  const st = stamp(); st.position.set(12.0, TOP + 2.6, -0.4); st.rotation.set(0.12, -0.3, 0.1); scene.add(st);
  const p = parcel(); p.scale.setScalar(0.85); p.position.set(5.6, TOP + 0.2, 1.2); p.rotation.y = 0.95; scene.add(p);
  setCam(new THREE.Vector3(2.2, 7.4, 15.5), new THREE.Vector3(9.4, 1.3, 0.4), 32, new THREE.Vector3(7.6, 1.6, 1.1), 1.3, 14);
  cap.textContent = 'I make sure every price is the right price.';
} else {
  const b = book({ left: 'route', right: 'night', coverColor: PAL.ink }); scene.add(b);
  const h = house(); h.position.set(9.6, TOP, -3.2); h.rotation.y = -0.22; scene.add(h);
  const p = parcel(); p.scale.setScalar(0.85); p.position.set(6.6, TOP, 0.9); p.rotation.y = 0.3; scene.add(p);
  const tagTex = tex(3.2, 0.9, (c, w, hh) => { c.fillStyle = PAL.pass; c.beginPath(); c.roundRect(0, 0, w, hh, 28); c.fill(); c.fillStyle = '#fff'; c.font = '900 34px Anybody'; c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillText('DELIVERED ✓', w / 2, hh / 2 + 2); });
  const dt = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.9), paper('#ffffff', { map: tagTex })); dt.material.transparent = true; dt.position.set(4.1, TOP + 1.0, 2.4); dt.rotation.set(-0.35, 0.28, 0.05); scene.add(dt);
  lamp.intensity = 1.6; scene.children.find((o) => o.isHemisphereLight).intensity = 0.45;
  setCam(new THREE.Vector3(1.0, 6.2, 16), new THREE.Vector3(8.6, 2.6, -1.2), 32, new THREE.Vector3(7.4, 1.4, 0.3), 1.4, 14);
  cap.textContent = '…it just arrives.';
}
window.go = () => { frame(scene, camera, look); return true; };
window.ok = true;
