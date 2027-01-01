import { getPageScroller, getHashTarget as getSharedHashTarget } from './page-scroller.js';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const portfolio = document.getElementById('portfolio');

let observer = null;
let revealsReady = false;

function revealAll() {
  document.querySelectorAll('.reveal').forEach((el) => {
    el.classList.add('is-visible');
  });
}

function revealNode(el, { instant = false } = {}) {
  if (!el) return;
  if (instant) el.classList.add('reveal-instant');
  el.classList.add('is-visible');
  observer?.unobserve(el);
}

function getHashTarget() {
  return getSharedHashTarget();
}

function isInOrAboveViewport(el) {
  const scroller = getPageScroller();
  const viewBottom = scroller ? scroller.getBoundingClientRect().bottom : window.innerHeight;
  return el.getBoundingClientRect().top < viewBottom;
}

function revealSettled({ instant = false } = {}) {
  if (!revealsReady) return;

  const target = getHashTarget();
  const forceInstant = instant || Boolean(target);

  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.classList.contains('is-visible')) {
      if (forceInstant) el.classList.add('reveal-instant');
      return;
    }
    const inTarget = Boolean(target && (el === target || target.contains(el)));
    if (inTarget || isInOrAboveViewport(el)) {
      revealNode(el, { instant: forceInstant });
    }
  });
}

function scheduleRevealSettled(instant = false) {
  const run = () => revealSettled({ instant: instant || Boolean(getHashTarget()) });
  run();
  requestAnimationFrame(() => {
    run();
    requestAnimationFrame(run);
  });
}

function initReveals({ instant = false } = {}) {
  const nodes = document.querySelectorAll('.reveal');
  if (!nodes.length) return;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealAll();
    revealsReady = true;
    return;
  }

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealNode(entry.target);
        });
      },
      { root: getPageScroller(), rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  revealsReady = true;
  scheduleRevealSettled(instant || Boolean(getHashTarget()));
}

function onPortfolioReady() {
  initReveals({ instant: true });
}

function onHashChange() {
  if (!revealsReady) initReveals({ instant: true });
  scheduleRevealSettled(true);
}

const introPending = document.documentElement.classList.contains('intro-pending');
if (!portfolio || !introPending) {
  initReveals({ instant: Boolean(getHashTarget()) });
}

portfolio?.addEventListener('portfolio-ready', onPortfolioReady);
window.addEventListener('hashchange', onHashChange);
window.addEventListener('load', () => {
  if (revealsReady) scheduleRevealSettled(Boolean(getHashTarget()));
});
const scrollTarget = getPageScroller() || window;
scrollTarget.addEventListener('scrollend', () => {
  if (revealsReady) revealSettled({ instant: Boolean(getHashTarget()) });
});
scrollTarget.addEventListener(
  'scroll',
  () => {
    if (revealsReady && getHashTarget()) revealSettled({ instant: true });
  },
  { passive: true }
);
