/*
  adiy-contact-form.js — <adiy-contact-form> custom element for sections/contact-form.liquid (#12).
  Job: client-side required-field check before the Shopify contact form posts (CoEmpty state).
  Empty or invalid [data-required] fields get aria-invalid + the error outline; the message box
  (role="alert") shows the section's error text and receives focus. Without JS the native
  `required` attributes still apply. No animation, so nothing to change for reduced motion.
*/
if (!customElements.get('adiy-contact-form')) {
  class AdiyContactForm extends HTMLElement {
    connectedCallback() {
      this.form = this.querySelector('form');
      if (!this.form) return;
      this.form.noValidate = true;
      this.message = this.form.querySelector('[data-client-error]');
      this.onSubmit = this.onSubmit.bind(this);
      this.onInput = this.onInput.bind(this);
      this.form.addEventListener('submit', this.onSubmit);
      this.form.addEventListener('input', this.onInput);
    }

    disconnectedCallback() {
      if (!this.form) return;
      this.form.removeEventListener('submit', this.onSubmit);
      this.form.removeEventListener('input', this.onInput);
    }

    isMissing(field) {
      if (!field.value.trim()) return true;
      return field.type === 'email' && field.validity && field.validity.typeMismatch;
    }

    onSubmit(event) {
      const fields = Array.from(this.form.querySelectorAll('[data-required]'));
      const missing = fields.filter((field) => this.isMissing(field));
      fields.forEach((field) => this.mark(field, missing.includes(field)));
      if (!missing.length) return;

      event.preventDefault();
      const box = this.message || this.form.querySelector('.contact-form__message--error');
      if (box) {
        box.textContent = this.dataset.errorText || '';
        box.hidden = false;
        box.focus();
      } else {
        missing[0].focus();
      }
    }

    onInput(event) {
      const field = event.target;
      if (field.hasAttribute('data-required') && field.getAttribute('aria-invalid') === 'true' && !this.isMissing(field)) {
        this.mark(field, false);
      }
    }

    mark(field, invalid) {
      const box = this.message || this.form.querySelector('.contact-form__message--error');
      if (invalid) {
        field.setAttribute('aria-invalid', 'true');
        if (box && box.id) field.setAttribute('aria-describedby', box.id);
      } else {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      }
    }
  }

  customElements.define('adiy-contact-form', AdiyContactForm);
}
