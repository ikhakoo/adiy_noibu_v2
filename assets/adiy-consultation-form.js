/*
  adiy-consultation-form.js — <adiy-consultation-form> for sections/consultation-form.liquid (#43).
  Job: after Klaviyo reports a successful submit of this embed's form id, go to the thank-you page
  (data-redirect). Listens to Klaviyo's documented `klaviyoForms` window event (detail.type === 'submit').
  No animation; nothing to change for reduced motion.
*/
if (!customElements.get('adiy-consultation-form')) {
  class AdiyConsultationForm extends HTMLElement {
    connectedCallback() {
      this.formId = this.dataset.formId;
      this.redirect = this.dataset.redirect;
      if (!this.formId || !this.redirect) return;
      this.onKlaviyo = this.onKlaviyo.bind(this);
      window.addEventListener('klaviyoForms', this.onKlaviyo);
    }

    disconnectedCallback() {
      if (this.onKlaviyo) window.removeEventListener('klaviyoForms', this.onKlaviyo);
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
