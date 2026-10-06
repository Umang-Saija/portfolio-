# Intro film

The 44-second intro film in the Film section (`public/assets/v4/film/`) is generated from this folder:

| File | What it does |
|---|---|
| `script.json` | The narration. `say` is what the voice reads (respelled where the voice mispronounces, e.g. "Oomung", "Q A", "I S T Q B"); `show` is the correct text used for captions. |
| `voice.py` | Synthesises each line with the open **Kokoro** voice (`am_michael`) via `sherpa-onnx`, trims it, places it on a timeline and writes `voice.wav` + `timing.json`. |
| `music.py` | Synthesises a soft music bed (D major, 92 BPM; nothing to license), ducks it about 15 dB under the voice, writes `mix.wav`. |
| `film.html` | The visuals: seven colour sheets in the site's "The Drop" style, one per line, timed from `timing.json`, driven by a paused GSAP timeline. |
| `render.mjs` | Opens `film.html` in headless Chromium, seeks frame by frame (30 fps), pipes PNGs to ffmpeg, then writes `intro-720.mp4`, `intro-720.webm`, `poster.webp` and `intro.en.vtt`. |

The voice is synthetic (Kokoro, Apache-2.0). It is not Umang's own voice; a recorded voiceover can replace
`voice.wav` at any time, keeping the same timing.

## Regenerate

Needs Python 3 with `pip install sherpa-onnx numpy soundfile`, Node 20+, ffmpeg, and the Kokoro English model
(`kokoro-int8-en-v0_19`: `model.int8.onnx`, `voices.bin`, `tokens.txt`, `espeak-ng-data/`). The model is not in the repo
(about 140 MB); one source is the `n8n-nodes-ttsbro` npm package, which ships it under `kokoro-int8-en-v0_19/`.

```bash
cd scripts/film
npm install                                  # playwright-core for the renderer (Chromium must be installed)
WORK=/tmp/film && mkdir -p $WORK
python voice.py /path/to/kokoro-int8-en-v0_19 script.json $WORK
python music.py $WORK
node render.mjs --work $WORK --preview 2.6,10,18,24   # optional stills to check layout
node render.mjs --work $WORK                          # full render, about 3 minutes
cp $WORK/{intro-720.mp4,intro-720.webm,poster.webp,intro.en.vtt} ../../public/assets/v4/film/
```

If the length changes, update the durations in `src/components/Film.jsx` and `src/components/Hero.jsx`.
