/*
  adiy-video-toggle.js — pause/play button for autoplaying (muted, looping) card videos (WCAG 2.2.2).
  Markup: <button data-video-toggle aria-pressed="false" hidden> placed next to the <video> inside the same media box
  (snippets/video-toggle; multicolumn .mc-card__media, image-with-text .iwt__media). Independent of the element that starts the video in view: it only talks to the
  <video> itself, so any in-view wrapper works.
  - Shown only when JS runs and motion is allowed (no autoplay under prefers-reduced-motion, so no button then).
  - Pressed = paused. Sets data-user-paused on the <video>, which the in-view player checks before play(); a play()
    from any other code is still undone as a fallback.
*/
(() => {
  if (window.adiyVideoToggle) return;
  window.adiyVideoToggle = true;

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setup = (button) => {
    if (button.dataset.videoToggleReady) return;
    const box = button.parentElement;
    const video = box && box.querySelector('video');
    if (!video) return;
    button.dataset.videoToggleReady = 'true';
    if (reducedMotion()) return;
    button.hidden = false;

    let userPaused = false;
    let byButton = false;

    video.addEventListener('play', () => {
      if (userPaused && !byButton) video.pause();
      byButton = false;
    });

    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      userPaused = !userPaused;
      button.setAttribute('aria-pressed', String(userPaused));
      // Shared flag: the in-view player (assets/adiy-video-card.js, inview mode) does not resume a paused video.
      video.toggleAttribute('data-user-paused', userPaused);
      if (userPaused) {
        video.pause();
      } else {
        byButton = true;
        const attempt = video.play();
        if (attempt && attempt.catch) attempt.catch(() => {});
      }
    });
  };

  const init = () => document.querySelectorAll('[data-video-toggle]').forEach(setup);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  document.addEventListener('shopify:section:load', init);
})();
