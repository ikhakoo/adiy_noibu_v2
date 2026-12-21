/*
  location-directory.js — location pages behaviour (specs/interactions.md F: I-53 … I-58).
  - <location-directory> (#38, page.deck-builders-near-me): region tabs (aria-pressed filter), "Only states with
    city guides" toggle, and the hero "Find my guide" search: any form[data-location-search] or form inside
    [data-location-search] (hero-split `search` block), through one delegated document submit listener. Search
    follows the PROTOTYPE boards (DiSearch / DiNone): submit, then jump to the matching state tile (outline), with the message injected after the form. SpecMedia's "filter as you type"
    is NOT implemented (spec conflict, see report). City names are searched too (JSON index from city_seo_state).
    City panels (live a-diy.com deck-directory.js): the whole tile of a state with city guides ([data-ld-open], name link
    href="#dd-panel-<handle>" role button) opens its hidden panel #dd-panel-<handle> under the region grid, turns the
    tile green, scrolls the panel under the sticky header and pushes #dd-panel-<handle>; one open at a time, the open tile closes it again, [data-ld-close] or
    Escape closes it and returns focus to the tile. #dd-panel-<handle> in the URL opens it on load. Region tabs and the
    toggle close the panel only when they hide its tile. States without city guides link to their state page.
  - <location-load-more> (#39 location-cities, state mode): reveals the hidden city cards, then removes itself.
  Respects prefers-reduced-motion (no smooth scroll). No dependencies.
*/
(() => {
  const SEARCH_FORMS = 'form[data-location-search], [data-location-search] form';
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const norm = (s) => (s || '').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

  if (!customElements.get('location-directory')) {
    class LocationDirectory extends HTMLElement {
      connectedCallback() {
        this.tabs = Array.from(this.querySelectorAll('[data-ld-tab]'));
        this.toggle = this.querySelector('[data-ld-toggle]');
        this.regions = Array.from(this.querySelectorAll('[data-ld-region]'));
        this.empty = this.querySelector('[data-ld-empty]');
        this.status = this.querySelector('[data-ld-status]');
        this.region = 'all';
        try {
          this.index = JSON.parse(this.querySelector('[data-ld-index]').textContent || '[]');
        } catch (e) {
          this.index = [];
        }
        this.tabs.forEach((tab) => tab.addEventListener('click', () => this.setRegion(tab.dataset.ldTab)));
        if (this.toggle) this.toggle.addEventListener('change', () => this.apply());
        // City panels, as on a-diy.com (deck-directory.js): the whole tile of a state with city guides is the opener
        // (name link href="#dd-panel-<handle>" role="button", its ::after covers the tile, pill included). Click opens
        // that state's panel under its region grid and turns the tile green; clicking the open tile again closes it.
        // One panel at a time; opening pushes #dd-panel-<handle> to the history (live's theme anchor script does), so a
        // reload or a shared link reopens it.
        this.openers = Array.from(this.querySelectorAll('[data-ld-open]'));
        this.openers.forEach((link) => {
          link.addEventListener('click', (event) => {
            event.preventDefault();
            if (link.getAttribute('aria-expanded') === 'true') {
              this.closePanels();
              return;
            }
            if (this.openPanel(link.dataset.ldOpen, 'click')) {
              const hash = `#dd-panel-${link.dataset.ldOpen}`;
              if (window.location.hash !== hash) {
                try {
                  window.history.pushState(null, '', hash);
                } catch (e) {
                  /* sandboxed preview: keep the URL */
                }
              }
            }
          });
          // role="button": Space activates it too (Enter already fires the link's click)
          link.addEventListener('keydown', (event) => {
            if (event.key === ' ' || event.key === 'Spacebar') {
              event.preventDefault();
              link.click();
            }
          });
        });
        this.querySelectorAll('[data-ld-panel]').forEach((panel) => {
          const close = panel.querySelector('[data-ld-close]');
          if (close) close.addEventListener('click', () => this.closePanels(this.opener(panel.dataset.ldPanel)));
          panel.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closePanels(this.opener(panel.dataset.ldPanel));
          });
        });
        // #dd-panel-<handle> (live a-diy.com's panel ids): open that state on load, scrolled to its panel, and when the
        // hash changes to one later (an in-page link).
        this.openFromHash = () => {
          const hash = window.location.hash || '';
          if (hash.indexOf('#dd-panel-') !== 0) return;
          let handle = hash.slice('#dd-panel-'.length);
          try {
            handle = decodeURIComponent(handle);
          } catch (e) {
            /* keep the raw handle */
          }
          if (!this.opener(handle)) return;
          const wrap = this.opener(handle).closest('[data-ld-tile]');
          if (wrap && wrap.hidden) {
            if (this.toggle) this.toggle.checked = false;
            this.setRegion('all');
          }
          this.openPanel(handle, 'hash');
        };
        window.addEventListener('hashchange', this.openFromHash);
        this.openFromHash();
      }

      disconnectedCallback() {
        if (this.openFromHash) window.removeEventListener('hashchange', this.openFromHash);
      }

      opener(handle) {
        return this.querySelector(`[data-ld-open="${CSS.escape(handle || '')}"]`);
      }

      openPanel(handle, scroll) {
        this.closePanels();
        const panel = this.querySelector(`#dd-panel-${CSS.escape(handle || '')}`);
        const link = this.opener(handle);
        if (!panel || !link) return null;
        panel.hidden = false;
        link.setAttribute('aria-expanded', 'true');
        const tile = link.closest('.ld-tile');
        if (tile) tile.classList.add('is-open');
        const wrap = link.closest('[data-ld-tile]');
        if (wrap) wrap.classList.add('is-open');
        if (scroll) this.scrollToPanel(panel, scroll);
        return panel;
      }

      // Live lands a panel opened from a tile 2 px under the sticky header (theme anchor script: top - 80 under its
      // 78 px header) and one opened from the URL hash 120 px from the top, 90 px on phones (.dd-panel scroll-margin-top: --dd-sticky-top).
      // Tile clicks also push #dd-panel-<handle> to the history, as on live; closing leaves the URL as it is.
      scrollToPanel(panel, mode) {
        let offset = mode === 'hash' ? (window.matchMedia('(max-width: 749px)').matches ? 90 : 120) : 80;
        // never under our own (taller) sticky header
        document.querySelectorAll('.shopify-section-group-header-group, sticky-header').forEach((el) => {
          const pos = getComputedStyle(el).position;
          const bottom = el.getBoundingClientRect().bottom;
          if ((pos === 'sticky' || pos === 'fixed') && bottom > 0) offset = Math.max(offset, bottom + 2);
        });
        const top = panel.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion() ? 'auto' : 'smooth' });
      }

      closePanels(focusTo) {
        this.querySelectorAll('[data-ld-panel]').forEach((p) => (p.hidden = true));
        (this.openers || []).forEach((b) => b.setAttribute('aria-expanded', 'false'));
        this.querySelectorAll('.ld-tile.is-open, [data-ld-tile].is-open').forEach((t) => t.classList.remove('is-open'));
        if (focusTo) focusTo.focus();
      }

      setRegion(key) {
        this.region = key || 'all';
        this.tabs.forEach((tab) => {
          const on = tab.dataset.ldTab === this.region;
          tab.classList.toggle('is-active', on);
          tab.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        this.apply();
      }

      apply() {
        const citiesOnly = this.toggle ? this.toggle.checked : false;
        let shown = 0;
        this.regions.forEach((region) => {
          const regionOn = this.region === 'all' || region.dataset.ldRegion === this.region;
          let visible = 0;
          region.querySelectorAll('[data-ld-tile]').forEach((tile) => {
            const on = regionOn && (!citiesOnly || tile.hasAttribute('data-has-cities'));
            tile.hidden = !on;
            if (on) visible += 1;
            // live: a tab or the toggle closes the open panel only when its tile is filtered out
            else if (tile.classList.contains('is-open')) this.closePanels();
          });
          region.hidden = visible === 0;
          shown += visible;
        });
        if (this.empty) this.empty.hidden = shown > 0;
        if (this.status) this.status.textContent = (this.dataset.msgCount || '[count]').replace('[count]', String(shown));
      }

      find(query) {
        const q = norm(query);
        if (!q) return null;
        const states = this.index;
        const byState = (fn) => states.find((s) => fn(norm(s.n), norm(s.a)));
        let hit = byState((n, a) => n === q || a === q) || byState((n) => n.startsWith(q));
        if (hit) return hit.off ? { state: hit, name: hit.n, url: '', off: true } : { state: hit, name: hit.n, url: hit.u };
        for (const s of states) {
          for (const c of s.c || []) {
            const cn = norm(c[0]);
            if (cn === q || cn.startsWith(q)) return { state: s, name: c[0], url: c[1], city: true };
          }
        }
        return null;
      }

      message(form) {
        // Reuse the hero's own status region (hero-split .hero-split__message); create one only as a fallback.
        let msg = form.parentElement && form.parentElement.querySelector('.hero-split__message, .ld-search-msg');
        if (!msg) msg = form.nextElementSibling;
        if (!msg || !(msg.classList.contains('ld-search-msg') || msg.classList.contains('hero-split__message'))) {
          msg = document.createElement('div');
          msg.className = 'ld-search-msg';
          msg.setAttribute('role', 'status');
          msg.setAttribute('aria-live', 'polite');
          form.insertAdjacentElement('afterend', msg);
        }
        if (msg.classList.contains('hero-split__message')) msg.classList.add('ld-search-msg');
        return msg;
      }

      say(msg, kind, build) {
        msg.hidden = false;
        msg.classList.remove('ld-search-msg--error', 'ld-search-msg--ok');
        msg.classList.add('ld-search-msg', `ld-search-msg--${kind}`);
        // Fill on the next frame so a region that was just shown or created is announced.
        window.requestAnimationFrame(() => {
          msg.textContent = '';
          build(msg);
        });
      }

      search(form, event) {
        event.preventDefault();
        const input = form.querySelector('input[type="search"], input[type="text"], input[name="q"]');
        const value = input ? input.value : '';
        const msg = this.message(form);
        // Tie the field to its message (3.3.1): aria-describedby always, aria-invalid on empty / no match only.
        if (!msg.id) msg.id = `LdSearchMsg-${Math.random().toString(36).slice(2, 8)}`;
        const invalid = (on) => {
          if (!input) return;
          const ids = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
          if (!ids.includes(msg.id)) input.setAttribute('aria-describedby', ids.concat(msg.id).join(' '));
          if (on) input.setAttribute('aria-invalid', 'true');
          else input.removeAttribute('aria-invalid');
        };
        this.querySelectorAll('.ld-tile.is-found').forEach((t) => t.classList.remove('is-found'));
        if (!value.trim()) {
          this.say(msg, 'error', (m) => (m.textContent = (form.dataset.msgEmpty || this.dataset.msgEmpty) || ''));
          invalid(true);
          if (input) input.focus();
          return;
        }
        const hit = this.find(value);
        if (!hit) {
          this.say(msg, 'error', (m) => (m.textContent = (form.dataset.msgNone || this.dataset.msgNone) || ''));
          invalid(true);
          return;
        }
        invalid(false);
        if (hit.off || !hit.url) {
          // No-delivery states (Alaska, Hawaii) have no guide page: say so, without a link.
          this.say(msg, 'error', (m) => (m.textContent = `${hit.name}: ${this.dataset.msgOff || ''}`));
          this.jump(hit.state.h);
          return;
        }
        this.say(msg, 'ok', (m) => {
          const text = ((form.dataset.msgFound || this.dataset.msgFound) || '[name]').split('[name]');
          m.append(document.createTextNode(text[0] || ''));
          const link = document.createElement('a');
          link.href = hit.url;
          link.textContent = hit.name;
          m.append(link, document.createTextNode(text.slice(1).join(hit.name) || ''));
        });
        this.jump(hit.state.h);
      }

      jump(handle) {
        const tile = this.querySelector(`#state-${CSS.escape(handle)}`);
        if (!tile) return;
        const wrap = tile.closest('[data-ld-tile]');
        if (wrap && wrap.hidden) {
          if (this.toggle) this.toggle.checked = false;
          this.setRegion('all');
        }
        // live (ddFind): a state with city guides opens its panel (filters reset above) instead of only outlining it
        const opener = this.opener(handle);
        if (opener) {
          this.openPanel(handle, 'click');
          window.setTimeout(() => opener.focus({ preventScroll: true }), reduceMotion() ? 0 : 300);
          return;
        }
        this.closePanels();
        tile.classList.add('is-found');
        // Move focus to the found state (2.4.3): its link when it has one, else the tile itself (no-delivery states).
        const link = tile.querySelector('.ld-tile__link');
        if (!link && !tile.hasAttribute('tabindex')) tile.setAttribute('tabindex', '-1');
        window.setTimeout(() => {
          tile.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
          (link || tile).focus({ preventScroll: true });
        }, reduceMotion() ? 0 : 300);
      }
    }
    customElements.define('location-directory', LocationDirectory);

    // One delegated listener (added once) instead of a listener per form bound when the directory connects: a
    // search form re-rendered by a theme-editor section reload keeps working, and a reloaded directory does not
    // add a second handler to the hero form. Same behaviour as before on the storefront.
    document.addEventListener('submit', (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || !form.matches(SEARCH_FORMS)) return;
      const directory = document.querySelector('location-directory');
      if (directory && typeof directory.search === 'function') directory.search(form, event);
    });
  }

  if (!customElements.get('location-load-more')) {
    class LocationLoadMore extends HTMLElement {
      connectedCallback() {
        const button = this.querySelector('button');
        if (!button) return;
        button.addEventListener('click', () => {
          const scope = this.closest('[data-lc-root]') || document;
          const hidden = Array.from(scope.querySelectorAll('[data-lc-extra]'));
          hidden.forEach((el) => {
            el.hidden = false;
            el.removeAttribute('data-lc-extra');
          });
          const first = hidden[0] && hidden[0].querySelector('a');
          if (first) first.focus({ preventScroll: reduceMotion() });
          this.remove();
        });
      }
    }
    customElements.define('location-load-more', LocationLoadMore);
  }
})();
