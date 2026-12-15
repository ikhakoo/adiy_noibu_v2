# 21 · Page plans: location, tracking and company pages

Sources: reports 05, 06, 07 (HowTo/WhyCustomers), 08 (Warranty), 09, 01; live `origin/main` template list.
**Section names are provisional.** `00-section-library.md` did not exist when this file was written. Names are descriptive kebab-case, so rename them to the library once it lands.
Conventions (company and landing pages have no visible breadcrumbs; BreadcrumbList JSON-LD only):
- "global" = `consultant-cta-banner`, a static section in `footer-group`. Per-template toggle; last on every page below, so tables omit it.
- D/M = desktop 1440 / phone 390. Phone breakpoint is 749px.
- `mo:` = metaobject field. `ps:` = page setting (title or SEO). `s:` = section setting. `b:` = block.
- Tokens `[state] [abbr] [city] [region]` are replaced in Liquid from the page's metaobject.

**Template naming rule:** keep the **live template suffix** wherever one exists (`origin/main/templates/page.*.json`). So none of the ~163 existing pages needs reassigning in admin.

---

## A. Location pages

### Deck Builders Near Me (Directory) — `/pages/deck-builders-near-me` (confirm handle) — `templates/page.deck-builders-near-me.json` (live suffix)
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `location-directory-hero` | `popular_chip`×6 (or `s:` metaobject_list of `deck_state` where `popular`=true), `trust_item`×3 | H1 "Deck Builders Near Me" | s: eyebrow, H1, lede, search placeholder, button label, image. Rating and count come from global `settings.review_avg/count` (never typed) | D: copy 428 + image 740×600. M: stacked, image 350×219 below the copy. H1 68→38 | Directory / MDirectory `hero` |
| 2 | `stat-bar` | `stat`×4 | none | b: value + label. "48" and "100" can be computed (count of `deck_state` with `delivery_available`, count of `deck_city`). 4.8 and 1,137 come from the global rating | D: 4 columns. M: 2×2 | `facts` |
| 3 | `location-directory` | none (data-driven) | H2, region H3, tile H4 | s: H2, intro, tab labels, toggle label, empty and no-match strings. mo: `deck_state` list → name, abbreviation, region, page, delivery_available, directory_teaser, cities.count | D: 5-column grid of 236.8 tiles. M: 2 columns × 169, tabs scroll sideways | `states`; states shown in DiWest / DiSearch / DiNone |
| 4 | `faq-grouped` | `faq_group`×5 (s: metaobject `faq_group` → `faq_item` 4/3/4/3/3 = 17) + help card settings | H2, group H3, question H4 | mo: `faq_group`, `faq_item`. s: eyebrow, H2, intro, search placeholder, no-match string, help card copy | D: 440 + 712 columns. M: one column, nav wraps, **help card hidden** | `faq` |
| 5 | `cta-band` (green variant) | `button`×2 | H2 | s: heading, text, buttons. Phone from `settings.phone_sales` | D: row. M: stacked, padding 48 | `cta` |

- **H1 source:** section setting (not `page.title`). The SEO title comes from `ps:`.
- **Breadcrumbs:** visible, `Home / Deck Builders Near Me` (the current page is plain text). Built by the shared `breadcrumbs` snippet.
- **JSON-LD:** BreadcrumbList, plus FAQPage (all 17 items, built from the same `faq_item` refs). Optional ItemList of the state pages. Organization and WebSite come from the layout.
- **Interactions and states:** Region tabs (All / NE 9 / MW 12 / S 16 / W 13). The **DiWest** board shows the West tab active. · Toggle "Only states with city guides" hides tiles without cities, and hides a region left empty. · Search, empty submit: "Type a state or city name first." · Search, match: **DiSearch**. The tile scrolls into view with an outline. · Search, no match: **DiNone**. · Search uses a JSON index of states and cities, rendered from the metaobjects. · The FAQ filter as you type and the scroll-spy group nav both use `<details>`. FAQ item #1 starts open. · AK and HI tiles are not links.
- **Open questions:** Search: the prototype's "Find my guide" jump vs the SpecMedia filter-as-you-type? · The state-tile **city panel** (`#dd-panel-<state>`) is specified but has no design. · The prototype message colours are off-palette. · Rating 1,137 here vs 1,865 elsewhere.

