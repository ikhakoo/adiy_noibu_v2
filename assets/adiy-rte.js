/*
  adiy-rte.js: wraps every table inside an .adiy-rte body in a keyboard-focusable scroll region, so wide tables
  scroll sideways on phones while keeping real table semantics (a table set to display:block loses them in Safari).
  Loaded by: sections/main-page.liquid, sections/main-article.liquid. Styles: assets/adiy-rte.css (.adiy-rte__table-scroll).
  Runs once per table; safe to re-run after theme editor reloads (wrapped tables are skipped).
*/
(() => {
  // Run once per page even if the script tag is output (or executed) again: one section:load listener only.
  if (window.adiyRteReady) return;
  window.adiyRteReady = true;
  const wrapTables = (root) => {
    root.querySelectorAll('.adiy-rte table').forEach((table) => {
      if (table.parentElement && table.parentElement.classList.contains('adiy-rte__table-scroll')) return;
      const wrap = document.createElement('div');
      wrap.className = 'adiy-rte__table-scroll';
      wrap.setAttribute('role', 'region');
      wrap.setAttribute('tabindex', '0');
      // Name the region after the caption, else the first header cell (no hard-coded UI text)
      const named = table.querySelector('caption') || table.querySelector('th');
      if (named && named.textContent.trim()) wrap.setAttribute('aria-label', named.textContent.trim());
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  };
  wrapTables(document);
  document.addEventListener('shopify:section:load', (event) => wrapTables(event.target));
})();
