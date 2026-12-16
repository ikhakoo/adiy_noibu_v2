/*
  adiy-sticky-header.js — <adiy-sticky-header> (sections/header.liquid). Replaces Dawn's <sticky-header>.
  Spec: specs/interactions.md I-01, measured against the live theme (sticky-header, type "always").
  - The section wrapper is position: sticky; top: 0 (section-header.css). The announcement bar above it is static, so
    the bar scrolls up with the page until it reaches the top of the window, then stays there.
  - "Past the header": scrolling down with scrollY beyond the bar's resting bottom (announcement + bar: 119.4px
    desktop / 115.8px phone) adds html.adiy-scrolled. CSS then moves the bar to "Scrolled bar offset" (top 20px,
    .2s ease-in-out) and turns the home bar green (.4s).
  - Back at the bar's resting top (scrollY <= announcement height) the class is removed (no transition: the bar
    snaps back into the page flow). Between the two lines the class is left as it is, as on the live site.
  - Resting top/bottom are measured from the element before the section (the announcement), which never moves, on
    load and on resize; they do not depend on the current sticky offset.
  - keeps --adiy-header-bottom (bar bottom in px, viewport) on <html> for the phone drawer position.
  Reduced motion: handled in CSS (transitions off).
  No forced layout in the scroll path: measurements run in a requestAnimationFrame after class writes.
*/
(() => {
  if (customElements.get('adiy-sticky-header')) return;

  class AdiyStickyHeader extends HTMLElement {
    connectedCallback() {
      this.section = this.closest('.shopify-section') || this.parentElement;
      this.bar = this.querySelector('.adiy-header__bar');
      this.lastY = window.scrollY;
      this.ticking = false;
      this.bounds = { top: 0, bottom: 0 };

      this.onScroll = this.onScroll.bind(this);
      this.onResize = this.onResize.bind(this);
      this.updateBottom = this.updateBottom.bind(this);
      this.scheduleBottom = this.scheduleBottom.bind(this);

      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onResize, { passive: true });
      this.section.addEventListener('transitionend', this.scheduleBottom);
      // Dawn's drawer reads the position when it opens.
      this.querySelector('header-drawer summary')?.addEventListener('click', this.updateBottom);

      this.observeAnnouncement();

      window.requestAnimationFrame(() => {
        this.measure();
        this.apply(window.scrollY, true);
      });
    }

    // Announcement height changes (wrapping sale text, fonts) move the resting position. Also called by
    // assets/adiy-editor.js after the announcement section is reloaded in the theme editor (new element).
    observeAnnouncement() {
      this.resizeObserver?.disconnect();
      if (!('ResizeObserver' in window)) return;
      this.resizeObserver = new ResizeObserver(this.onResize);
      this.resizeObserver.observe(this.section);
      if (this.section.previousElementSibling) this.resizeObserver.observe(this.section.previousElementSibling);
    }

    disconnectedCallback() {
      window.removeEventListener('scroll', this.onScroll);
      window.removeEventListener('resize', this.onResize);
      this.resizeObserver?.disconnect();
      document.documentElement.classList.remove('adiy-scrolled');
    }

    // Resting position of the bar in document coordinates: right below the element before the section.
    measure() {
      const prev = this.section.previousElementSibling;
      const top = prev
        ? prev.getBoundingClientRect().bottom + window.scrollY
        : this.section.parentElement.getBoundingClientRect().top + window.scrollY;
      this.bounds = { top, bottom: top + this.section.offsetHeight };
    }

    onResize() {
      if (this.resizeQueued) return;
      this.resizeQueued = true;
      window.requestAnimationFrame(() => {
        this.resizeQueued = false;
        this.measure();
        this.updateBottom();
      });
    }

    onScroll() {
      if (this.ticking) return;
      this.ticking = true;
      window.requestAnimationFrame(() => {
        this.ticking = false;
        this.apply(window.scrollY, false);
      });
    }

    apply(y, initial) {
      const root = document.documentElement;
      const was = root.classList.contains('adiy-scrolled');
      let next = was;
      if (y > this.bounds.bottom && (initial || y !== this.lastY)) next = true;
      else if (y <= this.bounds.top) next = false;
      this.lastY = y;
      if (next !== was) root.classList.toggle('adiy-scrolled', next);
      this.scheduleBottom();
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

    updateBottom() {
      if (!this.bar) return;
      const bottom = Math.round(this.bar.getBoundingClientRect().bottom);
      document.documentElement.style.setProperty('--adiy-header-bottom', `${bottom}px`);
    }
  }

  customElements.define('adiy-sticky-header', AdiyStickyHeader);
})();
