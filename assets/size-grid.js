/*
  size-grid.js — <size-grid> custom element for sections/size-grid.liquid (I-31..I-34, specs/interactions.md C).
  - Filter tabs: buttons [data-filter] (all | wood | composite | compact | standard), one aria-pressed="true".
  - Sort: select [data-sort] (featured | size-asc | size-desc | price-asc | price-desc) by data-index / data-size / data-price.
  - Count: [data-count] shows the visible cards; [data-empty] shown when none.
  - Swatches: .size-card__swatch buttons toggle aria-pressed and swap the card image to data-image.
  Cards carry a stretched link, so the whole card is clickable; swatch buttons sit above it (z-index).
  Reduced motion: no fade.
*/
if (!customElements.get('size-grid')) {
  class SizeGrid extends HTMLElement {
    connectedCallback() {
      this.grid = this.querySelector('[data-grid]');
      if (!this.grid) return;
      this.cards = Array.from(this.grid.querySelectorAll('[data-size-card]'));
      this.countEl = this.querySelector('[data-count]');
      this.emptyEl = this.querySelector('[data-empty]');
      this.sortEl = this.querySelector('[data-sort]');
      this.tabs = Array.from(this.querySelectorAll('[data-filter]'));
      this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.tabs.forEach((tab) => tab.addEventListener('click', () => this.setFilter(tab)));
      if (this.sortEl) this.sortEl.addEventListener('change', () => this.sort(this.sortEl.value));
      this.grid.addEventListener('click', (event) => {
        const swatch = event.target.closest('.size-card__swatch');
        if (swatch) this.selectSwatch(swatch);
      });
    }

    setFilter(tab) {
      this.tabs.forEach((t) => t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'));
      const filter = tab.dataset.filter;
      let visible = 0;
      this.cards.forEach((card) => {
        const show =
          filter === 'all' ||
          card.dataset.material === filter ||
          card.dataset.series === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (this.countEl) this.countEl.textContent = visible;
      if (this.emptyEl) this.emptyEl.hidden = visible > 0;
      this.fade();
    }

    sort(order) {
      const key = {
        featured: ['index', 1],
        'size-asc': ['size', 1],
        'size-desc': ['size', -1],
        'price-asc': ['price', 1],
        'price-desc': ['price', -1],
      }[order] || ['index', 1];
      const [field, dir] = key;
      const sorted = [...this.cards].sort((a, b) => {
        const diff = (Number(a.dataset[field]) || 0) - (Number(b.dataset[field]) || 0);
        return diff !== 0 ? diff * dir : (Number(a.dataset.index) || 0) - (Number(b.dataset.index) || 0);
      });
      sorted.forEach((card) => this.grid.appendChild(card));
      this.fade();
    }

    selectSwatch(swatch) {
      const group = swatch.parentElement;
      group.querySelectorAll('.size-card__swatch').forEach((s) =>
        s.setAttribute('aria-pressed', s === swatch ? 'true' : 'false')
      );
      const src = swatch.dataset.image;
      const img = swatch.closest('[data-size-card]')?.querySelector('.size-card__media img');
      if (src && img) {
        img.removeAttribute('srcset');
        img.src = src;
      }
    }

    fade() {
      if (this.reduced) return;
      this.grid.classList.remove('is-swapping');
      void this.grid.offsetWidth;
      this.grid.classList.add('is-swapping');
    }
  }
  customElements.define('size-grid', SizeGrid);
}
