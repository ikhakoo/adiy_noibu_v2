# 02 — Home page (Main.dc.html 1440 / MMain.dc.html 390) + reusable "Extra" blocks

Source files: `Main.dc.html` (desktop, 1440 × 4197), `MMain.dc.html` (phone, 390 × 5228). Both are computed-style captures of the live site: every class `cNN` maps to exact CSS in the file's `<style>`. All values below are taken from those classes (no estimates). The page body default (class `.q`) is **Outfit 18px / 32.4px, letter-spacing .6px, colour rgba(18,18,18,.75), page bg #F7F9FA**. Elements that don't set their own size inherit this.

Page frame: `<dc-import name="Header" s="home=1">` (phone: `HeaderM s="home=1"`) → 11 sections → `<dc-import name="Footer">` (phone `FooterM`). The hero has `margin-top:-150px`, so the home header sits **transparent over the hero** (header variant `home=1`; covered by the header group report).

Interaction scripts: in-file `<script type="text/x-dc">` (one script shared by every artboard). State boards (VidPlay, GalMore, GalBox, Faq*) are not separate designs: they `dc-import` Main with `only=<section>` and `do=<click selector>`, i.e. they are the same sections after a click.

Canvas notes for this group (verbatim):
- VidPlay: "Click a video or its play button. The arrows move the row. The bar shows how much has played."
- GalMore: "Load more adds the next photos."
- GalBox: "A click opens the photo large, with arrows and close."
- FaqOpen: "Each tab has its own questions. A click opens the answer."
- StyleFade board (global): "Sections fade in and rise" (applies to all sections; see 03-styles report).

Section order (desktop = phone, same order, 11 sections):

| # | data-sec | Purpose |
|---|---|---|
| 1 | `image_banner` | Hero, H1 |
| 2 | `feature_icons_bar_g8dW8t` | 4 trust icons (phone: marquee) |
| 3 | `logo_bar_YaqFDM` | Press quote + 3 press logos rotator |
| 4 | `image_with_text_WPrWpk` | "A Deck So Easy" video + text |
| 5 | `comparison_cards_i9fVnQ` | Wood vs Composite kit cards |
| 6 | `image_with_text_LqDRXM` | Financing band (Klarna/Affirm) |
| 7 | `video_carousel_Fe9ewP` | 16 customer videos carousel |
| 8 | `real_life_gallery_cBDXVt` | Photo mosaic + Load more + lightbox |
| 9 | `verified_reviews_wall_new_A44Cdr` | Rating summary + masonry reviews wall (99 cards, collapsed) |
| 10 | `tabbed_faq_accordion_wXDX99` | 7-tab FAQ accordion |
| 11 | `consultant_cta_banner_qfpJDQ` | Dark "Talk to an Expert" CTA |

(`data-sec="states"` appears only inside the script string, not as a rendered section.)

---

## 1. `image_banner` — Hero

**Copy (verbatim)**
- `<h1>` **Meet Your New Favorite Place** (the only H1 on the page)
- body (div, desktop has a `<br>` after "create,"): "We rethought every step of the experience, so your deck is easier to create,<br>simpler to own, and yours to enjoy however you imagine." — phone: same sentence in one `<p>`, no `<br>`.
- button (`<a href=DeckKits>`): **Build Yours**

**Media**
- Desktop: 1 image, 1440 × 804.5, `object-fit:cover`, alt "Collage of A-DIY decks used for relaxing, yoga and outdoor lounging". Overlay `<i>` black opacity 0 (overlay setting = 0%). Wrapper bg rgba(18,18,18,.1).
- Phone: **3 different images in a horizontal swipe slider** (overflow-x:auto, each slide flex-basis 100%, 390 × 724.172, cover), no dots/arrows visible:
  1. "Woman doing yoga on a freestanding wood deck in a garden"
  2. "Outdoor lounge chairs and fire table on a wood deck at dusk"
  3. "Dog resting on a dark composite deck under a pergola at dusk"
  → Desktop uses one collage image, phone uses 3 slides: the section needs a desktop image + a list of mobile slide images.

**Layout / style**
| | Desktop | Phone |
|---|---|---|
| Section | margin-top −150px, height 804.5 | margin-top −150px, height 724.172 |
| Content box | margin 0 20, padding 50; inner padding 200 0 40, centred, colour rgba(255,255,255,.75) | absolute over slides; padding 200 15 40 |
| H1 | 56px / 72.8px, 700, #FFF | 34px / 44.2px, 700, #FFF |
| Body | margin-top 10, #FFF, 18/32.4, letter-spacing normal | margin-top 15, p 18/32.4 |
| Button row | margin-top 20, gap 10 | same |
| Button | 157.234 × 47, padding 0 30, radius 8, bg #FFF, text #000, 500, 18px (inherited)/21.6, ls 1px | min-width 147.641, h 47, line-height 19.2, nowrap |
| Button hover | bg #000, text #FFF, translateY(−2px), box-shadow `rgb(43,79,66) 0 0 10px, rgb(0,0,0) 0 0 2px, rgba(43,79,66,.6) 0 0 30px` (all transitions .3s ease) | same |

**Reuse**: `image_banner*` (different instance `image_banner_HeJkDJ`) on About, Consultation, WhyADIY, ThankYou (+ phone). Same section type, different content.

---

## 2. `feature_icons_bar_g8dW8t` — trust icons

**Items (icon 32×32 + 1 or 2 lines, verbatim)**
1. "The World's First and Only" / "Professional Grade Deck kit" (icon alt "The World's First and Only")
2. "American Engineering" (alt "American Engineering")
3. "A-DIY Patented Deck System" (alt same)
4. "5 Years Structural warranty" / "25 Years Composite warranty" (alt "5 Years Structural warranty")

**Layout**
- Desktop: bg #F7F9FA, padding 50 0 (height 136.984); inner margin 0 20 + padding 0 20; `grid` 4 × 317.5px, gap 30, items centred, flex gap 15, nowrap. Line 1: `<p>` 14px/16.8 #000 margin-bottom 2; line 2: `<p>` 14px/18.2 #000.
- Phone: padding 20 0 (height 76.984); **infinite marquee**: track `display:flex; gap 40; padding-right 40; animation: fimq 20s linear infinite` (`@keyframes fimq {from{transform:translateX(0)} to{transform:translateX(-100%)}}`); the item group is rendered twice for a seamless loop.

**Reuse**: a different instance `feature_icons_bar_2_QPfVGQ` on DeckKits (+phone) → same section type.

---

## 3. `logo_bar_YaqFDM` — press quote + logos

**Copy**: `<blockquote>` (with the straight quote marks as text): **"American ingenuity has always challenged the old way. A-DIY is doing it again."** — only ONE quote exists in the wireframe; it re-animates each time the active logo changes.

**Logos (3)**: "Home Living Handbook logo", "Medium logo", "Haute Living logo".

**Layout**
| | Desktop | Phone |
|---|---|---|
| Wrapper | margin 0 20, padding 35 50, height 336.5 | padding 0 15, height 218.938 |
| Card | bg #FFF, radius 15, padding 20 0, column centred, text-align center | padding 20 10 |
| Quote box | height 80, margin-bottom 25, overflow hidden | height 80 |
| Quote | 20px / 28px italic, #222, padding-left 15, width 850 | 17px / 23.8px italic, width 340 |
| Logo track | 3 cells, each flex-basis 33.333% (433.33), padding 10 15 | 2 visible, flex-basis 50% (170), track slides |
| Logo img | width 180 (h 48 / 101.5 / 54.5), contain | width 140 (h 37.33 / 78.94 / 42.38) |
| Inactive logo | opacity .35, filter grayscale(1) | same |
| Active logo | opacity 1, grayscale(0), scale(1.08), transition .4s | same |

**Interaction** (script): auto-advance every **3000 ms**; hovering a logo stops the timer and activates it, mouse-leave restarts. On change the quote jumps to translate 0 ±90% / opacity 0 then animates in (`translate .4s cubic-bezier(.16,1,.3,1), opacity .35s ease`). Track moves `translateX(-n×100/visible %)` with `.5s ease-in-out` when fewer logos fit than exist (phone). Hover CSS also scales an underline `i[data-ps]` scaleX(1).

**Reuse**: not on any other page (only the Extra `LogoBar` board).

---

## 4. `image_with_text_WPrWpk` — "A Deck So Easy"

