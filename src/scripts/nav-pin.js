(() => {
  const nav = document.querySelector('.nav');
  const vv = window.visualViewport;
  if (!nav || !vv) return;

  const pin = () => {
    nav.style.top = `${vv.offsetTop}px`;
    nav.style.left = `${vv.offsetLeft}px`;
    nav.style.width = `${vv.width}px`;
  };

  pin();
  vv.addEventListener('resize', pin);
  vv.addEventListener('scroll', pin);
  window.addEventListener('orientationchange', pin);
})();
