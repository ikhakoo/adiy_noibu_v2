# 10 — Dawn 16.2.0 baseline: inventory, keep/adapt/remove proposal, tooling

Repo: `/home/user/adiy_noibu_v2`, branch `restructure` (commit `69c3962` "Add Shopify Dawn 16.2.0 as the starting theme"). Working tree clean; this analysis edited nothing in the repo.

> **This is a proposal list.** The user requires being asked before anything is deleted. Nothing below has been removed. Every REMOVE needs explicit sign-off, and the dependency notes below say what must change first.

Legend: **KEEP** = core plumbing we keep (restyle via CSS only) · **ADAPT** = keep the file/logic but rewrite markup/schema/styles for A-DIY · **REMOVE** = Dawn demo/marketing, replaced by custom A-DIY sections.

File counts: sections 49 (47 .liquid + 2 group .json), snippets 40, assets 191, templates 13 (no `templates/customers/`), layout 2, config 2, locales 92 (46 storefront + 46 schema), blocks 0.

---

## 1. Inventory and recommendations

### 1.1 Templates (what references what today)

| Template | Sections used | Recommendation |
|---|---|---|
| `index.json` | `image-banner`, `featured-collection` | ADAPT: rewrite to A-DIY home sections. **Must be rewritten before** removing image-banner or featured-collection |
| `product.json` | `main-product`, `disclosures`, `related-products` | ADAPT (keep main-product + disclosures; related-products optional/adapt) |
| `collection.json` | `main-collection-banner`, `main-collection-product-grid` | ADAPT |
| `list-collections.json` | `main-list-collections` | KEEP/ADAPT |
| `cart.json` | `main-cart-items`, `main-cart-footer` | KEEP (section IDs are hard-coded in cart.js, see 1.6) |
| `search.json` | `main-search` | KEEP/ADAPT |
| `blog.json` / `article.json` | `main-blog` / `main-article` | ADAPT |
| `page.json` | `main-page` | ADAPT (generic CMS page) |
| `page.contact.json` | `main-page`, `contact-form` | ADAPT. **Removing contact-form breaks it** |
| `404.json` | `main-404` | ADAPT |
| `password.json` (layout `password`) | `email-signup-banner` | ADAPT. **email-signup-banner is password-only (`enabled_on: password`); removing it breaks password.json** unless replaced |
| `gift_card.liquid` | Liquid template (no sections; allowed) | KEEP, restyle (`template-giftcard.css`, `icon-success.svg`) |
| `header-group.json` | `announcement-bar`, `header` | ADAPT |
| `footer-group.json` | `footer` | ADAPT |

### 1.2 Sections (47 .liquid)

