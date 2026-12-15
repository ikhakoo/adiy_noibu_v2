/*
 * delivery-estimate.js — <delivery-estimate data-min="10" data-max="14">
 * Recounts the delivery range in business days (Mon–Fri, weekends skipped) from today in the
 * browser, so a cached page never shows a stale date. Liquid (snippets/delivery-estimate.liquid)
 * prints the same range at render time; this only replaces the text when it differs.
 * Format: "December 24–28" · "December 30 – January 5" · ", 2027" appended when the range ends next year.
 * Used by: cart drawer promo box, main-product delivery block, size-hero. No motion, no dependencies.
 */
if (!customElements.get('delivery-estimate')) {
  class DeliveryEstimate extends HTMLElement {
    connectedCallback() {
      const min = parseInt(this.dataset.min, 10);
      const max = parseInt(this.dataset.max, 10);
      if (Number.isNaN(min) || Number.isNaN(max)) return;
      const text = DeliveryEstimate.format(min, Math.max(min, max), new Date());
      if (text && this.textContent.trim() !== text) this.textContent = text;
    }

    static addBusinessDays(from, days) {
      const date = new Date(from.getFullYear(), from.getMonth(), from.getDate());
      let counted = 0;
      while (counted < days) {
        date.setDate(date.getDate() + 1);
        const day = date.getDay();
        if (day !== 0 && day !== 6) counted += 1;
      }
      return date;
    }

    static format(min, max, today) {
      const locale = document.documentElement.lang || 'en-US';
      const start = DeliveryEstimate.addBusinessDays(today, min);
      const end = DeliveryEstimate.addBusinessDays(today, max);
      const month = (d) => d.toLocaleDateString(locale, { month: 'long' });
      let text;
      if (start.getTime() === end.getTime()) {
        text = `${month(start)} ${start.getDate()}`;
      } else if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
        text = `${month(start)} ${start.getDate()}–${end.getDate()}`;
      } else {
        text = `${month(start)} ${start.getDate()} – ${month(end)} ${end.getDate()}`;
      }
      if (end.getFullYear() !== today.getFullYear()) text += `, ${end.getFullYear()}`;
      return text;
    }
  }

  customElements.define('delivery-estimate', DeliveryEstimate);
}
