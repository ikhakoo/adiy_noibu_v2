/*
  animations.js (Dawn, retuned for A-DIY): reveal on scroll. Loaded by snippets/layout-head when Theme settings >
  Layout > Reveal on scroll is on. The layouts print <html data-reveal="live|sections"> (never in the theme editor);
  the CSS lives in assets/base.css ("Animations"), timing in assets/adiy-tokens.css (--dur-reveal 600ms,
  --ease-reveal cubic-bezier(0,0,.3,1), --reveal-distance 20px, --reveal-stagger 75ms).

  data-reveal="live" ("Like a-diy.com", measured on the live store with Playwright):
  - base.css gives the same elements as a-diy.com a slideIn / fadeIn animation, so the ones on screen play on page
    load with no script (and nothing stays hidden if this file fails).
  - Here: every element running one of those animations is observed. Those whose top is below the viewport are
    paused and kept at opacity .01 (.reveal--offscreen, they keep their space: no layout shift) until they come within
    50px of the bottom edge (Dawn rootMargin), then the animation plays from the start, once. A scroll check shows any
    that a fast jump carried past the viewport unseen.
  - After it has played, .reveal--done drops the animation, so no transform is left on the element (a transform would
    make it the containing block of fixed descendants such as modals and sticky bars).
  data-reveal="sections" ("Every section"): each section of <main> is tagged with .scroll-trigger.animate--slide-in and
  rises as a whole when it scrolls in; sections on screen at load never move.
  Both: skipped under prefers-reduced-motion or without IntersectionObserver; keyboard focus entering a hidden or
  mid-reveal element shows it at once (WCAG 2.4.7).
  Also keeps Dawn's scroll zoom (.animate--zoom-in) used by kept Dawn sections.
*/
const SCROLL_ANIMATION_TRIGGER_CLASSNAME = 'scroll-trigger';
const SCROLL_ANIMATION_OFFSCREEN_CLASSNAME = 'scroll-trigger--offscreen';
const SCROLL_ANIMATION_REVEALED_CLASSNAME = 'scroll-trigger--revealed';
const SCROLL_ZOOM_IN_TRIGGER_CLASSNAME = 'animate--zoom-in';
const SCROLL_ANIMATION_CANCEL_CLASSNAME = 'scroll-trigger--cancel';
const REVEAL_OFFSCREEN_CLASSNAME = 'reveal--offscreen';
const REVEAL_DONE_CLASSNAME = 'reveal--done';
const REVEAL_ANIMATIONS = ['slideIn', 'fadeIn'];
const REVEAL_ROOT_MARGIN = '0px 0px -50px 0px';

const revealMode = () => document.documentElement.dataset.reveal || '';
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canReveal = () => !prefersReducedMotion() && 'IntersectionObserver' in window;

/* ---------- "Like a-diy.com" ---------- */

let liveObserver;
const liveOffscreen = new Set();
let liveScrollQueued = false;

function showLive(element) {
  element.classList.remove(REVEAL_OFFSCREEN_CLASSNAME);
  liveOffscreen.delete(element);
  liveObserver?.unobserve(element);
  if (liveOffscreen.size === 0) window.removeEventListener('scroll', onLiveScroll);
}

// Safety net for fast jumps (End key, anchor links, a long fling): an element can pass the viewport between two
// observer checks without ever being reported as intersecting. Anything hidden that is no longer below the viewport
// is shown (and plays its animation if it is on screen).
function onLiveScroll() {
  if (liveScrollQueued) return;
  liveScrollQueued = true;
  requestAnimationFrame(() => {
    liveScrollQueued = false;
    liveOffscreen.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) showLive(element);
    });
  });
}

function onLiveIntersection(entries, observer) {
  entries.forEach((entry) => {
    const element = entry.target;
    if (entry.isIntersecting) {
      showLive(element);
      return;
    }
    // First report only (offscreen elements stay observed until they intersect). Fully below the viewport: hide and
    // wait. Anything else (above it after a restored scroll, in the last 50px of the screen, or not rendered): let the
    // load animation finish.
    if (liveOffscreen.has(element)) return;
    if (entry.boundingClientRect.top >= window.innerHeight) {
      element.classList.add(REVEAL_OFFSCREEN_CLASSNAME);
      if (liveOffscreen.size === 0) window.addEventListener('scroll', onLiveScroll, { passive: true });
      liveOffscreen.add(element);
    } else {
      observer.unobserve(element);
    }
  });
}

