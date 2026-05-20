/** RotatingText — react-bits (vanilla, character stagger) */

function splitChars(text) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

function renderPhrase(el, phrase) {
  const words = phrase.split(' ');
  el.className = 'text-rotate';
  el.setAttribute('aria-live', 'polite');
  el.innerHTML = words
    .map((word, wi) => {
      const chars = splitChars(word)
        .map((ch, ci) => `<span class="text-rotate-element" style="--d:${ci * 0.03}s">${ch}</span>`)
        .join('');
      const space = wi < words.length - 1 ? ' ' : '';
      return `<span class="text-rotate-word">${chars}${space}</span>`;
    })
    .join('');
}

export function initRotatingText() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const mount = document.getElementById('hero-rotating-text');
  if (!mount || mount.dataset.rbRotating) return;
  mount.dataset.rbRotating = '1';

  const phrases = (mount.dataset.phrases || '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  const texts =
    phrases.length > 0
      ? phrases
      : [
          'Salesforce Commerce Cloud',
          'B2B Commerce · Data Cloud',
          'Shopify Quality Engineering',
          'Test Automation · Robot Framework',
          'API & Database Validation',
          'Agentforce · AI Testing',
        ];

  let index = 0;
  renderPhrase(mount, texts[0]);

  const interval = +(mount.dataset.interval || 2800);

  const rotate = () => {
    index = (index + 1) % texts.length;
    mount.classList.add('text-rotate-exit');
    setTimeout(() => {
      renderPhrase(mount, texts[index]);
      mount.classList.remove('text-rotate-exit');
      mount.classList.add('text-rotate-enter');
      setTimeout(() => mount.classList.remove('text-rotate-enter'), 520);
    }, 380);
  };

  const timer = setInterval(rotate, interval);
  mount._rbRotateTimer = timer;
}
