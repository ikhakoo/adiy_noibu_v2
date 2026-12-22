/*
  adiy-video-card.js — one job: play/pause/mute/progress for a single video card.
  Custom element <adiy-video-card data-mode="player|hover|inview">.
  Used by: snippets/video-card (video-carousel, reviews-wall, image-with-text background video, later multicolumn).
  - player (I-35): click poster/video/play button toggles; only one card plays at a time; starts muted; progress follows currentTime.
  - hover (I-42): mouse enter plays muted, leave pauses and rewinds; tap/click toggles; mute badge toggles sound.
  - inview (I-37): muted loop while >= 20% visible; never autoplays under prefers-reduced-motion. With data-controls the
    native controls stay on (the visitor can pause, unmute or seek); a video they paused there is not resumed by scrolling.
*/
(() => {
  if (customElements.get('adiy-video-card')) return;

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  class AdiyVideoCard extends HTMLElement {
    connectedCallback() {
      this.video = this.querySelector('video');
      if (!this.video) return;
      this.mode = this.dataset.mode || 'player';
      this.video.muted = true;
      // data-controls (snippets/video-card `controls`, inview mode): keep the browser's own controls, as on a-diy.com.
      if (!this.hasAttribute('data-controls')) this.video.removeAttribute('controls');

      if (this.mode === 'inview') {
        this.setupInView();
        return;
      }

      this.toggleBtn = this.querySelector('[data-action="toggle"]');
      this.muteBtn = this.querySelector('[data-action="mute"]');

      this.addEventListener('click', (event) => {
        const muteHit = event.target.closest('[data-action="mute"]');
        if (muteHit) {
          event.preventDefault();
          this.toggleMute();
          return;
        }
        if (event.target.closest('[data-action="toggle"], video, .video-card__poster, .video-card__media')) {
          event.preventDefault();
          this.toggle();
        }
      });

      this.video.addEventListener('timeupdate', () => this.updateProgress());
      this.video.addEventListener('play', () => this.setState(true));
      this.video.addEventListener('pause', () => this.setState(false));

      if (this.mode === 'hover' && window.matchMedia('(hover: hover)').matches) {
        this.addEventListener('mouseenter', () => this.play());
        this.addEventListener('mouseleave', () => {
          this.pause();
          this.video.currentTime = 0;
        });
      }
    }

    disconnectedCallback() {
      if (this.observer) this.observer.disconnect();
    }

    setupInView() {
      if (reducedMotion() || !('IntersectionObserver' in window)) return;
      if (this.hasAttribute('data-controls')) {
        // A pause from the native controls (not one caused by scrolling out of view) sticks, like the pause button.
        this.video.addEventListener('pause', () => {
          // The pause event is queued, so the scroll pause is marked by a flag that this listener clears.
          if (this.autoPausing) this.autoPausing = false;
          else if (!this.video.ended) this.video.setAttribute('data-user-paused', '');
        });
        this.video.addEventListener('play', () => this.video.removeAttribute('data-user-paused'));
      }
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            // A video the visitor paused with the pause/play button (assets/adiy-video-toggle.js sets
            // data-user-paused on the <video>) is never resumed by scrolling.
            if (entry.isIntersecting && !this.video.hasAttribute('data-user-paused')) {
              this.video.preload = 'auto';
              this.video.play().catch(() => {});
            } else if (!this.video.paused) {
              this.autoPausing = true;
              this.video.pause();
            }
          });
        },
        { threshold: 0.2 }
      );
      // Observe the video, not this element: in multicolumn the wrapper is display: contents (no box to intersect).
      this.observer.observe(this.video);
    }

    toggle() {
      if (this.video.paused) this.play();
      else this.pause();
    }

    play() {
      document.querySelectorAll('adiy-video-card').forEach((card) => {
        if (card !== this && card.mode !== 'inview' && typeof card.pause === 'function') card.pause();
      });
      this.video.preload = 'auto';
      const attempt = this.video.play();
      if (attempt && attempt.catch) attempt.catch(() => this.setState(false));
    }

    pause() {
      if (this.video && !this.video.paused) this.video.pause();
    }

    toggleMute() {
      this.video.muted = !this.video.muted;
      if (this.muteBtn) this.muteBtn.setAttribute('aria-pressed', String(this.video.muted));
      this.classList.toggle('is-unmuted', !this.video.muted);
    }

    setState(playing) {
      this.classList.toggle('is-playing', playing);
      if (this.toggleBtn) this.toggleBtn.setAttribute('aria-pressed', String(playing));
    }

    updateProgress() {
      const { currentTime, duration } = this.video;
      if (!duration) return;
      this.style.setProperty('--progress', String(Math.min(1, currentTime / duration)));
    }
  }

  customElements.define('adiy-video-card', AdiyVideoCard);
})();

/* SEO audit fix 1: posters are not downloaded at load. snippets/video-card prints data-poster where its own
   .video-card__poster image covers the video (set here on play); sections/multicolumn prints data-poster-near
   (no cover image, so it is set when the video comes within 300px of the viewport). */
(() => {
  const setPoster = (video, attr) => {
    const url = video.getAttribute(attr);
    if (url && !video.getAttribute('poster')) video.setAttribute('poster', url);
  };
  document.addEventListener('play', (event) => {
    if (event.target instanceof HTMLVideoElement) setPoster(event.target, 'data-poster');
  }, true);
  const near = () => {
    const videos = document.querySelectorAll('video[data-poster-near]');
    if (!videos.length) return;
    if (!('IntersectionObserver' in window)) {
      videos.forEach((v) => setPoster(v, 'data-poster-near'));
      return;
    }
    // Watch each video's section, not the video: a card clipped inside a phone scroller never intersects on its own.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        if (target instanceof HTMLVideoElement) setPoster(target, 'data-poster-near');
        else target.querySelectorAll('video[data-poster-near]').forEach((v) => setPoster(v, 'data-poster-near'));
        io.unobserve(target);
      });
    }, { rootMargin: '300px 0px' });
    new Set([...videos].map((v) => v.closest('.shopify-section') || v)).forEach((t) => io.observe(t));
  };
  // After load: while a phone product page loads, its gallery briefly widens the layout viewport, so an earlier
  // observer sees these far-down sections as near and fetches their posters upfront.
  if (document.readyState === 'complete') near();
  else window.addEventListener('load', near, { once: true });
})();
