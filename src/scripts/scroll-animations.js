const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealAll() {
  document.querySelectorAll('.reveal').forEach((el) => {
    el.classList.add('is-visible');
  });
}

function initReveals() {
  const nodes = document.querySelectorAll('.reveal');
  if (!nodes.length) return;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealAll();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );

  nodes.forEach((node) => observer.observe(node));
}

const portfolio = document.getElementById('portfolio');
if (!portfolio || portfolio.classList.contains('visible') || !document.documentElement.classList.contains('intro-pending')) {
  initReveals();
} else {
  portfolio.addEventListener('portfolio-ready', initReveals, { once: true });
}
