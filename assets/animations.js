/*
  animations.js (Dawn, retuned for A-DIY — interactions I-67 "Section fade-in-and-rise").
  Loaded by snippets/layout-head when Theme settings > Layout > Reveal sections on scroll is on.
  Elements with .scroll-trigger.animate--slide-in / .animate--fade-in:
  - visible when set up: left alone (never animate);
  - below the viewport: hidden with --offscreen, then revealed once (--revealed) when they enter
    (rootMargin 0 0 -50px 0). Timing comes from base.css / tokens (600ms cubic-bezier(0,0,.3,1), 20px).
  - No stagger. Skipped entirely under prefers-reduced-motion or without IntersectionObserver.
  - Theme editor: everything is shown (design mode).
  - Keyboard focus entering a hidden or mid-reveal section shows it at once (focusin handler).
  Also keeps Dawn's scroll zoom (.animate--zoom-in) used by kept Dawn sections.
*/
const SCROLL_ANIMATION_TRIGGER_CLASSNAME = 'scroll-trigger';
const SCROLL_ANIMATION_OFFSCREEN_CLASSNAME = 'scroll-trigger--offscreen';
const SCROLL_ANIMATION_REVEALED_CLASSNAME = 'scroll-trigger--revealed';
const SCROLL_ZOOM_IN_TRIGGER_CLASSNAME = 'animate--zoom-in';
const SCROLL_ANIMATION_CANCEL_CLASSNAME = 'scroll-trigger--cancel';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function onIntersection(entries, observer) {
  entries.forEach((entry) => {
    const element = entry.target;
    const firstCheck = !element.dataset.revealChecked;
    element.dataset.revealChecked = 'true';

    if (entry.isIntersecting) {
      if (element.classList.contains(SCROLL_ANIMATION_OFFSCREEN_CLASSNAME)) {
        element.classList.remove(SCROLL_ANIMATION_OFFSCREEN_CLASSNAME);
        element.classList.add(SCROLL_ANIMATION_REVEALED_CLASSNAME);
      }
      observer.unobserve(element);
      return;
    }

    // Only hide elements that start below the viewport; anything above it (already scrolled past) stays visible.
    if (firstCheck && entry.boundingClientRect.top > 0) {
      element.classList.add(SCROLL_ANIMATION_OFFSCREEN_CLASSNAME);
    } else if (firstCheck) {
      observer.unobserve(element);
    }
  });
}

/*
  A-DIY sections (I-67): every section in <main> fades in and rises as a whole. The Shopify section wrapper gets
  .scroll-trigger.animate--slide-in here, so no section file or schema has to carry it. Kept Dawn sections that
  already mark their own inner elements are left as they are. Not in the theme editor (everything shows there).
*/
function tagRevealSections() {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
  document.querySelectorAll('#MainContent > .shopify-section').forEach((section) => {
    if (section.classList.contains(SCROLL_ANIMATION_TRIGGER_CLASSNAME)) return;
    if (section.querySelector(`.${SCROLL_ANIMATION_TRIGGER_CLASSNAME}`)) return;
    if (!section.offsetHeight || getComputedStyle(section).position === 'fixed') return;
    section.classList.add(SCROLL_ANIMATION_TRIGGER_CLASSNAME, 'animate--slide-in');
    section.dataset.revealSection = '';
  });
}

// Once a section has risen, drop the reveal state: the animation keeps a transform (fill: forwards), which would
// make the section a containing block for fixed descendants (modals, sticky bars) and a stacking context.
document.addEventListener('animationend', (event) => {
  const element = event.target;
  if (!element.classList?.contains(SCROLL_ANIMATION_REVEALED_CLASSNAME) || !('revealSection' in element.dataset)) return;
  element.classList.remove(SCROLL_ANIMATION_REVEALED_CLASSNAME, SCROLL_ANIMATION_TRIGGER_CLASSNAME, 'animate--slide-in');
});

