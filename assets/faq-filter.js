/*
  faq-filter.js — grouped FAQ search + scroll-spy group nav (specs/interactions.md I-52).
  Used by: #27 faq-accordion, layout "grouped" (page.deck-builders-near-me). The section (owned by another
  build agent) wraps its markup in <faq-filter> and uses these hooks (all optional except the items):
    [data-faq-filter-input]        search input (type=search, with a <label>)
    [data-faq-group]               one wrapper per group, with the anchor id (e.g. faq-delivery-shipping)
    [data-faq-group-count]         count text in a group; data-label="[count] questions" is re-filled while filtering
    [data-faq-item]                one <details> per question (falls back to every <details> in the root)
    [data-faq-filter-empty]        empty message ("No questions match that search. …"), hidden by default, role=status
    [data-faq-nav] a[href^="#"]    group nav links; the active one gets .is-active + aria-current="true"
    data-spy-offset on the root    px offset for the scroll-spy line (default: header height + 20)
  Filtering: case-insensitive substring over question + answer on every `input` event; groups left empty are
  hidden with their heading and count. Matching items are not auto-opened (undefined in the wireframe).
  Respects prefers-reduced-motion (instant scroll). No dependencies.
*/
(() => {
  if (customElements.get('faq-filter')) return;
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();

  class FaqFilter extends HTMLElement {
    connectedCallback() {
      this.input = this.querySelector('[data-faq-filter-input]');
      this.items = Array.from(this.querySelectorAll('[data-faq-item]'));
      if (!this.items.length) this.items = Array.from(this.querySelectorAll('details'));
      this.items.forEach((item) => { item.dataset.faqText = norm(item.textContent); });
      this.groups = Array.from(this.querySelectorAll('[data-faq-group]'));
      this.empty = this.querySelector('[data-faq-filter-empty]');
      this.links = Array.from(this.querySelectorAll('[data-faq-nav] a[href^="#"]'));

      if (this.input) {
        this.input.addEventListener('input', () => this.filter());
        this.input.addEventListener('search', () => this.filter());
      }
      this.links.forEach((link) => link.addEventListener('click', (event) => this.go(event, link)));
      this.spy();
    }

    disconnectedCallback() {
      if (this.spyObserver) this.spyObserver.disconnect();
    }

    filter() {
      const q = norm(this.input ? this.input.value : '');
      let total = 0;
      this.items.forEach((item) => {
        const on = !q || item.dataset.faqText.includes(q);
        item.hidden = !on;
        if (on) total += 1;
      });
      this.groups.forEach((group) => {
        const visible = Array.from(group.querySelectorAll('[data-faq-item], details')).filter((i) => !i.hidden).length;
        group.hidden = visible === 0;
        const count = group.querySelector('[data-faq-group-count]');
        if (count && count.dataset.label) count.textContent = count.dataset.label.replace('[count]', visible);
        const link = this.links.find((l) => l.getAttribute('href') === `#${group.id}`);
        if (link) (link.closest('li') || link).hidden = visible === 0;
      });
      if (this.empty) this.empty.hidden = total > 0;
    }

    offset() {
      const own = parseInt(this.dataset.spyOffset || '', 10);
      if (!Number.isNaN(own)) return own;
      const header = document.querySelector('.section-header, header');
      return (header ? header.getBoundingClientRect().height : 0) + 20;
    }

    go(event, link) {
      const target = document.getElementById(decodeURIComponent(link.getAttribute('href').slice(1)));
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - this.offset();
      window.scrollTo({ top, behavior: reduceMotion() ? 'auto' : 'smooth' });
      history.replaceState(null, '', link.getAttribute('href'));
      this.activate(target.id);
    }

    activate(id) {
      this.links.forEach((link) => {
        const on = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', on);
        if (on) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }

    spy() {
      if (!this.groups.length || !this.links.length || !('IntersectionObserver' in window)) return;
      const visible = new Map();
      const observer = (this.spyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const current = this.groups.find((g) => !g.hidden && visible.get(g.id));
        if (current) this.activate(current.id);
      }, { rootMargin: `-${this.offset()}px 0px -55% 0px` }));
      this.groups.forEach((group) => observer.observe(group));
    }
  }

  customElements.define('faq-filter', FaqFilter);
})();
