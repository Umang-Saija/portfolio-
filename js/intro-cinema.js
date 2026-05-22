/**
 * Intro Cinema — opens a glass full-screen modal that plays Umang_Intro
 * (1080p desktop / 720p mobile). Zero video bytes until first open.
 *
 * Triggers: any element with .cinema-trigger, plus ?play=intro deep link.
 * Sources are picked once per session based on viewport and save-data.
 */
(function () {
  'use strict';

  const SRC_HD = 'assets/intro/intro-1080.mp4';
  const SRC_MOBILE = 'assets/intro/intro-720.mp4';
  const TOTAL = 40;
  const CHAPTERS = [
    { t: 0,  label: 'Hello' },
    { t: 10, label: 'Credentials' },
    { t: 20, label: 'Philosophy' },
    { t: 30, label: "Let's talk" },
  ];

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pickSource() {
    const small = window.matchMedia('(max-width: 768px)').matches;
    const conn = navigator.connection || navigator.webkitConnection;
    const saveData = conn && (conn.saveData || /(^|[^a-z])2g/i.test(conn.effectiveType || ''));
    return (small || saveData) ? SRC_MOBILE : SRC_HD;
  }

  function fmt(s) {
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return `${m}:${String(r).padStart(2, '0')}`;
  }

  function buildModal() {
    const dlg = document.createElement('div');
    dlg.className = 'cinema-modal';
    dlg.id = 'cinema-modal';
    dlg.setAttribute('role', 'dialog');
    dlg.setAttribute('aria-modal', 'true');
    dlg.setAttribute('aria-hidden', 'true');
    dlg.setAttribute('aria-labelledby', 'cinema-title');
    dlg.innerHTML = `
      <div class="cinema-backdrop" data-cinema-dismiss></div>
      <div class="cinema-shell">
        <header class="cinema-top">
          <h2 id="cinema-title">
            <span class="cinema-eyebrow">Portfolio Intro</span>
            <span class="cinema-runtime">${fmt(TOTAL)}</span>
          </h2>
          <button type="button" class="cinema-close" aria-label="Close intro video" data-cinema-close>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
              <line x1="6" y1="6" x2="18" y2="18"/>
              <line x1="6" y1="18" x2="18" y2="6"/>
            </svg>
          </button>
        </header>
        <div class="cinema-frame">
          <video class="cinema-video" id="cinema-video"
            poster="assets/intro/poster.webp"
            preload="none" playsinline controls></video>
          <span class="cinema-grain" aria-hidden="true"></span>
          <span class="cinema-vignette" aria-hidden="true"></span>
        </div>
        <nav class="cinema-chapters" aria-label="Chapters">
          ${CHAPTERS.map((c, i) => `
            <button type="button" class="cinema-chapter${i === 0 ? ' is-active' : ''}" data-chapter="${c.t}">
              <span class="cinema-chapter__t">${fmt(c.t)}</span>
              <span class="cinema-chapter__label">${c.label}</span>
            </button>
          `).join('')}
        </nav>
      </div>
    `;
    document.body.appendChild(dlg);
    return dlg;
  }

  function buildFab() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cinema-fab cinema-trigger';
    btn.setAttribute('aria-label', 'Watch portfolio intro');
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.innerHTML = `
      <span class="cinema-fab__play" aria-hidden="true"></span>
      <span class="cinema-fab__label">
        Watch intro
        <small>0:40 · ${pickSource().includes('720') ? '720p' : '1080p'}</small>
      </span>
    `;
    document.body.appendChild(btn);
    return btn;
  }

  let modal, video, chapterBtns;
  let lastFocus = null;
  let sourceSet = false;
  let timeUpdateRaf = 0;

  function ensureSource() {
    if (sourceSet) return;
    video.src = pickSource();
    video.load();
    sourceSet = true;
  }

  function lockScroll() {
    document.documentElement.classList.add('cinema-open');
    document.body.classList.add('cinema-open');
  }
  function unlockScroll() {
    document.documentElement.classList.remove('cinema-open');
    document.body.classList.remove('cinema-open');
  }

  function open() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    lockScroll();
    ensureSource();
    requestAnimationFrame(() => {
      try {
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => { /* user gesture needed */ });
      } catch (_) { /* ignore */ }
    });
    const closeBtn = modal.querySelector('[data-cinema-close]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
    document.addEventListener('keydown', onKeydown);
  }

  function close() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    unlockScroll();
    document.removeEventListener('keydown', onKeydown);
    try {
      video.pause();
    } catch (_) { /* ignore */ }
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
  }

  function onKeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab') trapFocus(e);
  }

  function trapFocus(e) {
    const focusables = modal.querySelectorAll(
      'button, [href], video, [tabindex]:not([tabindex="-1"])',
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function highlightChapter() {
    if (!video) return;
    const t = video.currentTime || 0;
    let idx = 0;
    for (let i = 0; i < CHAPTERS.length; i++) {
      if (t >= CHAPTERS[i].t) idx = i;
    }
    chapterBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
  }

  function bindModalEvents() {
    const onActivate = (e) => {
      const target = e.target;
      const closer = target.closest('[data-cinema-close]');
      if (closer) {
        e.preventDefault();
        close();
        return;
      }
      const dismiss = target.matches('[data-cinema-dismiss]');
      if (dismiss) {
        e.preventDefault();
        close();
        return;
      }
      const chapter = target.closest('.cinema-chapter');
      if (chapter) {
        e.preventDefault();
        const t = parseFloat(chapter.dataset.chapter || '0');
        ensureSource();
        try { video.currentTime = t; } catch (_) { /* ignore */ }
        if (video.paused) {
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      }
    };

    modal.addEventListener('click', onActivate);

    video.addEventListener('timeupdate', () => {
      if (timeUpdateRaf) return;
      timeUpdateRaf = requestAnimationFrame(() => {
        timeUpdateRaf = 0;
        highlightChapter();
      });
    });
  }

  function bindTriggers() {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.cinema-trigger');
      if (!trigger) return;
      e.preventDefault();
      open();
    });
  }

  function maybeShowFab() {
    const fab = document.querySelector('.cinema-fab');
    if (!fab) return;
    const onScroll = () => {
      const show = window.scrollY > 520;
      fab.classList.toggle('is-visible', show);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function handleDeepLink() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('play') !== 'intro') return;
    const start = () => setTimeout(open, 280);
    if (window.__pageLoaderDone) {
      start();
    } else {
      window.addEventListener('page-loader:done', start, { once: true });
      setTimeout(start, 1800);
    }
  }

  function init() {
    modal = document.getElementById('cinema-modal') || buildModal();
    video = modal.querySelector('#cinema-video');
    chapterBtns = Array.from(modal.querySelectorAll('.cinema-chapter'));

    if (!reduced) buildFab();

    bindModalEvents();
    bindTriggers();
    maybeShowFab();
    handleDeepLink();

    window.UmangCinema = { open, close };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
