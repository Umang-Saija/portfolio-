// The bug: a glossy little beetle with cartoon eyes and a procedural tripod gait. Local frame: forward +x, up +y, ~1 unit long.
import * as THREE from 'three';

const INK = new THREE.Color('#121218');
const SHELL = new THREE.Color('#e3172f');

function ellipsoid(rx, ry, rz, mat, seg = 40) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7));
  g.scale(rx, ry, rz);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

// Unit cylinder along +y from 0 to 1, re-aimed every frame between two joints.
const LIMB = new THREE.CylinderGeometry(1, 0.8, 1, 10, 1); LIMB.translate(0, 0.5, 0);
const UP = new THREE.Vector3(0, 1, 0);
function aim(mesh, a, b, r) {
  const d = new THREE.Vector3().subVectors(b, a); const len = d.length();
  mesh.position.copy(a);
  mesh.quaternion.setFromUnitVectors(UP, d.normalize());
  mesh.scale.set(r, len, r);
}

export class Bug {
  constructor() {
    this.root = new THREE.Group();       // placed in the world
    this.body = new THREE.Group();       // bob, tilt, flip
    this.root.add(this.body);

    const shellMat = new THREE.MeshPhysicalMaterial({ color: SHELL, roughness: 0.22, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, sheen: 0.3, sheenColor: new THREE.Color('#ff8a7a') });
    const inkMat = new THREE.MeshPhysicalMaterial({ color: INK, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 });
    const whiteMat = new THREE.MeshPhysicalMaterial({ color: '#f2f2ee', roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.12 });
    const pupilMat = new THREE.MeshPhysicalMaterial({ color: '#050507', roughness: 0.1, clearcoat: 1 });
    this.mats = { shellMat, inkMat };

    // shell (elytra), with a dark seam down the middle and a few spots
    const shell = ellipsoid(0.44, 0.27, 0.35, shellMat, 56);
    shell.position.set(-0.1, 0.29, 0);
    this.body.add(shell);
    const seamPts = [];
    for (let i = 0; i <= 24; i += 1) {
      const x = 0.24 - (i / 24) * 0.76;
      const k = Math.max(0, 1 - ((x + 0.1) / 0.44) ** 2);
      seamPts.push(new THREE.Vector3(x, 0.29 + 0.27 * Math.sqrt(k) + 0.003, 0));
    }
    const seam = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seamPts), 40, 0.011, 6), inkMat);
    this.body.add(seam);
    const spot = (x, z, r) => {
      const k = Math.max(0, 1 - ((x + 0.1) / 0.44) ** 2 - (z / 0.35) ** 2);
      const y = 0.29 + 0.27 * Math.sqrt(k);
      const s = ellipsoid(r, r * 0.35, r, inkMat, 20);
      s.position.set(x, y - r * 0.12, z);
      const n = new THREE.Vector3((x + 0.1) / 0.44 ** 2, (y - 0.29) / 0.27 ** 2, z / 0.35 ** 2).normalize();
      s.quaternion.setFromUnitVectors(UP, n);
      this.body.add(s);
    };
    spot(0.02, 0.17, 0.065); spot(0.02, -0.17, 0.065); spot(-0.26, 0.15, 0.07); spot(-0.26, -0.15, 0.07); spot(-0.12, 0.27, 0.045); spot(-0.12, -0.27, 0.045);

    // thorax with two pale cheek marks
    const thorax = ellipsoid(0.17, 0.18, 0.27, inkMat, 36);
    thorax.position.set(0.31, 0.25, 0);
    this.body.add(thorax);
    for (const z of [-0.15, 0.15]) {
      const c = ellipsoid(0.07, 0.03, 0.06, whiteMat, 16);
      c.position.set(0.37, 0.36, z); c.rotation.z = -0.5;
      this.body.add(c);
    }

    // head + eyes + antennae; the head group can turn to look
    this.head = new THREE.Group();
    this.head.position.set(0.45, 0.22, 0);
    this.body.add(this.head);
    const head = ellipsoid(0.14, 0.13, 0.17, inkMat, 32);
    head.position.set(0.05, 0, 0);
    this.head.add(head);
    this.pupils = [];
    for (const z of [-0.085, 0.085]) {
      const eye = ellipsoid(0.075, 0.085, 0.07, whiteMat, 24);
      eye.position.set(0.13, 0.07, z);
      this.head.add(eye);
      const p = ellipsoid(0.034, 0.042, 0.034, pupilMat, 16);
      p.userData.eye = eye;
      this.head.add(p);
      const glint = ellipsoid(0.011, 0.011, 0.011, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 8);
      p.add(glint); glint.position.set(0.02, 0.02, 0.012);
      this.pupils.push(p);
    }
    this.antennae = [];
    for (const s of [-1, 1]) {
      const a = new THREE.Group();
      a.position.set(0.15, 0.12, s * 0.06);
      const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.1, 0.12, s * 0.05), new THREE.Vector3(0.22, 0.2, s * 0.12), new THREE.Vector3(0.34, 0.22, s * 0.2)];
      a.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.011, 6), inkMat));
      const tip = ellipsoid(0.028, 0.028, 0.028, inkMat, 10); tip.position.copy(pts[3]); a.add(tip);
      this.head.add(a);
      this.antennae.push(a);
    }
    this.look = new THREE.Vector3(1, 0, 0);   // where the pupils point, in body space

    // legs: hip on the body, foot on the ground; knee solved each frame
    this.legs = [];
    const hips = [[0.3, 0.15], [0.1, 0.17], [-0.1, 0.16]];
    const feet = [[0.56, 0.44], [0.08, 0.5], [-0.38, 0.44]];
    for (let i = 0; i < 3; i += 1) for (const s of [1, -1]) {
      const femur = new THREE.Mesh(LIMB, inkMat); const tibia = new THREE.Mesh(LIMB, inkMat);
      femur.castShadow = tibia.castShadow = true;
      const foot = ellipsoid(0.03, 0.022, 0.03, inkMat, 10);
      this.root.add(femur, tibia, foot);
      const tripod = (i + (s > 0 ? 0 : 1)) % 2;        // L1,R2,L3 vs R1,L2,R3
      this.legs.push({ hip: new THREE.Vector3(hips[i][0], 0.17, s * hips[i][1]), rest: new THREE.Vector3(feet[i][0], 0, s * feet[i][1]), s, i, tripod, femur, tibia, foot });
    }
  }

  /**
   * Pose the bug. st: { pos:Vector3 (ground point), yaw, phase (strides walked), speed, flip (0..1 on its back), wiggle (0..1),
   * tuck (0..1 legs folded), lookAt: Vector3 world point or null, headYaw, bob, squash, t }
   */
  pose(st) {
    const { pos, yaw = 0, phase = 0, flip = 0, wiggle = 0, tuck = 0, t = 0, squash = 0, hop = 0, pitch = 0 } = st;
    this.root.position.copy(pos);
    this.root.rotation.set(0, yaw, 0);
    const moving = Math.min(1, (st.speed || 0) / 0.6);
    const bob = Math.abs(Math.sin(phase * Math.PI * 2)) * 0.018 * moving;
    this.body.position.set(0, bob + hop, 0);
    // flip onto its back: roll around the forward axis, lifted so the shell rests on the ground
    this.body.rotation.set(Math.PI * flip, 0, pitch + Math.sin(phase * Math.PI * 4) * 0.025 * moving);
    if (flip > 0) this.body.position.y += Math.sin(Math.PI * flip) * 0.5 + flip * 0.56;
    this.body.scale.set(1 + squash * 0.12, 1 - squash * 0.2, 1 + squash * 0.12);

    // head turn and antennae twitch
    this.head.rotation.set(0, st.headYaw || 0, Math.sin(t * 7.3) * 0.03);
    this.antennae.forEach((a, k) => { a.rotation.set(Math.sin(t * 9 + k * 2) * 0.12 * (0.4 + moving), Math.sin(t * 5.2 + k) * 0.1, Math.sin(t * 6.1 + k * 1.3) * 0.15); });

    // pupils follow a target point
    this.root.updateMatrixWorld(true);
    let dir = new THREE.Vector3(1, -0.1, 0);
    if (st.lookAt) {
      const inv = new THREE.Matrix4().copy(this.head.matrixWorld).invert();
      dir = st.lookAt.clone().applyMatrix4(inv).normalize();
    }
    for (const p of this.pupils) {
      const e = p.userData.eye.position;
      const d = dir.clone(); d.x = Math.max(d.x, 0.25); d.normalize();
      p.position.set(e.x + d.x * 0.055, e.y + d.y * 0.06, e.z + d.z * 0.05);
    }

    // legs
    const stride = 0.34;
    const hipW = new THREE.Vector3(); const footW = new THREE.Vector3(); const knee = new THREE.Vector3();
    for (const L of this.legs) {
      let p = (phase + L.tripod * 0.5) % 1; if (p < 0) p += 1;
      let off = 0; let lift = 0;
      if (wiggle > 0) {                   // flailing: fast cycles in the air
        p = (t * 3.2 + L.tripod * 0.5 + L.i * 0.13) % 1;
      }
      if (p < 0.5) off = stride * 0.5 * (0.5 - p * 2) * 0.5 * 2; else { const q = (p - 0.5) * 2; off = stride * 0.5 * (-0.5 + q); lift = Math.sin(q * Math.PI) * 0.11; }
      off *= Math.max(moving, wiggle);
      lift *= Math.max(moving, wiggle);
      const foot = L.rest.clone();
      foot.x += off; foot.y += lift;
      // tucked legs fold under the body
      foot.lerp(new THREE.Vector3(L.hip.x * 0.9, 0.06, L.s * 0.2), tuck);
      if (flip > 0) { foot.y = lerp1(foot.y, 0.62 + lift * 1.4 + Math.sin(t * 20 + L.i) * 0.04 * wiggle, flip); foot.z *= 1 + flip * 0.15; }
      hipW.copy(L.hip).applyMatrix4(this.body.matrix);
      // feet live in root space; when flipped they follow the body upwards
      footW.copy(foot);
      const mid = hipW.clone().lerp(footW, 0.42);
      knee.copy(mid); knee.y += (0.15 - tuck * 0.08) * (flip > 0.5 ? -0.4 : 1); knee.z += L.s * (0.07 + tuck * 0.02);
      aim(L.femur, hipW, knee, 0.028);
      aim(L.tibia, knee, footW, 0.021);
      L.foot.position.copy(footW);
    }
  }
}
const lerp1 = (a, b, p) => a + (b - a) * p;
