/*
  product-modal.js — Dawn <product-modal> (full-screen product media lightbox), loaded by sections/main-product.
  A-DIY perf: snippets/product-media-modal ships the slides inside <template data-modal-media>. show() clones
  them into the content div before ModalDialog.show() traps focus, so the focus trap, showActiveMedia() and
  deferred video / 3D media see the same DOM as before. product-info.js replaces the content (template
  included) after a variant change; the next open clones the new template.
*/
if (!customElements.get('product-modal')) {
  customElements.define(
    'product-modal',
    class ProductModal extends ModalDialog {
      constructor() {
        super();
      }

      hide() {
        super.hide();
      }

      show(opener) {
        this.renderMedia();
        super.show(opener);
        this.showActiveMedia();
      }

      renderMedia() {
        const container = this.querySelector('.product-media-modal__content');
        const template = container && container.querySelector(':scope > template[data-modal-media]');
        if (!template) return;
        container.replaceChildren(document.importNode(template.content, true));
      }

      showActiveMedia() {
        this.querySelectorAll(
          `[data-media-id]:not([data-media-id="${this.openedBy.getAttribute('data-media-id')}"])`
        ).forEach((element) => {
          element.classList.remove('active');
        });
        const activeMedia = this.querySelector(`[data-media-id="${this.openedBy.getAttribute('data-media-id')}"]`);
        const activeMediaTemplate = activeMedia.querySelector('template');
        const activeMediaContent = activeMediaTemplate ? activeMediaTemplate.content : null;
        activeMedia.classList.add('active');
        activeMedia.scrollIntoView();

        const container = this.querySelector('[role="document"]');
        container.scrollLeft = (activeMedia.width - container.clientWidth) / 2;

        if (
          activeMedia.nodeName == 'DEFERRED-MEDIA' &&
          activeMediaContent &&
          activeMediaContent.querySelector('.js-youtube')
        )
          activeMedia.loadContent();
      }
    }
  );
}
