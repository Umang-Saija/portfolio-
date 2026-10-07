import { createRenderer, loadFont, FPS } from './engine.js';
import { buildWorld, DURATION } from './world.js';

const BASE = '../../'; // repo root, relative to scripts/launch/film.html

window.build = async () => {
  await Promise.all([
    document.fonts.load('900 64px Anybody'), document.fonts.load('600 40px "Schibsted Grotesk"'), document.fonts.load('800 40px "Schibsted Grotesk"'),
    document.fonts.load('500 40px "JB Mono"'), document.fonts.load('800 40px "JB Mono"'), document.fonts.load('italic 600 40px "Schibsted Grotesk"'),
  ]);
  await loadFont('./assets/anybody-900-125.typeface.json');
  const { renderer, frame } = createRenderer(document.getElementById('gl'));
  const world = await buildWorld(BASE);
  window.renderAt = (t, bench) => {
    const look = world.update(t);
    if (bench) look.bench = true;
    frame(world.scene, world.camera, look);
    renderer.getContext().finish();
    return true;
  };
  window.__R = { renderer, world };
  window.__events = world.events.sort((a, b) => a.t - b.t);
  window.__motion = () => {
    const out = [];
    for (let f = 0; f < Math.ceil(DURATION * FPS); f += 1) { world.update(f / FPS); out.push(world.bugState()); }
    return out;
  };
  return { duration: DURATION, fps: FPS };
};
window.ready = () => true;
