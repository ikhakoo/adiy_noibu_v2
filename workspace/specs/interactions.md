# A-DIY interaction spec (implementable)

Prep document. Sources: the wireframe boards in `/home/user/wireframe/*.dc.html`, `wf.css`, their `x-dc` scripts (`renderVals`, `setState`, `wire()`), the Spec* boards (SpecHeader, SpecProduct, SpecShop, SpecMedia, SpecForms, SpecHub), the Style* boards, the `canvas.json` sticky notes (`n-*`), and the analysis reports 01–10. Section numbers and JS module names come from `analysis/00-section-library.md` (§1 sections, §5 JS modules). The theme repo `/home/user/adiy_noibu_v2` was not modified; it was only read to check Dawn's reveal values.

## How to read this file

- Every interaction has an ID (`I-01`…). Each entry gives: **Section / module** (canonical section # and file from 00 §1, JS module from 00 §5), **Boards** (where it is drawn or coded), **Trigger**, **States**, **Values** (exact timings, easings, sizes and colours from CSS or script), **A11y** (roles, ARIA, keyboard) and **⚠ Undefined** (what the wireframe leaves open, with a proposed default where one is safe).
- "Prototype" means a value that exists only because the wireframe tool fakes a backend (for example a fixed 900 ms delay). Production replaces it with the real request; the entry says so.
- **Two style systems exist.** The live-captured boards (Header, Main, product, location pages) carry the computed CSS of the live site. `wf.css` is an older generic kit (`.hdr`, `.mega`, `.drw`, `.pmenu`, `.mq`, `.hslide`, `.lbx` …) used only by a few Extra boards (StyleMenu, LogoBar, Videos, Gallery, ReviewsWall, FaqTabs, KitCards, PayBand, OldProduct, HubInside, SizeAll, StateAll, CityAll). Where they disagree, **the live boards win** (as 01 §3 already says for the drawer). Only the `wf.css` focus ring and reduced-motion rules are adopted, because the live boards define none.
- One breakpoint: `max-width: 749px` (00 §4.2). Artboards are 1440 and 390 wide.

## Shared motion and state tokens

| Token | Value | Source |
|---|---|---|
| `--t-base` | `.3s ease` (buttons, chevrons, accordion height) | button CSS `transition-duration:.3s`, `a,button,summary{transition-timing-function:ease}` |
| `--t-fast` | `.2s` (cart cards, link colour, overlay icons) | Header `.ctc`, `.ctg`, footer links |
| `--t-drawer` | `.35s cubic-bezier(.16,1,.3,1)` | Header `@keyframes cts`, `.ctd` |
| `--t-overlay` | `.3s` fade (ease) | Header `@keyframes ctf` |
| `--t-mega` | `.25s` opacity/transform/visibility, close delay **160 ms** | Header `wire()` |
| `--t-menu` | `.3s` slide (ease) | Header/HeaderM `@keyframes ctm` |
| `--t-reveal` | `600ms cubic-bezier(0,0,.3,1)`, `translateY(20px)`, opacity `.01→1` | StyleFade + Header `fade()` |
| `--t-swap` | `zzf` fade-in: `.2s` lightbox, `.3s` grid re-sort, `.35s` FAQ tab panel, `.5s` gallery block | runtime script |
| Spinner | 16 px (cart) / 20 px (ATC) circle, `.8s linear infinite` rotate | Header `.ctspin`, runtime `add()` |
| Pressed | `transform: scale(.98); filter: brightness(.88)` | StyleButtons "Pressed" column |
| Glow (primary hover) | `background:#000; box-shadow: 0 0 10px #2b4f42, 0 0 2px #000, 0 0 30px rgba(43,79,66,.6); transform: translateY(-2px); color:#fff` | StyleButtons |
| Focus ring | `outline: 3px solid #7fb39f; outline-offset: 2px` on `:focus-visible` | `wf.css` (only source; adopt globally) |
| Error | text `#9c231b` on `#fdecea`, field outline `2px solid #b3261e` | runtime `fly()`, contact/reserve |
| Success | text `#194636` on `#e8f3ed` | runtime `fly()` |

**Reduced motion (global rule).** The live boards only guard the reveal (I-67). `wf.css` also stops spinners, drawer/menu slides, slide fades and the marquee under `prefers-reduced-motion: reduce`. Adopt that for everything below: under reduce, drop transforms and keyframe animations, keep opacity changes ≤ 150 ms or instant, stop all autoplay (logo bar, marquee, background videos) and keep spinners static or replace them with a text label. ⚠ The wireframe does not define reduced-motion behaviour for autoplaying video, the logo rotator, the marquee on the live boards, or smooth scrolling; the rule above is the proposed default.

**Focus management (global).** No live board defines `:focus`/`:focus-visible` styles, focus trapping or focus return. ⚠ Proposed default for every overlay (cart drawer, phone menu, lightbox, mega menu): move focus into the overlay on open, trap Tab inside it (Dawn `trapFocus()` in `global.js`), close on Esc, return focus to the trigger on close, and lock page scroll while it is open.

---

## A. Global chrome (header group)

### I-01 Sticky header: scroll threshold, announcement hide, home colour
- **Section / module:** #2 `header` + #1 `announcement-bar` · `adiy-sticky-header.js` (NEW; replaces Dawn `sticky-header`).
- **Boards:** Header, HeaderM, every page via `.zh`; StyleMenu ("On the home page"); SpecHeader "Header on scroll".
- **Trigger:** `window` `scroll` (passive). Ignore deltas under **6 px** (`Math.abs(n - y) < 6 → return`).
- **Structure:** wrapper `position: sticky; top: 0; z-index: 60; height: 0`, followed by a spacer of **119 px** desktop / **116 px** phone. Stack = announcement (10 px margin + 41.39 px bar + 10 px margin; phone bar 37.8 px) + 58 px header bar.
- **States:**
  1. `scrollY ≤ 60` (rest): announcement visible; home page bar `#292a29` with 2 px `#2b4f42` edge (desktop only), transparent over the hero (hero has `margin-top: -150px`).
  2. `scrollY > 60` (scrolled): announcement `opacity: 0; visibility: hidden` (`transition: opacity .2s, visibility .2s`); the header block (announcement's parent) moves up by `translateY(20px − announcementHeight)` ≈ −21.4 px desktop (`transition: transform .25s`, ease). Result: the green bar sits 20 px from the viewport top. Home bar background → `rgb(25,70,54)` / `#194636` (`transition: background-color .4s`).
  3. Back to `≤ 60`: every inline style is cleared (restores state 1).
  4. Any downward scroll (`n > y`) also closes the mega menu (I-03).
- **No shrink:** bar height, logo width (90 px) and font sizes do not change. Only the announcement hides and the block shifts.
- **Phone:** same threshold and announcement hide. HeaderM has **no home (dark) variant** and no colour change.
- **A11y:** `<header>` landmark; announcement inside it. The hidden announcement must get `visibility: hidden` (so its links leave the tab order), not only `opacity: 0`.
- **⚠ Undefined:** `wf.css` has a different hide-on-scroll (`.hdr.up .hwr { transform: translateY(-120%) }`, whole header hides on scroll down) that no live board uses → ignore it. Whether the scrolled state must also apply on initial load when the page opens already scrolled (anchor or back navigation) is not defined → evaluate once on load. Reduced motion: make the shift and fades instant.

### I-02 Announcement bar links
- **Section / module:** #1 `announcement-bar` · `adiy-chat.js` (chat item).
- **Boards:** Header, HeaderM, SpecHeader "Top bar".
- **Trigger / result:** stars + "4.8/5 Stars 1,865 Reviews" → Reviews page; "Message Us" (chat bubble) → opens chat (I-05); phone item → `tel:+17863582872`; sale text "Winter Sale is Live - $500 OFF + Free Shipping" is plain text, no link.
- **Values:** desktop bar `#ecebeb`, radius 8; home variant `#1e1e1e` with white text. Phone hides the sale text and labels; icons stay; chat icon is 20 px with a 44 px hit area (−12 px margin).
- **A11y:** icon-only phone buttons need `aria-label="Message us"` and `aria-label="Call +1 (786) 358-2872"`. The green "online" dot is decorative (`aria-hidden`).
- **⚠ Undefined:** hover styles for the announcement items (none drawn).

### I-03 Desktop Shop mega menu
- **Section / module:** #2 `header` (block `mega_card` ×2, snippet `kit-card` `mega-card` variant) · `adiy-mega-menu.js` (NEW).
- **Boards:** Header (`shop=1` state), HShop ("Opens when the mouse is on Shop. It closes when the mouse leaves."), StyleMenu ("Mouse over Shop"), SpecHeader "Shop".
- **Trigger:** `mouseenter` on the Shop item (`.k-has-dropdown`) **or** on the panel → open immediately (clears any pending close). `mouseleave` of either → close after **160 ms** (SpecHeader says 0.15 s; use 160). Click on "Shop" navigates to Shop all deck kits (it is a link). Downward page scroll closes it (I-01).
- **States:** closed: `opacity: 0; visibility: hidden; transform: translateY(-8px); pointer-events: none`. Open: `opacity: 1; visibility: visible; transform: none; pointer-events: auto`. Transition `opacity .25s, transform .25s, visibility .25s` (ease). Chevron (10×6) rotates `180deg` (`.3s`). The link underline grows (I-69).
- **Values:** panel absolute under the bar (top 58), margin 10 px 130 px → 1180 px wide; card white, padding 30, 1 px `rgba(0,0,0,.06)`, radius 12, shadow `0 20px 40px -10px rgba(0,0,0,.15), 0 10px 20px -5px rgba(0,0,0,.04)`. Image placeholder `#f4f4f4` when a deck has no photo.
- **A11y (proposed, wireframe defines none):** keep "Shop" as a link; add a separate disclosure button (or make the chevron a `<button aria-expanded aria-controls>`), because hover-only menus fail keyboard users. Open on that button's Enter/Space and on `focusin` of the panel; Esc closes and returns focus to the trigger; closing when focus leaves the item + panel. The panel is `role` none (plain list of links); headings render as `<p>`/`<span>` with heading styles (00 legend).
- **⚠ Undefined:** keyboard and touch-on-desktop (tablet ≥ 750 px) behaviour; whether there is an open delay (hover intent) — wireframe opens with 0 ms; `wf.css` `.mega` uses `.35s cubic-bezier(.16,1,.3,1)` and `translateY(-12px) scale(.99)` — not used by the live header, ignore. No "Shop all" link inside the panel (01 §2.4).

### I-04 Phone menu drawer (hamburger) and Shop second level
- **Section / module:** #2 `header` (keeps Dawn `header-drawer`) · `global.js` HeaderDrawer / MenuDrawer (KEEP, restyled).
- **Boards:** HeaderM, MMenu (`menu=1`), MMenu2 (`menu=2`, Shop open), SpecHeader "Shop … Phone: opens a second menu level".
- **Trigger:** tap the hamburger (`<details class="k-menu-drawer-container">` `toggle` event). Tap again (icon is now an X) to close.
- **States:** closed; open (level 1: Shop, Why A-DIY, Reviews, Design Consultation, Track Your Order); open + Shop expanded (two mega cards in a column + "Shop Now" buttons); footer row with "+1 786 358 2872" (tel) and "Message Us" (chat).
- **Values:** drawer opens below the bar (top 58), 390 × 626, scrolls internally; slide `translateX(-100%) → 0` over **.3s** (`@keyframes ctm`, default ease). Hamburger 18×16 swaps to X 18×17; 44 px hit area. List items min-height 48.8, 1 px `#eee` divider. Shop sub-level is an inline `<details>` with a 12×8 chevron (`.sh` rule: chevron rotates `180deg`, `.3s`); no slide-in panel is drawn.
- **A11y:** Dawn's drawer already provides `aria-expanded` on the summary, focus trap, Esc to close and focus return — keep them. Label the toggle `aria-label="Menu"` (HeaderM has `aria-label="Menu"` and nav `aria-label="Main menu"`).
- **⚠ Undefined:** closing animation (only the opening keyframe exists), overlay/dim behind the menu (none drawn), tap-outside to close, body scroll lock, whether Shop is an inline accordion (drawn) or a sliding second panel (Dawn default; `wf.css` `.slv` `.25s` translateX(24px) suggests a slide). Proposed: inline accordion as drawn.

### I-05 Floating chat pill and chat triggers
- **Section / module:** layout + #1 (chat item) + every `#chat` button · `adiy-chat.js` (NEW).
- **Boards:** Floating / MFloating, Header (`.zchat`), SpecMedia "Chat button", runtime "chat buttons" block.
- **Trigger:** click the pill, or any `a[href="#chat"]` / `[data-chat]` (runtime also matched button text "chat|deck specialist|talk to a specialist|message us|learn more"; production uses `data-chat` only). Action: `preventDefault()` and open the Gorgias widget (`adiy-chat` event in the prototype).
- **Values:** `position: fixed`, right `max(16px, calc(50vw − 179px))` (01) / 30 px (Header CSS), bottom 20–30 px, height 48, padding 0 20, radius 30, gradient `#f3f6d8 → #f8faf0`, shadow `0 2px 10px rgba(0,0,0,.2)`, 600 14.5 px. Hover `translateY(-2px)` (`transition: transform .2s`).
- **A11y:** real `<button>` with visible label "Chat with us"; the three-dot icon is decorative.
- **⚠ Undefined:** whether the theme pill or the Gorgias app's own launcher is used (00 §4.1 "or use the app's own pill"); exact right/bottom offsets conflict (01 vs Header CSS); behaviour when the chat app has not loaded yet (proposed: fall back to `mailto:`/Contact page).

### I-06 Cart drawer: open and close
- **Section / module:** #4 `cart-drawer` (+ snippet) · `cart-drawer.js`, `cart.js` (KEEP).
- **Boards:** Header/HeaderM (`open=1`), CartEmpty, CartOne, CartTwo, CartSmall, CartBusy, CartErr, MCart0, MCart1, PAdded ("The cart slides in from the right over the page."), SpecHeader "Cart button", "Close".
- **Open triggers:** click the header cart (`.k-header__icon--cart`: `preventDefault`, does not navigate; fallback href = cart page); a successful add to cart (I-25).
- **Close triggers:** X button, click on the overlay, **Esc** key.
- **Values:** overlay `rgba(18,18,18,.5)`, fades in `.3s` (`@keyframes ctf { from { opacity: 0 } }`). Drawer slides `translateX(100%) → 0`, `.35s cubic-bezier(.16,1,.3,1)`. Desktop width ≤ 500 px, height `min(900px,100vh)`; phone ≤ 360 px, height `min(844px,100vh)`; min-height 560; bg `#f7f9fa`. Close X 44 px, icon `scale(1.1)` on hover.
- **A11y:** container `role="dialog"` `aria-label="Cart"` (drawn); add `aria-modal="true"`. Overlay is a `<button aria-label="Close cart">` (drawn) — set `tabindex="-1"` so it is not a duplicate tab stop. Title `<h2>` "YOUR CART (n)" (00 says drawer titles render as `<p>`/`<span>` with heading style — choose one; ⚠). Live region (`cart-live-region-text`) announces count changes.
- **⚠ Undefined:** close animation (the script sets a `cartx` flag but no exit keyframe exists → proposed: reverse of open, same duration); focus trap / initial focus / focus return (Dawn's cart-drawer.js does trap focus — keep it); body scroll lock (Dawn adds `overflow-hidden` — keep); after add-to-cart the prototype scrolls the page to the top (`scrollIntoView({block:'start',behavior:'smooth'})`) — an artboard artefact, do **not** build.

### I-07 Cart drawer: empty state
- **Section / module:** #4 `cart-drawer` (snippet `kit-card`) · `cart-drawer.js`.
- **Boards:** CartEmpty ("Two decks and Shop All. This is what a new visitor sees."), MCart0.
- **Trigger:** cart item count = 0 (on open, or after the last line is removed — I-09).
- **States / values:** `<h2>` "Your Cart is Empty" + paragraph; two cards "Pressure Treated Deck" / "Composite Deck" (bg `#f7f5f3`, radius 16, min-h 72; hover bg `#f0ece8` + `translateY(-1px)`, `transition: background .2s, transform .2s`); pill "Shop All" → Deck Kits (54 px, radius 50, `#194636`, hover `#123327`, `.2s`). No promo box, no total, no checkout.
- **A11y:** cards are links with visible text; images `alt=""` (decorative, text present).
- **⚠ Undefined:** SpecHeader says "Secure Checkout … Disabled when the cart is empty" but the empty drawer does not render the button at all — follow the drawing (no button).

### I-08 Cart drawer: quantity + / − and busy line
- **Section / module:** #4 · `cart.js` (`CartItems.updateQuantity`), Dawn `quantity-input`.
- **Boards:** CartOne ("+ and − change the number. The bin removes the deck. At 0 the empty cart shows."), CartBusy ("A small spinner shows in place of the price while the number is saved."), SpecHeader "+ and −".
- **Trigger:** click "−" (`aria-label="Decrease quantity"`) / "+" (`aria-label="Increase quantity"`).
- **States:** idle → busy (request in flight: a 16 px spinner, 2 px `#d2c4bc` ring with `#194636` top, `.8s linear infinite`, replaces **that line's** price) → updated (new qty, line price, total, header count) | error (I-10). "−" at qty 1 removes the line (prototype filters `q > 0`); last line removed → empty state (I-07).
- **Values:** qty pill 90 × 26, 1 px `#d2c4bc`; buttons hover `opacity: .55`.
- **A11y:** buttons stay real buttons; disable both while busy (`aria-disabled`); announce the new total through the live region.
- **⚠ Undefined:** whether the qty field is also typeable (drawn as plain text); debounce for repeated clicks (Dawn uses ~300 ms debounce — keep). The prototype's busy state marks **all** lines busy (`busy=1`); spec says "on that line" → per line.

### I-09 Cart drawer: remove line
- **Section / module:** #4 · `cart.js`.
- **Trigger:** bin button (`aria-label="Remove"`, 26 px, hover colour `#b3261e`).
- **States:** removed immediately, **no confirm**; last line → empty state.
- **A11y:** make the label specific: `aria-label="Remove {product title}"`.
- **⚠ Undefined:** exit animation of the removed row (none drawn → instant).

### I-10 Cart drawer: error states
- **Section / module:** #4 · `cart.js`.
- **Boards:** CartErr (`err=1`, "The old number is kept."), SpecHeader "+ and −".
- **States / copy:** update failure → red box above the items, bg `#fdecea`, text `#9c231b`, radius 8, 14 px: **"There was an error while updating your cart. Please try again."**; quantity reverts. Over a stock limit → **"You can only add [number] of this item to your cart."** (copy only; not drawn).
- **A11y:** error box `role="alert"`.
- **⚠ Undefined:** position and duration of the over-limit message (proposed: same box, persists until next successful update); whether the error box auto-dismisses.

### I-11 Cart drawer: promo strip, free-shipping, reserve line, delivery estimate
- **Section / module:** #4 + snippet `delivery-estimate` · `delivery-estimate.js` (NEW), promotion globals.
- **Boards:** CartOne, CartTwo, CartSmall ("“+ Free Shipping” is left out when the total is under $4,000."), SpecHeader "$500 OFF strip", "Delivery line".
- **Logic:**
  - Promo box shown when **no** line is a $250 reserve: "**$500 OFF** with code **WINTER**" + " + Free Shipping" only when cart total **≥ $4,000** (before discount); then "Get it delivered by {range}" and "Deliver in 10–14 business days".
  - Reserve present → promo box hidden; replaced by "**Get it delivered by {month}**" + "Estimated Pre-order Delivery" (month from the line property `Estimated Delivery Month`).
  - Delivery range = today + 10 and + 14 **business days**, weekends skipped (`data-min=10 data-max=14`). Rendered like "December 24–28".
  - Discount row "WINTER / −$500.00" and total − 500 only when the code is applied (`code=1` seed).
- **⚠ Undefined:** public holidays; range spanning two months (format "December 30 – January 5"?); time-zone and cut-off hour for "today"; whether WINTER is auto-applied in the cart or only at checkout (drawn as a reminder, discount row only in a seed) — proposed: show the row only when Shopify reports the discount.

### I-12 Cart drawer: total and Secure Checkout
- **Section / module:** #4 · `cart-drawer.js`.
- **Trigger:** "Secure Checkout" → Shopify checkout (`name="checkout"` submit).
- **Values:** 47 px, radius 8, bg `#3a6958`, hover `#194636` (`transition: background .2s`), 18 px ls 2 px uppercase (phone 16 px ls 1 px), lock icon; "Build Now, Pay Later" + Affirm logo below.
- **A11y:** lock icon `aria-hidden`; while a qty update is busy, disable checkout (proposed).
- **⚠ Undefined:** loading state after clicking checkout (proposed: Dawn's spinner + `aria-disabled`).

### I-13 Header cart count bubble
- **Section / module:** #2 / #14 `cart-icon-bubble` · `cart.js` (section rendering).
- **Logic:** bubble text "(n)" where n = sum of quantities; **empty string when n = 0** (no "(0)"). Updates after add, qty change and remove.
- **A11y:** visually "(n)"; add visually hidden text "Cart, n items".

### I-14 Cart page (Dawn main-cart)
- **Section / module:** #5 `main-cart-items` / `main-cart-footer` · `cart.js` (KEEP).
- **Boards:** Cart, MCart, CartPEmpty ("Shows after the last deck is removed.").
- **Logic:** qty − / + recalculates; at 0 or "Remove" (`.k-button--tertiary`) → empty page: `<h1>` "Your cart is empty" (48 px 600) + "Continue shopping" → Deck Kits (black button). Header count syncs 60 ms after a qty change (prototype). Accelerated-checkout buttons (`.zz-wal`) trigger the checkout submit.
- **⚠ Undefined:** busy/error states on the cart page (proposed: same copy and spinner as the drawer, Dawn default).

### I-15 Footer newsletter
- **Section / module:** #3 `footer` (snippet `newsletter-form`, Klaviyo) · no theme JS (Klaviyo).
- **Boards:** Footer/FooterM, NewsEmpty ("Subscribe pressed with no email."), NewsDone ("After a correct email."), SpecForms "Newsletter".
- **Trigger:** "Subscribe" click or form submit.
- **States (prototype):** empty → **"This field is required"**; invalid (regex `^[^@\s]+@[^@\s]+\.[^@\s]+$`) → **"Please enter a valid email address."** (both `#ffb4ac`); valid → **"Thanks for subscribing!"** (`#9fe0c0`), field cleared. Message centred under the form, 15 px, padding 8.
- **A11y:** input needs a visible or visually hidden `<label>` (placeholder "Enter Email Address" only is not enough); message `role="status"` (success) / `role="alert"` (error); `aria-invalid` + `aria-describedby` on error.
- **⚠ Undefined:** SpecForms says "Empty or wrong email is marked by Klaviyo" — the real messages and colours come from the Klaviyo embed, which may not match the prototype copy/colours. Decide: style Klaviyo's messages to the prototype values, or accept Klaviyo's defaults.

### I-16 Search (header search, results page, filters)
- **Section / module:** #6 `main-search` + `predictive-search` · `predictive-search.js`, `main-search.js`, `facets.js` (KEEP).
- **Boards:** Search, SearchNone, MSearch, SpecShop "Search box", "Search filter and sort".
- **Logic:** Enter or the search icon submits (products, pages, articles); X clears the box. Availability facet narrows; an active-filter chip can be removed; options with 0 results are greyed out. Sort: Relevance, Price low→high, Price high→low. No results: **"No results found for “[word]”. Check the spelling or use a different word or phrase."** Phone: "Filter and sort" opens Dawn's facet drawer.
- **A11y:** Dawn defaults (combobox for predictive search, `aria-live` results count) — keep.
- **⚠ Undefined:** where the header search entry point sits in the new header (no search icon is drawn in Header/HeaderM); predictive dropdown styling.

---

## B. Product page and buy box

### I-17 Product photo slider (main gallery)
- **Section / module:** #11 `main-product` (Dawn `product-media-gallery`) · `media-gallery.js` (KEEP) + `product-info.js` for variant media.
- **Boards:** ProductWood/Composite/Reserve/Split (+ M*), PSize ("The price, the photo and the monthly price change with the size."), SpecProduct "Photos".
- **Triggers:** prev/next arrows (`.k-swiper-button-prev/next`); pointer swipe (pointerdown→pointerup horizontal distance **> 40 px** = one slide); selecting a size/colour jumps to that variant's slide.
- **States / values:** 1 slide per view at 1440 and 390. Track `transition: transform .3s` (ease), offset = index × (slide width + column-gap). **No loop:** index clamped to `[0, N−1]`; arrow at an end gets `opacity: .35` (still focusable — make it `disabled`). Slides labelled "n / 42". Arrow bg `rgb(63,123,107)` (`#3f7b6b`, hover `rgb(44,89,77)` + `scale(1.05)`).
- **Variant jump map:** `IMG[size]` / `IMG[size + '/' + colour]` (wood "12 x 12"→0 … "6 x 12"→37; every composite "/Forest Wood" → the brown slide). Production: variant `featured_media`.
- **A11y:** region `aria-roledescription="carousel"` + `aria-label="Product photos"`; slides `role="group"` `aria-label="n of N"`; arrows `aria-label="Previous slide"` / `"Next slide"` (drawn); keyboard ← / → when the slider has focus.
- **⚠ Undefined:** dots/pagination (none); autoplay (none — keep none); drag with mouse on desktop (only pointer events, works for both).

### I-18 Product photo tiles / thumbnails
- **Section / module:** #11 `main-product` · `media-gallery.js` / `adiy-gallery.js` (lightbox).
- **Boards:** ProductWood (5 photo tiles under the slider open a lightbox `aria-label="Gallery Viewer"`), OldProduct (numbered thumbnails change the main photo, active border `2.5px solid #194636`, idle `1px #dcdcdc`), SpecProduct "Arrows and small photos change the main photo."
- **⚠ Conflict / undefined:** live board = tiles open a lightbox (I-39); SpecProduct + OldProduct = thumbnails change the main photo. Pick one. Proposed: thumbnails change the main photo (Dawn behaviour, matches the written spec), and clicking the main photo opens the lightbox.

### I-19 Step 1 material switch
- **Section / module:** #11 block `material_switch` (product metafield `custom.material_sibling`) · none (plain links).
- **Trigger:** click "Pressure Treated" / "Composite" card → navigates to the sibling product (photos, price, sizes and URL change). Reserve pages show the from-price under each card.
- **Values:** active card `2px solid #194636`, bg `#ebebeb` (OldProduct); hover border `1.5px solid rgb(27,61,47)`.
- **A11y:** two links in a group labelled "Step 1: Choose Material"; current one `aria-current="page"`.
- **⚠ Undefined:** whether the chosen size carries over to the sibling URL (OldProduct resets to 12 x 12).

### I-20 Step 2 size selection, price repaint, sold out
- **Section / module:** #11 `variant_picker` (Dawn `product-variant-picker`) · `product-info.js` (KEEP) + `adiy-purchase.js` (price extras).
- **Boards:** PSize ("The price, the photo and the monthly price change with the size."), PCompact ("8 x 12: the $500 code and free shipping are not shown for this size."), SpecProduct "Step 2: Size".
- **Trigger:** click a size card (`.k-card-label`).
- **Repaint logic (runtime `paint()`):** price = variant price; sale price = price − 500; promo line hidden when **wood && price < 4,899 && size ≠ "8 x 20"** (production: `custom.discount_value` blank); free-shipping badge hidden when price < 4,000; monthly = `ceil(price / 24)`; payment-plan cards recompute (I-27); reserve deck price = price − 500 (or full price when no discount); URL updates to `?variant=`. Photo jumps (I-17).
- **Sold out:** a size with no stock turns the ATC to "Sold out" (disabled) and the sticky bar to "Sold Out" (PSold).
- **Values:** selected = the previously active card's computed look (bg/border/colour copy); OldProduct: selected `2px solid #194636` bg `#ebebeb`, idle `1px solid #dcdfde` bg `#fff`. Hover border `rgb(18,18,18)`.
- **A11y:** radio group (Dawn uses `<fieldset>` + `<input type=radio>`; legend "Step 2: Choose Size (ft.)" is drawn). Arrow keys move selection.

### I-21 Standard / Compact series groups
- **Section / module:** #11 `variant_picker` series groups · `adiy-accordion.js` (00 §5 lists "series groups").
- **Boards:** PCompact (`do=summary:1|.k-card-label:12`), PCompReserve, PCompSplit, SpecProduct "Standard and Compact Series".
- **Trigger:** click a series heading (`<summary>`).
- **States:** Standard **open** on load, Compact **closed** on load (OldProduct auto-opens Compact when the selected size is a Compact size). Composite has no Compact group. Not exclusive: both may be open.
- **Values:** chevron rotates `180deg`, `.3s` (`.sh[open] > summary svg`). Content shows/hides with `<details>` (no height animation drawn).
- **A11y:** native `<details>/<summary>`; summary text "Standard Series" / "Compact Series".
- **⚠ Undefined:** height animation (00 says `adiy-accordion.js` animates height — proposed `.3s` like FAQ).

### I-22 Step 3 colour (composite)
- **Section / module:** #11 block `color_picker` ⚠ · `product-info.js`.
- **Trigger:** click "Amazon Gray" / "Forest Wood" swatch card → updates the slide (I-17) and the cart option text.
- **A11y:** radio group "Step 3: Choose Color".
- **⚠ Undefined:** content-rule conflict on the composite colour name/availability (00 open decisions) — the control may not ship.

### I-23 Promo code copy
- **Section / module:** #11 block `promo_code` (snippet `promo-line`) and #36 `size-hero` · `adiy-purchase.js`.
- **Boards:** PCopy ("The copy icon copies WINTER."), SpecProduct "Copy code".
- **Trigger:** click the copy icon (`.k-copy-btn` / `.k-sdp-code`, `aria-label="Copy promo code"`).
- **States:** writes "WINTER" to the clipboard (`navigator.clipboard.writeText`); shows a chip "Copied!" (13 px, `#194636` on `#e8f3ed`, radius 4, padding 2 8, margin-left 8) **for 1800 ms**, then removes it; repeated clicks restart the timer. Spec adds a tick icon.
- **A11y:** announce via `role="status"` ("Code WINTER copied"). If the clipboard API fails, still show the code selectable.
- **⚠ Undefined:** failure state (no permission).

### I-24 Financing "Show more" (payment options)
- **Section / module:** #11 block `financing` (snippet `payment-options`) · `adiy-purchase.js`.
- **Boards:** PFin ("Show more opens Affirm, Klarna and Shop Pay."), SpecProduct "Show more (payments)".
- **Trigger:** `.k-financing-toggle-btn`.
- **States:** closed on load (`max-height: 0; overflow: hidden`) → open (`max-height: scrollHeight + 20px`), `transition: max-height .3s`; label "Show more" ↔ "Hide"; chevron `rotate(180deg)`.
- **A11y:** `<button aria-expanded aria-controls>`; OldProduct already uses `aria-expanded="{{ fin }}"`.

### I-25 Add to cart: states
- **Section / module:** #11 `buy_buttons` (Dawn `buy-buttons`) and #36 `size-hero` · `product-form.js` (KEEP) + `cart-drawer.js`.
- **Boards:** PAdding ("A spinner shows for a moment, then the cart opens."), PAdded, PError (OldProduct `err=api`), PSold (`sold=1`), StyleButtons "Add to cart", SpecProduct "Add to cart".
- **Trigger:** click `.k-product-form__submit` / `.k-sdp-add` / `.k-rac-btn` (form submit).
- **States:**
  1. **Idle:** label "Add to cart" + cart icon; bg `#194636`, radius 5, padding 20 0, 22 px.
  2. **Adding:** guard against double submit; lock `min-height` to the current height; replace the label with a 20 px spinner (3 px `rgba(255,255,255,.35)` ring, `#fff` top, `.8s linear infinite`). Prototype waits **900 ms**; production = the `/cart/add.js` request.
  3. **Added:** restore the label; open the cart drawer (I-06) with the new line. Same product + options + month → qty + 1; otherwise a new line.
  4. **Error:** Shopify's message under the button (`.errb`, e.g. stock ran out); drawer stays closed.
  5. **Sold out:** label "Sold out", disabled (`.btn.off`: bg `#d5dad8`, text `#59635f`, `cursor: not-allowed`).
  6. **Reserve without month:** blocked before adding → I-26.
- **Line data:** option text "12 x 12" (+ " / Amazon Gray" for composite) (+ " / Pay in 4" for split); line price = variant price, split plan instalment, or **$250** for reserve; reserve adds month.
- **A11y:** `aria-disabled="true"` and `aria-busy="true"` while adding; the spinner has visually hidden "Adding…"; error message `role="alert"`; after success move focus into the drawer (Dawn does).

### I-26 Reserve: delivery month picker and validation
- **Section / module:** #11 block `reserve_form` (snippet `reserve-form`) and #36 · `adiy-purchase.js`.
- **Boards:** ProductReserve, ReserveComp, PResOk ("Reserve, March chosen"), PResErr ("Reserve, no month chosen"), SpecProduct "Reserve: delivery month".
- **Trigger:** click a month cell (`.k-dp-month-cell`).
- **States:** none chosen (load) → one chosen (bg `#194636`, text `#fff`; others revert) → error when ATC is pressed with none: red border `2px solid #b3261e` on the calendar card, message **"Please select an estimated delivery month."** inserted after the picker, and the picker scrolls into view (`block: 'center', behavior: 'smooth'`). Picking a month clears the error.
- **Range:** up to 12 months ahead, ≥ 30 days out (00 §4.1): drawn as 2026 "Dec", 2027 "Jan"…"Nov".
- **Line properties:** `Estimated Delivery Month`, `Price`, `_Order Type=Deposit`.
- **A11y:** radio group "Select Delivery Month" grouped by year; error `role="alert"` + `aria-describedby`; move focus to the first month on error.
- **⚠ Undefined:** disabled (past/too-near) months styling; whether the year headings are buttons (no).

### I-27 Split payments: plan selection
- **Section / module:** #11 block `payment_plans` (snippet `payment-plans`, `selling_plan`) · `adiy-purchase.js`.
- **Boards:** ProductSplit, SplitComp, PSplit8, PSplitFull, SpecProduct "Split payments: plan".
- **Trigger:** click a plan card (`.k-payment-plan-card`).
- **Logic:** Pay in full = `round(price × .95)` ("Save $X", struck full price); Pay in 4/6/8 = `round(price / n)` "/mo". **Pay in 4** pre-selected. Delivery text: full → "December 24–28" + "In stock delivered in 10–14 business days"; 4 → "March 25–31, 2027" + "Ships after your final payment" (6/8 not drawn: OldProduct shows "May/July [dates], 2027").
- **A11y:** radio inputs (drawn `input[checked]`).
- **⚠ Undefined:** delivery ranges for Pay in 6 and Pay in 8 (prototype `ETA=[…, null, null]`); hide the step when no plan applies (spec) — empty-state copy not given.

### I-28 Sale countdown timer
- **Section / module:** #11 block `sale_timer` · `adiy-purchase.js`.
- **Logic:** ticks every **1000 ms**; displays `dd"d" : hh"h" : mm"m" : ss"s"` (two digits, zero padded); target `sale_end` = **2026-12-20 23:59 America/New_York**; stops at zero (spec). Bar bg `rgb(163,52,41)`, "Winter Sale Ends in:".
- **A11y:** wrap the digits in an element with `aria-hidden="true"` and give a static visually hidden "Sale ends 20 December 2026, 11:59 pm ET" (a ticking live region is too noisy).
- **⚠ Undefined:** what shows after the sale ends (hide the bar? show "Sale ended"?). Proposed: hide.

### I-29 Sticky add-to-cart bar
- **Section / module:** #11 block `sticky_bar` · `adiy-purchase.js`.
- **Boards:** SpecProduct "Sticky bar"; OldProduct `sticky=1`; reserve/split boards draw an in-flow card ("$4,399.00" struck / "$250.00", "10-Year Warranty", "100-Day Money Back", "Add to cart").
- **Trigger:** IntersectionObserver on the main ATC button: bar appears when the button is **off screen**; on phone it "waits for a small scroll first".
- **States:** hidden / visible; mirrors price and state (Add to cart / Sold Out / adding spinner).
- **⚠ Undefined:** position (top or bottom), size, enter/exit animation, z-order versus the chat pill and header, the "small scroll" distance on phone, whether it shows above the button (scrolled up) or only below, and the conflicting warranty copy (01/04). Nothing sticky is drawn on the live boards. Proposed: bottom-fixed bar, slide up `.3s`, show only after the button has scrolled above the viewport, phone threshold 200 px.

### I-30 Product collapsible tabs (Product Details, Shipping & Returns, Warranty)
- **Section / module:** #11 block `collapsible_tab` ×3 (snippet `icon-accordion`) · `adiy-accordion.js` / native `<details>`.
- **Boards:** PAcc (`do=summary:2`), PShip (`summary:3`).
- **Trigger:** click the summary.
- **States:** all closed on load; independent (not exclusive); chevron `rotate(180deg)` `.3s`; hover chevron rotates on ProductWood (`ch7_19:hover .ch7_25 { transform: rotate(180deg) }`).
- **A11y:** native `<details>`; titles drawn as `<h2>` (04 flags this) — render the summary text as the heading inside the summary, or a styled `<span>`.

---

## C. Shop pages (by size / material, size pages)

### I-31 Size-grid tabs (filter)
- **Section / module:** #35 `size-grid` · `size-grid.js` (NEW) via `adiy-tabs.js`.
- **Boards:** BySize, SzComp ("The tabs filter the cards and change the count."), SzK, SpecShop "Tabs (By size)".
- **Trigger:** click a tab (`.k-sdpc__tab`; aria-label "Filter deck kits"): "All sizes" 24 · "Pressure-treated wood" 15 · "Composite" 9 · "Compact series" 6.
- **Logic:** filter: All; wood = material contains "wood"; composite = contains "compos"; compact = width < 12. Re-render the grid, fade it in (`zzf .3s`), update the count. No reload. Empty: **"No deck kits to show yet."**
- **A11y:** filter buttons are a toggle group (`aria-pressed`) rather than ARIA tabs, because they filter one grid (no separate panels). Count in a `role="status"` region.

### I-32 Size-grid sort
- **Section / module:** #35 · `size-grid.js`.
- **Options (BySize script, matches SpecShop):** "Sort: Featured" (default) · "Size: small to large" · "Size: large to small" · "Price: low to high" · "Price: high to low". Size = width × length; price = current price.
- **A11y:** native `<select>` with a label.
- **⚠ Conflict:** the generic runtime offers "Recommended" first and a different order — use the BySize list.

### I-33 Size cards and swatches
- **Section / module:** #35 (snippet `size-card`) · `size-grid.js`.
- **Logic:** whole card clickable (click anywhere that is not a link/button follows the card's link). Swatch click does not navigate; selected swatch `outline: 2px solid #194636`. Hover: border `rgb(211,208,200)`, shadow `rgba(32,34,29,.1) 0 14px 32px`, `translateY(-3px)`; arrow chip → `#123426` + `translate(3px)`. "Save $500" and the old price are hidden when there is no discount.
- **A11y:** one real link per card (the title); avoid nested interactive elements inside a link.
- **⚠ Undefined:** what a swatch changes (image only? link variant?). "Other sizes" tiles on size pages: each opens the product with that size; current page tile reads **"This page"** (not a link, `aria-current="page"`).

### I-34 Size page payment options toggle
- **Section / module:** #36 `size-hero` (snippet `payment-options`) · `adiy-purchase.js`.
- **Boards:** SzPay, SpecShop "Payment options (size page)".
- **Trigger:** `.k-sdp-toggle`. Label "See payment options" ↔ "Hide payment options"; chevron `rotate(180deg)`; closed on load.
- **⚠ Conflict:** SpecShop = five choices (Affirm, Klarna, Shop Pay, A-DIY plan, A-DIY Reserve); prototype injects three. Use five.

---

## D. Media: video, gallery, reviews, rotators, sliders

### Items per view (all horizontal sliders)

| Slider | 1440 | 390 | Step per arrow | Arrows | Dots | Autoplay | Swipe / drag |
|---|---|---|---|---|---|---|---|
| Video carousel (#23) | 4 cards (4 × 310 + 3 × 20 = 1300) | ≈1.3 (270 card in 360 track) | `max(320, trackWidth/2)` → 650 px desktop, 320 px phone, smooth | yes (42 px desktop in header; 44 px phone centred below track) | no | no | native overflow scroll, hidden scrollbar |
| Product gallery (#11) | 1 | 1 | 1 slide, `.3s` | yes | no | no | pointer swipe > 40 px |
| Logo bar (#20) | 3 logos | 2 logos (02 settings) | n/a | no | no | every 3000 ms | no |
| Phone hero slides (#16) | n/a (1 image) | 1 (390 px slides) | n/a | no | no | no | native overflow scroll |
| Product/comparison cards phone (#28, #29) | grid (no scroll) | ≈1.1 (310 px card, gap 15, 360 track) | snap to card on release | no | custom scroll thumb | no | drag (mouse) + native touch |
| Icon strip marquee (#19) | static row | continuous | n/a | no | no | 20 s loop | no |
| Reviews wall (#25) | 4 masonry columns | 1 column | n/a | n/a | n/a | n/a | n/a |

### I-35 Video carousel (row + per-card playback)
- **Section / module:** #23 `video-carousel` (snippet `video-card`, metaobject `customer_video`) · `adiy-carousel.js` + `adiy-video-card.js`.
- **Boards:** Main/MMain and 35 boards, VidPlay ("Click a video or its play button. The arrows move the row. The bar shows how much has played."), Videos (Extra), SpecMedia "Videos".
- **Row:** track `overflow-x: auto`, scrollbar hidden, flex gap 20; arrows `scrollBy({left: ±max(320, clientWidth/2), behavior: 'smooth'})`. Arrow hover bg `#1b4d3e`, icon white.
- **Card triggers:** click the poster/video or the play button → if paused: pause every other card video, fade the poster out (`opacity .2s`), play (muted by default). If playing → pause; the poster is replaced with a frame of the paused point and shown again. Mute button toggles sound (starts muted). Progress fill and thumb follow `currentTime / duration` (`timeupdate`). No autoplay.
- **Values:** card 310 × 540 desktop / 270 × 490 phone, radius 12, bg `#000`; controls: 38 px (phone 44 px) white circles; progress pill 182 × 18, track 3 px `rgba(27,77,62,.42)`, fill `#1b4d3e`, thumb 8 px.
- **A11y:** buttons `aria-label` "Play / Pause", "Mute / Unmute" (drawn) → make them stateful: `aria-pressed` or switch label "Play"/"Pause", "Unmute"/"Mute" (the Videos board does this). Arrows "Previous slide"/"Next slide". Each video needs a name (caption) and captions track if available (00: captions toggle). Region label "Customer videos".
- **⚠ Undefined:** arrow disabled state at scroll ends; keyboard scrolling of the row; whether the progress bar is seekable (thumb drawn, no drag handler); poster-frame capture via canvas is a prototype trick — production keeps the poster.

### I-36 Single feature video (`video_6dQyqG`, "A Real Deck. Made Simple.")
- **Section / module:** #22 `video` · `adiy-video-card.js`.
- **Boards:** DeckKits, product pages.
- **Trigger:** click the play button (`.k-video-play-button` / `.k-custom-play-btn`, `aria-label="Load video: A Real Deck. Made Simple."`).
- **States:** poster + play → playing **with sound** (`muted = false`), play button `opacity: 0`; click again → paused, button `opacity: 1`.
- **A11y:** after starting, the video needs reachable pause control (proposed: native `controls` once playing).

### I-37 Autoplay-in-view background videos
- **Section / module:** #21 `image-with-text` (video media), #30 `multicolumn` (outdoor moments video cards) · `adiy-video-card.js`.
- **Boards:** Main `image_with_text_WPrWpk`, product `outdoor_moments_cbeyy9`, ~100 boards with `data-ap`.
- **Logic:** `<video muted loop playsinline preload="none" data-ap>`; IntersectionObserver **threshold .2**: play when ≥ 20 % visible, pause when not.
- **A11y:** decorative → `aria-hidden="true"`, no controls. WCAG 2.2.2: a loop longer than 5 s needs a pause control or must stop under reduced motion.
- **⚠ Undefined:** pause control; reduced-motion behaviour (proposed: do not autoplay, show the poster).

### I-38 Photo gallery: Load more / Show less
- **Section / module:** #24 `photo-gallery` · `adiy-gallery.js`.
- **Boards:** Main, GalMore ("Load more adds the next photos."), Gallery (Extra), SpecMedia "Photo gallery".
- **Logic:** 2 blocks × 7 photos on load (feature 2×2 + 6 small; desktop blocks alternate feature left/right). "LOAD MORE" appends the next block of 7 (cloned layout), fade-in `zzf .5s`. After the first add, "SHOW LESS" appears to the left (same style, margin-right 12). "LOAD MORE" hides when all photos are shown. "SHOW LESS" removes **all** added blocks (Main script) and smooth-scrolls to the section top; then hides.
- **⚠ Conflict:** SpecMedia: "Load more adds a group; Show less removes one. … Show less hides when only the first two groups are left." Main script removes all added groups at once. Gallery board: max 4 blocks, step ±1. Proposed: follow SpecMedia (±1 group).
- **A11y:** after Load more, move focus to the first new photo; announce "7 more photos loaded" (`role="status"`). Buttons are `<button>`.

### I-39 Lightbox
- **Section / module:** #24 `photo-gallery` (and product photo tiles) · `adiy-gallery.js` (00 §5 also lists "gallery lightbox" under `adiy-carousel.js` — use `adiy-gallery.js` only).
- **Boards:** GalBox ("A click opens the photo large, with arrows and close."), Gallery (counter "n / tot").
- **Trigger:** click any gallery photo (`.k-gallery-item`, `.k-gallery-image-item`).
- **States / values:** fixed overlay `rgba(0,0,0,.9)`, `z-index: 9999`, fade-in **`.2s`**; image `max-width: calc(100% − 150px)`, `max-height: 88vh`, `object-fit: contain`, radius 4; "‹" / "›" 56 × 56, Outfit 300 48 px white (`aria-label` "Previous" / "Next"); "×" close top 10 right 14 (`aria-label="Close"`); backdrop click closes; arrows **wrap** around the whole list (all gallery photos, including loaded ones).
- **A11y (proposed):** `role="dialog" aria-modal="true" aria-label="Photo viewer"`, focus to close on open, trap focus, **Esc** closes, ← / → navigate, return focus to the clicked photo; announce "Photo n of N".
- **⚠ Undefined:** Esc and arrow keys (not coded); swipe on phone; counter on the live board (only the Extra Gallery has "n / tot"); image alt in the viewer; preload of neighbours.

### I-40 Reviews wall: collapsed height, fade, See More
- **Section / module:** #25 `reviews-wall` · `adiy-reviews-wall.js`.
- **Boards:** Main, product pages, Consultation, WhyADIY, Reviews page, ReviewsWall (Extra), SpecMedia "Reviews".
- **Logic:** masonry 4 columns (card 311, gap 14, vertical 20) desktop / 1 column phone. Wall collapsed to **1000 px** (`overflow: hidden; transition: max-height .4s`) with a 250 px fade (`linear-gradient(rgba(255,255,255,0) 0%, #f4f4f4 80%)`, top 750). "See More" is a **link to the Reviews page** (does not expand in place). Reviews page: the full wall, no collapse, no button.
- **A11y:** the clipped cards below the fade are still in the DOM and tab order → make cards below the fold `inert` while collapsed, or do not render them on non-Reviews pages (card limit setting, 00 #25).
- **⚠ Undefined ("load more"):** the Reviews page renders every review (99–103 cards) at once with no paging or "load more"; ReviewsWall Extra shows 36 then a "See More"/"More Reviews" link. 00 lists a "button mode (link vs expand)" setting but no expand animation or step size is drawn. Proposed: Reviews page loads 24 at a time with a "LOAD MORE" button (load-more button style), expand mode animates `max-height .4s`.

### I-41 Review "Read More" clamp
- **Section / module:** #25 (snippet `review-card`) · `adiy-reviews-wall.js`.
- **Trigger:** "Read More" button (`.k-card-read-more-btn`, 13 px 600 `#1e4d3b`, hover underline).
- **States:** body clamped to **4 lines** (`-webkit-line-clamp: 4`, 108 px) → expanded (clamp, max-height, height and overflow cleared; card height auto) → label "Read Less". Short reviews (≤ 170 chars in the Extra board) have no button. Only one open at a time in the Extra board; the live runtime allows many.
- **A11y:** `aria-expanded` on the button, `aria-controls` the text.
- **⚠ Undefined:** masonry re-layout after expand (cards below must move); exclusivity.

### I-42 Review video cards: hover-play
- **Section / module:** #25 (snippet `video-card`) · `adiy-video-card.js`.
- **Logic:** `mouseenter` → poster and play badge fade out (`opacity .3s`), video plays muted; `mouseleave` → pause, poster back (Extra board also resets `currentTime = 0`); click toggles play/pause; "Toggle Audio" badge (38 px, `rgba(0,0,0,.6)`, blur 4 px) toggles mute and appears on hover (`opacity 0 → 1`).
- **A11y:** touch and keyboard have no hover → the card must be a button ("Play review video by {name}"), and the audio toggle a separate button with `aria-pressed`.
- **⚠ Undefined:** touch behaviour (proposed: tap = play/pause).

### I-43 Logo bar (press) rotator
- **Section / module:** #20 `logo-bar` · `adiy-carousel.js`.
- **Boards:** Main, LogoBar (Extra).
- **Logic:** one logo active at a time. Auto-advance **every 3000 ms** (`setInterval`), wraps. `mouseenter` on a logo → stop the timer and activate it; `mouseleave` → restart the timer. Active logo: `opacity 1; grayscale(0); scale(1.08)`; inactive: `opacity .35; grayscale(1); scale(1)`; `transition: all .4s ease`. Quote swaps: start at `opacity 0; translate 0 ∓90%` (−90 % when moving forward, +90 % backward), then `translate .4s cubic-bezier(.16,1,.3,1), opacity .35s ease` to `0 0`. When more logos than fit: track `translateX(−s × 100 / visible %)` with `transform .5s ease-in-out`. Visible = round(container width / logo width) (3 desktop, 2 phone).
- **A11y:** logos are buttons with `aria-label` = outlet name (Extra board); quote region `aria-live="polite"` only when the user changes it (not on autoplay); pause autoplay on focus-within and add a pause button (WCAG 2.2.2).
- **⚠ Undefined:** pause control; reduced motion (proposed: no autoplay); click on a logo (Extra board selects it; 00 lists a per-logo link).

### I-44 Icon strip marquee (phone)
- **Section / module:** #19 `icon-strip` (layout "row on desktop + marquee on phone") · CSS only.
- **Boards:** MMain `feature_icons_bar_g8dW8t`, MDeckKits, MCity `which_deck_icons`, Type pages.
- **Values:** items duplicated; each group `display: flex; gap: 40px; padding-right: 40px`; `animation: fimq 20s linear infinite` with `@keyframes fimq { from { transform: translateX(0) } to { transform: translateX(-100%) } }`. Desktop: static row.
- **A11y:** duplicate group `aria-hidden="true"`; stop under reduced motion (wrap to a static 2-row grid).
- **⚠ Undefined:** pause on hover/touch (only `wf.css` `.mq:hover` pauses; that kit uses 40 s); speed setting range.

### I-45 Phone hero slide strip
- **Section / module:** #16 `image-banner` (mobile slides) · `adiy-carousel.js`.
- **Boards:** MMain `image_banner` (3 slides 390 × 724.17).
- **Logic:** horizontal `overflow-x: auto`, each slide `flex: 0 0 100%`; text and "Build Yours" button overlay all slides. No arrows, no dots, no autoplay drawn.
- **⚠ Undefined:** scroll-snap (not set — proposed `scroll-snap-type: x mandatory`); any position indicator; autoplay (`wf.css` has an unused `.hslide` 12 s cross-fade, 4 s per slide — proposed: no autoplay); a11y name for the strip.

### I-46 Phone horizontal scrollers with a custom scroll thumb
- **Section / module:** #28 `product-cards` (scroll on phone), #29 `comparison-table` (drag-scroll on phone) · `adiy-carousel.js` (00 assigns product-cards; ⚠ comparison-table has no module assigned — use the same).
- **Boards:** MMain `comparison_cards_i9fVnQ`, M* `comparison_table_FdTdct`, `which_deck`, `deck_cards`, `comparison`, `old_comparison_table_*` (55 phone boards).
- **Logic:** the scroller is the first descendant with `overflow-x: auto|scroll`. Thumb (`button aria-label="Scroll thumb"`) position = `scrollLeft / maxScroll × (barWidth − thumbWidth)`. Click on the bar → smooth scroll to that fraction. Drag the thumb (pointer capture, `touch-action: none`) → scroll proportionally; cursor `grabbing`. Mouse drag on the cards: starts after **4 px** movement; on release snap to a card: if drag > **40 px** go to the next/previous card (ceil/floor), else nearest; card width = first card width + 15 px gap; suppress the click that follows a drag (capture listener, 80 ms). Images/links `draggable=false`.
- **Values:** track 360 × ~4 px, bg `rgb(224,224,224)`, radius 9999, margin-top 25; thumb `rgb(27,61,47)`.
- **A11y:** the thumb is not a real control for AT → give the scroller `tabindex="0"`, `role="region"` and a label so it can be scrolled with arrow keys; hide the thumb from AT (`aria-hidden`, `tabindex="-1"`).

---

## E. FAQ and accordions

### I-47 FAQ tabs (category switch)
- **Section / module:** #26 `faq-tabs` (metaobject `faq_category`) · `adiy-tabs.js` + `adiy-accordion.js`.
- **Boards:** Main, products, FAQ page, Consultation; FaqOpen / FaqAbout ("Each tab has its own questions. A click opens the answer."); FaqTabs (Extra); SpecMedia "FAQ tabs".
- **Trigger:** click a tab: About · General · Assembly · Permit · Finance · Shipping · Warranty. Default **About**.
- **States:** active tab `3px solid #194636`, bg `#ece8e4`, shadow `0 2px 8px rgba(0,0,0,.05)`, text `#111`; idle `1px solid #e5e5e5`, bg `#f7f7f7`, text `#444`; hover border `#1b4d3e`, text `#111`; `transition .2s`. Panel content swaps and fades in (`zzf .35s`); every answer closed after a switch.
- **A11y:** ARIA tabs pattern: `role="tablist"` (label "FAQ categories"), `role="tab"` + `aria-selected` + `aria-controls`, `role="tabpanel"`; ← / → / Home / End move between tabs (automatic activation). Phone: the tab row scrolls sideways — keep the active tab scrolled into view.
- **⚠ Undefined:** phone tab layout (wrap vs scroll); keyboard (not coded).

### I-48 FAQ tab items (accordion inside the tabs)
- **Section / module:** #26 (snippet `faq-item`) · `adiy-accordion.js`.
- **Trigger:** click the question (`.k-faq-item__header`, a `<button>`).
- **States:** all closed on load; **one open at a time** (SpecMedia; FaqTabs board stores a single `open` index — the live runtime does not close others, follow the spec). Open: content `max-height: 0 → scrollHeight + 40px`, `transition: max-height .3s`; icon (22 px in a 24 px `#f0f0f0` circle) rotates `180deg` `.3s`. Answer text `#555`, line-height 28.8, padding-bottom 18.
- **A11y:** `<button aria-expanded aria-controls>` (drawn `aria-expanded`); answer region `role="region" aria-labelledby`. 00 says snippet `faq-item` is a `<details>` — either works; the button pattern supports the exclusive height animation better.

### I-49 FAQ accordion, centred (State / City)
- **Section / module:** #27 `faq-accordion` layout `centred` · `adiy-accordion.js`.
- **Boards:** State*, City*, CityB*, StateB*, RV (split).
- **States:** `<details>`; **first item open** on load; chevron rotates `180deg` (`.3s`). Not exclusive in the drawing.
- **⚠ Undefined:** exclusivity and height animation (proposed: same as I-48, but first open).

### I-50 FAQ accordion, split (Financing, RV, DvP, Partners, landing)
- **Section / module:** #27 layout `split` · `adiy-accordion.js`.
- **Boards:** Financing ("Deck Financing FAQs"), SpecMedia "Financing FAQ" ("Plus and minus show open and closed. The first answer starts open.").
- **States:** `<details>`, first open; icon = two bars (+) → one bar (−) when open. Left column has "Talk to a Deck Specialist" (opens chat; hover bg `#194636`, text `#fff`).
- **⚠ Undefined:** icon transition (proposed: vertical bar `rotate(90deg)` + fade, `.3s`); exclusivity.

### I-51 FAQ accordion, aside (Size / Material)
- **Section / module:** #27 layout `aside` · `adiy-accordion.js`.
- **Boards:** SizePage/SizeComp, MaterialPage/MaterialComp (+ M*); WhyCustomers `k-wcc-faq` uses the same code path.
- **Trigger:** click `.k-sdp-faq__q`.
- **States:** all closed; open = `max-height .3s`; sign rotates **`45deg`** (+ → ×), `.3s`. Answers from the `FAQS` map (one open at a time per 03 appendix).
- **A11y:** as I-48.

### I-52 Directory grouped FAQ (+ search + scroll-spy)
- **Section / module:** #27 layout `grouped` · `faq-filter.js` + `adiy-accordion.js`.
- **Boards:** Directory / MDirectory, SpecMedia "Directory FAQ search".
- **Accordion:** `<details>` bg `#edf3f0`, radius 16; **first item open**; toggle = 36 px `#194636` circle with a 12 px white bar, rotates when open.
- **Search:** filters questions **and answers** as you type (`input` event, case-insensitive substring); hides non-matching items. No match: **"No questions match that search. Try another word, or chat with a deck specialist."**
- **Group nav:** links to `#faq-delivery-shipping`, `#faq-ordering-payment`, `#faq-building-installation`, `#faq-materials-specs`, `#faq-local-builders-permits`; active link bg `#194636`, white 600 (number `#9fc2b3`, count bg `#2b5a49`). Build as **scroll-spy** (active follows scroll).
- **A11y:** nav `aria-label="FAQ categories"` (drawn); active link `aria-current="true"`; search `<label>`; result count / empty message `role="status"`; hidden groups also hide their heading and count.
- **⚠ Undefined:** scroll-spy offset (proposed: header height + 20 px), smooth scroll on nav click, whether group counts update while filtering, whether matching items auto-open, highlight of matches, phone (nav wraps; help card hidden).

---

## F. Directory and location pages

### I-53 Directory "Find my guide" search
- **Section / module:** #17 `hero-split` block `search` + #38 `location-directory` · `location-directory.js`.
- **Boards:** Directory, DiSearch ("Texas" → found), DiNone ("Paris" → not found), SpecMedia "Directory search".
- **Prototype logic (submit):** empty → **"Type a state or city name first."**; match on the start of a state tile name → **"Guide found: Texas"**, the tile scrolls to centre (300 ms later, smooth) and gets `outline: 3px solid #7fb39f`; no match → **"We could not find that place. Try the full state name."** Message box after the form (error `#fdecea`/`#9c231b`, success `#e8f3ed`/`#194636`, radius 8, 15 px).
- **⚠ Conflict:** SpecMedia: "Filters states as you type; city names work too." No match: **"No state or city matches that search. Try a state name, or clear the filter."** Placeholder promises city search ("e.g. Ohio or Buffalo"). Proposed: live filter over a JSON index of states + cities (as SpecMedia), Enter jumps to the first result; use the SpecMedia copy. Message colours are prototype-only (off-palette).
- **A11y:** `role="search"`, labelled input; results count `role="status"`.

### I-54 Directory region tabs
- **Section / module:** #38 · `location-directory.js` via `adiy-tabs.js`.
- **Boards:** Directory, DiWest (West active), MDirectory.
- **Trigger:** `All 50` · `Northeast · 9` · `Midwest · 12` · `South · 16` · `West · 13` (aria-label "Filter states by region").
- **States:** All shows every region; a region tab hides the others. Active: bg `#194636`, white 600; idle transparent `#20221d` 500; hover bg `#f5f3ee` (or white per board). Phone: pill box scrolls sideways.
- **A11y:** as a filter, `aria-pressed` toggle buttons (one region panel list, not separate panels).

### I-55 "Only states with city guides" toggle
- **Section / module:** #38 · `location-directory.js`.
- **Logic:** click anywhere on the toggle → flips; hides tiles without cities (`/cit(y|ies)/` in the prototype; production: city count > 0) and hides a region left empty. Switch 40 × 24, off `#cfcac0`, on `#194636`, knob 18 px white.
- **A11y:** `<button role="switch" aria-checked>` or a native checkbox with a label.
- **⚠ Undefined:** knob slide transition (proposed `.2s`); combined behaviour with search filtering.

### I-56 State tiles and the city panel
- **Section / module:** #38 · `location-directory.js`.
- **Logic:** tile with a state guide only → link to the state page. Tile with cities → opens a panel of 10 city cards (anchor `#dd-panel-<state>`). Alaska and Hawaii: "Kit delivery not available", not a link (bg `#f5f3ee`, text `#8a8580`). Hover: border `#3a6958` + `0 8px 24px rgba(26,38,31,.08)`.
- **⚠ Undefined (blocking):** the city panel is **not drawn anywhere** (no markup, position, open/close animation, close control or focus behaviour). Proposed: inline expanding row under the tile's grid row with `aria-expanded` on the tile button, or link to the state page until designed (00 open decision).

### I-57 Popular state chips
- **Section / module:** #17 `hero-split` block `chips` · none (links).
- **Logic:** link to the state page. Hover bg `#edf3f0`.

### I-58 State page "Load more cities"
- **Section / module:** #39 `location-cities` (mode `state`) · ⚠ no module listed in 00 §5 → propose `location-directory.js` or a small `location-cities.js`.
- **Boards:** State/NY (button "Load more cities ↓"), SpecMedia "Load more cities".
- **Logic (spec):** reveals the rest of the state's city cards (5 columns; initially 10), then the button disappears. Prototype: button goes `opacity .5` and reads "All cities shown".
- **⚠ Undefined:** when the button shows (NY has 10 cities and a button; CA has 10 and none), how many are revealed per click, reveal animation (proposed `zzf .5s` like the gallery), focus target after reveal.

### I-59 Permit quick check (City pages)
- **Section / module:** #40 `location-permits` block `quick_check` · ⚠ no module.
- **Boards:** City/Buffalo, CityB/Albany.
- **Drawn:** a static decision tree (Attached? Yes → "A permit is usually required"; No → "Is it more than 30 in. above grade?" → Yes "Permit usually required" / No "Often exempt*").
- **⚠ Undefined:** whether it is interactive at all ("interactive-looking" in 05). Proposed: static figure (`<figure>` with a text alternative). If made interactive, it needs a full design.

### I-60 Whole-card click targets
- **Section / module:** #35 `size-card`, #39 city cards, #38 tiles · `size-grid.js` / `location-directory.js`.
- **Logic:** cards `.k-sdpc-card`, `.k-ss-city`, `.k-dd-card` with one inner `<a>`: clicking any non-link, non-button area triggers that link; cursor pointer. City card hover `translateY(-3px)` + `0 30px 30px rgba(61,43,31,.08)`; media `scale(1.04)`.
- **A11y:** use the "stretched link" CSS pattern (one link, `::after` covering the card) instead of a JS click handler, so middle-click / open-in-new-tab work.

---

## G. Order tracking (A-DIY Hub)

### I-61 Order lookup flow
- **Section / module:** #44 `order-hub` · `order-hub.js`.
- **Boards:** Tracking/MTracking (search screen look), TrackEmpty, TrackBusy, HubInside (working prototype), TrackFound, SpecHub.
- **Trigger:** "ACCESS MY HUB" (`.k-stage-1__btn`) or Enter.
- **States:**
  1. **Empty:** input outline `2px solid #b3261e` + **"Please fill out this field."** (prototype; SpecHub says "the browser asks for it" → use `required` and native validation, or the same copy as a custom message).
  2. **Busy:** button disabled, label **"Searching..."** (prototype 1000–1100 ms; production = worker request to `adiy-order-tracker.a-diy.workers.dev/track?order=N`).
  3. **Not found:** **"Order not found. Please check your order number."** (prototype: order "0000").
  4. **Network failure:** **"Failed to fetch order details. Please try again."**
  5. **Found:** swap to the found view (I-62). **Fulfilled order:** redirect to `efwtrack.com/track/<n>` (I-64).
- **A11y:** labelled input (placeholder "ORDER NUMBER" is not a label); `aria-busy` on the form; messages `role="alert"`; focus the message or the heading of the next view after a swap.
- **⚠ Undefined (blocking, 99 §1):** privacy — an order number alone reveals customer data; whether email is also required. Two different search-screen designs (Tracking vs HubInside); phone found/live views not drawn.

### I-62 Found view: order card, resource cards, View Live Progress
- **Section / module:** #44 · `order-hub.js`.
- **Logic:** order card shows customer, email, phone, date, status, items; missing values read **"N/A"**. Resource cards: download installation guide / footing plan; open video / 3D app in a new tab; a card is omitted when its file/link is missing; the block hides when none. "View Live Progress" swaps to the progress view (no page load).
- **A11y:** new-tab links announce "(opens in a new tab)"; downloads show file type/size.

### I-63 Live progress view
- **Section / module:** #44 · `order-hub.js`.
- **Boards:** TrackDay1/2/3/4/7.
- **Logic (HubInside):** working day d (weekends skipped) → `% = {1:22, 2:45, 3:62, 4:71, 5:85, 6:95, 7:100}`; step 2 when `d ≥ 4`; stages lit (Manufacturing, QA, Packing, On the way) = d1→1, d2→2, d3–5→3, d≥6→4. Lit stage: "✓" + "Reached" (bg `#194636`, white); unlit: number + "Next". Checklists tick at day thresholds (Manufacturing: 1,1,1,2; QA: 2,3,3). Pill "Step 1 of 3" / "Step 2 of 3"; heading "Your deck is now in production." / "Getting your deck ready to ship."; ETA "Estimated: 3 business days" / "Estimate: 3 to 4 business days".
- **A11y:** progress bar `role="progressbar" aria-valuenow aria-valuemin=0 aria-valuemax=100` with a text label; stage list as an ordered list with "completed"/"upcoming" text.
- **⚠ Undefined / conflicts:** SpecHub "Day 3 on: 62 %" vs code day ≥ 4 → step 2; "On the way lights up from 95 %" vs code day ≥ 6 (= 95 %, consistent) but Packing lit on day 3 while the heading says production; holidays; behaviour after 100 % until fulfilment; "Estimate" vs "Estimated"; progress bar fill animation (none drawn).

### I-64 Back to Search and fulfilled redirect
- **Section / module:** #44 · `order-hub.js`.
- **Logic:** "Back to Search" → search view with an **empty** box and cleared errors. Fulfilled orders go straight to the freight tracker (external page).
- **A11y:** focus the order input after Back to Search.

---

## H. Forms

### I-65 Contact form validation
- **Section / module:** #12 `contact-form` (Dawn `{% form 'contact' %}`) · none (server round trip).
- **Boards:** Contact, CoEmpty, CoSent, SpecForms "Contact form".
- **States:**
  - **Spec (production):** only **email** required. Error: **"Please adjust the following:"** + the reason, email box marked. Success: **"Thanks for contacting us. We’ll get back to you as soon as possible."**
  - **Prototype:** all four fields required; empty fields get `outline: 2px solid #b3261e`; message **"Please fill in the marked fields."** above the form; success shows the thank-you text and resets the form.
- **A11y:** labels on all four fields; `aria-invalid` + `aria-describedby` on the marked field; error summary `role="alert"` and focused after reload; success `role="status"`.
- **⚠ Conflict:** required fields (spec: email only; prototype: all). Proposed: email required only (spec, Dawn default).

### I-66 Consultation (project) form
- **Section / module:** #43 `consultation-form` · Klaviyo embed (form id VFGEp4).
- **Logic:** submit → Klaviyo validation → redirect to the thank-you page (`/pages/consultation-thank-you`). Missing or wrong details are marked by Klaviyo.
- **⚠ Undefined:** styling of Klaviyo's error/loading states; in-theme loading indicator.

---

## I. Motion, hover, focus and pressed states

### I-67 Section fade-in-and-rise (reveal)
- **Section / module:** every section (`[data-sec]`); global setting `animations_reveal_on_scroll` · `animations.js` (Dawn, KEEP, retuned).
- **Boards:** StyleFade ("Each section starts 20 px lower and clear. When it comes into view it fades in and rises in 0.6 seconds. It plays once."), Header `fade()`.
- **Logic:** only sections whose top is **below the viewport** at setup are hidden (`opacity: .01`); sections already visible never animate. IntersectionObserver `rootMargin: 0px 0px -50px 0px`; on first intersection: animate `{opacity:.01, transform: translateY(20px)} → {opacity:1, transform:none}`, **600 ms `cubic-bezier(0,0,.3,1)`**, then unobserve (once). Skipped entirely when `prefers-reduced-motion: reduce` or no IntersectionObserver. Prototype starts the setup on the first scroll; production should set up on load.
- **Dawn mapping:** Dawn's `.scroll-trigger.animate--slide-in` already uses `slideIn 600ms cubic-bezier(0,0,.3,1)`, `translateY(2rem)` (= 20 px at Dawn's 10 px rem), `rootMargin 0px 0px -50px 0px`, reduced-motion guard. **Remove Dawn's stagger** (`animation-delay: calc(var(--animation-order) * 75ms)`): the live behaviour animates each section as a whole with no stagger. The 350 ms stagger and "Play again" in StyleFade are demo-only.
- **⚠ Undefined:** whether inner elements (cards, headings) also animate — wireframe: no, sections only; Theme Editor (design mode) must show everything (Dawn handles).

### I-68 Buttons: normal, hover, pressed, focus, disabled
- **Section / module:** snippet `button` (variants) · CSS only.
- **Boards:** StyleButtons ("The live buttons. Move the mouse over any of them"), `wf.css` `.btn`.
- **All live buttons:** `transition: background-color, color, box-shadow, transform .3s ease` (See More `.2s`).

| Variant (snippet) | Normal | Hover | Pressed |
|---|---|---|---|
| `primary` "Build Your Deck" | bg `#194636`, 1 px `#194636`, text `#f3f3f3`, radius 8, padding 0 30, min-h 47, 16/19.2, ls 1 px | Glow (bg `#000`, glow shadow, `translateY(-2px)`, text `#fff`) + inner ring `0 0 0 2px rgba(18,18,18,1)` via `i[data-ps]` | `scale(.98) brightness(.88)` |
| `secondary` "Learn More" | bg `#eff9f5`, 1 px `#194636`, text `#000` | Glow | Pressed |
| `light` (hero) "Build Yours" | bg `#fff`, text `#000`, 500, lh 21.6 | Glow | Pressed |
| `card` "Shop Now →" | bg `#1b4d3e`, radius 6, padding 10 25, 14/25.2 | Glow | Pressed |
| `loadmore` "LOAD MORE" | bg `#eff9f5`, 1 px `#194636`, padding 12 32, 14 px | bg/border `#000`, text `#fff` (no lift) | Pressed |
| `seemore` "See More" | bg `#1e4d3b`, radius 6, padding 12 36, 15/27 600, shadow `0 4px 12px rgba(0,0,0,.15)`, `.2s` | bg `#143528`, `translateY(-2px)` | Pressed |
| dark band "Talk to an Expert" | bg `#1b4d3e`, radius 8, padding 14 28, 14/25.2 500 | Glow | Pressed |
| `textlink` "In-Depth Deck Comparison →" | `#194636`, 14/25.2, underline offset 4 | no change | Pressed |
| `atc` "Add to cart" | bg `#194636`, radius 5, padding 20 0, 22/26.4, 20 px icon | Glow | Pressed |
| Cart "Secure Checkout" | bg `#3a6958` | bg `#194636` (`.2s`) | – |
| Cart "Shop All" pill | `#194636` | `#123327` | – |
| Directory / CTA solid white | white, text `#194636` | bg `#edf3f0` | – |
| CTA outline white | transparent, white border | white bg, text `#194636` | – |

- **Disabled:** `wf.css` `.btn.off`: bg/border `#d5dad8`, text `#59635f`, no lift, no shadow, `cursor: not-allowed`.
- **Focus:** `:focus-visible { outline: 3px solid #7fb39f; outline-offset: 2px }` (wf.css; live boards define none). ⚠ #7fb39f on white is about 2.3:1 — below the 3:1 non-text contrast for a focus indicator on light backgrounds. Proposed: keep #7fb39f on dark surfaces, use `#194636` (2 px, offset 2) on light surfaces (SizeComp boards already use `outline: 2px solid #194636` on `:focus`).
- **⚠ Undefined:** pressed state for the cart buttons; hover on touch devices (proposed: wrap hover rules in `@media (hover: hover)`); 00 open decision to collapse the off-palette greens (99-decisions table) may change these colours.

### I-69 Links: header, footer, inline
- **Header links (#2):** text `#fff` (from `rgba(255,255,255,.75)` on hover per capture); underline element 1 px white at the bottom, `transform: scaleX(0) → scaleX(1)`, `transition: transform .3s` (origin left in `wf.css`); chevron rotates `180deg` `.3s` on Shop. Stays "on" while the mega menu is open (StyleMenu "Mouse over Shop").
- **Footer (#3):** links 13 px 300; hover colour `#a0a0a0`, `.2s`. Social circles hover `opacity: .8`. Legal links `#b3923b`, underline on hover.
- **Inline/body links:** `.lk` `#194636`, underline offset 3; hover `opacity: .7` (`.2s`). Product rating link hover `text-decoration-thickness: .2rem`. Financing link hover underline offset 4.
- **A11y:** links that open new windows (footer socials) carry `aria-label="<Name> (opens in a new window)"` (drawn).
- **⚠ Undefined:** visited styles; focus style per surface (see I-68).

### I-70 Cards: hover
- `a.card` (wf): border `#194636`, shadow `0 2px 10px rgba(25,70,54,.12)` (`.2s`); image `scale(1.03)` (`.5s`).
- Mega card image: `scale(1.03)` `.5s`. Gallery photo: `scale(1.03)` `.3s`. Size card: I-33. City card: I-60. Directory tile: I-56. Cart empty card: I-07. Blog card image `scale(1.02)` `.5s`. Size-page "other sizes" tile hover: border `#194636`, shadow `rgba(25,70,54,.08) 0 2px 10px`.
- **⚠ Undefined:** focus-within equivalent of each hover (proposed: same as hover when the card's link has `:focus-visible`).

### I-71 Loading spinners (shared)
- Cart line: 16 px, 2 px `#d2c4bc` + `#194636` top. ATC: 20 px, 3 px `rgba(255,255,255,.35)` + `#fff` top. Both `rotate(360deg)` `.8s linear infinite`. `wf.css` `.spin`: 18 px, 2.5 px, `1s`. Under reduced motion `wf.css` stops `.spin`; proposed: stop all spinners and keep a visually hidden "Loading" text.

### I-72 Selected-state copying for option groups (implementation note)
- The runtime `group()` helper makes any option set single-select by copying the computed look (background, colour, border colours/widths, box-shadow, font-weight, opacity, outline) of the drawn "active" element onto the clicked one and the "idle" look onto the rest. It is used for: size cards (I-20), colour (I-22), plan cards (I-27), size-grid tabs (I-31), FAQ tabs (I-47), directory region tabs (I-54). **Production:** implement with a state class / `aria-pressed` / `:checked` and the explicit values listed in each entry — not by copying computed styles.

---

## Undefined or conflicting items (summary)

| # | Item | Entry |
|---|---|---|
| 1 | Focus trap, initial focus, focus return and scroll lock for overlays (cart drawer, phone menu, lightbox) — none in the wireframe | global, I-04, I-06, I-39 |
| 2 | Visible focus styles on live boards (only wf.css #7fb39f, which fails 3:1 on white) | I-68 |
| 3 | Mega menu keyboard / touch behaviour and hover-intent delay | I-03 |
| 4 | Phone menu close animation, overlay, tap-outside, Shop level as accordion vs slide panel | I-04 |
| 5 | Cart drawer close animation (`cartx` flag has no keyframe) | I-06 |
| 6 | Cart over-limit message placement; per-line vs all-line busy | I-08, I-10 |
| 7 | Delivery estimate: holidays, cross-month format, cut-off time | I-11 |
| 8 | WINTER discount row: auto-applied in cart or not | I-11 |
| 9 | Chat: theme pill vs Gorgias launcher, offsets, fallback | I-05 |
| 10 | Header search entry point not drawn | I-16 |
| 11 | Product thumbnails: lightbox (live) vs change main photo (spec) | I-18 |
| 12 | Material switch keeps size or not | I-19 |
| 13 | Series group height animation | I-21 |
| 14 | Composite colour control may not ship (content decision) | I-22 |
| 15 | Clipboard failure state | I-23 |
| 16 | Split ETA for Pay in 6 / 8 | I-27 |
| 17 | Sale timer after end | I-28 |
| 18 | Sticky ATC bar: position, animation, thresholds, copy — nothing drawn | I-29 |
| 19 | Size-grid sort list (runtime vs BySize) | I-32 |
| 20 | Size card swatch effect | I-33 |
| 21 | Size-page payment options: 5 (spec) vs 3 (prototype) | I-34 |
| 22 | Video carousel: arrow end states, keyboard, seekable progress | I-35 |
| 23 | Autoplay videos: pause control, reduced motion | I-37, I-43, I-44 |
| 24 | Gallery Show less: remove all (Main) vs one group (spec) | I-38 |
| 25 | Lightbox: Esc / arrow keys / swipe / counter | I-39 |
| 26 | Reviews "load more" / paging on the Reviews page; expand mode | I-40 |
| 27 | Read More: masonry relayout, exclusivity | I-41 |
| 28 | Review video cards on touch | I-42 |
| 29 | Logo bar pause control | I-43 |
| 30 | Marquee pause on hover/touch, speed range | I-44 |
| 31 | Phone hero strip: snap, indicator, autoplay | I-45 |
| 32 | Comparison-table scroller has no module in 00 §5 | I-46 |
| 33 | FAQ tabs phone layout and keyboard | I-47 |
| 34 | FAQ exclusivity on State/City/Financing; +/− transition | I-49, I-50 |
| 35 | Directory FAQ: scroll-spy offset, counts while filtering, auto-open matches | I-52 |
| 36 | Directory search: submit-and-jump (prototype) vs filter-as-you-type (spec), copy | I-53 |
| 37 | Directory toggle animation; toggle + search combined | I-55 |
| 38 | **City panel not designed** | I-56 |
| 39 | Load more cities: when shown, step, module | I-58 |
| 40 | Permit quick check: static or interactive | I-59 |
| 41 | Tracking: privacy/backend, empty-field handling, two search designs, phone views | I-61 |
| 42 | Tracking progress rules (step change day, past 100 %, holidays, wording) | I-63 |
| 43 | Contact form required fields (spec vs prototype) | I-65 |
| 44 | Klaviyo message styling (newsletter, consultation) | I-15, I-66 |
| 45 | Hover on touch devices; card focus-within styles | I-68, I-70 |
| 46 | Reduced motion beyond the reveal (videos, rotator, marquee, smooth scroll) | global |
