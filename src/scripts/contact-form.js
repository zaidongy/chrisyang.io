import { getPageScroller, scrollToHash } from './page-scroller.js';

const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('contact-submit');
const statusEl = document.getElementById('contact-status');
const nameInput = document.getElementById('contact-name');
const heroContact = document.getElementById('hero-contact');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function setStatus(kind, html) {
  if (!statusEl) return;
  statusEl.hidden = false;
  statusEl.className = `contact-status contact-status-${kind}`;
  statusEl.innerHTML = html;
}

function focusAboutForm() {
  const about = document.getElementById('about');
  if (getPageScroller()) {
    if (location.hash !== '#about') history.replaceState(null, '', '#about');
    scrollToHash({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  } else {
    about?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  }
  window.setTimeout(() => {
    nameInput?.focus();
  }, prefersReducedMotion ? 0 : 350);
}

if (heroContact) {
  heroContact.addEventListener('click', (event) => {
    event.preventDefault();
    focusAboutForm();
  });
}

if (form && submitBtn) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'sending...';
    setStatus('pending', 'sending...');

    try {
      const body = new URLSearchParams(new FormData(form)).toString();
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });

      if (!response.ok) {
        throw new Error(`Form POST failed: ${response.status}`);
      }

      form.reset();
      submitBtn.textContent = 'send message ->';
      submitBtn.disabled = false;
      setStatus('success', 'message sent');
    } catch {
      submitBtn.textContent = 'send message ->';
      submitBtn.disabled = false;
      setStatus(
        'error',
        'could not send. email <a href="mailto:chris@chrisyang.io">chris@chrisyang.io</a>'
      );
    }
  });
}
