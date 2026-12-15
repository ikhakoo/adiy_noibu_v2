/*
  adiy-tabs.js — one job: ARIA tabs (I-47).
  Custom element <adiy-tabs>. Markup: [role=tablist] > [role=tab][aria-controls] buttons, [role=tabpanel] panels.
  Click or Left/Right/Home/End (automatic activation) switch tabs; the new panel fades in (class is-entering);
  every <adiy-accordion> in the panels is closed after a switch; the active tab is scrolled into view on phones.
  Dispatches 'adiy:tabchange' { detail: { index } }.
  Used by: faq-tabs. Later: size-grid filters, location-directory regions.
*/
(() => {
  if (customElements.get('adiy-tabs')) return;

  class AdiyTabs extends HTMLElement {
    connectedCallback() {
      this.tabs = Array.from(this.querySelectorAll('[role="tab"]')).filter((tab) => tab.closest('adiy-tabs') === this);
      this.panels = this.tabs.map((tab) => this.querySelector(`#${CSS.escape(tab.getAttribute('aria-controls'))}`));
      this.tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => this.select(i, true));
        tab.addEventListener('keydown', (event) => this.onKey(event, i));
      });
    }

    onKey(event, i) {
      const last = this.tabs.length - 1;
      let next = null;
      if (event.key === 'ArrowRight') next = i === last ? 0 : i + 1;
      if (event.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = last;
      if (next === null) return;
      event.preventDefault();
      this.select(next, true);
      this.tabs[next].focus();
    }

    select(index, byUser) {
      this.tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        tab.classList.toggle('is-active', active);
        const panel = this.panels[i];
        if (!panel) return;
        if (active) {
          panel.hidden = false;
          panel.classList.remove('is-entering');
          void panel.offsetWidth;
          panel.classList.add('is-entering');
        } else {
          panel.hidden = true;
        }
      });
      this.panels.forEach((panel) => {
        panel?.querySelectorAll('adiy-accordion').forEach((acc) => acc.closeAll && acc.closeAll());
      });
      if (byUser) {
        this.tabs[index].scrollIntoView({ block: 'nearest', inline: 'nearest' });
        this.dispatchEvent(new CustomEvent('adiy:tabchange', { bubbles: true, detail: { index } }));
      }
    }
  }

  customElements.define('adiy-tabs', AdiyTabs);
})();
