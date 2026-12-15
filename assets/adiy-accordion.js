/*
  adiy-accordion.js — one job: question/answer accordions (I-48 to I-51).
  Custom element <adiy-accordion data-exclusive="true" data-first-open="false">.
  Markup per item (snippets/faq-item): [data-acc-item] > button[data-acc-trigger][aria-expanded][aria-controls]
  + [data-acc-panel] (hidden when closed). Opening animates max-height 0 -> scrollHeight + 40px in .3s
  (the height is set as the custom property --acc-h; the section CSS reads max-height: var(--acc-h, none));
  instant under prefers-reduced-motion. closeAll() is used by adiy-tabs when the tab changes.
  Used by: faq-tabs. Later: faq-accordion (centred/split/aside/grouped), product collapsible tabs, size series groups.
*/
(() => {
  if (customElements.get('adiy-accordion')) return;

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  class AdiyAccordion extends HTMLElement {
    connectedCallback() {
      this.exclusive = this.dataset.exclusive !== 'false';
      this.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-acc-trigger]');
        if (!trigger || !this.contains(trigger)) return;
        const item = trigger.closest('[data-acc-item]');
        if (item.closest('adiy-accordion') !== this) return;
        event.preventDefault();
        this.toggle(item);
      });
      if (this.dataset.firstOpen === 'true') {
        const first = this.items()[0];
        if (first) this.open(first, false);
      }
    }

    items() {
      return Array.from(this.querySelectorAll('[data-acc-item]')).filter((item) => item.closest('adiy-accordion') === this);
    }

    toggle(item) {
      if (item.classList.contains('is-open')) this.close(item, true);
      else {
        if (this.exclusive) this.items().forEach((other) => other !== item && this.close(other, true));
        this.open(item, true);
      }
    }

    open(item, animate) {
      const trigger = item.querySelector('[data-acc-trigger]');
      const panel = item.querySelector('[data-acc-panel]');
      if (!panel) return;
      item.classList.add('is-open');
      trigger?.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
      if (!animate || reducedMotion()) {
        panel.style.removeProperty('--acc-h');
        return;
      }
      panel.style.setProperty('--acc-h', '0px');
      requestAnimationFrame(() => {
        panel.style.setProperty('--acc-h', `${panel.scrollHeight + 40}px`);
      });
      const done = (event) => {
        if (event.propertyName !== 'max-height') return;
        panel.removeEventListener('transitionend', done);
        if (item.classList.contains('is-open')) panel.style.removeProperty('--acc-h');
      };
      panel.addEventListener('transitionend', done);
    }

    close(item, animate) {
      if (!item.classList.contains('is-open')) return;
      const trigger = item.querySelector('[data-acc-trigger]');
      const panel = item.querySelector('[data-acc-panel]');
      item.classList.remove('is-open');
      trigger?.setAttribute('aria-expanded', 'false');
      if (!panel) return;
      if (!animate || reducedMotion()) {
        panel.hidden = true;
        panel.style.removeProperty('--acc-h');
        return;
      }
      panel.style.setProperty('--acc-h', `${panel.scrollHeight}px`);
      requestAnimationFrame(() => {
        panel.style.setProperty('--acc-h', '0px');
      });
      const done = (event) => {
        if (event.propertyName !== 'max-height') return;
        panel.removeEventListener('transitionend', done);
        if (!item.classList.contains('is-open')) {
          panel.hidden = true;
          panel.style.removeProperty('--acc-h');
        }
      };
      panel.addEventListener('transitionend', done);
    }

    closeAll() {
      this.items().forEach((item) => this.close(item, false));
    }
  }

  customElements.define('adiy-accordion', AdiyAccordion);
})();
