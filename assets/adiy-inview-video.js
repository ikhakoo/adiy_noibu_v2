/*
  adiy-inview-video: <adiy-inview-video> plays its muted <video> only while it is on screen.
  Used by: sections/multicolumn.liquid (card videos with "Autoplay video" on; the video is printed with
  preload="none" and no autoplay attribute, so nothing downloads at page load).
  Behaviour:
    - the element is `display: contents` (assets/section-multicolumn.css), so the video is observed, not the wrapper;
    - plays when at least 25 % of the video is visible, pauses when it leaves the viewport;
    - prefers-reduced-motion: never autoplays; the poster stays and native controls are shown so the visitor can
      start it;
    - no IntersectionObserver: plays once (the old autoplay behaviour).
  Guarded so a second copy of the script does nothing.
*/
if (!customElements.get('adiy-inview-video')) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let observer = null;

  const onIntersect = (entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting && !reducedMotion.matches) {
        const played = video.play();
        if (played && typeof played.catch === 'function') played.catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    });
  };

  class AdiyInviewVideo extends HTMLElement {
    connectedCallback() {
      this.video = this.querySelector('video');
      if (!this.video) return;
      this.video.muted = true;

      if (reducedMotion.matches) {
        this.video.controls = true;
        return;
      }

      if (!('IntersectionObserver' in window)) {
        this.video.preload = 'auto';
        this.video.play().catch(() => {});
        return;
      }

      observer = observer || new IntersectionObserver(onIntersect, { threshold: 0.25 });
      observer.observe(this.video);
    }

    disconnectedCallback() {
      if (observer && this.video) observer.unobserve(this.video);
    }
  }

  customElements.define('adiy-inview-video', AdiyInviewVideo);
}
