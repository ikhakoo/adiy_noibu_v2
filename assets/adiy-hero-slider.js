/*
  adiy-hero-slider.js — one job: autoplay for the image-banner phone slide strip (setting autoplay_mobile).
  Markup: .image-banner__slides[data-hero-autoplay="<ms>"] (a CSS scroll-snap strip, sections/image-banner.liquid).
  As on the a-diy.com Home hero: below 750px the strip moves to the next slide every <ms> (default 3000) with a
  smooth 300 ms horizontal scroll and loops from the last slide back to the first.
  Stops while the strip is touched, dragged or has keyboard focus, and starts again <ms> after the touch ends or
  focus leaves. Never runs under prefers-reduced-motion, on screens 750px and wider (the strip is hidden there) or
  while the page is hidden. Re-binds after theme editor section reloads.
*/
(() => {
  const phone = window.matchMedia('(max-width: 749px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DURATION = 300;
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  const bind = (strip) => {
    if (strip.dataset.heroBound) return;
    strip.dataset.heroBound = '1';
    const interval = parseInt(strip.dataset.heroAutoplay, 10) || 3000;
    let timer = null;
    let held = false;
    let animating = false;

    const canRun = () => phone.matches && !reduced.matches && !held && !document.hidden && strip.isConnected;

    const slideTo = (left) => {
      const start = strip.scrollLeft;
      const delta = left - start;
      if (!delta) return;
      const t0 = performance.now();
      animating = true;
      strip.style.scrollSnapType = 'none';
      const frame = (now) => {
        const t = Math.min(1, (now - t0) / DURATION);
        strip.scrollLeft = start + delta * ease(t);
        if (t < 1) {
          requestAnimationFrame(frame);
        } else {
          strip.style.scrollSnapType = '';
          animating = false;
        }
      };
      requestAnimationFrame(frame);
    };

    const next = () => {
      if (!canRun() || animating) return;
      const width = strip.clientWidth;
      if (!width) return;
      const count = strip.children.length;
      const index = Math.round(strip.scrollLeft / width);
      slideTo(index + 1 >= count ? 0 : (index + 1) * width);
    };

    const stop = () => {
      clearInterval(timer);
      timer = null;
    };
    const start = () => {
      stop();
      if (canRun()) timer = setInterval(next, interval);
    };
    const hold = () => {
      held = true;
      stop();
    };
    const release = () => {
      held = false;
      start();
    };

    strip.addEventListener('touchstart', hold, { passive: true });
    strip.addEventListener('pointerdown', hold);
    strip.addEventListener('touchend', release, { passive: true });
    strip.addEventListener('touchcancel', release, { passive: true });
    strip.addEventListener('pointerup', release);
    strip.addEventListener('focusin', hold);
    strip.addEventListener('focusout', release);
    document.addEventListener('visibilitychange', start);
    phone.addEventListener('change', start);
    reduced.addEventListener('change', start);
    start();
  };

  const init = (root = document) => root.querySelectorAll('.image-banner__slides[data-hero-autoplay]').forEach(bind);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
  else init();
  document.addEventListener('shopify:section:load', (event) => init(event.target));
})();
