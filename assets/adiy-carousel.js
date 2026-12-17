/*
  adiy-carousel.js — one job: horizontal sliders.
  <adiy-carousel>  scroll-snap track with arrow buttons, optional custom scroll thumb and mouse drag (I-35, I-46).
    Markup: [data-track] scroller; [data-prev]/[data-next] buttons; optional [data-thumb-bar] > [data-thumb];
    attribute data-drag enables mouse drag with snap to the nearest card; with data-free as well the row stays
    where the drag ends (no snapping, product-cards snap_mobile off).
    attribute data-swipe (video-carousel, a-diy.com): no mouse drag; on touch screens the row follows the finger 1:1
    once it has moved 10px sideways and stops where the finger lifts (no momentum, no snap). The CSS turns off the
    track's native touch panning (touch-action: pan-y); wheel/trackpad scrolling and vertical page scrolling stay.
    Arrows step one card; at the ends they stay as they are (aria-disabled only), like a-diy.com.
    Used by: video-carousel (arrows + touch swipe), product-cards (phone scroll + thumb). Later: comparison-table.
  <adiy-rotator>   one-active-item rotator with autoplay (logo bar, I-43).
    Markup: [data-item] buttons, [data-quote] text node, [data-rail] translated when not all items fit;
    data-interval (ms, default 3000). Stops on hover/focus, never autoplays under prefers-reduced-motion.
    Optional [data-rotator-toggle] pause/play button (WCAG 2.2.2), rendered hidden and shown only while autoplay
    can run; aria-pressed="true" = paused. A paused rotator stays paused through hover/focus changes.
    Used by: logo-bar.
*/
(() => {
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!customElements.get('adiy-carousel')) {
    class AdiyCarousel extends HTMLElement {
      connectedCallback() {
        this.track = this.querySelector('[data-track]');
        if (!this.track) return;
        this.prev = this.querySelector('[data-prev]');
        this.next = this.querySelector('[data-next]');
        this.bar = this.querySelector('[data-thumb-bar]');
        this.thumb = this.querySelector('[data-thumb]');

        if (this.prev) this.prev.addEventListener('click', () => this.step(-1));
        if (this.next) this.next.addEventListener('click', () => this.step(1));

        this.onScroll = () => this.update();
        this.track.addEventListener('scroll', this.onScroll, { passive: true });
        this.resizeObserver = new ResizeObserver(() => this.update());
        this.resizeObserver.observe(this.track);

        if (this.bar && this.thumb) this.setupThumb();
        if (this.hasAttribute('data-drag')) this.setupDrag();
        if (this.hasAttribute('data-swipe')) this.setupSwipe();
        this.update();
      }

      disconnectedCallback() {
        if (this.resizeObserver) this.resizeObserver.disconnect();
        // Drag listeners live on window: remove them when the section is reloaded or removed (theme editor).
        if (this.onDragMove) window.removeEventListener('pointermove', this.onDragMove);
        if (this.onDragEnd) window.removeEventListener('pointerup', this.onDragEnd);
      }

      // Touch only: follow the finger 1:1 after a 10px dead zone (a 200px swipe moves the row about 190px; a-diy.com 185-194).
      setupSwipe() {
        const threshold = 10;
        let id = null;
        let startX = 0;
        let startLeft = 0;
        let active = false;
        const end = (event) => {
          if (event.pointerId !== id) return;
          id = null;
          if (!active) return;
          active = false;
          // a swipe that ends on a play button must not start the video
          const swallow = (e) => {
            e.preventDefault();
            e.stopPropagation();
          };
          this.track.addEventListener('click', swallow, { capture: true, once: true });
          setTimeout(() => this.track.removeEventListener('click', swallow, { capture: true }), 80);
        };
        this.track.addEventListener('pointerdown', (event) => {
          if (event.pointerType === 'mouse') return;
          id = event.pointerId;
          startX = event.clientX;
          startLeft = this.track.scrollLeft;
          active = false;
        });
        this.track.addEventListener('pointermove', (event) => {
          if (event.pointerId !== id) return;
          const delta = event.clientX - startX;
          if (!active) {
            if (Math.abs(delta) < threshold) return;
            active = true;
            startX += delta > 0 ? threshold : -threshold;
          }
          this.track.scrollLeft = startLeft - (event.clientX - startX);
        });
        this.track.addEventListener('pointerup', end);
        this.track.addEventListener('pointercancel', end);
      }

      behavior() {
        return reducedMotion() ? 'auto' : 'smooth';
      }

      cardWidth() {
        const first = this.track.firstElementChild;
        if (!first) return this.track.clientWidth;
        const gap = parseFloat(getComputedStyle(this.track).columnGap) || 0;
        return first.getBoundingClientRect().width + gap;
      }

      // One card (card width + gap) per click, as on a-diy.com (330px there: 310 card + 20 gap).
      step(direction) {
        this.track.scrollBy({ left: direction * this.cardWidth(), behavior: this.behavior() });
      }

      maxScroll() {
        return Math.max(0, this.track.scrollWidth - this.track.clientWidth);
      }

      update() {
        const max = this.maxScroll();
        const left = this.track.scrollLeft;
        // a-diy.com keeps both arrows fully visible and clickable at the ends (a click there does nothing);
        // aria-disabled tells assistive tech the same without dimming or removing the button from the tab order.
        if (this.prev) this.prev.setAttribute('aria-disabled', String(left <= 1));
        if (this.next) this.next.setAttribute('aria-disabled', String(left >= max - 1));
        this.classList.toggle('is-static', max <= 1);
        if (this.bar && this.thumb) {
          const barWidth = this.bar.clientWidth;
          const ratio = max > 0 ? this.track.clientWidth / this.track.scrollWidth : 1;
          const thumbWidth = Math.max(24, barWidth * ratio);
          const x = max > 0 ? (left / max) * (barWidth - thumbWidth) : 0;
          this.thumb.style.setProperty('--thumb-w', `${thumbWidth}px`);
          this.thumb.style.setProperty('--thumb-x', `${x}px`);
        }
      }

      setupThumb() {
        this.bar.addEventListener('click', (event) => {
          if (event.target === this.thumb) return;
          const rect = this.bar.getBoundingClientRect();
          const fraction = (event.clientX - rect.left) / rect.width;
          this.track.scrollTo({ left: fraction * this.maxScroll(), behavior: this.behavior() });
        });
        this.thumb.addEventListener('pointerdown', (event) => {
          event.preventDefault();
          this.thumb.setPointerCapture(event.pointerId);
          const startX = event.clientX;
          const startLeft = this.track.scrollLeft;
          const barWidth = this.bar.clientWidth;
          const thumbWidth = this.thumb.getBoundingClientRect().width;
          const move = (e) => {
            const span = barWidth - thumbWidth || 1;
            this.track.scrollLeft = startLeft + ((e.clientX - startX) / span) * this.maxScroll();
          };
          const up = () => {
            this.thumb.removeEventListener('pointermove', move);
            this.thumb.removeEventListener('pointerup', up);
            this.thumb.removeEventListener('pointercancel', up);
          };
          this.thumb.addEventListener('pointermove', move);
          this.thumb.addEventListener('pointerup', up);
          this.thumb.addEventListener('pointercancel', up);
        });
      }

      setupDrag() {
        let startX = 0;
        let startLeft = 0;
        let dragging = false;
        let moved = false;
        this.track.querySelectorAll('img, a').forEach((el) => el.setAttribute('draggable', 'false'));
        this.track.addEventListener('pointerdown', (event) => {
          if (event.pointerType !== 'mouse' || event.button !== 0) return;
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
          const swallow = (e) => {
            e.preventDefault();
            e.stopPropagation();
          };
          if (this.hasAttribute('data-free')) {
            this.track.addEventListener('click', swallow, { capture: true, once: true });
            setTimeout(() => this.track.removeEventListener('click', swallow, { capture: true }), 80);
            return;
          }
          const delta = event.clientX - startX;
          const card = this.cardWidth();
          const position = startLeft / card;
          let index = Math.round(this.track.scrollLeft / card);
          if (Math.abs(delta) > 40) index = delta < 0 ? Math.ceil(position + 0.01) : Math.floor(position - 0.01);
          this.track.scrollTo({ left: Math.max(0, index) * card, behavior: this.behavior() });
          this.track.addEventListener('click', swallow, { capture: true, once: true });
          setTimeout(() => this.track.removeEventListener('click', swallow, { capture: true }), 80);
        };
        window.addEventListener('pointermove', this.onDragMove);
        window.addEventListener('pointerup', this.onDragEnd);
      }
    }
    customElements.define('adiy-carousel', AdiyCarousel);
  }

  if (!customElements.get('adiy-rotator')) {
    class AdiyRotator extends HTMLElement {
      connectedCallback() {
        this.items = Array.from(this.querySelectorAll('[data-item]'));
        if (this.items.length === 0) return;
        this.quote = this.querySelector('[data-quote]');
        this.rail = this.querySelector('[data-rail]');
        this.interval = parseInt(this.dataset.interval, 10) || 3000;
        this.index = Math.max(0, this.items.findIndex((item) => item.classList.contains('is-active')));
        this.paused = false;
        this.hovered = false;
        this.focused = false;

        this.items.forEach((item, i) => {
          item.addEventListener('mouseenter', () => this.activate(i, true));
          item.addEventListener('focus', () => this.activate(i, true));
        });
        this.addEventListener('mouseenter', () => {
          this.hovered = true;
          this.stop();
        });
        this.addEventListener('mouseleave', () => {
          this.hovered = false;
          this.start();
        });
        this.addEventListener('focusin', (e) => {
          if (e.target === this.toggle) return;
          this.focused = true;
          this.stop();
        });
        this.addEventListener('focusout', (e) => {
          if (this.contains(e.relatedTarget) && e.relatedTarget !== this.toggle) return;
          this.focused = false;
          this.start();
        });

        this.toggle = this.querySelector('[data-rotator-toggle]');
        if (this.toggle) {
          this.toggle.hidden = reducedMotion() || this.items.length < 2;
          this.toggle.addEventListener('click', () => {
            this.paused = !this.paused;
            this.toggle.setAttribute('aria-pressed', String(this.paused));
            if (this.paused) {
              this.stop();
            } else {
              this.hovered = false;
              this.focused = false;
              this.start();
            }
          });
        }

        this.resizeObserver = new ResizeObserver(() => this.position());
        this.resizeObserver.observe(this);
        this.activate(this.index, false);
        this.start();
      }

      disconnectedCallback() {
        this.stop();
        if (this.resizeObserver) this.resizeObserver.disconnect();
      }

      start() {
        this.stop();
        if (this.paused || this.hovered || this.focused || reducedMotion() || this.items.length < 2) return;
        this.timer = setInterval(() => this.activate((this.index + 1) % this.items.length, false), this.interval);
      }

      stop() {
        if (this.timer) clearInterval(this.timer);
        this.timer = null;
      }

      activate(i, byUser) {
        const forward = i >= this.index;
        const switched = i !== this.index;
        this.index = i;
        this.items.forEach((item, n) => {
          item.classList.toggle('is-active', n === i);
          if (n === i) item.setAttribute('aria-current', 'true');
          else item.removeAttribute('aria-current');
        });
        // The quote slides in again on every logo switch (LogoBar: opacity + translateY ±90%, .4s), also when the logos
        // share one quote and the text stays the same; the first activate() on load only fills the text.
        const text = this.items[i].dataset.quote;
        if (this.quote && text && (switched || this.quote.textContent !== text)) {
          this.quote.setAttribute('aria-live', byUser ? 'polite' : 'off');
          if (reducedMotion()) {
            this.quote.textContent = text;
          } else {
            this.quote.classList.remove('is-in');
            this.quote.dataset.from = forward ? 'below' : 'above';
            if (this.quote.textContent !== text) this.quote.textContent = text; // same text: replay only, nothing new to announce
            void this.quote.offsetWidth;
            this.quote.classList.add('is-in');
          }
        }
        this.position();
      }

      position() {
        if (!this.rail || !this.items.length) return;
        const itemWidth = this.items[0].getBoundingClientRect().width || 1;
        const visible = Math.max(1, Math.round(this.clientWidth / itemWidth));
        const maxStart = Math.max(0, this.items.length - visible);
        const start = Math.min(maxStart, Math.max(0, this.index - visible + 1));
        this.rail.style.setProperty('--rail-x', `${-start * itemWidth}px`);
      }
    }
    customElements.define('adiy-rotator', AdiyRotator);
  }
})();
