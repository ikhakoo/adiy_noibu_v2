# 03 – Shop, size and material pages, cart, search, 404

Source: `/home/user/wireframe/*.dc.html` (base files only; `_2/_3` scroll-crops ignored), `canvas.json` notes, spec boards `SpecShop`, `SpecMedia`, `SpecHeader`, `StyleButtons`, `StyleFade`. All copy below is quoted verbatim from the DOM of each artboard (curly quotes, en dashes and `×` kept as in source). All CSS values are the computed values baked into each file's `.q .cNN{}` rules; widths are the 1440 / 390 artboard values. Colours are given as written in the source (`rgb()`), with hex where useful.

Header/footer are not repeated here (see `01-global.md`): every page in this group imports `Header` (desktop, 119 px spacer) / `HeaderM` (phone, 116 px spacer) at the top and `Footer` / `FooterM` at the bottom. `Cart`/`MCart` import the header seeded with one line in the cart (`cart=comp,12 x 12 / Amazon Gray,5700,1`).

---

## 0. Summary tables

### 0.1 Pages → Shopify templates

| Board (desktop / phone) | Canvas title | Proposed template | Why |
|---|---|---|---|
| DeckKits / MDeckKits | Deck kits | `collection.deck-kits.json` (assigned to the "all deck kits" collection that "Shop All", 404 and cart "Continue shopping" link to) | It is the shop landing ("Continue shopping goes to Shop all deck kits", SpecShop). Content is a 2-card comparison, not a product grid, so the template does not render `collection.products`; using a collection keeps the `/collections/…` URL and Shopify collection SEO fields. |
| BySize / MBySize (+ states SzComp, SzK) | Deck kits by size | `page.by-size.json` | The 24 cards are **size × material entries, not products** (store has one wood product and one composite product with size variants – cards link to size pages, product links say "Show more sizes"). Cards must come from a list of `deck_size` metaobjects (each referencing its product variant for price). A collection cannot list 24 cards from 2 products. |
| ByMaterial / MByMaterial | Deck kits by material | `page.by-material.json` | Editorial hub (2 material cards, comparison table, decision cards, reviews). |
| MaterialPage, MaterialComp / MMaterialPage, MMaterialComp | Pressure-treated wood deck kits / Composite deck kits | **one** `page.material.json` used by 2 pages; content from a `deck_material` metaobject referenced by a page metafield (`custom.material`) | Identical section stack (main → crosslink → sizes → kit → layers → video_carousel → tailored → reviews → timeline → faq → CTA); only data differs. |
| SizePage, SizeComp / MSizePage, MSizeComp (+ SzPay state; SizeAll shows all 24) | Size page 12×12 wood / composite | **one** template for all 24 size pages. Preferred: metaobject web pages `templates/metaobject/deck_size.json` (one `deck_size` entry = one page, URL `/pages/<handle>/<entry>`). Fallback: `page.size.json` + page metafield `custom.deck_size` → metaobject. | 24 pages, identical stack (hero → crosslink → numbers → fits → video_carousel → sizes → kit → layers → tailored → reviews → timeline → faq → CTA). Must NOT be 24 products: price, add-to-cart and inventory come from the variant referenced by the entry. Decide against live URLs (redirects) before building. |
| Cart, CartPEmpty / MCart | Cart page / Cart page, empty | `cart.json` (`main-cart-items`, `main-cart-footer`, CTA banner) | Dawn cart restyled. |
| Search, SearchNone / MSearch | Search results for "deck" / no results | `search.json` (`main-search`, CTA banner) | Dawn search restyled. |
| NotFound / MNotFound | Page not found (404) | `404.json` (`main-404`, CTA banner) | |
| SizeAll (extra page) | All 24 size pages, pick any size | not a template – reviewer tool proving one template serves 24 sizes | Uses low-fi `wf.css`; ignore for styling, use for data checks. |

### 0.2 Section reuse map (data-sec → where it appears in the whole wireframe)

Verified by hashing each section's text across all base boards and by comparing class structure / CSS.

