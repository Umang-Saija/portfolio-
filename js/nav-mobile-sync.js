/**
 * Ensures mobile nav links exist before React-Bits modules load (services page fix).
 */
(function () {
  function ensureMobileNavLinks() {
    if (!window.matchMedia('(max-width: 768px)').matches) return;

    const host = document.querySelector('[data-rb-flowing-menu]');
    const cardNav = document.querySelector('.nav-links .card-nav');
    if (!host || !cardNav) return;

    const hasFlowingItems = host.querySelector('.menu__item');
    const hasLinks = cardNav.querySelector('.card-nav-link');
    if (!hasLinks) return;

    if (!hasFlowingItems) {
      document.body.classList.add('nav-menu-fallback');
    }

    if (document.body.classList.contains('page-services')) {
      document.body.classList.add('nav-menu-services-simple');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureMobileNavLinks);
  } else {
    ensureMobileNavLinks();
  }

  window.addEventListener('load', ensureMobileNavLinks);
})();