### State page ×48 — `/pages/deck-builders-<state>` (live, e.g. `deck-builders-new-york`) — `templates/page.state-seo.json` (live suffix; all 48 assigned)
Data: page metafield `custom.deck_state` → metaobject `deck_state`. Its fields are in 05 §4.3, plus the helper types `faq_item`, `testimonial`, `info_card` and `stat`. Each section reads `page.metafields.custom.deck_state.value`.
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `location-hero-split` | `button`×2 | H1 | mo: `h1` (optional override), `hero_intro` (3 paragraphs), `hero_image` (alt from the file), `breadcrumb_label`. s: H1 pattern `Deck Builders in [state]: [abbr] Deck Costs, Permits and a Faster Way to Build`, buttons | D: 637 + 669 grid. M: copy, then image 350×263. H1 56→34 | State, StateB, MState `hero` |
| 2 | `three-ways` | `card`×3 (card 3 has a button) | H2, H3 | s: H2 `Three Ways to Build a Deck in [state]`. b: card copy (fixed) | D: 3 columns. M: 1 | `three_ways` |
| 3 | `video-carousel` (shared) | `video_card`×16 | H2 | s: heading and description. b: video, poster, title, upload date | M: horizontal swipe, padding 42/60 | `video_carousel` |
| 4 | `comparison-table` (shared) | `row`×8 | H2 | s: H2, logo, column labels, button. b: rows (fixed) | M: `overflow-x:auto` | `comparison` |
| 5 | `location-contractor` | `panel`×3 | H2, H3 | s: H2 `How Do You Find and Hire a Deck Contractor in [state]?`, panel titles, default verify list (8). mo: `contractor_intro`, `contractor_authority_note`, `contractor_verify_items` (overrides the default), `contractor_licensing_note` | D: 416 / 479 / 416, card 3 dark. M: 1 column | `contractor` |
| 6 | `location-questions` | `question`×10 (defaults) | H2 | s: H2 "Essential Questions to Ask". mo: `contractor_questions` (overrides; only item 2 differs NY vs CA) | M: same list | `questions` |
| 7 | `state-permits` | `bd_question`×8 | H2, H3×2 | s: H2 `[state] Deck Permits`, H3 "Questions to Ask the Building Department", 8 questions, figure image. mo: `permit_lead`, `permit_body`, `permit_note`, `local_callout_title` (H3), `local_callout_body` | D: 629 + 667 grid, then 895 + 445. M: stacked, list 1 column | `permits` |
| 8 | `diagrams-feature` | none | H2 | s: fixed | M: stacked | `diagrams` |
| 9 | `testimonial-quote` | none | none (blockquote) | mo: `testimonial` → quote, author, source | same | `quote` |
| 10 | `which-deck` (shared group: intro + icon strip + cards) | `icon`×5, `kit_card`×2 (product pickers) | H2×2 (merge, or demote the 2nd to a `p`), H3, H4 | s: headings and features. **Price comes from `product.price_min`, never typed** | M: the icon strip becomes a looping marquee | `which_deck_intro`, `which_deck_icons`, `which_deck` |
| 11 | `elevation` (shared) | `foundation_item`×n | H2, H3 | s: all fixed | M: 1 column | `elevation` |
| 12 | `how-it-works` (shared) | `step`×6 | H2, H3 | s: H2 "How Does A-DIY Work?" (the city uses a token), video | D: 6 × 210. M: 1 column | `how_it_works` |
| 13 | `engineering-warranty` | `article`×2 | H2, H3 | s: all fixed. Link to `/pages/a-diy-warranty` | M: stacked | `engineering` |
| 14 | `location-cities-grid` | none | H2 | s: H2 `Building a Deck Across [state]`, footer line, load-more label, page size (10). mo: `cities_intro`, `cities` (ordered list → `deck_city`.name, card_image, page) | D: 5 columns. M: 1 column. Show load-more only when there are more than the page size | `cities` |
| 15 | `faq-accordion` (shared) | none | H2, H3 (questions) | s: H2 "Frequently Asked Questions", first-open toggle. mo: `faqs` (14 for NY and CA) | same | `faq` |
| 16 | `cta-dark` (state variant) | `feature`×3, `button`×2 | H2, H3 | s: H2 "Build the Deck You Need. Your Way.", features, buttons. mo: `cta_body_1`, `cta_body_2` | M: stacked | `cta` |

- **H1 source:** `mo:h1` if present. Otherwise the section-setting pattern with tokens. Never `page.title`.
- **Breadcrumbs:** visible, `Home / Deck Builders Near Me / Deck Builders in [state]`. The last crumb comes from `mo:breadcrumb_label` or the token default.
- **JSON-LD:** BreadcrumbList, FAQPage (from `mo:faqs`) and VideoObject (carousel). Disable TinySEO's duplicate on these templates.
- **Interactions:** carousel autoplay when in view, mute, prev/next. FAQ `<details>` with the first item open. Load-more cities. Hero image eager with `fetchpriority=high`.
- **Open questions:** Live pages already store `state_seo.*` **page metafields**. Migrate them into `deck_state` (script), or keep the namespace? This needs a mapping table. · The live theme also has legacy single-state templates: `page.new-york-deck-guide`, `page.new-jersey`, `page.florida-deck-kits`, `page.texas-deck-kit`. Do they redirect, or stay as they are? · `building_office` appears only on StateAll. Keep it as data or drop it? · City order (State grid vs StateAll vs Directory teaser).

