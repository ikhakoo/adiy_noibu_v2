/*
  adiy-contact-form.js — <adiy-contact-form> custom element for sections/contact-form.liquid (#12).
  Job: an accessible error summary on top of the browser's own validation (CoEmpty state).
  The form is NOT set to novalidate: as on a-diy.com the browser checks the `required` / type="email" fields,
  shows its own message on the first invalid field and blocks the post. This element only listens to the
  `invalid` events that check fires and, once per submit attempt:
  - marks each invalid field with aria-invalid and points its aria-describedby at its own line;
  - fills the message box (role="alert") with the section's error text and one line per field
    ("Email: <the browser's own, localised validation message>", a11y-audit-2 #1, WCAG 3.3.1/3.3.3).
  Focus stays where the browser puts it (the first invalid field). Lines are built with textContent.
  A required text field that holds only spaces is emptied when a submit button is activated (mouse, keyboard or
  Enter in a field, which clicks the default button), just before the browser's check, so `required` rejects it
  with the browser's own message (the old trim() rule) and nothing else is changed.
  After a server-side error the server's box (also [data-client-error]) is reused for the next client summary.
  A field is unmarked as soon as it becomes valid; a valid submit clears the box. Without JS the native
  `required` attributes work the same. No animation, so nothing to change for reduced motion.
*/
if (!customElements.get('adiy-contact-form')) {
  class AdiyContactForm extends HTMLElement {
    connectedCallback() {
      this.form = this.querySelector('form');
      if (!this.form) return;
      this.message = this.form.querySelector('[data-client-error]');
      this.invalidFields = [];
      this.onInvalid = this.onInvalid.bind(this);
      this.onInput = this.onInput.bind(this);
      this.onSubmit = this.onSubmit.bind(this);
      this.onSubmitClick = this.onSubmitClick.bind(this);
      // runs before the browser's constraint check (which happens after the button's click)
      this.form.addEventListener('click', this.onSubmitClick, true);
      // `invalid` does not bubble: listen in the capture phase
      this.form.addEventListener('invalid', this.onInvalid, true);
      this.form.addEventListener('input', this.onInput);
      this.form.addEventListener('submit', this.onSubmit);
    }

    disconnectedCallback() {
      if (!this.form) return;
      this.form.removeEventListener('invalid', this.onInvalid, true);
      this.form.removeEventListener('input', this.onInput);
      this.form.removeEventListener('submit', this.onSubmit);
      this.form.removeEventListener('click', this.onSubmitClick, true);
    }

    /* Whitespace-only required text fields become empty, so native `required` catches them. */
    onSubmitClick(event) {
      const button = event.target.closest && event.target.closest('button, input[type="submit"]');
      if (!button || button.type !== 'submit' || button.form !== this.form) return;
      Array.from(this.form.elements).forEach((field) => {
        if (!field.required || !field.willValidate) return;
        if (field.tagName !== 'TEXTAREA' && field.type !== 'text') return;
        if (field.value !== '' && field.value.trim() === '') field.value = '';
      });
    }

    onInvalid(event) {
      // one submit attempt fires one `invalid` per failing field in the same task: collect, then render once
      this.invalidFields.push(event.target);
      if (this.renderQueued) return;
      this.renderQueued = true;
      setTimeout(() => {
        this.renderQueued = false;
        const fields = this.invalidFields;
        this.invalidFields = [];
        this.render(fields);
      }, 0);
    }

    render(missing) {
      const box = this.message;
      Array.from(this.form.elements).forEach((field) => {
        if (field.willValidate) this.mark(field, false);
      });
      if (!box) {
        missing.forEach((field) => this.mark(field, true));
        return;
      }
      box.textContent = this.dataset.errorText || '';
      missing.forEach((field) => {
        const line = document.createElement('span');
        line.className = 'contact-form__error-detail';
        line.id = `${field.id}-error`;
        line.textContent = `${this.labelFor(field)}: ${field.validationMessage}`;
        box.appendChild(line);
        this.mark(field, true);
      });
      box.hidden = missing.length === 0;
    }

    onSubmit() {
      // only reached when the browser found every field valid
      if (this.message && this.message.hasAttribute('data-client-error')) this.message.hidden = true;
      Array.from(this.form.elements).forEach((field) => {
        if (field.willValidate) this.mark(field, false);
      });
    }

    labelFor(field) {
      const label = field.labels && field.labels[0];
      const text = label ? label.textContent : field.name;
      return text.replace('*', '').trim();
    }

    onInput(event) {
      const field = event.target;
      if (field.getAttribute('aria-invalid') === 'true' && field.validity && field.validity.valid) {
        this.mark(field, false);
        const line = field.id && this.form.querySelector(`[id="${field.id}-error"]`);
        if (line) line.remove();
        if (this.message && !this.message.querySelector('.contact-form__error-detail')) this.message.hidden = true;
      }
    }

    mark(field, invalid) {
      if (invalid) {
        field.setAttribute('aria-invalid', 'true');
        const own = field.id && this.form.querySelector(`[id="${field.id}-error"]`);
        if (own) field.setAttribute('aria-describedby', own.id);
        else if (this.message && this.message.id) field.setAttribute('aria-describedby', this.message.id);
      } else if (field.getAttribute('aria-invalid') === 'true') {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      }
    }
  }

  customElements.define('adiy-contact-form', AdiyContactForm);
}
