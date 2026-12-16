/*
  bulk-add.js: Dawn bulk quick-order base classes, moved out of assets/global.js (perf-3 #8) so the 69 storefront pages
  that never render a bulk list do not download and compile them. Code unchanged, except that both classes are
  defined once (guarded) on window so the file can be printed by more than one section.
    BulkAdd      base class of <quick-add-bulk> (assets/quick-add-bulk.js) and <quick-order-list> (assets/quick-order-list.js)
    <bulk-modal> fills the bulk quick-add modal on collection cards (snippets/card-product, quick_add = bulk)
  Loaded by: sections/main-collection-product-grid (quick_add = bulk), quick-order-list, bulk-quick-order-list (defer,
  before quick-add-bulk.js / quick-order-list.js). Needs global.js helpers (debounce, fetchConfig, publish...).
*/
if (!window.BulkModal) {
  window.BulkModal = class BulkModal extends HTMLElement {
    constructor() {
      super();
    }

    connectedCallback() {
      const handleIntersection = (entries, observer) => {
        if (!entries[0].isIntersecting) return;
        observer.unobserve(this);
        if (this.innerHTML.trim() === '') {
          const productUrl = this.dataset.url.split('?')[0];
          fetch(`${productUrl}?section_id=bulk-quick-order-list`)
            .then((response) => response.text())
            .then((responseText) => {
              const html = new DOMParser().parseFromString(responseText, 'text/html');
              const sourceQty = html.querySelector('.quick-order-list-container').parentNode;
              this.innerHTML = sourceQty.innerHTML;
            })
            .catch((e) => {
              console.error(e);
            });
        }
      };

      new IntersectionObserver(handleIntersection.bind(this)).observe(
        document.querySelector(`#QuickBulk-${this.dataset.productId}-${this.dataset.sectionId}`)
      );
    }
  };

  customElements.define('bulk-modal', window.BulkModal);
}