### City page ×100 — `/pages/deck-builders-<city>-<st>` (exceptions: `deck-builders-new-york-city`, `deck-builders-south-jersey`) — `templates/page.city-seo.json` (live suffix)
Data: page metafield `custom.deck_city` → `deck_city`. Its `state` field points to the `deck_state` entry, which supplies state-level strings (05 §4.4).
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `location-hero-overlay` | `button`×2 | H1 | mo: `h1` override, `h1_line_break`, `hero_image`, `hero_intro`, `location_label` (pill). s: H1 pattern `Deck Builders Near Me in [city], [abbr]? Build Your Own Deck With an A-DIY Kit`, buttons | D: 1360×653 card with a gradient. M: image 390×240 on top, then a green panel; **button styles swap**; H1 51.8→34 | City, CityB, MCity `hero` |
| 2 | `city-builders` | `option_card`×3 (meters 3/2/2, 2/3/3, 2/1/1) | H2, H3 | s: H2 `Contractor, Traditional DIY or Deck Kit: 3 Ways to Get a Deck in [city]`, option 2 and 3 titles, meters, H3 `Hiring a Deck Contractor in [city]? Ask These Questions`, buttons. mo: `builders_intro`, `option_contractor_title` (field, because "a/an" breaks the pattern), `option_contractor_image`, the three `option_*_body` fields, `contractor_questions` (8), `testimonial` | D: 3 × 435, then 600 + 760 panel. M: stacked | `builders` |
| 3 | `which-deck` (shared) | as State | H2×2, H3 | as State | marquee | `which_deck_*` |
| 4 | `video-carousel` (shared) | `video_card`×16 | H2 | s: H2 "See How Easy It Is to Build an A-DIY Deck Kit" (instance setting) | as State | `video_carousel` |
| 5 | `city-climate` | `timeline_step`×4 (month and title fixed) | H2, H3 | mo: `climate_title` (**field**; the default token "Planning a Deck in [city]: Climate, Snow and Weather Considerations" is wrong for FL and CA), `climate_intro`, `climate_image` + label, `climate_cards` (4 × `info_card`), `climate_stats` (4 × `stat`), `best_time_title`, `best_time_intro`, `timeline_bodies` (4). s: button "Reserve for Spring Delivery — $250" | D: 700 + 620, then 4 stats. M: stats 2×2, vertical timeline (fix the 411px overflow) | `climate` |
| 6 | `how-it-works` (shared) | `step`×6 | H2, H3 | s: H2 `How Does A-DIY Work for [city] Homeowners?` | | `how_it_works` |
| 7 | `included-grid` | `included_card`×8 + panel | H2, H3 | s: all fixed | D: 4 columns. M: 1 | `included` |
| 8 | `elevation` (shared) | | H2, H3 | fixed | | `elevation` |
| 9 | `city-permits` | `step`×4 (titles fixed), `bd_question`×n | H2, H3, H4 | s: H2 `[city] Deck Permits and Building Code Information`, H3 `Deck Permits & Building Codes in [city], [abbr]`, H3 `How to Get a Deck Permit in [city]`, quick-check tree labels, diagrams card. mo city: `permits_intro`, `permits_rule_of_thumb`, `quick_check_subtitle`, `jurisdiction_cards` (2), `permit_step_bodies` (4). **mo state** (`city.state`): `city_permit_footnote`, `state_code_card` (card 3) | D: 588 + 700, 3 cards, 4 steps, 732 + 600. M: stacked | `permits` |
| 10 | `service-area` | none | H2 | mo: `service_area_title` (region varies: "…Western New York" / "…the Capital Region"), `service_area_body`. The list is `city.state.cities` minus the current city, in order | D: centred wrap. M: 1 column | `service_area` |
| 11 | `faq-accordion` (shared) | | H2, H3 | s: H2 `[city] Deck FAQs`. mo: `faqs` (Buffalo 17, Albany 12) | | `faq` |
| 12 | `cta-dark` (city variant) | `feature`×3, `button`×2 | H2 | mo: `cta_title` (or token `Ready to Build Your Own Deck in [city]?`), `cta_body`, `cta_delivered_label`. Phone from the global setting | M: stacked | `cta` |

- **H1 source:** `mo:h1`, or the setting pattern. A `<br>` is rendered only when `mo:h1_line_break` is true and only at ≥750px.
- **Breadcrumbs:** `Home / Deck Builders Near Me / Deck Builders in [state] / [city]`. The parent link comes from `city.state.page.url`.
- **JSON-LD:** BreadcrumbList (4 levels), FAQPage, VideoObject.
- **Interactions:** The permit quick-check is static as drawn. Confirm whether it should be clickable. · Carousel and FAQ as on the State page.
- **Open questions:** FAQ "Amazon Gray or Forest Wood" breaks the composite colour rule. **Stop and ask.** · The Buffalo `<br>`. · Is the quick-check interactive?

