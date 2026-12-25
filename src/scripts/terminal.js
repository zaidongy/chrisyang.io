const introGate = document.getElementById('intro-gate');
const introEnter = document.getElementById('intro-enter');
const line1 = document.getElementById('intro-line-1');
const line2 = document.getElementById('intro-line-2');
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

const LINES = [
  { el: line1, text: '> chrisyang.io' },
  { el: line2, text: '> servicenow cta // builder // writer' },
];

let entered = false;
let typingDone = false;

function revealPortfolio() {
  document.documentElement.classList.remove('intro-pending', 'intro-leaving');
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
  if (entered) return;
  if (!typingDone) return;
  entered = true;
  sessionStorage.setItem('intro-seen', '1');

  if (prefersReducedMotion) {
    skipIntro();
    return;
  }

  document.documentElement.classList.add('intro-leaving');
  document.documentElement.classList.remove('intro-pending');

  window.setTimeout(() => {
    revealPortfolio();
  }, 620);
}

function showEnterButton() {
  if (!introEnter) return;
  introEnter.hidden = false;
  introEnter.textContent = isTouchDevice ? '[ Tap to Enter ]' : '[ Press Enter ]';
  typingDone = true;
  introEnter.focus();
}

function typeLines(done) {
  const totalChars = LINES.reduce((sum, line) => sum + line.text.length, 0);
  const speed = Math.max(8, Math.round(900 / totalChars));
  let lineIndex = 0;
  let charIndex = 0;

  const tick = () => {
    const current = LINES[lineIndex];
    if (!current || !current.el) {
      done();
      return;
    }
    if (charIndex < current.text.length) {
      current.el.textContent += current.text[charIndex];
      charIndex += 1;
      window.setTimeout(tick, speed);
      return;
    }
    lineIndex += 1;
    charIndex = 0;
    if (lineIndex < LINES.length) {
      window.setTimeout(tick, speed);
    } else {
      done();
    }
  };

  tick();
}

if (!shouldPlayIntro) {
  skipIntro();
} else if (introGate) {
  introGate.setAttribute('aria-hidden', 'false');
  typeLines(showEnterButton);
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
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}
