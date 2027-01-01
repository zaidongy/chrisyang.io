import { getHashTarget, getPageScroller, scrollPageTo, scrollToHash } from './page-scroller.js';

function onReady() {
  if (!getPageScroller()) return;
  if (getHashTarget()) scrollToHash({ behavior: 'auto' });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', onReady);
} else {
  onReady();
}

window.addEventListener('load', () => {
  if (getPageScroller() && getHashTarget()) scrollToHash({ behavior: 'auto' });
});

window.addEventListener('hashchange', () => {
  if (getPageScroller()) scrollToHash();
});

window.addEventListener('resize', () => {
  if (getPageScroller() && getHashTarget()) scrollToHash({ behavior: 'auto' });
});

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !getPageScroller()) return;

  const href = link.getAttribute('href');
  if (!href || href === '#') {
    if (href === '#') {
      event.preventDefault();
      scrollPageTo(0, matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
    }
    return;
  }

  const id = decodeURIComponent(href.slice(1));
  if (!document.getElementById(id)) return;

  event.preventDefault();
  if (location.hash !== href) history.pushState(null, '', href);
  scrollToHash();
  window.dispatchEvent(new HashChangeEvent('hashchange'));
});