#### State and city strings: metaobject vs setting, and real copy vs placeholders
| Layer | Comes from section settings (written once, same on all pages) | Comes from metaobject (per page) |
|---|---|---|
| State | All fixed sections (videos, comparison, diagrams, which-deck, elevation, how-it-works, engineering, the CTA H2 and features, questions-to-ask-the-building-department). Token H2s: three-ways, contractor, permits, cities. The default verify and questions lists | name, abbreviation, region, page, delivery_available, directory_teaser, popular, h1?, breadcrumb_label?, hero_intro, hero_image, contractor_* (4), contractor_questions?, permit_lead, permit_body, permit_note, local_callout_title and body, testimonial, cities_intro, cities, faqs, cta_body_1 and 2, city_permit_footnote, state_code_card |
| City | Fixed sections, meters, timeline months and titles, permit step titles, quick-check labels. Token headings: builders H2 and H3, how-it-works H2, permits H2 and H3s, FAQ H2, CTA H2 | name, state, page, location_label, card_image, h1?, h1_line_break, hero_image, hero_intro, builders_intro, option_* (5), contractor_questions, testimonial, climate_* (6), best_time_* (2), timeline_bodies, permits_* (3), quick_check_subtitle, jurisdiction_cards, permit_step_bodies, service_area_*, faqs, cta_* |

`?` = optional override. Any heading whose wording broke between the two samples is a field, not a token: "a/an", region names, and "Snow" in the climate H2.

| Entries | Real copy available | Needs a placeholder (flag in admin, e.g. `[[TODO verify]]`, and keep `noindex` until filled?) |
|---|---|---|
| **NY, CA** (states) | Every field (State, StateB, MState) | none. Verify the facts (05 §8.2) |
| **Other 46 states** | From StateAll: name, abbr, region, handle, hero_intro (p1+p2 joined), cities_intro, permit_lead, building_office, city list | hero p3, hero_image, contractor ×4, questions item 2, permit_body, permit_note, local_callout, testimonial, faqs (14), cta_body ×2, city_permit_footnote, state_code_card, directory_teaser (drawn for 10 states only) |
| **Buffalo, Albany** (cities) | Every field (City, CityB, MCity) | none. Verify the climate and permit facts |
| **Other 98 cities** | From CityAll: name, abbr, state, handle, hero_intro, permits_rule_of_thumb, service_area_body (the "delivery" paragraph) | everything else (h1 uses the token default, builders ×5, questions, climate ×6, stats, timeline, permits ×4, jurisdictions, FAQs, CTA). **Do not invent** frost depths, snowfall or permit rules |
| AK, HI | name, abbr, region, `delivery_available=false` | no page. Directory tile only |
| City guides exist for | NJ, NY, PA, IL, OH, FL, MD, VA, CA, CO (10 × 10 = 100). The other 38 states show "No city guides for [state] yet" (StateAll), so section 14 must be hidden when `cities` is empty | |

### Order tracking (A-DIY Hub) — `/pages/tracking` (live; linked from the footer and the Directory FAQ) — `templates/page.tracking.json` (live suffix)
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `order-hub` (replaces live `tracking-widget`) | `resource`×4 (guide PDF, footing plan PDF, video, 3D app; each hidden if empty), `manufacturing_item`×4, `qa_item`×3, `delivery_step`×n, `faq_link`×n | One H1 per view (only the active view renders an H1): search "Track it. Plan it. Build it." (**the live heading is a div, so make it the H1**); found; live. H2 and H3 below | s: logo, heading, description, button, all error strings, step % map {22,45,62,71,85,95,100}, ETA strings, support phone (`settings.phone_support` (551) 220-9220), endpoint URL, efwtrack URL pattern. Order data: **the existing worker endpoint** `adiy-order-tracker…/track?order=N` (JSON). Resources: variant metafields `custom.installation_guide`, `footing_plan`, `install_video_url`, `app_url` | Search view: D card 800, M 360 with input and button stacked. Found and live views: **no phone design**, so follow the wf.css reflow (resources 2 columns, flow 4 columns) | Tracking, MTracking `tracking_widget_CmXDPP`; HubInside (no data-sec) |

- **States:** TrackEmpty (native required, red outline) · TrackBusy ("Searching...", locked) · not found / fetch-failed strings (s:) · TrackFound (missing → N/A) · TrackDay1/2/3 = 22/45/62% step 1 · TrackDay4/7 = 71/100% step 2 + pink alert · fulfilled → efwtrack redirect · Back to Search resets.
- **H1 source:** section setting, one per view.
- **JSON-LD:** BreadcrumbList. No Order schema.
- **Open questions:** PII exposure by order number alone. Require email as well? · What triggers step 2: working day ≥4, or a status change? · Holidays. · What shows past 100%? · Which install video belongs to which variant? · Two search designs: use Tracking.

