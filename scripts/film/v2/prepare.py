"""Turn a recorded or generated voiceover into the film's voice track and timing.

usage: python prepare.py <voice.mp3> <lines.json> <out-dir> [--offset 1.4] [--tail 2.8]

lines.json lists the sentences in order as {"scene": ..., "show": ...}. Speech segments are found with ffmpeg's
silencedetect; if there are more segments than sentences, the closest-together ones are merged until they match.
Writes <out-dir>/voice.wav (48 kHz mono, shifted by --offset so the opening animation has a moment first) and
<out-dir>/timing.json in film time.
"""

import json
import re
import subprocess
import sys

import numpy as np
import soundfile as sf

SR = 48000


def flag(name, default):
    return float(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


def speech_segments(path):
    log = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", path, "-af", "silencedetect=noise=-38dB:d=0.28", "-f", "null", "-"],
        capture_output=True, text=True,
    ).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    dur = float(re.search(r"Duration: (\d+):(\d+):([\d.]+)", log).groups()[2]) + 60 * float(
        re.search(r"Duration: (\d+):(\d+):", log).groups()[1]
    )
    segs, cur = [], 0.0
    for s, e in zip(starts, ends + [dur] * (len(starts) - len(ends))):
        if s - cur > 0.15:
            segs.append([cur, s])
        cur = e
    if dur - cur > 0.15:
        segs.append([cur, dur])
    return segs


def main():
    mp3, lines_path, out = sys.argv[1:4]
    offset, tail = flag("--offset", 1.4), flag("--tail", 2.8)
    lines = json.load(open(lines_path))

    segs = speech_segments(mp3)
    while len(segs) > len(lines):  # merge across the shortest pause
        gaps = [segs[i + 1][0] - segs[i][1] for i in range(len(segs) - 1)]
        i = int(np.argmin(gaps))
        segs[i:i + 2] = [[segs[i][0], segs[i + 1][1]]]
    if len(segs) != len(lines):
        raise SystemExit(f"found {len(segs)} speech segments for {len(lines)} sentences; adjust the pauses")

    # Decode to 48 kHz mono and trim the true end of speech precisely.
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).copy()
    loud = np.where(np.abs(x) > 0.01)[0]
    segs[-1][1] = min(segs[-1][1], loud[-1] / SR + 0.05) if loud.size else segs[-1][1]
    segs[0][0] = max(segs[0][0], loud[0] / SR - 0.03) if loud.size else segs[0][0]

    total = offset + segs[-1][1] + tail
    track = np.zeros(int(np.ceil(total * SR)), dtype=np.float32)
    a = int(offset * SR)
    track[a:a + len(x)] = x[: len(track) - a]
    track *= 0.89 / (float(np.max(np.abs(track))) or 1.0)
    sf.write(f"{out}/voice.wav", track, SR, subtype="PCM_16")

    timing = {
        "total": round(total, 3),
        "lines": [
            {"i": i, "scene": l["scene"], "show": l["show"], "start": round(offset + s, 3), "end": round(offset + e, 3)}
            for i, (l, (s, e)) in enumerate(zip(lines, segs))
        ],
    }
    json.dump(timing, open(f"{out}/timing.json", "w"), indent=2)
    for l in timing["lines"]:
        print(f'{l["start"]:6.2f} - {l["end"]:6.2f}  {l["scene"]:8} {l["show"]}')
    print("total", timing["total"])


if __name__ == "__main__":
    main()
