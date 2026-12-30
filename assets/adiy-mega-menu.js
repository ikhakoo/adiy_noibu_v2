/*
  adiy-mega-menu.js — <adiy-mega-menu> (snippet header-nav-list) + phone drawer sub-level guard.
  Spec: specs/interactions.md I-03 (desktop Shop mega menu) and I-04 (phone Shop second level).

  Desktop (<adiy-mega-menu>: link + chevron <button aria-expanded aria-controls> + .adiy-mega__panel):
  - mouseenter on the item or the panel opens at once (clears a pending close); mouseleave closes after
    data-close-delay ms (default 160). The "Shop" link itself still navigates.
  - Keyboard/touch: the chevron button toggles; focus entering the panel keeps it open; Esc closes and returns
    focus to the button; focus leaving item + panel closes it. Only one panel is open at a time.
  - document "adiy:mega-close" closes every panel (the header no longer sends it on scroll: as on the live site the
    open panel rides along with the sticky bar).
  - Open state = class .is-open + aria-expanded="true" (CSS: opacity/visibility/translateY .25s, chevron 180°).

  Phone drawer: the Shop row is an inline <details class="adiy-drawer__sub"> (accordion, as drawn). Dawn's
  MenuDrawer (global.js) would treat it as a sliding sub-panel and trap focus inside it, so clicks on its
  <summary> are stopped in the capture phase at <header-drawer>; the native <details> toggle still runs. The
  summary's aria-expanded follows the toggle event, and Esc inside the open row closes just that row.
*/
(() => {
  if (customElements.get('adiy-mega-menu')) return;

  const openMenus = new Set();

  class AdiyMegaMenu extends HTMLElement {
    connectedCallback() {
      this.button = this.querySelector('.adiy-nav__toggle');
      this.panel = this.querySelector('.adiy-mega__panel');
      this.delay = parseInt(this.dataset.closeDelay, 10);
      if (Number.isNaN(this.delay)) this.delay = 160;
      this.hoverCapable = window.matchMedia('(hover: hover)');

      this.onEnter = () => {
        if (!this.hoverCapable.matches) return;
        this.open();
      };
      this.onLeave = () => {
        if (!this.hoverCapable.matches) return;
        this.scheduleClose();
      };
      this.onKeyDown = (event) => {
        if (event.key !== 'Escape' || !this.isOpen) return;
        event.stopPropagation();
        this.close();
        this.button?.focus();
      };
      this.onFocusOut = (event) => {
        if (!this.isOpen) return;
        if (event.relatedTarget && this.contains(event.relatedTarget)) return;
        this.close();
      };
      this.onFocusIn = (event) => {
        if (this.panel?.contains(event.target)) this.open();
      };
      this.onGlobalClose = () => this.close();
      this.onDocClick = (event) => {
        if (this.isOpen && !this.contains(event.target)) this.close();
      };

      this.addEventListener('mouseenter', this.onEnter);
      this.addEventListener('mouseleave', this.onLeave);
      this.addEventListener('keydown', this.onKeyDown);
      this.addEventListener('focusout', this.onFocusOut);
      this.addEventListener('focusin', this.onFocusIn);
      this.button?.addEventListener('click', (event) => {
        // Mouse: hover has already opened the panel, so a click must not toggle it shut (mouseleave closes it).
        // Keyboard and touch clicks still toggle.
        if (event.pointerType === 'mouse' && this.hoverCapable.matches) {
          this.open();
          return;
        }
        if (this.isOpen) this.close();
        else this.open();
      });
      document.addEventListener('adiy:mega-close', this.onGlobalClose);
      document.addEventListener('click', this.onDocClick);
    }

    disconnectedCallback() {
      document.removeEventListener('adiy:mega-close', this.onGlobalClose);
      document.removeEventListener('click', this.onDocClick);
      openMenus.delete(this);
    }

    get isOpen() {
      return this.classList.contains('is-open');
    }

    open() {
      clearTimeout(this.timer);
      if (this.isOpen) return;
      openMenus.forEach((menu) => menu !== this && menu.close());
      this.classList.add('is-open');
      this.button?.setAttribute('aria-expanded', 'true');
      openMenus.add(this);
    }

    scheduleClose() {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.close(), this.delay);
    }

    close() {
      clearTimeout(this.timer);
      if (!this.isOpen) return;
      this.classList.remove('is-open');
      this.button?.setAttribute('aria-expanded', 'false');
      openMenus.delete(this);
    }
  }

  customElements.define('adiy-mega-menu', AdiyMegaMenu);

  // Phone drawer: keep Dawn's MenuDrawer away from the inline Shop accordion.
  const guardDrawer = (root = document) => {
    root.querySelectorAll('header-drawer').forEach((drawer) => {
      if (drawer.dataset.adiyGuard) return;
      drawer.dataset.adiyGuard = 'true';
      drawer.addEventListener(
        'click',
        (event) => {
          if (event.target.closest('.adiy-drawer__sub > summary')) event.stopPropagation();
        },
        true
      );
      drawer.querySelectorAll('.adiy-drawer__sub').forEach((sub) => {
        const summary = sub.querySelector(':scope > summary');
        if (!summary) return;
        // Dawn (global.js) gives every summary under #Details-menu-drawer-container aria-expanded="false" and updates
        // it from a click listener that the guard above stops, so keep it in step with the native toggle.
        const sync = () => summary.setAttribute('aria-expanded', sub.open ? 'true' : 'false');
        sync();
        sub.addEventListener('toggle', sync);
        // Esc inside the open Shop row closes only that row and returns focus to its summary (Dawn would close
        // the whole drawer).
        sub.addEventListener('keyup', (event) => {
          if (event.code?.toUpperCase() !== 'ESCAPE' || !sub.open) return;
          event.stopPropagation();
          sub.open = false;
          summary.focus();
        });
      });
    });
  };

  guardDrawer();
  document.addEventListener('shopify:section:load', (event) => guardDrawer(event.target));
})();