---

## B. Company and support pages

### Why A-DIY — `/pages/why-a-diy` (live) — `templates/page.why-a-diy.json` (live suffix; also check the `page.why-a-diy-lp` variant)
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `image-hero` | `rating`, `heading` | H1 "Transform Your Backyard Without The Hassle" | s: desktop and mobile images, H1, mobile H1 size (28). The rating comes from the global setting | M: separate image (3 stacked tiles?), H1 28 | WhyADIY, MWhyADIY `image_banner_HeJkDJ` |
| 2 | `text-comparison` | `panel`×2 → `point`×3 each | H2, H3 | s / b | M: stacked | `text_comparison_KknYdp` |
| 3 | `multirow` | `row`×3 (2 × H3 points each) | H2 + row **H2**s (demote rows to H3?), H3 | b | M: stacked | `multirow_KDHCBy` |
| 4 | `rich-text` (button only) | `button`×1 | none | s | | `rich_text_QTiMjr` |
| 5 | `steps-image` | `step`×5 | H2, H3 | s / b | M: stacked | `steps_process_section_Ygi4pa` |
| 6 | `rich-text` (button only) | `button`×1 | none | s | | `rich_text_J6iGry` |
| 7 | `comparison-table` (shared) | `row`×8 | H2 | b | M: drag-scroll, table 1021 wide | `old_comparison_table_XkFyyw` |
| 8 | `video-carousel` (shared) | `video_card`×16 | H2 | b | | `video_carousel_Fe9ewP` |
| 9 | `photo-gallery` | `photo`×28 (14 drawn + 14 behind load-more), group of 7 | H2 | b, or metaobject `gallery_photo` | M: mosaic reflow | `real_life_gallery_cBDXVt` |
| 10 | `reviews-wall` | none | H2 | mo: `review` list (99), `review_summary`. s: limit, "More Reviews" button → `/pages/reviews` | M: 1 column | `verified_reviews_wall_new_A44Cdr` |
| 11 | `material-selection` (compact) | `kit_card`×2 | H2, H3 | product pickers. Price from the product | M: stacked | `material_selection_BdHRbe` |

- **H1:** section setting.
- **JSON-LD:** BreadcrumbList, VideoObject. No self-serving review markup.
- **Interactions:** carousel, gallery load-more and lightbox, review "Read more".
- **Open questions:** Footings line "deck blocks, sono tubes, or helical piles". · The stray editor note "4 video cards". · The "Lego" and "30–50%" claims.

### Reviews — `/pages/reviews` (live) — `templates/page.reviews.json` (live suffix)
| # | section | blocks | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `reviews-wall` (H1 variant) | none | **H1** "The Deck Gets The Compliments. The Experience Earns The Reviews.", then card titles | mo: `review` ×103 (text, image and video types), `review_summary`. s: heading level h1, no limit, button off | D: masonry. M: 1 column (~45,000 px tall, so add pagination or load-more?) | Reviews, MReviews `verified_reviews_wall_new_A44Cdr` |

- **H1:** a section setting with heading level h1.
- **JSON-LD:** BreadcrumbList only. Organization `aggregateRating` is self-serving, so leave it out.
- **Open questions:** 4.8 vs the computed 4.91. · Card "MS" has 4 stars in the text but shows 5. · "1 stars". · Live has no reviews app. Confirm the metaobject import.

### Design consultation — `/pages/free-design-consultation` **and** `/pages/design-consultation` (both linked from the live theme; pick a canonical and redirect the other) — `templates/page.free-design-consultation.json` (live suffix)
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `image-hero` | `heading`, `button` (→ `#form`) | H1 "The World's First and Only Professional Grade Deck Kit" | s | M: H1 26 | Consultation, MConsultation `image_banner_HeJkDJ` |
| 2 | `image-with-text` (video) | `feature`×2, `button`×2 | 2 × H2, to be **merged into one H2 + span** | s: video | M: stacked | `image_with_text_WPrWpk` |
| 3 | `multicolumn` | `column`×4 | H2, H3 | b | M: 1 column | `multicolumn_y7P8hn` |
| 4 | `consultation-form` | `contact_row`×3 (chat, email, tel from globals) | H2, H3 | s: Klaviyo form id `VFGEp4` (live), disclaimer. Redirect target set in Klaviyo | M: stacked | `custom_contact_section_BLBbkP` |
| 5 | `video-carousel` | `video_card`×16 | H2 | | | `video_carousel_Fe9ewP` |
| 6 | `multicolumn` | `column`×4 | H2, H3 | b | | `multicolumn_cReQwD` |
| 7 | `comparison-table` | `row`×8 | none (no heading) | b | drag-scroll | `old_comparison_table_mLp7K4` |
| 8 | `photo-gallery` | as WhyADIY | H2 | | | `real_life_gallery_cBDXVt` |
| 9 | `reviews-wall` | | H2 | 99 cards + button | | `verified_reviews_wall_new_A44Cdr` |
| 10 | `rich-text` | `heading`, `text`, `button` (→ `#form`) | H2 | s | | `rich_text_bJ8wL8` |
| 11 | `faq-tabs` | none | H2 "Frequently Asked Questions" | mo: `faq_category` ×7 → `faq_item` (19) | M: tabs wrap | `tabbed_faq_accordion_wXDX99` |

