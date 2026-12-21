/* adiy-scroll-row: horizontal scroller with a draggable scroll thumb (comparison-table phone layout, spec §23).
   Markup: <adiy-scroll-row> [data-scroll-track] (scrolling element), [data-scroll-bar] > [data-scroll-thumb].
   Mouse drag on the columns (I-46): starts after 4px, snaps on release (past 40px = next/previous column, else the
   nearest; [data-scroll-free] on the track = no snapping, for tables), and swallows the click that ends a drag.
   Touch keeps native scrolling (finger-following pan with momentum, no snapping unless snap_mobile, as on a-diy.com);
   the thumb is repainted at most once per animation frame while the row scrolls. */
(() => {
  if (customElements.get('adiy-scroll-row')) return;

  class AdiyScrollRow extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector('[data-scroll-track]');
      this.bar = this.querySelector('[data-scroll-bar]');
      this.thumb = this.querySelector('[data-scroll-thumb]');
      if (!this.track || !this.bar || !this.thumb) return;

      this.update = this.update.bind(this);
      this.frame = 0;
      this.onScroll = () => {
        if (this.frame) return;
        this.frame = requestAnimationFrame(() => {
          this.frame = 0;
          this.update();
        });
      };
      this.track.addEventListener('scroll', this.onScroll, { passive: true });
      this.resizeObserver = new ResizeObserver(this.update);
      this.resizeObserver.observe(this.track);
      this.bar.addEventListener('pointerdown', this.onPointerDown.bind(this));
      this.setupDrag();
      this.update();
    }

    disconnectedCallback() {
      if (this.resizeObserver) this.resizeObserver.disconnect();
      if (this.frame) cancelAnimationFrame(this.frame);
      this.frame = 0;
      if (this.onDragMove) window.removeEventListener('pointermove', this.onDragMove);
      if (this.onDragEnd) window.removeEventListener('pointerup', this.onDragEnd);
    }

    setupDrag() {
      let startX = 0;
      let startLeft = 0;
      let dragging = false;
      let moved = false;
      this.track.querySelectorAll('img, a').forEach((el) => el.setAttribute('draggable', 'false'));
      this.track.addEventListener('pointerdown', (event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        if (this.track.scrollWidth - this.track.clientWidth <= 1) return;
        dragging = true;
        moved = false;
        startX = event.clientX;
        startLeft = this.track.scrollLeft;
      });
      this.onDragMove = (event) => {
        if (!dragging) return;
        const delta = event.clientX - startX;
        if (!moved && Math.abs(delta) < 4) return;
        moved = true;
        this.track.classList.add('is-dragging');
        this.track.scrollLeft = startLeft - delta;
      };
      this.onDragEnd = (event) => {
        if (!dragging) return;
        dragging = false;
        this.track.classList.remove('is-dragging');
        if (!moved) return;
        const swallowClick = (e) => {
          e.preventDefault();
          e.stopPropagation();
        };
        if (this.track.hasAttribute('data-scroll-free')) {
          /* Table rows (State comparison): free scroll, no column snapping */
          this.track.addEventListener('click', swallowClick, { capture: true, once: true });
          setTimeout(() => this.track.removeEventListener('click', swallowClick, { capture: true }), 80);
          return;
        }
        const first = this.track.firstElementChild;
        const gap = parseFloat(getComputedStyle(this.track).columnGap) || 0;
        const card = (first ? first.getBoundingClientRect().width : this.track.clientWidth) + gap || 1;
        const delta = event.clientX - startX;
        const position = startLeft / card;
        let index = Math.round(this.track.scrollLeft / card);
        if (Math.abs(delta) > 40) index = delta < 0 ? Math.ceil(position + 0.01) : Math.floor(position - 0.01);
        const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.track.scrollTo({ left: Math.max(0, index) * card, behavior: smooth ? 'smooth' : 'auto' });
        const swallow = (e) => {
          e.preventDefault();
          e.stopPropagation();
        };
        this.track.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => this.track.removeEventListener('click', swallow, { capture: true }), 80);
      };
      window.addEventListener('pointermove', this.onDragMove);
      window.addEventListener('pointerup', this.onDragEnd);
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
