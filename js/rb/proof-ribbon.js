/** Credential shards — staggered entrance when section enters view */

import { runBorderGlowSweep } from './border-glow.js';

function playProofShardSweeps(section) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  section.querySelectorAll('.proof-ribbon-shard.border-glow-card').forEach((shard, i) => {
    setTimeout(() => runBorderGlowSweep(shard), 280 + i * 140);
  });
}

export function initProofRibbon() {
  const section = document.querySelector('.proof-ribbon');
  if (!section) return;

  if (window.matchMedia('(max-width: 768px)').matches) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    section.classList.add('is-animated');
    return;
  }

  if (section.classList.contains('is-animated')) return;

  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      section.classList.add('is-animated');
      playProofShardSweeps(section);
      io.disconnect();
    },
    { threshold: 0.18, rootMargin: '0px 0px -48px 0px' }
  );

  io.observe(section);
}
