"""Score and sound design for "THE BUG". Everything is synthesised here: no samples, nothing to license.

usage: python music.py <work-dir>     reads events.json (from render.mjs --events), writes mix.wav

A minor, 100 BPM. Every cut in the film lands on the 0.6 s beat grid, so the cuts hit the music. Foley follows the film's own
cue list; the bug's footsteps come from its speed in every frame.
"""

import json
import sys

import numpy as np
import soundfile as sf

SR = 48000
BPM = 100
BEAT = 60 / BPM
BAR = 4 * BEAT
rng = np.random.default_rng(1947)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def tt(n):
    return np.arange(n) / SR


def band(n, lo, hi, seed=None):
    r = rng if seed is None else np.random.default_rng(seed)
    spec = np.fft.rfft(r.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spec[(f < lo) | (f > hi)] = 0
    x = np.fft.irfft(spec, n)
    return x / (np.max(np.abs(x)) + 1e-9)


def env(n, a, d):
    t = tt(n)
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(d, 1e-4))


# ------------------------------------------------------------------ instruments
def kick(big=False):
    n = int(0.5 * SR); t = tt(n)
    f = 42 + (130 if big else 100) * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (5 if big else 7.5)) + 0.18 * band(n, 2000, 6000) * np.exp(-t * 90)


def hat(open_=False):
    n = int((0.16 if open_ else 0.045) * SR)
    return band(n, 7000, 15000) * env(n, 0.001, 0.05 if open_ else 0.012)


def tick_hat():
    n = int(0.03 * SR); t = tt(n)
    return (np.sin(2 * np.pi * 5200 * t) * 0.6 + band(n, 6000, 12000) * 0.5) * np.exp(-t * 220)


def clap():
    n = int(0.25 * SR); t = tt(n)
    e = sum(np.exp(-np.maximum(t - k * 0.011, 0) * 60) * (t >= k * 0.011) for k in range(3)) + 0.6 * np.exp(-t * 18)
    return band(n, 900, 5000) * e / 2


def bass(m, dur):
    n = int(dur * SR); t = tt(n); f = hz(m)
    x = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.5 for k in range(1, 7))
    return np.tanh(x * 1.4) * env(n, 0.005, dur * 0.55) * 0.6


