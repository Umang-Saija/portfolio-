import { createRoot } from 'react-dom/client';
import '../styles/tokens.css';
import './blog.css';

/**
 * Blog pages are static HTML (readable with JavaScript off, and by every crawler and link preview). This script only
 * mounts the interactive widgets into their placeholders, wires the film, and runs the reading meter.
 * A placeholder's children are its no-JavaScript fallback; React replaces them.
 */
const widgets = {
  receipt: () => import('./widgets/Receipt'),
  console: () => import('./widgets/FloatConsole'),
  dial: () => import('./widgets/RoundingDial'),
  split: () => import('./widgets/SplitLab'),
  tax: () => import('./widgets/TaxToggle'),
  drift: () => import('./widgets/DriftSim'),
  kit: () => import('./widgets/TestKit'),
  // How to test an AI agent
  asktwice: () => import('./widgets/AskTwice'),
  traces: () => import('./widgets/TraceCheck'),
  redteam: () => import('./widgets/RedTeam'),
  reliability: () => import('./widgets/Reliability'),
  agentkit: () => import('./widgets/AgentKit'),
  // love reacts, on every note
  love: () => import('./widgets/Love'),
  'love-pill': () => import('./widgets/LovePill'),
  'love-count': () => import('./widgets/LoveCount'),
};

document.querySelectorAll('[data-widget]').forEach(async (el) => {
  const load = widgets[el.dataset.widget];
  if (!load) return;
  const { default: Widget } = await load();
  el.classList.add('is-live');
  createRoot(el).render(<Widget {...el.dataset} />);
});

// The film downloads nothing until Play (preload="none"); native controls take over once it plays.
document.querySelectorAll('[data-film]').forEach((fig) => {
  const video = fig.querySelector('video');
  const btn = fig.querySelector('.film__play');
  if (!video || !btn) return;
  btn.hidden = false;
  btn.addEventListener('click', async () => {
    fig.classList.add('is-playing');
    btn.hidden = true;
    video.controls = true;
    try { await video.play(); } catch { /* the browser shows its own play control */ }
  });
});

// Reading meter: how far down the article, and roughly how many minutes are left at 230 words a minute.
const article = document.querySelector('[data-article]');
const bar = document.querySelector('.read__bar i');
const left = document.querySelector('.read__left');
if (article && bar) {
  const words = article.textContent.trim().split(/\s+/).length;
  let raf = 0;
  const update = () => {
    raf = 0;
    const r = article.getBoundingClientRect();
    const span = Math.max(1, r.height - window.innerHeight * 0.6);
    const p = Math.min(1, Math.max(0, -r.top / span));
    bar.style.transform = `scaleX(${p})`;
    if (left) {
      const mins = Math.ceil((words * (1 - p)) / 230);
      left.textContent = p >= 0.98 ? 'Done' : `${mins} min left`;
    }
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

// Copy a heading's link: every h2 in the article has an id, and its # button copies the URL to it.
document.querySelectorAll('.post h2[id]').forEach((h) => {
  const a = document.createElement('a');
  a.href = `#${h.id}`;
  a.className = 'post__anchor';
  a.setAttribute('aria-label', `Link to “${h.textContent}”`);
  a.textContent = '#';
  h.append(a);
});
