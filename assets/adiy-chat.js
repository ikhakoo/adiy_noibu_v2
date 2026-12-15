/*
  adiy-chat.js — every chat trigger opens the chat app (Gorgias). Spec: specs/interactions.md I-05, I-02.
  Triggers (event delegation, so section reloads in the editor need nothing): a[href="#chat"], [data-chat].
  Used by: announcement-bar ("Message Us"), header (drawer button + floating pill), cta-banner / button snippet
  links to #chat, and any section whose button link is "#chat".
  Order: Gorgias (window.GorgiasChat: open(), or init().then(open)) → generic event "adiy:chat-open" for other
  providers → fallback, so every chat button works even when the floating pill is off and Gorgias isn't loaded:
  data-chat-fallback on the trigger → global "Chat fallback link" (window.adiySettings.chat.fallback, theme
  settings › Contact and chat) → the first [data-chat-fallback] on the page (header pill setting) → tel: phone →
  mailto: email → the contact page (window.adiySettings, printed by snippets/layout-scripts).
  Also closes the phone menu drawer before opening the chat. Loaded by several sections; runs once.
  Provider: window.adiySettings.chat.provider (theme settings › Contact and chat › Chat provider). "none" skips
  Gorgias and the event and goes straight to the fallback.
  Early clicks: when the Gorgias embed has not defined window.GorgiasChat yet (slow network), the click waits up to
  3 s (polling + the "gorgias-widget-loaded" event) before using the fallback.
  Deep link (live parity, assets/shahzaib.js on the live theme): on page load and on hashchange, when location.hash
  is "#chat", the chat opens (polls up to 10 s for Gorgias; never navigates away). Used by email/SMS/ad links such as
  /products/x#chat.
  Event targets go through closestFrom() (live fix for Noibu #441 / #506 "e.target.closest is not a function").
*/
(() => {
  if (window.adiyChatReady) return;
  window.adiyChatReady = true;

  const SELECTOR = 'a[href="#chat"], [data-chat]';

  const closePhoneMenu = () => {
    const openDrawerSummary = document.querySelector('header-drawer details[open] > summary');
    if (openDrawerSummary) openDrawerSummary.click();
  };

  const fallbackUrl = (trigger) => {
    const settings = window.adiySettings || {};
    const chat = settings.chat || {};
    const tel = settings.phone && settings.phone.tel;
    return (
      trigger.dataset.chatFallback ||
      chat.fallback ||
      document.querySelector('[data-chat-fallback]')?.dataset.chatFallback ||
      (tel ? `tel:${tel}` : '') ||
      (chat.email ? `mailto:${chat.email}` : '') ||
      chat.contactUrl ||
      ''
    );
  };

  // Live fix (Noibu #441 / #506): event.target can be a non-Element (document, text node), which has no closest().
  const closestFrom = (target, selector) => {
    if (!target || typeof target.closest !== 'function') return null;
    return target.closest(selector);
  };

  const provider = () => String(((window.adiySettings || {}).chat || {}).provider || 'gorgias').toLowerCase();

  const openGorgias = () => {
    const gorgias = window.GorgiasChat;
    if (!gorgias) return false;
    if (typeof gorgias.open === 'function') {
      gorgias.open();
      return true;
    }
    if (typeof gorgias.init === 'function') {
      gorgias.init().then(() => gorgias.open && gorgias.open());
      return true;
    }
    return false;
  };

  // Resolves true once Gorgias can open (window.GorgiasChat defined), false after `timeout` ms.
  const waitForGorgias = (timeout) =>
    new Promise((resolve) => {
      if (window.GorgiasChat) return resolve(true);
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        clearInterval(poll);
        clearTimeout(timer);
        window.removeEventListener('gorgias-widget-loaded', onLoaded);
        resolve(ok);
      };
      const onLoaded = () => finish(Boolean(window.GorgiasChat));
      const poll = setInterval(() => window.GorgiasChat && finish(true), 250);
      const timer = setTimeout(() => finish(Boolean(window.GorgiasChat)), timeout);
      window.addEventListener('gorgias-widget-loaded', onLoaded);
    });

  const goToFallback = (trigger) => {
    const url = fallbackUrl(trigger);
    if (url) window.location.href = url;
  };

  let waiting = false;

  const openChat = (trigger) => {
    closePhoneMenu();
    if (provider() === 'none') {
      goToFallback(trigger);
      return;
    }
    if (openGorgias()) return;

    const event = new CustomEvent('adiy:chat-open', { cancelable: true, detail: { trigger } });
    // A listener that opens another chat app calls event.preventDefault().
    if (!document.dispatchEvent(event)) return;

    // Gorgias may still be loading: give it a moment before leaving the page.
    if (waiting) return;
    waiting = true;
    waitForGorgias(3000).then((ready) => {
      waiting = false;
      if (!(ready && openGorgias())) goToFallback(trigger);
    });
  };

  // Deep link: /any/page#chat opens the chat on load and when the hash changes to #chat (as live shahzaib.js).
  const openFromHash = () => {
    if (window.location.hash !== '#chat' || provider() === 'none') return;
    waitForGorgias(10000).then((ready) => ready && openGorgias());
  };
  if (document.readyState === 'complete') openFromHash();
  else window.addEventListener('load', openFromHash);
  window.addEventListener('hashchange', openFromHash);

  document.addEventListener('click', (event) => {
    const trigger = closestFrom(event.target, SELECTOR);
    if (!trigger) return;
    event.preventDefault();
    openChat(trigger);
  });

  // Keyboard: links fire click on Enter; non-button elements with data-chat need Space/Enter too.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const trigger = closestFrom(event.target, '[data-chat]');
    if (!trigger || trigger.matches('a, button')) return;
    event.preventDefault();
    openChat(trigger);
  });
})();
