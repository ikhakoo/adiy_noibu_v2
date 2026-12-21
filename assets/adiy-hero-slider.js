/*
  adiy-hero-slider.js — one job: autoplay for the image-banner phone slide strip (setting autoplay_mobile).
  Markup: .image-banner__slides[data-hero-autoplay="<ms>"] (a CSS scroll-snap strip, sections/image-banner.liquid).
  As on the a-diy.com Home hero: below 750px the strip moves to the next slide every <ms> (default 3000) with a
  smooth 300 ms horizontal scroll and loops from the last slide back to the first.
  As on a-diy.com, the first touch or drag hands the strip to the visitor for good: an autoplay slide in progress is
  stopped on the spot (it never pulls the strip away under the finger; once the finger lifts and the strip is still it
  eases to the nearest slide and snaps again) and autoplay does not start again, so the native swipe, momentum and
  snap are left alone. Keyboard focus pauses it until focus leaves. Never runs under
  prefers-reduced-motion, on screens 750px and wider (the strip is hidden there) or while the page is hidden.
  Re-binds after theme editor section reloads.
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
    let surrendered = false;
    let animating = false;
    let raf = 0;

    const canRun = () =>
      phone.matches && !reduced.matches && !held && !surrendered && !document.hidden && strip.isConnected;

    const slideTo = (left) => {
      const start = strip.scrollLeft;
      const delta = left - start;
      if (Math.abs(delta) < 1) {
        strip.style.scrollSnapType = '';
        return;
      }
      const t0 = performance.now();
      animating = true;
      strip.style.scrollSnapType = 'none';
      const frame = (now) => {
        const t = Math.min(1, (now - t0) / DURATION);
        strip.scrollLeft = start + delta * ease(t);
        if (t < 1) {
          raf = requestAnimationFrame(frame);
        } else {
          raf = 0;
          strip.style.scrollSnapType = '';
          animating = false;
        }
      };
      raf = requestAnimationFrame(frame);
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
    // A touch that lands mid-slide stops the slide where it is; snapping stays off (no jump under the finger) until
    // the finger lifts and the strip is still for 120 ms, then the strip eases to the nearest slide and snaps again.
    let caught = false;
    const settle = () => {
      if (!caught) return;
      let idle = 0;
      const done = () => {
        strip.removeEventListener('scroll', wait);
        caught = false;
        const width = strip.clientWidth;
        if (!width) {
          strip.style.scrollSnapType = '';
          return;
        }
        if (reduced.matches) {
          strip.scrollLeft = Math.round(strip.scrollLeft / width) * width;
          strip.style.scrollSnapType = '';
          return;
        }
        slideTo(Math.round(strip.scrollLeft / width) * width);
      };
      const wait = () => {
        clearTimeout(idle);
        idle = setTimeout(done, 120);
      };
      strip.addEventListener('scroll', wait, { passive: true });
      wait();
    };
    const surrender = () => {
      surrendered = true;
      stop();
      if (!animating) return;
      cancelAnimationFrame(raf);
      raf = 0;
      animating = false;
      caught = true;
    };

    strip.addEventListener('touchstart', surrender, { passive: true });
    strip.addEventListener('pointerdown', surrender, { passive: true });
    strip.addEventListener('touchend', settle, { passive: true });
    strip.addEventListener('touchcancel', settle, { passive: true });
    strip.addEventListener('pointerup', settle);
    strip.addEventListener('pointercancel', settle);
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