| data-sec (this group) | Proposed section file | Used in this group | Also used elsewhere (other groups) |
|---|---|---|---|
| `consultant_cta_banner_qfpJDQ` | `consultant-cta-banner.liquid` | every page here | ~120 boards (all pages except WhyADIY variant). Global – put in footer group or every template. |
| `rich_text_PhdpyR` | `rich-text-intro.liquid` | DeckKits | Same copy "Which deck is right for you?" on State, StateB, City, CityB (location group). |
| `feature_icons_bar_2_QPfVGQ` | `feature-icons-bar.liquid` | DeckKits (static row) / MDeckKits (ticker) | State, StateB, City, CityB. |
| `deck_comparison_rfM8Xr` | `deck-comparison.liquid` | DeckKits only | (State/City show the same intro; check location report for a comparison block.) |
| `video_6dQyqG` | `video-feature.liquid` | DeckKits | ProductWood, ProductComposite, ProductSplit, ProductReserve, SplitComp, ReserveComp (+ phones). |
| `main` (k-sdpc card grid) | `size-card-grid.liquid` | BySize, MaterialPage, MaterialComp | – |
| `main` (ByMaterial) | split into `material-split-cards`, `material-compare-table`, `material-decision-cards`, `kit-promise-band` (or one `material-hub` section with blocks) | ByMaterial | – |
| `reviews` (k-card masonry wall) | `reviews-wall.liquid` | ByMaterial, MaterialPage, MaterialComp, SizePage, SizeComp – **identical 103-card content** | RV, DeckVsPatio (same component, different card subset). |
| `video_carousel` (k-pb) | `video-carousel.liquid` | Material ×2, Size ×2 (same 15 videos, same copy) | State, StateB, City, CityB, DeckVsPatio, RV (different copy/videos). |
| `tailored` | `tailored-space.liquid` | Material ×2, Size ×2 (identical copy) | Product pages (ProductWood/Composite/Split/Reserve, SplitComp, ReserveComp, OldProduct) – same "Tailored to Your Space". |
| `layers` | `deck-layers.liquid` | Material ×2, Size ×2 | RV (same component, different copy). |
| `crosslink` | `material-crosslink.liquid` | Material ×2, Size ×2 | – |
| `sizes` | `size-tiles.liquid` | Material ×2, Size ×2 | – |
| `kit` | `kit-inclusions.liquid` | Material ×2, Size ×2 | name `kit` also on Type*/Floating/DeckVsPatio but **different design** (h2 40/52 #121212 or 56/700 green) – not the same section. |
| `timeline` | `build-timeline.liquid` | Material ×2, Size ×2 | – |
| `faq` (k-sdp aside + accordion) | `faq-aside.liquid` | Material ×2, Size ×2 | name `faq` elsewhere is a different design (State/City centred, RV/Financing 52 px headings, Directory k-dd). |
| `hero` (k-sdp) | `size-hero.liquid` | SizePage, SizeComp | name `hero` elsewhere is a different design. |
| `numbers` | `stat-band.liquid` | SizePage, SizeComp | – |
| `fits` | `fit-ideas.liquid` | SizePage, SizeComp | – |
| `cart-items`, `cart-footer` | `main-cart-items`, `main-cart-footer` | Cart | – |
| `main` (Search) | `main-search` | Search, SearchNone | – |
| `main` (404) | `main-404` | NotFound | – |

### 0.3 H1 count per page (header/footer contain no H1: Header = 2×h2 + 5×h3, Footer = 1×h3 + 4×h4)

| Page | H1 | H1 text | Notes |
|---|---|---|---|
| DeckKits / MDeckKits | **0** | – | **Violates the one-H1 rule.** First heading is `<h2>` "Which deck is right for you?"; second `<h2>` "Every A-DIY deck includes:". Needs a decision (promote first h2 to H1 via setting). Heading order also jumps h2 → h3 (card titles) → h4 (features). |
| BySize | 1 | Deck Kits by Size | 24 card titles are `<h2>` (+ CTA h2). |
| ByMaterial | 1 | Deck Kits by Material | |
| MaterialPage | 1 | Pressure-Treated Wood Deck Kits | 15 card `<h2>` titles before the section h2s. |
| MaterialComp | 1 | Composite Deck Kits | |
| SizePage | 1 | 12×12 Pressure-Treated Deck | |
| SizeComp | 1 | 12×12 Composite Deck | |
| Cart | 1 | Your cart | Empty state replaces it with H1 "Your cart is empty" (only one at a time). |
| Search / SearchNone | 1 | Search results | "Filter:", "Sort by:", "4 results" are `<h2>`. |
| NotFound | 1 | Page not found | |
| SizeAll | 1 | {{ n }} {{ mat }} Deck | low-fi board |

---

## 1. Deck kits — `DeckKits` (1440×4044) / `MDeckKits` (390×4740)

Template: `collection.deck-kits.json`. Order: Header → `rich_text_PhdpyR` → `feature_icons_bar_2_QPfVGQ` → `deck_comparison_rfM8Xr` → `video_6dQyqG` → `consultant_cta_banner_qfpJDQ` → Footer.

### 1.1 `rich_text_PhdpyR` – intro (section `rich-text-intro`)
Copy:
- `<h2>` Which deck is right for you?
- `<p>` Wood or composite. Two ways to make it yours. One remarkably simple way to build it.
- `<h2><strong>` Every A-DIY deck includes:

Desktop: band bg `rgb(247,249,250)` (#F7F9FA), padding 40px top / 8px bottom; container margin 0 20px + padding 0 50px (1300 inner); text column 780px centred, `text-align:center`. h2 40px/52px, 600, #121212, letter-spacing normal; p margin-top 20px (body 18px/32.4px, rgba(18,18,18,.75)); 2nd h2 margin-top 20px.
Phone: padding 30px/6px; column 320px; 1st h2 28px/36.4px; 2nd h2 22px/28.6px.

### 1.2 `feature_icons_bar_2_QPfVGQ` – 5 icon + two-line items (section `feature-icons-bar`, blocks `item`)
Items (icon image `image_picker`, line 1 weight 500, line 2 weight 400):
1. Engineered for / 15,000+ lbs
2. Assembles in a / few hours
3. Grade 1 Treated & / Kiln-Dried Lumber
4. Professional-grade / structural system
5. 5-year structural / warranty

(alt text in source = line 1.) Desktop: outer bg `rgb(248,248,248)`, padding 10px 0, height 102.5px; inner pill bg `rgb(233,233,233)`, radius 16px, padding 24px 30px, flex `space-around`, gap 20px; item gap 12px; icon 32×32 contain; text 13px/16.25px #111, line 2 margin-top 2px.
Phone: padding 20px 0, height 74.5px, 15px side padding; **ticker**: items duplicated (10 shown), `white-space:nowrap`, gap 40px, track translated (frozen at −373.66px in the board) → horizontal marquee. Build as CSS animation, `prefers-reduced-motion` stop.

### 1.3 `deck_comparison_rfM8Xr` – 2 deck cards (section `deck-comparison`, blocks `card` + `feature`)
Card 1 (bg white):
- badge "Best Selling" (rendered with `opacity:0` – invisible placeholder that keeps alignment; badge bg `rgb(238,238,235)`, text #000)
- `<h3>` "Wood Deck Kit " (trailing space in source)
- "From" "$3,699.00"
- "Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried."
- button "SHOP NOW →" → ProductWood
- image alt "Wood Deck Kit"
- features (icon 40×40 + `<h4>` + p):
  - Real wood beauty — Authentic Southern Yellow Pine with the warmth, texture, and character only real wood can offer.
  - Kiln-dried, pressure-treated lumber — Grade 1 lumber engineered to help reduce warping, twisting, and shrinking over time.
  - Finish it your way — Can be stained or sealed to match your home, your backyard, and your style.
  - Lower upfront investment — A more budget-friendly way to get a professional-grade deck system.
  - Ongoing maintenance required — Best for homeowners who don’t mind occasional sealing, staining, and upkeep.
  - Best for: — Homeowners who want the natural look of real wood and more flexibility at a lower starting price.

Card 2 (bg `rgb(235,236,235)`):
- badge "LOW MAINTENANCE" (bg `rgb(27,61,47)` #1B3D2F, white)
- `<h3>` "Composite Deck Kit" — "From" "$5,700.00" — "Engineered For Lasting Beauty." — "SHOP NOW →" → ProductComposite — image alt "Composite Deck Kit"
- features:
  - Premium wood-inspired finish — Rich, natural-looking colors designed to deliver the look of wood with a more refined finish.
  - Low-maintenance surface — No sanding, staining, or sealing required
  - Fade and splinter resistant — Built to stay beautiful season after season with less upkeep.
  - 25-Year Warranty — Structural, stain & fade warranty on composite boards.
  - Premium long-term ownership — A higher-end option for homeowners who want less maintenance and more convenience.
  - Best for: — Homeowners who want the look of wood without the regular upkeep.

Desktop: band bg #F7F9FA, padding 36px 0; grid 2 × 637.5px, gap 25px; card radius 16px, shadow `rgba(0,0,0,.03) 0 4px 12px`, height 1637px; card head padding 30px 0, centred. Badge span padding 8px 14px, radius 4px, 12px/21.6px, letter-spacing .5px, uppercase, margin-bottom 12px. h3 22px/28.6px 400 #000, mb 10px. Price row flex gap 8px, 16px/28.8px, mb 12px. Tagline 12px/16.8px `rgb(85,85,85)`, mb 20px. Button: 255px wide, padding 12px 30px, radius 6px, bg `rgb(27,61,47)`, white 13px/23.4px, letter-spacing 1px, gap 5px. Image 637.5×458.2 cover, mb 35px. Feature list padding 0 50px, column gap 25px; feature: icon 40×40 (mb 8px), h4 17px/22.1px 700 #000 mb 4px, p 16px/22.4px #000.
Hover (button): bg #000, `box-shadow: rgb(43,79,66) 0 0 10px, #000 0 0 2px, rgba(43,79,66,.6) 0 0 30px`, translateY(−2px). Pressed (StyleButtons): scale(.98) brightness(.88).
Phone: band padding 27px 0; cards become a **horizontal scroller** (cards 310.19px wide, gap 15px, height 1427px; image 310×222.9) with a custom scrollbar below (track 360px, bg `rgb(224,224,224)`, radius 9999px, margin-top 25px; thumb `rgb(27,61,47)`, 199.7px). h4 15px/19.5px.

### 1.4 `video_6dQyqG` – "A Real Deck. Made Simple." (section `video-feature`; shared with product pages)
- `<h2>` A Real Deck. Made Simple.
- `<p>` Every part is engineered to fit before it reaches your door. All that’s left is to unpack, assemble, and enjoy.
- poster image + play button (button aria-label "Load video: A Real Deck. Made Simple.")

Desktop: bg `rgb(58,105,88)` (#3A6958), padding 36px 0 52px, centred; h2 40px/52px 600 white; text wrapper margin 10px 0 20px, p 18px/32.4px white. Media 1398×600, radius 20px, poster cover; play disc 62px white circle, icon 18×20 #121212. Hover: progress line scaleX(1).
Phone: padding 27px 0 39px; h2 28px/36.4px; media 388px wide.

### 1.5 `consultant_cta_banner_qfpJDQ` (global, same on every page here)
- `<h2>` Not sure what your space needs?
- `<p>` Whatever your space calls for, our team can help you plan it right.
- button "Talk to an Expert" → `#chat` (opens chat widget)

Desktop: outer bg `rgb(26,29,26)`, padding 36px 0; inner box bg `rgb(35,39,35)`, 1px border `rgb(46,51,46)`, radius 12px, padding 40px 50px, flex space-between gap 20px. h2 40px/52px 600 white, letter-spacing −0.4px, mb 8px. p 18px/27px `rgb(150,128,104)` (brown – off palette). Button padding 14px 28px, radius 8px, bg `rgb(27,77,62)` (#1B4D3E), 14px/25.2px 500 white; hover as §1.3.
Phone: padding 27px 0; h2 28px/36.4px, letter-spacing −0.28px, centred, 308px.

---

## 2. Deck kits by size — `BySize` (1440×4442) / `MBySize` (390×8000), states `SzComp`, `SzK`

Template: `page.by-size.json`. Order: Header → `main` (size-card-grid) → CTA → Footer.
States: `SzComp` = BySize main with tab 3 "Composite" clicked; `SzK` = tab 4 "Compact series" clicked. Note `n-SzComp`: "The tabs filter the cards and change the count."

### 2.1 `main` – `size-card-grid` (shared with MaterialPage/MaterialComp)
Header copy:
- eyebrow `<p>` "Shop by size"
- `<h1>` Deck Kits by Size
- desc: "Every A-DIY deck kit, size by size. Pressure-treated wood from 6x12 to 16x28, composite from 12x12 to 16x28 — each one engineered to fit, delivered in 10–14 business days and built with just a drill."
- 4 USP tiles (svg icon in 40px circle + strong + small):
  - Delivered in 10–14 days / Packed in order of use
  - Built with just a drill / No cutting, no measuring
  - Engineered to fit / Footings and hardware included
  - Free design help / Talk to a deck specialist
- Tabs (aria-label "Filter deck kits"): "All sizes" 24 · "Pressure-treated wood" 15 · "Composite" 9 · "Compact series" 6
- Sort `<select>` options (from wireframe script): Recommended · Price: low to high · Price: high to low · Size: small to large · Size: large to small
- count: "24" "deck kits"

Cards (all `<h2>` titles linking to the size page; foot shows now-price, struck was-price, "with code **WINTER**", round arrow button):

| # | Title | Material label | Badges | sq ft | Build | Now | Was | Swatches |
|---|---|---|---|---|---|---|---|---|
| 1 | 12×12 Wood Deck Kit | Pressure-treated wood | Save $500 | 144 sq ft | Builds in 8–16 hrs | $4,399 | $4,899 | – |
| 2 | 12×18 Wood Deck Kit | Pressure-treated wood | Save $500 | 216 sq ft | Builds in 8–16 hrs | $5,469 | $5,969 | – |
| 3 | 12×20 Wood Deck Kit | Pressure-treated wood | Save $500 | 240 sq ft | Builds in 8–16 hrs | $6,100 | $6,600 | – |
| 4 | 12×24 Wood Deck Kit | Pressure-treated wood | Save $500 | 288 sq ft | Builds in a weekend | $6,799 | $7,299 | – |
| 5 | 12×28 Wood Deck Kit | Pressure-treated wood | Save $500 | 336 sq ft | Builds in a weekend | $7,799 | $8,299 | – |
| 6 | 16×16 Wood Deck Kit | Pressure-treated wood | Save $500 | 256 sq ft | Builds in a weekend | $5,799 | $6,299 | – |
| 7 | 16×20 Wood Deck Kit | Pressure-treated wood | Save $500 | 320 sq ft | Builds in a weekend | $7,100 | $7,600 | – |
| 8 | 16×24 Wood Deck Kit | Pressure-treated wood | Save $500 | 384 sq ft | Builds in a weekend | $8,499 | $8,999 | – |
| 9 | 16×28 Wood Deck Kit | Pressure-treated wood | Save $500 | 448 sq ft | Builds in a weekend | $9,699 | $10,199 | – |
| 10 | 12×12 Composite Deck Kit | Composite | Save $500 | 144 sq ft | Builds in 8–16 hrs | $5,200 | $5,700 | Amazon Gray (selected) · Forest Wood |
| 11 | 12×16 Composite Deck Kit | Composite | Save $500 | 192 sq ft | Builds in 8–16 hrs | $6,100 | $6,600 | same |
| 12 | 12×20 Composite Deck Kit | Composite | Save $500 | 240 sq ft | Builds in 8–16 hrs | $8,100 | $8,600 | same |
| 13 | 12×24 Composite Deck Kit | Composite | Save $500 | 288 sq ft | Builds in a weekend | $9,100 | $9,600 | same |
| 14 | 12×28 Composite Deck Kit | Composite | Save $500 | 336 sq ft | Builds in a weekend | $9,799 | $10,299 | same |
| 15 | 16×16 Composite Deck Kit | Composite | Save $500 | 256 sq ft | Builds in a weekend | $7,699 | $8,199 | same |
| 16 | 16×20 Composite Deck Kit | Composite | Save $500 | 320 sq ft | Builds in a weekend | $9,699 | $10,199 | same |
| 17 | 16×24 Composite Deck Kit | Composite | Save $500 | 384 sq ft | Builds in a weekend | $10,799 | $11,299 | same |
| 18 | 16×28 Composite Deck Kit | Composite | Save $500 | 448 sq ft | Builds in a weekend | $12,299 | $12,799 | same |
| 19 | 6×12 Wood Deck Kit | Pressure-treated wood | Compact | 72 sq ft | Builds in a day | $3,699 | – | – |
| 20 | 6×16 Wood Deck Kit | Pressure-treated wood | Compact | 96 sq ft | Builds in a day | $3,899 | – | – |
| 21 | 6×20 Wood Deck Kit | Pressure-treated wood | Compact | 120 sq ft | Builds in a day | $3,999 | – | – |
| 22 | 8×12 Wood Deck Kit | Pressure-treated wood | Compact | 96 sq ft | Builds in a day | $3,799 | – | – |
| 23 | 8×16 Wood Deck Kit | Pressure-treated wood | Compact | 128 sq ft | Builds in a day | $3,999 | – | – |
| 24 | 8×20 Wood Deck Kit | Pressure-treated wood | Save $500 · Compact | 160 sq ft | Builds in a day | $4,299 | $4,799 | – |

Card image alts (verbatim): wood 12×12 & 12×18 "A-DIY pressure-treated wood deck kit with outdoor sofa set behind a house"; wood 12×20–16×28 "A-DIY pressure-treated kiln-dried wood deck kit behind a house"; composite 12×12 & 12×16 "A-DIY gray composite deck kit with outdoor sofa set behind a house"; composite 12×20–16×28 "A-DIY gray composite deck kit behind a house"; 6×12 "Render of a pressure-treated wood deck at the front entrance of a house"; 6×16 "Render of a pressure-treated wood deck beside a stepping-stone path at a cottage"; 6×20 and 8×20 "Render of a pressure-treated wood deck with bistro chairs outside French doors" (same image file for both); 8×12 "Render of a freestanding wood deck outside a sliding door on a green lawn"; 8×16 "Render of a low wood deck outside floor-to-ceiling windows overlooking a lawn".
Compact cards without discount show no was-price, no "with code WINTER" (SpecShop: "Save $500 and the old price are left out when the size has no discount.").

Desktop layout: band bg `rgb(250,249,246)` (#FAF9F6), text `rgb(32,34,29)` (#20221D), padding 56px 0 88px; container 1282px (margin 0 79px). Header column gap 32px, mb 40px; intro 760px, gap 14px. Eyebrow 13px/16.9px 500, letter-spacing 1.6px, uppercase, #194636. H1 48px/52.8px 600. Desc 18px/28.8px `rgb(79,69,63)`. USP grid 4 × 311.5px, gap 12px; tile padding 16px 18px, radius 12px, white, (MaterialPage: 1px border `rgb(228,226,221)`), gap 14px; icon circle 40px bg `rgb(222,233,224)`, icon 20px #194636; strong 15px/19.5px 600; small 13px/18.2px `rgb(122,113,107)`.
Toolbar: flex space-between, padding-bottom 20px, gap 16px. Tabs gap 8px, height 44px; tab padding 10px 16px, radius 999px, 1px border `rgb(228,226,221)`, 14px/14px, gap 8px; active bg #194636 white, count pill bg rgba(255,255,255,.18); inactive bg white, count pill bg `rgb(245,243,238)` colour `rgb(122,113,107)`, 12px, padding 0 6px. Tab hover: border-color #194636. Sort select 173px, padding 11px 40px 11px 16px, radius 999px, 14px, custom chevron. Count 14px/25.2px `rgb(122,113,107)`, margin 18px 0 20px.
Grid 4 × 302.5px, gap 24px. Card: 1px border `rgb(228,226,221)`, radius 14px, white, overflow hidden, height 399.5px. Media 300.5×187.8 bg `rgb(245,243,238)`, image cover. Badges abs top 12 left 12, gap 6px: sale badge bg `rgb(233,185,73)` (#E9B949), 12px/12px 600, padding 6px 10px, radius 999px; "Compact" badge bg rgba(255,255,255,.92), 500. Body padding 18px 18px 20px, gap 10px. Material label 11px/14.3px 500 uppercase, letter-spacing 1.5px, `rgb(92,104,98)`. Title h2 20px/24px 600 (link stretched over card). Specs 14px/25.2px `rgb(79,69,63)`, column-gap 16px, icons 18/16px #194636. Swatch pill: padding 4px 10px 4px 4px, radius 999px, 12px, dot 18px with gradient (Amazon Gray `rgb(167,169,168)→rgb(127,131,130)`, Forest Wood `rgb(138,98,72)→rgb(95,65,49)`); selected border #20221D, other border `rgb(228,226,221)`. Foot: border-top 1px `rgb(228,226,221)`, padding-top 14px; now 22px/39.6px 600; was 14px `rgb(122,113,107)` struck; code line 12px/21.6px #194636 with **WINTER** 600 letter-spacing .8px; arrow button 40px circle #194636 white.
Card hover: border `rgb(211,208,200)`, shadow `rgba(32,34,29,.1) 0 14px 32px`, translateY(−3px); image scale(1.04) (0.5s); arrow bg #123426 + translate(3px). Whole card clickable. Swatch click moves the outline (`2px solid #194636`).
Phone: padding 40px 0 64px; container 358px; H1 30px/33px; desc line-height 25.6px; USPs 2 × 175px, gap 8px, tile column layout padding 14px; toolbar stacked (border-bottom 1px), tabs horizontally scrollable (bleed −16px), select full width 358px; grid 1 column 358px gap 16px; card media 356×222.5.

Interactions: tabs filter (All / wood / composite / compact = width < 12) and update the count; sort re-orders; empty result copy (SpecShop): "“No deck kits to show yet.”". SpecShop sort spec differs from the script – see §10.

---

## 3. Deck kits by material — `ByMaterial` (1440×5153) / `MByMaterial` (390×4075)

Template: `page.by-material.json`. Order: Header → `main` → `reviews` → CTA → Footer.

### 3.1 `main` (one data-sec, four visual blocks)
Header: eyebrow "Shop by material" · `<h1>` Deck Kits by Material · "Choose the deck board that suits your yard: pressure-treated wood or low-maintenance composite. Every A-DIY kit is engineered to fit, delivered in 10–14 business days and built with just a drill."

Material cards (whole card is a link):
1. → MaterialPage · image alt "Customer-built A-DIY pressure-treated wood deck with black railing and steps" · pill "Real timber" · title "Pressure-Treated Wood Deck Kits" · "From $3,699 · 15 sizes" · button "Shop pressure-treated kits"
2. → MaterialComp · alt "Customer assembling an A-DIY gray composite deck with a drill" · pill "Low upkeep" · "Composite Deck Kits" · "From $5,700 · 9 sizes" · "Shop composite kits"

Comparison: eyebrow "Side by side" · `<h2>` How the two deck kits differ · table (header cells link to the material pages):

| (row) | Pressure-treated wood | Composite |
|---|---|---|
| Starting price | From $3,699 | From $5,700 |
| Sizes | 15 sizes | 9 sizes |
| What you walk on | Real Southern Yellow Pine boards, pre-sealed, with a picture-frame border | Composite boards in Amazon Gray or Forest Wood, with a picture-frame border |
| Color | Stain or seal it whatever shade suits your house | Two factory colors made to resist fading and stains |
| Upkeep | Clean it and re-seal or re-stain it from time to time | Wash it down; no sanding, staining or sealing |
| Underneath | Grade 1 Southern Yellow Pine, pressure-treated, kiln-dried | Grade 1 Southern Yellow Pine, pressure-treated, kiln-dried |
| Warranty | 5-year structural warranty | 25-year warranty on the composite boards; 5-year structural warranty |
| Compact sizes (6 or 8 ft wide) | Yes: 6×12, 6×16, 6×20, 8×12, 8×16, 8×20 | Not offered; composite starts at 12×12 |

Decision cards: `<h2>` Still deciding? ·
- `<h3>` Go with pressure-treated if… — You love the grain, smell and feel of real timber · You want to stain it to match your house or fence · You want the lowest starting price · You only have room for a 6- or 8-foot-wide deck — button "Shop pressure-treated kits"
- `<h3>` Go with composite if… — You would rather spend weekends on the deck than refinishing it · You want a color that stays put without re-staining · You want a 25-year warranty on the boards · You are planning a 12×12 or larger — button "Shop composite kits"

Green band: `<h2>` Whichever you pick, every kit comes with — The same engineered frame / 2×8 joists and 6×6 beams in kiln-dried, pressure-treated pine · Foundation and hardware / Tuff Block footings, galvanized brackets and screws in the crate · A drill, nothing else / No measuring or cutting; step-by-step instructions and a 3D app · One crate to your curb / LTL freight, typically 10–14 business days

Desktop: band #FAF9F6, padding 56px 0 96px, container 1282px. Header centred 760px, gap 14px, mb 40px; H1 52px/56.16px 600. Cards grid 2 × 633px, gap 16px; card 633×520, radius 20px, image cover (z −2), gradient overlay `linear-gradient(rgba(18,52,38,0) 35%, rgba(18,52,38,.86))` wood / `rgba(32,34,29,…)` composite; content padding 36px, gap 8px, white; pill padding 6px 12px radius 999px bg rgba(255,255,255,.18) blur(6px) 12px 600 uppercase ls 1.2px; title 36px/39.6px 600; meta 17px/30.6px opacity .92; button pill white, padding 14px 22px, 15px 600, text #20221D, margin-top 10px. Hover: image scale(1.04) 0.6s.
Comparison section margin-top 88px; head gap 10px mb 32px; h2 40px/48px 600; table 1282px, 1px border `rgb(228,226,221)`, radius 18px, columns 276 / 502 / 502; label cells padding 18px 24px 15px 600; header cells padding 22px 24px 17px 600 bg `rgb(243,231,216)` (wood) / `rgb(227,232,229)` (composite); body cells 15px/22.5px `rgb(79,69,63)` bg `rgb(251,246,240)` / `rgb(243,245,244)`; row border-top 1px.
Decision cards 2 × 633px gap 16px, padding 32px, border 6px top + 1px, top colour `rgb(196,164,132)` (wood) / `rgb(138,143,140)` (composite), radius 18px, gap 18px; h3 24px/28.8px 600; list 16px/24px gap 12px; button padding 18px 32px radius 6px #194636 15px uppercase ls 1px; hover bg #123426.
Green band margin-top 88px, padding 40px, radius 20px, #194636 white; h2 26px/31.2px 600 centred mb 28px; 4 × 282.5px gap 24px; icon circle 44px rgba(255,255,255,.12); strong 16px/24px 600; text rgba(255,255,255,.82) 15px/22.5px.
Phone: padding 40px 0 64px, container 342px; H1 36px/38.88px; cards 1 column 342×360 radius 16px; sections margin-top 56px; h2 32px/38.4px; table becomes 2 × 170px with the row label spanning above (label padding 18px 16px 6px, 14px; cells padding 18px 16px, 14px/21px; material name repeated in each cell instead of header links); decision cards padding 24px; band padding 28px 20px, list 1 column gap 18px.

### 3.2 `reviews` – reviews wall (section `reviews-wall`) – see §9 (shared, identical on 5 pages here).

---

## 4. Material pages — `MaterialPage` (1440×6482) & `MaterialComp` (1440×6207) / phones

Template: `page.material.json` (one template). Order: Header → `main` → `crosslink` → `sizes` → `kit` → `layers` → `video_carousel` → `tailored` → `reviews` → `timeline` → `faq` → CTA → Footer.

### 4.1 `main` – `size-card-grid` (same section as BySize, filtered to one material)
| | Pressure-treated (MaterialPage) | Composite (MaterialComp) |
|---|---|---|
| eyebrow (link → ByMaterial) | Shop by material | Shop by material |
| `<h1>` | Pressure-Treated Wood Deck Kits | Composite Deck Kits |
| desc | Build your own pressure-treated wood deck with A-DIY. Every kit is professionally engineered from Grade 1 Southern Yellow Pine, kiln-dried and pressure-treated, with every component prepared to fit together. Choose from 15 sizes, from a 6×12 compact deck to a 16×28, delivered in 10–14 business days and assembled with just a drill. | Build your own composite deck with A-DIY. Every kit pairs fade and stain resistant composite boards in Amazon Gray or Forest Wood with an engineered, kiln-dried pressure-treated frame, with every component prepared to fit together. Choose from 9 sizes, from 12×12 to 16×28, delivered in 10–14 business days and assembled with just a drill. |
| USPs | same 4 as BySize | same 4 |
| tabs | All sizes 15 · Compact series 6 | All sizes 9 (one tab only) |
| count | 15 deck kits | 9 deck kits |
| cards | BySize cards 1–9 + 19–24 (same order, same copy/prices) | BySize cards 10–18 |

Layout identical to §2.1 except: tiles have 1px border; toolbar has border-bottom 1px `rgb(228,226,221)`; count margin 0. Phone identical to MBySize.

### 4.2 `crosslink` (section `material-crosslink`)
| | MaterialPage | MaterialComp |
|---|---|---|
| image alt | A-DIY composite deck in Amazon Gray with lounge chairs | A-DIY pressure-treated wood deck with an outdoor sofa set and umbrella |
| eyebrow | Prefer low maintenance? | Prefer real wood? |
| `<h2>` | A-DIY composite deck kits come in 9 sizes | A-DIY pressure-treated deck kits come in 15 sizes |
| text | From $5,700 · Amazon Gray or Forest Wood · fade and stain resistant · 25-year warranty on the composite boards. Same engineered frame, same build. | From $3,699 · Grade 1 Southern Yellow Pine, kiln-dried and pressure-treated · stain it to match your home · 5-year structural warranty. Same engineered frame, same build. |
| button | Shop composite deck kits → MaterialComp | Shop pressure-treated deck kits → MaterialPage |

Desktop: band #FAF9F6 padding 40px 0; box grid 295px / 985px, 1px border `rgb(228,226,221)`, radius 12px, white, height 223.25px; image cover pos 50% 55% bg `rgb(245,243,238)`; content padding 20px flex gap 20px; eyebrow 12px/15.6px 500 uppercase ls 1.5px #194636; h2 24px/28.8px 500 ls .3px; text 15px/21px `rgb(79,69,63)`; text column gap 8px; button padding 14px 20px, 1px border #194636, radius 6px, bg #194636, 15px uppercase ls 1px, arrow 18px; hover bg/border #123426. Phone: single column 340px, image 340×148.75, h2 24px.

### 4.3 `sizes` (section `size-tiles`)
- eyebrow "Find your fit" · `<h2>` Shop Pressure-Treated Deck Kits by Size / Shop Composite Deck Kits by Size · "Every size has its own page: what fits on it, what ships in the kit, how long it takes to build and what it costs."
- `<h3>` Standard series — tiles (size + sq ft, link → size page): wood 12 × 12 144 sq ft · 12 × 18 216 · 12 × 20 240 · 12 × 24 288 · 12 × 28 336 · 16 × 16 256 · 16 × 20 320 · 16 × 24 384 · 16 × 28 448; composite: 12 × 12 · 12 × 16 192 · 12 × 20 · 12 × 24 · 12 × 28 · 16 × 16 · 16 × 20 · 16 × 24 · 16 × 28
- `<h3>` Compact series (wood only) — 6 × 12 72 sq ft · 6 × 16 96 · 6 × 20 120 · 8 × 12 96 · 8 × 16 128 · 8 × 20 160
- green CTA box: `<h3>` Don’t see your size? We build many more. · "Plenty of sizes aren’t listed here. Chat with a deck specialist to find out what we can build for your yard." · button "Chat now" → #chat

Desktop: band #FAF9F6 padding 112px 0, column gap 48px; intro 880px gap 16px (eyebrow 13px #194636; h2 40px/48px 600; p 18px/28.8px `rgb(79,69,63)`). Group h3 12px/15.6px 500 uppercase ls 1.5px #194636 with a 1px rule `rgb(228,226,221)` filling the line (gap 16px). Tile grid 3 × 416.66px gap 16px; tile padding 18px 22px, 1px border `rgb(228,226,221)`, radius 12px, white, gap 20px; contains a 90×54 SVG drawing of the deck footprint (proportional rectangle), size 24px/26.4px 500 ls .3px, sq ft 13px/16.9px `rgb(122,113,107)`, 30px round arrow (1px border, #194636 icon). Hover: border #194636 + `rgba(25,70,54,.08) 0 2px 10px`. CTA box padding 36px 44px, radius 12px, #194636, gap 32px; h3 28px/33.6px 600; p 16px/24.8px `rgb(207,217,211)`; button white, 1px border #20221D, padding 18px 32px, radius 6px, 15px uppercase ls 1px, text #20221D; hover bg/border #20221D white.
Phone: padding 72px 0; h2 32px/38.4px; tiles 1 column 342px; CTA h3 28px/33.6px.

### 4.4 `kit` (section `kit-inclusions`)
| | MaterialPage | MaterialComp |
|---|---|---|
| image alt | Engineered lumber pieces from an A-DIY deck kit | (same image/alt) |
| eyebrow | Kit inclusions | Kit inclusions |
| `<h2>` | What’s Included in an A-DIY Pressure-Treated Deck Kit? | What’s Included in an A-DIY Composite Deck Kit? |
| text | Every A-DIY pressure-treated deck kit is supplied as an engineered system with prepared wood components, structural connections, and guided assembly instructions. What materials do you need to build a wood deck? A traditional build needs decking boards, joists, beams, structural connectors, fasteners and a foundation. Each kit supplies all of them, so you add a drill and prepare the site. | Every A-DIY composite deck kit is supplied as an engineered system with composite deck boards, prepared pressure-treated frame components, structural connections, and guided assembly instructions. What materials do you need to build a composite deck? A traditional build needs decking boards, joists, beams, structural connectors, fasteners and a foundation. Each kit supplies all of them, so you add a drill and prepare the site. |
| button | Choose your size → #sizes | Choose your size → #sizes |

`<h3>` In the crate — items (`<h4>` + p, 67px icon tile):
- wood: Engineered Wood Components — Grade 1 Southern Yellow Pine beams, joists and deck boards, kiln-dried and pressure-treated, cut to fit. · Structural Hardware — Galvanized metal brackets, connectors and screws that join the frame and fasten the boards. · Deck Foundation — Tuff Block foundation blocks carry the beams on prepared, level ground, subject to your site. · Assembly Instructions — Step-by-step instructions and a 3D instructional app guide each stage of the build.
- composite: Composite Deck Boards — Fade, stain and moisture resistant boards in Amazon Gray or Forest Wood, with a 25-year warranty. · Engineered Frame Lumber — Premium Grade 1, kiln-dried and pressure-treated substructure beneath the boards. · then the same Structural Hardware / Deck Foundation / Assembly Instructions (5 items).

`<h3>` Pressure-Treated deck kit specifications / Composite deck kit specifications — 2-column `<dl>`:
- wood: Sizes — 15: 12×12, 12×18, 12×20, 12×24, 12×28, 16×16, 16×20, 16×24, 16×28, plus compact 6×12, 6×16, 6×20, 8×12, 8×16, 8×20 · Product type — DIY pressure-treated wood deck, supplied as an engineered deck system · Material — Grade 1 Southern Yellow Pine, pressure-treated, kiln-dried · Decking — 5.5 in. pre-sealed boards with a picture-frame border · Joists — 2×8, set 13–14 in. on center · Beams — 6×6 · Foundation — Tuff Block foundation blocks (included) · Hardware — Galvanized screws and metal brackets · Standard height — 15–17 in. off the ground · Tools needed — A power drill (drill bit included) · Delivery — One crate by LTL ground freight, typically 10–14 business days · Warranty — 5-year structural warranty · Not included — Power drill, site preparation, and optional steps, railings or taller post kits
- composite: Sizes — 9: 12×12, 12×16, 12×20, 12×24, 12×28, 16×16, 16×20, 16×24, 16×28 · Product type — DIY composite deck, supplied as an engineered deck system · Decking — Composite deck boards, Amazon Gray or Forest Wood, fade and stain resistant, with a picture-frame border · Frame — Grade 1 Southern Yellow Pine, pressure-treated, kiln-dried · Joists · Beams · Foundation · Hardware · Standard height · Tools needed · Delivery (same as wood) · Warranty — 25-year warranty on the composite boards; 5-year structural warranty · Not included (same)

Desktop: band `rgb(236,232,228)` (#ECE8E4) padding 112px 0, gap 30px; top grid 2 × 605px gap 72px centred; image 605×454 radius 12px pos 40% 50%; text column gap 24px (inner gap 16px; h2 40px/48px 600). Button padding 18px 32px #194636 radius 6px 15px uppercase ls 1px; hover #123426. Crate list grid 4 × 310.75px gap 13px; item padding 7px, 1px border `rgb(229,229,229)`, radius 14px, white, gap 7px; icon tile 67×67 radius 14px bg `rgb(245,244,242)`; h4 13px/16.25px 600 ls .6px #111; p 11.8px/18.29px 300. Spec box padding 32px 36px 28px, 1px border, radius 12px, white, gap 20px; dl grid 2 × 580px column-gap 48px; row padding 12px 0, 1px bottom border `rgb(228,226,221)` (last rows none), 15px/21px, gap 16px; dt 180px 500; dd `rgb(79,69,63)`.
Phone: padding 72px 0; stacked; image 342×256.6; h2 32px/38.4px; crate list 1 column; spec dl 1 column 300px.

### 4.5 `layers` (section `deck-layers`; also RV)
- eyebrow "What’s under a deck matters more than what’s on top" · `<h2>` How Is an A-DIY Pressure-Treated Deck Built? / How Is an A-DIY Composite Deck Built?
- text wood: "A pressure-treated wood deck relies on a properly designed foundation and structural framing system. How does an A-DIY deck frame work? The deck boards sit on 2×8 joists, the joists rest on 6×6 beams, and the beams carry the load down to the Tuff Block foundation. Spacing and connections follow A-DIY's engineered design; check local building requirements for your site."
- text composite: "A composite deck relies on a properly designed foundation and structural framing system. How does an A-DIY composite deck frame work? The composite deck boards sit on 2×8 pressure-treated joists, the joists rest on 6×6 beams, and the beams carry the load down to the Tuff Block foundation. Spacing and connections follow A-DIY's engineered design; check local building requirements for your site."
- image alt "Exploded diagram of an A-DIY pressure-treated deck showing deck boards, frame, joists, beams and Tuff Block footings" / "Exploded diagram of an A-DIY composite deck showing deck boards, frame, joists, beams and Tuff Block footings" (same image file)
- numbered `<h3>` list: 01 Decking — "Pressure-treated, kiln-dried boards you walk on" (composite: "Composite boards in Amazon Gray or Forest Wood, fade and stain resistant") · 02 Frame — Rim and galvanized brackets that keep it square · 03 Joists — 2×8, set 13–14" apart, carry the boards · 04 Beams — 6×6, notched; carry the joists down · 05 Footings — Tuff Block foundation spreads the load to the ground. In-ground footings, sono tubes or helical piles can also be used.

Desktop: white band padding 112px 0, gap 50px; head 820px centred gap 16px. Diagram grid 550px / 420px gap 90px (1060px, margin 0 111px). 5 hotspot dots on the image (16px #194636, ring `0 0 0 3px #fff, 0 0 0 4px #194636`, at top/left 75.08/456.5, 154.88/473, 239.34/467.5, 286.28/484, 342.61/473) joined to the list by an absolutely positioned SVG overlay of leader lines (1060×584). List gap 26px; li padding 10px gap 16px; number disc 57px, 6px border `rgb(222,233,224)`, bg #194636, 19px/34.2px 600 white; h3 24px/30px 700 #194636; p 18px/24.3px `rgb(92,104,98)`.
Phone: padding 72px 0; image 342×291.5 on top; list rows with top/bottom 1px borders, padding 14px 0, gap 14px; h3 19px/23.75px; no leader lines.

### 4.6 `video_carousel` (section `video-carousel`; same 15 videos on the 4 pages)
- `<h2>` Real A-DIY Deck Builds and Customer Stories
- "See real homeowners assembling A-DIY decks and transforming their outdoor spaces. Explore actual customer experiences, from deck assembly to the finished backyard."
- prev/next buttons ("Previous slide", "Next slide"); 15 video cards, each `video` + poster + Play/Pause + Mute/Unmute + progress bar.

Desktop: white band, padding-bottom 56px; header flex space-between, mb 20px; h2 40px/46px 600 `rgb(28,27,24)`; p margin 8px 0 18px `rgb(102,102,102)`; nav buttons 42px circles, 1px border rgba(0,0,0,.15), gap 8px; hover bg `rgb(27,77,62)` white, border `rgb(62,38,26)`. Track gap 20px; card 310×540 radius 12px black; controls abs bottom (top 486 left 16, gap 10px): play button 38px white circle, shadow `rgba(0,0,0,.2) 0 2px 8px`; progress pill white padding 0 8px, track rgba(27,77,62,.42) with fill/thumb `rgb(27,77,62)` 8px. Play hover: bg/border #123426.
Phone: h2 28px/32.2px; cards 270×490; nav buttons move below the track (centred).
Interaction (`n-VidPlay`): "Click a video or its play button. The arrows move the row. The bar shows how much has played." SpecMedia: "Until a video loads, its still picture shows."

### 4.7 `tailored` (section `tailored-space`; identical on 4 pages and on product pages)
- `<h2>` Tailored to Your Space
- Card 1 image alt "Elevated pressure-treated wood deck with railing and wide stairs behind a gray house"; `<h3>` Deck Height; text (bold labels): **Standard Height:** Each kit comes ready to assemble at 15–17 inches off the ground. **Increase Height:** Use longer posts to raise the deck. We also offer longer post kits with bracing. Chat with our design specialists for details. **Decrease Height:** Dig a few inches where the footings sit to lower the deck. **We offer different height post kits:** Each kit includes the posts and bracing. Contact our design team for more details.
- Card 2 alt "Homeowner standing on a large composite deck built on a wooded slope"; `<h3>` Uneven Ground; "Even if your yard isn’t perfectly flat, your deck can be. Just cut the posts to level things out, or use our longer post when you need more height." **Pro Tip:** On slightly uneven ground, use gravel or cement tiles under the posts to even out the height. **We offer different height post kits:** Each kit includes the posts and bracing. Contact our design team for more details.
- button "Chat With Design Consultant" → #chat

Desktop: bg #F7F9FA; container margin 0 120px, padding 88px 50px 36px; h2 40px/52px 600 #121212 centred mb 30px; cards flex-wrap gap 8px, 2 × 546px; image area 516×288, image radius 15px cover; text padding 25px 15px; h3 24px/36px 500; body p 18px/32.4px (labels `<strong>` weight 400 #000, left aligned, 438.6px); button margin-top 40px, padding 0 30px, radius 8px, #194636, 16px/19.2px ls 1px; hover = dark glow (§1.3).
Phone: padding 66px 0 27px; h2 28px/36.4px; image 360×200.9; h3 24px.

### 4.8 `reviews` – §9.

### 4.9 `timeline` (section `build-timeline`)
- eyebrow "Order today. Build it the weekend it arrives." · `<h2>` How to Build Your Pressure-Treated Deck with A-DIY / How to Build Your Composite Deck with A-DIY
- text: "Building a pressure-treated deck traditionally involves material planning, measuring, cutting, framing, and installation. A-DIY simplifies the process with an engineered DIY deck kit and step-by-step assembly guidance." (composite: "Building a composite deck traditionally involves …" same rest)
- Step 1 `<h3>` Choose your deck — "Pick your deck size and any steps, railings or post kits. Pay in full, reserve for $250 or pick a payment plan."
- Step 2 `<h3>` Receive your deck — "Ships in one crate by LTL ground freight, typically in 10–14 business days. The carrier schedules curbside delivery."
- Step 3 `<h3>` Prepare and assemble — "Level the site and check local permit rules, then assemble with a drill, the included bit and the 3D app. No measuring or cutting for standard assembly."
- Step 4 `<h3>` wood: Covered for 5 years — "Every wood kit carries a 5-year structural warranty, with A-DIY specialists a call or chat away." / composite: Covered for 25 years — "Composite boards carry a 25-year warranty and the structure 5 years, with A-DIY specialists a call or chat away."

Desktop: white, padding 112px 0, gap 64px; head 820px centred; steps grid 4 × 296.5px gap 32px, centred, gap 18px; icon disc 56px #194636 (24px icon); "Step n" 12px/15.6px 500 uppercase ls 1.5px `rgb(196,164,132)` (tan); h3 22px/26.4px 500 ls .3px; p 15px/23.25px `rgb(79,69,63)`.
Phone: padding 72px 0; 2 × 164px grid, row-gap 32px column-gap 14px; h3 17px/20.4px.

### 4.10 `faq` (section `faq-aside`; FAQPage JSON-LD)
- eyebrow "Pressure-Treated deck FAQ" / "Composite deck FAQ" · `<h2>` Frequently Asked Questions About Pressure-Treated Deck Kits / … About Composite Deck Kits
- aside box: eyebrow "Still have a question?" · `<h3>` Talk to an A-DIY deck specialist · "Send a photo of your yard and we will tell you which size fits, how high it should sit and what it will cost delivered." · "1 (786) 358-2872" (tel:17863582872) · "Start a live chat" (#chat)
- 12 questions, each `<h3><button>`; answers are in Appendix A (they live in the wireframe script and open on click).

Desktop: bg #F7F9FA, padding 112px 0; grid 440px / 762px gap 80px; aside gap 24px; h2 36px/43.2px 600; box padding 32px radius 12px #194636 white gap 18px; box eyebrow `rgb(196,164,132)`; h3 24px/31.2px 500; p 15px/22.5px `rgb(207,217,211)`; links 16px/20.8px 500 with 18px icons, gap 12px. Items gap 12px; item 1px border `rgb(228,226,221)`, radius 10px, white; question button padding 26px 32px, 19px/24.7px 500 ls .3px, left; plus/minus sign 32px circle `rgb(245,243,238)` with two 12px bars #20221D (rotates 45° when open, 0.2s). Answer: 16px/1.6 rgba(18,18,18,.75), padding-bottom 20px, max-height transition .3s. All closed on load.
Phone: padding 72px 0; 1 column 342px gap 32px; h2 30px/36px; question h3 16px.

---
### 4.11 `consultant_cta_banner_qfpJDQ` – §1.5.

---

## 5. Size pages — `SizePage` (12×12 wood, 1440×6467) & `SizeComp` (12×12 composite, 1440×6414) / phones; state `SzPay`; `SizeAll`

Template: one template for 24 entries (see §0.1). Order: Header → `hero` → `crosslink` → `numbers` → `fits` → `video_carousel` → `sizes` → `kit` → `layers` → `tailored` → `reviews` → `timeline` → `faq` → CTA → Footer. (Note: material pages put `layers` before `video_carousel`; size pages put `video_carousel` after `fits` and `layers` after `kit`.)

All per-size copy below is shown for 12×12; every `12×12`, `144`, price and warranty becomes a field on the `deck_size` metaobject (see §12).

### 5.1 `hero` (section `size-hero`, anchor `#buy`)
| | SizePage (wood) | SizeComp (composite) |
|---|---|---|
| eyebrow | A professionally engineered wood deck. Built by you. | A professionally engineered composite deck. Built by you. |
| `<h1>` | 12×12 Pressure-Treated Deck | 12×12 Composite Deck |
| intro | Build your own 12×12 pressure-treated deck with A-DIY. Our professionally engineered deck kit gives you 144 square feet of outdoor living space, with every component prepared to fit together. No measuring or cutting required for standard assembly. | Build your own 12×12 composite deck with A-DIY. (rest identical) |
| colour picker | – | label "Choose your color", `<select>` Amazon Gray / Forest Wood |
| price | "Regular price" $4,899.00 | $5,700.00 |
| promo line | "or" $4,399.00 "with code" [WINTER] (copy button, tooltip "Copied") | or $5,200.00 with code WINTER |
| financing | "Starting at" **$183** "/mo at 0% APR over 24 months if approved, with code WINTER" | $217 |
| toggle | See payment options | same |
| footnote | *Financing payment based on the $4,399 sale price (code WINTER) over 24 months at 0% APR; about $204/mo at the regular $4,899 price. Subject to eligibility check and approval; terms and conditions apply. Estimated payment excludes taxes and shipping. | …$5,200 sale price… about $238/mo at the regular $5,700 price… |
| add to cart | "Add to cart ·" $4,899.00 | "Add to cart ·" $5,700.00 |
| link | Show more sizes → ProductWood | → ProductComposite |
| image alt | 12x12 pressure-treated wood deck with outdoor lounge seating outside a sliding d[oor] (alt truncated in source) | 12x12 composite deck kit from A-DIY, built by a customer |

State `SzPay` (= SizePage hero after clicking "See payment options"): reveals 3 options in the script: "Pay Month With Affirm", "Shop Now. Pay With Klarna.", "Buy Now, Pay Later With Shop Pay" (provider logos). SpecShop says five choices (Affirm, Klarna, Shop Pay, A-DIY plan, A-DIY Reserve) – conflict, §10.
Compact sizes without promo (6×12…8×16): promo line, WINTER code and "with code WINTER" are hidden (SizeAll logic `promo = !(wood && price < 4899)`); financing then computed on full price.

Desktop: band #FAF9F6 (text #20221D) padding 64px 0 72px; grid 651px / 591px gap 40px, margins 79px, align start. Text column flex gap 24px. Eyebrow 13px/16.9px 500 uppercase ls 1.6px #194636; H1 52px/61.36px 600; intro 19px/28.5px `rgb(79,69,63)`. Price block (padding-top 8px, gap 10px): "Regular price" 13px `rgb(122,113,107)`; price 36px/36px 500 ls .3px; promo row gap 10px line-height 23.4px; code button padding 8px 14px, 1px **dashed** #194636, radius 6px, white bg, 14px 600 ls 1.1px #194636 with 14px copy icon; "Copied" tooltip bg #20221D white 11px radius 4px, top −25px, opacity 0→1 (0.15s). Financing 16px/22.4px. Toggle: no border, padding 8px 0, 14px 500 ls .8px #194636, chevron rotates (0.2s). Footnote 12px/18px `rgb(122,113,107)`. Actions row gap 16px: add-to-cart padding 18px 32px, radius 6px, #194636, white 15px uppercase ls 1px, 18px cart icon, gap 10px; "Show more sizes" text link padding 10px 4px, 14px 500 #194636 + arrow. Image box radius 8px bg `rgb(245,243,238)`, height 452px, cover, position 50% 60%. Composite colour `<select>` sits above the price.
Phone: padding 32px 0 56px, margins 24px, single column 342px gap 28px; image moves above the text (`order:-1`); H1 32px/37.76px; intro 17px/25.5px; price 32px; promo row 15px nowrap.

### 5.2 `crosslink` – same section as §4.2
- wood page: eyebrow "Prefer low maintenance?" · `<h2>` The same 12x12 deck is also available in composite · "$5,700 · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build." · button "See the 12×12 composite deck" → SizeComp
- composite page: "Prefer real wood?" · `<h2>` The same 12x12 deck is also available in pressure-treated wood · "$4,899 · Grade 1 Southern Yellow Pine, kiln-dried and pressure-treated · stain it to match your home · 5-year structural warranty. Same engineered frame, same build." · "See the 12×12 wood deck" → SizePage
- For compact wood sizes there is no composite twin → section must hide when `sibling` is blank.

### 5.3 `numbers` (section `stat-band`)
144 sq ft / Finished deck area · 8–16 hrs / Typical build, one weekend · 15,000 lbs / Engineered load capacity · 5 years / Structural warranty (composite: 25 years / Composite board warranty).
Desktop: #194636 band, white text, padding 40px 0; `<ul>` grid 4 × 296.5px gap 32px (no list style); li padding 8px 0 (items 2–4 padding-left 32px), gap 6px; value `<span>` 36px/43.2px 500 ls .3px; label 15px/21px `rgb(207,217,211)`. Phone: 2 × 2 grid, values smaller (28px).
Note: values are plain `<div>`s here; SizeAll uses `<h2>` – use `<p>` (no heading) to keep the outline clean.

### 5.4 `fits` (section `fit-ideas`)
- eyebrow "Space planning" · `<h2>` What Can You Fit on a 12×12 Deck? · "A 12×12 deck provides 144 square feet of outdoor living space, making it a practical option for outdoor dining, relaxing, or entertaining. The right layout depends on your furniture, available walking space, and how you want to enjoy your backyard. Is a 12×12 deck big enough? For one seating or dining area, usually yes; if you want separate lounge and dining zones, a larger deck may suit you better."
- 3 cards (image + `<h3>` + p):
  - wood: 12×12 Deck with Dining and Steps — A dining table and chairs, with steps down to the yard. · 12×12 Deck with a Railing and Umbrella — A railing, steps and an umbrella table right outside the back door. · 12×12 Deck with Striped Loungers — Striped loungers and an umbrella dining set on one level deck.
  - composite: 12×12 Deck under a Covered Porch — Bistro chairs and planters on a gray deck under a covered porch. · 12×12 Deck by the French Doors — A pair of chairs on a gray deck outside French doors. · 12×12 Deck with Room to Relax — A homeowner taking a seat on a finished gray deck outside the back doors.
- quote figure:
  - wood: "“12' x 12' is large enough for 4 Adirondack chairs, 2 footstools, 2 small tables and a small square firepit.”" — "Sandra · Trustpilot review · 12×12 deck"
  - composite: "“We are so proud of our deck! We saved a ton of money by building it ourselves, giving us a sense of accomplishment. Thanks to A-DIY, the directions were easy to follow and materials well packed and arranged. We have been able to enjoy sitting out with a drink and have had a family gathering all ready.”" — "Lori · Google review · 12×12 deck"

Desktop: white, padding 112px 0, margins 79px, column gap 30px; head 880px gap 16px (eyebrow 13px #194636; h2 40px/48px 600; p 16px/28.8px `rgb(79,69,63)`). Cards grid 3 × 406px gap 32px; article gap 18px; image box 406×284 radius 8px bg `rgb(245,243,238)`, cover, position 50% 55%; h3 24px/31.2px 500 ls .3px; p 17px/25.5px `rgb(79,69,63)`. Quote `<figure>` padding 36px 40px, radius 8px, bg `rgb(245,243,238)`, gap 14px; blockquote 24px/34.8px 500; figcaption 14px `rgb(122,113,107)`. Phone: padding 72px 0; cards 1 column 342px; quote padding and size reduced.
Data rule: quotes must be real reviews (reference a `review` metaobject, not free text). The wood quote is an edited version of Sandra's review ("12' X 12'" in the wall).

### 5.5 `video_carousel` – §4.6 (identical).

### 5.6 `sizes` – same section as §4.3, "current page" mode
- eyebrow "Every backyard has a fit" · `<h2>` Explore Other Pressure-Treated Deck Sizes / Explore Other Composite Deck Sizes · "Looking for something bigger or smaller than a 12×12 deck? Explore additional pressure-treated wood deck sizes to find the right amount of space for your backyard." (composite: "…additional composite deck sizes…")
- `<h3>` Standard series / `<h3>` Compact series (wood), same tiles as §4.3; current size tile is filled #194636 with white text and a "This page" tag (bg `rgb(233,185,73)`, 11px 600 uppercase, radius 999px) and is not a link; **other tiles link to ProductWood / ProductComposite** (SpecShop: "Each tile opens the product page with that size chosen." / "The tile for the current page reads “This page”.")
- link "See all Pressure-Treated deck kits" / "See all Composite deck kits" (→ material page)
- same "Don’t see your size? We build many more." CTA box.

### 5.7 `kit` – same section as §4.4, per-size copy
- `<h2>` What’s Included in Your 12×12 Pressure-Treated Deck Kit? / What’s Included in Your 12×12 Composite Deck Kit?
- text wood: "A-DIY's 12×12 pressure-treated deck is supplied as an engineered system with prepared wood components, structural connections, and guided assembly instructions. What materials do you need for a 12×12 deck? A traditional build needs decking boards, joists, beams, structural connectors, fasteners and a foundation. This package supplies all of them, so you add a drill and prepare the site."
- text composite: "A-DIY's 12×12 composite deck is supplied as an engineered system with composite deck boards, prepared pressure-treated frame components, structural connections, and guided assembly instructions. What materials … (same)"
- button "Shop the 12×12 wood deck" / "Shop the 12×12 composite deck" → `#buy`
- image alt wood "A-DIY pressure-treated wood deck with a railing, chairs and steps, built from th[e kit]" (truncated); composite "Gray A-DIY composite deck kit built with a dining table, railing and umbrella"
- crate items: as §4.4. Spec rows add, before the material rows: Deck size — 12 ft × 12 ft (nominal) · Deck area — 144 sq ft · Load rating — Engineered for 15,000 lbs · Typical assembly — 8–16 hours with a drill; varies with experience and site; and end with Add-ons — Railings, steps and different-height post kits are available. Chat with a design specialist to add them to your 12x12.

### 5.8 `layers` – §4.5 with per-size h2/intro
- `<h2>` How Is a 12×12 Pressure-Treated Deck Built? / How Is a 12×12 Composite Deck Built?
- intro "…How does a 12×12 deck frame work? The deck boards sit on 2×8 joists…" (composite: "The composite deck boards sit on 2×8 pressure-treated joists…"); list identical to §4.5.

### 5.9 `tailored` §4.7 · `reviews` §9 (identical).

### 5.10 `timeline` – §4.9 with per-size copy
- `<h2>` How to Build Your 12×12 Deck with A-DIY (same for both materials)
- intro "Building a 12x12 pressure-treated deck traditionally involves …" / "Building a 12x12 composite deck …"
- Step 1 text changes to "Select the 12×12 deck and any steps, railings or post kits. Pay in full, reserve for $250 or pick a payment plan."; steps 2–4 as §4.9.

### 5.11 `faq` – §4.10 with per-size copy
- eyebrow "12×12 pressure-treated deck FAQ" / "12×12 composite deck FAQ"
- `<h2>` Frequently Asked Questions About 12×12 Pressure-Treated Decks / … About 12×12 Composite Decks
- aside text: "Send a photo of your yard and we will tell you if a 12x12 fits, how high it should sit and what it will cost delivered."
- 14 Q&As each (Appendix A).

### 5.12 `SizeAll` (extra page) – data used for the 24 entries
Low-fi page (wf.css). Picker: "ALL 24 SIZE PAGES · PICK ONE", rows "Wood, 15" / "Composite, 9", default 16x20 wood. Template strings: eyebrow; `<h1>` "{size} {Pressure-Treated|Composite} Deck"; intro; Regular price; "or {sale} with code WINTER"; "ADD TO CART · {price}"; stats "{sf} sq ft / Finished deck area", "{build} / Typical build", "15,000 lbs / Engineered load capacity", "{5 years|25 years} / {Structural warranty|Composite warranty}"; build = `sf <= 100 ? '1 day' : '8–16 hrs'` (conflicts with the card build labels, §10).

---

## 6. Cart — `Cart` (1440×1891), `CartPEmpty` (1555) / `MCart`

Template `cart.json`. Order: Header (seeded with 1 line) → `cart-items` → `cart-footer` → CTA → Footer.

### 6.1 `cart-items` (`main-cart-items`)
- `<h1>` Your cart · link "Continue shopping" → DeckKits (collection)
- table head: Product · Quantity · Total (visually hidden "Total" on phone)
- line: image (alt "A-DIY Composite Deck Kit") · name link "A-DIY Composite Deck Kit" · unit price "$5,700.00" · options "Size (ft): 12 x 12" and "Color: Amazon Gray" · quantity stepper (− / input 1 / +; aria "Decrease quantity for A-DIY Composite Deck Kit" etc.) · remove (bin icon, aria "Remove A-DIY Composite Deck Kit") · line total "$5,700.00"

Desktop: bg #F7F9FA, padding 36px 0; container margin 0 20px + padding 0 50px. Title row flex space-between, align centre, gap 10px, margin-bottom 30px; H1 56px/72.8px 700 #121212; "Continue shopping" link rgba(18,18,18,.85), underline. Table head cells 10px/12px 400 uppercase ls 1.3px, padding-bottom 18px (Quantity padding-left 50px, Total padding-left 40px right aligned), 1px bottom border rgba(18,18,18,.08). Line cells padding-top 40px; image box 1px border rgba(18,18,18,.05), image height 72px (alt "A-DIY gray composite deck kit with outdoor sofa set behind a house"); details padding-left 40px; name link 20px/26px #121212; price and options 14px/21px, margin-top 6px / 4px. Quantity: white box, − / + buttons 18px icons, input height 47px 16px 500 opacity .85 (Dawn quantity input with 1px pseudo border); remove = bin icon button. Form wrapper padding-bottom 40px with 1px bottom border rgba(18,18,18,.08). Link hover: underline thickness .2rem (0.1s).
Phone: H1 30px/40px; grid 102px / 1fr / 1fr / auto; image 100×56; name 18px; quantity row below details.
Interactions (canvas note): "+ and − change the number. The bin removes the deck. At 0 the empty cart shows." Totals recompute (5700 × qty in the board). SpecHeader: Remove has no "are you sure".

### 6.2 `cart-footer` (`main-cart-footer`)
- `<h2>` Estimated total · "$5,700.00 USD"
- "Taxes, discounts and shipping calculated at checkout." ("shipping" links to the shipping policy page – Policy board)
- button "Check out" · Shop Pay button · Google Pay button (dynamic checkout)

Desktop: bg #F7F9FA; block pushed right (margin-left 950px, i.e. 350px column) padding 20px 0 50px. Total row flex end: h2 16px/16px 600 #121212 (margin-top 5px), value margin-left 20px 18px line-height. `<small>` 13px/19.5px right aligned, margin 22px 0 ("shipping" link to Policy). Check out: full column width, padding 0 30px, bg #121212, white 15px/18px ls 1px, min-height 47px; hover shadow ring (0.1s). Wallet buttons below (margin-top 10px): Shop Pay (#5A31F4, white "shop" + "Pay" chip) and Google Pay (black). Phone: full width.
Header-group note (other group): "“+ Free Shipping” is left out when the total is under $4,000."

### 6.3 `CartPEmpty` – empty state (`Cart` with `do=.k-button--tertiary` = remove clicked)
Canvas note: "Shows after the last deck is removed." Script hides `cart-items` + `cart-footer` and inserts: `<h1>` Your cart is empty (600 48px/1.3, ls .6px, margin 0 0 30px, centred) + button "Continue shopping" (#121212, white, padding 13px 34px, 15px ls 1px) → DeckKits; wrapper padding 90px 20px 110px. Dawn's empty-cart markup does the same – restyle only.

---

## 7. Search — `Search` (1440×2064), `SearchNone` (1588) / `MSearch`

Template `search.json`. Order: Header → `main` (main-search) → CTA → Footer.

Copy:
- `<h1>` Search results
- search field: floating label "Search", value "deck", buttons "Clear search term" (X) and "Search" (magnifier)
- `<h2>` Filter: · details "Availability" → panel "0 selected" · "Reset" · checkboxes "In stock (2)" · "Out of stock (0)" (disabled, opacity .4)
- `<h2>` Sort by: · select Relevance / Price, low to high / Price, high to low
- `<h2>` 4 results
- result cards (all `<h3>` with stretched links):
  1. product: A-DIY Composite Deck Kit — "From $5,700.00" (image 16:9)
  2. product: Pressure Treated (Kiln Dried) Wood Deck Kit — "From $3,699.00"
  3. article: pill "Blog" · 7 Deck Privacy Ideas for Your Outdoor Space Deck · "May 14, 2026"
  4. article: pill "Blog" · How to Decorate a New Deck: Outdoor Deck Decora... · "April 30, 2026"
- SearchNone: value "zzzzqq"; p "No results found for “zzzzqq”. Check the spelling or use a different word or phrase." (no filter/sort/grid)

Desktop: padding 36px 0; container margin 0 20px + padding 0 50px; H1 56px/72.8px 700 #121212 centred (margin 37.52px 0). Search form margin 30px 279.5px 35px (field 741px): input height 45px, padding 22px 98px 8px 20px, 16px/24px ls .4px, 1px box-shadow border rgba(18,18,18,.55); label floats at 10px/15px (top 6px, left 21px); reset (X) and submit buttons 44px tall at the right. Facets row: grid, "Filter:" / "Sort by:" `<h2>` 14px/21px 400 ls .4px rgba(18,18,18,.85); details summary "Availability" 14px with chevron; open panel white, 1px border rgba(18,18,18,.1), shadow rgba(18,18,18,.05) 0 4px 5px, header row padding 15px 20px ("0 selected" / "Reset" link) with bottom border rgba(18,18,18,.2), list padding 5px 20px, checkbox labels 14px/18.2px padding 10px 20px 10px 0; "Out of stock (0)" greyed. Results `<ul>` flex-wrap gap 8px, margin-top 18px; cards 319px wide. Product card: media bg #F7F9FA height 179.44px (16:9), image cover, transition 0.5s; info padding 17px 0; h3 16px/20.8px 300 #121212; price 16px/24px ls 1px "From $5,700.00". Article card: media 319×319 bg rgba(18,18,18,.1); "Blog" pill padding 5px 13px 6px, 1px border rgba(18,18,18,.1), radius 40px, white bg, 12px ls 1px (inside the media, padding 10px); h3 28px 500. Hover: image scale(1.03), title underline.
Phone: H1 34px; field 360px; "Filter and sort" opens a drawer (Dawn mobile facets); grid 2 × 178px.
Interactions (SpecShop): "Enter or the icon searches products, pages and articles. The X clears the box."; "Availability narrows results; a chip shows what is on and can be removed."; "Choices with 0 results are greyed out."; no-results line verbatim: "No results found for “[word]”. Check the spelling or use a different word or phrase."

---

## 8. 404 — `NotFound` (1440×1666) / `MNotFound`

Template `404.json`. Order: Header → `main` → CTA → Footer.
- p "404" · `<h1>` Page not found · button "Continue shopping" → DeckKits (SpecShop: "Continue shopping goes to Shop all deck kits.")
Desktop: margin 70px 20px, padding 0 50px, text centred; "404" p margin 18px 0 (body 16px rgba(18,18,18,.75)); H1 56px/72.8px 700 #121212 margin 50px 0 30px; button inline-flex, margin-top 20px, padding 0 30px, min-height 47px, bg #121212, white 15px/18px ls 1px; hover shadow ring (0.1s). Phone: H1 34px/44px.

---

## 9. Shared `reviews` wall (section `reviews-wall`)

Same DOM and same 103 cards on ByMaterial, MaterialPage, MaterialComp, SizePage, SizeComp and their phone boards.
- `<h2>` Real A-DIY Deck Reviews
- summary: "4.8" · ★★★★★ · "Based on 1,865 reviews" · bars: "5 stars" 91% · "4 stars" 9% · "3 stars" 0% · "2 stars" 0% · "1 stars" 0%
- masonry of review cards: reviewer name, verified tick, source logo (Trustpilot / Google), stars, `<h3>`-less title (bold p), text clamped with "Read More" (→ "Read Less"), optional photo(s) or video (video cards autoplay muted on hover)
- clipped wall with bottom fade + button "More Reviews" → Reviews page

Desktop: bg `rgb(244,244,244)`, text #111, padding 20px 0 60px; container padding 0 50px. Head block margin 0 250px 40px; h2 40px/52px 600 #121212 centred (margin 33.2px 0 24px). Summary row flex space-between gap 24px, margin 60px 0: score "4.8" 64px/57.6px 700 (margin-bottom 12px) + 5 gradient stars + "Based on **1,865** reviews" 16px/28.8px 500 `rgb(51,51,51)`; bars column gap 6px, row gap 12px, labels 12px/21.6px `rgb(102,102,102)`, track 10px tall radius 5px `rgb(236,236,236)`, fills `rgb(0,182,122)` / `rgb(115,207,17)` / `rgb(255,206,0)` / `rgb(255,134,34)` / `rgb(255,80,35)`. Wall: height 1000px, overflow hidden, max-height transition 0.4s; absolutely positioned masonry, 4 columns × 311px (left 0 / 325 / 650 / 975); card padding 15px, 1px border `rgb(234,234,234)`, radius 18px, bg `rgb(244,244,244)`, shadow `rgba(0,0,0,.05) 2px 2px 12px`, margin-bottom 20px; inner padding 0 10px 20px; name 14px/25.2px 700; source logo (Trustpilot/Google) 20px high at right; stars "★★★★★" #000 ls 1px; title 15px/27px 500; text 16px/27px `rgb(68,68,68)` clamped at 108px (4 lines) with "Read More". Fade overlay at the bottom of the wall; button "More Reviews" padding 12px 36px, bg `rgb(30,77,59)`, radius 6px, white; hover `rgb(20,53,40)`, translateY(−2px).
Phone: 1 column 358px.
Spec conflicts: SpecMedia says the button is "See More" (wireframe "More Reviews"); "Short reviews have no Read More."
Data: the full card list (name, source, title, text, media) is Appendix B – build as `review` metaobjects (or a reviews app feed); "4.8 / 1,865 / 91% / 9%" must be confirmed against the real review source before launch (do not hard-code).

---

## 10. Content-rule checks (exact quotes)

### 10.1 "pre-cut" (rule: never say "pre-cut")
Only in customer review text in the shared reviews wall (ByMaterial, MaterialPage, MaterialComp, SizePage, SizeComp + phones):
- Cindy S.: "I loved the pre-cut and pre-measured pieces to this deck."
- "Everything arrived pre-measured, pre-cut, pre-drilled, and complete with all the…"
- "the box beams were pre-cut and partially assembled."
No brand copy uses "pre-cut" (brand copy says "cut to fit", "No measuring or cutting"). **Ask the user**: keep verbatim customer reviews, or exclude these three from the wall?

### 10.2 Composite colours (rule: Amazon Grey only)
The wireframe spells it **"Amazon Gray"** everywhere and offers a **second colour "Forest Wood"**:
- BySize / MaterialComp swatches: "Amazon Gray" · "Forest Wood"
- SizeComp: "Choose your color" select: "Amazon Gray" / "Forest Wood"
- ByMaterial: "Composite boards in Amazon Gray or Forest Wood, with a picture-frame border"; "Two factory colors made to resist fading and stains"
- MaterialComp desc: "…composite boards in Amazon Gray or Forest Wood…"; crosslink (MaterialPage, SizePage): "Amazon Gray or Forest Wood"
- kit: "Fade, stain and moisture resistant boards in Amazon Gray or Forest Wood, with a 25-year warranty."; spec "Composite deck boards, Amazon Gray or Forest Wood, fade and stain resistant, with a picture-frame border"
- layers: "Composite boards in Amazon Gray or Forest Wood, fade and stain resistant"
- FAQs (Appendix A) mention both colours
- Cart: "Color: Amazon Gray"; header seed "12 x 12 / Amazon Gray"
- image alt "A-DIY composite deck in Amazon Gray with lounge chairs"
**Conflict with the brief → stop and ask** before building the colour picker/swatches/copy. Also confirm spelling: live variant option value (Gray vs Grey) must match whatever is rendered.

### 10.3 Footings (rule: "Tuff Blocks")
Wireframe uses singular/adjectival "Tuff Block" and generic "footings":
- "Tuff Block foundation blocks carry the beams on prepared, level ground, subject to your site."
- "Tuff Block foundation blocks (included)"
- "Tuff Block footings, galvanized brackets and screws in the crate"
- "the beams carry the load down to the Tuff Block foundation"
- "Tuff Block foundation spreads the load to the ground. In-ground footings, sono tubes or helical piles can also be used."
- image alt "…beams and Tuff Block footings"
- "Footings and hardware included" (USP on BySize/Material pages); layer "05 Footings"; "Dig a few inches where the footings sit to lower the deck."
- reviews: "footing pads", "got the footings in place"
Ask whether "Tuff Block footings" / "Tuff Block foundation" is acceptable or must read "Tuff Blocks".

### 10.4 Fonts
Every text node computes to `Outfit, sans-serif` (including wallet buttons, inputs, selects). **Pass.** (Payment logos are images.)

### 10.5 Colours outside the palette (#194636, white, greys, #EFF9F5)
#194636 is the main green (rgb(25,70,54)). **#EFF9F5 is never used** in this group. Off-palette colours found:
| Colour | Where |
|---|---|
| `rgb(27,61,47)` #1B3D2F | DeckKits SHOP NOW buttons, LOW MAINTENANCE badge, phone scroll thumb |
| `rgb(58,105,88)` #3A6958 | `video_6dQyqG` band |
| `rgb(43,79,66)` glow | button hover shadows |
| `rgb(27,77,62)` #1B4D3E | CTA banner button; video progress/nav hover |
| `rgb(30,77,59)` / `rgb(20,53,40)` | "More Reviews" button / hover |
| #123426 | hover on #194636 buttons and card arrows |
| `rgb(26,29,26)`, `rgb(35,39,35)`, `rgb(46,51,46)` | CTA banner backgrounds/border (near-black greens) |
| `rgb(150,128,104)` | CTA banner paragraph (brown) |
| `rgb(233,185,73)` #E9B949 | "Save $500" badge, "This page" tag (yellow) |
| `rgb(196,164,132)` | tan: wood decision-card top border, "Step n" labels, FAQ aside eyebrow |
| `rgb(243,231,216)`, `rgb(251,246,240)` | wood column of the comparison table |
| `rgb(227,232,229)`, `rgb(243,245,244)`, `rgb(222,233,224)`, `rgb(207,217,211)` | green-tinted greys (comparison, icon circles, text on green) |
| `rgb(250,249,246)`, `rgb(245,243,238)`, `rgb(236,232,228)`, `rgb(228,226,221)`, `rgb(211,208,200)` | warm off-whites/borders |
| `rgb(32,34,29)` #20221D, `rgb(79,69,63)`, `rgb(122,113,107)`, `rgb(92,104,98)`, `rgb(28,27,24)`, `rgb(62,38,26)` | warm dark text colours |
| Amazon Gray / Forest Wood swatch gradients | product swatches (product colours, acceptable if colours approved) |
| review bar colours `rgb(0,182,122)`, `rgb(115,207,17)`, `rgb(255,206,0)`, `rgb(255,134,34)`, `rgb(255,80,35)` | rating distribution |
| #5A31F4, Google Pay black | wallet buttons (Shopify-rendered, leave) |
Recommendation: map every one of these to the nearest token in `01-global.md` (main green, its hover/darker shade if approved, white, grey scale, #EFF9F5 for the light green/warm tints) **or ask the user to approve extra tokens** (yellow badge, tan accent, warm off-white). Do not add them silently.

### 10.6 H1 – see §0.3. Only failure: DeckKits/MDeckKits have **no H1**.

### 10.7 Typos, wording, inconsistencies
- "1 stars" (rating bar label) → "1 star".
- "Pay Month With Affirm" (payment options) – reads as a typo ("Pay Monthly With Affirm"?).
- `<h3>` "Wood Deck Kit " has a trailing space.
- "Engineered For Lasting Beauty." – title case inside a sentence.
- "No sanding, staining, or sealing required" – no full stop, unlike siblings.
- Mixed "12x12" and "12×12": "The same 12x12 deck is also available in composite", "…in pressure-treated wood", "if a 12x12 fits", "Building a 12x12 pressure-treated deck…", "add them to your 12x12.", BySize desc "6x12 to 16x28, composite from 12x12 to 16x28", image alts "12x12 …"; cart "Size (ft): 12 x 12" (variant value).
- Capitalisation: "Pressure-Treated deck FAQ", "Pressure-Treated deck kit specifications", "See all Pressure-Treated deck kits".
- Truncated image alts in source ("…outside a sliding d", "…built from th").
- Search article title "7 Deck Privacy Ideas for Your Outdoor Space Deck" vs the article board title "7 Deck Privacy Ideas for Your Backyard Deck"; "How to Decorate a New Deck: Outdoor Deck Decora..." truncation; dates "May 14, 2026", "April 30, 2026" must come from real articles.
- Reviews (customer text – keep verbatim unless the user says otherwise): "Greta consumer service!!", "They customer support it's great", "out of there way", "deck.Overall", "by myself .", "Steven hall", "DONAWA FLOWLER", "all ready" (also in the Lori quote on SizeComp).

### 10.8 Facts/prices that conflict inside the wireframe (never invent – ask)
1. MaterialComp FAQ: "Pressure-treated deck kits start at $4,899" – everywhere else wood starts at **$3,699** (6×12).
2. SizePage (wood) FAQ 4 starts "A-DIY's 12×12 composite deck is designed…" and FAQ 5 "A composite deck generally needs composite deck boards…" – composite answers on the wood page (copy-paste).
3. SizePage FAQ 3 links "12×16" and "12×20" composite both to SizeComp (12×12).
4. SizePage crosslink: "25-year warranty on the structure and boards" – everywhere else structure = 5 years, boards = 25 years.
5. Build time: cards say "Builds in a day" (compact), "Builds in 8–16 hrs" (12×12–12×20), "Builds in a weekend" (12×24+, 16×16+); SizeAll stat uses `sf<=100 ? '1 day' : '8–16 hrs'` (so 6×20 120 sq ft, 8×16 128, 8×20 160 and all large decks get "8–16 hrs"); numbers band label "Typical build, one weekend". Need one rule.
6. Wood 12×16 does not exist (wood has 12×18) but composite has 12×16 and no 12×18 – confirm against live store.
7. Size-page tiles link to the product page; material-page tiles link to size pages – confirm intended.
8. DeckKits "Best Selling" badge is present but `opacity:0` – keep hidden or drop?
9. SpecShop sort: "Featured, size small to large, size large to small, price low to high, price high to low." "Featured is the starting order." vs wireframe "Recommended · Price: low to high · Price: high to low · Size: small to large · Size: large to small".
10. SpecShop payment options = five (Affirm, Klarna, Shop Pay, A-DIY plan, A-DIY Reserve) vs three in the wireframe.
11. SpecMedia reviews button "See More" vs wireframe "More Reviews".
12. Rating "4.8", "Based on 1,865 reviews", 91%/9% – verify real.
13. Discount: "Save $500 / with code WINTER" on 19 of 24 sizes, none on 6×12/6×16/6×20/8×12/8×16 – discount code and eligibility must be settings, checked against the live discount.

---

## 11. All 24 sizes and prices (check against live store)

From the BySize cards (= MaterialPage/MaterialComp cards) and the size-page script price tables `W`/`C`; regular = was price, sale = regular − $500 with code WINTER. "Monthly" = sale ÷ 24 rounded as the wireframe does (only 12×12 shown on boards; SizeAll computes the rest).

### Pressure-treated wood (15)
| Size | Series | sq ft | Card build label | Regular | With WINTER | Badge(s) |
|---|---|---|---|---|---|---|
| 6×12 | Compact | 72 | Builds in a day | $3,699 | – | Compact |
| 6×16 | Compact | 96 | Builds in a day | $3,899 | – | Compact |
| 6×20 | Compact | 120 | Builds in a day | $3,999 | – | Compact |
| 8×12 | Compact | 96 | Builds in a day | $3,799 | – | Compact |
| 8×16 | Compact | 128 | Builds in a day | $3,999 | – | Compact |
| 8×20 | Compact | 160 | Builds in a day | $4,799 | $4,299 | Save $500 · Compact |
| 12×12 | Standard | 144 | Builds in 8–16 hrs | $4,899 | $4,399 | Save $500 |
| 12×18 | Standard | 216 | Builds in 8–16 hrs | $5,969 | $5,469 | Save $500 |
| 12×20 | Standard | 240 | Builds in 8–16 hrs | $6,600 | $6,100 | Save $500 |
| 12×24 | Standard | 288 | Builds in a weekend | $7,299 | $6,799 | Save $500 |
| 12×28 | Standard | 336 | Builds in a weekend | $8,299 | $7,799 | Save $500 |
| 16×16 | Standard | 256 | Builds in a weekend | $6,299 | $5,799 | Save $500 |
| 16×20 | Standard | 320 | Builds in a weekend | $7,600 | $7,100 | Save $500 |
| 16×24 | Standard | 384 | Builds in a weekend | $8,999 | $8,499 | Save $500 |
| 16×28 | Standard | 448 | Builds in a weekend | $10,199 | $9,699 | Save $500 |

"From $3,699" (DeckKits card "$3,699.00", ByMaterial, MaterialComp crosslink, search "From $3,699.00") = 6×12.

### Composite (9) – colours shown: Amazon Gray, Forest Wood
| Size | sq ft | Card build label | Regular | With WINTER | Badge |
|---|---|---|---|---|---|
| 12×12 | 144 | Builds in 8–16 hrs | $5,700 | $5,200 | Save $500 |
| 12×16 | 192 | Builds in 8–16 hrs | $6,600 | $6,100 | Save $500 |
| 12×20 | 240 | Builds in 8–16 hrs | $8,600 | $8,100 | Save $500 |
| 12×24 | 288 | Builds in a weekend | $9,600 | $9,100 | Save $500 |
| 12×28 | 336 | Builds in a weekend | $10,299 | $9,799 | Save $500 |
| 16×16 | 256 | Builds in a weekend | $8,199 | $7,699 | Save $500 |
| 16×20 | 320 | Builds in a weekend | $10,199 | $9,699 | Save $500 |
| 16×24 | 384 | Builds in a weekend | $11,299 | $10,799 | Save $500 |
| 16×28 | 448 | Builds in a weekend | $12,799 | $12,299 | Save $500 |

"From $5,700" (DeckKits "$5,700.00", ByMaterial, crosslinks, search) = composite 12×12. 12×12 financing shown: wood $183/mo (sale) / $204 (regular); composite $217 / $238.
Build rule: prices must render from the referenced variant (`variant.price` / `compare_at_price`), not from metaobject text, so they always match the live store. The "with WINTER" price is a discount-code price – Shopify does not expose it to Liquid; compute it as `price − discount_amount` from a theme setting (amount + code + list of eligible sizes / a `show_promo` boolean on each entry) and confirm that the live code really gives $500.

---

## 12. Proposed Shopify build (sections, blocks, metafields)

### 12.1 Metaobject definitions
- **`deck_size`** (24 entries; web-page capability on if metaobject pages are used): `title` (e.g. "12×12"), `width_ft`, `length_ft`, `area_sqft`, `material` (ref → `deck_material`), `series` (choice Standard/Compact), `product` (product ref), `variant` (variant ref – price, compare-at, add-to-cart, availability), `build_label` (card text, e.g. "Builds in 8–16 hrs"), `build_stat` + `build_stat_label` (numbers band), `show_promo` (bool), `card_image` + alt, `hero_image` + alt, `eyebrow`, `h1`, `intro`, `kit_image`, `kit_intro`, `layers_intro`, `timeline_intro`, `fit_heading`, `fit_intro`, `fit_ideas` (list ref → `fit_idea`: image, title, text), `quote_review` (ref → `review`) + `quote_override` text, `spec_rows` (list ref → `spec_row`), `faqs` (list ref → `faq_item`), `sibling` (ref → `deck_size`, for the crosslink; blank for compact), `seo_title`, `seo_description`.
- **`deck_material`** (2): name, H1, eyebrow, intro, from-price source (product ref), sizes-count (computed from list), card image/pill/title for ByMaterial, crosslink copy (eyebrow/h2/text/button), crate items (list ref → `kit_item`), spec rows, layers list (5 `layer` entries), timeline steps, warranty stat, FAQ list, sizes list (list ref → `deck_size`), tab definitions.
- **`faq_item`**: question (single line), answer (rich text). Output FAQPage JSON-LD in `faq-aside`.
- **`review`**: name, source (Trustpilot/Google), rating, title, body, photos (list file), video (file), size tag, date (only if real). Or feed from the reviews app if one exists – check with the user.
- **`video_story`**: video file, poster image, caption (for `video-carousel`).
- **`spec_row`**: label, value. **`kit_item`**: icon, title, text. **`fit_idea`**: image, title, text. **`layer`**: number, title, text, hotspot x/y.
- Settings (settings_schema "Promotion"): discount code ("WINTER"), discount amount (500), badge text ("Save $500"), financing months (24), APR text, financing footnote template, payment-options list. Review summary (score, count, distribution) as settings fed from the real source.

### 12.2 Sections (all with editable text, `image_picker` for every image, colour settings limited to theme tokens)
| Section | Blocks / settings | Pages |
|---|---|---|
| `rich-text-intro` | heading (with heading-level setting H1/H2 → fixes DeckKits H1), text, sub-heading | DeckKits (+ location pages) |
| `feature-icons-bar` | block `item` (icon, line 1, line 2); setting "ticker on mobile" | DeckKits (+ location) |
| `deck-comparison` | block `card` (badge, badge visible, heading, from-price source product, tagline, button, image) + block `feature` (icon, title, text) grouped per card | DeckKits |
| `video-feature` | heading, text, video (`video` setting), poster | DeckKits + product pages |
| `size-card-grid` | heading level, eyebrow (+link), heading, text, block `usp` (icon, title, text), source = list of `deck_size` (metaobject list setting or `deck_material.sizes`), tabs (block `tab`: label, filter type all/material/series), sort options, empty text "No deck kits to show yet." | BySize, MaterialPage, MaterialComp |
| `material-split-cards`, `material-compare-table` (block `row`: label, wood, composite), `material-decision-cards` (block `card` with list text + button), `kit-promise-band` (block `item`) | | ByMaterial |
| `reviews-wall` | heading, summary from settings, review source, max height, button label/link | 5 pages here + RV, DeckVsPatio |
| `material-crosslink` | auto from `sibling`/material, overrideable | Material ×2, Size ×2 |
| `size-tiles` | eyebrow, heading, text, source list, "current page" mode, tile link target (size page / product page), see-all link, CTA box (heading, text, button) | Material ×2, Size ×2 |
| `kit-inclusions` | eyebrow, heading, text, button, image, crate items, spec rows | Material ×2, Size ×2 |
| `deck-layers` | eyebrow, heading, text, image, block `layer` (title, text, x, y) | Material ×2, Size ×2, RV |
| `video-carousel` | heading, text, block `video` | 4 here + location/RV/DeckVsPatio |
| `tailored-space` | heading, block `card` (image, heading, richtext), button | 4 here + product pages |
| `build-timeline` | eyebrow, heading, text, block `step` (icon, title, text) | Material ×2, Size ×2 |
| `faq-aside` | eyebrow, heading, aside (eyebrow, heading, text, phone, chat label), faq source (metaobject list) | Material ×2, Size ×2 |
| `size-hero` | uses `deck_size.variant`; colour option picker (only if approved), promo from settings, payment-options toggle (list from settings), add-to-cart (product form), "Show more sizes" link | Size pages |
| `stat-band` | block `stat` (value, label), dynamic sources | Size pages |
| `fit-ideas` | eyebrow, heading, text, block `idea`, quote (review ref) | Size pages |
| `consultant-cta-banner` | heading, text, button label/link | all |
| `main-cart-items`, `main-cart-footer`, `main-search`, `main-404` | Dawn sections restyled; copy via locales or settings | Cart, Search, 404 |

### 12.3 Structured data
- Size pages: `Product` + `Offer` built from the referenced variant (price, availability, url), `BreadcrumbList`, `FAQPage` from the FAQ list. Only add `AggregateRating` if the rating comes from a real source.
- Material pages / BySize: `ItemList` of the size pages + `FAQPage` (material pages).
- DeckKits: `CollectionPage`/`ItemList`. Search/cart/404: none.

---

## 13. Questions to ask the user before building
1. Composite colours: the wireframe shows "Amazon Gray" **and** "Forest Wood" (swatches, colour select, copy, FAQs, cart). The rule says Amazon Grey only. Drop Forest Wood everywhere? And is the spelling "Grey" (rule) or "Gray" (wireframe and probably the live variant)?
2. "pre-cut" appears in three customer reviews. Keep the reviews verbatim, or leave those three out?
3. Footings: is "Tuff Block footings" / "Tuff Block foundation blocks" OK, or must every mention be "Tuff Blocks"? Keep "In-ground footings, sono tubes or helical piles can also be used."?
4. DeckKits has no H1. Make "Which deck is right for you?" the H1?
5. About 30 off-palette colours (yellow sale badge, tan accent, warm off-whites, dark CTA banner, other greens). Map to palette tokens or approve as extra tokens?
6. Spec vs wireframe: sort labels (Featured vs Recommended), payment options (5 vs 3, and "Pay Month With Affirm"), reviews button ("See More" vs "More Reviews"). Which wins?
7. Facts to fix: MaterialComp FAQ "$4,899" start price; composite answers on the wood 12×12 FAQ; "25-year warranty on the structure and boards"; build-time rule; 4.8 / 1,865 reviews numbers.
8. URLs: are size pages already live (which URLs)? This decides metaobject pages vs `page.size` templates and the redirects.
9. Size-page tiles → product page, material-page tiles → size page: intended?
10. Discount: is WINTER live with $500 off for exactly the 19 sizes shown?

---

## Appendix A – FAQ questions and answers (verbatim, from each page's script `FAQS` object; one open at a time, all closed on load)


### FAQ answers — MaterialPage (12 Q&As; answers live in the wireframe JS, revealed on click)

1. **How much does a pressure-treated deck kit cost?**
   A-DIY pressure-treated wood deck kits start at $3,699 for the 6×12 compact deck, with taxes and shipping calculated at checkout. Each size has its own price; every kit covers the engineered lumber, Tuff Block foundation blocks, galvanized hardware, drill bit and assembly instructions.
   The total cost of a finished deck also depends on site preparation (leveling the ground or adding gravel), any steps, railings or taller post kits, shipping to your address, permit fees where your town requires a permit, and labor. Most A-DIY customers assemble the deck themselves rather than paying a contractor. See our guide to [saving money when building a deck](Article09.dc.html).
2. **What sizes do A-DIY pressure-treated deck kits come in?**
   Fifteen sizes. The standard series is 12×12, 12×18, 12×20, 12×24, 12×28, 16×16, 16×20, 16×24 and 16×28. The compact series is 6×12, 6×16, 6×20, 8×12, 8×16 and 8×20. Each size has its own page with what fits on it, what ships in the kit and the price. Need a different size? Chat with a deck specialist about what we can build for your yard.
3. **What wood is used in A-DIY pressure-treated deck kits?**
   Grade 1 Southern Yellow Pine, kiln-dried and pressure-treated. The deck boards are 5.5 in. pre-sealed boards with a picture-frame border; they sit on 2×8 joists set 13–14 in. on center, carried by 6×6 beams.
4. **What comes with a pressure-treated deck kit?**
   Every A-DIY pressure-treated deck kit includes Grade 1 Southern Yellow Pine deck boards, 2×8 joists and 6×6 beams, all kiln-dried and pressure-treated and cut to fit; Tuff Block foundation blocks; galvanized screws and metal brackets; the drill bit; and step-by-step instructions with the 3D instructional app. Steps, railings and taller post kits are sold separately.
5. **Can I build a pressure-treated deck myself?**
   Yes. A-DIY pressure-treated wood decks are designed for DIY assembly. The engineered components are prepared to fit together, which removes the measuring, cutting and material planning of traditional deck construction. A standard power drill is the only tool needed; the drill bit, step-by-step instructions and a 3D instructional app are included.
   Follow the installation instructions and any local requirements. Our guide on [how to build your own deck](HowTo.dc.html) walks through the process.
6. **How long does it take to build a pressure-treated deck kit?**
   It depends on the size. Compact decks typically go together in about a day, a 12×12 in 8–16 hours, and the largest sizes over a weekend. Assembly time varies with experience, the number of helpers and site conditions. More in [how long it takes to build a deck](Article16.dc.html).
7. **Pressure-treated or composite: which deck should I choose?**
   Pressure-treated wood typically has a lower upfront material cost but needs periodic maintenance, such as sealing or staining. Composite decking generally costs more upfront but needs less ongoing finishing.
   At A-DIY, pressure-treated deck kits start at $3,699 with a 5-year structural warranty. [Composite deck kits](MaterialComp.dc.html) start at $5,700 in Amazon Gray or Forest Wood, with a 25-year warranty on the composite boards. Both use the same engineered pressure-treated frame. Compare them in [Composite vs Wood](CompositeVsWood.dc.html).
8. **How long does a pressure-treated wood deck last?**
   How long a pressure-treated deck lasts depends on the treatment, your climate, moisture and ground contact, how it was installed, and maintenance such as cleaning and periodic sealing or staining. The A-DIY wood deck carries a [5-year structural warranty](PolicyWarranty.dc.html). That is the warranty term, not an estimate of how long the deck will last.
9. **Do I need a permit to build a deck?**
   It depends on your local building authority. Permit rules vary with deck height, size, attachment to the home and other construction details, so check with your building department before you build. A-DIY can provide engineering diagrams to support a permit application.
10. **What foundation does an A-DIY deck need, and can it go on uneven ground?**
   Every kit includes Tuff Block foundation blocks. They sit on prepared, level ground and carry the beams, which spread the deck's load to the ground. Depending on your site and local rules, the frame can also be set on in-ground footings, sono tubes or helical piles, which are not included.
   On uneven ground the posts can be cut to level the frame, and longer post kits with bracing are available when one side needs more height. For steeper slopes, send our design team photos of your yard so they can recommend the right supports.
11. **How is a pressure-treated deck kit delivered?**
   Each kit ships in one crate by LTL ground freight, typically in 10–14 business days. The carrier schedules a curbside delivery with you.
12. **Can I add stairs or railings?**
   Yes. Railings, steps and different-height post kits are available for every size and are sold separately. Chat with a design specialist to add them to your order.

### FAQ answers — MaterialComp (12 Q&As; answers live in the wireframe JS, revealed on click)

1. **How much does a composite deck kit cost?**
   A-DIY composite deck kits start at $5,700 for the 12×12, with taxes and shipping calculated at checkout. Each size has its own price, the same in Amazon Gray or Forest Wood; every kit covers the composite deck boards, the engineered pressure-treated frame lumber, Tuff Block foundation blocks, galvanized hardware, drill bit and assembly instructions.
   The total cost of a finished deck also depends on site preparation (leveling the ground or adding gravel), any steps, railings or taller post kits, shipping to your address, permit fees where your town requires a permit, and labor. Most A-DIY customers assemble the deck themselves rather than paying a contractor. See our guide to [saving money when building a deck](Article09.dc.html).
2. **What sizes do A-DIY composite deck kits come in?**
   Nine sizes: 12×12, 12×16, 12×20, 12×24, 12×28, 16×16, 16×20, 16×24 and 16×28. Each size has its own page with what fits on it, what ships in the kit and the price. Need a different size? Chat with a deck specialist about what we can build for your yard.
3. **What colors do the composite deck boards come in?**
   Amazon Gray and Forest Wood. Both are fade and stain resistant, finished with a picture-frame border, and priced the same for every size.
4. **What comes with a composite deck kit?**
   Every A-DIY composite deck kit includes composite deck boards in Amazon Gray or Forest Wood; Grade 1 Southern Yellow Pine 2×8 joists and 6×6 beams, kiln-dried and pressure-treated and cut to fit; Tuff Block foundation blocks; galvanized screws and metal brackets; the drill bit; and step-by-step instructions with the 3D instructional app. Steps, railings and taller post kits are sold separately.
5. **What is under the composite boards?**
   An engineered frame of Grade 1 Southern Yellow Pine, kiln-dried and pressure-treated: 2×8 joists set 13–14 in. on center, carried by 6×6 beams on Tuff Block foundation blocks. It is the same frame used under the A-DIY pressure-treated wood decks.
6. **Can I build a composite deck myself?**
   Yes. A-DIY composite decks are designed for DIY assembly. The engineered components are prepared to fit together, which removes the measuring, cutting and material planning of traditional deck construction. A standard power drill is the only tool needed; the drill bit, step-by-step instructions and a 3D instructional app are included.
   Follow the installation instructions and any local requirements. Our guide on [how to build your own deck](HowTo.dc.html) walks through the process.
7. **Composite or pressure-treated: which deck should I choose?**
   Composite decking generally costs more upfront but needs less ongoing finishing. Pressure-treated wood typically has a lower upfront material cost but needs periodic maintenance, such as sealing or staining.
   At A-DIY, composite deck kits start at $5,700 in Amazon Gray or Forest Wood, with a 25-year warranty on the composite boards. [Pressure-treated deck kits](MaterialPage.dc.html) start at $4,899 with a 5-year structural warranty. Both use the same engineered pressure-treated frame. Compare them in [Composite vs Wood](CompositeVsWood.dc.html).
8. **How long does a composite deck last?**
   How long a composite deck lasts depends on your climate, sun exposure, moisture, how it was installed, and care such as periodic cleaning. A-DIY composite deck boards carry a 25-year warranty, and the engineered frame a 5-year structural warranty (see the [A-DIY warranty](PolicyWarranty.dc.html)). Those are warranty terms, not an estimate of how long the deck will last.
9. **Do I need a permit to build a deck?**
   It depends on your local building authority. Permit rules vary with deck height, size, attachment to the home and other construction details, so check with your building department before you build. A-DIY can provide engineering diagrams to support a permit application.
10. **What foundation does an A-DIY deck need, and can it go on uneven ground?**
   Every kit includes Tuff Block foundation blocks. They sit on prepared, level ground and carry the beams, which spread the deck's load to the ground. Depending on your site and local rules, the frame can also be set on in-ground footings, sono tubes or helical piles, which are not included.
   On uneven ground the posts can be cut to level the frame, and longer post kits with bracing are available when one side needs more height. For steeper slopes, send our design team photos of your yard so they can recommend the right supports.
11. **How is a composite deck kit delivered?**
   Each kit ships in one crate by LTL ground freight, typically in 10–14 business days. The carrier schedules a curbside delivery with you.
12. **Can I add stairs or railings?**
   Yes. Railings, steps and different-height post kits are available for every size and are sold separately. Chat with a design specialist to add them to your order.

### FAQ answers — SizePage (14 Q&As; answers live in the wireframe JS, revealed on click)

1. **How much does a 12×12 pressure-treated deck cost?**
   The A-DIY 12×12 pressure-treated deck is $4,899, with taxes and shipping calculated at checkout. That price covers the engineered lumber, Tuff Block foundation blocks, galvanized hardware, drill bit and assembly instructions.
   The total cost of a finished 12×12 deck also depends on site preparation (leveling the ground or adding gravel), any steps, railings or taller post kits, shipping to your address, permit fees where your town requires a permit, and labor. Most A-DIY customers assemble the deck themselves rather than paying a contractor. See our guide to [saving money when building a deck](Article09.dc.html).
2. **How many square feet is a 12×12 deck?**
   A 12×12 deck provides 144 square feet of outdoor space, calculated by multiplying 12 feet by 12 feet.
3. **Is a 12×12 deck big enough?**
   For one seating area plus a small dining table, usually yes. How well it works depends on furniture dimensions, walking clearance and how you plan to use the space.
   If you want separate dining and lounge areas, a [12×16](SizeComp.dc.html) or [12×20](SizeComp.dc.html) composite deck gives you more room.
4. **Can I build a 12×12 deck myself?**
   Yes. A-DIY's 12×12 composite deck is designed for DIY assembly. Its engineered components are prepared to fit together, which removes the measuring, cutting and material planning of traditional deck construction. A standard power drill is the only tool needed; the drill bit, step-by-step instructions and a 3D instructional app are included.
   Follow the installation instructions and any local requirements. Our guide on [how to build your own deck](HowTo.dc.html) walks through the process.
5. **What materials are needed for a 12×12 deck?**
   A composite deck generally needs composite deck boards, a structural frame of joists and beams, structural fasteners and connectors, and suitable foundation components. With the A-DIY 12×12, all of those come in the crate, with the frame in pressure-treated lumber. You supply a power drill and any site-preparation materials, such as gravel for leveling the ground.
6. **How long does it take to build a 12×12 deck?**
   Most customers assemble a 12×12 deck in 8–16 hours, typically over one weekend. One 12×12 customer finished in about 16 hours spread over four evenings, including site prep. Assembly time varies with experience, the number of helpers and site conditions. More in [how long it takes to build a deck](Article16.dc.html).
7. **Does a 12×12 deck need a permit?**
   It depends on your local building authority. Permit rules vary with deck height, size, attachment to the home and other construction details, so check with your building department before you build. A-DIY can provide engineering diagrams to support a permit application.
8. **What foundation does a 12×12 deck need?**
   The A-DIY 12×12 includes Tuff Block foundation blocks. They sit on prepared, level ground and carry the beams, which spread the deck's load to the ground. Depending on your site and local rules, the frame can also be set on in-ground footings, sono tubes or helical piles, which are not included. Check what your building department requires for your location.
9. **Can a 12×12 deck be built on uneven ground?**
   Yes, within limits. The posts can be cut to level the frame, and longer post kits with bracing are available when one side needs more height. On slightly uneven ground, gravel or cement tiles under the supports help even out the height. For steeper slopes, send our design team photos of your yard so they can recommend the right supports.
10. **How long does a pressure-treated wood deck last?**
   How long a pressure-treated deck lasts depends on the treatment, your climate, moisture and ground contact, how it was installed, and maintenance such as cleaning and periodic sealing or staining. The A-DIY wood deck carries a [5-year structural warranty](PolicyWarranty.dc.html). That is the warranty term, not an estimate of how long the deck will last.
11. **What is the difference between a pressure-treated and composite deck?**
   Pressure-treated wood typically has a lower upfront material cost but needs periodic maintenance, such as sealing or staining. Composite decking generally costs more upfront but needs less ongoing finishing.
   At A-DIY, the 12×12 pressure-treated deck is $4,899 with a 5-year structural warranty. The [12×12 composite deck](SizeComp.dc.html) is $5,700 in Amazon Gray or Forest Wood, with a 25-year warranty on the composite boards. Compare them in [Composite vs Wood](CompositeVsWood.dc.html).
12. **Can I add stairs or railings to a 12×12 deck?**
   Yes. Railings, steps and different-height post kits are available for the 12×12 and are sold separately. Chat with a design specialist to add them to your order.
13. **Is an A-DIY deck the same as a traditional deck?**
   It has the same structural layers as a traditional deck: deck boards on joists, joists on beams, and beams on a foundation. The difference is in how it is bought and built. A-DIY engineers the deck, prepares the components to fit, and delivers them in one crate with instructions, so you assemble it instead of designing, measuring and cutting. Being engineered does not mean it automatically meets every local building requirement, so check your local rules.
14. **What comes with a 12×12 pressure-treated deck kit?**
   The 12×12 pressure-treated deck kit includes Grade 1 Southern Yellow Pine deck boards, 2×8 joists and 6×6 beams, all kiln-dried and pressure-treated and cut to fit; Tuff Block foundation blocks; galvanized screws and metal brackets; the drill bit; and step-by-step instructions with the 3D instructional app. Steps, railings and taller post kits are sold separately.

### FAQ answers — SizeComp (14 Q&As; answers live in the wireframe JS, revealed on click)

1. **How much does a 12×12 composite deck cost?**
   The A-DIY 12×12 composite deck is $5,700, with taxes and shipping calculated at checkout. That price covers the composite deck boards, the engineered pressure-treated frame lumber, Tuff Block foundation blocks, galvanized hardware, drill bit and assembly instructions.
   The total cost of a finished 12×12 deck also depends on site preparation (leveling the ground or adding gravel), any steps, railings or taller post kits, shipping to your address, permit fees where your town requires a permit, and labor. Most A-DIY customers assemble the deck themselves rather than paying a contractor. See our guide to [saving money when building a deck](Article09.dc.html).
2. **How many square feet is a 12×12 deck?**
   A 12×12 deck provides 144 square feet of outdoor space, calculated by multiplying 12 feet by 12 feet.
3. **Is a 12×12 deck big enough?**
   For one seating area plus a small dining table, usually yes. How well it works depends on furniture dimensions, walking clearance and how you plan to use the space.
   If you want separate dining and lounge areas, a [12×16](SizeComp.dc.html) or [12×20](SizeComp.dc.html) composite deck gives you more room.
4. **Can I build a 12×12 deck myself?**
   Yes. A-DIY's 12×12 composite deck is designed for DIY assembly. Its engineered components are prepared to fit together, which removes the measuring, cutting and material planning of traditional deck construction. A standard power drill is the only tool needed; the drill bit, step-by-step instructions and a 3D instructional app are included.
   Follow the installation instructions and any local requirements. Our guide on [how to build your own deck](HowTo.dc.html) walks through the process.
5. **What materials are needed for a 12×12 deck?**
   A composite deck generally needs composite deck boards, a structural frame of joists and beams, structural fasteners and connectors, and suitable foundation components. With the A-DIY 12×12, all of those come in the crate, with the frame in pressure-treated lumber. You supply a power drill and any site-preparation materials, such as gravel for leveling the ground.
6. **How long does it take to build a 12×12 deck?**
   Most customers assemble a 12×12 deck in 8–16 hours, typically over one weekend. One 12×12 customer finished in about 16 hours spread over four evenings, including site prep. Assembly time varies with experience, the number of helpers and site conditions. More in [how long it takes to build a deck](Article16.dc.html).
7. **Does a 12×12 deck need a permit?**
   It depends on your local building authority. Permit rules vary with deck height, size, attachment to the home and other construction details, so check with your building department before you build. A-DIY can provide engineering diagrams to support a permit application.
8. **What foundation does a 12×12 deck need?**
   The A-DIY 12×12 includes Tuff Block foundation blocks. They sit on prepared, level ground and carry the beams, which spread the deck's load to the ground. Depending on your site and local rules, the frame can also be set on in-ground footings, sono tubes or helical piles, which are not included. Check what your building department requires for your location.
9. **Can a 12×12 deck be built on uneven ground?**
   Yes, within limits. The posts can be cut to level the frame, and longer post kits with bracing are available when one side needs more height. On slightly uneven ground, gravel or cement tiles under the supports help even out the height. For steeper slopes, send our design team photos of your yard so they can recommend the right supports.
10. **How long does a composite deck last?**
   How long a composite deck lasts depends on your climate, sun exposure, moisture, how it was installed, and care such as periodic cleaning. A-DIY composite deck boards carry a 25-year warranty, and the engineered frame a 5-year structural warranty (see the [A-DIY warranty](PolicyWarranty.dc.html)). Those are warranty terms, not an estimate of how long the deck will last.
11. **What is the difference between a composite and pressure-treated deck?**
   Composite decking generally costs more upfront but needs less ongoing finishing. Pressure-treated wood typically has a lower upfront material cost but needs periodic maintenance, such as sealing or staining.
   At A-DIY, the 12×12 composite deck is $5,700 in Amazon Gray or Forest Wood, with a 25-year warranty on the composite boards. The [12×12 pressure-treated deck](SizePage.dc.html) is $4,899 with a 5-year structural warranty. Compare them in [Composite vs Wood](CompositeVsWood.dc.html).
12. **Can I add stairs or railings to a 12×12 deck?**
   Yes. Railings, steps and different-height post kits are available for the 12×12 and are sold separately. Chat with a design specialist to add them to your order.
13. **Is an A-DIY deck the same as a traditional deck?**
   It has the same structural layers as a traditional deck: deck boards on joists, joists on beams, and beams on a foundation. The difference is in how it is bought and built. A-DIY engineers the deck, prepares the components to fit, and delivers them in one crate with instructions, so you assemble it instead of designing, measuring and cutting. Being engineered does not mean it automatically meets every local building requirement, so check your local rules.
14. **What comes with a 12×12 composite deck kit?**
   The 12×12 composite deck kit includes composite deck boards in Amazon Gray or Forest Wood; Grade 1 Southern Yellow Pine 2×8 joists and 6×6 beams, kiln-dried and pressure-treated and cut to fit; Tuff Block foundation blocks; galvanized screws and metal brackets; the drill bit; and step-by-step instructions with the 3D instructional app. Steps, railings and taller post kits are sold separately.

## Appendix B – Reviews wall cards (verbatim; same 103 cards on ByMaterial, MaterialPage, MaterialComp, SizePage, SizeComp)

Customer text kept as written (typos and "pre-cut" included, see §10). Build as `review` metaobjects or from the reviews app; do not edit wording without the user's say-so.

| # | Name | Source | Title | Review text (verbatim) | Media |
|---|---|---|---|---|---|
| 1 | It’s Me | Trustpilot | I would highly recommend this company | I would highly recommend this company. I ordered the 12x12 deck and with the easy instructions I was able to build the deck by myself in a day. I’m already looking into another deck. |  |
| 2 | Mary O. | Google | Wood Deck - 12x12 | I’m a 62yr old nurse. I put this together by myself . The instructions are wonderful. I feel blessed to have this space for rest and relaxation. |  |
| 3 | John Taylor | Trustpilot |  | A great product well put together will definitely refer you to other people and I might buy an extension for another 12 x 12 platform to go off the one I have. Thank you so much for a great product. |  |
| 4 | Lori V. | Google | Composite Deck - 12x12 | We are so proud of our deck! We saved a ton of money by building it ourselves, giving us a sense of accomplishment. Thanks to A-DIY, the directions were easy to follow and materials well packed and arranged. We have been able to enjoy sitting out with a drink and have had a family gathering all ready. | image: Family relaxing on a gray composite deck outside a sliding door |
| 5 | Anthony V. | Google | Wood Deck 12x12 | The deck itself seems to be good quality and once I got the footings in place went together pretty easily. Yes, all and all I would definitely recommend this kit. Happy building peeps!!! | image: Pressure-treated wood deck with railing and patio umbrella on a lawn |
| 6 | David Owens | Trustpilot | Easy build 12x12 pressure treated deck | I bought a 12x12 pressure treated deck. Great company communication throughout. All materials come packaged in a crate. The material is packaged in order of use as you take from the top, allowing us to time our build over several evenings without having lumber scattered across the yard and remaining protected in the crate. Instructions are clear and there’s also an online step by step video guide. I’m not a construction oriented individual, but my wife and I put it all together (including site prep) in four evenings. About 16 hours, including beer breaks - and it still came out level and great looking. We put a sauna on it and now it’s our favorite place in the yard. Easy, painless, cost effective. I am planning on a second deck and will use A-Diy again. |  |
| 7 | Cindy S. | Google | Composite Deck 12 x 12 | I loved the pre-cut and pre-measured pieces to this deck. I feel it's very good quality. The color coating of the parts was very helpful. |  |
| 8 | David O. | Google | Wood Deck 12 x 12 | Easy |  |
| 9 | Frank M. | Google | Wood Deck - 12x12 | As easy to assemble as advertised. Nice fitment. Friends have complimented on it. |  |
| 10 | Brian H. | Google | Wood Deck Kit - 12x12 | We love the finished product and will be using it for years to come. | image: Wood deck with railing and steps at the door of a manufactured home |
| 11 |  |  |  |  | image: Customer comments praising the quality of an A-DIY deck kit |
| 12 |  |  |  |  | image: Customer comment about assembling an A-DIY deck in a weekend, with photo |
| 13 |  |  |  |  | video (poster) |
| 14 | Victor Ainza | Trustpilot | Backyard went from blah to WOW!!! | My wife and I wanted to make better use of a portion of our backyard and transform it into something both practical and enjoyable. To create more usable space facing our swimming pool, we decided to remove a built-in grill island that I had constructed in the early 2000s. This opened up the area and gave us the opportunity to create a true outdoor living and entertainment space rather than simply maintaining a patch of grass. After many discussions about our vision for the space, we decided on a wood deck topped with a pergola. Our goal was to create a dedicated entertainment and relaxation area overlooking the shallow end of the pool, where family and friends could gather and enjoy the outdoors. As with any project I take on, I devoted a significant amount of time to research. I reviewed hundreds of photos, studied landscaping concepts, compared deck designs, and explored numerous options before making a decision. After extensive evaluation, I chose A-DIY as the deck provider for several key reasons: competitive pricing, the kit-based assembly system, the warranty, and the fact that the product was engineered by professionals. I was particularly impressed by the thoughtful design. Everything arrived pre-measured, pre-cut, pre-drilled, and complete with all the necessary hardware, making the process incredibly efficient. The ordering process was straightforward and user-friendly. I reviewed the available layouts and dimensions, selected the design that best suited our space, and was pleasantly surprised to receive a discount as well. A few weeks after placing the order, three pallets of materials arrived. I reviewed the plans and overall design concept with my handyman so he could fully understand the intended look and layout. He was immediately impressed by the quality of the materials and confidently stated that the deck could be assembled in days rather than weeks. He was absolutely right. The entire project took approximately eight days to complete. Along the way, we incorporated a few custom touches, including a built-in step and wrap-around skirting to prevent animals from nesting beneath the deck. Since completing the deck and pergola, we've hosted several gatherings with family and friends. The feedback has been overwhelmingly positive: “Oh my God, that's beautiful!” “That came from a kit?” “It took less than 10 days to build?” “This looks like something you'd see at a resort!” My wife and I couldn't agree more. We are absolutely thrilled with our decision to choose an A-DIY deck. From the initial consultation and material selection process to delivery and assembly, every aspect of the experience exceeded our expectations. As an engineer myself, I have a deep appreciation for good design and thoughtful execution. The engineering, material quality, packaging, instructions, logistics, and overall assembly process reflect a tremendous amount of planning and attention to detail. Kudos to the entire A-DIY team, from the designers and manufacturing staff to the shipping and customer service teams, for creating such an exceptional product. The finished deck has completely transformed our backyard. Not only does it look incredible, but with the durability of the Trex materials, we're confident it will provide years of enjoyment and stand the test of time. Thank you, A-DIY, for delivering an outstanding product, a seamless ordering experience, and excellent customer service. We couldn't be happier with the result. | image: Composite deck with black pergola and sun loungers beside a backyard pool |
| 15 |  |  |  |  | image: Customer comment thread about an A-DIY deck order |
| 16 |  |  |  |  | video (poster) |
| 17 |  |  |  |  | image: Customer review recommending A-DIY with a photo of their finished deck |
| 18 |  |  |  |  | image: Customer review describing a great A-DIY deck buying experience, with photo |
| 19 |  |  |  |  | video (poster) |
| 20 |  |  |  |  | video (poster) |
| 21 |  |  |  |  | image: Customer comment thread asking about an A-DIY deck |
| 22 |  |  |  |  | image: Customer comment thanking A-DIY, with a photo of their gray composite deck |
| 23 | FRANK | Trustpilot |  | Every board is clearly marked for quick assembly. The fitment was good, impressed with the strength of the deck.Overall appearance was excellent. |  |
| 24 | Jan-nio J. | Google | Pressure treated - 12 x 18 | Absolutely love it! The experience has been exceptional, and I’ve already recommended it to several friends. It’s always a pleasure to support a service that truly delivers quality and excellence. |  |
| 25 |  |  |  |  | video (poster) |
| 26 | Rob C. | Google | I did it myself | I recently built my own deck kit from A-DIY, and the experience was beyond my expectations! I’m not a DIY expert by any means, but the instructions were incredibly user-friendly, and all the materials arrived securely packaged and ready for assembly. The most impressive part? I didn’t have to hire a contractor! The assembly process was smooth, ... | image: Wood deck with navy gazebo and potted plants on a lawn |
| 27 | Paula Y. |  | Wood Deck 16x32 | Deck was perfect. My landscapers installed it and one of them happens to be a framer by trade. He was impressed by how it went together rather quickly. It took them about 2 hours to put together. Whereas if they would have built it from scratch would have taken a full day. He said he would recommend this deck if anyone was looking to have one built. That speaks volumes! I am glad I found your company and I will recommend that people purchase this item from you if they are looking for a deck. And just as advertised with all the bits and pieces that went to put it together. Everything was there and everything went smoothly. I couldn't be more pleased! |  |
| 28 |  |  |  |  | video (poster) |
| 29 | Darrell | Google | Everything was as Promised | Everything was as promised with the quality and ease of putting pieces together. The delivery personnel were very courteous and professional. |  |
| 30 | Arick Hedin | Trustpilot |  | They worked to create my custom size. |  |
| 31 | Steven hall | Trustpilot |  | Quality, PROFESSIONAL service, Quality materials...I even had extra pieces 👏 👌...PROFESSIONAL and timely delivery |  |
| 32 | Thomas | Trustpilot | Very Impressive Deck | I’m just the person to prove this product is foolproof. Very easy to follow and build. I highly recommend using A-DIY. They are easy to work with and they use a great carrier in Estes. |  |
| 33 | Vicente B. | Google | Great Product | Great product and the customer support is the best . Went out of there way to make sure everything was right . | image: Freestanding pressure-treated wood deck on the lawn behind a modern home |
| 34 |  |  |  |  | video (poster) |
| 35 |  |  |  |  | video (poster) |
| 36 | MS | Trustpilot | I'm going to be totally honest | I'm going to be totally honest. The end result makes me so happy. My deck is beautiful and sturdy but the installation was frustrating.A shout out and big appreciation to Jay. Once she escalated my problems to upper management, they were resolved and I was a very happy customer. When a business explodes like A-DIY did, some manufacturing oversight gets lost. They promised they were going to do better. Their product is fabulous. My husband and I did not kill each other during installation so that is a big plus. I gave 4 stars because of the initial frustration. The finished deck is perfect. |  |
| 37 | DONAWA FLOWLER | Trustpilot |  | Directions were good with the addition of the app. Everything lined up and it looks great. The quality is good. |  |
| 38 | MARTIN | Trustpilot | Very easy | Very easy, quality wood. Very, very good customer service. |  |
| 39 | Gary Fagan | Trustpilot | Very nice deck. 16x16 I put together myself. Great product. | It was a lot cheaper and of the best quality. THANK YOU! |  |
| 40 |  |  |  |  | video (poster) |
| 41 | Steven hall | Trustpilot |  | professional, quality 👌 👏 materials |  |
| 42 | Charly M. | Google | Customer support is great! | They customer support it's great, I had a little issue and they helped me to get it done right away! Thank you! | image: Pressure-treated wood deck with patio furniture beside a gravel garden |
| 43 | Andrea M. | Trustpilot |  | The deck materials were delivered and there was no damage. Nice looking boards and easy to assemble. A little disappointed that 6 divider boards were missing and had to wait 2 weeks to get them to finish assembly, but pleased nonetheless. |  |
| 44 | Nader Sharif | Google | Just finished building our 16x20 deck… | Just finished building our 16x20 deck and I couldn’t be happier with the experience from start to finish. Everything we needed came in the kit, even the bit for the impact driver. The only thing we had to supply was the screw gun or impact driver itself. The deck turned out solid and all of the wood arrived in excellent condition. | image: Stained wood deck beside a travel trailer on a gravel campsite |
| 45 | William Vasalofsky | Trustpilot |  | Overall the project came together but I did a lot of research on building decks before building this deck and I was looking for areas where it said to level the foundation or make sure the whole project was square before moving from one step to another but I felt the directions lacked those caveats. I built the deck for about 2 hours a day after work in the hot sun and between heat exhaustion, heavy beams, and just being a little sick it took about 10 hours or would have if not taking the occasional day off |  |
| 46 | John Moreau | Trustpilot |  | I got a great quality deck kit at a great price. Assembly and directions were easy to follow. |  |
| 47 |  |  |  |  | video (poster) |
| 48 | Daniel Gifford | Trustpilot | Great product! | The ease of ordering my new deck, the cost was in line with my budget. The staff was professional and answered all my questions. |  |
| 49 | Travis Ramsdell | Trustpilot |  | The customer service from day one was great. I had not seen the specific size deck I wanted so reached out and the team was very responsive and said it wasn't a problem at all accommodating the size I needed. Absolutely everything needed came with the kit. I didn't need to get anything extra. The build process could not have been simpler. |  |
| 50 | Charlene Vallee | Trustpilot |  | The deck expert answered all my questions. I was able to track my order easily. When it arrived there was one cracked board. I took a picture and responded to the email they sent asking if the order had arrived in good condition. I received my new board within a week. The quality of the wood was outstanding! The instructions are clear and all the pieces are clearly marked. We have already highly recommended ADIY to our friends. We will be putting it together next week and are beyond excited! |  |
| 51 | Tal D. | Google | Very easy to assemble. | Very easy to assemble! Greta consumer service!! The price was great! Highly recommend! | image: Backyard wood deck with outdoor sofa and shade sail under trees |
| 52 | BILLI-JO S | Trustpilot | 16 x 28 grey composite deck | I ordered the 16 x 28 composite deck in grey, with 39 inch risers, for my front porch. It went together very well. I love it. I am so happy with it that I ordered another 16 x 28 for my back porch. The front is finished except the gazebo and rod iron railings ( which will be later). The back porch is almost finished, and I ordered another smaller deck for my sliding glass door. 5 star. |  |
| 53 | Michael B. | Google | Composite Deck 16x20 | Great service with a real effort towards the customer. Can’t complain a bit. I loved the approach of “here is what we understand and how we are proceeding, if this doesn’t work for you please let us know, no need to get back with us if everything is ok”. I missed a call or two along the way and this was the approach taken. Information provided in the messages was detailed so I was well informed, I had the opportunity to make a correction if necessary and if all was good then there was no need to follow up. I hate when companies just say to call them back with no info and it was something completely trivial and wasting my time. The A-DIY approach was PERFECT for me as it progressed the order and I was fully informed even if I missed the call. | image: Homeowner assembling a gray composite deck with dining set behind a new house |
| 54 | Cindy A. Siller | Trustpilot |  | Precut and color coded pieces were extremely easy to work with. Good quality material. |  |
| 55 | Monica W. | Google | I absolutely love my deck | I absolutely love my deck. From the start, the A DIY team was super helpful. They gave me great advice on what size would work best for my space and made the whole process really smooth. The kit arrived in about 10 days, packaged securely in a solid case. One of the parts looked a little damaged, so I reached out and they sent me a replacement t... | image: Wood deck with chaise lounges on artificial turf under tall trees |
| 56 | Steven M. | Google | Coming along great! | I am almost done assembling the deck kit. I had to stop in between and give a review and share my progress, as I was so surprised by how easy the process has been so far. My wife cant believe that I am able to build a deck myself :). Thank you A-DIY. | image: Brown composite deck with matching railing beside a white house |
| 57 | David Owens | Trustpilot |  | Good communication. Easy construction with clear instructions. Looks good, functions great. |  |
| 58 | Megan | Google | I am glad I found your product | I am a single mom to a 12 year old autistic son. I work full time and am always strapped for time and resources. I got this deck up myself! I am glad I found your product. | image: Person lying on a freestanding A-DIY wood deck on a wooded lot |
| 59 | Ryker Walker | Trustpilot | Great company, great quality | The customer service from the start was useful and very thorough. I needed to see if my space would be a good match for the kit and was guided through the process. And, yes it works and it looks great. The instructions were clear and straightforward. |  |
| 60 |  |  |  |  | video (poster) |
| 61 | Chris Gilligan | Trustpilot | It went together so easily and nothing… | It went together so easily and nothing was missing. Great quality and satisfying experience.Looks perfect in its place. |  |
| 62 | karen | Google | It's done | Cant wait for the grandkids to enjoy it now! | image: Stained wood deck platform in a fenced backyard |
| 63 |  |  |  |  | video (poster) |
| 64 | Beth | Trustpilot | Can be built by one person | As a 61-year-old retiree, I was able to assemble my 12 x 24 composite deck completely by myself (on a compound slope, no less). This is a credit to their design team's ability to make the build process nearly "Lincoln Log" esque. The fit was spot on for the most part, and only minor adjustments were needed. Typical of any large construction project. I came up short of a few composite screws and plugs, but their customer service quickly sent me the missing parts. They even reimbursed me for one board I had to replace due to warpage. I saved enough money by doing it myself, it was like getting the hot tub I put on it for free. |  |
| 65 | Marina | Trustpilot |  | I had a fantastic experience from start to finish and can highly recommend this company. The whole process was smooth, professional and stress free. Customer service was excellent, always available, even after the initial purchase and delivery. That level of support really made a difference. The delivery was also great. Everything arrived exactly as expected and in perfect condition. Most importantly, the deck looks amazing. It was fairly easy to install, being this my first ever big DIY project (never used a drill and never worked with wood before). I am extremely happy with the final results and would definitely recommend them to anyone looking for quality products and outstanding service. |  |
| 66 |  |  |  |  | video (poster) |
| 67 | Andre Huggins | Trustpilot | Great service all around! | From start to finish the service was great. I was constantly updated on the status of my order and it was delivered on time. All parts were there and no damage. |  |
| 68 | Alexa Luria | Trustpilot | 10/10 recommend | It’s amazing. So easy and quick to put together, super efficient, amazing quality. 10/10 |  |
| 69 |  |  |  |  | video (poster) |
| 70 | Patrick Mungovan | Trustpilot | 14x14 deck | The deck came beautifully packaged and all in great shape. I printed the instructions and read them a couple times and then we started the process of putting everything together. The instructions were spot on and every piece fit perfectly. It was so easy to build…just like a Lego set. I highly recommend A-DIY! I wish I could add photos but it won’t let me |  |
| 71 | richard | Trustpilot |  | It saves me a lot of time putting it together. |  |
| 72 | Henry G. | Google | I love my deck | I love my deck, thanks A-DIY. | image: Stained wood deck under a timber gazebo with patio seating |
| 73 | Sandra | Trustpilot | It will take two people, but so worth it. | The communication was great during the order and shipping process. The boards were cut perfectly and once we found the video instructions it was fairly easy to assemble. You will need 2 people to assemble the base, but one person can easily finish the top and skirt boards. I also used a sealant because I live in Florida and summers are wicked. It took quite a while to receive my kit, but they updated me quickly when I made inquiries. I have a gravel driveway. The driver chose to wait until the end of the day, to unload my crate so that he could back down my driveway and not leave it sitting on the curb. I really appreciated that. He was gracious and did the best he could to get it as close to the site as possible. The deck is amazing. I love using it. I put a protective pad under my firepit and plan on using it until it gets too hot. 12' X 12' is large enough for 4 Adirondack chairs, 2 footstools, 2 small tables and a small square firepit. |  |
| 74 | Imran K. | Google | I am far from a handyman | I am far from a handyman but the wife wanted a deck in the backyard and I couldn’t see myself dishing out $20,000 for someone to come build it for us. I ended up seeing an ad for this company and was blown away by the price and ease of install. 2 of our neighbours ended up ordering as well! | image: Low pressure-treated wood deck on a backyard lawn next to a shed |
| 75 | jeb | Trustpilot | It comes together | The quality of the material was not compromised and customer service stepped up for a few pcs. that were damaged. |  |
| 76 | Holland A Mertell | Trustpilot | A good project that I did myself. | What made it a project that I could do myself is that everything and the box beams were pre-cut and partially assembled. The step by step instructions left very little guesswork. I think almost anyone could build from one of these kits. The only part that took experience or knowledge beforehand was leveling the locations of the footing pads |  |
| 77 |  |  |  |  | video (poster) |
| 78 | Chad | Trustpilot | Easy peasy | Easy to follow the steps to install. The customer service team was great as well. |  |
| 79 |  |  |  |  | video (poster) |
| 80 | Kayla Zsilavetz | Trustpilot |  | We built a full 16x20 deck in one weekend with the A DIY kit. Just me, my wife, and a drill. No contractors, no measuring, no guessing. Every single piece was labeled, organized, and easy to follow. The best part? It goes together like legos for adults. We saved thousands doing it ourselves and actually enjoyed the process. Well… most of it. These kinds of projects definitely test your marriage 🤣🤣 The instructions were clear, the kit was complete, and the results look like something we waited months for… but we built it ourselves. I’ve never seen a DIY product this well thought out and user-friendly. If you want a deck fast and don’t want to deal with contractors, this is it. We are blown away. Thank you for giving us our favorite space in our new home. |  |
| 81 |  |  |  |  | video (poster) |
| 82 | Rick H | Trustpilot | Deck went together easy and looks great | The deck went together easily and looks great. Had one little issue and A-DIY made it right fast. |  |
| 83 | Danny | Trustpilot |  | Precut lumber is amazing and makes for fast assembly. |  |
| 84 | Roy M. | Google | Love mine, Getting another for my parents! | I love my composite deck. The Amazon grey color is beautiful. The assembly of the kit is very easy. Just purchase another one for my parents house. | image: Gray composite deck with white railing, steps and patio umbrella |
| 85 | Greg P. | Google | Lego! | All the pieces fit together like lego. At first I was sceptical, but once I started assembling the deck, everything came together so seamlessly. I was able to add railings and a step to the deck myself. This is a great product and absolutely love the customer support team. | image: Pressure-treated wood deck with railing and steps behind a white house |
| 86 |  |  |  |  | video (poster) |
| 87 | charles | Trustpilot |  | The price was great and the delivery time was great. Will look great once I get it installed. |  |
| 88 | John H. | Google | Love my Deck! | Easy to assemble and love my deck. | image: Small pressure-treated wood deck in a fenced yard beside a dark house |
| 89 | Gee A. | Google | Customer support is great | My spouse & I built this A-DIY 12 x 16 deck for our Airstream. It took as about 8 hours, that includes level the ground. Customer support is great. | image: Wood deck with striped sun loungers, outdoor rug and planters |
| 90 | eric chambers | Trustpilot | Was a fun project | It was a fun project! I'm no carpenter by any means! I've always wanted a deck for my small backyard but 10s of thousands of dollars will never be in my budget. My 93 year old grandmother stays with me and now she can walk comfortably out the back door and enjoy the outside gathering. My friend and I put it up in a day and a half. We raised it from its designed height and built steps. Everything was in the neatly organized crate!! I didn't see a single board! My friend and I had fun and my Grandma was over the moon. Just need Deck railing and possibly a pergola. The price was right!! |  |
| 91 |  |  |  |  | video (poster) |
| 92 |  |  |  |  | video (poster) |
| 93 | Timothy G. | Google | Composite Deck 16x16 | This is the only way to go if you're considering replacing your old deck. High quality materials delivered to your home. Comes with everything you need and is pretty easy to construct. I love mine! |  |
| 94 |  |  |  |  | video (poster) |
| 95 | Chris G. | Google | Composite Deck Kit 12x16 | Super easy and awesome quality |  |
| 96 | Cheryl G. | Google | Wood Deck 12x18 | Great product. Awesome quality. | image: Wood deck with black railing and steps beside a white shed |
| 97 | Ryker w. | Google | Wood Deck 12x18 | Beautiful, easy, one weekend job! |  |
| 98 |  |  |  |  | image: Customer review with four photos of their finished A-DIY deck |
| 99 | Scott H. | Google | Wood Deck 12x20 | Went together real easy. Plans were easy to follow. |  |
| 100 | Shane M. | Google | Wood Deck - 6x20 | Ordering was easy, shipping took a little longer than originally expected, but wasn't an issue. The materials were well packed and protected, assembly was easy. I was able to assemble a 6' x 20' deck myself in a day. Highly recommended. | image: Stained wood deck with rocking chairs and pink flowers along a white house |
| 101 | Keith W. | Google | Wood Deck 12x18 | The deck turned out great. I built it on my own and added a few small custom touches, like stairs and supports for a future pergola. The overall process was pretty straightforward, and I didn’t have to worry about the engineering side of things. All in all, it took about five days, including staining and building the pergola. | image: Stained wood deck with red-curtained gazebo, lounge seating and hammock chair |
| 102 | Debra N. | Google | Composite Deck - 16x20 | Great product. Looks beautiful! |  |
| 103 | Steven S. | Google | Composite Deck - 12x18 | I have been very satisfied with the quality and structure of this deck. I would definitely recommend it to anyone looking to upgrade their backyard! | image: Gray composite deck with black gazebo and patio furniture in a fenced yard |