| Section | Rec. | Needs (assets / snippets) | Notes |
|---|---|---|---|
| announcement-bar | ADAPT | component-list-social.css, component-slider.css, component-slideshow.css, theme-editor.js; snippets social-icons, country-/language-localization | header-group. Slideshow CSS dependency goes away if we simplify to a single message |
| apps | KEEP | none | App blocks host |
| bulk-quick-order-list | KEEP* | quick-order-list.css/.js; snippet quick-order-list | Fetched by `global.js` (`section_id=bulk-quick-order-list`). *Only needed for B2B/bulk quick-add; remove only together with the global.js code path |
| cart-drawer | KEEP | snippet cart-drawer (cart.js, cart-drawer.js) | Section ID hard-coded in cart.js, cart-drawer.js, product-form.js, quick-add*.js, quick-order-list.js, standard-actions-override.js |
| cart-icon-bubble | KEEP | icon-cart*.svg | Section-rendering target in cart/cart-drawer/cart-notification/quick-add JS |
| cart-live-region-text | KEEP | none | a11y live region, fetched by cart.js/quick-order-list.js |
| cart-notification-button | KEEP | none | Fetched by cart-notification.js |
| cart-notification-product | KEEP | snippet cart-disclosure-indicator | Fetched by cart-notification.js |
| collage | REMOVE | collage.css, component-card.css, deferred-media, modal-video; card-collection, card-product | Demo |
| collapsible-content | REMOVE | collapsible-content.css, component-accordion.css; icon-accordion | Replace with A-DIY FAQ/accordion section. Keep `component-accordion.css` + `icon-accordion` (main-product uses them) |
| collection-list | REMOVE | section-collection-list.css (also used by main-list-collections, so keep that CSS), component-slider.css; card-collection | Demo; replace with custom |
| contact-form | ADAPT | section-contact-form.css, icon-error/success.svg | Used by page.contact.json. Uses `{% form 'contact' %}`, keep logic |
| custom-liquid | KEEP | none | Theme Store requirement (Custom Liquid section on all templates); useful app insertion point |
| disclosures | KEEP | snippet product-disclosures (component-disclosures.css, disclosures.js) | New in Dawn 16: renders Shopify's `product.metafields.shopify.disclosure` (legal/regulatory). product-only |
| email-signup-banner | ADAPT (or replace) | component-newsletter.css, newsletter-section.css, section-email-signup-banner.css, section-image-banner.css, email-signup-banner-background*.svg | Only section allowed on password template; replace with a custom A-DIY password section **before** removing |
| featured-blog | REMOVE | section-featured-blog.css, component-article-card.css; article-card | Demo |
| featured-collection | REMOVE | template-collection.css, quick-add*, price-per-item.js, mask-blobs.css; card-product | Used by index.json. Shares quick-add/card assets with the collection grid (keep those assets) |
| featured-product | REMOVE | (same deps as main-product) + section-featured-product.css | Demo. Removing it does not orphan anything main-product needs |
| footer | ADAPT | section-footer.css, component-list-menu/payment/social.css, component-newsletter.css; social-icons, localization | Uses `settings.brand_*`, social settings |
| header | ADAPT | component-list-menu, mega-menu, menu-drawer, search, cart-notification css, cart-notification.js; header-drawer, header-dropdown-menu, header-mega-menu, header-search, cart-notification, localization | Heaviest dependency hub. Rewrite markup but keep: `header-search` (predictive search), `cart-icon-bubble` id, cart-notification/drawer hooks, sticky header JS in global.js |
| image-banner | REMOVE | section-image-banner.css (also used by slideshow + email-signup-banner) | Used by index.json |
| image-with-text | REMOVE | component-image-with-text.css (also used by multirow) | Demo |
| main-404 | ADAPT | none | |
| main-article | ADAPT | section-blog-post.css; share-button, pagination | Comments form logic to keep |
| main-blog | ADAPT | section-main-blog.css, component-article-card.css; article-card, pagination | |
| main-cart-footer | KEEP | component-cart/totals/discounts.css | ID hard-coded in cart.js |
| main-cart-items | KEEP | cart.js, quantity-popover.js/.css, component-cart-items.css; cart-disclosure-indicator, unit-price, loading-spinner | ID hard-coded in cart.js |
| main-collection-banner | ADAPT | component-collection-hero.css | |
| main-collection-product-grid | KEEP (adapt styles) | facets.js, component-facets.css, quick-add*, product-form.js, price-per-item.js; facets, card-product, pagination | Faceted filtering + Section Rendering API |
| main-list-collections | KEEP/ADAPT | section-collection-list.css; card-collection, pagination | |
| main-page | ADAPT | section-main-page.css | |
| main-password-footer | KEEP/ADAPT | social icon SVGs | Password layout |
| main-password-header | KEEP/ADAPT | icon-padlock.svg; password-modal.js (layout) | Storefront password form |
| main-product | KEEP (adapt) | section-main-product.css, product-info.js, product-form.js, media-gallery.js, magnify.js, product-modal.js, product-model.js, show-more.js, theme-editor.js, price-per-item.js, quick-add.js; buy-buttons, price, product-variant-picker, product-media-gallery, product-media-modal, icon-with-text, icon-accordion, share-button, card-product | Core PDP logic: variant change (product-info.js + section rendering), add-to-cart, gift-card recipient form (via buy-buttons), pickup availability, complementary products |
| main-search | KEEP (adapt) | main-search.js, facets.js, component-search/facets.css; facets, card-product, article-card, pagination | |
| multicolumn | REMOVE | section-multicolumn.css | Demo |
| multirow | REMOVE | component-image-with-text.css | Demo |
| newsletter | REMOVE → replace | component-newsletter.css, newsletter-section.css | Replace with A-DIY newsletter; keep `{% form 'customer' %}` pattern. Footer + email-signup-banner share component-newsletter.css |
| page | REMOVE | section-main-page.css | Demo "show a page" section (not main-page) |
| pickup-availability | KEEP | snippet store-availability-content; pickup-availability.js | Fetched by pickup-availability.js / quick-add.js |
| predictive-search | KEEP | loading-spinner, price | Fetched by predictive-search.js |
| quick-order-list | KEEP* | quick-order-list.css/.js, quantity-popover | B2B volume/quick order on PDP; remove only if no B2B and after main-product blocks are rewritten |
| related-products | ADAPT | section-related-products.css; card-product | Uses product recommendations API |
| rich-text | REMOVE | section-rich-text.css | Demo |
| slideshow | REMOVE | component-slideshow.css (shared with announcement-bar), component-slider.css | Demo |
| store-availability | KEEP | store-availability-content | Selected by buy-buttons via `data-availability-section` (store-availability vs pickup-availability) |
| video | REMOVE | video-section.css, component-deferred-media.css (shared with main-product, keep CSS) | Demo |

