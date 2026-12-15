# 22 · Content pages: guides, deck types, blog, articles, policies (page-by-page build plan)

Planning only; Dawn base `/home/user/adiy_noibu_v2` is untouched. Sources: `07-guides.md`, `08-blog-policies.md`, `01-global.md`, `*.dc.html` (data-sec values re-checked with grep), Dawn `templates/blog.json`, `article.json`, `sections/main-article.liquid`, `main-blog.liquid`.

**Section names are provisional.** `00-section-library.md` did not exist when this file was written, so names below are descriptive kebab-case. Rename them to match the library once it lands. Dawn sections that are reused keep their Dawn names (`rich-text`, `multicolumn`, `image-banner`, `main-page`, `main-blog`, `main-article`).

**Conventions**
- `CCB` = `consultant-cta-banner` (wireframe `consultant_cta_banner_qfpJDQ`, 121 boards). It is a **footer-group** section (first in `footer-group.json`), so it appears on every template below, including Shopify `/policies/*`. It is not repeated per template. Rows that list it say "group".
- `BC` = `breadcrumbs` section in the **header-group**, auto-rendered by `request.page_type` (`blog`, `article`, `page` with suffix `policy`, `policy`). The wireframe draws **no breadcrumbs anywhere**, but the brief requires them on blog and policy pages. Its default is open (Q-1). BreadcrumbList JSON-LD is output by the same snippet whether or not the visual is shown.
- Heading levels: exactly one H1 per page (verified on every board). The CCB heading is H2.
- URLs are **proposed handles**. a-diy.com could not be reached from here, so keep the live handles where they exist so the URLs don't change.
- Data sources: `S` = section/block settings, `MF` = metafield, `MO` = metaobject, `P` = product object, `B` = native blog/article/page/policy object.
- Desktop = 1440 board, mobile = 390 `M…` board (`_2/_3` scroll-crops ignored).

---

## A. Guides and deck types (13 pages, 6 JSON templates + 1 layout)

### A1. Deck-type pages ×7 — /pages/{handle} — templates/page.deck-type.json

One template is used by all 7 pages. Only 5 strings change per page (H1, 2 intro ¶, detail H2, detail ¶). All other sections are byte-identical (07 §1.1).

| Page (board / phone) | Proposed URL |
|---|---|
| TypeMobile / MTypeMobile | /pages/deck-kits-for-mobile-homes |
| TypeBackyard / MTypeBackyard | /pages/backyard-decks |
| TypeDIY / MTypeDIY | /pages/diy-deck-kits |
| TypePatio / MTypePatio | /pages/portable-patio-deck-kits |
| TypePrefab / MTypePrefab | /pages/prefabricated-deck-kits |
| TypePlatform / MTypePlatform | /pages/outdoor-platform-decks |
| Floating / MFloating | /pages/floating-deck-kits |

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `rich-text` (intro) | heading ×1, text ×1 | H1 | heading = `page.metafields.custom.type_h1` (fallback `page.title`); text = `custom.type_intro` (rich_text) via dynamic source | H1 56/72.8 → 34/44.2; text column 780 → 280; padding 64/36 → 48/27; mobile card border (width missing in dump; assume 1px) | Type*.dc.html `intro` |
| 2 | `marquee-ticker` | item ×6 (rendered twice) | none (spans) | S | 14px, gap 50 → 13px, gap 28 | `proof` |
| 3 | `multicolumn` (restyled, "kit") | column ×3 (H3 + rich text) | H2 + H3 | S (template-level, shared) | 3 across, gap 8 → stacked, gap 4; H2 40 → 28; H3 28 → 22 | `kit` |
| 4 | `rich-text` (detail) | heading ×1, text ×1 | H2 | `custom.type_detail_heading`, `custom.type_detail_body` | H2 40 → 28; column 780 → 280 | `detail` |
| 5 | `multicolumn` ("ways") | column ×3 | H2 + H3 | S | as #3 | `ways` |
| 6 | `multicolumn` ("buying") | column ×3 | H2 + H3 | S | as #3 | `buying` |
| 7 | `rich-text` (cta) | heading ×1, text ×1, buttons ×0 (optional, empty) | H2 | S | padding 44/64 → 33/48 | `cta` |
| 8 | CCB | — | H2 | group | column card on mobile | `consultant_cta_banner_qfpJDQ` |