- **H1:** section setting. **JSON-LD:** BreadcrumbList, FAQPage (all tabs), VideoObject.
- **Interactions:** `#form` smooth-scrolls to the form. · Klaviyo handles validation. The live native form is commented out.
- **Open questions:** SMS-consent disclaimer with no checkbox (TCPA). · The Klaviyo fonts and yellow button are off-brand. Fix them in Klaviyo. · The "World's First" claim.

### Consultation thank-you — URL of the live page using `page.dc-ty-page` (confirm; it must match the Klaviyo redirect) — `templates/page.dc-ty-page.json` (live suffix)
| # | section | blocks | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `image-hero` | `rating`, `heading`, `text` | H1 "Thank You For Your Application" | s. The rating comes from the global setting | M: H1 34 | ThankYou, MThankYou `image_banner_HeJkDJ` |
| 2 | `kit-comparison-cards` | `kit_card`×2 → `feature`×4 each | H2, H3 | product pickers (price). s: badge (card 1 badge is opacity 0, so add a hide toggle) | M: horizontal scroller with a custom scrollbar | `comparison_cards_i9fVnQ` |

- **H1:** section setting.
- **SEO:** set to `noindex` (a thank-you page).
- **JSON-LD:** none beyond the global markup.
- **Open question:** is "Certified Consultant" accurate?

### Contact — `/pages/contact` (confirm) — `templates/page.contact-us.json` (live suffix; Dawn's `page.contact.json` is not used)
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `rich-text` (title) | `heading`, `text` | H1 "Contact Us" | s: heading level h1 | M: H1 34 | Contact, MContact `rich_text_C9Eb3B` |
| 2 | `contact-cards` | `card`×3 (email, phone, chat) | H2 per card | b. Values default to the global `settings.email` / `phone` | D: 3 × 384. M: 1 column | `contact_cards_pEMcBK` |
| 3 | `contact-form` | none | H2 "Or Send Us A Message" | s: intro, labels, button, required mode. Locales for the error and success strings | M: fields 1 column | `contact_form_simple_6gbHac` |
| 4 | `rich-text` | `heading`, `text`, `button` (→ `#chat`) | H2 | s | | `rich_text_bJ8wL8` |

- **H1:** section setting. **JSON-LD:** ContactPage, plus Organization `contactPoint` from the globals.
- **States:** **CoEmpty**: submit pressed with empty fields. · **CoSent**: "Thanks for contacting us…", and the form resets.
- **Open question:** required fields. SpecForms says email only. The prototype requires all four and uses the string "Please fill in the marked fields."

### FAQ — `/pages/faq` (confirm) — `templates/page.faq.json` (live suffix)
| # | section | blocks | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `rich-text` (title) | `heading`, `text`×2 | H1 "Frequently Asked Questions" | s | M: H1 34 | FAQ, MFAQ `rich_text_C9Eb3B` |
| 2 | `contact-cards` | `card`×3 | H2 | as Contact | | `contact_cards_pEMcBK` |
| 3 | `faq-tabs` | none | **heading off**. Questions are buttons or H3 | mo: `faq_category` ×7 (About 3, General 3, Assembly 4, Permit 2, Finance 2, Shipping 3, Warranty 2) | tabs wrap. Padding 8/20 | `tabbed_faq_accordion_wXDX99`. Tab states: FaqAbout, FaqAssembly, FaqFinance, FaqPermit, FaqShipping, FaqWarranty, FaqOpen |
| 4 | `rich-text` | button → `#chat` | H2 | s | | `rich_text_bJ8wL8` |
| 5 | `kit-comparison-cards` | `kit_card`×2 | H2, H3 | products | scroller | `comparison_cards_i9fVnQ` (padding 36) |

- **H1:** section setting.
- **JSON-LD:** FAQPage (all 19 items, even those on hidden tabs), BreadcrumbList.
- **Interactions:** tab switch with a 0.35s fade. Clicking a question opens its answer.
- **Open questions:** "adjustable pedestal feet … 15°" (Tuff Block rule). · "a colour choice" implies more than one composite colour.