**Copy**
- `<h2>` "A Deck So Easy," (black) + second `<h2>` "Anyone Can Build It" (#194636). ⚠ Two H2 elements for one heading → recommend one H2 with a `<span>` for line 2 (visual unchanged).
- Feature 1 (icon 50×50 in circle bg #EEF4EE, alt ""): label "DESIGNED TO GO TOGETHER" / sub "Every part. Every step. Simplified."
- Feature 2: "BUILT BY REAL HOMEOWNERS" / "Most have never built a deck before."
- Buttons: **Build Your Deck** (→ DeckKits) · **Learn More** (→ `#chat`, opens chat)

**Media**: 1 video (autoplay muted loop playsinline, poster), desktop 628 × 630 radius 8 cover (wrapper 632 tall, 1px border rgba(18,18,18,.05)); phone 358 × 360 radius 15. Autoplays when ≥20% in view (IntersectionObserver), pauses when out.

**Layout**
| | Desktop | Phone |
|---|---|---|
| Section | padding 52 0, bg #F7F9FA; inner padding 0 50 | padding 39 0; inner padding 0 15 |
| Card | padding 20, radius 15, bg #F2F2F2; flex **row-reverse** (video right), gap 0 | padding 20 0; **column-reverse** (text on top, video below), gap 20 |
| Text col | padding 60 40 70 40, left aligned | padding 20 10, centred |
| H2s | 40 / 52, 600 | 28 / 36.4, 600, centred |
| Features | margin-top 30, row, gap 20; each flex gap 5 | column, gap 15, centred |
| Label | 12 / 19.2, 500, uppercase, #194636, mb 3 | same |
| Sub | 11 / 14.3, #333 | 13 / 16.9 |
| Buttons | margin-top 40, gap 10; each 264 × 47, padding 0 30, radius 8, 16 / 19.2, ls 1px | stacked column, each 166.594 × 47, 15 / 18 |
| Primary | bg #194636, 1px #194636, text #F3F3F3; hover = black glow (as hero) | same |
| Secondary | bg #EFF9F5, 1px #194636, text #000; hover = outline ring only (`i[data-ps]` shadow 1px #F3F3F3) | same |

**Reuse**: same instance `image_with_text_WPrWpk` on Consultation (+phone); heading also on StyleFade board.

---

## 5. `comparison_cards_i9fVnQ` — Wood vs Composite

**Copy**
- `<h2>` "A real deck, engineered to come together."
- link "In-Depth Deck Comparison →" (→ DeckKits)
- Card 1: badge "maintenance" (**rendered with opacity 0**, a spacer so titles align) · `<h3>` "Wood Deck Kit" · "From" "$3,699.00" · "Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried." · button "Shop Now →" (→ ProductWood) · features: "Built To Resist The Elements", "Naturally Beautiful", "Engineered for Strength", "5-Year Structural Warranty" · image alt "Wood Deck Kit" (links to product)
- Card 2: badge "LOW MAINTENANCE" · `<h3>` "Composite Deck Kit" · "From" "$5,700.00" · "Engineered For Lasting Beauty." · "Shop Now →" (→ ProductComposite) · features: "25-Year Warranty", "Sustainability", "Stain and Fade Resistance", "barefoot Friendly" (source lowercase "b"; CSS `text-transform:capitalize` shows "Barefoot Friendly") · image alt "Composite Deck Kit"

**Media**: 8 feature icons (max 40×40, scale-down) + 2 product photos (desktop max-width 640, phone 338.391; bottom-left/right radius 16, cover).

**Layout**
| | Desktop | Phone |
|---|---|---|
| Section | padding 36 0, bg #F7F9FA; inner margin 0 20 + padding 0 50 | padding 27 0; inner padding 0 15 |
| Header | flex space-between, mb 25 | column, gap 10, mb 25 |
| H2 | 40 / 52, 600, #121212 | 28 / 36.4, left |
| Link | 14 / 25.2, #194636, underline, offset 4px | 202.297 × 44, centred |
| Cards | flex wrap, gap 20, basis 320 grow → 2 × 640, h 804.594, radius 16 | **horizontal scroll**: basis 94% (338.391 × 596.141), gap 15, bleed −15/+15, cursor grab, trailing 15px spacer |
| Card bg | 1: #FFF · 2: #EBECEB | same |
| Content | padding 30 20 0, centred | padding 20 5 0 |
| Badge | 10 / 18, ls 1px, uppercase, padding 4 12, radius 4, bg #1B4D3E, #FFF, mb 15 | same |
| H3 | 26 / 33.8, 400, #121212, mb 10 | same |
| Price row | gap 8, 16 / 28.8; "From" #666, price #111 700, mb 12 | same |
| Desc | #555, 18 / 25.2, mb 20 | 13 / 18.2 |
| Shop Now | padding 10 25, radius 6, bg #1B4D3E, #FFF, 14 / 25.2, mb 25, 135.516 × 45.19; hover black glow | padding 5 25, 44 tall |
| Features | grid 4 × 112.5, gap 10; icon wrapper mb 10, icon mb 15; label 10 / 12 #333 capitalize | 4 × 74.6; label 9 / 10.8 |
| Scrollbar | — | custom: track 360 × 8, radius 9999, bg #E0E0E0, margin-top 25; thumb 190.406 × 8 bg #1B4D3E, draggable, 44px hit area |

**Reuse**: same instance on FAQ, ThankYou (+phone). Extra `KitCards` board is a variant (see "Extra boards").

---

## 6. `image_with_text_LqDRXM` — Financing band

**Copy**
- `<h2>` "BUILD NOW, PAY LATER" (eyebrow styled as H2 ⚠)
- `<h2>` `<strong>`"Flexible Payment Plans"`</strong>`
- `<p>` "Get your deck now with $0 down and 0% interest. Enjoy flexible and transparent payments up to 24 months." `<br>` `<em>`"Financing is subject to credit approval. Terms and conditions apply."`</em>`

**Media**: 1 image (Klarna/Affirm logos), alt "Pay later with Klarna or Affirm", contain; desktop 401.281 × 86.672, phone 340 × 73.656.

**Layout**
| | Desktop | Phone |
|---|---|---|
| Section | padding 36 0, bg #F7F9FA; inner margin 0 20 + padding 0 50 | padding 27 0; inner padding 0 15 |
| Card | padding 30 40, radius 8, bg #ECEBEB; row-reverse (image right), align centre | padding 20 10; column-reverse (text top, image below), gap 20, centred |
| Text col | padding-right 100 | centred |
| Eyebrow H2 | 24 / 31.2, 600, #4F453F | 20 / 26 |
| H2 | margin-top 10, 40 / 52, 600, #26170C | 28 / 36.4 |
| Body | margin-top 15, colour #4F453F, p 18 / 32.4 | same, centred |

**Reuse**: same instance on all product pages (ProductWood/Composite/Reserve/Split, ReserveComp, SplitComp + phone). Extra `PayBand` board is a variant.

---

## 7. `video_carousel_Fe9ewP` — customer videos

**Copy**: `<h2>` "Every Deck Has a Story" · `<p>` "From the first piece coming together to your new favorite place, see the A-DIY experience through the people who’ve built it." (curly ’) · buttons aria-labels "Previous slide", "Next slide", "Play / Pause", "Mute / Unmute".

**Media**: **16 videos**, each with its own poster image (portrait, desktop 310 × 540, phone 270 × 490, cover, radius 12, bg #000). Poster `<img>` sits over the video (alt "").

**Layout**
| | Desktop | Phone |
|---|---|---|
| Section | padding 56 0, bg #FFF; inner padding 0 50 | padding 42 0 60; inner padding 0 15, mb 20 |
| Header | flex space-between, align end, mb 20 | same, arrows moved |
| H2 | 40 / 46, 600, #1C1B18 | 28 / 32.2 |
| Desc | margin 8 0 18, #666, 18 / 32.4 | same |
| Arrows | 42 × 42 circle, 1px rgba(0,0,0,.15), transparent; icon 16 × 16 fill #1C1B18; gap 8 | 44 × 44, **below the track, centred** (absolute, top 765.75, left 156) |
| Arrow hover | bg #1B4D3E, icon #FFF, border #3E261A | same |
| Track | overflow-x auto (scrollbar hidden), flex gap 20, height 540 | height 490 |
| Controls | absolute bottom (top 486, left 16), width 278, gap 10 | top 430 |
| Play / Mute | 38 × 38 white circles, shadow 0 2 8 rgba(0,0,0,.2), icon 16 #222 | 44 × 44 |
| Progress pill | 182 × 18, white, radius 999, padding 0 8, backdrop blur 2px; track 166 × 3 rgba(27,77,62,.42) radius 2; fill #1B4D3E; thumb 8 × 8 circle #1B4D3E | flexible |

**Interaction** (VidPlay state): click poster or play → plays that video (others pause), poster fades out, play icon becomes pause; click again pauses (poster shows a frame of the paused point). Mute button toggles sound (starts muted). Progress fill/thumb follow `currentTime/duration`. Arrows: `scrollBy(±max(320, trackWidth/2))` smooth. Carousel videos do **not** autoplay.

**Reuse**: same instance on Consultation, WhyADIY, all product pages, ReserveComp, SplitComp (+phone). Type also on City, CityB, State, StateB, DeckVsPatio, MaterialComp, MaterialPage, RV, SizeComp, SizePage (+phone) — 35 artboards. **One section, video list from metaobjects.**

---

## 8. `real_life_gallery_cBDXVt` — photo mosaic

**Copy**: `<h2>` "A-DIY, in real life" · `<p>` "TAG US @decks" · button "LOAD MORE" · (after click) "SHOW LESS".

**Media**: 14 images on load = 2 blocks × 7; `Load more` adds 14 more (2 blocks) → 28 total. Square crops (cover). See Appendix B for every image + alt.

**Layout**
| | Desktop | Phone |
|---|---|---|
| Section | bg #F4F4F4; inner margin 0 20 + padding 36 50 | padding 36 15 |
| Head | mb 24, left; H2 40 / 48, 600, #111, mb 5; p #666, ls .5px, uppercase (18/32.4) | H2 28 / 33.6; p 18 / 32.4 |
| Blocks | column, gap 16 | same |
| Block grid | 5 cols × 250.39, gap 12, 2 rows; block 1 `featured-pos-left` areas `"feat feat img2 img3 img4" "feat feat img5 img6 img7"`; block 2 `featured-pos-right` `"img2 img3 img4 feat feat" "img5 img6 img7 feat feat"` (alternates) | 2 cols × 176, gap 8; featured spans 2×2 (360 × 360) then 6 × 176 squares; same pattern every block (no mirroring) |
| Feature img | 512.8 × 512.8 | 360 × 360 |
| Small img | 250.4 × 250.4 | 176 × 176 |
| Radius | 4 | 4 |
| Img hover | scale(1.03), .3s | same |
| Button row | margin-top 32, centred, gap 12 | same |
| LOAD MORE | 145.938 × 44, padding 12 32, radius 8, bg #EFF9F5, 1px #194636, #000, 14px; hover bg #000, border #000, text #FFF | same |

**Interaction**
- GalMore: "LOAD MORE" appends the next block(s) of 7 (fade-in `zzf .5s`); "SHOW LESS" appears to its left (same style, margin-right 12) and removes all added blocks + scrolls to section top; LOAD MORE hides when no images remain.
- GalBox (lightbox): click any photo → fixed overlay rgba(0,0,0,.9), fade .2s; image max-width calc(100% − 150px), max-height 88vh, contain, radius 4; "‹" / "›" buttons 56 × 56, Outfit 300 48px white; "×" close top 10 right 14; backdrop click closes; arrows wrap around all gallery photos.

**Reuse**: same instance on Consultation, WhyADIY (+phone); heading also on DeckVsPatio.

---

## 9. `verified_reviews_wall_new_A44Cdr` — reviews

**Copy (header)**
- `<h2>` "The Deck Gets The Compliments. The Experience Earns The Reviews."
- "4.8" · star graphic (SVG 260×48 viewBox, 5 stars with half-fill gradient) · "Based on" **"1,865"** "reviews"
- Bars: "5 stars" 91% · "4 stars" 9% · "3 stars" 0% · "2 stars" 0% · "1 stars" 0%
- Button (link to Reviews page): **See More**
- Per-card button: "Read More" (toggles to "Read Less")

**Cards**: **99** in a 4-column masonry (desktop) / 1 column (phone): 21 video, 7 screenshot images, 48 text, 23 text+photo. Sources: 37 Trustpilot, 33 Google, 1 Facebook (Paula Y., inline SVG), 28 media-only. All text cards show "★★★★★" (5 stars). Full verbatim list in **Appendix A**.

**Layout**
| | Desktop | Phone |
|---|---|---|
| Section | padding 20 0 60, bg #F4F4F4, colour #111; inner padding 0 50 | inner padding 0 15 |
| Head box | margin 0 250 40 (800 wide) | full width |
| H2 | margin 33.2 0 24, 40 / 52, 600, #121212, centred | margin-top 20.75, 25 / 32.5 |
| Summary row | margin 60 0, flex space-between, gap 24 | column, gap 20, mb 20 |
| Score block | padding-right 28, border-right 1px #E2E2E2; "4.8" 64 / 57.6 700 mb 12; stars wrapper 120 wide; "Based on…" 16 / 28.8 500 #333 | no divider; text 18 / 32.4 |
| Bars | column gap 6, padding 0 10; row gap 12, 12 / 21.6 #666; label 45 wide right; bar h 10, radius 5, bg #ECECEC; % label 32 wide | same |
| Bar fills | 5★ #00B67A · 4★ #73CF11 · 3★ #FFCE00 · 2★ #FF8622 · 1★ #FF5023 (Trustpilot palette ⚠) | same |
| Wall | 1300 wide, **collapsed height 1000px** (overflow hidden, max-height transition .4s); full height 10,456.9 | 360 wide, collapsed 1000; full 43,862 |
| Columns | 4: left 0 / 325 / 650 / 975; card width 311 (gap 14), vertical gap 20 | 1 column, card width 360 |
| Card | radius 18, 1px #EAEAEA, bg #F4F4F4, shadow 2px 2px 12px rgba(0,0,0,.05); text cards padding 15 | same |
| Text card inner | padding 0 10 20; name 14 / 25.2 700; source logo Trustpilot max 70×20, Google 20×20; stars #000 ls 1px; title 15 / 27 500 mb 4; body #444 18 / 27, **4-line clamp** (108px); "Read More" 13px 600 #1E4D3B, margin-top 6, padding-top 4, hover underline | body 18 / 27 |
| Image card | screenshot 309 × 477.36, radius 18 | full width |
| Video card | 311 × 552.875 (9:16), radius 18, bg #000; centre play badge 60 × 60 circle rgba(255,255,255,.9) shadow 0 4 15 rgba(0,0,0,.2), triangle 16×20 #111; "Toggle Audio" 38 × 38 circle rgba(0,0,0,.6) blur 4px top 15 / left 258, opacity 0 → 1 on hover; play badge opacity 1 → 0 on hover | same |
| Text+photo | photo below text, 279 wide, radius 18 | 326 wide |
| Fade | absolute top 750, 1300 × 250, `linear-gradient(rgba(255,255,255,0) 0%, #F4F4F4 80%)`, padding-bottom 20 | 360 × 250 |
| See More | 139.875 × 51, padding 12 36, radius 6, bg #1E4D3B, #FFF, 15 / 27 600, shadow 0 4 12 rgba(0,0,0,.15), centred (top 229 in fade); hover bg #143528, translateY(−2px) | same |

**Interaction**: video cards play muted on mouse-enter, pause on leave, click toggles, audio button toggles mute. "Read More" removes the clamp and becomes "Read Less". "See More" is a link to the Reviews page (does not expand in place). Only ~10 cards are visible above the fade on home.

**Reuse**: same instance on Reviews (full list), Consultation, WhyADIY, all product pages, ReserveComp, SplitComp (+phone). Heading also on DeckVsPatio.

---

## 10. `tabbed_faq_accordion_wXDX99` — FAQ

**Copy**: `<h2>` "Frequently Asked Questions" · tabs: About · General · Assembly · Permit · Finance · Shipping · Warranty. Default tab **About**; all answers closed. Full Q&A (verbatim, 19 items):

**About**
1. What makes A-DIY different from traditional deck building? — A-DIY is a pre-engineered deck system. The lumber arrives cut to size with the hardware and structural layout worked out in advance, so you assemble a finished deck rather than building one from raw materials.
2. Why should I choose A-DIY over hiring a contractor? — You save 30–50% compared with hiring a contractor, and you keep full creative control over the design.
3. Who makes A-DIY deck kits? — A-DIY is a registered trademark of Laccoo Outdoors, LLC, based at 53 Knightsbridge Rd Suite 204, Piscataway, NJ 08854. Every component is sourced and manufactured in the USA.

**General**
4. What is included in a deck kit? — Engineered lumber parts in Grade 1 kiln-dried, pressure-treated wood; galvanized screws and metal brackets; Tuff Block foundation blocks; and access to the 3D instructional app that walks you through the build step by step.
5. What sizes and colours can I order? — Choose your deck size on the product page. Composite kits add a colour choice; wood kits ship in a single natural finish. Every size is a complete kit — no separate parts list to assemble.
6. How high off the ground does the deck sit? — Each kit is ready to assemble at 15–17 inches off the ground. Longer post kits with bracing raise it, and digging a few inches where the footings sit lowers it.

**Assembly**
7. How long does it take to build? — Most standard deck kits can be assembled in a single weekend — typically 8–16 hours.
8. Do I need special tools or experience? — No prior experience and no specialty tools. A standard power drill is enough — there is no cutting and no measuring. Every kit ships with step-by-step instructions and the 3D instructional app.
9. What if I have uneven ground or a slope? — Our adjustable pedestal feet accommodate slopes up to 15°. For steeper grades, contact our support team.
10. How is the deck built structurally? — 6 x 6 beams carry the load, 2 x 8 joists are spaced 13 to 14 inches on centre to meet standard deck codes, and 5.5-inch pre-sealed boards finish the surface. The system is engineered for 15,000+ lbs, with galvanized corrosion-resistant hardware throughout.

**Permit**
11. Do I need a permit to build a deck? — Permit requirements are set by your local municipality and vary with deck height, size and placement, so check with your local building department before you build. Engineering diagrams are available to support a permit application.
12. Does the deck meet building codes? — Joists are spaced 13 to 14 inches on centre, meeting standard deck codes for support. Local codes still vary, so confirm the requirements with your building department.

**Finance**
13. Can I pay for my deck over time? — Yes! Financing is available through Affirm, Klarna, and Shop Pay. 0% APR financing options for up to 24 months are available. Financing is subject to credit approval. Terms and conditions apply.
14. What payment methods do you accept? — Visa, Mastercard, American Express, Discover and Diners Club, plus Apple Pay, Google Pay, Amazon Pay and Shop Pay.

**Shipping**
15. How long does delivery take? — Your deck ships via LTL ground freight and is typically delivered within 10–14 business days. The carrier will contact you to schedule curbside delivery.
16. Where do you ship? — We ship nationwide across the United States.
17. Can I cancel or return my order? — Plans change. Cancellations and returns are covered by our refund policy, which sets out eligibility, any applicable fees and the next steps.

**Warranty**
18. What warranty comes with the deck? — Wood kits carry a 5-year structural warranty. Composite kits carry a 25-year warranty covering the structure as well as staining and fading on the composite boards.
19. How does the lumber hold up to weather? — Boards are kiln-dried and pressure-treated, which makes them resistant to warping, cracking and moisture damage. All screws and hardware are galvanized to prevent rust.

(Answers are `<p>` inside the item body; the wireframe stores them as HTML so they are rich text.)

**Layout**
| | Desktop | Phone |
|---|---|---|
| Section | padding 40 0, bg #FFF; inner margin 0 20 + padding 0 50 | padding 30 0; inner padding 0 15 |
| H2 | margin 33.2 0 25, 40 / 52, 600, #111, centred | margin-top 23.24, 28 / 36.4 |
| Tabs row | flex wrap, centred, gap 8, mb 35 | same |
| Tab | padding 8 38, radius 8, 15px; inactive: 1px #E5E5E5, bg #F7F7F7, #444, 500, h 37 | padding 8 20, 14px, min-height 44 |
| Active tab | 3px #194636 border, bg #ECE8E4, #111, 600, shadow 0 2 8 rgba(0,0,0,.05), h 41 | same |
| Tab hover | border #1B4D3E, text #111 | same |
| List | margin 0 200 (900 wide) | full (360) |
| Item | border-bottom 1px #E5E5E5 | same |
| Question | button padding 18 0, 18px 500 #111, min-h 60, gap 15, left | min-h 82 |
| Icon | 24 × 24 circle bg #F0F0F0, chevron SVG 22 × 22 fill #333; rotates 180° open (.3s) | same |
| Answer | max-height 0 → scrollHeight (.3s); padding-bottom 18, #555, line-height 28.8; p margin 18 0 | p 18 / 28.8 |

**Interaction** (FaqAbout/FaqOpen/FaqAssembly/FaqPermit/FaqFinance/FaqShipping/FaqWarranty states): click tab → active style moves, list swaps to that tab's questions with fade (`zzf .35s`), all closed. Click a question → that answer opens (others stay as they are: independent toggles). State boards show the **first question of each tab open**.

**Reuse**: same instance with **identical tabs and Q&A** on FAQ, Consultation, ProductWood/Composite/Reserve/Split, ReserveComp, SplitComp (+phone). Heading "Frequently Asked Questions" also on many articles, State/StateB, Size/Material pages (other FAQ types). → One FAQ metaobject set, referenced by the section.

---

## 11. `consultant_cta_banner_qfpJDQ` — CTA

**Copy**: `<h2>` "Not sure what your space needs?" · `<p>` "Whatever your space calls for, our team can help you plan it right." · button "Talk to an Expert" (→ `#chat`).

**Layout**
| | Desktop | Phone |
|---|---|---|
| Section | padding 36 0, bg #1A1D1A; inner margin 0 20 + padding 0 50 | padding 27 0; inner padding 0 15 |
| Box | padding 40 50, radius 12, bg #232723, 1px #2E332E; flex space-between, gap 20 | padding 35 25; column, centred, gap 20 |
| H2 | 40 / 52, 600, #FFF, ls −0.4px, mb 8 | 28 / 36.4, ls −0.28px, centred |
| P | #968068, 18 / 27 | 18 / 27, centred |
| Button | 170.875 × 53.19, padding 14 28, radius 8, bg #1B4D3E, #FFF, 14 / 25.2, 500, nowrap; hover black glow | same |

**Reuse**: same instance on ~115 artboards (every page type: About, all Articles, Blog, Cart, City, State, Contact, policies, products, etc.). → One section added to every template (or footer group with a per-template off switch).

---

## Extra page boards (reusable block variants)

The "Extra" page title is "Extra: things that are not on the live website". These boards use the simplified `wf.css` styles, not the live computed CSS. Only `OldProduct.dc.html` imports any of them (PayBand, Videos, ReviewsWall `s="b=More Reviews"`, FaqTabs). **The home page and every other live page use the Main versions above.** Differences to note (do not build twice; make the Main section configurable):

- **LogoBar** (1440 × 232): same quote (21px italic, min-height 60), 3 logo buttons with aria-label = name; auto-advances every 3s, click selects.
- **KitCards** (959): same copy except capitalisation "Engineered For Strength", "Stain And Fade Resistance", "Barefoot Friendly"; icons 30 × 30; photo alts "Terry C's 12'x20' Wood Deck | Riverton, WY" and "Michael B's 16'x20' Composite Deck | Carver, MN" (Main uses "Wood Deck Kit" / "Composite Deck Kit").
- **PayBand** (303): "BUILD NOW, PAY LATER" is `<h3>` (Main: `<h2>`), disclaimer in its own `<p><i>`; image alt "Klarna and Affirm logos"; image box 400 × 88.
- **Videos** (743): same heading/desc; aria "Previous videos"/"Next videos"; big centre play button; phone arrows below track; scroll by (width+20)/2; 16 videos (same blobs).
- **Gallery** (1301): alts "Customer deck N", buttons aria "Open photo N"; up to 4 blocks; lightbox shows a counter "n / tot".
- **ReviewsWall** (1412): bars all #194636 on #E3E6E5 (Main uses Trustpilot colours); "4.8" 66px 600; shows 36 then "See More"; includes extra reviews not in Main, e.g. **Victor Ainza** (Trustpilot) "Backyard went from blah to WOW!!!" containing "pre-cut" (see flags).
- **FaqTabs** (417): same 19 Q&As and 7 tabs; `head=1` toggle for the H2.

---

## Product data shown (compare with live store)

| Where | Text | Note |
|---|---|---|
| Comparison card 1 | Wood Deck Kit — "From $3,699.00" | Equals the 6 x 12 wood price in the wireframe product script (`'6 x 12':3699`) |
| Comparison card 2 | Composite Deck Kit — "From $5,700.00" | Equals 12 x 12 composite (`'12 x 12':5700`) |
| Wireframe product script (for reference) | Wood: 6x12 3699, 6x16 3899, 6x20 3999, 8x12 3799, 8x16 3999, 8x20 4799, 12x12 4899, 12x18 5969, 12x20 6600, 12x24 7299, 12x28 8299, 16x16 6299, 16x20 7600, 16x24 8999, 16x28 10199. Composite: 12x12 5700, 12x16 6600, 12x20 8600, 12x24 9600, 12x28 10299, 16x16 8199, 16x20 10199, 16x24 11299, 16x28 12799 | Default colour value in script: "Amazon Gray" (spelled Gray) |
| Feature bar | "5 Years Structural warranty", "25 Years Composite warranty" | |
| Payment band / FAQ | "$0 down and 0% interest… up to 24 months"; Affirm, Klarna, Shop Pay | |
| FAQ | 15–17 inches off the ground; 8–16 hours; slopes up to 15°; 6 x 6 beams, 2 x 8 joists 13–14 in on centre, 5.5-inch boards, 15,000+ lbs; 10–14 business days LTL | |
| Reviews summary | 4.8, 1,865 reviews, 91 / 9 / 0 / 0 / 0 % | Must come from real review data |
| Sizes named in reviews | Wood 12x12, 12x18, 12x20, 6x20, 16x16, **16x32**, **14x14**, **12 x 16 (wood, "for our Airstream")**; Composite 12x12, **12x18**, 16x20, 12 x 24, 16 x 28 | Bold = not in the wireframe price tables (customer quotes; custom sizes) |

The live store (a-diy.com) is blocked from this session's network (proxy 403), so these were not checked against the live store.

---

## Data that should be metafields / metaobjects

| Data | Suggested structure |
|---|---|
| Reviews (99 on wall) | Metaobject `review`: name, source (enum Google/Trustpilot/Facebook), rating (int), title, body (multi-line), photo (file), video (file), poster (file), product size (text), product (product ref), featured_on_home (bool), sort order. Wall section takes a metaobject list or shows all. |
| Rating summary | Shop metafields (or review app data): `reviews.rating` 4.8, `reviews.count` 1,865, `reviews.distribution` (5→91, 4→9, 3→0, 2→0, 1→0). Also used for AggregateRating JSON-LD only where real. |
| FAQs (19, 7 tabs) | Metaobject `faq`: question, answer (rich text), tab/category (enum About/General/Assembly/Permit/Finance/Shipping/Warranty). Section setting picks list; output FAQPage JSON-LD. Same set on FAQ, product, Consultation pages. |
| Customer videos (16) | Metaobject `customer_video`: video (file), poster (file), alt/caption. Used on 35 artboards. |
| Gallery photos (28) | Metaobject `gallery_photo` (image + alt) or a list-of-files metafield on shop. |
| Press logos | Metaobject `press_mention`: logo (file), outlet name, quote, link. |
| Kit card features | Product metafields on the Wood/Composite kit products: badge, short description, feature list (metaobject `feature_icon`: icon, label). Price from `product.price_min`. |
| Trust icons bar | Section blocks are fine (4 static items); or a shared metaobject list since DeckKits reuses it. |

---

## Content-rule checks

**"pre-cut" (rule: never say it)** — all inside customer reviews, quoted verbatim:
- Review #68 Holland A Mertell (Trustpilot): "…everything and the box beams were **pre-cut** and partially assembled…"
- Review #87 Cindy S. (Google): "I loved the **pre-cut** and pre-measured pieces to this deck…"
- Review #46 Cindy A. Siller (Trustpilot): "**Precut** and color coded pieces were extremely easy to work with…"
- Review #75 Danny (Trustpilot): "**Precut** lumber is amazing and makes for fast assembly."
- Extra ReviewsWall only: Victor Ainza: "Everything arrived pre-measured, **pre-cut**, pre-drilled…"
- Near-misses in brand copy (not "pre-cut"): FAQ "pre-engineered deck system… arrives cut to size", "pre-sealed boards". → Ask the user whether to keep, hide or exclude these reviews.

**Composite colour (rule: Amazon Grey only)**
- FAQ #5 "What sizes and colours can I order? … Composite kits add a colour choice" — implies more than one colour. ⚠ Conflict, ask.
- Review #76 Roy M.: "The Amazon grey color is beautiful." (lowercase "grey"). Review #44 BILLI-JO S: "16 x 28 grey composite deck… in grey" (ok).
- Gallery alt "Gray composite deck…", review photo alt "Gray composite deck…", product script default "Amazon Gray" — US spelling "Gray" vs rule "Grey".
- Phone hero alt "Dog resting on a **dark** composite deck…" (describes colour; check photo is Amazon Grey).

**Footings must be "Tuff Blocks"**
- FAQ #4 uses "Tuff Block foundation blocks" ✓.
- FAQ #6: "digging a few inches where the **footings** sit". FAQ #9: "Our **adjustable pedestal feet** accommodate slopes up to 15°" (different product?). ⚠ ask.
- Gallery alt #3: "Pressure-treated wood deck on **footings** in a high-desert landscape".
- Reviews: #39 Anthony V. "once I got the **footings** in place"; #68 "leveling the locations of the **footing pads**" (customer quotes).

**Fonts**: all text is Outfit (`font-family: Outfit, sans-serif`). ✓ (Body fallback stack in wf.css: Outfit, 'Century Gothic', system-ui.)

**Colours outside #194636 / white / greys / #EFF9F5** (all from the live CSS):
- Greens: **#1B4D3E** rgb(27,77,62) (badge, Shop Now, video progress, CTA button, tab hover, arrow hover) · **#1E4D3B** rgb(30,77,59) (See More, Read More) · **#143528** (See More hover) · **#2B4F42** rgb(43,79,66) (button hover glow) · **#EEF4EE** (feature icon circles).
- Warm/brown: **#4F453F** and **#26170C** (financing band text) · **#ECE8E4** (active FAQ tab bg) · **#968068** (CTA paragraph) · **#3E261A** (arrow hover border) · **#1C1B18** (video heading).
- Dark CTA: **#1A1D1A**, **#232723**, border **#2E332E**.
- Rating bars (Trustpilot): **#00B67A, #73CF11, #FFCE00, #FF8622, #FF5023**.
- Link default **#0000EE** on the image wrapper link in kit cards (invisible, but reset it).
- Button hover = **#000** black backgrounds.
→ Ask whether to keep the live colours for 1:1 or map them to #194636 / greys (rule says "No new colours").

**Typos / odd copy (leave as is, report)**
- "Professional Grade Deck kit" (lowercase kit); "5 Years Structural warranty"; "25 Years Composite warranty" (lowercase warranty).
- "barefoot Friendly" (lowercase in source; shows capitalised via CSS).
- Hidden badge text "maintenance" on the wood card (opacity 0).
- "1 stars" (plural).
- "TAG US @decks" — check the real Instagram handle.
- British spellings in FAQ: "colours", "colour", "on centre" (rest of site uses US "color", "Gray").
- Quote has straight double quotes inside the blockquote text.
- Reviews (customer text, verbatim): "Greta consumer service!!" (Tal D.), "They customer support it's great" (Charly M.), "I put this together by myself ." (Mary O.), "deck.Overall" (FRANK), "frustrating.A shout out" (MS), "experience.Looks" (Chris Gilligan), "It took as about 8 hours, that includes level the ground" (Gee A.), "Went out of there way" (Vicente B.), "Cant wait" (karen), "Just purchase another one" (Roy M.), "My wife cant believe" (Steven M.), "DONAWA FLOWLER", lowercase names "Steven hall", "jeb", "richard", "charles", "eric chambers", "karen".
- Phone vs desktop body text differ only by the `<br>`.

**Headings / H1 count**
- Rendered H1: **1** ("Meet Your New Favorite Place") on desktop and phone. A second `<h1>` "Your cart is empty" exists only inside the script (cart-page empty state injection), never rendered on home.
- H2s (10): "A Deck So Easy," + "Anyone Can Build It" (two H2s for one heading), "A real deck, engineered to come together.", "BUILD NOW, PAY LATER" + "Flexible Payment Plans" (eyebrow as H2), "Every Deck Has a Story", "A-DIY, in real life", "The Deck Gets The Compliments. The Experience Earns The Reviews.", "Frequently Asked Questions", "Not sure what your space needs?". H3s: "Wood Deck Kit", "Composite Deck Kit". Header adds H2/H3 in mega-menu/cart drawer; footer has an H3 "Subscribe for store updates and discounts." and H4 column headings.
- Recommendation (no visual change): render line-2 / eyebrow as `<span>`/`<p>` so each section has one H2.

**Other SEO/a11y notes**
- Many decorative images have alt "" (feature icons in section 4 and kit cards, video posters) — fine for decorative, but video posters need an accessible name on the play button (present: "Play / Pause").
- Load-more images have no alt in the wireframe (cloned blocks reuse first-block alts) → needs real alt per image.
- Every image in the file already has `loading=lazy`, including the hero → hero must be eager + `fetchpriority=high` (no layout shift: fixed 1440×804.5 / 390×724.17 boxes).

---

## Suggested Shopify sections, blocks and settings

All sections: settings groups Content / Media / Layout / Style / SEO; padding top/bottom desktop + mobile (range, defaults from tables above); background colour scheme; heading tag select (h1/h2/h3) with only the hero defaulting to h1.

1. **`hero-banner.liquid`** (image_banner; reused About, Consultation, WhyADIY, ThankYou)
   - Settings: desktop image, mobile slides (blocks `slide`: image + alt), overlay opacity (0), heading, heading tag (default h1), body (richtext/inline with line break), content top padding (200), heading size desktop/mobile (56/34), text colour, header overlap toggle (−150px under transparent header), mobile swipe slider toggle.
   - Blocks: `button` (label, link, style primary-white).
2. **`feature-icons-bar.liquid`** (also DeckKits)
   - Blocks `item`: icon (image_picker 32×32), line 1, line 2. Settings: columns (4), gap (30), mobile marquee toggle + duration (20s), bg colour (#F7F9FA).
3. **`press-logo-bar.liquid`**
   - Blocks `logo`: image, outlet name, quote (optional; falls back to section quote), link. Settings: section quote, autoplay interval (3000ms), inactive opacity (.35), grayscale toggle, logos visible desktop/mobile (3/2). Source alt: metaobject `press_mention` optional.
4. **`media-with-text.liquid`** (both image_with_text instances; product pages use the financing one; Consultation uses the video one)
   - Settings: media type (video file / image), video, poster, image, image width, media position (left/right; mobile above/below), card bg colour, card radius, padding, text alignment desktop/mobile, autoplay muted loop.
   - Blocks: `eyebrow` (text, size, colour), `heading` (line 1, line 2, line-2 colour, tag), `richtext` (with italic disclaimer), `feature` (icon, label, sub; max 2 per row), `buttons` (2 × label/link/style: primary #194636 / secondary #EFF9F5).
5. **`kit-comparison-cards.liquid`** (FAQ, ThankYou)
   - Settings: heading, link label + URL, mobile horizontal scroll + custom scrollbar toggle.
   - Blocks `card`: product (product picker → title, `price_min` "From" price, URL), title override, badge text + show/hide (hidden spacer option), description, button label, image (or product featured image), card bg colour; features from product metafield list (or sub-blocks icon+label).
6. **`video-carousel.liquid`** (35 artboards)
   - Settings: heading, description, video source (metaobject list `customer_video` or blocks), card size desktop/mobile (310×540 / 270×490), arrow position mobile (below), scroll step.
   - Blocks `video`: video file, poster image, label.
7. **`photo-gallery.liquid`** (Consultation, WhyADIY)
   - Settings: heading, subheading ("TAG US @decks"), photos per block (7), initial blocks (2), load-more label, show-less label, lightbox toggle, mosaic alternate (desktop). Source: metaobject list or blocks `photo` (image).
8. **`reviews-wall.liquid`** (Reviews, product pages, Consultation, WhyADIY)
   - Settings: heading, show summary toggle, summary source (shop metafields), bar colours, collapsed height (1000), fade toggle, see-more label + link (Reviews page) or "expand in place" mode for the Reviews page, columns desktop/mobile (4/1), read-more labels, clamp lines (4).
   - Data: metaobject `review` list (filter by product/featured).
9. **`faq-tabs.liquid`** (FAQ, product pages, Consultation)
   - Settings: heading + show toggle, tab order list, default tab, list max-width (900), FAQ source (metaobject list `faq`), emit FAQPage JSON-LD toggle.
   - Blocks (optional manual): `faq` (question, answer, tab).
10. **`cta-banner.liquid`** (~115 artboards)
    - Settings: heading, text, button label, button link (default `#chat` → open chat), outer bg, box bg, border colour, text colours.

Home JSON template order: hero-banner → feature-icons-bar → press-logo-bar → media-with-text (video) → kit-comparison-cards → media-with-text (financing) → video-carousel → photo-gallery → reviews-wall → faq-tabs → cta-banner. Header group needs a "transparent on home" setting.

Shared JS modules (one file each, no duplication): slider/scroller (hero mobile, kit cards, videos, logo bar), video-card controller (play/mute/progress, hover-play for review videos), gallery (load more / show less / lightbox), accordion + tabs, read-more clamp, marquee (CSS only).

---

## Appendix A — Reviews wall, all 99 cards (verbatim, desktop order; phone shows the same 99 in one column)

Positions are desktop masonry (px). Text is exactly as in the wireframe, including customer typos. "[Read More]" = card shows the Read More button (desktop; phone differs for #27 DONAWA FLOWLER and #67 jeb, which have no Read More on phone).

1. **IMAGE** (visible above fade) top 0 / left 0 / h 479.359
   media: image "Customer comments praising the quality of an A-DIY deck kit" 309x477.359
2. **IMAGE** (visible above fade) top 0 / left 325 / h 479.359
   media: image "Customer comment about assembling an A-DIY deck in a weekend, with photo" 309x477.359
3. **VIDEO** (visible above fade) top 0 / left 650 / h 552.875
   media: video 2104f467 (poster 10a696f0)
4. **VIDEO** (visible above fade) top 0 / left 975 / h 552.875
   media: video 909f26a0 (poster 0f24baa8)
5. **IMAGE** (visible above fade) top 499.359 / left 0 / h 479.359
   media: image "Customer review recommending A-DIY with a photo of their finished deck" 309x477.359
6. **IMAGE** (visible above fade) top 499.359 / left 325 / h 479.359
   media: image "Customer review describing a great A-DIY deck buying experience, with photo" 309x477.359
7. **VIDEO** (visible above fade) top 572.875 / left 650 / h 552.875
   media: video 5ca35f3a (poster c6776c16)
8. **VIDEO** (visible above fade) top 572.875 / left 975 / h 552.875
   media: video 812cf165 (poster f486ff9d)
9. **IMAGE** (visible above fade) top 998.718 / left 0 / h 479.359
   media: image "Customer comment thread asking about an A-DIY deck" 309x477.359
10. **IMAGE** (visible above fade) top 998.718 / left 325 / h 479.359
   media: image "Customer comment thanking A-DIY, with a photo of their gray composite deck" 309x477.359
11. **TEXT** top 1145.75 / left 650 / h 250.969 — **FRANK** · Trustpilot · ★★★★★
   > Every board is clearly marked for quick assembly. The fitment was good, impressed with the strength of the deck.Overall appearance was excellent. [Read More]
12. **TEXT** top 1145.75 / left 975 / h 281.969 — **Mary O.** · Google · ★★★★★ · title: “Wood Deck - 12x12”
   > I’m a 62yr old nurse. I put this together by myself . The instructions are wonderful. I feel blessed to have this space for rest and relaxation. [Read More]
13. **VIDEO** top 1416.72 / left 650 / h 552.875
   media: video 1249951d (poster 0f0734ab)
14. **TEXT+PHOTO** top 1447.72 / left 975 / h 653.797 — **Rob C.** · Google · ★★★★★ · title: “I did it myself”
   > I recently built my own deck kit from A-DIY, and the experience was beyond my expectations! I’m not a DIY expert by any means, but the instructions were incredibly user-friendly, and all the materials arrived securely packaged and ready for assembly. The most impressive part? I didn’t have to hire a contractor! The assembly process was smooth, ... [Read More]
   media: image "Wood deck with navy gazebo and potted plants on a lawn" 279x371.828
15. **TEXT** top 1498.08 / left 0 / h 281.969 — **Paula Y.** · Facebook (inline SVG icon) · ★★★★★ · title: “Wood Deck 16x32”
   > Deck was perfect. My landscapers installed it and one of them happens to be a framer by trade. He was impressed by how it went together rather quickly. It took them about 2 hours to put together. Whereas if they would have built it from scratch would have taken a full day. He said he would recommend this deck if anyone was looking to have one built. That speaks volumes! I am glad I found your company and I will recommend that people purchase this item from you if they are looking for a deck. And just as advertised with all the bits and pieces that went to put it together. Everything was there and everything went smoothly. I couldn't be more pleased! [Read More]
16. **TEXT** top 1498.08 / left 325 / h 250.969 — **John Taylor** · Trustpilot · ★★★★★
   > A great product well put together will definitely refer you to other people and I might buy an extension for another 12 x 12 platform to go off the one I have. Thank you so much for a great product. [Read More]
17. **VIDEO** top 1769.05 / left 325 / h 552.875
   media: video 6bcda83c (poster 708e5553)
18. **TEXT** top 1800.05 / left 0 / h 281.969 — **Darrell** · Google · ★★★★★ · title: “Everything was as Promised”
   > Everything was as promised with the quality and ease of putting pieces together. The delivery personnel were very courteous and professional. [Read More]
19. **TEXT** top 1989.59 / left 650 / h 163.578 — **Arick Hedin** · Trustpilot · ★★★★★
   > They worked to create my custom size.
20. **TEXT** top 2102.01 / left 0 / h 250.969 — **Steven hall** · Trustpilot · ★★★★★
   > Quality, PROFESSIONAL service, Quality materials...I even had extra pieces 👏 👌...PROFESSIONAL and timely delivery [Read More]
21. **TEXT** top 2121.52 / left 975 / h 281.969 — **Thomas** · Trustpilot · ★★★★★ · title: “Very Impressive Deck”
   > I’m just the person to prove this product is foolproof. Very easy to follow and build. I highly recommend using A-DIY. They are easy to work with and they use a great carrier in Estes. [Read More]
22. **TEXT+PHOTO** top 2173.17 / left 650 / h 490.953 — **Lori V.** · Google · ★★★★★ · title: “Composite Deck - 12x12”
   > We are so proud of our deck! We saved a ton of money by building it ourselves, giving us a sense of accomplishment. Thanks to A-DIY, the directions were easy to follow and materials well packed and arranged. We have been able to enjoy sitting out with a drink and have had a family gathering all ready. [Read More]
   media: image "Family relaxing on a gray composite deck outside a sliding door" 279x208.984
23. **TEXT+PHOTO** top 2341.92 / left 325 / h 620.406 — **Vicente B.** · Google · ★★★★★ · title: “Great Product”
   > Great product and the customer support is the best . Went out of there way to make sure everything was right .
   media: image "Freestanding pressure-treated wood deck on the lawn behind a modern home" 279x371.828
24. **VIDEO** top 2372.98 / left 0 / h 552.875
   media: video c7d17e60 (poster c0b5a92f)
25. **VIDEO** top 2423.49 / left 975 / h 552.875
   media: video c231318b (poster 1e86afe9)
26. **TEXT** top 2684.12 / left 650 / h 281.969 — **MS** · Trustpilot · ★★★★★ · title: “I'm going to be totally honest”
   > I'm going to be totally honest. The end result makes me so happy. My deck is beautiful and sturdy but the installation was frustrating.A shout out and big appreciation to Jay. Once she escalated my problems to upper management, they were resolved and I was a very happy customer. When a business explodes like A-DIY did, some manufacturing oversight gets lost. They promised they were going to do better. Their product is fabulous. My husband and I did not kill each other during installation so that is a big plus. I gave 4 stars because of the initial frustration. The finished deck is perfect. [Read More]
27. **TEXT** top 2945.86 / left 0 / h 250.969 — **DONAWA FLOWLER** · Trustpilot · ★★★★★
   > Directions were good with the addition of the app. Everything lined up and it looks great. The quality is good. [Read More]
28. **TEXT** top 2982.33 / left 325 / h 194.578 — **MARTIN** · Trustpilot · ★★★★★ · title: “Very easy”
   > Very easy, quality wood. Very, very good customer service.
29. **TEXT** top 2986.09 / left 650 / h 221.578 — **Gary Fagan** · Trustpilot · ★★★★★ · title: “Very nice deck. 16x16 I put together myself. Great product.”
   > It was a lot cheaper and of the best quality. THANK YOU!
30. **VIDEO** top 2996.36 / left 975 / h 552.875
   media: video 673c5006 (poster 09d5a464)
31. **TEXT** top 3196.91 / left 325 / h 163.578 — **Steven hall** · Trustpilot · ★★★★★
   > professional, quality 👌 👏 materials
32. **TEXT+PHOTO** top 3216.83 / left 0 / h 458.078 — **Charly M.** · Google · ★★★★★ · title: “Customer support is great!”
   > They customer support it's great, I had a little issue and they helped me to get it done right away! Thank you!
   media: image "Pressure-treated wood deck with patio furniture beside a gravel garden" 279x209.5
33. **TEXT** top 3227.67 / left 650 / h 250.969 — **Andrea M.** · Trustpilot · ★★★★★
   > The deck materials were delivered and there was no damage. Nice looking boards and easy to assemble. A little disappointed that 6 divider boards were missing and had to wait 2 weeks to get them to finish assembly, but pleased nonetheless. [Read More]
34. **TEXT+PHOTO** top 3380.48 / left 325 / h 518.469 — **Nader Sharif** · Google · ★★★★★ · title: “Just finished building our 16x20 deck…”
   > Just finished building our 16x20 deck and I couldn’t be happier with the experience from start to finish. Everything we needed came in the kit, even the bit for the impact driver. The only thing we had to supply was the screw gun or impact driver itself. The deck turned out solid and all of the wood arrived in excellent condition. [Read More]
   media: image "Stained wood deck beside a travel trailer on a gravel campsite" 279x209.5
35. **TEXT** top 3498.64 / left 650 / h 250.969 — **William Vasalofsky** · Trustpilot · ★★★★★
   > Overall the project came together but I did a lot of research on building decks before building this deck and I was looking for areas where it said to level the foundation or make sure the whole project was square before moving from one step to another but I felt the directions lacked those caveats. I built the deck for about 2 hours a day after work in the hot sun and between heat exhaustion, heavy beams, and just being a little sick it took about 10 hours or would have if not taking the occasional day off [Read More]
36. **TEXT** top 3569.24 / left 975 / h 217.578 — **John Moreau** · Trustpilot · ★★★★★
   > I got a great quality deck kit at a great price. Assembly and directions were easy to follow.
37. **VIDEO** top 3694.91 / left 0 / h 552.875
   media: video bfdd1bf6 (poster d5776bbf)
38. **TEXT** top 3769.61 / left 650 / h 281.969 — **Daniel Gifford** · Trustpilot · ★★★★★ · title: “Great product!”
   > The ease of ordering my new deck, the cost was in line with my budget. The staff was professional and answered all my questions. [Read More]
39. **TEXT+PHOTO** top 3806.81 / left 975 / h 490.953 — **Anthony V.** · Google · ★★★★★ · title: “Wood Deck 12x12”
   > The deck itself seems to be good quality and once I got the footings in place went together pretty easily. Yes, all and all I would definitely recommend this kit. Happy building peeps!!! [Read More]
   media: image "Pressure-treated wood deck with railing and patio umbrella on a lawn" 279x208.984
40. **TEXT** top 3918.95 / left 325 / h 250.969 — **Travis Ramsdell** · Trustpilot · ★★★★★
   > The customer service from day one was great. I had not seen the specific size deck I wanted so reached out and the team was very responsive and said it wasn't a problem at all accommodating the size I needed. Absolutely everything needed came with the kit. I didn't need to get anything extra. The build process could not have been simpler. [Read More]
41. **TEXT** top 4071.58 / left 650 / h 250.969 — **Charlene Vallee** · Trustpilot · ★★★★★
   > The deck expert answered all my questions. I was able to track my order easily. When it arrived there was one cracked board. I took a picture and responded to the email they sent asking if the order had arrived in good condition. I received my new board within a week. The quality of the wood was outstanding! The instructions are clear and all the pieces are clearly marked. We have already highly recommended ADIY to our friends. We will be putting it together next week and are beyond excited! [Read More]
42. **TEXT+PHOTO** top 4189.92 / left 325 / h 620.406 — **Tal D.** · Google · ★★★★★ · title: “Very easy to assemble.”
   > Very easy to assemble! Greta consumer service!! The price was great! Highly recommend!
   media: image "Backyard wood deck with outdoor sofa and shade sail under trees" 279x371.828
43. **TEXT** top 4267.78 / left 0 / h 308.969 — **David Owens** · Trustpilot · ★★★★★ · title: “Easy build 12x12 pressure treated deck”
   > I bought a 12x12 pressure treated deck. Great company communication throughout. All materials come packaged in a crate. The material is packaged in order of use as you take from the top, allowing us to time our build over several evenings without having lumber scattered across the yard and remaining protected in the crate. Instructions are clear and there’s also an online step by step video guide. I’m not a construction oriented individual, but my wife and I put it all together (including site prep) in four evenings. About 16 hours, including beer breaks - and it still came out level and great looking. We put a sauna on it and now it’s our favorite place in the yard. Easy, painless, cost effective. I am planning on a second deck and will use A-Diy again. [Read More]
44. **TEXT** top 4317.77 / left 975 / h 281.969 — **BILLI-JO S** · Trustpilot · ★★★★★ · title: “16 x 28 grey composite deck”
   > I ordered the 16 x 28 composite deck in grey, with 39 inch risers, for my front porch. It went together very well. I love it. I am so happy with it that I ordered another 16 x 28 for my back porch. The front is finished except the gazebo and rod iron railings ( which will be later). The back porch is almost finished, and I ordered another smaller deck for my sliding glass door. 5 star. [Read More]
45. **TEXT+PHOTO** top 4342.55 / left 650 / h 490.953 — **Michael B.** · Google · ★★★★★ · title: “Composite Deck 16x20”
   > Great service with a real effort towards the customer. Can’t complain a bit. I loved the approach of “here is what we understand and how we are proceeding, if this doesn’t work for you please let us know, no need to get back with us if everything is ok”. I missed a call or two along the way and this was the approach taken. Information provided in the messages was detailed so I was well informed, I had the opportunity to make a correction if necessary and if all was good then there was no need to follow up. I hate when companies just say to call them back with no info and it was something completely trivial and wasting my time. The A-DIY approach was PERFECT for me as it progressed the order and I was fully informed even if I missed the call. [Read More]
   media: image "Homeowner assembling a gray composite deck with dining set behind a new house" 279x208.984
46. **TEXT** top 4596.75 / left 0 / h 190.578 — **Cindy A. Siller** · Trustpilot · ★★★★★
   > Precut and color coded pieces were extremely easy to work with. Good quality material.
47. **TEXT+PHOTO** top 4619.73 / left 975 / h 653.797 — **Monica W.** · Google · ★★★★★ · title: “I absolutely love my deck”
   > I absolutely love my deck. From the start, the A DIY team was super helpful. They gave me great advice on what size would work best for my space and made the whole process really smooth. The kit arrived in about 10 days, packaged securely in a solid case. One of the parts looked a little damaged, so I reached out and they sent me a replacement t... [Read More]
   media: image "Wood deck with chaise lounges on artificial turf under tall trees" 279x371.828
48. **TEXT+PHOTO** top 4807.33 / left 0 / h 414.359 — **Steven M.** · Google · ★★★★★ · title: “Coming along great!”
   > I am almost done assembling the deck kit. I had to stop in between and give a review and share my progress, as I was so surprised by how easy the process has been so far. My wife cant believe that I am able to build a deck myself :). Thank you A-DIY. [Read More]
   media: image "Brown composite deck with matching railing beside a white house" 279x132.391
49. **TEXT** top 4830.33 / left 325 / h 217.578 — **David Owens** · Trustpilot · ★★★★★
   > Good communication. Easy construction with clear instructions. Looks good, functions great.
50. **TEXT+PHOTO** top 4853.5 / left 650 / h 491.469 — **Megan** · Google · ★★★★★ · title: “I am glad I found your product”
   > I am a single mom to a 12 year old autistic son. I work full time and am always strapped for time and resources. I got this deck up myself! I am glad I found your product. [Read More]
   media: image "Person lying on a freestanding A-DIY wood deck on a wooded lot" 279x209.5
51. **TEXT** top 5067.9 / left 325 / h 281.969 — **Ryker Walker** · Trustpilot · ★★★★★ · title: “Great company, great quality”
   > The customer service from the start was useful and very thorough. I needed to see if my space would be a good match for the kit and was guided through the process. And, yes it works and it looks great. The instructions were clear and straightforward. [Read More]
52. **VIDEO** top 5241.69 / left 0 / h 552.875
   media: video a9b19065 (poster 7ebd060e)
53. **TEXT** top 5293.53 / left 975 / h 308.969 — **Chris Gilligan** · Trustpilot · ★★★★★ · title: “It went together so easily and nothing…”
   > It went together so easily and nothing was missing. Great quality and satisfying experience.Looks perfect in its place. [Read More]
54. **TEXT+PHOTO** top 5364.97 / left 650 / h 566.406 — **karen** · Google · ★★★★★ · title: “It's done”
   > Cant wait for the grandkids to enjoy it now!
   media: image "Stained wood deck platform in a fenced backyard" 279x371.828
55. **VIDEO** top 5369.87 / left 325 / h 552.875
   media: video b093861b (poster 947b47e4)
56. **TEXT** top 5622.5 / left 975 / h 281.969 — **Beth** · Trustpilot · ★★★★★ · title: “Can be built by one person”
   > As a 61-year-old retiree, I was able to assemble my 12 x 24 composite deck completely by myself (on a compound slope, no less). This is a credit to their design team's ability to make the build process nearly "Lincoln Log" esque. The fit was spot on for the most part, and only minor adjustments were needed. Typical of any large construction project. I came up short of a few composite screws and plugs, but their customer service quickly sent me the missing parts. They even reimbursed me for one board I had to replace due to warpage. I saved enough money by doing it myself, it was like getting the hot tub I put on it for free. [Read More]
57. **TEXT** top 5814.56 / left 0 / h 250.969 — **Marina** · Trustpilot · ★★★★★
   > I had a fantastic experience from start to finish and can highly recommend this company. The whole process was smooth, professional and stress free. Customer service was excellent, always available, even after the initial purchase and delivery. That level of support really made a difference. The delivery was also great. Everything arrived exactly as expected and in perfect condition. Most importantly, the deck looks amazing. It was fairly easy to install, being this my first ever big DIY project (never used a drill and never worked with wood before). I am extremely happy with the final results and would definitely recommend them to anyone looking for quality products and outstanding service. [Read More]
58. **VIDEO** top 5924.47 / left 975 / h 552.875
   media: video 36eba635 (poster 59679e54)
59. **TEXT** top 5942.75 / left 325 / h 281.969 — **Andre Huggins** · Trustpilot · ★★★★★ · title: “Great service all around!”
   > From start to finish the service was great. I was constantly updated on the status of my order and it was delivered on time. All parts were there and no damage. [Read More]
60. **TEXT** top 5951.38 / left 650 / h 248.578 — **Alexa Luria** · Trustpilot · ★★★★★ · title: “10/10 recommend”
   > It’s amazing. So easy and quick to put together, super efficient, amazing quality. 10/10
61. **VIDEO** top 6085.53 / left 0 / h 552.875
   media: video d29c1de4 (poster 1fed3c8d)
62. **TEXT** top 6219.95 / left 650 / h 281.969 — **Patrick Mungovan** · Trustpilot · ★★★★★ · title: “14x14 deck”
   > The deck came beautifully packaged and all in great shape. I printed the instructions and read them a couple times and then we started the process of putting everything together. The instructions were spot on and every piece fit perfectly. It was so easy to build…just like a Lego set. I highly recommend A-DIY! I wish I could add photos but it won’t let me [Read More]
63. **TEXT** top 6244.72 / left 325 / h 163.578 — **richard** · Trustpilot · ★★★★★
   > It saves me a lot of time putting it together.
64. **TEXT+PHOTO** top 6428.3 / left 325 / h 415.625 — **Henry G.** · Google · ★★★★★ · title: “I love my deck”
   > I love my deck, thanks A-DIY.
   media: image "Stained wood deck under a timber gazebo with patio seating" 279x248.047
65. **TEXT** top 6497.35 / left 975 / h 308.969 — **Sandra** · Trustpilot · ★★★★★ · title: “It will take two people, but so worth it.”
   > The communication was great during the order and shipping process. The boards were cut perfectly and once we found the video instructions it was fairly easy to assemble. You will need 2 people to assemble the base, but one person can easily finish the top and skirt boards. I also used a sealant because I live in Florida and summers are wicked. It took quite a while to receive my kit, but they updated me quickly when I made inquiries. I have a gravel driveway. The driver chose to wait until the end of the day, to unload my crate so that he could back down my driveway and not leave it sitting on the curb. I really appreciated that. He was gracious and did the best he could to get it as close to the site as possible. The deck is amazing. I love using it. I put a protective pad under my firepit and plan on using it until it gets too hot. 12' X 12' is large enough for 4 Adirondack chairs, 2 footstools, 2 small tables and a small square firepit. [Read More]
66. **TEXT+PHOTO** top 6521.92 / left 650 / h 653.797 — **Imran K.** · Google · ★★★★★ · title: “I am far from a handyman”
   > I am far from a handyman but the wife wanted a deck in the backyard and I couldn’t see myself dishing out $20,000 for someone to come build it for us. I ended up seeing an ad for this company and was blown away by the price and ease of install. 2 of our neighbours ended up ordering as well! [Read More]
   media: image "Low pressure-treated wood deck on a backyard lawn next to a shed" 279x371.828
67. **TEXT** top 6658.41 / left 0 / h 281.969 — **jeb** · Trustpilot · ★★★★★ · title: “It comes together”
   > The quality of the material was not compromised and customer service stepped up for a few pcs. that were damaged. [Read More]
68. **TEXT** top 6826.31 / left 975 / h 281.969 — **Holland A Mertell** · Trustpilot · ★★★★★ · title: “A good project that I did myself.”
   > What made it a project that I could do myself is that everything and the box beams were pre-cut and partially assembled. The step by step instructions left very little guesswork. I think almost anyone could build from one of these kits. The only part that took experience or knowledge beforehand was leveling the locations of the footing pads [Read More]
69. **VIDEO** top 6863.92 / left 325 / h 552.875
   media: video 8e7be1a6 (poster 84d5e535)
70. **TEXT** top 6960.38 / left 0 / h 221.578 — **Chad** · Trustpilot · ★★★★★ · title: “Easy peasy”
   > Easy to follow the steps to install. The customer service team was great as well.
71. **VIDEO** top 7128.28 / left 975 / h 552.875
   media: video b156c792 (poster e07e2093)
72. **TEXT** top 7195.72 / left 650 / h 250.969 — **Kayla Zsilavetz** · Trustpilot · ★★★★★
   > We built a full 16x20 deck in one weekend with the A DIY kit. Just me, my wife, and a drill. No contractors, no measuring, no guessing. Every single piece was labeled, organized, and easy to follow. The best part? It goes together like legos for adults. We saved thousands doing it ourselves and actually enjoyed the process. Well… most of it. These kinds of projects definitely test your marriage 🤣🤣 The instructions were clear, the kit was complete, and the results look like something we waited months for… but we built it ourselves. I’ve never seen a DIY product this well thought out and user-friendly. If you want a deck fast and don’t want to deal with contractors, this is it. We are blown away. Thank you for giving us our favorite space in our new home. [Read More]
73. **VIDEO** top 7201.95 / left 0 / h 552.875
   media: video 86250104 (poster 705bf3e6)
74. **TEXT** top 7436.8 / left 325 / h 275.578 — **Rick H** · Trustpilot · ★★★★★ · title: “Deck went together easy and looks great”
   > The deck went together easily and looks great. Had one little issue and A-DIY made it right fast.
75. **TEXT** top 7466.69 / left 650 / h 163.578 — **Danny** · Trustpilot · ★★★★★
   > Precut lumber is amazing and makes for fast assembly.
76. **TEXT+PHOTO** top 7650.27 / left 650 / h 680.797 — **Roy M.** · Google · ★★★★★ · title: “Love mine, Getting another for my parents!”
   > I love my composite deck. The Amazon grey color is beautiful. The assembly of the kit is very easy. Just purchase another one for my parents house. [Read More]
   media: image "Gray composite deck with white railing, steps and patio umbrella" 279x371.828
77. **TEXT+PHOTO** top 7701.16 / left 975 / h 653.797 — **Greg P.** · Google · ★★★★★ · title: “Lego!”
   > All the pieces fit together like lego. At first I was sceptical, but once I started assembling the deck, everything came together so seamlessly. I was able to add railings and a step to the deck myself. This is a great product and absolutely love the customer support team. [Read More]
   media: image "Pressure-treated wood deck with railing and steps behind a white house" 279x371.828
78. **VIDEO** top 7732.37 / left 325 / h 552.875
   media: video a0a1cd17 (poster 32224f5e)
79. **TEXT** top 7774.83 / left 0 / h 217.578 — **charles** · Trustpilot · ★★★★★
   > The price was great and the delivery time was great. Will look great once I get it installed.
80. **TEXT+PHOTO** top 8012.41 / left 0 / h 566.406 — **John H.** · Google · ★★★★★ · title: “Love my Deck!”
   > Easy to assemble and love my deck.
   media: image "Small pressure-treated wood deck in a fenced yard beside a dark house" 279x371.828
81. **TEXT+PHOTO** top 8305.25 / left 325 / h 497.047 — **Gee A.** · Google · ★★★★★ · title: “Customer support is great”
   > My spouse & I built this A-DIY 12 x 16 deck for our Airstream. It took as about 8 hours, that includes level the ground. Customer support is great. [Read More]
   media: image "Wood deck with striped sun loungers, outdoor rug and planters" 279x215.078
82. **TEXT** top 8351.06 / left 650 / h 281.969 — **eric chambers** · Trustpilot · ★★★★★ · title: “Was a fun project”
   > It was a fun project! I'm no carpenter by any means! I've always wanted a deck for my small backyard but 10s of thousands of dollars will never be in my budget. My 93 year old grandmother stays with me and now she can walk comfortably out the back door and enjoy the outside gathering. My friend and I put it up in a day and a half. We raised it from its designed height and built steps. Everything was in the neatly organized crate!! I didn't see a single board! My friend and I had fun and my Grandma was over the moon. Just need Deck railing and possibly a pergola. The price was right!! [Read More]
83. **VIDEO** top 8374.96 / left 975 / h 552.875
   media: video 8a1d2819 (poster d3e56a77)
84. **VIDEO** top 8598.81 / left 0 / h 552.875
   media: video f2327f48 (poster 7ac60b29)
85. **TEXT** top 8653.03 / left 650 / h 281.969 — **Timothy G.** · Google · ★★★★★ · title: “Composite Deck 16x16”
   > This is the only way to go if you're considering replacing your old deck. High quality materials delivered to your home. Comes with everything you need and is pretty easy to construct. I love mine! [Read More]
86. **VIDEO** top 8822.3 / left 325 / h 552.875
   media: video 237f410f (poster 870af310)
87. **TEXT** top 8947.83 / left 975 / h 281.969 — **Cindy S.** · Google · ★★★★★ · title: “Composite Deck 12 x 12”
   > I loved the pre-cut and pre-measured pieces to this deck. I feel it's very good quality. The color coating of the parts was very helpful. [Read More]
88. **TEXT** top 8955 / left 650 / h 167.578 — **David O.** · Google · ★★★★★ · title: “Wood Deck 12 x 12”
   > Easy
89. **TEXT** top 9142.58 / left 650 / h 194.578 — **Chris G.** · Google · ★★★★★ · title: “Composite Deck Kit 12x16”
   > Super easy and awesome quality
90. **TEXT+PHOTO** top 9171.69 / left 0 / h 566.406 — **Cheryl G.** · Google · ★★★★★ · title: “Wood Deck 12x18”
   > Great product. Awesome quality.
   media: image "Wood deck with black railing and steps beside a white shed" 279x371.828
91. **TEXT** top 9249.8 / left 975 / h 194.578 — **Ryker w.** · Google · ★★★★★ · title: “Wood Deck 12x18”
   > Beautiful, easy, one weekend job!
92. **IMAGE** top 9357.16 / left 650 / h 479.359
   media: image "Customer review with four photos of their finished A-DIY deck" 309x477.359
93. **TEXT** top 9395.17 / left 325 / h 194.578 — **Scott H.** · Google · ★★★★★ · title: “Wood Deck 12x20”
   > Went together real easy. Plans were easy to follow.
94. **TEXT+PHOTO** top 9464.38 / left 975 / h 491.469 — **Shane M.** · Google · ★★★★★ · title: “Wood Deck - 6x20”
   > Ordering was easy, shipping took a little longer than originally expected, but wasn't an issue. The materials were well packed and protected, assembly was easy. I was able to assemble a 6' x 20' deck myself in a day. Highly recommended. [Read More]
   media: image "Stained wood deck with rocking chairs and pink flowers along a white house" 279x209.5
95. **TEXT+PHOTO** top 9609.75 / left 325 / h 491.469 — **Keith W.** · Google · ★★★★★ · title: “Wood Deck 12x18”
   > The deck turned out great. I built it on my own and added a few small custom touches, like stairs and supports for a future pergola. The overall process was pretty straightforward, and I didn’t have to worry about the engineering side of things. All in all, it took about five days, including staining and building the pergola. [Read More]
   media: image "Stained wood deck with red-curtained gazebo, lounge seating and hammock chair" 279x209.5
96. **TEXT** top 9758.09 / left 0 / h 194.578 — **Debra N.** · Google · ★★★★★ · title: “Composite Deck - 16x20”
   > Great product. Looks beautiful!
97. **TEXT** top 9856.52 / left 650 / h 248.578 — **Frank M.** · Google · ★★★★★ · title: “Wood Deck - 12x12”
   > As easy to assemble as advertised. Nice fitment. Friends have complimented on it.
98. **TEXT+PHOTO** top 9972.67 / left 0 / h 446.797 — **Brian H.** · Google · ★★★★★ · title: “Wood Deck Kit - 12x12”
   > We love the finished product and will be using it for years to come.
   media: image "Wood deck with railing and steps at the door of a manufactured home" 279x225.219
99. **TEXT+PHOTO** top 9975.85 / left 975 / h 461.031 — **Steven S.** · Google · ★★★★★ · title: “Composite Deck - 12x18”
   > I have been very satisfied with the quality and structure of this deck. I would definitely recommend it to anyone looking to upgrade their backyard! [Read More]
   media: image "Gray composite deck with black gazebo and patio furniture in a fenced yard" 279x179.062

## Appendix B — Gallery images (in order)

Block 1 = images 1–7 (1 is the large feature tile), Block 2 = 8–14 (8 is the feature tile, shown on the right on desktop). Images 15–28 are added by LOAD MORE.

1. blob `ea14a3b3864f2ab5105f1f4cce2f45dd` — alt “Backyard deck by a lake shore with patio furniture”
2. blob `5553f83f58872fca0b3e2dfaa3eb6dab` — alt “Freestanding A-DIY pressure-treated wood deck beside an Airstream trailer”
3. blob `3bc62d5e5c7b3f0cbfc2d30501b303a4` — alt “Pressure-treated wood deck on footings in a high-desert landscape”
4. blob `5ad40d2abb5d99f3eaf8fadf08ad09b6` — alt “Freestanding wood deck with chaise lounges on artificial turf”
5. blob `6cab9eac153f14551a65952a4c810061` — alt “Stained wood deck under a timber gazebo with outdoor seating and planters”
6. blob `2812873e20c46efa24506a6d51b3a9a2` — alt “Gray composite deck with steps along a gravel path in a landscaped yard”
7. blob `d35e1985a84a4a74bea4242ac6c0523b` — alt “Small wooden sauna on a freestanding pressure-treated wood deck”
8. blob `0f8290286e2d79fadad3128d2e929c58` — alt “Elevated pressure-treated wood deck with railing and wide stairs behind a gray house”
9. blob `df11fe2edf10acb380b69254b4ba49ce` — alt “Stained wood deck with rocking chair and steps among hydrangeas”
10. blob `5e84a8915e52872023bb1373ff305dab` — alt “Wood deck with railing and steps beside a gray cottage in the woods”
11. blob `66370c845a38acbbda7b741430247f15` — alt “String-lit backyard deck and gazebo glowing at night”
12. blob `c26b023a526774e9f85db33058a7cbf0` — alt “Homeowner standing on a large composite deck built on a wooded slope”
13. blob `eaa437f9b6e26be2fa563016cd5963a7` — alt “Raised red-stained deck with pergola frame and benches on a turf backyard”
14. blob `6bd60ac692b88e50384f02d844b406d5` — alt “Backyard deck under a navy hardtop gazebo with outdoor sofa set”
15. blob `1af33680e265bfbbf65b55c5521a5291` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
16. blob `58a6b971a961a18a0482f0aed1210a38` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
17. blob `3795f7c652c230d8c397d191213fa2d8` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
18. blob `c57af8e6b566da0564d9d2d04f30a502` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
19. blob `eb722b4e55ae54627241b73965633923` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
20. blob `ceafc227eaf4cf5f87614c776376aba8` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
21. blob `eeb323d50e8842d4f44cc895caf120a0` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
22. blob `219e42498b318f490b366129df077760` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
23. blob `8ce3247315213679cc6d22d51d585927` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
24. blob `5c3077a20730077942d6f6315ce87f43` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
25. blob `6423f8f8f51cbab6cb64c06b42414025` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
26. blob `6e5fd152dff91a28cbd32f48d1ae1582` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
27. blob `d239756ed723218dc6524c6a21b6d767` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
28. blob `9b6fc36bb260a3d94c99254f58c2a8a6` — (Load more; no alt in wireframe, cloned block keeps the alt of the image it replaces)