- **H1 source:** the `custom.type_h1` metafield, falling back to `page.title`. The SEO title is the native page SEO field.
- **MF/MO:** page metafields `custom.type_h1` (single_line_text), `custom.type_intro` (rich_text), `custom.type_detail_heading`, `custom.type_detail_body` (rich_text). An alternative is one `deck_type` MO referenced by `page.metafields.custom.deck_type`.
- **Breadcrumbs:** none in the wireframe. If BC is enabled: Home › Deck kits › {H1}.
- **JSON-LD:** BreadcrumbList and WebPage. No FAQ.
- **Interactions:** CSS marquee (pause on `prefers-reduced-motion` and hover); CCB button hover glow; CCB "Talk to an Expert" opens chat (`#chat`). The kit H3 rotate and ticker underline hover rules are capture artefacts, so ignore them.
- **Open questions:** the cta copy promises "book a consultation / browse the kits" but has no buttons (keep empty or add 2?); the phone card border width; whether "Floating" belongs in the same nav group as the six Type pages.

### A2. Deck vs patio — /pages/deck-vs-patio — templates/page.deck-vs-patio.json

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `image-banner` (hero, restyled) | heading, text, button(s) | H1 (heading-tag select, default H1 here) | S, image_picker | padding ~200 → 80; image 390×668 portrait crop (mobile image_picker); H1 → 42/42.84 | DeckVsPatio `hero` |
| 2 | `split-image-text` (story) | eyebrow, heading, text | H2 | S | 2 col → 1 col 350, H2 30/34.5 | `story` |
| 3 | `verdict-box` | chip ×3 (icon, label, value) | H2 | S | H2 30/33.6; chips stack | `answer` |
| 4 | `comparison-table-visual` | column-header ×2 (image, tag, title, sub), row ×10 (icon, label, deck, patio), takeaway ×1 (2 buttons) | H2 | S (optional `comparison_row` MO) | 3 cols → 2 cols 175/175; the row label becomes a full-width band; the "What matters" caption is **dropped on mobile** | `compare` |
| 5 | `video-carousel` (shared) | video ×16 | H2 | S (`video` setting + poster) | cards 310×540; swipe on mobile | `video_carousel` (= home `video_carousel_Fe9ewP`) |
| 6 | `numbered-image-cards` | card ×6 (image, number, H3, text) | H2 + H3 | S | 3 col → 1 col, images 350×220 | `reasons` |
| 7 | `before-after-panels` | panel ×2 (4 tiles each), banner ×1, sources text | H2 + H3 | S | panels stack, tiles 1 col | `long_view` |
| 8 | `feature-split-dark` | inset box ×1 (H3 + text), button | H2 + H3 | S | 50/50 → stacked, image 390×300 | `ground_level` |
| 9 | `image-diagram` | — | H2 | S (image alt holds the diagram text) | image 1360 → 350; whole image links to DeckKits | `foundation` |
| 10 | `numbered-steps-image` | step ×3 (H3, text) | H2 + H3 | S | 632/632 → 1 col | `kit` |
| 11 | `comparison-cards` (shared) | card ×2 (product, badge, sub, feature ×4) | H3 (heading off) | P (price, url, image) + S | feature grid 4 × 74.6 | `deck_cards` (= home `comparison_cards_i9fVnQ` without heading/link) |
| 12 | `real-life-gallery` (shared) | image ×14 (2 × 7 mosaic) | H2 | S | 5 cols → mosaic 2 cols | `gallery` (= home `real_life_gallery_cBDXVt`) |
| 13 | `reviews-wall` (shared) | 24 cards from `review` MO (7 video) | H2 | MO `review` + `review_summary` | H2 40 → 25; cards 356 | `reviews` (home subset, minus 3 cards) |
| 14 | `faq-split` | 14 items from `page.metafields.custom.faqs` (list of `faq_item` MO) | H2 + H3 (questions) | MF/MO | left column above accordion | `faq` |
| 15 | CCB | — | H2 | group | — | `consultant_cta_banner_qfpJDQ` |

