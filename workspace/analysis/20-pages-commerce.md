# 20 – Commerce pages: page → template → section plan

Scope: Home, global chrome (header, menus, cart drawer, footer), DeckKits, BySize, ByMaterial, material pages, size pages, Cart, Search, 404, Product (standard / reserve / split + states). Sources: 01–04 reports + `data-sec` lists of the raw boards.

**Section names are provisional.** `00-section-library.md` did not exist when this was written. Names use kebab-case and match the names proposed in 02/03/04. Rename them to the canonical library when it lands. ⚠ = a section with the same or a similar name exists elsewhere but its design differs subtly (see §B).

Conventions:
- `#` = order in the JSON template. "H" = heading level that the wireframe renders (→ recommended level, where it differs).
- Data-source abbreviations: **S** = section setting, **B** = blocks, **G** = global theme setting (`settings_schema`), **MF** = metafield, **MO** = metaobject, **P/V** = product/variant object, **L** = locale string.
- Every page is Header group → sections → `consultant-cta-banner` → Footer group, unless stated otherwise. No board in the wireframe shows a visible breadcrumb (grep for "breadcrumb" finds nothing).
- URLs are proposals (a-diy.com is blocked from this session); confirm them and plan redirects.

---

## A. Global chrome (section groups, not templates)

### Header (desktop, normal + home + mega menu) — all URLs — `sections/header-group.json`
| # | section | blocks (type ×count) | H | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `announcement-bar` | rating ×1, message ×1, chat ×1, phone ×1 | none | S + G (phone, chat); rating/count from shop MF `reviews.rating/count` or the review app | D: 3 zones, sale text shown. M: stars + count + 2 icons only; sale text and labels hidden | Header.dc.html, HeaderM.dc.html (imports, no data-sec) |
| 2 | `header` | mega_card ×2 (each with 4 spec items: image + text) | mega titles render `<h3>` → change to `<p>` | S: logo, 2 link_lists (left/right), cart label/icon, home-transparent toggle + colours, scroll threshold 60 | D: split nav + centred logo + mega menu on hover. M: hamburger + logo + cart; mega cards reused in the drawer | Header, HShop |
| – | `cart-drawer` (snippet/section) | – | "YOUR CART (n)" `<h2>`, line titles `<h3>` | cart object + S (copy, promo) + G (code, threshold) | D max 500px, M max 360px; same copy | see Cart drawer block |

- H1 source: none (the header must never output an H1).
- JSON-LD: `Organization` + `WebSite` (+ `SearchAction`) in `layout/theme.liquid`, read from G.
- Interactions/states: sticky wrapper with a 119/116px spacer. Past 60px of scroll the announcement fades out (.2s), the block lifts about 41px (.25s), the home bar goes #292a29 → #194636 (.4s), and the mega menu closes. The mega menu opens on hover of Shop or the panel and closes 160ms after the mouse leaves; the chevron turns 180°; a missing photo shows a grey placeholder. The underline grows on link hover. The cart button opens the drawer (href fallback `/cart`). Count bubble "(n)" is hidden at 0. Home variant: dark bar over the hero (hero `margin-top:-150px`); phone has **no** dark variant.
- Open questions: does the mega panel need a "Shop all" link (it has none)? Mega titles "Composite Deck Kit" (D) vs "Composite Deck" (M): keep both via a "mobile title" field? Review count source (1,865 vs 1,866 on some phone boards).

### Phone menu (MMenu closed / MMenu2 Shop open) — all URLs — part of `header`
| # | section | blocks | H | data source | desktop vs mobile | ref |
|---|---|---|---|---|---|---|
| 1 | `header` → mobile drawer | reuses mega_card ×2; 2 contact buttons | card titles `<h3>` → `<p>` | S: `mobile_menu` link_list (adds "Track Your Order"), phone label, chat label | M only. Drawer drops below the header (top 58), slides in from the left over .3s | MMenu, MMenu2 |

- Interactions: hamburger ↔ X; "Shop" is a `<details>` that opens the 2 cards (image 340×200, specs in a 2-column grid, full-width "Shop Now" without an arrow).
- Open questions: Shop row: link or toggle only? (Spec: "opens a second menu level".)

