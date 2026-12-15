/*
  adiy-reviews-wall.js — one job: the reviews wall layout and its Read More clamp (I-40, I-41).
  Custom element <adiy-reviews-wall data-layout="masonry|grid" data-collapse="1000" data-mode="link|expand|none">.
  Markup: [data-wall] holding [data-card] children; [data-toggle] expand button (expand mode);
  [data-readmore] buttons inside text cards (hidden until the text really overflows 4 lines).
  Masonry: cards are moved into N column wrappers (N from the CSS custom property --rw-cols, 4 desktop / 1 phone),
  each card into the currently shortest column, keeping source order across rows. Without JS the CSS column fallback shows.
  Collapsed walls make cards below the fold inert, so keyboard users never tab into hidden cards.
  Columns are rebuilt only when the column count changes (resize) or while images are still loading and the visitor
  has not opened a card yet; Read More toggles in place, so the pressed button keeps keyboard focus (WCAG 2.4.3).
  Used by: reviews-wall (home, PDP, Reviews page, material/size pages...).
*/
(() => {
  if (customElements.get('adiy-reviews-wall')) return;

  class AdiyReviewsWall extends HTMLElement {
    connectedCallback() {
      this.wall = this.querySelector('[data-wall]');
      if (!this.wall) return;
      this.cards = Array.from(this.wall.querySelectorAll('[data-card]'));
      this.layout = this.dataset.layout || 'masonry';
      this.collapse = parseInt(this.dataset.collapse, 10) || 0;
      this.toggleBtn = this.querySelector('[data-toggle]');
      this.expanded = false;

      this.setupReadMore();
      if (this.toggleBtn) this.toggleBtn.addEventListener('click', () => this.toggleExpand());

      this.columns = 0;
      this.lastWidth = 0;
      this.resizeObserver = new ResizeObserver(() => {
        if (Math.abs(this.clientWidth - this.lastWidth) < 1) return;
        this.lastWidth = this.clientWidth;
        this.requestLayout(false);
      });
      this.resizeObserver.observe(this);
      this.touched = false;
      this.wall.addEventListener('load', () => this.requestLayout(!this.touched), true);
      this.requestLayout(true);
    }

    disconnectedCallback() {
      if (this.resizeObserver) this.resizeObserver.disconnect();
    }

    // reflow = true rebuilds the columns even when their number is unchanged (first paint, image loads)
    requestLayout(reflow) {
      this.pendingReflow = this.pendingReflow || reflow === true;
      cancelAnimationFrame(this.frame);
      this.frame = requestAnimationFrame(() => {
        const force = this.pendingReflow;
        this.pendingReflow = false;
        this.syncReadMore();
        if (this.layout === 'masonry') this.masonry(force);
        this.applyCollapse();
      });
    }

    masonry(force) {
      const count = parseInt(getComputedStyle(this).getPropertyValue('--rw-cols'), 10) || 1;
      if (!force && count === this.columns) return;
      const focused = this.contains(document.activeElement) ? document.activeElement : null;
      const cols = [];
      for (let i = 0; i < count; i += 1) {
        const col = document.createElement('div');
        col.className = 'reviews-wall__col';
        cols.push(col);
      }
      const fragment = document.createDocumentFragment();
      cols.forEach((col) => fragment.appendChild(col));
      // measure heights in the current layout, then place each card in the shortest column
      const heights = new Array(count).fill(0);
      const sizes = this.cards.map((card) => card.getBoundingClientRect().height);
      this.wall.classList.add('is-masonry');
      this.cards.forEach((card, i) => {
        let target = 0;
        for (let c = 1; c < count; c += 1) if (heights[c] < heights[target] - 1) target = c;
        cols[target].appendChild(card);
        heights[target] += sizes[i] || 1;
      });
      this.wall.replaceChildren(fragment);
      this.columns = count;
      if (focused && focused !== document.activeElement) focused.focus({ preventScroll: true });
    }

    applyCollapse() {
      if (!this.collapse || this.expanded) {
        this.classList.remove('is-collapsed');
        this.cards.forEach((card) => card.removeAttribute('inert'));
        return;
      }
      const overflows = this.wall.scrollHeight > this.collapse + 40;
      this.classList.toggle('is-collapsed', overflows);
      const top = this.wall.getBoundingClientRect().top;
      this.cards.forEach((card) => {
        const hidden = overflows && card.getBoundingClientRect().top - top > this.collapse - 150;
        if (hidden) card.setAttribute('inert', '');
        else card.removeAttribute('inert');
      });
    }

    toggleExpand() {
      this.expanded = !this.expanded;
      this.toggleBtn.setAttribute('aria-expanded', String(this.expanded));
      const label = this.expanded ? this.toggleBtn.dataset.lessLabel : this.toggleBtn.dataset.moreLabel;
      if (label) this.toggleBtn.textContent = label;
      this.applyCollapse();
    }

    setupReadMore() {
      this.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-readmore]');
        if (!btn) return;
        const card = btn.closest('[data-card]');
        const open = !card.classList.contains('is-expanded');
        card.classList.toggle('is-expanded', open);
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? btn.dataset.lessLabel : btn.dataset.moreLabel;
        // in place: no column rebuild, so the card stays put and the button keeps focus
        this.touched = true;
        this.syncReadMore();
        this.applyCollapse();
      });
    }

    syncReadMore() {
      this.querySelectorAll('[data-readmore]').forEach((btn) => {
        const card = btn.closest('[data-card]');
        if (card.classList.contains('is-expanded')) return;
        const text = card.querySelector('.review-card__text');
        btn.hidden = !text || text.scrollHeight <= text.clientHeight + 2;
      });
    }
  }

  customElements.define('adiy-reviews-wall', AdiyReviewsWall);
})();
