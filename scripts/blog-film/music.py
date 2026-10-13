"""Score and sound design for the papercut film "The Cent That Fell Through the Paper".

usage: python3 music.py <cues.json> <out.wav> [voice.wav]

Everything is synthesised here (no samples, nothing to license): pizzicato strings, marimba, glockenspiel, a soft kick
and a shaker, plus paper and coin effects placed on the cues the film page exports (render.mjs --events).
C major at 100 BPM for the set-up, A minor while the cent goes missing, a climb while the tester searches, and a
bright C major resolve on the fix. With a voice track, the music ducks under it.
"""

import json
import sys
import wave

import numpy as np

SR = 48000
BEAT = 60 / 100
rng = np.random.default_rng(1042)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def t_(n):
    return np.arange(n) / SR


def band(n, lo, hi):
    spec = np.fft.rfft(rng.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spec[(f < lo) | (f > hi)] = 0
    x = np.fft.irfft(spec, n)
    return x / (np.max(np.abs(x)) + 1e-9)


def env(n, a, d):
    t = t_(n)
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(d, 1e-4))


# ── instruments ──
def pluck(f, dur=0.7):
    n = int(dur * SR)
    t = t_(n)
    x = sum((1 / k ** 1.3) * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (5 + 3.2 * k)) for k in range(1, 9))
    x += 0.15 * band(n, 2000, 7000) * env(n, 0.0005, 0.004)
    return x * np.minimum(1, t / 0.002)


def marimba(f, dur=0.9):
    n = int(dur * SR)
    t = t_(n)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 4.2) + 0.32 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 11) \
        + 0.1 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 22)
    return x * np.minimum(1, t / 0.0025)


def glock(f, dur=1.6):
    n = int(dur * SR)
    t = t_(n)
    parts = [(1, 1, 2.0), (2.76, 0.45, 4), (5.4, 0.22, 7), (8.93, 0.1, 11)]
    return sum(a * np.sin(2 * np.pi * f * p * t) * np.exp(-t * d) for p, a, d in parts) * np.minimum(1, t / 0.001)


def kick(dur=0.38):
    n = int(dur * SR)
    t = t_(n)
    ph = 2 * np.pi * np.cumsum(45 + 75 * np.exp(-t * 28)) / SR
    return np.sin(ph) * np.exp(-t * 9)


def shaker(dur=0.07):
    n = int(dur * SR)
    return band(n, 5000, 11000) * env(n, 0.002, 0.018)


def tick(dur=0.05):
    n = int(dur * SR)
    t = t_(n)
    return (0.6 * band(n, 1400, 3200) + 0.5 * np.sin(2 * np.pi * 1850 * t)) * env(n, 0.0005, 0.012)


# ── sound effects ──
def fx_tink(gain=1.0, pitch=1.0):
    n = int(0.6 * SR)
    t = t_(n)
    x = sum(a * np.sin(2 * np.pi * f * pitch * t) * np.exp(-t * d) for f, a, d in [(2650, 1, 9), (4130, 0.6, 14), (6870, 0.35, 22), (1320, 0.3, 7)])
    return gain * x * np.minimum(1, t / 0.0005)


def fx_wipe():
    n = int(0.8 * SR)
    t = t_(n)
    shape = np.sin(np.pi * np.clip(t / 0.75, 0, 1)) ** 1.5
    x = band(n, 300, 6000) * shape * 0.55
    for _ in range(28):                                      # crinkles
        i = int(rng.uniform(0.05, 0.7) * SR)
        m = int(0.006 * SR)
        x[i:i + m] += band(m, 2500, 9000) * env(m, 0.0003, 0.002) * rng.uniform(0.2, 0.6)
    return x


def fx_print(dur):
    n = int((dur + 0.1) * SR)
    x = np.zeros(n)
    k = 0.0
    while k < dur:
        i = int(k * SR)
        m = int(0.01 * SR)
        x[i:i + m] += band(m, 1800, 6000) * env(m, 0.0003, 0.003) * 0.5
        k += 0.042 + 0.006 * np.sin(k * 40)
    return x


