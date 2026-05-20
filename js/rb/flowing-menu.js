/** FlowingMenu — react-bits + GSAP */

function distMetric(x, y, x2, y2) {
  const xDiff = x - x2;
  const yDiff = y - y2;
  return xDiff * xDiff + yDiff * yDiff;
}

function findClosestEdge(mouseX, mouseY, width, height) {
  const top = distMetric(mouseX, mouseY, width / 2, 0);
  const bottom = distMetric(mouseX, mouseY, width / 2, height);
  return top < bottom ? 'top' : 'bottom';
}

function createMarqueePart(text, image) {
  const part = document.createElement('div');
  part.className = 'marquee__part';
  const span = document.createElement('span');
  span.textContent = text;
  part.appendChild(span);
  if (image) {
    const img = document.createElement('div');
    img.className = 'marquee__img';
    img.style.backgroundImage = `url('${image}')`;
    part.appendChild(img);
  }
  return part;
}

function initMenuItem(item, marquee, inner, part, speed = 15) {
  const gsap = window.gsap;
  if (!gsap) return;

  let anim = null;
  const defaults = { duration: 0.6, ease: 'expo.out' };

  const setupMarquee = () => {
    const contentWidth = part.offsetWidth;
    if (!contentWidth) return;
    const needed = Math.max(4, Math.ceil(window.innerWidth / contentWidth) + 2);
    inner.innerHTML = '';
    for (let i = 0; i < needed; i++) {
      inner.appendChild(part.cloneNode(true));
    }
    if (anim) anim.kill();
    anim = gsap.to(inner, { x: -contentWidth, duration: speed, ease: 'none', repeat: -1 });
  };

  setTimeout(setupMarquee, 50);
  window.addEventListener('resize', setupMarquee);

  gsap.set(marquee, { y: '101%' });
  gsap.set(inner, { y: '-101%' });

  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

  item.addEventListener('mouseenter', (ev) => {
    if (isMobile()) return;
    const rect = item.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const edge = findClosestEdge(x, y, rect.width, rect.height);
    gsap
      .timeline({ defaults })
      .set(marquee, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .set(inner, { y: edge === 'top' ? '101%' : '-101%' }, 0)
      .to([marquee, inner], { y: '0%' }, 0);
  });

  item.addEventListener('mouseleave', (ev) => {
    if (isMobile()) return;
    const rect = item.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const edge = findClosestEdge(x, y, rect.width, rect.height);
    gsap
      .timeline({ defaults })
      .to(marquee, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .to(inner, { y: edge === 'top' ? '101%' : '-101%' }, 0);
    item.classList.remove('is-active');
  });

  item.addEventListener('click', () => {
    if (!isMobile()) return;
    item.classList.toggle('is-active');
    document.querySelectorAll('.rb-flowing-menu-host .menu__item').forEach((other) => {
      if (other !== item) other.classList.remove('is-active');
    });
  });
}

function buildMenuFromItems(items, borderColor = 'rgba(255,255,255,0.12)') {
  const wrap = document.createElement('div');
  wrap.className = 'menu-wrap';
  const menu = document.createElement('nav');
  menu.className = 'menu';

  items.forEach((cfg) => {
    const part = createMarqueePart(cfg.text, cfg.image);
    const item = document.createElement('div');
    item.className = 'menu__item';
    item.style.borderColor = cfg.borderColor || borderColor;

    const linkEl = document.createElement('a');
    linkEl.className = 'menu__item-link';
    linkEl.href = cfg.link || '#';
    linkEl.textContent = cfg.text;
    if (cfg.textColor) linkEl.style.color = cfg.textColor;

    const marquee = document.createElement('div');
    marquee.className = 'marquee';
    const innerWrap = document.createElement('div');
    innerWrap.className = 'marquee__inner-wrap';
    const inner = document.createElement('div');
    inner.className = 'marquee__inner';
    inner.appendChild(part);
    innerWrap.appendChild(inner);
    marquee.appendChild(innerWrap);
    item.appendChild(linkEl);
    item.appendChild(marquee);
    menu.appendChild(item);

    initMenuItem(item, marquee, inner, part, +(cfg.speed || 15));
  });

  wrap.appendChild(menu);
  return wrap;
}

function itemsFromCardNavLinks() {
  return [...document.querySelectorAll('.card-nav-link')].map((a) => ({
    link: a.getAttribute('href') || '#',
    text: a.textContent.trim(),
    speed: 14,
    borderColor: 'rgba(255,255,255,0.1)',
    textColor: 'rgba(255,255,255,0.92)',
  }));
}

function mountFlowingMenuRoot(root) {
  if (root.dataset.flowingReady) return false;
  let items = [];
  try {
    items = JSON.parse(root.dataset.menuItems || '[]');
  } catch {
    items = [];
  }
  if (!items.length) items = itemsFromCardNavLinks();
  if (!items.length) return false;

  root.innerHTML = '';
  root.appendChild(buildMenuFromItems(items));
  root.dataset.flowingReady = '1';
  return true;
}

export function initFlowingMenu() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let anyMounted = false;

  document.querySelectorAll('[data-rb-flowing-menu]').forEach((root) => {
    if (mountFlowingMenuRoot(root)) anyMounted = true;
  });

  if (!anyMounted) {
    document.body.classList.add('nav-menu-fallback');
  } else {
    document.body.classList.remove('nav-menu-fallback');
  }

  if (reduced) {
    document.body.classList.add('nav-menu-fallback');
  }

  const servicesList = document.querySelector('#services [data-rb-flowing-menu-auto]');
  if (servicesList && !servicesList.dataset.flowingReady) {
    servicesList.dataset.flowingReady = '1';
    const rows = [...servicesList.querySelectorAll('.svc-row')];
    if (!rows.length) return;

    const items = rows.map((row) => ({
      link: row.getAttribute('href') || '#',
      text: row.querySelector('h3')?.textContent?.trim() || 'Service',
      image: row.dataset.menuImage || '',
      speed: 12,
    }));
    rows.forEach((row) => row.remove());
    servicesList.prepend(buildMenuFromItems(items));
  }
}