### 1.3 Snippets (40)

KEEP (used by kept sections/JS): `buy-buttons`, `card-product`, `card-collection` (cart-drawer empty state + list-collections), `article-card`, `cart-disclosure-indicator`, `cart-drawer`, `cart-notification`, `country-localization`, `language-localization`, `facets`, `price-facet`, `swatch`, `swatch-input`, `gift-card-recipient-form`, `header-drawer`, `header-dropdown-menu`, `header-mega-menu`, `header-search`, `icon-accordion` (maps setting value → `icon-*.svg`), `icon-with-text`, `loading-spinner`, `meta-tags` (both layouts), `pagination`, `price`, `unit-price`, `product-disclosures`, `product-media`, `product-media-gallery`, `product-media-modal`, `product-thumbnail`, `product-variant-options`, `product-variant-picker`, `quantity-input`, `progress-bar` (rendered by quantity-input), `share-button`, `social-icons`, `store-availability-content`, `quick-order-list`, `quick-order-list-row`.

ADAPT: header-* snippets and `social-icons` will likely be rewritten with the A-DIY header/footer; `card-product`/`card-collection`/`article-card` restyled.

REMOVE candidate: `quick-order-product-row` (theme check `OrphanedSnippet`: not referenced anywhere).

### 1.4 Assets (191)

- **Core JS, KEEP**: `global.js` (custom elements, quantity-input, sliders, variant selects, sticky header, focus trap, Section Rendering helpers), `pubsub.js`, `constants.js`, `product-form.js`, `product-info.js`, `cart.js`, `cart-drawer.js`, `cart-notification.js`, `cart-disclosure-modal.js`, `cart-disclosure-tooltip.js`, `predictive-search.js`, `search-form.js`, `main-search.js`, `facets.js`, `localization-form.js`, `pickup-availability.js`, `details-disclosure.js`, `details-modal.js`, `media-gallery.js`, `product-modal.js`, `product-model.js`, `magnify.js`, `quantity-popover.js`, `price-per-item.js`, `quick-add.js`, `quick-add-bulk.js`, `quick-order-list.js`, `recipient-form.js`, `share.js`, `show-more.js`, `disclosures.js`, `standard-actions-override.js`, `theme-editor.js` (`shopify:section:load`/`block:select` handling), `animations.js` (scroll reveal; also listens to `shopify:section:load`; ADAPT or drop together with the `animations_*` settings), `password-modal.js`.
- **CSS, KEEP→ADAPT**: `base.css` (huge, Dawn tokens; references `sparkle.gif`): plan to replace with A-DIY token CSS but keep the utility classes kept JS/snippets rely on (`.visually-hidden`, `.hidden`, `.focus-inset`, drawer/modal classes), and all `component-*.css` used by kept sections (cart*, facets, price, card, predictive-search, search, localization-form, menu-drawer, mega-menu, list-menu, pagination, pickup-availability, product-variant-picker, swatch*, volume-pricing, rating, deferred-media, model-viewer-ui, product-model, accordion, slider, totals, discounts, disclosures, complementary-products, show-more, newsletter, list-social, list-payment, collection-hero, article-card), plus `section-main-product.css`, `section-main-blog.css`, `section-blog-post.css`, `section-main-page.css`, `section-collection-list.css`, `section-footer.css`, `section-password.css`, `section-related-products.css`, `section-contact-form.css`, `template-collection.css`, `template-giftcard.css`, `quick-add.css`, `quick-order-list.css`, `quantity-popover.css`, `mask-blobs.css`.
- **REMOVE with their sections**: `collage.css`, `collapsible-content.css`, `component-image-with-text.css` (image-with-text + multirow), `component-slideshow.css` (only after announcement-bar no longer uses it), `component-modal-video.css` (collage only), `section-featured-blog.css`, `section-featured-product.css`, `section-multicolumn.css`, `section-rich-text.css`, `section-image-banner.css` (only after email-signup-banner and slideshow go), `section-email-signup-banner.css` + `email-signup-banner-background*.svg` (only if password section is replaced), `video-section.css`, `newsletter-section.css` (shared with email-signup-banner), `mask-arch.svg` (card mask option; check after card rewrite).
- **Unreferenced today**: `customer.js` (legacy customer templates are gone in Dawn 16), `component-progress-bar.css` → REMOVE candidates. ~43 `icon-*.svg` files (apple, banana, truck, return, star…) look unreferenced statically but are **loaded dynamically by `icon-accordion`** (`'icon-' | append: '.svg'`) for main-product collapsible-tab / icon-with-text blocks. Remove only the ones we drop from those block schemas.
- **Icons used statically** (KEEP): account, arrow, caret, cart, cart-empty, close, close-small, checkmark, check-mark, copy, discount, disclosure-info, error, filter, hamburger, info, inventory-status, minus, plus, padlock, pause, play, remove, reset, search, share, success, tick, unavailable, warning, zoom, 3d-model, social icons, `loading-spinner.svg`, `square.svg`.