def fx_blip():
    n = int(0.16 * SR)
    t = t_(n)
    return 0.4 * np.sign(np.sin(2 * np.pi * 1320 * t)) * env(n, 0.002, 0.06) * 0.6


def fx_snip():
    n = int(0.12 * SR)
    t = t_(n)
    return band(n, 3000, 10000) * env(n, 0.0005, 0.018) * 0.8 + 0.4 * np.sin(2 * np.pi * 3300 * t) * env(n, 0.0005, 0.03)


def fx_bounce():
    out = np.zeros(int(0.9 * SR))
    for k, (dt, g) in enumerate([(0, 0.7), (0.22, 0.4), (0.38, 0.22), (0.5, 0.12)]):
        s = fx_tink(g, 0.82 - k * 0.03)
        i = int(dt * SR)
        out[i:i + len(s)] += s[: len(out) - i]
    return out


def fx_roll(dur):
    n = int(dur * SR)
    t = t_(n)
    return band(n, 150, 900) * (0.55 + 0.45 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, t / 0.1) * np.minimum(1, (dur - t) / 0.1) * 0.35


def fx_fall():
    n = int(1.1 * SR)
    t = t_(n)
    f = 1800 - 1300 * (t / 1.1)
    return 0.16 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.05) * np.exp(-t * 0.8)


def fx_pile(dur):
    n = int((dur + 0.7) * SR)
    x = np.zeros(n)
    k = 0.0
    while k < dur:
        s = fx_tink(rng.uniform(0.12, 0.35), rng.uniform(0.7, 1.25))
        i = int(k * SR)
        x[i:i + len(s)] += s[: n - i]
        k += rng.uniform(0.03, 0.11)
    return x


def fx_slide():
    n = int(0.6 * SR)
    t = t_(n)
    return band(n, 500, 4000) * np.sin(np.pi * np.clip(t / 0.55, 0, 1)) * 0.4


def fx_sparkle():
    out = np.zeros(int(1.8 * SR))
    for k, m in enumerate([84, 88, 91, 96, 100]):
        s = glock(hz(m), 1.4) * 0.35
        i = int(k * 0.07 * SR)
        out[i:i + len(s)] += s[: len(out) - i]
    return out


def fx_click():
    return fx_tink(0.6, 0.9)[: int(0.4 * SR)] + np.pad(tick(), (0, int(0.4 * SR) - len(tick()))) * 0.8


def fx_stamp():
    n = int(0.5 * SR)
    t = t_(n)
    ph = 2 * np.pi * np.cumsum(40 + 50 * np.exp(-t * 22)) / SR
    return 1.1 * np.sin(ph) * np.exp(-t * 10) + band(n, 80, 600) * env(n, 0.001, 0.05) * 0.6 + band(n, 1000, 4000) * env(n, 0.0005, 0.015) * 0.5


def fx_pop():
    n = int(0.2 * SR)
    t = t_(n)
    return band(n, 400, 3000) * env(n, 0.0005, 0.012) * 0.6 + 0.5 * np.sin(2 * np.pi * 190 * t) * env(n, 0.001, 0.05)


def fx_buzz():
    n = int(0.35 * SR)
    t = t_(n)
    return 0.35 * np.sign(np.sin(2 * np.pi * 110 * t)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 8 * t))) * env(n, 0.005, 0.2)


def fx_alarm():
    out = np.zeros(int(1.5 * SR))
    for k in range(4):
        n = int(0.22 * SR)
        t = t_(n)
        s = 0.3 * np.sin(2 * np.pi * (880 if k % 2 == 0 else 660) * t) * env(n, 0.004, 0.12)
        i = int(k * 0.3 * SR)
        out[i:i + n] += s
    return out


