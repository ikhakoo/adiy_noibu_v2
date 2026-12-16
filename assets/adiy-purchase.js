/*
  adiy-purchase.js — buy-box behaviour for sections/main-product.liquid (and later sections/size-hero.liquid).
  Loaded with `defer` by the section. Reuses Dawn: product-info.js publishes PUB_SUB_EVENTS.variantChange
  with the re-rendered section HTML; product-form.js does the add to cart. This file only adds:

  <adiy-purchase>          after a variant change, copies every [data-adiy-refresh][id] element from the new
                           HTML (promo line, monthly amounts, reserve deck price, payment plans), keeping the
                           chosen payment plan (I-20, I-27).
  <adiy-promo-copy>        copies the promo code, shows "Copied!" for data-duration ms (I-23).
  <adiy-financing>         "Show more" / "Hide" lender box (PDP and size page), max-height + opacity transition, hidden
                           on transitionend or after a timeout fallback (I-24, I-34).
  <adiy-reserve-form>      month radios built from today (YYYY-MM values, same as the live theme), blocks
                           submit with no month: error + red border + scroll + focus (I-26).
  <adiy-delivery-estimate> plan glue for the shared <delivery-estimate> (delivery-estimate.js): with a payment
                           plan of N payments the range starts N−1 months from today (I-27).
  <adiy-gallery-nav>       prev/next arrows over the Dawn media gallery, disabled at the ends; Left / Right keys on the
                           focusable gallery (I-17).
  select.size-hero__select size page colour menu: repaints price, promo sale, footnote, the payment option links and the button label /
                           disabled state from the option's data-* (sections/size-hero.liquid, review H-1);
                           Affirm's amount is updated by assets/adiy-affirm.js from the same change event.

  Reduced motion: no smooth scrolling, no height animation.
*/
(() => {
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  /* ---------- Variant refresh ---------- */
  if (!customElements.get('adiy-purchase')) {
    customElements.define(
      'adiy-purchase',
      class AdiyPurchase extends HTMLElement {
        connectedCallback() {
          if (typeof subscribe !== 'function' || typeof PUB_SUB_EVENTS === 'undefined') return;
          this.unsubscribe = subscribe(PUB_SUB_EVENTS.variantChange, ({ data }) => {
            if (!data || data.sectionId !== this.dataset.section || !data.html) return;
            this.refresh(data.html);
          });
        }

        disconnectedCallback() {
          if (this.unsubscribe) this.unsubscribe();
        }

        refresh(html) {
          this.querySelectorAll('[data-adiy-refresh][id]').forEach((current) => {
            const next = html.getElementById(current.id);
            if (!next) {
              // Gone in the new variant's HTML (e.g. no selling plans): clear it, so no stale input is posted.
              current.innerHTML = '';
              current.hidden = true;
              return;
            }
            const keepName = current.dataset.keepChecked;
            const kept = keepName ? current.querySelector(`input[name="${keepName}"]:checked`)?.value : null;
            current.innerHTML = next.innerHTML;
            current.hidden = next.hidden;
            if (keepName && kept !== null && kept !== undefined) {
              const match = Array.from(current.querySelectorAll(`input[name="${keepName}"]`)).find(
                (input) => input.value === kept
              );
              if (match) match.checked = true;
            }
          });
          this.querySelectorAll('adiy-delivery-estimate').forEach((el) => el.render());
        }
      }
    );
  }

  /* ---------- Promo code copy ---------- */
  if (!customElements.get('adiy-promo-copy')) {
    customElements.define(
      'adiy-promo-copy',
      class AdiyPromoCopy extends HTMLElement {
        connectedCallback() {
          this.button = this.querySelector('button');
          this.chip = this.querySelector('[role="status"]');
          if (!this.button) return;
          this.button.addEventListener('click', () => this.copy());
        }

        async copy() {
          const code = this.dataset.code || '';
          try {
            await navigator.clipboard.writeText(code);
          } catch (e) {
            // Clipboard refused: select the code so it can be copied by hand.
            const text = this.querySelector('.promo-line__code-text');
            if (text && window.getSelection) {
              const range = document.createRange();
              range.selectNodeContents(text);
              const selection = window.getSelection();
              selection.removeAllRanges();
              selection.addRange(range);
            }
          }
          if (!this.chip) return;
          this.chip.hidden = false;
          clearTimeout(this.timer);
          this.timer = setTimeout(() => {
            this.chip.hidden = true;
          }, parseInt(this.dataset.duration, 10) || 1800);
        }
      }
    );
  }

  /* ---------- Financing "Show more" ---------- */
  if (!customElements.get('adiy-financing')) {
    customElements.define(
      'adiy-financing',
      class AdiyFinancing extends HTMLElement {
        connectedCallback() {
          this.toggle = this.querySelector('[aria-controls]');
          this.box = this.toggle && document.getElementById(this.toggle.getAttribute('aria-controls'));
          if (!this.toggle || !this.box) return;
          this.toggle.addEventListener('click', () => this.setOpen(this.toggle.getAttribute('aria-expanded') !== 'true'));
        }

        setOpen(open) {
          const label = this.toggle.querySelector('.pay-opts__toggle-text');
          this.toggle.setAttribute('aria-expanded', String(open));
          if (label) label.textContent = open ? this.toggle.dataset.labelOpen : this.toggle.dataset.labelClosed;
          const box = this.box;
          clearTimeout(this.hideTimer);
          if (reduceMotion()) {
            box.hidden = !open;
            box.style.removeProperty('--box-h');
            box.style.removeProperty('--box-o');
            return;
          }
          if (open) {
            box.hidden = false;
            box.style.setProperty('--box-h', '0px');
            box.style.setProperty('--box-o', '0');
            requestAnimationFrame(() => {
              box.style.setProperty('--box-h', `${box.scrollHeight + 20}px`);
              box.style.setProperty('--box-o', '1');
            });
          } else {
            box.style.setProperty('--box-h', '0px');
            box.style.setProperty('--box-o', '0');
            // Hide once the close transition ends; the timer is a fallback for when no transitionend fires
            // (box styles without the transition, display changes, tab in the background).
            const hide = (event) => {
              if (event && event.target !== box) return;
              clearTimeout(this.hideTimer);
              box.removeEventListener('transitionend', hide);
              if (this.toggle.getAttribute('aria-expanded') === 'false') box.hidden = true;
            };
            box.addEventListener('transitionend', hide);
            this.hideTimer = setTimeout(hide, 400);
          }
        }
      }
    );
  }

  /* ---------- Reserve: delivery month picker + validation ---------- */
  if (!customElements.get('adiy-reserve-form')) {
    customElements.define(
      'adiy-reserve-form',
      class AdiyReserveForm extends HTMLElement {
        connectedCallback() {
          this.calendar = this.querySelector('[data-reserve-months]');
          this.card = this.querySelector('[data-reserve-card]');
          this.error = this.querySelector('[role="alert"]');
          this.form = document.getElementById(this.dataset.formId);
          if (this.calendar && !this.calendar.childElementCount) this.build();
          this.addEventListener('change', (event) => {
            if (event.target.matches('input[type="radio"]')) this.setError(false);
          });
          if (this.form && !this.form.dataset.reserveGuard) {
            this.form.dataset.reserveGuard = 'true';
            // Capture phase: runs before Dawn's product-form submit handler.
            this.form.addEventListener('submit', (event) => this.guard(event), true);
          }
        }

        build() {
          const ahead = Math.max(1, parseInt(this.dataset.monthsAhead, 10) || 12);
          // First month = the month of today + 30 days (live rule: delivery at least 30 days out, I-26).
          const today = new Date();
          const first = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30);
          const name = this.dataset.inputName;
          const formId = this.dataset.formId;
          const years = new Map();
          for (let i = 0; i < ahead; i += 1) {
            const d = new Date(first.getFullYear(), first.getMonth() + i, 1);
            if (!years.has(d.getFullYear())) years.set(d.getFullYear(), []);
            years.get(d.getFullYear()).push(d.getMonth());
          }
          const fragment = document.createDocumentFragment();
          years.forEach((months, year) => {
            const group = document.createElement('div');
            group.className = 'reserve__year';
            group.setAttribute('role', 'group');
            group.setAttribute('aria-label', String(year));
            const title = document.createElement('p');
            title.className = 'reserve__year-title';
            title.setAttribute('aria-hidden', 'true');
            title.textContent = year;
            const grid = document.createElement('div');
            grid.className = 'reserve__months';
            months.forEach((month) => {
              const label = document.createElement('label');
              label.className = 'reserve__month';
              const input = document.createElement('input');
              input.type = 'radio';
              input.name = name;
              input.value = `${year}-${String(month + 1).padStart(2, '0')}`;
              if (formId) input.setAttribute('form', formId);
              if (!grid.childElementCount && !fragment.childElementCount) input.required = true;
              input.setAttribute('aria-label', `${MONTHS_SHORT[month]} ${year}`);
              const text = document.createElement('span');
              text.textContent = MONTHS_SHORT[month];
              text.setAttribute('aria-hidden', 'true');
              label.append(input, text);
              grid.append(label);
            });
            group.append(title, grid);
            fragment.append(group);
          });
          this.calendar.append(fragment);
        }

        guard(event) {
          if (!this.isConnected) return;
          const chosen = this.querySelector('input[type="radio"]:checked');
          if (chosen) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          this.setError(true);
          this.card?.scrollIntoView({ block: 'center', behavior: reduceMotion() ? 'auto' : 'smooth' });
          this.querySelector('input[type="radio"]')?.focus({ preventScroll: true });
        }

        setError(on) {
          if (this.error) this.error.hidden = !on;
          this.card?.classList.toggle('is-invalid', on);
          this.querySelectorAll('input[type="radio"]').forEach((radio) => {
            if (on) radio.setAttribute('aria-invalid', 'true');
            else radio.removeAttribute('aria-invalid');
          });
        }
      }
    );
  }

  /* ---------- Delivery estimate: split-plan glue around the shared <delivery-estimate> ---------- */
  /* The range itself comes from snippets/delivery-estimate + assets/delivery-estimate.js. This element only
     tells it to start N−1 months later for an N-payment plan (or to show the typed ETA) and swaps sub-lines. */
  if (!customElements.get('adiy-delivery-estimate')) {
    customElements.define(
      'adiy-delivery-estimate',
      class AdiyDeliveryEstimate extends HTMLElement {
        connectedCallback() {
          this.onChange = (event) => {
            if (event.target.matches && event.target.matches('input[name="selling_plan"]')) this.render();
          };
          document.addEventListener('change', this.onChange);
          this.render();
        }

        disconnectedCallback() {
          document.removeEventListener('change', this.onChange);
        }

        checkedPlan() {
          const formId = this.dataset.formId;
          return document.querySelector(`input[name="selling_plan"][form="${formId}"]:checked`);
        }

        /* Theme setting split_eta_text: one "Plan name: text" per line, passed as |~|name|:|text pairs. */
        typedEta(checked) {
          if (!checked || !this.dataset.eta) return '';
          const name = (checked.dataset.planName || '').trim().toLowerCase();
          const pair = this.dataset.eta
            .split('|~|')
            .map((p) => p.split('|:|'))
            .find((p) => p.length === 2 && p[0].trim().toLowerCase() === name);
          return pair ? pair[1].trim() : '';
        }

        render() {
          const checked = this.checkedPlan();
          const n = checked ? parseInt(checked.dataset.installments, 10) || 1 : 1;
          const estimate = this.querySelector('delivery-estimate');
          if (estimate) {
            estimate.dataset.fixedText = this.typedEta(checked);
            estimate.dataset.offsetMonths = String(Math.max(0, n - 1));
          }
          const stock = this.querySelector('[data-delivery-sub="stock"]');
          const plan = this.querySelector('[data-delivery-sub="plan"]');
          if (stock) stock.hidden = n > 1;
          if (plan) plan.hidden = n <= 1;
        }
      }
    );
  }

  /* ---------- Size page colour menu (sections/size-hero.liquid) ---------- */
  if (!window.adiySizeHeroBound) {
    window.adiySizeHeroBound = true;
    const paintSizeHero = (select) => {
      const form = select.form;
      const option = select.selectedOptions && select.selectedOptions[0];
      if (!form || !option) return;
      const data = option.dataset;
      const available = data.available === 'true' && !option.disabled;
      const text = (selector, value) => {
        const el = form.querySelector(selector);
        if (el && value !== undefined) el.textContent = value;
        return el;
      };
      text('.size-hero__price-value', data.price);
      const promo = form.querySelector('.size-hero__promo');
      if (promo) {
        promo.hidden = !data.sale;
        if (data.sale) text('.size-hero__promo strong', data.sale);
      }
      // "See payment options" links (A-DIY payment plan / Reserve) follow the colour: data-variant-urls = "id=url id=url".
      form.querySelectorAll('a[data-variant-urls]').forEach((link) => {
        const pair = link.dataset.variantUrls.split(' ').find((entry) => entry.split('=')[0] === option.value);
        if (pair) link.href = pair.slice(pair.indexOf('=') + 1);
      });
      // "Show more sizes" opens the product on the picked colour.
      const more = form.querySelector('.size-hero__more');
      if (more && data.moreUrl) more.href = data.moreUrl;
      const note = text('.size-hero__footnote', data.note);
      if (note) note.hidden = !data.note;
      const button = form.querySelector('.size-hero__atc');
      if (button) {
        button.disabled = !available;
        if (data.label) {
          button.dataset.label = data.label;
          text('.size-hero__atc > span', data.label);
        }
      }
    };
    document.addEventListener('change', (event) => {
      if (event.target.matches && event.target.matches('select.size-hero__select')) paintSizeHero(event.target);
    });
    // Never post a sold-out (disabled) colour: a disabled <option> is left out of FormData, so the post would have no id.
    document.addEventListener(
      'submit',
      (event) => {
        const select = event.target.querySelector && event.target.querySelector('select.size-hero__select');
        const option = select && select.selectedOptions[0];
        if (select && (!option || option.disabled)) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      },
      true
    );
  }

  /* ---------- Gallery arrows over Dawn's media gallery ---------- */
  if (!customElements.get('adiy-gallery-nav')) {
    customElements.define(
      'adiy-gallery-nav',
      class AdiyGalleryNav extends HTMLElement {
        connectedCallback() {
          this.gallery = document.getElementById(this.dataset.gallery);
          if (!this.gallery) return;
          this.prev = this.querySelector('[data-dir="-1"]');
          this.next = this.querySelector('[data-dir="1"]');
          this.querySelectorAll('[data-dir]').forEach((button) =>
            button.addEventListener('click', () => this.go(parseInt(button.dataset.dir, 10)))
          );
          this.list = this.gallery.querySelector('.product__media-list');
          this.list?.addEventListener('scroll', () => this.update(), { passive: true });
          this.gallery.addEventListener('click', () => requestAnimationFrame(() => this.update()));
          // Keyboard (I-17): the gallery (Dawn's <media-gallery>, role=region, labelled "Gallery Viewer") takes focus,
          // and Left / Right change the image like the arrows. Focus ring: base.css *:focus-visible.
          if (!this.gallery.hasAttribute('tabindex')) this.gallery.tabIndex = 0;
          this.gallery.addEventListener('keydown', (event) => this.onKeydown(event));
          this.update();
        }

        onKeydown(event) {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
          if (event.target.closest('input, select, textarea, [contenteditable], video, model-viewer, iframe')) return;
          event.preventDefault();
          this.go(event.key === 'ArrowRight' ? 1 : -1);
        }

        items() {
          // Direct slides only: each slide also holds nested [data-media-id] nodes (zoom toggle, modal opener).
          return this.list ? Array.from(this.list.querySelectorAll(':scope > [data-media-id]')) : [];
        }

        currentIndex(items) {
          const list = this.list;
          if (list && list.scrollWidth > list.clientWidth + 1 && items[0]) {
            return Math.round(list.scrollLeft / items[0].offsetWidth);
          }
          const active = items.findIndex((item) => item.classList.contains('is-active'));
          return active < 0 ? 0 : active;
        }

        go(dir) {
          const items = this.items();
          const index = Math.min(Math.max(this.currentIndex(items) + dir, 0), items.length - 1);
          const target = items[index];
          if (!target) return;
          if (typeof this.gallery.setActiveMedia === 'function') {
            this.gallery.setActiveMedia(target.dataset.mediaId, false);
          }
          if (this.list && this.list.scrollWidth > this.list.clientWidth + 1) {
            this.list.scrollTo({ left: target.offsetLeft, behavior: reduceMotion() ? 'auto' : 'smooth' });
          }
          requestAnimationFrame(() => this.update(index));
        }

        update(known) {
          const items = this.items();
          const index = typeof known === 'number' ? known : this.currentIndex(items);
          if (this.prev) this.prev.disabled = index <= 0;
          if (this.next) this.next.disabled = index >= items.length - 1;
          const current = this.gallery.querySelector('.slider-counter--current');
          if (current && items.length) current.textContent = String(index + 1);
        }
      }
    );
  }
})();
