# A-DIY Shopify theme

Online Store 2.0 theme for A-DIY deck kits, built on Dawn 16.2.0 (branch `restructure`).
Every statement here was checked against the theme files (last full pass: fae6b4c, docs6, 2026-12-16). Where the store data is not there yet, this README says so.
What changed in the live-parity pass (docs5 → docs6) and how to use the new settings: [§2.7](#27-settings-added-in-the-live-parity-pass).

Other docs:
- [`docs/LAUNCH.md`](docs/LAUNCH.md): what to do in Shopify Admin before and at go-live (the checklist).
- [`docs/LAUNCH-RUNBOOK.md`](docs/LAUNCH-RUNBOOK.md): the timed launch-day plan (blockers, mutations, file renames, rollback).
- [`docs/CONTENT-CHECKLIST.md`](docs/CONTENT-CHECKLIST.md): the store content (photos, texts, decisions) still needed, page by page.

Contents
1. [File structure](#1-file-structure)
2. [Global settings](#2-global-settings)
3. [Sections](#3-sections)
4. [Snippets](#4-snippets)
5. [Data model (metaobjects and metafields)](#5-data-model-metaobjects-and-metafields)
6. [How-to guides (Shopify Admin)](#6-how-to-guides-shopify-admin)
7. [Standards](#7-standards)
8. [Known gaps](#8-known-gaps)
9. [Developer QA tools](#9-developer-qa-tools)

---

## 1. File structure

The Dawn cleanup removed 211 files: 121 unused Dawn sections, snippets and assets, and 90 non-English locale files. The theme is English only.
There are no `templates/customers/*` files. The store does not use classic customer accounts; the customer area is the A-DIY Hub (`/pages/tracking`, section `order-hub`).

```
layout/       theme.liquid, theme.landing.liquid, password.liquid
templates/    48 files: 46 JSON templates (9 of them alias copies, see §1.2) + robots.txt.liquid + gift_card.liquid (Shopify requires Liquid there)
sections/     61 sections + 3 section groups (header-group, footer-group, landing-group)
snippets/     86 snippets
assets/       166 files: adiy-tokens.css, base.css, section-*.css, component-*.css, adiy-*.js, Dawn JS, icons
config/       settings_schema.json, settings_data.json (preset "A-DIY")
locales/      en.default.json, en.default.schema.json (nothing else)
docs/         LAUNCH.md, LAUNCH-RUNBOOK.md, CONTENT-CHECKLIST.md
.theme-check.yml   extends theme-check:recommended
```

Every Liquid file starts with a top comment (`{% comment %}` or, for kept Dawn snippets, `{% doc %}`): what the file is, which templates or files use it, and what it depends on. Keep it true when you change a file; `devnotes-check` ([§9](#9-developer-qa-tools)) fails a file without one.

### 1.1 Layouts

| File | What it does |
|---|---|
| `layout/theme.liquid` | Default layout: `layout-head`, `{% sections 'header-group' %}`, `<main>` with the page content, `{% sections 'footer-group' %}`, `{% section 'cart-drawer' %}`, `layout-scripts`. The layout prints `{{ content_for_layout }}` itself (Shopify rejects a layout without it on upload): it captures it and passes it to `layout-content`, which drops duplicate JSON-LD |
| `layout/theme.landing.liquid` | The two landing pages (`page.how-to-build-a-deck`, `page.why-customers-choose-adiy`, set with `"layout": "theme.landing"`). Same head, content and scripts, keeps the cart drawer, no header or footer group. It renders `landing-group` (editor name "Landing shared bar", type `custom.landing`), which is empty: each landing template starts with its own `landing-topbar`, which can also be moved into the group when one wording should serve every landing page |
| `layout/password.liquid` | Password page: tokens, `head-styles`, `main-password-header`, `main-password-footer`, its own `noindex` |

### 1.2 Templates

| Template | Serves |
|---|---|
| `index` | Home |
| `product` / `product.250-products` / `product.split-payments` | Deck kits. One section (`main-product`) in three purchase modes: standard, reserve ($250 deposit), split payments |
| `collection.deck-size-master` | The 24 size pages (one collection per size) |
| `collection.deck-material` | The 2 material pages (pressure-treated wood, composite) |
| `collection.deck-material-hub` | Shop by material hub |
| `collection.deck-sizes` | Shop by size (`deck-kits-by-size`) |
| `collection.deck-kits` | `deck-kits` collection (needs reassigning at launch: it is on the default template today, see LAUNCH) |
| `collection`, `list-collections`, `search`, `cart`, `404`, `blog`, `article`, `password`, `gift_card` | Standard Shopify pages |
| `page.state-seo` | All `/pages/deck-builders-<state>` pages |
| `page.city-seo` | All `/pages/deck-builders-<city>-<abbr>` pages |
| `page.deck-builders-near-me` | Directory of state guides |
| `page.deck-type` + 7 aliases | The 7 deck-type pages (backyard, DIY, floating, mobile home, patio, platform, prefab). **Aliases** (exact copies, same sections and settings): `page.backyard-deck`, `page.DIY-Deck-Kits`, `page.floating-deck-kits`, `page.deck-kits-for-mobile-home`, `page.patio-deck-kits`, `page.outdoorplatform`, `page.pre-fabricated`. They carry the suffixes the live pages already use, so those pages render correctly the moment the theme is published. **Edit all 8 together** (or reassign the pages to `deck-type` and stop using the aliases) |
| `page.policy` + 2 aliases | The 8 policy pages under `/pages/`. Aliases `page.informatic-pages` (privacy, refund, terms, shipping, accessibility) and `page.page` (warranty, deposit terms) are copies of `page.policy`, kept identical. `data-sharing-opt-out` has no suffix and must be set to `policy` at launch |
| `page.tracking` | A-DIY Hub / order tracking |
| `page.how-to-build-a-deck`, `page.why-customers-choose-adiy` | Landing pages (landing layout) |
| `page.about-us`, `page.contact-us`, `page.dc-ty-page`, `page.deck-financing`, `page.deck-vs-patio`, `page.faq`, `page.free-design-consultation`, `page.modular-rv-deck`, `page.partners`, `page.reviews`, `page.why-a-diy`, `page` | One content page each (`page` is the default: title + content) |
| `robots.txt.liquid` | `/robots.txt`: Shopify's default rules, plus the same rules repeated for named AI crawlers (GPTBot, ClaudeBot, PerplexityBot …) |

### 1.3 Assets

| Pattern | Purpose |
|---|---|
| `adiy-tokens.css` | **The only file with colour values.** Palette, type scale, spacing, paddings, containers, radius, shadows, motion, focus ring, scheme classes. Loaded first |
| `base.css` | Dawn base still needed by kept Dawn modules, plus the A-DIY base layer (type, containers, buttons, stars, breadcrumbs, the non-blocking CSS rule) |
| `section-<name>.css` | One stylesheet per section, printed by `snippets/section-css`. `section-content.css` is shared by `main-page`, `main-article`, `article-faq` |
| `component-*.css`, `snippet-*.css` | Shared component styles (`component-form.css`: Dawn form fields, split out of `base.css`); `snippet-deck-price.css` and `snippet-kit-card.css` are loaded by their snippet |
| `policy.css` | Shopify's own `/policies/*` pages (loaded only when `request.page_type == 'policy'`) |
| `adiy-*.js` | One custom element per job, loaded with `defer` by the section that needs it: accordion, affirm, carousel, chat, consultation-form, contact-form, gallery, mega-menu, purchase, reviews-wall, rte, share, sticky-header, tabs, video-card, video-toggle |
| `adiy-affirm.js` | Loaded by `snippets/affirm-promo`: sets `_affirm_config` from `affirm_public_key`, loads Affirm's `affirm.js` once and refreshes the "as low as" message when the amount changes |
| `adiy-editor.js` | Theme editor only (loaded by `layout-scripts` when `request.design_mode`): on block/section select it opens the selected FAQ item, product tab or filter tab, scrolls carousels to the card, pauses the logo rotator and icon-strip marquee, reveals hidden gallery groups, opens the mega menu panel and the cart drawer; on `section:load` it re-attaches the header cart icon and the sticky header's announcement observer |
| Other A-DIY JS | `comparison-table.js`, `deck-layers.js`, `delivery-estimate.js`, `faq-filter.js`, `location-directory.js`, `order-hub.js`, `size-grid.js`; `bulk-add.js` (Dawn bulk-add, split out of `global.js`, loaded only by the quick-order sections) |
| `section-fluid.css` | The "Scale with screen width" rules shared by the 11 sections that have `fluid_scale` ([§2.7](#27-settings-added-in-the-live-parity-pass)) |
| Dawn JS kept | `global.js` (shared helpers), `product-global.js` (`<slider-component>`, `<variant-selects>`, `<product-recommendations>`; loaded by main-product only), `cart.js`, `cart-drawer.js`, `product-form.js`, `product-info.js`, `media-gallery.js`, `predictive-search.js`, `facets.js` and the other Dawn scripts that cart, product and search still need |

### 1.4 Snippets added since the first README

| Snippet | Job |
|---|---|
| `section-css` | Prints a section's stylesheet. Blocking only for the first two sections of the template and of the header group, static sections, and in the theme editor. Others load non-blocking (`media="print"` swapped on load, `<noscript>` fallback); `base.css` hides that section until its CSS is in, so nothing jumps |
| `stars-sprite` | The 5-star shape as one SVG `<symbol>` per page (from `layout-scripts`); every `stars` instance uses it |
| `deck-sale` | **The one price rule.** Returns base, sale, discount, monthly, monthly sale and promo-live for a variant. Used by `deck-price`, `promo-line`, `reserve-form`, `size-card`, `pdp-material-switch`, `json-ld-product`, `size-hero` |
| `material-context` | Finds the material entry of a deck page (see [§5.3](#53-deck-pages)) |
| `review-tokens` | Replaces `[rating]` / `[count]` with the global review settings |
| `location-context` | Finds the state and city of a location page: `state~~city~~abbr~~state_url~~state_handle` |
| `location-crumbs` | Breadcrumb trail for state and city pages (used by `hero-split` and `image-banner`) |
| `layout-content` | Prints the page content and keeps only the first FAQPage and the first ItemList JSON-LD block |
| `json-ld-*` | Structured data: organization, website (once per page from `layout-head`), product (ProductGroup for multi-variant products), faq, itemlist (inside CollectionPage on collections), breadcrumbs, article; since docs6 also `json-ld-video` (VideoObject from video carousels), `json-ld-page-article` (Article on state and city pages), `json-ld-local-business` (LocalBusiness on the home page) and `json-ld-hours` (hours text → OpeningHoursSpecification) |
| `location-directory-panel` | The per-state city panel of the directory (the city-count pill opens a list of every city guide of that state) |
| `deck-extra` | Finds the `deck_size_extra` entry of a size or material entry (collection `custom.deck_size_extra`, else the entry with the same handle). See [§5.3](#53-deck-pages) |
| `metafield-source` | Prints a metafield of the template's resource, following reference fields (`custom.deck_size.quote_text`, `city_seo.hero_intro`). Used by the `*_source` settings, see [§2.6](#26-theme-editor-conventions) |
| `dawn-scheme` | Turns an A-DIY scheme name (`white`, `surface`, `brand-soft`, `brand`, `ink`) into Dawn's `scheme-1` … `scheme-5` class for the kept Dawn sections |
| `editor-note` | Grey note printed only in the theme editor where a section has no data and would render nothing |
| `affirm-promo` | Affirm's live "as low as" message for one amount (main-product via `payment-options`, size-hero, hero-split price card) |
| `state-not-served` | Says whether a state is in Theme settings > `states_not_served` (default "Alaska") or has `delivery_available` = false. Used by location-directory, hero-split chips, location-cities nearby chips |
| `video-toggle` | Pause / play button for muted looping videos (WCAG 2.2.2), used by image-with-text and multicolumn |
| `layout-standard-events` | Shopify's standard-events module (`cdn.shopify.com/storefront/standard-events.js`). Printed in the head on `/cart` only; on every other page right before the cart drawer, with a `modulepreload` in the head, so theme scripts do not wait for that second origin (52979b0) |
| `cart-line-property` | Prints a cart line property in the cart and the drawer: escapes values, links uploads only for https / `/` values, shows the reserve month (`YYYY-MM`) as "January 2027" |

---

## 2. Global settings

Theme settings (`config/settings_schema.json`). Groups and ids:

| Group | Setting ids |
|---|---|
| Logo and favicon | `logo`, `logo_width`, `logo_footer`, `favicon` |
| Colours | `color_brand`, `color_brand_soft`, `color_ink`, `color_text`, `color_muted`, `color_muted_on_dark`, `color_surface`, `color_white`, `color_line`, `color_error`, `color_error_soft` (no Dawn `color_schemes`: see [§2.1](#21-colour-palette)) |
| Typography | `type_header_font`, `type_heading_weight`, `type_body_font` (Outfit) |
| Layout | `page_width`, `page_gutter`, `page_gutter_mobile` (side padding), `animations_reveal_on_scroll`, `animations_reveal_scope`, `animations_reveal_stagger` |
| Buttons | `button_radius`, `button_radius_landing`, `button_hover_glow` |
| Social media | `social_facebook_link`, `social_instagram_link`, `social_tiktok_link`, `social_youtube_link`, `social_twitter_link` (X), `social_pinterest_link` (footer icons, password footer, Organization `sameAs`) |
| Contact and chat | `phone_display`, `phone_tel`, `email`, `partners_email`, `contact_address`, `partner_apply_url`, `partner_login_url`, `chat_provider`, `chat_selector`, `chat_fallback_link` |
| Promotion and announcement | `promo_enabled`, `announcement_text`, `promo_code`, `promo_amount`, `promo_products`, `free_shipping_threshold` |
| Cart and delivery | `cart_type`, `show_vendor`, `show_cart_note`, `delivery_min_days`, `delivery_max_days`, `affirm_public_key`, `affirm_logo_color`, `states_not_served` |
| Reserve and split payments | `reserve_deposit`, `reserve_months_ahead`, `reserve_current_month`, `reserve_min_days`, `reserve_products`, `reserve_terms_page`, `reserve_error_text`, `split_default_plan`, `split_eta_text` |
| Reviews summary | `rating_value`, `rating_count`, `rating_distribution`, `reviews_page`, `rating_product_source` |
| Search | `predictive_search_enabled`, `predictive_search_show_vendor`, `predictive_search_show_price` |
| Product cards (collection and search) | `card_style`, `card_text_alignment`, `card_color_scheme`, `collection_card_*`, `blog_card_*`, `badge_position`, `sale_badge_color_scheme`, `sold_out_badge_color_scheme`, `currency_code_enabled` (scheme selects use the 5 named schemes) |
| SEO and structured data | `seo_org_name`, `seo_legal_name`, `seo_org_logo`, `seo_share_image`, `seo_same_as`; Product offer shipping and returns: `seo_ship_country`, `seo_ship_excluded_regions`, `seo_ship_days_min`, `seo_ship_days_max`, `seo_ship_rate`, `seo_return_days`, `seo_return_fees` (nothing is emitted while `seo_ship_country` is empty); `seo_support_hours`, `seo_author_url`, `seo_collection_itemlist_auto`, `seo_breadcrumbs_auto`; Local business: `seo_local_type`, `seo_local_address`, `seo_local_hours`, `seo_local_lat`, `seo_local_lng`, `seo_local_price_range` |
| Analytics | `ahrefs_key` (Ahrefs Web Analytics, printed by `layout-head`) |
| Customer accounts | `customer_account_menu` (the header account icon is off: `show_account: false`) |

`snippets/layout-scripts` passes chat, phone, delivery, promo, financing, reserve and split values to JS as `window.adiySettings`.

**Unused settings.** Every global setting is read by the theme. Unused ones were removed in the standards passes (among them Dawn's `color_schemes`, `promo_badge`, `promo_price_note`, `promo_eligible_note`, `delivery_label`, `shipping_line`, `financing_apr_text`, `cart_drawer_collection`, `cart_color_scheme`, `tracking_phone`).

### 2.1 Colour palette

The palette has **11 colours**. They live in `assets/adiy-tokens.css` and can be changed in Theme settings > Colours (`snippets/head-styles` prints the overrides).

| Token | Setting | Value | Use |
|---|---|---|---|
| `--c-brand` | `color_brand` | `#194636` | Greens, links, stars, rating bars, primary buttons, header bar |
| `--c-brand-soft` | `color_brand_soft` | `#eff9f5` | Mint tints, chips, secondary buttons |
| `--c-ink` | `color_ink` | `#000000` | Footer, CTA banner, primary hover |
| `--c-text` | `color_text` | `#121212` | Headings and body text |
| `--c-muted` | `color_muted` | `#6f6f6f` | Secondary text on light backgrounds |
| `--c-muted-on-dark` | `color_muted_on_dark` | `#a0a0a0` | Secondary text on ink |
| `--c-line` | `color_line` | `#e0e0e0` | Borders, dividers |
| `--c-surface` | `color_surface` | `#f5f5f5` | Grey page and band backgrounds |
| `--c-white` | `color_white` | `#ffffff` | White |
| `--c-error` | `color_error` | `#b3261e` | Error text and borders |
| `--c-error-soft` | `color_error_soft` | `#fdecea` | Error backgrounds |

Derived values: transparency of a palette colour, **only these 10** (all in `adiy-tokens.css`; no other alpha value, `rgba()` or `color-mix()` anywhere else):

| Token | Value | Use |
|---|---|---|
| `--c-body` | text 75% | Body copy on light backgrounds |
| `--c-muted-on-brand` | white 80% | Secondary text on brand/ink/photo scrims (`#a0a0a0` fails contrast on brand) |
| `--c-line-on-dark` | white 15% | Borders, dividers and raised chips on brand/ink |
| `--c-tint-on-dark` | white 8% | Subtle panels and icon tiles on brand/ink |
| `--c-tint` | ink 4% | Subtle fills on light backgrounds (= surface on white), hairline frames around photos and video |
| `--c-shadow` | ink 10% | Every drop shadow (`--sh-*` tokens only set geometry) |
| `--c-overlay` | ink 50% | Drawer/modal backdrop, dark chips on photos |
| `--c-scrim` | ink 60% | Photo gradients behind white text, video controls |
| `--c-backdrop` | ink 90% | Full-screen photo lightbox backdrop (GalBox `.9`) |
| `--scheme-veil` | scheme background 85% | Scheme colour laid over a photo (image banner fade, reviews fade) |

`--c-placeholder` (= surface) names empty image boxes. Borders on light backgrounds are always `--c-line` (frames drawn over a photo use `--c-tint`, so they never show as a light ring). Dawn CSS keeps its `rgb(var(--color-*))` triplets; `head-styles` prints them from the palette settings.
Check: `palette-check` ([§9](#9-developer-qa-tools)) fails on any colour literal outside `adiy-tokens.css`.

**Colour schemes: 5 named schemes, no scheme editor.** Every section (A-DIY and kept Dawn) and the card settings have a `color_scheme` select with the same five values: `white`, `surface`, `brand-soft`, `brand`, `ink`. There is no Theme settings > Colour schemes group (Dawn's `color_schemes` setting was removed), so a merchant cannot create an off-palette scheme.
- A-DIY sections add the class `scheme-<value>` (in `adiy-tokens.css`), which sets `--scheme-bg`, `--scheme-text`, `--scheme-body`, `--scheme-muted`, `--scheme-line`, `--scheme-link`, `--scheme-veil` and the button variables.
- Kept Dawn sections and cards (search, collection banner and grid, password header and footer, email signup, custom-liquid; `card-product`, `card-collection`, `article-card`, `price`, `quick-order-list`) print Dawn's class through `snippets/dawn-scheme`: white → `scheme-1`, surface → `scheme-2`, brand → `scheme-3`, ink → `scheme-4`, brand-soft → `scheme-5`. `snippets/head-styles` prints `.color-scheme-1` … `-5` from the palette settings.

**Rule: no new colours.** Do not add hues, shades or colour settings. Pick one of the 11 or one of the 10 derived tokens above. Hover goes brand → ink. Focus ring: 2px solid brand, 2px offset (white on ink or brand).

### 2.2 Reviews

| Setting | Value now | Used for |
|---|---|---|
| `rating_value` | `4.8` | `[rating]` token, rating summaries, stars in the announcement bar |
| `rating_count` | `30,215` | `[count]` token, "Based on [count] reviews" |
| `rating_distribution` | `91,9,0,0,0` | Distribution bars (5 to 1 stars) when a section has no bar values |
| `reviews_page` | – | Link of the rating in the announcement bar |
| `rating_product_source` | `storewide` | Rating line on product pages: the store-wide values above (owner decision) or `product` = the product's own `reviews.rating` only |

- These are the live site numbers. Copy never types them: it uses `[rating]` and `[count]` (snippet `review-tokens` in announcement-bar, landing-topbar, landing-reviews, icon-strip, stat-band, hero-split; `review-summary` in reviews-wall).
- An empty setting hides the whole sentence on the storefront and shows `[To be supplied]` in the editor.
- These values are marketing copy only. They never reach JSON-LD. Product AggregateRating comes only from the product metafields `reviews.rating` / `reviews.rating_count` (left out when the product has no own reviews), even though product pages show the store-wide rating.

### 2.3 Phone

| Setting | Value now | Used for |
|---|---|---|
| `phone_display` | `+1 (786) 358-2872` | The one visible number: announcement bar, header drawer, footer, help cards, CTA buttons, consultation form |
| `phone_tel` | `+17863582872` | `tel:` links and Organization JSON-LD |

- `[phone]` in text is replaced by `phone_display`: announcement-bar phone label, footer contact text, cta-banner button labels and text, multicolumn card text.
- Sections that have their own phone fields leave them empty, so the global number is used. One exception: the City template's CTA phone line types the live wording "1 (786) 358-2872" ([§6.8](#68-change-the-phone-number-the-review-numbers-or-the-address)).
- `tel:` links follow `phone_tel`: in the footer contact text a link to just `tel:` is filled with it, and cta-banner buttons have the link source **Use the store phone** (Directory CTA).

### 2.4 Promotion switch

- `promo_enabled` (**default off**) turns every sale element on or off at once: sale prices, promo lines with the copy-code button, the cart drawer promo line, the sale message in the announcement bar (message blocks with "Sale message" ticked), and promo values in `window.adiySettings`.
- While it is off, every page shows regular prices only. The sale wording stays in place for the next sale:
  - announcement bar: the message block text, else `announcement_text`;
  - cart drawer: section `cart-drawer` setting `promo_text` (`[amount]` = `promo_amount`, `[code]` = `promo_code`; needs `promo_amount`) and `free_shipping_text`;
  - product and size pages: the promo block / setting texts of `main-product` and `size-hero`.
- **Free shipping is separate from the promotion switch.** `free_shipping_threshold` (whole dollars) has no default: **blank or 0 = off**, and no free-shipping badge, cart drawer line (`cart-drawer` section `free_shipping_text`), PDP badge, `deck-price` note or JS value shows anywhere. Standard shipping is $199 (owner decision); free shipping is an offer setting, off by default, so the theme ships with the threshold blank. Set it only while a free-shipping offer runs (see [§6.9](#69-run-a-sale)).
- **Shipping in structured data** (Theme settings > SEO and structured data): `seo_ship_rate` = `199` (default) is the Offer `shippingRate`; `seo_ship_days_min` / `_max` give 10–14 business days; `seo_ship_excluded_regions` (default `AK`; `AK,HI` in settings_data since 43afc77, because the directory shows Hawaii as not delivered) adds a second shipping entry marked `doesNotShip` for those state codes. Keep it in step with `states_not_served` and the `city_seo_state` `delivery_available` values. The $250 reserve deposit products get no shipping or return markup, by design.
- The rule is in `snippets/deck-sale`:
  - Promotion is live when `promo_enabled` is on and a code exists (product metafield `custom.promo_code`, else `promo_code`).
  - Discount = variant metafield `custom.discount_value` (money or number, dollars); else `promo_amount`, but only for products in `promo_products`.
  - Sale price = price − discount, only if 0 < discount < price.
- The theme only shows the sale. The real discount is the code in Shopify Discounts. See [§6.9](#69-run-a-sale).

### 2.5 Financing, delivery, chat

- **Affirm** (owner decision): product, size and financing pages show Affirm's own live "as low as" message, never a monthly amount computed by the theme. `snippets/affirm-promo` prints the element with the amount in cents; `assets/adiy-affirm.js` loads Affirm's script with the public key `affirm_public_key` (default = the live site's key) and logo colour `affirm_logo_color`. If Affirm does not load, the line stays empty at its reserved height. Affirm's own cart-drawer app embed stays off.
- Financing months: the theme setting was removed (it showed nothing). `deck-sale` uses 24 months for its `monthly` value unless a `months` param is passed.
- `delivery_min_days` / `delivery_max_days` (10 / 14 business days): delivery estimate in the cart drawer, on product pages and on size pages. Counted like the live site: business days become calendar days (+2 for every whole 5), an end on a weekend moves to Monday, and the range prints as "December 30 – January 4" (month names, no year). The browser recounts it, so cached pages stay current (`snippets/delivery-estimate`, `assets/delivery-estimate.js`).
- `states_not_served` (Cart and delivery, default `Alaska`): comma list of state names A-DIY does not serve (keep `seo_ship_excluded_regions` = the same states as codes, e.g. `AK`). They show as "not served" with no link in the state directory, its search index and ItemList JSON-LD, the popular-state chips and the nearby-state chips (`snippets/state-not-served`).
- Chat: every `#chat` link or `[data-chat]` button opens Gorgias (`assets/adiy-chat.js`). If the chat app is not loaded, it goes to the first of: the button's own fallback, **`chat_fallback_link`** (now `/pages/contact-us`), the header's fallback, `tel:` phone, `mailto:` email, the contact page.


### 2.6 Theme editor conventions

- **Developer notes.** Every input setting has a `label` and an `info` line, and section settings are grouped under `header` settings (checked by `devnotes-check`).
- **`visible_if`.** About 200 settings only show when they apply (e.g. `comparison-table` table width only for the table layout, `location-permits` state fields only for the state layout). Rules may only reference settings of the same section or block (checked by `visible-if-check`).
- **Editor notes.** A section with no data renders nothing on the storefront; in the editor it prints `snippets/editor-note` (a grey "[To be supplied] …" note) so it can still be found and selected.
- **`*_source` settings.** Shopify cannot bind a dynamic source to a textarea, or to a path more than one reference deep. Those settings have a sibling text setting ending in `_source` (`heading_source`, `text_source`, `quote_source`, `button_source`, `button_link_source`, `list_source`, `quote_text_source`) that takes a metafield path such as `city_seo.hero_intro` or `custom.deck_size.twin.collection.url`; when filled, `snippets/metafield-source` prints that value instead of the setting. Used by image-banner, cta-banner, hero-split, rich-text, multicolumn and image-with-text. (`faq-accordion` `contact_email_source` and `kit-inclusions` `specs_source` are ordinary selects, not metafield paths.)
- **Menus typed by handle.** A section may have only one `link_list` setting (Shopify upload rule), so the header's `menu_left` is a menu picker and `menu_right` / `menu_mobile` are **text settings holding a menu handle** (now `a-diy-header-right`, `a-diy-header-mobile`). The menus must exist in Online Store > Navigation with exactly those handles; an empty `menu_right` splits the left menu.
- **Button size presets.** Every section that renders buttons (before-after, comparison-table, cta-banner, faq-accordion, hero-split, image-banner, image-with-text, kit-inclusions, location-permits, multicolumn, product-cards, rich-text, size-grid, steps) has a **Button size** setting (`button_size`). It applies to primary, secondary, light, outline and pill buttons; text links, card, load-more, see-more and Add to cart keep their own size. Values (from the wireframe): `default` Standard 47 px, `caps` Location caps 53 px (State, City), `caps_spaced` 51 px (State comparison), `caps_square` 53 px (material and size pages), `caps_square_s` 48 px (crosslink), `pill_l` 54 px (Financing, RV), `pill_l_caps` 56 px (RV steps), `pill_xl` 58 px / `pill_m` 53 px (Deck vs Patio), `text_l` / `text_s` 47 px (Why A-DIY bands / About cards), `wide` 54 px (Contact). Classes `btn--sized btn--size-<value>` in `base.css`; `snippets/button` also takes a `button_size` parameter.
- **`assets/adiy-editor.js`** (loaded by `layout-scripts` only when `request.design_mode`): when a block or section is selected in the sidebar it opens the FAQ tab / accordion item / product tab, applies a size-grid filter tab, scrolls carousels to the card, pauses the logo rotator and icon-strip marquee, reveals hidden gallery groups, opens the mega menu and the cart drawer; on `section:load` it re-attaches the header cart icon and the sticky header's observer.
- **Folded options.** Some old on/off checkboxes were folded into one select, so a section has fewer settings that can conflict. Multicolumn: **Card style** "Plain with a thin border" (`plain-bordered`, was `card_border`; Consultation) and "Side-by-side panels (contained)" (`split-panels-contained`: rounded panels inside the page width, was `split-panels` + `panels_contained`; Why A-DIY); **Layout** "Heading above, image beside text in each card" (`side-image`: photo left, text right on desktop, was `side_image`). Choose the value; there is no separate checkbox any more.

### 2.7 Settings added in the live-parity pass

The docs5 → docs6 commits (8cdfa79..fae6b4c) matched the theme to a-diy.com page by page. Almost every change is a **new setting whose default keeps the old look**; the live values are set only in the templates that need them. Where to find each one and how to use it:

**Theme settings (Online Store › Themes › Customize › Theme settings)**

| Setting | Where | What it does | Set now |
|---|---|---|---|
| **Side padding** (`page_gutter`, `page_gutter_mobile`) | Layout | Space between the screen edge and the content, 750 px and wider / phones. Full-width bands are not affected | 50 / 15 px (as live) |
| **Reveal on scroll** (`animations_reveal_on_scroll`) + **What reveals** (`animations_reveal_scope`) + **Delay between blocks** (`animations_reveal_stagger`) | Layout | "Like a-diy.com": only the banner, image-with-text, rich-text blocks, the product summary and gallery and blog posts fade / slide in (0.6 s), on load when on screen, else when scrolled into view; everything else stays still. "Every section": each section rises as a whole. Skipped for reduced motion and in the editor | On, Like a-diy.com, 75 ms |
| **Offer the current month** (`reserve_current_month`), **Minimum lead time** (`reserve_min_days`) | Reserve and split payments | The reserve month picker offers the current month through current + `reserve_months_ahead` − 1 (12 → Dec 2026 – Nov 2027 in December 2026). Current month off = start next month. Lead time over 30 days starts two months out | On, 30 days |
| **Customer service hours** (`seo_support_hours`) | SEO and structured data | Organization `contactPoint` hours. One line per range: `Mo,Tu,We,Th,Fr 09:00-17:00` | Mon–Fri 9–5 |
| **Article author page** (`seo_author_url`) | SEO and structured data | Optional author URL in blog post structured data (the author name is each article's Author) | blank |
| **Add a product list to collection pages** (`seo_collection_itemlist_auto`), **Add breadcrumbs where a page has none** (`seo_breadcrumbs_auto`) | SEO and structured data | Structured data only, as on live: CollectionPage + ItemList on collections without one; Home › title BreadcrumbList on pages without one | both on |
| **Local business** (`seo_local_type`, `seo_local_address`, `seo_local_hours`, `seo_local_lat`, `seo_local_lng`, `seo_local_price_range`) | SEO and structured data › Local business | LocalBusiness JSON-LD on the home page, replacing TinySEO's "store" block. Type "None" turns it off. Empty address = Contact › Address (`contact_address`); empty hours / geo / price range are left out | **On**: Local business, address = `contact_address` "53 Knightsbridge Rd Suite 204, Piscataway, NJ 08854" (owner-confirmed; the old TinySEO block said 45B Enterprise Ave, Secaucus), hours Mon–Fri 09:00–17:00, price range "$3,699 - $12,799", no geo |

**Section settings (theme editor, on the section or block)**

| Setting | Section / block | What it does | Set now |
|---|---|---|---|
| **Scale with screen width** (`fluid_scale`) | before-after, comparison-table, faq-accordion, hero-split, image-banner, image-with-text, multicolumn, photo-gallery, product-cards, rich-text, steps | On screens 750–1919 px wide, spacing, headings, text and photo heights shrink with the screen width (down to phone sizes), like the 1920 px-wide live landing pages. Off = fixed desktop sizes. Turn it on for every section of a page, not one | On in Financing, Deck vs Patio and RV decks only |
| **Scaled frame (desktop)** (`fluid_frame`, shows only with Scale on) | faq-accordion | **Landing**: up to 1360 px, 380 px heading column (RV, Deck vs Patio). **Wide**: up to 1440 px with 40 px margins, 420 px heading column, 18 px answers (Financing) | Wide on Financing; Landing elsewhere |
| **Edge-to-edge strip** (`strip_edge`) + photo heights (`strip_height`, `strip_height_mobile`) | photo-gallery, layout Strip | Photos fill the full screen width with no gaps at a fixed height (280 px; phones 2 per row at 180 px). Off = square tiles inside the margins | How to build a deck |
| **Sticky buy bar** (block `assurance_card`): **Float at the bottom of the screen** (`sticky`), **Show the card on phones** (`show_mobile`), **Show the phone bar** (`mobile_bar`), **Bar badge** (`bar_badge`), **Show the selected size** (`bar_show_size`), **Bar button label** (`bar_button_label`) | main-product | The warranty card ("5-Year Structural Warranty · 30-Day Money Back", price, Add to cart) floats 20 px above the bottom of the screen while the main Add to cart is off screen. The phone bar slides up from the bottom once the buy box has scrolled past (badge, size, button). Both buttons submit the main buy-box form, so the reserve month check and line-item properties are the same | Reserve: card + phone bar ("Reserve Your Deck"). Split: card only. Standard kits: no block |
| **Learn More opens** (`learn_action`) + pop-up texts (`popup_title`, `popup_text`, `popup_button`, `popup_close_aria`, `popup_note`) | main-product, block "Financing (show more)" | "Pop-up" opens the live **BUILD NOW, PAY LATER** window (title, line, CLOSE button, small print). "Each row's link" goes to the lender links instead | Pop-up (standard product template) |
| **Photo click** (`image_zoom`) | main-product | "No zoom" (live): clicking the main photo does nothing. "Open lightbox": full-screen viewer. Video and 3D media always open | No zoom |
| **Star boxes (Trustpilot style)** (`boxed_stars`) | main-product, block Rating | Five brand-green squares with a white star (live). Off = plain green stars | On |
| **Star image** (`star_image`) | announcement-bar, Rating block | Optional picture of the stars (live `star_img.png`). Empty = stars drawn from the rating | `star_img.png` |
| **Scrolled bar offset** (`sticky_offset`, replaces `scroll_threshold`) and **Maximum width** (`max_width`) | header | The header bar sticks to the top of the window; once the page has scrolled past it, it slides down to this distance from the top (0.2 s). 0 = flush with the top. The announcement bar is no longer sticky | 20 px, 1920 px |
| **Variant structured data (ProductGroup)** (`ld_product_group`) | main-product | Multi-variant products output ProductGroup with one Product + Offer per variant (live). Off = one Product | On |
| **Keep all reviews in the page HTML** (`render_rest`) | reviews-wall | A collapsed wall still prints the remaining reviews below the fold, so search engines read them (live) | On |
| **Output video structured data** (`emit_video_schema`), **Fallback upload date** (`ld_upload_date`), block **Upload date** (`upload_date`) | video-carousel | VideoObject for videos that have a title, caption, poster and upload date (`customer_video.upload_date`, else the block or section date) | On |
| **Output article structured data** (`emit_article_schema`) | hero-split, image-banner | Article markup on the page (headline = H1, image = hero) | On in State and City templates |
| **Show city panels** (`show_city_panels` and panel texts) | location-directory | The city-count pill of a state opens a panel with every city guide of that state | On |

Many smaller layout settings were added for live spacing (gaps, phone body size `body_text_mobile`, tablet stacking, swipe snapping `snap_mobile`, video `frame_height`, cart `chat_safe_space_mobile`, policy side padding, …). Each has an info line in the editor and is set only in the template that needs it; leave them at their defaults on new pages.

**Size and material collection SEO (from store data, no setting).** On a collection whose `custom.deck_size` entry has a `seo_meta` JSON value, `layout-head` and `meta-tags` take the page title and meta description from it (`title`, `description`) and the share preview from `og_title` / `og_description`; the share image is the photo of the variant in the collection metafield `custom.seo_variant_id`. This is the live theme's logic, so the 24 size and 2 material pages keep their live titles. Change these in Content › Metaobjects › the size entry › `seo_meta`, not in the collection's Search engine listing. Other pages: Admin description, else the item's own text, else page `custom.meta_description`; there is **no shop-description fallback** any more (cart, `/policies/*` print no meta description, as live).

---

## 3. Sections

Every file in `sections/` is listed below (61 sections + 3 section groups). The "Used in" columns were generated from the JSON files (`sections` → `type`) of `templates/*.json` and `sections/*-group.json` at fae6b4c (no section was added or removed since docs5); re-generate them with the command in [§3.8](#38-regenerate-the-used-in-lists).
"Product ×3" means `product`, `product.250-products` and `product.split-payments`. "Deck-type ×8" means `page.deck-type` and its 7 alias copies; "Policy ×3" means `page.policy`, `page.informatic-pages` and `page.page` ([§1.2](#12-templates)).
Sections marked **(fluid)** have the "Scale with screen width" setting ([§2.7](#27-settings-added-in-the-live-parity-pass)). Every section's own top comment repeats its templates and dependencies.
Shared settings on A-DIY sections: `padding_top` / `padding_bottom` (+ `_mobile`), `color_scheme`, `heading_tag` (h1–h4, p), often `anchor_id`. Sections whose data is empty hide on the storefront and show `[To be supplied]` in the editor.

### 3.1 Site chrome

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `announcement-bar` | Top bar: rating link, sale message, "Message Us" chat, phone. Styles normal / home / landing | `header-group` | Settings `rating_value`, `rating_count`, `reviews_page`, `announcement_text`, `promo_enabled`, `phone_display`, `phone_tel`; tokens `[rating]` `[count]` `[phone]` |
| `header` | Green bar: left menu, logo, right menu, cart; Shop mega panel; phone drawer; floating chat pill (icon only on phones, hidden while the phone menu is open). Sticky at the top; after scrolling past it slides to `sticky_offset` (20 px) from the top; the announcement bar scrolls away. Never outputs a heading | `header-group` | `menu_left` (menu picker); `menu_right`, `menu_mobile` (**menu handles typed as text**: `a-diy-header-right`, `a-diy-header-mobile`, see [§2.6](#26-theme-editor-conventions)); `mega_card` blocks; settings `logo`, `phone_display`, `phone_tel`; section `show_chat_pill`, `chat_pill_desktop`, `chat_pill_label`, `chat_fallback_link` |
| `footer` | Black footer: logo, newsletter (Shopify form or Klaviyo form id), social handle and icons (Facebook, Instagram, TikTok, YouTube, X, Pinterest), link columns, contact column, legal line, payment icons; app blocks | `footer-group` | `logo_footer`, `social_*_link`, `phone_display` (`[phone]`), `phone_tel` (a bare `tel:` link), `[year]`; payment icons from `shop.enabled_payment_types` |
| `cta-banner` | Call-to-action band. Styles `consultant` (footer, every page), `brand`, `ink`, `landing`; layout split / **split, wide copy** (`split_wide`, Directory) / centre / **centre with rule** (`center_rule`: rule under the heading, framed cards; City). Phone alignment centred or left (`mobile_align`, Why customers); **Arrow after button label** (`arrow_1` / `arrow_2`). `inset_on`: page handles or template names where the card sits further in (footer group: privacy, refund, terms, shipping, accessibility; warranty, deposit terms and data-sharing stay without it, as the wireframe). Phone padding: 75 % of desktop (`padding_mobile_auto` on) or the two phone sliders (`padding_top_mobile` / `padding_bottom_mobile`; consultant band 27 px on phones). Card text takes `[state]` / `[city]`. Heading block has `heading_source` | `footer-group`, `page.city-seo`, `page.deck-builders-near-me`, `page.how-to-build-a-deck`, `page.partners`, `page.state-seo`, `page.why-customers-choose-adiy` | Blocks; `phone_*` (`[phone]`, button source `phone` → `tel:` + `phone_tel`), `partner_apply_url`, `partner_login_url`; `[state]`/`[city]` tokens |
| `landing-topbar` | Slim dark bar on the landing pages: rating line, review count, message | `page.how-to-build-a-deck`, `page.why-customers-choose-adiy` | `[rating]`, `[count]` |
| `cart-drawer` | Static section with the cart drawer copy; renders `snippets/cart-drawer` | both storefront layouts | Section texts; settings `promo_enabled`, `promo_code`, `promo_amount`, `free_shipping_threshold`, `delivery_min_days`, `delivery_max_days`, `reserve_products`, `phone_tel`, `show_cart_note` |
| `cart-icon-bubble` | Section Rendering target for the cart count (no schema) | fetched by Dawn cart JS | – |

### 3.2 Heroes and content blocks

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `image-banner` (fluid) | Full-bleed (Home) or **rounded card** hero (City: brand-green card; on phones a photo strip with the text below), overlay or gradient, phone image or phone slides (focusable swipe region with a visible ring). Can be the H1. Phone options: text stacked above the photo (`stack_mobile`, Thank-you page), own text position, centring and heading size. Button block size Default / Caps. `content_inset` (desktop text inset, About), eyebrow style Plain (About) Text block has `text_source` | `index`, `page.about-us`, `page.city-seo`, `page.dc-ty-page`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.why-a-diy` | Blocks. City pages bind `city_seo.hero_eyebrow`, `hero_heading`, `hero_intro`, `hero_image`; breadcrumb from `location-crumbs` |
| `hero-split` (fluid) | Two-column hero (H1 + media). Styles state, directory, financing, partners, landing. Media image (optional price card with Affirm's live message, or quote), glance card, none. `heading_source`, `button_source` | `page.deck-builders-near-me`, `page.deck-financing`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.partners`, `page.state-seo`, `page.why-customers-choose-adiy` | Blocks. State pages bind `state_seo.hero_heading`, `hero_intro`, `hero_image`, `hero_image_alt`. Chips: a menu, else `city_seo_state` entries with `popular` = true and a `page` (states not served are skipped). `[rating]`/`[count]` |
| `rich-text` (fluid) | Centred heading / text / buttons / quote / chips. Text style standard / page intro / CTA band (`text_style`). Containers plain, dark-panel. **Boxed band** (`boxed`, plain only): the colour fills a 1300 px box with the text 40 px inside, 280 px text column on phones (deck-type `intro` / `detail` / `cta`). Quote block has `quote_source` | `collection.deck-kits`, `page.city-seo`, `page.contact-us`, deck-type ×8, `page.deck-vs-patio`, `page.faq`, `page.free-design-consultation`, `page.state-seo`, `page.why-a-diy` | Blocks; quote block can pick a `review` entry. Deck-type pages bind page `custom.type_h1`, `custom.type_intro`, `custom.type_detail_heading`, `custom.type_detail_body` |
| `image-with-text` (fluid) | Media + text. Layouts split, card, compact-banner, rows, halves (edge-to-edge), editorial (offset photo on a back panel, DvP story), showcase (bordered card + photo row, RV story), stacked (DvP foundation), feature (DvP ground level), **panels** (media above the text, inset box as a second panel; RV steps). Media width 50 / 40 / 33 / Diagram (636 px media + 684 px text, with Heading above; State diagrams). Content style standard / mission (roomy card, About). Heading block sizes xl, md, display, editorial, feature (46 px). Inset box block with a link (State warranty). Image, Shopify video (pause button) or YouTube/Vimeo. Buttons block has `button_link_source` | `collection.deck-material`, `collection.deck-size-master`, `index`, `page.about-us`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.state-seo`, `page.why-a-diy`, product ×3 | Blocks. Deck pages bind `deck_size_page` `xl_eyebrow`, `xl_heading`, `xl_text`, `xl_button_label`, `xl_image`, `xl_image_alt`, `twin.collection`; `[twin_price]` |
| `multicolumn` (fluid) | Card grid. Layout stacked, **aside** (heading, intro and cards left, tall `aside_image` right; RV `best`), **side-image** (photo beside the text in each card), **moments** / **tailored** (product pages). Card styles plain, **plain-bordered**, white, tint, dark, image-top, numbered, list-row (1-column rows, State questions), split-panels (edge-to-edge) or split-panels-contained (rounded panels), text cards, choice, contact cards (icon beside the title), **outline** (Financing `ways`), **photo** (DvP `reasons`), **raised** (shadow, Tone Highlight lifts a card; State `three_ways`), **checklist** (State contractor panels), **kit** (City included), **joined** (one rounded box with divided cells; Why customers). Type scale default, compact, medium, large, **xl**. 1–6 columns, swipe row, container page / narrow / **wide** (1360). The empty-hide check also counts content from `quote_text_source`, `list_source` and `quote_source`. Blocks card, feature, feature_panel, quote, app. `quote_text_source`, card `list_source` / `button_source`, quote `quote_source` | `collection.deck-material-hub`, `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.contact-us`, `page.deck-financing`, deck-type ×8, `page.deck-vs-patio`, `page.faq`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.partners`, `page.state-seo`, `page.why-a-diy`, `page.why-customers-choose-adiy`, product ×3 | Blocks; lists `cards` (`content_card`), `use_cases` (`deck_use_case`: title, text, image, image_alt), `quote_review` (`review`) or `quote_text`/`quote_name`/`quote_cite`. Size pages bind `deck_size_extra.fit_heading` (collection `custom.deck_size_extra`), `deck_size_page.fits_intro`, `use_cases`, `quote_*`. `[phone]` |
| `icon-strip` | Row of icon + 1–2 lines; layout row, marquee or row + phone marquee; container plain, pill, card | `collection.deck-kits`, `collection.deck-material-hub`, `index`, `page.city-seo`, deck-type ×8, `page.how-to-build-a-deck`, `page.state-seo` | `item` blocks; `[rating]`/`[count]` |
| `stat-band` | Big numbers with labels. Layouts band, centred, grid-card, dividers | `collection.deck-size-master`, `page.deck-builders-near-me`, `page.how-to-build-a-deck`, `page.why-customers-choose-adiy` | Blocks. Source `area` (`area_sqft`, else width × length), `build` (`build_stat` else live `build_value`; label `build_stat_label` else `build_label`), `warranty` (material entry `warranty_stat` / `_label`; hidden when empty). `[rating]`/`[count]` |
| `steps` (fluid) | Numbered process. Layouts timeline, cards row, image list, text and image (`image-split`, DvP kit), two lists (`column` blocks). Type scale default, compact, large (52px heading, Financing), landing (numbered discs on one line; How-to, Why customers). Optional arrow after the button label (`button_icon`) | `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.deck-financing`, `page.deck-vs-patio`, `page.how-to-build-a-deck`, `page.partners`, `page.state-seo`, `page.why-a-diy`, `page.why-customers-choose-adiy` | Source `material`: the material's `deck_size_extra.timeline` (`content_card`), intro `deck_size_extra.timeline_intro` (size, then material); else `step` blocks |
| `comparison-table` (fluid) | A-DIY vs alternatives. Layouts columns, table, visual. Heading size standard 40 px, display 56 px (DvP), display_s 52 px (RV). Type scale default, compact, **large** (52 px heading, 20 px intro; Financing `compare`, with heading colour Brand). Width page / narrow; table layout keeps a minimum width on phones and scrolls sideways (`table_min_width_mobile`, 0 = squeeze). **Phone layout** "One card, rows stacked" (`phone_layout`: column **Photo (phones)**, row **Icon**; Deck vs Patio). Takeaway button **in the table** under the highlighted column (State), shown below when no column is highlighted | `collection.deck-material-hub`, `page.deck-financing`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.partners`, `page.state-seo`, `page.why-a-diy`, `page.why-customers-choose-adiy`, product ×3 | Blocks; optional `price_product` for computed prices |
| `before-after` (fluid) | "The long view": before / after photo panels, banner, sources | `page.deck-vs-patio` | `tile` blocks |
| `logo-bar` | Press logos with a quote, one highlighted at a time (pause button) | `index` | `logo` blocks |
| `video` | Heading, text, one click-to-play video | `collection.deck-kits`, product ×3 | `video` (Shopify) or `video_url`; poster `cover_image`, else YouTube's own thumbnail |
| `photo-gallery` (fluid) | Customer photo mosaic with lightbox. Layouts include Strip; **Edge-to-edge strip** (`strip_edge`: full-width row, no gaps, 280 px tall, phones 2×2 at 180 px; How-to). Galleries hold the live photos (Deck vs Patio 50 with Load more, Why A-DIY and Consultation 50, RV 7). Hidden on the storefront until it has photos | `index`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.why-a-diy` | `photo` blocks |
| `main-page` | Page title (H1) + page content. `title_style` page / policy; policy side padding (`policy_side_padding`, `_mobile`: live 0 / 15) | `page`, policy ×3 | Page title and content |
| `contact-form` | "Or Send Us A Message": Shopify contact form with empty / sent states, optional ContactPage JSON-LD | `page.contact-us` | Settings `email`, `phone_tel` |
| `consultation-form` | "Let's Start Planning Your Backyard": contact rows + Klaviyo form, redirect to the thank-you page | `page.free-design-consultation` | Klaviyo form id (`VFGEp4`), thank-you page; `email`, `phone_display`, `phone_tel`. Needs the Klaviyo app embed |

### 3.3 Products and deck pages

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `main-product` | Gallery + buy box. `purchase_mode` standard / reserve / split. Gallery and buy box stick 30 px from the top; photo click does nothing by default (`image_zoom`); 5-photo lifestyle grid from product `custom.product_gallery_images`. Block **`assurance_card` "Sticky buy bar"** (reserve and split templates): card with the price, "5-Year Structural Warranty · 30-Day Money Back" (`warranty_text`, `guarantee_text`; client decision: 5-year structural, 25 years on composite boards; must match the Warranty and Refund policies) and Add to cart, floating at the bottom of the screen; reserve also has the phone slide-up bar. Reserve mode: month picker ([§2.7](#27-settings-added-in-the-live-parity-pass)); Shop Pay / More payment options stay dimmed until a month is picked; the line-item properties `Estimated Delivery Month`, `Price`, `_Order Type` are hidden inputs inside the product form, so Shop Pay orders carry them. Financing "Learn More" opens the "Build now, pay later" pop-up. Rating line: Trustpilot-style star boxes, store-wide or own (`rating_product_source`). ProductGroup JSON-LD | `product`, `product.250-products`, `product.split-payments` | Variant `custom.deck_price`, `custom.discount_value`, `custom.variant_image`, `smart.size_series`; product `custom.product_title`, `custom.product_sub_title`, `custom.material_sibling`, `custom.product_details`, `custom.image_gallery_top_badges`, `custom.promo_code`, `smart.short_name`, `reviews.rating`, `reviews.rating_count`; shop `payment_plans.pay_in_full`; selling plans (adiy-payment-plans app); promo settings, `reserve_*`, `split_*` |
| `product-cards` (fluid) | Kit cards in 7 styles (feature, detailed, selection, compact, overlay, material choice: open cards, badge on the image, price beside the title; **showcase**: centred heading, bordered white cards with photo, title and button only, RV materials). `scroll_mobile` off stacks the cards on phones (About, Why A-DIY). **Tall header link (phone)** (`link_tap_mobile`, 44 px tap height; Thank-you). ItemList JSON-LD on collection pages | `collection.deck-kits`, `collection.deck-material-hub`, `index`, `page.about-us`, `page.city-seo`, `page.dc-ty-page`, `page.deck-vs-patio`, `page.faq`, `page.modular-rv-deck`, `page.state-seo`, `page.why-a-diy` | `card` blocks (product); product `custom.short_description`, price |
| `kit-inclusions` | What ships in the kit. Layouts product, material | `collection.deck-material`, `collection.deck-size-master`, product ×3 | Product: `custom.spec_cards` (or `custom.specs` if it is a reference list), `custom.included` (`content_card`), `custom.specs_image`. Material: deck pages bind `deck_size_page.kit_image`, `kit_intro`; the material's `deck_size_extra.crate_items` (`content_card`); spec rows from `deck_size_page.specs` ("Label \| Value" lines) |
| `size-hero` | Size page buy box: H1, image, colour, price, promo, Affirm's live message (`affirm-promo`), payment options (option `link_handle` links to the split or reserve product, see [§6.12](#612-product-reserve-and-split-links)), Add to cart; "Show more sizes" follows the chosen colour. Product JSON-LD | `collection.deck-size-master` | Collection `custom.deck_size` → `deck_size_page`: `h1` else `hero_heading`, `eyebrow` (`deck_size_extra`), `hero_lede`, `hero_image`, `hero_image_alt`, `product`, `variants`; variant price data via `deck-sale` |
| `size-grid` | Sizes as shop cards or footprint tiles, tabs, sort, swatches, USP and CTA blocks. ItemList JSON-LD; with an H1 heading also BreadcrumbList (`breadcrumb_parent_label` / `breadcrumb_parent_link`) | `collection.deck-material`, `collection.deck-size-master`, `collection.deck-sizes` | Source `auto`/`all`: every `deck_size_page` entry with width and length (wood first, then width, then length; `auto` keeps the page's material). Source `list`: `size_pages`. Card data from `size-card` |
| `deck-layers` | Exploded deck image with hotspots and a numbered layer list. Image-to-list gap standard 90 px / wide 150 px (`column_gap`, RV) | `collection.deck-material`, `collection.deck-size-master`, `page.modular-rv-deck` | Source `material`: the material's `deck_size_extra.layers` (`content_card`: title, text, value, hotspot_x, hotspot_y), `deck_size_extra.layers_image`; intro `layers_intro` (size, then material); else `layer` blocks |
| `video-carousel` | "Every Deck Has a Story" customer video slider. `region_label` names the carousel landmark for screen readers. **Show all Customer video entries** when nothing is picked (`use_all`, on in all 12 templates, which pick video-01…15); **Hide when there are no videos** (`hide_when_empty`, on in all 12). Entries without a video file are skipped. VideoObject JSON-LD (`emit_video_schema`); captions visually hidden on State / City (`hidden_captions`) | `collection.deck-material`, `collection.deck-size-master`, `index`, `page.city-seo`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.modular-rv-deck`, `page.state-seo`, `page.why-a-diy`, product ×3 | `videos` (`customer_video`: video, poster, title, caption), else `video` blocks |

### 3.4 Reviews and FAQ

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `reviews-wall` | Rating summary + wall of review cards. Layouts masonry, grid. Heading size standard / page heading (56 px, Reviews page). `card_limit` 3–249 (Reviews page shows all 112); **Keep all reviews in the page HTML** (`render_rest`) | `collection.deck-material-hub`, `collection.deck-material`, `collection.deck-size-master`, `index`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.modular-rv-deck`, `page.reviews`, `page.why-a-diy`, product ×3 | `reviews` list (`review`), or every `review` entry when "Use all reviews" is on; `rating_value`, `rating_count`, `rating_distribution` |
| `landing-reviews` | "Rated Excellent by Verified Buyers" on the landing pages | `page.how-to-build-a-deck`, `page.why-customers-choose-adiy` | `review`, `bar` and `pill` blocks; `[rating]`, `[count]`, `rating_distribution`. No JSON-LD |
| `faq-tabs` | One tab per FAQ category. FAQPage JSON-LD | `index`, `page.faq`, `page.free-design-consultation`, product ×3 | `categories` (`faq_category`: title, anchor, items → `state_seo_faq`). **Empty = every `faq_category` entry** |
| `faq-accordion` (fluid; **Scaled frame** Landing / Wide) | Q/A list. Layouts centred, split, aside, grouped (search + group nav). Type scale default, compact, editorial (52 px brand heading, DvP). Stacked style left / centred (Why customers). State FAQ answers fill `[wood_from]` / `[composite_from]` from product prices. FAQPage JSON-LD | `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.deck-builders-near-me`, `page.deck-financing`, `page.deck-vs-patio`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.partners`, `page.state-seo`, `page.why-customers-choose-adiy` | Source `auto`: `deck_size_page.faqs` (`deck_faq`), then the material entry's `faqs`, then page `custom.faqs`; else the `faqs` list (state pages bind `state_seo.faq`, city pages `city_seo.faq`); else `item` blocks. Grouped: `categories` (`faq_category`, empty = all) |
| `article-faq` | FAQ under a blog post. Hidden when empty | `article` | Article `custom.faqs` (`state_seo_faq`) |

### 3.5 Location pages and the Hub

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `location-directory` | "Browse deck guides by state": region tabs, toggle, state tiles, search index for the hero search; the city-count pill opens a **city panel** listing every city guide of that state (`show_city_panels`, snippet `location-directory-panel`), so all 100 city pages are linked | `page.deck-builders-near-me` | "States by region" setting (50 states); each enriched from the `city_seo_state` entry with the same handle: `abbreviation`, `page`, `cities`, `directory_teaser`, `delivery_available` |
| `location-cities` | City cards. Mode `state` (state page) or `siblings` (city page "Service area") | `page.city-seo`, `page.state-seo` | State: `city_seo_state.cities` (`city_seo_city`) first, then page `state_seo.cities` (`state_seo_city`, read directly, so more than 50 work), chips from `state_seo.nearby_states`. City: the state's `cities`, else `city_seo.service_cities`; `city_seo.service_heading`, `service_intro` |
| `location-permits` | Permit guidance. Layout state or city. Hidden when the facts are empty | `page.city-seo`, `page.state-seo` | State: bound `state_seo.permits_heading`, `permits_lead`, `permits_body`, `permits_callout`, `permits_card_heading`, `permits_questions`, `permits_city_heading`, `permits_city_text`; read `permits_official_url`, `permits_official_label`, `permits_reviewed_date`. City: `city_seo.permits_heading`, `permits_intro`, `permits_rule`, `permits_note`, `jurisdictions_heading`, `jurisdictions` (JSON), `jurisdiction_images`, `process_heading`, `process_steps` (JSON), `permit_questions`. City specialist box and diagram card: `specialist` / `diagram` blocks |
| `location-climate` | City climate cards, stats, best time to build. Hidden without data | `page.city-seo` | `city_seo.climate_heading`, `climate_intro`, `climate_image`, `climate_image_tag`, `climate_cards` (JSON), `climate_stats` (JSON), `season_image`, `season_heading`, `season_text`, `seasons` (JSON) |
| `deck-elevation` | Elevated decks and foundation options (static copy) | `page.city-seo`, `page.state-seo` | Place name from `location-context` |
| `order-hub` | A-DIY Hub on `/pages/tracking`: search by **order number only** (no email asked, sent or checked), order card, per-item resources (`resource` blocks: installation guide, footing plan, video, 3D app; a card hides when its link is missing), live progress with `live_copy`, `alert`, `checklist`, `video`, `delivery`, `ask` blocks. The search, found and live-progress titles all use `heading_tag` (default H1), so each view has one H1 | `page.tracking` | Order tracker worker (setting `endpoint`, `?order=N`); `request_method` (GET now; POST once the worker accepts it), `fulfilled_redirect`. Security: [LAUNCH.md §6](docs/LAUNCH.md) |

### 3.6 Commerce pages (Dawn base, restyled or kept)

| Section | Purpose | Used in |
|---|---|---|
| `main-cart-items`, `main-cart-footer` | Cart lines and totals. One H1 in both filled and empty state. Footer has its own phone bottom padding (`padding_bottom_mobile`) | `cart` |
| `main-search` | Search results, facets, no-results | `search` |
| `main-404` | Page not found | `404` |
| `main-article` | Blog post. BlogPosting JSON-LD | `article` |
| `main-blog` | Blog index, 6 posts per page, layout collage / grid. Blog JSON-LD | `blog` |
| `main-collection-banner`, `main-collection-product-grid` | Default collection page (grid adds ItemList JSON-LD) | `collection` |
| `main-list-collections` | `/collections` | `list-collections` |
| `email-signup-banner` | Newsletter box on the password page. The heading block is the H1; when it is blank, a visually hidden shop-name H1 is printed | `password` |
| `main-password-header`, `main-password-footer` | Password page header and footer | `layout/password.liquid` |

### 3.7 Kept but in no template

- Fetched by Dawn JS through the Section Rendering API: `cart-live-region-text`, `predictive-search`, `cart-notification-button`, `cart-notification-product` (only when `cart_type` = notification; now `drawer`), `bulk-quick-order-list`, `quick-order-list`.
- Merchant tools, added in the theme editor if needed: `apps` (app blocks), `custom-liquid`.

### 3.8 Regenerate the "Used in" lists

Run from the theme root. It prints every section file with the templates and section groups that use it (an empty list = §3.7 or a layout):

```bash
node -e '
const fs=require("fs"),m={},strip=t=>t.replace(/^\s*\/\*[\s\S]*?\*\/\s*/,"");
for (const d of ["templates","sections"]) for (const f of fs.readdirSync(d).filter(f=>f.endsWith(".json")))
  for (const s of Object.values(JSON.parse(strip(fs.readFileSync(d+"/"+f,"utf8"))).sections||{}))
    (m[s.type]??=new Set()).add(f.replace(".json",""));
for (const f of fs.readdirSync("sections").filter(f=>f.endsWith(".liquid"))) {
  const t=f.replace(".liquid",""); console.log(t+"\t"+[...(m[t]||[])].sort().join(", ")); }'
```

---

## 4. Snippets

Parameters are in each snippet's top comment.

| Group | Snippets |
|---|---|
| Layout | `layout-head` (meta, canonical, OG, tokens, base CSS, Organization + WebSite JSON-LD, noindex rules, Ahrefs), `layout-standard-events`, `layout-content`, `layout-scripts` (`window.adiySettings`, chat script, star sprite, `adiy-editor.js` in the editor), `head-styles` (font and palette CSS from settings, Dawn scheme classes), `meta-tags`, `section-css`, `section-style` (padding variables), `stars-sprite` |
| Core UI | `responsive-image` (the only way to print a merchant image), `button`, `section-heading`, `icon`, `stars`, `breadcrumbs` (visible trail + BreadcrumbList from one source), `loading-spinner`, `video-toggle` |
| Editor and data plumbing | `editor-note` (editor-only empty-section note), `metafield-source` (`*_source` settings), `dawn-scheme` (named scheme → Dawn class) |
| Structured data | `json-ld-organization` (also renders `json-ld-local-business` on the home page), `json-ld-website`, `json-ld-product`, `json-ld-faq`, `json-ld-itemlist`, `json-ld-breadcrumbs`, `json-ld-article`, `json-ld-page-article`, `json-ld-video`, `json-ld-hours` |
| Prices and buying | `deck-sale`, `deck-price`, `promo-line`, `affirm-promo`, `payment-options`, `payment-plans`, `reserve-form`, `delivery-estimate`, `help-card`, `pdp-material-switch`, `pdp-variant-picker`, `kit-card`, `cart-drawer` |
| Deck pages | `material-context`, `deck-extra`, `deck-tokens`, `size-card` |
| Location pages | `location-context`, `location-crumbs`, `location-city-card`, `location-directory-panel`, `state-not-served`, `token-replace` |
| Reviews and FAQ | `review-tokens`, `review-card`, `review-summary`, `faq-item` (faq-tabs), `faq-acc-item` (faq-accordion), `steps-item`, `video-card` |
| Header | `header-nav-list`, `header-cart-icon`, `header-search`, `mega-card` |
| Dawn (kept as they are) | `article-card`, `card-collection`, `card-product`, `cart-disclosure-indicator`, `cart-notification`, `facets`, `pagination`, `price`, `price-facet`, `product-media`, `product-media-gallery`, `product-media-modal`, `product-thumbnail`, `progress-bar`, `quantity-input`, `quick-order-list`, `quick-order-list-row`, `swatch`, `swatch-input`, `unit-price` |

### 4.1 Text tokens

Typed in settings or metaobject text, replaced when the page renders.

| Token | Replaced by | Where |
|---|---|---|
| `[rating]`, `[count]` | `rating_value`, `rating_count` | `review-tokens`, `review-summary` |
| `[phone]` | `phone_display` | announcement-bar, footer, cta-banner, multicolumn |
| `[year]` | current year | footer legal line |
| `[state]`, `[abbr]`, `[city]`, `[city_state]`, `[wood_from]`, `[composite_from]` | place from `location-context`; `[wood_from]` / `[composite_from]` = lowest kit price (in state FAQ answers: faq-accordion `price_wood_product` / `price_composite_product`) | `token-replace` (location sections, hero-split, image-banner, cta-banner) |
| `[size]`, `[width]`, `[length]`, `[area]`, `[build]`, `[material]`, `[material_lower]`, `[material_name]`, `[material_name_lower]`, `[deposit]`, `[twin_price]`, `[price]`, `[size_x]`, `[w]`, `[l]`, `[size_option]`, `[material_word]` | `deck_size_page` + material entry (`[material]` = the material's `deck_size_extra.short_name`, else its name; `[price]` / `[twin_price]` = regular price of the first variant, `custom.deck_price` else variant price), `reserve_deposit` | `deck-tokens` (deck page sections, `deck_faq` questions and answers, `json-ld-faq`) |
| `[price]`, `[code]`, `[sale]`, `[monthly]`, `[monthly_regular]`, `[months]` | variant price data | `size-hero` |

---

## 5. Data model (metaobjects and metafields)

Sources: the theme code, `wireframe/import/live-schema-check.md`, `wireframe/import/README.md` (import package), the store data check in [`docs/CONTENT-CHECKLIST.md`](docs/CONTENT-CHECKLIST.md) (read-only, 2026-12-15) and the store write records `wireframe/import/*APPLIED.md` (2026-12-15/16).

**Status words:** **LIVE** = existed on the store before this theme. **IMPORTED** = created by the import package and found on the store in the 2026-12-15 check (many entries still lack photos and videos: see the content checklist). **IMPORT** = in the import package, not confirmed on the store. Templates bind some of these definitions as dynamic sources, so they must exist before the theme upload. Where planned and live key names differ, the theme reads both (e.g. `h1`, else `hero_heading`), so pages work with live data alone; parts that only have IMPORT data stay empty until it exists.

### 5.1 Metaobject types

| Type | Status | Fields the theme reads | Read by |
|---|---|---|---|
| `deck_size_page` | LIVE (26: 24 sizes `<material>-<W>x<L>-seo`, plus `wood-material`, `composite-material`; `hero_image` and new `hero_image_alt` on all 24 sizes since 2026-12-15/16) | `name`, `material` ("wood"/"composite"), `width`, `length`, `product`, `variants`, `collection`, `twin`, `hero_heading`, `hero_lede`, `hero_image`, `hero_image_alt`, `build_value`, `build_label`, `layers_intro`, `fits_intro`, `use_cases`, `quote_text`, `quote_name`, `quote_cite`, `xl_*`, `kit_image`, `kit_intro`, `specs`, `faqs` (→ `deck_faq`), `seo_meta` (JSON: `title`, `description`, `og_title`, `og_description`; the size and material collection SEO, [§2.7](#27-settings-added-in-the-live-parity-pass)). The definition is at Shopify's **40-field maximum**: new fields go on `deck_size_extra` | layout-head, meta-tags, size-hero, size-grid, size-card, stat-band, deck-layers, steps, faq-accordion, kit-inclusions, multicolumn, image-with-text, deck-tokens |
| `deck_faq` | LIVE (131) | `question`, `answer` (multi-line text) | faq-accordion (size and material pages) |
| `deck_use_case` | LIVE (166, 3 per size) | `title`, `text`, `image`, `image_alt` | multicolumn (`use_cases`) |
| `city_seo_state` | LIVE (10 states) + IMPORTED (50 entries now; Alaska and Hawaii have no page) | `name`, `cities` (→ `city_seo_city`). Imported fields: `abbreviation`, `page`, `delivery_available`, `directory_teaser`, `popular` | location-context, location-directory, location-cities, hero-split chips |
| `city_seo_city` | LIVE (100, handle `<abbr>-<slug>`) | `name`, `page_handle`, `image`, `image_alt` | location-cities, location-directory |
| `state_seo_city` | LIVE (588, handle `<abbr>-city-<slug>`, publishable) | `name`, `link`, `image`, `image_alt` | location-cities (state page "City cards") |
| `state_seo_faq` | LIVE (1,643, publishable). The site-wide FAQ item | `question`, `answer` (rich text, required) | faq-tabs, faq-accordion, article-faq, json-ld-faq |
| `faq_category` | IMPORTED (12: `faq-tab-about`, `-general`, `-assembly`, `-permit`, `-finance`, `-shipping`, `-warranty`, and 5 `directory-faq-*`) | `title`, `anchor`, `items` (→ `state_seo_faq`) | faq-tabs, faq-accordion (grouped) |
| `review` | IMPORTED (112; media on 53: 32 photos, 21 videos, written 2026-12-15) | `author`, `title`, `body`, `rating`, `source`, `type` (text/photo/video/screenshot), `photos`, `video`, `poster`, `product`, `size_label`, `featured`, `date` | reviews-wall, review-card, rich-text / multicolumn quotes |
| `customer_video` | IMPORTED (15; video file on all 15 and a poster on video-02 since the 2026-12-15 media write; `upload_date` 2026-08-13 on all 15, from the live JSON-LD, 2026-12-16) | `video`, `poster`, `title`, `caption`, `upload_date` | video-carousel |
| `deck_size_extra` | IMPORTED (26, one per `deck_size_page` entry, **same handle**; `eyebrow`, `fit_heading`, `timeline_intro` written on 22 size entries 2026-12-16) | `deck_size` (→ `deck_size_page`), `eyebrow`, `card_image`, `fit_heading`, `timeline_intro`; material entries (`wood-material`, `composite-material`): `crate_items`, `layers`, `timeline` (→ `content_card`), `layers_image`, `warranty_stat`, `warranty_stat_label`, `short_name` ("Pressure-Treated" / "Composite", the `[material]` token; since 2026-12-16) | snippet `deck-extra` → size-hero, size-card, steps, deck-layers, kit-inclusions, stat-band; multicolumn (`fit_heading` dynamic source) |
| `content_card` | IMPORTED (37; image on 13: `product-included-01…04` and the 9 crate cards) | `eyebrow`, `title`, `value`, `text`, `image`, `icon`, `link`, `hotspot_x`, `hotspot_y` (deck-layers dot, % from left / top; Shopify keys need 2+ characters) | deck-layers, steps, kit-inclusions, multicolumn |

Publishable types (`state_seo_faq`, `state_seo_city`): a new entry must be set to **Active**, or it stays a draft and does not show.
There is **no** `deck_material` type and no `collection.custom.deck_material` on the store. The theme still honours them if they are ever created (`material-context`).

### 5.2 Metafields

| Owner | Key | Status | Used by |
|---|---|---|---|
| Collection | `custom.deck_size` → `deck_size_page` | LIVE (24 size + 2 material collections) | every deck page section |
| Collection | `custom.seo_variant_id` → variant | LIVE | `meta-tags`: the share image of size and material pages |
| Collection | `custom.deck_size_extra` → `deck_size_extra` | IMPORT (same 26 collections) | `deck-extra` (fallback: the `deck_size_extra` entry with the `deck_size_page` handle); `collection.deck-size-master` binds `fit_heading` |
| Page (state) | `state_seo.*` (43 live keys): `hero_heading`, `hero_intro`, `hero_image`, `hero_image_alt`, `region_name`, `ways_heading`, `way_1_title` … `way_3_text`, `panel_1_title` / `_items` / `_note` … `panel_3_*`, `contractor_heading`, `contractor_intro`, `questions_heading`, `questions_items`, `permits_*`, `quote_text`, `quote_attribution`, `cities_heading`, `cities_intro`, `cities_footnote`, `cities` (→ `state_seo_city`), `nearby_states`, `faq` (→ `state_seo_faq`), `cta_heading`, `cta_text` | LIVE | `page.state-seo` (dynamic sources) and location sections |
| Page (city) | `city_seo.*` (55 live keys): `city_name`, `state` (→ `city_seo_state`), `hero_*`, `builders_heading`, `builders_intro`, `option_1_title` / `_text` / `_image` … `option_3_*`, `how_heading`, `panel_image`, `questions_heading`, `questions_items`, `review_text`, `review_author`, climate and season keys, permit keys, `service_heading`, `service_intro`, `service_cities`, `faq_heading`, `faq` (→ `state_seo_faq`), `cta_heading`, `cta_text` | LIVE (`permit_questions` written on all 100 city pages 2026-12-16, the live 8 lines) | `page.city-seo` and location sections |
| Page | `custom.type_h1`, `custom.type_intro`, `custom.type_detail_heading`, `custom.type_detail_body` | IMPORTED (7 of 7 pages) | `page.deck-type` |
| Page | `custom.faqs` (→ `state_seo_faq`) | IMPORTED (financing, partners, deck vs patio, RV) | faq-accordion source `auto` (RV, deck vs patio) and the bound `faqs` list (financing, partners) |
| Page | `custom.meta_description`, `seo.canonical_url` / `custom.canonical_url`, `seo.hidden` | optional | `layout-head` (description for section-built pages, canonical override, `noindex`) |
| Product | `custom.product_title`, `custom.product_sub_title`, `custom.short_description`, `custom.image_gallery_top_badges`, `smart.short_name`, `reviews.rating`, `reviews.rating_count` | LIVE | main-product, product-cards, json-ld-product |
| Product | `custom.product_gallery_images` (list of files) | LIVE | main-product 5-photo lifestyle grid (hidden when empty) |
| Product | `custom.material_sibling`, `custom.product_details`, `custom.spec_cards`, `custom.included` | IMPORT (`spec_cards` / `included` on the two main kits, and since 2026-12-16 also on the 6 reserve, split and balance copies) | main-product, kit-inclusions |
| Product | `custom.promo_code` (per-product code), `custom.specs_image` | optional, no definition | promo-line, kit-inclusions |
| Variant | `custom.deck_price`, `custom.discount_value`, `custom.variant_image`, `smart.size_series` | LIVE. `deck_price` on the 33 reserve ($250) variants was raised on 2026-12-16 so each equals the regular price of the same kit and size (e.g. wood 12×12 $4,899, composite 16×28 $12,799) | deck-sale, size-hero, size-card, main-product (reserve Deck Price card and `Price` property), json-ld-product |
| Article | `custom.faqs` (→ `state_seo_faq`) | IMPORT, needs owner approval | article-faq |
| Shop | `payment_plans.pay_in_full` | LIVE | payment-plans |

Live `product.custom.specs` is a text list with no values; the import uses the new key `custom.spec_cards` for spec cards.

### 5.3 Deck pages

- A size page is a collection (template `deck-size-master`) whose `custom.deck_size` points to a size entry (e.g. `wood-12x12-seo`).
- A material page is a collection (template `deck-material`) whose `custom.deck_size` points to `wood-material` or `composite-material`.
- `snippets/material-context` finds the material entry in this order:
  1. collection `custom.deck_material` (not on the store);
  2. `deck_size_page.deck_material` (not on the store);
  3. the entry itself when it has no width (a material entry);
  4. `deck_size_page` entry `<material>-material`, from the size's `material` text.
- Material-level data (FAQs, crate items, layers, timeline, warranty) is therefore written once, on the two material entries
  (FAQs on `deck_size_page`; crate items, layers, layers image, timeline and warranty on their `deck_size_extra` entries).
- `snippets/deck-extra` finds the `deck_size_extra` entry of a size or material entry: the entry's collection
  `custom.deck_size_extra`, else `metaobjects.deck_size_extra[<deck_size_page handle>]`. Sections read it first and keep the
  old `deck_size_page` / `deck_material` keys as fallbacks. Why a companion type: the live `deck_size_page` definition has
  40 fields, Shopify's maximum, and its live fields are not removed.

### 5.4 Location pages

- `snippets/location-context` gives every location section the place:
  - City page: `city_seo.city_name`, and `city_seo.state` → `city_seo_state` (`name`, `abbreviation`, `page`).
  - State page: the `city_seo_state` entry whose handle is the page handle without `deck-builders-`; else the first part of `state_seo.region_name`.
  - When `abbreviation` is empty, the theme takes it from the first city handle (`ny-buffalo` → NY). The state URL falls back to `/pages/deck-builders-<handle>`.
- All 50 states have a `city_seo_state` entry since the import; only the 10 states with city pages have a `directory_teaser`.

---

## 6. How-to guides (Shopify Admin)

General rules:
- Never edit a template or copy a section to add a page. Create the content, pick the existing template, fill the data.
- Empty data hides on the storefront. Never type invented facts (permits, climate, prices, review numbers).
- Try changes on an unpublished theme or development store first.

Where things are in Admin:
- Pages: Online Store > Pages.
- Collections: Products > Collections.
- Metaobject entries: Content > Metaobjects.
- Page, product and collection metafields: the "Metafields" card at the bottom of that item's page.
- Theme settings: Online Store > Themes > Customize > Theme settings.

### 6.1 Add a state page

1. **Page.** Add page.
   - Title, e.g. "Deck Builders in New York".
   - Handle: `deck-builders-<state>`, with the state name in lower case and hyphens (`deck-builders-new-york`).
   - Theme template: **`state-seo`**. Save.
2. **Page metafields** (`state_seo`). Fill what you have; empty parts hide. Keys are in [§5.2](#52-metafields).
   - `region_name` (e.g. "New York, …"): its first part is the state name when there is no `city_seo_state` entry.
   - `faq`: create the `state_seo_faq` entries first (status Active).
   - `cities`: `state_seo_city` entries (handle `<abbr>-city-<slug>`, status Active): `name`, `link`, `image`, `image_alt`.
3. **State entry** (recommended). Metaobjects > `city_seo_state` > Add entry.
   - Handle = the state handle (`new-york`). The theme finds it by the page handle.
   - `name`; `cities` (→ `city_seo_city`, see §6.2).
   - Also: `abbreviation`, `page` (this page), `delivery_available`, `directory_teaser`, `popular` (shows a chip in the directory hero).
4. **Check.**
   - One H1 (the `hero-split` heading).
   - Breadcrumb: Home / Deck Builders Near Me / Deck Builders in New York.
   - The state's tile on `/pages/deck-builders-near-me` links to the page, and its city-count pill opens a panel with the state's cities (from `cities`). Tiles come from the directory's "States by region" setting, so a state never needs adding there.
5. **A state A-DIY does not serve** (e.g. Alaska): create no page. Add the state name to Theme settings > Cart and delivery > `states_not_served` (or set `delivery_available` = false on its `city_seo_state` entry). Its tile, chips and search entry then show "not served" with no link.

### 6.2 Add a city page

1. **Page.** Add page.
   - Handle: `deck-builders-<city>-<abbr>` (e.g. `deck-builders-buffalo-ny`).
   - Theme template: **`city-seo`**. Save.
2. **Page metafields** (`city_seo`):
   - `city_name` and `state` (→ the state's `city_seo_state` entry). These drive `[city]`, `[state]`, breadcrumbs and the service area.
   - Hero, builders, questions, review, climate, permits, service area, FAQ (`faq` → `state_seo_faq`) and CTA keys ([§5.2](#52-metafields)).
   - Climate and permits only show with researched data. Leave them empty otherwise. `permit_questions` (the 8 "Questions to Ask Your Building Department" lines) is the same on all 100 live city pages: copy it from an existing city page.
3. **City entry.** Metaobjects > `city_seo_city` > Add entry.
   - Handle `<abbr>-<slug>` (e.g. `ny-buffalo`).
   - `name`, `page_handle` (the page handle from step 1), `image`, `image_alt`.
4. **Add it to the state.** Open the state's `city_seo_state` entry (create it if missing, §6.1 step 3) and add the city to `cities`.
   This list feeds the state page city cards, the "Service area" on the other city pages and the directory tile.
5. **Check.** One H1 (the `image-banner` heading). Breadcrumb: Home / Deck Builders Near Me / Deck Builders in [state] / [city].

### 6.3 Add a policy page

1. Add page. Handle like `<name>-policy` or `a-diy-warranty`.
2. Paste the text into the content. Use H2 / H3 inside; the page title is the H1.
3. Theme template: **`policy`** (`main-page` with `title_style: policy`, breadcrumbs, surface background). Save. (The existing policy pages may show `informatic-pages` or `page`: those are identical copies of `policy`, [§1.2](#12-templates). Use `policy` for new pages.)
4. Shopify's own policies (Settings > Policies, `/policies/*`) need no template. `assets/policy.css` styles them.
5. To hide a page from search engines, use its "Search engine listing" hide option (`seo.hidden`). `layout-head` then prints `noindex`.

### 6.4 Add a deck size

1. **Product variant.** The size must be a variant of the wood or composite kit, with the same variant title on the standard, `-split-payments` and `250-` products ([§6.12](#612-product-reserve-and-split-links)). Set variant metafields where they apply: `custom.deck_price` on the $250 reserve variant = **the regular price of that kit and size** (all 33 reserve variants follow this since 2026-12-16; it is the Deck Price card and the `Price` line on the order), `custom.discount_value` (sale amount), `custom.variant_image`, `smart.size_series`. Prices are never typed in the theme.
2. **Collection.** Create collection, e.g. "12×12 Pressure-Treated Deck Kit". Theme template: **`deck-size-master`**. Save.
3. **Size entry.** Metaobjects > `deck_size_page` > Add entry.
   - Handle: `<material>-<W>x<L>-seo` (e.g. `wood-12x12-seo`).
   - Required for the page to work: `name`, `material` (wood / composite), `width`, `length`, `product`, `variants`, `collection`.
   - Content: `hero_heading`, `hero_lede`, `hero_image`, `hero_image_alt`, `build_value` (e.g. "8–16 hrs"), `build_label` (stat label), `layers_intro`, `fits_intro`, `use_cases` (`deck_use_case`), `quote_text` / `quote_name` / `quote_cite`, `kit_image`, `kit_intro`, `specs` (one "Label | Value" per line), `faqs` (`deck_faq` entries).
   - Crosslink to the other material: `twin` (the same size's other entry) and `xl_*` fields.
   - Extra fields (`deck_size_page` is full at 40 fields): Metaobjects > `deck_size_extra` > Add entry with the **same handle**, `deck_size` = the new entry, then `card_image`, `eyebrow`, `fit_heading`, `timeline_intro`.
   - SEO: `seo_meta` (JSON) with `title`, `description` and optionally `og_title`, `og_description`. These become the collection page's title, meta description and share text ([§2.7](#27-settings-added-in-the-live-parity-pass)); copy the format from an existing size entry.
4. **Link it.** On the collection, set metafield `custom.deck_size` to the new entry (and `custom.deck_size_extra` to its extra entry), and `custom.seo_variant_id` to the variant whose photo should be the share image. Until `custom.deck_size` is set, `size-hero` shows a "[To be supplied]" note in the editor.
5. **Grids.** Nothing to do. Size grids list every `deck_size_page` entry that has a width and length (wood first, then by width and length). Only a grid set to source "List below" needs the size added in the theme editor.
6. **Check.** One H1 (`size-hero`), Product JSON-LD, price from the variant, tokens like `[size]` filled, the tile in the grids, the browser tab title from `seo_meta`.

### 6.5 Add an FAQ or an FAQ category

| Where it should show | What to create | Where to attach it |
|---|---|---|
| Home / FAQ page / consultation / product tabs | `state_seo_faq` (`question`, `answer`, status Active) | `items` of a `faq_category` entry |
| A new tab | `faq_category` (`title`, `anchor`, `items`) | Add it to the FAQ tabs `categories` list in the theme editor (home, FAQ page, consultation, 3 product templates; each lists the 7 `faq-tab-*` entries) |
| Deck vs patio, RV, financing, partners | `state_seo_faq` | page metafield `custom.faqs` |
| Landing pages (how-to, why customers) | – | `item` blocks of the FAQ section, in the theme editor |
| A size page | `deck_faq` (`question`, `answer`) | that size's `deck_size_page.faqs` |
| Both material pages and sizes without FAQs | `deck_faq` | `faqs` of `wood-material` / `composite-material` |
| State / city page | `state_seo_faq` | `state_seo.faq` / `city_seo.faq` |
| Blog post | `state_seo_faq` | article `custom.faqs` (after approval). Do not repeat it in the article body |

FAQPage JSON-LD is built from the same list. Questions without an answer are skipped. Only one FAQPage is kept per page.
Note: a `faq-tabs` or grouped `faq-accordion` with an empty `categories` list shows **every** category. Every template lists its own: the 7 `faq-tab-*` tabs (home, FAQ page, consultation, 3 product templates) and the 5 `directory-faq-*` groups (Deck Builders Near Me).

### 6.6 Add a review

1. Metaobjects > `review` > Add entry.
   - `author`, `title`, `body`, `rating` (1–5), `source` (Trustpilot / Google / Facebook)
   - `type`: `text`, `photo` (+ `photos`), `video` (+ `video`, `poster`) or `screenshot`
   - Optional: `product`, `size_label`, `featured`, `date` (real dates only)
2. Where it shows:
   - Walls with "Use all reviews" on and an empty list: automatically.
   - Walls with a picked `reviews` list: add it in the theme editor.
   - Walls set to featured only: tick `featured`.
3. The landing pages' review cards are blocks in `landing-reviews`, not entries. Edit them in the theme editor.
4. The rating and count shown site-wide are settings, not computed from entries (§6.8).

### 6.7 Add a customer video

1. Content > Files: upload the video and a poster image.
2. Metaobjects > `customer_video` > Add entry: `video`, `poster`, `title`, `caption`, `upload_date` (the real date the video was first published, YYYY-MM-DD; the current 15 use 2026-08-13). Without a title, caption, poster and upload date the video still plays but gets no VideoObject structured data.
3. Theme editor > the page > Video carousel > add the entry to `videos` (the 12 templates pick video-01…15). An empty list uses the section's `video` blocks; with no blocks and **Show all Customer video entries** on, every entry shows. An entry without a video file is skipped, and a carousel with no playable video hides itself (**Hide when there are no videos**, on in all 12).

### 6.8 Change the phone number, the review numbers or the address

- **Phone.** Theme settings > Contact and chat:
  - `phone_display` = what visitors read, in the live format `+1 (786) 358-2872`.
  - `phone_tel` = the same number for links, `+17863582872`.
  - Everything that uses `[phone]` or an empty phone field updates.
  - The footer contact link (`tel:` around `[phone]`) and the directory page CTA button (source "Use the store phone") dial `phone_tel`, so nothing is typed twice.
  - The tracking page support line uses a separate number, (551) 220-9220, typed in the `order-hub` setting `support_text`.
  - **One typed copy:** the City template's CTA band (Theme editor > City page template > CTA banner > "Prefer to talk?" phone line) has its own `phone_display` "1 (786) 358-2872" (live wording) and `phone_tel`. Change both there too, or clear them so the global number is used.
- **Review numbers.** Theme settings > Reviews summary: `rating_value`, `rating_count` (written as shown, e.g. `30,215`), `rating_distribution` (five numbers, 5 to 1 stars). Every `[rating]` / `[count]` text and summary updates. Nothing goes to structured data. The announcement bar's stars are a **picture** (`star_img.png`, Rating block > Star image) and do not change with `rating_value`; clear the picture to draw the stars from the rating instead.
- **Address.** Theme settings > Contact and chat > `contact_address`, one line `Street, City, ST 12345` (now "53 Knightsbridge Rd Suite 204, Piscataway, NJ 08854"). The Organization structured data and the home page LocalBusiness use it (LocalBusiness uses SEO and structured data > Local business > Business address instead when that is filled; hours and price range are in the same group). Also change the footer: Theme editor > Footer > contact column > Address (two lines). The address for checkout, invoices and emails is in Admin > Settings > Store details; the theme does not read it.

### 6.9 Run a sale

1. **Discounts.** Create the real discount code (e.g. `WINTER`) with its amount and eligible products. The theme only displays the sale; checkout applies the code.
2. **Theme settings > Promotion and announcement:**
   - `promo_code`: the same code.
   - Amount: per variant in `custom.discount_value`, or `promo_amount` (whole dollars) for every product in `promo_products`.
   - Wording: `announcement_text` (or the announcement message block), the cart drawer section's `promo_text`, the product and size page promo texts.
3. Tick **`promo_enabled`** and save. Sale prices, promo lines, the cart drawer promo line and the announcement sale message appear together. Reserve pages show the Deck Price minus the discount, and that reduced price is the `Price` line on the order.
4. **Free shipping offer (only if the sale includes one).** Theme settings > Promotion and announcement > `free_shipping_threshold` = the order total in whole dollars (e.g. `4000`). This turns on the cart drawer line (`cart-drawer` section `free_shipping_text`), the PDP badge and the price note. Set up the matching free-shipping rate in Settings > Shipping and delivery; the theme only shows it. While it runs, `seo_ship_rate` (199) no longer matches checkout for qualifying orders; Merchant Center may flag the mismatch until the offer ends.
5. Check a product page, a size page and the cart drawer.
6. **End the sale:** untick `promo_enabled`, clear `free_shipping_threshold` (blank = off), then end the code in Discounts and the free-shipping rate in Shipping. At launch both are off: standard shipping is $199.

### 6.10 Assign templates

Pages: open the page > Theme template. Collections: open the collection > Theme template. Templates in use are listed in [§1.2](#12-templates).
At launch: the 7 deck-type pages → `deck-type`, the 8 policy pages → `policy`, `deck-kits` → `deck-kits`. The alias templates ([§1.2](#12-templates)) already render the deck-type pages and 7 policy pages correctly, so only **`deck-kits`** (else the Shop page is a plain Dawn grid) and **`data-sharing-opt-out`** (else a plain page) change what visitors see; the other 14 are a tidy-up that lets the aliases be deleted later. Full list in [`docs/LAUNCH.md`](docs/LAUNCH.md); the mutations are in [`docs/LAUNCH-RUNBOOK.md`](docs/LAUNCH-RUNBOOK.md) §1.

### 6.11 Change the header menus

1. Online Store > Navigation. The header reads three menus: `a-diy-header-left` (picked in the header's **Left menu** setting), `a-diy-header-right` and `a-diy-header-mobile`.
2. The right and phone menus are **typed by handle** in the header settings (Theme editor > Header > **Right menu (handle)** / **Phone menu (handle)**), because a section may hold only one menu picker. Renaming a menu's handle in Navigation breaks the link: type the new handle in the setting too.
3. Empty right-menu handle = the left menu is split around the logo (header setting below it). Empty phone-menu handle = the drawer lists the left and right menus.

### 6.12 Product, reserve and split links

Each kit exists as three products, one per template:

| Product | Handle | Template |
|---|---|---|
| Standard | `<handle>` (`pressure-treated-kiln-dried-wood-deck-kit`, `a-diy-composite-deck-kit`) | `product` |
| Split payments | `<handle>-split-payments` | `split-payments` (selling plans from the adiy-payment-plans app) |
| $250 reserve | `250-<handle>` | `250-products` |

- Size pages: `size-hero` payment options with **Opens product (handle)** (`link_handle`) set to `[handle]-split-payments` (A-DIY payment plan) or `250-[handle]` (A-DIY Reserve) link to that product. `[handle]` is the size's product. The variant with the same title (size / colour) is preselected, and the link follows the colour menu. Blank, or no product with that handle, = no link. These are the existing split-payment and reserve pages, not new pages.
- The material switch on the product templates links the wood and composite products of the same mode (`product_1` / `product_2` in each template: the standard pair, `250-…` pair, `…-split-payments` pair).
- A new kit needs all three products with these handles, each on its template, with the same variant titles.

---

## 7. Standards

The theme is held to the checks in [§9](#9-developer-qa-tools). Run them before every upload or push. Results on this branch (file checks re-run at fae6b4c for docs6; the page checks are from earlier runs):

| Check | Result |
|---|---|
| Theme Check (`tc.sh`) | `valid: True`, 0 errors. Warnings: `LiquidComplexity` (`facets`, `image-with-text`, `main-product`, `multicolumn`, `product-cards`) and `ExcessiveSettingsCount` (`image-banner` 43, `image-with-text` 42 section settings; a Theme Check advice level, not an upload rule: upload validation passes). The two remote assets (`video` YouTube thumbnail, `layout-head` Ahrefs script) are kept on purpose with `theme-check-disable-next-line` |
| Upload validation | 0 errors |
| Settings keys | 0 issues |
| Dev notes | 0 gaps |
| `visible_if` rules | 0 errors (284 rules) |
| Palette | 0 colour literals outside `adiy-tokens.css` |
| One H1 | One H1 on all 69 checked pages at 1440 and 390 (recheck-5); the password page has a hidden shop-name H1 fallback (43afc77) and the order hub keeps one H1 in every view (a11y-3) |
| JSON-LD | One emitter per type; `layout-content` drops a second FAQPage or ItemList |

Code rules:
- Every image goes through `snippets/responsive-image`. No hard-coded images, no asset images as content.
- No inline `style=""` except one custom property for a per-item value.
- Copy is the exact wireframe text. Missing facts are never invented.
- Prices always come from variant data through money filters.
- Reuse sections through settings. Never make a per-page copy.

Approved exceptions (owner decisions):
- **Payment icons** in the footer come from Shopify (`shop.enabled_payment_types` + `payment_type_svg_tag`), so they follow the enabled payment methods.
- **Gift card page** (`templates/gift_card.liquid`): Shopify's `gift-card/card.svg` illustration and Apple's "Add to Apple Wallet" badge, both served by Shopify.
- **Video poster**: when the `video` section has no cover image and uses a YouTube URL, it shows YouTube's own thumbnail (`i.ytimg.com/vi/<id>/hqdefault.jpg`). This is the `RemoteAsset` warning.

---

## 8. Known gaps

- Store content still to do before launch (deposit "[DATE]" placeholders, refund restocking-fee wording, two article phrases, Admin heading levels, the home page meta description, covers for 14 customer videos, a larger patio photo, the Alaska page, the tracking service): [`docs/CONTENT-CHECKLIST.md`](docs/CONTENT-CHECKLIST.md), "Still to do before launch". The content already written to the store, and how to undo it, is in the same file.
- Media still missing: `content_card` icons and the layer and step card images, `deck_size_extra.card_image` (the card falls back to the size's hero photo), layer hotspots, review posters. See the content checklist.
- Store data the theme does not change, handled at launch ([`docs/LAUNCH.md`](docs/LAUNCH.md), [`docs/LAUNCH-RUNBOOK.md`](docs/LAUNCH-RUNBOOK.md)): template reassignments (2 change what visitors see, `deck-kits` and `data-sharing-opt-out`; 14 are covered by the alias templates), the order tracker worker's personal-data leak (it must return shipping status only), TinySEO JSON-LD, file renames, the 211 leftover Dawn files and the 2 QA debug files (`sections/qa-debug.liquid`, `templates/collection.qa-debug.json`) on the preview theme.
- Alias templates: the 7 deck-type and 2 policy aliases must stay identical to `page.deck-type` / `page.policy` until the pages are reassigned; an edit to one in the theme editor does not reach the others.
- Video structured data uses one upload date (2026-08-13, from the live site) for all 15 customer videos, because Shopify does not give the theme a file's upload date. Correct `customer_video.upload_date` per video if the real dates are known.
- Product JSON-LD AggregateRating uses only the product's own reviews (Google does not allow store-wide ratings on a Product), while the page shows the store-wide 4.8 / 30,215. Client decision.

---

## 9. Developer QA tools

The QA scripts are **not in this repository**. They live in the wireframe workspace, `/home/user/wireframe/qa` (Node ES modules; `npm install` there once; Playwright and Chromium are preinstalled, never run `playwright install`). Each takes the theme folder as its argument, reads files only, and exits non-zero on a failure. Run them from the `qa` folder:

```bash
cd /home/user/wireframe/qa
T=/path/to/this/theme             # e.g. /home/user/adiy_noibu_v2

bash tc.sh $T                     # Theme Check summary; lists every error as "ERR <file> <line> <check>". Needs Shopify CLI
node upload-validate.mjs $T       # the rules Shopify enforces on upload (schema JSON, setting types and defaults,
                                  #   richtext format, image values, block types, link_list limit, template limits). --warn, --only <file>
node settings-keys-check.mjs $T   # every setting / block key in templates, section groups and settings_data exists in its schema
node devnotes-check.mjs $T        # every setting has label + info, settings grouped under headers, every Liquid file in
                                  #   layout/sections/snippets opens with a top comment. --quiet prints only the totals
node visible-if-check.mjs $T      # every visible_if is {{ … }}, on a supported setting type, and references existing settings
node palette-check.mjs $T         # no colour literal outside assets/adiy-tokens.css (--inventory lists every use)
```

Expected: `tc.sh` prints `valid: True` and no `ERR` line; the other five report 0 errors / issues / gaps.

Storefront checks (need network access to the store):

| Script | What it does |
|---|---|
| `node live-shot.mjs [--label L] [--only home,state] [--widths 1440,390]` | Screenshots of the **unpublished preview theme** through `https://a-diy.com/?preview_theme_id=324555735062`, next to the wireframe boards, with a pixel diff. Asserts the preview theme id and role on every page (never the live theme). Pages: `live-pages.json`. Output: `shopify-shots/<label>/` (`summary.md`, `index.html`). Read-only |
| `node seo-check.mjs <url or html>` | One H1, heading order, title, canonical, alt text |
| `node jsonld-check.mjs <url or html>` | JSON-LD types and duplicates |
| `bash run-all.sh` | Wireframe-vs-build bundle (SEO, JSON-LD, Lighthouse, pixel diff) for one page |

Reports from earlier runs are in `/home/user/wireframe/qa/reports/` (e.g. `preview-leftover-files.txt`, the leftover files to delete from the preview theme: 211 Dawn files, runbook B7). The scripts are documented in `/home/user/wireframe/qa/README.md`. They can be copied into a `tools/` folder in this repository if the owner asks; until then, use them from the wireframe workspace.

