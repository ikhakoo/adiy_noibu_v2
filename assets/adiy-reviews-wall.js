/*
  adiy-reviews-wall.js — one job: the reviews wall layout and its Read More clamp (I-40, I-41).
  Custom element <adiy-reviews-wall data-layout="masonry|grid" data-collapse="1000" data-mode="link|expand|none">.
  Markup: [data-wall] holding [data-card] children; [data-toggle] expand button (expand mode); optional hidden
  [data-rest] container after the wall (reviews beyond the maximum: plain text for search engines, never measured).
  Its <template data-rest-card> cards are built only as needed: on a collapsed wall, just enough to fill the columns up
  to the fold (fillFold, so the wall looks as if every review were a card); in expand mode, the rest on the first expand;
  [data-readmore] buttons inside text cards (hidden until the text really overflows 4 lines).
  Masonry: cards are moved into N column wrappers (N from the CSS custom property --rw-cols, 4 desktop / 1 phone),
  each card into the currently shortest column, keeping source order across rows. Without JS the CSS column fallback shows.
  Collapsed walls make cards below the fold inert, so keyboard users never tab into hidden cards.
  Columns are rebuilt only when the column count changes (resize) or, debounced, when a card's height really changes
  (ResizeObserver) while the visitor has not opened a card yet; Read More toggles in place, so the pressed button keeps keyboard focus (WCAG 2.4.3).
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
      // Card heights: a ResizeObserver on the cards replaces the old capture-phase `load` listener, which rebuilt
      // the columns on every image load. Images carry width/height, so heights rarely change; when one does (a
      // font swap, an image without dimensions), the change is reported after layout (no forced reflow) and one
      // debounced rebuild follows, only while the visitor has not opened a card.
      this.heights = new WeakMap();
      this.cardObserver = new ResizeObserver((entries) => this.onCardResize(entries));
      this.cards.forEach((card) => this.cardObserver.observe(card));
      this.requestLayout(true);
    }

    disconnectedCallback() {
      if (this.resizeObserver) this.resizeObserver.disconnect();
      if (this.cardObserver) this.cardObserver.disconnect();
      clearTimeout(this.settleTimer);
    }

    onCardResize(entries) {
      if (this.touched || this.layout !== 'masonry') return;
      const changed = entries.some((entry) => {
        const size = entry.borderBoxSize && entry.borderBoxSize[0];
        const height = size ? size.blockSize : entry.contentRect.height;
        const known = this.heights.get(entry.target);
        this.heights.set(entry.target, height);
        return known !== undefined && Math.abs(known - height) > 1;
      });
      if (!changed) return;
      clearTimeout(this.settleTimer);
      this.settleTimer = setTimeout(() => {
        if (!this.touched) this.requestLayout(true);
      }, 150);
    }

    // reflow = true rebuilds the columns even when their number is unchanged (first paint, image loads)
    requestLayout(reflow) {
      this.pendingReflow = this.pendingReflow || reflow === true;
      cancelAnimationFrame(this.frame);
      this.frame = requestAnimationFrame(() => {
        const force = this.pendingReflow;
        this.pendingReflow = false;
        this.syncReadMore();
        const geometry = this.layout === 'masonry' ? this.masonry(force) : null;
        this.applyCollapse(geometry);
      });
    }

    // Returns the new geometry ({ height, tops }) when the columns were rebuilt, so applyCollapse() needs no second
    // layout pass (perf-3 #4); null when nothing changed.
    masonry(force) {
      const count = parseInt(getComputedStyle(this).getPropertyValue('--rw-cols'), 10) || 1;
      if (!force && count === this.columns) return null;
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
      this.cards.forEach((card, i) => this.heights.set(card, sizes[i]));
      // Same geometry the browser lays out after the move: a column is as wide as a CSS column of the fallback
      // (both N equal columns, 14px apart), so card heights do not change; cards stack ROW_GAP apart from the wall top.
      const ROW_GAP = 20; // .reviews-wall__col gap (assets/section-reviews-wall.css)
      const bottoms = new Array(count).fill(0);
      const tops = new Array(this.cards.length).fill(0);
      this.wall.classList.add('is-masonry');
      this.cards.forEach((card, i) => {
        let target = 0;
        for (let c = 1; c < count; c += 1) if (heights[c] < heights[target] - 1) target = c;
        if (cols[target].childElementCount) bottoms[target] += ROW_GAP;
        tops[i] = bottoms[target];
        bottoms[target] += sizes[i];
        cols[target].appendChild(card);
        heights[target] += sizes[i] || 1;
      });
      this.wall.replaceChildren(fragment);
      if (this.collapse && !this.expanded) this.fillFold(cols, heights, bottoms, tops, ROW_GAP);
      this.columns = count;
      if (focused && focused !== document.activeElement) focused.focus({ preventScroll: true });
      return { height: Math.max(...bottoms), tops };
    }

    // geometry: from masonry() right after a rebuild (no measuring); otherwise the wall is measured.
    applyCollapse(geometry) {
      if (!this.collapse || this.expanded) {
        this.classList.remove('is-collapsed');
        this.cards.forEach((card) => card.removeAttribute('inert'));
        return;
      }
      let overflows;
      let hidden;
      if (geometry) {
        overflows = Math.round(geometry.height) > this.collapse + 40 || !!this.querySelector('[data-rest]');
        hidden = geometry.tops.map((cardTop) => overflows && cardTop > this.collapse - 150);
      } else {
        overflows = this.wall.scrollHeight > this.collapse + 40 || !!this.querySelector('[data-rest]');
        const top = this.wall.getBoundingClientRect().top;
        hidden = this.cards.map((card) => overflows && card.getBoundingClientRect().top - top > this.collapse - 150);
      }
      this.cards.forEach((card, i) => {
        if (hidden[i]) card.setAttribute('inert', '');
        else card.removeAttribute('inert');
      });
      this.classList.toggle('is-collapsed', overflows);
    }

    // Collapsed wall: keep adding the next hidden review's card (from its <template>), with the same shortest-column
    // rule, until every column reaches the fold, so the area above the fade looks as if every review were a card.
    // Cards below the fold are never built. Updates heights/bottoms/tops in place.
    fillFold(cols, heights, bottoms, tops, gap) {
      const count = cols.length;
      while (Math.min(...bottoms) < this.collapse) {
        const tpl = this.querySelector('[data-rest] template[data-rest-card]');
        const node = tpl && tpl.content.firstElementChild;
        if (!node) break;
        const card = document.importNode(node, true);
        const item = tpl.closest('[data-rest-item]');
        if (item) item.remove();
        else tpl.remove();
        let target = 0;
        for (let c = 1; c < count; c += 1) if (heights[c] < heights[target] - 1) target = c;
        cols[target].appendChild(card);
        // Read More visibility first (as syncReadMore() does for the other cards before masonry measures them)
        const btn = card.querySelector('[data-readmore]');
        const text = card.querySelector('.review-card__text');
        if (btn) btn.hidden = !text || text.scrollHeight <= text.clientHeight + 2;
        const size = card.getBoundingClientRect().height;
        if (cols[target].childElementCount > 1) bottoms[target] += gap;
        tops.push(bottoms[target]);
        bottoms[target] += size;
        heights[target] += size || 1;
        this.heights.set(card, size);
        this.cards.push(card);
        this.cardObserver.observe(card);
      }
      if (!this.querySelector('[data-rest] [data-rest-item]')) {
        const rest = this.querySelector('[data-rest]');
        if (rest) rest.remove();
      }
    }

    // Reviews after the maximum cards come as hidden plain text (.reviews-wall__rest, skipped by masonry and collapse);
    // in expand mode each also carries its full card in a <template>. Those cards are built only on the first expand.
    buildRest() {
      const rest = this.querySelector('[data-rest]');
      if (!rest) return false;
      const added = [];
      // into a column (when masonry has run) so the rebuild measures each card at its column width
      const host = this.wall.querySelector('.reviews-wall__col') || this.wall;
      rest.querySelectorAll('template[data-rest-card]').forEach((tpl) => {
        Array.from(tpl.content.children).forEach((node) => {
          const card = document.importNode(node, true);
          host.appendChild(card);
          if (card.matches('[data-card]')) added.push(card);
        });
      });
      if (!added.length) return false;
      rest.remove();
      added.forEach((card) => {
        this.cards.push(card);
        this.cardObserver.observe(card);
      });
      return true;
    }

    toggleExpand() {
      this.expanded = !this.expanded;
      if (this.expanded && !this.restBuilt) {
        this.restBuilt = true;
        if (this.buildRest()) {
          this.toggleBtn.setAttribute('aria-expanded', 'true');
          const openLabel = this.toggleBtn.dataset.lessLabel;
          if (openLabel) this.toggleBtn.textContent = openLabel;
          this.requestLayout(true);
          return;
        }
      }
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

    // All measurements first, then all writes, so toggling `hidden` never forces a layout per card.
    syncReadMore() {
      const updates = [];
      this.querySelectorAll('[data-readmore]').forEach((btn) => {
        const card = btn.closest('[data-card]');
        if (card.classList.contains('is-expanded')) return;
        const text = card.querySelector('.review-card__text');
        updates.push([btn, !text || text.scrollHeight <= text.clientHeight + 2]);
      });
      updates.forEach(([btn, hide]) => {
        if (btn.hidden !== hide) btn.hidden = hide;
      });
    }
  }

  customElements.define('adiy-reviews-wall', AdiyReviewsWall);
})();
