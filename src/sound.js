// The score of the film. Four layers of one piece of music run side by side, in time with each other; where the film is
// decides which of them are heard. The rest are single sounds, set off when the film passes their place.
const LOOP = 22.857142857, LAYERS = ['pad', 'pulse', 'piano', 'drums'], ONES = ['open', 'name', 'bloom', 'hit0', 'hit1', 'hit2', 'shut', 'final'], up = (a, b, v) => Math.min(1, Math.max(0, (v - a) / (b - a)));
export class Score {
  constructor({ dir = '/premiere/sound/', layers = LAYERS, ones = ONES, loops = { projector: 4 }, loop = LOOP } = {}) { Object.assign(this, { dir, layers, ones, loops, loop }); this.on = false; this.raw = {}; this.buf = {}; this.lay = {}; this.done = {}; this.live = new Set(); this.rate = 1; }
  fetch() { if (this.got) return this.got; const get = async (n) => { for (let i = 0; i < 2; i++) { try { const r = await fetch(`${this.dir}${n}.mp3`); if (r.ok) { this.raw[n] = await r.arrayBuffer(); return; } } catch (e) {} } }; this.all = [...this.ones.slice(0, 2), ...this.layers, ...Object.keys(this.loops), ...this.ones.slice(2)]; this.got = Promise.all(this.all.map(get)); return this.got; }
  toggle() { this.on = !this.on; if (this.on) this.start(); else if (this.x) { this.out.gain.setTargetAtTime(0, this.x.currentTime, .12); clearTimeout(this.off); this.off = setTimeout(() => { if (!this.on) this.x.suspend(); }, 700); } }
  async start() {
    clearTimeout(this.off); const A = window.AudioContext || window.webkitAudioContext; if (!A) { this.on = false; return; }
    if (!this.x) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} // so an iPhone plays it with the ring switch off
      const x = this.x = new A(), c = x.createDynamicsCompressor(); c.threshold.value = -10; c.ratio.value = 5; c.attack.value = .004; c.release.value = .22; this.out = x.createGain(); this.out.gain.value = 0; this.room = x.createBiquadFilter(); this.room.type = 'lowpass'; this.room.frequency.value = 19000; this.room.connect(c); c.connect(this.out); this.out.connect(x.destination);
      this.hid = () => { if (document.hidden) x.suspend(); else if (this.on) x.resume(); }; document.addEventListener('visibilitychange', this.hid);
    }
    const x = this.x; x.resume(); this.out.gain.cancelScheduledValues(x.currentTime); this.out.gain.setTargetAtTime(.95, x.currentTime, .25); await this.fetch(); const dec = (n) => (this.buf[n] || !this.raw[n] ? null : new Promise((ok) => { x.decodeAudioData(this.raw[n], (b) => { this.buf[n] = b; delete this.raw[n]; ok(); }, () => ok()); })); await Promise.all(this.all.map(dec)); if (this.lay[this.layers[0]] || this.dead) return;
    const t0 = x.currentTime + .06; for (const n of [...this.layers, ...Object.keys(this.loops)]) { const b = this.buf[n]; if (!b) continue; const s = x.createBufferSource(), g = x.createGain(); s.buffer = b; s.loop = true; s.loopStart = .12; s.loopEnd = .12 + (this.loops[n] || this.loop); g.gain.value = 0; s.connect(g); g.connect(this.room); s.start(t0, .2); this.lay[n] = { s, g, v: 0 }; } this.rate = 1;
  }
  hit(n, v = 1, at = 0) { const b = this.buf[n]; if (!b || !this.on || !this.lay[this.layers[0]]) return; const x = this.x, s = x.createBufferSource(), g = x.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); g.connect(this.room); s.start(x.currentTime + at); this.live.add(s); s.onended = () => this.live.delete(s); }
  again() { this.done = {}; }
  mix(n, v, t = .5) { const l = this.lay[n]; if (l && Math.abs(l.v - v) > .004) { l.v = v; l.g.gain.setTargetAtTime(v, this.x.currentTime, t); } }
  /** Stopping slows the sound down like a reel that loses its motor. */
  motor(run) {
    const x = this.x, T = x.currentTime;
    if (run !== this.ran) { this.ran = run; for (const k in this.lay) { const r = this.lay[k].s.playbackRate; r.cancelScheduledValues(T); r.setValueAtTime(r.value, T); r.linearRampToValueAtTime(run ? 1 : .32, T + (run ? .45 : .8)); } this.live.forEach((s) => { try { s.playbackRate.linearRampToValueAtTime(run ? 1 : .32, T + .7); } catch (e) {} }); this.room.frequency.cancelScheduledValues(T); this.room.frequency.setTargetAtTime(run ? 19000 : 240, T, run ? .16 : .22); this.out.gain.cancelScheduledValues(T); this.out.gain.setTargetAtTime(run ? .95 : 0, T + (run ? 0 : .35), run ? .18 : .25); }
  }
  /** Called with every picture of the film. run: false when it has been stopped. */
  follow({ p, P, open, opening, run, works }) {
    // the marks are passed whether or not there is sound, so turning it on late does not set off what is over
    const mark = (n, is, f) => { if (is && !this.done[n]) { this.done[n] = 1; f && f(); } else if (!is && this.done[n]) this.done[n] = 0; }, q = this.p0 ?? p, near = Math.abs(p - q) < .12; this.p0 = p;
    mark('open', opening, () => this.hit('open', .8)); mark('name', open > .42, () => p < .4 && this.hit('name', .85)); mark('bloom', p > P.site - .39, () => near && this.hit('bloom', .8)); for (let i = 0; i < works; i++) mark(`h${i}`, p > P.show + i * .95 - .06, () => near && this.hit(`hit${i}`, .7)); mark('shut', p > P.end + .03, () => near && this.hit('shut', .8)); mark('final', p > P.end + .42, () => near && this.hit('final', .9));
    if (!this.on || !this.lay.pad) return;
    this.motor(run);
    const show = up(P.show - .16, P.show - .02, p), end = up(P.end + .30, P.end + .42, p), site = up(P.site - .1, P.site + .35, p), hall = up(P.pull - .1, P.seat - .1, p), alive = opening ? 1 : 0; const k = 1 - end;
    this.mix('pad', (.34 + .26 * alive * Math.min(1, open * 2) - .22 * show) * k, end ? .12 : .7); this.mix('pulse', .52 * hall * (1 - site) * k, .6); this.mix('piano', .78 * site * (1 - show) * k, .5); this.mix('drums', works ? .74 * show * k : 0, end || show < 1 ? .14 : .3); this.mix('projector', (.30 * hall - .16 * site) * k, .4);
  }
  end() { this.dead = true; if (this.x) { document.removeEventListener('visibilitychange', this.hid); this.x.close().catch(() => {}); } }
}
