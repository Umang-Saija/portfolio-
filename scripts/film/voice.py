"""Synthesise the intro voiceover line by line with Kokoro v1.0 and write a timed, room-treated voice track.

usage: python voice.py <model.onnx> <voices.npz> <script.json> <out-dir>

<model.onnx> is Kokoro-82M v1.0 (onnx-community export); <voices.npz> holds the v1.0 voice packs (510x1x256 each).
script.json "voice" picks a blend of voices, the speed, and the phoneme language (en-gb suits an Indian accent).
Writes <out-dir>/voice.wav (48 kHz mono, whole film length) and <out-dir>/timing.json (start/end of every line).
"""

import json
import subprocess
import sys

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

SR_MODEL = 24000
OUT_SR = 48000

# Dry text-to-speech sounds synthetic largely because it is too clean. This chain gives it body (low-mid warmth),
# presence, softer sibilance, gentle compression and the early reflections of a small room.
ROOM = ",".join(
    [
        f"aresample={OUT_SR}",
        "highpass=f=70",
        "equalizer=f=170:t=q:w=0.9:g=2.5",
        "equalizer=f=3000:t=q:w=1.2:g=1.5",
        "equalizer=f=7800:t=q:w=1.6:g=-3",
        "acompressor=threshold=0.1:ratio=2.5:attack=8:release=150:makeup=1.5",
        "aecho=0.85:0.6:19|31|47:0.14|0.10|0.07",
    ]
)


def trim(x, thresh=0.004, pad=0.05):
    """Cut leading/trailing near-silence, keeping a short pad so consonants are not clipped."""
    idx = np.where(np.abs(x) > thresh)[0]
    if idx.size == 0:
        return x
    a = max(0, idx[0] - int(pad * SR_MODEL))
    b = min(len(x), idx[-1] + int(pad * SR_MODEL))
    return x[a:b]


def style_for(kokoro, blend):
    """Weighted mix of voice packs, e.g. {"hm_psi": 0.6, "am_michael": 0.4}."""
    total = sum(blend.values())
    return sum(kokoro.get_voice_style(name) * (w / total) for name, w in blend.items()).astype(np.float32)


def main():
    model, voices, script_path, out_dir = sys.argv[1:5]
    script = json.load(open(script_path))
    v = script["voice"]
    kokoro = Kokoro(model, voices)
    style = style_for(kokoro, v["blend"])

    clips, timing = [], []
    t = script["leadIn"]
    for i, line in enumerate(script["lines"]):
        samples, _ = kokoro.create(
            line["say"], voice=style, speed=v["speed"], lang=v["lang"],
            sentence_pause=v.get("sentencePause", 0.28), clause_pause=v.get("clausePause", 0.12),
        )
        x = trim(np.asarray(samples, dtype=np.float32))
        dur = len(x) / SR_MODEL
        clips.append((t, x))
        timing.append({"i": i, "scene": line["scene"], "show": line["show"], "start": round(t, 3), "end": round(t + dur, 3)})
        t += dur + line.get("after", script["gap"])

    total = t - script["lines"][-1].get("after", script["gap"]) + script["tail"]
    track = np.zeros(int(np.ceil(total * SR_MODEL)) + 1, dtype=np.float32)
    for start, x in clips:
        a = int(round(start * SR_MODEL))
        track[a : a + len(x)] += x
    track *= 0.7 / (float(np.max(np.abs(track))) or 1.0)

    raw = f"{out_dir}/voice-raw.wav"
    sf.write(raw, track, SR_MODEL, subtype="PCM_16")
    subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", raw, "-af", ROOM, "-ac", "1", "-ar", str(OUT_SR),
         "-c:a", "pcm_s16le", f"{out_dir}/voice.wav"],
        check=True,
    )
    processed, _ = sf.read(f"{out_dir}/voice.wav", dtype="float32")
    sf.write(f"{out_dir}/voice.wav", processed * (0.89 / (float(np.max(np.abs(processed))) or 1.0)), OUT_SR, subtype="PCM_16")

    json.dump({"total": round(total, 3), "lines": timing}, open(f"{out_dir}/timing.json", "w"), indent=2)
    print(json.dumps({"total": round(total, 3), "lines": [(l["scene"], l["start"], l["end"]) for l in timing]}))


if __name__ == "__main__":
    main()
