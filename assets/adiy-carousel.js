/*
  adiy-carousel.js — one job: horizontal sliders.
  <adiy-carousel>  scroll-snap track with arrow buttons, optional custom scroll thumb and mouse drag (I-35, I-46).
    Markup: [data-track] scroller; [data-prev]/[data-next] buttons; optional [data-thumb-bar] > [data-thumb];
    attribute data-drag enables mouse drag with snap to the nearest card; with data-free as well the row stays
    where the drag ends (no snapping, product-cards snap_mobile off). A drag never counts as a click on the card.
    Attribute data-wheel-page: a vertical-dominant wheel or trackpad gesture over the row scrolls the page even when it
    carries a little sideways movement. Chrome latches such a gesture to the row (it can scroll sideways) and then drops
    the vertical part, so the page stopped over the row; left/right swipes stay the browser's own row scrolling.
    Touch always uses the browser's own scrolling (finger-following pan with momentum, as on a-diy.com, whose rows
    are plain overflow scrollers); this element never moves the track on touch. The thumb is repainted at most once
    per animation frame while the row scrolls.
    Arrows step one card; at the ends they stay as they are (aria-disabled only), like a-diy.com.
    Used by: video-carousel (arrows + mouse drag + page wheel), product-cards (phone scroll + thumb + mouse drag).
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

        // One repaint per frame however many scroll events arrive (smooth thumb during a swipe or momentum).
        this.frame = 0;
        this.onScroll = () => {
          if (this.frame) return;
          this.frame = requestAnimationFrame(() => {
            this.frame = 0;
            this.update();
          });
        };
        this.track.addEventListener('scroll', this.onScroll, { passive: true });
        this.resizeObserver = new ResizeObserver(() => this.update());
        this.resizeObserver.observe(this.track);

        if (this.bar && this.thumb) this.setupThumb();
        if (this.hasAttribute('data-drag')) this.setupDrag();
        if (this.hasAttribute('data-wheel-page')) this.setupPageWheel();
        this.update();
      }

      disconnectedCallback() {
        if (this.resizeObserver) this.resizeObserver.disconnect();
        if (this.frame) cancelAnimationFrame(this.frame);
        this.frame = 0;
        // Drag listeners live on window: remove them when the section is reloaded or removed (theme editor).
        if (this.onDragMove) window.removeEventListener('pointermove', this.onDragMove);
        if (this.onDragEnd) window.removeEventListener('pointerup', this.onDragEnd);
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

      // Vertical-dominant wheel input with some deltaX (a slightly diagonal trackpad swipe) goes to the page. Pure vertical
      // input (deltaX 0, a mouse wheel) is left to the browser, which already scrolls the page and keeps its smooth wheel
      // animation. A cancelable event is prevented and replayed on the page. A non-cancelable one belongs to a gesture
      // whose first event the browser already took: if that gesture was latched to the row (it began sideways), the
      // vertical part is lost, so it is replayed on the page; if it began as a pure vertical page scroll, the browser keeps
      // scrolling the page itself and nothing is added (no double scroll).
      setupPageWheel() {
        let latchedToRow = false;
        this.track.addEventListener(
          'wheel',
          (event) => {
            if (event.ctrlKey) return; // pinch zoom
            const dx = Math.abs(event.deltaX);
            const dy = Math.abs(event.deltaY);
            const vertical = dx > 0 && dy > dx;
            if (event.cancelable && !vertical) latchedToRow = dx > 0;
            if (!vertical || (!event.cancelable && !latchedToRow)) return;
            if (event.cancelable) event.preventDefault();
            const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
            window.scrollBy({ top: event.deltaY * unit, left: 0, behavior: 'instant' });
          },
          { passive: false }
        );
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
