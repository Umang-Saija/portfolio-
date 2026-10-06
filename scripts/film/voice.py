"""Synthesise the intro voiceover line by line with Kokoro (via sherpa-onnx) and write a timed voice track.

usage: python voice.py <kokoro-model-dir> <script.json> <out-dir>

Writes <out-dir>/voice.wav (48 kHz mono, whole film length) and <out-dir>/timing.json with each line's
start/end in seconds. The model dir must contain model.int8.onnx, voices.bin, tokens.txt and espeak-ng-data/.
"""

import json
import sys

import numpy as np
import sherpa_onnx
import soundfile as sf

OUT_SR = 48000


def trim(x, sr, thresh=0.004, pad=0.04):
    """Cut leading/trailing near-silence, keeping a short pad so consonants are not clipped."""
    idx = np.where(np.abs(x) > thresh)[0]
    if idx.size == 0:
        return x
    a = max(0, idx[0] - int(pad * sr))
    b = min(len(x), idx[-1] + int(pad * sr))
    return x[a:b]


def resample(x, sr_in, sr_out):
    if sr_in == sr_out:
        return x
    n = int(round(len(x) * sr_out / sr_in))
    return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)


def main():
    model_dir, script_path, out_dir = sys.argv[1:4]
    script = json.load(open(script_path))
    voice = script["voice"]

    tts = sherpa_onnx.OfflineTts(
        sherpa_onnx.OfflineTtsConfig(
            model=sherpa_onnx.OfflineTtsModelConfig(
                kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
                    model=f"{model_dir}/model.int8.onnx",
                    voices=f"{model_dir}/voices.bin",
                    tokens=f"{model_dir}/tokens.txt",
                    data_dir=f"{model_dir}/espeak-ng-data",
                ),
                num_threads=4,
                provider="cpu",
            ),
            max_num_sentences=1,
        )
    )

    clips, timing = [], []
    t = script["leadIn"]
    for i, line in enumerate(script["lines"]):
        audio = tts.generate(line["say"], sid=voice["speaker"], speed=voice["speed"])
        x = trim(np.asarray(audio.samples, dtype=np.float32), audio.sample_rate)
        x = resample(x, audio.sample_rate, OUT_SR)
        dur = len(x) / OUT_SR
        clips.append((t, x))
        timing.append({"i": i, "scene": line["scene"], "show": line["show"], "start": round(t, 3), "end": round(t + dur, 3)})
        t += dur + line.get("after", script["gap"])

    total = t - script["lines"][-1].get("after", script["gap"]) + script["tail"]
    track = np.zeros(int(np.ceil(total * OUT_SR)) + 1, dtype=np.float32)
    for start, x in clips:
        a = int(round(start * OUT_SR))
        track[a : a + len(x)] += x
    peak = float(np.max(np.abs(track))) or 1.0
    track *= 0.89 / peak  # about -1 dBFS before the final mix

    sf.write(f"{out_dir}/voice.wav", track, OUT_SR, subtype="PCM_16")
    json.dump({"total": round(total, 3), "lines": timing}, open(f"{out_dir}/timing.json", "w"), indent=2)
    print(json.dumps({"total": round(total, 3), "lines": [(l["scene"], l["start"], l["end"]) for l in timing]}))


if __name__ == "__main__":
    main()
