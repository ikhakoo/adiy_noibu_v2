/*
  adiy-editor.js — theme editor only: makes the interactive components follow the editor sidebar.
  Loaded by snippets/layout-scripts only when request.design_mode is true, and returns at once unless
  window.Shopify.designMode is set, so the storefront never loads or runs it.

  Shopify fires shopify:block:select / block:deselect on the block element and shopify:section:select /
  section:deselect / section:load / section:unload on the section element; all bubble to document, where this
  file listens once. Block events run every rule whose `host` is an ancestor of the block (outer rules first,
  so a tab switches before the accordion inside it opens). Each rule only calls the component's own methods:
  - adiy-tabs (faq-tabs)            select: switch to the tab / panel that holds the block.
  - size-grid filter tab blocks     select: apply that filter (setFilter).
  - adiy-accordion (faq-accordion)  select: open the item; deselect: close it again if it was closed before.
  - details (main-product tabs)     select: open; deselect: close again if it was closed before. Not in header-drawer.
  - adiy-carousel (product-cards, video-carousel)  select: scroll the track (only the track) to centre the slide.
  - adiy-rotator (logo-bar)         select: pause autoplay and show the logo; deselect: restore the pause state.
  - icon-strip marquee              select: pause (class is-editor-paused); deselect: run again.
  - adiy-gallery (photo-gallery)    select: reveal the hidden "load more" groups up to the block's group.
  - adiy-mega-menu (header mega_card)  select: open the panel; deselect: close it.
  Section events:
  - cart-drawer section             select: open the drawer; deselect / unload: close it.
  - section:load                    re-attaches what other sections bind once: the drawer's header cart icon
                                    (a reloaded header) and the sticky header's announcement-bar observer.
  Custom elements re-initialise themselves on section:load (connectedCallback) and clean up in disconnectedCallback.
*/
(() => {
  if (window.adiyEditor || !(window.Shopify && window.Shopify.designMode)) return;
  window.adiyEditor = true;

  // Per-block memory of what a select changed, so deselect only undoes that.
  const state = new WeakMap();

  const blockRules = [
    {
      host: 'adiy-tabs',
      select(host, block) {
        if (!host.tabs) return;
        let index = host.tabs.indexOf(block.closest('[role="tab"]'));
        if (index < 0) index = host.panels.findIndex((panel) => panel && panel.contains(block));
        if (index >= 0 && host.tabs[index].getAttribute('aria-selected') !== 'true') host.select(index, false);
      },
    },
    {
      host: 'size-grid',
      select(host, block) {
        const tab = block.closest('[data-filter]');
        if (tab && host.tabs && host.tabs.includes(tab)) host.setFilter(tab);
      },
    },
    {
      host: 'adiy-accordion',
      select(host, block) {
        const item = block.closest('[data-acc-item]');
        if (!item || item.hidden || item.closest('adiy-accordion') !== host || item.classList.contains('is-open')) return;
        if (host.exclusive) host.items().forEach((other) => other !== item && host.close(other, false));
        host.open(item, false);
        state.set(block, { item });
      },
      deselect(host, block) {
        const saved = state.get(block);
        if (saved) host.close(saved.item, false);
      },
    },
    {
      host: 'details',
      select(host, block) {
        if (host.open || host.closest('header-drawer')) return;
        host.open = true;
        state.set(block, { details: host });
      },
      deselect(host, block) {
        const saved = state.get(block);
        if (saved) saved.details.open = false;
      },
    },
    {
      host: 'adiy-carousel',
      select(host, block) {
        const track = host.track;
        if (!track) return;
        let slide = block;
        while (slide.parentElement && slide.parentElement !== track) slide = slide.parentElement;
        if (slide.parentElement !== track) return;
        const trackBox = track.getBoundingClientRect();
        const slideBox = slide.getBoundingClientRect();
        const left = track.scrollLeft + (slideBox.left - trackBox.left) - (trackBox.width - slideBox.width) / 2;
        track.scrollTo({ left: Math.max(0, left), behavior: host.behavior() });
      },
    },
    {
      host: 'adiy-rotator',
      select(host, block) {
        if (!host.items) return;
        state.set(block, { paused: host.paused });
        host.paused = true;
        host.stop();
        const index = host.items.indexOf(block.closest('[data-item]'));
        if (index >= 0) host.activate(index, false);
      },
      deselect(host, block) {
        const saved = state.get(block);
        if (!saved) return;
        host.paused = saved.paused;
        host.start();
      },
    },
    {
      host: '.icon-strip',
      select(host) {
        host.classList.add('is-editor-paused');
      },
      deselect(host) {
        host.classList.remove('is-editor-paused');
      },
    },
    {
      host: 'adiy-gallery',
      select(host, block) {
        const group = block.closest('[data-group]');
        if (!group || !group.hidden || !host.groups) return;
        host.groups.slice(0, host.groups.indexOf(group) + 1).forEach((g) => (g.hidden = false));
        host.syncButtons();
      },
    },
    {
      host: 'adiy-mega-menu',
      select(host, block) {
        if (!block.closest('.adiy-mega__panel')) return;
        host.open();
        state.set(block, { menu: host });
      },
      deselect(host, block) {
        if (state.get(block)) host.close();
      },
    },
  ];

  const ancestors = (el, selector) => {
    const found = [];
    for (let node = el && el.closest(selector); node; node = node.parentElement && node.parentElement.closest(selector)) {
      found.unshift(node);
    }
    return found;
  };

  const runBlock = (event, action) => {
    const block = event.target;
    if (!(block instanceof Element)) return;
    blockRules.forEach((rule) => {
      if (!rule[action]) return;
      ancestors(block, rule.host).forEach((host) => {
        try {
          rule[action](host, block, event);
        } catch (error) {
          console.warn(`adiy-editor: ${rule.host} ${action}`, error);
        }
      });
    });
    if (action === 'deselect') state.delete(block);
  };

  const cartDrawerIn = (section) => (section instanceof Element ? section.querySelector('cart-drawer') : null);

  document.addEventListener('shopify:block:select', (event) => runBlock(event, 'select'));
  document.addEventListener('shopify:block:deselect', (event) => runBlock(event, 'deselect'));

  document.addEventListener('shopify:section:select', (event) => {
    const drawer = cartDrawerIn(event.target);
    if (drawer && typeof drawer.open === 'function') drawer.open();
  });

  const closeDrawer = (event) => {
    const drawer = cartDrawerIn(event.target);
    if (drawer && typeof drawer.close === 'function' && drawer.classList.contains('active')) drawer.close();
  };
  document.addEventListener('shopify:section:deselect', closeDrawer);
  document.addEventListener('shopify:section:unload', closeDrawer);

  document.addEventListener('shopify:section:load', (event) => {
    const section = event.target;
    if (!(section instanceof Element)) return;
    // A reloaded header has a new #cart-icon-bubble: give it the drawer's click/keyboard handlers again.
    const drawer = document.querySelector('cart-drawer');
    if (drawer && !section.contains(drawer) && section.querySelector('#cart-icon-bubble')) {
      drawer.setHeaderCartIconAccessibility?.();
    }
    // A reloaded announcement bar is a new element: the sticky header measures the new one.
    document.querySelectorAll('adiy-sticky-header').forEach((header) => header.observeAnnouncement?.());
  });
})();