### About — `/pages/about` (live link) — `templates/page.about-us.json` (live suffix)
| # | section | blocks | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `image-hero` | `eyebrow`, `heading` (+ underline bar), `text` | H1 "Build It Right, Build It Yourself!" | s: desktop and mobile images | M: different image, H1 34 | About, MAbout `image_banner_HeJkDJ` |
| 2 | `image-with-text` (icon-list) | `icon_item`×2 | H2, H3 | s: eyebrow, H2, image. b: icon (SVG select), title, text | M: stacked | `image_with_text_2_LU9JJA` |
| 3 | `material-selection` (full) | `kit_card`×2 → `check`×3 each | H2, 2 × H3 per card (make the overlay title a `p`) | products. s: badge, overlay title, description | M: stacked | `material_selection_BdHRbe` |

- **H1:** section setting. **JSON-LD:** AboutPage. Organization comes from the layout.
- **Open questions:** "Our cedar" contradicts Southern Yellow Pine. · "No Tools" vs "use a wrench". · "USA-made". · Missing space in "Build.Built".

### Financing — `/pages/deck-financing` (confirm) — `templates/page.deck-financing.json` (live suffix)
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `split-hero` (financing) | `button`×2, price card | H1 "A-DIY Deck Financing & Monthly Payment Plans" | s. Price card: variant picker → `variant.price`. The monthly figure comes from the Affirm promo snippet, not typed text | D: 644 + 644. M: H1 40 | Financing, MFinancing `hero` |
| 2 | `payment-options` | `option_card`×6 | H2, H3 | b: chip label and colour, eyebrow, H3, body, link | D: 3 × 2 grid. M: 1 column | `ways` |
| 3 | `data-table` | `row`×6 | H2 | b: 6 cells per row. s: footnote | M: overflow-x | `compare` |
| 4 | `numbered-steps` | `step`×5 | H2, H3 | b | M: 1 column | `steps` |
| 5 | `faq-accordion` (two-column) | none | H2, H3 | mo: `faq_item` list (13). s: left copy, chat button | M: stacked | `faq` |

- **H1:** section setting. **JSON-LD:** FAQPage, BreadcrumbList.
- **Open questions:** The Affirm card has no body copy. · The split and Reserve links point to the Wood product. Should they go to the split and reserve products? · Lender brand colours. · "$205/mo".

### Partners — `/pages/partners` (confirm) — `templates/page.partners.json` (live suffix)
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `partner-hero` | `button`×2, `quote` | H1 "Send us homeowners. / Or build their deck." (span colour) | s: portal apply and login URLs (global), image (none drawn) | M: stacked | Partners, MPartners `partners` (sub 1) |
| 2 | `partner-tracks` | `track`×2 → `tag`×3 or 4, `check`×4 | H2, H3 | b | M: stacked | `partners` (2) |
| 3 | `partner-steps` | `column`×2 → `step`×3 | H2, H3 (step titles as div → make them H4?) | b | M: stacked | `partners` (3) |
| 4 | `data-table` (tiers) | `tier`×3 | H2 | b: discount %. Price = `s:` variant price × (1 − %), **computed** | M: stacked cards with inline labels | `partners` (4) |
| 5 | `icon-grid` | `item`×6 | H2, H3 | b | M: 1 column | `partners` (5) |
| 6 | `faq-accordion` (summary-only, all closed) | none | H2 | mo: `faq_item` list (8). s: phone and `partners@a-diy.com` (global) | | `partners` (6) |
| 7 | `cta-band` (green) | `button`×2 | H2 | s | | `partners` (7) |

- **H1:** section setting. **JSON-LD:** FAQPage, BreadcrumbList.
- **Open questions:** Type sizes (H1 35, body 9–11px) look like a scaling bug. · "pre-cut" in the hero copy. · The edited Paula Y. quote. · 1,830 vs 1,865. · Two CTAs in a row.

### Data sharing opt-out — `/pages/data-sharing-opt-out` (Shopify-managed; confirm) — `templates/page.policy.json` (new, shared with Warranty)
| # | section | blocks | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `main-policy` | none | H1 = `page.title` "Your privacy choices" (weight 400) | `page.content`. Shopify injects the opt-out form (`pc--`) | M: H1 34 | DataSharing, MDataSharing `main` |

- **H1:** `page.title`. **JSON-LD:** BreadcrumbList.
- **States:** success and error are not drawn. They are Shopify's.
- **Open question:** should the theme style Shopify's confirmation?

### Warranty — `/pages/a-diy-warranty` (live; 11 references) — `templates/page.policy.json`
| # | section | blocks | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1 | `main-policy` | none | H1 `page.title`, then 16 × H3 in the body (no H2) | `page.content` | M: padding 15-px variant | PolicyWarranty, MPolicyWarranty `main` (see 08 §3) |

