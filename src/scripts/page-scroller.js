export function getPageScroller() {
  const el = document.querySelector('.page-scroll');
  if (!el) return null;
  const overflowY = getComputedStyle(el).overflowY;
  if (overflowY === 'auto' || overflowY === 'scroll') return el;
  return null;
}

export function getScrollTop() {
  const scroller = getPageScroller();
  return scroller ? scroller.scrollTop : window.scrollY;
}

export function scrollPageTo(top, behavior = 'auto') {
  const scroller = getPageScroller();
  if (scroller) scroller.scrollTo({ top, behavior });
  else window.scrollTo({ top, behavior });
}

export function getHashTarget() {
  const { hash } = window.location;
  if (!hash || hash === '#') return null;

  const id = decodeURIComponent(hash.slice(1));
  const byId = document.getElementById(id);
  if (byId) return byId;

  try {
    return document.querySelector(hash);
  } catch {
    return null;
  }
}

export function scrollToHash({ behavior } = {}) {
  const scroller = getPageScroller();
  const target = getHashTarget();
  if (!scroller || !target) return false;

  const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 56;
  const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - navHeight;
  scroller.scrollTo({
    top: Math.max(0, top),
    behavior: behavior ?? (prefersReducedMotion ? 'auto' : 'smooth'),
  });
  return true;
}