def pluck(m, dur=0.35, bright=1.0):
    n = int(dur * SR); t = tt(n); f = hz(m)
    x = sum(((-1) ** ((k - 1) // 2)) * np.sin(2 * np.pi * f * k * t) / k ** (2.2 - bright * 0.4) for k in (1, 3, 5, 7))
    return x * env(n, 0.002, 0.11)


def bell(m, dur=1.6):
    n = int(dur * SR); t = tt(n); f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 3) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 6)
    return x * env(n, 0.002, 0.6)


def pad(notes, dur, bright=0.0):
    n = int(dur * SR); t = tt(n)
    x = np.zeros(n)
    for j, m in enumerate(notes):
        for det in (-0.005, 0, 0.005):
            ph = rng.uniform(0, 6.28)
            x += (np.sin(2 * np.pi * hz(m) * (1 + det) * t + ph) + bright * 0.3 * np.sin(4 * np.pi * hz(m) * (1 + det) * t + ph)) * (0.5 if j == 0 else 0.3)
    a = np.minimum(1, t / 0.8) * np.clip((dur - t) / 1.0, 0, 1)
    return x * a / len(notes)


def riser(dur, top=1800):
    n = int(dur * SR); t = tt(n)
    x = band(n, 1500, 9000) * (t / dur) ** 2.4
    tone = np.sin(2 * np.pi * np.cumsum(180 + top * (t / dur) ** 2) / SR) * 0.3 * (t / dur) ** 2
    return x * 0.7 + tone


def impact(big=False):
    n = int((2.6 if big else 1.0) * SR); t = tt(n)
    boom = np.sin(2 * np.pi * np.cumsum(30 + 70 * np.exp(-t * 5)) / SR) * np.exp(-t * (1.8 if big else 4.5))
    return boom + 0.55 * band(n, 150, 7000) * np.exp(-t * (5 if big else 12))


# ------------------------------------------------------------------ foley
def sfx(kind, e):
    if kind == 'lamp':          # a desk-lamp switch, then the bulb's faint hum
        n = int(0.12 * SR); t = tt(n)
        clk = band(n, 1500, 9000) * np.exp(-t * 160) + np.sin(2 * np.pi * 130 * t) * np.exp(-t * 60) * 0.6
        return clk
    if kind == 'pop':           # a paper piece folding up
        n = int(0.16 * SR); t = tt(n)
        f = 260 * np.exp(-t * 18) + 90
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30) * 0.8 + band(n, 1800, 7000) * np.exp(-t * 70) * 0.5) * 0.9
    if kind in ('whoosh', 'whip'):
        d = 0.9 if kind == 'whoosh' else 0.42
        n = int(d * SR); x = np.linspace(0, 1, n)
        lo = band(n, 300, 2500); hi = band(n, 2500, 9000)
        return (lo * np.sin(np.pi * x) ** 3 + hi * np.sin(np.pi * x) ** 6 * 0.6) * (0.8 if kind == 'whip' else 0.6)
    if kind == 'roll':          # odometer digits clicking over, then a tiny 'wrong' blip
        out = np.zeros(int(0.8 * SR))
        for k in range(7):
            n = int(0.025 * SR); a = int(k * 0.07 * SR)
            out[a:a + n] += band(n, 2500, 8000) * np.exp(-tt(n) * 200) * (0.5 + 0.1 * k)
        n = int(0.3 * SR); t = tt(n); a = int(0.5 * SR)
        out[a:a + n] += (np.sin(2 * np.pi * 330 * t) + 0.5 * np.sin(2 * np.pi * 311 * t)) * env(n, 0.005, 0.12) * 0.5
        return out
    if kind == 'ticket':        # a ticket printing out
        n = int(0.5 * SR); t = tt(n)
        return band(n, 800, 6000) * (0.4 + 0.6 * (np.sin(2 * np.pi * 38 * t) > 0)) * env(n, 0.01, 0.25) * 0.5
    if kind == 'beam':          # the scanner sweeping the rows
        d = 2.8; n = int(d * SR); t = tt(n)
        hum = np.sin(2 * np.pi * np.cumsum(170 + 40 * t / d) / SR) * 0.5 + np.sin(2 * np.pi * np.cumsum(340 + 80 * t / d) / SR) * 0.25 + band(n, 2500, 5000) * 0.12
        return hum * np.minimum(1, t / 0.15) * np.clip((d - t) / 0.3, 0, 1) * 0.6
    if kind == 'flip':          # a card flicked over
        n = int(0.08 * SR)
        return band(n, 1500, 7000) * env(n, 0.003, 0.025) * 0.35
    if kind == 'snap':          # the answer bubble slaps up, and the bug is launched (slide whistle)
        n = int(0.7 * SR); t = tt(n)
        smack = band(n, 300, 6000) * np.exp(-t * 40) + np.sin(2 * np.pi * 110 * t) * np.exp(-t * 25)
        wh = np.sin(2 * np.pi * np.cumsum(500 + 1300 * np.clip(t / 0.55, 0, 1) ** 0.7) / SR) * np.clip(t / 0.05, 0, 1) * np.clip((0.62 - t) / 0.1, 0, 1) * 0.35
        return smack * 0.9 + wh
    if kind == 'thud':          # the bug lands on its back
        n = int(0.3 * SR); t = tt(n)
        return (np.sin(2 * np.pi * np.cumsum(180 * np.exp(-t * 12) + 70) / SR) * np.exp(-t * 18) + band(n, 2000, 8000) * np.exp(-t * 90) * 0.4)
    if kind == 'tick':          # ruler counter: rising pitch towards the boundary
        v = e.get('v', 97); n = int(0.09 * SR); t = tt(n)
        f = 700 * 2 ** ((v - 94) / 7)
        return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 45) * 0.5
    if kind == 'slam':          # the REJECT gate hitting the ruler
        out = impact(True) * 1.0
        n = int(0.25 * SR); t = tt(n)
        out[:n] += band(n, 200, 4000) * np.exp(-t * 25) * 0.8
        return out
    if kind == 'rustle':
        n = int(0.9 * SR); t = tt(n)
        cr = band(n, 2500, 9000) * (np.abs(band(n, 5, 40)) > 0.5)
        return cr * env(n, 0.05, 0.4) * 0.35
    if kind == 'peel':          # a sticker peeled off its sheet
        d = 1.0; n = int(d * SR); t = tt(n)
        density = (t / d) ** 1.5
        crack = band(n, 1500, 9000) * (rng.random(n) < 0.02 + density * 0.2)
        tear = band(n, 800, 6000) * np.sin(np.pi * t / d) ** 2 * 0.25
        return (crack * 0.8 + tear) * 0.7
    if kind == 'dark':          # every light switched off at once
        n = int(1.2 * SR); t = tt(n)
        return band(n, 1000, 8000) * np.exp(-t * 120) * 0.8 + np.sin(2 * np.pi * np.cumsum(60 * np.exp(-t * 2) + 25) / SR) * np.exp(-t * 2.2) * 0.9
    if kind == 'lock':          # crosshair: three beeps, then lock
        out = np.zeros(int(0.7 * SR))
        for k, m in enumerate((88, 91, 95)):
            n = int(0.07 * SR); t = tt(n); a = int(k * 0.11 * SR)
            out[a:a + n] += np.sign(np.sin(2 * np.pi * hz(m) * t)) * env(n, 0.002, 0.04) * 0.25
        n = int(0.35 * SR); t = tt(n); a = int(0.34 * SR)
        out[a:a + n] += (np.sin(2 * np.pi * hz(100) * t) + np.sin(2 * np.pi * hz(107) * t)) * env(n, 0.002, 0.14) * 0.25
        return out
    if kind == 'found':
        out = impact(True) * 1.1
        n = int(0.12 * SR); t = tt(n)
        out[:n] += band(n, 400, 5000) * np.exp(-t * 40) * 0.9   # the stamp
        return out
    if kind == 'tape':          # tape pulled and pressed down
        n = int(0.55 * SR); t = tt(n)
        rip = band(n, 1200, 9000) * (rng.random(n) < 0.15) * np.clip((0.35 - t) / 0.35, 0, 1)
        press = np.zeros(n); a = int(0.36 * SR); m = n - a
        press[a:] = (np.sin(2 * np.pi * 140 * tt(m)) * np.exp(-tt(m) * 30) + band(m, 500, 3000) * np.exp(-tt(m) * 60)) * 0.7
        return rip * 0.6 + press
    if kind == 'type':          # typewriter at the film's typing speed
        d = e.get('dur', 2.0); out = np.zeros(int((d + 0.6) * SR)); r = np.random.default_rng(8)
        k = 0.0
        while k < d:
            n = int(0.03 * SR); a = int(k * SR)
            out[a:a + n] += (band(n, 1800, 7000, seed=int(k * 1000)) * np.exp(-tt(n) * 150) + np.sin(2 * np.pi * 220 * tt(n)) * np.exp(-tt(n) * 80) * 0.4) * r.uniform(0.35, 0.6)
            k += 1 / 60 * r.uniform(1.4, 2.6)
        n = int(0.5 * SR); a = int(d * SR)
        out[a:a + n] += bell(98, 0.5)[:n] * 0.22                # the carriage bell
        return out
    if kind == 'stamp':
        n = int(0.4 * SR); t = tt(n)
        return np.sin(2 * np.pi * np.cumsum(120 * np.exp(-t * 15) + 60) / SR) * np.exp(-t * 14) + band(n, 300, 3000) * np.exp(-t * 50) * 0.6
    if kind == 'slap':          # a sticker slapped on
        n = int(0.2 * SR); t = tt(n)
        return band(n, 500, 7000) * np.exp(-t * 55) * 0.8 + np.sin(2 * np.pi * 160 * t) * np.exp(-t * 35) * 0.4
    if kind == 'cap':
        n = int(0.05 * SR); t = tt(n)
        return np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 120) * 0.12
    return np.zeros(1)


