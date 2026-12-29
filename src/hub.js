// One graphics engine per page. Every 3D section draws on it and copies the result, so nothing goes blank when a page holds many of them.
import * as THREE from 'three';
let R = null, C = null, use = 0, lost = false;
export const engine = () => {
  if (R) return R; C = document.createElement('canvas'); C.width = C.height = 64; R = new THREE.WebGLRenderer({ canvas: C, antialias: true, powerPreference: 'high-performance', stencil: false }); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping; R.autoClear = false; R.info.autoReset = false; R.setPixelRatio(1);
  C.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; }); C.addEventListener('webglcontextrestored', () => { lost = false; }); return R;
};
export const works = () => { try { return !!engine(); } catch (e) { R = null; return false; } };
export const hold = () => { use++; return () => { if (--use <= 0 && R) { R.dispose(); R.forceContextLoss?.(); R = null; C = null; use = 0; lost = false; } }; };
export const ready = async (scene, cam) => { const r = engine(); try { await Promise.race([r.compileAsync(scene, cam), new Promise((y) => setTimeout(y, 2500))]); } catch (e) { r.compile(scene, cam); } };
export class Pane {
  constructor(cv, cap = 1.5) { this.cv = cv; this.x = cv.getContext('2d', { alpha: false }); this.cap = cap; this.q = 1; this.slow = 0; this.w = this.h = 0; engine(); }
  size(w, h) { w = Math.max(1, w); h = Math.max(1, h); this.w = w; this.h = h; const d = this.d = Math.min(devicePixelRatio || 1, this.cap, Math.sqrt(2.9e6 / (w * h))) * this.q, W = Math.round(w * d), H = Math.round(h * d); this.W = W; this.H = H; }
  begin() { const r = engine(); if (C.width < this.W || C.height < this.H) r.setSize(Math.max(C.width, this.W), Math.max(C.height, this.H), false); r.info.reset(); r.setViewport(0, 0, this.W, this.H); r.setScissorTest(true); r.setScissor(0, 0, this.W, this.H); return r; }
  // box in page pixels from the top left
  clip(b) { const d = this.d; engine().setScissor(Math.round(b[0] * d), Math.round((this.h - b[1] - b[3]) * d), Math.ceil(b[2] * d), Math.ceil(b[3] * d)); }
  end() { if (lost) return; if (this.cv.width !== this.W || this.cv.height !== this.H) { this.cv.width = this.W; this.cv.height = this.H; } this.x.drawImage(C, 0, C.height - this.H, this.W, this.H, 0, 0, this.W, this.H); }
  one(scene, cam) { const r = this.begin(); r.clear(); r.render(scene, cam); this.end(); }
  // drop detail only when the machine is really struggling, and bring it back when it recovers
  pace(dt) { if (window.__hq) return; this.seen = (this.seen || 0) + 1; if (this.seen < 90 || dt > .058) return; if (dt > .026) { this.slow++; this.good = 0; } else { this.slow = Math.max(0, this.slow - .6); this.good = dt < .0185 ? (this.good || 0) + 1 : 0; } if (this.slow > 60 && this.q > .74) { this.slow = 0; this.good = -900; this.q = Math.max(.74, this.q * .88); this.size(this.w, this.h); return 1; } if (this.good > 420 && this.q < 1) { this.good = 0; this.q = Math.min(1, this.q * 1.1); this.size(this.w, this.h); return 1; } }
}