### 1.5 Layout / config / locales

- `layout/theme.liquid`: ADAPT. Loads base.css + 9 global CSS files + 11 global JS files, cart-drawer snippet, `{% sections 'header-group' %}` / `'footer-group'`, and emits ~139 `settings.*` references as CSS custom properties (fonts, color schemes, buttons/inputs/cards/media/popup/drawer/badge shadow+radius values). **Any settings group removed from settings_schema must also be removed here (and from base.css usage)**, or the vars will render empty.
- `layout/password.liquid`: KEEP/ADAPT (20 settings refs; password-modal.js, section-password.css).
- `config/settings_schema.json`: ADAPT (see section 2). `config/settings_data.json`: will be regenerated; currently the single "Dawn" preset.
- `locales/`: `en.default.json` + `en.default.schema.json` KEEP/ADAPT (all `t:` keys in schemas resolve here). Other 90 files: proposal is to REMOVE non-needed languages (A-DIY is English/US) or leave them; note 26 of the `*.schema.json` files and 15 storefront locale files are 12–16-line stubs, which generate ~35k theme-check errors (section 4). If removed, Shopify falls back to en.default.

### 1.6 Breakage map (what removals would break)

- Section IDs hard-coded in JS, **must keep these filenames**: `cart-drawer`, `cart-icon-bubble`, `cart-live-region-text`, `cart-notification-product`, `cart-notification-button`, `main-cart-items`, `main-cart-footer`, `predictive-search`, `pickup-availability`, `store-availability` (via buy-buttons), `bulk-quick-order-list` (global.js), `quick-order-list` (quick-order-list.js). For the cart page, cart.js finds the DOM elements `#main-cart-items` / `#main-cart-footer` and reads their `data-id="{{ section.id }}"`, so a rewritten cart section must keep those element IDs and data attributes (the template's section keys can be anything).
- Template references: `index.json` → image-banner, featured-collection; `page.contact.json` → contact-form; `password.json` → email-signup-banner; `product.json` → disclosures, related-products. Rewrite templates first, then delete sections.
- Shared CSS: `section-image-banner.css` (image-banner, slideshow, email-signup-banner), `component-slideshow.css` + `component-slider.css` (announcement-bar), `component-image-with-text.css` (image-with-text, multirow), `component-newsletter.css` (footer, newsletter, email-signup-banner), `section-collection-list.css` (collection-list, main-list-collections), `component-deferred-media.css` (main-product, video, collage).
- `icon-accordion` dynamic icons: deleting `icon-*.svg` breaks main-product collapsible tabs / icon-with-text blocks whose setting still points to them.
- `theme.liquid` CSS vars ↔ settings_schema (see 1.5).

---

## 2. settings_schema.json groups (Dawn) and A-DIY plan

Dawn groups (setting count): theme_info, Logo (3), Colors (1: `color_schemes` group), Typography (4), Layout (4), Animations (2), Buttons (7), Variant pills (7), Inputs (7), Product cards (11), Collection cards (11), Blog cards (11), Content containers (7), Media (7), Popups (7), Drawers (6), Badges (4), Brand information (4), Social media (9), Search behavior (3), Currency format (1), Cart (5), Customer accounts (1: `customer_account_menu`).

| Need | Dawn today | Proposal |
|---|---|---|
| theme_info | Dawn / 16.2.0 / Shopify | Replace with A-DIY name, version, author, URLs |
| Logo | `logo`, `logo_width`, `favicon` | KEEP all three (header + password + favicon in theme.liquid). Optionally add `logo_inverse` for dark footer |
| Colours | `color_schemes` (color_scheme_group, used by every section `color_scheme` setting + `card_color_scheme`, badge/cart schemes; theme.liquid loops schemes into CSS vars) | Brand tokens become fixed CSS variables (e.g. `--adiy-*` in a tokens CSS). Option A (simplest, no editor control): remove `color_schemes` and all section `color_scheme` settings, and drop the `{% for scheme in settings.color_schemes %}` block in theme.liquid/password.liquid (both use `scheme_classes`). Option B: keep a small color_scheme_group (2–3 schemes: light, dark, brand) mapped onto the tokens so merchants can still flip section backgrounds. Recommend B-lite or a simple `select` "surface: light/dark/brand" per section that maps to token classes |
| Typography | `type_header_font`, `type_body_font` (font_picker → Shopify font CDN `font_face`), `heading_scale`, `body_scale` | Outfit: check if Outfit is in the Shopify font library (it is in many Google-derived sets, but confirm in the editor, since docs/editor not reachable here). If yes, keep the font_pickers with default `outfit_n4`/heading weight. If not, self-host Outfit woff2 in assets with `@font-face` and remove the font_pickers + the `preconnect fonts.shopifycdn.com` / `font_face` code in theme.liquid. Keep or drop scales (tokens can own the type scale) |
| Layout / Buttons / Inputs / Pills / Cards / Containers / Media / Popups / Drawers / Badges / Animations | ~90 range/select settings driving CSS vars | REMOVE most; replace by token CSS. Each removal requires deleting the matching vars in theme.liquid and usages in base.css/component CSS. Possibly keep `page_width` and `animations_reveal_on_scroll` |
| Social links | 9 text settings `social_*_link` (facebook, instagram, youtube, tiktok, twitter, snapchat, pinterest, tumblr, vimeo), used by `social-icons` snippet, header-drawer, main-password-footer | KEEP the group, trim to the networks A-DIY uses; header-drawer and password footer read them directly, update those if renamed |
| Phone / email | **No Dawn setting exists.** Contact form posts to the store's contact email | ADD a "Contact information" group: `contact_phone` (text), `contact_email` (text), maybe `contact_hours` (text), `whatsapp`. Alternatively read `shop.phone` / `shop.email` (Liquid `shop` object exposes both) and avoid duplication |
| Announcement | Not a global setting; it is the `announcement-bar` section (blocks: announcement text+link; options: social icons, localization, auto-rotate) in header-group | Keep as a section in header-group (editor-friendly); rewrite as A-DIY section. No settings_schema entry needed |
| Brand information | `brand_headline`, `brand_description`, `brand_image`, `brand_image_width` (footer "brand info" block) | Keep or fold into custom footer section settings |
| Search behavior | predictive_search_* (3) | KEEP (theme.liquid gates predictive-search.js on it) |
| Currency format | `currency_code_enabled` | KEEP |
| Cart | `cart_type` (drawer/page/notification), `show_vendor`, `show_cart_note`, `cart_drawer_collection`, `cart_color_scheme` | KEEP (`cart_type` controls which cart JS/markup loads); drop `cart_color_scheme` if schemes removed |
| Customer accounts | `customer_account_menu` | KEEP (new customer accounts menu) |

---

## 3. Required templates and OS 2.0 constraints

Source: Shopify docs retrieved via the Shopify docs-search MCP tool (`shopify.dev` itself is **blocked** from this container: proxy returned HTTP 403 CONNECT for shopify.dev).

- **Platform rule**: "No template types are required. However, you must have a matching template for any page type that you want to render." Max 1000 JSON templates per theme; a JSON template renders up to 25 sections, 50 blocks each. Sections without `presets` must be added to the JSON by hand and cannot be removed in the editor.
- **Theme Store requirement list** (the stricter bar, useful as our checklist): `layout/theme.liquid`, `404.json`, `article.json`, `blog.json`, `cart.json`, `collection.json`, `index.json`, `list-collections.json`, `page.json`, `page.contact.json`, `password.json`, `product.json`, `search.json`, `gift_card.liquid`, `config/settings_data.json`, `config/settings_schema.json`. All templates must be JSON with sections **except customer account pages, gift card and checkout**. Must include a Custom Liquid section (setting type `liquid`) available on all section templates. Header and footer must be in section groups. Dawn 16.2.0 already has all of these.
- **customers/\***: Dawn 16.2.0 ships **no** `templates/customers/` directory. Docs: "Legacy customer account templates are deprecated... no longer need to be included... Publishing a theme without these templates automatically upgrades merchants to the latest customer accounts experience." So: do **not** add customers/* templates (adding them would re-introduce legacy accounts). Link to `routes.account_url` / `routes.account_login_url` (or the `<shopify-account>` component) from the header. The task brief listed customers/* as required; per current docs that is no longer the case. `assets/customer.js` is a leftover and can go.
- **gift_card**: stays `gift_card.liquid` (Liquid, no sections, allowed).
- **Metaobject pages (state/city)**: templates live at `templates/metaobject/<type>.json` (e.g. `metaobject/state.json`, `metaobject/city.json`; `<type>` = metaobject definition handle). The definition must have the **`onlineStore`** capability (assigns template + URL prefix) and should have **`renderable`** for SEO fields. First template created is the default for all active entries; alternates possible. Sections access fields through the Liquid `metaobject` object. Any section without `enabled_on` restriction is available there; our custom sections should allow it (or use `enabled_on.templates: ["metaobject"]` if meant only for those pages). URLs are `/pages/<url-handle-prefix>/<entry-handle>`.
- **`/policies/*`**: Not verified from docs text. The doc search returned no policy template type, and policy pages do not appear in the template types list; Shopify renders policy content itself inside `layout/theme.liquid` (so header/footer section groups and global CSS apply), but there is no `policy` JSON template to add sections to. Policy text comes from Settings > Policies (`shop.policies`, `shop.privacy_policy`, etc.). Treat as "no sections on policy body; style via `.shopify-policy__container` CSS only". Confirm on shopify.dev when reachable.
- Other notes: new template type `agents.md.liquid` now exists (optional). `page.contact.json` relies on `{% form 'contact' %}`.

---

## 4. Tooling

- `npm i -g @shopify/cli @shopify/theme` **succeeded** (Node 22.23.5, npm 10.9.9) → `shopify` at `/opt/node22/bin/shopify`, version **5.2.5**. (`@shopify/theme` is deprecated; theme commands are bundled in `@shopify/cli` since 3.59, so future installs only need `npm i -g @shopify/cli`.) No login, no store connection.
- `shopify theme check --path /home/user/adiy_noibu_v2 --output json` runs fully offline (exit code 1 because offenses exist; repo left untouched). Run with `SHOPIFY_CLI_NO_ANALYTICS=1`.
- **Baseline: 35,033 offenses = 35,006 errors + 27 warnings, 0 info.**
  - 35,006 errors are all `MatchingTranslations` in 41 stub locale files (26 `*.schema.json` × 1,141 missing keys, 15 storefront `*.json` × 356). These files are 12–16-line stubs shipped by Dawn. Deleting non-English locales (or disabling the check in a `.theme-check.yml`) takes errors to 0.
  - 27 warnings in code: 19 `UnusedDocParam` (snippets: facets, header-*, product-*, buy-buttons, card-product, etc.), 2 `VariableName` (main-list-collections `moduloResult`, main-article `anchorId`), 2 `UnusedAssign` (main-search `product_settings`, main-product `seo_media`), 2 `UndefinedObject` (`scheme_classes` in theme.liquid / password.liquid, a theme-check false positive for color_scheme_group), 1 `OrphanedSnippet` (`quick-order-product-row`), 1 `LiquidComplexity` (facets.liquid 136 > 120).
  - Code baseline excluding locales: **0 errors, 27 warnings**. Suggest this as the regression bar for the rebuild.
- Raw output kept at `/tmp/claude-0/s/509917239667/scratchpad/tc.json` (scratch, may be cleared).