GAIN = {'lamp': 0.55, 'pop': 0.38, 'whoosh': 0.35, 'whip': 0.42, 'roll': 0.42, 'ticket': 0.35, 'beam': 0.3, 'flip': 0.3, 'snap': 0.6,
        'thud': 0.5, 'tick': 0.32, 'slam': 0.95, 'rustle': 0.5, 'peel': 0.6, 'dark': 0.8, 'lock': 0.55, 'found': 1.0, 'tape': 0.6,
        'type': 0.5, 'stamp': 0.7, 'slap': 0.55, 'cap': 0.0}


def reverb(x, seconds=2.2, seed=3):
    n = int(seconds * SR); t = tt(n)
    r = np.random.default_rng(seed)
    ir = r.standard_normal((n, 2)) * np.exp(-t * 6.9 / seconds)[:, None]
    ir[: int(0.012 * SR)] = 0
    out = np.zeros((len(x) + n, 2))
    for c in range(2):
        L = 1 << int(np.ceil(np.log2(len(x) + n)))
        out[:, c] = np.fft.irfft(np.fft.rfft(x[:, c], L) * np.fft.rfft(ir[:, c], L), L)[: len(x) + n]
    out = out[: len(x)]
    return out / (np.max(np.abs(out)) + 1e-9)


