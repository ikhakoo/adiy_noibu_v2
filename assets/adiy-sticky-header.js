/*
  adiy-sticky-header.js — <adiy-sticky-header> (sections/header.liquid). Replaces Dawn's <sticky-header>.
  Spec: specs/interactions.md I-01.
  - window scroll (passive); deltas under 6px are ignored.
  - scrollY > threshold (data-threshold, default 60): adds html.adiy-scrolled. CSS then hides the announcement
    (opacity 0 + visibility hidden, .2s), moves the bar up to 20px from the top (.25s) and turns the home bar green (.4s).
  - scrollY <= threshold: class removed, rest state restored. Evaluated once on load (anchor/back navigation).
  - any downward scroll closes open mega menus (event "adiy:mega-close").
  - keeps --adiy-header-bottom (bar bottom in px) on <html> for the phone drawer position.
  - keeps --adiy-ann-h (height of the fixed announcement section) on <html>, measured on load, resize and when the
    bar's size changes (wrapping sale text, fonts). The Liquid value in announcement-bar.liquid is the first paint.
    observeAnnouncement() re-finds the bar; assets/adiy-editor.js calls it on shopify:section:load (theme editor only).
  Reduced motion: handled in CSS (transitions off).
  No forced layout (perf-audit-2 #6): the bar position is read in a requestAnimationFrame after class/variable
  writes (scheduleBottom), and the announcement height comes from the ResizeObserver entry (its first callback runs
  after the first layout), not from offsetHeight at init.
*/
(() => {
  if (customElements.get('adiy-sticky-header')) return;

  class AdiyStickyHeader extends HTMLElement {
    connectedCallback() {
      this.threshold = parseInt(this.dataset.threshold, 10);
      if (Number.isNaN(this.threshold)) this.threshold = 60;
      this.bar = this.querySelector('.adiy-header__bar');
      this.lastY = window.scrollY;
      this.ticking = false;

      this.onScroll = this.onScroll.bind(this);
      this.updateBottom = this.updateBottom.bind(this);
      this.scheduleBottom = this.scheduleBottom.bind(this);

      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.scheduleBottom, { passive: true });
      this.addEventListener('transitionend', this.scheduleBottom);
      // Dawn's drawer reads the position when it opens.
      this.querySelector('header-drawer summary')?.addEventListener('click', this.updateBottom);

      this.updateAnnouncement = this.updateAnnouncement.bind(this);
      this.observeAnnouncement();

      this.apply(window.scrollY);
    }

    // One bar measurement per frame, after pending style writes have been laid out.
    scheduleBottom() {
      if (this.bottomQueued) return;
      this.bottomQueued = true;
      window.requestAnimationFrame(() => {
        this.bottomQueued = false;
        this.updateBottom();
      });
    }

    // Also called by adiy-editor.js after the announcement section is reloaded in the theme editor (new element).
    observeAnnouncement() {
      this.annObserver?.disconnect();
      this.annObserver = null;
      this.announcement = document.querySelector('.announcement-bar-section:not(:has(.adiy-ann--landing))');
      if (this.announcement && 'ResizeObserver' in window) {
        this.annObserver = new ResizeObserver(this.updateAnnouncement);
        this.annObserver.observe(this.announcement); // first callback arrives after layout
      } else {
        this.updateAnnouncement();
      }
    }

    updateAnnouncement(entries) {
      if (!this.announcement) return;
      const size = entries && entries[0] && entries[0].borderBoxSize && entries[0].borderBoxSize[0];
      const h = Math.round(size ? size.blockSize : this.announcement.offsetHeight);
      if (h > 0) document.documentElement.style.setProperty('--adiy-ann-h', `${h}px`);
      this.scheduleBottom();
    }

    disconnectedCallback() {
      window.removeEventListener('scroll', this.onScroll);
      window.removeEventListener('resize', this.scheduleBottom);
      this.annObserver?.disconnect();
      document.documentElement.classList.remove('adiy-scrolled');
    }

    onScroll() {
      if (this.ticking) return;
      this.ticking = true;
      window.requestAnimationFrame(() => {
        this.ticking = false;
        const y = window.scrollY;
        if (Math.abs(y - this.lastY) < 6) return;
        if (y > this.lastY) document.dispatchEvent(new CustomEvent('adiy:mega-close'));
        this.lastY = y;
        this.apply(y);
      });
    }

    apply(y) {
      document.documentElement.classList.toggle('adiy-scrolled', y > this.threshold);
      this.scheduleBottom();
    }

    updateBottom() {
      if (!this.bar) return;
      const bottom = Math.round(this.bar.getBoundingClientRect().bottom);
      document.documentElement.style.setProperty('--adiy-header-bottom', `${bottom}px`);
    }
  }

  customElements.define('adiy-sticky-header', AdiyStickyHeader);
})();
