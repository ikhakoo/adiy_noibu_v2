/*
  adiy-affirm.js — Affirm's live "as low as" message (snippets/affirm-promo). Loaded with `defer` by the snippet,
  possibly more than once per page: the guard below makes later copies no-ops.

  - Sets window._affirm_config ({ public_api_key, script }) from the first [data-adiy-affirm][data-public-key]
    and loads https://cdn1.affirm.com/js/v2/affirm.js once. affirm.js fills every .affirm-as-low-as element
    from its data-amount (cents) and data-page-type; the wording, amount and terms are Affirm's, not the theme's.
  - Variant change: Dawn product-info.js publishes PUB_SUB_EVENTS.variantChange with the re-rendered section HTML;
    the element with the same id there carries the new variant's amount (Liquid). Size pages use a plain
    <select data-affirm-for="<element id>"> whose options carry data-affirm-amount.
    A changed amount empties the element and calls affirm.ui.refresh().
  - Fallback is nothing: if affirm.js fails to load, the wrappers get .is-affirm-off (the lead-in text is hidden,
    the reserved line height stays, so nothing moves). No monthly maths is ever done here.
*/
(() => {
  if (window.adiyAffirm) {
    window.adiyAffirm.load();
    return;
  }

  const SEL = '[data-adiy-affirm]';
  const SCRIPT = 'https://cdn1.affirm.com/js/v2/affirm.js';
  let state = 'idle'; // idle | loading | ready | failed

  const ui = () => (window.affirm && window.affirm.ui ? window.affirm.ui : null);

  function refresh() {
    const affirmUi = ui();
    if (!affirmUi || typeof affirmUi.refresh !== 'function') return;
    if (typeof affirmUi.ready === 'function') affirmUi.ready(() => affirmUi.refresh());
    else affirmUi.refresh();
  }

  function markOff() {
    document.querySelectorAll('[data-adiy-affirm-wrap]').forEach((w) => w.classList.add('is-affirm-off'));
  }

  function load() {
    if (state === 'ready') return refresh();
    if (state !== 'idle') return;
    const first = document.querySelector(`${SEL}[data-public-key]`);
    const key = first && first.dataset.publicKey;
    if (!key) return;
    state = 'loading';
    window._affirm_config = window._affirm_config || { public_api_key: key, script: SCRIPT };
    const script = document.createElement('script');
    script.async = true;
    script.src = window._affirm_config.script || SCRIPT;
    script.onload = () => {
      state = 'ready';
      refresh();
    };
    script.onerror = () => {
      state = 'failed';
      markOff();
    };
    document.head.appendChild(script);
  }

  function setAmount(el, cents) {
    if (!el) return;
    const value = parseInt(cents, 10);
    if (!(value > 0)) {
      el.removeAttribute('data-amount');
      el.textContent = '';
      return;
    }
    if (el.dataset.amount === String(value)) return;
    el.dataset.amount = String(value);
    el.textContent = '';
    if (state === 'failed') return;
    refresh();
  }

  // Product page: Dawn variant change (section re-render).
  if (typeof subscribe === 'function' && typeof PUB_SUB_EVENTS !== 'undefined') {
    subscribe(PUB_SUB_EVENTS.variantChange, ({ data }) => {
      if (!data || !data.html) return;
      document.querySelectorAll(`${SEL}[id]`).forEach((el) => {
        const next = data.html.getElementById(el.id);
        if (next) setAmount(el, next.dataset.amount);
      });
    });
  }

  // Size page: colour select (<select data-affirm-for>), options carry data-affirm-amount.
  document.addEventListener('change', (event) => {
    const select = event.target.closest && event.target.closest('select[data-affirm-for]');
    if (!select) return;
    const option = select.selectedOptions && select.selectedOptions[0];
    if (!option || !option.dataset.affirmAmount) return;
    setAmount(document.getElementById(select.dataset.affirmFor), option.dataset.affirmAmount);
  });

  // Theme editor: a re-rendered section brings new, empty message elements.
  document.addEventListener('shopify:section:load', () => load());

  window.adiyAffirm = { load, refresh, setAmount };
  load();
})();
