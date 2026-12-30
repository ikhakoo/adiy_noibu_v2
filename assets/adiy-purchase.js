/*
  adiy-purchase.js — buy-box behaviour for sections/main-product.liquid (and later sections/size-hero.liquid).
  Loaded with `defer` by the section. Reuses Dawn: product-info.js publishes PUB_SUB_EVENTS.variantChange
  with the re-rendered section HTML; product-form.js does the add to cart. This file only adds:

  <adiy-purchase>          after a variant change, copies every [data-adiy-refresh][id] element from the new
                           HTML (promo line, monthly amounts, reserve deck price, payment plans), keeping the
                           chosen payment plan (I-20, I-27).
  <adiy-promo-copy>        copies the promo code, shows "Copied!" for data-duration ms (I-23).
  <adiy-financing>         "Show more" / "Hide" lender box (PDP and size page), max-height + opacity transition, hidden
                           on transitionend or after a timeout fallback (I-24, I-34); Learn More pop-up opened by
                           tap / click gets .fin-pop--pointer (no focus ring on phones until a key is pressed).
  <adiy-reserve-form>      month radios built from today by the live rule (YYYY-MM values, same as the live theme), blocks
                           submit with no month: error + red border + scroll + focus (I-26).
  <adiy-sticky-buy>        phones only (under 750px): sticky buy card (shown while the main Add to cart is off screen)
                           + slide-up bar; no sticky Add to cart and no scroll work on desktop / tablet.
  <adiy-delivery-estimate> plan glue for the shared <delivery-estimate> (delivery-estimate.js): with a payment
                           plan of N payments the range starts N−1 months from today (I-27).
  <adiy-gallery-nav>       prev/next arrows over the Dawn media gallery, disabled at the ends; Left / Right keys on the
                           focusable gallery (I-17); turns the photos into a sliding track (300ms ease, drag/swipe)
                           like live's Swiper.
  select.size-hero__select size page colour menu: repaints price, promo sale, footnote, the payment option links, the A-DIY Split
                           card's per-payment amounts (data-variant-amounts) and the button label /
                           disabled state from the option's data-* (sections/size-hero.liquid, review H-1);
                           Affirm's amount is updated by assets/adiy-affirm.js from the same change event.

  Reduced motion: no smooth scrolling, no height animation.
*/
(() => {
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Last input was a key (not a tap / click): the financing pop-up shows the focus ring on its × only then.
  let keyboardInput = false;
  document.addEventListener('keydown', () => { keyboardInput = true; }, true);
  document.addEventListener('pointerdown', () => { keyboardInput = false; }, true);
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
          this.toggle = this.querySelector('[aria-expanded][aria-controls]');
          this.box = this.toggle && document.getElementById(this.toggle.getAttribute('aria-controls'));
          this.bindPopup();
          if (!this.toggle || !this.box) return;
          this.toggle.addEventListener('click', () => this.setOpen(this.toggle.getAttribute('aria-expanded') !== 'true'));
        }

        /* Learn More pop-up (live klarna-modal, snippets/financing-popup: payment-options, size-hero): native <dialog> + showModal(), so the page
           behind is inert and focus stays inside; Esc (cancel), the × / Close buttons and a click on the dark overlay
           close it; focus returns to the Learn More button; the page does not scroll behind it. Opened by tap / click,
           .fin-pop--pointer hides the focus ring on phones until a key is pressed in the pop-up. */
        bindPopup() {
          const dialog = this.querySelector('dialog.fin-pop');
          if (!dialog || typeof dialog.showModal !== 'function') return;
          this.addEventListener('click', (event) => {
            const opener = event.target.closest('[data-financing-open]');
            if (!opener || !this.contains(opener)) return;
            event.preventDefault();
            this.opener = opener;
            // Opened by tap / click: no focus ring on the × that gets focus (phones CSS); opened from the keyboard keeps it.
            dialog.classList.toggle('fin-pop--pointer', !keyboardInput);
            dialog.showModal();
            document.documentElement.classList.add('fin-pop-open');
            const first = dialog.querySelector('[data-financing-close]');
            if (first) first.focus();
          });
          dialog.addEventListener('click', (event) => {
            // The card fills the dialog box minus its padding: a click on the dialog itself is on the overlay.
            if (event.target === dialog || event.target.closest('[data-financing-close]')) dialog.close();
          });
          dialog.addEventListener('keydown', () => dialog.classList.remove('fin-pop--pointer'));
          dialog.addEventListener('close', () => {
            document.documentElement.classList.remove('fin-pop-open');
            if (this.opener && this.opener.isConnected) this.opener.focus();
          });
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
          this.syncMonth();
          this.addEventListener('change', (event) => {
            if (event.target.matches('input[type="radio"]')) {
              this.setError(false);
              this.syncMonth();
              this.lockExpress();
            }
          });
          if (this.form && !this.form.dataset.reserveGuard) {
            this.form.dataset.reserveGuard = 'true';
            // Capture phase: runs before Dawn's product-form submit handler.
            this.form.addEventListener('submit', (event) => this.guard(event), true);
          }
          // Buy with Shop Pay / More payment options (block buy_buttons, [data-reserve-lock]): dimmed and blocked until
          // a month is picked, as on the live site; a click or tap on the dimmed box shows the month error instead.
          this.express = this.form ? this.form.querySelector('[data-reserve-lock]') : null;
          if (this.express) {
            this.express.addEventListener('click', (event) => this.guard(event), true);
            this.lockExpress();
          }
        }

        /* The picked month goes into the hidden input inside the product form (block buy_buttons), the one the
           main button, the sticky bar and Shop Pay all submit; empty = disabled, so it is never sent blank. */
        syncMonth() {
          const field = this.form && this.form.querySelector('[data-reserve-month-field]');
          if (!field) return;
          const chosen = this.querySelector('input[type="radio"]:checked');
          field.value = chosen ? chosen.value : '';
          field.disabled = !chosen;
        }

        lockExpress() {
          if (!this.express) return;
          const locked = !this.querySelector('input[type="radio"]:checked');
          this.express.classList.toggle('is-locked', locked);
          // inert: wallets drawn in iframes (PayPal) handle Enter inside the frame, out of reach of the click guard,
          // so while locked they must not be focusable or clickable at all. (No aria-disabled on the wrapper <div>:
          // screen readers ignore it there; the visually hidden hint below says why the buttons are unavailable.)
          const target = this.express.querySelector('[data-reserve-lock-target]');
          if (target) target.inert = locked;
          const hint = this.express.querySelector('[data-reserve-lock-hint]');
          if (hint) {
            const text = this.error ? this.error.textContent.trim() : '';
            if (locked && text) hint.textContent = text;
            hint.hidden = !locked;
          }
        }

        build() {
          // Live rule (a-diy.com reserve block): the list runs from the current month (Theme settings > Reserve >
          // Offer the current month) or the next one, or two months out when the minimum lead time is over 30 days,
          // to the current month + (Months available − 1). Default 12: Dec 2026 – Nov 2027 on 16 Dec 2026.
          const ahead = Math.max(1, parseInt(this.dataset.monthsAhead, 10) || 12);
          const minDays = parseInt(this.dataset.minDays, 10);
          let startOffset = (Number.isNaN(minDays) ? 30 : minDays) > 30 ? 2 : 0;
          if (startOffset === 0 && this.dataset.currentMonth === 'false') startOffset = 1;
          const today = new Date();
          const count = Math.max(1, ahead - startOffset);
          const first = new Date(today.getFullYear(), today.getMonth() + startOffset, 1);
          const name = this.dataset.inputName;
          const years = new Map();
          for (let i = 0; i < count; i += 1) {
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
          this.syncMonth();
          const field = this.form && this.form.querySelector('[data-reserve-month-field]');
          if (chosen && (!field || field.value)) return;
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

  /* ---------- Sticky buy bar (block assurance_card; live custom-sticky-atc-bar + mobile-sticky-atc) ---------- */
  /* Phones only (under 750px, the PDP's one-column breakpoint): desktop and tablet have no sticky Add to cart (the
     card and the bar are display: none there in section-product.css), so no scroll work runs there; a resize or
     rotation across 750px starts / stops it. On phones the card (block setting "Show the card on phones") is shown
     while the main Add to cart is off screen and faded out (space kept) while it is in view; the bar (data-bar)
     slides up once the main button has scrolled above the screen and stays to the end of the page. Both buttons are
     form= submit buttons of the main form: no JS submit here. */
  if (!customElements.get('adiy-sticky-buy')) {
    const phone = window.matchMedia('(max-width: 749px)');
    customElements.define(
      'adiy-sticky-buy',
      class AdiyStickyBuy extends HTMLElement {
        connectedCallback() {
          this.sticky = this.dataset.sticky === 'true';
          this.bar = this.dataset.bar ? document.getElementById(this.dataset.bar) : null;
          if (!this.sticky && !this.bar) return;
          this.onScroll = () => {
            if (this.frame) return;
            this.frame = requestAnimationFrame(() => {
              this.frame = null;
              this.check();
            });
          };
          this.onMedia = () => (phone.matches ? this.start() : this.stop());
          phone.addEventListener('change', this.onMedia);
          this.onMedia();
        }

        disconnectedCallback() {
          if (!this.onMedia) return;
          phone.removeEventListener('change', this.onMedia);
          this.stop();
        }

        start() {
          if (this.running) return;
          this.running = true;
          window.addEventListener('scroll', this.onScroll, { passive: true });
          window.addEventListener('resize', this.onScroll, { passive: true });
          this.check();
        }

        stop() {
          if (!this.running) return;
          this.running = false;
          window.removeEventListener('scroll', this.onScroll);
          window.removeEventListener('resize', this.onScroll);
          if (this.frame) cancelAnimationFrame(this.frame);
          this.frame = null;
          this.classList.remove('is-hidden');
          if (this.bar) this.bar.classList.remove('is-visible');
          document.documentElement.classList.remove('has-pdp-bar');
        }

        mainButton() {
          // Looked up each time: a variant change may re-render the buy box.
          return document.getElementById(`ProductSubmitButton-${this.dataset.section}`);
        }

        check() {
          const button = this.mainButton();
          if (!button) return;
          const rect = button.getBoundingClientRect();
          const height = window.innerHeight || document.documentElement.clientHeight;
          const inView = rect.bottom > 0 && rect.top < height;
          if (this.sticky) this.classList.toggle('is-hidden', inView);
          if (this.bar) {
            const show = rect.bottom < 0;
            this.bar.classList.toggle('is-visible', show);
            document.documentElement.classList.toggle('has-pdp-bar', show);
            // Bar height (for the end-of-page room and the chat pill offset), written only when it changes.
            if (show) {
              const barHeight = `${this.bar.offsetHeight}px`;
              if (barHeight !== this.barHeight) {
                this.barHeight = barHeight;
                document.documentElement.style.setProperty('--pdp-bar-h', barHeight);
              }
            }
          }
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
          // Heading tokens can print more than one <delivery-estimate> ([start] / [end]); the typed ETA replaces the
          // range only (a [start] / [end] part keeps its computed date).
          this.querySelectorAll('delivery-estimate').forEach((estimate) => {
            estimate.dataset.fixedText = estimate.dataset.part ? '' : this.typedEta(checked);
            estimate.dataset.offsetMonths = String(Math.max(0, n - 1));
            // Live: with a plan chosen the range is counted in business days from the final payment (plus the year).
            // "Pay in full" (value "", 1 installment) is not a plan: it keeps the standard-kit count.
            estimate.toggleAttribute('data-plan-mode', Boolean(checked && checked.value && n > 1));
          });
          const stock = this.querySelector('[data-delivery-sub="stock"]');
          const plan = this.querySelector('[data-delivery-sub="plan"]');
          if (stock) stock.hidden = n > 1;
          if (plan) plan.hidden = n <= 1;
        }
      }
    );
  }

  /* ---------- Sale countdown bar (main-product section settings countdown_*, off by default) ---------- */
  /* data-end = end time in ms (Liquid, store time zone). Ticks once a second like live's countdown_timer
     ("0d : 05h : 09m : 03s"); unlike live it hides itself once the time is up instead of freezing at zero. */
  if (!customElements.get('adiy-countdown')) {
    customElements.define(
      'adiy-countdown',
      class AdiyCountdown extends HTMLElement {
        connectedCallback() {
          this.end = parseInt(this.dataset.end, 10);
          this.units = {};
          this.querySelectorAll('[data-unit]').forEach((el) => {
            this.units[el.dataset.unit] = el;
          });
          this.tick();
          if (!this.hidden) this.timer = setInterval(() => this.tick(), 1000);
        }

        disconnectedCallback() {
          clearInterval(this.timer);
        }

        tick() {
          const left = Math.floor((this.end - Date.now()) / 1000);
          if (!Number.isFinite(left) || left <= 0) {
            this.hidden = true;
            clearInterval(this.timer);
            return;
          }
          const pad = (v) => (v < 10 ? '0' : '') + v;
          const set = (unit, text) => {
            if (this.units[unit] && this.units[unit].textContent !== text) this.units[unit].textContent = text;
          };
          set('d', `${Math.floor(left / 86400)}d`);
          set('h', `${pad(Math.floor((left % 86400) / 3600))}h`);
          set('m', `${pad(Math.floor((left % 3600) / 60))}m`);
          set('s', `${pad(left % 60)}s`);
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
      // A-DIY Split card tiles follow the colour like live a-diy.com (the card title keeps the first colour's price, as live):
      // data-variant-amounts = "id=$amount id=$amount", already rounded and formatted by sections/size-hero.liquid.
      form.querySelectorAll('[data-variant-amounts]').forEach((tile) => {
        const pair = tile.dataset.variantAmounts.split(' ').find((entry) => entry.split('=')[0] === option.value);
        if (pair) tile.textContent = pair.slice(pair.indexOf('=') + 1);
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

  /* ---------- Gallery arrows + sliding track over Dawn's media gallery ---------- */
  /* Live a-diy.com (Swiper): the photos sit side by side on a track that slides 300ms ease on arrows, keys,
     thumbnails and swipes, and follows the finger while it drags. Dawn shows one .is-active photo at a time;
     this element turns the list into that track (.is-track, CSS in section-product.css), keeps Dawn's
     .is-active in step (thumbnails, variant photo, modal) and sets --pdp-slide / --pdp-drag on the list. */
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
          this.index = 0;
          if (this.list) {
            this.list.classList.add('is-track');
            this.index = Math.max(0, this.activeIndex());
            this.paint();
            // Thumbnails, the variant photo (product-info.js) and Dawn's own calls move .is-active: follow them.
            this.observer = new MutationObserver(() => this.sync());
            this.observer.observe(this.list, { attributes: true, attributeFilter: ['class'], subtree: true, childList: true });
            this.bindSwipe();
          }
          // Keyboard (I-17): the gallery (Dawn's <media-gallery>, role=region, labelled "Gallery Viewer") takes focus,
          // and Left / Right change the image like the arrows. Focus ring: section-product.css (.pdp media-gallery).
          if (!this.gallery.hasAttribute('tabindex')) this.gallery.tabIndex = 0;
          this.gallery.addEventListener('keydown', (event) => this.onKeydown(event));
          this.update();
        }

        disconnectedCallback() {
          if (this.observer) this.observer.disconnect();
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

        activeIndex() {
          return this.items().findIndex((item) => item.classList.contains('is-active'));
        }

        sync() {
          const active = this.activeIndex();
          if (active < 0 || active === this.index) return;
          this.index = active;
          this.paint();
          this.update();
        }

        paint() {
          if (!this.list) return;
          this.list.style.setProperty('--pdp-slide', String(this.index));
          // The next photos are lazy and sit outside the clipped frame: start loading them before they slide in.
          const items = this.items();
          [this.index - 1, this.index, this.index + 1].forEach((i) => {
            const img = items[i] && items[i].querySelector('img[loading="lazy"]');
            if (img) img.loading = 'eager';
          });
        }

        go(dir) {
          const items = this.items();
          const index = Math.min(Math.max(this.index + dir, 0), items.length - 1);
          const target = items[index];
          if (!target) return;
          this.index = index;
          this.paint();
          if (typeof this.gallery.setActiveMedia === 'function') {
            this.gallery.setActiveMedia(target.dataset.mediaId, false);
          } else {
            items.forEach((item) => item.classList.toggle('is-active', item === target));
          }
          this.update();
        }

        bindSwipe() {
          const list = this.list;
          let start = null;
          let dragging = false;
          let width = 1;
          const setDrag = (px) => list.style.setProperty('--pdp-drag', `${px}px`);
          const end = (event) => {
            if (!start) return;
            const dx = event.clientX - start.x;
            const wasDragging = dragging;
            start = null;
            dragging = false;
            list.classList.remove('is-dragging');
            setDrag(0);
            if (!wasDragging) return;
            // Swiper-like: a drag over 50px (or a quick flick) changes the photo, anything less springs back.
            const quick = Date.now() - this.dragStart < 300 && Math.abs(dx) > 20;
            if (Math.abs(dx) > Math.min(50, width / 4) || quick) this.go(dx < 0 ? 1 : -1);
            // Swallow the click that follows a drag (no lightbox / link on release).
            this.justDragged = true;
            setTimeout(() => { this.justDragged = false; }, 50);
          };
          list.addEventListener('click', (event) => {
            if (!this.justDragged) return;
            event.preventDefault();
            event.stopPropagation();
          }, true);
          list.addEventListener('dragstart', (event) => event.preventDefault());
          list.addEventListener('pointerdown', (event) => {
            if (event.button !== 0 || this.items().length < 2) return;
            if (event.target.closest('video, model-viewer, iframe, button.deferred-media__poster')) return;
            start = { x: event.clientX, y: event.clientY, id: event.pointerId };
            width = list.getBoundingClientRect().width || 1;
            this.dragStart = Date.now();
          });
          list.addEventListener('pointermove', (event) => {
            if (!start || event.pointerId !== start.id) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (!dragging) {
              if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { start = null; return; }
              if (Math.abs(dx) < 8) return;
              dragging = true;
              list.classList.add('is-dragging');
              try { list.setPointerCapture(event.pointerId); } catch (e) { /* pointer already gone */ }
            }
            const last = this.items().length - 1;
            // Resist past the first and the last photo, like Swiper's edge resistance.
            const atEdge = (this.index === 0 && dx > 0) || (this.index === last && dx < 0);
            setDrag(atEdge ? dx / 3 : dx);
          });
          list.addEventListener('pointerup', end);
          list.addEventListener('pointercancel', end);
        }

        update() {
          const items = this.items();
          const index = this.index;
          if (this.prev) this.prev.disabled = index <= 0;
          if (this.next) this.next.disabled = index >= items.length - 1;
          const current = this.gallery.querySelector('.slider-counter--current');
          if (current && items.length) current.textContent = String(index + 1);
        }
      }
    );
  }
})();
