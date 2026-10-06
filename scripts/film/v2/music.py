"""Score and sound design for "THE TEST RUN", mixed under the voice.

usage: python music.py <work-dir>   (reads voice.wav, timing.json, events.json; writes music.wav and mix.wav)

Everything is synthesised here (no samples, nothing to license). A minor, 104 BPM, i-VI-III-VII. The arrangement
follows the scenes in timing.json; sound effects land on the cues exported from the film page (events.json).
"""

import json
import sys

import numpy as np
import soundfile as sf

SR = 48000
BPM = 104
BEAT = 60 / BPM
BAR = 4 * BEAT
rng = np.random.default_rng(104)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def tt(n):
    return np.arange(n) / SR


def band_noise(n, lo, hi):
    spec = np.fft.rfft(rng.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spec[(f < lo) | (f > hi)] = 0
    x = np.fft.irfft(spec, n)
    return x / (np.max(np.abs(x)) + 1e-9)


def env(n, a, d):
    t = tt(n)
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(d, 1e-4))


# ---------------------------------------------------------------- instruments
def kick():
    n = int(0.42 * SR); t = tt(n)
    f = 44 + 110 * np.exp(-t * 32)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7.5) + 0.25 * band_noise(n, 2000, 6000) * np.exp(-t * 90)


def hat(open_=False):
    n = int((0.18 if open_ else 0.05) * SR)
    return band_noise(n, 7000, 15000) * env(n, 0.001, 0.06 if open_ else 0.014)


def clap():
    n = int(0.25 * SR); t = tt(n)
    e = sum(np.exp(-np.maximum(t - k * 0.011, 0) * 60) * (t >= k * 0.011) for k in range(3)) + 0.6 * np.exp(-t * 18)
    return band_noise(n, 900, 5000) * e / 2


def bass_note(m, dur):
    n = int(dur * SR); t = tt(n); f = hz(m)
    x = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.4 for k in range(1, 7))
    return x * env(n, 0.006, dur * 0.6) * 0.6


