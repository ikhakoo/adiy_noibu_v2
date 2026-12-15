/*
  adiy-sticky-header.js — <adiy-sticky-header> (sections/header.liquid). Replaces Dawn's <sticky-header>.
  Spec: specs/interactions.md I-01.
  - window scroll (passive); deltas under 6px are ignored.
  - scrollY > threshold (data-threshold, default 60): adds html.adiy-scrolled. CSS then hides the announcement
    (opacity 0 + visibility hidden, .2s), moves the bar up to 20px from the top (.25s) and turns the home bar green (.4s).
  - scrollY <= threshold: class removed, rest state restored. Evaluated once on load (anchor/back navigation).
  - any downward scroll closes open mega menus (event "adiy:mega-close").
  - keeps --adiy-header-bottom (bar bottom in px) on <html> for the phone drawer position.
  Reduced motion: handled in CSS (transitions off).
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

      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.updateBottom, { passive: true });
      this.addEventListener('transitionend', this.updateBottom);
      // Dawn's drawer reads the position when it opens.
      this.querySelector('header-drawer summary')?.addEventListener('click', this.updateBottom);

      this.apply(window.scrollY);
    }

    disconnectedCallback() {
      window.removeEventListener('scroll', this.onScroll);
      window.removeEventListener('resize', this.updateBottom);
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
      this.updateBottom();
    }

    updateBottom() {
      if (!this.bar) return;
      const bottom = Math.round(this.bar.getBoundingClientRect().bottom);
      document.documentElement.style.setProperty('--adiy-header-bottom', `${bottom}px`);
    }
  }

  customElements.define('adiy-sticky-header', AdiyStickyHeader);
})();