function initializeLiveReveal() {
  if (!canReveal() || typeof document.getAnimations !== 'function') return;
  const main = document.getElementById('MainContent');
  if (!main) return;
  liveObserver = liveObserver || new IntersectionObserver(onLiveIntersection, { rootMargin: REVEAL_ROOT_MARGIN });
  document.getAnimations().forEach((animation) => {
    const element = animation.effect && animation.effect.target;
    if (!REVEAL_ANIMATIONS.includes(animation.animationName) || !(element instanceof Element)) return;
    if (!main.contains(element) || element.dataset.revealObserved !== undefined) return;
    element.dataset.revealObserved = '';
    liveObserver.observe(element);
  });
}

/* ---------- "Every section" ---------- */

function onSectionIntersection(entries, observer) {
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

// Every section in <main> rises as a whole: the Shopify section wrapper gets .scroll-trigger.animate--slide-in here,
// so no section file or schema has to carry it. Kept Dawn sections that mark their own inner elements are left as is.
function tagRevealSections() {
  document.querySelectorAll('#MainContent > .shopify-section').forEach((section) => {
    if (section.classList.contains(SCROLL_ANIMATION_TRIGGER_CLASSNAME)) return;
    if (section.querySelector(`.${SCROLL_ANIMATION_TRIGGER_CLASSNAME}`)) return;
    if (!section.offsetHeight || getComputedStyle(section).position === 'fixed') return;
    section.classList.add(SCROLL_ANIMATION_TRIGGER_CLASSNAME, 'animate--slide-in');
    section.dataset.revealSection = '';
  });
}

function initializeSectionReveal(rootEl = document) {
  const root = rootEl instanceof Node ? rootEl : document;
  if (!canReveal()) return;
  if (root === document) tagRevealSections();
  const elements = Array.from(root.getElementsByClassName(SCROLL_ANIMATION_TRIGGER_CLASSNAME));
  if (elements.length === 0) return;
  const observer = new IntersectionObserver(onSectionIntersection, { rootMargin: REVEAL_ROOT_MARGIN });
  elements.forEach((element) => observer.observe(element));
}

/* ---------- Shared ---------- */

// Kept as Dawn's entry point: facets.js calls it after re-rendering the product grid.
function initializeScrollAnimationTrigger(rootEl = document, isDesignModeEvent = false) {
  const root = rootEl instanceof Node ? rootEl : document;
  if (isDesignModeEvent || window.Shopify?.designMode) {
    Array.from(root.getElementsByClassName(SCROLL_ANIMATION_TRIGGER_CLASSNAME)).forEach((element) => {
      element.classList.add('scroll-trigger--design-mode');
    });
    return;
  }
  if (revealMode() === 'live') initializeLiveReveal();
  else if (revealMode() === 'sections') initializeSectionReveal(root);
}

// Once an element has played, drop the reveal state (no transform left behind, see the header comment).
document.addEventListener('animationend', (event) => {
  const element = event.target;
  if (!(element instanceof Element) || !REVEAL_ANIMATIONS.includes(event.animationName)) return;
  if (revealMode() === 'live') {
    if (element.dataset.revealObserved !== undefined) element.classList.add(REVEAL_DONE_CLASSNAME);
    return;
  }
  if (!element.classList.contains(SCROLL_ANIMATION_REVEALED_CLASSNAME) || !('revealSection' in element.dataset)) return;
  element.classList.remove(SCROLL_ANIMATION_REVEALED_CLASSNAME, SCROLL_ANIMATION_TRIGGER_CLASSNAME, 'animate--slide-in');
});

// Keyboard focus never lands on a hidden or half-faded element (a11y-audit-2 #3, WCAG 2.4.7): show it at once.
document.addEventListener('focusin', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const live = target.closest(`.${REVEAL_OFFSCREEN_CLASSNAME}, [data-reveal-observed]:not(.${REVEAL_DONE_CLASSNAME})`);
  if (live) {
    live.classList.add(REVEAL_DONE_CLASSNAME);
    showLive(live);
  }
  const element = target.closest(`.${SCROLL_ANIMATION_OFFSCREEN_CLASSNAME}, .${SCROLL_ANIMATION_REVEALED_CLASSNAME}`);
  if (!element) return;
  element.classList.remove(SCROLL_ANIMATION_OFFSCREEN_CLASSNAME, SCROLL_ANIMATION_REVEALED_CLASSNAME);
  if ('revealSection' in element.dataset) {
    element.classList.remove(SCROLL_ANIMATION_TRIGGER_CLASSNAME, 'animate--slide-in');
  } else {
    element.classList.add(SCROLL_ANIMATION_CANCEL_CLASSNAME);
  }
});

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
