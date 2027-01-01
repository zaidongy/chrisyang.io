import { getPageScroller, getScrollTop } from './page-scroller.js';

const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const sections = ['services', 'posts', 'about']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function setActive(id) {
  links.forEach((link) => {
    const active = Boolean(id) && link.getAttribute('href') === `#${id}`;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

function syncFromHash() {
  const id = window.location.hash.replace('#', '');
  if (id === 'services' || id === 'posts' || id === 'about') setActive(id);
  else if (!id) setActive(null);
}

if (links.length && sections.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) {
        setActive(visible.target.id);
        return;
      }

      if (getScrollTop() < 80) setActive(null);
    },
    { root: getPageScroller(), rootMargin: '-56px 0px -45% 0px', threshold: [0.15, 0.35, 0.6] }
  );

  sections.forEach((section) => observer.observe(section));
  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
}