def main():
    work = sys.argv[1]
    data = json.load(open(f"{work}/events.json"))
    total = data['duration']; fps = data['fps']; events = data['events']; motion = data['motion']
    n = int(total * SR) + 1
    music = np.zeros((n, 2)); fx = np.zeros((n, 2)); verb_send = np.zeros((n, 2))

    def put(buf, x, start, gain=1.0, pan=0.0, send=0.0):
        a = int(round(start * SR))
        if a >= n or start < 0:
            return
        x = x[: n - a]
        l = x * gain * np.cos((pan + 1) * np.pi / 4); r = x * gain * np.sin((pan + 1) * np.pi / 4)
        buf[a:a + len(x), 0] += l; buf[a:a + len(x), 1] += r
        if send:
            verb_send[a:a + len(x), 0] += l * send; verb_send[a:a + len(x), 1] += r * send

    # sections (seconds)
    OPEN, GROOVE, SLOW0, SLOW1, DARK, FOUND, LOG, END = 0.35, 3.6, 22.55, 23.4, 29.4, 30.35, 32.6, total
    chords = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]]   # Am F C G
    roots = [45, 41, 48, 43]

    # cold open: low drone and a breath of air under the lamp
    put(music, pad([33, 40, 45], GROOVE + 1.5), OPEN, 0.28, send=0.3)
    put(music, riser(1.4, 900), 2.2, 0.12)

    # the groove: 16th grid from 3.6 s to the dark, half-time feel, building per scene
    step = BEAT / 4
    s = 0
    while True:
        st = GROOVE + s * step
        if st >= DARK - 0.02:
            break
        s += 1
        if SLOW0 - 0.05 <= st < SLOW1:
            continue                                   # the slow-motion slam: everything drops out
        q = (s - 1) % 16; bar = int((st - GROOVE) / BAR)
        lvl = 0.55 if st < 7.2 else 0.8 if st < 12.0 else 0.9 if st < 20.4 else 1.0
        if q in (0, 8) or (st > 12.0 and q == 11):
            put(music, kick(), st, 0.5 * lvl)
        if st > 7.2 and q in (4, 12):
            put(music, clap(), st, 0.2 * lvl, 0.1, send=0.25)
        put(music, tick_hat(), st, (0.07 if q % 4 else 0.11) * lvl, 0.35 if q % 2 else -0.2)
        if st > 12.0 and q % 4 == 2:
            put(music, hat(True), st, 0.05 * lvl, 0.3)
        if q % 2 == 0:
            put(music, bass(roots[bar % 4] - 12 + (12 if q % 4 == 2 else 0), BEAT / 2), st, 0.24 * lvl)
        if st > 7.2:
            ch = chords[bar % 4]
            put(music, pluck(ch[(q * 3) % 4] + 12 + (12 if q % 8 >= 4 else 0), bright=lvl), st, 0.06 * lvl, -0.4 if q % 2 else 0.4, send=0.35)
    # pads across the groove, one chord per bar
    t = GROOVE; k = 0
    while t < DARK:
        if not (SLOW0 - 1.0 < t < SLOW1):
            put(music, pad(chords[k % 4], BAR + 1.0), t, 0.11, send=0.4)
        t += BAR; k += 1
    # risers into each cut
    for c in (7.2, 12.0, 16.2, 20.4, 25.8):
        put(music, riser(0.9), c - 0.9, 0.07)
    put(music, riser(1.8, 2400), DARK - 1.8, 0.12)
    # the slow-motion: a reversed swell into the slam and a held low note out of it
    sw = riser(0.55, 600)[::-1]
    put(music, pad([33, 45], 1.4), SLOW0, 0.22, send=0.5)

    # the find: heartbeat in the dark, then the big chord under FOUND
    for k in range(4):
        put(music, kick(True), DARK + 0.2 + k * 0.62, 0.35)
        put(music, kick(True), DARK + 0.2 + k * 0.62 + 0.18, 0.2)
    put(music, pad([33, 45, 52, 57, 59, 64], LOG - FOUND + 1.2, bright=0.5), FOUND, 0.3, send=0.6)

    # the log: warm resolution, music-box melody, final chord
    put(music, pad([45, 52, 57, 61, 64], END - LOG + 0.5, bright=0.3), LOG, 0.2, send=0.5)   # A major
    mel = [(0.0, 76), (0.6, 73), (1.2, 69), (1.8, 71), (2.4, 73), (3.0, 76), (3.6, 81), (4.2, 80), (4.8, 76)]
    for dt, m in mel:
        put(music, bell(m + 12, 1.4), LOG + 0.3 + dt, 0.09, 0.2, send=0.6)
    put(music, pad([57, 61, 64, 69, 73], 3.5, bright=0.4), END - 3.2, 0.16, send=0.6)

    # foley from the film's cues
    for e in events:
        kind = e['type']
        g = GAIN.get(kind, 0.3)
        if g <= 0:
            continue
        pan = float(rng.uniform(-0.25, 0.25)) if kind in ('pop', 'flip', 'tick') else 0.0
        put(fx, sfx(kind, e), e['t'], g, pan, send=0.25 if kind not in ('found', 'slam', 'dark') else 0.45)
    put(fx, sw, SLOW0 + 0.07 - 0.55 + 0.07, 0.3)
    # lamp hum under the cold open
    nh = int((GROOVE + 0.4 - OPEN) * SR); th = tt(nh)
    hum = (np.sin(2 * np.pi * 100 * th) + 0.4 * np.sin(2 * np.pi * 200 * th)) * np.minimum(1, th / 0.4) * np.clip((GROOVE + 0.4 - OPEN - th) / 0.6, 0, 1)
    put(fx, hum, OPEN, 0.035)

    # the bug's feet: a tiny click per step (half a stride), legs flailing when it is on its back
    dist = 0.0; next_step = 0.17; side = 1
    for f, m in enumerate(motion):
        tsec = f / fps
        sp = m.get('speed', 0)
        dist += sp / fps
        while dist >= next_step:
            nn = int(0.012 * SR)
            for leg in range(3):
                click = band(nn, 3000, 11000) * np.exp(-tt(nn) * 400) * float(rng.uniform(0.5, 1.0))
                put(fx, click, tsec + leg * 0.007, 0.05 * min(1.0, 0.4 + sp / 6), 0.3 * side)
            side = -side; next_step += 0.17
        if m.get('wiggle', 0) > 0 and f % 2 == 0:
            nn = int(0.01 * SR)
            put(fx, band(nn, 3000, 11000) * np.exp(-tt(nn) * 500), tsec, 0.04, float(rng.uniform(-0.4, 0.4)))

    # space
    wet = reverb(verb_send)
    bed = music + fx + wet * np.max(np.abs(verb_send)) * 0.6
    # duck the music a little under the big hits
    for at, dur, depth in ((22.62, 0.8, 0.6), (FOUND, 1.2, 0.5), (DARK, 0.4, 0.4)):
        a = int(at * SR); b = min(n, int((at + dur) * SR))
        curve = np.ones(n); curve[a:b] = 1 - depth * np.sin(np.linspace(0, np.pi, b - a))
        music *= curve[:, None]
    fade = np.minimum(1, np.arange(n) / SR / 0.05) * np.clip((total - np.arange(n) / SR) / 0.9, 0, 1)
    mix = (music + fx + wet * np.max(np.abs(verb_send)) * 0.6) * fade[:, None]
    mix = np.tanh(mix / (np.max(np.abs(mix)) + 1e-9) * 1.3) / np.tanh(1.3)
    mix *= 0.95 / max(1e-9, np.max(np.abs(mix)))
    sf.write(f"{work}/mix.wav", mix.astype(np.float32), SR, subtype='PCM_16')
    print(f"mix written: {total:.2f}s, {len(events)} cues")


if __name__ == '__main__':
    main()