def pluck(m, dur=0.32):
    n = int(dur * SR); t = tt(n); f = hz(m)
    x = sum(((-1) ** ((k - 1) // 2)) * np.sin(2 * np.pi * f * k * t) / k ** 2 for k in (1, 3, 5, 7))
    return x * env(n, 0.003, 0.09)


def pad(notes, dur):
    n = int(dur * SR); t = tt(n)
    x = np.zeros(n)
    for j, m in enumerate(notes):
        for det in (-0.004, 0, 0.004):
            x += np.sin(2 * np.pi * hz(m) * (1 + det) * t + rng.uniform(0, 6.28)) * (0.5 if j == 0 else 0.3)
    a = np.minimum(1, t / 0.9) * np.clip((dur - t) / 1.2, 0, 1)
    return x * a / len(notes)


def riser(dur):
    n = int(dur * SR); t = tt(n)
    x = band_noise(n, 1500, 9000) * (t / dur) ** 2.2
    tone = np.sin(2 * np.pi * np.cumsum(200 + 1600 * (t / dur) ** 2) / SR) * 0.35 * (t / dur) ** 2
    return x * 0.7 + tone


def impact(big=False):
    n = int((2.2 if big else 1.0) * SR); t = tt(n)
    boom = np.sin(2 * np.pi * np.cumsum(32 + 60 * np.exp(-t * 6)) / SR) * np.exp(-t * (2.2 if big else 4.5))
    return boom + 0.5 * band_noise(n, 200, 6000) * np.exp(-t * (6 if big else 12))


# ---------------------------------------------------------------- sound effects
def sfx(kind):
    if kind == "tick":
        n = int(0.05 * SR); t = tt(n)
        return (np.sin(2 * np.pi * 2100 * t) + 0.5 * np.sin(2 * np.pi * 3400 * t)) * np.exp(-t * 110) * 0.5
    if kind == "digit":
        n = int(0.07 * SR); t = tt(n)
        return (np.sin(2 * np.pi * 950 * t) + band_noise(n, 2500, 6000) * 0.4) * np.exp(-t * 70) * 0.6
    if kind == "lock":
        out = np.zeros(int(0.5 * SR))
        for k, m in enumerate((88, 93)):
            n = int(0.35 * SR); t = tt(n)
            a = int(k * 0.08 * SR); out[a:a + n] += np.sin(2 * np.pi * hz(m) * t) * np.exp(-t * 9) * 0.45
        return out
    if kind == "zap":
        n = int(0.32 * SR); t = tt(n)
        f = 180 + 1700 * np.exp(-t * 18)
        sq = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR))
        return (0.45 * sq + band_noise(n, 3000, 12000) * 0.6) * np.exp(-t * 11) * 0.55
    if kind == "whoosh":
        n = int(0.8 * SR); t = np.linspace(0, 1, n)
        return band_noise(n, 400, 5000) * np.sin(np.pi * t) ** 3 * 0.55
    if kind == "beam":
        n = int(1.3 * SR); t = tt(n)
        return np.sin(2 * np.pi * np.cumsum(300 + 900 * t / 1.3) / SR) * np.sin(np.pi * t / 1.3) * 0.22
    if kind == "laser":
        n = int(3.6 * SR); t = tt(n)
        hum = np.sin(2 * np.pi * 110 * t) * 0.5 + np.sin(2 * np.pi * 220.7 * t) * 0.3 + band_noise(n, 2000, 4000) * 0.15
        return hum * np.minimum(1, t / 0.4) * np.clip((3.6 - t) / 0.6, 0, 1) * 0.25
    if kind == "type":
        out = np.zeros(int(1.1 * SR)); r = np.random.default_rng(5)
        for k in range(30):
            n = int(0.02 * SR); a = int((k * 0.034 + r.uniform(0, 0.01)) * SR)
            out[a:a + n] += band_noise(n, 2500, 9000) * np.exp(-tt(n) * 260) * r.uniform(0.4, 0.8)
        return out * 0.6
    if kind == "hit":
        return impact(False) * 0.8
    if kind == "cut":
        return impact(False) * 0.45
    if kind == "impact":
        return impact(True)
    return np.zeros(1)


# ---------------------------------------------------------------- arrangement
def main():
    out = sys.argv[1]
    timing = json.load(open(f"{out}/timing.json"))
    events = json.load(open(f"{out}/events.json"))
    voice, vsr = sf.read(f"{out}/voice.wav", dtype="float32")
    assert vsr == SR
    total = timing["total"]
    n = int(total * SR) + 1
    music = np.zeros((n, 2))
    fxbus = np.zeros((n, 2))

    def put(buf, x, start, gain=1.0, pan=0.0):
        a = int(round(start * SR))
        if a >= n or start < 0:
            return
        x = x[: n - a]
        buf[a:a + len(x), 0] += x * gain * np.cos((pan + 1) * np.pi / 4)
        buf[a:a + len(x), 1] += x * gain * np.sin((pan + 1) * np.pi / 4)

    scene_in = {}
    for l in timing["lines"]:
        scene_in.setdefault(l["scene"], l["start"] - 0.5 if scene_in else 0.0)
    order = ["boot", "store", "journey", "zero", "creds", "report"]
    win = {s: (scene_in[s], scene_in[order[i + 1]] if i + 1 < len(order) else total) for i, s in enumerate(order)}
    cta = timing["lines"][-1]["start"] - 0.12
    last_end = timing["lines"][-1]["end"]

    def section(t):
        for s, (a, b) in win.items():
            if a <= t < b:
                return s
        return "report"

    chords = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]]   # Am F C G
    roots = [45, 41, 48, 43]

    # Pads across the whole film, one chord per bar.
    t, k = 0.0, 0
    while t < total:
        put(music, pad(chords[k % 4], BAR + 1.3), t, 0.16)
        t += BAR; k += 1

    # Beat grid from the start of the store scene.
    beat_start = win["store"][0]
    steps = int((total - beat_start) / (BEAT / 4))
    for s in range(steps):
        st = beat_start + s * BEAT / 4
        sec = section(st)
        if st > cta + 0.6 or sec == "boot":
            continue
        bar_i = int((st - beat_start) / BAR)
        q = s % 16
        drums = sec in ("store", "journey", "creds")
        if drums and q % 4 == 0:
            put(music, kick(), st, 0.55)
        if drums and q in (4, 12):
            put(music, clap(), st, 0.22, 0.1)
        if drums and q % 2 == 0:
            put(music, hat(q % 4 == 2), st, 0.10 if q % 4 else 0.06, 0.35)
        if sec != "report" and q % 2 == 0:                                # driving eighth-note bass
            put(music, bass_note(roots[bar_i % 4] - 12 + (12 if q % 4 == 2 else 0), BEAT / 2), st, 0.26)
        if sec in ("store", "journey", "creds"):                          # sixteenth arpeggio
            ch = chords[bar_i % 4]
            put(music, pluck(ch[(q * 3) % 4] + 12 + (12 if q % 8 >= 4 else 0)), st, 0.07, -0.4 if q % 2 else 0.4)

    # Boot: drone + riser into the name reveal; report: risers into the final impact.
    put(music, pad([33, 45, 52], win["boot"][1] + 1.5), 0.0, 0.18)
    put(music, riser(1.1), max(0, timing["lines"][0]["start"] - 1.3), 0.16)
    for s in ("store", "journey", "zero", "creds", "report"):
        put(music, riser(0.9), win[s][0] - 0.9, 0.10)
    put(music, riser(1.5), cta - 1.5, 0.14)
    put(music, pad([57, 64, 69, 72, 76], total - last_end + 0.5), last_end, 0.26)   # bright final A chord after the words

    for e in events:
        kind = e["type"]
        if kind == "impact":   # the boom lands right after "Let's talk." so it never covers the words
            e = dict(e, t=last_end + 0.02)
        gain = {"tick": 0.20, "digit": 0.24, "lock": 0.30, "zap": 0.28, "whoosh": 0.22, "beam": 0.30, "laser": 0.30,
                "type": 0.30, "hit": 0.55, "cut": 0.42, "impact": 0.75}.get(kind, 0.2)
        put(fxbus, sfx(kind), e["t"], gain, rng.uniform(-0.3, 0.3) if kind in ("tick", "zap") else 0.0)

    # Duck music and effects under the voice (fast attack, slow release).
    w = int(0.05 * SR)
    v = np.pad(voice.astype(np.float64), (0, max(0, n - len(voice))))[:n]
    rms = np.sqrt(np.convolve(v ** 2, np.ones(w) / w, mode="same"))
    target = np.clip(rms / 0.045, 0, 1)
    duck = np.empty_like(target); g = 0.0
    att, rel = np.exp(-1 / (0.03 * SR)), np.exp(-1 / (0.4 * SR))
    for i, x in enumerate(target):
        g = att * g + (1 - att) * x if x > g else rel * g + (1 - rel) * x
        duck[i] = g
    music *= (1 - 0.55 * duck)[:, None]
    fxbus *= (1 - 0.3 * duck)[:, None]

    fade = np.minimum(1, np.arange(n) / SR / 0.3) * np.clip((total - np.arange(n) / SR) / 1.8, 0, 1)
    bed = (music + fxbus) * fade[:, None]
    mix = bed * 0.62 + np.stack([v, v], axis=1)
    mix *= 0.95 / max(1e-9, np.max(np.abs(mix)))
    sf.write(f"{out}/music.wav", (bed / max(1e-9, np.max(np.abs(bed))) * 0.8).astype(np.float32), SR, subtype="PCM_16")
    sf.write(f"{out}/mix.wav", mix.astype(np.float32), SR, subtype="PCM_16")
    print(f"score + sfx + voice written, {total:.2f}s, {len(events)} cues")


if __name__ == "__main__":
    main()