// Keyboard focus never lands on a hidden or half-faded section (a11y-audit-2 #3, WCAG 2.4.7): when focus enters a
// section that is still offscreen or mid-reveal, show it at once with no animation.
document.addEventListener('focusin', (event) => {
  const element = event.target.closest?.(`.${SCROLL_ANIMATION_OFFSCREEN_CLASSNAME}, .${SCROLL_ANIMATION_REVEALED_CLASSNAME}`);
  if (!element) return;
  element.classList.remove(SCROLL_ANIMATION_OFFSCREEN_CLASSNAME, SCROLL_ANIMATION_REVEALED_CLASSNAME);
  if ('revealSection' in element.dataset) {
    element.classList.remove(SCROLL_ANIMATION_TRIGGER_CLASSNAME, 'animate--slide-in');
  } else {
    element.classList.add(SCROLL_ANIMATION_CANCEL_CLASSNAME);
  }
});

function initializeScrollAnimationTrigger(rootEl = document, isDesignModeEvent = false) {
  if (rootEl === document && !isDesignModeEvent && !window.Shopify?.designMode) tagRevealSections();
  const animationTriggerElements = Array.from(rootEl.getElementsByClassName(SCROLL_ANIMATION_TRIGGER_CLASSNAME));
  if (animationTriggerElements.length === 0) return;

  if (isDesignModeEvent || window.Shopify?.designMode) {
    animationTriggerElements.forEach((element) => {
      element.classList.add('scroll-trigger--design-mode');
    });
    return;
  }

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    animationTriggerElements.forEach((element) => element.classList.add(SCROLL_ANIMATION_CANCEL_CLASSNAME));
    return;
  }

  const observer = new IntersectionObserver(onIntersection, {
    rootMargin: '0px 0px -50px 0px',
  });
  animationTriggerElements.forEach((element) => observer.observe(element));
}

// Zoom in animation logic (Dawn)
function initializeScrollZoomAnimationTrigger() {
  if (prefersReducedMotion()) return;

  const animationTriggerElements = Array.from(document.getElementsByClassName(SCROLL_ZOOM_IN_TRIGGER_CLASSNAME));

  if (animationTriggerElements.length === 0) return;

  const scaleAmount = 0.2 / 100;

  animationTriggerElements.forEach((element) => {
    let elementIsVisible = false;
    const observer = new IntersectionObserver((elements) => {
      elements.forEach((entry) => {
        elementIsVisible = entry.isIntersecting;
      });
    });
    observer.observe(element);

    element.style.setProperty('--zoom-in-ratio', 1 + scaleAmount * percentageSeen(element));

    window.addEventListener(
      'scroll',
      throttle(() => {
        if (!elementIsVisible) return;

        element.style.setProperty('--zoom-in-ratio', 1 + scaleAmount * percentageSeen(element));
      }),
      { passive: true }
    );
  });
}

function percentageSeen(element) {
  const viewportHeight = window.innerHeight;
  const scrollY = window.scrollY;
  const elementPositionY = element.getBoundingClientRect().top + scrollY;
  const elementHeight = element.offsetHeight;

  if (elementPositionY > scrollY + viewportHeight) {
    // If we haven't reached the image yet
    return 0;
  } else if (elementPositionY + elementHeight < scrollY) {
    // If we've completely scrolled past the image
    return 100;
  }

  // When the image is in the viewport
  const distance = scrollY + viewportHeight - elementPositionY;
  let percentage = distance / ((viewportHeight + elementHeight) / 100);
  return Math.round(percentage);
}

window.addEventListener('DOMContentLoaded', () => {
  initializeScrollAnimationTrigger();
  initializeScrollZoomAnimationTrigger();
});

if (window.Shopify?.designMode) {
  document.addEventListener('shopify:section:load', (event) => initializeScrollAnimationTrigger(event.target, true));
  document.addEventListener('shopify:section:reorder', () => initializeScrollAnimationTrigger(document, true));
}
