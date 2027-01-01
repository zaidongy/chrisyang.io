import { scrollPageTo } from './page-scroller.js';

const introGate = document.getElementById('intro-gate');
const introEnter = document.getElementById('intro-enter');
const promptText = document.getElementById('intro-prompt-text');
const portfolio = document.getElementById('portfolio');

const isTouchDevice =
  matchMedia('(pointer: coarse)').matches ||
  navigator.maxTouchPoints > 0 ||
  'ontouchstart' in window;
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasSeenIntro = sessionStorage.getItem('intro-seen');
const hasHash = Boolean(window.location.hash);
const shouldPlayIntro =
  document.documentElement.classList.contains('intro-pending') &&
  !prefersReducedMotion &&
  !hasSeenIntro &&
  !hasHash;

let entered = false;

function revealPortfolio() {
  document.documentElement.classList.remove('intro-pending', 'intro-leaving', 'intro-boom');
  if (introGate) {
    introGate.style.display = 'none';
    introGate.setAttribute('aria-hidden', 'true');
  }
  if (portfolio) {
    portfolio.dispatchEvent(new Event('portfolio-ready'));
  }
}

function skipIntro() {
  revealPortfolio();
}

function enter() {
  if (entered || !shouldPlayIntro) return;
  entered = true;
  sessionStorage.setItem('intro-seen', '1');

  if (prefersReducedMotion) {
    skipIntro();
    return;
  }

  document.documentElement.classList.add('intro-leaving');

  window.setTimeout(() => {
    document.documentElement.classList.add('intro-boom');
    document.documentElement.classList.remove('intro-pending');
  }, 160);

  window.setTimeout(() => {
    revealPortfolio();
  }, 520);
}

if (!shouldPlayIntro) {
  skipIntro();
} else if (introGate) {
  introGate.setAttribute('aria-hidden', 'false');
  if (promptText) {
    promptText.textContent = isTouchDevice ? '$ ... tap to enter' : '$ ... press enter';
  }
}

if (introEnter) {
  introEnter.addEventListener('click', (event) => {
    event.stopPropagation();
    enter();
  });
}

if (introGate) {
  introGate.addEventListener('click', () => {
    enter();
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && shouldPlayIntro) {
    event.preventDefault();
    enter();
  }
});

const navHome = document.getElementById('nav-home');
if (navHome) {
  navHome.addEventListener('click', (event) => {
    event.preventDefault();
    skipIntro();
    scrollPageTo(0, prefersReducedMotion ? 'auto' : 'smooth');
  });
}
