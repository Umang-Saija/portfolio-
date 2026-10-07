"""Lay the voiceover out on the film's own timeline: each line is cut from the recording and placed after a chosen pause,
so the picture gets the breaths a generated voice leaves out.

usage: python assemble.py voice/nobody.json <out-dir>     writes <out-dir>/voice.wav, timing.json (lines + words, film time)
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 48000
spec_path, out = sys.argv[1], Path(sys.argv[2])
spec = json.load(open(spec_path))
here = Path(spec_path).parent
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(here / spec["source"]), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype=np.float32).copy()
words = json.load(open(here / "nobody-words.json"))

def fade(seg, n=int(0.012 * SR)):
    seg = seg.copy(); n = min(n, len(seg) // 2)
    seg[:n] *= np.linspace(0, 1, n); seg[-n:] *= np.linspace(1, 0, n); return seg

pieces, lines, t = [], [], spec["leadIn"]
for L in spec["lines"]:
    t += L["gap"]
    s, e = L["src"]
    parts = [(s, e)]
    if "split" in L:                       # stretch one pause inside the line
        a, b, g = L["split"]; parts = [(s, a), (b, e)]
    start = t; mapping = []
    for k, (ps, pe) in enumerate(parts):
        if k: t += L["split"][2]
        seg = fade(x[int(ps * SR):int(pe * SR)])
        pieces.append((t, seg)); mapping.append((ps, pe, t))
        t += pe - ps
    ws = []
    for w in words:
        mid = (w["s"] + w["e"]) / 2
        for ps, pe, ft in mapping:
            if ps - 0.05 <= mid <= pe + 0.05:
                ws.append({"w": w["w"], "s": round(ft + max(0, w["s"] - ps), 3), "e": round(ft + min(pe, w["e"]) - ps, 3)}); break
    lines.append({"i": len(lines), "key": L["key"], "show": L["show"], "start": round(start, 3), "end": round(t, 3), "words": ws})
total = t + spec["tail"]
track = np.zeros(int(np.ceil(total * SR)), dtype=np.float32)
for at, seg in pieces:
    a = int(round(at * SR)); track[a:a + len(seg)] += seg[: len(track) - a]
track *= 0.89 / float(np.max(np.abs(track)))
out.mkdir(parents=True, exist_ok=True)
sf.write(out / "voice.wav", track, SR, subtype="PCM_16")
json.dump({"total": round(total, 3), "lines": lines}, open(out / "timing.json", "w"), indent=1)
print(f"voice laid out: {total:.2f}s, {len(lines)} lines, {sum(len(l['words']) for l in lines)} words")
for l in lines: print(f"{l['start']:6.2f}-{l['end']:6.2f} {l['key']:8s} {l['show'][:60]}")
