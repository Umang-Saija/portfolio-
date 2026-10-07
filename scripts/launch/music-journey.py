"""Score, sound and voice for "THE JOURNEY OF AN ORDER". The score and every effect are synthesised here; only the voice is
recorded.

usage: python music-journey.py <work-dir> <voice.mp3>     reads events.json (render.mjs --events), writes mix.wav at -14 LUFS

D major, 96 BPM, a storybook band: music box, pizzicato, a soft kick and shaker, a warm pad. It ducks under the voice, drops
out for the page turns and the night, and resolves on "it just arrives" and "Let's talk".
"""

import json
import subprocess
import sys

import numpy as np
import soundfile as sf

import music as M
from music import SR, bass, band, bell, env, hz, kick, pad, pluck, reverb, riser, tick_hat, tt

LEAD = 0.5                   # the film opens this long before the voice (journey-film.js LEAD)
BPM = 96
BEAT = 60 / BPM
BAR = 4 * BEAT
CHORDS = {'D': [62, 66, 69, 74], 'Bm': [59, 62, 66, 71], 'G': [55, 59, 62, 67], 'A': [57, 61, 64, 69], 'Em': [55, 59, 64, 67]}
ROOTS = {'D': 38, 'Bm': 35, 'G': 31, 'A': 33, 'Em': 40}
PENTA = [74, 76, 78, 81, 83, 86, 88, 90, 93, 95, 98]


def fx(kind, e):
    r = np.random.default_rng(int(e['t'] * 1000) % 9973)
    if kind == 'page':          # a page lifted and turned
        d = 0.7; n = int(d * SR); x = np.linspace(0, 1, n)
        swish = band(n, 400, 6000) * np.sin(np.pi * x) ** 2 * 0.7
        crinkle = band(n, 2500, 10000) * (r.random(n) < 0.02 + 0.08 * np.sin(np.pi * x)) * 0.5
        return swish + crinkle
    if kind == 'flap':          # the page lands
        n = int(0.25 * SR); t = tt(n)
        return band(n, 200, 3000) * np.exp(-t * 40) * 0.8 + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 30) * 0.5
    if kind == 'creak':         # the board cover on its hinge
        n = int(0.8 * SR)
        grains = (r.random(n) < 0.004).astype(float)
        g = np.convolve(grains, np.exp(-np.arange(int(0.004 * SR)) / 40), 'same')
        return band(n, 300, 2500) * g * 2 * env(n, 0.1, 0.4) * 0.6 + band(n, 300, 1500) * env(n, 0.2, 0.3) * 0.15
    if kind == 'shut':          # the book closes
        out = M.impact(False) * 0.9; n = int(0.15 * SR)
        out[:n] += band(n, 300, 5000) * np.exp(-tt(n) * 35) * 0.8
        return out
    if kind == 'hop':           # a cardboard box landing on paper
        n = int(0.12 * SR); t = tt(n)
        return np.sin(2 * np.pi * np.cumsum(160 * np.exp(-t * 20) + 90) / SR) * np.exp(-t * 35) * 0.7 + band(n, 800, 4000) * np.exp(-t * 90) * 0.3
    if kind == 'boing':
        n = int(0.45 * SR); t = tt(n)
        f = 260 + 600 * (t / 0.45) ** 0.6 + 25 * np.sin(2 * np.pi * 18 * t)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.005, 0.25) * 0.45
    if kind == 'click':         # a finger on a phone screen
        n = int(0.08 * SR); t = tt(n)
        return band(n, 2000, 9000) * np.exp(-t * 300) * 0.8 + np.sin(2 * np.pi * 1320 * t) * np.exp(-t * 60) * 0.3
    if kind == 'tap':           # the lens' soft footfall
        n = int(0.06 * SR); t = tt(n)
        return band(n, 1500, 6000) * np.exp(-t * 160) * 0.4
    if kind == 'door':
        n = int(0.6 * SR)
        cr = band(n, 500, 2500) * (np.abs(band(n, 8, 30)) > 0.6) * env(n, 0.05, 0.3) * 0.4
        m = int(0.05 * SR); latch = np.zeros(n); latch[:m] = band(m, 2000, 8000) * np.exp(-tt(m) * 200)
        return cr + latch * 0.6
    if kind == 'chime':
        a = bell(93, 1.6); b = np.pad(bell(97, 1.6), (int(0.09 * SR), 0))[: len(a)]
        return a * 0.5 + b * 0.45
    if kind == 'ding':
        return bell(96, 1.4) * 0.6
    if kind == 'buzz':          # the wrong price: a gentle two-tone "nuh-uh"
        out = np.zeros(int(0.5 * SR))
        for k, m in enumerate((64, 60)):
            n = int(0.16 * SR); t = tt(n); a = int(k * 0.18 * SR)
            out[a:a + n] += np.sign(np.sin(2 * np.pi * hz(m) * t)) * env(n, 0.005, 0.08) * 0.18
        return out
    if kind == 'swish':
        n = int(0.3 * SR); x = np.linspace(0, 1, n)
        return band(n, 1500, 8000) * np.sin(np.pi * x) ** 3 * 0.5
    if kind == 'tube':          # the request shooting through the pneumatic tube
        d = 0.5; n = int(d * SR); x = tt(n) / d
        return band(n, 600, 5000) * np.sin(np.pi * x) ** 2 * 0.5 + np.sin(2 * np.pi * np.cumsum(300 + 900 * x) / SR) * np.sin(np.pi * x) ** 2 * 0.12
    if kind in ('nope', 'blip', 'hmm'):   # the robot's voice
        seq = {'nope': (79, 72), 'blip': (79, 86), 'hmm': (74, 76, 78)}[kind]
        out = np.zeros(int(0.6 * SR))
        for k, m in enumerate(seq):
            n = int(0.09 * SR); t = tt(n); a = int(k * 0.12 * SR)
            out[a:a + n] += (np.sign(np.sin(2 * np.pi * hz(m) * t)) * 0.5 + np.sin(2 * np.pi * hz(m) * t) * 0.5) * env(n, 0.003, 0.05) * 0.25
        return out
    if kind == 'tick':          # a check or a seal popping up, climbing the scale
        f = hz(PENTA[min(e.get('v', 0), len(PENTA) - 1)]); n = int(0.18 * SR); t = tt(n)
        return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 22) * 0.35
    return M.sfx(kind, e)       # lamp, pop, flip, stamp


