# A-DIY theme build plan (Shopify OS 2.0, Dawn 16.2.0 base, branch `restructure`)

Planning document for the client. It merges the analysis in `analysis/` (00 library, 20–22 page plans, 23 live URLs, 24 platform notes, 99 decisions, 09 live theme, 10 Dawn baseline). Nothing in `/home/user/adiy_noibu_v2` has been changed, and no Dawn file is deleted without your written approval (§9).

**Rules this plan follows**
- **Names** come from `00-section-library.md`. The provisional names in 20/21/22 are renamed (e.g. `feature-icons-bar` → `icon-strip`, `faq-aside` → `faq-accordion` aside). No 00 match → "Unmapped" (§2.6).
- **URLs:** every live URL in `23-live-urls.md` stays; no redirects. Conflicting proposals follow 00 + 23 (§2.7).
- **Template names:** a live `origin/main` template name is kept, so existing pages need no reassignment in Admin. Exceptions are flagged.

---

## 1. Summary

| Item | Count | Notes |
|---|---|---|
| Live URLs kept | **242** (+ 404) | 231 sitemap URLs (incl. Shopify's `/agents.md`) + 11 outside the sitemap: `/pages/tracking`, `/pages/dc-ty-page`, 2 reserve products, `/collections/all`, 4 `/policies/*`, `/cart`, `/search`. 0 redirects |
| Page types (designs) | **37** | Detailed in §2. The 48 state, 100 city, 24 size, 7 deck-type, 17 article and 8 policy-page URLs each share one design |
| JSON templates serving pages | **35** | 9 Dawn templates rewritten in place, 23 that keep their live `origin/main` names, 3 new names (`collection.deck-kits`, `page.policy`, `page.deck-type`). Dawn's `list-collections.json`, `password.json`, `page.contact.json` and `gift_card.liquid` are kept as they are |
| Layouts | 2 + 1 | `theme.liquid` (adapted), `password.liquid` (kept), new `theme.landing.liquid` (no header or footer) |
| Sections | **47 files in play** | 25 new A-DIY sections, 5 Dawn content sections rewritten in place (image-banner, rich-text, image-with-text, video, multicolumn), 17 Dawn main/global sections adapted or restyled. Dawn plumbing sections stay untouched |
| Snippets | 29 new or adapted | Counting each `json-ld-*` file separately. Dawn's core snippets are kept |
| Metaobject types | **9** | 4 reused (`deck_size_page`, `city_seo_state`, `state_seo_city`, `state_seo_faq`; 2 extended). 5 new: `deck_material`, `faq_category`, `review`, `customer_video`, `content_card` |
| JS modules | 15 new + Dawn core kept | §5.2 |
| Client decisions | 54 in `analysis/99-decisions.md` | The 15 that block the build are in §8 |

**Build order:** 0 foundation (tokens, settings, theme.liquid, header, footer, cart drawer, chat, core snippets) → 1 Home → 2 Product ×3 → 3 Cart, Search, 404 → 4 Shop collections (Deck kits, By size, By material, Material ×2, Size ×24) → 5 Company pages → 6 Location pages + Tracking → 7 Guides, deck types, landing pages, blog, articles, policies → 8 SEO / JSON-LD and Theme Check pass → 9 Dawn removals (only after approval). Each step is one commit (sometimes a few) with QA at 1440 and 390 (§6).

---

## 2. Page → template map

Columns: **Sections** = the JSON template order, using canonical names (in brackets: the layout or style setting, or the wireframe part). Unless a row says otherwise, every page also gets `header-group` (`announcement-bar`, `header`) before its sections and `footer-group` (`cta-banner` consultant style, then `footer`) after them. **BC** = visible breadcrumbs (`breadcrumbs` snippet). JSON-LD names are the 00 emitters. Organization and WebSite come from the layout on every page, so the table leaves them out.

### 2.1 Global chrome (section groups)

| Group | Sections | Notes |
|---|---|---|
| `header-group` | `announcement-bar` (blocks rating, message, chat, phone; style normal/home), `header` (2 `link_list` menus, 2 × `mega_card`, phone drawer with the extra "Track Your Order" menu) | The header never outputs an H1. Mega menu, drawer and cart titles render as `<p>`/`<span>`. JS: `adiy-sticky-header.js`, `adiy-mega-menu.js`, Dawn `global.js` drawer |
| Cart drawer | `cart-drawer` section + snippet (DAWN-K restyle) | Section ID stays (Dawn JS hard-codes it). States: empty (2 `kit-card`), 1 line, 2 lines, under $4,000, busy, error, quantity limit, reserve line (promo hidden), split line. `delivery-estimate.js` |
| `footer-group` | `cta-banner` (consultant style, once; it also covers blog, policies and `/policies/*`), `footer` (newsletter via Klaviyo form id, 3 `link_column`, `contact_column`, legal line, payment icons) | Newsletter states: required, invalid, success |
| Landing group (`theme.landing`) | `announcement-bar` (style landing), used as the landing top bar | 00 names the group only as "`theme.landing` group". Pick the file name at build time |
| Chat | No section. `adiy-chat.js` + Chat settings: every `#chat` / `data-chat` opens Gorgias | 20 proposed a `floating-chat` section; see §2.6 |

### 2.2 Commerce pages

| Page | Live URL | Template | Sections (in order) | H1 source | BC | JSON-LD |
|---|---|---|---|---|---|---|
| Home | `/` | `index.json` | `image-banner` (full-bleed, phone slides) · `icon-strip` (row; phone marquee) · `logo-bar` · `image-with-text` (video) · `product-cards` (feature) · `image-with-text` (finance band) · `video-carousel` · `photo-gallery` (mosaic + load more) · `reviews-wall` (masonry) · `faq-tabs` | `image-banner` heading (h1) | – | `json-ld-video` (carousel). 20 also proposed FAQPage; 00 §6 has none for index |
| Deck kits (Shop all) | `/collections/deck-kits` | `collection.deck-kits.json` (new name; assign in Admin) | `rich-text` (heading tag h1) · `icon-strip` (pill row) · `product-cards` (detailed) · `video` | `rich-text` heading set to h1 (the wireframe has none; decision 8.10) | – | CollectionPage + ItemList (2 products) via `json-ld-itemlist` |
| Deck kits by size | `/collections/deck-kits-by-size` | `collection.deck-sizes.json` (live) | `size-grid` (card; tabs All/Wood/Composite/Compact, sort, USPs) | `size-grid` heading (h1) | – | `json-ld-itemlist` (24 size collections) + `json-ld-breadcrumbs` |
| Deck kits by material | `/collections/deck-kits-by-material` | `collection.deck-material-hub.json` (live) | `product-cards` (overlay split cards) · `comparison-table` (table) · `multicolumn` (decision cards) · `icon-strip` (kit-promise band) · `reviews-wall` | ⚠ H1 sits in the first section, but 00 gives `product-cards` no h1 option (§2.7) | – | CollectionPage + `json-ld-itemlist` |
| Material ×2 (wood, composite) | `/collections/pressure-treated-wood-deck-kits`, `/collections/composite-deck-kits` | `collection.deck-material.json` (live) | `size-grid` (card) · `image-with-text` (compact-banner crosslink) · `size-grid` (tile, list mode) · `kit-inclusions` (material) · `deck-layers` · `video-carousel` · `multicolumn` (tailored) · `reviews-wall` · `steps` (timeline) · `faq-accordion` (aside) | `deck_material.h1` via `collection.metafields.custom.deck_material` | – | `json-ld-itemlist` + `json-ld-breadcrumbs` + `json-ld-faq` |
| Size ×24 (15 wood, 9 composite) | `/collections/<WxL>-pressure-treated-deck-kit`, `/collections/<WxL>-composite-deck-kit` | `collection.deck-size-master.json` (live) | `size-hero` (#buy) · `image-with-text` (crosslink via `twin`) · `stat-band` · `multicolumn` (fits + quote) · `video-carousel` · `size-grid` (tile, current mode) · `kit-inclusions` (material) · `deck-layers` · `multicolumn` (tailored) · `reviews-wall` · `steps` (timeline) · `faq-accordion` (aside) | `deck_size_page.h1` (new field) via `collection.metafields.custom.deck_size` | – | `json-ld-product` (from the deck_size_page variant) + Offer + `json-ld-breadcrumbs` + `json-ld-faq` |
| Generic collections | `/collections/all`, `/collections/deck-kit` (empty duplicate) | `collection.json` (Dawn) | `main-collection-banner` · `main-collection-product-grid` | collection title | – | – |
| Product, standard ×2 | `/products/pressure-treated-kiln-dried-wood-deck-kit`, `/products/a-diy-composite-deck-kit` | `product.json` | `main-product` (`purchase_mode` standard) · `multicolumn` (video cards, outdoor moments) · `image-with-text` (finance band) · `video` · `kit-inclusions` (product) · `multicolumn` (tailored) · `video-carousel` · `comparison-table` (columns) · `reviews-wall` · `faq-tabs` | `main-product` `title` block (h1) | – | `json-ld-product` (Offer per variant; AggregateRating only from `reviews.*`) + `json-ld-breadcrumbs` + `json-ld-faq` + `json-ld-video` |
| Product, reserve ($250) ×2 | `/products/250-pressure-treated-kiln-dried-wood-deck-kit`, `/products/250-a-diy-composite-deck-kit` (unlisted) | `product.250-products.json` (live name; 00 calls it `.reserve`) | `main-product` (`purchase_mode` reserve: `reserve_form`, no price/promo/financing/timer) + the same 9 sections as standard | title block | – | as standard. The Offer describes the deck (`custom.deck_price`), not the $250 deposit (decision) |
| Product, split payments | No product URL found live (template exists) | `product.split-payments.json` (live name; 00 calls it `.split`) | `main-product` (`purchase_mode` split: `payment_plans` from selling plans) + the same 9 sections | title block | – | as standard |
| Product states | same URLs | blocks inside `main-product` | Sold out, add error, adding, added, compact group, copy code, payment toggle, reserve error/ok, split full/8. OldProduct is not built | – | – | – |
| Cart (full, empty) | `/cart` | `cart.json` | `main-cart-items` · `main-cart-footer` (keep `#main-cart-items` / `#main-cart-footer` + `data-id`) | fixed "Your cart" / "Your cart is empty" | – | none |
| Search (results, none) | `/search?q=` | `search.json` | `main-search` (+ `predictive-search`) | fixed | – | none |
| 404 | any missing URL | `404.json` | `main-404` (button → Deck kits) | fixed "Page not found" | – | none |

### 2.3 Location pages and Tracking

| Page | Live URL | Template | Sections (in order) | H1 source | BC | JSON-LD |
|---|---|---|---|---|---|---|
| Directory | `/pages/deck-builders-near-me` | `page.deck-builders-near-me.json` (live; 00 shortens it to `page.deck-builders`) | `hero-split` (blocks breadcrumb, search, chips, trust_row) · `stat-band` · `location-directory` · `faq-accordion` (grouped, `faq_category` ×5) · `cta-banner` (brand) | `hero-split` heading | Home / Deck Builders Near Me | `json-ld-breadcrumbs` + `json-ld-faq` (17) + `json-ld-itemlist` (states) |
| State ×48 | `/pages/deck-builders-<state>` | `page.state-seo.json` (live; all 48 already assigned) | `hero-split` · `multicolumn` (three ways) · `video-carousel` · `comparison-table` · `multicolumn` (contractor) · `multicolumn` (questions, list-row) · `location-permits` · `image-with-text` (diagrams) · `rich-text` (quote) · `rich-text` (which-deck intro) · `icon-strip` · `product-cards` (which-deck) · `deck-elevation` · `steps` (how it works + video) · `image-with-text` (engineering) · `location-cities` (state mode; hidden when no cities) · `faq-accordion` (centred) · `cta-banner` (ink) — 18 sections | `state_seo.*` override, else a setting pattern with `[state]` tokens (`token-replace`) | Home / Deck Builders Near Me / Deck Builders in [state] | `json-ld-breadcrumbs` + `json-ld-faq` + `json-ld-video` (WebPage per 00) |
| City ×100 | `/pages/deck-builders-<city>-<st>` (incl. `new-york-city`, `south-jersey`, `bay-area-ca`, …) | `page.city-seo.json` (live) | `image-banner` (rounded card + gradient) · `multicolumn` (builders + meters) · `rich-text` · `icon-strip` · `product-cards` (which-deck) · `video-carousel` · `location-climate` · `steps` (how it works) · `multicolumn` (included + panel) · `deck-elevation` · `location-permits` · `location-cities` (siblings) · `faq-accordion` (centred) · `cta-banner` (ink) — 14 sections | `city_seo.*` override, else a pattern with `[city]` / `[abbr]` | Home / … / Deck Builders in [state] / [city] | as State (4-level BreadcrumbList) |
| Tracking (A-DIY Hub) | `/pages/tracking` (noindex) | `page.tracking.json` (live) | `order-hub` (search / found / progress views; one H1 per view) | `order-hub` setting | – | none (00). 21 proposed BreadcrumbList |

### 2.4 Company and support pages

| Page | Live URL | Template | Sections (in order) | H1 source | JSON-LD |
|---|---|---|---|---|---|
| Why A-DIY | `/pages/why-a-diy` | `page.why-a-diy.json` (live) | `image-banner` · `multicolumn` (✗/✓ comparison) · `image-with-text` (rows) · `rich-text` (button band) · `steps` (image-list) · `rich-text` (button band) · `comparison-table` (table) · `video-carousel` · `photo-gallery` · `reviews-wall` · `product-cards` (compact selection) | `image-banner` | BreadcrumbList + `json-ld-video` (21; 00 has no row) |
| Reviews | `/pages/reviews` | `page.reviews.json` (live) | `reviews-wall` (heading tag h1, no limit, button off) | `reviews-wall` (h1 mode) | none (00: third-party reviews do not qualify) |
| Design consultation | `/pages/design-consultation` and `/pages/free-design-consultation` (duplicate, both live) | `page.free-design-consultation.json` (live, used by both) | `image-banner` · `image-with-text` (video) · `multicolumn` · `consultation-form` (Klaviyo `VFGEp4`) · `video-carousel` · `multicolumn` · `comparison-table` · `photo-gallery` · `reviews-wall` · `rich-text` · `faq-tabs` | `image-banner` | BreadcrumbList + `json-ld-faq` + `json-ld-video` (21) |
| Consultation thank-you | `/pages/dc-ty-page` (noindex, off-sitemap) | `page.dc-ty-page.json` (live) | `image-banner` (rating, heading, text) · `product-cards` (feature) | `image-banner` | none |
| Contact | `/pages/contact-us` | `page.contact-us.json` (live) | `rich-text` (h1) · `multicolumn` (contact cards from globals) · `contact-form` · `rich-text` (button → `#chat`) | `rich-text` | ContactPage (+ Organization contactPoint) |
| FAQ | `/pages/faq` | `page.faq.json` (live) | `rich-text` (h1) · `multicolumn` (contact cards) · `faq-tabs` (heading off; 7 `faq_category`) · `rich-text` · `product-cards` | `rich-text` | `json-ld-faq` (all 19) + BreadcrumbList |
| About | `/pages/about-us` | `page.about-us.json` (live) | `image-banner` · `image-with-text` (mission + icons) · `product-cards` (full selection) | `image-banner` | none beyond globals (21 proposed AboutPage; 00 has no emitter) |
| Financing | `/pages/financing` | `page.deck-financing.json` (live) | `hero-split` (price_card) · `multicolumn` (ways, chips) · `comparison-table` (table) · `steps` · `faq-accordion` (split) | `hero-split` | `json-ld-faq` + BreadcrumbList |
| Partners | `/pages/partners` | `page.partners.json` (live) | `hero-split` · `multicolumn` (tracks) · `steps` (two-lists) · `comparison-table` (tiers; price = variant × (1 − %)) · `multicolumn` (promises) · `faq-accordion` (split, all closed) · `cta-banner` (brand) | `hero-split` | `json-ld-faq` + BreadcrumbList |

### 2.5 Guides, deck types, landing pages, blog, policies

| Page | Live URL | Template | Sections (in order) | H1 source | BC | JSON-LD |
|---|---|---|---|---|---|---|
| Deck type ×7 | `/pages/deck-kits-for-mobile-homes`, `/backyard-decks`, `/diy-deck-kits`, `/portable-patio-deck-kits`, `/prefabricated-diy-deck-kits`, `/outdoor-platform-deck`, `/floating-deck-kits` | `page.deck-type.json` (00, 99 D11). ⚠ Live uses 7 different templates, so the 7 pages must be reassigned in Admin (no URL change) | `rich-text` (intro, h1) · `icon-strip` (marquee) · `multicolumn` (kit) · `rich-text` (detail) · `multicolumn` (ways) · `multicolumn` (buying) · `rich-text` (cta) | `custom.type_h1`, else `page.title` | optional | BreadcrumbList |
| Deck vs patio | `/pages/deck-vs-patio` | `page.deck-vs-patio.json` (live) | `image-banner` · `image-with-text` (story) · `rich-text` (dark panel + chips) · `comparison-table` (visual) · `video-carousel` · `multicolumn` (numbered image-top) · `before-after` · `image-with-text` (ground level) · `image-with-text` (foundation diagram) · `steps` (kit) · `product-cards` (no heading) · `photo-gallery` · `reviews-wall` · `faq-accordion` (split, `custom.faqs`) | `image-banner` | optional | `json-ld-faq` + BreadcrumbList + `json-ld-video` |
| RV decks | `/pages/rv-decks` | `page.modular-rv-deck.json` (live name; 22 proposed `page.rv-decks`) | `hero-split` · `image-with-text` (story, YouTube + 4 photos) · `deck-layers` · `product-cards` (materials) · `video-carousel` · `image-with-text` (steps) · `image-with-text` (delivery) · `multicolumn` (best) · `photo-gallery` (static mosaic, 7) · `reviews-wall` · `faq-accordion` (split) | `hero-split` | optional | `json-ld-faq` + BreadcrumbList + `json-ld-video` |
| How to build your own deck | `/pages/how-to-build-your-own-deck` | `page.how-to-build-a-deck.json` (live), layout `theme.landing` | landing group top bar · `hero-split` (glance-card) · `icon-strip` (trust) · `multicolumn`* (✗/✓ panels) · `photo-gallery` (strip) · `steps` · `image-with-text` · `stat-band` · `cta-banner` (landing) · `image-with-text` · `reviews-wall` (grid) · `multicolumn` (stories) · `image-with-text` (financing) · `multicolumn` (two paths) · `faq-accordion` (split) · `cta-banner` (landing final) — 15 sections + top bar | `hero-split` | none (no header) | none until FAQ answers exist |
| Why customers choose A-DIY | `/pages/why-do-customers-choose-a-diy` | `page.why-customers-choose-adiy.json` (live), layout `theme.landing` | top bar · `hero-split` · `stat-band` · `multicolumn`* (two options) · `comparison-table`* (landing table) · `cta-banner` (landing) · `steps` · `multicolumn`* (one-crate grid) · `reviews-wall` (grid) · `multicolumn` (two paths) · `faq-accordion` (split) · `cta-banner` (landing final) | `hero-split` | none | none until FAQ answers exist |
| Composite vs wood; Build it right | `/pages/composite-vs-wood`, `/pages/build-it-right-build-it-yourself` | `page.json` (Dawn, restyled) | `main-page` (`title_style` page) | `page.title` | optional | BreadcrumbList |
| Policy pages ×8 | `/pages/privacy-policy`, `/refund-policy`, `/terms-of-service`, `/shipping-policy`, `/a-diy-warranty`, `/250-deck-deposite-terms-conditions`, `/accessibility-statement`, `/data-sharing-opt-out` | `page.policy.json` (new) | `main-page` (`title_style` policy) | `page.title` | decision 8.11 | BreadcrumbList only if BC is approved |
| Shopify policies ×4 | `/policies/shipping-policy`, `/refund-policy`, `/privacy-policy`, `/terms-of-service` | none (rendered by Shopify) | CSS only (`.shopify-policy__*`). The footer-group `cta-banner` still shows | policy title | as above | none |
| Blog | `/blogs/news` (+ `?page=2`, `?page=3`) | `blog.json` | `main-blog` (collage, 6 per page, Dawn pagination) | `blog.title` | decision 8.11 | Blog + BreadcrumbList (00 §6) |
| Article ×17 | `/blogs/news/<live handle>` | `article.json` | `main-article` (hero eager, H1, date, share, content, "Back to blog") | `article.title` | decision 8.11 | `json-ld-article` (BlogPosting, replaces Dawn's `structured_data`) + BreadcrumbList |

`*` = mapped to the closest 00 section, because 00 does not list this landing part by name. Confirm when building.

### 2.6 Unmapped (no match in 00; not built unless approved)

| Provisional piece (source) | What it was | Plan |
|---|---|---|
| `floating-chat` section (20) | Floating "Chat with us" pill | 00 covers it with `adiy-chat.js` + Chat settings, or Gorgias's own pill. No section |
| `breadcrumbs` as a header-group section, auto-rendered by page type (22) | Breadcrumbs on blog/article/policy/guides | 00 has only the `breadcrumbs` snippet (and the `breadcrumb` block in `hero-split` / `image-banner`). Where the visual row sits on blog, article and policy pages is not defined in 00 and depends on decision 8.11 |
| `article-faq`, `article-related-products` (22, optional proposals) | FAQ from `article.metafields.custom.faqs`; related products | Not in 00. Article FAQs stay in the body. No FAQPage on articles |
| Landing `split-list`, `compare-table`, `crate-grid` (21/22) | ✗/✓ panels, contractor/DIY/A-DIY table, "One Crate" grid | Not named in 00. Mapped above (`*`) to `multicolumn` / `comparison-table` (layout table) / `multicolumn` |
| `review_summary` metaobject (21/22) | Rating summary | 00 uses the Reviews global settings instead |
| 16 proposed metaobject types (`deck_state`, `deck_city`, `faq_item`, `faq_group`, `testimonial`, `info_card`, `stat`, `kit_item`, `spec_row`, `layer`, `fit_idea`, `gallery_photo`, `press_mention`, `comparison_row`, `video_story`, `deck_type`) | Data types | Replaced by 00's 9 types, page metafields and blocks (§4) |

### 2.7 Changes against the page plans (20/21/22), following 00 + 23

| Page plan proposed | This plan | Why |
|---|---|---|
| By size / By material / Material ×2 as `page.by-size`, `page.by-material`, `page.material` (20) | The live collections on `collection.deck-sizes`, `collection.deck-material-hub` and `collection.deck-material` | Keeps 4 live URLs (23 §4 rows 2–4). 00 §6 still says "page.by-size / page.by-material" in its JSON-LD table: read those as the collection templates |
| Size ×24 as `metaobject/deck_size.json` or `page.size.json` on a new `deck_size` metaobject (20) | `collection.deck-size-master.json` on the existing `deck_size_page` metaobject via `collection.metafields.custom.deck_size` | Avoids 24 redirects. No `onlineStore` capability needed (00 §3) |
| State/City on new `deck_state` / `deck_city` metaobjects via `custom.deck_state` (21) | Live `page.state-seo` / `page.city-seo`, page metafields `state_seo.*` / `city_seo.*` (namespaces reused, missing keys added), and metaobjects `city_seo_state` / `state_seo_city` | 00 §3 reuse rule. 23's table says `page.state.json` / `page.city.json`, which are not the live names |
| `product.reserve` / `product.split` (00, 20) | Live `product.250-products` / `product.split-payments`, with `main-product` `purchase_mode` reserve/split | No product reassignment needed (99 D3) |
| Proposed handles in 21/22 (e.g. `/pages/deck-financing`, `/pages/contact`, `/pages/about`, `/pages/how-to-build-a-deck`, `/pages/prefabricated-deck-kits`, `/pages/outdoor-platform-decks`, `/pages/warranty`, `/pages/order-deposit-terms`, article handles) | The live handles in 23 (`/pages/financing`, `/pages/contact-us`, `/pages/about-us`, `/pages/how-to-build-your-own-deck`, `/pages/prefabricated-diy-deck-kits`, `/pages/outdoor-platform-deck`, `/pages/a-diy-warranty`, `/pages/250-deck-deposite-terms-conditions`, …) | 23 is the URL source of truth |
| Native `/policies/*` as the footer targets; Warranty/Deposit/Accessibility/DataSharing on `page.policy` (22) | All 8 live `/pages/*` policy pages on `page.policy`. `/policies/*` styled with CSS only | The live footer links to the `/pages/*` versions (23 §0.2). No links change |
| Thank-you as `/pages/consultation-thank-you` (21) | Keep `/pages/dc-ty-page` (the Klaviyo redirect target) on `page.dc-ty-page` | The proposed URL is 404 live |
| `page.contact.json` (Dawn) for Contact | `page.contact-us.json` (live) | Dawn's file is kept but no page uses it |

---

## 3. Section library (condensed from 00 §1)

Every A-DIY section has `padding_top/bottom` (desktop and phone), `surface` (colour scheme) and `anchor_id`. Only sections marked **H1** can output the page's single H1 (through `heading_tag`). All others cap at h2.

### 3.1 Global and Dawn main sections
DAWN-A (rewritten in place): `announcement-bar`, `header`, `footer` (all §2.1), `main-404`, `main-blog`, `main-article`, `main-page` (`title_style` page/policy), `contact-form`, and `main-product` (`purchase_mode` standard/reserve/split; blocks trust_badges, rating, eyebrow, title (H1), subtitle, price, promo_code, financing, material_switch, variant_picker, color_picker ⚠, reserve_form, payment_plans, delivery_estimate, buy_buttons, sale_timer, help_card, collapsible_tab ×3, sticky_bar). DAWN-K (logic kept, restyled): `cart-drawer`, `main-cart-items`, `main-cart-footer`, `main-search`, `predictive-search`, `main-collection-banner`, `main-collection-product-grid`, `main-list-collections`. Dawn plumbing sections stay untouched.

### 3.2 A-DIY content sections (one per design; variants are settings)

| # | Section | Status | Layouts / key blocks | H1 | Used on |
|---|---|---|---|---|---|
| 15 | `cta-banner` | NEW | style consultant/brand/ink/landing; heading, text, button ×2, card ×3, phone_line | – | footer-group; Directory, State, City, Partners, landing |
| 16 | `image-banner` | DAWN-A | full-bleed / rounded card; overlap, overlay/gradient, mobile image or slides; breadcrumb, pill, eyebrow, rating, heading, text, button | H1 | Home, WhyADIY, Consult., ThankYou, About, DvP, City ×100 |
| 17 | `hero-split` | NEW | media image/glance-card/none; breadcrumb, eyebrow, heading, text, buttons, search, chips, trust_row, glance_row, price_card | H1 | State ×48, RV, Financing, Directory, Partners, HowTo, WhyCustomers |
| 18 | `rich-text` | DAWN-A | container plain/card/dark-panel; heading (tag), text, buttons, quote, chip | H1 | DeckKits, Contact, FAQ, Consult., WhyADIY, Type ×7, State, City, DvP |
| 19 | `icon-strip` | NEW | row / marquee / row + phone marquee; item (icon, 2 lines) | – | Home, DeckKits, ByMaterial, State, City, Type ×7, HowTo |
| 20 | `logo-bar` | NEW | logo (image, name, quote, link); autoplay 3s | – | Home |
| 21 | `image-with-text` | DAWN-A | split / card / compact-banner / rows; video or image; row, eyebrow, heading, text, icon_item, inset_box, buttons, photo ×4 | – | Home, PDP, Consult., About, WhyADIY, Material, Size, DvP, RV, State, landing |
| 22 | `video` | DAWN-A | heading, text, poster, click-to-play | – | DeckKits, PDP |
| 23 | `video-carousel` | NEW | `customer_video` list or blocks; captions toggle | – | 35 boards |
| 24 | `photo-gallery` | NEW | mosaic + load more / static mosaic / strip; lightbox | – | Home, Consult., WhyADIY, DvP, RV, HowTo |
| 25 | `reviews-wall` | NEW | masonry / grid; summary, button mode, limit, filter | h2 (h1 on Reviews) | Home, PDP, Reviews, Consult., WhyADIY, ByMaterial, Material, Size, RV, DvP, landing |
| 26 | `faq-tabs` | NEW | 7 tabs from `faq_category`, all closed | – | Home, PDP, FAQ, Consult. |
| 27 | `faq-accordion` | NEW | centred / split / aside / grouped; aside_card, button | – | State, City, RV, DvP, Financing, Partners, Material, Size, Directory, landing |
| 28 | `product-cards` | NEW | feature / detailed / selection / compact / overlay; card (product ref) + feature | – | Home, FAQ, ThankYou, DvP, DeckKits, State, City, About, WhyADIY, ByMaterial, RV |
| 29 | `comparison-table` | NEW | columns / table / visual; column, row, takeaway | – | PDP, WhyADIY, Consult., State, Financing, Partners, ByMaterial, DvP |
| 30 | `multicolumn` | DAWN-A | card grid: columns 1–6/1–2, card_style plain/white/tint/dark/image-top/numbered/list-row; card, feature_panel, quote | – | ~20 templates |
| 31 | `steps` | NEW | cards-row / image-list / timeline / two-lists; step | – | WhyADIY, Financing, State, City, Material, Size, DvP, Partners, landing |
| 32 | `stat-band` | NEW | stat (value, label; dynamic sources) | – | Size ×24, Directory, landing |
| 33 | `deck-layers` | NEW | exploded image, numbered list, hotspots (x/y) | – | Material ×2, Size ×24, RV |
| 34 | `kit-inclusions` | NEW | material / product; crate items, spec `<dl>` | – | Material, Size, PDP |
| 35 | `size-grid` | NEW | card / tile (list, current); usp, tab, cta_box | H1 | BySize, Material ×2, Size ×24 |
| 36 | `size-hero` | NEW | gallery, H1, price, promo, financing, payment options, colour ⚠, ATC | H1 | Size ×24 |
| 37 | `before-after` | NEW | 2 panels × 4 tiles, banner, sources | – | DvP |
| 38 | `location-directory` | NEW | region tabs, guides-only toggle, 50 tiles, JSON search index | – | Directory |
| 39 | `location-cities` | NEW | state (load more after 10) / siblings | – | State, City |
| 40 | `location-permits` | NEW | intro, note, figure, question_list, local_callout, quick_check, jurisdictions, permit_steps | – | State, City |
| 41 | `location-climate` | NEW | image + 4 cards, 4 stats, best-time timeline | – | City ×100 |
| 42 | `deck-elevation` | NEW | static: 2 photos, badge, foundations list | – | State, City |
| 43 | `consultation-form` | NEW | contact rows + Klaviyo form id | – | Consult. |
| 44 | `order-hub` | NEW | search / found / progress views, resource cards | H1 | Tracking |

**Not built:** OldProduct, SizeAll, StateAll/CityAll (data sources only), the Style*/Spec* boards, and the stray WhyADIY editing note.

### 3.3 Snippets (00 §2)
`button`, `icon`, `section-heading`, `section-style`, `responsive-image`, `stars`, `review-card`, `review-summary`, `video-card`, `faq-item`, `kit-card` (incl. `mega-card` variant), `size-card`, `card`, `stat`, `step`, `deck-price`, `promo-line`, `payment-options`, `reserve-form`, `payment-plans`, `delivery-estimate`, `help-card`, `breadcrumbs`, `token-replace`, `social-icons`, `payment-icons`, `newsletter-form`, and 8 JSON-LD emitters: `json-ld-organization`, `json-ld-website`, `json-ld-breadcrumbs`, `json-ld-product`, `json-ld-faq`, `json-ld-video`, `json-ld-article`, `json-ld-itemlist`. Dawn snippets kept as they are: `buy-buttons`, `product-media-gallery`, `product-variant-picker`, `cart-drawer`, `cart-notification`, `facets`, `pagination`, `article-card`, `card-product`, `share-button`, `loading-spinner`, `meta-tags`, `header-drawer`, `header-search`, `icon-accordion`, `price`.

---

## 4. Data model

**Rule:** keep every live definition that already holds data and extend it. No type gets `onlineStore` or `renderable`, so no URL moves. Read the existing field types in Admin before building, because the repo shows only the keys.

### 4.1 Metaobject types

| Type | Status | Key fields | Read by |
|---|---|---|---|
| `deck_size_page` | REUSE + extend (`collection.metafields.custom.deck_size`) | Existing: name, width, length, material, collection, page, product, variants, twin, hero_image/lede, kit_image, xl_image/link, specs, use_cases, faqs, seo_meta, quote_*. **Add:** area_sqft, build_label, build_stat(+label), card_image, eyebrow, h1, layers_intro, timeline_intro, fit_heading, fit_intro, quote_review→review | size-hero, size-grid, stat-band, multicolumn (fits), kit-inclusions, deck-layers, steps, faq-accordion, image-with-text, json-ld-product |
| `deck_material` | NEW, 2 entries (`collection.metafields.custom.deck_material`) | name, h1, eyebrow, intro, product, card_image, crosslink_*, crate_items/spec_rows/layers/timeline → content_card, faqs → FAQ item, sizes → deck_size_page | size-grid, image-with-text, kit-inclusions, deck-layers, steps, faq-accordion |
| `city_seo_state` | REUSE + extend | Existing: name, cities. **Add:** abbreviation, region, page, delivery_available, directory_teaser, popular, city_permit_footnote, state_code_card→content_card | location-directory, hero-split chips, location-cities, location-permits, json-ld-breadcrumbs |
| `state_seo_city` | REUSE | name, link, image, image_alt (+ `state` if needed for siblings) | location-cities |
| `state_seo_faq` | REUSE as the single site-wide "FAQ item" (handle unchanged) | question, answer, **add** category | faq-tabs, faq-accordion, json-ld-faq |
| `faq_category` | NEW | title, anchor, items → state_seo_faq | faq-tabs (7), faq-accordion grouped (5) |
| `review` | NEW (no reviews app live) | author, title, source, rating, body, photos, video, poster, product, size_label, type, featured, date (real only) | reviews-wall, rich-text quote, fits quote |
| `customer_video` | NEW (migrates live `video_card` block data) | video, poster, title, caption, upload_date | video-carousel, multicolumn, json-ld-video |
| `content_card` | NEW (generic) | eyebrow, title, value, text, image, icon, link, x, y | kit-inclusions, deck-layers, multicolumn, stat-band, location-*, steps |

### 4.2 Metafields

| Owner | Keys | Status |
|---|---|---|
| Variant | `custom.deck_price`, `custom.discount_value`, `custom.variant_image`, `smart.images`, `smart.size_series`, `custom.sqfootage`, `custom.seo_variant_id` | REUSE |
| Product | `custom.product_title`, `product_sub_title`, `short_description`, `smart.short_name`, `custom.promo_code`, `image_gallery_top_badges`, `product_gallery_images`, `accessory_products`, `reviews.rating`, `reviews.rating_count` | REUSE |
| Product | `custom.material_sibling`, `custom.product_details`, `custom.specs`, `custom.included`, `custom.feature_list` | NEW |
| Collection | `custom.deck_size` (REUSE), `custom.deck_material` (NEW) | |
| Page | `state_seo.*`, `city_seo.*` | REUSE namespaces; add only the missing keys from 05 §4.3–4.4 |
| Page | `custom.type_h1`, `type_intro`, `type_detail_heading`, `type_detail_body` | NEW (deck-type) |
| Page | `custom.faqs` (list → state_seo_faq) | NEW (RV, DvP, Financing, Partners, landing) |
| Shop | `payment_plans.pay_in_full` | REUSE (written by the adiy-payment-plans app) |

**Content readiness:** NY/CA and Buffalo/Albany have full copy. The other 46 states and 98 cities have only part of it (21 §A), so sections must hide when their fields are empty. AK and HI are directory tiles only. Copy that is not supplied is never invented (decision 8.6).

---

## 5. Global settings, tokens, JS, SEO

### 5.1 `settings_schema.json` (rewrite of Dawn's) and tokens
| Group | Settings |
|---|---|
| theme_info, Logo | A-DIY info; `logo`, `logo_width` 90, `logo_footer`, `favicon` |
| Colours | A small `color_schemes` group mapped to tokens: light, white, sand ⚠, brand #194636, ink ⚠. The other Dawn colour/button/card/shadow settings are removed, together with their vars in theme.liquid |
| Typography | `font_picker` default **Outfit** (`outfit_n4`; it is in the Shopify library, 24 §5); base 18/32.4, letter-spacing .6px |
| Layout | `page_width` 1400; `animations_reveal_on_scroll` |
| Contact | `phone_display` / `phone_tel` (+17863582872), `email`, `partners_email`, `address`, `hours`, `tracking_phone` (551) 220-9220 |
| Social | facebook ADIY.outdoors; instagram/tiktok/youtube @decks |
| Chat | `chat_provider` Gorgias, `chat_selector` `#chat`, pill label |
| Promotion | `promo_code` WINTER, `promo_amount` 500, `promo_badge`, `sale_end` 2026-12-20 23:59 America/New_York, `free_shipping_threshold` 4000 |
| Delivery / Financing | 10–14 business days; `financing_months` 24, APR text, lender logos |
| Reserve / Split | deposit 250, months ahead 12, terms page, `reserve_products` (replaces hard-coded handles); default plan, ETA text per plan |
| Reviews | `rating_value` 4.8, `rating_count` 1,865, distribution — **marked "verify"** (decision 8.5) |
| Partners / Tracking | portal URLs; worker endpoint; efwtrack base |
| Kept from Dawn | search behaviour, currency format, cart type, customer accounts menu |

Tokens live in one file, `assets/adiy-tokens.css` (brand colours, greys, off-palette extras kept as named tokens until decision 8.1, the type scale, spacing 4–112, section paddings s/wf/m/l/xl, containers 1400/1360/900/780, radius 4–32 + pill, shadows, motion, and one breakpoint at 749px). Each section family has its own CSS file, loaded by its section.

### 5.2 JS modules
**Kept from Dawn:** `global.js`, `animations.js` (retuned), `cart.js`, `cart-drawer.js`, `cart-notification.js`, `product-form.js`, `product-info.js`, `media-gallery.js`, `predictive-search.js`, `facets.js`, `main-search.js`.
**New (15):** `adiy-sticky-header.js`, `adiy-mega-menu.js`, `adiy-accordion.js`, `adiy-tabs.js`, `adiy-carousel.js`, `adiy-video-card.js`, `adiy-gallery.js`, `adiy-reviews-wall.js`, `adiy-chat.js`, `delivery-estimate.js`, `adiy-purchase.js` (reserve picker, split plans, promo copy, countdown, sticky ATC), `size-grid.js`, `location-directory.js`, `faq-filter.js`, `order-hub.js`. The marquee, hover glow and drawer transitions are CSS only.

### 5.3 SEO and JSON-LD plan
- One emitter per type (§3.3). Organization and WebSite are emitted in `theme.liquid`. **TinySEO's JSON-LD must be switched off**, or every type appears twice (decision 8.9).
- Product: Offer per variant (`price | divided_by: 100.0`, not `money_without_currency`), `priceValidUntil` only while a sale shows. AggregateRating only from `reviews.rating` / `rating_count`, never from the typed 4.8 / 1,865.
- FAQPage is emitted from the same FAQ list the page shows (one per page). Google shows no FAQ rich results for stores, but the markup does no harm (24 §8).
- No FAQPage on HowTo/WhyCustomers until answers exist. No review markup on Reviews. Nothing on cart, search, 404, tracking or thank-you.
- Heading rules: one H1 per page through `heading_tag`, and no level skips in section markup. Header, footer, mega menu and accordion labels render as `<p>`/`<span>`. Body-content skips (articles, policies) are content fixes made in Admin.
- Performance: the hero image is eager with `fetchpriority=high`; everything else is lazy with `sizes`. YouTube is click-to-load (RV).
- Carry the live `robots.txt.liquid` over if you want to keep its AI-crawler groups (23 §2).

---

## 6. Build order, commits and QA

**QA for every page step.** Wireframe reference: `node tools/render.js <Board> M<Board>` writes `shots/<Board>.png` and `shots/M<Board>.png` at 1440 and 390. Build check: `qa/run-all.sh <preview URL> <Board>` runs seo-check (desktop and mobile), jsonld-check, Lighthouse, and a pixel diff against both shots. Boards whose phone shot is not named `M<Board>` (HeaderM, FooterM, MCart1, MCart0) need `WF_PNG=`. The wireframe images are grey placeholders, so read the diff PNG for layout drift and use the % as a trend, not as pass/fail. Previews only run on a **separate development store** (`shopify theme dev` uploads a theme; never the live store). `shopify theme check --fail-level error` runs offline on every commit.

**Done means:** 0 seo-check and jsonld-check errors, exactly one H1, Theme Check clean for the touched files, no layout drift at 1440 and 390 beyond photo areas, every state board checked, and the live URL loads on the dev store.

| Step | Commit(s) | Scope | QA boards (desktop / phone) |
|---|---|---|---|
| **0a** | `foundation: tokens, settings schema, theme.liquid vars` | `adiy-tokens.css`, `settings_schema.json` (§5.1), `theme.liquid` (vars, Outfit, JSON-LD org/website, chat hook), `.theme-check.yml`, `layout/theme.landing.liquid` | StyleButtons, StyleFade (reference only) |
| **0b** | `snippets: core` | button, icon, section-heading, section-style, responsive-image, stars, breadcrumbs, token-replace, json-ld-organization/website/breadcrumbs | – |
| **0c** | `chrome: header group, footer group, chat` | `announcement-bar`, `header` (+ mega menu, phone drawer), `footer`, `cta-banner` (consultant) in footer-group, `adiy-sticky-header.js`, `adiy-mega-menu.js`, `adiy-chat.js` | Header / HeaderM, HShop, MMenu, MMenu2, Footer / FooterM, NewsEmpty, NewsDone |
| **0d** | `cart drawer: restyle and states` | `cart-drawer`, `delivery-estimate`, `kit-card`, `deck-price` | CartOne, CartTwo, CartEmpty, CartSmall, CartBusy, CartErr / MCart1, MCart0 |
| **1** | `home: index template and shared sections` | `image-banner`, `icon-strip`, `logo-bar`, `image-with-text`, `product-cards`, `video-carousel`, `photo-gallery`, `reviews-wall`, `faq-tabs`; metaobjects `customer_video`, `review`, `faq_category`; JS carousel, video-card, gallery, reviews-wall, accordion, tabs | Main / MMain, GalBox, GalMore, VidPlay |
| **2a** | `product: standard template` | `main-product` standard + `multicolumn`, `video`, `kit-inclusions`, `comparison-table`; `promo-line`, `payment-options`, `help-card`, `adiy-purchase.js` | ProductWood, ProductComposite / M…; PSize, PCompact, PFin, PCopy, PAcc, PShip, PWarr, PAdding, PAdded, PSold, PError |
| **2b** | `product: reserve template (product.250-products)` | `reserve-form`, reserve mode, cart reserve line (detected by setting, not by handle) | ProductReserve, ReserveComp / M…; PResErr, PResOk, PCompReserve |
| **2c** | `product: split template (product.split-payments)` | `payment-plans` from selling plans (adiy-payment-plans app) | ProductSplit, SplitComp / M…; PSplitFull, PSplit8, PCompSplit |
| **3** | `cart page, search, 404: restyle` | `main-cart-*`, `main-search`, `predictive-search`, `main-404` | Cart / MCart, CartPEmpty, Search / MSearch, SearchNone, NotFound / MNotFound |
| **4a** | `collections: deck kits, by size, by material` | `collection.deck-kits` (new), `collection.deck-sizes`, `collection.deck-material-hub`; `size-grid`, `size-card`, `size-grid.js` | DeckKits, BySize (SzComp, SzK), ByMaterial / M… |
| **4b** | `collections: material pages + deck_material` | `collection.deck-material`; `deck-layers`, `steps`, `faq-accordion` (aside); `deck_material` metaobject, `content_card` | MaterialPage, MaterialComp / M… |
| **4c** | `collections: size pages (deck_size_page extended)` | `collection.deck-size-master`; `size-hero`, `stat-band`; new `deck_size_page` fields | SizePage, SizeComp / M…; SzPay |
| **5a** | `company: why a-diy, reviews, consultation, thank-you` | 4 live templates; `consultation-form` | WhyADIY, Reviews (ReviewsWall), Consultation, ThankYou / M… |
| **5b** | `company: contact, faq, about` | `contact-form` | Contact (CoEmpty, CoSent), FAQ (FaqTabs, Faq*), About / M… |
| **5c** | `company: financing, partners` | `hero-split` (price_card), `comparison-table` tiers | Financing, Partners / M… |
| **6a** | `location: directory + city_seo_state extension` | `location-directory`, `location-directory.js`, `faq-filter.js`, `faq-accordion` grouped | Directory, DiWest, DiSearch, DiNone / MDirectory |
| **6b** | `location: state template` | `page.state-seo` (18 sections), `location-permits`, `location-cities`, `deck-elevation`; metafield key additions | State, StateB / MState |
| **6c** | `location: city template` | `page.city-seo`, `location-climate` | City, CityB / MCity |
| **6d** | `tracking: order hub` | `order-hub`, `order-hub.js` (live worker endpoint) | Tracking, TrackEmpty, TrackBusy, TrackFound, TrackDay1–4, TrackDay7, HubInside / MTracking |
| **7a** | `guides: deck-type template` | `page.deck-type`, `custom.type_*` | TypeMobile … TypePlatform, Floating / M… |
| **7b** | `guides: deck vs patio, rv decks` | `before-after`; `custom.faqs` | DeckVsPatio, RV / M… |
| **7c** | `landing: how-to and why-customers (theme.landing)` | 2 live templates on the landing layout | HowTo, WhyCustomers / M… |
| **7d** | `content: page, policy, blog, article` | `main-page` (page/policy), `/policies/*` CSS, `main-blog`, `main-article`, `json-ld-article` | CompositeVsWood, BuildRight, Policy*, DataSharing, Blog, Blog2, Blog3, Article…Article17 / M… |
| **8** | `seo: json-ld audit, theme check clean` | `json-ld-itemlist`, `-faq`, `-video`, `-product` checked on every template; TinySEO off (on the dev store) | `qa/jsonld-check.mjs` + `seo-check.mjs` on one URL per template |
| **9** | `cleanup: remove approved Dawn files` | Only the files approved in §9, after their templates have been rewritten | Theme Check + a full re-run of steps 1–7 |

---

## 7. What we can't match 1:1, and why

| Item | Limit | What we do |
|---|---|---|
| `/policies/*` (4) | Shopify renders the body. No template, so no sections (24 §3) | CSS only. The header, footer and footer CTA still show. The 8 `/pages/*` policy versions get the full template |
| Split payments | Selling plans can only be created by an app (24 §6) | The theme renders `product.selling_plan_groups`. Plans stay in the live adiy-payment-plans app |
| $250 reserve | Line-item properties don't change price | Keep the live model: a separate $250 product, with the month stored as a property |
| "Save $500 / with code WINTER" prices | No variant has `compare_at_price`. The cart can't apply a code by itself | Computed in Liquid from settings and `custom.discount_value`. Cart strategy (`/discount/WINTER` link or Cart API) needs decision 8.13 |
| Metaobject loops | 50 entries per loop without `paginate` (24 §2) | `paginate` for reviews (99–103 cards), the 50 states and the directory search index |
| 25 sections per template | Platform limit | The largest template is State with 18 sections. Fits |
| Nested blocks | Dawn 16 uses section blocks, which can't nest | Child items follow their parent block (for example `feature` after `card`) |
| Order tracking | A theme can't look up orders | Reuse the live worker endpoint. Privacy is decision 8.4 |
| Directory city panel | Specified but not drawn | City tiles link to the state page until a design exists |
| Rich results | FAQPage is not shown for stores. Review markup only for real reviews | Markup stays factual; no AggregateRating until the numbers are verified |
| Klaviyo forms | Fonts, colours and the SMS checkbox are set in Klaviyo | Fix them in Klaviyo |
| Data-sharing form | Shopify injects it; its states are not drawn | Style Shopify's own messages |
| Off-palette colours | The rule "no new colours" conflicts with the 1:1 wireframe | Kept as named tokens so one change remaps them (decision 8.1) |
| Landing pages | No header or footer, so no navigation and no breadcrumbs | `theme.landing` layout as drawn (decision 8.12) |
| Mobile tables (articles, CompositeVsWood) | `page.content` tables squeeze to 334px | A scroll wrapper in `.rte`, or 1:1 squeeze (99 D/C) |

---

## 8. Decisions needed from you

Top blocking items first. Each has a recommended default that we will use if you don't answer.

| # | Question | Recommended default | Blocks |
|---|---|---|---|
| 8.1 | Map the off-palette colours (dark greens, beiges, tan, near-black CTA) to the brand palette? (A1) | Map everything to #194636 / #EFF9F5 / greys; keep one error red and third-party logos | Step 0a tokens, and every section's look |
| 8.2 | Is Forest Wood discontinued, and is it "Amazon Gray" or "Grey"? (A5) | The store keeps the variant values; the theme shows the variant value and hides the colour step when only one value exists | `color_picker`, size-hero colour select, swatches, cart option text |
| 8.3 | Replacement wording for "pre-cut" in owner copy, and for "deck blocks / TuffBlocks / pedestal feet"? (A2, A4) | PDP version A/B text; "Tuff Block(s)" where it names the part; customer reviews stay verbatim | PDP accordions, Partners, HowTo, WhyCustomers copy |
| 8.4 | Tracking: is an order number alone enough to show name, email and phone? (C1, C2) | Reuse the worker; require order number + email, or mask PII; step 2 on a status change | Step 6d |
| 8.5 | Real rating, count and distribution? (B2) | One global setting filled by you; no AggregateRating until verified | Announcement bar, reviews walls, product JSON-LD |
| 8.6 | 46 states / 98 cities with partial copy: publish with sections hidden, or keep noindex until filled? (D5, B12) | Keep pages and handles; hide empty sections; never invent permit or climate facts | Steps 6b–6c content |
| 8.7 | Reviews source: `review` metaobjects or a reviews app? (D6) | Metaobjects now | Steps 1, 5a |
| 8.8 | Confirm the 3 product templates keep their live names `product.json`, `product.250-products.json`, `product.split-payments.json`, and which products use split payments (D3) | Keep the names; find the split products in Admin | Step 2 |
| 8.9 | Switch off TinySEO's JSON-LD so the theme is the only source? (D12) | Yes | Step 8 (and every template's JSON-LD) |
| 8.10 | Deck kits page has no H1. Use "Which deck is right for you?" as the H1? (C12) | Yes, via the rich-text heading tag | Step 4a |
| 8.11 | Visible breadcrumbs on blog, article, policy and guide pages? (C15) | Yes on blog/article/policy; ask for guides. JSON-LD BreadcrumbList everywhere it is visible | Steps 7a–7d |
| 8.12 | HowTo and WhyCustomers with no header/footer, and who supplies the 16 FAQ answers? (C10, C11) | Landing layout as drawn; "[Answer to be supplied]" placeholders, no FAQPage | Step 7c |
| 8.13 | How is WINTER applied in the cart (`/discount/WINTER` link or Cart API), and which sizes are eligible? (B13) | Settings + variant `discount_value`; you confirm the code and sizes | Steps 0d, 2a, 4c |
| 8.14 | Reserve Offer price in JSON-LD: the deck price or the $250 deposit? (00 §6) | The deck price (`custom.deck_price`) | Step 2b |
| 8.15 | Deck-type pages: move the 7 pages from 7 live templates onto one `page.deck-type` (an Admin reassignment, no URL change)? Also, keep `/pages/free-design-consultation` alongside `/pages/design-consultation`? | Yes to one template; keep both consultation URLs on the same template and pick a canonical | Steps 7a, 5a |

Also check before launch (no decision, an Admin check): which pages use the live templates that have no sitemap URL (`page.pavers-vs-decks`, `page.deck-kits-usa`, `page.florida-deck-kits`, `page.new-jersey`, `page.new-york-deck-guide`, `page.texas-deck-kit`, `page.seo`, `page.informatic-pages`, `page.why-a-diy-lp`, `product.products-testing`), and which template the 4 `/pages/*-policy` pages and `/collections/deck-kits` use today. A page left on a template that no longer exists falls back to `page.json`.

**Full list:** all 54 decisions (A rule conflicts 5, B copy/fact issues 17, C behaviour gaps 19, D structure 13) with exact quotes are in `analysis/99-decisions.md`.

---

## 9. Dawn files proposed for removal (your approval required)

Nothing is deleted until you approve it. Each file is removed only after the templates that use it have been rewritten (10 §1.6).

| Kind | Files | Clear first |
|---|---|---|
| Sections (10) | `collage`, `collapsible-content`, `collection-list`, `featured-blog`, `featured-collection`, `featured-product`, `multirow`, `newsletter`, `page`, `slideshow` | `index.json` rewritten (featured-collection); keep `component-accordion.css` + `icon-accordion` (main-product) and `section-collection-list.css` (main-list-collections); slideshow only after `announcement-bar` stops loading `component-slideshow.css` |
| Assets | `collage.css`, `component-modal-video.css`, `section-featured-blog.css`, `section-featured-product.css`, `section-multicolumn.css`, `section-rich-text.css`, `video-section.css`, `customer.js`, `component-progress-bar.css` | The rewritten multicolumn, rich-text and video sections load their own family CSS |
| Snippet | `quick-order-product-row` (orphaned) | – |
| Locales | 41 stub locale files (the cause of ~35,006 Theme Check errors). 99 D9 recommends removing all 90 non-English files, since the store is US English | Shopify falls back to `en.default` |

**Not removed (kept or rewritten in place):** `image-banner`, `rich-text`, `image-with-text`, `video` and `multicolumn` are rewritten under the same handle (00). 99 D8 still lists them as removals; this plan follows 00. Also kept: every section whose ID Dawn JS hard-codes (`cart-drawer`, `cart-icon-bubble`, `cart-live-region-text`, `cart-notification-*`, `main-cart-*`, `predictive-search`, `pickup-availability`, `store-availability`, `bulk-quick-order-list`, `quick-order-list`), `email-signup-banner` (password page), and `gift_card.liquid`.