### Cart drawer — overlay on all URLs — snippet `cart-drawer.liquid` (Dawn) + settings in `header`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | top strip | – | – | S (text, tel link) | M 11px, nowrap, sticky | CartOne |
| 2 | title bar | – | `<h2>` "YOUR CART (n)" | `cart.item_count` | – | CartOne |
| 3a | empty state | deck_card ×2 | `<h2>` "Your Cart is Empty" | S (2 cards: image, label, link) + button | M margins 15/15/30 | CartEmpty, MCart0 |
| 3b | line items | – | `<h3>` title | cart lines; options, `properties` (reserve month), selling plan name | – | CartOne, CartTwo, MCart1 |
| 4 | promo box | – | – | G: code, amount, free-ship threshold 4000; delivery = JS +10–14 business days | – | CartOne vs CartSmall |
| 4r | reserve box (replaces 4) | – | – | line property month; product tag/handle for the reserve product | – | (spec) |
| 5 | total box | – | – | `cart.total_price`, discount rows from `cart.cart_level_discount_applications`; Affirm logo S | M checkout 16px | CartOne |

- H1: none. JSON-LD: none.
- States to build: empty; 1 line ("+ Free Shipping" when total ≥ $4,000); 2 lines (count = all units); under $4,000 (no "+ Free Shipping"); busy (spinner replaces the line price, CartBusy); error (red box "There was an error while updating your cart. Please try again.", old qty kept, CartErr); quantity limit (L "You can only add [number] of this item to your cart."); reserve line (promo hidden, "Estimated Pre-order Delivery"); split line ("12 x 12 / Pay in 4", price = instalment); opened after ATC (PAdded). Close with X, overlay or Esc. Remove has no confirm. Checkout is disabled when the cart is empty.
- Open questions: is "December 24–28" computed client-side (time zone, holidays)? Does the WINTER row show only after the code is applied at checkout? Shopify does not apply a code in the cart unless you use `/discount/WINTER` or the Cart API `discountCodes`. Decide which.

