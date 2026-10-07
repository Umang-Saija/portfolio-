import { createRenderer, W, H } from './post.js';
import { loadFont } from './kit.js';
import { buildScenes } from './scenes.js';

window.build = async (timing) => {
  await Promise.all([document.fonts.load('900 64px Anybody'), document.fonts.load('500 20px "Schibsted Grotesk"'), document.fonts.load('800 40px "JB Mono"'), document.fonts.load('500 40px "JB Mono"')]);
  await loadFont('./assets/anybody-900-125.typeface.json');
  const { renderer, frame } = createRenderer(document.getElementById('gl'));
  const film = await buildScenes(renderer, timing, W, H);
  window.renderAt = (t) => { const look = film.update(t); frame(film.scene, film.camera, look); renderer.getContext().finish(); return true; };
  window.__events = film.events.sort((a, b) => a.t - b.t);
  window.__T = film.T;
  return { duration: timing.total };
};