- **H1 source:** the hero section heading setting. Tag select H1/H2; only the hero may be H1.
- **Breadcrumbs:** none drawn. Optional BC: Home › Guides › Deck vs patio.
- **JSON-LD:** FAQPage (14 Q/A, from the same MO list, emitted by `faq-split`), BreadcrumbList, optional VideoObject per carousel video.
- **Interactions:** video autoplay muted when in view, with play/pause, mute and progress bar; carousel arrows; gallery lightbox + hover; review "Read More/Less" clamp and video-on-hover; FAQ accordion (first item open); "Ask a Deck Specialist" and CCB open chat; button hovers (`#EDF3F0` / white).
- **Open questions:** heavy overlap with Article14 "Deck vs. Patio" (canonical or differentiation?); 07 §10.2 counts 13 FAQ but the board has 14 H3 questions (recount when loading the MO); palette uses off-palette tan `#C4A484` and `#12352A`.

### A3. RV decks — /pages/rv-decks — templates/page.rv-decks.json

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `split-image-text` (hero variant) | eyebrow, heading, text, button ×2, image | H1 | S | 1 col 350, gap 32; H1 40/42.4 | RV `hero` |
| 2 | `video-story` | video ×1 (YouTube url + poster), H3, text, button(s), photo ×4 | H2 + H3 | S (`video_url`) | photos 4 → 2×2 (169); play 84 → 64 | `story` |
| 3 | `numbered-steps-image` (hotspot variant) | step ×5 (H3, text, x/y hotspot) | H2 + H3 | S | 550/420 → 1 col 342; hotspots get the numbers **1–5 only on mobile** | `layers` |
| 4 | `material-cards` | card ×2 (image, H3, button), text link | H2 + H3 | S (+ P links) | stack | `materials` |
| 5 | `video-carousel` (shared) | video ×N (same set as A2) | H2 | S | padding 72/60 | `video_carousel` |
| 6 | `split-cards` | card ×2 (image card with chat button; green text card) | **H2 ×2** (cards use H2) | S | stack | `steps` |
| 7 | `rich-text` / `split-image-text` | text ×2 | H2 | S | — | `delivery` |
| 8 | `feature-tiles-image` | tile ×6 (H3, text), image | H2 + H3 | S | tiles 2 col → 1 col | `best` |
| 9 | `simple-gallery-mosaic` | image ×7 | H2 | S | mosaic → 1–2 col | `gallery` |
| 10 | `reviews-wall` (shared) | 99 cards (21 video) from `review` MO, "See More" → /pages/reviews | H2 | MO | 2 fewer "Read More" buttons on mobile (clamp) | `reviews` |
| 11 | `faq-split` (RV style preset) | 16 items from `custom.faqs` (all closed) | H2 + H3 | MF/MO | stacked | `faq` |
| 12 | CCB | — | H2 | group | — | — |

- **H1 source:** hero heading setting.
- **Breadcrumbs:** none drawn. Optional BC: Home › Guides › RV decks.
- **JSON-LD:** FAQPage (16), BreadcrumbList, VideoObject (YouTube `X3tNt4ZaIwY`).
- **Interactions:** YouTube click-to-play (lite embed, no iframe until click); hotspot hover/tap highlights its list item; carousel as in A2; review clamp/video; FAQ accordion; "Chat with design team" and CCB open chat; 5 star links target `#star-template--…__reviews` (capture artefact, so point them at the reviews section).
- **Open questions:** 99 review cards on one page is a performance risk (paginate with "See More" after ~12?); the two H2s inside a single `steps` section are fine but should be confirmed.

### A4. How to build your own deck — /pages/how-to-build-a-deck — templates/page.landing-how-to.json (`"layout": "theme.landing"`)

