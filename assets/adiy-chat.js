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

  const openChat = (trigger) => {
    closePhoneMenu();
    if (openGorgias()) return;

    const event = new CustomEvent('adiy:chat-open', { cancelable: true, detail: { trigger } });
    // A listener that opens another chat app calls event.preventDefault().
    if (!document.dispatchEvent(event)) return;

    const url = fallbackUrl(trigger);
    if (url) window.location.href = url;
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest(SELECTOR);
    if (!trigger) return;
    event.preventDefault();
    openChat(trigger);
  });

  // Keyboard: links fire click on Enter; non-button elements with data-chat need Space/Enter too.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const trigger = event.target.closest('[data-chat]');
    if (!trigger || trigger.matches('a, button')) return;
    event.preventDefault();
    openChat(trigger);
  });
})();
