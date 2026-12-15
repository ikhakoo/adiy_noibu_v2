/*
  adiy-rte.js: wraps every table inside an .adiy-rte body in a keyboard-focusable scroll region, so wide tables
  scroll sideways on phones while keeping real table semantics (a table set to display:block loses them in Safari).
  Loaded by: sections/main-page.liquid, sections/main-article.liquid. Styles: assets/adiy-rte.css (.adiy-rte__table-scroll).
  Runs once per table; safe to re-run after theme editor reloads (wrapped tables are skipped).
  Region name: caption, else the nearest preceding H2-H6, else the first th; repeated names get a number.
*/
(() => {
  // Run once per page even if the script tag is output (or executed) again: one section:load listener only.
  if (window.adiyRteReady) return;
  window.adiyRteReady = true;
  // Nearest heading before the table (walking up through wrappers such as <div> or <figure>)
  const headingBefore = (table) => {
    for (let node = table; node && !node.classList?.contains('adiy-rte'); node = node.parentElement) {
      for (let prev = node.previousElementSibling; prev; prev = prev.previousElementSibling) {
        if (/^H[2-6]$/.test(prev.tagName)) return prev;
      }
    }
    return null;
  };

  const wrapTables = (root) => {
    // Region names must be unique (axe landmark-unique, a11y-audit-2 #9): repeats get " (2)", " (3)", ...
    const used = new Map();
    document.querySelectorAll('.adiy-rte__table-scroll[aria-label]').forEach((el) => {
      const label = el.getAttribute('aria-label');
      used.set(label, (used.get(label) || 0) + 1);
    });
    root.querySelectorAll('.adiy-rte table').forEach((table) => {
      if (table.parentElement && table.parentElement.classList.contains('adiy-rte__table-scroll')) return;
      const wrap = document.createElement('div');
      wrap.className = 'adiy-rte__table-scroll';
      wrap.setAttribute('role', 'region');
      wrap.setAttribute('tabindex', '0');
      // Name the region after the caption, else the nearest heading before it, else the first header cell
      // (no hard-coded UI text)
      const sources = [table.querySelector('caption'), headingBefore(table), table.querySelector('th')];
      const named = sources.find((el) => el && el.textContent.trim());
      if (named) {
        const base = named.textContent.trim().replace(/\s+/g, ' ');
        const count = (used.get(base) || 0) + 1;
        used.set(base, count);
        wrap.setAttribute('aria-label', count > 1 ? `${base} (${count})` : base);
      }
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  };
  wrapTables(document);
  document.addEventListener('shopify:section:load', (event) => wrapTables(event.target));
})();
