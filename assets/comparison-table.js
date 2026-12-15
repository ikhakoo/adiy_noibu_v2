/* adiy-scroll-row: horizontal scroller with a draggable scroll thumb (comparison-table phone layout, spec §23).
   Markup: <adiy-scroll-row> [data-scroll-track] (scrolling element), [data-scroll-bar] > [data-scroll-thumb]. */
(() => {
  if (customElements.get('adiy-scroll-row')) return;

  class AdiyScrollRow extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector('[data-scroll-track]');
      this.bar = this.querySelector('[data-scroll-bar]');
      this.thumb = this.querySelector('[data-scroll-thumb]');
      if (!this.track || !this.bar || !this.thumb) return;

      this.update = this.update.bind(this);
      this.track.addEventListener('scroll', this.update, { passive: true });
      this.resizeObserver = new ResizeObserver(this.update);
      this.resizeObserver.observe(this.track);
      this.bar.addEventListener('pointerdown', this.onPointerDown.bind(this));
      this.update();
    }

    disconnectedCallback() {
      if (this.resizeObserver) this.resizeObserver.disconnect();
    }

    update() {
      const { scrollWidth, clientWidth, scrollLeft } = this.track;
      const overflow = scrollWidth - clientWidth;
      this.bar.hidden = overflow <= 1;
      if (overflow <= 1) return;
      const barWidth = this.bar.clientWidth;
      const thumbWidth = Math.max(32, (clientWidth / scrollWidth) * barWidth);
      const x = (scrollLeft / overflow) * (barWidth - thumbWidth);
      this.thumb.style.setProperty('--thumb-w', `${thumbWidth}px`);
      this.thumb.style.setProperty('--thumb-x', `${x}px`);
    }

    onPointerDown(event) {
      const rect = this.bar.getBoundingClientRect();
      const thumbWidth = this.thumb.offsetWidth;
      const move = (e) => {
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left - thumbWidth / 2) / (rect.width - thumbWidth)));
        this.track.scrollLeft = ratio * (this.track.scrollWidth - this.track.clientWidth);
      };
      move(event);
      const up = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    }
  }

  customElements.define('adiy-scroll-row', AdiyScrollRow);
})();
