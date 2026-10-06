# Intro film

The 47-second intro film in the Film section (`public/assets/v4/film/`) is generated from this folder:

| File | What it does |
|---|---|
| `script.json` | The narration and voice settings. `say` is what the voice reads (respelled where it mispronounces, e.g. "Oomung", "Q A", "I S T Q B"); `show` is the correct text used for captions. |
| `voice.py` | Synthesises each line with **Kokoro v1.0** in English, using a blend of an Indian male voice and an English male voice (`hm_psi` 60% + `am_michael` 40%) with British phonemes, then gives it a light "recorded in a room" treatment (warmth, presence, gentle compression, early reflections). Writes `voice.wav` + `timing.json`. |
| `music.py` | Synthesises a light music bed (D major, 92 BPM, pads, plucks, a soft shaker; nothing to license), sits it about 10 to 13 dB under the voice, adds a quiet room tone, writes `mix.wav`. |
| `film.html` | The visuals: seven colour sheets in the site's "The Drop" style, one per line, timed from `timing.json`, driven by a paused GSAP timeline. |
| `render.mjs` | Opens `film.html` in headless Chromium, seeks frame by frame (30 fps), pipes PNGs to ffmpeg, then writes `intro-720.mp4`, `intro-720.webm`, `poster.webp` and `intro.en.vtt`. |

The voice is synthetic (Kokoro, Apache-2.0), not Umang's own. A recorded voiceover can replace `voice.wav` at any time.

## Regenerate

Needs Python 3 with `pip install kokoro-onnx soundfile numpy`, Node 20+ and ffmpeg. The model files are not in the repo:

- **Model** (92 MB): the npm package `kokoro-q8-shards` holds `model_quantized.onnx` from onnx-community/Kokoro-82M-v1.0-ONNX in six parts.
  Join them with `cat kokoro-q8.part{0..5}.bin > model_quantized.onnx` (sha256 `fbae9257…a1478`).
- **Voices**: the npm package `kokoro-js` ships every v1.0 voice as `voices/<name>.bin` (510×1×256 float32). Pack them into one
  `voices.npz` with numpy (`np.savez(path, **{name: np.fromfile(bin, np.float32).reshape(510, 1, 256)})`).

```bash
cd scripts/film
npm install                                  # playwright-core for the renderer (Chromium must be installed)
WORK=/tmp/film && mkdir -p $WORK
python voice.py /path/to/model_quantized.onnx /path/to/voices.npz script.json $WORK
python music.py $WORK
node render.mjs --work $WORK --preview 2.6,13,21   # optional stills to check layout
node render.mjs --work $WORK                        # full render, about 4 minutes
cp $WORK/{intro-720.mp4,intro-720.webm,poster.webp,intro.en.vtt} ../../public/assets/v4/film/
```

If the length changes, update the durations in `src/components/Film.jsx` and `src/components/Hero.jsx`.
