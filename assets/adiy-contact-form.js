/*
  adiy-contact-form.js — <adiy-contact-form> custom element for sections/contact-form.liquid (#12).
  Job: client-side required-field check before the Shopify contact form posts (CoEmpty state).
  Empty or invalid [data-required] fields get aria-invalid + the error outline; the message box
  (role="alert") shows the section's error text followed by one line per failing field
  ("Email: enter a valid email address", a11y-audit-2 #1, WCAG 3.3.1/3.3.3) and receives focus.
  Each line has an id and the field's aria-describedby points at its own line. Lines are built
  with textContent (no HTML from labels). Without JS the native `required` attributes still apply.
  No animation, so nothing to change for reduced motion.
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
        missing.forEach((field) => {
          const line = document.createElement('span');
          line.className = 'contact-form__error-detail';
          line.id = `${field.id}-error`;
          line.textContent = `${this.labelFor(field)}: ${this.reasonFor(field)}`;
          box.appendChild(line);
        });
        fields.forEach((field) => this.mark(field, missing.includes(field)));
        box.hidden = false;
        box.focus();
      } else {
        missing[0].focus();
      }
    }

    labelFor(field) {
      const label = field.labels && field.labels[0];
      const text = label ? label.textContent : field.name;
      return text.replace('*', '').trim();
    }

    reasonFor(field) {
      if (field.type === 'email' && field.value.trim()) {
        return this.dataset.errorInvalidEmail || 'enter a valid email address (name@example.com)';
      }
      return this.dataset.errorRequired || 'this field is required';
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
        const own = field.id && this.form.querySelector(`[id="${field.id}-error"]`);
        if (own) field.setAttribute('aria-describedby', own.id);
        else if (box && box.id) field.setAttribute('aria-describedby', box.id);
      } else {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      }
    }
  }

  customElements.define('adiy-contact-form', AdiyContactForm);
}
