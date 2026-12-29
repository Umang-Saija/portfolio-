import { THREE, kit, paint, V3, C } from './live.js';
import { cl, lerp, ss, io3 } from './u.js';
import { Pane, ready } from './hub.js';
const texOf = (src) => { const t = new THREE.Texture(), im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; }; im.src = src; t.anisotropy = 16; return t; };
/* Certifications: a wall with a nought cut through it, and twelve solid medals behind */
export class Vault {
  constructor(cv, art, gate) {
    this.p = new Pane(cv); this.cam = new THREE.PerspectiveCamera(38, 1, .03, 90); this.gate = gate; this.t = 0; this.hov = -1; this.ray = new THREE.Raycaster(); this.nd = new THREE.Vector2(9, 9);
    const S = this.S = kit({ hot: '#6A34FF', deep: '#1B0670', sh: [0, 0, 5.4, 5], cy: 3 }); this.gl = [122, 59, 255]; this.ms = [];
    art.b.forEach((b, i) => { const p = b.p.map(([x, y]) => new THREE.Vector2((x - b.w / 2) * 2.5, -(y - b.h / 2) * 2.5)), sh = new THREE.Shape(p), g = new THREE.ExtrudeGeometry(sh, { depth: .30, bevelEnabled: true, bevelSize: .035, bevelThickness: .045, bevelSegments: 3, curveSegments: 4 }); g.translate(0, 0, -.15); const q = paint(g, '#EFE6FF', .95, 1), P = q.attributes.position, N = q.attributes.normal, U = q.attributes.uv; for (let j = 0; j < P.count; j++) { if (N.getZ(j) > .9 && P.getZ(j) > .15) U.setXY(j, P.getX(j) / 2.5 / b.w + .5, P.getY(j) / 2.5 / b.h + .5); else if (N.getZ(j) < -.9 && P.getZ(j) < -.15) U.setXY(j, .5 - P.getX(j) / 2.5 / b.w, P.getY(j) / 2.5 / b.h + .5); else U.setXY(j, -1, -1); } const h = new THREE.Group(); S.g.add(h); const m = S.add(q, '', 'cc = p;', { tex: 1, u: { uMap: { value: texOf(b.t) } } }, h); m.userData.i = i; h.m = m; this.ms.push(h); });
    if (gate) { // the wall
      const W = this.W = kit({ hot: '#FFF6EC', deep: '#F4E4D4', noRoom: 1, mirror: false }), ov = (rx, ry, p = 2.55, n = 72) => { const a = []; for (let i = 0; i < n; i++) { const t = -i / n * Math.PI * 2, u = Math.cos(t), v = Math.sin(t); a.push(new THREE.Vector2(Math.sign(u) * Math.pow(Math.abs(u), 2 / p) * rx, Math.sign(v) * Math.pow(Math.abs(v), 2 / p) * ry)); } return a; };
      const w = new THREE.Shape([[-40, -30], [40, -30], [40, 30], [-40, 30]].map((q) => new THREE.Vector2(...q))); w.holes.push(new THREE.Path(ov(1.0, 1.86))); const wg = new THREE.ShapeGeometry(w); const wm = new THREE.Mesh(wg, new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }', fragmentShader: 'varying vec2 v; float h( vec2 p ){ return fract( sin( dot( p, vec2( 12.99, 78.23 ) ) ) * 43758.5 ); } void main(){ float r = length( v / vec2( 7., 4.6 ) ); vec3 c = mix( vec3( 1.0000, 0.9216, 0.8388 ), vec3( 0.9047, 0.7758, 0.6584 ), smoothstep( .1, 1.5, r ) ); vec2 s = ( v - vec2( .42, -.55 ) ) / vec2( 2.5, 3.4 ); float q = pow( pow( abs( s.x ), 2.5 ) + pow( abs( s.y ), 2.5 ), .4 ); c *= mix( vec3( 1. ), vec3( .42, .38, .36 ), smoothstep( 1.18, .74, q ) ); gl_FragColor = vec4( pow( c, vec3( 1. / 2.2 ) ) + ( h( gl_FragCoord.xy ) - .5 ) * .02, 1. ); }' })); this.W.g.add(wm);
      const z = new THREE.Shape(ov(2.36, 3.26)); z.holes.push(new THREE.Path(ov(1.0, 1.86))); const zg = new THREE.ExtrudeGeometry(z, { depth: 1.5, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 5, curveSegments: 1 }); zg.computeVertexNormals(); this.zero = W.add(paint(zg, '#C41509', .95, 0), '', 'cc = p;'); W.U.uFogC.value.set(...C('#C8190B')); W.U.uHot.value.set(...C('#8A6A5C')); this.W.g.position.set(0, 3, 15); S.scene.add(this.W.g); }
  }
  size(w, h) { this.w = w; this.h = h; this.p.size(w, h); }
  warm() { return ready(this.S.scene, this.cam); }
  pace(dt) { this.p.pace(dt); }
  // z: 0..1 through the nought; rot: ring angle; rise: medals arriving
  draw(dt, z, rot, rise, mx, my, glow) {
    this.t += dt; const S = this.S, c = this.cam, n = 12, ph = this.w < 700, asp = this.w / this.h, R = ph ? 3.3 : 4.7; this.gl = this.gl.map((v, i) => lerp(v, glow[i], 1 - Math.pow(.06, dt))); const H = this.gl.map((v) => Math.pow(v / 255, 2.2)); S.U.uHot.value.set(lerp(.14, H[0], .5), lerp(.034, H[1], .42), lerp(1, H[2], .42)); S.U.uFogC.value.copy(S.U.uHot.value); S.U.uDeep.value.set(.012, .002, .16);
    const e = io3(cl(z)), z1 = ph ? 14.6 : 11.9; let cz = this.gate ? lerp(ph ? 43 : 31, z1, e) : z1; if (this.gate) { this.zero.visible = this.W.g.visible = cz > 14.2; this.W.g.rotation.y = (mx * .16 + Math.sin(this.t * .5) * .10) * (1 - e); this.W.g.rotation.x = my * .08 * (1 - e); }
    const y0 = 3 + (this.gate ? 0 : 0); c.fov = 38; c.aspect = asp; c.position.set(mx * .5 * e, lerp(y0, 3.75, ss(.6, 1, e)) - my * .25 * e, cz); c.lookAt(mx * .1, lerp(3, 2.72, ss(.6, 1, e)), 0); c.updateProjectionMatrix(); c.updateMatrixWorld();
    let b = 0, bz = -99; this.ms.forEach((h, i) => { const a = i / n * Math.PI * 2 + rot, u = ss(0, 1, cl(rise * 2.2 - i * .1)), zz = Math.cos(a) * R; h.position.set(Math.sin(a) * R * (ph ? 1 : 1.12), 2.95 + Math.sin(this.t * 1.1 + i * 1.7) * .09 - (1 - u) * 5, zz); const f = cl((zz / R + 1) / 2), hv = this.hov === i ? 1 : 0; h.hv = lerp(h.hv || 0, hv, .12); h.rotation.set(-my * .12 * f + h.hv * -my * .25, a * (1 - .28 * ss(.75, 1, f)) + mx * .22 * f + (1 - u) * 5 + h.hv * mx * .5 + Math.sin(this.t * .8 + i) * .05, 0); h.scale.setScalar((ph ? .80 : 1) * (1 + .16 * ss(.86, 1, f) + h.hv * .10)); if (zz > bz) { bz = zz; b = i; } });
    this.p.one(S.scene, c); return b;
  }
  pick(mx, my) { this.nd.set(mx, -my); this.ray.setFromCamera(this.nd, this.cam); const h = this.ray.intersectObjects(this.ms.map((q) => q.m), false).find((q) => q.object.userData.i != null); this.hov = h ? h.object.userData.i : -1; return this.hov; }
}

