# THE BUG: launch film

A 39-second, 1080x1350 (LinkedIn 4:5) film. A bug sneaks through the portfolio, rebuilt as a pop-up paper world and shot like
macro photography: the name pops up, the bug nibbles a receipt total, hides from a data scan, gets catapulted by an AI agent's
refusal, is stopped by a REJECT gate at 101, hides under the Agentblazer Legend sticker, is found under a crosshair, and ends
taped into the log beside the 1947 "first actual case of bug being found".

Everything is code: three.js for the picture (real 3D, soft shadows, depth of field, bloom, grain), numpy for the score and foley.

```
cd scripts/launch && npm install                       # three, opentype.js (Playwright comes from ../film)
node render.mjs --work <dir> --res 0.5 --preview 1,9.5,30.6   # quick half-size stills
node render.mjs --work <dir> --events                  # sound cues + bug motion -> <dir>/events.json
python music.py <dir>                                  # -> <dir>/mix.wav (needs numpy, soundfile)
node render.mjs --work <dir>                           # every frame -> <dir>/frames (resumable; --from/--to/--step/--offset to split)
node render.mjs --work <dir> --encode                  # -> <dir>/the-bug.mp4
```

`assets/anybody-900-125.typeface.json` is Anybody (OFL) instanced at weight 900, width 125 with fonttools, converted by
`make-font.mjs`. Rendering is deterministic: every frame is a pure function of its time.
