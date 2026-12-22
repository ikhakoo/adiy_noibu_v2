/*
 * delivery-estimate.js — <delivery-estimate data-min="10" data-max="14">
 * Recounts the delivery range from today in the browser, so a cached page never shows a stale date. Liquid
 * (snippets/delivery-estimate.liquid) prints the same range at render time; this only replaces the text when it differs.
 * "Today" is the SHOP's date, as on live (server-side only): data-utc-offset="-0500" (Liquid 'now' | date: '%z') turns the
 * visitor's clock into shop wall-clock time, so a visitor in Karachi or Auckland sees the same range as live.
 * Two counts, both copied from the live theme (a-diy.com main-product estimated_delivery + cart drawer):
 * - default: business days turned into calendar days (+2 per whole 5 days), then a Saturday / Sunday end is moved to
 *   Monday. Format "December 24–28" · "December 30 – January 4" (no year), e.g. 16 Dec 2026 + 10/14 → Dec 30 – Jan 4.
 * - payment plan (data-plan-mode, set by adiy-purchase.js while a plan of 2+ payments is chosen, not "Pay in full"): from the final payment
 *   (today + N−1 months, day clamped) count Mon–Fri business days; ", 2027" is added when the end is in another year.
 * Options: data-offset-months="N" (plan mode: months to the final payment); data-fixed-text replaces the range;
 * data-part="start" | "end" prints that one date ("January 4"; plan mode adds ", 2027" to an end in another year).
 * All three are observed, so assets/adiy-purchase.js (<adiy-delivery-estimate>) only sets them on a plan change.
 * Used by: cart drawer promo box, main-product delivery block, size-hero. No motion, no dependencies.
 */
if (!customElements.get('delivery-estimate')) {
  class DeliveryEstimate extends HTMLElement {
    static get observedAttributes() {
      return ['data-offset-months', 'data-fixed-text', 'data-plan-mode'];
    }

    connectedCallback() {
      this.render();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }

    /* data-offset-months: count from today + N months (split plans ship after the last payment).
       data-fixed-text: typed ETA that replaces the computed range (theme setting split_eta_text). */
    render() {
      const fixed = (this.dataset.fixedText || '').trim();
      if (fixed) {
        if (this.textContent.trim() !== fixed) this.textContent = fixed;
        return;
      }
      const min = parseInt(this.dataset.min, 10);
      const max = parseInt(this.dataset.max, 10);
      if (Number.isNaN(min) || Number.isNaN(max)) return;
      const now = DeliveryEstimate.shopToday(this.dataset.utcOffset);
      let text;
      const part = this.dataset.part;
      if (part === 'start' || part === 'end') {
        const days = part === 'start' ? min : Math.max(min, max);
        const plan = this.hasAttribute('data-plan-mode');
        let from = now;
        if (plan) {
          const offset = parseInt(this.dataset.offsetMonths, 10) || 0;
          const target = new Date(now.getFullYear(), now.getMonth() + offset, 1);
          const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
          from = new Date(target.getFullYear(), target.getMonth(), Math.min(now.getDate(), lastDay));
        }
        const date = plan ? DeliveryEstimate.addBusinessDays(from, days) : DeliveryEstimate.addCalendarDays(now, days);
        const locale = document.documentElement.lang || 'en-US';
        text = `${date.toLocaleDateString(locale, { month: 'long' })} ${date.getDate()}`;
        if (plan && part === 'end' && date.getFullYear() !== now.getFullYear()) text += `, ${date.getFullYear()}`;
        if (this.textContent.trim() !== text) this.textContent = text;
        return;
      }
      if (this.hasAttribute('data-plan-mode')) {
        const offset = parseInt(this.dataset.offsetMonths, 10) || 0;
        let from = now;
        if (offset > 0) {
          // First-of-month arithmetic, then clamp the day: Jan 31 + 1 month = Feb 28/29, not Mar 2/3 (review L-6).
          const target = new Date(now.getFullYear(), now.getMonth() + offset, 1);
          const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
          from = new Date(target.getFullYear(), target.getMonth(), Math.min(now.getDate(), lastDay));
        }
        text = DeliveryEstimate.format(min, Math.max(min, max), from, now);
      } else {
        text = DeliveryEstimate.formatCalendar(min, Math.max(min, max), now);
      }
      if (text && this.textContent.trim() !== text) this.textContent = text;
    }

    /* Shop's calendar date as a local-midnight Date (only its y/m/d are used). data-utc-offset "+HHMM"/"-HHMM";
       without it, the visitor's own date (old behaviour). */
    static shopToday(offset) {
      const m = /^([+-])(\d{2}):?(\d{2})$/.exec((offset || '').trim());
      if (!m) return new Date();
      const minutes = (m[1] === '-' ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3], 10));
      const shop = new Date(Date.now() + minutes * 60000);
      return new Date(shop.getUTCFullYear(), shop.getUTCMonth(), shop.getUTCDate());
    }

    /* Live count: business days → calendar days (+2 per whole 5), a weekend end moves to Monday. */
    static addCalendarDays(from, days) {
      const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + days + Math.floor(days / 5) * 2);
      const day = date.getDay();
      if (day === 0) date.setDate(date.getDate() + 1);
      else if (day === 6) date.setDate(date.getDate() + 2);
      return date;
    }

    static formatCalendar(min, max, today) {
      const locale = document.documentElement.lang || 'en-US';
      const start = DeliveryEstimate.addCalendarDays(today, min);
      const end = DeliveryEstimate.addCalendarDays(today, max);
      const month = (d) => d.toLocaleDateString(locale, { month: 'long' });
      // min = max: one date ("December 30"), not "December 30–30"
      if (start.getTime() === end.getTime()) return `${month(start)} ${start.getDate()}`;
      if (month(start) === month(end)) return `${month(start)} ${start.getDate()}–${end.getDate()}`;
      return `${month(start)} ${start.getDate()} – ${month(end)} ${end.getDate()}`;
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

    static format(min, max, today, now = today) {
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
      if (end.getFullYear() !== now.getFullYear()) text += `, ${end.getFullYear()}`;
      return text;
    }
  }

  customElements.define('delivery-estimate', DeliveryEstimate);
}