def fx_chime(c):
    scale = [77, 79, 81, 82, 84, 86, 88, 89]                 # F major, climbing a step per lantern
    return glock(hz(scale[c.get('n', 0) % len(scale)]), 1.4) * 0.45


def fx_curtain(dur):
    n = int((dur + 0.2) * SR)
    t = t_(n)
    return band(n, 300, 5000) * np.sin(np.pi * np.clip(t / (dur + 0.15), 0, 1)) * 0.5


FX = {
    'wipe': lambda c: fx_wipe(), 'print': lambda c: fx_print(c.get('dur', 1.8)), 'tink': lambda c: fx_tink(0.6), 'blip': lambda c: fx_blip(),
    'snip': lambda c: fx_snip(), 'bounce': lambda c: fx_bounce(), 'roll': lambda c: fx_roll(c.get('dur', 2)), 'fall': lambda c: fx_fall(),
    'tinkFar': lambda c: fx_tink(0.18, 0.7), 'pile': lambda c: fx_pile(c.get('dur', 4)), 'slide': lambda c: fx_slide(),
    'sparkle': lambda c: fx_sparkle(), 'click': lambda c: fx_click(), 'stamp': lambda c: fx_stamp(), 'pop': lambda c: fx_pop(),
    'buzz': lambda c: fx_buzz(), 'alarm': lambda c: fx_alarm(), 'chime': fx_chime, 'curtain': lambda c: fx_curtain(c.get('dur', 1.1)),
}

# ── the arrangement ──
CHORDS = {  # bass root, chord tones (MIDI)
    'C': (36, [60, 64, 67]), 'Am': (45, [57, 60, 64]), 'F': (41, [57, 60, 65]), 'G': (43, [59, 62, 67]),
    'Dm': (38, [57, 62, 65]), 'E': (40, [56, 59, 64]),
    'Bb': (34, [58, 62, 65]), 'Gm': (43, [55, 58, 62]), 'A': (45, [57, 61, 64]),
}
PLAN = [  # (start, end, chord, section)
    (0.0, 2.4, 'C', 'A'), (2.4, 4.8, 'Am', 'A'), (4.8, 7.2, 'F', 'A'), (7.2, 9.6, 'G', 'A'), (9.6, 11.0, 'C', 'A'),
    (11.0, 13.4, 'Am', 'B'), (13.4, 15.8, 'F', 'B'), (15.8, 18.2, 'Dm', 'B'), (18.2, 20.6, 'E', 'B'), (20.6, 23.0, 'Am', 'B'),
    (23.0, 28.5, 'E', 'C'),
    (28.5, 30.0, 'C', 'D'), (30.0, 31.25, 'F', 'D'), (31.25, 32.4, 'G', 'D'), (32.4, 33.3, 'C', 'D'),
    (33.3, 37.5, 'C', 'E'),
]

# "The answer machine": a quirky F major for the machine and the stencil, D minor while the tricksters try it,
# a tense ostinato behind the curtain, a climb under the lanterns and an F major close.
AGENT_PLAN = [
    (0.0, 1.6, 'F', 'A'), (1.6, 3.2, 'Dm', 'A'), (3.2, 4.8, 'Bb', 'A'), (4.8, 6.5, 'C', 'A'),
    (6.5, 8.0, 'F', 'A'), (8.0, 9.5, 'Dm', 'A'), (9.5, 11.0, 'Bb', 'A'), (11.0, 12.5, 'C', 'A'),
    (12.5, 14.25, 'F', 'D'), (14.25, 16.0, 'C', 'D'), (16.0, 17.75, 'Dm', 'D'), (17.75, 19.5, 'Bb', 'D'),
    (19.5, 21.25, 'Dm', 'B'), (21.25, 23.0, 'Bb', 'B'), (23.0, 24.75, 'Gm', 'B'), (24.75, 26.5, 'A', 'B'),
    (26.5, 33.5, 'A', 'C'),
    (33.5, 35.25, 'Dm', 'D'), (35.25, 37.0, 'Bb', 'D'), (37.0, 38.75, 'C', 'D'), (38.75, 40.5, 'F', 'D'),
    (40.5, 46.0, 'F', 'E'),
]
PLANS = {'cent': PLAN, 'agent': AGENT_PLAN}


