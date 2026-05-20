/** BlurText — react-bits inspired word reveal (vanilla) */

function splitWords(text) {
  return text.trim().split(/\s+/).filter(Boolean);
}

function renderWords(el, words) {
  el.innerHTML = words
    .map(
      (word, i) =>
        `<span class="rb-blur-word" style="--rb-blur-i:${i}">${word}</span>`,
    )
    .join('<span class="rb-blur-space"> </span>');
}

export function initBlurText() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('[data-rb-blur-text]').forEach((el) => {
    if (el.dataset.rbBlurText) return;
    el.dataset.rbBlurText = '1';

    const raw = el.textContent.trim();
    const words = splitWords(raw);
    if (!words.length) return;

    renderWords(el, words);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('rb-blur-text-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' },
    );
    obs.observe(el);
  });
}
