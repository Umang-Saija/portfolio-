// Pre-fractured glass. A mesh is cut into Voronoi patches (shards) once; the shatter and its rewind run in the vertex
// shader from a single uniform (sim time), so thousands of pieces cost one draw call. The patch borders double as the crack
// lines: red while it is breaking, gold once it has been put back together (kintsugi).
import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng } from './kit.js';

/**
 * @param {THREE.BufferGeometry[]} parts  geometries to merge and break (object space)
 * @param {object} o  { shards, seed, impact: Vector3, spread, speed, spin, gravity }
 */
export function fracture(parts, material, { shards = 70, seed = 1, impact = new THREE.Vector3(), speed = 2.2, spin = 5, gravity = -1.2, outward = 1 } = {}) {
  const geo = mergeGeometries(parts.map((g) => { const n = g.index ? g.toNonIndexed() : g.clone(); if (!n.attributes.normal) n.computeVertexNormals(); for (const k of Object.keys(n.attributes)) if (k !== 'position' && k !== 'normal') n.deleteAttribute(k); return n; }), false);
  const pos = geo.attributes.position; const tri = pos.count / 3;
  const r = rng(seed);
  // seeds: random triangle centroids
  const cent = new Float32Array(tri * 3);
  for (let i = 0; i < tri; i += 1) for (let k = 0; k < 3; k += 1) cent[i * 3 + k] = (pos.getComponent(i * 3, k) + pos.getComponent(i * 3 + 1, k) + pos.getComponent(i * 3 + 2, k)) / 3;
  const seeds = [];
  for (let s = 0; s < shards; s += 1) { const i = Math.floor(r() * tri); seeds.push([cent[i * 3], cent[i * 3 + 1], cent[i * 3 + 2]]); }
  const owner = new Int32Array(tri);
  for (let i = 0; i < tri; i += 1) {
    let best = 0; let bd = Infinity;
    for (let s = 0; s < shards; s += 1) { const dx = cent[i * 3] - seeds[s][0]; const dy = cent[i * 3 + 1] - seeds[s][1]; const dz = cent[i * 3 + 2] - seeds[s][2]; const d = dx * dx + dy * dy + dz * dz; if (d < bd) { bd = d; best = s; } }
    owner[i] = best;
  }
  // per-shard centre and motion
  const sc = Array.from({ length: shards }, () => [0, 0, 0, 0]);
  for (let i = 0; i < tri; i += 1) { const s = sc[owner[i]]; s[0] += cent[i * 3]; s[1] += cent[i * 3 + 1]; s[2] += cent[i * 3 + 2]; s[3] += 1; }
  const motion = sc.map((s) => {
    const c = new THREE.Vector3(s[0], s[1], s[2]).divideScalar(Math.max(1, s[3]));
    const dir = c.clone().sub(impact).normalize().multiplyScalar(outward).add(new THREE.Vector3(r() - 0.5, r() - 0.3, r() - 0.5).multiplyScalar(0.9)).normalize();
    const axis = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
    const dist = c.distanceTo(impact);
    return { c, dir, axis, v: speed * (0.6 + r() * 0.8) * (1.2 - Math.min(1, dist * 0.4) * 0.5), spin: spin * (0.4 + r()), delay: dist * 0.06 };
  });
  const aC = new Float32Array(pos.count * 3); const aD = new Float32Array(pos.count * 4); const aA = new Float32Array(pos.count * 4);
  for (let v = 0; v < pos.count; v += 1) {
    const m = motion[owner[Math.floor(v / 3)]];
    aC.set([m.c.x, m.c.y, m.c.z], v * 3); aD.set([m.dir.x, m.dir.y, m.dir.z, m.v], v * 4); aA.set([m.axis.x, m.axis.y, m.axis.z, m.spin], v * 4);
  }
  geo.setAttribute('sCenter', new THREE.BufferAttribute(aC, 3));
  geo.setAttribute('sDir', new THREE.BufferAttribute(aD, 4));
  geo.setAttribute('sAxis', new THREE.BufferAttribute(aA, 4));
  const delay = new Float32Array(pos.count); for (let v = 0; v < pos.count; v += 1) delay[v] = motion[owner[Math.floor(v / 3)]].delay;
  geo.setAttribute('sDelay', new THREE.BufferAttribute(delay, 1));

  const uni = { uT: { value: 0 }, uG: { value: gravity } };
  const mat = material.clone();
  mat.side = THREE.DoubleSide;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uni);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