The board has no header, footer or CCB. It is one wrapper `how_to_build_deck_UgzKMb` that is split into 16 sections. Phone board: MHowTo.

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `landing-topbar` | item ×3 (rating, count, USPs) | — | S (+ `review_summary` MO for 4.8 / count) | text wraps / hides USPs | HowTo `how_to_build_deck_UgzKMb` (sub 1) |
| 2 | `landing-hero` | heading (3 lines, `<em>` line 3), text, button ×2, note, at-a-glance card (stat ×4) | H1 | S | grid 572/420 → 1 col; H1 62 → 38 | sub 2 |
| 3 | `landing-trust-strip` | logo, item ×4 | — | S | wraps | sub 3 |
| 4 | `landing-split-list` | panel ×2 (eyebrow, H2, text, list item ×4 ✗/✓), button | H2 ×2 | S | 719/719 → 1 col | sub 4 |
| 5 | `landing-image-strip` | image ×4 | — | S | 4 × 360 → 2 × 195 | sub 5 |
| 6 | `landing-steps` | step ×5 (number, title, text), button (blue `#4177AD`) | H2 | S | 5 col → 1 col 342 | sub 6 |
| 7 | `image-with-text` (Built to last) | text, list | H2 | S | H2 26 → 20 | sub 7 |
| 8 | `landing-stats-grid` | stat ×N | H2 | S | 3 col → 1 col | sub 8 |
| 9 | `landing-cta-band` | text, button | — | S | stack | sub 9 |
| 10 | `image-with-text` (Customizable) | text, outline button | H2 | S | stack | sub 10 |
| 11 | `landing-reviews` | score block, bar ×5, review ×6 | H2 | MO `review` (Trustpilot subset) + `review_summary` | 3 col → 1 col | sub 11 |
| 12 | `landing-stories` | story card ×3 (image, text) | H2 | S | 1 col | sub 12 |
| 13 | `image-with-text` (financing, dark) | text, button | H2 | S | stack | sub 13 |
| 14 | `landing-two-paths` | path ×2 (label, quote, text, button, note) | H2 | S | 516/516 → 1 col | sub 14 |
| 15 | `landing-faq` | 8 items from `custom.faqs` | H2 + button/H3 | MF/MO | full width | sub 15 |
| 16 | `landing-final-cta` | heading, text, button ×2, trust line | H2 | S | padding 100 → 64 | sub 16 |

- **H1 source:** `landing-hero` heading setting.
- **Breadcrumbs:** none (no header). Do not add them. Exclude the page from the BC section.
- **JSON-LD:** WebPage. FAQPage **only once answers exist** (the wireframe has questions only). Do not add HowTo schema (rich result retired).
- **Interactions:** FAQ accordion (+ icon); button hovers; all CTAs link to /pages/consultation or the wood product.
- **Open questions:** confirm that no header/footer is intended (paid-traffic landing page?); FAQ answers are missing; uses "pre-cut" (banned word) in the hero and steps; uses `#4177AD` blue and `#00B67A` (off-palette).

### A5. Why customers choose A-DIY — /pages/why-customers-choose-adiy — templates/page.landing-why-customers.json (`"layout": "theme.landing"`)

Uses the same landing section set as A4 with different copy and **no images**. Single wrapper `why_customers_choose_adiy`. Phone board: MWhyCustomers.

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `landing-topbar` | item ×3 | — | S + `review_summary` | 12px text | WhyCustomers `why_customers_choose_adiy` |
| 2 | `landing-hero` | heading, text, button ×2, note | H1 | S | H1 62 → 38/39.9 | same |
| 3 | `landing-stats-grid` (band) | stat ×4 | — | S | 4 × 263 → 2 × 171 | same |
| 4 | `landing-split-list` ("Two Options") | panel ×2 (H3 + list) | H2 + H3 | S | 1 col | same |
| 5 | `landing-compare-table` | row ×N (category, contractor, DIY, A-DIY), intro ¶ ×3, side-note card | H2 | S (or table in rich text) | table scroll/stack (verify) | same |
| 6 | `landing-cta-band` | text, button | — | S | stack | same |
| 7 | `landing-steps` | step ×5 | H2 | S | 1 col | same |
| 8 | `landing-stats-grid` ("One Crate") | stat ×6 (title, text) | H2 | S | 4 col → 1 col | same |
| 9 | `landing-reviews` | score, bars, review ×3, trust pills | H2 | MO | 1 col | same |
| 10 | `landing-two-paths` | path ×2 | H2 | S | 1 col | same |
| 11 | `landing-faq` | 8 items | H2 | MF/MO | — | same |
| 12 | `landing-final-cta` | heading, text, button ×2, trust line | H2 | S | padding 64 | same |

- **H1 source:** `landing-hero`.
- **Breadcrumbs:** none.
- **JSON-LD:** WebPage. FAQPage only once answers exist.
- **Interactions:** FAQ accordion (`.k-wcc-faq__q`); button hovers.
- **Open questions:** the same as A4; review count "1,865" here vs "1765" on HowTo, so drive both from `review_summary`.