/* What people say: a solid three-sided block, one person on each side */
export class Prism {
  constructor(cv, art) {
    this.p = new Pane(cv); this.cam = new THREE.PerspectiveCamera(34, 1, .1, 60); this.t = 0; const S = this.S = kit({ hot: '#FFF6EC', deep: '#F4E4D4', sh: [0, 0, 3.4, 2.6], cy: 3.4 }); const w = 3.3, h = w * 880 / 720, ap = w / 2 / Math.tan(Math.PI / 3); this.b = new THREE.Group(); S.g.add(this.b); this.b.position.y = h / 2 + .55;
    const s = new THREE.Shape(), rr = .10, pts = []; for (let i = 0; i < 3; i++) { const a = Math.PI / 2 + i * Math.PI * 2 / 3, d = ap * 2 - rr * 1.2; const x = Math.cos(a) * d, y = Math.sin(a) * d; for (let j = -4; j <= 4; j++) { const q = a + j / 4 * Math.PI / 3; pts.push(new THREE.Vector2(x + Math.cos(q) * rr, y + Math.sin(q) * rr)); } } s.setFromPoints(pts); const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: .05, bevelThickness: .07, bevelSegments: 3 }); g.translate(0, 0, -h / 2); g.rotateX(-Math.PI / 2); S.add(paint(g, '#3A0A12', .95, .2), '', 'cc = p;', {}, this.b);
    for (let i = 0; i < 3; i++) { const p = new THREE.PlaneGeometry(w * .90, h * .955); p.translate(0, 0, ap + .115); p.rotateY(i * Math.PI * 2 / 3); S.add(paint(p, '#ffffff', .35, 0), '', 'cc = p;', { tex: 1, u: { uMap: { value: texOf(art.f[i]) } } }, this.b); }
    const q = []; for (let i = 0; i < 40; i++) q.push(i * 2.4, i / 40, (i * .618) % 1, (i * .37) % 1); const cg = new THREE.InstancedBufferGeometry(), bx = paint(new THREE.BoxGeometry(1, 1, 1), '#2A0508', .8, 0); for (const k in bx.attributes) cg.setAttribute(k, bx.attributes[k]); cg.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(q), 4)); cg.instanceCount = 40;
    S.add(cg, 'attribute vec4 iA;', 'float u = fract( iA.y + uT * .03 * ( .5 + iA.z ) ), an = iA.x + uT * .2; p *= ( .07 + iA.w * .16 ) * smoothstep( 0., .1, u ) * smoothstep( 1., .9, u ); rx( p, uT + iA.x ); rx( n, uT + iA.x ); ry( p, iA.x ); ry( n, iA.x ); p += vec3( cos( an ) * ( 2.3 + iA.z * .7 ), u * 6.4, -.6 - abs( sin( an ) ) * ( 1.6 + iA.z ) ); c = iA.w < .4 ? vec3( 0.7835, 0.0097, 0.0030 ) : c;');
  }
  size(w, h) { this.w = w; this.h = h; this.p.size(w, h); }
  warm() { return ready(this.S.scene, this.cam); }
  pace(dt) { this.p.pace(dt); }
  draw(dt, rot, mx, my) { this.t += dt; const ph = this.w < 900, c = this.cam; this.b.rotation.y = rot + mx * .16; this.b.rotation.x = my * .06; this.b.position.y = 4.03 / 2 + .62 + Math.sin(this.t * .9) * .07; c.aspect = this.w / this.h; const d = ph ? 13.5 : 12.2; c.position.set(ph ? 0 : 0, 2.9 - my * .3, d); c.lookAt(0, 2.55, 0); c.fov = ph ? 50 : 34; c.updateProjectionMatrix(); c.projectionMatrix.elements[8] = ph ? 0 : .46; c.projectionMatrix.elements[9] = ph ? -.44 : 0; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); this.S.U.uT.value = this.t; this.p.one(this.S.scene, c); }
}