- **Open questions:** The body was pasted from a PDF (117 `<br>`, `•` used as bullets). Clean it up in admin? · The Deckorators wording vs "25-year A-DIY warranty".

---

## C. Landing pages (no header or footer in the wireframe; full detail in 07 §4–5)

### How to build your own deck — `/pages/how-to-build-your-own-deck` (live link) — `templates/page.how-to-build-a-deck.json` (live suffix), `"layout": "theme.landing"`
| # | section | blocks (type ×count) | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1–3 | `landing-topbar`, `landing-hero` (`button`×2, `glance_row`×n), `trust-strip` | | H1 (3 lines, line 3 `<em>`) | s; rating global (drawn 4.8 / 1765) | D: 572 + 420. M: H1 38 | HowTo, MHowTo `how_to_build_deck_UgzKMb` |
| 4–5 | `landing-split-compare`, `image-strip` (`image`×4) | `point`×n | H2×2 | b | M: 1 column; images 2 columns | ″ |
| 6–10 | `landing-steps` (`step`×5, blue button), `landing-image-text` ×2, `landing-stats` (`stat`×6), `landing-cta-band` | | H2 | s / b | M: 1 column | ″ |
| 11–13 | `landing-reviews` (`review`×6), `landing-stories` (`story`×3), `landing-financing` | | H2 | mo `review`; summary global | M: 1 column | ″ |
| 14–16 | `landing-two-paths`, `landing-faq` (**questions only, no answers exist**), `landing-final-cta` | `path`×2, `button`×2 | H2 | s; mo `faq_item` | M: 1 column | ″ |

- **H1:** section setting.
- **JSON-LD:** BreadcrumbList. FAQPage only once answers exist. HowTo schema is optional (Google no longer shows the rich result).
- **Open questions:** Should the header and footer be hidden? · "pre-cut" in the hero paragraph. · Trustpilot "1765" vs 1,865. · Off-palette blue.

### Why customers choose A-DIY — `/pages/why-customers-choose-adiy` (confirm) — `templates/page.why-customers-choose-adiy.json` (live suffix), `"layout": "theme.landing"`
Same `landing-*` sections as HowTo; wrapper `why_customers_choose_adiy` (WhyCustomers / MWhyCustomers), no images.
| # | section | blocks | heading level | data source | desktop vs mobile | wireframe ref |
|---|---|---|---|---|---|---|
| 1–2 | `landing-topbar`, `landing-hero` | `button`×2 | H1 "Decks Built by / the People / *Who Own Them.*" | s | M: H1 38 | wrapper |
| 3 | `landing-stats` | `stat`×4 | none | b | 4 × 263 → 2 × 171 | ″ |
| 4–5 | `landing-split-compare`, `landing-compare-table` + note | `side`×2, `row`×n | H2, H3×2; H2 | b | M: 1 column / scroll | ″ |
| 6–8 | `landing-cta-band`, `landing-steps` (`step`×5), `landing-crate-grid` (`item`×8) | | H2 | b | D: crate 4 columns | ″ |
| 9–12 | `landing-reviews` (3 + pills), `landing-two-paths`, `landing-faq` (no answers), `landing-final-cta` | | H2 | mo `review`/`faq_item`, s | M: 1 column | ″ |

- **H1:** section setting. **JSON-LD:** BreadcrumbList.
- **Open questions:** as for HowTo, plus "5,000+ homeowners".

---

## D. Totals and cross-page notes
- **17 page types** (4 location/tracking + 13 company/support/landing), about **163 page records** (1 + 48 + 100 + 14). **16 JSON templates**: 15 live suffixes + new `page.policy.json` (DataSharing, Warranty; also Reserve and Accessibility from 08). New layout `layout/theme.landing.liquid`.
- **Board states:** DiWest/DiSearch/DiNone; TrackEmpty/Busy/Found/Day1–4/Day7 + HubInside; CoEmpty/CoSent; Faq* tab states.
- **Shared sections:** consultant-cta-banner (global), video-carousel, comparison-table, which-deck, elevation, how-it-works, faq-accordion, faq-tabs, reviews-wall, photo-gallery, image-hero, rich-text, kit-comparison-cards, material-selection, data-table, cta-band.
- **Globals:** `phone_sales` (786) 358-2872, `phone_support` (551) 220-9220, `email_support`, `email_partners`, `review_avg`/`review_count` (one source; pages show 1,137 / 1,765 / 1,830 / 1,865), partner portal URLs, tracking endpoint.
- **Breadcrumbs:** visible only on Directory, State, City. BreadcrumbList JSON-LD everywhere from one snippet; remove the TinySEO duplicate.
