/*
  adiy-consultation-form.js — <adiy-consultation-form> for sections/consultation-form.liquid (#43).
  Job: after Klaviyo reports a successful submit of this embed's form id, go to the thank-you page
  (data-redirect). Listens to Klaviyo's documented `klaviyoForms` window event (detail.type === 'submit').
  Also (data-multiline): Klaviyo only offers one-line text fields, so the field whose id starts with that value is
  hidden and a <textarea> shown in its place. Every keystroke is copied into the hidden Klaviyo input through the
  native value setter plus an `input` event, so Klaviyo's own form state (and submit) gets the text.
  No animation; nothing to change for reduced motion.
*/
if (!customElements.get('adiy-consultation-form')) {
  class AdiyConsultationForm extends HTMLElement {
    connectedCallback() {
      this.formId = this.dataset.formId;
      this.redirect = this.dataset.redirect;
      this.watchMultiline();
      if (!this.formId || !this.redirect) return;
      this.onKlaviyo = this.onKlaviyo.bind(this);
      window.addEventListener('klaviyoForms', this.onKlaviyo);
    }

    disconnectedCallback() {
      if (this.onKlaviyo) window.removeEventListener('klaviyoForms', this.onKlaviyo);
      if (this.observer) this.observer.disconnect();
    }

    watchMultiline() {
      this.observer = new MutationObserver(() => this.enhance());
      this.observer.observe(this, { childList: true, subtree: true });
      this.enhance();
    }

    enhance() {
      const prefix = (this.dataset.multiline || '').trim();
      if (!prefix) return;
      const input = this.querySelector(`input[type="text"][id^="${CSS.escape(prefix)}"]:not(.consult-form__mirrored)`);
      if (!input) return;
      // Klaviyo (React) can re-render the field; keep one textarea and point it at the current input.
      let area = this.querySelector('.consult-form__textarea');
      if (!area) {
        area = document.createElement('textarea');
        area.className = 'consult-form__textarea';
        area.rows = Number(getComputedStyle(this).getPropertyValue('--consult-rows')) || 3;
        area.addEventListener('input', () => this.sync(area.value));
      }
      area.id = `${input.id}-area`;
      area.placeholder = input.placeholder || '';
      const label = this.querySelector(`label[for="${CSS.escape(input.id)}"]`);
      if (label) {
        if (!label.id) label.id = `${input.id}-label`;
        area.setAttribute('aria-labelledby', label.id);
      } else if (input.getAttribute('aria-label')) {
        area.setAttribute('aria-label', input.getAttribute('aria-label'));
      }
      if (input.value && !area.value) area.value = input.value;
      this.target = input;
      input.classList.add('consult-form__mirrored');
      input.tabIndex = -1;
      input.setAttribute('aria-hidden', 'true');
      if (input.nextElementSibling !== area) input.after(area);
    }

    sync(value) {
      const input = this.target;
      if (!input || !input.isConnected) return;
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(input, value.replace(/\s*\n\s*/g, ' / '));
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    onKlaviyo(event) {
      const detail = event.detail || {};
      if (detail.type !== 'submit' || detail.formId !== this.formId) return;
      if (window.Shopify && window.Shopify.designMode) return;
      window.location.assign(this.redirect);
    }
  }

  customElements.define('adiy-consultation-form', AdiyConsultationForm);
}
