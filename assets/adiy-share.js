/*
  adiy-share.js — <adiy-share> custom element: native share sheet where available, otherwise copies the URL.
  Used by: sections/main-article.liquid (Share button). No dependencies.
  Fallback when the clipboard is blocked: the link is shown as text in the status line so it can be copied by hand
  (no modal prompt).
*/
if (!customElements.get('adiy-share')) {
  class AdiyShare extends HTMLElement {
    connectedCallback() {
      // Editor re-renders and DOM moves call this again: bind the click once only
      if (this.bound) return;
      this.button = this.querySelector('button');
      this.status = this.querySelector('[role="status"]');
      if (!this.button) return;
      this.bound = true;
      this.button.addEventListener('click', () => this.share());
    }

    async share() {
      const url = this.dataset.url || window.location.href;
      const title = this.dataset.title || document.title;
      if (navigator.share) {
        try {
          await navigator.share({ title, url });
        } catch (error) {
          /* dismissed by the user: nothing to do */
        }
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
        this.announce(this.dataset.copiedLabel || '');
      } catch (error) {
        this.announce(url, true);
      }
    }

    announce(text, keep = false) {
      if (!this.status) return;
      this.status.textContent = text;
      clearTimeout(this.timer);
      if (keep) return;
      this.timer = setTimeout(() => {
        this.status.textContent = '';
      }, 1800);
    }
  }
  customElements.define('adiy-share', AdiyShare);
}
