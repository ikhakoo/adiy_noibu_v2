# A-DIY Shopify theme

Online Store 2.0 theme for A-DIY deck kits, built on Dawn 16.2.0 (branch `restructure`).
Every statement here was checked against the theme files. Where the store data is not there yet, this README says so.

Other docs:
- [`docs/LAUNCH.md`](docs/LAUNCH.md): what to do in Shopify Admin before and at go-live.

Contents
1. [File structure](#1-file-structure)
2. [Global settings](#2-global-settings)
3. [Sections](#3-sections)
4. [Snippets](#4-snippets)
5. [Data model (metaobjects and metafields)](#5-data-model-metaobjects-and-metafields)
6. [How-to guides (Shopify Admin)](#6-how-to-guides-shopify-admin)
7. [Standards](#7-standards)
8. [Known gaps](#8-known-gaps)

---

## 1. File structure

The Dawn cleanup removed 211 files: 121 unused Dawn sections, snippets and assets, and 90 non-English locale files. The theme is English only.
There are no `templates/customers/*` files. The store does not use classic customer accounts; the customer area is the A-DIY Hub (`/pages/tracking`, section `order-hub`).

```
layout/       theme.liquid, theme.landing.liquid, password.liquid
templates/    39 files: 37 JSON templates + robots.txt.liquid + gift_card.liquid (Shopify requires Liquid there)
sections/     61 sections + 3 section groups (header-group, footer-group, landing-group)
snippets/     72 snippets
assets/       164 files: adiy-tokens.css, base.css, section-*.css, component-*.css, adiy-*.js, Dawn JS, icons
config/       settings_schema.json, settings_data.json (preset "A-DIY")
locales/      en.default.json, en.default.schema.json (nothing else)
.theme-check.yml   extends theme-check:recommended
```

### 1.1 Layouts

| File | What it does |
|---|---|
| `layout/theme.liquid` | Default layout: `layout-head`, `{% sections 'header-group' %}`, `<main>` with `layout-content`, `{% sections 'footer-group' %}`, `{% section 'cart-drawer' %}`, `layout-scripts` |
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
| `collection.deck-kits` | `deck-kits` collection (needs reassigning, see LAUNCH) |
| `collection`, `list-collections`, `search`, `cart`, `404`, `blog`, `article`, `password`, `gift_card` | Standard Shopify pages |
| `page.state-seo` | All `/pages/deck-builders-<state>` pages |
| `page.city-seo` | All `/pages/deck-builders-<city>-<abbr>` pages |
| `page.deck-builders-near-me` | Directory of state guides |
| `page.deck-type` | The 7 deck-type pages (backyard, DIY, floating, mobile home, patio, platform, prefab) |
| `page.policy` | The 8 policy pages under `/pages/` |
| `page.tracking` | A-DIY Hub / order tracking |
| `page.how-to-build-a-deck`, `page.why-customers-choose-adiy` | Landing pages (landing layout) |
| `page.about-us`, `page.contact-us`, `page.dc-ty-page`, `page.deck-financing`, `page.deck-vs-patio`, `page.faq`, `page.free-design-consultation`, `page.modular-rv-deck`, `page.partners`, `page.reviews`, `page.why-a-diy`, `page` | One content page each (`page` is the default: title + content) |

### 1.3 Assets

| Pattern | Purpose |
|---|---|
| `adiy-tokens.css` | **The only file with colour values.** Palette, type scale, spacing, paddings, containers, radius, shadows, motion, focus ring, scheme classes. Loaded first |
| `base.css` | Dawn base still needed by kept Dawn modules, plus the A-DIY base layer (type, containers, buttons, stars, breadcrumbs, the non-blocking CSS rule) |
| `section-<name>.css` | One stylesheet per section, printed by `snippets/section-css`. `section-content.css` is shared by `main-page`, `main-article`, `article-faq` |
| `component-*.css`, `snippet-*.css` | Shared component styles; `snippet-deck-price.css` and `snippet-kit-card.css` are loaded by their snippet |
| `policy.css` | Shopify's own `/policies/*` pages (loaded only when `request.page_type == 'policy'`) |
| `adiy-*.js` | One custom element per job, loaded with `defer` by the section that needs it: accordion, carousel, chat, consultation-form, contact-form, gallery, mega-menu, purchase, reviews-wall, rte, share, sticky-header, tabs, video-card, video-toggle |
| `adiy-editor.js` | Theme editor only (loaded by `layout-scripts` when `request.design_mode`): on block/section select it opens the selected FAQ item, product tab or filter tab, scrolls carousels to the card, pauses the logo rotator and icon-strip marquee, reveals hidden gallery groups, opens the mega menu panel and the cart drawer; on `section:load` it re-attaches the header cart icon and the sticky header's announcement observer |
| Other A-DIY JS | `comparison-table.js`, `deck-layers.js`, `delivery-estimate.js`, `faq-filter.js`, `location-directory.js`, `order-hub.js`, `size-grid.js` |
| Dawn JS kept | `global.js`, `cart.js`, `cart-drawer.js`, `product-form.js`, `product-info.js`, `media-gallery.js`, `predictive-search.js`, `facets.js` and the other Dawn scripts that cart, product and search still need |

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
| `json-ld-*` | Structured data: organization, website (once per page from `layout-head`), product, faq, itemlist, breadcrumbs, article |

---

## 2. Global settings

Theme settings (`config/settings_schema.json`). Groups and ids:

| Group | Setting ids |
|---|---|
| Logo and favicon | `logo`, `logo_width`, `logo_footer`, `favicon` |
| Colours | `color_brand`, `color_brand_soft`, `color_ink`, `color_text`, `color_muted`, `color_muted_on_dark`, `color_surface`, `color_white`, `color_line`, `color_error`, `color_error_soft`, `color_schemes` (Dawn sections only) |
| Typography | `type_header_font`, `type_heading_weight`, `type_body_font` (Outfit) |
| Layout | `page_width`, `animations_reveal_on_scroll` |
| Buttons | `button_radius`, `button_hover_glow` |
| Social media | `social_facebook_link`, `social_instagram_link`, `social_tiktok_link`, `social_youtube_link` |
| Contact and chat | `phone_display`, `phone_tel`, `email`, `partners_email`, `contact_address`, `partner_apply_url`, `partner_login_url`, `chat_provider`, `chat_selector`, `chat_fallback_link` |
| Promotion and announcement | `promo_enabled`, `announcement_text`, `promo_code`, `promo_amount`, `promo_products`, `promo_badge`, `promo_price_note`, `promo_eligible_note`, `free_shipping_threshold`, `free_shipping_text` |
| Cart and delivery | `cart_type`, `show_vendor`, `show_cart_note`, `cart_drawer_collection`, `cart_color_scheme`, `delivery_min_days`, `delivery_max_days`, `delivery_label`, `shipping_line`, `financing_months`, `financing_apr_text` |
| Reserve and split payments | `reserve_deposit`, `reserve_months_ahead`, `reserve_products`, `reserve_terms_page`, `reserve_error_text`, `split_default_plan`, `split_eta_text` |
| Reviews summary | `rating_value`, `rating_count`, `rating_distribution`, `reviews_page` |
| Search | `predictive_search_enabled`, `predictive_search_show_vendor`, `predictive_search_show_price` |
| Dawn cards and badges | `card_*`, `collection_card_*`, `blog_card_*`, `badge_position`, `sale_badge_color_scheme`, `sold_out_badge_color_scheme`, `currency_code_enabled` |
| SEO and structured data | `seo_org_name`, `seo_legal_name`, `seo_org_logo`, `seo_share_image`, `seo_same_as` |
| Customer accounts | `customer_account_menu` (the header account icon is off: `show_account: false`) |

`snippets/layout-scripts` passes chat, phone, delivery, promo, financing, reserve and split values to JS as `window.adiySettings`.

**Unused settings.** Every global setting is read by the theme; 14 unused ones were removed in the standards pass.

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
Check: `node qa/palette-check.mjs <theme>` (wireframe repo) fails on any colour literal outside `adiy-tokens.css`.

**Colour schemes.** Each A-DIY section has a `color_scheme` select: `white`, `surface`, `brand-soft`, `brand`, `ink`. It adds the class `scheme-<value>`, which sets `--scheme-bg`, `--scheme-text`, `--scheme-body`, `--scheme-muted`, `--scheme-line`, `--scheme-link` and the button variables.
Dawn's `color_schemes` (scheme-1 … scheme-5) are only for the Dawn sections still in use (cart, search, collection grid, password). Keep them equal to the palette: 1 White, 2 Surface, 3 Brand, 4 Ink, 5 Brand tint.

**Rule: no new colours.** Do not add hues, shades or colour settings. Pick one of the 11 or one of the 10 derived tokens above. Hover goes brand → ink. Focus ring: 2px solid brand, 2px offset (white on ink or brand).

### 2.2 Reviews

| Setting | Value now | Used for |
|---|---|---|
| `rating_value` | `4.8` | `[rating]` token, rating summaries, stars in the announcement bar |
| `rating_count` | `30,215` | `[count]` token, "Based on [count] reviews" |
| `rating_distribution` | `91,9,0,0,0` | Distribution bars (5 to 1 stars) when a section has no bar values |
| `reviews_page` | – | Link of the rating in the announcement bar |

- These are the live site numbers. Copy never types them: it uses `[rating]` and `[count]` (snippet `review-tokens` in announcement-bar, landing-topbar, landing-reviews, icon-strip, stat-band, hero-split; `review-summary` in reviews-wall).
- An empty setting hides the whole sentence on the storefront and shows `[To be supplied]` in the editor.
- These values are marketing copy only. They never reach JSON-LD. Product AggregateRating comes only from the product metafields `reviews.rating` / `reviews.rating_count`.

### 2.3 Phone

| Setting | Value now | Used for |
|---|---|---|
| `phone_display` | `+1 (786) 358-2872` | The one visible number: announcement bar, header drawer, footer, help cards, CTA buttons, consultation form |
| `phone_tel` | `+17863582872` | `tel:` links and Organization JSON-LD |
| `tracking_phone` | `(551) 220-9220` | Not read by any section or snippet. The Hub's support line types (551) 220-9220 in `order-hub` → `support_text` |

- `[phone]` in text is replaced by `phone_display`: announcement-bar phone label, footer contact text, cta-banner button labels and text, multicolumn card text.
- Sections that have their own phone fields leave them empty, so the global number is used.
- `tel:` links follow `phone_tel`: in the footer contact text a link to just `tel:` is filled with it, and cta-banner buttons have the link source **Use the store phone** (Directory CTA).

### 2.4 Promotion switch

- `promo_enabled` (**default off**) turns every sale element on or off at once: sale prices, promo lines with the copy-code button, the cart drawer promo line, the sale message in the announcement bar (message blocks with "Sale message" ticked), and promo values in `window.adiySettings`.
- While it is off, every page shows regular prices only. The sale wording stays in place for the next sale:
  - announcement bar: the message block text, else `announcement_text`;
  - cart drawer: section `cart-drawer` setting `promo_text` (`[amount]` = `promo_amount`, `[code]` = `promo_code`; needs `promo_amount`) and `free_shipping_text`;
  - product and size pages: the promo block / setting texts of `main-product` and `size-hero`.
- The rule is in `snippets/deck-sale`:
  - Promotion is live when `promo_enabled` is on and a code exists (product metafield `custom.promo_code`, else `promo_code`).
  - Discount = variant metafield `custom.discount_value` (money or number, dollars); else `promo_amount`, but only for products in `promo_products`.
  - Sale price = price − discount, only if 0 < discount < price.
- The theme only shows the sale. The real discount is the code in Shopify Discounts. See [§6.9](#69-run-a-sale).

### 2.5 Financing, delivery, chat

- `financing_months` (24): monthly price = regular price ÷ months, rounded up (`deck-sale`, `payment-options`, `size-hero`, `hero-split` price card).
- `delivery_min_days` / `delivery_max_days` (10 / 14 business days): delivery estimate in the cart drawer and on product pages.
- Chat: every `#chat` link or `[data-chat]` button opens Gorgias (`assets/adiy-chat.js`). If the chat app is not loaded, it goes to the first of: the button's own fallback, **`chat_fallback_link`** (now `/pages/contact-us`), the header's fallback, `tel:` phone, `mailto:` email, the contact page.

---

## 3. Sections

Templates were taken from the JSON files (`sections` → `type`) of `templates/*.json` and `sections/*-group.json`.
Shared settings on A-DIY sections: `padding_top` / `padding_bottom` (+ `_mobile`), `color_scheme`, `heading_tag` (h1–h4, p), often `anchor_id`. Sections whose data is empty hide on the storefront and show `[To be supplied]` in the editor.

### 3.1 Site chrome

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `announcement-bar` | Top bar: rating link, sale message, "Message Us" chat, phone. Styles normal / home / landing | `header-group` | Settings `rating_value`, `rating_count`, `reviews_page`, `announcement_text`, `promo_enabled`, `phone_display`, `phone_tel`; tokens `[rating]` `[count]` `[phone]` |
| `header` | Green bar: left menu, logo, right menu, cart; Shop mega panel; phone drawer; floating chat pill. Never outputs a heading | `header-group` | Section menus `menu_left`, `menu_right`, `menu_mobile`; `mega_card` blocks; settings `logo`, `phone_display`, `phone_tel`; section `show_chat_pill`, `chat_pill_label`, `chat_fallback_link` |
| `footer` | Black footer: logo, newsletter (Shopify form or Klaviyo), social, link columns, contact column, legal line, payment icons | `footer-group` | `logo_footer`, `social_*`, `phone_display` (`[phone]`), `phone_tel` (a bare `tel:` link), `[year]`; payment icons from `shop.enabled_payment_types` |
| `cta-banner` | Call-to-action band. Styles `consultant` (footer, every page), `brand`, `ink`, `landing` | `footer-group`, `page.city-seo`, `page.deck-builders-near-me`, `page.how-to-build-a-deck`, `page.partners`, `page.state-seo`, `page.why-customers-choose-adiy` | Blocks; `phone_*` (`[phone]`, button source `phone` → `tel:` + `phone_tel`), `partner_apply_url`, `partner_login_url`; `[state]`/`[city]` tokens |
| `landing-topbar` | Slim dark bar on the landing pages: rating line, review count, message | `page.how-to-build-a-deck`, `page.why-customers-choose-adiy` | `[rating]`, `[count]` |
| `cart-drawer` | Static section with the cart drawer copy; renders `snippets/cart-drawer` | both storefront layouts | Section texts; settings `promo_enabled`, `promo_code`, `promo_amount`, `free_shipping_threshold`, `delivery_min_days`, `delivery_max_days`, `reserve_products`, `phone_tel`, `show_cart_note` |
| `cart-icon-bubble` | Section Rendering target for the cart count (no schema) | fetched by Dawn cart JS | – |

### 3.2 Heroes and content blocks

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `image-banner` | Full-bleed or card hero, overlay or gradient, phone slides. Can be the H1 | `index`, `page.about-us`, `page.city-seo`, `page.dc-ty-page`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.why-a-diy` | Blocks. City pages bind `city_seo.hero_eyebrow`, `hero_heading`, `hero_intro`, `hero_image`; breadcrumb from `location-crumbs` |
| `hero-split` | Two-column hero (H1 + media). Styles state, directory, financing, partners, landing | `page.deck-builders-near-me`, `page.deck-financing`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.partners`, `page.state-seo`, `page.why-customers-choose-adiy` | Blocks. State pages bind `state_seo.hero_heading`, `hero_intro`, `hero_image`, `hero_image_alt`. Chips: a menu, else `city_seo_state` entries with `popular` = true and a `page`. `financing_months`, `[rating]`/`[count]` |
| `rich-text` | Centred heading / text / buttons / quote. Containers plain, dark-panel | `collection.deck-kits`, `page.city-seo`, `page.contact-us`, `page.deck-type`, `page.deck-vs-patio`, `page.faq`, `page.free-design-consultation`, `page.state-seo`, `page.why-a-diy` | Blocks; quote block can pick a `review` entry. Deck-type pages bind page `custom.type_h1`, `custom.type_intro`, `custom.type_detail_heading`, `custom.type_detail_body` |
| `image-with-text` | Media + text. Layouts split, card, compact-banner, rows. Image, Shopify video or YouTube/Vimeo | `collection.deck-material`, `collection.deck-size-master`, `index`, `page.about-us`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.state-seo`, `page.why-a-diy`, product ×3 | Blocks. Deck pages bind `deck_size_page` `xl_eyebrow`, `xl_heading`, `xl_text`, `xl_button_label`, `xl_image`, `xl_image_alt`, `twin.collection`; `[twin_price]` |
| `multicolumn` | Card grid: 7 card styles, 1–6 columns, swipe row | `collection.deck-material-hub`, `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.contact-us`, `page.deck-financing`, `page.deck-type`, `page.deck-vs-patio`, `page.faq`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.partners`, `page.state-seo`, `page.why-a-diy`, `page.why-customers-choose-adiy`, product ×3 | Blocks; lists `cards` (`content_card`), `use_cases` (`deck_use_case`: title, text, image, image_alt), `quote_review` (`review`) or `quote_text`/`quote_name`/`quote_cite`. Size pages bind `deck_size_extra.fit_heading` (collection `custom.deck_size_extra`), `deck_size_page.fits_intro`, `use_cases`, `quote_*`. `[phone]` |
| `icon-strip` | Row of icon + 1–2 lines; row, marquee or both | `collection.deck-kits`, `collection.deck-material-hub`, `index`, `page.city-seo`, `page.deck-type`, `page.how-to-build-a-deck`, `page.state-seo` | `item` blocks; `[rating]`/`[count]` |
| `stat-band` | Big numbers with labels | `collection.deck-size-master`, `page.deck-builders-near-me`, `page.how-to-build-a-deck`, `page.why-customers-choose-adiy` | Blocks. Source `area` (`area_sqft`, else width × length), `build` (`build_stat` else live `build_value`; label `build_stat_label` else `build_label`), `warranty` (material entry `warranty_stat` / `_label`; hidden when empty). `[rating]`/`[count]` |
| `steps` | Numbered process. Layouts timeline, cards, image-list | `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.deck-financing`, `page.deck-vs-patio`, `page.how-to-build-a-deck`, `page.partners`, `page.state-seo`, `page.why-a-diy`, `page.why-customers-choose-adiy` | Source `material`: the material's `deck_size_extra.timeline` (`content_card`), intro `deck_size_extra.timeline_intro` (size, then material); else `step` blocks |
| `comparison-table` | A-DIY vs alternatives. Layouts columns, table, visual | `collection.deck-material-hub`, `page.deck-financing`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.partners`, `page.state-seo`, `page.why-a-diy`, `page.why-customers-choose-adiy`, product ×3 | Blocks; optional `price_product` for computed prices |
| `before-after` | "The long view": before / after photo panels, banner, sources | `page.deck-vs-patio` | `tile` blocks |
| `logo-bar` | Press logos with a quote, one highlighted at a time (pause button) | `index` | `logo` blocks |
| `video` | Heading, text, one click-to-play video | `collection.deck-kits`, product ×3 | `video` (Shopify) or `video_url`; poster `cover_image`, else YouTube's own thumbnail |
| `photo-gallery` | Customer photo mosaic with lightbox. Hidden on the storefront until it has photos | `index`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.why-a-diy` | `photo` blocks |
| `main-page` | Page title (H1) + page content. `title_style` page / policy | `page`, `page.policy` | Page title and content |

### 3.3 Products and deck pages

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `main-product` | Gallery + buy box. `purchase_mode` standard / reserve / split | `product`, `product.250-products`, `product.split-payments` | Variant `custom.deck_price`, `custom.discount_value`, `custom.variant_image`, `smart.size_series`; product `custom.product_title`, `custom.product_sub_title`, `custom.material_sibling`, `custom.product_details`, `custom.image_gallery_top_badges`, `custom.promo_code`, `smart.short_name`, `reviews.rating`, `reviews.rating_count`; shop `payment_plans.pay_in_full`; selling plans (adiy-payment-plans app); promo settings, `financing_months`, `reserve_*`, `split_*` |
| `product-cards` | Kit cards in 5 styles (feature, detailed, selection, compact, overlay). ItemList JSON-LD on collection pages | `collection.deck-kits`, `collection.deck-material-hub`, `index`, `page.about-us`, `page.city-seo`, `page.dc-ty-page`, `page.deck-vs-patio`, `page.faq`, `page.modular-rv-deck`, `page.state-seo`, `page.why-a-diy` | `card` blocks (product); product `custom.short_description`, price |
| `kit-inclusions` | What ships in the kit. Layouts product, material | `collection.deck-material`, `collection.deck-size-master`, product ×3 | Product: `custom.spec_cards` (or `custom.specs` if it is a reference list), `custom.included` (`content_card`), `custom.specs_image`. Material: deck pages bind `deck_size_page.kit_image`, `kit_intro`; the material's `deck_size_extra.crate_items` (`content_card`); spec rows from `deck_size_page.specs` ("Label \| Value" lines) |
| `size-hero` | Size page buy box: H1, image, colour, price, promo, financing, Add to cart. Product JSON-LD | `collection.deck-size-master` | Collection `custom.deck_size` → `deck_size_page`: `h1` else `hero_heading`, `eyebrow` (`deck_size_extra`), `hero_lede`, `hero_image`, `hero_image_alt`, `product`, `variants`; variant price data via `deck-sale` |
| `size-grid` | Sizes as shop cards or footprint tiles, tabs, sort, swatches. ItemList JSON-LD | `collection.deck-material`, `collection.deck-size-master`, `collection.deck-sizes` | Source `auto`/`all`: every `deck_size_page` entry with width and length (wood first, then width, then length; `auto` keeps the page's material). Source `list`: `size_pages`. Card data from `size-card` |
| `deck-layers` | Exploded deck image with hotspots and a numbered layer list | `collection.deck-material`, `collection.deck-size-master`, `page.modular-rv-deck` | Source `material`: the material's `deck_size_extra.layers` (`content_card`: title, text, value, hotspot_x, hotspot_y), `deck_size_extra.layers_image`; intro `layers_intro` (size, then material); else `layer` blocks |
| `video-carousel` | "Every Deck Has a Story" customer video slider | `collection.deck-material`, `collection.deck-size-master`, `index`, `page.city-seo`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.modular-rv-deck`, `page.state-seo`, `page.why-a-diy`, product ×3 | `videos` (`customer_video`: video, poster, title, caption), else `video` blocks |

### 3.4 Reviews and FAQ

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `reviews-wall` | Rating summary + wall of review cards. Layouts masonry, grid | `collection.deck-material-hub`, `collection.deck-material`, `collection.deck-size-master`, `index`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.modular-rv-deck`, `page.reviews`, `page.why-a-diy`, product ×3 | `reviews` list (`review`), or every `review` entry when "Use all reviews" is on; `rating_value`, `rating_count`, `rating_distribution` |
| `landing-reviews` | "Rated Excellent by Verified Buyers" on the landing pages | `page.how-to-build-a-deck`, `page.why-customers-choose-adiy` | `review`, `bar` and `pill` blocks; `[rating]`, `[count]`, `rating_distribution`. No JSON-LD |
| `faq-tabs` | One tab per FAQ category. FAQPage JSON-LD | `index`, `page.faq`, `page.free-design-consultation`, product ×3 | `categories` (`faq_category`: title, anchor, items → `state_seo_faq`). **Empty = every `faq_category` entry** |
| `faq-accordion` | Q/A list. Layouts centred, split, aside, grouped (search + group nav). FAQPage JSON-LD | `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.deck-builders-near-me`, `page.deck-financing`, `page.deck-vs-patio`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.partners`, `page.state-seo`, `page.why-customers-choose-adiy` | Source `auto`: `deck_size_page.faqs` (`deck_faq`), then the material entry's `faqs`, then page `custom.faqs`; else the `faqs` list (state pages bind `state_seo.faq`, city pages `city_seo.faq`); else `item` blocks. Grouped: `categories` (`faq_category`, empty = all) |
| `article-faq` | FAQ under a blog post. Hidden when empty | `article` | Article `custom.faqs` (`state_seo_faq`) |

### 3.5 Location pages and the Hub

| Section | Purpose | Used in | Data |
|---|---|---|---|
| `location-directory` | "Browse deck guides by state": region tabs, toggle, state tiles, search index for the hero search | `page.deck-builders-near-me` | "States by region" setting (50 states); each enriched from the `city_seo_state` entry with the same handle: `abbreviation`, `page`, `cities`, `directory_teaser`, `delivery_available` |
| `location-cities` | City cards. Mode `state` (state page) or `siblings` (city page "Service area") | `page.city-seo`, `page.state-seo` | State: `city_seo_state.cities` (`city_seo_city`) first, then page `state_seo.cities` (`state_seo_city`, read directly, so more than 50 work), chips from `state_seo.nearby_states`. City: the state's `cities`, else `city_seo.service_cities`; `city_seo.service_heading`, `service_intro` |
| `location-permits` | Permit guidance. Layout state or city. Hidden when the facts are empty | `page.city-seo`, `page.state-seo` | State: bound `state_seo.permits_heading`, `permits_lead`, `permits_body`, `permits_callout`, `permits_card_heading`, `permits_questions`, `permits_city_heading`, `permits_city_text`; read `permits_official_url`, `permits_official_label`, `permits_reviewed_date`. City: `city_seo.permits_heading`, `permits_intro`, `permits_rule`, `permits_note`, `jurisdictions_heading`, `jurisdictions` (JSON), `jurisdiction_images`, `process_heading`, `process_steps` (JSON), `permit_questions`. City specialist box and diagram card: `specialist` / `diagram` blocks |
| `location-climate` | City climate cards, stats, best time to build. Hidden without data | `page.city-seo` | `city_seo.climate_heading`, `climate_intro`, `climate_image`, `climate_image_tag`, `climate_cards` (JSON), `climate_stats` (JSON), `season_image`, `season_heading`, `season_text`, `seasons` (JSON) |
| `deck-elevation` | Elevated decks and foundation options (static copy) | `page.city-seo`, `page.state-seo` | Place name from `location-context` |
| `order-hub` | A-DIY Hub on `/pages/tracking`: search, order card with resources (`resource` blocks, one per link type), live progress | `page.tracking` | Order tracker worker (setting `endpoint`); `require_email`, `request_method` (GET now), `fulfilled_redirect` |

### 3.6 Commerce pages (Dawn base, restyled or kept)

| Section | Purpose | Used in |
|---|---|---|
| `main-cart-items`, `main-cart-footer` | Cart lines and totals. One H1 in both filled and empty state | `cart` |
| `main-search` | Search results, facets, no-results | `search` |
| `main-404` | Page not found | `404` |
| `main-article` | Blog post. BlogPosting JSON-LD | `article` |
| `main-blog` | Blog index, 6 posts per page. Blog JSON-LD | `blog` |
| `main-collection-banner`, `main-collection-product-grid` | Default collection page (grid adds ItemList JSON-LD) | `collection` |
| `main-list-collections` | `/collections` | `list-collections` |
| `email-signup-banner` | Newsletter box on the password page | `password` |
| `main-password-header`, `main-password-footer` | Password page header and footer | `layout/password.liquid` |

### 3.7 Kept but in no template

- Fetched by Dawn JS through the Section Rendering API: `cart-live-region-text`, `predictive-search`, `cart-notification-button`, `cart-notification-product` (only when `cart_type` = notification; now `drawer`), `bulk-quick-order-list`, `quick-order-list`.
- Merchant tools, added in the theme editor if needed: `apps` (app blocks), `custom-liquid`.

---

## 4. Snippets

Parameters are in each snippet's top comment.

| Group | Snippets |
|---|---|
| Layout | `layout-head` (meta, canonical, OG, tokens, base CSS, Organization + WebSite JSON-LD, noindex rules), `layout-content`, `layout-scripts` (`window.adiySettings`, chat script, star sprite), `head-styles` (font and palette CSS from settings), `meta-tags`, `section-css`, `section-style` (padding variables), `stars-sprite` |
| Core UI | `responsive-image` (the only way to print a merchant image), `button`, `section-heading`, `icon`, `stars`, `breadcrumbs` (visible trail + BreadcrumbList from one source), `loading-spinner` |
| Structured data | `json-ld-organization`, `json-ld-website`, `json-ld-product`, `json-ld-faq`, `json-ld-itemlist`, `json-ld-breadcrumbs`, `json-ld-article` |
| Prices and buying | `deck-sale`, `deck-price`, `promo-line`, `payment-options`, `payment-plans`, `reserve-form`, `delivery-estimate`, `help-card`, `pdp-material-switch`, `pdp-variant-picker`, `kit-card`, `cart-drawer` |
| Deck pages | `material-context`, `deck-tokens`, `size-card` |
| Location pages | `location-context`, `location-crumbs`, `location-city-card`, `token-replace` |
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
| `[state]`, `[abbr]`, `[city]`, `[city_state]`, `[wood_from]`, `[composite_from]` | place from `location-context` | `token-replace` (location sections, hero-split, image-banner, cta-banner) |
| `[size]`, `[width]`, `[length]`, `[area]`, `[build]`, `[material]`, `[material_lower]`, `[material_name_lower]`, `[deposit]`, `[twin_price]` | `deck_size_page` + material entry, `reserve_deposit` | `deck-tokens` (deck page sections, `json-ld-faq`) |
| `[price]`, `[code]`, `[sale]`, `[monthly]`, `[monthly_regular]`, `[months]` | variant price data | `size-hero` |

---

## 5. Data model (metaobjects and metafields)

Sources: the theme code, `wireframe/import/live-schema-check.md` (read-only check of the live store, 2026-12-15) and `wireframe/import/README.md` (import package, not run yet).

**Status words:** **LIVE** = exists on the store now. **IMPORT** = created by the import package; create the definitions before the theme upload, because templates bind some of them as dynamic sources. Where planned and live key names differ, the theme reads both (e.g. `h1`, else `hero_heading`), so pages work with live data alone; parts that only have IMPORT data stay empty until it exists.

### 5.1 Metaobject types

| Type | Status | Fields the theme reads | Read by |
|---|---|---|---|
| `deck_size_page` | LIVE (26: 24 sizes `<material>-<W>x<L>-seo`, plus `wood-material`, `composite-material`) | `name`, `material` ("wood"/"composite"), `width`, `length`, `product`, `variants`, `collection`, `twin`, `hero_heading`, `hero_lede`, `hero_image`, `hero_image_alt`, `build_value`, `build_label`, `layers_intro`, `fits_intro`, `use_cases`, `quote_text`, `quote_name`, `quote_cite`, `xl_*`, `kit_image`, `kit_intro`, `specs`, `faqs` (→ `deck_faq`). The definition is at Shopify's **40-field maximum**: new fields go on `deck_size_extra` | size-hero, size-grid, size-card, stat-band, deck-layers, steps, faq-accordion, kit-inclusions, multicolumn, image-with-text, deck-tokens |
| `deck_faq` | LIVE (131) | `question`, `answer` (multi-line text) | faq-accordion (size and material pages) |
| `deck_use_case` | LIVE (166, 3 per size) | `title`, `text`, `image`, `image_alt` | multicolumn (`use_cases`) |
| `city_seo_state` | LIVE (10 states) | `name`, `cities` (→ `city_seo_city`). IMPORT adds: `abbreviation`, `page`, `delivery_available`, `directory_teaser`, `popular` | location-context, location-directory, location-cities, hero-split chips |
| `city_seo_city` | LIVE (100, handle `<abbr>-<slug>`) | `name`, `page_handle`, `image`, `image_alt` | location-cities, location-directory |
| `state_seo_city` | LIVE (588, handle `<abbr>-city-<slug>`, publishable) | `name`, `link`, `image`, `image_alt` | location-cities (state page "City cards") |
| `state_seo_faq` | LIVE (1,643, publishable). The site-wide FAQ item | `question`, `answer` (rich text, required) | faq-tabs, faq-accordion, article-faq, json-ld-faq |
| `faq_category` | IMPORT (12: `faq-tab-about`, `-general`, `-assembly`, `-permit`, `-finance`, `-shipping`, `-warranty`, and 5 `directory-faq-*`) | `title`, `anchor`, `items` (→ `state_seo_faq`) | faq-tabs, faq-accordion (grouped) |
| `review` | IMPORT (112) | `author`, `title`, `body`, `rating`, `source`, `type` (text/photo/video/screenshot), `photos`, `video`, `poster`, `product`, `size_label`, `featured`, `date` | reviews-wall, review-card, rich-text / multicolumn quotes |
| `customer_video` | IMPORT (16) | `video`, `poster`, `title`, `caption`, `upload_date` | video-carousel |
| `deck_size_extra` | IMPORT (26, one per `deck_size_page` entry, **same handle**) | `deck_size` (→ `deck_size_page`), `eyebrow`, `card_image`, `fit_heading`, `timeline_intro`; material entries (`wood-material`, `composite-material`): `crate_items`, `layers`, `timeline` (→ `content_card`), `layers_image`, `warranty_stat`, `warranty_stat_label` | snippet `deck-extra` → size-hero, size-card, steps, deck-layers, kit-inclusions, stat-band; multicolumn (`fit_heading` dynamic source) |
| `content_card` | IMPORT (37) | `eyebrow`, `title`, `value`, `text`, `image`, `icon`, `link`, `hotspot_x`, `hotspot_y` (deck-layers dot, % from left / top; Shopify keys need 2+ characters) | deck-layers, steps, kit-inclusions, multicolumn |

Publishable types (`state_seo_faq`, `state_seo_city`): a new entry must be set to **Active**, or it stays a draft and does not show.
There is **no** `deck_material` type and no `collection.custom.deck_material` on the store. The theme still honours them if they are ever created (`material-context`).

### 5.2 Metafields

| Owner | Key | Status | Used by |
|---|---|---|---|
| Collection | `custom.deck_size` → `deck_size_page` | LIVE (24 size + 2 material collections) | every deck page section |
| Collection | `custom.deck_size_extra` → `deck_size_extra` | IMPORT (same 26 collections) | `deck-extra` (fallback: the `deck_size_extra` entry with the `deck_size_page` handle); `collection.deck-size-master` binds `fit_heading` |
| Page (state) | `state_seo.*` (43 live keys): `hero_heading`, `hero_intro`, `hero_image`, `hero_image_alt`, `region_name`, `ways_heading`, `way_1_title` … `way_3_text`, `panel_1_title` / `_items` / `_note` … `panel_3_*`, `contractor_heading`, `contractor_intro`, `questions_heading`, `questions_items`, `permits_*`, `quote_text`, `quote_attribution`, `cities_heading`, `cities_intro`, `cities_footnote`, `cities` (→ `state_seo_city`), `nearby_states`, `faq` (→ `state_seo_faq`), `cta_heading`, `cta_text` | LIVE | `page.state-seo` (dynamic sources) and location sections |
| Page (city) | `city_seo.*` (55 live keys): `city_name`, `state` (→ `city_seo_state`), `hero_*`, `builders_heading`, `builders_intro`, `option_1_title` / `_text` / `_image` … `option_3_*`, `how_heading`, `panel_image`, `questions_heading`, `questions_items`, `review_text`, `review_author`, climate and season keys, permit keys, `service_heading`, `service_intro`, `service_cities`, `faq_heading`, `faq` (→ `state_seo_faq`), `cta_heading`, `cta_text` | LIVE | `page.city-seo` and location sections |
| Page | `custom.type_h1`, `custom.type_intro`, `custom.type_detail_heading`, `custom.type_detail_body` | IMPORT | `page.deck-type` |
| Page | `custom.faqs` (→ `state_seo_faq`) | IMPORT | faq-accordion source `auto` (RV, deck vs patio) and the bound `faqs` list (financing, partners) |
| Page | `custom.meta_description`, `seo.canonical_url` / `custom.canonical_url`, `seo.hidden` | optional | `layout-head` (description for section-built pages, canonical override, `noindex`) |
| Product | `custom.product_title`, `custom.product_sub_title`, `custom.short_description`, `custom.image_gallery_top_badges`, `smart.short_name`, `reviews.rating`, `reviews.rating_count` | LIVE | main-product, product-cards, json-ld-product |
| Product | `custom.material_sibling`, `custom.product_details`, `custom.spec_cards`, `custom.included` | IMPORT | main-product, kit-inclusions |
| Product | `custom.promo_code` (per-product code), `custom.specs_image` | optional, no definition | promo-line, kit-inclusions |
| Variant | `custom.deck_price`, `custom.discount_value`, `custom.variant_image`, `smart.size_series` | LIVE | deck-sale, size-hero, size-card, main-product, json-ld-product |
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
- Only 10 of the 50 states have a `city_seo_state` entry today. The import adds the other 40.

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
   - After the import: `abbreviation`, `page` (this page), `delivery_available`, `directory_teaser`, `popular` (shows a chip in the directory hero).
4. **Check.**
   - One H1 (the `hero-split` heading).
   - Breadcrumb: Home / Deck Builders Near Me / Deck Builders in New York.
   - The state's tile on `/pages/deck-builders-near-me` links to the page. Tiles come from the directory's "States by region" setting, so a state never needs adding there.

### 6.2 Add a city page

1. **Page.** Add page.
   - Handle: `deck-builders-<city>-<abbr>` (e.g. `deck-builders-buffalo-ny`).
   - Theme template: **`city-seo`**. Save.
2. **Page metafields** (`city_seo`):
   - `city_name` and `state` (→ the state's `city_seo_state` entry). These drive `[city]`, `[state]`, breadcrumbs and the service area.
   - Hero, builders, questions, review, climate, permits, service area, FAQ (`faq` → `state_seo_faq`) and CTA keys ([§5.2](#52-metafields)).
   - Climate and permits only show with researched data. Leave them empty otherwise.
3. **City entry.** Metaobjects > `city_seo_city` > Add entry.
   - Handle `<abbr>-<slug>` (e.g. `ny-buffalo`).
   - `name`, `page_handle` (the page handle from step 1), `image`, `image_alt`.
4. **Add it to the state.** Open the state's `city_seo_state` entry (create it if missing, §6.1 step 3) and add the city to `cities`.
   This list feeds the state page city cards, the "Service area" on the other city pages and the directory tile.
5. **Check.** One H1 (the `image-banner` heading). Breadcrumb: Home / Deck Builders Near Me / Deck Builders in [state] / [city].

### 6.3 Add a policy page

1. Add page. Handle like `<name>-policy` or `a-diy-warranty`.
2. Paste the text into the content. Use H2 / H3 inside; the page title is the H1.
3. Theme template: **`policy`** (`main-page` with `title_style: policy`, breadcrumbs, surface background). Save.
4. Shopify's own policies (Settings > Policies, `/policies/*`) need no template. `assets/policy.css` styles them.
5. To hide a page from search engines, use its "Search engine listing" hide option (`seo.hidden`). `layout-head` then prints `noindex`.

### 6.4 Add a deck size

1. **Product variant.** The size must be a variant of the wood or composite kit. Set variant metafields where they apply: `custom.deck_price` (reserve deposit variants), `custom.discount_value` (sale amount), `custom.variant_image`, `smart.size_series`. Prices are never typed in the theme.
2. **Collection.** Create collection, e.g. "12×12 Pressure-Treated Deck Kit". Theme template: **`deck-size-master`**. Save.
3. **Size entry.** Metaobjects > `deck_size_page` > Add entry.
   - Handle: `<material>-<W>x<L>-seo` (e.g. `wood-12x12-seo`).
   - Required for the page to work: `name`, `material` (wood / composite), `width`, `length`, `product`, `variants`, `collection`.
   - Content: `hero_heading`, `hero_lede`, `hero_image`, `hero_image_alt`, `build_value` (e.g. "8–16 hrs"), `build_label` (stat label), `layers_intro`, `fits_intro`, `use_cases` (`deck_use_case`), `quote_text` / `quote_name` / `quote_cite`, `kit_image`, `kit_intro`, `specs` (one "Label | Value" per line), `faqs` (`deck_faq` entries).
   - Crosslink to the other material: `twin` (the same size's other entry) and `xl_*` fields.
   - Extra fields (`deck_size_page` is full at 40 fields): Metaobjects > `deck_size_extra` > Add entry with the **same handle**, `deck_size` = the new entry, then `card_image`, `eyebrow`, `fit_heading`, `timeline_intro`.
4. **Link it.** On the collection, set metafield `custom.deck_size` to the new entry (and `custom.deck_size_extra` to its extra entry). Until then `size-hero` shows a "[To be supplied]" note in the editor.
5. **Grids.** Nothing to do. Size grids list every `deck_size_page` entry that has a width and length (wood first, then by width and length). Only a grid set to source "List below" needs the size added in the theme editor.
6. **Check.** One H1 (`size-hero`), Product JSON-LD, price from the variant, tokens like `[size]` filled, the tile in the grids.

### 6.5 Add an FAQ or an FAQ category

| Where it should show | What to create | Where to attach it |
|---|---|---|
| Home / FAQ page / consultation / product tabs | `state_seo_faq` (`question`, `answer`, status Active) | `items` of a `faq_category` entry |
| A new tab | `faq_category` (`title`, `anchor`, `items`) | Add it to the FAQ tabs `categories` list in the theme editor (home, FAQ page, consultation, 3 product templates; each lists the 7 `faq-tab-*` entries) |
| Deck vs patio, RV, financing, partners | `state_seo_faq` | page metafield `custom.faqs` (after import) |
| Landing pages (how-to, why customers) | – | `item` blocks of the FAQ section, in the theme editor |
| A size page | `deck_faq` (`question`, `answer`) | that size's `deck_size_page.faqs` |
| Both material pages and sizes without FAQs | `deck_faq` | `faqs` of `wood-material` / `composite-material` |
| State / city page | `state_seo_faq` | `state_seo.faq` / `city_seo.faq` |
| Blog post | `state_seo_faq` | article `custom.faqs` (after approval). Do not repeat it in the article body |

FAQPage JSON-LD is built from the same list. Questions without an answer are skipped. Only one FAQPage is kept per page.
Note: a `faq-tabs` or grouped `faq-accordion` with an empty `categories` list shows **every** category. Every template lists its own: the 7 `faq-tab-*` tabs (home, FAQ page, consultation, 3 product templates) and the 5 `directory-faq-*` groups (Deck Builders Near Me).

### 6.6 Add a review

1. Metaobjects > `review` > Add entry (type created by the import).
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
2. Metaobjects > `customer_video` > Add entry: `video`, `poster`, `title`, `caption`, `upload_date`.
3. Theme editor > the page > Video carousel > add the entry to `videos`. An empty list uses the section's `video` blocks.

### 6.8 Change the phone number or the review numbers

- **Phone.** Theme settings > Contact and chat:
  - `phone_display` = what visitors read, in the live format `+1 (786) 358-2872`.
  - `phone_tel` = the same number for links, `+17863582872`.
  - Everything that uses `[phone]` or an empty phone field updates.
  - The footer contact link (`tel:` around `[phone]`) and the directory page CTA button (source "Use the store phone") dial `phone_tel`, so nothing is typed twice.
  - The tracking page support line uses a separate number, (551) 220-9220, typed in the `order-hub` setting `support_text`.
- **Review numbers.** Theme settings > Reviews summary: `rating_value`, `rating_count` (written as shown, e.g. `30,215`), `rating_distribution` (five numbers, 5 to 1 stars). Every `[rating]` / `[count]` text and summary updates. Nothing goes to structured data.

### 6.9 Run a sale

1. **Discounts.** Create the real discount code (e.g. `WINTER`) with its amount and eligible products. The theme only displays the sale; checkout applies the code.
2. **Theme settings > Promotion and announcement:**
   - `promo_code`: the same code.
   - Amount: per variant in `custom.discount_value`, or `promo_amount` (whole dollars) for every product in `promo_products`.
   - Wording: `announcement_text` (or the announcement message block), the cart drawer section's `promo_text`, the product and size page promo texts. `promo_badge`, `promo_price_note` and `promo_eligible_note` are not read by the theme.
3. Tick **`promo_enabled`** and save. Sale prices, promo lines, the cart drawer promo line and the announcement sale message appear together.
4. Check a product page, a size page and the cart drawer.
5. **End the sale:** untick `promo_enabled`, then end the code in Discounts.

### 6.10 Assign templates

Pages: open the page > Theme template. Collections: open the collection > Theme template. Templates in use are listed in [§1.2](#12-templates).
At launch: the 7 deck-type pages → `deck-type`, the 8 policy pages → `policy`, `deck-kits` → `deck-kits`. Full list in [`docs/LAUNCH.md`](docs/LAUNCH.md).

---

## 7. Standards

The QA scripts live in the wireframe repo (`wireframe/qa`) and do not ship with the theme. The theme was held to these checks; run them again before each upload.

| Check | How | Result on this branch |
|---|---|---|
| Theme Check | `shopify theme check --fail-level error` (uses `.theme-check.yml`) | 0 errors. Warnings left: `UnusedDocParam`, one each of `ExcessiveSettingsCount` (location-permits), `RemoteAsset` (YouTube thumbnail), `VariableName`, `LiquidComplexity` (Dawn files) |
| Upload validation | `node upload-validate.mjs <theme>`: the rules Shopify enforces on upload (schema JSON, setting types and defaults, richtext format, image values, block types, template limits) | 0 errors |
| Settings keys | `node settings-keys-check.mjs <theme>`: every template and group setting / block id exists in its schema | 0 issues |
| Dev notes | `node devnotes-check.mjs <theme>`: every setting has a `label` and an `info`, settings are grouped under headers, every Liquid file in layout / sections / snippets starts with a top comment | 0 gaps |
| One H1 | `node seo-check.mjs <url>`: one H1 per page, no heading skips, titles, canonical, alt text | One H1 on all 38 JSON templates (last QA audit) |
| JSON-LD | `node jsonld-check.mjs <url>` | One emitter per type; `layout-content` drops a second FAQPage or ItemList |
| Colours | `grep -rnE '#[0-9a-fA-F]{3,8}\b' assets sections snippets layout` outside `adiy-tokens.css` | Only CSS comments and one Dawn literal (`component-localization-form.css`) |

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

- IMPORT items (§5) are not on the store yet. Until they are, the parts that read them stay empty: review walls, video carousels and FAQ tabs that point at entries, crate / layers / timeline on deck pages, deck-type intro text (the H1 falls back to the page title). Templates bind some of these definitions, so create them before the theme upload (import README, run order).
- 40 of the 50 states have no `city_seo_state` entry yet; their state pages use the `region_name` fallback.
