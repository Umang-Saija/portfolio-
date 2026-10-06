"""Generate a soft music bed for the intro film, ducked under the voice, and mix the final audio.

usage: python music.py <out-dir>      (reads <out-dir>/voice.wav and <out-dir>/timing.json)

Writes <out-dir>/music.wav (stereo bed) and <out-dir>/mix.wav (voice + bed, stereo, 48 kHz).
Everything is synthesised here (sines, filtered noise), so there is nothing to license.
"""

import json
import sys

import numpy as np
import soundfile as sf

SR = 48000
BPM = 92
BED_LEVEL = 2.4  # music sits about 11-12 dB under the (room-treated) voice: present enough to soften it, never in the way
BEAT = 60 / BPM
rng = np.random.default_rng(7)


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def env_adsr(n, a, r, sustain=1.0):
    """Attack/release envelope in seconds over n samples."""
    t = np.arange(n) / SR
    e = np.minimum(1.0, t / max(a, 1e-3)) * sustain
    rel = np.clip((n / SR - t) / max(r, 1e-3), 0, 1)
    return e * rel


def pad_voice(freq, n):
    """Warm pad tone: three slightly detuned sines plus a quiet octave, with slow vibrato."""
    t = np.arange(n) / SR
    vib = 1 + 0.0015 * np.sin(2 * np.pi * 0.23 * t)
    out = np.zeros(n, dtype=np.float64)
    for det, amp in ((-0.0035, 0.33), (0.0, 0.4), (0.0035, 0.33)):
        out += amp * np.sin(2 * np.pi * freq * (1 + det) * vib * t + rng.uniform(0, 6.28))
    out += 0.08 * np.sin(2 * np.pi * freq * 2 * t)
    return out


def pluck(freq, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * freq * 2 * t) + 0.08 * np.sin(2 * np.pi * freq * 3 * t)
    return tone * np.exp(-t * 7.5) * np.minimum(1, t / 0.004)


def whoosh(dur=0.7):
    """Filtered-noise swell used on scene changes."""
    n = int(dur * SR)
    noise = rng.standard_normal(n)
    spec = np.fft.rfft(noise)
    f = np.fft.rfftfreq(n, 1 / SR)
    spec *= np.exp(-((np.log(f + 1) - np.log(1800)) ** 2) / 1.2)  # band around 1.8 kHz
    x = np.fft.irfft(spec, n)
    t = np.linspace(0, 1, n)
    x *= np.sin(np.pi * t) ** 2
    return x / (np.max(np.abs(x)) + 1e-9)


def shaker(dur=0.09):
    """Short high band of noise with a fast decay."""
    n = int(dur * SR)
    spec = np.fft.rfft(rng.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spec *= np.exp(-((f - 7500) / 2500) ** 2)
    x = np.fft.irfft(spec, n) * np.exp(-np.arange(n) / SR * 45)
    return x / (np.max(np.abs(x)) + 1e-9)


def place(buf, x, start, gain=1.0, pan=0.0):
    a = int(start * SR)
    if a >= buf.shape[0]:
        return
    x = x[: buf.shape[0] - a]
    left, right = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[a : a + len(x), 0] += x * gain * left
    buf[a : a + len(x), 1] += x * gain * right


def main():
    out = sys.argv[1]
    timing = json.load(open(f"{out}/timing.json"))
    voice, vsr = sf.read(f"{out}/voice.wav", dtype="float32")
    assert vsr == SR
    total = timing["total"]
    n = int(total * SR) + 1
    bed = np.zeros((n, 2))

    # I-vi-IV-V in D: Dmaj9, Bm9, Gmaj9, A6/9. Each chord lasts 2 bars.
    chords = [
        [50, 57, 61, 64, 66],
        [47, 54, 57, 61, 62],
        [43, 50, 54, 57, 62],
        [45, 52, 57, 59, 64],
    ]
    bar = 4 * BEAT
    t, k = 0.0, 0
    while t < total:
        dur = min(2 * bar, total - t) + 1.6
        ch = chords[k % 4]
        m = int(dur * SR)
        e = env_adsr(m, 1.4, 1.6)
        tone = sum(pad_voice(hz(note), m) * (0.55 if j == 0 else 0.32) for j, note in enumerate(ch))
        place(bed, tone * e, t, gain=0.044, pan=0.0)
        place(bed, np.sin(2 * np.pi * hz(ch[0] - 12) * np.arange(m) / SR) * e, t, gain=0.05)  # soft sub
        # Arpeggio from the second chord on: eighth notes, gently panned.
        if t >= 2 * bar - 0.01:
            pattern = [ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[4] + 12, ch[3] + 12, ch[2] + 12, ch[4] + 12, ch[1] + 24]
            for s in range(16):
                st = t + s * BEAT / 2
                if st > total - 1.5:
                    break
                place(bed, pluck(hz(pattern[s % 8]), 0.6), st, gain=0.03, pan=0.45 if s % 2 else -0.45)
                # Soft shaker on the off-beats gives the bed a light pulse.
                if s % 2:
                    place(bed, shaker(), st, gain=0.016, pan=0.25)
        t += 2 * bar
        k += 1

    for line in timing["lines"][1:]:
        place(bed, whoosh(), max(0, line["start"] - 0.45), gain=0.024)

    # Duck the bed under speech: follow the voice envelope with a fast attack and slow release.
    win = int(0.05 * SR)
    rms = np.sqrt(np.convolve(voice.astype(np.float64) ** 2, np.ones(win) / win, mode="same"))
    target = np.clip(rms / 0.05, 0, 1)
    duck = np.empty_like(target)
    g = 0.0
    att, rel = np.exp(-1 / (0.03 * SR)), np.exp(-1 / (0.45 * SR))
    for i, v in enumerate(target):
        g = att * g + (1 - att) * v if v > g else rel * g + (1 - rel) * v
        duck[i] = g
    duck = np.pad(duck, (0, max(0, n - len(duck))))[:n]
    bed *= (1 - 0.5 * duck)[:, None]

    # Fade in over 0.6 s and out over the last 2.2 s.
    tt = np.arange(n) / SR
    bed *= (np.minimum(1, tt / 0.6) * np.clip((total - tt) / 2.2, 0, 1))[:, None]

    # Room tone: a very quiet, dark noise floor so the gaps between lines are never digital silence.
    room = np.fft.irfft(np.fft.rfft(rng.standard_normal(n)) / np.sqrt(1 + np.fft.rfftfreq(n, 1 / SR) / 300), n)
    room *= 10 ** (-62 / 20) / (np.sqrt(np.mean(room ** 2)) + 1e-12)
    v = np.pad(voice, (0, max(0, n - len(voice))))[:n] + room
    mix = bed * BED_LEVEL + np.stack([v, v], axis=1) * 0.9
    mix *= 0.95 / max(1e-9, np.max(np.abs(mix)))
    sf.write(f"{out}/music.wav", (bed / max(1e-9, np.max(np.abs(bed))) * 0.7).astype(np.float32), SR, subtype="PCM_16")
    sf.write(f"{out}/mix.wav", mix.astype(np.float32), SR, subtype="PCM_16")
    print(f"music + mix written, {total:.2f}s")


if __name__ == "__main__":
    main()