### Footer (+ newsletter states, floating chat) — all URLs — `sections/footer-group.json`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `footer` | newsletter ×1, social ×1, link_column ×3, contact_column ×1, legal ×1 | `<h3>` newsletter, `<h4>` columns → `<p>`/`<h2>` styled | S + G (socials, email, phone, address); `shop.enabled_payment_types` | D: 4-column grid, legal bar in a row. M: one centred column, all open (no accordions), 44px tap targets | Footer, FooterM, NewsEmpty, NewsDone |
| 2 | `floating-chat` (or the chat app's embed) | – | – | S (label), app | D: right edge; M: `right:max(16px,50vw-179px)` | HeaderM (chat pill), SpecHeader |

- Newsletter states: empty → "This field is required"; invalid → "Please enter a valid email address."; success → "Thanks for subscribing!" and the field clears. The form is Klaviyo, so decide between the Klaviyo embed and a Shopify `customer` form styled to match.
- Open questions: "Terms of Services" typo; footer `<h4>` headings break the outline; payment icon list.

---

## B. Shared sections that look alike but differ (⚠ register)

| Name A (where) | Name B (where) | Difference | Build as |
|---|---|---|---|
| `feature-icons-bar` (Home: 4 items, plain #F7F9FA band, padding 50, 14px text, phone marquee 20s) | same (DeckKits: 5 items in a #E9E9E9 pill, radius 16, 13px, line-1 500 weight, outer bg #F8F8F8) | style "pill" vs "plain", item count | one section, `style` select + colour settings |
| `kit-comparison-cards` (Home/FAQ/ThankYou: 4 icon features per card, badge #1B4D3E, h3 26px) | `deck-comparison` (DeckKits: 6 icon + `<h4>` + text features, badge #1B3D2F, h3 22px, button 255px "SHOP NOW →" uppercase, card height 1637) | content density and type scale | two sections (or one with a `layout: compact/detailed` setting) |
| `reviews-wall` (Home/product: heading "The Deck Gets The Compliments…", 99 / ~70 cards, button "See More") | `reviews-wall` (ByMaterial/Material/Size: "Real A-DIY Deck Reviews", 103 cards, button "More Reviews", text 16px vs 18px) | heading, card set, button label, body size | one section; labels in S, card filter in S |
| `video-carousel` (Home/product: "Every Deck Has a Story", 16 videos, padding 56 top) | `video-carousel` (Material/Size: "Real A-DIY Deck Builds…", 15 videos, no top padding; MSplitComp/MReserveComp show captions) | copy, video list, padding, captions | one section; `show_captions` toggle, padding settings |
| `media-with-text` "A Deck So Easy" (video, 2 features, 2 buttons) | `media-with-text` Financing (image, eyebrow-as-H2, disclaimer) | different blocks | one section, blocks |
| `tailored-space` (Material/Size `tailored`) | `multicolumn` (product `multicolumn_rWxgmR`) | **identical CSS** (h2 40/52, h3 24/36) under two names | one section |
| `size-card-grid` (BySize: tiles without border, no toolbar rule, count margin 18 0 20) | same (Material: tiles with a 1px border, toolbar border-bottom, count margin 0) | 3 small style deltas | one section + `variant` setting |
| `size-tiles` (Material: tiles → size pages) | same, "current page" mode (Size: current tile filled green, "This page" tag; others → **product page**) | link target, current state | one section, `mode` setting |
| `faq-tabs` (Home/product, 7 tabs, centred) | `faq-aside` (Material/Size, aside box + plus icons, 12/14 Q&As) | different design | two sections |
| `video-feature` (DeckKits/product, #3A6958 band) | – | same on both | one |
| `consultant-cta-banner` | – | identical everywhere | one (footer group with an off switch, or in each template) |
| Search/404/Cart buttons (#121212, Dawn style) | site buttons (#194636) | 404/Cart/Search keep Dawn's black button | decide: restyle to brand or keep 1:1 |

---

## C. Pages

### Home — `/` — `templates/index.json`
| # | section | blocks (type ×count) | H | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `hero-banner` | slide ×3 (M), button ×1 | **H1** "Meet Your New Favorite Place" | S: desktop image, mobile slides, text, overlap toggle | D: one 1440×804.5 collage. M: 3-image swipe slider 390×724; H1 56 → 34 | Main/MMain `image_banner` |
| 2 | `feature-icons-bar` ⚠ | item ×4 | none | B | D: 4-column grid. M: infinite marquee (20s) | `feature_icons_bar_g8dW8t` |
| 3 | `press-logo-bar` | logo ×3 | none (blockquote) | B or MO `press_mention` | D: 3 logos visible. M: 2 visible, the track slides | `logo_bar_YaqFDM` |
| 4 | `media-with-text` ⚠ | heading ×1 (2 lines), feature ×2, buttons ×1 (2) | H2 (wireframe: 2× H2 → one H2 + span) | S + B; video file | D: row-reverse (video right). M: column-reverse, stacked buttons | `image_with_text_WPrWpk` |
| 5 | `kit-comparison-cards` ⚠ | card ×2 (4 features each) | H2 + H3 ×2 | P (price_min "From", url) + product MF (badge, features) | D: 2 × 640 cards. M: horizontal scroller with a custom draggable scrollbar | `comparison_cards_i9fVnQ` |
| 6 | `media-with-text` ⚠ (financing) | eyebrow, heading, richtext | eyebrow H2 → `<p>`; H2 | S | D: image right. M: text above image | `image_with_text_LqDRXM` |
| 7 | `video-carousel` ⚠ | video ×16 (or MO list) | H2 | MO `customer_video` | D: arrows top right. M: arrows below the track, 270×490 cards | `video_carousel_Fe9ewP` |
| 8 | `photo-gallery` | photo ×28 (or MO) | H2 | MO `gallery_photo` / B | D: 5-column mosaic, featured tile alternates left/right. M: 2 columns, featured 2×2, no mirroring | `real_life_gallery_cBDXVt` |
| 9 | `reviews-wall` ⚠ | – | H2 | MO `review` + shop MF summary | D: 4-column masonry. M: 1 column; collapsed at 1000px with a fade | `verified_reviews_wall_new_A44Cdr` |
| 10 | `faq-tabs` | (MO list `faq`, 7 tabs, 19 Q&As) | H2 | MO `faq` | M: tabs wrap, min-h 44 | `tabbed_faq_accordion_wXDX99` |
| 11 | `consultant-cta-banner` | – | H2 | S | M: stacked, centred | `consultant_cta_banner_qfpJDQ` |

- H1: hero heading (S, tag select defaulting to h1). Breadcrumbs: no.
- JSON-LD: `Organization`, `WebSite` (layout); `FAQPage` from the FAQ section; no `AggregateRating` unless the review data is real.
- Interactions: hero image must load eager with `fetchpriority=high` (the wireframe lazy-loads it); press logos auto-advance every 3s and pause on hover; the "A Deck So Easy" video autoplays when ≥20% is in view; carousel play/mute/progress with one video at a time; gallery LOAD MORE / SHOW LESS + lightbox; review videos play on hover; Read More ↔ Read Less; FAQ tab swap (fade .35s) with independent toggles, all closed; fade-in-and-rise on every section.
- Open questions: hidden "maintenance" badge spacer on the wood card; Trustpilot bar colours (off-palette); "pre-cut" in 4 reviews; FAQ "pedestal feet" vs Tuff Blocks; "colour choice" vs the Amazon Grey-only rule.

### Deck kits (Shop all) — `/collections/deck-kits` (proposed; the target of "Shop All", 404 and Continue shopping) — `templates/collection.deck-kits.json`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `rich-text-intro` | heading ×2, text ×1 | **H2 ×2 (no H1)** → set first to H1 via a tag setting | S (or `collection.title`/`description`) | M: column 320, h2 28 / 22 | DeckKits/MDeckKits `rich_text_PhdpyR` |
| 2 | `feature-icons-bar` ⚠ (pill style) | item ×5 | none | B | D: static row in a grey pill. M: ticker (duplicated items) | `feature_icons_bar_2_QPfVGQ` |
| 3 | `deck-comparison` ⚠ | card ×2, feature ×6 per card | H3 cards, H4 features (→ H2 / H3) | P (from price, url) + B or product MF | D: 2 × 637.5 cards. M: horizontal scroller + custom scrollbar | `deck_comparison_rfM8Xr` |
| 4 | `video-feature` | – | H2 | S: video, poster | M: media 388 wide | `video_6dQyqG` |
| 5 | `consultant-cta-banner` | – | H2 | S | stacked | `consultant_cta_banner_qfpJDQ` |

- H1: **missing in the wireframe.** Proposal: the `rich-text-intro` heading tag setting set to h1, with "Which deck is right for you?" as the H1 text (or `collection.title`). Breadcrumbs: no.
- JSON-LD: `CollectionPage` + `ItemList` (2 products); `BreadcrumbList` (Home › Deck Kits) optional.
- Interactions: ticker (CSS, stops under reduced motion); card scroller with a draggable thumb; video click-to-play (button "Load video: …"); card hover glow.
- Open questions: collection template vs page template (the template does not render `collection.products`); invisible "Best Selling" badge; heading order h2 → h3 → h4.

### Deck kits by size — `/pages/deck-kits-by-size` — `templates/page.by-size.json`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `size-card-grid` ⚠ (variant "hub") | usp ×4, tab ×4 (All 24 / Wood 15 / Composite 9 / Compact 6) | **H1** "Deck Kits by Size"; card titles H2 ×24 (→ H3, or keep) | MO list `deck_size` (24) → V price/compare_at; G promo (code, amount, eligibility) | D: 4-column grid, tabs + sort in one row. M: 1 column, tabs scroll sideways (bleed), full-width select, USPs 2×2 | BySize/MBySize `main`; states SzComp, SzK |
| 2 | `consultant-cta-banner` | – | H2 | S | | |

- H1: S (heading + tag). Breadcrumbs: no (the eyebrow "Shop by size" is plain text).
- JSON-LD: `CollectionPage` + `ItemList` of 24 size-page URLs; `BreadcrumbList` optional.
- Interactions/states: tabs filter and update the count (SzComp = Composite, SzK = Compact); sort (5 options); empty text "No deck kits to show yet."; swatch click moves the outline (composite cards); card hover lifts 3px with image zoom; whole card is clickable; "Save $500", the was-price and "with code WINTER" are hidden when the size has no promo.
- Open questions: sort labels (spec "Featured…" vs wireframe "Recommended…"); swatches show Forest Wood; Compact filter rule (width < 12); price = variant price − promo amount, computed in Liquid; build-label rule conflicts with the size pages.

### Deck kits by material — `/pages/deck-kits-by-material` — `templates/page.by-material.json`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `material-split-cards` | card ×2 | **H1** "Deck Kits by Material"; card titles (div) | S + MO `deck_material` (from price via product) | D: 2 × 633×520 overlay cards. M: 1 column 342×360 | ByMaterial `main` (part 1) |
| 2 | `material-compare-table` | row ×8 | H2 "How the two deck kits differ" | B (label, wood, composite) | D: 3-column table. M: 2 columns, row label spans above, material name repeated in cells | `main` part 2 |
| 3 | `material-decision-cards` | card ×2 (4 bullets + button) | H2 + H3 ×2 | B | M: stacked, padding 24 | `main` part 3 |
| 4 | `kit-promise-band` | item ×4 | H2 | B | D: 4 columns. M: 1 column | `main` part 4 |
| 5 | `reviews-wall` ⚠ (variant "real reviews") | – | H2 | MO `review` | 4 columns / 1 column | `reviews` |
| 6 | `consultant-cta-banner` | | H2 | | | |

- Sections 1–4 are one `data-sec="main"` in the wireframe; when split, set a top margin of 88px (D) / 56px (M).
- H1: S in section 1. Breadcrumbs: no. JSON-LD: `ItemList` (2 material pages), `BreadcrumbList` optional.
- Interactions: card hover image scale(1.04) .6s; reviews wall as Home.
- Open questions: the comparison table says "Amazon Gray or Forest Wood" and "Two factory colors" (colour rule); "Tuff Block footings" wording.

### Material pages (wood, composite) — `/pages/pressure-treated-deck-kits`, `/pages/composite-deck-kits` — `templates/page.material.json` (one template, page MF `custom.material` → MO `deck_material`)
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `size-card-grid` ⚠ (variant "material") | usp ×4, tab ×2 (wood: All 15 / Compact 6; comp: All 9) | **H1** "Pressure-Treated Wood Deck Kits" / "Composite Deck Kits"; card H2 ×15/9 | MO `deck_material.sizes` → `deck_size` → V | as BySize; tiles bordered | MaterialPage/MaterialComp `main` |
| 2 | `material-crosslink` | – | H2 | MO (sibling material) | D: 295/985 split card. M: 1 column, image 340×149 | `crosslink` |
| 3 | `size-tiles` ⚠ (mode "list") | group ×2 (Standard, Compact; comp has 1), CTA box | H2 + H3 groups + H3 CTA | MO sizes; tile → **size page** | D: 3 columns. M: 1 column | `sizes` |
| 4 | `kit-inclusions` | crate item ×4/5, spec row ×13 | H2, H3 ×2, H4 items | MO `kit_item`, `spec_row` | D: image/text 2 columns, crate 4 columns, specs `<dl>` 2 columns. M: all 1 column | `kit` |
| 5 | `deck-layers` | layer ×5 (title, text, x, y) | H2 + H3 ×5 | MO `layer` | D: diagram + list with SVG leader lines and hotspots. M: image on top, bordered list, **no leader lines** | `layers` |
| 6 | `video-carousel` ⚠ | video ×15 | H2 | MO `video_story` | as Home | `video_carousel` |
| 7 | `tailored-space` (= product `multicolumn`) | card ×2, button | H2 + H3 ×2 | S/B | M: stacked | `tailored` |
| 8 | `reviews-wall` ⚠ | – | H2 | MO `review` | | `reviews` |
| 9 | `build-timeline` | step ×4 | H2 + H3 ×4 | MO (per material: step 4 warranty) | D: 4 columns. M: 2×2 | `timeline` |
| 10 | `faq-aside` | (MO list ×12) | H2; aside H3; questions H3 | MO `faq_item` via `deck_material.faqs` | D: 440 aside / 762 list. M: 1 column | `faq` |
| 11 | `consultant-cta-banner` | | H2 | | | |

- Order differs from the size pages: here `layers` comes before `video_carousel`.
- H1: `deck_material.h1` (dynamic source). Breadcrumbs: no visible ones, but the eyebrow "Shop by material" links to ByMaterial (a de-facto parent link). JSON-LD: `CollectionPage` + `ItemList` (size pages), `FAQPage`, `BreadcrumbList` (Home › By Material › Wood).
- Interactions: tabs/sort as BySize; tile hover; FAQ plus icon rotates 45°, all closed; layer hotspots (static); carousel.
- Open questions: MaterialComp FAQ says wood starts at "$4,899" (elsewhere $3,699); composite copy names Forest Wood; "Pressure-Treated deck FAQ" capitalisation; spec rows "Tuff Block foundation blocks".

### Size pages (24: 15 wood + 9 composite) — `/pages/deck-sizes/12x12-pressure-treated-deck` (metaobject web page; prefix TBD) — `templates/metaobject/deck_size.json` (fallback `page.size.json` + page MF `custom.deck_size`)
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `size-hero` (anchor `#buy`) | eyebrow, title, intro, colour select (comp), price, promo code, financing, payment-options toggle, buy buttons, more-sizes link | **H1** "12×12 Pressure-Treated Deck" | `metaobject.h1`, V (price, compare_at, available), G promo, S financing months | D: text 651 / image 591. M: image first (`order:-1`), H1 32 | SizePage/SizeComp `hero`; state SzPay |
| 2 | `material-crosslink` | – | H2 | `deck_size.sibling` (hidden when blank: compact) | as Material | `crosslink` |
| 3 | `stat-band` | stat ×4 | none (use `<p>`) | MO (area, build stat, load, warranty) | D: 4 columns. M: 2×2, values 28px | `numbers` |
| 4 | `fit-ideas` | idea ×3, quote ×1 | H2 + H3 ×3 | MO `fit_idea` list + `review` ref | D: 3 cards. M: 1 column | `fits` |
| 5 | `video-carousel` ⚠ | video ×15 | H2 | MO | | `video_carousel` |
| 6 | `size-tiles` ⚠ (mode "current") | groups, CTA box, see-all link | H2 + H3 | MO sizes; tile → **product page with the variant preselected**; current tile not a link | | `sizes` |
| 7 | `kit-inclusions` | crate items, spec rows (+4 size rows, + add-ons row) | H2, H3, H4 | MO; button → `#buy` | | `kit` |
| 8 | `deck-layers` | layer ×5 | H2 + H3 | MO (per-size heading/intro) | | `layers` |
| 9 | `tailored-space` | card ×2 | H2 + H3 | S | | `tailored` |
| 10 | `reviews-wall` ⚠ | – | H2 | MO `review` | | `reviews` |
| 11 | `build-timeline` | step ×4 | H2 + H3 | MO (step 1 per size) | | `timeline` |
| 12 | `faq-aside` | (MO ×14) | H2/H3 | `deck_size.faqs` | | `faq` |
| 13 | `consultant-cta-banner` | | H2 | | | |

- H1: `deck_size.h1` (or built from size + material). Breadcrumbs: no visible ones. JSON-LD: `Product` + `Offer` from the referenced variant (price, availability, url), `FAQPage`, `BreadcrumbList` (Home › Material › Size); `AggregateRating` only if the data is real.
- Interactions/states: copy code (tooltip "Copied", .15s); "See payment options" toggle (SzPay; chevron rotates); composite colour `<select>` switches the variant; add to cart → spinner → drawer (same JS as the PDP); compact sizes without promo hide the promo line and compute financing on the full price; sold-out variant → "Sold out" (not drawn; reuse the PDP state).
- Open questions: URLs and redirects (metaobject pages vs pages); 3 vs 5 payment options; "Pay Month With Affirm"; build-time rule; the wood 12×12 FAQ contains composite answers; crosslink "25-year warranty on the structure"; size tiles → product vs size page.

### Cart (full) — `/cart` — `templates/cart.json`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `main-cart-items` | – | **H1** "Your cart" | cart | D: table (Product / Quantity / Total). M: grid 102/1fr/1fr/auto, qty under details, "Total" visually hidden | Cart/MCart `cart-items` |
| 2 | `main-cart-footer` | subtotal, buttons | H2 "Estimated total" | cart + dynamic checkout | D: right column 350. M: full width | `cart-footer` |
| 3 | `consultant-cta-banner` | | H2 | | | |

- H1: L/S. Breadcrumbs: no. JSON-LD: none (noindex is Dawn's default for cart).
- Interactions: +/− and remove (Dawn `cart-items` JS); line options "Size (ft): 12 x 12", "Color: Amazon Gray"; "shipping" links to the shipping policy; Shop Pay / Google Pay buttons. Busy/error states are the same as the drawer (Dawn's `cart-errors`).
- Open questions: the page uses Dawn's black #121212 button and H1 56/700 (not brand green); does the page show the promo/delivery box (the drawer does, the page doesn't)?

### Cart (empty) — `/cart` — `templates/cart.json` (same, empty branch)
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `main-cart-items` (empty branch) | – | **H1** "Your cart is empty" | L | padding 90/110, centred | CartPEmpty |
| 2 | `consultant-cta-banner` | | H2 | | | |

- Button "Continue shopping" → Deck kits. The footer is hidden. Open question: the drawer's empty state offers 2 deck cards; should the page do the same (wireframe: no)?

### Search (results / no results) — `/search?q=` — `templates/search.json`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `main-search` | – | **H1** "Search results"; H2 "Filter:", "Sort by:", "4 results"; H3 cards | `search.results`, `search.filters` | D: 4 × 319 cards, inline facets. M: "Filter and sort" drawer, 2 columns × 178 | Search, SearchNone, MSearch `main` |
| 2 | `consultant-cta-banner` | | H2 | | | |

- Breadcrumbs: no. JSON-LD: none (results page noindex).
- Interactions/states: Enter or the icon submits; X clears; Availability filter with a removable chip; options with 0 results greyed out (opacity .4); sort (Relevance / price ↑ / price ↓); article cards with a "Blog" pill; no-results line "No results found for “[word]”. Check the spelling or use a different word or phrase." (no facets or grid).
- Open questions: the header has no search icon, so where is the entry point (predictive search)?

### 404 — any missing URL — `templates/404.json`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `main-404` | – | p "404", **H1** "Page not found" | L | H1 56 → 34 | NotFound/MNotFound `main` |
| 2 | `consultant-cta-banner` | | H2 | | | |

- "Continue shopping" → Deck kits. JSON-LD: none. Open question: Dawn black button vs brand green.

### Product — standard (Wood, Composite) — `/products/<wood-handle>`, `/products/<composite-handle>` — `templates/product.json`
| # | section | blocks (type ×count) | H | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `main-product` (`purchase_mode: standard`) | trust_badges ×1 (4), gallery (media + 5 lightbox tiles), rating, eyebrow, title, subtitle, price (+free-ship badge), promo_code, financing (3 providers), material_switch, variant_picker (series groups), color_picker (comp), delivery_estimate, buy_buttons, affirm_line, sale_timer, help_card, collapsible_tab ×3, sticky_bar | **H1** product title; delivery/help/accordion titles are H2 in the wireframe (→ `<p>`/H2 in order) | P/V (price, media, options, `featured_media`), product MF (`subtitle`, `eyebrow`, `trust_badges`, `material_siblings`, `product_details`), variant MF (`series`, `promo_eligible`), G (promo, timer end, threshold, phone) | D: gallery 780 + buy box. M: one column, swipe slider, timer the same; trust row position the same | ProductWood/ProductComposite `main` |
| 2 | `outdoor-moments` | card ×3 (video, H3, text) | H2 + H3 ×3 | B (video files) | D: 3 columns. M: 2-column grid | `outdoor_moments_cbeyy9` |
| 3 | `media-with-text` ⚠ (financing) | eyebrow, heading, richtext | 2× H2 → 1 | S | as Home | `image_with_text_LqDRXM` |
| 4 | `video-feature` | – | H2 | S | | `video_6dQyqG` |
| 5 | `product-specs` | spec ×6, included ×4 | H2 "Product Details" (dup with the accordion), H3 ×2, H4 items | product MF `custom.specs`, `custom.included` (MO lists) | D: image 595 / content 715, specs 2 columns, included 4 columns. M: 1 column | `product_details_specs_ffcgeN` |
| 6 | `tailored-space` (wireframe `multicolumn`) | card ×2 | H2 + H3 | S | | `multicolumn_rWxgmR` |
| 7 | `video-carousel` ⚠ | video ×16 | H2 | MO | | `video_carousel_Fe9ewP` |
| 8 | `comparison-table` | column ×3, row ×5 | H2; H3 columns (first is an empty logo H3 → fix) | B / MO `comparison_row` | D: 3 columns × 417. M: same 3 columns in a sideways scroller | `comparison_table_FdTdct` |
| 9 | `reviews-wall` ⚠ | – | H2 | MO `review` (filter by product?) | | `verified_reviews_wall_new_A44Cdr` |
| 10 | `faq-tabs` | (MO ×19) | H2 | MO `faq` | | `tabbed_faq_accordion_wXDX99` |
| 11 | `consultant-cta-banner` | | H2 | | | |

- H1: `product.title` ("Wood Deck" / "Composite Deck"). Breadcrumbs: no visible ones → JSON-LD only.
- JSON-LD: `Product` + `Offer` per variant (`priceValidUntil` only while a sale shows), `BreadcrumbList` (Home › Deck Kits › product), `FAQPage`; `AggregateRating` only from real review-app data; `VideoObject` optional.
- Interactions/states: size click → price, WINTER price, Affirm /mo, URL `?variant=`, slider jumps to the variant image (PSize); Compact group opens (PCompact; badge hidden under $4,000; promo hidden); "Show more" ↔ "Hide" payments (PFin); copy code "Copied!" for 1.8s (PCopy); accordions (PAcc/PShip/PWarr; all closed on load); ATC spinner for 900ms (PAdding) → drawer opens (PAdded); **sold out** → button "Sold out" disabled + sticky "Sold Out" (PSold); **error** → Shopify message under the button, drawer stays closed (PError); timer counts to 2026-12-20 23:59 America/New_York and stops at zero; sticky bar appears when the main button leaves the screen (phone: after a small scroll); material switch goes to the sibling product; gallery lightbox.
- Open questions: Forest Wood swatch (colour rule); "Treated & Kilin Dried Lumber" typo; composite pages show wood-only specs text; free-shipping badge threshold vs cart rule (both $4,000; keep one setting).

### Product — reserve ($250) — `/products/<reserve-wood>`, `/products/<reserve-composite>` (or the same product with this template) — `templates/product.reserve.json`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `main-product` (`purchase_mode: reserve`) | as standard **minus** subtitle, price, promo_code, financing, delivery_estimate, affirm_line, sale_timer; **plus** reserve_form (deck price, due today, month picker 12 cells, agreement + T&C link, error), "More payment options" link, in-flow sticky card | H1 product title | P/V; deck price = promo price of the twin variant (MF or G); deposit product/variant ref; month → line item property | M: **no rating line**, trust row moved below the help card, no in-flow card | ProductReserve/ReserveComp `main` |
| 2–11 | same 10 below-fold sections as standard | | | | | identical data-secs |

- H1/breadcrumbs/JSON-LD: as standard; the `Offer` should describe the deck, not the $250 deposit (or omit it; ask).
- States: no month + ATC → red box "Please select an estimated delivery month." + scroll (PResErr; spec also says a red border); month picked → green cell, error cleared (PResOk); Compact open (PCompReserve/MPCompReserve); cart line "$250 / … Deck Kit" + "Delivery {month}"; drawer promo is replaced by "Estimated Pre-order Delivery".
- Open questions: composite deck price $5,400 vs the computed $5,200; sticky card "10-Year Warranty" / "100-Day Money Back" (facts appear nowhere else); accordion version C uses "pre-cut", "2 x 6 Joists" and "Deck blocks"; one product with a deposit variant, or a separate product?

### Product — split payments — `/products/<split-wood>`, `/products/<split-composite>` — `templates/product.split.json`
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `main-product` (`purchase_mode: split`) | as standard **minus** promo_code, financing, free-ship badge, affirm_line, sale_timer; **plus** payment_plans (4 radio cards: Pay in full −5%, 4 (default), 6, 8) + note, in-flow card | H1 | `product.selling_plan_groups` (radios are `name="selling_plan"`), V; ETA per plan (S or MF) | M: same; MSplitComp has hidden "Regular price/Sale price/Payment plan" labels and video captions | ProductSplit/SplitComp `main` |
| 2–11 | same 10 below-fold sections | | | | | |

- Step numbering shifts: wood "Step 3: Choose Your Payment Plan", composite "Step 4" (after colour). Render the step number from a counter, not hard-coded text.
- States: Pay in full → delivery "December 24–28" + "In stock…" (PSplitFull); Pay in 8 → "Ships after your final payment" (PSplit8); Compact open (PCompSplit); the step is hidden when no plan applies; cart line "12 x 12 / Pay in 4" priced per instalment.
- Open questions: delivery date for 6 and 8 payments is undefined (stays "March 25–31, 2027"); is "Pay in full −5%" a selling-plan price adjustment?; same sticky-card fact issues as reserve.

### Product states (sold-out / error / adding / added) — same URLs — blocks in `main-product` (no template)
| # | section | blocks | H | data source | D vs M | ref |
|---|---|---|---|---|---|---|
| 1 | `main-product` → buy_buttons + sticky_bar | – | – | `variant.available`; `/cart/add.js` error `description` | same | PAdding, PAdded, PSold, PError (OldProduct-based) |

- Sold out: button label "Sold out", disabled style; sticky bar mirrors it; size card still selectable. Error: text under the button, no drawer. Do not build OldProduct.
- Open question: should sold-out size cards look different in the picker? (Not drawn.)

---

## D. Template inventory

| Template file | Pages served |
|---|---|
| `templates/index.json` | Home |
| `templates/collection.deck-kits.json` | Deck kits (Shop all) |
| `templates/page.by-size.json` | Deck kits by size |
| `templates/page.by-material.json` | Deck kits by material |
| `templates/page.material.json` | Wood + Composite material pages (2) |
| `templates/metaobject/deck_size.json` (fallback `page.size.json`) | 24 size pages |
| `templates/cart.json` | Cart full + empty |
| `templates/search.json` | Search results + no results |
| `templates/404.json` | 404 |
| `templates/product.json` | Wood, Composite (standard) |
| `templates/product.reserve.json` | Reserve wood/composite |
| `templates/product.split.json` | Split wood/composite |
| `sections/header-group.json` | announcement-bar, header (+ phone menu, mega menu), cart drawer settings |
| `sections/footer-group.json` | footer, floating-chat (optional `consultant-cta-banner` here instead of in every template) |

12 JSON templates + 2 section groups. This file has 18 page/board blocks: 4 chrome blocks in §A, and in §C 13 page blocks plus 1 product-states block. Together they serve 32 fixed URLs (Home, Shop all, By size, By material, 2 material pages, 24 size pages, cart, search), the 404, and 2–6 product URLs depending on whether reserve/split are separate products.

## E. Cross-page issues to settle before building
1. **Colour rule vs wireframe:** "Forest Wood" appears in BySize swatches, the size-hero select, product Step 3, the ByMaterial table, material copy and the FAQ. The spelling is "Gray" while the rule says "Grey". This blocks `color_picker`, the swatches and cart option text.
2. **H1 on Deck kits is missing**, and several sections emit heading levels that break the outline: H2 pairs, empty H3s, H4 under H2, `<h2>` card titles ×24, and header/footer H3/H4. Add a heading-tag setting to every section.
3. **Promo price is not Liquid-native:** "or $4,399 with code WINTER", "Save $500" and the cart's WINTER row need a theme-setting rule (code, amount, eligibility per variant MF) plus a cart-discount strategy.
4. **The same section names hide different designs** (§B): feature-icons-bar, reviews-wall, video-carousel, size-card-grid, size-tiles, and the comparison cards. The library must define the variants explicitly so the work is not built twice or built 1:1 wrong.
5. **URL plan:** collection vs page for Shop all, metaobject pages vs `page.size` for the 24 sizes, and whether reserve/split are separate products. All need live-site URLs and redirects, which could not be verified here.
