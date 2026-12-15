# 00 · Section library and theme architecture (A-DIY on Dawn 16.2.0)

Planning document only. It was written from reports 01–10 and checked against the raw `*.dc.html` markup. The repo `/home/user/adiy_noibu_v2` (branch `restructure`) was **not modified**. Nothing in Dawn is deleted without the user's approval (see §7).

**How designs were merged.** A script compared the DOM tag sequence and CSS rule bodies of each candidate `data-sec` pair. Identical (1.00): `video_carousel_Fe9ewP` = State/DvP `video_carousel` (Size/Material has the same structure, other copy) · `deck_comparison_rfM8Xr` = `which_deck` · `feature_icons_bar_2` = `which_deck_icons` · `rich_text_PhdpyR` = `which_deck_intro` · `multicolumn_rWxgmR` = `tailored` · `real_life_gallery` = DvP `gallery` · State = City `elevation` / `how_it_works` · Size = RV `layers` · home reviews wall = RV `reviews`. The Size/Material `reviews` wall has a different DOM but the same visual values (#F4F4F4, H2 40/52, "4.8" 64px, 4 × 311 masonry, 1000px collapse), so it is one design. Same name but a different design (CSS ≤ 0.20): `faq`, `hero`, `kit`, `steps`, `compare`, `cta`. These are merged as **layout settings** of one section family, never copied once per page.

Legend: **NEW** = new file. **DAWN-A** = Dawn file rewritten in place under the same handle, so it does not need deleting. **DAWN-K** = Dawn logic kept and restyled with CSS and locales only. **H1?** = the section can render the page's single H1 through `heading_tag` (h1/h2/h3/p, default shown). Every other section caps its headings at h2. The header, mega menu, cart drawer and footer titles render as `<p>`/`<span>` with heading styles (01 §7.9). Abbreviations: PDP = the 6 product pages, DvP = DeckVsPatio, Consult. = Consultation, Size = 24 size pages, Material = 2 material pages.

---

## 1. Section library

### 1.1 Global chrome and Dawn mains

| # | File (`sections/…`) | Status | Purpose · blocks (key settings) | Used on | H1? | Data |
|---|---|---|---|---|---|---|
| 1 | `announcement-bar` | DAWN-A | Blocks `rating` (stars image, text, review count, link), `message` (richtext, no link), `chat` (label), `phone` (icon, online dot, display text). Settings: `style` normal #ecebeb / home #1e1e1e / landing #111810, hide labels on phone. Reused as the landing top bar | header-group (all pages); `theme.landing` group (HowTo, WhyCustomers) | – | settings + global Contact/Reviews |
| 2 | `header` | DAWN-A | Two `link_list` menus (left/right), logo width 90, sticky, scroll threshold 60, home transparent #292a29 → #194636, mobile extra menu (Track Your Order). Block `mega_card` ×2: image, title, mobile title, text, button label (desktop/mobile), link, 4 × (icon, label). Keeps `header-search`, `#cart-icon-bubble`, and the Dawn `header-drawer` (phone menu) | header-group | – | settings, menus |
| 3 | `footer` | DAWN-A | Newsletter (heading, text, Klaviyo form id, placeholder), social row and handle. Blocks `link_column` ×3 (heading + menu), `contact_column` (richtext using global email/phone, address). Legal richtext with year token, legal menu (gold links ⚠), payment icons from `enabled_payment_types` | footer-group | – | settings + global |
| 4 | `cart-drawer` (+ snippet `cart-drawer`) | DAWN-K | Top strip (text, tel), empty state (heading, text, 2 product cards, "Shop All" link), promo box (from Promotion globals; hidden when a reserve line is present), delivery line, total box, checkout label, Affirm line. Section ID stays (hard-coded in cart.js) | all | – | settings + globals; reserve month from line property |
| 5 | `main-cart-items` / `main-cart-footer` | DAWN-K | Restyle only. Keep `#main-cart-items` and `#main-cart-footer` with `data-id` | cart | h1 "Your cart" (fixed) | cart |
| 6 | `main-search` + `predictive-search` | DAWN-K | Restyle. Availability facet, sort, mixed product/article cards. No-results copy from locales | search | h1 fixed | search |
| 7 | `main-404` | DAWN-A | "404" eyebrow, H1, button → Deck Kits collection | 404 | h1 fixed | settings |
| 8 | `main-blog` | DAWN-A | Collage grid of 6 per page, pagination | blog | h1 fixed | blog |
| 9 | `main-article` | DAWN-A | Hero image (eager), H1, date, share, `article.content`, "Back to blog". The RTE typography is shared with main-page | article (17) | h1 = title | article |
| 10 | `main-page` | DAWN-A | `page.content`. Setting `title_style`: page (700) / policy (centred, 400, mb 40). Serves CompositeVsWood, BuildRight, Warranty, Deposit T&C, Accessibility, DataSharing. Shopify `/policies/*` are styled with CSS only | page, page.policy | h1 = title | page |
| 11 | `main-product` | DAWN-A | Setting `purchase_mode` standard/reserve/split. Blocks: `trust_badges`, `rating`, `eyebrow`, `title` (**H1**), `subtitle`, `price` (free-shipping badge from $4,000), `promo_code`, `financing`, `material_switch`, `variant_picker` (Standard/Compact series groups), `color_picker` ⚠, `reserve_form`, `payment_plans`, `delivery_estimate`, `buy_buttons`, `sale_timer`, `help_card`, `collapsible_tab` ×3, `sticky_bar`. Keeps Dawn product-info/product-form/media-gallery | product, product.reserve, product.split | title block = h1 | product + variant metafields, selling plans |
| 12 | `contact-form` | DAWN-A | Name, email, subject and message; email required; Dawn success and error copy | page.contact | – | form |
| 13 | `main-collection-banner` / `main-collection-product-grid` / `main-list-collections` | DAWN-K | Generic collections only. A-DIY collection templates do not render the grid | collection (default) | h1 fixed | collection |
| 14 | Plumbing: `cart-icon-bubble`, `cart-live-region-text`, `cart-notification-*`, `pickup-availability`, `store-availability`, `apps`, `custom-liquid`, `disclosures`, `related-products`, `main-password-*`, `email-signup-banner`, `bulk-quick-order-list`, `quick-order-list` | DAWN-K | Untouched. Their IDs are referenced by Dawn JS (10 §1.6) | – | – | – |

### 1.2 A-DIY content sections (one per design; variants are settings)

Every section in this table has the shared settings `padding_top/bottom` (desktop and phone), `surface` (§4 schemes) and `anchor_id`. Sections that list metaobjects also accept a section `metaobject_list` setting or a dynamic source, so they work with a page, collection or product metafield.

| # | File | Status | Merges these wireframe sections · blocks (key settings) | Pages / boards | H1? | Data |
|---|---|---|---|---|---|---|
| 15 | `cta-banner` | NEW | `consultant_cta_banner_qfpJDQ` (121 boards), Directory `cta`, State/City `cta`, Partners final CTA, landing "cta band" / "final cta". `style`: consultant (#1a1d1a/#232723 card) / brand (#194636) / ink (#20221d, H2 #c4a484) / landing. Blocks: `heading`, `text`, `button` ×2 (default link `#chat`), `card` ×3 (title, text), `phone_line` | consultant variant once in **footer-group** (so it also covers policies and blog); other variants per template | – | settings, `[state]`/`[city]` tokens, metafields |
| 16 | `image-banner` | DAWN-A | Home `image_banner`, `image_banner_HeJkDJ` (WhyADIY, Consult., ThankYou, About), DvP `hero`, City `hero` (card + gradient). `layout` full-bleed / rounded card. Settings: header overlap (−150px), overlay or gradient, height, desktop image, mobile image or slides. Blocks: `breadcrumb`, `pill`, `eyebrow`, `rating`, `heading`, `text`, `button` | Home, WhyADIY, Consult., ThankYou, About, DvP, City ×100 | **h1** | settings / page metafields `city_seo.*` |
| 17 | `hero-split` | NEW | State `hero`, RV `hero`, Financing `hero` (image card with price), Directory `hero`, Partners hero, landing hero. `media`: image / glance-card / none. Blocks: `breadcrumb`, `eyebrow`, `heading`, `text`, `buttons`, `search` (directory finder), `chips` (popular states), `trust_row`, `glance_row` (label/value), `price_card` (product ref) | State ×48, RV, Financing, Directory, Partners, HowTo, WhyCustomers | **h1** | settings / `state_seo.*` |
| 18 | `rich-text` | DAWN-A | `rich_text_PhdpyR` / `which_deck_intro`, `rich_text_C9Eb3B` (title), `rich_text_bJ8wL8`, `_QTiMjr`/`_J6iGry` (button band), Type `intro`/`detail`/`cta`, State `quote`, DvP `answer` (panel + chips). `container`: plain / card / dark-panel; width 780/900. Blocks: `heading` (tag select), `text`, `buttons`, `quote` (review ref or text + cite), `chip` (icon, label, value, style 1–3) | DeckKits, Contact, FAQ, Consult., WhyADIY, Type ×7, State, City, DvP | **h1** (DeckKits ⚠, Contact, FAQ, Type) | settings / `custom.type_*` |
| 19 | `icon-strip` | NEW | `feature_icons_bar_g8dW8t` (4 trust icons), `feature_icons_bar_2` / `which_deck_icons` (5 items), Type `proof` ticker, ByMaterial kit-promise band, landing trust strip. `layout`: row / marquee / row on desktop + marquee on phone; speed. Block `item`: icon, line 1, line 2 | Home, DeckKits, State, City, Type ×7, ByMaterial, HowTo | – | blocks |
| 20 | `logo-bar` | NEW | `logo_bar_YaqFDM`. Section quote; block `logo` (image, name, quote, link); autoplay 3000 ms; inactive opacity .35 | Home | – | blocks |
| 21 | `image-with-text` | DAWN-A | `image_with_text_WPrWpk` (video), `_LqDRXM` (finance band), `_2_LU9JJA` (mission + icons), `multirow_KDHCBy` (alternating rows), Size/Material `crosslink` (compact card), DvP `story`/`ground_level`/`foundation`, RV `story`/`steps`/`delivery`, State `diagrams`/`engineering`, landing splits. `layout`: split / card / compact-banner / rows; media image or video; side. Blocks: `row` (media + group), `eyebrow`, `heading`, `text`, `icon_item`, `inset_box`, `buttons`, `photo` ×4 | Home, PDP, Consult., About, WhyADIY, Material, Size, DvP, RV, State, landing | – | settings; crosslink reads `twin` / `deck_material` |
| 22 | `video` | DAWN-A | `video_6dQyqG`: centred heading, text, poster, click-to-play with sound | DeckKits, products ×6 | – | settings (`video` setting) |
| 23 | `video-carousel` | NEW | `video_carousel_Fe9ewP` and the `video_carousel` instances (k-pb). Heading, text, card 310×540 / 270×490, source = `customer_video` list or blocks, captions toggle | 35 boards (Home, PDP, Consult., WhyADIY, State, City, Material, Size, DvP, RV) | – | metaobject `customer_video` |
| 24 | `photo-gallery` | NEW | `real_life_gallery_cBDXVt`, DvP `gallery`, RV 7-image mosaic, landing image strip. `layout`: mosaic + load more (7 per group, first 2 groups) / static mosaic / strip; lightbox | Home, Consult., WhyADIY, DvP, RV, HowTo | – | blocks or `list.file` |
| 25 | `reviews-wall` | NEW | `verified_reviews_wall_new_A44Cdr` and the Size/Material `reviews` wall (same visual), plus the landing Trustpilot grid. `layout`: masonry (4/1 columns, collapsed at 1000px, fade) / grid (6 cards). Settings: summary on/off, button mode (link "See More" vs expand), card limit, filter (product, featured) | Home, PDP, Reviews (**h1**), Consult., WhyADIY, ByMaterial, Material, Size, RV, DvP, HowTo | **h2** (Reviews page h1) | `review` list + Reviews globals |
| 26 | `faq-tabs` | NEW | `tabbed_faq_accordion_wXDX99`: 7 tabs, one answer open at a time, all closed at load; optional heading | Home, products ×6, FAQ, Consult. | – | `faq_category` list |
| 27 | `faq-accordion` | NEW | `layout`: centred (State/City, first item open) / split (RV, DvP, Financing, Partners, landing; +/− or chevron) / aside (Size/Material, with an aside help card) / grouped (Directory: group nav with scroll-spy, search, help card). Blocks: `aside_card`, `button` | State, City, RV, DvP, Financing, Partners, Material, Size, Directory, landing | – | FAQ list (`state_seo.faq`, `deck_size_page.faqs`, `faq_category`) |
| 28 | `product-cards` | NEW | `comparison_cards_i9fVnQ` (+ DvP `deck_cards`), `deck_comparison_rfM8Xr` / `which_deck`, `material_selection_BdHRbe` (full/compact), ByMaterial split cards, RV `materials`. `card_style`: feature / detailed / selection / compact / overlay; scroll on phone. Blocks: `card` (product ref → title and `price_min` "From", badge, image, text, button) + `feature` (icon, title, text) attached to the card before it | Home, FAQ, ThankYou, DvP, DeckKits, State, City, About, WhyADIY, ByMaterial, RV | – | product refs + `custom.short_description` |
| 29 | `comparison-table` | NEW | `comparison_table_FdTdct` (column cards), `old_comparison_table_*`, State `comparison`, Financing `compare`, Partners tiers, ByMaterial compare table, DvP `compare` (photo headers + VS). `layout`: columns / table / visual; drag-scroll on phone. Blocks: `column` (logo/image, title, tag, highlight), `row` (icon, label, 4 cells), `takeaway`; tier price = variant × (1 − %) | PDP, WhyADIY, Consult., State, Financing, Partners, ByMaterial, DvP | – | blocks |
| 30 | `multicolumn` | DAWN-A | **Card grid.** Merges `multicolumn_y7P8hn`/`_cReQwD`, `multicolumn_rWxgmR`/`tailored`, `outdoor_moments_cbeyy9` (video cards), `contact_cards_pEMcBK`, `text_comparison_KknYdp` (✗/✓ lists), Type `kit`/`ways`/`buying`, State `three_ways`/`contractor`/`questions` (list rows), City `builders` (meters)/`included` (+ panel), Size `fits` (+ quote), Financing `ways` (chips), Partners tracks/promises, ByMaterial decision cards, DvP `reasons`, RV `best`, landing stories/two-paths. Settings: columns 1–6 desktop / 1–2 phone, `card_style` plain/white/tint/dark/image-top/numbered/list-row, scroll on phone. Blocks: `card` (media image/video/icon/number, eyebrow, heading, richtext, list, meter ×3, chip, button, tone override), `feature_panel`, `quote` | ~20 templates | – | blocks or `content_card` list; contact values from globals |
| 31 | `steps` | NEW | `steps_process_section_Ygi4pa`, Financing `steps`, State/City `how_it_works` (6 steps + video), Size/Material `timeline`, DvP `kit`, Partners how-it-works (2 lists), landing steps-5. `layout`: cards-row / image-list / timeline / two-lists; optional image or video. Block `step`: phase label, icon, title, text | WhyADIY, Financing, State, City, Material, Size, DvP, Partners, HowTo | – | blocks; per-size intro from the metaobject |
| 32 | `stat-band` | NEW | Size `numbers`, Directory `facts`, landing "By the numbers". Block `stat` (value, label; dynamic sources such as `area`, warranty) | Size ×24, Directory, HowTo, WhyCustomers | – | blocks + `deck_size_page` |
| 33 | `deck-layers` | NEW | Size/Material `layers`, RV `layers`: exploded image + numbered list + hotspots (x/y per block, SVG leader lines on desktop) | Material ×2, Size ×24, RV | – | blocks or `content_card` list |
| 34 | `kit-inclusions` | NEW | Material/Size `kit` (image, text, crate items, spec `<dl>`) and product `product_details_specs_ffcgeN` (specs + What's Included). `layout`: material / product | Material ×2, Size ×24, products ×6 | – | `content_card` lists (`custom.specs`, `custom.included`, `deck_size_page.specs`) |
| 35 | `size-grid` | NEW | BySize / Material `main` (cards with price, USPs, tabs, sort, empty text) and `sizes` (footprint tiles, series groups, "This page" tile, CTA box). `card_style`: card / tile. Blocks: `usp`, `tab` (all / material / series), `cta_box` | BySize (**h1**), Material ×2 (**h1**), Size ×24 (tiles) | **h1** | `deck_size_page` list → variant price |
| 36 | `size-hero` | NEW | Size `hero` (#buy): gallery, H1, price/compare from the variant, promo line, financing, payment options (5), colour ⚠, add to cart, "Show more sizes". Uses the same snippets as main-product | Size ×24 | **h1** | `collection.metafields.custom.deck_size` → variant |
| 37 | `before-after` | NEW | DvP `long_view`: 2 panels × 4 tiles, bottom banner, sources | DvP | – | blocks |
| 38 | `location-directory` | NEW | Directory `states`: region tabs with counts, "only states with city guides" toggle, 50 tiles (AK/HI "Kit delivery not available"), city panel ⚠ (not drawn), JSON search index | Directory | – | `city_seo_state` list |
| 39 | `location-cities` | NEW | State `cities` (5 columns, load more after 10) and City `service_area` (sibling cities, centred). `mode`: state / siblings | State ×48, City ×100 | – | `state_seo.cities` → `state_seo_city` |
| 40 | `location-permits` | NEW | State `permits` and City `permits`. Blocks: `intro`, `note`, `figure`, `question_list` (2 columns), `local_callout`, `quick_check` (decision tree), `jurisdictions`, `permit_steps` | State ×48, City ×100 | – | `state_seo.*` / `city_seo.*` |
| 41 | `location-climate` | NEW | City `climate`: image + 4 cards, 4-stat bar (stat snippet), best-time card with a 4-step timeline (step snippet) and a Reserve button | City ×100 | – | `city_seo.climate_*`, `seasons` |
| 42 | `deck-elevation` | NEW | State/City `elevation` (identical): 2 photos + "UP TO APPROX. 40 inches" badge, green and #f6f4f2 cards, foundations list | State, City | – | settings (static) |
| 43 | `consultation-form` | NEW | `custom_contact_section_BLBbkP`: contact rows (chat, email, tel) + Klaviyo form id (VFGEp4 live) → redirects to thank-you | Consult. | – | settings + globals |
| 44 | `order-hub` | NEW | Tracking: search / found / progress views, resource cards, efwtrack redirect | page.tracking | **h1** | live worker endpoint (⚠ privacy, 05 §6.6) |

**Totals: 44 rows.** 30 A-DIY content sections (25 new, 5 Dawn files rewritten in place: image-banner, rich-text, image-with-text, video, multicolumn) and 13 Dawn main/global sections adapted or restyled. Row 14 groups the Dawn plumbing that stays untouched. **Not built:** OldProduct, SizeAll, the Style*/Spec* boards and the stray WhyADIY editing note.

### 1.3 Templates (section order follows each report)
The templates are index, product (+ `.reserve`, `.split`), collection.deck-kits, page.by-size, page.by-material, and collection.deck-material and collection.deck-size (both keep the live collection templates and URLs). Then page.state-seo, page.city-seo, page.deck-builders, page.deck-type (×7), page.landing-* (`layout/theme.landing`, no header or footer ⚠), the company pages (06 §15 with names mapped: image-hero→image-banner, data-table→comparison-table, payment-options/partner-tracks→multicolumn, partner-hero→hero-split, partner-steps→steps), page.policy, page.tracking, cart, search, 404, blog and article.

---

## 2. Snippets (shared; one file each)

| Snippet | Used by | Notes |
|---|---|---|
| `button` | all | Variants `primary` (#194636 → hover #000 + glow, −2px), `secondary` (#EFF9F5), `light` (hero), `card` (#1b4d3e ⚠), `loadmore`, `seemore` (#1e4d3b ⚠), `textlink`, `atc`, `outline`, `pill`. Pressed: scale(.98) brightness(.88). `#chat` links get `data-chat` |
| `icon` | all | Inline SVG switch: chevron, hamburger, close, chat, phone, lock, bin, truck, play, pause, mute, arrow, check, x, plus, minus, share, search, star |
| `section-heading` | most | Eyebrow + heading (`heading_tag`) + intro. Enforces the h1 setting |
| `section-style` | all | Outputs padding and surface CSS variables from the shared settings |
| `responsive-image` | all | `image_tag` with widths/sizes. `eager` sets `fetchpriority=high` (heroes). Alt comes from the file; the placeholder is grey #f4f4f4 |
| `stars` | reviews, announcement, rating block | Half-fill gradient; aria label "4.8 out of 5" |
| `review-card` / `review-summary` | reviews-wall, rich-text quote | Text / photo / video / screenshot cards; read-more clamp of 4 lines; the summary reads the Reviews globals |
| `video-card` | video-carousel, multicolumn, reviews-wall | Poster, play/pause, mute, progress |
| `faq-item` | faq-tabs, faq-accordion | `<details>`; question tag setting; outputs data for `json-ld-faq` |
| `kit-card` | product-cards, cart-drawer empty state, header mega card (`mega-card` variant) | |
| `size-card` | size-grid (card / tile modes) | Footprint SVG from width × length |
| `card` / `stat` / `step` | multicolumn, stat-band, steps, location-climate | |
| `deck-price` | main-product, size-hero, size-grid, product-cards | Price, compare-at, sale price = price − `custom.discount_value` (hidden when blank), "Save $X", monthly = price ÷ financing months |
| `price` | Dawn kept | Cart, search, predictive search |
| `promo-line` | main-product, size-hero | Code + copy button ("Copied!" for 1.8 s) |
| `payment-options` | main-product, size-hero | Affirm / Klarna / Shop Pay (+ plan and reserve on size pages); collapsed at load |
| `reserve-form` / `payment-plans` | main-product (reserve/split), size-hero | Line properties `Estimated Delivery Month`, `Price`, `_Order Type`=Deposit; `selling_plan` radios |
| `delivery-estimate` | cart-drawer, main-product, size-hero | Outputs `data-min=10 data-max=14`; JS computes the business-day range |
| `help-card` | main-product, faq-accordion aside/grouped, size-grid CTA | Phone and chat from globals |
| `breadcrumbs` | State, City, Directory (+ optional Blog/Article/Policy ⚠ to ask) | Visible trail; the same list feeds `json-ld-breadcrumbs` |
| `token-replace` | location sections, cta-banner | `[state] [abbr] [city] [city_state] [wood_from] [composite_from]`. Keep the live tokens |
| `social-icons` / `payment-icons` / `newsletter-form` | footer | `social-icons` is adapted from Dawn; the newsletter form is a Klaviyo embed |
| `json-ld-organization`, `json-ld-website`, `json-ld-breadcrumbs`, `json-ld-product`, `json-ld-faq`, `json-ld-video`, `json-ld-article`, `json-ld-itemlist` | layout + sections | See §6. One emitter per type, so nothing is duplicated |
| Dawn kept as-is | – | `buy-buttons`, `product-media-gallery`, `product-variant-picker`, `cart-drawer`, `cart-notification`, `facets`, `pagination`, `article-card`, `card-product`, `share-button`, `loading-spinner`, `meta-tags`, `header-drawer`, `header-search`, `icon-accordion` |

**Count:** 29 new or adapted snippets (counting each json-ld file separately), plus the Dawn snippets kept as-is.

---

## 3. Metaobjects and metafields

**Reuse rule (09):** keep every live definition that already holds data. Extend it with new fields rather than replacing it. URLs stay as they are live: size and material pages stay **collections**, and state and city pages stay **pages**. Because of that, **no type needs the `onlineStore` capability** (it would move URLs to `/pages/<type>/<handle>` and need 148+ redirects). `renderable` is not needed either: SEO comes from the collection and page fields. Field types for existing definitions must be read in Admin before building; the repo only shows their keys.

### 3.1 Metaobject types

| Type handle | Status | Fields (name: type) | Read by |
|---|---|---|---|
| `deck_size_page` | **REUSE + extend** (via `collection.metafields.custom.deck_size`) | Existing: name, width, length, material, collection, page, product, variants, twin, hero_image(+alt), hero_lede, kit_image(+alt), xl_image, xl_link, specs, use_cases, faqs, seo_meta, quote_text/name/cite/source. **Add:** `area_sqft` number_integer (or read variant `custom.sqfootage`), `build_label` single_line, `build_stat` + `build_stat_label` single_line, `card_image` file, `eyebrow`/`h1` single_line, `layers_intro`, `timeline_intro`, `fit_heading`, `fit_intro` multi_line, `quote_review` metaobject_reference→review. Series comes from variant `smart.size_series`; promo from `custom.discount_value` | size-hero, size-grid, stat-band, multicolumn (fits), kit-inclusions, deck-layers, steps, faq-accordion, image-with-text (crosslink via `twin`), json-ld-product |
| `deck_material` | NEW (2 entries; `collection.metafields.custom.deck_material`) | name, h1, eyebrow, intro: text · product: product_reference · card_image: file · crosslink_eyebrow/heading/text/button: text · crate_items, spec_rows, layers, timeline: list.metaobject_reference→content_card · faqs: list→FAQ item · sizes: list→deck_size_page (ordered) | size-grid, image-with-text, kit-inclusions, deck-layers, steps, faq-accordion |
| `city_seo_state` | **REUSE + extend** (also replaces the states hard-coded in the live directory Liquid) | Existing: name, cities. **Add:** abbreviation, region (choice NE/MW/S/W), page: page_reference, delivery_available: boolean, directory_teaser, popular: boolean, city_permit_footnote: multi_line, state_code_card→content_card | location-directory, hero-split chips, location-cities, location-permits (city), json-ld-breadcrumbs |
| `state_seo_city` | **REUSE** | name, link, image, image_alt (+ add `state`→city_seo_state if needed for siblings) | location-cities (both modes) |
| `state_seo_faq` | **REUSE as the single site-wide FAQ item** (display name changes to "FAQ item"; the handle stays) | question, answer (keep the live type; render rich text or `newline_to_br`), **add** `category` single_line (optional) | faq-tabs, faq-accordion, json-ld-faq |
| `faq_category` | NEW | title, anchor: single_line · items: list.metaobject_reference→state_seo_faq | faq-tabs (7 tabs), faq-accordion grouped (Directory, 5 groups) |
| `review` | NEW (no reviews app live; replaces the manual blocks) | author, title: single_line · source: choice Trustpilot/Google/Facebook · rating: rating(1–5) · body: multi_line · photos: list.file · video, poster: file · product: product_reference · size_label: single_line · type: choice text/photo/video/screenshot · featured: boolean · date: date (real only) | reviews-wall, rich-text quote, size-hero/multicolumn fits quote |
| `customer_video` | NEW (migrates the live `video_card` block data) | video: file · poster: file · title, caption: single_line/multi_line · upload_date: date (needed for VideoObject) | video-carousel, multicolumn video cards, json-ld-video |
| `content_card` | NEW (generic; replaces the proposed spec_row/kit_item/fit_idea/layer/info_card/stat/feature_icon types) | eyebrow, title, value: single_line · text: multi_line · image, icon: file · link: url · x, y: number_decimal (hotspots) | kit-inclusions, deck-layers, multicolumn, stat-band, location-permits/climate, steps |

**Count:** 9 metaobject types. 4 are reused (2 of them extended) and 5 are new. No Partners-tier, financing-option or press metaobjects are created: those stay as section blocks.

### 3.2 Metafields

| Owner | Key (type) | Status | Read by |
|---|---|---|---|
| Variant | `custom.deck_price`, `custom.discount_value` (money/number as live) | **REUSE.** deck_price = full deck price on deposit variants; discount_value drives "Save $X", the WINTER price and hiding the promo line | deck-price, promo-line, cart-drawer, reserve-form |
| Variant | `custom.variant_image`, `smart.images`, `smart.size_series`, `custom.sqfootage`, `custom.seo_variant_id` | REUSE | variant_picker (series groups, size thumbnail), size-card, json-ld-product |
| Product | `custom.product_title`, `custom.product_sub_title`, `custom.short_description`, `smart.short_name`, `custom.promo_code`, `custom.image_gallery_top_badges`, `custom.product_gallery_images`, `custom.accessory_products` | REUSE | main-product blocks, product-cards, cart-drawer, mega card |
| Product | `reviews.rating`, `reviews.rating_count` | REUSE | rating block, json-ld-product (AggregateRating only when real) |
| Product | `custom.material_sibling` (product_reference), `custom.product_details` (rich_text), `custom.specs` / `custom.included` (list→content_card), `custom.feature_list` (list→content_card) | NEW | material_switch, collapsible_tab, kit-inclusions, product-cards |
| Collection | `custom.deck_size` (→deck_size_page) REUSE · `custom.deck_material` (→deck_material) NEW | | size/material templates |
| Page | `state_seo.*`, `city_seo.*` | **REUSE namespaces.** Live city keys include hero_heading/intro/image, builders_*, option_1–3_*, climate_*, season*, permits_*, jurisdictions*, service_*, process_*, questions_*, review_*, cta_*; state keys cities, faq, questions_items, region_name. Add only the missing keys from 05 §4.3–4.4 (contractor notes, permit body, local callout, etc.), in the same namespace | location sections, image-banner/hero-split, cta-banner tokens |
| Page | `custom.type_h1`, `custom.type_intro`, `custom.type_detail_heading`, `custom.type_detail_body` (rich_text) | NEW | rich-text (deck-type template) |
| Page | `custom.faqs` (list→state_seo_faq) | NEW | faq-accordion on RV, DvP, Financing, Partners, landing pages |
| Shop | `payment_plans.pay_in_full` {type, value} | REUSE (written by the adiy-payment-plans app) | payment-plans |

---

## 4. Global settings and tokens

### 4.1 `config/settings_schema.json` groups (rewrite of Dawn's; 10 §2)

| Group | Settings (defaults from the wireframe and the live store) |
|---|---|
| theme_info | A-DIY name, version and author |
| Logo | `logo`, `logo_width` 90, `logo_footer` (166×41 on black), `favicon` |
| Colours | Keep a **small** `color_schemes` group (Dawn option B-lite) mapped onto the tokens: `light` (#f7f9fa), `white`, `sand` ⚠ (#f5f3ee), `brand` (#194636), `ink` ⚠ (#1a1d1a / #20221d). Remove every other Dawn colour, button, card and shadow setting, and their vars in theme.liquid at the same time |
| Typography | `type_body_font` / `type_header_font` font_picker, default **Outfit** (`outfit_n4`; if it is missing from the Shopify library, self-host woff2 weights 300–700). Base 18px / 32.4px, letter-spacing .6px |
| Layout | `page_width` 1400 (live), section reveal toggle (`animations_reveal_on_scroll`, reusing Dawn's) |
| Contact | `phone_display` "+1 (786) 358-2872", `phone_tel` +17863582872, `email` support@a-diy.com, `partners_email`, `address` "53 Knightsbridge Rd Suite 204, Piscataway, NJ 08854", `hours`, `tracking_phone` (551) 220-9220 |
| Social | facebook.com/ADIY.outdoors, instagram/tiktok/youtube `@decks`, `social_handle` "@decks" (trim Dawn's other 5 networks) |
| Chat | `chat_provider` Gorgias, `chat_selector` `#chat`, floating pill label "Chat with us" (or use the app's own pill) |
| Promotion | `promo_code` WINTER, `promo_amount` 500 (fallback when a variant metafield is blank), `promo_badge` "Save $500", `sale_end` 2026-12-20 23:59 America/New_York, `free_shipping_threshold` 4000, `free_shipping_text` |
| Delivery | `delivery_min_days` 10, `delivery_max_days` 14 (business days, weekends skipped), labels |
| Financing | `financing_months` 24, APR text, footnote, logos for Affirm, Klarna and Shop Pay |
| Reserve | `reserve_deposit` 250, `reserve_months_ahead` 12 (≥30 days out, as live), `reserve_terms_page`, `reserve_products` (product_list; replaces the live hard-coded handles `250-a-diy-composite-deck-kit` and `250-pressure-treated-kiln-dried-wood-deck-kit`), error text |
| Split payments | default plan (Pay in 4), ETA text per plan. The pay-in-full saving comes from `shop.metafields.payment_plans.pay_in_full` |
| Reviews | `rating_value` 4.8, `rating_count` 1,865, distribution 91/9/0/0/0, reviews page link. **Marked "verify": the weighted mean of that distribution is 4.91 (06 §0.8)** |
| Partners / Tracking | partner portal apply and login URLs; tracking endpoint `adiy-order-tracker.a-diy.workers.dev/track`, fulfilled-order base `efwtrack.com/track/` |
| Kept from Dawn | Search behaviour (3), Currency format, Cart (`cart_type` drawer, show note), Customer accounts menu |

The announcement copy stays in the `announcement-bar` section, not in global settings. Its sale text should repeat the values in Promotion.

### 4.2 Token file: `assets/adiy-tokens.css` (one file; theme.liquid prints only the settings-driven variables)

| Token group | Values (source) |
|---|---|
| Brand colours | `--c-brand` #194636 · `--c-brand-soft` #EFF9F5 · `--c-brand-edge` #2b4f42 (2px header border, glow) · `--c-brand-hover` #123327 / #123426 · `--c-bg` #f7f9fa · `--c-bg-wf` #f8fafc · `--c-text` #121212 · `--c-body` rgba(18,18,18,.75) · `--c-white` #fff · `--c-black` #000 (footer, button hover) (01 §1.1) |
| Greys | #1a1a1a #222 #333 #444 #555 #6f6f6f #737373 #a0a0a0; fills #f4f4f4 #f5f5f5 #ecebeb (announcement) #ececec (bar track); lines #e0e0e0 #eaeaea #e4e6e6 #dcdfde #262626 |
| Captured extras ⚠ (pending the palette decision; keep as separate tokens so they can be remapped in one place) | #1b4d3e, #1e4d3b / #143528, #3a6958, #426b58, #12352a, #20221d, #1a1d1a / #232723 / #2e332e (CTA), #f5f3ee / #f6f4f2 / #faf9f6 / #ece8e4 (sand), #edf3f0 (mint), #c4a484 (tan), #4f453f / #968068 (warm text), #b3923b (legal), cart beige family #f5f3ee #f2eee9 #eeeae4 #f7f5f3 #f0ece8 #d2c4bc #4a3e3d, Trustpilot bars #00b67a #73cf11 #ffce00 #ff8622 #ff5023, errors #b3261e #9c231b #fdecea, focus ring #7fb39f, landing #396958 / #4177ad / #1c2620 / #111810 |
| Type | Outfit 300–700. Live scale: H1 56/72.8 700 (hero 56, State 56/64.4 500, Directory 68) → phone 34/44.2. H2 40/52 600 → 28/36.4. H3 28/36.4 or 23/1.3 (wf). H4 17/1.35 600. Body 18/32.4 ls .6px. Small 14 / 12.5 (`.xs`). Eyebrow 13 600 ls .06em #59635f (wf) / 12–14 uppercase ls 1.2–1.96 (live). wf h1 52/1.15, h2 38/1.2 are **not** used for live pages |
| Spacing scale | 4 · 8 · 12 · 16 · 20 · 24 · 28 · 32 · 40 · 48 · 56 · 64 · 72 · 96 · 112 (`--sp-1…15`). Stacks: `.st8` 8, `.st` 16, `.st32` 32. Grid gap 20 (phone 10) |
| Section padding | `--pad-s` 36/27 (live standard) · `--pad-wf` 46/40 · `--pad-m` 72/56 (location) · `--pad-l` 112/72 (size/material bands) · `--pad-xl` 120/56 (DvP). Exposed as a select, not free ranges |
| Containers | `--page` 1400 (inner padding 50, phone 15/20) → 1300 content · `--wide` 1360 (State/City, wf `.w`) · `--text` 780 · `--narrow` 900 (wf `.n`) · header frame 1440 with 30px margins; spacer 119 (phone 116) |
| Radius | `--r-xs` 4 · `--r-sm` 6 · `--r-md` 8 (buttons, bars) · `--r-card` 10 · `--r-lg` 12 (mega menu, CTA card) · `--r-xl` 16 · `--r-review` 18 · `--r-2xl` 24 · `--r-hero` 32 · `--r-pill` 999 |
| Shadows | mega `0 20px 40px -10px rgba(0,0,0,.15), 0 10px 20px -5px rgba(0,0,0,.04)` · glow `0 0 10px #2b4f42, 0 0 2px #000, 0 0 30px rgba(43,79,66,.6)` · see-more `0 4px 12px rgba(0,0,0,.15)` · chat `0 2px 10px rgba(0,0,0,.2)` · card hover `0 2px 10px rgba(25,70,54,.12)` · review `2px 2px 12px rgba(0,0,0,.05)` · warm `0 30px 30px rgba(61,43,31,.08)` · search `0 8px 24px rgba(26,38,31,.08)` |
| Motion | base `.3s ease` · drawer `.35s cubic-bezier(.16,1,.3,1)` · mega `.25s` (close delay 160ms) · reveal `600ms cubic-bezier(0,0,.3,1)`, translateY 20px, once, respects reduced motion · pressed `scale(.98) brightness(.88)` |
| Breakpoint | One breakpoint: `max-width:749px` (Dawn 750) |

---

## 5. JS modules (one file each; Dawn modules reused where they already do the job)

| Module | Kind | Serves |
|---|---|---|
| `global.js` (Dawn: HeaderDrawer/MenuDrawer, details, quantity input, SectionId helpers) | KEEP | phone menu drawer (restyled; the hamburger icon swaps to X), accordions inside `<details>` |
| `animations.js` (Dawn reveal) | KEEP, retuned | section fade-in-and-rise |
| `cart.js`, `cart-drawer.js`, `cart-notification.js`, `product-form.js`, `product-info.js`, `media-gallery.js`, `predictive-search.js`, `facets.js`, `main-search.js` | KEEP | cart drawer states (busy spinner, error, empty), variant changes (size/material via URL), search |
| `adiy-sticky-header.js` | NEW (replaces Dawn's `sticky-header` element in the new header markup) | Past 60px: hide the announcement and move up by 20 − its height; home bar → green; closes the mega menu |
| `adiy-mega-menu.js` | NEW | Hover-intent open, close after 160ms, keyboard, chevron |
| `adiy-accordion.js` | NEW | One-open-at-a-time, height animation, first-open option (faq-tabs, faq-accordion, product tabs, series groups) |
| `adiy-tabs.js` | NEW | ARIA tabs with fade (FAQ tabs, size-grid filters, directory regions) |
| `adiy-carousel.js` | NEW | Scroll-snap slider with arrows, swipe, optional autoplay (video-carousel, image-banner phone slides, product-cards phone scroll, logo-bar rotator, gallery lightbox) |
| `adiy-video-card.js` | NEW | Play/pause, mute, progress, autoplay in view, hover-play (review cards) |
| `adiy-gallery.js` | NEW | Load more / show less groups, lightbox with counter |
| `adiy-reviews-wall.js` | NEW | Masonry placement, read-more clamp, expand mode |
| `adiy-chat.js` | NEW | Every `[href="#chat"]` / `data-chat` opens Gorgias |
| `delivery-estimate.js` | NEW | Business-day range (10–14), used by the cart drawer, PDP and size-hero |
| `adiy-purchase.js` | NEW | Reserve month picker and validation, split-plan price/ETA calculation, promo copy chip, sale countdown (to `sale_end`), sticky ATC bar. Used by main-product and size-hero |
| `size-grid.js` | NEW | Tab filter + count, sort (5 options), empty state |
| `location-directory.js` | NEW | Region tabs (via adiy-tabs), guides-only toggle, state/city search over a JSON index rendered from `city_seo_state` |
| `faq-filter.js` | NEW | Grouped FAQ search with an empty message, scroll-spy group nav |
| `order-hub.js` | NEW | Order lookup against the live worker; "Searching..." lock; errors; working-day progress (22/45/62 → 71/85/95/100%); fulfilled-order redirect |
| CSS only | – | marquee (icon-strip), hover glow, drawer transitions |

**Count:** 15 new JS files plus the kept Dawn modules. The CSS files are `adiy-tokens.css` plus one CSS file per section family, each loaded by its section.

---

## 6. JSON-LD plan (one emitter per type; the global ones live in `theme.liquid`)

| Template | Types | Source / rule |
|---|---|---|
| All (layout) | Organization (logo, sameAs socials, contactPoint phone/email, address) + WebSite (SearchAction) | globals. **The live theme also emits these through TinySEO, so turn off TinySEO JSON-LD (ask)** |
| product / .reserve / .split | Product + Offer per variant (variant.price, availability, url; `priceValidUntil` only when a sale is shown) + BreadcrumbList + FAQPage (from the faq-tabs list) + VideoObject (when the video has an upload date) | AggregateRating **only** from `reviews.rating`/`rating_count`, never from the typed 4.8/1,865 or third-party cards. On reserve products the Offer describes the deck (`custom.deck_price`), not the $250 deposit (ask) |
| collection.deck-size (×24) | Product (from the `deck_size_page` variant) + Offer + BreadcrumbList + FAQPage | metaobject |
| collection.deck-material, page.by-size | ItemList of the size pages + BreadcrumbList (+ FAQPage on material) | metaobject lists |
| collection.deck-kits / page.by-material | CollectionPage + ItemList (2 products) | products |
| index | (globals) + VideoObject list (carousel) | `customer_video` |
| page.state-seo / page.city-seo | WebPage + BreadcrumbList (Home › Deck Builders Near Me › State [› City]) + FAQPage | page metafields; one FAQPage per page |
| page.deck-builders | BreadcrumbList + FAQPage (17 Q&As) + ItemList (states) | `city_seo_state` |
| RV, DvP, Financing, Partners, FAQ page | FAQPage (+ BreadcrumbList) | FAQ lists. **None on HowTo/WhyCustomers** until answers exist |
| article | BlogPosting (headline, image, datePublished, author = Organization) + BreadcrumbList | article |
| blog | Blog + BreadcrumbList | blog |
| page.contact | ContactPage (+ Organization contactPoint) | globals |
| page.reviews | none (third-party reviews do not qualify as self-served reviews) | – |
| policies, page.policy, cart, search, 404, tracking | none, or BreadcrumbList only on policies if visible breadcrumbs are approved | – |

---

## 7. Dawn files: keep / adapt / remove candidates (from 10; **no deletion without explicit approval**)

| Action | Files |
|---|---|
| **KEEP (logic untouched; restyle)** | All DAWN-K rows of §1.1, core JS (§5), the "Dawn kept" snippets (§2), `gift_card.liquid`, `en.default*.json` |
| **ADAPT (rewrite in place, same handle)** | All DAWN-A rows of §1.1/§1.2 (incl. image-banner, rich-text, image-with-text, video, multicolumn → sections 16/18/21/22/30), `layout/theme.liquid` (token vars, JSON-LD, chat), `settings_schema.json` (§4.1), Dawn templates index/product/collection/page/page.contact/404/blog/article |
| **REMOVE candidates (ask first; dependency to clear first)** | collage, collapsible-content (keep `component-accordion.css` + `icon-accordion`), collection-list (keep `section-collection-list.css`), featured-blog, featured-collection (rewrite index.json first), featured-product, multirow (absorbed by image-with-text), newsletter, page, slideshow (after announcement-bar drops `component-slideshow.css`); assets `collage.css`, `component-modal-video.css`, `section-featured-*.css`, `section-multicolumn.css`, `section-rich-text.css`, `video-section.css`, `customer.js`, `component-progress-bar.css`; snippet `quick-order-product-row` (orphaned); 41 stub locale files (35,006 theme-check errors) |
| **NEW files** | 25 sections (§1.2 NEW rows), ~22 snippets, 15 JS, `adiy-tokens.css` + per-family CSS, `layout/theme.landing.liquid`, templates listed in §1.3 |

**Build order (to avoid breakage):**
1. Tokens, settings_schema and theme.liquid vars, together.
2. Header and footer groups, the chat module and the cart drawer.
3. Snippets.
4. Shared sections (cta-banner, reviews-wall, video-carousel, faq-*, multicolumn, image-with-text).
5. Templates.
6. Only then propose the REMOVE list for approval.

**Open decisions carried from the reports:** the composite colour (Forest Wood vs Amazon Grey/Gray), "pre-cut" in reviews and Partners copy, footing wording, the off-palette tokens, the DeckKits H1, breadcrumbs on blog and policy pages, policies as pages vs `/policies/*`, the tracking privacy and backend, the directory city panel design, landing pages without header and footer, the Partners type sizes, and the reviews numbers.