GAIN = {'page': 0.45, 'flap': 0.4, 'creak': 0.35, 'shut': 0.7, 'hop': 0.32, 'boing': 0.32, 'click': 0.4, 'tap': 0.25, 'door': 0.35,
        'chime': 0.32, 'ding': 0.3, 'buzz': 0.4, 'swish': 0.35, 'tube': 0.4, 'nope': 0.5, 'blip': 0.45, 'hmm': 0.4, 'tick': 0.3,
        'lamp': 0.5, 'pop': 0.32, 'flip': 0.35, 'stamp': 0.75}


def main():
    work, voice_path = sys.argv[1], sys.argv[2]
    data = json.load(open(f"{work}/events.json"))
    total = data['duration']; events = data['events']
    n = int(total * SR) + 1
    music = np.zeros((n, 2)); sfx = np.zeros((n, 2)); send = np.zeros((n, 2))

    def put(buf, x, start, gain=1.0, pan=0.0, verb=0.0):
        a = int(round(start * SR))
        if a >= n or start < 0:
            return
        x = x[: n - a]
        l = x * gain * np.cos((pan + 1) * np.pi / 4); r = x * gain * np.sin((pan + 1) * np.pi / 4)
        buf[a:a + len(x), 0] += l; buf[a:a + len(x), 1] += r
        if verb:
            send[a:a + len(x), 0] += l * verb; send[a:a + len(x), 1] += r * verb

    V = lambda t: t + LEAD      # voice time -> film time

    # cold open: the lamp, a warm chord, the music box
    put(music, pad([50, 57, 62, 66, 69], 3.6, bright=0.2), V(-0.25), 0.16, verb=0.4)
    for dt, m in ((0.05, 74), (0.35, 78), (0.65, 81), (0.95, 86), (1.6, 85), (2.2, 81)):
        put(music, bell(m + 12, 1.2), V(dt), 0.07, 0.25, verb=0.6)

    # the groove: 8ths on the beat grid from the tap, with the sections the film needs
    def level(t):              # voice time -> intensity (0 = out)
        if t < 3.1 or 12.2 <= t < 12.95 or 35.45 <= t < 38.3 or t >= 43.7:
            return 0.0
        if t < 10.7: return 0.6
        if t < 12.2: return 0.75
        if t < 16.2: return 0.45
        if t < 19.4: return 0.55
        if t < 29.95: return 0.8
        if t < 35.45: return 1.0
        if t < 39.4: return 0.7
        return 0.5
    prog = ['D', 'Bm', 'G', 'A']
    step = BEAT / 2; s = 0
    while True:
        st = 3.1 + s * step
        if st >= 44.0:
            break
        q = s % 8; bar = s // 8; ch = prog[bar % 4]; s += 1
        lv = level(st)
        if lv <= 0:
            continue
        if q in (0, 4):
            put(music, kick(), V(st), 0.24 * lv)
        if lv >= 0.8 and q in (2, 6):
            put(music, M.clap(), V(st), 0.07 * lv, 0.15, verb=0.3)
        put(music, tick_hat(), V(st), (0.04 if q % 2 else 0.06) * lv, 0.3 if q % 2 else -0.25)
        if q % 2 == 0:
            put(music, bass(ROOTS[ch] + (7 if q == 4 else 0), BEAT * 0.9), V(st), 0.2 * lv)
        notes = CHORDS[ch]
        put(music, pluck(notes[(q * 2 + bar) % 4] + 12, 0.3, bright=0.6 + 0.3 * lv), V(st), 0.05 * lv, -0.35 if q % 2 else 0.35, verb=0.35)
        if lv >= 1.0 and q % 4 == 2:
            put(music, M.hat(True), V(st), 0.03, 0.3)
    # pads, one chord a bar where the groove runs
    t = 3.1; k = 0
    while t < 43.7:
        if level(t) > 0:
            put(music, pad(CHORDS[prog[k % 4]], BAR + 0.8), V(t), 0.07, verb=0.4)
        t += BAR; k += 1

    # the door: a swell and a resolve
    put(music, riser(1.1, 1400), V(10.75), 0.05)
    put(music, pad([50, 62, 66, 69, 74, 78], 2.4, bright=0.3), V(11.8), 0.12, verb=0.5)
    # the name: a little fanfare in the music box
    for dt, m in ((0.0, 74), (0.18, 78), (0.36, 81), (0.6, 86)):
        put(music, bell(m + 12, 1.0), V(12.95 + dt), 0.07, -0.2, verb=0.6)
    for dt, m in ((0.0, 81), (0.2, 86)):
        put(music, bell(m + 12, 1.0), V(14.2 + dt), 0.06, 0.2, verb=0.6)
    # the stats: lift into each number
    for c in (29.95, 32.5, 33.98):
        put(music, riser(0.8, 1600), V(c - 0.8), 0.05)
    put(music, M.impact(False), V(33.98), 0.18)
    # night: the music box alone over a low pad
    put(music, pad([47, 54, 59, 62, 66], 3.2, bright=0.0), V(35.45), 0.14, verb=0.6)
    for dt, m in ((0.3, 83), (0.9, 81), (1.5, 78), (2.1, 81)):
        put(music, bell(m + 12, 1.3), V(35.45 + dt), 0.055, 0.2, verb=0.7)
    put(music, riser(1.2, 2000), V(37.1), 0.07)
    # it just arrives: the whole band lands on D
    put(music, pad([38, 50, 57, 62, 66, 69, 74], 3.4, bright=0.4), V(38.3), 0.16, verb=0.6)
    for dt, m in ((0.0, 86), (0.12, 90), (0.24, 93), (0.4, 98)):
        put(music, bell(m, 1.4), V(38.3 + dt), 0.06, 0.15, verb=0.6)
    # let's talk: the last chord, then the lamp goes out
    put(music, pad([43, 55, 59, 62, 67], 2.4, bright=0.2), V(39.4), 0.1, verb=0.5)
    put(music, pad([45, 57, 61, 64, 69], 2.0, bright=0.2), V(40.6), 0.1, verb=0.5)
    put(music, pad([38, 50, 57, 62, 66, 69, 74], 3.6, bright=0.35), V(41.6), 0.16, verb=0.6)
    for dt, m in ((0.0, 74), (0.25, 78), (0.5, 81), (0.75, 86), (1.3, 90)):
        put(music, bell(m + 12, 1.6), V(41.62 + dt), 0.06, 0.2, verb=0.7)

    # foley from the film's cue list (already in film time)
    for e in events:
        g = GAIN.get(e['type'], 0.3)
        pan = float(np.clip((e.get('x', 0) or 0) / 20, -0.5, 0.5))
        put(sfx, fx(e['type'], e), e['t'], g, pan, verb=0.2)

    wet = reverb(send) * np.max(np.abs(send)) * 0.55

    # the voice, and the music ducking under it
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', voice_path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    vo = np.frombuffer(raw, np.float32).astype(np.float64)
    vo *= 0.89 / np.max(np.abs(vo))
    voice = np.zeros(n); a = int(LEAD * SR); voice[a:a + len(vo)] = vo[: n - a]
    win = int(0.05 * SR)
    rms = np.sqrt(np.convolve(voice ** 2, np.ones(win) / win, 'same'))
    lvl = np.clip(rms / 0.12, 0, 1)
    duck = np.zeros(n); g = 0.0; att = 1 - np.exp(-1 / (0.03 * SR)); rel = 1 - np.exp(-1 / (0.35 * SR))
    for i in range(0, n, 64):                       # block-wise envelope follower
        tgt = lvl[i]; g += (tgt - g) * (att if tgt > g else rel) * 64
        g = min(max(g, 0), 1); duck[i:i + 64] = g
    music *= (1 - 0.5 * duck)[:, None]

    bed = music + wet
    mix = bed + sfx * 0.9 + voice[:, None] * 1.0
    tail = np.clip((total - np.arange(n) / SR) / 0.6, 0, 1)
    mix *= tail[:, None]
    mix = np.tanh(mix * 1.1) / np.tanh(1.1)
    mix *= 0.9 / np.max(np.abs(mix))
    pre = f"{work}/mix-pre.wav"
    sf.write(pre, mix.astype(np.float32), SR, subtype='PCM_24')

    # two-pass loudness to -14 LUFS, true peak -1.5 dB
    meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', pre, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(meas[meas.rindex('{'):meas.rindex('}') + 1])
    af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
          f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', pre, '-af', af, '-ar', str(SR), f"{work}/mix.wav"], check=True)
    print(f"mix written: {total:.2f}s, {len(events)} cues, input {j['input_i']} LUFS -> -14")


if __name__ == '__main__':
    main()
