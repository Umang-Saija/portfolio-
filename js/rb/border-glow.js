/** BorderGlow — react-bits (vanilla, conic gradient border) */

export function initBorderGlow() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.work-card:not(.work-card-cta), .work-editorial-case[data-project], .skills-atlas-card').forEach((card) => {
    if (!card.hasAttribute('data-rb-border-glow')) {
      card.setAttribute('data-rb-border-glow', '');
      card.dataset.glowColors = card.dataset.glowColors || '#e9d391,#a8c6b9,#bdd4c8';
      card.dataset.cardBg = card.dataset.cardBg || '#0a0a0a';
    }
  });

  document.querySelectorAll('.rec-card.glass').forEach((card) => {
    if (!card.hasAttribute('data-rb-border-glow')) {
      card.setAttribute('data-rb-border-glow', '');
      card.dataset.glowColors = '#e9d391,#a8c6b9,#bdd4c8';
      card.dataset.cardBg = 'rgba(10, 10, 10, 0.72)';
    }
  });

  document.querySelectorAll('[data-rb-border-glow]').forEach((card) => {
    if (card.dataset.rbBorderGlow) return;
    card.dataset.rbBorderGlow = '1';

    const colors = (card.dataset.glowColors || '#e9d391,#a8c6b9,#bdd4c8')
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);
    const bg = card.dataset.cardBg || '#0a0a0a';

    card.style.setProperty('--border-glow-bg', bg);
    card.style.setProperty(
      '--border-glow-gradient',
      `conic-gradient(from var(--border-glow-angle, 0deg), ${colors.join(', ')}, ${colors[0] || '#e9d391'})`
    );

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let angle = 0;
    let raf = 0;
    let visible = true;

    const tick = () => {
      if (visible) {
        angle = (angle + 0.4) % 360;
        card.style.setProperty('--border-glow-angle', `${angle}deg`);
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
    }, { threshold: 0.05 });
    io.observe(card);

    raf = requestAnimationFrame(tick);

    card._rbBorderGlowCleanup = () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  });
}