### A6. Composite vs wood — /pages/composite-vs-wood — templates/page.json (Dawn default)

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `main-page` (restyled) | title, content | H1 (title) + table in body | B `page.title`, `page.content` (8-row × 3-col table) | H1 56 weight **400** centred → 34; table 1400 → 360, squeezed, no scroll | CompositeVsWood `main` |
| 2 | CCB | — | H2 | group | — | — |

- **H1:** `page.title`. **BC:** optional. **JSON-LD:** WebPage + BreadcrumbList. **Interactions:** none.
- **Open question:** the table is squeezed on mobile (1595px tall). Add an `.rte table` horizontal-scroll wrapper, or keep it 1:1?

### A7. Build it right — /pages/build-it-right — templates/page.json

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `main-page` | title, content | H1, then body **H3 ×3 (no H2)** | B `page.content` | H1 56 → 34 | BuildRight `main` |
| 2 | CCB | — | H2 | group | — | — |

- **H1:** `page.title`. **JSON-LD:** WebPage. **Open questions:** heading skip H1 → H3 (body content, owner to fix); typo "Build is right" in the last ¶; this page overlaps About/WhyADIY.

---

## B. Blog index — /blogs/news (?page=2, ?page=3) — templates/blog.json

Boards: Blog (p1), Blog2 (p2), Blog3 (p3), MBlog. One template; pagination is native.

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `main-blog` (Dawn, layout `collage`, `paginate by 6`) | none (cards from loop) ×6 per page | H1 `blog.title` ("News"); card titles **H2** | B `blog.articles`: image (alt = `article.image.alt`), title `truncate: 50`, `published_at` (uppercase, weight 300), excerpt `excerpt_or_content | strip_html | truncatewords: 30` | Desktop collage: items 3n+1 full width (1300×550, centred text, excerpt inset 240px), others half (646×307); last 3n+2 goes full. Mobile: single column, all cards 360×220, left aligned, gap 4. H1 56 → 34 | Blog/Blog2/Blog3 `main` |
| 1a | pagination (Dawn `pagination` snippet) | prev/next arrows + numbers | — | `paginate` | same; current page opacity .7 with a 20px underline | same |
| 2 | CCB | — | H2 | group | — | — |

- **H1 source:** `blog.title` (shown as "News" in the wireframe).
- **Breadcrumbs:** not drawn; the brief requires them. BC: Home › News (› Page 2).
- **JSON-LD:** `Blog` with `blogPost` list (url, headline, datePublished, image) for the current page, plus BreadcrumbList. Paginated pages are self-canonical (Shopify's `canonical_url` includes `?page=`).
- **Interactions:** card hover = image scale 1.03 (0.5s) + title underline; pagination link hover underline.
- **Open questions:** pagination numbers render **spread across 1300px** in the capture because Dawn's `max-width: 4.4rem` was lost (keep, or use Dawn's clustered layout?); post order on p2 is not strictly by date (Article09 is after Article16), so use real `published_at`; the brief asks for tags/filters/search but none are drawn.

---

## C. Articles ×17 — /blogs/news/{handle} — templates/article.json (ONE template)

All 17 boards plus MArticle have the same structure: hero image → H1 + date → Share → body → "Back to blog" → CCB. Body headings, tables, lists and inline links are `article.content`. Nothing else differs per article.

