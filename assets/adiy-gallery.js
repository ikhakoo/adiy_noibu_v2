/*
  adiy-gallery.js — one job: photo gallery groups (load more / show less, I-38) and the lightbox (I-39).
  Custom element <adiy-gallery data-initial="2" data-step="1"> (data-step = groups shown per LOAD MORE click).
  Markup: [data-group] blocks of photos (groups after data-initial start hidden), [data-more] / [data-less] buttons,
  [data-status] live region, photo buttons [data-index] with data-src / data-alt, and one <dialog data-lightbox>
  holding [data-lb-img], [data-lb-prev], [data-lb-next], [data-lb-close], [data-lb-count].
  Used by: photo-gallery (mosaic, static mosaic, strip). Later: product photo tiles if they open a lightbox.
  Show less removes one group at a time (SpecMedia default). Esc, arrows and backdrop click close/navigate.
*/
(() => {
  if (customElements.get('adiy-gallery')) return;

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  class AdiyGallery extends HTMLElement {
    connectedCallback() {
      this.groups = Array.from(this.querySelectorAll('[data-group]'));
      this.initial = parseInt(this.dataset.initial, 10) || this.groups.length;
      this.step = Math.max(1, parseInt(this.dataset.step, 10) || 1);
      this.more = this.querySelector('[data-more]');
      this.less = this.querySelector('[data-less]');
      this.status = this.querySelector('[data-status]');
      this.dialog = this.querySelector('[data-lightbox]');

      if (this.more) this.more.addEventListener('click', () => this.showMore());
      if (this.less) this.less.addEventListener('click', () => this.showLess());

      this.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-index]');
        if (trigger && this.contains(trigger) && this.dialog) {
          event.preventDefault();
          this.open(trigger);
        }
      });

      if (this.dialog) this.setupLightbox();
      this.syncButtons();
    }

    visibleCount() {
      return this.groups.filter((group) => !group.hidden).length;
    }

    syncButtons() {
      const visible = this.visibleCount();
      if (this.more) this.more.hidden = visible >= this.groups.length;
      if (this.less) this.less.hidden = visible <= this.initial;
    }

    /* Photos of a group hidden at load sit in a <template>: move them into the page the first time it is shown. */
    fillGroup(group) {
      const template = group.querySelector('template[data-group-photos]');
      if (template) template.replaceWith(template.content);
    }

    showMore() {
      const batch = this.groups.filter((group) => group.hidden).slice(0, this.step);
      if (!batch.length) return;
      batch.forEach((group) => {
        this.fillGroup(group);
        group.hidden = false;
        group.classList.add('is-new');
      });
      const next = batch[0];
      const count = batch.reduce((sum, group) => sum + group.querySelectorAll('img').length, 0);
      if (this.status) {
        const template = this.status.dataset.statusTemplate || '[count] more photos loaded';
        this.status.textContent = template.replace('[count]', String(count));
      }
      const first = next.querySelector('[data-index]');
      if (first) first.focus({ preventScroll: true });
      this.syncButtons();
    }

    showLess() {
      const shown = this.groups.filter((group) => !group.hidden);
      if (shown.length <= this.initial) return;
      const last = shown[shown.length - 1];
      last.hidden = true;
      last.classList.remove('is-new');
      this.syncButtons();
      if (this.status) this.status.textContent = '';
      const target = this.less && !this.less.hidden ? this.less : this.more;
      if (target) target.focus({ preventScroll: true });
      last.previousElementSibling?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }

    photos() {
      return Array.from(this.querySelectorAll('[data-index]')).filter((el) => !el.closest('[data-group][hidden]'));
    }

    setupLightbox() {
      this.lbImg = this.dialog.querySelector('[data-lb-img]');
      this.lbCount = this.dialog.querySelector('[data-lb-count]');
      this.dialog.querySelector('[data-lb-prev]')?.addEventListener('click', () => this.go(-1));
      this.dialog.querySelector('[data-lb-next]')?.addEventListener('click', () => this.go(1));
      this.dialog.querySelector('[data-lb-close]')?.addEventListener('click', () => this.close());
      this.dialog.addEventListener('click', (event) => {
        if (event.target === this.dialog) this.close();
      });
      this.dialog.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') this.go(-1);
        if (event.key === 'ArrowRight') this.go(1);
      });
      this.dialog.addEventListener('close', () => {
        document.documentElement.classList.remove('adiy-scroll-lock');
        if (this.lastTrigger) this.lastTrigger.focus({ preventScroll: true });
      });
    }

    open(trigger) {
      this.list = this.photos();
      this.current = this.list.indexOf(trigger);
      this.lastTrigger = trigger;
      this.render();
      if (typeof this.dialog.showModal === 'function') this.dialog.showModal();
      else this.dialog.setAttribute('open', '');
      document.documentElement.classList.add('adiy-scroll-lock');
      this.dialog.querySelector('[data-lb-close]')?.focus();
    }

    close() {
      if (typeof this.dialog.close === 'function') this.dialog.close();
      else this.dialog.removeAttribute('open');
    }

    go(direction) {
      if (!this.list || !this.list.length) return;
      this.current = (this.current + direction + this.list.length) % this.list.length;
      this.render();
    }

    render() {
      const item = this.list[this.current];
      if (!item || !this.lbImg) return;
      this.lbImg.src = item.dataset.src;
      this.lbImg.alt = item.dataset.alt || '';
      if (this.lbCount) this.lbCount.textContent = `${this.current + 1} / ${this.list.length}`;
    }
  }

  customElements.define('adiy-gallery', AdiyGallery);
})();