attribute vec3 sCenter; attribute vec4 sDir; attribute vec4 sAxis; attribute float sDelay; uniform float uT; uniform float uG;
vec3 rotAx(vec3 p, vec3 a, float ang) { float c = cos(ang), s = sin(ang); return p * c + cross(a, p) * s + a * dot(a, p) * (1.0 - c); }`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
float st = max(0.0, uT - sDelay);
float ang = sAxis.w * st;
objectNormal = rotAx(objectNormal, sAxis.xyz, ang);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
transformed = sCenter + rotAx(position - sCenter, sAxis.xyz, ang) + sDir.xyz * sDir.w * st + vec3(0.0, uG * st * st, 0.0);`);
  };
  mat.customProgramCacheKey = () => `fracture-${material.uuid}`;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;

  // crack lines: edges whose two triangles belong to different shards
  const key = (i) => `${Math.round(pos.getX(i) * 1e4)},${Math.round(pos.getY(i) * 1e4)},${Math.round(pos.getZ(i) * 1e4)}`;
  const edges = new Map();
  for (let i = 0; i < tri; i += 1) for (let e = 0; e < 3; e += 1) {
    const a = i * 3 + e; const b = i * 3 + ((e + 1) % 3);
    const ka = key(a); const kb = key(b); const k = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
    const hit = edges.get(k);
    if (hit) hit.o2 = owner[i]; else edges.set(k, { a, b, o1: owner[i], o2: -1 });
  }
  const segs = []; const dists = [];
  const n = geo.attributes.normal;
  for (const e of edges.values()) {
    if (e.o2 === -1 || e.o1 === e.o2) continue;
    const pa = new THREE.Vector3().fromBufferAttribute(pos, e.a).addScaledVector(new THREE.Vector3().fromBufferAttribute(n, e.a), 0.004);
    const pb = new THREE.Vector3().fromBufferAttribute(pos, e.b).addScaledVector(new THREE.Vector3().fromBufferAttribute(n, e.b), 0.004);
    segs.push(pa.x, pa.y, pa.z, pb.x, pb.y, pb.z);
    dists.push(pa.clone().add(pb).multiplyScalar(0.5).distanceTo(impact));
  }
  const lg = new LineSegmentsGeometry(); lg.setPositions(segs);
  const colors = new Float32Array(segs.length);
  lg.setColors(colors);
  const lm = new LineMaterial({ color: 0xffffff, linewidth: 2.2, vertexColors: true, worldUnits: false, transparent: false, depthWrite: true });
  const lines = new LineSegments2(lg, lm);
  lines.frustumCulled = false;
  const maxD = Math.max(...dists);

  /** sim time of the shatter (0 = whole). */
  function setT(t) { uni.uT.value = Math.max(0, t); lines.visible = t <= 0.0001; }
  /** crack reveal: `front` in object units from the impact; colour as linear RGB (may exceed 1 for glow). */
  function setCracks(front, rgb, width = 2.2) {
    const c = lg.attributes.instanceColorStart; // interleaved start/end colours
    const arr = c.data.array;
    for (let i = 0; i < dists.length; i += 1) {
      const on = dists[i] < front ? Math.min(1, (front - dists[i]) * 6) : 0;
      for (let k = 0; k < 2; k += 1) { arr[i * 6 + k * 3] = rgb[0] * on; arr[i * 6 + k * 3 + 1] = rgb[1] * on; arr[i * 6 + k * 3 + 2] = rgb[2] * on; }
    }
    c.data.needsUpdate = true;
    lm.linewidth = width;
  }
  return { mesh, lines, setT, setCracks, maxD, material: mat, resolution: (w, h) => lm.resolution.set(w, h) };
}