def place(bus, start, sig, gain=1.0, pan=0.0):
    i = int(start * SR)
    if i >= bus.shape[1]:
        return
    j = min(bus.shape[1], i + len(sig))
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    bus[0, i:j] += sig[: j - i] * gain * l * 1.414
    bus[1, i:j] += sig[: j - i] * gain * r * 1.414


def warp(scenes):
    """Film time to output time, the same mapping papercut.html uses when a voice take stretches its scenes."""
    if not scenes:
        return lambda f: f

    def f2o(f):
        k = next((i for i, sc in enumerate(scenes) if f < sc['film'] + sc['filmLen']), len(scenes) - 1)
        sc = scenes[k]
        l = f - sc['film']
        if sc['len'] < sc['filmLen']:
            return sc['start'] + l * sc['len'] / sc['filmLen']
        hold = sc['filmLen'] if k == len(scenes) - 1 else sc['filmLen'] - 0.4
        return sc['start'] + (l if l <= hold else l + sc['len'] - sc['filmLen'])
    return f2o


def build(duration, cues, scenes=None, score='cent'):
    n = int((duration + 0.5) * SR)
    w = warp(scenes)
    base = PLANS[score]
    plan = [(w(a), w(b) if i < len(base) - 1 else duration, name, sec) for i, (a, b, name, sec) in enumerate(base)]
    music = np.zeros((2, n))
    fx = np.zeros((2, n))
    for (a, b, name, sec) in plan:
        root, tones = CHORDS[name]
        arp = tones + [tones[0] + 12, tones[1] + 12, tones[2]]
        k = 0
        t = a
        while t < b - 1e-6:
            on_beat = k % 2 == 0
            beat_no = k // 2
            if sec in 'AD':
                if on_beat and beat_no % 2 == 0:
                    place(music, t, pluck(hz(root), 0.8), 0.55)
                    place(music, t, kick(), 0.32 if sec == 'A' else 0.42)
                if not on_beat:
                    place(music, t, pluck(hz(root + 7), 0.4), 0.28, -0.2)
                place(music, t, marimba(hz(arp[k % len(arp)] + 12), 0.7), 0.17 if sec == 'A' else 0.2, -0.35)
                place(music, t, shaker(), 0.07 if on_beat else 0.11, 0.4)
                if sec == 'D' and on_beat:
                    place(music, t, kick(), 0.25)
                if sec == 'D' and k == 0:
                    place(music, t, glock(hz(tones[2] + 24)), 0.12, 0.5)
            elif sec == 'B':
                if k == 0:
                    place(music, t, pluck(hz(root), 1.2), 0.55)
                if on_beat:
                    place(music, t, tick(), 0.16, 0.3)
                if beat_no in (0, 2) and on_beat:
                    place(music, t, marimba(hz(tones[0]), 1.0), 0.2, -0.3)
                    place(music, t + BEAT * 0.5, marimba(hz(tones[2]), 0.8), 0.12, -0.3)
            elif sec == 'C':
                frac = (t - a) / (b - a)
                place(music, t, pluck(hz(root + (12 if k % 4 == 2 else 0)), 0.35), 0.18 + 0.32 * frac)
                place(music, t + BEAT / 4, pluck(hz(root + 7), 0.3), 0.1 + 0.2 * frac, 0.2)
                place(music, t, shaker(), 0.05 + 0.08 * frac, 0.4)
                if k % 8 == 0:
                    place(music, t, marimba(hz(arp[(k // 8) % 3] + 12), 1.0), 0.16, -0.3)
            elif sec == 'E':
                if k == 0:
                    for d, m in enumerate([root, root + 12, tones[0], tones[1], tones[2], tones[0] + 12]):
                        place(music, t + d * 0.03, pluck(hz(m), 2.6), 0.32)
                        place(music, t + d * 0.03, marimba(hz(m + 12), 2.0), 0.14, -0.3)
                    place(music, t, kick(), 0.4)
                    for d, m in enumerate([72, 76, 79, 84]):
                        place(music, t + 0.15 + d * 0.11, glock(hz(m + 12)), 0.12, 0.5)
                break
            k += 1
            t = a + k * BEAT / 2
    for c in cues:
        f = FX.get(c['kind'])
        if f:
            place(fx, c['t'], f(c), 0.55, float(rng.uniform(-0.25, 0.25)))
    return music, fx


def reverb(x, seconds=1.1, wet=0.2):
    m = int(seconds * SR)
    ir = rng.standard_normal(m) * np.exp(-t_(m) / 0.32)
    ir /= np.sqrt(np.sum(ir ** 2))
    out = np.empty_like(x)
    size = 1 << int(np.ceil(np.log2(x.shape[1] + m)))
    IR = np.fft.rfft(ir, size)
    for ch in range(2):
        out[ch] = np.fft.irfft(np.fft.rfft(x[ch], size) * IR, size)[: x.shape[1]]
    return x + wet * out


def read_wav(path):
    with wave.open(path) as w:
        sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
        data = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float64) / 32768
    data = data.reshape(-1, ch).T
    if ch == 1:
        data = np.vstack([data, data])
    if sr != SR:
        idx = np.arange(int(data.shape[1] * SR / sr)) * sr / SR
        data = np.vstack([np.interp(idx, np.arange(data.shape[1]), d) for d in data])
    return data


def main():
    cues_path, out_path = sys.argv[1], sys.argv[2]
    voice_path = sys.argv[3] if len(sys.argv) > 3 else None
    spec = json.load(open(cues_path))
    duration = spec['duration']
    music, fx = build(duration, spec['cues'], spec.get('scenes'), spec.get('score', 'cent'))
    music = reverb(music, wet=0.22)
    fx = reverb(fx, wet=0.12)
    mix = 0.8 * music + fx
    if voice_path:
        v = read_wav(voice_path)[:, : mix.shape[1]]
        v = np.pad(v, ((0, 0), (0, mix.shape[1] - v.shape[1])))
        # duck the music by up to 9 dB wherever the voice is speaking, with a 120 ms release
        lvl = np.convolve(np.abs(v[0]), np.ones(int(0.12 * SR)) / int(0.12 * SR), mode='same')
        duck = 1 - 0.65 * np.clip(lvl / (np.max(lvl) * 0.25 + 1e-9), 0, 1)
        voice = v / (np.max(np.abs(v)) + 1e-9) * 0.8
        bed = 0.8 * music * duck + fx * (0.6 + 0.4 * duck)
        # keep the words on top: while Raj speaks, the bed sits about 11 dB under the voice
        talk = lvl > 0.1 * np.max(lvl)
        rms = lambda a: np.sqrt(np.mean(a[:, talk] ** 2)) + 1e-9
        bed *= min(1.0, rms(voice) / rms(bed) / 10 ** (11 / 20))
        mix = bed + voice
    fade = np.ones(mix.shape[1])
    tail = int(0.6 * SR)
    end = int(duration * SR)
    fade[end - tail:end] = np.linspace(1, 0, tail)
    fade[end:] = 0
    mix *= fade
    mix = np.tanh(1.2 * mix) / np.tanh(1.2)                 # gentle limiting
    mix *= 0.89 / (np.max(np.abs(mix)) + 1e-9)               # peak at about -1 dBFS
    pcm = (np.clip(mix[:, :end], -1, 1).T * 32767).astype(np.int16)
    with wave.open(out_path, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(f'wrote {out_path}: {duration:.1f}s, {len(spec["cues"])} cues' + (', voice mixed in' if voice_path else ''))


if __name__ == '__main__':
    main()
