/*
  order-hub.js — <order-hub> custom element for sections/order-hub.liquid (#44, page.tracking).
  Flow: search (order number [+ email]) → GET endpoint?order=N[&email=E] (or POST JSON {order, email} when
  data-method="post") → found view (order card + resources)
  → "View Live Progress" → live view (step 1 / step 2, % bar, stages, step blocks). Back returns to an empty search.
  Progress logic mirrors the live tracking widget and specs/interactions.md G:
    working days = Mon–Fri from the order date to today, both included.
    step 1: wd <= 1 → 22, wd 2 → 45, wd >= 3 → 62.
    step 2 (trigger per data-step2-trigger): d = wd - 3 → 1: 71, 2: 85, 3: 95, 4+: 100.
    stages lit from working days (spec I-63): d1 → 1, d2 → 2, d3–5 → 3, d6+ → 4.
  FULFILLED orders open data-redirect-base + order digits (on "View Live Progress", or right after lookup).
  No dependencies. Reduced motion: the bar does not animate (CSS).
*/
(() => {
  if (customElements.get('order-hub')) return;

  const STATUS_STEP2 = ['IN_PROGRESS', 'FULFILLED', 'PARTIALLY_FULFILLED'];

  function workingDays(from, to) {
    const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    const end = new Date(to.getFullYear(), to.getMonth(), to.getDate());
    if (isNaN(start) || start > end) return 1;
    let n = 0;
    for (const d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const day = d.getDay();
      if (day !== 0 && day !== 6) n += 1;
    }
    return Math.max(n, 1);
  }

  function progress(wd, status, trigger) {
    const started = STATUS_STEP2.includes(String(status || '').toUpperCase());
    let step2 = false;
    if (trigger === 'day') step2 = wd > 3;
    else if (trigger === 'status') step2 = started;
    else step2 = wd > 3 && started;
    if (!step2) {
      return { step: 1, pct: wd <= 1 ? 22 : wd === 2 ? 45 : 62, lit: litFor(wd), day: Math.min(wd, 3) };
    }
    const d = Math.max(wd - 3, 1);
    const pct = d === 1 ? 71 : d === 2 ? 85 : d === 3 ? 95 : 100;
    return { step: 2, pct, lit: litFor(wd), day: wd };
  }

  const litFor = (wd) => (wd <= 1 ? 1 : wd === 2 ? 2 : wd <= 5 ? 3 : 4);
  // Only https: links from the tracker are used (no javascript:/data: URLs).
  const safeUrl = (u) => {
    if (!u || !String(u).trim()) return '';
    try {
      const x = new URL(String(u), window.location.href);
      return x.protocol === 'https:' ? x.href : '';
    } catch (e) {
      return '';
    }
  };
  const val = (v, na) => (v === undefined || v === null || String(v).trim() === '' ? na : String(v));
  const first = (v) => (Array.isArray(v) ? v.find((x) => x) : v) || '';

  class OrderHub extends HTMLElement {
    connectedCallback() {
      this.form = this.querySelector('[data-hub-form]');
      if (!this.form) return;
      this.orderInput = this.querySelector('[data-hub-order]');
      this.emailInput = this.querySelector('[data-hub-email]');
      this.submitBtn = this.querySelector('[data-hub-submit]');
      this.msg = this.querySelector('[data-hub-msg]');
      this.views = {};
      this.querySelectorAll('[data-hub-view]').forEach((v) => (this.views[v.dataset.hubView] = v));
      this.na = this.dataset.na || 'N/A';
      this.form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.lookup();
      });
      [this.orderInput, this.emailInput].forEach((i) => i && i.addEventListener('input', () => this.clearError(i)));
      if (this.submitBtn) this.submitBtn.disabled = false;
    }

    setError(text, input) {
      this.msg.textContent = text;
      this.msg.hidden = !text;
      [this.orderInput, this.emailInput].forEach((i) => i && i.removeAttribute('aria-invalid'));
      if (input) {
        input.setAttribute('aria-invalid', 'true');
        input.focus();
      }
    }

    clearError(input) {
      input.removeAttribute('aria-invalid');
      if (!this.querySelector('[aria-invalid="true"]')) this.setError('');
    }

    setBusy(busy) {
      const label = this.submitBtn;
      if (busy) {
        this.idleLabel = this.idleLabel || label.textContent;
        label.textContent = this.dataset.busyLabel || 'Searching...';
        label.disabled = true;
        this.form.setAttribute('aria-busy', 'true');
      } else {
        label.textContent = this.idleLabel || label.textContent;
        label.disabled = false;
        this.form.removeAttribute('aria-busy');
      }
    }

    async lookup() {
      const order = this.orderInput.value.trim().replace(/^#/, '');
      const email = this.emailInput ? this.emailInput.value.trim() : '';
      if (!order) return this.setError(this.dataset.msgRequired, this.orderInput);
      if (this.emailInput && (!email || !this.emailInput.checkValidity()))
        return this.setError(this.dataset.msgRequired, this.emailInput);
      this.setError('');
      this.setBusy(true);
      try {
        const url = new URL(this.dataset.endpoint, window.location.href);
        const emailKey = this.dataset.emailParam || 'email';
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        const init = { headers: { Accept: 'application/json' }, cache: 'no-store', credentials: 'omit', signal: ctrl.signal };
        if (this.dataset.method === 'post') {
          init.method = 'POST';
          init.headers['Content-Type'] = 'application/json';
          init.body = JSON.stringify(email ? { order, [emailKey]: email } : { order });
        } else {
          url.searchParams.set('order', order);
          if (email) url.searchParams.set(emailKey, email);
        }
        let res;
        try {
          res = await fetch(url.toString(), init);
        } finally {
          clearTimeout(timer);
        }
        if (res.status === 404) throw new Error('not-found');
        if (!res.ok) throw new Error('failed');
        const data = await res.json();
        if (!data || !data.success || !data.order) throw new Error('not-found');
        // Client-side check only: the worker should also verify the email (see section notes).
        const got = String((data.customer && data.customer.email) || '').trim().toLowerCase();
        if (this.dataset.requireEmail === 'true' && got !== email.toLowerCase()) throw new Error('not-found');
        this.data = data;
        if (this.dataset.redirectMode === 'lookup' && this.redirectIfFulfilled()) return;
        this.showFound();
      } catch (err) {
        this.setError(err.message === 'not-found' ? this.dataset.msgNotFound : this.dataset.msgFailed, this.orderInput);
      } finally {
        this.setBusy(false);
      }
    }

    redirectIfFulfilled() {
      const o = this.data.order;
      if (String(o.fulfillmentStatus || '').toUpperCase() !== 'FULFILLED') return false;
      const digits = String(o.number || '').replace(/\D/g, '');
      if (!digits || !this.dataset.redirectBase) return false;
      window.location.href = this.dataset.redirectBase + digits;
      return true;
    }

    show(name) {
      Object.entries(this.views).forEach(([k, v]) => (v.hidden = k !== name));
      this.classList.toggle('oh--live', name === 'live');
      const view = this.views[name];
      const focus = view && view.querySelector('[data-hub-focus]');
      if (name === 'search') {
        this.orderInput.value = '';
        if (this.emailInput) this.emailInput.value = '';
        this.setError('');
        this.orderInput.focus();
      } else if (focus) {
        focus.focus({ preventScroll: true });
      }
      this.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }

    tpl(name) {
      const t = this.querySelector(`template[data-hub-tpl="${name}"]`);
      return t ? t.content.cloneNode(true) : null;
    }

    bindBack(root) {
      root.querySelectorAll('[data-hub-back]').forEach((b) => b.addEventListener('click', () => this.show('search')));
    }

    showFound() {
      const { order, customer = {}, items = [] } = this.data;
      const na = this.na;
      const frag = this.tpl('found');
      const set = (sel, text) => {
        const el = frag.querySelector(sel);
        if (el) el.textContent = text;
      };
      set('[data-tpl-text="welcome"]', (this.dataset.foundHeading || '').replace('[name]', val(customer.name, na)));
      set('[data-f="number"]', '#' + String(order.number || '').replace(/^#/, ''));
      const status = String(order.fulfillmentStatus || '').replace(/_/g, ' ').toLowerCase();
      set('[data-f="status"]', status ? status.charAt(0).toUpperCase() + status.slice(1) : na);
      set('[data-f="name"]', val(customer.name, na));
      set('[data-f="email"]', val(customer.email, na));
      set('[data-f="phone"]', val(customer.phone, na));
      const date = order.date ? new Date(order.date) : null;
      set('[data-f="date"]', date && !isNaN(date) ? date.toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : na);

      const list = frag.querySelector('[data-f="items"]');
      const resWrap = frag.querySelector('[data-f="resources"]');
      (items.length ? items : [{}]).forEach((item) => {
        const row = this.tpl('item');
        row.querySelector('[data-i="product"]').textContent = val(item.productTitle || item.title, na) + (item.variantTitle ? ` | ${item.variantTitle}` : '');
        row.querySelector('[data-i="qty"]').textContent = val(item.quantity, na);
        list.appendChild(row);
        if (items.length) this.addResources(resWrap, item);
      });

      const view = this.views.found;
      view.replaceChildren(frag);
      this.bindBack(view);
      const live = view.querySelector('[data-hub-live]');
      if (live)
        live.addEventListener('click', (e) => {
          e.preventDefault();
          if (this.dataset.redirectMode !== 'lookup' && this.redirectIfFulfilled()) return;
          this.showLive();
        });
      this.show('found');
    }

    addResources(wrap, item) {
      const links = {
        manual: safeUrl(first(item.productManualsPdf) || ''),
        footing: safeUrl(first(item.footingDiagramsPdf) || ''),
        video: safeUrl(first(item.videoLinks) || ''),
        app: safeUrl(first(item.appLinks3d) || ''),
      };
      if (!Object.values(links).some(Boolean)) return;
      const frag = this.tpl('resources');
      const product = val(item.productTitle || item.title, '') + (item.variantTitle ? ` | (${item.variantTitle})` : '');
      frag.querySelector('[data-r="title"]').textContent = (this.dataset.resourcesHeading || '').replace('[product]', product);
      Object.entries(links).forEach(([k, href]) => {
        const card = frag.querySelector(`[data-r="${k}"]`);
        if (!card) return;
        if (!href) return card.remove();
        card.querySelector('[data-r-link]').href = href;
      });
      wrap.appendChild(frag);
    }

    showLive() {
      const { order } = this.data;
      const wd = workingDays(new Date(order.date), new Date());
      const p = progress(wd, order.fulfillmentStatus, this.dataset.step2Trigger);
      const frag = this.tpl('live');
      const step = `step${p.step}`;
      ['pill', 'heading', 'sub', 'eta'].forEach((k) => {
        const el = frag.querySelector(`[data-l="${k}"]`);
        if (!el) return;
        el.textContent = el.dataset[step] || '';
        if (!el.textContent) el.hidden = true;
      });
      frag.querySelector('[data-l="pct"]').textContent = `${p.pct}%`;
      const bar = frag.querySelector('[data-l="bar"]');
      bar.setAttribute('aria-valuenow', p.pct);
      bar.setAttribute('aria-valuetext', `${p.pct}%`);
      frag.querySelector('[data-l="fill"]').style.setProperty('--pct', `${p.pct}%`);
      frag.querySelectorAll('[data-stage]').forEach((s) => {
        const on = Number(s.dataset.stage) <= p.lit;
        s.classList.toggle('is-on', on);
        const st = s.querySelector('.oh-flow__status');
        st.textContent = on ? `✓ ${st.dataset.on}` : st.dataset.off;
      });
      frag.querySelectorAll('[data-step-only]').forEach((b) => {
        if (b.dataset.stepOnly !== String(p.step)) b.remove();
      });
      frag.querySelectorAll('[data-done-day]').forEach((row) => {
        const done = p.step === 2 || p.day >= Number(row.dataset.doneDay);
        row.classList.toggle('is-done', done);
        const tick = row.querySelector('.oh-check__tick');
        tick.setAttribute('aria-label', done ? tick.dataset.on : tick.dataset.off);
      });
      const view = this.views.live;
      view.replaceChildren(frag);
      this.bindBack(view);
      this.show('live');
    }
  }

  customElements.define('order-hub', OrderHub);
})();