| Board | H1 (= `article.title`) | Proposed handle | Body tables | In-body FAQ heading |
|---|---|---|---|---|
| Article01 | 7 Deck Privacy Ideas for Your Outdoor Space Deck | deck-privacy-ideas | 1 | yes |
| Article | How to Clean Composite Decking the Right Way | how-to-clean-composite-decking | 2 | — |
| Article03 | How to Decorate a New Deck: Outdoor Deck Decorating Ideas of 2026 | how-to-decorate-a-new-deck | 0 | yes |
| Article04 | Best Deck Material Options for 2026: What to Know Before You Build | best-deck-material-options | 5 | yes |
| Article05 | 18 Deck Design Ideas That Transform Your Backyard | deck-design-ideas | 1 | yes |
| Article06 | DIY Outdoor Platform Deck: A Complete Guide for Homeowners | diy-outdoor-platform-deck | 3 | — |
| Article07 | The 6 Best Alternatives to Wooden Decking | alternatives-to-wooden-decking | 1 | yes |
| Article08 | Is A Modular Decking System Worth It? 7 Reasons That Prove It Is | modular-decking-system-worth-it | 0 | yes |
| Article09 | 5 Ways to Save Money When Building A Deck For Your Home | save-money-building-a-deck | 0 | — |
| Article10 | Backyard Deck Ideas on a Budget: How to Build and Style… | backyard-deck-ideas-on-a-budget | 0 | yes |
| Article11 | How to Build a DIY Ground Level Deck Without Heavy Tools (Step-by-Step) | diy-ground-level-deck | 0 | yes |
| Article12 | PVC Decking vs Composite Decking: Which Material Is Right for Your DIY Deck? | pvc-vs-composite-decking | 1 | yes |
| Article13 | The Benefits of Modular Deck Kits | benefits-of-modular-deck-kits | 1 | yes |
| Article14 | Deck vs. Patio: Which Is Better for Your Home? A Cost & Value Guide | deck-vs-patio | 4 | yes |
| Article15 | 6 Ways a Deck Adds Value to Your Home (And Why It's Worth It) | deck-adds-value-to-home | 0 | yes |
| Article16 | How Long Does It Take to Build a Deck? (A-DIY vs Contractor) | how-long-to-build-a-deck | 1 | yes |
| Article17 | Transform Your Backyard: Why DIY Deck Kits Are the Smart Choice for Homeowners | why-diy-deck-kits | 0 | — |

The canvas titles differ from the H1s and look like SEO titles, so put them in the native article **SEO title** field, not in a metafield.

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `main-article` (Dawn, restyled) | featured_image ×1 (height `adapt`), title ×1 (date on, author off), share ×1, content ×1, back-link (template markup) | H1 `article.title`; body H2–H5 | B: `article.image` (alt from image), `article.title`, `article.published_at`, `article.content`, `blog.url` | Column 1260 (padding 0 70 + 20 margins) → 334; hero 1260 × image ratio → 364×260 (crop); header margin-top 50 → 44; H1 56/72.8 → 34/44.2; body H2 40 → 28, H3 28 → 22, H4 20 → 18; tables squeezed to 334 | Article*.dc.html `main` |
| 2 | `article-faq` *(optional, not in wireframe)* | — | H2 + H3 | `article.metafields.custom.faqs` (list of `faq_item` MO); renders nothing when empty | accordion stacks | — (proposal) |
| 3 | `article-related-products` *(optional)* | — | H2 | `article.metafields.custom.related_products` (list.product_reference); falls back to hidden | 2 → 1 col (reuse `comparison-cards` card) | — (proposal) |
| 4 | CCB | — | H2 | group | — | `consultant_cta_banner_qfpJDQ` |

**Body vs metafields (so all 17 articles share one template)**

| Part | Source | Note |
|---|---|---|
| Hero image, alt | `article.image` | alt is currently "{title} - A-DIY"; set it per image in admin |
| H1, date | `article.title`, `article.published_at` | use the real dates; the wireframe dates look like a bulk import |
| Share, "Back to blog" | template (locale strings) | |
| Headings, ¶, lists, tables, links, emoji ✔/❌ | `article.content` (RTE) | global `.rte` styles from 08 §2.4: tables 1px borders, `<p>` in cells |
| "Important" box (Article) | body `<div>` | no callout style in the wireframe |
| FAQ | **today in the body** in 13 of 17 articles (H2 "Frequently Asked Questions"/"FAQs" + H3 questions + ¶ answers) | Recommended: move Q/A into `custom.faqs` so `article-faq` renders them and emits FAQPage JSON-LD. Keeping them in the body is 1:1 but gives no FAQ schema. Pick one per article; never both (duplicate text). |
| Related products | `custom.related_products` | not drawn; leave the section in the template, empty by default |
| Author | native `article.author` (JSON-LD only, not displayed); optional `custom.author` → `author` MO (name, bio, image, url) for a Person node | the wireframe shows no author on any board |
| Excerpt (listing) | `article.excerpt` (manual) or auto | only Article05 has a manual excerpt |
| SEO title/description | native SEO fields | canvas titles |

- **H1 source:** `article.title`.
- **Breadcrumbs:** not drawn; brief requires. BC: Home › News › {title} (truncate the visual to ~50 chars; JSON-LD uses the full title).
- **JSON-LD:** replace Dawn's `{{ article | structured_data }}` with a custom **BlogPosting** (headline, image, datePublished, dateModified, author Person from `article.author`/`custom.author`, publisher → Organization `@id` from layout, mainEntityOfPage). Add **FAQPage** only when `custom.faqs` is set, and **BreadcrumbList**.
- **Interactions:** Share = Dawn `share-button` (native share on mobile, copy link on desktop; open/copied state is not drawn); link hover (thickness .2rem); "Back to blog" has no hover.
- **Open questions:** FAQ move to metafield (13 articles); table overflow on mobile (scroll wrapper or 1:1 squeeze); Article14 vs /pages/deck-vs-patio cannibalisation; Article08 H1 says "7 Reasons" but its SEO title says "5"; heading skips in Article14 (H1 → H3), Article17 (H4 only, `strong` weight 400), Article07 (H5); "pre-cut" appears 20× in bodies (content fix, not template).

---

## D. Policies ×7 + DataSharing

### D0. Shopify `/policies/*` vs page template

| | Shopify policies (`/policies/shipping-policy`, `refund-policy`, `privacy-policy`, `terms-of-service`) | Pages on `page.policy.json` |
|---|---|---|
| Theme control | Shopify renders `content_for_layout` itself. No JSON template, sections or blocks; **CSS only** (`.shopify-policy__container`, `__title`, `__body`). Header/footer groups still render. | Full OS 2.0: sections, settings, blocks |
| Checkout and legal | Linked automatically from checkout, order emails and the footer of the checkout; edited in Settings › Policies | Checkout would still link `/policies/*`, which would duplicate content |
| Redirects | `/policies/*` always exists, so Shopify URL redirects cannot override it | — |
| CCB / BC | Footer-group CCB appears automatically; a header-group BC can show via `request.page_type == 'policy'` (verify the value on the live store) | normal |
| Fit for Warranty, $250 Deposit, Accessibility | not available as policy types | required |

**Recommendation: hybrid (option a).** Keep the four legal policies native and style them with CSS (H1 56/400 centred, the 08 §2.4 RTE scale, 28px 70px container) so they match the template pixel-for-pixel. Warranty, Accessibility, $250 Deposit and DataSharing become pages on `page.policy.json`. Moving all seven to pages (option b) duplicates content and breaks checkout links, so do not do it.

### D1. Native policies ×4 — /policies/{shipping-policy|refund-policy|privacy-policy|terms-of-service} — no template file (Shopify-rendered; CSS in `assets/section-main-policy.css` loaded when `request.page_type == 'policy'`)

| Board | H1 (policy title) | Body notes |
|---|---|---|
| Policy / MPolicy | Shipping Policy | 6 × H3, no H2 |
| PolicyRefund / MPolicyRefund | Refund Policy (footer link label "Return Policy") | H3 → H4s → 12 H3 → late H2; `hr`, lists |
| PolicyPrivacy / MPolicyPrivacy | Privacy Policy | no headings (bold ¶ "1. …" to "17. …") |
| PolicyTerms / MPolicyTerms | Terms of Service | H2 ×31 + 2 empty `<h2><br></h2>`, ~33 empty ¶ |

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | Shopify policy markup (styled) | — | H1 `.shopify-policy__title` + body | `shop.policies` (Settings › Policies) | container 28px 70px (body x=90, 1260) → content x=28, 334; H1 56 → 34, weight 400; hr margin 70 → 50 | Policy*/MPolicy* `main` |
| 2 | CCB | — | H2 | footer group | mobile padding 28 vs 15 inconsistency (see Q) | `consultant_cta_banner_qfpJDQ` |

- **H1:** the policy title (Shopify). **BC:** header-group BC (Home › {title}) if enabled. **JSON-LD:** BreadcrumbList from the same snippet; WebPage is optional. **Interactions:** none.
- **Open questions:** body copy defects to fix in admin (empty H2s, "florals/boutiques" left over from another business's template, "LACCOO" vs "A-DIY, LLC" entity names, "Jul 8" vs "July 8"); footer link label "Terms of Services".

### D2. Policy pages ×3 — /pages/{warranty|accessibility-statement|order-deposit-terms} — templates/page.policy.json

| Board | H1 (`page.title`) | Body notes |
|---|---|---|
| PolicyWarranty / MPolicyWarranty | Warranty | 16 × H3; 117 hard `<br>` from a PDF paste; `•` text bullets |
| PolicyAccess / MPolicyAccess | Accessibility Statement | 4 ¶ |
| PolicyReserve / MPolicyReserve | $250 Order Deposit Terms & Conditions | H2 1–29 + H3, ol/ul, hr; **unfilled `[DATE]`** placeholder |

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `main-policy` (= `main-page` with policy styling preset) | title, content | H1 `page.title` + body H2–H4 | B `page.content` | as D1 (the captured 28px 0 variant was forced to 70px by board overrides → one value) | PolicyWarranty/PolicyAccess/PolicyReserve `main` |
| 2 | CCB | — | H2 | group | — | — |

- **H1:** `page.title`. **BC:** Home › {title}. **JSON-LD:** WebPage + BreadcrumbList. **Interactions:** none.
- **Open questions:** reflow the Warranty body as real lists/paragraphs (content task); the Reserve placeholder; the phone CCB padding variant (15px on these boards, 28px on the D1 boards; recommend 15px everywhere).

### D3. Data sharing opt-out — /pages/data-sharing-opt-out — templates/page.policy.json

| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile differences | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `main-policy` | title, content | H1 (34/44.2, weight 400 on mobile) | B `page.content`; the email opt-out form is injected by Shopify Customer Privacy | form full width on mobile | DataSharing/MDataSharing `main` |
| 2 | CCB | — | H2 | group | — | — |

- **H1:** `page.title`. **JSON-LD:** WebPage. **Interactions:** Shopify's form (email input, submit; states are not drawn). See 06-company for the form detail.
- **Open question:** whether Shopify allows a custom template on its auto-created privacy page (if not, `page.json` plus CSS).

---

## E. Template inventory (this report)

| Template / layout | Pages |
|---|---|
| `layout/theme.landing.liquid` (no header/footer group, no CCB) | HowTo, WhyCustomers |
| `templates/page.deck-type.json` | 7 |
| `templates/page.deck-vs-patio.json` | 1 |
| `templates/page.rv-decks.json` | 1 |
| `templates/page.landing-how-to.json` | 1 |
| `templates/page.landing-why-customers.json` | 1 |
| `templates/page.json` (Dawn default, restyled `main-page`) | CompositeVsWood, BuildRight |
| `templates/blog.json` | News (3 paginated views) |
| `templates/article.json` | 17 |
| `templates/page.policy.json` | Warranty, Accessibility, Deposit, DataSharing |
| none (Shopify `/policies/*`, CSS only) | Shipping, Refund, Privacy, Terms |

**Totals:** 39 pages (13 guide/deck-type + 1 blog index + 17 articles + 8 policy-family), on 9 JSON templates + 1 alternate layout + 4 Shopify-rendered policies.

**New shared pieces this group needs (provisional names):** `breadcrumbs` (header group, with JSON-LD), `consultant-cta-banner` (footer group), `faq-split` / `landing-faq` / `article-faq` (all read `faq_item` MO lists, one FAQPage snippet `snippets/jsonld-faq.liquid`), `reviews-wall` (`review` + `review_summary` MO), `marquee-ticker`, the `landing-*` family, global `.rte` typography and table styles (articles, policies, CompositeVsWood).

## F. Cross-page open questions (owner)
1. Breadcrumbs: the brief requires them (blog/policy); the wireframe has none anywhere. Show the BC section on blog, article, policy and guides, or JSON-LD only?
2. FAQ in 13 article bodies: move to `custom.faqs` (schema plus a consistent UI) or keep it in the body?
3. Native `/policies/*` + CSS (recommended) vs all pages.
4. HowTo/WhyCustomers without header/footer: confirm they are landing pages; FAQ answers are missing.
5. Mobile tables: horizontal scroll wrapper vs the 1:1 squeeze (articles, CompositeVsWood, WhyCustomers compare).
6. Live URL handles (could not reach a-diy.com), and Article14 vs Deck-vs-patio canonical.
