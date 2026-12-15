# A-DIY Shopify theme

Online Store 2.0 theme for A-DIY deck kits. It is built on Dawn 16.2.0, on branch `restructure`.
The build plan is `BUILD_PLAN.md` and the rules are in `BUILD_CONTRACT.md`. Both live in the wireframe repo, not in this theme.
Every claim in this file comes from the theme files. Where a file states a plan that is not built yet, this README says so.

Contents
1. [File structure](#1-file-structure)
2. [Design tokens](#2-design-tokens)
3. [Conventions](#3-conventions)
4. [Sections](#4-sections)
5. [Snippets](#5-snippets)
6. [Metaobjects and metafields](#6-metaobjects-and-metafields)
7. [How-to guides (Shopify Admin)](#7-how-to-guides-shopify-admin)
8. [Global settings reference](#8-global-settings-reference)
9. [SEO notes](#9-seo-notes)
10. [Checks](#10-checks)
11. [Known gaps](#11-known-gaps)

---

## 1. File structure

| Path | What lives there |
|---|---|
| `layout/theme.liquid` | Default layout: `layout-head`, `{% sections 'header-group' %}`, `<main>`, `{% sections 'footer-group' %}`, `{% section 'cart-drawer' %}`, `layout-scripts` |
| `layout/theme.landing.liquid` | Landing pages (`page.how-to-build-a-deck`, `page.why-customers-choose-adiy`, set with `"layout": "theme.landing"` in the template JSON). Same head and scripts. No header or footer group: it renders `{% sections 'landing-group' %}` and keeps the cart drawer |
| `layout/password.liquid` | Password page. Uses the same tokens and `head-styles`, plus `{% section 'main-password-header' %}` / `main-password-footer` |
| `sections/*.liquid` | One section per design. Variants are settings. Repeated content is blocks or metaobjects. See [§4](#4-sections) |
| `sections/header-group.json` | Header group (type `header`): `announcement-bar`, `header` |
| `sections/footer-group.json` | Footer group (type `footer`): `cta-banner` (style `consultant`), `footer` |
| `sections/landing-group.json` | "Landing top bar" group (type `header`) used by `theme.landing`. It is empty: both landing templates place their own `announcement-bar` (style `landing`) as the first template section |
| `snippets/*.liquid` | Shared A-DIY snippets ([§5](#5-snippets)) and the Dawn snippets kept as they are |
| `templates/*.json` | Every page is a JSON template. No page content is written in Liquid. `templates/gift_card.liquid` is the only Liquid template (Shopify requires it) |
| `locales/en.default.json`, `en.default.schema.json` | Storefront and editor strings (`adiy.*` keys for A-DIY snippets). English only: the 90 Dawn stub locales were removed, Shopify falls back to `en.default` |
| `config/settings_schema.json` | A-DIY theme settings ([§8](#8-global-settings-reference)) |
| `config/settings_data.json` | Current setting values (Outfit fonts, colours, etc.) |
| `.theme-check.yml` | Theme Check config: `theme-check:recommended` |

### Asset naming

| Pattern | Purpose |
|---|---|
| `assets/adiy-tokens.css` | **The only file with colour values.** Palette, type scale, spacing, section paddings, containers, radius, shadows, motion, focus ring, scheme classes, Dawn compatibility variables. Loaded first by `snippets/layout-head` |
| `assets/base.css` | The Dawn base that the kept Dawn modules still need, plus the A-DIY layer (document, type, containers, `.section`, focus, reduced motion, button / stars / breadcrumbs / section-heading styles) |
| `assets/section-<name>.css` | One stylesheet per section family, loaded by its section (e.g. `section-hero-split.css`, `section-size-grid.css`). `section-content.css` is shared by `main-page`, `main-article` and `article-faq` (rich-text typography) |
| `assets/component-*.css` | Shared component styles. A-DIY added `component-video-card.css` (used with `snippets/video-card`); the others are Dawn |
| `assets/snippet-*.css` | Loaded by a snippet itself: `snippet-deck-price.css`, `snippet-kit-card.css` |
| `assets/policy.css` | Styles Shopify's own `/policies/*` pages. `layout-head` loads it only when `request.page_type == 'policy'` |
| `assets/adiy-*.js` | One custom-element module per job, loaded with `defer` by the section that needs it: `adiy-accordion`, `adiy-carousel`, `adiy-chat`, `adiy-consultation-form`, `adiy-contact-form`, `adiy-gallery`, `adiy-mega-menu`, `adiy-reviews-wall`, `adiy-share`, `adiy-sticky-header`, `adiy-tabs`, `adiy-video-card` |
| Other A-DIY JS | `adiy-purchase.js` (main-product: promo copy, financing toggle, reserve month picker, split plans, delivery estimate, sale countdown), `comparison-table.js`, `deck-layers.js`, `delivery-estimate.js`, `location-directory.js` (directory tabs / search, Load more cities), `order-hub.js`, `size-grid.js`, `faq-filter.js` (not loaded by any Liquid file yet) |
| Dawn JS kept | `global.js`, `cart.js`, `cart-drawer.js`, `cart-notification.js`, `product-form.js`, `product-info.js`, `media-gallery.js`, `predictive-search.js`, `facets.js`, `main-search.js` and the rest of Dawn's scripts |

---

## 2. Design tokens

All in `assets/adiy-tokens.css`. Theme settings (Colours, Typography, Layout, Buttons) override some of these custom properties through `snippets/head-styles.liquid`, which is rendered after the tokens file.

**Palette.** These 11 tokens are the only colours in the theme:

| Token | Value | Use |
|---|---|---|
| `--c-brand` | `#194636` | All greens, links, stars, rating bars, primary buttons |
| `--c-brand-soft` | `#eff9f5` | Mint / green tints, beige chips, secondary buttons |
| `--c-ink` | `#000000` | Footer, CTA banner, near-blacks, primary hover |
| `--c-text` | `#121212` | Headings and body text |
| `--c-muted` | `#6f6f6f` | Secondary text on light backgrounds |
| `--c-muted-on-dark` | `#a0a0a0` | Secondary text on ink / brand |
| `--c-line` | `#e0e0e0` | Borders, dividers, tracks |
| `--c-surface` | `#f5f5f5` | Page grey, beige / sand / grey backgrounds |
| `--c-white` | `#ffffff` | White |
| `--c-error` | `#b3261e` | Error text and borders |
| `--c-error-soft` | `#fdecea` | Error backgrounds |

Derived values may only be transparency of a palette token, made with `color-mix(… transparent)`: `--c-body`, `--c-line-on-dark`, `--c-overlay`, `--c-muted-on-brand`, `--c-placeholder`. New hues are not allowed. Hover goes from brand to ink. The focus ring is 2px solid brand with a 2px offset (white on ink or brand).

**Colour schemes.** Each section's `color_scheme` setting (`white | surface | brand-soft | brand | ink`) adds the class `scheme-<value>` to the section root. The classes are defined in the tokens file. They set `--scheme-bg`, `--scheme-text`, `--scheme-body`, `--scheme-muted`, `--scheme-line`, `--scheme-link`, `--scheme-btn-*`, so nested elements can switch scheme too.

**Typography.** The `type_header_font` and `type_body_font` settings default to **Outfit** (`outfit_n4`). `--ff-body` falls back to `'Outfit', sans-serif`. The desktop scale is H1 56/72.8, H2 40/52, H3 28/36.4, H4 17, body 18/32.4 with 0.6px letter-spacing, small 14, eyebrow 13. Mobile values are in the 749px media query.

**Spacing.** The scale runs `--sp-1` (4px) to `--sp-15` (112px), plus `--gap-grid` 20px.
Section padding presets: `--pad-s` 36 (live standard), `--pad-wf` 46, `--pad-m` 72 (location pages), `--pad-l` 112 (size / material bands), `--pad-xl` 120 (deck vs patio).
Each section sets its own padding with `padding_top` / `padding_bottom` (px). `{% render 'section-style', section: section %}` prints these as `--pad-top` / `--pad-bottom`, scoped to `#shopify-section-<id>`. Mobile padding is 75% of desktop unless the section has `padding_top_mobile` / `padding_bottom_mobile`.

**Containers.** `.page-width` is 1400 with 50px gutters, so content is 1300 (15px gutters on mobile). Also `.container-wide` 1360, `.container-narrow` 900, `.container-text` 780.
**Radius:** `--r-xs` 4 to `--r-hero` 32, `--r-pill`, and `--r-btn` (set by the Buttons setting).
**Shadows and motion:** `--sh-*`, `--dur-*`, `--ease-*`.
**Breakpoint:** one only, `max-width: 749px`.

---

## 3. Conventions

These come from `BUILD_CONTRACT.md` and apply to every A-DIY file.

- **Top comment.** Every Liquid file starts with `{% comment %}`, saying what the file is, which templates use it, and its dependencies.
- **Settings.** Every setting has a `label` and an `info`. Settings are grouped with `header` settings: Content / Media / Layout / Style / SEO.
- **Shared section settings:**
  - `padding_top`, `padding_bottom` (and optionally `_mobile`), printed through `section-style`.
  - `color_scheme`, giving the class `scheme-<value>`.
  - `heading_tag` (h1–h4, p). Only one H1 per page.
  - Many sections also have `anchor_id`.
- **Section root markup:**
  ```liquid
  {{ 'section-<name>.css' | asset_url | stylesheet_tag }}
  {% render 'section-style', section: section %}
  <div class="section scheme-{{ section.settings.color_scheme }}{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}">
    <div class="page-width"> … </div>
  </div>
  ```
- **Images.** No hard-coded images. Every `image_picker` or metafield image goes through `render 'responsive-image'`.
- **Inline styles.** No inline `style=""`, except one custom property for a per-instance value (e.g. `style="--stars-pct: 96%"`).
- **JS.** Custom elements, loaded with `defer`, that respect `prefers-reduced-motion`. Global config is in `window.adiySettings`, printed by `snippets/layout-scripts` (chat, phone, delivery days, promo, financing months, reserve, split).
- **Copy.** Copy defaults are the exact wireframe strings. Missing facts are never invented. An empty value shows `[To be supplied]` in the theme editor only and is hidden on the storefront. Sections whose data is empty hide themselves.
- **Prices.** Prices always come from product / variant data through money filters, never typed.
- **Reuse.** Never create a per-page copy of a section or template. Reuse the canonical section and change its settings.
- **Copy and labels.** No English in Liquid: merchant copy is a section / block setting (with `label` and `info`), accessibility and UI strings are keys in `locales/en.default.json` (A-DIY keys under `adiy.*`, e.g. `adiy.accessibility.opens_new_window`, `adiy.breadcrumbs.home`).
- **Headings.** `h1` is offered in a `heading_tag` select only by sections that a template uses as the page title (hero / main sections, `rich-text`). Exactly one H1 per page.
- **JS and styles.** Scripts never write `element.style` properties; they set a CSS custom property (`style.setProperty('--x', …)`) or toggle a class, and the section CSS reads it (e.g. `--acc-h` in `adiy-accordion.js`, `--thumb-w` / `--thumb-x` in `adiy-carousel.js` and `comparison-table.js`).
- **Assets once per page.** A script or stylesheet shared by several sections is loaded once from `snippets/layout-scripts` (`adiy-chat.js`, `adiy-video-card.js`, `adiy-carousel.js`) or `snippets/layout-head` (`component-price.css`, cart CSS). A section's own CSS/JS can still appear twice when the same section is used twice on one template (inherent to section-scoped assets; the browser fetches it once).
- **Approved exceptions (owner decisions).** These are the only images not chosen in settings:
  - Footer payment icons: Shopify's automatic `payment_type_svg_tag` (they follow the payment methods enabled in Admin).
  - Gift card page: Shopify's `gift-card/card.svg` (shown only when no logo is set) and Apple's "Add to Apple Wallet" badge (`gift-card/add-to-apple-wallet.svg`), both served by Shopify (`shopify_asset_url`) and required as they are.

---

## 4. Sections

The "Templates" column lists the JSON templates and section groups that use the section (`grep '"type": "<name>"' templates/*.json sections/*-group.json`; block types with the same name were removed by hand).
Template setting ids are not described here: they are still being reconciled with the section schemas.

### 4.1 A-DIY sections (new or rewritten in place)

| Section | Purpose | Templates | Key blocks | Data read (metaobjects / metafields) |
|---|---|---|---|---|
| `announcement-bar` | Top bar: rating link, sale message, "Message Us" chat trigger, phone. Styles normal / home / landing. Fades out past 60px scroll | `page.how-to-build-a-deck`, `page.why-customers-choose-adiy`, `header-group` | `rating`, `message`, `chat`, `phone` | Global settings `rating_value`, `rating_count`, `phone_*` |
| `header` | Green rounded bar: left menu, centred logo, right menu, cart. Shop mega panel, phone drawer, floating "Chat with us" pill. Never outputs a heading | `header-group` | `mega_card`, `@app` | Menus (`menu_left`, `menu_right`, `menu_mobile`) |
| `footer` | Black footer: logo, newsletter (Shopify form or Klaviyo embed), social, link columns, contact column, legal line (`[year]`), legal menu, payment icons | `footer-group` | `link_column`, `contact_column` | Global settings `logo_footer`, `social_*` |
| `cta-banner` | Call-to-action band. Styles: `consultant` (footer group), `brand`, `ink` (State / City), `landing`. Text goes through `token-replace` | `page.city-seo`, `page.deck-builders-near-me`, `page.how-to-build-a-deck`, `page.partners`, `page.state-seo`, `page.why-customers-choose-adiy`, `footer-group` | `eyebrow`, `heading`, `text`, `card` (≤3), `buttons`, `phone_line`, `note` | – |
| `cart-drawer` | Static section that holds all the cart drawer copy and renders `snippets/cart-drawer`. Its ID `cart-drawer` is fetched by Dawn JS. No presets | `layout/theme.liquid`, `theme.landing.liquid` | – | Global settings promo / delivery / reserve |
| `cart-icon-bubble` | Section Rendering target only (no schema). Markup comes from `snippets/header-cart-icon` | fetched by `cart.js`, `cart-drawer.js`, `cart-notification.js` | – | – |
| `image-banner` | Full-bleed or rounded-card hero with optional header overlap, overlay or gradient, and a phone slide strip. Can output the page H1 | `index`, `page.about-us`, `page.city-seo`, `page.dc-ty-page`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.why-a-diy` | `breadcrumb`, `pill`, `eyebrow`, `rating`, `heading`, `text`, `button`, `slide` | – |
| `hero-split` | Two-column hero: copy column (H1) and media column. Styles `state`, `directory`, `financing`, `partners`, `landing`. Media is image (optional price card / quote), glance card, or none | `page.deck-builders-near-me`, `page.deck-financing`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.partners`, `page.state-seo`, `page.why-customers-choose-adiy` | `breadcrumb`, `eyebrow`, `heading`, `text`, `buttons`, `search`, `chips`, `trust_row`, `glance_row`, `price_card`, `quote` | `metaobjects.city_seo_state` (chips); settings `rating_*`, `financing_months` |
| `rich-text` | Centred heading / text / buttons / quote band. Containers `plain` and `dark-panel` | `collection.deck-kits`, `page.city-seo`, `page.contact-us`, `page.deck-type`, `page.deck-vs-patio`, `page.faq`, `page.free-design-consultation`, `page.state-seo`, `page.why-a-diy` | `heading`, `text`, `buttons`, `quote`, `chip` | `custom.deck_material` / `custom.deck_size` (tokens) |
| `image-with-text` | Media plus text. Layouts `split`, `card`, `compact-banner`, `rows`. Media is an image, a Shopify video (muted loop) or a YouTube / Vimeo URL (click to load) | `collection.deck-material`, `collection.deck-size-master`, `index`, `page.about-us`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.state-seo`, `page.why-a-diy`, `product.250-products`, `product`, `product.split-payments` | `eyebrow`, `heading`, `text`, `icon_item`, `inset_box`, `photo` (≤4), `buttons`, `row` | – |
| `icon-strip` | Row of icon + 1–2 text lines. Layouts row / marquee / row on desktop with marquee on phone. Container plain or pill | `collection.deck-kits`, `collection.deck-material-hub`, `index`, `page.city-seo`, `page.deck-type`, `page.how-to-build-a-deck`, `page.state-seo` | `item` (≤8) | – |
| `logo-bar` | Press logos in a white card with a quote. One logo is highlighted at a time (3s autoplay) | `index` | `logo` (≤12) | – |
| `product-cards` | Kit cards (wood / composite) in five styles: `feature`, `detailed`, `selection`, `compact`, `overlay`. Phone scroller | `collection.deck-kits`, `collection.deck-material-hub`, `index`, `page.about-us`, `page.city-seo`, `page.dc-ty-page`, `page.deck-vs-patio`, `page.faq`, `page.modular-rv-deck`, `page.state-seo`, `page.why-a-diy` | `card` (product reference), `feature` | `product.metafields.custom.short_description`, product price |
| `video-carousel` | "Every Deck Has a Story": customer video cards in a slider. One video plays at a time | `collection.deck-material`, `collection.deck-size-master`, `index`, `page.city-seo`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.modular-rv-deck`, `page.state-seo`, `page.why-a-diy`, `product.250-products`, `product`, `product.split-payments` | `video` (fallback) | `customer_video` list (setting `videos`) |
| `photo-gallery` | Customer photo mosaic with lightbox. Layouts mosaic (groups of 7, load more / show less), static, strip | `index`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.why-a-diy` | `photo` (≤50) | – |
| `reviews-wall` | Rating summary plus a wall of review cards (text / photo / video / screenshot). Layouts masonry / grid. Button modes link / expand / none | `collection.deck-material-hub`, `collection.deck-material`, `collection.deck-size-master`, `index`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.reviews`, `page.why-a-diy`, `page.why-customers-choose-adiy`, `product.250-products`, `product`, `product.split-payments` | `bar` (distribution, ≤5) | `review` list (setting `reviews`), or all `review` entries when "Use all reviews" is on; settings `rating_value`, `rating_count`, `rating_distribution` |
| `faq-tabs` | One tab per FAQ category, one accordion per tab. Optional FAQPage JSON-LD | `index`, `page.faq`, `page.free-design-consultation`, `product.250-products`, `product`, `product.split-payments` | – | `faq_category` list (setting `categories`); empty means every `faq_category` entry, in admin order |
| `faq-accordion` | Question / answer list, one open at a time. Layouts `centred` (State / City), `split`, `aside` (Material / Size). FAQPage JSON-LD from the same list | `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.deck-builders-near-me`, `page.deck-financing`, `page.deck-vs-patio`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.partners`, `page.state-seo`, `page.why-customers-choose-adiy` | `item`, `aside_card`, `button` | Source `auto`: `deck_size_page.faqs`, then `deck_material.faqs`, then `page.metafields.custom.faqs`. Otherwise the `faqs` list setting, otherwise `item` blocks |
| `article-faq` | FAQ accordion under a blog post. Renders nothing when the metafield is empty. FAQPage JSON-LD | `article` | – | `article.metafields.custom.faqs` (list of `state_seo_faq`) |
| `steps` | Numbered process. Layouts `timeline`, `cards`, `image-list` | `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.deck-financing`, `page.deck-vs-patio`, `page.how-to-build-a-deck`, `page.partners`, `page.state-seo`, `page.why-a-diy`, `page.why-customers-choose-adiy` | `step`, `column` | Source `material`: `deck_material.timeline` (`content_card`); `step_1_text` tokens `[size]`, `[material]` |
| `stat-band` | Row of big numbers with labels. Values can come from the page (area, build, warranty) | `collection.deck-size-master`, `page.deck-builders-near-me`, `page.how-to-build-a-deck`, `page.why-customers-choose-adiy` | `stat` | `deck_size_page.area_sqft` / `build_stat(_label)`, `deck_material.warranty_stat(_label)` |
| `deck-layers` | Exploded deck image with numbered hotspots and a numbered layer list | `collection.deck-material`, `collection.deck-size-master`, `page.modular-rv-deck` | `layer` | Source `material`: `deck_material.layers` (`content_card`: title, text, value, x, y). Intro: `deck_size_page.layers_intro`, then `deck_material.layers_intro` |
| `size-grid` | Deck sizes as shop cards (`card`) or footprint tiles (`tile`), with tabs filter, sort, count and swatches | `collection.deck-material`, `collection.deck-size-master`, `collection.deck-sizes` | `usp`, `tab`, `cta_box` | `size_pages` list (`deck_size_page`); source `auto` = `deck_material.sizes`; source `all` = every `deck_material`'s sizes |
| `size-hero` | Size page buy box: image, H1, colour select, price, promo code (copy button), financing, payment options, Add to cart. Product JSON-LD | `collection.deck-size-master` | `payment_option` | `collection.metafields.custom.deck_size` (`deck_size_page`), variant `custom.deck_price`, `custom.discount_value` |
| `before-after` | "The long view": two panels of photo tiles (before / after), a bottom-line banner with two buttons, and a sources note | `page.deck-vs-patio` | `tile` | – |
| `consultation-form` | Intro + contact rows + Klaviyo embedded form. Redirects to the thank-you page after a successful submit | `page.free-design-consultation` | `contact_row` | Settings `email`, `phone_*`; needs the Klaviyo app embed |
| `contact-form` | "Or Send Us A Message" card with the Shopify contact form and empty / sent states. Optional ContactPage JSON-LD | `page.contact-us`, `page.contact` | – | Settings `email`, `phone_tel` |
| `main-page` | Page title (H1) + `page.content` with A-DIY rich-text typography. `title_style` page / policy | `page.contact`, `page`, `page.policy` | – | – |
| `main-article` | Blog post: hero image, H1, date, Share, content, "Back to blog", breadcrumbs, comments | `article` | `featured_image`, `title`, `share`, `content`, `@app` | – |
| `main-blog` | Blog index: H1, collage grid of 6 posts per page, pagination, Blog JSON-LD | `blog` | – | – |
| `main-cart-items` | Cart page lines and empty state. One H1 (cart title, or the empty heading) | `cart` | – | – |
| `main-cart-footer` | Cart totals, discounts, tax note, Check out, accelerated checkout | `cart` | `subtotal`, `buttons`, `@app` | – |
| `main-search` | Search results: H1, search field, facets / sort, result grid, no-results message | `search` | – | – |
| `main-404` | Page-not-found message: eyebrow "404", H1, button | `404` | – | – |
| `main-product` | Product gallery + buy box for every deck kit. One section, three purchase modes (setting `purchase_mode`): `standard` (`product`), `reserve` ($250 deposit, `product.250-products`), `split` (selling plans, `product.split-payments`). Blocks that do not belong to the mode are skipped. JS: Dawn `product-info.js`, `product-form.js`, `media-gallery.js` + `assets/adiy-purchase.js` | `product.250-products`, `product`, `product.split-payments` | `trust_badges`, `rating`, `eyebrow`, `title`, `subtitle`, `price`, `promo_code`, `financing`, `divider`, `material_switch`, `variant_picker`, `reserve_form`, `payment_plans`, `delivery_estimate`, `buy_buttons`, `affirm_line`, `sale_timer`, `help_card`, `collapsible_tab`, `text`, `@app` | Variant `custom.deck_price`, `custom.discount_value`, `custom.variant_image`, `smart.size_series`; product `custom.product_title`, `custom.product_sub_title`, `custom.material_sibling`, `custom.product_details`, `custom.image_gallery_top_badges`, `smart.short_name`, `reviews.rating(_count)`; selling plans (adiy-payment-plans app) |
| `multicolumn` | "Card grid" (Dawn handle rewritten). Card styles `plain`, `white`, `tint`, `dark`, `image-top`, `numbered`, `list-row`; 1–6 desktop columns, 1–2 mobile or a swipe row; card media image / Shopify video / icon / number | `collection.deck-material-hub`, `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.contact-us`, `page.deck-financing`, `page.deck-type`, `page.deck-vs-patio`, `page.faq`, `page.free-design-consultation`, `page.how-to-build-a-deck`, `page.modular-rv-deck`, `page.partners`, `page.state-seo`, `page.why-a-diy`, `page.why-customers-choose-adiy`, `product.250-products`, `product`, `product.split-payments` | `card`, `feature`, `feature_panel`, `quote`, `@app` | – |
| `video` | Heading + text + one click-to-play video with a poster (Dawn handle rewritten) | `collection.deck-kits`, `product.250-products`, `product`, `product.split-payments` | – | – |
| `comparison-table` | A-DIY vs the alternatives. Layouts `columns` (product pages, drag-scroll cards on phones, `comparison-table.js`), `table` (a real `<table>`; a column can show a computed price from a product variant), `visual` (two columns with a VS badge) | `collection.deck-material-hub`, `page.deck-financing`, `page.deck-vs-patio`, `page.free-design-consultation`, `page.partners`, `page.state-seo`, `page.why-a-diy`, `page.why-customers-choose-adiy`, `product.250-products`, `product`, `product.split-payments` | `column`, `row` (cells `cell` … `cell_5`), `takeaway` | Optional product (`price_product`) for computed prices |
| `kit-inclusions` | What ships in the kit. Layouts `product` (Product Specs panel + What's Included cards) and `material` (image + intro, "In the crate" cards, specifications list) | `collection.deck-material`, `collection.deck-size-master`, `product.250-products`, `product`, `product.split-payments` | `spec`, `included`, `spec_row` (fallback) | Product `custom.specs`, `custom.included` (`content_card` lists); collection `custom.deck_material` → `crate_items`, `spec_rows` (size pages through `custom.deck_size`) |
| `location-directory` | Directory "Browse deck guides by state": region tabs with counts, "Only states with city guides" toggle, one tile per state, and the search index used by the `hero-split` `search` block (`location-directory.js`) | `page.deck-builders-near-me` | – | 50-state skeleton from the "States" setting, enriched from each `city_seo_state` entry (handle = state handle): `page`, `cities`, `directory_teaser`, `delivery_available` |
| `location-cities` | City photo cards. Mode `state` (state page: the state's city pages, then the "City cards" list, with Load more) and `siblings` (city page "Service area") | `page.city-seo`, `page.state-seo` | – | `city_seo_state.cities` (entry handle = page handle without `deck-builders-`); list setting `cities` (`state_seo_city`, bound to `state_seo.cities`); city pages: `city_seo.service_heading`, `service_intro`, `service_cities` |
| `location-permits` | Permit and building-code guidance. Layout `state` (settings bound to `state_seo.permits_*`) and `city` (reads `city_seo.permits_*`, jurisdictions, process steps). Renders nothing when the facts are empty | `page.city-seo`, `page.state-seo` | – | `state_seo.permits_*` (via template), `city_seo.permits_heading`, `permits_intro`, `permits_rule`, `permits_note`, `jurisdictions_heading`, `jurisdictions` (JSON), `jurisdiction_images`, `process_heading`, `process_steps` (JSON), `permit_questions` |
| `location-climate` | City page "Planning a Deck in [city]": climate cards, 4-stat bar, "best time to build" card. Renders nothing when the city has no climate data | `page.city-seo` | – | `city_seo.climate_heading`, `climate_intro`, `climate_image`, `climate_image_tag`, `climate_cards` (JSON), `climate_stats` (JSON), `season_image`, `season_heading`, `season_text`, `seasons` (JSON) |
| `deck-elevation` | "Uneven Ground, Elevated Decks and Foundation Options": two photos with the height badge, supported-elevation card, foundation options card. Static copy with `[state]` / `[city]` tokens | `page.city-seo`, `page.state-seo` | – | Place name via `location-context` |
| `order-hub` | The A-DIY Hub on `/pages/tracking`: search view (H1), found view (order card + resource cards), live view (progress, 4 stages, step blocks). Data from the live order tracker worker (setting `endpoint`); fulfilled orders redirect to efwtrack (`fulfilled_redirect`). JS: `assets/order-hub.js` | `page.tracking` | `live_copy`, `alert`, `checklist`, `video`, `delivery`, `ask` | Order tracker worker response (no metafields) |

### 4.2 Dawn sections still in use (not restyled)

| Section | Templates | Note |
|---|---|---|
| `main-collection-banner`, `main-collection-product-grid` | `collection` | Default collection template |
| `main-list-collections` | `list-collections` | |
| `email-signup-banner` | `password` | |
| `main-password-header`, `main-password-footer` | `layout/password.liquid` | |

### 4.3 Dawn sections that no template uses

**Kept: Dawn JS fetches these by ID through the Section Rendering API.**
- `cart-live-region-text`, `predictive-search`
- `cart-notification-button`, `cart-notification-product` (used only when `cart_type` is `notification`; current value `drawer`)
- `bulk-quick-order-list`, `quick-order-list`

**Kept on purpose (merchant utilities):** `apps` (app blocks on any JSON template), `custom-liquid` (one-off custom code).

The other unused Dawn sections (`collage`, `collapsible-content`, `collection-list`, `disclosures`, `featured-*`, `multirow`, `newsletter`, `page`, `related-products`, `slideshow`) and the local-pickup sections (`pickup-availability`, `store-availability`) were removed in the Dawn cleanup, together with their snippets and assets.

---

## 5. Snippets

Parameters are taken from each snippet's top comment. Defaults are in brackets.

### 5.1 Core (foundation)

| Snippet | Purpose | Parameters |
|---|---|---|
| `responsive-image` | The only way to output a merchant image. Shows a grey placeholder in the editor when blank, nothing on the storefront | `image` (required), `widths` ('375,750,1100,1500,1880'), `sizes` ('100vw'), `eager` (LCP: eager + `fetchpriority=high`), `class`, `alt`, `decorative` |
| `button` | Every button and button-like link. A link equal to `settings.chat_selector` gets `data-chat` | `label` (required), `link` (blank renders a `<button>`), `style` primary · secondary · light · outline · textlink · pill · loadmore (also card · seemore · atc), `class`, `attrs`, `type`, `icon`, `new_tab` |
| `section-heading` | Eyebrow + heading + intro | `eyebrow`, `heading`, `tag` (h1–h4, p; default h2), `visual` (size class), `subheading`, `align` (left · center), `class` |
| `icon` | Inline SVG icon set using `currentColor` | `name` (arrow, chevron*, close, menu, cart, search, play, pause, mute, volume, star, check, plus, minus, phone, mail, chat, truck, shield, tool, map-pin, lock, bin, share, user, info, alert, social icons), `size` (20), `class`, `label` (otherwise decorative) |
| `stars` | 5-star row in brand green with partial fill. Accessible name "Rated X out of 5" | `rating` (0–5; blank renders nothing), `size` (16), `class` |
| `breadcrumbs` | Visible trail + matching BreadcrumbList JSON-LD from one source | `items` canonical `'Home::/||Label::/url||Current::'` (entries `||`, label / url `::`, last = current, URL may be empty). Also accepts `'Label|/url||Current|'` and `'Label|/url::Current'`. `class`, `schema` (true) |
| `section-style` | Prints `--pad-top` / `--pad-bottom` for the section wrapper | `section` |
| `token-replace` | Replaces location tokens `[state] [abbr] [city] [city_state] [wood_from] [composite_from]` | `text` (required), `state` (city_seo_state or string), `city` (state_seo_city or string), `abbr`, `wood_from`, `composite_from` |
| `json-ld-organization`, `json-ld-website` | Organization / WebSite. Already rendered once per page by `layout-head`; never render them in sections | none |
| `json-ld-breadcrumbs` | BreadcrumbList. Without `items`, the trail is built from the template | `items` (optional, same formats as `breadcrumbs`) |
| `json-ld-faq` | FAQPage from the list the page shows. Blank or "[… to be supplied]" answers are skipped | `items` (`state_seo_faq` entries or blocks with `question` / `answer`) |
| `json-ld-product` | Product with one Offer per variant. AggregateRating only from `reviews.rating` / `reviews.rating_count` | `product` (required), `use_deck_price` (reserve: price = variant `custom.deck_price`), `price_valid_until`, `url` |
| `json-ld-article` | BlogPosting for a blog post | `article` |
| `json-ld-itemlist` | ItemList of deck size pages (their collection URLs) or products | `size_pages`, `products`, `name` |
| `layout-head`, `layout-scripts`, `head-styles` | Shared `<head>` (meta, canonical, OG, tokens, base CSS, global JSON-LD, noindex rules) / end-of-body globals (`window.adiySettings`) / settings-driven font and palette CSS | used by the layouts only |

### 5.2 Commerce and content snippets

| Snippet | Purpose | Parameters |
|---|---|---|
| `deck-price` | A-DIY price block: price, compare-at, sale price while the promo runs (`custom.discount_value`, falls back to `settings.promo_amount`), "Save $X", monthly (÷ `financing_months`), reserve mode (`custom.deck_price` + deposit), free-shipping badge. Loads `snippet-deck-price.css` | `product` (required), `variant`, `layout` pdp · card · inline, `mode` standard · reserve, `from_label`, `show_sale` (true), `show_save` / `save_label`, `show_badge` / `badge_label`, `show_monthly` / `monthly_label`, `deck_label`, `deposit_label` |
| `kit-card` | One deck-kit card in styles `row` (cart drawer empty state), `mega`, `feature`. Loads `snippet-kit-card.css` | `product`, `title`, `title_tag`, `text`, `image`, `link`, `button_label`, `from_label`, `block` (feature icons 1–4), `style`, `sizes` |
| `delivery-estimate` | Delivery date range in business days. Printed by Liquid, recounted by `delivery-estimate.js` | `min` (`settings.delivery_min_days`, else 10), `max` (`delivery_max_days`, else 14), `class` |
| `cart-drawer` | Cart drawer markup (Dawn logic kept). States: empty / lines / reserve / busy / error | `drawer` (the cart-drawer section) |
| `size-card` | One deck size as a shop card or a footprint tile | `ds` (`deck_size_page`, required), `mode` card · tile, `current`, `tile_link` page · product, `title_tag`, `s` (size-grid settings; tokens `[size] [area] [amount]`), `index` |
| `deck-tokens` | Replaces shop-page tokens with deck data: `[size] [width] [length] [area] [build] [material] [material_lower] [deposit]` | `text`, `ds` (`deck_size_page`), `dm` (`deck_material`) |
| `faq-acc-item` | One Q/A of `faq-accordion` (adiy-accordion markup) | `question`, `answer`, `id`, `q_tag`, `icon_style` plus · chevron, `open`, `attrs` |
| `faq-item` | One Q/A row of `faq-tabs` | `question`, `answer`, `item_id`, `question_tag` (p), `open` |
| `steps-item` | One step of `steps` | `n`, `label`, `title`, `text`, `icon`, `icon_image`, `phase`, `ss` (section settings), `item_tag`, `attrs` |
| `video-card` | One video with poster, play / pause, mute, progress. Needs `component-video-card.css` | `video` (required), `poster`, `title`, `caption`, `show_caption`, `mode` player · hover · inview, `play_label`, `mute_label`, `sizes`, `class` |
| `review-card` | One reviews-wall card from a `review` entry (types text / photo / video / screenshot) | `review`, `logos`, `read_more_label`, `read_less_label`, `play_label`, `mute_label`, `index`, `section_id` |
| `review-summary` | Overall rating, stars, "Based on N reviews", distribution bars | `rating_value`, `count_text`, `bars` (section blocks of type `bar`; else `settings.rating_distribution`), `count_format` (`[count]`), `show_bars`, `star_label` |

### 5.3 Product snippets (used by `main-product`)

| Snippet | Purpose | Parameters |
|---|---|---|
| `promo-line` | "or $X with code WINTER [copy]" line under the price (`<adiy-promo-copy>`) | `variant` (required), `code` (product `custom.promo_code`, then `settings.promo_code`), `prefix`, `middle`, `copy_label`, `copied_label`, `id` |
| `payment-options` | Financing line plus the "Show more" box (Affirm, Klarna, Shop Pay rows); `compact` = line + "See if you qualify" only (`<adiy-financing>`) | `price` (cents, required), `opts` (block settings), `id`, `compact` |
| `payment-plans` | Split-payment step: "Pay in full" + one card per selling plan | `product`, `variant` (required), `opts`, `form_id`, `id`, `step_label` |
| `reserve-form` | $250 reservation box: Deck Price, Due Today, delivery-month picker, agreement line (`[deposit]`) | `variant` (required), `opts`, `form_id`, `id` |
| `help-card` | "Need Assistance?" card: avatar with online dot, phone and chat buttons | `heading`, `heading_tag` (p), `text`, `avatar`, `show_dot`, `phone_label`, `phone_link`, `chat_label` |

### 5.4 Location snippets

| Snippet | Purpose | Parameters |
|---|---|---|
| `location-context` | Resolves the place of a location page. Outputs `state~~city~~abbr~~state_url~~state_handle`; callers capture and split it | none (reads the page, see §6.2) |
| `location-crumbs` | Builds the breadcrumbs `items` string for state and city pages. Not rendered by any file yet | `directory_label`, `directory_url`, `state_pattern` |
| `location-city-card` | One city tile of `location-cities` | `name` (required), `url`, `image`, `alt`, `abbr`, `hidden`, `variant` state · siblings |

### 5.5 Header snippets

| Snippet | Purpose | Parameters |
|---|---|---|
| `header-nav-list` | One desktop menu list. The link matching `mega_handle` opens the mega panel; other parent links open a dropdown (`adiy-mega-menu.js`) | `menu`, `mega_handle`, `mega_blocks`, `section_id`, `prefix` L · R, `offset`, `limit` |
| `header-cart-icon` | Cart icon, "Cart" label and count bubble. Shared by `header` and `cart-icon-bubble`, so the markup stays identical | – |
| `header-search` | Header search modal (Dawn) | `input_id` |
| `mega-card` | One deck card of the Shop menu, from a `mega_card` block. Titles render as `<p>` | `block`, `variant` desktop · drawer |

The orphaned Dawn snippets (`country-localization`, `language-localization`, `header-drawer`, `header-dropdown-menu`, `header-mega-menu`, `quick-order-product-row`, `social-icons`) were removed in the Dawn cleanup.

---

## 6. Metaobjects and metafields

The source is BUILD_PLAN §4 and the import prep in the wireframe repo (`import/README.md`). The rule is to keep every live definition that already holds data and extend it. No type gets `onlineStore` or `renderable`, so no URL moves.
New types are storefront `PUBLIC_READ` and not publishable. Live field types must be read in Admin before importing, because the repo only shows keys.

### 6.1 Metaobject types

| Type | Status | Key fields | Read by (theme) |
|---|---|---|---|
| `content_card` | NEW, generic | eyebrow, title, value, text, image, icon, link, x, y | `deck-layers` (layers), `steps` (timeline), `kit-inclusions` (specs, included, crate items, spec rows) |
| `review` | NEW | author, title, source, rating (1–5), body, photos, video, poster, product, size_label, type (`text` · `photo` · `video` · `screenshot`), featured, date (real dates only) | `reviews-wall`, `review-card` |
| `customer_video` | NEW | video, poster, title, caption, upload_date | `video-carousel` (`videos` list setting) |
| `state_seo_faq` | REUSED as the single site-wide "FAQ item" (+ `category`) | question, answer, category | `faq-tabs`, `faq-accordion`, `article-faq`, `json-ld-faq` |
| `faq_category` | NEW | title, anchor, items → `state_seo_faq` | `faq-tabs` (7 tabs); grouped FAQ on the Directory (5) |
| `deck_material` | NEW, 2 entries | name, short_name, h1, eyebrow, intro, product, card_image, crosslink_*, crate_items / spec_rows / layers / timeline → `content_card`, layers_intro, timeline_intro, warranty_stat(_label), faqs → `state_seo_faq`, sizes → `deck_size_page` | `size-grid`, `steps`, `deck-layers`, `stat-band`, `faq-accordion`, `rich-text`, `kit-inclusions`, `deck-tokens` |
| `deck_size_page` | REUSED + extended | width, length, material, collection, page, product, variants, hero_image, hero_lede, faqs, … **added:** area_sqft, build_label, build_stat(+_label), card_image, eyebrow, h1, layers_intro, timeline_intro, fit_heading, fit_intro, quote_review → review; the theme also reads `deck_material` | `size-hero`, `size-grid`, `size-card`, `stat-band`, `deck-layers`, `steps`, `faq-accordion`, `json-ld-itemlist` |
| `city_seo_state` | REUSED + extended | name, cities (→ `state_seo_city`); **added:** abbreviation, region, page, delivery_available, directory_teaser, popular, city_permit_footnote, state_code_card | `hero-split` (chips), `location-context`, `location-directory`, `location-cities` |
| `state_seo_city` | REUSED (+ `state`, `page_handle`) | name, link, image, image_alt | `location-cities` |

The import order follows the references: `content_card` → `review` → `customer_video` → `state_seo_faq` → `faq_category` → `city_seo_state` (pass 1, without `cities`) → `state_seo_city` → `city_seo_state` (pass 2) → `deck_size_page` → `deck_material`.

### 6.2 Metafields read by the theme

| Owner | Keys | Used by |
|---|---|---|
| Variant | `custom.deck_price` (full deck price on the $250 deposit variant), `custom.discount_value` (money or number), `custom.variant_image`, `smart.size_series` | `deck-price`, `size-hero`, `size-card`, `json-ld-product` |
| Product | `reviews.rating`, `reviews.rating_count` | `json-ld-product`, Dawn cards |
| Product | `custom.short_description` | `product-cards` |
| Product | `shopify.disclosure` | Dawn `product-disclosures`, `cart-disclosure-indicator` |
| Collection | `custom.deck_size` → `deck_size_page` | `size-hero`, `size-grid`, `steps`, `stat-band`, `deck-layers`, `faq-accordion`, `rich-text` |
| Collection | `custom.deck_material` → `deck_material` | the same sections |
| Page | `custom.faqs` (list → `state_seo_faq`) | `faq-accordion` source `auto` (RV, DvP, Financing, Partners, landing) |
| Page | `custom.type_h1`, `custom.type_intro`, `custom.type_detail_heading`, `custom.type_detail_body` | `page.deck-type` (dynamic sources) |
| Page | `seo.hidden` = 1 | `layout-head` prints `noindex` |
| Page | `city_seo.city_name`, `city_seo.state` (→ `city_seo_state`), `state_seo.region_name` | `location-context`: the place name used for `[state]` / `[city]` tokens and breadcrumbs on location pages |
| Page | other `state_seo.*`, `city_seo.*` keys | `page.state-seo` / `page.city-seo` dynamic sources and the `location-*` sections, see §7.1 and §7.2 |
| Product | `custom.product_title`, `custom.product_sub_title`, `custom.material_sibling`, `custom.product_details`, `custom.image_gallery_top_badges`, `smart.short_name`, `custom.promo_code` | `main-product`, `promo-line` |
| Product | `custom.specs`, `custom.included` (lists → `content_card`) | `kit-inclusions` (layout `product`) |
| Article | `custom.faqs` (list → `state_seo_faq`) | `article-faq` (approval pending per the import README) |

**Text tokens** (typed in settings or metaobject text and replaced at render):
- `deck-tokens`: `[size] [width] [length] [area] [build] [material] [material_lower] [deposit]`
- `size-hero`: also `[price] [code] [sale] [monthly] [monthly_regular] [months] [deposit]`
- `size-grid` / `size-card`: `[amount]`
- `token-replace`: `[state] [abbr] [city] [city_state] [wood_from] [composite_from]`. On location pages the place comes from `snippets/location-context`, which reads `city_seo.city_name`, `city_seo.state` → `city_seo_state` (`name`, `abbreviation`, `page`) and, on state pages, the `city_seo_state` entry whose handle is the page handle without `deck-builders-` (fallback `state_seo.region_name`). The usage line in `token-replace`'s own comment (`state_seo.state`, `city_seo.city`) is out of date
- `reviews-wall` / `review-summary`: `[count]`
- `footer`: `[year]`

---

## 7. How-to guides (Shopify Admin)

General rules:
- Never edit a template or create a per-page copy of a section to add a page. Create the content (page, collection, metaobject entry), pick the existing template, and fill the data.
- Sections whose data is empty hide themselves on the storefront.
- Work on a development store or an unpublished theme first.

### 7.1 Add a new state page

The template (`templates/page.state-seo.json`), the entry lookup and the page handle pattern below come from the merged theme.
**Metafield keys: to confirm.** The template header says the `state_seo.*` keys are bound "exactly as the live page.state-seo.json binds them", but the live definitions are not in the repo (import README). Check each key in Admin → Settings → Custom data → Pages before filling it.

1. **State entry.** Admin → Content → Metaobjects → `city_seo_state` → Add entry (or open the existing one). The **handle must be the state name handleized**, e.g. `new-york`, because `location-context`, `location-cities` and `location-directory` look the entry up by the page handle without `deck-builders-`. Fill:
   - `name`, `abbreviation`, `region`
   - `delivery_available` (false shows a "Kit delivery not available" tile in the directory)
   - `directory_teaser`, `popular`
   - Leave `page` for step 4.
2. **Page.** Online Store → Pages → Add page.
   - Title: e.g. "Deck Builders in New York".
   - Handle: `deck-builders-<state>` (e.g. `deck-builders-new-york`).
   - Theme template: **`state-seo`**.
   - Save.
3. **Page metafields** (`state_seo` namespace, on the page). Fill what you have. Empty parts hide.
   - Hero: `hero_heading`, `hero_intro`, `hero_image`.
   - `region_name` (fallback for the state name).
   - Three ways: `ways_heading`, `way_1_title` … `way_3_text`.
   - Comparison panels: `panel_1_title` / `_items` / `_note` … `panel_3_*`.
   - Contractor: `contractor_heading`, `contractor_intro`.
   - Questions: `questions_heading`, `questions_items`.
   - Permits: `permits_heading`, `permits_lead`, `permits_body`, `permits_callout`, `permits_card_heading`, `permits_questions` (one per line), `permits_city_heading`, `permits_city_text`.
   - Quote: `quote_text`, `quote_attribution`.
   - Cities: `cities_heading`, `cities_intro`, `cities_footnote`, `cities` (list → `state_seo_city`).
   - FAQ: `faq` (list → `state_seo_faq`; create the FAQ items first, see §7.6).
   - CTA: `cta_heading`, `cta_text`.
4. **Link back.** Open the `city_seo_state` entry again and set `page` to the new page. Add the state's city entries to `cities` (see §7.2).
5. **Check the page.**
   - Breadcrumbs come from the `hero-split` breadcrumb block: Home / Deck Builders Near Me / Deck Builders in [state]. **To confirm:** `hero-split` does not replace `[state]` in that label yet (see Known gaps).
   - There is exactly one H1 (the `hero-split` heading).
   - The Deck Builders Near Me directory tile now links to the page. The directory's 50-state skeleton comes from its "States" setting and is enriched from the entry.

### 7.2 Add a new city page

The template (`templates/page.city-seo.json`), the `state_seo_city` / `city_seo_state` links and the handle pattern come from the merged theme.
**Metafield keys: to confirm.** The `city_seo.*` keys are described in the template and section comments as the live keys, but the live definitions are not in the repo. Check each key in Admin before filling it.

1. **City entry.** Content → Metaobjects → `state_seo_city` → Add entry. Fill:
   - `name`
   - `link` (`https://a-diy.com/pages/<handle>`)
   - `image`, `image_alt`
   - `state` (→ the `city_seo_state` entry)
   - `page_handle` (the page handle from step 2)

   `location-cities` builds the card link from `page` or `page_handle`.
2. **Page.** Online Store → Pages → Add page.
   - Handle: `deck-builders-<city>-<st>` (e.g. `deck-builders-buffalo-ny`).
   - Theme template: **`city-seo`**.
3. **Page metafields** (`city_seo` namespace):
   - `city_name` and `state` (→ `city_seo_state`). These drive tokens and breadcrumbs.
   - Hero: `hero_eyebrow`, `hero_heading`, `hero_intro`, `hero_image`.
   - Builders: `builders_heading`, `builders_intro`, `option_1_title` / `_text` / `_image` … `option_3_*`.
   - `how_heading`, `panel_image`.
   - Questions: `questions_heading`, `questions_items`.
   - Review: `review_text`, `review_author`.
   - Climate: `climate_heading`, `climate_intro`, `climate_image`, `climate_image_tag`, `climate_cards` (JSON), `climate_stats` (JSON).
   - Season: `season_image`, `season_heading`, `season_text`, `seasons` (JSON).
   - Permits: `permits_heading`, `permits_intro`, `permits_rule`, `permits_note`, `jurisdictions_heading`, `jurisdictions` (JSON), `jurisdiction_images`, `process_heading`, `process_steps` (JSON), `permit_questions`.
   - Service area: `service_heading`, `service_intro`, `service_cities` (fallback list).
   - FAQ: `faq_heading`, `faq` (list → `state_seo_faq`).
   - CTA: `cta_heading`, `cta_text`.

   The climate and permits sections render nothing when the city has no researched data. Never type invented facts.
4. **Add the city to its state.** Open the state's `city_seo_state` entry and add the new `state_seo_city` entry to `cities`. The state page's "Building a Deck Across [state]" cards, the sibling "Service area" on other city pages, and the directory counts read this list.
5. **Check the page.** There is one H1 (the `image-banner` heading). The intended breadcrumbs are Home / Deck Builders Near Me / Deck Builders in [state] / [city] (`snippets/location-crumbs`). **To confirm:** the `image-banner` breadcrumb block does not pass that trail yet (see Known gaps).

### 7.3 Add a policy page

1. Online Store → Pages → Add page. Use a handle like `a-diy-warranty` or `<name>-policy`.
2. Paste the policy text into the page content. Use H2 / H3 inside the content; the page title is the H1.
3. Theme template: **`policy`** (`templates/page.policy.json` = `main-page` with `title_style: policy`, breadcrumbs on, surface scheme). Save.
4. Shopify's own policies (Settings → Policies, served at `/policies/*`) need no template. They are styled by `assets/policy.css`.
5. To hide a page from search engines, use the page's "Search engine listing" hide option (metafield `seo.hidden` = 1). `layout-head` then prints `noindex`.

### 7.4 Add a deck size page

A size page is a **collection** with template `deck-size-master`, linked to a `deck_size_page` entry.

1. **Product.** The product and its variant for this size must exist. Set the variant metafields `custom.deck_price` (reserve deposit variants) and `custom.discount_value` (promo amount) where they apply. Prices are never typed in the theme.
2. **Collection.** Products → Collections → Create collection.
   - Title, e.g. "12×12 Pressure-Treated Deck Kit".
   - Theme template: **`deck-size-master`**.
   - Save.
3. **Size entry.** Content → Metaobjects → `deck_size_page` → Add entry. Fill:
   - `width`, `length`, `material`, `area_sqft`, `build_label`, `build_stat` / `build_stat_label`
   - `card_image`, `hero_image`, `hero_lede`, `eyebrow`, `h1`
   - `layers_intro`, `timeline_intro`
   - `faqs` (→ `state_seo_faq`)
   - `product`, `variants` (the variant shown and priced), `collection` (the collection from step 2), `deck_material` (→ wood or composite entry)

   Before a bulk import, read the import README blocker: the live handles of `deck_size_page` are not known in the repo, so map them before you upsert.
4. **Link the collection.** On the collection, set the metafield `custom.deck_size` to the new entry. `size-hero` shows "[To be supplied] Link this collection to a deck_size_page …" in the editor until this is set.
5. **List it.** Open the material's `deck_material` entry and add the size to `sizes`, in the order it should appear. Size grids with source `auto` (material pages, "other sizes" on size pages) and `all` (By size hub) read this list. A grid with a hand-picked `size_pages` list must be updated in the theme editor.
6. **Check the page.**
   - One H1 (`size-hero`), Product JSON-LD, and the price from the variant.
   - Tokens like `[size]` and `[area]` filled in headings.
   - The size tile appears in the grids.

### 7.5 Add a review

1. Content → Metaobjects → `review` → Add entry.
   - `author`, `title`, `body`
   - `rating` (1–5)
   - `source` (Trustpilot / Google / Facebook; matches the section's logo settings)
   - `type` (`text`, `photo`, `video`, `screenshot`) plus `photos`, or `video` + `poster`
   - Optional: `product` (for the "current product" filter), `size_label`, `featured`
   - `date`: real dates only
2. **Where it shows.**
   - Walls with "Use all reviews" on and an empty list pick it up automatically.
   - Walls with a hand-picked `reviews` list: add it in the theme editor.
   - Walls filtered to "Featured": tick `featured`.
3. The global count and average shown in summaries are theme settings (`rating_value`, `rating_count`, `rating_distribution`). They are not computed from entries.

### 7.6 Add an FAQ

1. Content → Metaobjects → `state_seo_faq` → Add entry: `question`, `answer`, `category`.
2. Attach it where it should show:
   - **FAQ tabs** (Home, FAQ page, Consultation): add it to the `items` of a `faq_category` entry. A new tab = a new `faq_category` entry (`title`, `anchor`, `items`).
   - **Content pages with `faq-accordion` source `auto`** (RV, Deck vs Patio, Financing, Partners, landing): page metafield `custom.faqs`.
   - **Material / size pages:** `deck_material.faqs` or `deck_size_page.faqs`.
   - **State / city pages:** `state_seo.faq` / `city_seo.faq`.
   - **Blog post:** article metafield `custom.faqs` (`article-faq`). Do not also put the FAQ in the article body.
3. FAQPage JSON-LD is generated from the same list. Questions without an answer are skipped.

### 7.7 Add a customer video

1. Content → Files: upload the video and a poster image.
2. Content → Metaobjects → `customer_video` → Add entry: `video`, `poster`, `title`, `caption`, `upload_date`. `upload_date` is needed for VideoObject data.
3. Online Store → Themes → Customize → open the page → **Video carousel** section → add the entry to its `videos` list. When the list is empty, the section falls back to its `video` blocks.

---

## 8. Global settings reference

Theme settings (`config/settings_schema.json`), with groups and setting ids:

| Group | Setting ids |
|---|---|
| Logo and favicon | `logo`, `logo_width`, `logo_footer`, `favicon` |
| Colours | `color_brand`, `color_brand_soft`, `color_ink`, `color_text`, `color_muted`, `color_muted_on_dark`, `color_surface`, `color_white`, `color_line`, `color_error`, `color_error_soft`, `color_schemes` (Dawn compatibility) |
| Typography | `type_header_font`, `type_heading_weight`, `type_body_font` (Outfit) |
| Layout | `page_width`, `animations_reveal_on_scroll` |
| Buttons | `button_radius`, `button_hover_glow` |
| Social media | `social_handle`, `social_facebook_link`, `social_instagram_link`, `social_tiktok_link`, `social_youtube_link` |
| Contact and chat | `phone_display`, `phone_tel`, `email`, `partners_email`, `contact_address`, `partner_apply_url`, `partner_login_url`, `chat_provider`, `chat_selector` (the chat pill itself is the header section's `show_chat_pill` / `chat_pill_label`) |
| Promotion and announcement | `announcement_text`, `promo_code`, `promo_amount`, `sale_end`, `sale_timezone`, `sale_countdown_label`, `free_shipping_threshold` (the drawer's free-shipping text is the cart-drawer section setting) |
| Cart and delivery | `cart_type`, `show_vendor`, `show_cart_note`, `delivery_min_days`, `delivery_max_days`, `financing_months` |
| Reserve and split payments | `reserve_deposit`, `reserve_months_ahead`, `reserve_products`, `reserve_terms_page`, `reserve_error_text`, `split_default_plan`, `split_eta_text` |
| Reviews summary | `rating_value`, `rating_count`, `rating_distribution`, `reviews_page` |
| Search | `predictive_search_enabled`, `predictive_search_show_vendor`, `predictive_search_show_price` |
| Dawn cards and badges | `card_style`, `card_text_alignment`, `card_color_scheme`, `collection_card_*`, `blog_card_*`, `badge_position`, `sale_badge_color_scheme`, `sold_out_badge_color_scheme`, `currency_code_enabled` |
| SEO and structured data | `seo_org_name`, `seo_legal_name`, `seo_org_logo`, `seo_share_image`, `seo_same_as` |
| Customer accounts | `customer_account_menu` |

How the promotion works:
- The sale price shows while `promo_code` is set and `sale_end` has not passed.
- The amount comes from variant `custom.discount_value`, else `promo_amount`.

`snippets/layout-scripts` exposes chat, phone, delivery, promo, financing, reserve and split values to JS as `window.adiySettings`.

---

## 9. SEO notes

- **One H1 per page.** Sections set their heading level with `heading_tag`; the template's first section uses `h1` and every other section `h2`–`h4`. Header, footer, mega menu and accordion labels render as `<p>` / `<span>`. On the cart page, `main-cart-items` outputs the H1 for both the filled and the empty state.
- **Global JSON-LD.** Organization and WebSite come once per page from `layout-head`. Turn off any SEO app's JSON-LD (BUILD_PLAN decision 8.9: TinySEO), or each type appears twice.
- **Page JSON-LD** (one emitter per type, see §5.1):
  - Product: `main-product` (all three product templates) and `size-hero`.
  - FAQPage: the section that owns the page's FAQ list.
  - BreadcrumbList: `breadcrumbs`, or `json-ld-breadcrumbs` on its own.
  - Article: `main-article`.
  - Blog: `main-blog`.
  - ItemList: `size-grid`.
  - ContactPage: `contact-form` (optional).
- **No FAQPage** on HowTo / WhyCustomers until real answers exist. Nothing on Reviews, cart, search or 404.
- **Breadcrumbs.** Use the canonical items string. The visible trail and the JSON-LD come from the same snippet, so they never differ. Visible labels are truncated to 50 characters; the JSON-LD keeps them whole.
- **noindex** is set for: search, password, template suffix `dc-ty-page`, and pages with `seo.hidden` = 1.
- **Images.** The hero / LCP image uses `eager: true` (`fetchpriority=high`). Every other image is lazy with `sizes`. YouTube / Vimeo videos are click-to-load.

---

## 10. Checks

- **Theme Check.** Run `shopify theme check --fail-level error` from the theme root. It works offline and uses `.theme-check.yml`. It must show no new errors on the files you touched.
  Typical findings while the build branches are being merged:
  - `ValidSettingsKey` where a template still uses a setting id that the section schema does not have. Fix the template or the schema in the integration pass; do not add unused settings.
  - `OrphanedSnippet` for unused Dawn snippets.
- **Colour literals.** `grep -rnE '#[0-9a-fA-F]{3,8}\b' assets sections snippets layout --include=*.css --include=*.liquid --include=*.js | grep -v adiy-tokens.css` must stay empty for A-DIY files. Dawn files are cleaned as they are restyled.
- **Previews.** Preview only on a separate development store (`shopify theme dev`), never on the live store.

---

## 11. Known gaps

Open items found while writing this README. Fix them in the integration pass; none of them is a reason to edit templates by hand in Admin.

- `templates/gift_card.liquid` was changed for A-DIY but has no top `{% comment %}` (it starts with `{% layout none %}`).
- `snippets/location-crumbs` is not rendered anywhere. The `page.city-seo` hero (`image-banner` breadcrumb block) renders `breadcrumbs` without `items`, and the `page.state-seo` hero (`hero-split` breadcrumb block) prints `Deck Builders in [state]` without replacing the token.
- The usage line in `snippets/token-replace` names `state_seo.state` / `city_seo.city`; the keys actually read are listed in §6.2.
- `assets/faq-filter.js` is not loaded by any Liquid file.
- `state_seo.*` / `city_seo.*` metafield keys and the field types of the reused metaobjects (`state_seo_faq`, `state_seo_city`, `city_seo_state`, `deck_size_page`) must still be checked against the live store (import README, "Blockers").
- Theme Check reports `ValidSettingsKey` errors where templates use setting ids that the section schemas do not have; two integration passes are renaming them.