if (!window.BulkAdd) {
  window.BulkAdd = class BulkAdd extends HTMLElement {
    static ASYNC_REQUEST_DELAY = 250;
    static pendingCartUpdate = Promise.resolve();

    constructor() {
      super();
      this.queue = [];
      this.setRequestStarted(false);
      this.ids = [];
    }

    startQueue(id, quantity) {
      this.queue.push({ id, quantity });

      const interval = setInterval(() => {
        if (this.queue.length > 0) {
          if (!this.requestStarted) {
            this.sendRequest(this.queue);
          }
        } else {
          clearInterval(interval);
        }
      }, BulkAdd.ASYNC_REQUEST_DELAY);
    }

    sendRequest(queue) {
      this.setRequestStarted(true);
      const items = {};

      queue.forEach((queueItem) => {
        items[parseInt(queueItem.id)] = queueItem.quantity;
      });
      this.queue = this.queue.filter((queueElement) => !queue.includes(queueElement));

      return this.updateMultipleQty(items);
    }

    setRequestStarted(requestStarted) {
      this._requestStarted = requestStarted;
    }

    get requestStarted() {
      return this._requestStarted;
    }

    /**
     * Convert variant totals to line-key changes without counting discount-split units twice.
     * Bulk controls show one total across all variant lines, including selling plans and properties.
     * Preserve cart order: add increases to the first line and take decreases from lines in order.
     * @param {Object<string, number>} items Requested totals keyed by variant ID.
     * @param {Array<object>} cartItems The current AJAX cart lines.
     * @returns {Object<string, number>} Quantities keyed by line key, or variant ID for new items.
     */
    buildCartUpdates(items, cartItems) {
      const updates = {};
      for (const [variantId, quantity] of Object.entries(items)) {
        const lines = cartItems.filter((item) => String(item.variant_id) === variantId);
        if (!lines.length) {
          if (quantity > 0) updates[variantId] = quantity;
          continue;
        }

        const currentQuantity = lines.reduce((total, line) => total + line.quantity, 0);
        const delta = quantity - currentQuantity;
        if (delta > 0) {
          updates[lines[0].key] = lines[0].quantity + delta;
          continue;
        }

        let remaining = -delta;
        for (const line of lines) {
          if (remaining <= 0) break;
          const removed = Math.min(line.quantity, remaining);
          updates[line.key] = line.quantity - removed;
          remaining -= removed;
        }
      }
      return updates;
    }

    /**
     * Serialize bulk mutations across components and read fresh line keys before each write.
     * A queued edit can outlive its rendered row, and discounts can change line keys between writes.
     * @param {Object<string, number>} items Requested totals keyed by variant ID.
     * @param {string[]} sections Bundled section IDs to render with the cart mutation.
     * @param {string} sectionsUrl Page context for bundled section rendering.
     * @param {{removeProductId?: string}} [options] Remove this product's current lines instead of explicit targets.
     * @returns {Promise<object>} The updated AJAX cart.
     */
    updateCart(items, sections, sectionsUrl, { removeProductId } = {}) {
      const update = BulkAdd.pendingCartUpdate.then(async () => {
        const cartResponse = await fetch(`${routes.cart_url}.js`, { cache: 'no-store' });
        if (!cartResponse.ok) throw new Error(window.cartStrings.error);
        const cart = await cartResponse.json();
        const targets = removeProductId
          ? Object.fromEntries(
              cart.items
                .filter((item) => String(item.product_id) === String(removeProductId))
                .map((item) => [item.variant_id, 0])
            )
          : items;
        const updates = this.buildCartUpdates(targets, cart.items);
        const linesUpdate = this.startCartLinesUpdate(updates, cart.items);

        try {
          const response = await fetch(routes.cart_update_url, {
            ...fetchConfig(),
            body: JSON.stringify({ updates, sections, sections_url: sectionsUrl }),
          });
          const parsedState = await response.json();
          if (parsedState.errors || !response.ok) {
            throw Object.assign(new Error(parsedState.errors || window.cartStrings.error), { code: 'INVALID' });
          }
          linesUpdate?.resolve(parsedState);
          return parsedState;
        } catch (error) {
          linesUpdate?.reject(error);
          throw error;
        }
      });

      BulkAdd.pendingCartUpdate = update.catch(() => undefined);
      return update;
    }

    /**
     * Publish changes from the same cart snapshot used to build the mutation.
     * Keys absent from the snapshot are variant IDs for additions, not existing line keys.
     * @param {Object<string, number>} updates Line-key quantities, or variant-ID quantities for new items, from buildCartUpdates().
     * @param {Array<object>} cartItems The cart snapshot used to build updates.
     * @returns {object|undefined} Deferred event completion handlers when Standard Events are available.
     */
    startCartLinesUpdate(updates, cartItems) {
      const { CartLinesUpdateEvent } = window.StandardEvents || {};
      if (!CartLinesUpdateEvent) return;

      const linesByAction = Object.entries(updates).reduce((groups, [id, quantity]) => {
        const nextQuantity = parseInt(quantity, 10);
        const cartLine = cartItems.find((item) => item.key === id);
        const currentQuantity = cartLine?.quantity || 0;

        if (Number.isNaN(nextQuantity) || currentQuantity === nextQuantity) return groups;

        const action = currentQuantity === 0 ? 'add' : nextQuantity === 0 ? 'remove' : 'update';
        let line;
        if (action === 'add') {
          line = { merchandiseId: id, quantity: nextQuantity };
        } else {
          line = { id, quantity: nextQuantity };
        }

        if (!groups[action]) groups[action] = [];
        groups[action].push(line);
        return groups;
      }, {});

      const deferreds = Object.entries(linesByAction).map(([action, lines]) => {
        const deferred = CartLinesUpdateEvent.createPromise();
        this.dispatchEvent(
          new CartLinesUpdateEvent({
            action,
            context: 'product',
            lines,
            promise: deferred.promise,
          })
        );
        return deferred;
      });

      return {
        resolve: (parsedState) => {
          const payload = { cart: CartLinesUpdateEvent.createCartFromAjaxResponse(parsedState) };
          deferreds.forEach((deferred) => deferred.resolve(payload));
        },
        reject: (error) => {
          deferreds.forEach((deferred) => deferred.reject(error));
        },
      };
    }

    dispatchCartErrorEvent(message, code) {
      const { CartErrorEvent } = window.StandardEvents || {};
      if (!CartErrorEvent) return;

      this.dispatchEvent(new CartErrorEvent({ error: message, code }));
    }

    resetQuantityInput(id) {
      const input = this.querySelector(`#Quantity-${id}`);
      input.value = input.getAttribute('value');
      this.isEnterPressed = false;
    }

    setValidity(event, index, message) {
      event.target.setCustomValidity(message);
      event.target.reportValidity();
      this.resetQuantityInput(index);
      event.target.select();
    }

    validateQuantity(event) {
      const inputValue = parseInt(event.target.value);
      const index = event.target.dataset.index;

      if (inputValue < event.target.dataset.min) {
        this.setValidity(event, index, window.quickOrderListStrings.min_error.replace('[min]', event.target.dataset.min));
      } else if (inputValue > parseInt(event.target.max)) {
        this.setValidity(event, index, window.quickOrderListStrings.max_error.replace('[max]', event.target.max));
      } else if (inputValue % parseInt(event.target.step) != 0) {
        this.setValidity(event, index, window.quickOrderListStrings.step_error.replace('[step]', event.target.step));
      } else {
        event.target.setCustomValidity('');
        event.target.reportValidity();
        event.target.setAttribute('value', inputValue);
        this.startQueue(index, inputValue);
      }
    }

    getSectionInnerHTML(html, selector) {
      return new DOMParser().parseFromString(html, 'text/html').querySelector(selector).innerHTML;
    }
  };

  if (!customElements.get('bulk-add')) {
    customElements.define('bulk-add', window.BulkAdd);
  }
}
