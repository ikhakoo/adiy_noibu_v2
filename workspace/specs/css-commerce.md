# CSS spec sheets · commerce scope (A-DIY wireframe → Shopify, 1:1)

Prep document for the build of `/home/user/adiy_noibu_v2` (not modified). Section names follow `analysis/00-section-library.md` (§1.1 global chrome, §1.2 content sections). Scope: header, announcement, mega menu, mobile menu, cart drawer, footer, consultant CTA banner, and every section on Home, DeckKits, BySize, ByMaterial, the 2 material pages, the size pages, Cart, Search, 404 and the 3 product templates.

## How the values were obtained

- **Computed styles, not hand-reading.** Every board was rendered with the repo's own runtime (`tools/dc-runtime.js`, same offline routing and Outfit files as `tools/render.js`) in Playwright/Chromium at the board width: **1440px for desktop boards, 390px for the `M*` boards**. Then `getComputedStyle` + `getBoundingClientRect` were read for every visible element inside each region. Interaction rules (`:hover`, `[open]`, `.zz-hov`, `::placeholder` …) were read from the live `document.styleSheets` and kept only when their selector matches an element in that region.
- **Source cite.** Every table names the board file and region (`[data-sec="…"]` or the header/footer region class). Each row names the element's selector as it appears in that board's `<style>` block (`.q .c646`, `.hda .a3`, `.hdm .m20`, or the hand-written classes `.ct*` of the cart drawer). The second class after a dot (e.g. `.ch2_28`) is the hover hook the board's `:hover` rules use. Rows without a class are styled by an ancestor rule or inline style.
- **The in-scope boards do not use `wf.css`.** Home, DeckKits, BySize, ByMaterial, material, size, Cart, Search, 404, product pages, Header/HeaderM, Footer/FooterM all carry captured live-site styles in their own `<style>` blocks (scoped `.q`, `.hda/.hdb/.hdm`, footer root). `wf.css` and its `@container (max-width:749px)` rule are only used by the Spec*/state/hub boards (SpecHeader, PError, PSold, TrackDay*, SizeAll …), none of which is a template in this scope. So "mobile" here is the separate 390px `M*` board, not a container query.
- Breakpoint to implement: **one, `max-width:749px`** (library §4.2); desktop values apply ≥750px.

## Reading the tables

| Column | Contents |
|---|---|
| Element | `·` per nesting level below the region root · `tag.class` · Dawn/live hook class (`k-` prefix dropped) · sample text · `×n` = n elements in the region share exactly this computed style (only the first is shown) |
| Size px | rendered border-box width×height (up to 3 distinct sizes for ×n rows). Image boxes give the **aspect ratio to build**: the source images are grey placeholders locally, so the ratio comes from the CSS box, not the photo |
| Type | `font-size/line-height weight` · `ls` letter-spacing · `c` colour · `tt` text-transform · `ta` text-align (left omitted) · `td` decoration · `ws nowrap` · `clamp` line clamp. Family is **Outfit** unless `ff` says otherwise |
| Box | `bg` background-color · `bg-img` (`url(img)` = photo/icon; gradients printed in full) · `pad` / `mar` (CSS shorthand order) · `max-w` · `fit` object-fit · `ar` aspect-ratio when set in CSS |
| Layout | `flex` / `grid` (+direction/wrap) · `cols` grid-template-columns · `gap` (row column) · `jc` / `ai` · `absolute t r b l` · `z` · `ovf` overflow |
| Decoration / motion | border (`t:`/`r:`/`b:`/`l:` when sides differ) · radius · shadow · opacity · transition · transform (matrix as computed) · animation |

Colour notation: `#rrggbb`; `#rrggbb@.75` = that colour at alpha .75 (e.g. `#121212@.75` = `rgba(18,18,18,.75)`).

Value caveats that apply everywhere:
1. **Auto margins are printed resolved.** Centred containers show `mar 0 20px` etc.; in the source these are `margin-left/right:auto` (class `mc`) around a `max-width`/fixed width. Build them as auto.
2. **Grid tracks are printed resolved** (px). `repeat(n, Xpx)` means n equal tracks, i.e. `repeat(n, 1fr)` in the container width shown. Unequal tracks are printed as-is.
3. **Fixed widths in the capture.** The live capture froze many widths in px (e.g. `.c59{width:1440px}`). The tables give the rendered size at 1440/390; use them as the design at those widths and let containers be fluid between.
4. `transform: matrix(1,0,0,1,0,-2)` = `translateY(-2px)`; `matrix(.98,0,0,.98,0,0)` = `scale(.98)`.
5. Masonry cards (reviews walls) are absolutely positioned by JS; their `t/l` offsets are layout results, not CSS to copy.
6. No in-scope board defines **`:focus` / `:focus-visible` / `:active` CSS**. Pressed state comes only from `StyleButtons.dc.html` (§33: `transform:scale(.98); filter:brightness(.88)`). Focus rings are therefore **not specified** by the wireframe (see "Not determined").

## Global tokens confirmed by the computed values

| Token | Value | Where it shows up |
|---|---|---|
| Body text | Outfit 18px/32.4px 400, ls .6px, `#121212@.75` | `.q`/`.hda` root rule in every board |
| Page background | `#f7f9fa` | section roots, cart drawer panel |
| Brand green | `#194636` (header bar, primary buttons, ATC), edge `#2b4f42` (header 2px border, hover glow) | header, buttons |
| Site container | 1400px inner + `pad 0 50px` + `mar 0 20px` at 1440 (→ 1300 content); mobile inner padding 15–20px | most section wrappers |
| Primary hover (all `ch*` buttons) | `background:#000; color:#fff; box-shadow:#2b4f42 0 0 10px, #000 0 0 2px, rgba(43,79,66,.6) 0 0 30px; transform:translateY(-2px)`; transition `background-color .3s, color .3s, box-shadow .3s, transform .3s` | §33 and the per-section hover lists |
| Pressed | `transform:scale(.98); filter:brightness(.88)` | §33 |
| Section reveal (JS) | sections whose top is below the viewport: from `opacity:.01; translateY(20px)` to none, 600ms `cubic-bezier(0,0,.3,1)`, IntersectionObserver rootMargin `0 0 -50px 0`, once, skipped under `prefers-reduced-motion` | Header/HeaderM `fade()` |
| Toast/inline message (JS `fly()`) | `margin:10px 0; padding:12px 16px; border-radius:8px; font:400 15px/1.5 Outfit`; ok `#e8f3ed` / `#194636`, error `#fdecea` / `#9c231b`. Required-field outline `2px solid #b3261e` | page wiring script (Main, products, …) |
| Promo "Copied!" chip | `margin-left:8px; font-size:13px; color:#194636; background:#e8f3ed; border-radius:4px; padding:2px 8px`, shown 1.8s | product/size wiring |
| Keyframes | `ctf` (opacity 0→1), `cts` (translateX(100%)→0), `ctm` (translateX(-100%)→0), `zzf` (opacity 0→1), `zzs` (rotate 360°), `fimq` (translateX(0)→(-100%), phone icon marquee) | Header/HeaderM/MMain `<style>` |

## Section index (canonical library name → wireframe source)

| § | Library section (00 §1) | Wireframe `data-sec` / region | Boards (desktop / mobile) |
|---|---|---|---|
| 1 | `announcement-bar` | Header `.k-announcement-bar-section` | all pages; home look on Main |
| 2 | `header` | Header `.k-section-header` | all pages; home look on Main |
| 3 | `header` mega card blocks | `.k-hanso-header-megamenu-container` | HShop |
| 4 | `header` drawer + chat pill | `.k-menu-drawer` | MMenu, MMenu2 |
| 5 | `cart-drawer` | `.ct` | CartOne/Empty/Two/Small/Busy/Err, MCart0/1 |
| 6 | `footer` | `.k-footer-centered` | all pages; NewsEmpty/NewsDone |
| 7 | `cta-banner` (consultant) | `consultant_cta_banner_qfpJDQ` | all in-scope pages |
| 8 | `image-banner` | `image_banner` | Main / MMain |
| 9 | `icon-strip` | `feature_icons_bar_g8dW8t`, `feature_icons_bar_2_QPfVGQ` (+ §21.4) | Main, DeckKits |
| 10 | `logo-bar` | `logo_bar_YaqFDM` | Main |
| 11 | `image-with-text` | `image_with_text_WPrWpk`, `image_with_text_LqDRXM`, `crosslink` | Main, PDP ×6, Material ×2, Size |
| 12 | `product-cards` | `comparison_cards_i9fVnQ`, `deck_comparison_rfM8Xr`, ByMaterial section 1 | Main, DeckKits, ByMaterial |
| 13 | `video-carousel` | `video_carousel_Fe9ewP`, `video_carousel` | Main, PDP, Material, Size |
| 14 | `photo-gallery` | `real_life_gallery_cBDXVt` | Main |
| 15 | `reviews-wall` | `verified_reviews_wall_new_A44Cdr`, `reviews` | Main, PDP, ByMaterial, Material, Size |
| 16 | `faq-tabs` | `tabbed_faq_accordion_wXDX99` | Main, PDP |
| 17 | `faq-accordion` (aside) | `faq` | Material, Size |
| 18 | `rich-text` | `rich_text_PhdpyR` | DeckKits |
| 19 | `video` | `video_6dQyqG` | DeckKits, PDP |
| 20 | `size-grid` (card / tile) | `main` (BySize, Material), `sizes` | BySize, Material, Size |
| 21 | `comparison-table` (table) · `multicolumn` (decision) · `icon-strip` (promise) | ByMaterial `main` sections 2–4 | ByMaterial |
| 22 | `multicolumn` | `tailored` = `multicolumn_rWxgmR`, `outdoor_moments_cbeyy9`, `fits` | Material, Size, PDP |
| 23 | `comparison-table` (columns) | `comparison_table_FdTdct` | PDP |
| 24 | `kit-inclusions` | `kit`, `product_details_specs_ffcgeN` | Material, Size, PDP |
| 25 | `deck-layers` | `layers` | Material, Size |
| 26 | `steps` (timeline) | `timeline` | Material, Size |
| 27 | `stat-band` | `numbers` | Size |
| 28 | `size-hero` | `hero` | Size (wood + composite) |
| 29 | `main-product` | `main` | ProductWood/Composite, ProductReserve/ReserveComp, ProductSplit/SplitComp (+ PAdded) |
| 30 | `main-cart-items` / `main-cart-footer` | `cart-items`, `cart-footer` | Cart / MCart |
| 31 | `main-search` | `main` | Search, SearchNone / MSearch |
| 32 | `main-404` | `main` | NotFound / MNotFound |
| 33 | `button` snippet variants | StyleButtons board | StyleButtons |

## Same-name variants that differ (summary of the per-section diffs)

Variant diffs compare multisets of computed-style signatures between the base board and each other board at the same width. "Same-text element deltas" pair elements by tag + identical text; where one text occurs twice (e.g. a line price and the cart total) the pairing may pick the other element, so confirm in the full tables.

Differences caused only by content length (a heading that wraps instead of `nowrap`, resolved `auto` margins, content-driven grid row heights) are ignored or called out as such below.

- **Identical everywhere (copy only):** announcement bar, footer, consultant CTA banner (all in-scope page boards, per width); `comparison_table_FdTdct` and `product_details_specs_ffcgeN` across the PDPs; `stat-band` wood vs composite; `tailored` vs PDP `multicolumn_rWxgmR` on desktop (library claim confirmed; the phone PDP version adds one style); cart drawer CartTwo/CartSmall vs CartOne; `faq-tabs` on PDPs (they add one hover rule: a play/icon `transform: translate(-50%,-50%) scale(1.1)`); `faq` aside, `crosslink`, `layers`, `timeline`, `fits` across material/size pages (only wrap/auto-margin effects of different copy).
- **Header:** only the Cart page differs — the count bubble shows "(1)" at 13px/14.3px 400 white (empty elsewhere). The home look (`#292a29` bar, `#1e1e1e` announcement) is desktop-only; on phone MMain is identical to every other page.
- **Announcement (desktop):** normal `#ecebeb` bar + `#000` text vs home `#1e1e1e` + `#fff`.
- **Cart drawer states:** Busy swaps the line price for `.ctspin`; Err adds `.cter`; Empty replaces lines/promo/total with the empty block and the "Shop All" pill.
- **Section padding differs by template, not by design:** `image_with_text_LqDRXM` Home wrapper `pad 36px 0` vs PDP `pad 0 0 52px` (phone 27px 0 vs 0 0 39px); `video_6dQyqG` DeckKits `pad 36px 0 52px` vs PDP `pad 80px 50px 52px`; reviews wall wrapper `pad 0 50px; mar 0 20px` (Home, material, size) vs ByMaterial `pad 0 50px` only. Expose these as the shared `padding_top/bottom` settings.
- **`image_with_text_LqDRXM` phone, composite reserve/split:** media frame gets `border: 3px solid #121212@.1` (Home/wood boards have none).
- **`video_carousel_Fe9ewP`:** PDP versions include the play-state video card styles (black rounded wrapper `radius 12px`, controls row); MReserveComp/MSplitComp add 2 more signatures (captions).
- **`video_carousel` (material/size):** SizePage adds the hover rule `background:#123426; border-color:#123426` (arrow buttons).
- **Reviews wall 15a vs 15b:** same card system and heading style (40px/52px 600 `#121212`, centred, `mar 33.2px 0 24px`); only the wrapper padding above and the PDP extras (a `flex; gap 8px` row, Read-More not `nowrap`) differ.
- **`kit` (24a):** material pages lay the crate list in 4 columns (`310.75px ×4`, gap 13px), size pages in **5** (`repeat(5, 246px)`, gap 13px) and add an `h4` item title 13px/16.25px 600 `#111111`.
- **`size-grid` card mode:** BySize vs material `main`: material adds the "Shop by material" eyebrow link (13px/16.9px 500, ls 1.6px, uppercase, `#194636`), the active tab count chip is `#ffffff@.18` on the dark tab (BySize `#f5f3ee` chip, text `#7a716b`), card grid `repeat(4, 302.5px)` gap 24px; MaterialComp adds colour swatch pills (`linear-gradient` swatches; active pill 1px `#20221d` border, idle 1px `#e4e2dd`, radius 999px).
- **`size-grid` tile mode:** size pages add the "This page" tile (`#194636` bg, 1px `#194636` border, radius 12px, size 24px/26.4px 500 white, area 13px `#cfd9d3`, label 10px/12px 600 ls 1.6px uppercase `#e9b949`, footprint icon stroke `#e9b949`).
- **`main-product` wood vs composite:** composite adds the colour picker (`label` cards: selected `#f2f5f3` + 2px `#194636` border, idle `#fff` + 1px `#cccccc`, radius 6px, `transition .2s`) and composite-only spec text; reserve and split templates add their purchase blocks (full tables §29b/§29c).


---

## 1. `announcement-bar` (DAWN-A)

Wireframe: imported `Header.dc.html` / `HeaderM.dc.html` (`.k-announcement-bar-section`). Two looks: **normal** (all pages) and **home** (`home=1` seed on Main/MMain).

Behaviour (`Header.dc.html` `wire()`): once `scrollY>60` the announcement section fades out (`opacity:0; visibility:hidden`, transition `opacity .2s, visibility .2s`) and its wrapper moves up by `translateY(20px − bar height)` with `transition: transform .25s`; it returns at ≤60. Normal bar `#ecebeb` + black text; home bar `#1e1e1e` + white text (desktop only — mobile uses the light bar on every page, see variants). Phone hides the sale message and the chat/phone labels (only icons, 44px tap target via `mar -12px`).


#### Desktop 1440 · normal (DeckKits)

Source: `DeckKits.dc.html` region announcement-bar · board width 1440px · region 1440×71px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.b3` announcement-bar | 1380×51 |  | bg #ecebeb; pad 0 20px; mar 10px 30px | flex wrap; jc space-between; ai center | radius 8px |
| ·`div.b4` left-side | 280×25 |  |  | flex; gap 10px; ai center |  |
| ··`a.b5` left-side-link | 280×25 |  |  | flex; gap 10px; ai center |  |
| ···`img.b6` | 100×18 |  | fit fill | ovf clip | pointer |
| ···`p.b7` "4.8/5 Stars Reviews" | 170×25 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ····`span.b8` dynamic-review-count-global "1,865" | 35×18 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·`div.b9` middle ×3 | 318×25, 105×25, 150×51 |  |  | flex; gap 10px; jc center; ai center |  |
| ··`p.b10` "Winter Sale is Live - $500 OFF + F…" | 318×25 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ·`div.b11` right-side | 296×51 |  |  | flex; gap 40px; jc center; ai center |  |
| ···`button.b13` announcement-bar__chat-trigger | 105×25 | 14px/25.2px 400; c #000000; ws nowrap |  | flex; gap 10px; ai center |  |
| ····`svg.b14` | 22×22 | stroke #000000; fill #000000; sw 1.667px |  | ovf hidden | radius 50px; pointer |
| ····`p.b15` "Message Us" | 73×25 | 14px/25.2px 400; c #000000; ws nowrap |  |  | pointer |
| ····`a.b18` | 22×18 |  |  |  |  |
| ·····`img.b19` | 22×32 |  | max-w 22px; fit fill | ovf clip | radius 50px; pointer |
| ·····`span.b20` online-indicator-badge | 11×11 |  | bg #52c41a | absolute t16.39px r0 b15.03px l11px | border 2px solid #ffffff; radius 50%; pointer |
| ····`a.b22` "+1 (786) 358-2872" | 118×18 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |


#### Desktop 1440 · home (Main)

Source: `Main.dc.html` region announcement-bar · board width 1440px · region 1440×71px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.a3` announcement-bar | 1380×51 |  | bg #1e1e1e; pad 0 20px; mar 10px 30px | flex wrap; jc space-between; ai center | radius 8px |
| ·`div.a4` left-side | 280×25 |  |  | flex; gap 10px; ai center |  |
| ··`a.a5` left-side-link | 280×25 |  |  | flex; gap 10px; ai center |  |
| ···`img.a6` | 100×18 |  | fit fill | ovf clip | pointer |
| ···`p.a7` "4.8/5 Stars Reviews" | 170×25 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap |  |  | pointer |
| ····`span.a8` dynamic-review-count-global "1,865" | 35×18 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap |  |  | pointer |
| ·`div.a9` middle ×3 | 318×25, 105×25, 150×51 |  |  | flex; gap 10px; jc center; ai center |  |
| ··`p.a10` "Winter Sale is Live - $500 OFF + F…" | 318×25 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap |  |  |  |
| ·`div.a11` right-side | 296×51 |  |  | flex; gap 40px; jc center; ai center |  |
| ···`button.a13` announcement-bar__chat-trigger | 105×25 | 14px/25.2px 400; c #ffffff; ws nowrap |  | flex; gap 10px; ai center |  |
| ····`svg.a14` | 22×22 | stroke #ffffff; fill #ffffff; sw 1.667px |  | ovf hidden | radius 50px; pointer |
| ····`p.a15` "Message Us" | 73×25 | 14px/25.2px 400; c #ffffff; ws nowrap |  |  | pointer |
| ····`a.a18` | 22×18 |  |  |  |  |
| ·····`img.a19` | 22×32 |  | max-w 22px; fit fill | ovf clip | radius 50px; pointer |
| ·····`span.a20` online-indicator-badge | 11×11 |  | bg #52c41a | absolute t16.39px r0 b15.03px l11px | border 2px solid #ffffff; radius 50%; pointer |
| ····`a.a22` "+1 (786) 358-2872" | 118×18 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap |  |  |  |


#### Mobile 390 · normal (MDeckKits)

Source: `MDeckKits.dc.html` region announcement-bar · board width 390px · region 390×68px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.m3` announcement-bar | 370×48 |  | bg #ecebeb; pad 0 20px; mar 10px | flex; jc space-between; ai center | radius 8px |
| ·`div.m4` left-side | 229×23 |  |  | flex; gap 10px; ai center |  |
| ··`a.m5` left-side-link | 229×23 |  |  | flex; gap 10px; ai center |  |
| ···`img.m6` | 60×11 |  | fit fill | ovf clip | pointer |
| ···`p.m7` "4.8/5 Stars Reviews" | 159×23 | 13px/23.4px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ····`span.m8` dynamic-review-count-global "1,865" | 33×16 | 13px/23.4px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·`div.m9` right-side ×2 | 50×48, 20×48 |  |  | flex; gap 10px; jc center; ai center |  |
| ···`button.m11` announcement-bar__chat-trigger | 44×20 | 14px/25.2px 400; c #000000 | mar -12px | flex; gap 10px; jc center; ai center |  |
| ····`svg.m12` | 20×20 | stroke #000000; fill #000000; sw 1.667px |  | ovf hidden | radius 50px; pointer |
| ····`a.m15` | 20×16 |  |  |  |  |
| ·····`img.m16` | 20×29 |  | max-w 20px; fit fill | ovf clip | radius 50px; pointer |
| ·····`span.m17` online-indicator-badge | 11×11 |  | bg #52c41a | absolute t12.8px r0 b15.41px l9px | border 2px solid #ffffff; radius 50%; pointer |


**Same-name variants (desktop)**

- Computed styles **identical** to `DeckKits` (copy/counts only differ) on: `BySize.dc.html`, `ByMaterial.dc.html`, `MaterialPage.dc.html`, `MaterialComp.dc.html`, `SizePage.dc.html`, `SizeComp.dc.html`, `Cart.dc.html`, `Search.dc.html`, `SearchNone.dc.html`, `NotFound.dc.html`, `ProductWood.dc.html`, `ProductComposite.dc.html`, `ProductReserve.dc.html`, `ReserveComp.dc.html`, `ProductSplit.dc.html`, `SplitComp.dc.html`, `HShop.dc.html`, `CartOne.dc.html`.


**Same-name variants (mobile)**

- Computed styles **identical** to `MDeckKits` (copy/counts only differ) on: `MMain.dc.html`, `MBySize.dc.html`, `MByMaterial.dc.html`, `MMaterialPage.dc.html`, `MMaterialComp.dc.html`, `MSizePage.dc.html`, `MSizeComp.dc.html`, `MCart.dc.html`, `MSearch.dc.html`, `MNotFound.dc.html`, `MProductWood.dc.html`, `MProductComposite.dc.html`, `MProductReserve.dc.html`, `MReserveComp.dc.html`, `MProductSplit.dc.html`, `MSplitComp.dc.html`, `MMenu.dc.html`.


---

## 2. `header` (DAWN-A)

Wireframe region `.k-section-header` (mega panel and phone drawer excluded; they follow as §3/§4).

Behaviour: home variant bar starts `#292a29` and turns `rgb(25,70,54)` = `#194636` past 60px scroll (`transition: background-color .4s`); the home hero pulls up under it with `margin-top:-150px` (§8). Sticky spacer 119px desktop / 116px phone (analysis 20 §A). Desktop nav link underline grows from an `<i data-ps>` pseudo stand-in (`transform:scaleX(0→1)`); the Shop chevron rotates 180° while the mega panel is open (`transition: transform .3s`). Cart bubble text `(n)` is empty at 0.


#### Desktop 1440 · normal (DeckKits)

Source: `DeckKits.dc.html` region header · board width 1440px · region 1440×66px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.b24` header-wrapper.color-scheme-ddc5657a-87bc-4902-88aa-ab71ad3610ba | 1440×66 |  | pad 0 30px |  |  |
| ·`header.b25` header.header--middle-center | 1380×58 |  | bg #194636; pad 5px 20px | flex; gap normal 20px; jc space-between; ai center | border 2px solid #2b4f42; radius 8px |
| ···`ul.b27` list-menu.list-menu--inline ×2 | 534×42, 267×42 |  |  | inline-flex wrap; gap 30px; jc end; relative |  |
| ·····`a.b29.bh1_21` header__menu-item.list-menu__item ×2 | 74×42, 99×42 |  | pad 12px | inline-flex; gap 6px; ai center; relative |  |
| ······`span.b30.bh1_23` "Shop" ×4 | 34×18, 75×18, 54×18 (+1) | 14px/18.2px 400; ls 0.6px; c #ffffff; ws nowrap |  |  | transition text-decoration 0.1s; pointer |
| ······`svg.b31` | 10×6 | stroke #ffffff; fill none; sw 1.5px | mar 4px 0 0 | ovf hidden | transition transform 0.3s; pointer |
| ··`a.b38.bh1_38` header__heading-link.link | 105×37 |  | pad 7.5px |  |  |
| ····`img.b40` header__heading-logo | 90×22 |  | max-w 90px; fit fill | ovf clip | pointer |
| ··`div.b41` header__icons | 534×44 |  | pad 0 8px 0 0 | flex; gap 40px; jc space-between; ai center |  |
| ······`a.b45.bh1_52` header__menu-item.list-menu__item ×2 | 78×42, 159×42 |  | pad 12px | inline-flex; ai center; relative |  |
| ···`a.b53` header__icon.header__icon--cart | 86×44 |  | mar 0 -12px 0 0 | flex; gap 10px; jc center; ai center; relative |  |
| ····`img.b54` | 15×15 |  | fit fill | ovf clip | pointer |
| ····`div.b55` cart-icon-item | 61×32 |  |  | flex; gap 5px; ai center | pointer |
| ·····`p.b56` "Cart" | 39×32 | 18px/32.4px 400; ls 0.6px; c #ffffff; ws nowrap |  |  | pointer |
| ·····`div.b57` cart-count-bubble.custom-bubble | 17×17 |  |  | flex; jc center; ai center | radius 100%; pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.hdb .bh1_52:hover` (×5 selectors) → `color: #ffffff@.75;`
- `.hdb .bh1_29:hover` (×4 selectors) → `color: #ffffff;`
- `.hdb .bh1_29:hover .bh1_31` (×4 selectors) → `text-decoration: none; text-underline-offset: 0.3rem;`


#### Desktop 1440 · home/transparent (Main)

Source: `Main.dc.html` region header · board width 1440px · region 1440×58px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.a24` header-wrapper.color-scheme-ddc5657a-87bc-4902-88aa-ab71ad3610ba | 1440×58 |  | pad 0 30px |  |  |
| ·`header.a25` header.header--middle-center | 1380×58 |  | bg #292a29; pad 5px 20px | flex; gap normal 20px; jc space-between; ai center | border 2px solid #2b4f42; radius 8px; transition background-color 0.4s |
| ···`ul.a27` list-menu.list-menu--inline ×2 | 534×42, 267×42 |  |  | inline-flex wrap; gap 30px; jc end; relative |  |
| ·····`a.a29.ah1_21` header__menu-item.list-menu__item ×2 | 74×42, 99×42 |  | pad 12px | inline-flex; gap 6px; ai center; relative |  |
| ······`span.a30.ah1_23` "Shop" ×4 | 34×18, 75×18, 54×18 (+1) | 14px/18.2px 400; ls 0.6px; c #ffffff; ws nowrap |  |  | transition text-decoration 0.1s; pointer |
| ······`svg.a31` | 10×6 | stroke #ffffff; fill none; sw 1.5px | mar 4px 0 0 | ovf hidden | transition transform 0.3s; pointer |
| ··`a.a38.ah1_38` header__heading-link.link | 105×37 |  | pad 7.5px |  |  |
| ····`img.a40` header__heading-logo | 90×22 |  | max-w 90px; fit fill | ovf clip | pointer |
| ··`div.a41` header__icons | 534×44 |  | pad 0 8px 0 0 | flex; gap 40px; jc space-between; ai center |  |
| ······`a.a45.ah1_52` header__menu-item.list-menu__item ×2 | 78×42, 159×42 |  | pad 12px | inline-flex; ai center; relative |  |
| ···`a.a53` header__icon.header__icon--cart | 86×44 |  | mar 0 -12px 0 0 | flex; gap 10px; jc center; ai center; relative |  |
| ····`img.a54` | 15×15 |  | fit fill | ovf clip | pointer |
| ····`div.a55` cart-icon-item | 61×32 |  |  | flex; gap 5px; ai center | pointer |
| ·····`p.a56` "Cart" | 39×32 | 18px/32.4px 400; ls 0.6px; c #ffffff; ws nowrap |  |  | pointer |
| ·····`div.a57` cart-count-bubble.custom-bubble | 17×17 |  |  | flex; jc center; ai center | radius 100%; pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.hda .ah1_52:hover` (×5 selectors) → `color: #ffffff@.75;`
- `.hda .ah1_29:hover` (×4 selectors) → `color: #ffffff;`
- `.hda .ah1_29:hover .ah1_31` (×4 selectors) → `text-decoration: none; text-underline-offset: 0.3rem;`


#### Mobile 390 (MDeckKits)

Source: `MDeckKits.dc.html` region header · board width 390px · region 390×58px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.m19` header-wrapper.color-scheme-ddc5657a-87bc-4902-88aa-ab71ad3610ba | 390×58 |  | pad 0 10px |  |  |
| ·`header.m20` header.header--middle-center | 370×58 |  | bg #194636; pad 5px 20px | flex; jc space-between; ai center | border 2px solid #2b4f42; radius 8px |
| ····`summary.m23` header__icon.header__icon--menu | 44×44 |  |  | list-item |  |
| ······`svg.hbi` | 18×16 | stroke none; fill #ffffff; sw 1px |  | ovf hidden | pointer |
| ··`a.m65.mh1_159` header__heading-link.link | 105×37 |  | pad 7.5px |  |  |
| ····`img.m67` header__heading-logo | 90×22 |  | max-w 90px; fit fill | ovf clip | pointer |
| ··`div.m68` header__icons | 98×44 |  | pad 0 8px 0 0 | flex; gap 10px; jc space-between; ai center |  |
| ···`a.m70` header__icon.header__icon--cart | 86×44 |  | mar 0 -12px 0 0 | flex; gap 10px; jc center; ai center; relative |  |
| ····`img.m71` | 15×15 |  | fit fill | ovf clip | pointer |
| ····`div.m72` cart-icon-item | 61×32 |  |  | flex; gap 5px; ai center | pointer |
| ·····`p.m73` "Cart" | 39×32 | 18px/32.4px 400; ls 0.6px; c #ffffff; ws nowrap |  |  | pointer |
| ·····`div.m74` cart-count-bubble.custom-bubble | 17×17 |  |  | flex; jc center; ai center | radius 100%; pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.k-menu-drawer-container[open] > summary .hbi` → `display: none !important;`
- `.hdm .mh1_136:hover` (×6 selectors) → `color: #ffffff@.75;`
- `.hdm .mh1_136:hover` (×5 selectors) → `color: #ffffff; background-color: #ffffff@.04;`
- `.hdm .mh1_136:hover` (×5 selectors) → `color: #000000;`


**Same-name variants (desktop)**

- **Cart** (`Cart.dc.html` `header`, 1440×66px): 1 style signatures not in `DeckKits`, 1 of `DeckKits`'s absent.
  - new: `div.b57` "(1)" {"font":"13px/14.3px 400","ls":"0.6px","color":"#ffffff","ws":"nowrap","rad":"100%","disp":"flex","jc":"center","ai":"center","cur":"pointer"}

- Computed styles **identical** to `DeckKits` (copy/counts only differ) on: `BySize.dc.html`, `ByMaterial.dc.html`, `MaterialPage.dc.html`, `MaterialComp.dc.html`, `SizePage.dc.html`, `SizeComp.dc.html`, `Search.dc.html`, `SearchNone.dc.html`, `NotFound.dc.html`, `ProductWood.dc.html`, `ProductComposite.dc.html`, `ProductReserve.dc.html`, `ReserveComp.dc.html`, `ProductSplit.dc.html`, `SplitComp.dc.html`.


**Same-name variants (mobile)**

- **MCart** (`MCart.dc.html` `header`, 390×58px): 1 style signatures not in `MDeckKits`, 1 of `MDeckKits`'s absent.
  - new: `div.m74` "(1)" {"font":"13px/14.3px 400","ls":"0.6px","color":"#ffffff","ws":"nowrap","rad":"100%","disp":"flex","jc":"center","ai":"center","cur":"pointer"}

- Computed styles **identical** to `MDeckKits` (copy/counts only differ) on: `MMain.dc.html`, `MBySize.dc.html`, `MByMaterial.dc.html`, `MMaterialPage.dc.html`, `MMaterialComp.dc.html`, `MSizePage.dc.html`, `MSizeComp.dc.html`, `MSearch.dc.html`, `MNotFound.dc.html`, `MProductWood.dc.html`, `MProductComposite.dc.html`, `MProductReserve.dc.html`, `MReserveComp.dc.html`, `MProductSplit.dc.html`, `MSplitComp.dc.html`.


---

## 3. Mega menu (part of `header`, block `mega_card` ×2)

Board `HShop.dc.html` (Header seed `shop=1`). Desktop only.

Behaviour (`Header.dc.html` `wire()`): opens on `mouseenter` of the Shop item **or** the panel; closes 160ms after `mouseleave`; closed = `opacity:0; visibility:hidden; transform:translateY(-8px); pointer-events:none`; JS sets `transition: opacity .25s, transform .25s, visibility .25s` 60ms after load (the stylesheet's own `.35s` is overridden). Also closes when the page scrolls down. Card titles are `<h3>` in the wireframe → render as `<p>` with the same style (library §1 legend).


#### Desktop 1440 (HShop)

Source: `HShop.dc.html` region mega-menu · board width 1440px · region 1440×332px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.d38` hanso-mega-menu-popup.open | 1180×322 |  | mar 10px 130px 0 |  | transition opacity 0.35s, transform 0.35s, visibility 0.35s; transform matrix(1, 0, 0, 1, 0, 0) |
| ·`div.d39` hanso-popup-card | 1180×322 |  | bg #ffffff; pad 30px |  | border 1px solid #000000@.06; radius 12px; shadow #000000@.15 0px 20px 40px -10px, #000000@.04 0px 10px 20px -5px; transition box-shadow 0.3s |
| ··`div.d40` hanso-cards-container | 1118×260 |  |  | flex column; gap 20px |  |
| ···`div.d41` hanso-card ×2 | 1118×120 |  |  | flex; gap 30px; jc space-between; ai center |  |
| ····`div.d42` hanso-card__left ×2 | 525×120 |  | pad 0 20px 0 0 | flex; gap 16px; ai center | border r:1px solid #e0e0e0 |
| ·····`div.d43` hanso-card__image ×2 | 150×120 |  | bg #f4f4f4 | ovf hidden | radius 6px |
| ······`img.d44` ×2 | 150×120 |  | max-w 150px; fit cover | ovf clip |  |
| ·····`div.d45` hanso-card__info ×2 | 338×108 |  |  | flex column; gap 3px; ai flow-start |  |
| ······`h3.d46` hanso-card__title "Composite Deck Kit" ×2 | 150×21, 113×21 | 16px/20.8px 400; ls 0.6px; c #000000; tt capitalize; ws nowrap |  |  |  |
| ······`p.d47` hanso-card__desc "A clean, modern finish with lastin…" ×2 | 338×40 | 13px/20px 400; ls 0.6px; c #121212 | mar 0 0 8px |  |  |
| ······`a.d48` hanso-btn.hanso-btn--primary "Shop Now →" ×2 | 112×33 | 13px/23.4px 400; ls 0.6px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px |  | radius 4px |
| ·····`div.d50` hanso-card__specs ×2 | 563×101 |  |  | grid; cols repeat(4, 131.63px); rows 100.781px; gap 12px |  |
| ······`div.d51` hanso-spec-item ×8 | 132×101 |  |  | flex column; gap 6px; ai center |  |
| ········`img.d53` hanso-spec-img ×8 | 60×60 |  | max-w 60px; fit scale-down | ovf clip |  |
| ·······`span.d54` "25-Year Warranty" ×4 | 108×16, 82×16, 106×16 (+1) | 12px/15.6px 600; ls 0.6px; c #222222; tt capitalize; ta center; ws nowrap |  |  |  |
| ·······`span.d57` "Stain and Fade Resistance" ×4 | 132×31 | 12px/15.6px 600; ls 0.6px; c #222222; tt capitalize; ta center |  |  |  |


---

## 4. Mobile menu drawer (Dawn `header-drawer`, restyled) + floating chat pill

Boards `MMenu.dc.html` (seed `menu=1`, Shop closed) and `MMenu2.dc.html` (`menu=2`, Shop `<details>` open). Mobile only.

Behaviour: `<details class="k-menu-drawer-container">`; opening plays `animation: ctm .3s` (`translateX(-100%)→0`); the hamburger icon `.hbi` is hidden while open (`.k-menu-drawer-container[open] > summary .hbi{display:none!important}`) so the X shows. The Shop row is a nested `<details>` (MMenu2) that reveals the two mega cards. Chat pill: fixed, mobile only (desktop boards have none); position per analysis 20 §A `right:max(16px, 50vw − 179px)`.


#### Mobile 390 · menu open, Shop closed (MMenu)

Source: `MMenu.dc.html` region mobile-menu · board width 390px · region 390×626px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.m27` gradient.menu-drawer | 390×626 |  | mar 10px 0 0 | absolute t58px r0 b-636px l0; z 9; ovf hidden auto | transition transform 0.2s, visibility 0.2s; transform matrix(1, 0, 0, 1, 0, 0); anim ctm 0.3s ease 1; filter drop-shadow(rgba(255, 255, 255, 0) 0px 4px 5px) |
| ·`div.m28` menu-drawer__inner-container | 370×614 |  | bg #ffffff; pad 0 0 50px; mar 0 10px 10px | flex column; jc space-between; relative | radius 10px |
| ··`nav.m29` menu-drawer__navigation | 370×287 |  | bg #ffffff |  | radius 10px 10px 0 0 |
| ···`ul.m30` custom-drawer__menu-list.list-menu | 370×287 |  | pad 10px 15px |  |  |
| ····`li.m31` custom-drawer__item ×5 | 340×53 |  |  | list-item | border b:1px solid #eeeeee |
| ······`summary.m33.mh1_36` custom-drawer__summary.menu-drawer__menu-item | 340×52 |  | pad 10px 0 | flex; jc space-between; ai center; relative |  |
| ·······`span.m34` "Shop" | 38×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·······`svg.m35` | 12×8 | stroke #000000; fill none; sw 1.5px |  | ovf hidden | transition transform 0.2s; pointer |
| ·······`div.m37` custom-drawer__cards | 340×818 |  |  | flex column; gap 20px |  |
| ·········`div.m39` custom-drawer__card-img ×2 | 340×200 |  |  | ovf hidden | radius 6px |
| ··········`h3.m42` custom-drawer__card-title "Composite Deck" ×2 | 340×21 | 16px/20.8px 600; ls 0.6px; c #000000; ws nowrap | mar 0 0 6px |  |  |
| ··········`p.m43` custom-drawer__card-desc "A clean, modern finish with lastin…" ×2 | 340×34 | 12px/16.8px 400; ls 0.6px; c #555555 | mar 0 0 12px |  |  |
| ··········`div.m44` custom-drawer__card-specs ×2 | 340×48, 340×64 |  | mar 0 0 15px | grid; cols repeat(2, 166px); rows 20px 20px; gap 8px |  |
| ···········`div.m45` spec-item ×8 | 166×20, 166×36 |  |  | flex; gap 6px; ai center |  |
| ············`img.m46` hanso-spec-img ×8 | 20×20 |  | fit scale-down | ovf clip |  |
| ············`span.m47` "25-Year Warranty" ×7 | 91×18, 70×18, 133×18 (+4) | 10px/18px 600; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ··········`a.m51` custom-drawer__shop-btn "Shop Now" ×2 | 340×43 | 13px/23.4px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #194636; pad 10px 0 |  | radius 6px |
| ············`span.m56` "Built To Resist The Elements" | 140×36 | 10px/18px 600; ls 0.6px; c #333333 |  |  |  |
| ·····`a.m60.mh1_128` custom-drawer__link.menu-drawer__menu-item "Why A-DIY" ×4 | 340×52 | 18px/32.4px 400; ls 0.6px; c #1a1a1a; ws nowrap | pad 10px 0 | flex; jc space-between; ai center |  |
| ··`div.m61` custom-drawer__footer | 370×92 |  | bg #ffffff; pad 20px 15px 30px | flex column; gap 10px | radius 0 0 10px 10px |
| ···`div.m62` custom-drawer__contact-row | 340×42 |  |  | flex; gap 10px |  |
| ····`a.m63` drawer-btn "+1 786 358 2872" ×2 | 165×42 | 12px/21.6px 500; ls 0.6px; c #000000; ws nowrap | bg #f5f5f5; pad 10px | flex; gap 6px; jc center; ai center | radius 6px |
| ·····`svg.m64` ×2 | 14×14 | stroke #000000; fill none; sw 2px |  | ovf hidden | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.hdm .mh1_136:hover` (×5 selectors) → `color: #ffffff@.75;`
- `.hdm .mh1_136:hover` (×5 selectors) → `color: #ffffff; background-color: #ffffff@.04;`
- `.hdm .mh1_136:hover` (×5 selectors) → `color: #000000;`


#### Mobile 390 · Shop sub-level open (MMenu2)

Source: `MMenu2.dc.html` region mobile-menu · board width 390px · region 390×626px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.m27` gradient.menu-drawer | 390×626 |  | mar 10px 0 0 | absolute t58px r0 b-636px l0; z 9; ovf hidden auto | transition transform 0.2s, visibility 0.2s; transform matrix(1, 0, 0, 1, 0, 0); anim ctm 0.3s ease 1; filter drop-shadow(rgba(255, 255, 255, 0) 0px 4px 5px) |
| ·`div.m28` menu-drawer__inner-container | 370×1246 |  | bg #ffffff; pad 0 0 50px; mar 0 10px 10px | flex column; jc space-between; relative | radius 10px |
| ··`nav.m29` menu-drawer__navigation | 370×1105 |  | bg #ffffff |  | radius 10px 10px 0 0 |
| ···`ul.m30` custom-drawer__menu-list.list-menu | 370×1105 |  | pad 10px 15px |  |  |
| ····`li.m31` custom-drawer__item ×5 | 340×871, 340×53 |  |  | list-item | border b:1px solid #eeeeee |
| ······`summary.m33.mh1_36` custom-drawer__summary.menu-drawer__menu-item | 340×52 |  | pad 10px 0 | flex; jc space-between; ai center; relative |  |
| ·······`span.m34` "Shop" | 38×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·······`svg.m35` | 12×8 | stroke #000000; fill none; sw 1.5px |  | ovf hidden | transition transform 0.2s; pointer |
| ·······`div.m37` custom-drawer__cards | 340×818 |  |  | flex column; gap 20px |  |
| ·········`div.m39` custom-drawer__card-img ×2 | 340×200 |  |  | ovf hidden | radius 6px |
| ··········`img.m40` ×2 | 340×340 |  | max-w 340px; fit cover | ovf clip | radius 6px |
| ··········`h3.m42` custom-drawer__card-title "Composite Deck" ×2 | 340×21 | 16px/20.8px 600; ls 0.6px; c #000000; ws nowrap | mar 0 0 6px |  |  |
| ··········`p.m43` custom-drawer__card-desc "A clean, modern finish with lastin…" ×2 | 340×34 | 12px/16.8px 400; ls 0.6px; c #555555 | mar 0 0 12px |  |  |
| ··········`div.m44` custom-drawer__card-specs ×2 | 340×48, 340×64 |  | mar 0 0 15px | grid; cols repeat(2, 166px); rows 20px 20px; gap 8px |  |
| ···········`div.m45` spec-item ×8 | 166×20, 166×36 |  |  | flex; gap 6px; ai center |  |
| ············`img.m46` hanso-spec-img ×8 | 20×20 |  | fit scale-down | ovf clip |  |
| ············`span.m47` "25-Year Warranty" ×7 | 91×18, 70×18, 133×18 (+4) | 10px/18px 600; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ··········`a.m51` custom-drawer__shop-btn "Shop Now" ×2 | 340×43 | 13px/23.4px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #194636; pad 10px 0 |  | radius 6px |
| ············`span.m56` "Built To Resist The Elements" | 140×36 | 10px/18px 600; ls 0.6px; c #333333 |  |  |  |
| ·····`a.m60.mh1_128` custom-drawer__link.menu-drawer__menu-item "Why A-DIY" ×4 | 340×52 | 18px/32.4px 400; ls 0.6px; c #1a1a1a; ws nowrap | pad 10px 0 | flex; jc space-between; ai center |  |
| ··`div.m61` custom-drawer__footer | 370×92 |  | bg #ffffff; pad 20px 15px 30px | flex column; gap 10px | radius 0 0 10px 10px |
| ···`div.m62` custom-drawer__contact-row | 340×42 |  |  | flex; gap 10px |  |
| ····`a.m63` drawer-btn "+1 786 358 2872" ×2 | 165×42 | 12px/21.6px 500; ls 0.6px; c #000000; ws nowrap | bg #f5f5f5; pad 10px | flex; gap 6px; jc center; ai center | radius 6px |
| ·····`svg.m64` ×2 | 14×14 | stroke #000000; fill none; sw 2px |  | ovf hidden | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.hdm .mh1_136:hover` (×5 selectors) → `color: #ffffff@.75;`
- `.hdm .mh1_136:hover` (×5 selectors) → `color: #ffffff; background-color: #ffffff@.04;`
- `.hdm .mh1_136:hover` (×5 selectors) → `color: #000000;`


#### Floating chat pill · mobile 390 (MDeckKits)

Source: `MDeckKits.dc.html` region chat-pill · board width 390px · region 164×48px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `a.zchat` "Chat with us" | 164×48 | 14.5px/normal 600; ls 0.6px; c #1b1b1b | bg-img linear-gradient(90deg, rgb(243, 246, 216), rgb(248, 250, 240)); pad 0 20px | flex; gap 10px; ai center; fixed t4672px r16px b20px l210.36px; z 1 | radius 30px; shadow #000000@.2 0px 2px 10px 0px; transition transform 0.2s |
| ·`i` | 26×26 |  | bg #b5cc18 | grid; cols 26px; rows 26px | radius 50%; pointer |
| ··`svg` | 14×12 | stroke none; fill #ffffff; sw 1px |  | ovf hidden | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.zchat:hover` → `transform: translateY(-2px);`


---

## 5. `cart-drawer` (DAWN-K)

Hand-written CSS in `Header.dc.html` / `HeaderM.dc.html` `<style>` (`.ct`, `.ctov`, `.ctd`, `.ctt`, `.cth`, `.ctx`, `.ctb`, `.cti`, `.cto`, `.ctq`, `.ctr`, `.ctp`, `.ctm`, `.ctf`, `.ctg`, `.ctl`, `.cte`, `.ctc`, `.cta`, `.ctspin`, `.cter`), so selectors below are the real class names. States come from seeds.

Behaviour: overlay `.ctov` fades in (`animation: ctf .3s`), panel `.ctd` slides in from the right (`animation: cts .35s cubic-bezier(.16,1,.3,1)`). Width: desktop `width:500px; max-width:500px; height:min(900px,100vh)`; phone `max-width:360px; height:min(844px,100vh); min-height:560px` (`Header/HeaderM` `<style>` `.ctd`). Phone overrides in the same block: `.ctg{font-size:16px!important;letter-spacing:1px!important}`, `.cti{gap:12px}`, `.ctm{gap:12px;padding:10px 12px}`, `.cta{margin:15px 15px 30px}`. Busy line: `.ctspin` 16×16, `border:2px solid #d2c4bc; border-top-color:#194636; border-radius:50%; animation: zzs .8s linear infinite`. Error: `.cter` `background:#fdecea; color:#9c231b; border-radius:8px; padding:10px 14px; font-size:14px; margin:0 0 14px`. Closes on X, overlay click or Esc.


#### Desktop 1440 · one deck (CartOne, seed `cart=comp,12 x 12 / Amazon Gray,5700,1;open=1`)

Source: `CartOne.dc.html` region cart-drawer · board width 1440px · region 1440×0px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `button.ctov` | 1440×900 | 16px/normal 400; ls 0.6px; c #121212; ta center | bg #121212@.5; pad 1px 6px | absolute t0 r0 b-781px l0; z 70 | anim ctf 0.3s ease 1 |
| `div.ctd` | 500×900 |  | bg #f7f9fa; max-w 500px | flex column; absolute t0 r0 b-781px l940px; z 71 | anim cts 0.35s cubic-bezier(0.16, 1, 0.3, 1) 1 |
| ·`div.ctt` | 500×42 |  | bg #1c1d1a; pad 8px 10px | flex wrap; gap 4px; jc center; ai center |  |
| ··`span` "Question? Our Deck Specialists" | 200×14 | 12px/14.4px 500; c #ffffff; tt uppercase; ta center |  |  |  |
| ··`a` "Are Just a Call Away" | 130×14 | 12px/14.4px 500; c #ffffff; tt uppercase; ta center; td underline auto #ffffff |  |  |  |
| ·`div.cth` | 500×60 |  | bg #ffffff; pad 0 6px 0 20px | flex; jc space-between; ai center | border b:1px solid #e4e6e6 |
| ··`h2` "YOUR CART (1)" | 126×23 | 18px/normal 400; ls 0.5px; c #000000 |  |  |  |
| ··`button.ctx` | 44×44 | 16px/normal 400; ls 0.6px; c #121212; ta center | pad 1px 6px | grid; cols 32px; rows 42px |  |
| ···`svg` | 18×18 | stroke #000000; fill #000000; sw 1.2px |  | ovf hidden | pointer |
| ·`div.ctb` | 500×575 |  | pad 15px | ovf auto |  |
| ··`div.cti` | 470×86 |  | mar 0 0 24px | flex; gap 20px |  |
| ···`a.im` | 90×70 |  |  | ovf hidden | radius 10px |
| ····`img` | 90×70 |  | fit cover | ovf clip | pointer |
| ····`div.r` ×2 | 360×26 |  |  | flex; gap 10px; jc space-between; ai center |  |
| ······`a` "A-DIY Composite Deck Kit" | 205×20 | 16px/22.4px 600; ls 0.6px; c #121212 |  |  |  |
| ·····`button.ctr` | 26×26 | 16px/normal 400; ls 0.6px; c #121212; ta center | pad 4px | grid; cols 18px; rows 18px |  |
| ······`svg` | 15×15 | stroke #121212; fill none; sw 1.2px |  | ovf hidden | pointer |
| ····`div.cto` | 360×24 |  | mar 2px 0 8px | flex wrap; gap 0 10px |  |
| ·····`span` "12 x 12" ×3 | 39×24, 5×24, 92×24 | 12px/24px 400; ls 0.6px; c #4a3e3d; tt uppercase |  |  |  |
| ·····`div.ctq` | 90×26 |  | bg #ffffff | flex; jc space-between; ai center | border 1px solid #d2c4bc; radius 50px |
| ······`button` "−" ×2 | 29×24 | 17px/17px 400; ls 0.6px; c #121212; ta center |  |  |  |
| ······`span` "1" | 6×18 | 14px/normal 400; ls 0.6px; c #121212 |  |  |  |
| ·····`span.ctp` "$5,700.00" | 89×21 | 17px/normal 400; ls 1px; c #1a1a1a |  |  |  |
| ··`div.ctm` | 470×86 |  | bg #f5f3ee; pad 12px 20px | flex; gap 20px; ai center | border 1px solid #f2eee9; radius 8px |
| ···`svg` | 36×33 | stroke #c4a484; fill none; sw 3px |  | ovf hidden |  |
| ···`div` "with code + Free Shipping" | 295×60 | 13.4px/20.1px 400; ls 0.6px; c #4a3e3d |  |  |  |
| ····`b` "$500 OFF" ×2 | 67×16, 55×16 | 13.4px/20.1px 600; ls 0.6px; c #4a3e3d |  |  |  |
| ····`small` "Get it delivered by December 24–28" ×2 | 295×20 | 11px/19.8px 400; ls 0.6px; c #4a3e3d |  |  |  |
| ·`div.ctf` | 470×193 |  | bg #f5f3ee; pad 30px 15px 24px; mar 15px |  | border 1px solid #eeeae4 |
| ··`div.tt` | 438×29 |  | pad 0 20px; mar 0 0 24px | flex; jc space-between |  |
| ···`span` "Total" ×2 | 52×29, 109×29 | 22px/28.6px 500; ls 0.6px; c #1a1a1a |  |  |  |
| ··`button.ctg` "Secure Checkout" | 438×47 | 18px/normal 400; ls 2px; c #ffffff; tt uppercase; ta center | bg #3a6958; pad 1px 6px | flex; gap 10px; jc center; ai center | radius 8px; transition background 0.2s |
| ···`svg` | 15×20 | stroke none; fill #ffffff; sw 1px |  | ovf hidden | pointer |
| ··`div.ctl` "Build Now, Pay Later" | 438×23 | 14px/normal 400; ls 0.6px; c #4a3e3d; tt uppercase | mar 14px 0 0 | flex; gap 4px; jc center; ai center |  |
| ···`img` | 50×23 |  | bg #ffffff; fit contain | ovf clip | radius 3px |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.ctx:hover svg` → `transform: scale(1.1);`
- `.ctn h3 a:hover` → `text-decoration: underline;`
- `.ctq button:hover` → `opacity: 0.55;`
- `.ctr:hover` → `color: #b3261e;`
- `.ctg:hover` → `background: #194636;`


#### Desktop 1440 · empty (CartEmpty)

Source: `CartEmpty.dc.html` region cart-drawer · board width 1440px · region 1440×0px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `button.ctov` | 1440×900 | 16px/normal 400; ls 0.6px; c #121212; ta center | bg #121212@.5; pad 1px 6px | absolute t0 r0 b-781px l0; z 70 | anim ctf 0.3s ease 1 |
| `div.ctd` | 500×900 |  | bg #f7f9fa; max-w 500px | flex column; absolute t0 r0 b-781px l940px; z 71 | anim cts 0.35s cubic-bezier(0.16, 1, 0.3, 1) 1 |
| ·`div.ctt` | 500×42 |  | bg #1c1d1a; pad 8px 10px | flex wrap; gap 4px; jc center; ai center |  |
| ··`span` "Question? Our Deck Specialists" | 200×14 | 12px/14.4px 500; c #ffffff; tt uppercase; ta center |  |  |  |
| ··`a` "Are Just a Call Away" | 130×14 | 12px/14.4px 500; c #ffffff; tt uppercase; ta center; td underline auto #ffffff |  |  |  |
| ·`div.cth` | 500×60 |  | bg #ffffff; pad 0 6px 0 20px | flex; jc space-between; ai center | border b:1px solid #e4e6e6 |
| ··`h2` "YOUR CART (0)" | 131×23 | 18px/normal 400; ls 0.5px; c #000000 |  |  |  |
| ··`button.ctx` | 44×44 | 16px/normal 400; ls 0.6px; c #121212; ta center | pad 1px 6px | grid; cols 32px; rows 42px |  |
| ···`svg` | 18×18 | stroke #000000; fill #000000; sw 1.2px |  | ovf hidden | pointer |
| ·`div.ctb` | 500×681 |  | pad 15px 25px | ovf auto |  |
| ··`div.cte` | 450×118 |  | pad 20px 10px 0 |  |  |
| ···`h2` "Your Cart is Empty" | 430×36 | 26px/36.4px 600; ls -0.3px; c #121212; ta center | mar 0 0 8px |  |  |
| ···`p` "Looks like your cart is empty! Fee…" | 430×54 | 17.5px/27px 400; ls 0.5px; c #6f6f6f; ta center | mar 0 0 24px |  |  |
| ··`a.ctc` "Pressure Treated Deck" ×2 | 450×72 | 17px/normal 600; ls 0.6px; c #121212 | bg #f7f5f3; pad 10px 10px 10px 0; mar 0 0 12px | flex; gap 16px; ai center | radius 16px; transition background 0.2s, transform 0.2s |
| ···`img` ×2 | 52×52 |  | fit cover | ovf clip | radius 10px; pointer |
| ·`a.cta` "Shop All" | 430×54 | 18px/normal 400; ls 0.6px; c #ffffff | bg #194636; mar 15px 35px 48px | flex; jc center; ai center | radius 50px; transition background 0.2s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.ctx:hover svg` → `transform: scale(1.1);`
- `.ctc:hover` → `background: #f0ece8; transform: translateY(-1px);`
- `.cta:hover` → `background: #123327;`


#### Mobile 390 · one deck (MCart1)

Source: `MCart1.dc.html` region cart-drawer · board width 390px · region 390×0px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `button.ctov` | 390×844 | 16px/normal 400; ls 0.6px; c #121212; ta center | bg #121212@.5; pad 1px 6px | absolute t0 r0 b-728px l0; z 70 | anim ctf 0.3s ease 1 |
| `div.ctd` | 360×844 |  | bg #f7f9fa; max-w 360px | flex column; absolute t0 r0 b-728px l30px; z 71 | anim cts 0.35s cubic-bezier(0.16, 1, 0.3, 1) 1 |
| ·`div.ctt` | 360×42 |  | bg #1c1d1a; pad 8px 6px | flex; gap 4px; jc center; ai center; sticky t0 rauto bauto lauto; z 2; ovf hidden |  |
| ··`span` "Question? Our Deck Specialists" | 184×13 | 11px/13.2px 500; c #ffffff; tt uppercase; ta center; ws nowrap |  |  |  |
| ··`a` "Are Just a Call Away" | 119×13 | 11px/13.2px 500; c #ffffff; tt uppercase; ta center; td underline auto #ffffff; ws nowrap |  |  |  |
| ·`div.cth` | 360×60 |  | bg #ffffff; pad 0 6px 0 20px | flex; jc space-between; ai center | border b:1px solid #e4e6e6 |
| ··`h2` "YOUR CART (1)" | 126×23 | 18px/normal 400; ls 0.5px; c #000000 |  |  |  |
| ··`button.ctx` | 44×44 | 16px/normal 400; ls 0.6px; c #121212; ta center | pad 1px 6px | grid; cols 32px; rows 42px |  |
| ···`svg` | 18×18 | stroke #000000; fill #000000; sw 1.2px |  | ovf hidden | pointer |
| ·`div.ctb` | 360×519 |  | pad 15px | ovf auto |  |
| ··`div.cti` | 330×105 |  | mar 0 0 24px | flex; gap 12px |  |
| ···`a.im` | 90×70 |  |  | ovf hidden | radius 10px |
| ····`img` | 90×70 |  | fit cover | ovf clip | pointer |
| ····`div.r` ×2 | 228×45, 228×26 |  |  | flex; gap 10px; jc space-between; ai center |  |
| ······`a` "A-DIY Composite Deck Kit" | 178×42 | 16px/22.4px 600; ls 0.6px; c #121212 |  |  |  |
| ·····`button.ctr` | 25×26 | 16px/normal 400; ls 0.6px; c #121212; ta center | pad 4px | grid; cols 16.94px; rows 18px |  |
| ······`svg` | 15×15 | stroke #121212; fill none; sw 1.2px |  | ovf hidden | pointer |
| ····`div.cto` | 228×24 |  | mar 2px 0 8px | flex wrap; gap 0 10px |  |
| ·····`span` "12 x 12" ×3 | 39×24, 5×24, 92×24 | 12px/24px 400; ls 0.6px; c #4a3e3d; tt uppercase |  |  |  |
| ·····`div.ctq` | 90×26 |  | bg #ffffff | flex; jc space-between; ai center | border 1px solid #d2c4bc; radius 50px |
| ······`button` "−" ×2 | 29×24 | 17px/17px 400; ls 0.6px; c #121212; ta center |  |  |  |
| ······`span` "1" | 6×18 | 14px/normal 400; ls 0.6px; c #121212 |  |  |  |
| ·····`span.ctp` "$5,700.00" | 89×21 | 17px/normal 400; ls 1px; c #1a1a1a |  |  |  |
| ··`div.ctm` | 330×102 |  | bg #f5f3ee; pad 10px 12px | flex; gap 12px; ai center | border 1px solid #f2eee9; radius 8px |
| ···`svg` | 36×33 | stroke #c4a484; fill none; sw 3px |  | ovf hidden |  |
| ···`div` "with code + Free Shipping" | 256×80 | 13.4px/20.1px 400; ls 0.6px; c #4a3e3d |  |  |  |
| ····`b` "$500 OFF" ×2 | 67×16, 55×16 | 13.4px/20.1px 600; ls 0.6px; c #4a3e3d |  |  |  |
| ····`small` "Get it delivered by December 24–28" ×2 | 256×20 | 11px/19.8px 400; ls 0.6px; c #4a3e3d |  |  |  |
| ·`div.ctf` | 330×193 |  | bg #f5f3ee; pad 30px 15px 24px; mar 15px |  | border 1px solid #eeeae4 |
| ··`div.tt` | 298×29 |  | pad 0 6px; mar 0 0 24px | flex; jc space-between |  |
| ···`span` "Total" ×2 | 52×29, 109×29 | 22px/28.6px 500; ls 0.6px; c #1a1a1a |  |  |  |
| ··`button.ctg` "Secure Checkout" | 298×47 | 16px/normal 400; ls 1px; c #ffffff; tt uppercase; ta center | bg #3a6958; pad 1px 6px | flex; gap 10px; jc center; ai center | radius 8px; transition background 0.2s |
| ···`svg` | 15×20 | stroke none; fill #ffffff; sw 1px |  | ovf hidden | pointer |
| ··`div.ctl` "Build Now, Pay Later" | 298×23 | 14px/normal 400; ls 0.6px; c #4a3e3d; tt uppercase | mar 14px 0 0 | flex; gap 4px; jc center; ai center |  |
| ···`img` | 50×23 |  | bg #ffffff; fit contain | ovf clip | radius 3px |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.ctx:hover svg` → `transform: scale(1.1);`
- `.ctn h3 a:hover` → `text-decoration: underline;`
- `.ctq button:hover` → `opacity: 0.55;`
- `.ctr:hover` → `color: #b3261e;`
- `.ctg:hover` → `background: #194636;`


#### Mobile 390 · empty (MCart0)

Source: `MCart0.dc.html` region cart-drawer · board width 390px · region 390×0px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `button.ctov` | 390×844 | 16px/normal 400; ls 0.6px; c #121212; ta center | bg #121212@.5; pad 1px 6px | absolute t0 r0 b-728px l0; z 70 | anim ctf 0.3s ease 1 |
| `div.ctd` | 360×844 |  | bg #f7f9fa; max-w 360px | flex column; absolute t0 r0 b-728px l30px; z 71 | anim cts 0.35s cubic-bezier(0.16, 1, 0.3, 1) 1 |
| ·`div.ctt` | 360×42 |  | bg #1c1d1a; pad 8px 6px | flex; gap 4px; jc center; ai center; sticky t0 rauto bauto lauto; z 2; ovf hidden |  |
| ··`span` "Question? Our Deck Specialists" | 184×13 | 11px/13.2px 500; c #ffffff; tt uppercase; ta center; ws nowrap |  |  |  |
| ··`a` "Are Just a Call Away" | 119×13 | 11px/13.2px 500; c #ffffff; tt uppercase; ta center; td underline auto #ffffff; ws nowrap |  |  |  |
| ·`div.cth` | 360×60 |  | bg #ffffff; pad 0 6px 0 20px | flex; jc space-between; ai center | border b:1px solid #e4e6e6 |
| ··`h2` "YOUR CART (0)" | 131×23 | 18px/normal 400; ls 0.5px; c #000000 |  |  |  |
| ··`button.ctx` | 44×44 | 16px/normal 400; ls 0.6px; c #121212; ta center | pad 1px 6px | grid; cols 32px; rows 42px |  |
| ···`svg` | 18×18 | stroke #000000; fill #000000; sw 1.2px |  | ovf hidden | pointer |
| ·`div.ctb` | 360×643 |  | pad 15px 25px | ovf auto |  |
| ··`div.cte` | 310×145 |  | pad 20px 10px 0 |  |  |
| ···`h2` "Your Cart is Empty" | 290×36 | 26px/36.4px 600; ls -0.3px; c #121212; ta center | mar 0 0 8px |  |  |
| ···`p` "Looks like your cart is empty! Fee…" | 290×81 | 17.5px/27px 400; ls 0.5px; c #6f6f6f; ta center | mar 0 0 24px |  |  |
| ··`a.ctc` "Pressure Treated Deck" ×2 | 310×72 | 17px/normal 600; ls 0.6px; c #121212 | bg #f7f5f3; pad 10px 10px 10px 0; mar 0 0 12px | flex; gap 16px; ai center | radius 16px; transition background 0.2s, transform 0.2s |
| ···`img` ×2 | 52×52 |  | fit cover | ovf clip | radius 10px; pointer |
| ·`a.cta` "Shop All" | 330×54 | 18px/normal 400; ls 0.6px; c #ffffff | bg #194636; mar 15px 15px 30px | flex; jc center; ai center | radius 50px; transition background 0.2s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.ctx:hover svg` → `transform: scale(1.1);`
- `.ctc:hover` → `background: #f0ece8; transform: translateY(-1px);`
- `.cta:hover` → `background: #123327;`


**State variants (desktop, vs CartOne)**

- **CartBusy** (`CartBusy.dc.html` `cart-drawer`, 1440×0px): 1 style signatures not in `CartOne`, 1 of `CartOne`'s absent. Same-text element deltas:
  - `span` "$5,700.00": font: 17px/normal 400 → 22px/28.6px 500; ls: 1px → 0.6px
  - new: `span.ctspin` {"bd":"t:2px solid #194636 r:2px solid #d2c4bc b:2px solid #d2c4bc l:2px solid #d2c4bc","rad":"50%","disp":"inline-block","tf":"matrix(0.793312, -0.608815, 0.608815, 0.793312, 0, 0)","anim":"zzs 0.8s linear infinite"}

- **CartErr** (`CartErr.dc.html` `cart-drawer`, 1440×0px): 1 style signatures not in `CartOne`, 0 of `CartOne`'s absent. Same-text element deltas:
  - `span` "$5,700.00": font: 17px/normal 400 → 22px/28.6px 500; ls: 1px → 0.6px
  - new: `div.cter` "There was an error while updat" {"font":"14px/normal 400","ls":"0.6px","color":"#9c231b","bg":"#fdecea","pad":"10px 14px","mar":"0 0 14px","rad":"8px"}

- Computed styles **identical** to `CartOne` (copy/counts only differ) on: `CartTwo.dc.html`, `CartSmall.dc.html`.


---

## 6. `footer` (DAWN-A)

Imported `Footer.dc.html` / `FooterM.dc.html` (`.k-footer-centered`).

Newsletter messages (JS in `Footer.dc.html`): `text-align:center; font:400 15px Outfit; padding:8px`; colour `#9fe0c0` for "Thanks for subscribing!", `#ffb4ac` for "This field is required" / invalid email; the field clears on success.


#### Desktop 1440 (Main)

Source: `Main.dc.html` region footer · board width 1440px · region 1440×844px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `footer.f169` footer-centered.color-scheme-3 | 1440×844 |  | bg #000000; pad 36px 0 |  |  |
| ·`div.f170` footer-centered__container | 1200×772 |  | pad 0 20px; mar 0 120px |  |  |
| ···`img.f172` footer-centered__logo-img | 166×41 |  | mar 0 0 15px; fit fill | ovf clip |  |
| ···`h3.f173` footer-centered__heading "Subscribe for store updates and di…" | 549×36 | 28px/36.4px 500; ls 0.6px; c #ffffff; ta center; ws nowrap | mar 0 0 8px |  |  |
| ···`p.f174` footer-centered__subheading "Be the first to know of our exclus…" | 679×25 | 18px/25.2px 400; ls 0.6px; c #a0a0a0; ta center; ws nowrap | mar 0 0 24px |  |  |
| ···`div.f175` klaviyo-form-YqJLxx.klaviyo | 480×50 |  | bg #2b2b2b; pad 5px 4px 5px 20px | flex; jc space-between; ai center | radius 50px |
| ····`div.f176` needsclick.kl-private-reset-css-Xuajs1 | 456×40 |  |  |  | transform matrix(1, 0, 0, 1, 0, 0) |
| ·····`form.f177` needsclick.klaviyo-form | 450×40 |  | bg #ffffff@0; mar 0 3px | flex |  |
| ··········`input.f182` needsclick.go1841377093 "[email] Enter Email Address" | 329×40 | 14px/normal 300; c #000000 | bg #ffffff@0 |  | border 1px solid #b4bbc3@0 |
| ·········`button.f184` needsclick.go2490953277 "Subscribe" | 121×34 | 14px/14px 500; c #000000; ta center; ws nowrap | bg #ffffff; pad 10px 30px; mar 3px 0 |  | radius 50px |
| ···`div.f185` footer-centered__social-wrapper | 246×34 |  | mar 25px 0 0 | flex; gap 16px; jc center; ai center |  |
| ····`span.f186` footer-centered__social-handle "@decks" | 58×29 | 16px/28.8px 700; ls 0.6px; c #ffffff; ta center; ws nowrap |  |  |  |
| ····`ul.f187` footer-centered__social-list | 172×34 |  |  | flex; gap 12px; ai center |  |
| ······`a.f189.fh8_55` footer-centered__social-icon-btn ×4 | 34×34 |  |  | flex; jc center; ai center; ovf hidden | radius 50%; transition opacity 0.2s |
| ·······`img.f75` footer-centered__social-custom-img ×4 | 24×24, 33×24 |  | fit contain | ovf clip | pointer |
| ··`hr.f191` footer-centered__divider | 1160×1 |  | bg #ffffff@.2; mar 30px 0 40px | ovf hidden | border t:1px solid #262626 |
| ··`div.f192` footer-centered__grid | 1160×323 |  |  | grid; cols repeat(4, 267.5px); rows 323.031px; gap 30px |  |
| ····`h4.f194` footer-centered__col-heading "Shop" ×3 | 268×26 | 20px/26px 400; ls 0.6px; c #ffffff; ws nowrap | mar 26.6px 0 16px |  |  |
| ·······`a.f198.fh8_91` "Pressure Treated Deck Kit" ×15 | 163×16, 124×16, 106×16 (+11) | 13px/23.4px 300; ls 0.6px; c #ffffff; ws nowrap |  |  | transition color 0.2s |
| ····`h4.f203` footer-centered__col-heading "Need Help? We’re here for you!" | 268×52 | 20px/26px 400; ls 0.6px; c #ffffff | mar 26.6px 0 16px |  |  |
| ·····`p.f205` "Send us an email at , give us a ca…" ×2 | 268×42 | 13px/20.8px 300; ls 0.6px; c #ffffff | mar 0 0 12px |  |  |
| ······`a.f22` "support@a-diy.com" ×2 | 123×16, 99×16 | 13px/20.8px 300; ls 0.6px; c #ffffff |  |  |  |
| ··`div.f206` footer-centered__bottom | 1160×69 |  | pad 25px 0 0; mar 40px 0 0 | flex wrap; gap 20px; jc space-between; ai center | border t:1px solid #262626 |
| ····`div.f208` "A-DIY is a registered trademark of…" | 718×18 | 11px/17.6px 400; ls 0.6px; c #737373; ws nowrap |  |  |  |
| ····`ul.f209` footer-centered__policy-inline | 425×18 |  | mar 8px 0 0 | inline-flex wrap; gap 12px |  |
| ······`a.f211.fh8_193` "Privacy Policy" ×4 | 76×14, 95×14, 127×14 (+1) | 11px/17.6px 400; ls 0.6px; c #b3923b; ws nowrap |  |  |  |
| ···`div.f215` footer-centered__payments | 422×24 |  |  | flex wrap; gap 6px; ai center |  |
| ·····`li.f217` list-payment__item ×9 | 48×34 |  | pad 5px | flex; ai center |  |
| ······`svg.f218` ×6 | 38×24 | stroke none; fill #000000; sw 1px |  | ovf hidden |  |
| ······`svg.f219` ×3 | 38×24 | stroke #000000; fill none; sw 1px |  | ovf hidden |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.ftf .fh8_67:hover` (×4 selectors) → `opacity: 0.8;`
- `.ftf .fh8_91:hover` (×15 selectors) → `color: #a0a0a0;`
- `.ftf .fh8_193:hover` (×4 selectors) → `text-decoration: underline;`


#### Mobile 390 (MMain)

Source: `MMain.dc.html` region footer · board width 390px · region 390×1851px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `footer.g154` footer-centered.color-scheme-3 | 390×1851 |  | bg #000000; pad 27px 0 |  |  |
| ·`div.g155` footer-centered__container | 390×1797 |  | pad 0 20px |  |  |
| ···`img.g157` footer-centered__logo-img | 166×41 |  | mar 0 0 15px; fit fill | ovf clip |  |
| ···`h3.g158` footer-centered__heading "Subscribe for store updates and di…" | 350×57 | 22px/28.6px 500; ls 0.6px; c #ffffff; ta center | mar 0 0 8px |  |  |
| ···`p.g159` footer-centered__subheading "Be the first to know of our exclus…" | 350×50 | 18px/25.2px 400; ls 0.6px; c #a0a0a0; ta center | mar 0 0 24px |  |  |
| ···`div.g160` klaviyo-form-YqJLxx.klaviyo | 350×44 |  | bg #2b2b2b; pad 2px 4px 2px 20px | flex; jc space-between; ai center | radius 50px |
| ····`div.g161` needsclick.kl-private-reset-css-Xuajs1 | 326×40 |  |  |  | transform matrix(1, 0, 0, 1, 0, 0) |
| ·····`form.g162` needsclick.klaviyo-form | 326×40 |  | bg #ffffff@0 | flex |  |
| ··········`input.g167.gh8_38` needsclick.go1841377093 "[email] Enter Email Address" | 225×40 | 14px/normal 300; c #000000 | bg #ffffff@0 |  | border 1px solid #b4bbc3@0 |
| ·········`button.g169` needsclick.go2490953277 "Subscribe" | 101×32 | 14px/14px 500; c #000000; ta center; ws nowrap | bg #ffffff; pad 9px 20px; mar 4px 0 |  | radius 50px |
| ···`div.g170` footer-centered__social-wrapper | 286×44 |  | mar 25px 0 0 | flex; gap 16px; jc center; ai center |  |
| ····`span.g171` footer-centered__social-handle "@decks" | 58×32 | 18px/32.4px 700; ls 0.6px; c #ffffff; ta center; ws nowrap |  |  |  |
| ····`ul.g172` footer-centered__social-list | 212×44 |  |  | flex; gap 12px; ai center |  |
| ······`a.g174.gh8_55` footer-centered__social-icon-btn ×4 | 44×44 |  |  | flex; jc center; ai center; ovf hidden | radius 50%; transition opacity 0.2s |
| ·······`img.g53` footer-centered__social-custom-img ×4 | 24×24, 33×24 |  | fit contain | ovf clip | pointer |
| ··`hr.g176` footer-centered__divider | 350×1 |  | bg #ffffff@.2; mar 30px 0 40px | ovf hidden | border t:1px solid #262626 |
| ··`div.g177` footer-centered__grid | 350×1111 |  |  | grid; cols 350px; rows 283.344px 327.344px 239.344px 170.531px; gap 30px 20px |  |
| ····`h4.g179` footer-centered__col-heading "Shop" ×4 | 350×23 | 18px/23.4px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | mar 23.94px 0 16px |  |  |
| ·······`a.g183.gh8_91` "Pressure Treated Deck Kit" ×15 | 163×44, 124×44, 106×44 (+11) | 13px/23.4px 300; ls 0.6px; c #ffffff; ta center |  | inline-flex; ai center | transition color 0.2s |
| ·····`p.g206` "Send us an email at , give us a ca…" ×2 | 350×42 | 13px/20.8px 300; ls 0.6px; c #ffffff; ta center | mar 0 0 12px |  |  |
| ······`a.g207` "support@a-diy.com" ×2 | 123×16, 99×16 | 13px/20.8px 300; ls 0.6px; c #ffffff; ta center |  |  |  |
| ··`div.g208` footer-centered__bottom | 350×257 |  | pad 25px 0 0; mar 40px 0 0 | flex wrap; gap 20px; jc space-between; ai center | border t:1px solid #262626 |
| ····`div.g210` "A-DIY is a registered trademark of…" | 350×35 | 11px/17.6px 400; ls 0.6px; c #737373; ta center |  |  |  |
| ····`ul.g211` footer-centered__policy-inline | 350×100 |  | mar 8px 0 0 | inline-flex wrap; gap 12px; jc center |  |
| ······`a.g213.gh8_193` "Privacy Policy" ×4 | 76×44, 95×44, 127×44 (+1) | 11px/17.6px 400; ls 0.6px; c #b3923b; ta center |  | inline-flex; ai center |  |
| ···`div.g220` footer-centered__payments | 350×68 |  |  | flex wrap; gap 6px; ai center |  |
| ····`ul.g221` list.list-payment | 350×78 |  | pad 10px 0 0; mar -5px 0 | flex wrap; jc center |  |
| ·····`li.g222` list-payment__item ×9 | 48×34 |  | pad 5px | flex; ai center |  |
| ······`svg.g223` ×6 | 38×24 | stroke none; fill #000000; sw 1px |  | ovf hidden |  |
| ······`svg.g224` ×3 | 38×24 | stroke #000000; fill none; sw 1px |  | ovf hidden |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.ftg .gh8_38:hover` → `border-color: #000000@0 !important;`
- `.ftg .gh8_67:hover` (×4 selectors) → `opacity: 0.8;`
- `.ftg .gh8_91:hover` (×15 selectors) → `color: #a0a0a0;`
- `.ftg .gh8_193:hover` (×4 selectors) → `text-decoration: underline;`


**Newsletter states (desktop)**

- **NewsEmpty** (`NewsEmpty.dc.html` `footer`, 1440×879px): 1 style signatures not in `Main`, 0 of `Main`'s absent.
  - new: `div.zz-msg` "This field is required" {"font":"15px/normal 400","color":"#ffb4ac","ta":"center","pad":"8px"}

- **NewsDone** (`NewsDone.dc.html` `footer`, 1440×879px): 1 style signatures not in `Main`, 0 of `Main`'s absent.
  - new: `div.zz-msg` "Thanks for subscribing!" {"font":"15px/normal 400","color":"#9fe0c0","ta":"center","pad":"8px"}


**Same-name variants (desktop)**

- Computed styles **identical** to `Main` (copy/counts only differ) on: `DeckKits.dc.html`, `BySize.dc.html`, `ByMaterial.dc.html`, `MaterialPage.dc.html`, `MaterialComp.dc.html`, `SizePage.dc.html`, `SizeComp.dc.html`, `Cart.dc.html`, `Search.dc.html`, `SearchNone.dc.html`, `NotFound.dc.html`, `ProductWood.dc.html`, `ProductComposite.dc.html`, `ProductReserve.dc.html`, `ReserveComp.dc.html`, `ProductSplit.dc.html`, `SplitComp.dc.html`.


**Same-name variants (mobile)**

- Computed styles **identical** to `MMain` (copy/counts only differ) on: `MDeckKits.dc.html`, `MBySize.dc.html`, `MByMaterial.dc.html`, `MMaterialPage.dc.html`, `MMaterialComp.dc.html`, `MSizePage.dc.html`, `MSizeComp.dc.html`, `MCart.dc.html`, `MSearch.dc.html`, `MNotFound.dc.html`, `MProductWood.dc.html`, `MProductComposite.dc.html`, `MProductReserve.dc.html`, `MReserveComp.dc.html`, `MProductSplit.dc.html`, `MSplitComp.dc.html`.


---

## 7. `cta-banner` · style `consultant` (`consultant_cta_banner_qfpJDQ`)

Placed once in footer-group per the library.


#### Desktop 1440 (Main)

Source: `Main.dc.html` `[data-sec="consultant_cta_banner_qfpJDQ"]` · board width 1440px · region 1440×241px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c642` | 1440×241 |  | bg #1a1d1a; pad 36px 0 |  |  |
| ·`div.c643` | 1400×169 |  | pad 0 50px; mar 0 20px |  |  |
| ··`div.c644` | 1300×169 |  | bg #232723; pad 40px 50px | flex; gap 20px; jc space-between; ai center | border 1px solid #2e332e; radius 12px |
| ····`h2.c646` "Not sure what your space needs?" | 577×52 | 40px/52px 600; ls -0.4px; c #ffffff; ws nowrap | mar 0 0 8px |  |  |
| ····`p.c647` "Whatever your space calls for, our…" | 577×27 | 18px/27px 400; ls 0.6px; c #968068; ws nowrap |  |  |  |
| ···`a.c648.ch12_17` "Talk to an Expert" | 171×53 | 14px/25.2px 500; ls 0.6px; c #ffffff; ws nowrap | bg #1b4d3e; pad 14px 28px | flex; jc center; ai center | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch12_17:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


#### Mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="consultant_cta_banner_qfpJDQ"]` · board width 390px · region 390×334px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c623` | 390×334 |  | bg #1a1d1a; pad 27px 0 |  |  |
| ·`div.c624` | 390×280 |  | pad 0 15px |  |  |
| ··`div.c625` | 360×280 |  | bg #232723; pad 35px 25px | flex column; gap 20px; ai center | border 1px solid #2e332e; radius 12px |
| ····`h2.c627` "Not sure what your space needs?" | 308×73 | 28px/36.4px 600; ls -0.28px; c #ffffff; ta center | mar 0 0 8px |  |  |
| ····`p.c628` "Whatever your space calls for, our…" | 308×54 | 18px/27px 400; ls 0.6px; c #968068; ta center |  |  |  |
| ···`a.c629.ch12_17` "Talk to an Expert" | 171×53 | 14px/25.2px 500; ls 0.6px; c #ffffff; ws nowrap | bg #1b4d3e; pad 14px 28px | flex; jc center; ai center | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch12_17:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


**Same-name variants (desktop)**

- Computed styles **identical** to `Main` (copy/counts only differ) on: `DeckKits.dc.html`, `BySize.dc.html`, `ByMaterial.dc.html`, `MaterialPage.dc.html`, `MaterialComp.dc.html`, `SizePage.dc.html`, `SizeComp.dc.html`, `Cart.dc.html`, `Search.dc.html`, `SearchNone.dc.html`, `NotFound.dc.html`, `ProductWood.dc.html`, `ProductComposite.dc.html`, `ProductReserve.dc.html`, `ReserveComp.dc.html`, `ProductSplit.dc.html`, `SplitComp.dc.html`.


**Same-name variants (mobile)**

- Computed styles **identical** to `MMain` (copy/counts only differ) on: `MDeckKits.dc.html`, `MBySize.dc.html`, `MByMaterial.dc.html`, `MMaterialPage.dc.html`, `MMaterialComp.dc.html`, `MSizePage.dc.html`, `MSizeComp.dc.html`, `MCart.dc.html`, `MSearch.dc.html`, `MNotFound.dc.html`, `MProductWood.dc.html`, `MProductComposite.dc.html`, `MProductReserve.dc.html`, `MReserveComp.dc.html`, `MProductSplit.dc.html`, `MSplitComp.dc.html`.


---

## 8. `image-banner` (Home `image_banner`)

Desktop hero is pulled under the header (`margin-top:-150px`, see `.c60`); overlay `<i>` is `#000` at opacity 0 (setting stays available); image `object-fit:cover` with `transition: opacity .4s`. Mobile replaces the single image with the slider/marquee shown in the mobile table.


#### Desktop 1440 (Main)

Source: `Main.dc.html` `[data-sec="image_banner"]` · board width 1440px · region 1440×805px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c62` | 1440×805 |  | bg #121212@.1 | absolute t0 r0 b0 l0; ovf hidden |  |
| ·`i.c63` | 1440×805 |  | pad 0 0 804.5px |  |  |
| ·`img.c64` | 1440×805 |  | fit cover | absolute t0 r0 b0 l0; ovf clip | transition opacity 0.4s |
| ·`i.c65` ×2 | 1440×805 |  | bg #000000 | absolute t0 r0 b0 l0; z 1 | opacity 0 |
| `div.c66` | 1400×805 |  | pad 50px; mar 0 20px | flex; jc center; ai flow-start; relative; z 2 |  |
| ·`div.c67` | 781×455 |  | pad 200px 0 40px | relative; z 1 | transform matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1) |
| ··`h1.c68` "Meet Your New Favorite Place" | 781×73 | 56px/72.8px 700; ls 0.6px; c #ffffff; ta center; ws nowrap |  |  |  |
| ···`div.c70` "We rethought every step of the exp…" | 781×65 | 18px/32.4px 400; c #ffffff; ta center |  |  |  |
| ··`div.c72` | 157×47 |  | mar 20px 0 0 | inline-flex wrap; gap 10px |  |
| ···`a.c73.ch2_28` "Build Yours" | 157×47 | 18px/21.6px 500; ls 1px; c #000000; ta center | bg #ffffff; pad 0 30px | flex; jc center; ai center; relative | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_28:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


#### Mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="image_banner"]` · board width 390px · region 390×724px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| ··`div.c41` ×3 | 390×724 |  | bg #121212@.1 | relative; ovf hidden |  |
| ···`i.c42` ×3 | 390×724 |  | pad 0 0 724.17px |  |  |
| ···`img.c43` ×3 | 390×724 |  | fit cover | absolute t0 r0 b0 l0; ovf clip | transition opacity 0.4s |
| ···`i.c44` ×4 | 390×724 |  | bg #000000 | absolute t0 r0 b0 l0; z 1 | opacity 0 |
| ·`div.c47` | 390×540 |  | pad 200px 15px 40px | relative; z 1 | transform matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1) |
| ··`h1.c48` "Meet Your New Favorite Place" | 360×88 | 34px/44.2px 700; ls 0.6px; c #ffffff; ta center |  |  |  |
| ···`p.c50` "We rethought every step of the exp…" | 360×130 | 18px/32.4px 400; c #ffffff; ta center |  |  |  |
| ··`div.c52` | 148×47 |  | mar 20px 0 0 | inline-flex wrap; gap 10px |  |
| ···`a.c53.ch2_38` "Build Yours" | 148×47 | 18px/19.2px 500; ls 1px; c #000000; ta center; ws nowrap | bg #ffffff; pad 0 30px | flex; jc center; ai center; relative | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_38:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


---

## 9. `icon-strip`

Two different designs under this name: layout **plain** (Home `feature_icons_bar_g8dW8t`), layout **pill** (DeckKits `feature_icons_bar_2_QPfVGQ`) and the ByMaterial kit-promise band (see §21.4).

Phone marquee: `animation: fimq` (translateX 0 → −100%), linear infinite; duration as printed in the mobile table (analysis 20 §B: 20s).


#### 9a · Home plain · desktop 1440 (Main)

Source: `Main.dc.html` `[data-sec="feature_icons_bar_g8dW8t"]` · board width 1440px · region 1440×137px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c75` | 1440×137 |  | bg #f7f9fa; pad 50px 0 | ovf hidden |  |
| ·`div.c76` | 1400×37 |  | pad 0 20px; mar 0 20px |  |  |
| ··`div.c77` | 1360×37 |  |  | grid; cols repeat(4, 317.5px); rows 37px; gap 30px |  |
| ···`div.c78` ×4 | 318×37, 318×32 |  |  | flex; gap 15px; jc center; ai center |  |
| ·····`img.c80` ×4 | 32×32 |  | fit contain | ovf clip |  |
| ·····`p.c82` "The World's First and Only" ×4 | 188×17, 150×17, 196×17 (+1) | 14px/16.8px 400; ls 0.6px; c #000000; ws nowrap | mar 0 0 2px |  |  |
| ·····`p.c83` "Professional Grade Deck kit" ×2 | 188×18, 199×18 | 14px/18.2px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |


#### 9a · Home plain · mobile 390 (MMain, marquee)

Source: `MMain.dc.html` `[data-sec="feature_icons_bar_g8dW8t"]` · board width 390px · region 390×77px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c55` | 390×77 |  | bg #f7f9fa; pad 20px 0 | ovf hidden |  |
| ···`div.c58` ×2 | 1081×37 |  | pad 0 40px 0 0 | flex; gap 40px; jc space-around; ai center | transform matrix(1, 0, 0, 1, -80.1345, 0); anim fimq 20s linear infinite |
| ····`div.c59` ×8 | 235×37, 197×32, 243×32 (+1) |  |  | flex; gap 15px; jc center; ai center |  |
| ······`img.c61` ×8 | 32×32 |  | fit contain | ovf clip |  |
| ······`p.c63` "The World's First and Only" ×8 | 188×17, 150×17, 196×17 (+1) | 14px/16.8px 400; ls 0.6px; c #000000; ws nowrap | mar 0 0 2px |  |  |
| ······`p.c64` "Professional Grade Deck kit" ×4 | 188×18, 199×18 | 14px/18.2px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |


#### 9b · DeckKits pill · desktop 1440 (DeckKits)

Source: `DeckKits.dc.html` `[data-sec="feature_icons_bar_2_QPfVGQ"]` · board width 1440px · region 1440×103px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c72` | 1440×103 |  | bg #f8f8f8; pad 10px 0 | ovf hidden |  |
| ·`div.c73` | 1400×83 |  | pad 0 50px; mar 0 20px |  |  |
| ··`div.c74` | 1300×83 |  | bg #e9e9e9; pad 24px 30px | flex; gap 20px; jc space-around; ai center | radius 16px |
| ···`div.c75` ×5 | 139×35, 137×35, 162×35 (+2) |  |  | flex; gap 12px; ai center |  |
| ·····`img.c77` ×5 | 32×32 |  | fit contain | ovf clip |  |
| ·····`p.c79` "Engineered for" ×5 | 95×16, 93×16, 118×16 (+2) | 13px/16.25px 500; ls 0.6px; c #111111; ws nowrap |  |  |  |
| ·····`p.c80` "15,000+ lbs" ×5 | 95×16, 93×16, 118×16 (+2) | 13px/16.25px 400; ls 0.6px; c #111111; ws nowrap | mar 2px 0 0 |  |  |


#### 9b · DeckKits pill · mobile 390 (MDeckKits)

Source: `MDeckKits.dc.html` `[data-sec="feature_icons_bar_2_QPfVGQ"]` · board width 390px · region 390×75px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c50` | 390×75 |  | bg #f8f8f8; pad 20px 0 | ovf hidden |  |
| ·`div.c51` | 390×35 |  | pad 0 15px |  |  |
| ···`div.c53` ×2 | 956×35 |  | pad 0 40px 0 0 | flex; gap 40px; jc space-around; ai center | transform matrix(1, 0, 0, 1, -373.661, 0) |
| ····`div.c54` ×10 | 139×35, 137×35, 162×35 (+2) |  |  | flex; gap 12px; ai center |  |
| ······`img.c56` ×10 | 32×32 |  | fit contain | ovf clip |  |
| ······`p.c58` "Engineered for" ×10 | 95×16, 93×16, 118×16 (+2) | 13px/16.25px 500; ls 0.6px; c #111111 |  |  |  |
| ······`p.c59` "15,000+ lbs" ×10 | 95×16, 93×16, 118×16 (+2) | 13px/16.25px 400; ls 0.6px; c #111111 | mar 2px 0 0 |  |  |


---

## 10. `logo-bar` (`logo_bar_YaqFDM`)

Behaviour (`Main.dc.html` script, `[data-sec^="logo_bar"]`): autoplay every **3000ms**; each logo `<img>` gets `transition: all .4s ease`; inactive `opacity:.35; filter:grayscale(1); transform:none`, active `opacity:1; filter:grayscale(0); transform:scale(1.08)`. The quote swaps by starting at `opacity:0; translate:0 ±90%` and animating to `translate:0 0; opacity:1` with `transition: translate .4s cubic-bezier(.16,1,.3,1), opacity .35s ease`.


#### Desktop 1440 (Main)

Source: `Main.dc.html` `[data-sec="logo_bar_YaqFDM"]` · board width 1440px · region 1440×337px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c93` | 1400×337 |  | pad 35px 50px; mar 0 20px | ovf hidden |  |
| ·`div.c94` | 1300×267 |  | bg #ffffff; pad 20px 0 | flex column; ai center | radius 15px |
| ···`blockquote.c96` ""American ingenuity has always cha…" | 850×28 | 20px/28px 400; ls 0.6px; c #222222; ta center; italic; ws nowrap | pad 0 0 0 15px | absolute t40px r-200px b12px l650px | transition transform 0.4s, opacity 0.35s; transform matrix(1, 0, 0, 1, -425, -14) |
| ···`div.c98` | 1300×122 |  |  | flex; ai center | transition transform 0.5s; transform matrix(1, 0, 0, 1, 0, 0) |
| ····`div.c99.ch4_19` ×3 | 433×68, 433×122, 433×75 |  | pad 10px 15px | flex; jc center; ai center | pointer |
| ·····`img.c100.ch4_21` | 194×52 |  | fit contain | ovf clip | transition 0.4s; transform matrix(1.08, 0, 0, 1.08, 0, 0); filter grayscale(0); pointer |
| ·····`img.c102` ×2 | 180×102, 180×55 |  | fit contain | ovf clip | opacity 0.35; transition 0.4s; filter grayscale(1); pointer |


#### Mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="logo_bar_YaqFDM"]` · board width 390px · region 390×219px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c76` | 390×219 |  | pad 0 15px | ovf hidden |  |
| ·`div.c77` | 360×219 |  | bg #ffffff; pad 20px 10px | flex column; ai center | radius 15px |
| ···`blockquote.c79` ""American ingenuity has always cha…" | 340×71 | 17px/23.8px 400; ls 0.6px; c #222222; ta center; italic |  | absolute t40px r-170px b-31.39px l170px | transition transform 0.4s, opacity 0.35s; transform matrix(1, 0, 0, 1, -170, -35.6953) |
| ···`div.c81` | 340×99 |  |  | flex; ai center | transition transform 0.5s; transform matrix(1, 0, 0, 1, 0, 0) |
| ····`div.c82` ×3 | 170×57, 170×99, 170×62 |  | pad 10px 15px | flex; jc center; ai center | pointer |
| ·····`img.c83` | 151×40 |  | fit contain | ovf clip | transition 0.4s; transform matrix(1.08, 0, 0, 1.08, 0, 0); filter grayscale(0); pointer |
| ·····`img.c85` ×2 | 140×79, 140×42 |  | fit contain | ovf clip | opacity 0.35; transition 0.4s; filter grayscale(1); pointer |


---

## 11. `image-with-text`

Three designs in scope: **11a** Home video split `image_with_text_WPrWpk`, **11b** finance band `image_with_text_LqDRXM` (Home + all 6 PDPs), **11c** compact crosslink banner `crosslink` (material + size pages).

11a video: poster fades on play (`opacity .3s`), video `opacity .2s`.


#### 11a · desktop 1440 (Main `image_with_text_WPrWpk`)

Source: `Main.dc.html` `[data-sec="image_with_text_WPrWpk"]` · board width 1440px · region 1440×776px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c106` | 1440×776 |  | bg #f7f9fa; pad 52px 0 |  |  |
| ·`div.c107` | 1400×672 |  | pad 0 50px; mar 0 20px |  |  |
| ··`div.c108` | 1300×672 |  | bg #f2f2f2; pad 20px | relative; z 0 | radius 15px |
| ·····`div.c111` | 630×632 |  | pad 0 0 630px | relative; ovf hidden | border 1px solid #121212@.05 |
| ······`video.c112` | 628×630 |  | fit cover | absolute t0 r0 b0 l0; ovf clip | radius 8px |
| ······`i.c113` ×4 | 630×632, 630×401 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | shadow #121212@0 0px 4px 5px 0px |
| ·····`div.c116` | 630×401 |  | pad 60px 40px 70px | flex column; jc center; ai flow-start; relative; z 1; ovf hidden |  |
| ······`h2.c117` "A Deck So Easy," | 292×52 | 40px/52px 600; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ······`h2.c118` "Anyone Can Build It" | 362×52 | 40px/52px 600; ls 0.6px; c #194636; ws nowrap |  |  |  |
| ······`div.c119` | 550×50 |  | mar 30px 0 0 | flex; gap 20px |  |
| ·······`div.c120` ×2 | 265×50 |  |  | flex; gap 5px; ai center |  |
| ········`div.c121` ×2 | 50×50 |  | bg #eef4ee | flex; jc center; ai center | radius 50% |
| ·········`img.c122` ×2 | 50×50 |  | fit contain | ovf clip |  |
| ·········`p.c124` "DESIGNED TO GO TOGETHER" ×2 | 185×19, 197×19 | 12px/19.2px 500; ls 0.6px; c #194636; tt uppercase; ws nowrap | mar 0 0 3px |  |  |
| ·········`p.c125` "Every part. Every step. Simplified…" ×2 | 185×14, 197×14 | 11px/14.3px 400; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ······`div.c129` | 550×47 |  | mar 40px 0 0 | flex wrap; gap 10px; ai center |  |
| ·······`a.c130.ch5_57` "Build Your Deck" | 264×47 | 16px/19.2px 400; ls 1px; c #f3f3f3 | bg #194636; pad 0 30px | flex; jc center; ai center; relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ·······`a.c131.ch5_59` "Learn More" | 264×47 | 16px/19.2px 400; ls 1px; c #000000 | bg #eff9f5; pad 0 30px | flex; jc center; ai center; relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch5_57:hover` (×2 selectors) → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


#### 11a · mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="image_with_text_WPrWpk"]` · board width 390px · region 390×990px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c89` | 390×990 |  | bg #f7f9fa; pad 39px 0 |  |  |
| ·`div.c90` | 390×912 |  | pad 0 15px |  |  |
| ··`div.c91` | 360×912 |  | bg #f2f2f2; pad 20px 0 | relative; z 0 | radius 15px |
| ···`div.c92` | 360×872 |  |  | flex column-reverse wrap; gap 20px; ai center |  |
| ·····`div.c94` | 360×362 |  | pad 0 0 360px | relative; ovf hidden | border 1px solid #121212@.05 |
| ······`video.c95` | 358×360 |  | fit cover | absolute t0 r0 b0 l0; ovf clip | radius 15px |
| ······`i.c96` ×4 | 360×362, 360×490 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | shadow #121212@0 0px 4px 5px 0px |
| ·····`div.c99` | 360×490 |  | pad 20px 10px | flex column; jc center; ai center; relative; z 1; ovf hidden |  |
| ······`h2.c100` "A Deck So Easy," | 340×36 | 28px/36.4px 600; ls 0.6px; c #000000; ta center; ws nowrap |  |  |  |
| ······`h2.c101` "Anyone Can Build It" | 340×36 | 28px/36.4px 600; ls 0.6px; c #194636; ta center; ws nowrap |  |  |  |
| ······`div.c102` | 340×203 |  | mar 30px 0 0 | flex column; gap 15px |  |
| ·······`div.c103` ×2 | 340×94 |  |  | flex column; gap 5px; ai center |  |
| ········`div.c104` ×2 | 50×50 |  | bg #eef4ee | flex; jc center; ai center | radius 50% |
| ·········`img.c105` ×2 | 50×50 |  | fit contain | ovf clip |  |
| ·········`p.c107` "DESIGNED TO GO TOGETHER" ×2 | 215×19, 229×19 | 12px/19.2px 500; ls 0.6px; c #194636; tt uppercase; ta center; ws nowrap | mar 0 0 3px |  |  |
| ·········`p.c108` "Every part. Every step. Simplified…" ×2 | 215×17, 229×17 | 13px/16.9px 400; ls 0.6px; c #333333; ta center; ws nowrap |  |  |  |
| ······`div.c112` | 340×104 |  | mar 40px 0 0 | flex column wrap; gap 10px; jc space-between; ai center |  |
| ·······`a.c113.ch5_57` "Build Your Deck" | 167×47 | 15px/18px 400; ls 1px; c #f3f3f3; ta center | bg #194636 | flex; jc center; ai center; relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ·······`a.c114.ch5_59` "Learn More" | 167×47 | 15px/18px 400; ls 1px; c #000000; ta center | bg #eff9f5 | flex; jc center; ai center; relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch5_57:hover` (×2 selectors) → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


#### 11b · desktop 1440 (Main `image_with_text_LqDRXM`)

Source: `Main.dc.html` `[data-sec="image_with_text_LqDRXM"]` · board width 1440px · region 1440×337px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c169` | 1440×337 |  | bg #f7f9fa; pad 36px 0 |  |  |
| ·`div.c170` | 1400×265 |  | pad 0 50px; mar 0 20px |  |  |
| ··`div.c171` | 1300×265 |  | bg #ecebeb; pad 30px 40px | relative; z 0 | radius 8px |
| ·····`div.c174` | 401×87 |  |  | relative; ovf hidden | transform matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1) |
| ······`img.c175` | 401×87 |  | fit contain | ovf clip | transition opacity 0.4s |
| ······`i.c176` ×4 | 403×89, 401×87, 819×205 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | shadow #121212@0 0px 4px 5px 0px |
| ·····`div.c179` | 819×205 |  | pad 0 100px 0 0 | flex column; jc center; ai flow-start; relative; z 1; ovf hidden | transform matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1) |
| ······`h2.c180` "BUILD NOW, PAY LATER" | 278×31 | 24px/31.2px 600; ls 0.6px; c #4f453f; ws nowrap |  |  |  |
| ·······`strong.c182` "Flexible Payment Plans" | 429×50 | 40px/52px 600; ls 0.6px; c #26170c; ws nowrap |  |  |  |
| ·······`p.c184` "Get your deck now with $0 down and…" | 719×97 | 18px/32.4px 400; c #4f453f |  |  |  |
| ········`em.c185` "Financing is subject to credit app…" | 529×23 | 18px/32.4px 400; c #4f453f; italic |  |  |  |


#### 11b · mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="image_with_text_LqDRXM"]` · board width 390px · region 390×437px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c160` | 390×437 |  | bg #f7f9fa; pad 27px 0 |  |  |
| ·`div.c161` | 390×383 |  | pad 0 15px |  |  |
| ··`div.c162` | 360×383 |  | bg #ecebeb; pad 20px 10px | relative; z 0 | radius 8px |
| ···`div.c163` | 340×343 |  |  | flex column-reverse wrap; gap 20px; jc center; ai center |  |
| ·····`div.c165` | 340×74 |  |  | relative; ovf hidden | transform matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1) |
| ······`img.c166` | 340×74 |  | fit contain | ovf clip | transition opacity 0.4s |
| ······`i.c167` ×4 | 342×76, 340×74, 340×249 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | shadow #121212@0 0px 4px 5px 0px |
| ·····`div.c170` | 340×249 |  |  | flex column; jc center; ai center; relative; z 1; ovf hidden | transform matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1) |
| ······`h2.c171` "BUILD NOW, PAY LATER" | 233×26 | 20px/26px 600; ls 0.6px; c #4f453f; ws nowrap |  |  |  |
| ·······`strong.c173` "Flexible Payment Plans" | 304×35 | 28px/36.4px 600; ls 0.6px; c #26170c; ws nowrap |  |  |  |
| ·······`p.c175` "Get your deck now with $0 down and…" | 340×162 | 18px/32.4px 400; c #4f453f; ta center |  |  |  |
| ········`em.c176` "Financing is subject to credit app…" | 304×55 | 18px/32.4px 400; c #4f453f; ta center; italic |  |  |  |


**11b same-name variants**

- **ProductWood** (`ProductWood.dc.html` `image_with_text_LqDRXM`, 1440×317px): 1 style signatures not in `Main`, 1 of `Main`'s absent.
  - new: `div.c270` {"bg":"#f7f9fa","pad":"0 0 52px"}

- **ProductComposite** (`ProductComposite.dc.html` `image_with_text_LqDRXM`, 1440×317px): 1 style signatures not in `Main`, 1 of `Main`'s absent.
  - new: `div.c273` {"bg":"#f7f9fa","pad":"0 0 52px"}

- **ProductReserve** (`ProductReserve.dc.html` `image_with_text_LqDRXM`, 1440×317px): 1 style signatures not in `Main`, 1 of `Main`'s absent.
  - new: `div.c274` {"bg":"#f7f9fa","pad":"0 0 52px"}

- **ReserveComp** (`ReserveComp.dc.html` `image_with_text_LqDRXM`, 1440×317px): 1 style signatures not in `Main`, 1 of `Main`'s absent.
  - new: `div.c278` {"bg":"#f7f9fa","pad":"0 0 52px"}

- **ProductSplit** (`ProductSplit.dc.html` `image_with_text_LqDRXM`, 1440×317px): 1 style signatures not in `Main`, 1 of `Main`'s absent.
  - new: `div.c263` {"bg":"#f7f9fa","pad":"0 0 52px"}

- **SplitComp** (`SplitComp.dc.html` `image_with_text_LqDRXM`, 1440×317px): 1 style signatures not in `Main`, 1 of `Main`'s absent.
  - new: `div.c266` {"bg":"#f7f9fa","pad":"0 0 52px"}


**11b same-name variants (mobile)**

- **MProductWood** (`MProductWood.dc.html` `image_with_text_LqDRXM`, 390×422px): 1 style signatures not in `MMain`, 1 of `MMain`'s absent.
  - new: `div.c239` {"bg":"#f7f9fa","pad":"0 0 39px"}

- **MProductReserve** (`MProductReserve.dc.html` `image_with_text_LqDRXM`, 390×422px): 1 style signatures not in `MMain`, 1 of `MMain`'s absent.
  - new: `div.c215` {"bg":"#f7f9fa","pad":"0 0 39px"}

- **MReserveComp** (`MReserveComp.dc.html` `image_with_text_LqDRXM`, 390×422px): 2 style signatures not in `MMain`, 2 of `MMain`'s absent.
  - new: `div.c314` {"bg":"#f7f9fa","pad":"0 0 39px"}
  - new: `div.c324` {"bd":"3px solid #121212@.1","disp":"flex column","jc":"center","ai":"center","pos":"relative","z":"1","ovf":"hidden","tf":"matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1)"}

- **MSplitComp** (`MSplitComp.dc.html` `image_with_text_LqDRXM`, 390×422px): 2 style signatures not in `MMain`, 2 of `MMain`'s absent.
  - new: `div.c313` {"bg":"#f7f9fa","pad":"0 0 39px"}
  - new: `div.c323` {"bd":"3px solid #121212@.1","disp":"flex column","jc":"center","ai":"center","pos":"relative","z":"1","ovf":"hidden","tf":"matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1)"}


#### 11c · desktop 1440 (MaterialPage `crosslink`)

Source: `MaterialPage.dc.html` `[data-sec="crosslink"]` · board width 1440px · region 1440×303px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c162` | 1440×303 |  | bg #faf9f6; pad 40px 0 |  |  |
| ··`div.c164` | 1282×223 |  | bg #ffffff | grid; cols 295px 985px; rows 221.25px; ovf hidden | border 1px solid #e4e2dd; radius 12px |
| ···`div.c165` | 295×221 |  | bg #f5f3ee | relative; ovf hidden |  |
| ····`img.c166` | 295×221 |  | fit cover; obj-pos 50% 55% | ovf clip |  |
| ···`div.c167` | 985×221 |  | pad 20px | flex; gap 20px; ai center |  |
| ····`div.c168` | 626×102 |  |  | flex column; gap 8px |  |
| ·····`p.c169` "Prefer low maintenance?" | 626×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ·····`h2.c170` "A-DIY composite deck kits come in …" | 626×29 | 24px/28.8px 500; ls 0.3px; c #20221d; ws nowrap |  |  |  |
| ·····`p.c171` "From $5,700 · Amazon Gray or Fores…" | 626×42 | 15px/21px 400; ls 0.6px; c #4f453f |  |  |  |
| ····`a.c172.ch3_25` "Shop composite deck kits" | 299×48 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ws nowrap | bg #194636; pad 14px 20px | flex; gap 10px; jc center; ai center | border 1px solid #194636; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |
| ·····`svg.c173` | 18×18 | stroke #ffffff; fill none; sw 2px |  | ovf hidden | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch3_25:hover` → `background: #123426; border-color: #123426; color: #ffffff;`


#### 11c · mobile 390 (MMaterialPage)

Source: `MMaterialPage.dc.html` `[data-sec="crosslink"]` · board width 390px · region 390×513px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c157` | 390×513 |  | bg #faf9f6; pad 40px 0 |  |  |
| ··`div.c159` | 342×433 |  | bg #ffffff | grid; cols 340px; rows 148.75px 282.688px; ovf hidden | border 1px solid #e4e2dd; radius 12px |
| ···`div.c160` | 340×149 |  | bg #f5f3ee | relative; ovf hidden |  |
| ····`img.c161` | 340×149 |  | fit cover; obj-pos 50% 55% | ovf clip |  |
| ···`div.c162` | 340×283 |  | pad 20px | flex column; gap 20px; ai flow-start |  |
| ····`div.c163` | 300×173 |  |  | flex column; gap 8px |  |
| ·····`p.c164` "Prefer low maintenance?" | 300×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ·····`h2.c165` "A-DIY composite deck kits come in …" | 300×58 | 24px/32.4px 500; ls 0.3px; c #20221d |  |  |  |
| ·····`p.c166` "From $5,700 · Amazon Gray or Fores…" | 300×84 | 15px/21px 400; ls 0.6px; c #4f453f |  |  |  |
| ····`a.c167.ch3_25` "Shop composite deck kits" | 300×50 | 15px/19.5px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #194636; pad 14px 20px | flex; gap 10px; jc center; ai center | border 1px solid #194636; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |
| ·····`svg.c168` | 18×18 | stroke #ffffff; fill none; sw 2px |  | ovf hidden | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch3_25:hover` → `background: #123426; border-color: #123426; color: #ffffff;`


**11c same-name variants**

- **SizeComp** (`SizeComp.dc.html` `crosslink`, 1440×303px): 1 style signatures not in `MaterialPage`, 1 of `MaterialPage`'s absent.
  - new: `h2.c103` "The same 12x12 deck is also av" {"font":"24px/28.8px 500","ls":"0.3px","color":"#20221d"}

- Computed styles **identical** to `MaterialPage` (copy/counts only differ) on: `MaterialComp.dc.html`, `SizePage.dc.html`.


---

## 12. `product-cards`

**12a** card_style feature (Home `comparison_cards_i9fVnQ`), **12b** card_style detailed (DeckKits `deck_comparison_rfM8Xr`), **12c** overlay split cards (ByMaterial section 1).

Card buttons use the primary glow hover (rules listed under each table).


#### 12a · desktop 1440 (Main)

Source: `Main.dc.html` `[data-sec="comparison_cards_i9fVnQ"]` · board width 1440px · region 1440×954px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c134` | 1440×954 |  | bg #f7f9fa; pad 36px 0 |  |  |
| ·`div.c135` | 1400×882 |  | pad 0 50px; mar 0 20px |  |  |
| ···`h2.c137` "A real deck, engineered to come to…" | 775×52 | 40px/52px 600; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ···`a.c138` "In-Depth Deck Comparison →" | 202×25 | 14px/25.2px 400; ls 0.6px; c #194636; td underline auto #194636; ws nowrap |  |  |  |
| ···`div.c140` | 1300×805 |  |  | flex wrap; gap 20px; jc center |  |
| ····`div.c141` | 640×805 |  | bg #ffffff | flex column; jc space-between; relative; ovf hidden | radius 16px |
| ·····`div.c142` ×2 | 640×345 |  | pad 30px 20px 0 | flex column; ai center |  |
| ······`span.c143` "maintenance" | 106×26 | 10px/18px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #1b4d3e; pad 4px 12px; mar 0 0 15px |  | radius 4px; opacity 0 |
| ······`h3.c144` "Wood Deck Kit" ×2 | 178×34, 238×34 | 26px/33.8px 400; ls 0.6px; c #121212; ta center; ws nowrap | mar 0 0 10px |  |  |
| ······`div.c145` ×2 | 128×29, 131×29 |  | mar 0 0 12px | flex; gap 8px; ai center |  |
| ·······`span.c146` "From" ×2 | 40×29 | 16px/28.8px 400; ls 0.6px; c #666666; ta center; ws nowrap |  |  |  |
| ·······`span.c147` "$3,699.00" ×2 | 80×29, 83×29 | 16px/28.8px 700; ls 0.6px; c #111111; ta center; ws nowrap |  |  |  |
| ······`p.c148` "Grade 1 Southern Yellow Pine. Pres…" ×2 | 533×25, 267×25 | 18px/25.2px 400; ls 0.6px; c #555555; ta center; ws nowrap | mar 0 0 20px |  |  |
| ······`a.c149.ch6_36` "Shop Now →" ×2 | 136×45 | 14px/25.2px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #1b4d3e; pad 10px 25px; mar 0 0 25px | flex; gap 5px; ai center | radius 6px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ······`div.c150` ×2 | 480×74 |  |  | grid; cols repeat(4, 112.5px); rows 74px; gap 10px |  |
| ·········`img.c153` ×8 | 40×40 |  | mar 0 0 15px; max-w 40px; fit scale-down | ovf clip |  |
| ········`span.c154` "Built To Resist The Elements" ×4 | 113×24 | 10px/12px 400; ls 0.6px; c #333333; tt capitalize; ta center |  |  |  |
| ········`span.c155` "Naturally Beautiful" ×4 | 94×12, 90×12, 68×12 (+1) | 10px/12px 400; ls 0.6px; c #333333; tt capitalize; ta center; ws nowrap |  |  |  |
| ······`a.c157` ×2 | 640×23 |  |  |  |  |
| ·······`img.c158` ×2 | 640×640 |  | max-w 640px; fit cover | ovf clip | radius 0 0 16px 16px; pointer |
| ····`div.c159` | 640×805 |  | bg #ebeceb | flex column; jc space-between; relative; ovf hidden | radius 16px |
| ······`span.c160` "LOW MAINTENANCE" | 134×26 | 10px/18px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #1b4d3e; pad 4px 12px; mar 0 0 15px |  | radius 4px |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch6_36:hover` (×2 selectors) → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


#### 12a · mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="comparison_cards_i9fVnQ"]` · board width 390px · region 390×835px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c117` | 390×835 |  | bg #f7f9fa; pad 27px 0 |  |  |
| ·`div.c118` | 390×781 |  | pad 0 15px |  |  |
| ··`div.c119` | 360×127 |  | mar 0 0 25px | flex column; gap 10px; jc space-between; ai flow-start |  |
| ···`h2.c120` "A real deck, engineered to come to…" | 360×73 | 28px/36.4px 600; ls 0.6px; c #121212 |  |  |  |
| ···`a.c121` "In-Depth Deck Comparison →" | 202×44 | 14px/25.2px 400; ls 0.6px; c #194636; ta center; td underline auto #194636 |  | flex; jc center; ai center |  |
| ··`div.c122` | 390×596 |  | pad 0 15px; mar 0 -15px | ovf auto hidden |  |
| ···`div.c123` | 360×596 |  |  | flex; gap 15px; jc flow-start |  |
| ····`div.c124` | 338×596 |  | bg #ffffff | flex column; jc space-between; relative; ovf hidden | radius 16px |
| ·····`div.c125` ×2 | 338×353 |  | pad 20px 5px 0 | flex column; ai center |  |
| ······`span.c126` "maintenance" | 106×26 | 10px/18px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #1b4d3e; pad 4px 12px; mar 0 0 15px |  | radius 4px; opacity 0 |
| ······`h3.c127` "Wood Deck Kit" ×2 | 178×34, 238×34 | 26px/33.8px 400; ls 0.6px; c #121212; ta center; ws nowrap | mar 0 0 10px |  |  |
| ······`div.c128` ×2 | 128×29, 131×29 |  | mar 0 0 12px | flex; gap 8px; ai center |  |
| ·······`span.c129` "From" ×2 | 40×32 | 18px/32.4px 400; ls 0.6px; c #666666; ta center; ws nowrap |  |  |  |
| ·······`span.c130` "$3,699.00" ×2 | 80×32, 83×32 | 18px/32.4px 700; ls 0.6px; c #111111; ta center; ws nowrap |  |  |  |
| ······`p.c131` "Grade 1 Southern Yellow Pine. Pres…" | 328×36 | 13px/18.2px 400; ls 0.6px; c #555555; ta center | mar 0 0 20px |  |  |
| ······`a.c132.ch6_36` "Shop Now →" ×2 | 136×44 | 14px/25.2px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #1b4d3e; pad 5px 25px; mar 0 0 25px | flex; gap 5px; jc center; ai center | radius 6px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ······`div.c133` | 328×82 |  |  | grid; cols repeat(4, 74.59px); rows 82.375px; gap 10px |  |
| ·········`img.c136` ×4 | 40×40 |  | mar 0 0 15px; max-w 40px; fit scale-down | ovf clip |  |
| ········`span.c137` "Built To Resist The Elements" ×7 | 75×22, 75×32 | 9px/10.8px 400; ls 0.6px; c #333333; tt capitalize; ta center |  |  |  |
| ······`a.c141` ×2 | 338×23 |  |  |  |  |
| ·······`img.c142` ×2 | 338×338 |  | max-w 338.39px; fit cover | ovf clip | radius 0 0 16px 16px; pointer |
| ····`div.c143` | 338×596 |  | bg #ebeceb | flex column; jc space-between; relative; ovf hidden | radius 16px |
| ······`span.c144` "LOW MAINTENANCE" | 134×26 | 10px/18px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #1b4d3e; pad 4px 12px; mar 0 0 15px |  | radius 4px |
| ······`p.c148` "Engineered For Lasting Beauty." | 198×18 | 13px/18.2px 400; ls 0.6px; c #555555; ta center; ws nowrap | mar 0 0 20px |  |  |
| ······`div.c149` | 328×72 |  | mar 28.98px 0 0 | grid; cols repeat(4, 74.59px); rows 71.5938px; gap 10px |  |
| ········`span.c151` "Sustainability" | 62×11 | 9px/10.8px 400; ls 0.6px; c #333333; tt capitalize; ta center; ws nowrap |  |  |  |
| ····`i.c154` | 15×596 |  | pad 0 15px 0 0 |  |  |
| ···`div.c156` | 360×8 |  | bg #e0e0e0 | flex; ai center; relative | radius 9999px; pointer |
| ····`button.c157` | 190×8 | 13.33px/normal 400; c #000000; ta center | bg #1b4d3e | absolute t0 r169.61px b0 l0 | radius 9999px; transition background-color 0.2s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch6_36:hover` (×2 selectors) → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


#### 12b · desktop 1440 (DeckKits)

Source: `DeckKits.dc.html` `[data-sec="deck_comparison_rfM8Xr"]` · board width 1440px · region 1440×1709px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c98` | 1440×1709 |  | bg #f7f9fa; pad 36px 0 |  |  |
| ·`div.c99` | 1400×1637 |  | pad 0 50px; mar 0 20px |  |  |
| ···`div.c101` | 1300×1637 |  |  | grid; cols repeat(2, 637.5px); rows 1637.02px; gap 25px |  |
| ····`div.c102` | 638×1637 |  | bg #ffffff | flex column; ovf hidden | radius 16px; shadow #000000@.03 0px 4px 12px 0px |
| ·····`div.c103` ×2 | 638×1637, 638×1570 |  | pad 30px 0 | flex column; ai center |  |
| ······`div.c104` | 112×32 |  | mar 0 0 12px |  | opacity 0 |
| ·······`span.c105` "Best Selling" | 112×31 | 12px/21.6px 400; ls 0.5px; c #000000; tt uppercase; ta center; ws nowrap | bg #eeeeeb; pad 8px 14px |  | radius 4px |
| ······`h3.c106` "Wood Deck Kit" ×2 | 152×29, 203×29 | 22px/28.6px 400; ls 0.6px; c #000000; ta center; ws nowrap | mar 0 0 10px |  |  |
| ······`div.c107` ×2 | 126×29, 129×29 |  | mar 0 0 12px | flex; gap 8px; ai center |  |
| ·······`span.c108` "From" ×2 | 40×29 | 16px/28.8px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  |  |
| ·······`span.c109` "$3,699.00" ×2 | 78×29, 80×29 | 16px/28.8px 400; ls 0.6px; c #111111; ta center; ws nowrap |  |  |  |
| ······`p.c110` "Grade 1 Southern Yellow Pine. Pres…" ×2 | 368×17, 184×17 | 12px/16.8px 400; ls 0.6px; c #555555; ta center; ws nowrap | mar 0 0 20px |  |  |
| ······`a.c111.ch4_31` "SHOP NOW →" ×2 | 255×47 | 13px/23.4px 400; ls 1px; c #ffffff; ta center; ws nowrap | bg #1b3d2f; pad 12px 30px | flex; gap 5px; jc center; ai center | radius 6px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ·······`a.c113` ×2 | 638×458 |  |  |  |  |
| ········`img.c114` ×2 | 638×458 |  | fit cover | ovf clip | pointer |
| ······`div.c115` ×2 | 638×876, 638×809 |  | pad 0 50px | flex column; gap 25px |  |
| ·······`div.c116` ×12 | 538×129, 538×107 |  |  | flex column; gap 5px; ai center |  |
| ········`img.c117` ×12 | 40×40 |  | mar 0 0 8px; fit contain | ovf clip |  |
| ········`h4.c118` "Real wood beauty" ×12 | 148×22, 303×22, 146×22 (+8) | 17px/22.1px 700; ls 0.6px; c #000000; ta center; ws nowrap | mar 0 0 4px |  |  |
| ········`p.c119` "Authentic Southern Yellow Pine wit…" ×7 | 538×45 | 16px/22.4px 400; ls 0.6px; c #000000; ta center |  |  |  |
| ········`p.c124` "A more budget-friendly way to get …" ×5 | 532×22, 308×22, 452×22 (+2) | 16px/22.4px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  |  |
| ····`div.c127` | 638×1637 |  | bg #ebeceb | flex column; ovf hidden | radius 16px; shadow #000000@.03 0px 4px 12px 0px |
| ·······`span.c130` "LOW MAINTENANCE" | 150×31 | 12px/21.6px 400; ls 0.5px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #1b3d2f; pad 8px 14px |  | radius 4px |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch4_108:hover` (×2 selectors) → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


#### 12b · mobile 390 (MDeckKits)

Source: `MDeckKits.dc.html` `[data-sec="deck_comparison_rfM8Xr"]` · board width 390px · region 390×1519px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c77` | 390×1519 |  | bg #f7f9fa; pad 27px 0 |  |  |
| ·`div.c78` | 390×1465 |  | pad 0 15px |  |  |
| ··`div.c79` | 360×1432 |  | pad 0 15px; mar 0 -15px | ovf auto hidden |  |
| ···`div.c80` | 330×1432 |  | pad 0 0 5px | flex; gap 15px |  |
| ····`div.c81` | 310×1427 |  | bg #ffffff | flex column; ovf hidden | radius 16px; shadow #000000@.03 0px 4px 12px 0px |
| ·····`div.c82` ×2 | 310×1427, 310×1398 |  | pad 30px 0 | flex column; ai center |  |
| ······`div.c83` | 112×32 |  | mar 0 0 12px |  | opacity 0 |
| ·······`span.c84` "Best Selling" | 112×31 | 12px/21.6px 400; ls 0.5px; c #000000; tt uppercase; ta center; ws nowrap | bg #eeeeeb; pad 8px 14px |  | radius 4px |
| ······`h3.c85` "Wood Deck Kit" ×2 | 152×29, 203×29 | 22px/28.6px 400; ls 0.6px; c #000000; ta center; ws nowrap | mar 0 0 10px |  |  |
| ······`div.c86` ×2 | 126×32, 129×32 |  | mar 0 0 12px | flex; gap 8px; ai center |  |
| ·······`span.c87` "From" ×2 | 40×32 | 18px/32.4px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  |  |
| ·······`span.c88` "$3,699.00" ×2 | 78×32, 80×32 | 18px/32.4px 400; ls 0.6px; c #111111; ta center; ws nowrap |  |  |  |
| ······`p.c89` "Grade 1 Southern Yellow Pine. Pres…" | 279×34 | 12px/16.8px 400; ls 0.6px; c #555555; ta center | mar 0 0 20px |  |  |
| ······`a.c90.ch4_31` "SHOP NOW →" ×2 | 155×47 | 13px/23.4px 400; ls 1px; c #ffffff; ta center; ws nowrap | bg #1b3d2f; pad 12px 30px | flex; gap 5px; jc center; ai center | radius 6px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ·······`a.c92` ×2 | 310×223 |  |  |  |  |
| ········`img.c93` ×2 | 310×223 |  | fit cover | ovf clip | pointer |
| ······`div.c94` ×2 | 310×888, 310×869 |  | pad 0 10px | flex column; gap 25px |  |
| ·······`div.c95` ×12 | 290×140, 290×121, 290×101 |  |  | flex column; gap 5px; ai center |  |
| ········`img.c96` ×12 | 40×40 |  | mar 0 0 8px; fit contain | ovf clip |  |
| ········`h4.c97` "Real wood beauty" ×12 | 132×20, 269×20, 130×20 (+8) | 15px/19.5px 700; ls 0.6px; c #000000; ta center; ws nowrap | mar 0 0 4px |  |  |
| ········`p.c98` "Authentic Southern Yellow Pine wit…" ×11 | 290×59, 290×39 | 14px/19.6px 400; ls 0.6px; c #000000; ta center |  |  |  |
| ····`div.c106` | 310×1427 |  | bg #ebeceb | flex column; ovf hidden | radius 16px; shadow #000000@.03 0px 4px 12px 0px |
| ·······`span.c109` "LOW MAINTENANCE" | 150×31 | 12px/21.6px 400; ls 0.5px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #1b3d2f; pad 8px 14px |  | radius 4px |
| ······`p.c113` "Engineered For Lasting Beauty." | 184×17 | 12px/16.8px 400; ls 0.6px; c #555555; ta center; ws nowrap | mar 0 0 20px |  |  |
| ········`p.c118` "No sanding, staining, or sealing r…" | 272×20 | 14px/19.6px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  |  |
| ···`div.c123` | 360×8 |  | bg #e0e0e0 | flex; ai center; relative | radius 9999px; pointer |
| ····`button.c124` | 200×8 | 13.33px/normal 400; c #000000; ta center | bg #1b3d2f | absolute t0 r160.33px b0 l0 | radius 9999px; transition background-color 0.2s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch4_108:hover` (×2 selectors) → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


#### 12c · desktop 1440 (ByMaterial section 1 — includes page H1 header)

Source: `ByMaterial.dc.html` `[data-sec="main"]` › section 1 Deck Kits by Material · board width 1440px · region 1440×2532px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1440×2532 |  | bg #faf9f6; pad 56px 0 96px |  |  |
| ··`header.c62` | 760×188 |  | mar 0 261px 40px | flex column; gap 14px; ai center |  |
| ···`p.c63` "Shop by material" | 143×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ta center; ws nowrap |  |  |  |
| ···`h1.c64` "Deck Kits by Material" | 512×56 | 52px/56.16px 600; ls 0.6px; c #20221d; ta center; ws nowrap |  |  |  |
| ····`p.c66` "Choose the deck board that suits y…" | 760×86 | 18px/28.8px 400; ls 0.6px; c #4f453f; ta center |  |  |  |
| ··`div.c67` | 1282×520 |  |  | grid; cols repeat(2, 633px); rows 520px; gap 16px |  |
| ···`a.c68.ch2_22` ×2 | 633×520 |  |  | flex; ai flow-end; relative; ovf hidden | radius 20px |
| ····`img.c69.ch2_24` ×2 | 633×520 |  | fit cover | absolute t0 r0 b0 l0; z -2; ovf clip | transition transform 0.6s; pointer |
| ····`span.c70` | 633×520 |  | bg-img linear-gradient(rgba(18, 52, 38, 0) 35%, rgba(18, 52, 38, 0.86)) | absolute t0 r0 b0 l0; z -1 | pointer |
| ····`span.c71` ×2 | 633×293, 419×254 |  | pad 36px | flex column; gap 8px; ai flow-start | pointer |
| ·····`span.c72` "Real timber" ×2 | 113×34, 111×34 | 12px/21.6px 600; ls 1.2px; c #ffffff; tt uppercase; ws nowrap | bg #ffffff@.18; pad 6px 12px |  | radius 999px; backdrop blur(6px); pointer |
| ·····`span.c73` "Pressure-Treated Wood Deck Kits" | 561×79 | 36px/39.6px 600; ls 0.6px; c #ffffff |  |  | pointer |
| ·····`span.c74` "From $3,699 · 15 sizes" ×2 | 171×31, 167×31 | 17px/30.6px 400; ls 0.6px; c #ffffff; ws nowrap |  |  | opacity 0.92; pointer |
| ·····`span.c75` "Shop pressure-treated kits" ×2 | 266×44, 216×44 | 15px/15px 600; ls 0.6px; c #20221d; ws nowrap | bg #ffffff; pad 14px 22px; mar 10px 0 0 | flex; gap 10px; ai center | radius 999px; pointer |
| ······`svg.c76` ×2 | 16×16 | stroke #20221d; fill none; sw 2px |  | ovf hidden | transition transform 0.2s; pointer |
| ····`span.c77` | 633×520 |  | bg-img linear-gradient(rgba(32, 34, 29, 0) 35%, rgba(32, 34, 29, 0.86)) | absolute t0 r0 b0 l0; z -1 | pointer |
| ·····`span.c80` "Composite Deck Kits" | 347×40 | 36px/39.6px 600; ls 0.6px; c #ffffff; ws nowrap |  |  | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_215:hover` (×2 selectors) → `background: #123426; border-color: #123426; color: #ffffff;`
- `.q .ch2_22:hover .ch2_24` (×2 selectors) → `transform: scale(1.04);`


#### 12c · mobile 390 (MByMaterial)

Source: `MByMaterial.dc.html` `[data-sec="main"]` › section 1 Deck Kits by Material · board width 390px · region 390×4385px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` | 390×4385 |  | bg #faf9f6; pad 40px 0 64px |  |  |
| ··`header.c40` | 342×317 |  | mar 0 0 40px | flex column; gap 14px; ai center |  |
| ···`p.c41` "Shop by material" | 143×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ta center; ws nowrap |  |  |  |
| ···`h1.c42` "Deck Kits by Material" | 342×78 | 36px/38.88px 600; ls 0.6px; c #20221d; ta center |  |  |  |
| ····`p.c44` "Choose the deck board that suits y…" | 342×194 | 18px/32.4px 400; ls 0.6px; c #4f453f; ta center |  |  |  |
| ··`div.c45` | 342×736 |  |  | grid; cols 342px; rows 360px 360px; gap 16px |  |
| ···`a.c46.ch2_22` ×2 | 342×360 |  |  | flex; ai flow-end; relative; ovf hidden | radius 16px |
| ····`img.c47.ch2_24` ×2 | 342×360 |  | fit cover | absolute t0 r0 b0 l0; z -2; ovf clip | transition transform 0.6s; pointer |
| ····`span.c48` | 342×360 |  | bg-img linear-gradient(rgba(18, 52, 38, 0) 35%, rgba(18, 52, 38, 0.86)) | absolute t0 r0 b0 l0; z -1 | pointer |
| ····`span.c49` ×2 | 342×252, 321×221 |  | pad 24px | flex column; gap 8px; ai flow-start | pointer |
| ·····`span.c50` "Real timber" ×2 | 113×34, 111×34 | 12px/21.6px 600; ls 1.2px; c #ffffff; tt uppercase; ws nowrap | bg #ffffff@.18; pad 6px 12px |  | radius 999px; backdrop blur(6px); pointer |
| ·····`span.c51` "Pressure-Treated Wood Deck Kits" | 294×62 | 28px/30.8px 600; ls 0.6px; c #ffffff |  |  | pointer |
| ·····`span.c52` "From $3,699 · 15 sizes" ×2 | 171×31, 167×31 | 17px/30.6px 400; ls 0.6px; c #ffffff; ws nowrap |  |  | opacity 0.92; pointer |
| ·····`span.c53` "Shop pressure-treated kits" ×2 | 266×44, 216×44 | 15px/15px 600; ls 0.6px; c #20221d; ws nowrap | bg #ffffff; pad 14px 22px; mar 10px 0 0 | flex; gap 10px; ai center | radius 999px; pointer |
| ······`svg.c54` ×2 | 16×16 | stroke #20221d; fill none; sw 2px |  | ovf hidden | transition transform 0.2s; pointer |
| ····`span.c55` | 342×360 |  | bg-img linear-gradient(rgba(32, 34, 29, 0) 35%, rgba(32, 34, 29, 0.86)) | absolute t0 r0 b0 l0; z -1 | pointer |
| ·····`span.c58` "Composite Deck Kits" | 273×31 | 28px/30.8px 600; ls 0.6px; c #ffffff; ws nowrap |  |  | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_203:hover` (×2 selectors) → `background: #123426; border-color: #123426; color: #ffffff;`
- `.q .ch2_22:hover .ch2_24` (×2 selectors) → `transform: scale(1.04);`


---

## 13. `video-carousel`

**13a** `video_carousel_Fe9ewP` (Home + PDPs), **13b** `video_carousel` (material + size pages).

Behaviour: track slides with `transition: transform .5s ease-in-out`; swipe = pointer delta >40px; video cards: poster and play button fade `opacity .3s` on play, controls (`.k-pb-control-btn`) and progress bar per the table.


#### 13a · desktop 1440 (Main)

Source: `Main.dc.html` `[data-sec="video_carousel_Fe9ewP"]` · board width 1440px · region 1440×776px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c189` | 1440×776 |  | bg #ffffff; pad 56px 0 | relative |  |
| ·`div.c190` | 1400×664 |  | pad 0 50px; mar 0 20px |  |  |
| ····`h2.c193` pb-video-carousel__heading "Every Deck Has a Story" | 1057×46 | 40px/46px 600; ls 0.6px; c #1c1b18; ws nowrap |  |  |  |
| ····`p.c194` pb-video-carousel__description "From the first piece coming togeth…" | 1057×32 | 18px/32.4px 400; ls 0.6px; c #666666; ws nowrap | mar 8px 0 18px |  |  |
| ···`div.c195` pb-video-carousel__nav-btns | 92×42 |  |  | flex; gap 8px; ai center |  |
| ····`button.c196.ch8_20` pb-video-carousel__nav-btn ×2 | 42×42 | 13.33px/normal 400; c #1c1b18; ta center |  | flex; jc center; ai center | border 1px solid #000000@.15; radius 50%; transition 0.2s |
| ·····`svg.c197` ×2 | 16×16 | stroke none; fill #1c1b18; sw 1px |  | ovf hidden | pointer |
| ···`div.c199` pb-video-carousel__track | 1300×540 |  |  | flex; gap 20px |  |
| ····`div.c200` pb-video-card ×16 | 310×540 |  | bg #000000 | relative; ovf hidden | radius 12px |
| ·····`video.c201` pb-video-card__video ×16 | 310×540 |  | fit cover | ovf clip | opacity 0; transition opacity 0.2s |
| ·····`img.c202` pb-video-card__poster ×16 | 310×540 |  | fit cover | absolute t0 r0 b0 l0; z 1; ovf clip | pointer |
| ·····`div.c203` pb-video-controls ×16 | 278×38 |  |  | flex; gap 10px; ai center; absolute t486px r16px b16px l16px; z 2 |  |
| ······`button.c204` pb-control-btn ×32 | 38×38 | 13.33px/normal 400; c #000000; ta center | bg #ffffff | flex; jc center; ai center | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition transform 0.15s |
| ·······`svg.c205` ×32 | 16×16 | stroke none; fill #222222; sw 1px |  | ovf hidden | pointer |
| ······`div.c206` pb-progress-wrapper ×16 | 182×18 |  | bg #ffffff; pad 0 8px | flex; ai center; relative | radius 999px; backdrop blur(2px); pointer |
| ·······`div.c207` pb-progress-track ×16 | 166×3 |  | bg #1b4d3e@.42 | relative | radius 2px; pointer |
| ········`div.c209` pb-progress-thumb ×16 | 8×8 |  | bg #1b4d3e | absolute t1.5px r158px b-6.5px l0 | radius 50%; transition transform 0.1s; transform matrix(1, 0, 0, 1, -4, -4); pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch8_24:hover` (×2 selectors) → `background: #1b4d3e; color: #ffffff; border-color: #3e261a;`


#### 13a · mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="video_carousel_Fe9ewP"]` · board width 390px · region 390×820px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c180` | 390×820 |  | bg #ffffff; pad 42px 0 60px | relative |  |
| ·`div.c181` | 390×698 |  | pad 0 15px; mar 0 0 20px |  |  |
| ····`h2.c184` pb-video-carousel__heading "Every Deck Has a Story" | 360×32 | 28px/32.2px 600; ls 0.6px; c #1c1b18; ws nowrap |  |  |  |
| ····`p.c185` pb-video-carousel__description "From the first piece coming togeth…" | 360×130 | 18px/32.4px 400; ls 0.6px; c #666666 | mar 8px 0 18px |  |  |
| ···`div.c186` pb-video-carousel__nav-btns | 96×44 |  |  | flex; gap 8px; ai center; absolute t765.75px r138px b10.08px l156px |  |
| ····`button.c187.ch8_20` pb-video-carousel__nav-btn ×2 | 44×44 | 13.33px/normal 400; c #1c1b18; ta center |  | flex; jc center; ai center | border 1px solid #000000@.15; radius 50%; transition 0.2s |
| ·····`svg.c188` ×2 | 16×16 | stroke none; fill #1c1b18; sw 1px |  | ovf hidden | pointer |
| ···`div.c190` pb-video-carousel__track | 360×490 |  |  | flex; gap 20px |  |
| ····`div.c191` pb-video-card ×16 | 270×490 |  | bg #000000 | relative; ovf hidden | radius 12px |
| ·····`video.c192` pb-video-card__video ×16 | 270×490 |  | fit cover | ovf clip | opacity 0; transition opacity 0.2s |
| ·····`img.c193` pb-video-card__poster ×16 | 270×490 |  | fit cover | absolute t0 r0 b0 l0; z 1; ovf clip | pointer |
| ·····`div.c194` pb-video-controls ×16 | 238×44 |  |  | flex; gap 10px; ai center; absolute t430px r16px b16px l16px; z 2 |  |
| ······`button.c195` pb-control-btn ×32 | 44×44 | 13.33px/normal 400; c #000000; ta center | bg #ffffff | flex; jc center; ai center | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition transform 0.15s |
| ·······`svg.c196` ×32 | 16×16 | stroke none; fill #222222; sw 1px |  | ovf hidden | pointer |
| ······`div.c197` pb-progress-wrapper ×16 | 130×18 |  | bg #ffffff; pad 0 8px | flex; ai center; relative | radius 999px; backdrop blur(2px); pointer |
| ·······`div.c198` pb-progress-track ×16 | 114×3 |  | bg #1b4d3e@.42 | relative | radius 2px; pointer |
| ········`div.c200` pb-progress-thumb ×16 | 8×8 |  | bg #1b4d3e | absolute t1.5px r106px b-6.5px l0 | radius 50%; transition transform 0.1s; transform matrix(1, 0, 0, 1, -4, -4); pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch8_24:hover` (×2 selectors) → `background: #1b4d3e; color: #ffffff; border-color: #3e261a;`


**13a same-name variants**

- **ProductWood** (`ProductWood.dc.html` `video_carousel_Fe9ewP`, 1440×776px): 3 style signatures not in `Main`, 0 of `Main`'s absent.
  - new: `div.c373` {"bg":"#000000","rad":"12px","pos":"relative","ovf":"hidden","cur":"pointer"}
  - new: `video.c374` {"fit":"cover","ovf":"clip","cur":"pointer"}
  - new: `div.c375` {"disp":"flex","ai":"center","gap":"10px","pos":"absolute","z":"2","cur":"pointer"}

- **ProductReserve** (`ProductReserve.dc.html` `video_carousel_Fe9ewP`, 1440×776px): 3 style signatures not in `Main`, 0 of `Main`'s absent.
  - new: `div.c377` {"bg":"#000000","rad":"12px","pos":"relative","ovf":"hidden","cur":"pointer"}
  - new: `video.c378` {"fit":"cover","ovf":"clip","cur":"pointer"}
  - new: `div.c379` {"disp":"flex","ai":"center","gap":"10px","pos":"absolute","z":"2","cur":"pointer"}

- **ProductSplit** (`ProductSplit.dc.html` `video_carousel_Fe9ewP`, 1440×776px): 3 style signatures not in `Main`, 0 of `Main`'s absent.
  - new: `div.c366` {"bg":"#000000","rad":"12px","pos":"relative","ovf":"hidden","cur":"pointer"}
  - new: `video.c367` {"fit":"cover","ovf":"clip","cur":"pointer"}
  - new: `div.c368` {"disp":"flex","ai":"center","gap":"10px","pos":"absolute","z":"2","cur":"pointer"}

- **SplitComp** (`SplitComp.dc.html` `video_carousel_Fe9ewP`, 1440×776px): 3 style signatures not in `Main`, 0 of `Main`'s absent.
  - new: `div.c369` {"bg":"#000000","rad":"12px","pos":"relative","ovf":"hidden","cur":"pointer"}
  - new: `video.c370` {"fit":"cover","ovf":"clip","cur":"pointer"}
  - new: `div.c371` {"disp":"flex","ai":"center","gap":"10px","pos":"absolute","z":"2","cur":"pointer"}


**13a same-name variants (mobile)**

- **MProductWood** (`MProductWood.dc.html` `video_carousel_Fe9ewP`, 390×820px): 3 style signatures not in `MMain`, 0 of `MMain`'s absent.
  - new: `div.c340` {"bg":"#000000","rad":"12px","pos":"relative","ovf":"hidden","cur":"pointer"}
  - new: `video.c341` {"fit":"cover","ovf":"clip","cur":"pointer"}
  - new: `div.c342` {"disp":"flex","ai":"center","gap":"10px","pos":"absolute","z":"2","cur":"pointer"}

- **MReserveComp** (`MReserveComp.dc.html` `video_carousel_Fe9ewP`, 390×820px): 5 style signatures not in `MMain`, 0 of `MMain`'s absent.
  - new: `div.c421` {"bg":"#000000","rad":"12px","pos":"relative","ovf":"hidden","cur":"pointer"}
  - new: `video.c422` {"fit":"cover","ovf":"clip","cur":"pointer"}
  - new: `p.c424` "Built solo in about six hours," {"font":"18px/32.4px 400","ls":"0.6px","color":"#121212@.75","mar":"18px 0","cur":"pointer"}
  - new: `div.c426` {"disp":"flex","ai":"center","gap":"10px","pos":"absolute","z":"2","cur":"pointer"}
  - new: `p.c424` "Built solo in about six hours," {"font":"18px/32.4px 400","ls":"0.6px","color":"#121212@.75","mar":"18px 0"}

- **MSplitComp** (`MSplitComp.dc.html` `video_carousel_Fe9ewP`, 390×820px): 5 style signatures not in `MMain`, 0 of `MMain`'s absent.
  - new: `div.c420` {"bg":"#000000","rad":"12px","pos":"relative","ovf":"hidden","cur":"pointer"}
  - new: `video.c421` {"fit":"cover","ovf":"clip","cur":"pointer"}
  - new: `p.c423` "Built solo in about six hours," {"font":"18px/32.4px 400","ls":"0.6px","color":"#121212@.75","mar":"18px 0","cur":"pointer"}
  - new: `div.c425` {"disp":"flex","ai":"center","gap":"10px","pos":"absolute","z":"2","cur":"pointer"}
  - new: `p.c423` "Built solo in about six hours," {"font":"18px/32.4px 400","ls":"0.6px","color":"#121212@.75","mar":"18px 0"}


#### 13b · desktop 1440 (MaterialPage)

Source: `MaterialPage.dc.html` `[data-sec="video_carousel"]` · board width 1440px · region 1440×753px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c275` | 1440×753 |  | bg #ffffff; pad 0 0 56px | relative |  |
| ·`div.c276` | 1400×697 |  | pad 0 50px; mar 0 20px |  |  |
| ····`h2.c279` pb-video-carousel__heading "Real A-DIY Deck Builds and Custome…" | 1208×46 | 40px/46px 600; ls 0.6px; c #1c1b18; ws nowrap |  |  |  |
| ····`p.c280` pb-video-carousel__description "See real homeowners assembling A-D…" | 1208×65 | 18px/32.4px 400; ls 0.6px; c #666666 | mar 8px 0 18px |  |  |
| ···`div.c281` pb-video-carousel__nav-btns | 92×42 |  |  | flex; gap 8px; ai center |  |
| ····`button.c282.ch7_20` pb-video-carousel__nav-btn ×2 | 42×42 | 13.33px/normal 400; c #1c1b18; ta center |  | flex; jc center; ai center | border 1px solid #000000@.15; radius 50%; transition 0.2s |
| ·····`svg.c283` ×2 | 16×16 | stroke none; fill #1c1b18; sw 1px |  | ovf hidden | pointer |
| ···`div.c285` pb-video-carousel__track | 1300×540 |  |  | flex; gap 20px |  |
| ····`div.c286` pb-video-card | 310×540 |  | bg #000000 | relative; ovf hidden | radius 12px; pointer |
| ·····`video.c287` pb-video-card__video | 310×540 |  | fit cover | ovf clip | pointer |
| ·····`div.c288` pb-video-controls | 278×38 |  |  | flex; gap 10px; ai center; absolute t486px r16px b16px l16px; z 2 | pointer |
| ······`button.c289` pb-control-btn ×32 | 38×38 | 13.33px/normal 400; c #000000; ta center | bg #ffffff | flex; jc center; ai center | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition transform 0.15s |
| ·······`svg.c290` ×32 | 16×16 | stroke none; fill #222222; sw 1px |  | ovf hidden | pointer |
| ······`div.c291` pb-progress-wrapper ×16 | 182×18 |  | bg #ffffff; pad 0 8px | flex; ai center; relative | radius 999px; backdrop blur(2px); pointer |
| ·······`div.c292` pb-progress-track ×16 | 166×3 |  | bg #1b4d3e@.42 | relative | radius 2px; pointer |
| ········`div.c294` pb-progress-thumb ×16 | 8×8 |  | bg #1b4d3e | absolute t1.5px r158px b-6.5px l0 | radius 50%; transition transform 0.1s; transform matrix(1, 0, 0, 1, -4, -4); pointer |
| ····`div.c286` pb-video-card ×15 | 310×540 |  | bg #000000 | relative; ovf hidden | radius 12px |
| ·····`video.c287` pb-video-card__video ×15 | 310×540 |  | fit cover | ovf clip | opacity 0; transition opacity 0.2s |
| ·····`img.c295` pb-video-card__poster ×15 | 310×540 |  | fit cover | absolute t0 r0 b0 l0; z 1; ovf clip | pointer |
| ·····`div.c288` pb-video-controls ×15 | 278×38 |  |  | flex; gap 10px; ai center; absolute t486px r16px b16px l16px; z 2 |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch7_24:hover` (×2 selectors) → `background: #1b4d3e; color: #ffffff; border-color: #3e261a;`


#### 13b · mobile 390 (MMaterialPage)

Source: `MMaterialPage.dc.html` `[data-sec="video_carousel"]` · board width 390px · region 390×842px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c277` | 390×842 |  | bg #ffffff; pad 0 0 60px | relative |  |
| ·`div.c278` | 390×762 |  | pad 0 15px; mar 0 0 20px |  |  |
| ····`h2.c281` pb-video-carousel__heading "Real A-DIY Deck Builds and Custome…" | 360×64 | 28px/32.2px 600; ls 0.6px; c #1c1b18 |  |  |  |
| ····`p.c282` pb-video-carousel__description "See real homeowners assembling A-D…" | 360×162 | 18px/32.4px 400; ls 0.6px; c #666666 | mar 8px 0 18px |  |  |
| ···`div.c283` pb-video-carousel__nav-btns | 96×44 |  |  | flex; gap 8px; ai center; absolute t788.33px r138px b10.13px l156px |  |
| ····`button.c284.ch7_20` pb-video-carousel__nav-btn ×2 | 44×44 | 13.33px/normal 400; c #1c1b18; ta center |  | flex; jc center; ai center | border 1px solid #000000@.15; radius 50%; transition 0.2s |
| ·····`svg.c285` ×2 | 16×16 | stroke none; fill #1c1b18; sw 1px |  | ovf hidden | pointer |
| ···`div.c287` pb-video-carousel__track | 360×490 |  |  | flex; gap 20px |  |
| ····`div.c288` pb-video-card | 270×490 |  | bg #000000 | relative; ovf hidden | radius 12px; pointer |
| ·····`video.c289` pb-video-card__video | 270×490 |  | fit cover | ovf clip | pointer |
| ·····`div.c290` pb-video-controls | 238×44 |  |  | flex; gap 10px; ai center; absolute t430px r16px b16px l16px; z 2 | pointer |
| ······`button.c291` pb-control-btn ×32 | 44×44 | 13.33px/normal 400; c #000000; ta center | bg #ffffff | flex; jc center; ai center | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition transform 0.15s |
| ·······`svg.c292` ×32 | 16×16 | stroke none; fill #222222; sw 1px |  | ovf hidden | pointer |
| ······`div.c293` pb-progress-wrapper ×16 | 130×18 |  | bg #ffffff; pad 0 8px | flex; ai center; relative | radius 999px; backdrop blur(2px); pointer |
| ·······`div.c294` pb-progress-track ×16 | 114×3 |  | bg #1b4d3e@.42 | relative | radius 2px; pointer |
| ········`div.c296` pb-progress-thumb ×16 | 8×8 |  | bg #1b4d3e | absolute t1.5px r106px b-6.5px l0 | radius 50%; transition transform 0.1s; transform matrix(1, 0, 0, 1, -4, -4); pointer |
| ····`div.c288` pb-video-card ×15 | 270×490 |  | bg #000000 | relative; ovf hidden | radius 12px |
| ·····`video.c289` pb-video-card__video ×15 | 270×490 |  | fit cover | ovf clip | opacity 0; transition opacity 0.2s |
| ·····`img.c297` pb-video-card__poster ×15 | 270×490 |  | fit cover | absolute t0 r0 b0 l0; z 1; ovf clip | pointer |
| ·····`div.c290` pb-video-controls ×15 | 238×44 |  |  | flex; gap 10px; ai center; absolute t430px r16px b16px l16px; z 2 |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch7_24:hover` (×2 selectors) → `background: #1b4d3e; color: #ffffff; border-color: #3e261a;`


**13b same-name variants**

- **SizePage** (`SizePage.dc.html` `video_carousel`): computed styles **identical** to `MaterialPage` (1440×753px; only copy/counts differ); extra hover rules: `background: #123426; border-color: #123426;`.

- Computed styles **identical** to `MaterialPage` (copy/counts only differ) on: `MaterialComp.dc.html`, `SizeComp.dc.html`.


---

## 14. `photo-gallery` (`real_life_gallery_cBDXVt`)

Behaviour: "LOAD MORE" appends a clone of the 7-image group with `animation: zzf .5s`; after the first click a "SHOW LESS" button (same style, `margin-right:12px`) is inserted before it. Tile hover `transform:scale(1.03)`; LOAD MORE hover `#000` bg/border + white text (lists below).


#### Desktop 1440 (Main)

Source: `Main.dc.html` `[data-sec="real_life_gallery_cBDXVt"]` · board width 1440px · region 1440×1299px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c211` | 1440×1299 |  | bg #f4f4f4 |  |  |
| ·`div.c212` | 1400×1299 |  | pad 36px 50px; mar 0 20px |  |  |
| ···`h2.c214` "A-DIY, in real life" | 1300×48 | 40px/48px 600; ls 0.6px; c #111111; ws nowrap | mar 0 0 5px |  |  |
| ···`p.c215` "TAG US @decks" | 1300×32 | 18px/32.4px 400; ls 0.5px; c #666666; tt uppercase; ws nowrap |  |  |  |
| ··`div.c216` gallery-blocks-container | 1300×1042 |  |  | flex column; gap 16px |  |
| ···`div.c217` gallery-grid-block.featured-pos-left ×2 | 1300×513 |  |  | grid; cols repeat(5, 250.39px); rows 250.391px 250.406px; gap 12px | transition 0.3s |
| ····`div.c218` gallery-item ×14 | 513×513, 250×250 |  |  | relative; ovf hidden | radius 4px |
| ·····`img.c219.ch9_20` ×14 | 513×513, 250×250 |  | fit cover | ovf clip | transition transform 0.3s; pointer |
| ··`div.c229` | 1300×44 |  | mar 32px 0 0 | flex; gap 12px; jc center |  |
| ···`button.c230.ch9_96` "LOAD MORE" | 146×44 | 14px/normal 400; c #000000; ta center; ws nowrap | bg #eff9f5; pad 12px 32px |  | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch9_36:hover` (×14 selectors) → `transform: scale(1.03);`
- `.q .ch9_96:hover` → `border-color: #000000; background: #000000; color: #ffffff;`


#### Mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="real_life_gallery_cBDXVt"]` · board width 390px · region 390×2083px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c202` | 390×2083 |  | bg #f4f4f4 |  |  |
| ·`div.c203` | 390×2083 |  | pad 36px 15px |  |  |
| ···`h2.c205` "A-DIY, in real life" | 360×34 | 28px/33.6px 600; ls 0.6px; c #111111; ws nowrap | mar 0 0 5px |  |  |
| ···`p.c206` "TAG US @decks" | 360×32 | 18px/32.4px 400; ls 0.5px; c #666666; tt uppercase; ws nowrap |  |  |  |
| ··`div.c207` gallery-blocks-container | 360×1840 |  |  | flex column; gap 16px |  |
| ···`div.c208` gallery-grid-block.featured-pos-left ×2 | 360×912 |  |  | grid; cols repeat(2, 176px); rows 176px 176px 176px 176px 176px; gap 8px | transition 0.3s |
| ····`div.c209` gallery-item ×14 | 360×360, 176×176 |  |  | relative; ovf hidden | radius 4px |
| ·····`img.c210.ch9_20` ×14 | 360×360, 176×176 |  | fit cover | ovf clip | transition transform 0.3s; pointer |
| ··`div.c213` | 360×44 |  | mar 32px 0 0 | flex; gap 12px; jc center |  |
| ···`button.c214.ch9_96` "LOAD MORE" | 146×44 | 14px/normal 400; c #000000; ta center; ws nowrap | bg #eff9f5; pad 12px 32px |  | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch9_36:hover` (×14 selectors) → `transform: scale(1.03);`
- `.q .ch9_96:hover` → `border-color: #000000; background: #000000; color: #ffffff;`


---

## 15. `reviews-wall`

**15a** `verified_reviews_wall_new_A44Cdr` (Home + PDPs), **15b** `reviews` (ByMaterial, material, size pages). Masonry cards are absolutely positioned by JS; offsets shown are from the first card of each kind.

Behaviour: "Read More" removes the 4-line clamp (`-webkit-line-clamp` unset, `max-height:none`) and toggles to "Read Less"; video cards fade poster/play `opacity .3s`. 15a collapses the wall and fades it; button "See More" (`#1e4d3b`, hover `#143528` + `translateY(-2px)`, transition `background-color .2s, transform .2s`, §33).


#### 15a · desktop 1440 (Main)

Source: `Main.dc.html` `[data-sec="verified_reviews_wall_new_A44Cdr"]` · board width 1440px · region 1440×1469px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c232` | 1440×1469 |  | bg #f4f4f4; pad 20px 0 60px |  |  |
| ·`div.c233` | 1400×1356 |  | pad 0 50px; mar 0 20px |  |  |
| ···`h2.c235` "The Deck Gets The Compliments. The…" | 800×104 | 40px/52px 600; ls 0.6px; c #121212; ta center | mar 33.2px 0 24px |  |  |
| ···`div.c236` | 800×132 |  | mar 60px 0 | flex; gap 24px; jc space-between; ai center |  |
| ····`div.c237` | 204×131 |  | pad 0 28px 0 0 | flex column; jc center; ai center | border r:1px solid #e2e2e2 |
| ·····`div.c238` "4.8" | 94×58 | 64px/57.6px 700; ls 0.6px; c #111111; ws nowrap | mar 0 0 12px |  |  |
| ······`svg.c240` | 120×22 | stroke none; fill #000000; sw 1px |  | ovf hidden |  |
| ·····`div.c241` "Based on reviews" | 175×29 | 16px/28.8px 500; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ······`span.c8` "1,865" | 40×20 | 16px/28.8px 500; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ····`div.c242` | 572×132 |  | pad 0 10px | flex column; gap 6px |  |
| ·····`div.c243` ×76 | 552×22, 50×25, 56×25 (+44) |  |  | flex; gap 12px; ai center |  |
| ······`span.c244` "5 stars" ×5 | 45×22 | 12px/21.6px 400; ls 0.6px; c #666666; ta right; ws nowrap |  |  |  |
| ······`div.c245` ×5 | 451×10 |  | bg #ececec | ovf hidden | radius 5px |
| ·······`div.c246` | 410×10 |  | bg #00b67a |  | radius 5px |
| ······`span.c247` "91%" ×5 | 32×22 | 12px/21.6px 400; ls 0.6px; c #666666; ws nowrap |  |  |  |
| ·······`div.c248` | 41×10 |  | bg #73cf11 |  | radius 5px |
| ·····`div.c255` card-box ×7 | 311×479 |  | bg #f4f4f4; mar 0 0 20px | absolute t0 r989px b9957.55px l0; ovf hidden | border 1px solid #eaeaea; radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ······`div.c256` ×51 | 309×477, 311×553, 279×372 (+7) |  | bg #000000 | relative; ovf hidden | radius 18px; pointer |
| ·······`img.c257` ×30 | 309×477, 279×372, 279×209 (+6) |  | fit cover | ovf clip | radius 18px; pointer |
| ·····`div.c259` card-box ×21 | 311×553 |  | mar 0 0 20px | absolute t0 r339px b9884.02px l650px; ovf hidden | radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ·······`video.c261` ×21 | 311×553 |  | fit cover | ovf clip | radius 18px; pointer |
| ·······`img.c262` review-poster ×21 | 311×553 |  | fit cover | absolute t0 r0 b0 l0; z 1; ovf clip | radius 18px; pointer |
| ·······`div.c263.ch10_108` review-play-button ×21 | 60×60 |  | bg #ffffff@.9 | flex; jc center; ai center; absolute t276.44px r95.5px b216.44px l155.5px; z 2 | radius 50%; shadow #000000@.2 0px 4px 15px 0px; transition opacity 0.3s; transform matrix(1, 0, 0, 1, -30, -30); pointer |
| ········`i.c264` ×21 | 16×20 |  | mar 0 0 0 4px |  | border t:10px solid transparent b:10px solid transparent l:16px solid #111111; pointer |
| ·······`button.c265.ch10_110` mute-badge-icon ×21 | 38×38 | 13.33px/normal 400; c #000000; ta center | bg #000000@.6 | flex; jc center; ai center; absolute t15px r15px b499.88px l258px; z 2 | radius 50%; opacity 0; transition opacity 0.3s; backdrop blur(4px) |
| ········`svg.c266` ×21 | 20×20 | stroke none; fill #ffffff; sw 1px |  | ovf hidden | pointer |
| ·····`div.c274` card-box ×71 | 311×251, 311×282, 311×654 (+21) |  | bg #f4f4f4; pad 15px; mar 0 0 20px | absolute t1145.75px r339px b9040.17px l650px; ovf hidden | border 1px solid #eaeaea; radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ······`div.c275` ×71 | 279×226, 279×257, 279×139 (+8) |  | pad 0 10px 20px |  |  |
| ··········`span.c279` "FRANK" ×71 | 50×25, 56×25, 45×25 (+43) | 14px/25.2px 700; ls 0.6px; c #111111; ws nowrap |  |  |  |
| ·········`img.c8` ×37 | 70×20 |  | max-w 70px; fit fill | ovf clip |  |
| ·······`div.c281` "★★★★★" ×71 | 259×32 | 18px/32.4px 400; ls 1px; c #000000; ws nowrap |  |  |  |
| ········`p.c283` "Every board is clearly marked for …" ×69 | 259×108, 259×54, 259×81 | 18px/27px 400; ls 0.6px; c #444444; clamp 4 |  | flow-root; ovf hidden |  |
| ········`button.c284.ch10_206` card-read-more-btn "Read More" ×44 | 64×20 | 13px/normal 600; c #1e4d3b; ta center; ws nowrap | pad 4px 0 0; mar 6px 0 0 | inline-block |  |
| ·········`img.c8` ×33 | 20×20 |  | max-w 20px; fit fill | ovf clip |  |
| ·······`div.c291` "Wood Deck - 12x12" ×46 | 259×27 | 15px/27px 500; ls 0.6px; c #111111; ws nowrap | mar 0 0 4px |  |  |
| ·········`svg.c303` | 20×20 | stroke none; fill #111111; sw 1px |  | ovf hidden |  |
| ·······`div.c360` "Very nice deck. 16x16 I put togeth…" ×7 | 259×54 | 15px/27px 500; ls 0.6px; c #111111 | mar 0 0 4px |  |  |
| ········`p.c488` "I love my deck, thanks A-DIY." ×2 | 259×27 | 18px/27px 400; ls 0.6px; c #444444; ws nowrap; clamp 4 |  | flow-root; ovf hidden |  |
| ···`div.c611` | 1300×250 |  | bg-img linear-gradient(rgba(255, 255, 255, 0) 0%, rgb(244, 244, 244) 80%); pad 0 0 20px | flex; jc center; ai flow-end; absolute t750px r0 b0 l0; z 2 |  |
| ····`a.c612.ch10_2322` "See More" | 140×51 | 15px/27px 600; ls 0.6px; c #ffffff; ws nowrap | bg #1e4d3b; pad 12px 36px | absolute t229px r580.08px b-30px l580.06px | radius 6px; shadow #000000@.15 0px 4px 12px 0px; transition background-color 0.2s, transform 0.2s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch10_2322:hover` → `background-color: #143528; color: #ffffff; transform: translateY(-2px);`
- `.q .ch10_634:hover .ch10_640` (×21 selectors) → `opacity: 0;`
- `.q .ch10_802:hover .ch10_810` (×21 selectors) → `opacity: 1;`
- `.q .ch10_1107:hover` (×44 selectors) → `text-decoration: underline;`


#### 15a · mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="verified_reviews_wall_new_A44Cdr"]` · board width 390px · region 390×1529px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c216` | 390×1529 |  | bg #f4f4f4; pad 20px 0 60px |  |  |
| ·`div.c217` | 390×1428 |  | pad 0 15px |  |  |
| ···`h2.c219` "The Deck Gets The Compliments. The…" | 360×98 | 25px/32.5px 600; ls 0.6px; c #121212; ta center | mar 20.75px 0 24px |  |  |
| ···`div.c220` | 360×287 |  | mar 0 0 20px | flex column; gap 20px; jc space-between |  |
| ·····`div.c222` "4.8" | 94×58 | 64px/57.6px 700; ls 0.6px; c #111111; ws nowrap | mar 0 0 12px |  |  |
| ······`svg.c224` | 120×22 | stroke none; fill #000000; sw 1px |  | ovf hidden |  |
| ·····`div.c225` "Based on reviews" | 175×32 | 18px/32.4px 500; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ······`span.c8` "1,865" | 44×23 | 18px/32.4px 500; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ····`div.c226` | 360×132 |  | pad 0 10px | flex column; gap 6px |  |
| ·····`div.c227` ×76 | 340×22, 50×25, 56×25 (+44) |  |  | flex; gap 12px; ai center |  |
| ······`span.c228` "5 stars" ×5 | 45×22 | 12px/21.6px 400; ls 0.6px; c #666666; ta right; ws nowrap |  |  |  |
| ······`div.c229` ×5 | 239×10 |  | bg #ececec | ovf hidden | radius 5px |
| ·······`div.c230` | 218×10 |  | bg #00b67a |  | radius 5px |
| ······`span.c231` "91%" ×5 | 32×22 | 12px/21.6px 400; ls 0.6px; c #666666; ws nowrap |  |  |  |
| ·······`div.c232` | 22×10 |  | bg #73cf11 |  | radius 5px |
| ·····`div.c239` card-box ×7 | 358×552 |  | bg #f4f4f4; mar 0 0 20px | absolute t0 r2px b43290.1px l0; ovf hidden | border 1px solid #eaeaea; radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ······`div.c240` ×51 | 356×550, 358×636, 326×434 (+6) |  | bg #000000 | relative; ovf hidden | radius 18px; pointer |
| ·······`img.c241` ×30 | 356×550, 326×434, 326×245 (+5) |  | fit cover | ovf clip | radius 18px; pointer |
| ·····`div.c243` card-box ×21 | 358×636 |  | mar 0 0 20px | absolute t1143.94px r2px b42061.7px l0; ovf hidden | radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ·······`video.c245` ×21 | 358×636 |  | fit cover | ovf clip | radius 18px; pointer |
| ·······`img.c246` review-poster ×21 | 358×636 |  | fit cover | absolute t0 r0 b0 l0; z 1; ovf clip | radius 18px; pointer |
| ·······`div.c247.ch10_108` review-play-button ×21 | 60×60 |  | bg #ffffff@.9 | flex; jc center; ai center; absolute t318.22px r119px b258.22px l179px; z 2 | radius 50%; shadow #000000@.2 0px 4px 15px 0px; transition opacity 0.3s; transform matrix(1, 0, 0, 1, -30, -30); pointer |
| ········`i.c248` ×21 | 16×20 |  | mar 0 0 0 4px |  | border t:10px solid transparent b:10px solid transparent l:16px solid #111111; pointer |
| ·······`button.c249.ch10_110` mute-badge-icon ×21 | 44×44 | 13.33px/normal 400; c #000000; ta center | bg #000000@.6 | flex; jc center; ai center; absolute t15px r15px b577.44px l299px; z 2 | radius 50%; opacity 0; transition opacity 0.3s; backdrop blur(4px) |
| ········`svg.c250` ×21 | 20×20 | stroke none; fill #ffffff; sw 1px |  | ovf hidden | pointer |
| ·····`div.c258` card-box ×71 | 358×249, 358×280, 358×715 (+17) |  | bg #f4f4f4; pad 15px; mar 0 0 20px | absolute t6057.57px r2px b37535.2px l0; ovf hidden | border 1px solid #eaeaea; radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ······`div.c259` ×71 | 326×226, 326×257, 326×139 (+7) |  | pad 0 10px 20px |  |  |
| ··········`span.c263` "FRANK" ×71 | 50×25, 56×25, 45×25 (+43) | 14px/25.2px 700; ls 0.6px; c #111111; ws nowrap |  |  |  |
| ·······`div.c265` "★★★★★" ×71 | 306×32 | 18px/32.4px 400; ls 1px; c #000000; ws nowrap |  |  |  |
| ········`p.c267` "Every board is clearly marked for …" ×64 | 306×108, 306×54, 306×81 | 18px/27px 400; ls 0.6px; c #444444; clamp 4 |  | flow-root; ovf hidden |  |
| ········`button.c268.ch10_206` card-read-more-btn "Read More" ×42 | 64×20 | 13px/normal 600; c #1e4d3b; ta center; ws nowrap | pad 4px 0 0; mar 6px 0 0 | inline-block |  |
| ·······`div.c275` "Wood Deck - 12x12" ×51 | 306×27 | 15px/27px 500; ls 0.6px; c #111111; ws nowrap | mar 0 0 4px |  |  |
| ·········`svg.c287` | 20×20 | stroke none; fill #111111; sw 1px |  | ovf hidden |  |
| ·······`div.c345` "Very nice deck. 16x16 I put togeth…" ×2 | 306×54 | 15px/27px 500; ls 0.6px; c #111111 | mar 0 0 4px |  |  |
| ········`p.c469` "I love my deck, thanks A-DIY." ×7 | 306×27 | 18px/27px 400; ls 0.6px; c #444444; ws nowrap; clamp 4 |  | flow-root; ovf hidden |  |
| ···`div.c592` | 360×250 |  | bg-img linear-gradient(rgba(255, 255, 255, 0) 0%, rgb(244, 244, 244) 80%); pad 0 0 20px | flex; jc center; ai flow-end; absolute t750px r0 b0 l0; z 2 |  |
| ····`a.c593.ch10_2320` "See More" | 140×51 | 15px/27px 600; ls 0.6px; c #ffffff; ws nowrap | bg #1e4d3b; pad 12px 36px | absolute t229px r110.08px b-30px l110.06px | radius 6px; shadow #000000@.15 0px 4px 12px 0px; transition background-color 0.2s, transform 0.2s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch10_2320:hover` → `background-color: #143528; color: #ffffff; transform: translateY(-2px);`
- `.q .ch10_1594:hover .ch10_1600` (×21 selectors) → `opacity: 0;`
- `.q .ch10_1634:hover .ch10_1642` (×21 selectors) → `opacity: 1;`
- `.q .ch10_997:hover` (×42 selectors) → `text-decoration: underline;`


**15a same-name variants**

- **ProductWood** (`ProductWood.dc.html` `verified_reviews_wall_new_A44Cdr`, 1440×1469px): 2 style signatures not in `Main`, 1 of `Main`'s absent. Same-text element deltas:
  - `button` "Read More": ws: nowrap → –; disp: inline-block → –
  - new: `div.c465` {"disp":"flex","ai":"center","gap":"8px","pos":"relative"}
  - new: `button.c467.ch10_206` "Read More" {"font":"13px/normal 600","color":"#1e4d3b","ta":"center","pad":"4px 0 0","mar":"6px 0 0"}

- **ProductComposite** (`ProductComposite.dc.html` `verified_reviews_wall_new_A44Cdr`, 1440×1469px): 2 style signatures not in `Main`, 1 of `Main`'s absent. Same-text element deltas:
  - `button` "Read More": ws: nowrap → –; disp: inline-block → –
  - new: `div.c468` {"disp":"flex","ai":"center","gap":"8px","pos":"relative"}
  - new: `button.c470.ch10_206` "Read More" {"font":"13px/normal 600","color":"#1e4d3b","ta":"center","pad":"4px 0 0","mar":"6px 0 0"}


#### 15b · desktop 1440 (ByMaterial)

Source: `ByMaterial.dc.html` `[data-sec="reviews"]` · board width 1440px · region 1440×1417px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c131` | 1440×1417 |  | bg #f4f4f4; pad 20px 0 60px |  |  |
| ·`div.c132` | 1400×1304 |  | pad 0 50px |  |  |
| ···`h2.c134` "Real A-DIY Deck Reviews" | 800×52 | 40px/52px 600; ls 0.6px; c #121212; ta center; ws nowrap | mar 33.2px 0 24px |  |  |
| ···`div.c135` | 800×132 |  | mar 60px 0 | flex; gap 24px; jc space-between; ai center |  |
| ····`div.c136` | 204×131 |  | pad 0 28px 0 0 | flex column; jc center; ai center | border r:1px solid #e2e2e2 |
| ·····`div.c137` "4.8" | 94×58 | 64px/57.6px 700; ls 0.6px; c #111111; ws nowrap | mar 0 0 12px |  |  |
| ······`svg.c139` | 120×22 | stroke none; fill #000000; sw 1px |  | ovf hidden |  |
| ·····`div.c140` "Based on reviews" | 175×29 | 16px/28.8px 500; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ······`span.c8` "1,865" | 40×20 | 16px/28.8px 500; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ····`div.c141` | 572×132 |  | pad 0 10px | flex column; gap 6px |  |
| ·····`div.c142` ×79 | 552×22, 46×25, 56×25 (+46) |  |  | flex; gap 12px; ai center |  |
| ······`span.c143` "5 stars" ×5 | 45×22 | 12px/21.6px 400; ls 0.6px; c #666666; ta right; ws nowrap |  |  |  |
| ······`div.c144` ×5 | 451×10 |  | bg #ececec | ovf hidden | radius 5px |
| ·······`div.c145` | 410×10 |  | bg #00b67a |  | radius 5px |
| ······`span.c146` "91%" ×5 | 32×22 | 12px/21.6px 400; ls 0.6px; c #666666; ws nowrap |  |  |  |
| ·······`div.c147` | 41×10 |  | bg #73cf11 |  | radius 5px |
| ·····`div.c154` card-box ×74 | 311×309, 311×282, 311×251 (+22) |  | bg #f4f4f4; pad 15px; mar 0 0 20px | absolute t0 r989px b10564px l0; ovf hidden | border 1px solid #eaeaea; radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ······`div.c155` ×74 | 279×284, 279×257, 279×226 (+8) |  | pad 0 10px 20px |  |  |
| ··········`span.c159` "It’s Me" ×74 | 46×25, 56×25, 82×25 (+45) | 14px/25.2px 700; ls 0.6px; c #111111; ws nowrap |  |  |  |
| ·········`img.c8` ×39 | 70×20 |  | max-w 70px; fit fill | ovf clip |  |
| ·······`div.c161` "★★★★★" ×74 | 259×32 | 18px/32.4px 400; ls 1px; c #000000; ws nowrap |  |  |  |
| ·······`div.c162` "I would highly recommend this comp…" ×9 | 259×54 | 15px/27px 500; ls 0.6px; c #111111 | mar 0 0 4px |  |  |
| ········`p.c164` "I would highly recommend this comp…" ×72 | 259×108, 259×81, 259×54 | 18px/27px 400; ls 0.6px; c #444444; clamp 4 |  | flow-root; ovf hidden |  |
| ········`button.c165.ch3_112` card-read-more-btn "Read More" ×47 | 64×20 | 13px/normal 600; c #1e4d3b; ta center; ws nowrap | pad 4px 0 0; mar 6px 0 0 | inline-block |  |
| ·········`img.c8` ×34 | 20×20 |  | max-w 20px; fit fill | ovf clip |  |
| ·······`div.c172` "Wood Deck - 12x12" ×47 | 259×27 | 15px/27px 500; ls 0.6px; c #111111; ws nowrap | mar 0 0 4px |  |  |
| ······`div.c182` ×53 | 279×209, 279×225, 309×477 (+9) |  | bg #000000 | relative; ovf hidden | radius 18px; pointer |
| ·······`img.c183` ×32 | 279×209, 279×225, 309×477 (+8) |  | fit cover | ovf clip | radius 18px; pointer |
| ········`p.c202` "Easy" ×2 | 259×27 | 18px/27px 400; ls 0.6px; c #444444; ws nowrap; clamp 4 |  | flow-root; ovf hidden |  |
| ·····`div.c218` card-box ×8 | 311×479, 311×467 |  | bg #f4f4f4; mar 0 0 20px | absolute t698.53px r14px b9695.14px l975px; ovf hidden | border 1px solid #eaeaea; radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ·····`div.c222` card-box ×21 | 311×553 |  | mar 0 0 20px | absolute t899.52px r989px b9420.61px l0; ovf hidden | radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ·······`video.c224` ×21 | 311×553 |  | fit cover | ovf clip | radius 18px; pointer |
| ·······`img.c225` review-poster ×21 | 311×553 |  | fit cover | absolute t0 r0 b0 l0; z 1; ovf clip | radius 18px; pointer |
| ·······`div.c226.ch3_375` review-play-button ×21 | 60×60 |  | bg #ffffff@.9 | flex; jc center; ai center; absolute t276.44px r95.5px b216.44px l155.5px; z 2 | radius 50%; shadow #000000@.2 0px 4px 15px 0px; transition opacity 0.3s; transform matrix(1, 0, 0, 1, -30, -30); pointer |
| ········`i.c227` ×21 | 16×20 |  | mar 0 0 0 4px |  | border t:10px solid transparent b:10px solid transparent l:16px solid #111111; pointer |
| ·······`button.c228.ch3_377` mute-badge-icon ×21 | 38×38 | 13.33px/normal 400; c #000000; ta center | bg #000000@.6 | flex; jc center; ai center; absolute t15px r15px b499.88px l258px; z 2 | radius 50%; opacity 0; transition opacity 0.3s; backdrop blur(4px) |
| ········`svg.c229` ×21 | 20×20 | stroke none; fill #ffffff; sw 1px |  | ovf hidden | pointer |
| ·········`svg.c265` | 20×20 | stroke none; fill #111111; sw 1px |  | ovf hidden |  |
| ···`div.c527` | 1300×250 |  | bg-img linear-gradient(rgba(255, 255, 255, 0) 0%, rgb(244, 244, 244) 80%); pad 0 0 20px | flex; jc center; ai flow-end; absolute t750px r0 b0 l0; z 2 |  |
| ····`a.c528.ch3_2410` "More Reviews" | 172×51 | 15px/27px 600; ls 0.6px; c #ffffff; ws nowrap | bg #1e4d3b; pad 12px 36px | absolute t229px r563.86px b-30px l563.81px | radius 6px; shadow #000000@.15 0px 4px 12px 0px; transition background-color 0.2s, transform 0.2s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch3_2410:hover` → `background-color: #143528; color: #ffffff; transform: translateY(-2px);`
- `.q .ch3_1387:hover .ch3_1393` (×21 selectors) → `opacity: 0;`
- `.q .ch3_2129:hover .ch3_2137` (×21 selectors) → `opacity: 1;`
- `.q .ch3_576:hover` (×47 selectors) → `text-decoration: underline;`


#### 15b · mobile 390 (MByMaterial)

Source: `MByMaterial.dc.html` `[data-sec="reviews"]` · board width 390px · region 390×1464px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c112` | 390×1464 |  | bg #f4f4f4; pad 20px 0 60px |  |  |
| ·`div.c113` | 390×1363 |  | pad 0 15px |  |  |
| ···`h2.c115` "Real A-DIY Deck Reviews" | 360×33 | 25px/32.5px 600; ls 0.6px; c #121212; ta center; ws nowrap | mar 20.75px 0 24px |  |  |
| ···`div.c116` | 360×287 |  | mar 0 0 20px | flex column; gap 20px; jc space-between |  |
| ·····`div.c118` "4.8" | 94×58 | 64px/57.6px 700; ls 0.6px; c #111111; ws nowrap | mar 0 0 12px |  |  |
| ······`svg.c120` | 120×22 | stroke none; fill #000000; sw 1px |  | ovf hidden |  |
| ·····`div.c121` "Based on reviews" | 175×32 | 18px/32.4px 500; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ······`span.c8` "1,865" | 44×23 | 18px/32.4px 500; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ····`div.c122` | 360×132 |  | pad 0 10px | flex column; gap 6px |  |
| ·····`div.c123` ×79 | 340×22, 46×25, 56×25 (+46) |  |  | flex; gap 12px; ai center |  |
| ······`span.c124` "5 stars" ×5 | 45×22 | 12px/21.6px 400; ls 0.6px; c #666666; ta right; ws nowrap |  |  |  |
| ······`div.c125` ×5 | 239×10 |  | bg #ececec | ovf hidden | radius 5px |
| ·······`div.c126` | 218×10 |  | bg #00b67a |  | radius 5px |
| ······`span.c127` "91%" ×5 | 32×22 | 12px/21.6px 400; ls 0.6px; c #666666; ws nowrap |  |  |  |
| ·······`div.c128` | 22×10 |  | bg #73cf11 |  | radius 5px |
| ·····`div.c135` card-box ×74 | 358×280, 358×249, 358×525 (+18) |  | bg #f4f4f4; pad 15px; mar 0 0 20px | absolute t0 r2px b45236.4px l0; ovf hidden | border 1px solid #eaeaea; radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ······`div.c136` ×74 | 326×257, 326×226, 326×143 (+7) |  | pad 0 10px 20px |  |  |
| ··········`span.c140` "It’s Me" ×74 | 46×25, 56×25, 82×25 (+45) | 14px/25.2px 700; ls 0.6px; c #111111; ws nowrap |  |  |  |
| ·········`img.c8` ×39 | 70×20 |  | max-w 70px; fit fill | ovf clip |  |
| ·······`div.c142` "★★★★★" ×74 | 306×32 | 18px/32.4px 400; ls 1px; c #000000; ws nowrap |  |  |  |
| ·······`div.c143` "I would highly recommend this comp…" ×54 | 306×27 | 15px/27px 500; ls 0.6px; c #111111; ws nowrap | mar 0 0 4px |  |  |
| ········`p.c145` "I would highly recommend this comp…" ×67 | 306×108, 306×81, 306×54 | 18px/27px 400; ls 0.6px; c #444444; clamp 4 |  | flow-root; ovf hidden |  |
| ········`button.c146.ch3_112` card-read-more-btn "Read More" ×45 | 64×20 | 13px/normal 600; c #1e4d3b; ta center; ws nowrap | pad 4px 0 0; mar 6px 0 0 | inline-block |  |
| ·········`img.c8` ×34 | 20×20 |  | max-w 20px; fit fill | ovf clip |  |
| ······`div.c161` ×53 | 326×245, 326×263, 356×550 (+8) |  | bg #000000 | relative; ovf hidden | radius 18px; pointer |
| ·······`img.c162` ×32 | 326×245, 326×263, 356×550 (+7) |  | fit cover | ovf clip | radius 18px; pointer |
| ········`p.c181` "Easy" ×7 | 306×27 | 18px/27px 400; ls 0.6px; c #444444; ws nowrap; clamp 4 |  | flow-root; ovf hidden |  |
| ·····`div.c198` card-box ×8 | 358×552, 358×538 |  | bg #f4f4f4; mar 0 0 20px | absolute t3467.59px r2px b41497.2px l0; ovf hidden | border 1px solid #eaeaea; radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ·····`div.c202` card-box ×21 | 358×636 |  | mar 0 0 20px | absolute t4611.53px r2px b40268.8px l0; ovf hidden | radius 18px; shadow #000000@.05 2px 2px 12px 0px |
| ·······`video.c204` ×21 | 358×636 |  | fit cover | ovf clip | radius 18px; pointer |
| ·······`img.c205` review-poster ×21 | 358×636 |  | fit cover | absolute t0 r0 b0 l0; z 1; ovf clip | radius 18px; pointer |
| ·······`div.c206.ch3_375` review-play-button ×21 | 60×60 |  | bg #ffffff@.9 | flex; jc center; ai center; absolute t318.22px r119px b258.22px l179px; z 2 | radius 50%; shadow #000000@.2 0px 4px 15px 0px; transition opacity 0.3s; transform matrix(1, 0, 0, 1, -30, -30); pointer |
| ········`i.c207` ×21 | 16×20 |  | mar 0 0 0 4px |  | border t:10px solid transparent b:10px solid transparent l:16px solid #111111; pointer |
| ·······`button.c208.ch3_377` mute-badge-icon ×21 | 44×44 | 13.33px/normal 400; c #000000; ta center | bg #000000@.6 | flex; jc center; ai center; absolute t15px r15px b577.44px l299px; z 2 | radius 50%; opacity 0; transition opacity 0.3s; backdrop blur(4px) |
| ········`svg.c209` ×21 | 20×20 | stroke none; fill #ffffff; sw 1px |  | ovf hidden | pointer |
| ·········`svg.c245` | 20×20 | stroke none; fill #111111; sw 1px |  | ovf hidden |  |
| ·······`div.c289` "Very nice deck. 16x16 I put togeth…" ×2 | 306×54 | 15px/27px 500; ls 0.6px; c #111111 | mar 0 0 4px |  |  |
| ···`div.c505` | 360×250 |  | bg-img linear-gradient(rgba(255, 255, 255, 0) 0%, rgb(244, 244, 244) 80%); pad 0 0 20px | flex; jc center; ai flow-end; absolute t750px r0 b0 l0; z 2 |  |
| ····`a.c506.ch3_2408` "More Reviews" | 172×51 | 15px/27px 600; ls 0.6px; c #ffffff; ws nowrap | bg #1e4d3b; pad 12px 36px | absolute t229px r93.84px b-30px l93.81px | radius 6px; shadow #000000@.15 0px 4px 12px 0px; transition background-color 0.2s, transform 0.2s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch3_2408:hover` → `background-color: #143528; color: #ffffff; transform: translateY(-2px);`
- `.q .ch3_2112:hover .ch3_2118` (×21 selectors) → `opacity: 0;`
- `.q .ch3_1827:hover .ch3_1835` (×21 selectors) → `opacity: 1;`
- `.q .ch3_576:hover` (×45 selectors) → `text-decoration: underline;`


**15b same-name variants**

- **MaterialPage** (`MaterialPage.dc.html` `reviews`, 1440×1417px): 1 style signatures not in `ByMaterial`, 1 of `ByMaterial`'s absent.
  - new: `div.c324` {"pad":"0 50px","mar":"0 20px"}

- **SizePage** (`SizePage.dc.html` `reviews`, 1440×1417px): 1 style signatures not in `ByMaterial`, 1 of `ByMaterial`'s absent.
  - new: `div.c285` {"pad":"0 50px","mar":"0 20px"}


**15b vs 15a (desktop)**

- **ByMaterial** (`ByMaterial.dc.html` `reviews`, 1440×1417px): 2 style signatures not in `Main`, 2 of `Main`'s absent.
  - new: `div.c132` {"pad":"0 50px"}
  - new: `h2.c134` "Real A-DIY Deck Reviews" {"font":"40px/52px 600","ls":"0.6px","color":"#121212","ta":"center","ws":"nowrap","mar":"33.2px 0 24px"}


---

## 16. `faq-tabs` (`tabbed_faq_accordion_wXDX99`)

Behaviour: answers open with `max-height` 0 ↔ `scrollHeight+40px`, `transition: max-height .3s`; one open at a time; all closed at load.


#### Desktop 1440 (Main)

Source: `Main.dc.html` `[data-sec="tabbed_faq_accordion_wXDX99"]` · board width 1440px · region 1440×449px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c614` | 1440×449 |  | bg #ffffff; pad 40px 0 |  |  |
| ·`div.c615` | 1400×336 |  | pad 0 50px; mar 0 20px |  |  |
| ··`h2.c616` "Frequently Asked Questions" | 1300×52 | 40px/52px 600; ls 0.6px; c #111111; ta center; ws nowrap | mar 33.2px 0 25px |  |  |
| ··`div.c617` faq-tabs | 1300×41 |  | mar 0 0 35px | flex wrap; gap 8px; jc center; ai center |  |
| ···`button.c618.ch11_13` faq-tab-btn "About" | 124×41 | 15px/normal 600; c #111111; ta center; ws nowrap | bg #ece8e4; pad 8px 38px |  | border 3px solid #194636; radius 8px; shadow #000000@.05 0px 2px 8px 0px; transition 0.2s |
| ···`button.c619.ch11_15` faq-tab-btn "General" ×6 | 132×37, 142×37, 123×37 (+3) | 15px/normal 500; c #444444; ta center; ws nowrap | bg #f7f7f7; pad 8px 38px |  | border 1px solid #e5e5e5; radius 8px; transition 0.2s |
| ····`div.c627` faq-item ×3 | 900×61 |  |  |  | border b:1px solid #e5e5e5 |
| ·····`button.c628` faq-item__header ×3 | 900×60 | 18px/normal 500; c #111111; ws nowrap | pad 18px 0 | flex; gap 15px; jc space-between; ai center |  |
| ······`span.c629` "What makes A-DIY different from tr…" ×3 | 476×23, 415×23, 228×23 | 18px/normal 500; c #111111; ws nowrap |  |  | pointer |
| ······`span.c630` faq-item__icon ×3 | 24×24 |  | bg #f0f0f0 | flex; jc center; ai center | radius 50%; transition transform 0.3s, background-color 0.2s; pointer |
| ·······`svg.c631` ×3 | 22×22 | stroke none; fill #333333; sw 1px |  | ovf hidden | transition transform 0.3s; pointer |
| ······`div.c633` faq-item__body ×3 | 900×122, 900×65, 900×94 |  | pad 0 0 18px |  |  |
| ·······`p.c634` "A-DIY is a pre-engineered deck sys…" ×2 | 900×86, 900×58 | 18px/28.8px 400; ls 0.6px; c #555555 | mar 18px 0 |  |  |
| ·······`p.c637` "You save 30–50% compared with hiri…" | 900×29 | 18px/28.8px 400; ls 0.6px; c #555555; ws nowrap | mar 18px 0 |  |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch11_23:hover` (×7 selectors) → `border-color: #1b4d3e; color: #111111;`


#### Mobile 390 (MMain)

Source: `MMain.dc.html` `[data-sec="tabbed_faq_accordion_wXDX99"]` · board width 390px · region 390×591px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c595` | 390×591 |  | bg #ffffff; pad 30px 0 |  |  |
| ·`div.c596` | 390×508 |  | pad 0 15px |  |  |
| ··`h2.c597` "Frequently Asked Questions" | 360×73 | 28px/36.4px 600; ls 0.6px; c #111111; ta center | mar 23.24px 0 25px |  |  |
| ··`div.c598` faq-tabs | 360×148 |  | mar 0 0 35px | flex wrap; gap 8px; jc center; ai center |  |
| ···`button.c599.ch11_13` faq-tab-btn "About" | 85×44 | 14px/normal 600; c #111111; ta center; ws nowrap | bg #ece8e4; pad 8px 20px |  | border 3px solid #194636; radius 8px; shadow #000000@.05 0px 2px 8px 0px; transition 0.2s |
| ···`button.c600.ch11_15` faq-tab-btn "General" ×6 | 92×44, 102×44, 84×44 (+2) | 14px/normal 500; c #444444; ta center; ws nowrap | bg #f7f7f7; pad 8px 20px |  | border 1px solid #e5e5e5; radius 8px; transition 0.2s |
| ····`div.c607` faq-item ×3 | 360×83, 360×61 |  |  |  | border b:1px solid #e5e5e5 |
| ·····`button.c608` faq-item__header ×2 | 360×82 | 18px/normal 500; c #111111 | pad 18px 0 | flex; gap 15px; jc space-between; ai center |  |
| ······`span.c609` "What makes A-DIY different from tr…" ×2 | 321×46 | 18px/normal 500; c #111111 |  |  | pointer |
| ······`span.c610` faq-item__icon ×3 | 24×24 |  | bg #f0f0f0 | flex; jc center; ai center | radius 50%; transition transform 0.3s, background-color 0.2s; pointer |
| ·······`svg.c611` ×3 | 22×22 | stroke none; fill #333333; sw 1px |  | ovf hidden | transition transform 0.3s; pointer |
| ······`div.c613` faq-item__body ×3 | 360×209, 360×122, 360×180 |  | pad 0 0 18px |  |  |
| ·······`p.c614` "A-DIY is a pre-engineered deck sys…" ×3 | 360×173, 360×86, 360×144 | 18px/28.8px 400; ls 0.6px; c #555555 | mar 18px 0 |  |  |
| ·····`button.c618` faq-item__header | 360×60 | 18px/normal 500; c #111111; ws nowrap | pad 18px 0 | flex; gap 15px; jc space-between; ai center |  |
| ······`span.c619` "Who makes A-DIY deck kits?" | 228×23 | 18px/normal 500; c #111111; ws nowrap |  |  | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch11_23:hover` (×7 selectors) → `border-color: #1b4d3e; color: #111111;`


**Same-name variants**

- **ProductWood** (`ProductWood.dc.html` `tabbed_faq_accordion_wXDX99`): computed styles **identical** to `Main` (1440×449px; only copy/counts differ); extra hover rules: `transform: translate(-50%, -50%) scale(1.1);`.

- **ProductComposite** (`ProductComposite.dc.html` `tabbed_faq_accordion_wXDX99`): computed styles **identical** to `Main` (1440×449px; only copy/counts differ); extra hover rules: `transform: translate(-50%, -50%) scale(1.1);`.

- **ProductReserve** (`ProductReserve.dc.html` `tabbed_faq_accordion_wXDX99`): computed styles **identical** to `Main` (1440×449px; only copy/counts differ); extra hover rules: `transform: translate(-50%, -50%) scale(1.1);`.

- **ProductSplit** (`ProductSplit.dc.html` `tabbed_faq_accordion_wXDX99`): computed styles **identical** to `Main` (1440×449px; only copy/counts differ); extra hover rules: `transform: translate(-50%, -50%) scale(1.1);`.


---

## 17. `faq-accordion` · layout `aside` (`faq`, material + size pages)

Behaviour: same `toggleFaq` (`max-height .3s`); the +/− sign `.k-sdp-faq__sign` rotates with `transition: transform .3s`.


#### Desktop 1440 (MaterialPage)

Source: `MaterialPage.dc.html` `[data-sec="faq"]` · board width 1440px · region 1440×1405px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c743` | 1440×1405 |  | bg #f7f9fa; pad 112px 0 |  |  |
| ·`div.c744` | 1282×1181 |  | mar 0 79px | grid; cols 440px 762px; rows 1181.41px; gap 80px |  |
| ··`div.c745` sdp-faq__aside | 440×524 |  |  | flex column; gap 24px; relative |  |
| ···`p.c746` "Pressure-Treated deck FAQ" | 440×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h2.c747` "Frequently Asked Questions About P…" | 440×173 | 36px/43.2px 600; ls 0.6px; c #20221d |  |  |  |
| ···`div.c748` | 440×286 |  | bg #194636; pad 32px | flex column; gap 18px | radius 12px |
| ····`p.c749` "Still have a question?" | 376×16 | 12px/15.6px 500; ls 1.5px; c #c4a484; tt uppercase; ws nowrap |  |  |  |
| ····`h3.c750` "Talk to an A-DIY deck specialist" | 376×31 | 24px/31.2px 500; ls 0.3px; c #ffffff; ws nowrap |  |  |  |
| ····`p.c751` "Send a photo of your yard and we w…" | 376×68 | 15px/22.5px 400; ls 0.6px; c #cfd9d3 |  |  |  |
| ····`div.c752` ×2 | 376×54, 762×1181 |  |  | flex column; gap 12px |  |
| ·····`a.c753` ×2 | 376×21 |  |  | flex; gap 10px; ai center |  |
| ······`svg.c754` ×2 | 18×18 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden | pointer |
| ······`span.c755` "1 (786) 358-2872" ×2 | 124×21, 122×21 | 16px/20.8px 500; ls 0.6px; c #ffffff; ws nowrap |  |  | pointer |
| ···`div.c758` sdp-faq__item ×12 | 762×86, 762×103 |  | bg #ffffff |  | border 1px solid #e4e2dd; radius 10px |
| ·····`button.c760` sdp-faq__q ×11 | 760×84 | 19px/24.7px 500; ls 0.3px; c #20221d; ws nowrap | pad 26px 32px | flex; gap 16px; jc space-between; ai center |  |
| ······`span.c761` "How much does a pressure-treated d…" ×11 | 648×25 | 19px/24.7px 500; ls 0.3px; c #20221d; ws nowrap |  |  | pointer |
| ······`span.c762` sdp-faq__sign ×12 | 32×32 |  | bg #f5f3ee | flex; relative | radius 50%; pointer |
| ·······`i.c763` ×12 | 12×2 |  | bg #20221d | absolute t16px r4px b14.5px l16px | transition transform 0.2s; transform matrix(1, 0, 0, 1, -6, -0.75); pointer |
| ·······`i.c764` ×12 | 2×12 |  | bg #20221d | absolute t16px r4px b14.5px l16px | transition transform 0.2s; transform matrix(0, 1, -1, 0, -6, -0.75); pointer |
| ·····`p` "A-DIY pressure-treated wood deck k…" ×4 | 760×77, 760×102 | 16px/25.6px 400; ls 0.6px; c #121212@.75 |  |  |  |
| ·····`p` "The total cost of a finished deck …" ×12 | 760×122, 760×97, 760×71 | 16px/25.6px 400; ls 0.6px; c #121212@.75 | pad 0 0 20px |  |  |
| ······`a` "saving money when building a deck" ×6 | 267×20, 748×46, 242×20 (+3) | 16px/25.6px 400; ls 0.6px; c #121212@.75; td underline auto #121212@.75 |  |  |  |
| ·····`button.c767` sdp-faq__q | 760×101 | 19px/24.7px 500; ls 0.3px; c #20221d | pad 26px 32px | flex; gap 16px; jc space-between; ai center |  |
| ······`span.c768` "What foundation does an A-DIY deck…" | 648×49 | 19px/24.7px 500; ls 0.3px; c #20221d |  |  | pointer |


#### Mobile 390 (MMaterialPage)

Source: `MMaterialPage.dc.html` `[data-sec="faq"]` · board width 390px · region 390×1901px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c749` | 390×1901 |  | bg #f7f9fa; pad 72px 0 |  |  |
| ·`div.c750` | 342×1757 |  | mar 0 24px | grid; cols 342px; rows 548.5px 1176.16px; gap 32px |  |
| ··`div.c751` sdp-faq__aside | 342×549 |  |  | flex column; gap 24px |  |
| ···`p.c173` "Pressure-Treated deck FAQ" | 342×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h2.c752` "Frequently Asked Questions About P…" | 342×144 | 30px/36px 600; ls 0.6px; c #20221d |  |  |  |
| ···`div.c753` | 342×340 |  | bg #194636; pad 32px | flex column; gap 18px | radius 12px |
| ····`p.c754` "Still have a question?" | 278×16 | 12px/15.6px 500; ls 1.5px; c #c4a484; tt uppercase; ws nowrap |  |  |  |
| ····`h3.c755` "Talk to an A-DIY deck specialist" | 278×62 | 24px/31.2px 500; ls 0.3px; c #ffffff |  |  |  |
| ····`p.c756` "Send a photo of your yard and we w…" | 278×90 | 15px/22.5px 400; ls 0.6px; c #cfd9d3 |  |  |  |
| ····`div.c757` ×2 | 278×54, 342×1176 |  |  | flex column; gap 12px |  |
| ·····`a.c758` ×2 | 278×21 |  |  | flex; gap 10px; ai center |  |
| ······`svg.c759` ×2 | 18×18 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden | pointer |
| ······`span.c760` "1 (786) 358-2872" ×2 | 124×21, 122×21 | 18px/20.8px 500; ls 0.6px; c #ffffff; ws nowrap |  |  | pointer |
| ···`div.c763` sdp-faq__item ×12 | 342×86, 342×108, 342×74 |  | bg #ffffff |  | border 1px solid #e4e2dd; radius 10px |
| ·····`button.c765` sdp-faq__q ×11 | 340×84, 340×106 | 17px/22.1px 500; ls 0.3px; c #20221d | pad 20px | flex; gap 16px; jc space-between; ai center |  |
| ······`span.c766` "How much does a pressure-treated d…" ×11 | 252×44, 252×66 | 17px/22.1px 500; ls 0.3px; c #20221d |  |  | pointer |
| ······`span.c767` sdp-faq__sign ×12 | 32×32 |  | bg #f5f3ee | flex; relative | radius 50%; pointer |
| ·······`i.c768` ×12 | 12×2 |  | bg #20221d | absolute t16px r4px b14.5px l16px | transition transform 0.2s; transform matrix(1, 0, 0, 1, -6, -0.75); pointer |
| ·······`i.c769` ×12 | 2×12 |  | bg #20221d | absolute t16px r4px b14.5px l16px | transition transform 0.2s; transform matrix(0, 1, -1, 0, -6, -0.75); pointer |
| ·····`p` "A-DIY pressure-treated wood deck k…" ×4 | 340×179, 340×230, 340×128 | 16px/25.6px 400; ls 0.6px; c #121212@.75 |  |  |  |
| ·····`p` "The total cost of a finished deck …" ×12 | 340×250, 340×225, 340×148 (+3) | 16px/25.6px 400; ls 0.6px; c #121212@.75 | pad 0 0 20px |  |  |
| ······`a` "saving money when building a deck" ×6 | 336×46, 304×46, 337×46 (+3) | 16px/25.6px 400; ls 0.6px; c #121212@.75; td underline auto #121212@.75 |  |  |  |
| ·····`button.c776` sdp-faq__q | 340×72 | 17px/22.1px 500; ls 0.3px; c #20221d; ws nowrap | pad 20px | flex; gap 16px; jc space-between; ai center |  |
| ······`span.c777` "Can I add stairs or railings?" | 252×22 | 17px/22.1px 500; ls 0.3px; c #20221d; ws nowrap |  |  | pointer |


**Same-name variants**

- **SizePage** (`SizePage.dc.html` `faq`, 1440×1584px): 0 style signatures not in `MaterialPage`, 2 of `MaterialPage`'s absent.

- **SizeComp** (`SizeComp.dc.html` `faq`, 1440×1584px): 0 style signatures not in `MaterialPage`, 2 of `MaterialPage`'s absent.

- Computed styles **identical** to `MaterialPage` (copy/counts only differ) on: `MaterialComp.dc.html`.


---

## 18. `rich-text` (DeckKits `rich_text_PhdpyR`, renders the DeckKits H1)


#### Desktop 1440 (DeckKits)

Source: `DeckKits.dc.html` `[data-sec="rich_text_PhdpyR"]` · board width 1440px · region 1440×224px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c61` | 1440×224 |  | bg #f7f9fa; pad 40px 0 8px | relative; z 1 |  |
| ·`div.c62` | 1400×176 |  | pad 0 50px; mar 0 20px | flex; jc center |  |
| ···`h2.c64` "Which deck is right for you?" | 780×52 | 40px/52px 600; c #121212; ta center; ws nowrap |  |  |  |
| ····`p.c67` "Wood or composite. Two ways to mak…" | 780×32 | 18px/32.4px 400; c #121212@.75; ta center; ws nowrap |  |  |  |
| ····`strong.c69` "Every A-DIY deck includes:" | 482×50 | 40px/52px 600; c #121212; ta center; ws nowrap |  |  |  |
| ·`i.c70` | 1440×224 |  |  | absolute t0 r0 b0.02px l0; z -1 | shadow #121212@0 0px 4px 5px 0px |


#### Mobile 390 (MDeckKits)

Source: `MDeckKits.dc.html` `[data-sec="rich_text_PhdpyR"]` · board width 390px · region 390×275px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c39` | 390×275 |  | bg #f7f9fa; pad 30px 0 6px | relative; z 1 |  |
| ·`div.c40` | 350×239 |  | pad 0 15px; mar 0 20px | flex; jc center |  |
| ···`h2.c42` "Which deck is right for you?" | 320×73 | 28px/36.4px 600; c #121212; ta center |  |  |  |
| ····`p.c45` "Wood or composite. Two ways to mak…" | 320×97 | 18px/32.4px 400; c #121212@.75; ta center |  |  |  |
| ····`strong.c47` "Every A-DIY deck includes:" | 265×28 | 22px/28.6px 600; c #121212; ta center; ws nowrap |  |  |  |
| ·`i.c48` | 390×275 |  |  | absolute t0 r0 b0.08px l0; z -1 | shadow #121212@0 0px 4px 5px 0px |


---

## 19. `video` (`video_6dQyqG`)

Click-to-play with sound; poster fades `opacity .3s`.


#### Desktop 1440 (DeckKits)

Source: `DeckKits.dc.html` `[data-sec="video_6dQyqG"]` · board width 1440px · region 1440×804px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c146` | 1440×804 |  | bg #3a6958 |  |  |
| ·`div.c147` | 1400×804 |  | pad 36px 0 52px; mar 0 20px | relative; z 0 |  |
| ····`h2.c150` "A Real Deck. Made Simple." | 1400×52 | 40px/52px 600; ls 0.6px; c #ffffff; ta center; ws nowrap |  |  |  |
| ····`p.c152` "Every part is engineered to fit be…" | 1400×32 | 18px/32.4px 400; c #ffffff; ta center; ws nowrap |  |  |  |
| ··`div.c154` | 1400×602 |  |  | relative | border 1px solid #121212@.05; radius 20px |
| ·····`button.c157.ch5_27` | 1398×600 | 13.33px/normal 400; c #000000; ta center | bg #000000 | absolute t0 r0 b0 l0; ovf hidden |  |
| ······`span.c158.ch5_29` | 62×62 |  | bg #ffffff | flex; jc center; ai center; absolute t300px r637px b238px l699px; z 1 | border 1px solid #121212@.1; radius 50%; transition transform 0.1s, color 0.1s; transform matrix(1, 0, 0, 1, -31, -31); pointer |
| ········`svg.c160` | 18×20 | stroke none; fill #121212; sw 1px | mar 0 0 0 2px | ovf hidden | pointer |
| ······`img.c161` | 1398×600 |  | fit cover | absolute t0 r0 b0 l0; ovf clip | pointer |
| ···`i.c162` | 1400×602 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | shadow #121212@0 0px 4px 5px 0px |


#### Mobile 390 (MDeckKits)

Source: `MDeckKits.dc.html` `[data-sec="video_6dQyqG"]` · board width 390px · region 390×450px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c127` | 390×450 |  | bg #3a6958 |  |  |
| ·`div.c128` | 390×450 |  | pad 27px 0 39px | relative; z 0 |  |
| ····`h2.c131` "A Real Deck. Made Simple." | 390×36 | 28px/36.4px 600; ls 0.6px; c #ffffff; ta center; ws nowrap |  |  |  |
| ····`p.c133` "Every part is engineered to fit be…" | 390×97 | 18px/32.4px 400; c #ffffff; ta center |  |  |  |
| ··`div.c135` | 390×220 |  |  | relative | border 1px solid #121212@.05; radius 20px |
| ·····`button.c138` | 388×218 | 13.33px/normal 400; c #000000; ta center | bg #000000 | absolute t0 r0 b0 l0; ovf hidden |  |
| ······`span.c139.ch5_29` | 62×62 |  | bg #ffffff | flex; jc center; ai center; absolute t109.13px r132px b47.13px l194px; z 1 | border 1px solid #121212@.1; radius 50%; transition transform 0.1s, color 0.1s; transform matrix(1, 0, 0, 1, -31, -31); pointer |
| ········`svg.c141` | 18×20 | stroke none; fill #121212; sw 1px | mar 0 0 0 2px | ovf hidden | pointer |
| ······`img.c142` | 388×218 |  | fit cover | absolute t0 r0 b0 l0; ovf clip | pointer |
| ···`i.c143` | 390×220 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | shadow #121212@0 0px 4px 5px 0px |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch5_29:hover` → `transform: translate(-50%, -50%) scale(1.1);`


**Same-name variants**

- **ProductWood** (`ProductWood.dc.html` `video_6dQyqG`, 1440×848px): 1 style signatures not in `DeckKits`, 1 of `DeckKits`'s absent.
  - new: `div.c291` {"pad":"80px 50px 52px","mar":"0 20px","pos":"relative","z":"0"}

- **ProductComposite** (`ProductComposite.dc.html` `video_6dQyqG`, 1440×848px): 1 style signatures not in `DeckKits`, 1 of `DeckKits`'s absent.
  - new: `div.c294` {"pad":"80px 50px 52px","mar":"0 20px","pos":"relative","z":"0"}

- **ProductReserve** (`ProductReserve.dc.html` `video_6dQyqG`, 1440×848px): 1 style signatures not in `DeckKits`, 1 of `DeckKits`'s absent.
  - new: `div.c295` {"pad":"80px 50px 52px","mar":"0 20px","pos":"relative","z":"0"}

- **ProductSplit** (`ProductSplit.dc.html` `video_6dQyqG`, 1440×848px): 1 style signatures not in `DeckKits`, 1 of `DeckKits`'s absent.
  - new: `div.c284` {"pad":"80px 50px 52px","mar":"0 20px","pos":"relative","z":"0"}


---

## 20. `size-grid`

**20a** card mode: BySize `main` (renders H1) and material pages `main` (H1). **20b** tile mode: `sizes` on material pages and size pages ("This page" state).

Tabs/sort are JS (`size-grid.js` in the library); tab active style is in the tables (active/`--active` selectors are included in the interaction list when present).


#### 20a · desktop 1440 (BySize)

Source: `BySize.dc.html` `[data-sec="main"]` · board width 1440px · region 1440×3238px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` sdpc | 1440×3238 |  | bg #faf9f6; pad 56px 0 88px |  |  |
| ··`header.c62` sdpc__header | 1282×290 |  | mar 0 0 40px | flex column; gap 32px |  |
| ···`div.c63` sdpc__intro | 760×184 |  |  | flex column; gap 14px |  |
| ····`p.c64` "Shop by size" | 760×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ····`h1.c65` sdpc__title "Deck Kits by Size" | 760×53 | 48px/52.8px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`p.c67` "Every A-DIY deck kit, size by size…" | 760×86 | 18px/28.8px 400; ls 0.6px; c #4f453f |  |  |  |
| ···`ul.c68` sdpc__usps | 1282×74 |  |  | grid; cols repeat(4, 311.5px); rows 74px; gap 12px |  |
| ····`li.c69` sdpc__usp ×4 | 312×74 |  | bg #ffffff; pad 16px 18px | flex; gap 14px; ai center | border 1px solid #e4e2dd; radius 12px |
| ·····`span.c70` sdpc__usp-icon ×4 | 40×40 |  | bg #dee9e0 | grid; cols 40px; rows 40px | radius 50% |
| ······`svg.c71` ×4 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden |  |
| ······`strong.c73` "Delivered in 10–14 days" ×4 | 171×20, 158×20, 202×20 (+1) | 15px/19.5px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ······`span.c74` "Packed in order of use" ×4 | 171×18, 158×18, 202×18 (+1) | 13px/18.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ··`div.c84` sdpc__toolbar | 1282×70 |  | pad 0 0 20px | flex; gap 16px; jc space-between; ai center | border b:1px solid #e4e2dd |
| ···`div.c85` sdpc__tabs | 673×44 |  |  | flex; gap 8px; ovf auto |  |
| ····`button.c86.ch2_77` sdpc__tab "All sizes" | 122×44 | 14px/14px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #194636; pad 10px 16px | flex; gap 8px; ai center | border 1px solid #194636; radius 999px; transition background 0.15s, border-color 0.15s, color 0.15s |
| ·····`span.c87` "24" | 27×22 | 12px/12px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #ffffff@.18; pad 0 6px | grid; cols 14.88px; rows 22px | radius 999px; pointer |
| ····`button.c88.ch2_81` sdpc__tab "Pressure-treated wood" ×3 | 222×44, 136×44, 169×44 | 14px/14px 400; ls 0.6px; c #20221d; ta center; ws nowrap | bg #ffffff; pad 10px 16px | flex; gap 8px; ai center | border 1px solid #e4e2dd; radius 999px; transition background 0.15s, border-color 0.15s, color 0.15s |
| ·····`span.c89` "15" ×3 | 24×22, 22×22 | 12px/12px 400; ls 0.6px; c #7a716b; ta center; ws nowrap | bg #f5f3ee; pad 0 6px | grid; cols 11.86px; rows 22px | radius 999px; pointer |
| ···`label.c93` sdpc__sort | 173×49 |  |  |  |  |
| ····`select.c94` | 173×49 | 14px/25.2px 400; c #20221d | bg #ffffff; bg-img url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2320221d' stroke-width='2'%3E%3Cpolyline points='6 9  / 14px auto @calc(100% - 14px) 50%; pad 11px 40px 11px 16px | inline-block; ovf clip | border 1px solid #e4e2dd; radius 999px |
| ·····`option` "Sort: Featured" ×5 | 0×0 | 14px/25.2px 400; c #20221d; ws nowrap | pad 0 2px 1px |  | pointer |
| ··`p.c95` sdpc__count "deck kits" | 1282×25 | 14px/25.2px 400; ls 0.6px; c #7a716b; ws nowrap | mar 18px 0 20px |  |  |
| ···`span.c8` "24" | 17×18 | 14px/25.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ··`div.c96` sdpc__grid | 1282×2631 |  |  | grid; cols repeat(4, 302.5px); gap 24px |  |
| ···`article.c97.ch2_109` sdpc-card ×24 | 303×400, 303×438 |  | bg #ffffff | flex column; relative; ovf hidden | border 1px solid #e4e2dd; radius 14px; transition box-shadow 0.2s, transform 0.2s, border-color 0.2s; pointer |
| ····`div.c98` sdpc-card__media ×24 | 301×188 |  | bg #f5f3ee | relative; ovf hidden | pointer |
| ·····`img.c99.ch2_113` sdpc-card__img ×24 | 301×188 |  | fit cover; obj-pos 50% 55% | absolute t0 r0 b0 l0; ovf clip | transition transform 0.5s, opacity 0.2s; pointer |
| ·····`div.c100` sdpc-card__badges ×24 | 82×24, 72×24, 160×24 |  |  | flex wrap; gap 6px; absolute t12px r206.53px b151.8px l12px | pointer |
| ······`span.c101` sdpc-badge.sdpc-badge--sale "Save $500" ×19 | 82×24 | 12px/12px 600; ls 0.4px; c #20221d; ws nowrap | bg #e9b949; pad 6px 10px |  | radius 999px; pointer |
| ····`div.c102` sdpc-card__body ×24 | 301×210, 301×248 |  | pad 18px 18px 20px | flex column; gap 10px | pointer |
| ·····`p.c103` sdpc-card__material "Pressure-treated wood" ×24 | 265×14 | 11px/14.3px 500; ls 1.5px; c #5c6862; tt uppercase; ws nowrap |  |  | pointer |
| ······`a.c22` sdpc-card__link "12×12 Wood Deck Kit" ×24 | 197×25, 203×25, 202×25 (+8) | 20px/24px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`ul.c106` sdpc-card__specs ×24 | 265×25 |  |  | flex wrap; gap 6px 16px | pointer |
| ······`li.c107` "144 sq ft" ×48 | 81×25, 136×25, 80×25 (+8) | 14px/25.2px 400; ls 0.6px; c #4f453f; ws nowrap |  | flex; gap 6px; ai center | pointer |
| ·······`svg.c108` ×24 | 18×18 | stroke #194636; fill #dee9e0; sw 1.6px |  | ovf hidden | pointer |
| ·······`svg.c110` ×24 | 16×16 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·····`div.c111` sdpc-card__foot ×18 | 265×78 |  | pad 14px 0 0 | flex; gap 12px; jc space-between; ai flow-end | border t:1px solid #e4e2dd; pointer |
| ······`div.c112` sdpc-card__price ×24 | 213×63, 71×40, 70×40 |  |  | flex wrap; gap 2px 8px; ai baseline | pointer |
| ·······`span.c113` sdpc-card__now "$4,399" ×24 | 73×40, 72×40, 71×40 (+5) | 22px/39.6px 600; ls 0.6px; c #20221d; ws nowrap |  |  | pointer |
| ········`s.c8` "$4,899" ×19 | 47×18, 45×18, 50×18 (+6) | 14px/25.2px 400; ls 0.6px; c #7a716b; td line-through auto #7a716b; ws nowrap |  |  | pointer |
| ·······`span.c115` sdpc-card__code "with code" ×19 | 213×22 | 12px/21.6px 400; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ········`b.c116` "WINTER" ×19 | 51×15 | 12px/21.6px 600; ls 0.8px; c #194636; ws nowrap |  |  | pointer |
| ······`span.c117.ch2_151` sdpc-card__cta ×24 | 40×40 |  | bg #194636 | grid; cols 40px; rows 40px | radius 50%; transition transform 0.2s, background 0.2s; pointer |
| ·······`svg.c118` ×24 | 18×18 | stroke #ffffff; fill none; sw 2px |  | ovf hidden | pointer |
| ·····`div.c145` sdpc-card__foot | 265×78 |  | pad 14px 0 0; mar 38px 0 0 | flex; gap 12px; jc space-between; ai flow-end | border t:1px solid #e4e2dd; pointer |
| ·····`div.c147` sdpc-card__swatches ×9 | 265×28 |  |  | flex; gap 6px; relative; z 2 | pointer |
| ······`button.c148` sdpc-swatch ×9 | 120×28 | 12px/normal 400; ls 0.6px; c #20221d; ta center; ws nowrap | bg #ffffff; pad 4px 10px 4px 4px | flex; gap 6px; ai center | border 1px solid #20221d; radius 999px |
| ·······`span.c149` sdpc-swatch__dot.sdpc-swatch__dot--amazon-gray ×9 | 18×18 |  | bg-img linear-gradient(135deg, rgb(167, 169, 168), rgb(127, 131, 130)) |  | radius 50%; shadow #000000@.12 0px 0px 0px 1px inset; pointer |
| ·······`span.c150` sdpc-swatch__name "Amazon Gray" ×9 | 80×15 | 12px/normal 400; ls 0.6px; c #20221d; ta center; ws nowrap |  |  | pointer |
| ······`button.c151` sdpc-swatch ×9 | 115×28 | 12px/normal 400; ls 0.6px; c #4f453f; ta center; ws nowrap | bg #ffffff; pad 4px 10px 4px 4px | flex; gap 6px; ai center | border 1px solid #e4e2dd; radius 999px |
| ·······`span.c152` sdpc-swatch__dot.sdpc-swatch__dot--forest-wood ×9 | 18×18 |  | bg-img linear-gradient(135deg, rgb(138, 98, 72), rgb(95, 65, 49)) |  | radius 50%; shadow #000000@.12 0px 0px 0px 1px inset; pointer |
| ·······`span.c153` sdpc-swatch__name "Forest Wood" ×9 | 75×15 | 12px/normal 400; ls 0.6px; c #4f453f; ta center; ws nowrap |  |  | pointer |
| ······`span.c170` sdpc-badge "Compact" ×6 | 72×24 | 12px/12px 500; ls 0.4px; c #20221d; ws nowrap | bg #ffffff@.92; pad 6px 10px |  | radius 999px; pointer |
| ·····`div.c173` sdpc-card__foot ×2 | 265×55 |  | pad 14px 0 0; mar 61.19px 0 0 | flex; gap 12px; jc space-between; ai flow-end | border t:1px solid #e4e2dd; pointer |
| ·····`div.c180` sdpc-card__foot ×3 | 265×55 |  | pad 14px 0 0; mar 23.19px 0 0 | flex; gap 12px; jc space-between; ai flow-end | border t:1px solid #e4e2dd; pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_85:hover` (×4 selectors) → `border-color: #194636;`
- `.q .ch2_1177:hover` (×24 selectors) → `border-color: #d3d0c8; box-shadow: #20221d@.1 0px 14px 32px; transform: translateY(-3px);`
- `.q .ch2_1063:hover .ch2_1067` (×24 selectors) → `transform: scale(1.04);`
- `.q .ch2_1177:hover .ch2_1211` (×24 selectors) → `background: #123426; transform: translate(3px);`


#### 20a · mobile 390 (MBySize)

Source: `MBySize.dc.html` `[data-sec="main"]` · board width 390px · region 390×11872px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` sdpc | 390×11872 |  | bg #faf9f6; pad 40px 0 64px |  |  |
| ··`header.c40` sdpc__header | 358×537 |  | mar 0 0 28px | flex column; gap 24px |  |
| ···`div.c41` sdpc__intro | 358×232 |  |  | flex column; gap 14px |  |
| ····`p.c42` "Shop by size" | 358×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ····`h1.c43` sdpc__title "Deck Kits by Size" | 358×33 | 30px/33px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`p.c45` "Every A-DIY deck kit, size by size…" | 358×154 | 18px/25.6px 400; ls 0.6px; c #4f453f |  |  |  |
| ···`ul.c46` sdpc__usps | 358×281 |  |  | grid; cols repeat(2, 175px); rows 137.203px 135.906px; gap 8px |  |
| ····`li.c47` sdpc__usp ×4 | 175×137, 175×136 |  | bg #ffffff; pad 14px | flex column; gap 10px; ai flow-start | border 1px solid #e4e2dd; radius 12px |
| ·····`span.c48` sdpc__usp-icon ×4 | 40×40 |  | bg #dee9e0 | grid; cols 40px; rows 40px | radius 50% |
| ······`svg.c49` ×4 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden |  |
| ······`strong.c51` "Delivered in 10–14 days" | 145×39 | 15px/19.5px 600; ls 0.6px; c #20221d |  |  |  |
| ······`span.c52` "Packed in order of use" | 145×18 | 13px/18.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ······`strong.c54` "Built with just a drill" ×3 | 145×20 | 15px/19.5px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ······`span.c55` "No cutting, no measuring" ×3 | 145×36 | 13px/18.2px 400; ls 0.6px; c #7a716b |  |  |  |
| ··`div.c57` sdpc__toolbar | 358×126 |  | pad 0 0 20px | flex column; gap 12px; jc space-between | border b:1px solid #e4e2dd |
| ···`div.c58` sdpc__tabs | 390×44 |  | pad 0 16px; mar 0 -16px | flex; gap 8px; ovf auto |  |
| ····`button.c59.ch2_77` sdpc__tab "All sizes" | 122×44 | 14px/14px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #194636; pad 10px 16px | flex; gap 8px; ai center | border 1px solid #194636; radius 999px; transition background 0.15s, border-color 0.15s, color 0.15s |
| ·····`span.c60` "24" | 27×22 | 12px/12px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #ffffff@.18; pad 0 6px | grid; cols 14.88px; rows 22px | radius 999px; pointer |
| ····`button.c61.ch2_81` sdpc__tab "Pressure-treated wood" ×3 | 222×44, 136×44, 169×44 | 14px/14px 400; ls 0.6px; c #20221d; ta center; ws nowrap | bg #ffffff; pad 10px 16px | flex; gap 8px; ai center | border 1px solid #e4e2dd; radius 999px; transition background 0.15s, border-color 0.15s, color 0.15s |
| ·····`span.c62` "15" ×3 | 24×22, 22×22 | 12px/12px 400; ls 0.6px; c #7a716b; ta center; ws nowrap | bg #f5f3ee; pad 0 6px | grid; cols 11.86px; rows 22px | radius 999px; pointer |
| ···`label.c66` sdpc__sort | 358×49 |  |  |  |  |
| ····`select.c67` | 358×49 | 14px/25.2px 400; c #20221d | bg #ffffff; bg-img url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2320221d' stroke-width='2'%3E%3Cpolyline points='6 9  / 14px auto @calc(100% - 14px) 50%; pad 11px 40px 11px 16px | inline-block; ovf clip | border 1px solid #e4e2dd; radius 999px |
| ·····`option` "Sort: Featured" ×5 | 0×0 | 14px/25.2px 400; c #20221d; ws nowrap | pad 0 2px 1px |  | pointer |
| ··`p.c68` sdpc__count "deck kits" | 358×25 | 14px/25.2px 400; ls 0.6px; c #7a716b; ws nowrap | mar 18px 0 20px |  |  |
| ···`span.c8` "24" | 17×18 | 14px/25.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ··`div.c69` sdpc__grid | 358×11014 |  |  | grid; cols 358px; gap 16px |  |
| ···`article.c70.ch2_109` sdpc-card ×24 | 358×434, 358×472, 358×411 |  | bg #ffffff | flex column; relative; ovf hidden | border 1px solid #e4e2dd; radius 14px; transition box-shadow 0.2s, transform 0.2s, border-color 0.2s; pointer |
| ····`div.c71` sdpc-card__media ×24 | 356×223 |  | bg #f5f3ee | relative; ovf hidden | pointer |
| ·····`img.c72.ch2_113` sdpc-card__img ×24 | 356×223 |  | fit cover; obj-pos 50% 55% | absolute t0 r0 b0 l0; ovf clip | transition transform 0.5s, opacity 0.2s; pointer |
| ·····`div.c73` sdpc-card__badges ×24 | 82×24, 72×24, 160×24 |  |  | flex wrap; gap 6px; absolute t12px r262.03px b186.5px l12px | pointer |
| ······`span.c74` sdpc-badge.sdpc-badge--sale "Save $500" ×19 | 82×24 | 12px/12px 600; ls 0.4px; c #20221d; ws nowrap | bg #e9b949; pad 6px 10px |  | radius 999px; pointer |
| ····`div.c75` sdpc-card__body ×24 | 356×210, 356×248, 356×187 |  | pad 18px 18px 20px | flex column; gap 10px | pointer |
| ·····`p.c76` sdpc-card__material "Pressure-treated wood" ×24 | 320×14 | 11px/14.3px 500; ls 1.5px; c #5c6862; tt uppercase; ws nowrap |  |  | pointer |
| ······`a.c78` sdpc-card__link "12×12 Wood Deck Kit" ×24 | 197×25, 203×25, 202×25 (+8) | 20px/24px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`ul.c80` sdpc-card__specs ×24 | 320×25 |  |  | flex wrap; gap 6px 16px | pointer |
| ······`li.c81` "144 sq ft" ×48 | 81×25, 136×25, 80×25 (+8) | 14px/25.2px 400; ls 0.6px; c #4f453f; ws nowrap |  | flex; gap 6px; ai center | pointer |
| ·······`svg.c82` ×24 | 18×18 | stroke #194636; fill #dee9e0; sw 1.6px |  | ovf hidden | pointer |
| ·······`svg.c84` ×24 | 16×16 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·····`div.c85` sdpc-card__foot ×24 | 320×78, 320×55 |  | pad 14px 0 0 | flex; gap 12px; jc space-between; ai flow-end | border t:1px solid #e4e2dd; pointer |
| ······`div.c86` sdpc-card__price ×24 | 246×63, 244×63, 247×63 (+11) |  |  | flex wrap; gap 2px 8px; ai baseline | pointer |
| ·······`span.c87` sdpc-card__now "$4,399" ×24 | 73×40, 72×40, 71×40 (+5) | 22px/39.6px 600; ls 0.6px; c #20221d; ws nowrap |  |  | pointer |
| ········`s.c8` "$4,899" ×19 | 47×18, 45×18, 50×18 (+6) | 14px/25.2px 400; ls 0.6px; c #7a716b; td line-through auto #7a716b; ws nowrap |  |  | pointer |
| ·······`span.c89` sdpc-card__code "with code" ×19 | 246×22, 244×22, 247×22 (+9) | 12px/21.6px 400; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ········`b.c90` "WINTER" ×19 | 51×15 | 12px/21.6px 600; ls 0.8px; c #194636; ws nowrap |  |  | pointer |
| ······`span.c91.ch2_151` sdpc-card__cta ×24 | 40×40 |  | bg #194636 | grid; cols 40px; rows 40px | radius 50%; transition transform 0.2s, background 0.2s; pointer |
| ·······`svg.c92` ×24 | 18×18 | stroke #ffffff; fill none; sw 2px |  | ovf hidden | pointer |
| ·····`div.c136` sdpc-card__swatches ×9 | 320×28 |  |  | flex; gap 6px; relative; z 2 | pointer |
| ······`button.c137` sdpc-swatch ×9 | 120×28 | 12px/normal 400; ls 0.6px; c #20221d; ta center; ws nowrap | bg #ffffff; pad 4px 10px 4px 4px | flex; gap 6px; ai center | border 1px solid #20221d; radius 999px |
| ·······`span.c138` sdpc-swatch__dot.sdpc-swatch__dot--amazon-gray ×9 | 18×18 |  | bg-img linear-gradient(135deg, rgb(167, 169, 168), rgb(127, 131, 130)) |  | radius 50%; shadow #000000@.12 0px 0px 0px 1px inset; pointer |
| ·······`span.c139` sdpc-swatch__name "Amazon Gray" ×9 | 80×15 | 12px/normal 400; ls 0.6px; c #20221d; ta center; ws nowrap |  |  | pointer |
| ······`button.c140` sdpc-swatch ×9 | 115×28 | 12px/normal 400; ls 0.6px; c #4f453f; ta center; ws nowrap | bg #ffffff; pad 4px 10px 4px 4px | flex; gap 6px; ai center | border 1px solid #e4e2dd; radius 999px |
| ·······`span.c141` sdpc-swatch__dot.sdpc-swatch__dot--forest-wood ×9 | 18×18 |  | bg-img linear-gradient(135deg, rgb(138, 98, 72), rgb(95, 65, 49)) |  | radius 50%; shadow #000000@.12 0px 0px 0px 1px inset; pointer |
| ·······`span.c142` sdpc-swatch__name "Forest Wood" ×9 | 75×15 | 12px/normal 400; ls 0.6px; c #4f453f; ta center; ws nowrap |  |  | pointer |
| ······`span.c174` sdpc-badge "Compact" ×6 | 72×24 | 12px/12px 500; ls 0.4px; c #20221d; ws nowrap | bg #ffffff@.92; pad 6px 10px |  | radius 999px; pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_85:hover` (×4 selectors) → `border-color: #194636;`
- `.q .ch2_1177:hover` (×24 selectors) → `border-color: #d3d0c8; box-shadow: #20221d@.1 0px 14px 32px; transform: translateY(-3px);`
- `.q .ch2_1063:hover .ch2_1067` (×24 selectors) → `transform: scale(1.04);`
- `.q .ch2_1177:hover .ch2_1211` (×24 selectors) → `background: #123426; transform: translate(3px);`


#### 20a · desktop 1440 (MaterialPage `main`)

Source: `MaterialPage.dc.html` `[data-sec="main"]` · board width 1440px · region 1440×2273px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` sdpc | 1440×2273 |  | bg #faf9f6; pad 56px 0 88px |  |  |
| ··`header.c62` sdpc__header | 1282×319 |  | mar 0 0 40px | flex column; gap 32px |  |
| ···`div.c63` sdpc__intro | 760×213 |  |  | flex column; gap 14px |  |
| ·····`a.c65` sdpc__eyebrow-link "Shop by material" | 143×16 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ····`h1.c66` sdpc__title "Pressure-Treated Wood Deck Kits" | 760×53 | 48px/52.8px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`p.c68` "Build your own pressure-treated wo…" | 760×115 | 18px/28.8px 400; ls 0.6px; c #4f453f |  |  |  |
| ···`ul.c69` sdpc__usps | 1282×74 |  |  | grid; cols repeat(4, 311.5px); rows 74px; gap 12px |  |
| ····`li.c70` sdpc__usp ×4 | 312×74 |  | bg #ffffff; pad 16px 18px | flex; gap 14px; ai center | border 1px solid #e4e2dd; radius 12px |
| ·····`span.c71` sdpc__usp-icon ×4 | 40×40 |  | bg #dee9e0 | grid; cols 40px; rows 40px | radius 50% |
| ······`svg.c72` ×4 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden |  |
| ······`strong.c74` "Delivered in 10–14 days" ×4 | 171×20, 158×20, 202×20 (+1) | 15px/19.5px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ······`span.c75` "Packed in order of use" ×4 | 171×18, 158×18, 202×18 (+1) | 13px/18.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ··`div.c85` sdpc__toolbar | 1282×70 |  | pad 0 0 20px | flex; gap 16px; jc space-between; ai center | border b:1px solid #e4e2dd |
| ···`div.c86` sdpc__tabs | 295×44 |  |  | flex; gap 8px; ovf auto |  |
| ····`button.c87.ch2_79` sdpc__tab "All sizes" | 119×44 | 14px/14px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #194636; pad 10px 16px | flex; gap 8px; ai center | border 1px solid #194636; radius 999px; transition background 0.15s, border-color 0.15s, color 0.15s |
| ·····`span.c88` "15" | 24×22 | 12px/12px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #ffffff@.18; pad 0 6px | grid; cols 11.86px; rows 22px | radius 999px; pointer |
| ····`button.c89.ch2_83` sdpc__tab "Compact series" | 169×44 | 14px/14px 400; ls 0.6px; c #20221d; ta center; ws nowrap | bg #ffffff; pad 10px 16px | flex; gap 8px; ai center | border 1px solid #e4e2dd; radius 999px; transition background 0.15s, border-color 0.15s, color 0.15s |
| ·····`span.c90` "6" | 22×22 | 12px/12px 400; ls 0.6px; c #7a716b; ta center; ws nowrap | bg #f5f3ee; pad 0 6px | grid; cols 10px; rows 22px | radius 999px; pointer |
| ···`label.c91` sdpc__sort | 173×49 |  |  |  |  |
| ····`select.c92` | 173×49 | 14px/25.2px 400; c #20221d | bg #ffffff; bg-img url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2320221d' stroke-width='2'%3E%3Cpolyline points='6 9  / 14px auto @calc(100% - 14px) 50%; pad 11px 40px 11px 16px | inline-block; ovf clip | border 1px solid #e4e2dd; radius 999px |
| ·····`option` "Sort: Featured" ×5 | 0×0 | 14px/25.2px 400; c #20221d; ws nowrap | pad 0 2px 1px |  | pointer |
| ··`p.c93` sdpc__count "deck kits" | 1282×25 | 14px/25.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ···`span.c8` "15" | 14×18 | 14px/25.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ··`div.c94` sdpc__grid | 1282×1675 |  |  | grid; cols repeat(4, 302.5px); rows 400.766px 400.766px 400.766px 400.766px; gap 24px |  |
| ···`article.c95.ch2_103` sdpc-card ×15 | 303×401 |  | bg #ffffff | flex column; relative; ovf hidden | border 1px solid #e4e2dd; radius 14px; transition box-shadow 0.2s, transform 0.2s, border-color 0.2s; pointer |
| ····`div.c96` sdpc-card__media ×15 | 301×188 |  | bg #f5f3ee | relative; ovf hidden | pointer |
| ·····`img.c97.ch2_107` sdpc-card__img ×15 | 301×188 |  | fit cover; obj-pos 50% 55% | absolute t0 r0 b0 l0; ovf clip | transition transform 0.5s, opacity 0.2s; pointer |
| ·····`div.c98` sdpc-card__badges ×15 | 82×24, 72×24, 160×24 |  |  | flex wrap; gap 6px; absolute t12px r206.53px b151.8px l12px | pointer |
| ······`span.c99` sdpc-badge.sdpc-badge--sale "Save $500" ×10 | 82×24 | 12px/12px 600; ls 0.4px; c #20221d; ws nowrap | bg #e9b949; pad 6px 10px |  | radius 999px; pointer |
| ····`div.c100` sdpc-card__body ×15 | 301×211 |  | pad 18px 18px 20px | flex column; gap 10px | pointer |
| ·····`p.c101` sdpc-card__material "Pressure-treated wood" ×15 | 265×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  |  | pointer |
| ······`a.c22` sdpc-card__link "12×12 Wood Deck Kit" ×15 | 197×25, 203×25, 202×25 (+3) | 20px/24px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`ul.c104` sdpc-card__specs ×15 | 265×25 |  |  | flex wrap; gap 6px 16px | pointer |
| ······`li.c105` "144 sq ft" ×30 | 81×25, 136×25, 80×25 (+8) | 14px/25.2px 400; ls 0.6px; c #4f453f; ws nowrap |  | flex; gap 6px; ai center | pointer |
| ·······`svg.c106` ×15 | 18×18 | stroke #194636; fill #dee9e0; sw 1.6px |  | ovf hidden | pointer |
| ·······`svg.c108` ×15 | 16×16 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·····`div.c109` sdpc-card__foot ×10 | 265×78 |  | pad 14px 0 0 | flex; gap 12px; jc space-between; ai flow-end | border t:1px solid #e4e2dd; pointer |
| ······`div.c110` sdpc-card__price ×15 | 213×63, 71×40, 70×40 |  |  | flex wrap; gap 2px 8px; ai baseline | pointer |
| ·······`span.c111` sdpc-card__now "$4,399" ×15 | 73×40, 72×40, 71×40 (+2) | 22px/39.6px 600; ls 0.6px; c #20221d; ws nowrap |  |  | pointer |
| ········`s.c8` "$4,899" ×10 | 47×18, 45×18, 50×18 (+2) | 14px/25.2px 400; ls 0.6px; c #7a716b; td line-through auto #7a716b; ws nowrap |  |  | pointer |
| ·······`span.c113` sdpc-card__code "with code" ×10 | 213×22 | 12px/21.6px 400; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ········`b.c114` "WINTER" ×10 | 51×15 | 12px/21.6px 600; ls 0.8px; c #194636; ws nowrap |  |  | pointer |
| ······`span.c115.ch2_145` sdpc-card__cta ×15 | 40×40 |  | bg #194636 | grid; cols 40px; rows 40px | radius 50%; transition transform 0.2s, background 0.2s; pointer |
| ·······`svg.c116` ×15 | 18×18 | stroke #ffffff; fill none; sw 2px |  | ovf hidden | pointer |
| ······`span.c142` sdpc-badge "Compact" ×6 | 72×24 | 12px/12px 500; ls 0.4px; c #20221d; ws nowrap | bg #ffffff@.92; pad 6px 10px |  | radius 999px; pointer |
| ·····`div.c145` sdpc-card__foot ×5 | 265×55 |  | pad 14px 0 0; mar 23.19px 0 0 | flex; gap 12px; jc space-between; ai flow-end | border t:1px solid #e4e2dd; pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_83:hover` (×2 selectors) → `border-color: #194636;`
- `.q .ch2_631:hover` (×15 selectors) → `border-color: #d3d0c8; box-shadow: #20221d@.1 0px 14px 32px; transform: translateY(-3px);`
- `.q .ch2_241:hover .ch2_245` (×15 selectors) → `transform: scale(1.04);`
- `.q .ch2_287:hover .ch2_329` (×15 selectors) → `background: #123426; transform: translate(3px);`


#### 20a · mobile 390 (MMaterialPage `main`)

Source: `MMaterialPage.dc.html` `[data-sec="main"]` · board width 390px · region 390×7570px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` sdpc | 390×7570 |  | bg #faf9f6; pad 40px 0 64px |  |  |
| ··`header.c40` sdpc__header | 358×646 |  | mar 0 0 28px | flex column; gap 24px |  |
| ···`div.c41` sdpc__intro | 358×341 |  |  | flex column; gap 14px |  |
| ·····`a.c43` sdpc__eyebrow-link "Shop by material" | 143×16 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ····`h1.c44` sdpc__title "Pressure-Treated Wood Deck Kits" | 358×66 | 30px/33px 600; ls 0.6px; c #20221d |  |  |  |
| ·····`p.c46` "Build your own pressure-treated wo…" | 358×230 | 18px/25.6px 400; ls 0.6px; c #4f453f |  |  |  |
| ···`ul.c47` sdpc__usps | 358×281 |  |  | grid; cols repeat(2, 175px); rows 137.203px 135.906px; gap 8px |  |
| ····`li.c48` sdpc__usp ×4 | 175×137, 175×136 |  | bg #ffffff; pad 14px | flex column; gap 10px; ai flow-start | border 1px solid #e4e2dd; radius 12px |
| ·····`span.c49` sdpc__usp-icon ×4 | 40×40 |  | bg #dee9e0 | grid; cols 40px; rows 40px | radius 50% |
| ······`svg.c50` ×4 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden |  |
| ······`strong.c52` "Delivered in 10–14 days" | 145×39 | 15px/19.5px 600; ls 0.6px; c #20221d |  |  |  |
| ······`span.c53` "Packed in order of use" | 145×18 | 13px/18.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ······`strong.c55` "Built with just a drill" ×3 | 145×20 | 15px/19.5px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ······`span.c56` "No cutting, no measuring" ×3 | 145×36 | 13px/18.2px 400; ls 0.6px; c #7a716b |  |  |  |
| ··`div.c58` sdpc__toolbar | 358×126 |  | pad 0 0 20px | flex column; gap 12px; jc space-between | border b:1px solid #e4e2dd |
| ···`div.c59` sdpc__tabs | 390×44 |  | pad 0 16px; mar 0 -16px | flex; gap 8px; ovf auto |  |
| ····`button.c60.ch2_79` sdpc__tab "All sizes" | 119×44 | 14px/14px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #194636; pad 10px 16px | flex; gap 8px; ai center | border 1px solid #194636; radius 999px; transition background 0.15s, border-color 0.15s, color 0.15s |
| ·····`span.c61` "15" | 24×22 | 12px/12px 400; ls 0.6px; c #ffffff; ta center; ws nowrap | bg #ffffff@.18; pad 0 6px | grid; cols 11.86px; rows 22px | radius 999px; pointer |
| ····`button.c62.ch2_83` sdpc__tab "Compact series" | 169×44 | 14px/14px 400; ls 0.6px; c #20221d; ta center; ws nowrap | bg #ffffff; pad 10px 16px | flex; gap 8px; ai center | border 1px solid #e4e2dd; radius 999px; transition background 0.15s, border-color 0.15s, color 0.15s |
| ·····`span.c63` "6" | 22×22 | 12px/12px 400; ls 0.6px; c #7a716b; ta center; ws nowrap | bg #f5f3ee; pad 0 6px | grid; cols 10px; rows 22px | radius 999px; pointer |
| ···`label.c64` sdpc__sort | 358×49 |  |  |  |  |
| ····`select.c65` | 358×49 | 14px/25.2px 400; c #20221d | bg #ffffff; bg-img url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2320221d' stroke-width='2'%3E%3Cpolyline points='6 9  / 14px auto @calc(100% - 14px) 50%; pad 11px 40px 11px 16px | inline-block; ovf clip | border 1px solid #e4e2dd; radius 999px |
| ·····`option` "Sort: Featured" ×5 | 0×0 | 14px/25.2px 400; c #20221d; ws nowrap | pad 0 2px 1px |  | pointer |
| ··`p.c66` sdpc__count "deck kits" | 358×25 | 14px/25.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ···`span.c8` "15" | 14×18 | 14px/25.2px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ··`div.c67` sdpc__grid | 358×6640 |  |  | grid; cols 358px; gap 16px |  |
| ···`article.c68.ch2_103` sdpc-card ×15 | 358×436, 358×412 |  | bg #ffffff | flex column; relative; ovf hidden | border 1px solid #e4e2dd; radius 14px; transition box-shadow 0.2s, transform 0.2s, border-color 0.2s; pointer |
| ····`div.c69` sdpc-card__media ×15 | 356×223 |  | bg #f5f3ee | relative; ovf hidden | pointer |
| ·····`img.c70.ch2_107` sdpc-card__img ×15 | 356×223 |  | fit cover; obj-pos 50% 55% | absolute t0 r0 b0 l0; ovf clip | transition transform 0.5s, opacity 0.2s; pointer |
| ·····`div.c71` sdpc-card__badges ×15 | 82×24, 72×24, 160×24 |  |  | flex wrap; gap 6px; absolute t12px r262.03px b186.5px l12px | pointer |
| ······`span.c72` sdpc-badge.sdpc-badge--sale "Save $500" ×10 | 82×24 | 12px/12px 600; ls 0.4px; c #20221d; ws nowrap | bg #e9b949; pad 6px 10px |  | radius 999px; pointer |
| ····`div.c73` sdpc-card__body ×15 | 356×211, 356×188 |  | pad 18px 18px 20px | flex column; gap 10px | pointer |
| ·····`p.c74` sdpc-card__material "Pressure-treated wood" ×15 | 320×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  |  | pointer |
| ······`a.c76` sdpc-card__link "12×12 Wood Deck Kit" ×15 | 197×25, 203×25, 202×25 (+3) | 20px/24px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`ul.c78` sdpc-card__specs ×15 | 320×25 |  |  | flex wrap; gap 6px 16px | pointer |
| ······`li.c79` "144 sq ft" ×30 | 81×25, 136×25, 80×25 (+8) | 14px/25.2px 400; ls 0.6px; c #4f453f; ws nowrap |  | flex; gap 6px; ai center | pointer |
| ·······`svg.c80` ×15 | 18×18 | stroke #194636; fill #dee9e0; sw 1.6px |  | ovf hidden | pointer |
| ·······`svg.c82` ×15 | 16×16 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·····`div.c83` sdpc-card__foot ×15 | 320×78, 320×55 |  | pad 14px 0 0 | flex; gap 12px; jc space-between; ai flow-end | border t:1px solid #e4e2dd; pointer |
| ······`div.c84` sdpc-card__price ×15 | 246×63, 244×63, 247×63 (+6) |  |  | flex wrap; gap 2px 8px; ai baseline | pointer |
| ·······`span.c85` sdpc-card__now "$4,399" ×15 | 73×40, 72×40, 71×40 (+2) | 22px/39.6px 600; ls 0.6px; c #20221d; ws nowrap |  |  | pointer |
| ········`s.c8` "$4,899" ×10 | 47×18, 45×18, 50×18 (+2) | 14px/25.2px 400; ls 0.6px; c #7a716b; td line-through auto #7a716b; ws nowrap |  |  | pointer |
| ·······`span.c87` sdpc-card__code "with code" ×10 | 246×22, 244×22, 247×22 (+4) | 12px/21.6px 400; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ········`b.c88` "WINTER" ×10 | 51×15 | 12px/21.6px 600; ls 0.8px; c #194636; ws nowrap |  |  | pointer |
| ······`span.c89.ch2_145` sdpc-card__cta ×15 | 40×40 |  | bg #194636 | grid; cols 40px; rows 40px | radius 50%; transition transform 0.2s, background 0.2s; pointer |
| ·······`svg.c90` ×15 | 18×18 | stroke #ffffff; fill none; sw 2px |  | ovf hidden | pointer |
| ······`span.c133` sdpc-badge "Compact" ×6 | 72×24 | 12px/12px 500; ls 0.4px; c #20221d; ws nowrap | bg #ffffff@.92; pad 6px 10px |  | radius 999px; pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_83:hover` (×2 selectors) → `border-color: #194636;`
- `.q .ch2_631:hover` (×15 selectors) → `border-color: #d3d0c8; box-shadow: #20221d@.1 0px 14px 32px; transform: translateY(-3px);`
- `.q .ch2_241:hover .ch2_245` (×15 selectors) → `transform: scale(1.04);`
- `.q .ch2_287:hover .ch2_329` (×15 selectors) → `background: #123426; transform: translate(3px);`


**20a material variant**

- **MaterialComp** (`MaterialComp.dc.html` `main`, 1440×1991px): 7 style signatures not in `MaterialPage`, 4 of `MaterialPage`'s absent.
  - new: `div.c107` {"disp":"flex","gap":"6px","pos":"relative","z":"2","cur":"pointer"}
  - new: `button.c108` {"font":"12px/normal 400","ls":"0.6px","color":"#20221d","ta":"center","ws":"nowrap","bg":"#ffffff","pad":"4px 10px 4px 4px","bd":"1px solid #20221d","rad":"999px","disp":"flex","ai":"center","gap":"6px"}
  - new: `span.c109` {"bgi":"linear-gradient(135deg, rgb(167, 169, 168), rgb(127, 131, 130))","rad":"50%","sh":"#000000@.12 0px 0px 0px 1px inset","cur":"pointer"}
  - new: `span.c110` "Amazon Gray" {"font":"12px/normal 400","ls":"0.6px","color":"#20221d","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `button.c111` {"font":"12px/normal 400","ls":"0.6px","color":"#4f453f","ta":"center","ws":"nowrap","bg":"#ffffff","pad":"4px 10px 4px 4px","bd":"1px solid #e4e2dd","rad":"999px","disp":"flex","ai":"center","gap":"6px"}
  - new: `span.c112` {"bgi":"linear-gradient(135deg, rgb(138, 98, 72), rgb(95, 65, 49))","rad":"50%","sh":"#000000@.12 0px 0px 0px 1px inset","cur":"pointer"}
  - new: `span.c113` "Forest Wood" {"font":"12px/normal 400","ls":"0.6px","color":"#4f453f","ta":"center","ws":"nowrap","cur":"pointer"}


**20a BySize vs material (desktop)**

- **MaterialPage** (`MaterialPage.dc.html` `main`, 1440×2273px): 3 style signatures not in `BySize`, 12 of `BySize`'s absent. Same-text element deltas:
  - `span` "15": c: #7a716b → #ffffff; bg: #f5f3ee → #ffffff@.18
  - `p` "deck kits": mar: 18px 0 20px → –
  - `span` "15": font: 12px/12px 400 → 14px/25.2px 400; ta: center → –; bg: #f5f3ee → –; pad: 0 6px → –; radius: 999px → –; disp: grid → –; cols: 11.86px → –; rows: 22px → –; cur: pointer → –
  - `p` "Pressure-treated wood": font: 11px/14.3px 500 → 12px/15.6px 500; c: #5c6862 → #194636
  - new: `a.c65` "Shop by material" {"font":"13px/16.9px 500","ls":"1.6px","color":"#194636","tt":"uppercase","ws":"nowrap"}
  - new: `p.c93` "deck kits" {"font":"14px/25.2px 400","ls":"0.6px","color":"#7a716b","ws":"nowrap"}
  - new: `p.c101` "Pressure-treated wood" {"font":"12px/15.6px 500","ls":"1.5px","color":"#194636","tt":"uppercase","ws":"nowrap","cur":"pointer"}


#### 20b · desktop 1440 (MaterialPage `sizes`)

Source: `MaterialPage.dc.html` `[data-sec="sizes"]` · board width 1440px · region 1440×1236px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c175` | 1440×1236 |  | bg #faf9f6; pad 112px 0 |  |  |
| ·`div.c176` | 1282×1012 |  | mar 0 79px | flex column; gap 48px |  |
| ··`div.c177` | 880×155 |  |  | flex column; gap 16px |  |
| ···`p.c178` "Find your fit" | 880×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h2.c179` "Shop Pressure-Treated Deck Kits by…" | 880×48 | 40px/48px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ···`p.c180` "Every size has its own page: what …" | 880×58 | 18px/28.8px 400; ls 0.6px; c #4f453f |  |  |  |
| ··`div.c181` ×2 | 1282×342, 1282×234 |  |  | flex column; gap 18px |  |
| ···`h3.c182` "Standard series" ×2 | 1282×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  | flex; gap 16px; ai center |  |
| ····`i.c183` ×2 | 1140×1, 1148×1 |  | bg #e4e2dd |  |  |
| ···`div.c184` ×2 | 1282×308, 1282×200 |  |  | grid; cols repeat(3, 416.64px); rows 92px 92px 92px; gap 16px |  |
| ····`a.c185.ch4_23` ×15 | 417×92 |  | bg #ffffff; pad 18px 22px | flex; gap 20px; ai center | border 1px solid #e4e2dd; radius 12px; transition border-color 0.15s, box-shadow 0.15s |
| ······`svg.c187` ×15 | 90×54 | stroke #c4a484; fill #f1e6d6; sw 1.2px |  | ovf hidden | pointer |
| ·····`span.c188` ×15 | 211×46 |  |  | flex column; gap 3px | pointer |
| ······`span.c189` "12 × 12" ×15 | 211×26 | 24px/26.4px 500; ls 0.3px; c #20221d; ws nowrap |  |  | pointer |
| ······`span.c190` "144 sq ft" ×15 | 211×17 | 13px/16.9px 400; ls 0.6px; c #7a716b; ws nowrap |  |  | pointer |
| ·····`span.c191` ×15 | 30×30 |  |  | flex; jc center; ai center | border 1px solid #e4e2dd; radius 50%; pointer |
| ······`svg.c192` ×15 | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ··`div.c200` | 1282×138 |  | bg #194636; pad 36px 44px | flex; gap 32px; jc space-between; ai center | radius 12px |
| ···`div.c201` | 1009×66 |  |  | flex column; gap 8px |  |
| ····`h3.c202` "Don’t see your size? We build many…" | 1009×34 | 28px/33.6px 600; ls 0.6px; c #ffffff; ws nowrap |  |  |  |
| ····`p.c203` "Plenty of sizes aren’t listed here…" | 1009×25 | 16px/24.8px 400; ls 0.6px; c #cfd9d3; ws nowrap |  |  |  |
| ···`a.c204.ch4_292` "Chat now" | 153×53 | 15px/15px 400; ls 1px; c #20221d; tt uppercase; ws nowrap | bg #ffffff; pad 18px 32px | flex; gap 10px; jc center; ai center | border 1px solid #20221d; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch4_292:hover` → `background: #123426; border-color: #123426; color: #ffffff;`
- `.q .ch4_292:hover` → `background: #20221d; border-color: #20221d; color: #ffffff;`
- `.q .ch4_23:hover` (×15 selectors) → `border-color: #194636; box-shadow: #194636@.08 0px 2px 10px;`


#### 20b · mobile 390 (MMaterialPage)

Source: `MMaterialPage.dc.html` `[data-sec="sizes"]` · board width 390px · region 390×2479px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c170` | 390×2480 |  | bg #faf9f6; pad 72px 0 |  |  |
| ·`div.c171` | 342×2336 |  | mar 0 24px | flex column; gap 48px |  |
| ··`div.c172` | 342×246 |  |  | flex column; gap 16px |  |
| ···`p.c173` "Find your fit" | 342×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h2.c174` "Shop Pressure-Treated Deck Kits by…" | 342×115 | 32px/38.4px 600; ls 0.6px; c #20221d |  |  |  |
| ···`p.c175` "Every size has its own page: what …" | 342×82 | 17px/27.2px 400; ls 0.6px; c #4f453f |  |  |  |
| ··`div.c176` ×2 | 342×990, 342×666 |  |  | flex column; gap 18px |  |
| ···`h3.c177` "Standard series" ×2 | 342×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  | flex; gap 16px; ai center |  |
| ····`i.c178` ×2 | 200×1, 208×1 |  | bg #e4e2dd |  |  |
| ···`div.c179` ×2 | 342×956, 342×632 |  |  | grid; cols 342px; gap 16px |  |
| ····`a.c180.ch4_23` ×15 | 342×92 |  | bg #ffffff; pad 18px 22px | flex; gap 20px; ai center | border 1px solid #e4e2dd; radius 12px; transition border-color 0.15s, box-shadow 0.15s |
| ······`svg.c182` ×15 | 90×54 | stroke #c4a484; fill #f1e6d6; sw 1.2px |  | ovf hidden | pointer |
| ·····`span.c183` ×15 | 136×46 |  |  | flex column; gap 3px | pointer |
| ······`span.c184` "12 × 12" ×15 | 136×26 | 24px/26.4px 500; ls 0.3px; c #20221d; ws nowrap |  |  | pointer |
| ······`span.c185` "144 sq ft" ×15 | 136×17 | 13px/16.9px 400; ls 0.6px; c #7a716b; ws nowrap |  |  | pointer |
| ·····`span.c186` ×15 | 30×30 |  |  | flex; jc center; ai center | border 1px solid #e4e2dd; radius 50%; pointer |
| ······`svg.c187` ×15 | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ··`div.c191` | 342×291 |  | bg #194636; pad 28px 24px | flex column; gap 32px; jc space-between; ai flow-start | radius 12px |
| ···`div.c192` | 294×150 |  |  | flex column; gap 8px |  |
| ····`h3.c193` "Don’t see your size? We build many…" | 294×67 | 28px/33.6px 600; ls 0.6px; c #ffffff |  |  |  |
| ····`p.c194` "Plenty of sizes aren’t listed here…" | 294×74 | 18px/24.8px 400; ls 0.6px; c #cfd9d3 |  |  |  |
| ···`a.c195.ch4_292` "Chat now" | 153×53 | 15px/15px 400; ls 1px; c #20221d; tt uppercase; ws nowrap | bg #ffffff; pad 18px 32px | flex; gap 10px; jc center; ai center | border 1px solid #20221d; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch4_292:hover` → `background: #123426; border-color: #123426; color: #ffffff;`
- `.q .ch4_292:hover` → `background: #20221d; border-color: #20221d; color: #ffffff;`
- `.q .ch4_23:hover` (×15 selectors) → `border-color: #194636; box-shadow: #194636@.08 0px 2px 10px;`


#### 20b · desktop 1440 · current-page mode (SizePage `sizes`)

Source: `SizePage.dc.html` `[data-sec="sizes"]` · board width 1440px · region 1440×1322px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c154` | 1440×1322 |  | bg #faf9f6; pad 112px 0 |  |  |
| ·`div.c155` | 1282×1098 |  | mar 0 79px | flex column; gap 48px |  |
| ··`div.c156` | 880×155 |  |  | flex column; gap 16px |  |
| ···`p.c118` "Every backyard has a fit" | 880×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h2.c119` "Explore Other Pressure-Treated Dec…" | 880×48 | 40px/48px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ···`p.c157` "Looking for something bigger or sm…" | 880×58 | 18px/28.8px 400; ls 0.6px; c #4f453f |  |  |  |
| ··`div.c158` ×2 | 1282×342, 1282×234 |  |  | flex column; gap 18px |  |
| ···`h3.c159` "Standard series" ×2 | 1282×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  | flex; gap 16px; ai center |  |
| ····`i.c160` ×2 | 1140×1, 1148×1 |  | bg #e4e2dd |  |  |
| ···`div.c161` ×2 | 1282×308, 1282×200 |  |  | grid; cols repeat(3, 416.64px); rows 92px 92px 92px; gap 16px |  |
| ····`div.c162` | 417×92 |  | bg #194636; pad 18px 22px | flex; gap 20px; ai center | border 1px solid #194636; radius 12px; transition border-color 0.15s, box-shadow 0.15s |
| ······`svg.c164` | 90×54 | stroke #e9b949; fill #e9b949@.14; sw 1.2px |  | ovf hidden |  |
| ·····`span.c165` | 176×46 |  |  | flex column; gap 3px |  |
| ······`span.c166` "12 × 12" | 176×26 | 24px/26.4px 500; ls 0.3px; c #ffffff; ws nowrap |  |  |  |
| ······`span.c167` "144 sq ft" | 176×17 | 13px/16.9px 400; ls 0.6px; c #cfd9d3; ws nowrap |  |  |  |
| ·····`span.c168` "This page" | 64×12 | 10px/12px 600; ls 1.6px; c #e9b949; tt uppercase; ws nowrap |  |  |  |
| ····`a.c169.ch7_38` ×14 | 417×92 |  | bg #ffffff; pad 18px 22px | flex; gap 20px; ai center | border 1px solid #e4e2dd; radius 12px; transition border-color 0.15s, box-shadow 0.15s |
| ······`svg.c164` ×14 | 90×54 | stroke #c4a484; fill #f1e6d6; sw 1.2px |  | ovf hidden | pointer |
| ·····`span.c170` ×14 | 211×46 |  |  | flex column; gap 3px | pointer |
| ······`span.c171` "12 × 18" ×14 | 211×26 | 24px/26.4px 500; ls 0.3px; c #20221d; ws nowrap |  |  | pointer |
| ······`span.c172` "216 sq ft" ×14 | 211×17 | 13px/16.9px 400; ls 0.6px; c #7a716b; ws nowrap |  |  | pointer |
| ·····`span.c173` ×14 | 30×30 |  |  | flex; jc center; ai center | border 1px solid #e4e2dd; radius 50%; pointer |
| ······`svg.c73` ×14 | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ···`a.c182` "See all Pressure-Treated deck kits" | 258×34 | 14px/14px 500; ls 0.6px; c #194636; ta center; td underline auto #194636; ws nowrap | pad 10px 4px | inline-flex; gap 8px; ai center |  |
| ····`svg.c183` | 14×14 | stroke #194636; fill none; sw 1.6px |  | ovf hidden | pointer |
| ··`div.c184` | 1282×138 |  | bg #194636; pad 36px 44px | flex; gap 32px; jc space-between; ai center | radius 12px |
| ···`div.c185` | 1009×66 |  |  | flex column; gap 8px |  |
| ····`h3.c186` "Don’t see your size? We build many…" | 1009×34 | 28px/33.6px 600; ls 0.6px; c #ffffff; ws nowrap |  |  |  |
| ····`p.c187` "Plenty of sizes aren’t listed here…" | 1009×25 | 16px/24.8px 400; ls 0.6px; c #cfd9d3; ws nowrap |  |  |  |
| ···`a.c188.ch7_296` "Chat now" | 153×53 | 15px/15px 400; ls 1px; c #20221d; tt uppercase; ws nowrap | bg #ffffff; pad 18px 32px | flex; gap 10px; jc center; ai center | border 1px solid #20221d; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch7_296:hover` → `background: #123426; border-color: #123426; color: #ffffff;`
- `.q .ch7_296:hover` → `background: #20221d; border-color: #20221d; color: #ffffff;`
- `.q .ch7_248:hover` (×14 selectors) → `border-color: #194636; box-shadow: #194636@.08 0px 2px 10px;`


#### 20b · mobile 390 (MSizePage `sizes`)

Source: `MSizePage.dc.html` `[data-sec="sizes"]` · board width 390px · region 390×2620px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c134` | 390×2620 |  | bg #faf9f6; pad 72px 0 |  |  |
| ·`div.c135` | 342×2476 |  | mar 0 24px | flex column; gap 48px |  |
| ··`div.c136` | 342×300 |  |  | flex column; gap 16px |  |
| ···`p.c99` "Every backyard has a fit" | 342×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h2.c137` "Explore Other Pressure-Treated Dec…" | 342×115 | 32px/38.4px 600; ls 0.6px; c #20221d |  |  |  |
| ···`p.c138` "Looking for something bigger or sm…" | 342×136 | 17px/27.2px 400; ls 0.6px; c #4f453f |  |  |  |
| ··`div.c139` ×2 | 342×990, 342×666 |  |  | flex column; gap 18px |  |
| ···`h3.c140` "Standard series" ×2 | 342×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  | flex; gap 16px; ai center |  |
| ····`i.c141` ×2 | 200×1, 208×1 |  | bg #e4e2dd |  |  |
| ···`div.c142` ×2 | 342×956, 342×632 |  |  | grid; cols 342px; gap 16px |  |
| ····`div.c143` | 342×92 |  | bg #194636; pad 18px 22px | flex; gap 20px; ai center | border 1px solid #194636; radius 12px; transition border-color 0.15s, box-shadow 0.15s |
| ······`svg.c145` | 90×54 | stroke #e9b949; fill #e9b949@.14; sw 1.2px |  | ovf hidden |  |
| ·····`span.c146` | 102×46 |  |  | flex column; gap 3px |  |
| ······`span.c147` "12 × 12" | 102×26 | 24px/26.4px 500; ls 0.3px; c #ffffff; ws nowrap |  |  |  |
| ······`span.c148` "144 sq ft" | 102×17 | 13px/16.9px 400; ls 0.6px; c #cfd9d3; ws nowrap |  |  |  |
| ·····`span.c149` "This page" | 64×12 | 10px/12px 600; ls 1.6px; c #e9b949; tt uppercase; ws nowrap |  |  |  |
| ····`a.c150.ch7_38` ×14 | 342×92 |  | bg #ffffff; pad 18px 22px | flex; gap 20px; ai center | border 1px solid #e4e2dd; radius 12px; transition border-color 0.15s, box-shadow 0.15s |
| ······`svg.c145` ×14 | 90×54 | stroke #c4a484; fill #f1e6d6; sw 1.2px |  | ovf hidden | pointer |
| ·····`span.c151` ×14 | 136×46 |  |  | flex column; gap 3px | pointer |
| ······`span.c152` "12 × 18" ×14 | 136×26 | 24px/26.4px 500; ls 0.3px; c #20221d; ws nowrap |  |  | pointer |
| ······`span.c153` "216 sq ft" ×14 | 136×17 | 13px/16.9px 400; ls 0.6px; c #7a716b; ws nowrap |  |  | pointer |
| ·····`span.c154` ×14 | 30×30 |  |  | flex; jc center; ai center | border 1px solid #e4e2dd; radius 50%; pointer |
| ······`svg.c51` ×14 | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ···`a.c159` "See all Pressure-Treated deck kits" | 258×34 | 14px/14px 500; ls 0.6px; c #194636; ta center; td underline auto #194636; ws nowrap | pad 10px 4px | inline-flex; gap 8px; ai center |  |
| ····`svg.c160` | 14×14 | stroke #194636; fill none; sw 1.6px |  | ovf hidden | pointer |
| ··`div.c161` | 342×291 |  | bg #194636; pad 28px 24px | flex column; gap 32px; jc space-between; ai flow-start | radius 12px |
| ···`div.c162` | 294×150 |  |  | flex column; gap 8px |  |
| ····`h3.c163` "Don’t see your size? We build many…" | 294×67 | 28px/33.6px 600; ls 0.6px; c #ffffff |  |  |  |
| ····`p.c164` "Plenty of sizes aren’t listed here…" | 294×74 | 18px/24.8px 400; ls 0.6px; c #cfd9d3 |  |  |  |
| ···`a.c165.ch7_296` "Chat now" | 153×53 | 15px/15px 400; ls 1px; c #20221d; tt uppercase; ws nowrap | bg #ffffff; pad 18px 32px | flex; gap 10px; jc center; ai center | border 1px solid #20221d; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch7_296:hover` → `background: #123426; border-color: #123426; color: #ffffff;`
- `.q .ch7_296:hover` → `background: #20221d; border-color: #20221d; color: #ffffff;`
- `.q .ch7_248:hover` (×14 selectors) → `border-color: #194636; box-shadow: #194636@.08 0px 2px 10px;`


**20b variants**

- **SizeComp** (`SizeComp.dc.html` `sizes`, 1440×1040px): 8 style signatures not in `MaterialPage`, 0 of `MaterialPage`'s absent. Same-text element deltas:
  - `span` "12 × 12": c: #20221d → #ffffff; cur: pointer → –
  - `span` "144 sq ft": c: #7a716b → #cfd9d3; cur: pointer → –
  - new: `div.c164` {"bg":"#194636","pad":"18px 22px","bd":"1px solid #194636","rad":"12px","disp":"flex","ai":"center","gap":"20px","tr":"border-color 0.15s, box-shadow 0.15s"}
  - new: `svg.c166` {"stroke":"#e9b949","fill":"#e9b949@.14","sw":"1.2px","ovf":"hidden"}
  - new: `span.c167` {"disp":"flex column","gap":"3px"}
  - new: `span.c168` "12 × 12" {"font":"24px/26.4px 500","ls":"0.3px","color":"#ffffff","ws":"nowrap"}
  - new: `span.c169` "144 sq ft" {"font":"13px/16.9px 400","ls":"0.6px","color":"#cfd9d3","ws":"nowrap"}
  - new: `span.c170` "This page" {"font":"10px/12px 600","ls":"1.6px","color":"#e9b949","tt":"uppercase","ws":"nowrap"}
  - new: `a.c181` "See all Composite deck kits" {"font":"14px/14px 500","ls":"0.6px","color":"#194636","ta":"center","td":"underline auto #194636","ws":"nowrap","pad":"10px 4px","disp":"inline-flex","ai":"center","gap":"8px"}
  - new: `svg.c182` {"stroke":"#194636","fill":"none","sw":"1.6px","ovf":"hidden","cur":"pointer"}

- Computed styles **identical** to `MaterialPage` (copy/counts only differ) on: `MaterialComp.dc.html`.


---

## 21. ByMaterial-only blocks (`main` sections 2–4)

ByMaterial `main` is one wireframe section that the library splits into: 2 → `comparison-table` (layout table), 3 → `multicolumn` (decision cards), 4 → `icon-strip` (kit-promise band). Section 1 is under §12c.


#### 21.2 · comparison table · desktop 1440

Source: `ByMaterial.dc.html` `[data-sec="main"]` › section 2 How the two deck kits differ · board width 1440px · region 1282×699px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c84` | 1282×75 |  | mar 0 0 32px | flex column; gap 10px; ai center |  |
| ·`p.c85` "Side by side" | 96×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ta center; ws nowrap |  |  |  |
| ·`h2.c86` "How the two deck kits differ" | 519×48 | 40px/48px 600; ls 0.6px; c #20221d; ta center; ws nowrap |  |  |  |
| `div.c87` | 1282×593 |  | bg #ffffff | ovf hidden | border 1px solid #e4e2dd; radius 18px |
| ·`div.c88` | 1280×70 |  |  | grid; cols 276.06px 501.94px 501.97px; rows 69.5px |  |
| ··`span.c89` | 276×70 |  | pad 18px 24px |  |  |
| ··`span.c90` | 502×70 |  | bg #f3e7d8; pad 22px 24px |  |  |
| ···`a.c91` "Pressure-treated wood" ×2 | 191×21, 88×21 | 17px/25.5px 600; ls 0.6px; c #20221d; td underline auto #20221d; ws nowrap |  |  |  |
| ··`span.c92` | 502×70 |  | bg #e3e8e5; pad 22px 24px |  |  |
| ·`div.c93` ×8 | 1280×60, 1280×82 |  |  | grid; cols 276.06px 501.94px 501.97px; rows 58.5px | border t:1px solid #e4e2dd |
| ··`span.c94` "Starting price" ×6 | 276×59 | 15px/22.5px 600; ls 0.6px; c #20221d; ws nowrap | pad 18px 24px |  |  |
| ··`span.c95` "From $3,699" ×6 | 502×59 | 15px/22.5px 400; ls 0.6px; c #4f453f; ws nowrap | bg #fbf6f0; pad 18px 24px |  |  |
| ··`span.c96` "From $5,700" ×6 | 502×59 | 15px/22.5px 400; ls 0.6px; c #4f453f; ws nowrap | bg #f3f5f4; pad 18px 24px |  |  |
| ··`span.c98` "What you walk on" ×2 | 276×81 | 15px/22.5px 600; ls 0.6px; c #20221d | pad 18px 24px |  |  |
| ··`span.c99` "Real Southern Yellow Pine boards, …" ×2 | 502×81 | 15px/22.5px 400; ls 0.6px; c #4f453f | bg #fbf6f0; pad 18px 24px |  |  |
| ··`span.c100` "Composite boards in Amazon Gray or…" ×2 | 502×81 | 15px/22.5px 400; ls 0.6px; c #4f453f | bg #f3f5f4; pad 18px 24px |  |  |


#### 21.2 · comparison table · mobile 390

Source: `MByMaterial.dc.html` `[data-sec="main"]` › section 2 How the two deck kits differ · board width 390px · region 342×1576px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c62` | 342×104 |  | mar 0 0 32px | flex column; gap 10px; ai center |  |
| ·`p.c63` "Side by side" | 96×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ta center; ws nowrap |  |  |  |
| ·`h2.c64` "How the two deck kits differ" | 342×77 | 32px/38.4px 600; ls 0.6px; c #20221d; ta center |  |  |  |
| `div.c65` | 342×1441 |  | bg #ffffff | ovf hidden | border 1px solid #e4e2dd; radius 18px |
| ·`div.c66` | 340×139 |  |  | grid; cols repeat(2, 170px); rows 45px 94px |  |
| ··`span.c67` "Starting price" ×8 | 340×45 | 14px/21px 600; ls 0.6px; c #20221d; ws nowrap | pad 18px 16px 6px |  |  |
| ··`span.c68` "From $3,699" ×8 | 170×94, 170×178, 170×136 (+2) | 14px/21px 400; ls 0.6px; c #4f453f | bg #fbf6f0; pad 18px 16px |  |  |
| ···`i.c69` "Pressure-treated wood" ×8 | 138×33 | 11px/16.5px 600; ls 0.8px; c #5c6862; tt uppercase; italic | mar 0 0 4px |  |  |
| ··`span.c70` "From $5,700" ×8 | 170×94, 170×178, 170×136 (+2) | 14px/21px 400; ls 0.6px; c #4f453f | bg #f3f5f4; pad 18px 16px |  |  |
| ···`i.c71` "Composite" ×8 | 138×17 | 11px/16.5px 600; ls 0.8px; c #5c6862; tt uppercase; italic; ws nowrap | mar 0 0 4px |  |  |
| ·`div.c72` ×7 | 340×140, 340×224, 340×182 (+2) |  |  | grid; cols repeat(2, 170px); rows 45px 94px | border t:1px solid #e4e2dd |


#### 21.3 · decision cards (multicolumn) · desktop 1440

Source: `ByMaterial.dc.html` `[data-sec="main"]` › section 3 Still deciding? · board width 1440px · region 1282×401px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c102` | 1282×48 |  | mar 0 0 32px | flex column; gap 10px; ai center |  |
| ·`h2.c103` "Still deciding?" | 259×48 | 40px/48px 600; ls 0.6px; c #20221d; ta center; ws nowrap |  |  |  |
| `div.c104` | 1282×321 |  |  | grid; cols repeat(2, 633px); rows 320.797px; gap 16px |  |
| ·`div.c105` | 633×321 |  | bg #ffffff; pad 32px | flex column; gap 18px | border t:6px solid #c4a484 r:1px solid #e4e2dd b:1px solid #e4e2dd l:1px solid #e4e2dd; radius 18px |
| ··`h3.c106` "Go with pressure-treated if…" ×2 | 567×29 | 24px/28.8px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ··`ul.c107` ×2 | 567×132 |  |  | flex column; gap 12px |  |
| ···`li.c108` ×8 | 567×24 |  |  | flex; gap 12px |  |
| ····`svg.c109` ×8 | 22×22 | stroke #194636; fill none; sw 1.8px | bg #dee9e0; pad 3px; mar 1px 0 0 | ovf hidden | radius 50% |
| ····`span.c110` "You love the grain, smell and feel…" ×8 | 359×24, 371×24, 258×24 (+5) | 16px/24px 400; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ··`a.c114.ch2_183` "Shop pressure-treated kits" ×2 | 311×53, 247×53 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ws nowrap | bg #194636; pad 18px 32px | flex; gap 10px; jc center; ai center | border 1px solid #194636; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |
| ·`div.c115` | 633×321 |  | bg #ffffff; pad 32px | flex column; gap 18px | border t:6px solid #8a8f8c r:1px solid #e4e2dd b:1px solid #e4e2dd l:1px solid #e4e2dd; radius 18px |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_215:hover` (×2 selectors) → `background: #123426; border-color: #123426; color: #ffffff;`


#### 21.3 · decision cards (multicolumn) · mobile 390

Source: `MByMaterial.dc.html` `[data-sec="main"]` › section 3 Still deciding? · board width 390px · region 342×952px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c86` | 342×38 |  | mar 0 0 32px | flex column; gap 10px; ai center |  |
| ·`h2.c87` "Still deciding?" | 209×38 | 32px/38.4px 600; ls 0.6px; c #20221d; ta center; ws nowrap |  |  |  |
| `div.c88` | 342×881 |  |  | grid; cols 342px; rows 436.812px 428.406px; gap 16px |  |
| ·`div.c89` | 342×437 |  | bg #ffffff; pad 24px | flex column; gap 18px | border t:6px solid #c4a484 r:1px solid #e4e2dd b:1px solid #e4e2dd l:1px solid #e4e2dd; radius 18px |
| ··`h3.c90` "Go with pressure-treated if…" | 292×65 | 24px/32.4px 600; ls 0.6px; c #20221d |  |  |  |
| ··`ul.c91` ×2 | 292×228, 292×252 |  |  | flex column; gap 12px |  |
| ···`li.c92` ×8 | 292×48, 292×72 |  |  | flex; gap 12px |  |
| ····`svg.c93` ×8 | 22×22 | stroke #194636; fill none; sw 1.8px | bg #dee9e0; pad 3px; mar 1px 0 0 | ovf hidden | radius 50% |
| ····`span.c94` "You love the grain, smell and feel…" ×8 | 258×48, 258×72, 257×48 | 18px/24px 400; ls 0.6px; c #20221d |  |  |  |
| ··`a.c95.ch2_171` "Shop pressure-treated kits" ×2 | 311×53, 247×53 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ws nowrap | bg #194636; pad 18px 32px | flex; gap 10px; jc center; ai center | border 1px solid #194636; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |
| ·`div.c96` | 342×428 |  | bg #ffffff; pad 24px | flex column; gap 18px | border t:6px solid #8a8f8c r:1px solid #e4e2dd b:1px solid #e4e2dd l:1px solid #e4e2dd; radius 18px |
| ··`h3.c97` "Go with composite if…" | 292×32 | 24px/32.4px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_203:hover` (×2 selectors) → `background: #123426; border-color: #123426; color: #ffffff;`


#### 21.4 · kit-promise band (icon-strip) · desktop 1440

Source: `ByMaterial.dc.html` `[data-sec="main"]` › section 4 Whichever you pick, every kit comes with · board width 1440px · region 1282×268px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `section.c121` | 1282×268 |  | bg #194636; pad 40px; mar 88px 0 0 |  | radius 20px |
| ·`h2.c122` "Whichever you pick, every kit come…" | 1202×31 | 26px/31.2px 600; ls 0.6px; c #ffffff; ta center; ws nowrap | mar 0 0 28px |  |  |
| ·`ul.c123` | 1202×129 |  |  | grid; cols repeat(4, 282.5px); rows 129px; gap 24px |  |
| ··`li.c124` ×4 | 283×129 |  |  | flex column; gap 12px |  |
| ···`span.c125` ×4 | 44×44 |  | bg #ffffff@.12 | grid; cols 44px; rows 44px | radius 50% |
| ····`svg.c126` ×4 | 22×22 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden |  |
| ····`strong.c128` "The same engineered frame" ×4 | 283×24 | 16px/24px 600; ls 0.6px; c #ffffff; ws nowrap | mar 0 0 4px |  |  |
| ····`span.c129` "2×8 joists and 6×6 beams in kiln-d…" ×4 | 275×42, 231×42, 256×42 | 15px/22.5px 400; ls 0.6px; c #ffffff@.82 |  |  |  |


#### 21.4 · kit-promise band (icon-strip) · mobile 390

Source: `MByMaterial.dc.html` `[data-sec="main"]` › section 4 Whichever you pick, every kit comes with · board width 390px · region 342×492px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `section.c102` | 342×492 |  | bg #194636; pad 28px 20px; mar 56px 0 0 |  | radius 20px |
| ·`h2.c103` "Whichever you pick, every kit come…" | 302×62 | 26px/31.2px 600; ls 0.6px; c #ffffff; ta center | mar 0 0 28px |  |  |
| ·`ul.c104` | 302×346 |  |  | grid; cols 302px; rows 73px 73px 73px 73px; gap 18px |  |
| ··`li.c105` ×4 | 302×73 |  |  | flex; gap 12px; ai flow-start |  |
| ···`span.c106` ×4 | 44×44 |  | bg #ffffff@.12 | grid; cols 44px; rows 44px | radius 50% |
| ····`svg.c107` ×4 | 22×22 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden |  |
| ····`strong.c109` "The same engineered frame" ×4 | 246×24 | 16px/24px 600; ls 0.6px; c #ffffff; ws nowrap | mar 0 0 4px |  |  |
| ····`span.c110` "2×8 joists and 6×6 beams in kiln-d…" ×4 | 233×42, 231×42, 245×42 (+1) | 15px/22.5px 400; ls 0.6px; c #ffffff@.82 |  |  |  |


---

## 22. `multicolumn`

**22a** `tailored` (material/size) = `multicolumn_rWxgmR` (PDPs), **22b** `outdoor_moments_cbeyy9` (PDP video cards), **22c** `fits` (size pages).

22a `tailored` and PDP `multicolumn_rWxgmR`: library says identical CSS; the diff below confirms or lists the deltas.


#### 22a · desktop 1440 (MaterialPage `tailored`)

Source: `MaterialPage.dc.html` `[data-sec="tailored"]` · board width 1440px · region 1440×1098px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c297` | 1440×1098 |  | bg #f7f9fa |  |  |
| ·`div.c298` | 1200×1098 |  | pad 88px 50px 36px; mar 0 120px | relative; z 0 |  |
| ··`div.c299` | 1100×52 |  | mar 0 0 30px | flex wrap; gap 10px; jc space-between; ai center |  |
| ···`h2.c300` "Tailored to Your Space" | 1100×52 | 40px/52px 600; ls 0.6px; c #121212; ta center; ws nowrap |  |  |  |
| ···`ul.c302` | 1100×805 |  |  | flex wrap; gap 8px |  |
| ·······`div.c306.ch8_25` ×2 | 516×288 |  | pad 0 0 288px | relative; ovf hidden | pointer |
| ········`img.c307` ×2 | 516×288 |  | fit cover | absolute t0 r-257.5px b0 l258px; ovf clip | radius 15px; transition opacity 0.4s; transform matrix(1, 0, 0, 1, -257.75, 0); pointer |
| ······`div.c308` ×2 | 546×517, 546×388 |  | pad 25px 15px |  |  |
| ·······`h3.c309` "Deck Height" ×2 | 516×36 | 24px/36px 500; ls 0.6px; c #121212; ta center; ws nowrap |  |  |  |
| ········`p.c311` "Each kit comes ready to assemble a…" ×7 | 439×97, 439×130 | 18px/32.4px 400; c #121212@.75 |  |  |  |
| ·········`strong.c312` "Standard Height:" ×6 | 137×23, 130×23, 138×23 (+2) | 18px/32.4px 400; c #000000 |  |  |  |
| ······`i.c315` ×2 | 546×805, 546×676 |  |  | absolute t0 r0 b0.22px l0; z -1 | shadow #121212@0 0px 4px 5px 0px |
| ···`a.c321.ch8_91` "Chat With Design Consultant" | 292×47 | 16px/19.2px 400; ls 1px; c #ffffff; ta center | bg #194636; pad 0 30px; mar 40px 0 0 | inline-flex; jc center; ai center; relative | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch8_91:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`
- `.q .ch8_19:hover .ch8_25` → `transform: rotate(180deg);`


#### 22a · mobile 390 (MMaterialPage)

Source: `MMaterialPage.dc.html` `[data-sec="tailored"]` · board width 390px · region 390×1694px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c299` | 390×1694 |  | bg #f7f9fa |  |  |
| ·`div.c300` | 390×1694 |  | pad 66px 0 27px | relative; z 0 |  |
| ··`div.c301` | 390×36 |  | pad 0 15px; mar 0 0 30px | flex wrap; gap 10px; jc space-between; ai flow-end |  |
| ···`h2.c302` "Tailored to Your Space" | 360×36 | 28px/36.4px 600; ls 0.6px; c #121212; ta center; ws nowrap |  |  |  |
| ···`ul.c304` | 390×1473 |  | pad 0 15px | flex wrap; gap 4px |  |
| ·······`div.c308` ×2 | 360×201 |  | pad 0 0 200.92px | relative; ovf hidden | pointer |
| ········`img.c309` ×2 | 360×201 |  | fit cover | absolute t0 r-180px b0 l180px; ovf clip | radius 15px; transition opacity 0.4s; transform matrix(1, 0, 0, 1, -180, 0); pointer |
| ······`div.c310` ×2 | 360×582, 360×485 |  | pad 25px |  |  |
| ·······`h3.c311` "Deck Height" ×2 | 310×36 | 24px/36px 500; ls 0.6px; c #121212; ta center; ws nowrap |  |  |  |
| ········`p.c313` "Each kit comes ready to assemble a…" ×7 | 310×97, 310×162, 310×130 | 18px/32.4px 400; c #121212@.75 |  |  |  |
| ·········`strong.c314` "Standard Height:" ×6 | 137×23, 130×23, 138×23 (+2) | 18px/32.4px 400; c #000000 |  |  |  |
| ······`i.c318` ×2 | 360×783, 360×686 |  |  | absolute t0 r0 b0.25px l0; z -1 | shadow #121212@0 0px 4px 5px 0px |
| ···`a.c325.ch8_91` "Chat With Design Consultant" | 292×47 | 16px/19.2px 400; ls 0.5px; c #ffffff; ta center; ws nowrap | bg #194636; pad 0 24px; mar 15px 0 0; max-w 100% | inline-flex; jc center; ai center; relative | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch8_91:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


**22a variants**

- ProductWood: region missing (ProductWood)

- Computed styles **identical** to `MaterialPage` (copy/counts only differ) on: `SizePage.dc.html`.

- **ProductWood multicolumn_rWxgmR vs tailored** (`ProductWood.dc.html` `multicolumn_rWxgmR`): computed styles **identical** to `MaterialPage` (1440×1098px; only copy/counts differ).

- **MProductWood multicolumn_rWxgmR vs tailored (mobile)** (`MProductWood.dc.html` `multicolumn_rWxgmR`, 390×1694px): 1 style signatures not in `MMaterialPage`, 0 of `MMaterialPage`'s absent.
  - new: `img.c310` {"rad":"15px","pos":"absolute","fit":"cover","ovf":"clip","tr":"opacity 0.4s","tf":"matrix(1, 0, 0, 1, -179.992, 0)","cur":"pointer"}


#### 22b · desktop 1440 (ProductWood)

Source: `ProductWood.dc.html` `[data-sec="outdoor_moments_cbeyy9"]` · board width 1440px · region 1440×1033px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `section.c253` | 1440×1033 |  | bg #f7f9fa; pad 70px 0 | relative; ovf hidden |  |
| ·`div.c254` | 1400×893 |  | pad 0 50px; mar 0 20px | relative |  |
| ···`h2.c256` "Outside feels different now." | 880×48 | 40px/48px 600; ls -0.8px; c #20221d; ta center; ws nowrap | mar 0 0 20px |  |  |
| ···`p.c257` "Your backyard was always part of y…" | 880×33 | 20px/33px 400; ls 0.6px; c #5a5a5a; ta center; ws nowrap |  |  |  |
| ··`div.c258` | 1300×762 |  |  | grid; cols repeat(3, 423.31px); rows 762.016px; gap 15px |  |
| ···`article.c259` ×3 | 423×762 |  | bg #ffffff | flex column; gap 15px | border 1px solid #ffffff; radius 20px; transition transform 0.3s, box-shadow 0.3s |
| ····`div.c260` ×3 | 421×632 |  | bg #eaeaea; mar 0 0 10px | relative; ovf hidden | radius 20px |
| ·····`video.c261` ×3 | 421×632 |  | fit cover | ovf clip |  |
| ····`h3.c262` "Your Backyard Retreat" ×3 | 421×24 | 18px/24px 600; ls 0.6px; c #20221d; ta center; ws nowrap | pad 0 10px |  |  |
| ····`p.c263` "A calm, beautiful space for sauna …" ×3 | 421×44 | 14px/22px 400; ls 0.6px; c #6b6b6b; ta center | pad 0 10px; mar 0 0 20px |  |  |


#### 22b · mobile 390 (MProductWood)

Source: `MProductWood.dc.html` `[data-sec="outdoor_moments_cbeyy9"]` · board width 390px · region 390×772px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `section.c227` | 390×772 |  | bg #f7f9fa; pad 20px 0 | relative; ovf hidden |  |
| ·`div.c228` | 390×732 |  | pad 0 15px | relative |  |
| ···`h2.c230` "Outside feels different now." | 360×34 | 28px/33.6px 600; ls -0.56px; c #20221d; ta center; ws nowrap | mar 0 0 20px |  |  |
| ···`p.c231` "Your backyard was always part of y…" | 360×50 | 15px/24.75px 400; ls 0.6px; c #5a5a5a; ta center |  |  |  |
| ··`div.c232` | 360×601 |  | pad 0 20px 20px | flex; gap 16px; ovf auto |  |
| ···`article.c233` ×3 | 288×581 |  | bg #ffffff | flex column; gap 15px | border 1px solid #ffffff; radius 20px; transition transform 0.3s, box-shadow 0.3s |
| ····`div.c234` ×3 | 286×429 |  | bg #eaeaea; mar 0 0 10px | relative; ovf hidden | radius 20px |
| ·····`video.c235` ×3 | 286×429 |  | fit cover | ovf clip |  |
| ····`h3.c236` "Your Backyard Retreat" ×3 | 286×24 | 17px/24px 600; ls 0.6px; c #20221d; ta center; ws nowrap | pad 0 10px |  |  |
| ····`p.c237` "A calm, beautiful space for sauna …" ×3 | 286×66 | 13.5px/22px 400; ls 0.6px; c #6b6b6b; ta center | pad 0 10px; mar 0 0 20px |  |  |


#### 22c · desktop 1440 (SizePage `fits`)

Source: `SizePage.dc.html` `[data-sec="fits"]` · board width 1440px · region 1440×1066px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c115` | 1440×1066 |  | bg #ffffff; pad 112px 0 |  |  |
| ·`div.c116` | 1282×842 |  | mar 0 79px | flex column; gap 30px |  |
| ··`div.c117` | 880×212 |  |  | flex column; gap 16px |  |
| ···`p.c118` "Space planning" | 880×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h2.c119` "What Can You Fit on a 12×12 Deck?" | 880×48 | 40px/48px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ···`p.c120` "A 12×12 deck provides 144 square f…" | 880×115 | 18px/28.8px 400; ls 0.6px; c #4f453f |  |  |  |
| ··`div.c121` | 1282×433 |  |  | grid; cols repeat(3, 406px); rows 433.406px; gap 32px |  |
| ···`article.c122` ×3 | 406×433 |  |  | flex column; gap 18px |  |
| ····`div.c123` ×3 | 406×284 |  | bg #f5f3ee | relative; ovf hidden | radius 8px |
| ·····`img.c124` ×3 | 406×284 |  | fit cover; obj-pos 50% 55% | ovf clip |  |
| ····`h3.c125` "12×12 Deck with Dining and Steps" ×2 | 406×31 | 24px/31.2px 500; ls 0.3px; c #20221d; ws nowrap |  |  |  |
| ····`p.c126` "A dining table and chairs, with st…" ×3 | 406×51 | 17px/25.5px 400; ls 0.6px; c #4f453f |  |  |  |
| ····`h3.c127` "12×12 Deck with a Railing and Umbr…" | 406×62 | 24px/31.2px 500; ls 0.3px; c #20221d |  |  |  |
| ··`figure.c128` | 1282×136 |  | bg #f5f3ee; pad 36px 40px | flex column; gap 14px | radius 8px |
| ···`blockquote.c129` "“12' x 12' is large enough for 4 A…" | 1202×35 | 24px/34.8px 500; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ···`figcaption.c130` "Sandra · Trustpilot review · 12×12…" | 1202×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  |  |  |


#### 22c · mobile 390 (MSizePage)

Source: `MSizePage.dc.html` `[data-sec="fits"]` · board width 390px · region 390×2041px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c96` | 390×2041 |  | bg #ffffff; pad 72px 0 |  |  |
| ·`div.c97` | 342×1897 |  | mar 0 24px | flex column; gap 30px |  |
| ··`div.c98` | 342×398 |  |  | flex column; gap 16px |  |
| ···`p.c99` "Space planning" | 342×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h2.c100` "What Can You Fit on a 12×12 Deck?" | 342×77 | 32px/38.4px 600; ls 0.6px; c #20221d |  |  |  |
| ···`p.c101` "A 12×12 deck provides 144 square f…" | 342×272 | 17px/27.2px 400; ls 0.6px; c #4f453f |  |  |  |
| ··`div.c102` | 342×1222 |  |  | grid; cols 342px; rows 388.625px 388.625px 388.625px; gap 28px |  |
| ···`article.c103` ×3 | 342×389 |  |  | flex column; gap 18px |  |
| ····`div.c104` ×3 | 342×239 |  | bg #f5f3ee | relative; ovf hidden | radius 8px |
| ·····`img.c105` ×3 | 342×239 |  | fit cover; obj-pos 50% 55% | ovf clip |  |
| ····`h3.c106` "12×12 Deck with Dining and Steps" ×3 | 342×62 | 24px/31.2px 500; ls 0.3px; c #20221d |  |  |  |
| ····`p.c107` "A dining table and chairs, with st…" ×3 | 342×51 | 17px/25.5px 400; ls 0.6px; c #4f453f |  |  |  |
| ··`figure.c108` | 342×217 |  | bg #f5f3ee; pad 28px 24px | flex column; gap 14px | radius 8px |
| ···`blockquote.c109` "“12' x 12' is large enough for 4 A…" | 294×116 | 20px/29px 500; ls 0.6px; c #20221d |  |  |  |
| ···`figcaption.c110` "Sandra · Trustpilot review · 12×12…" | 294×31 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase |  |  |  |


**22c variants**

- **SizeComp** (`SizeComp.dc.html` `fits`, 1440×1104px): 1 style signatures not in `SizePage`, 2 of `SizePage`'s absent.
  - new: `blockquote.c131` "“We are so proud of our deck! " {"font":"24px/34.8px 500","ls":"0.6px","color":"#20221d"}


---

## 23. `comparison-table` · layout columns (`comparison_table_FdTdct`, PDPs)

Phone: horizontal drag-scroll (see `ovf` on the scroller row in the mobile table).


#### Desktop 1440 (ProductWood)

Source: `ProductWood.dc.html` `[data-sec="comparison_table_FdTdct"]` · board width 1440px · region 1440×783px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `section.c384` | 1440×783 |  | bg #ffffff; pad 40px 0 |  |  |
| ·`div.c385` | 1400×670 |  | pad 0 50px; mar 0 20px |  |  |
| ··`h2.c386` "A better way becomes obvious." | 1300×52 | 40px/52px 600; c #121212; ta center; ws nowrap | mar 33.2px 0 40px |  |  |
| ···`div.c388` | 1300×585 |  |  | grid; cols repeat(3, 417.31px); rows 585.391px; gap 24px |  |
| ····`div.c389` | 417×585 |  | bg #1b4332; pad 32px 28px | flex column; jc space-between | radius 18px |
| ········`img.c8` | 99×33 |  | max-w 100px; fit fill | ovf clip |  |
| ·······`span.c393` "SUPERIOR CHOICE" | 117×26 | 10px/18px 700; ls 0.5px; c #1b4332; tt uppercase; ws nowrap | bg #ffffff; pad 4px 10px |  | radius 20px |
| ······`div.c394` ×3 | 361×382 |  |  | flex column; gap 20px |  |
| ·······`div.c395` ×4 | 361×64 |  | pad 0 0 16px |  | border b:1px solid #ffffff@.12 |
| ········`div.c396` "PRICE" ×5 | 361×20 | 11px/19.8px 400; c #f6f4f2; tt uppercase; ws nowrap | mar 0 0 6px |  |  |
| ········`div.c397` "One simple price, 30–50% less" ×5 | 361×21 | 15px/21px 400; c #ffffff; ws nowrap |  |  |  |
| ······`a.c400.ch9_62` "Chat With a Design Consultant" | 361×47 | 13px/23.4px 700; ls 0.6px; c #1b4332; ta center; ws nowrap | bg #ffffff; pad 12px 20px |  | radius 25px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ····`div.c401` ×2 | 417×585 |  | bg #ebebeb; pad 32px 28px | flex column; jc space-between | radius 18px |
| ·······`h3.c402` "Contractor" ×2 | 129×33, 176×33 | 25px/32.5px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ·······`div.c403` ×8 | 361×64 |  | pad 0 0 16px |  | border b:1px solid #000000@.06 |
| ········`div.c404` "PRICE" ×10 | 361×20 | 11px/19.8px 400; c #194636; tt uppercase; ws nowrap | mar 0 0 6px |  |  |
| ········`div.c397` "High & unpredictable" ×10 | 361×21 | 15px/21px 400; c #1a1a1a; ws nowrap |  |  |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch9_62:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


#### Mobile 390 (MProductWood)

Source: `MProductWood.dc.html` `[data-sec="comparison_table_FdTdct"]` · board width 390px · region 390×784px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `section.c351` | 390×784 |  | bg #ffffff; pad 20px 0 40px |  |  |
| ·`div.c352` | 390×724 |  | pad 0 15px |  |  |
| ··`h2.c353` "A better way becomes obvious." | 360×73 | 28px/36.4px 600; c #121212; ta center | mar 0 0 40px |  |  |
| ···`div.c355` | 360×585 |  |  | flex; gap 16px |  |
| ····`div.c356` | 317×585 |  | bg #1b4332; pad 32px 28px | flex column; jc space-between | radius 18px |
| ········`img.c8` | 99×33 |  | max-w 100px; fit fill | ovf clip |  |
| ·······`span.c360` "SUPERIOR CHOICE" | 117×26 | 10px/18px 700; ls 0.5px; c #1b4332; tt uppercase; ws nowrap | bg #ffffff; pad 4px 10px |  | radius 20px |
| ······`div.c361` ×3 | 261×382 |  |  | flex column; gap 20px |  |
| ·······`div.c362` ×4 | 261×64 |  | pad 0 0 16px |  | border b:1px solid #ffffff@.12 |
| ········`div.c363` "PRICE" ×5 | 261×20 | 11px/19.8px 400; c #f6f4f2; tt uppercase; ws nowrap | mar 0 0 6px |  |  |
| ········`div.c364` "One simple price, 30–50% less" ×5 | 261×21 | 15px/21px 400; c #ffffff; ws nowrap |  |  |  |
| ······`a.c367.ch9_62` "Chat With a Design Consultant" | 261×47 | 13px/23.4px 700; ls 0.6px; c #1b4332; ta center; ws nowrap | bg #ffffff; pad 12px 20px |  | radius 25px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ····`div.c368` ×2 | 317×585 |  | bg #ebebeb; pad 32px 28px | flex column; jc space-between | radius 18px |
| ·······`h3.c369` "Contractor" ×2 | 129×33, 176×33 | 25px/32.5px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ·······`div.c370` ×8 | 261×64 |  | pad 0 0 16px |  | border b:1px solid #000000@.06 |
| ········`div.c371` "PRICE" ×10 | 261×20 | 11px/19.8px 400; c #194636; tt uppercase; ws nowrap | mar 0 0 6px |  |  |
| ········`div.c364` "High & unpredictable" ×10 | 261×21 | 15px/21px 400; c #1a1a1a; ws nowrap |  |  |  |
| ···`div.c374` | 360×8 |  | bg #e0e0e0 | flex; ai center; relative | radius 9999px; pointer |
| ····`button.c375` | 132×8 | 13.33px/normal 400; c #000000; ta center | bg #1b4332 | absolute t0 r228.31px b0 l0 | radius 9999px; transition background-color 0.2s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch9_62:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`


**Same-name variants**

- Computed styles **identical** to `ProductWood` (copy/counts only differ) on: `ProductComposite.dc.html`, `ProductReserve.dc.html`, `ProductSplit.dc.html`.


---

## 24. `kit-inclusions`

**24a** layout material (`kit`, material + size pages), **24b** layout product (`product_details_specs_ffcgeN`).


#### 24a · desktop 1440 (MaterialPage `kit`)

Source: `MaterialPage.dc.html` `[data-sec="kit"]` · board width 1440px · region 1440×1388px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c206` | 1440×1388 |  | bg #ece8e4; pad 112px 0 |  |  |
| ·`div.c207` | 1282×1164 |  | mar 0 79px | flex column; gap 30px |  |
| ··`div.c208` | 1282×454 |  |  | grid; cols repeat(2, 605px); rows 454px; gap 72px |  |
| ···`div.c209` | 605×454 |  | bg #f5f3ee | relative; ovf hidden | radius 12px |
| ····`img.c210` | 605×454 |  | fit cover; obj-pos 40% 50% | ovf clip |  |
| ···`div.c211` | 605×395 |  |  | flex column; gap 24px; ai flow-start |  |
| ····`div.c212` | 605×318 |  |  | flex column; gap 16px |  |
| ·····`p.c213` "Kit inclusions" | 605×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ·····`h2.c214` "What’s Included in an A-DIY Pressu…" | 605×96 | 40px/48px 600; ls 0.6px; c #20221d |  |  |  |
| ·····`p.c215` "Every A-DIY pressure-treated deck …" | 605×173 | 18px/28.8px 400; ls 0.6px; c #4f453f |  |  |  |
| ····`a.c216.ch5_25` "Choose your size" | 220×53 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ws nowrap | bg #194636; pad 18px 32px | flex; gap 10px; jc center; ai center | border 1px solid #194636; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |
| ··`div.c217` | 1282×127 |  |  | flex column; gap 18px |  |
| ···`h3.c182` "In the crate" ×2 | 1282×16, 1208×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  | flex; gap 16px; ai center |  |
| ····`i.c218` ×2 | 1171×1, 868×1 |  | bg #e4e2dd |  |  |
| ···`ul.c219` | 1282×93 |  |  | grid; cols 310.75px 310.75px 310.75px 310.75px 0px; rows 93.1406px; gap 13px |  |
| ····`li.c220` ×4 | 311×93 |  | bg #ffffff; pad 7px | flex; gap 7px; ai center | border 1px solid #e5e5e5; radius 14px |
| ·····`span.c221` ×4 | 67×67 |  | bg #f5f4f2 | flex; jc center; ai center; ovf hidden | radius 14px |
| ······`img.c222` ×4 | 67×67 |  | fit contain | ovf clip |  |
| ·····`span.c223` ×4 | 221×77 |  |  | flex column; gap 6px |  |
| ······`h4.c224` "Engineered Wood Components" ×4 | 221×16 | 13px/16.25px 600; ls 0.6px; c #111111; ws nowrap |  |  |  |
| ······`p.c225` "Grade 1 Southern Yellow Pine beams…" ×4 | 221×55 | 11.8px/18.29px 300; c #20221d |  |  |  |
| ··`div.c226` | 1282×524 |  | bg #ffffff; pad 32px 36px 28px | flex column; gap 20px | border 1px solid #e4e2dd; radius 12px |
| ···`div.c229` | 1208×426 |  |  | grid; cols repeat(2, 580px); rows 426px; gap 0 48px |  |
| ·····`div.c231` ×11 | 580×88, 580×67, 580×46 |  | pad 12px 0 | flex; gap 16px | border b:1px solid #e4e2dd |
| ······`dt.c232` "Sizes" ×6 | 180×63, 180×42 | 15px/21px 500; ls 0.6px; c #20221d |  |  |  |
| ······`dd.c233` "15: 12×12, 12×18, 12×20, 12×24, 12…" ×6 | 384×63, 384×42 | 15px/21px 400; ls 0.6px; c #4f453f |  |  |  |
| ······`dt.c238` "Joists" ×7 | 180×21 | 15px/21px 500; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ······`dd.c239` "2×8, set 13–14 in. on center" ×7 | 384×21 | 15px/21px 400; ls 0.6px; c #4f453f; ws nowrap |  |  |  |
| ·····`div.c240` ×2 | 580×45, 580×66 |  | pad 12px 0 | flex; gap 16px |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch5_25:hover` → `background: #123426; border-color: #123426; color: #ffffff;`


#### 24a · mobile 390 (MMaterialPage)

Source: `MMaterialPage.dc.html` `[data-sec="kit"]` · board width 390px · region 390×2754px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c197` | 390×2754 |  | bg #ece8e4; pad 72px 0 |  |  |
| ·`div.c198` | 342×2610 |  | mar 0 24px | flex column; gap 30px |  |
| ··`div.c199` | 342×798 |  |  | grid; cols 342px; rows 256.641px 513.156px; gap 28px |  |
| ···`div.c200` | 342×257 |  | bg #f5f3ee | relative; ovf hidden | radius 12px |
| ····`img.c201` | 342×257 |  | fit cover; obj-pos 40% 50% | ovf clip |  |
| ···`div.c202` | 342×513 |  |  | flex column; gap 24px; ai flow-start |  |
| ····`div.c203` | 342×436 |  |  | flex column; gap 16px |  |
| ·····`p.c173` "Kit inclusions" | 342×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ·····`h2.c174` "What’s Included in an A-DIY Pressu…" | 342×115 | 32px/38.4px 600; ls 0.6px; c #20221d |  |  |  |
| ·····`p.c204` "Every A-DIY pressure-treated deck …" | 342×272 | 17px/27.2px 400; ls 0.6px; c #4f453f |  |  |  |
| ····`a.c205.ch5_25` "Choose your size" | 220×53 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ws nowrap | bg #194636; pad 18px 32px | flex; gap 10px; jc center; ai center | border 1px solid #194636; radius 6px; transition background 0.15s, color 0.15s, border-color 0.15s |
| ··`div.c206` | 342×425 |  |  | flex column; gap 18px |  |
| ···`h3.c177` "In the crate" | 342×16 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase; ws nowrap |  | flex; gap 16px; ai center |  |
| ····`i.c207` | 231×1 |  | bg #e4e2dd |  |  |
| ···`ul.c208` | 342×391 |  |  | grid; cols 342px; rows 93.1406px 93.1406px 83px 83px; gap 13px |  |
| ····`li.c209` ×4 | 342×93, 342×83 |  | bg #ffffff; pad 7px | flex; gap 7px; ai center | border 1px solid #e5e5e5; radius 14px |
| ·····`span.c210` ×4 | 67×67 |  | bg #f5f4f2 | flex; jc center; ai center; ovf hidden | radius 14px |
| ······`img.c211` ×4 | 67×67 |  | fit contain | ovf clip |  |
| ·····`span.c212` ×4 | 252×77, 252×59 |  |  | flex column; gap 6px |  |
| ······`h4.c213` "Engineered Wood Components" ×4 | 252×16 | 13px/16.25px 600; ls 0.6px; c #111111; ws nowrap |  |  |  |
| ······`p.c214` "Grade 1 Southern Yellow Pine beams…" ×4 | 252×55, 252×37 | 11.8px/18.29px 300; c #20221d |  |  |  |
| ··`div.c218` | 342×1327 |  | bg #ffffff; pad 24px 20px | flex column; gap 20px | border 1px solid #e4e2dd; radius 12px |
| ···`h3.c219` "Pressure-Treated deck kit specific…" | 300×31 | 12px/15.6px 500; ls 1.5px; c #194636; tt uppercase |  | flex; gap 16px; ai center |  |
| ···`div.c221` | 300×1226 |  |  | grid; cols 300px; rows 720px 506px; gap 0 48px |  |
| ·····`div.c223` ×11 | 300×172, 300×130, 300×109 (+2) |  | pad 12px 0 | flex; gap 16px | border b:1px solid #e4e2dd |
| ······`dt.c224` "Sizes" ×12 | 140×147, 140×105, 140×84 (+2) | 15px/21px 500; ls 0.6px; c #20221d |  |  |  |
| ······`dd.c225` "15: 12×12, 12×18, 12×20, 12×24, 12…" ×12 | 144×147, 144×105, 144×84 (+2) | 15px/21px 400; ls 0.6px; c #4f453f |  |  |  |
| ······`dt.c236` "Beams" | 140×21 | 15px/21px 500; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ······`dd.c237` "6×6" | 144×21 | 15px/21px 400; ls 0.6px; c #4f453f; ws nowrap |  |  |  |
| ·····`div.c238` ×2 | 300×87, 300×129 |  | pad 12px 0 | flex; gap 16px |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch5_25:hover` → `background: #123426; border-color: #123426; color: #ffffff;`


**24a variants**

- **MaterialComp** (`MaterialComp.dc.html` `kit`, 1440×1423px): 2 style signatures not in `MaterialPage`, 1 of `MaterialPage`'s absent. Same-text element deltas:
  - `dt` "Warranty": ws: nowrap → –
  - new: `ul.c201` {"disp":"grid","cols":"repeat(5, 246px)","gap":"13px"}
  - new: `h4.c209` "Engineered Frame Lumber" {"font":"13px/16.25px 600","ls":"0.6px","color":"#111111"}

- **SizeComp** (`SizeComp.dc.html` `kit`, 1440×1448px): 2 style signatures not in `MaterialPage`, 1 of `MaterialPage`'s absent. Same-text element deltas:
  - `dt` "Warranty": ws: nowrap → –
  - new: `ul.c202` {"disp":"grid","cols":"repeat(5, 246px)","gap":"13px"}
  - new: `h4.c210` "Engineered Frame Lumber" {"font":"13px/16.25px 600","ls":"0.6px","color":"#111111"}

- Computed styles **identical** to `MaterialPage` (copy/counts only differ) on: `SizePage.dc.html`.


#### 24b · desktop 1440 (ProductWood)

Source: `ProductWood.dc.html` `[data-sec="product_details_specs_ffcgeN"]` · board width 1440px · region 1440×812px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `section.c308` | 1440×812 |  | bg #ece8e4; pad 40px 0 |  |  |
| ·`div.c309` | 1440×699 |  | pad 0 50px |  |  |
| ··`h2.c310` "Product Details" | 1340×52 | 40px/52px 600; c #121212; ta center; ws nowrap | mar 33.2px 0 0 |  |  |
| ··`hr.c311` | 1340×1 |  | bg #121212@.2; mar 30px 0 | ovf hidden | border t:1px solid #d5d4d4 |
| ··`h3.c312` "Product Specs" ×2 | 1340×36 | 28px/36.4px 500; ls 0.6px; c #121212; ws nowrap | mar 28px 0 16px |  |  |
| ··`div.c313` | 1340×345 |  | bg #f6f4f2; mar 0 0 40px | grid; cols 595.44px 714.55px; rows 345.344px; gap 30px; ovf hidden | radius 20px |
| ···`div.c314` | 595×345 |  |  | relative; ovf hidden | radius 14px |
| ····`img.c315` | 595×345 |  | fit cover | ovf clip |  |
| ···`div.c316` | 715×328 |  | pad 20px 15px 20px 0 | grid; cols repeat(2, 342.27px); rows 93.3125px 93.3125px 70.9062px; gap 15px |  |
| ·····`h4.c318` "Kiln Dried Pressure Treated Wood" ×6 | 342×22 | 17px/22.1px 400; c #000000; ws nowrap | mar 0 0 4px |  |  |
| ·····`p.c319` "Resistant to warping, cracking, an…" ×6 | 342×45, 342×67 | 16px/22.4px 400; ls 0.6px; c #555555 |  |  |  |
| ··`div.c326` | 1340×96 |  |  | grid; cols repeat(4, 323.75px); rows 95.6875px; gap 15px |  |
| ···`div.c327` ×4 | 324×96 |  | bg #ffffff; pad 16px | flex; gap 12px; ai center | radius 12px; shadow #000000@.04 0px 2px 8px 0px |
| ····`div.c328` ×4 | 48×48 |  | bg #f9f9f9 | ovf hidden | radius 8px |
| ·····`img.c329` ×4 | 48×48 |  | max-w 48px; fit cover | ovf clip |  |
| ·····`h4.c331` "Engineered Lumber Parts" ×4 | 232×17 | 14px/16.8px 400; c #121212; ws nowrap | mar 0 0 4px |  |  |
| ·····`p.c332` "Premium Grade 1, kiln- dried and p…" ×4 | 232×43, 232×29 | 11px/14.3px 400; ls 0.6px; c #666666 |  |  |  |


#### 24b · mobile 390 (MProductWood)

Source: `MProductWood.dc.html` `[data-sec="product_details_specs_ffcgeN"]` · board width 390px · region 390×1552px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `section.c275` | 390×1552 |  | bg #ece8e4; pad 40px 0 |  |  |
| ·`div.c276` | 390×1449 |  | pad 0 15px |  |  |
| ··`h2.c277` "Product Details" | 360×36 | 28px/36.4px 600; c #121212; ta center; ws nowrap | mar 23.24px 0 0 |  |  |
| ··`hr.c278` | 360×1 |  | bg #121212@.2; mar 30px 0 | ovf hidden | border t:1px solid #d5d4d4 |
| ··`h3.c279` "Product Specs" ×2 | 360×29 | 22px/28.6px 500; ls 0.6px; c #121212; ws nowrap | mar 22px 0 16px |  |  |
| ··`div.c280` | 360×833 |  | bg #f6f4f2; mar 0 0 40px | grid; cols 360px; rows 280px 523.094px; gap 30px; ovf hidden | radius 20px |
| ····`img.c282` | 360×280 |  | fit cover | ovf clip |  |
| ···`div.c283` | 360×523 |  | pad 0 20px 20px | grid; cols 320px; gap 16px |  |
| ·····`h4.c285` "Kiln Dried Pressure Treated Wood" ×6 | 320×21 | 18px/20.8px 400; c #000000; ws nowrap | mar 0 0 4px |  |  |
| ·····`p.c286` "Resistant to warping, cracking, an…" ×6 | 320×39, 320×59 | 14px/19.6px 400; ls 0.6px; c #555555 |  |  |  |
| ··`div.c289` | 360×389 |  |  | grid; cols 360px; rows 90.3125px 73.4062px 90.3125px 90.3125px; gap 15px |  |
| ···`div.c290` ×4 | 360×90, 360×73 |  | bg #ffffff; pad 10px | flex; gap 8px; ai center | radius 12px; shadow #000000@.04 0px 2px 8px 0px |
| ····`div.c291` ×4 | 48×48 |  | bg #f9f9f9 | ovf hidden | radius 8px |
| ·····`img.c292` ×4 | 48×48 |  | max-w 48px; fit cover | ovf clip |  |
| ·····`h4.c294` "Engineered Lumber Parts" ×4 | 284×16 | 13px/15.6px 400; c #121212; ws nowrap | mar 0 0 4px |  |  |
| ·····`p.c295` "Premium Grade 1, kiln- dried and p…" ×4 | 284×51, 284×34 | 13px/16.9px 400; ls 0.6px; c #666666 |  |  |  |


**24b variants**

- Computed styles **identical** to `ProductWood` (copy/counts only differ) on: `ProductComposite.dc.html`, `ProductReserve.dc.html`.


---

## 25. `deck-layers` (`layers`)

Hotspot leader lines are SVG on desktop only.


#### Desktop 1440 (MaterialPage)

Source: `MaterialPage.dc.html` `[data-sec="layers"]` · board width 1440px · region 1440×1070px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c243` | 1440×1070 |  | bg #ffffff; pad 112px 0 |  |  |
| ·`div.c244` | 1282×846 |  | mar 0 79px | flex column; gap 50px |  |
| ··`div.c245` | 852×212 |  | mar 0 215px | flex column; gap 16px; ai center |  |
| ···`p.c246` "What’s under a deck matters more t…" | 463×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ta center; ws nowrap |  |  |  |
| ···`h2.c247` "How Is an A-DIY Pressure-Treated D…" | 852×48 | 40px/48px 600; ls 0.6px; c #20221d; ta center; ws nowrap |  |  |  |
| ···`p.c248` "A pressure-treated wood deck relie…" | 820×115 | 18px/28.8px 400; ls 0.6px; c #4f453f; ta center |  |  |  |
| ··`div.c249` | 1060×584 |  |  | grid; cols 550px 420px; rows 584.078px; gap 90px; relative |  |
| ····`img.c251` | 550×469 |  | fit fill | ovf clip |  |
| ····`span.c252` ×5 | 16×16 |  | bg #194636; mar -8px 0 0 -8px | absolute t75.08px r85.5px b386.25px l456.5px | radius 50%; shadow #ffffff 0px 0px 0px 3px, #194636 0px 0px 0px 4px |
| ···`ol.c257` | 420×584 |  |  | flex column; gap 26px; relative |  |
| ····`li.c258` ×5 | 420×101, 420×77, 420×125 |  | pad 10px | flex; gap 16px; ai center |  |
| ·····`span.c259` "01" ×5 | 57×57 | 19px/34.2px 600; ls 0.8px; c #ffffff; ws nowrap | bg #194636 | flex; jc center; ai center | border 6px solid #dee9e0; radius 50% |
| ·····`span.c260` ×5 | 327×81, 304×56, 276×56 (+1) |  |  | flex column; gap 2px |  |
| ······`h3.c261` "Decking" ×5 | 327×30, 304×30, 276×30 | 24px/30px 700; c #194636; ws nowrap |  |  |  |
| ······`p.c262` "Pressure-treated, kiln-dried board…" ×3 | 327×49, 327×73 | 18px/24.3px 400; c #5c6862 |  |  |  |
| ······`p.c266` "2×8, set 13–14" apart, carry the b…" ×2 | 304×24, 276×24 | 18px/24.3px 400; c #5c6862; ws nowrap |  |  |  |
| ···`svg.c273` | 1060×584 | stroke #194636; fill none; sw 1.3px |  | absolute t0 r0 b0.02px l0; ovf hidden |  |


#### Mobile 390 (MMaterialPage)

Source: `MMaterialPage.dc.html` `[data-sec="layers"]` · board width 390px · region 390×1420px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c244` | 390×1420 |  | bg #ffffff; pad 72px 0 |  |  |
| ·`div.c245` | 342×1276 |  | mar 0 24px | flex column; gap 50px |  |
| ··`div.c246` | 342×453 |  |  | flex column; gap 16px; ai center |  |
| ···`p.c247` "What’s under a deck matters more t…" | 342×34 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ta center |  |  |  |
| ···`h2.c174` "How Is an A-DIY Pressure-Treated D…" | 342×115 | 32px/38.4px 600; ls 0.6px; c #20221d; ta center |  |  |  |
| ···`p.c204` "A pressure-treated wood deck relie…" | 342×272 | 17px/27.2px 400; ls 0.6px; c #4f453f; ta center |  |  |  |
| ··`div.c248` | 342×773 |  |  | grid; cols 342px; rows 291.547px 457px; gap 24px; relative |  |
| ····`img.c250` | 342×292 |  | fit fill | ovf clip |  |
| ····`span.c251` ×5 | 22×22 |  | bg #194636; mar -11px 0 0 -11px | flex; jc center; ai center; absolute t46.64px r47.16px b233.92px l283.86px | radius 50%; shadow #ffffff 0px 0px 0px 2px |
| ·····`i.c252` "1" ×5 | 5×11, 7×11 | 11px/11px 600; ls 0.6px; c #ffffff; italic; ws nowrap |  |  |  |
| ···`ol.c260` | 342×457 |  |  | grid; cols 342px; rows 95.25px 95.25px 75px 75px 115.5px; relative | border t:1px solid #e4e2dd |
| ····`li.c261` ×5 | 342×95, 342×75, 342×116 |  | pad 14px 0 | flex; gap 14px; ai flow-start | border b:1px solid #e4e2dd |
| ·····`span.c262` "01" ×5 | 40×40 | 14px/25.2px 600; ls 0.8px; c #ffffff; ws nowrap | bg #194636 | flex; jc center; ai center | border 4px solid #dee9e0; radius 50% |
| ·····`span.c263` ×5 | 288×66, 253×46, 230×46 (+1) |  |  | flex column; gap 2px |  |
| ······`h3.c264` "Decking" ×5 | 288×24, 253×24, 230×24 | 19px/23.75px 700; c #194636; ws nowrap |  |  |  |
| ······`p.c265` "Pressure-treated, kiln-dried board…" ×3 | 288×41, 288×61 | 15px/20.25px 400; c #5c6862 |  |  |  |
| ······`p.c269` "2×8, set 13–14" apart, carry the b…" ×2 | 253×20, 230×20 | 15px/20.25px 400; c #5c6862; ws nowrap |  |  |  |


**Variants**

- **MaterialComp** (`MaterialComp.dc.html` `layers`, 1440×1099px): 1 style signatures not in `MaterialPage`, 1 of `MaterialPage`'s absent.
  - new: `div.c231` {"mar":"0 231px","disp":"flex column","ai":"center","gap":"16px"}

- **SizePage** (`SizePage.dc.html` `layers`, 1440×1070px): 2 style signatures not in `MaterialPage`, 2 of `MaterialPage`'s absent.
  - new: `div.c228` {"mar":"0 231px","disp":"flex column","ai":"center","gap":"16px"}
  - new: `div.c232` {"mar":"0 111px","disp":"grid","cols":"550px 420px","gap":"90px","pos":"relative"}


---

## 26. `steps` · layout timeline (`timeline`)


#### Desktop 1440 (MaterialPage)

Source: `MaterialPage.dc.html` `[data-sec="timeline"]` · board width 1440px · region 1440×814px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c722` | 1440×814 |  | bg #ffffff; pad 112px 0 |  |  |
| ·`div.c723` | 1282×590 |  | mar 0 79px | flex column; gap 64px |  |
| ··`div.c724` | 900×231 |  | mar 0 191px | flex column; gap 16px; ai center |  |
| ···`p.c725` "Order today. Build it the weekend …" | 384×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ta center; ws nowrap |  |  |  |
| ···`h2.c726` "How to Build Your Pressure-Treated…" | 900×96 | 40px/48px 600; ls 0.6px; c #20221d; ta center |  |  |  |
| ···`p.c727` "Building a pressure-treated deck t…" | 820×86 | 18px/28.8px 400; ls 0.6px; c #4f453f; ta center |  |  |  |
| ··`ol.c728` | 1282×295 |  |  | grid; cols repeat(4, 296.5px); rows 294.656px; gap 32px |  |
| ···`li.c729` ×4 | 297×295 |  |  | flex column; gap 18px; ai center |  |
| ····`span.c730` ×4 | 56×56 |  | bg #194636 | flex; jc center; ai center | radius 50% |
| ·····`svg.c731` ×4 | 24×24 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden |  |
| ····`span.c732` "Step 1" ×4 | 44×16, 46×16 | 12px/15.6px 500; ls 1.5px; c #c4a484; tt uppercase; ta center; ws nowrap |  |  |  |
| ····`h3.c733` "Choose your deck" ×4 | 125×53, 127×53, 120×53 | 22px/26.4px 500; ls 0.3px; c #20221d; ta center |  |  |  |
| ····`p.c734` "Pick your deck size and any steps,…" ×4 | 296×70, 296×116 | 15px/23.25px 400; ls 0.6px; c #4f453f; ta center |  |  |  |


#### Mobile 390 (MMaterialPage)

Source: `MMaterialPage.dc.html` `[data-sec="timeline"]` · board width 390px · region 390×1091px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c729` | 390×1091 |  | bg #ffffff; pad 72px 0 |  |  |
| ·`div.c730` | 342×947 |  | mar 0 24px | flex column; gap 64px |  |
| ··`div.c731` | 342×344 |  |  | flex column; gap 16px; ai center |  |
| ···`p.c247` "Order today. Build it the weekend …" | 342×34 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ta center |  |  |  |
| ···`h2.c174` "How to Build Your Pressure-Treated…" | 342×115 | 32px/38.4px 600; ls 0.6px; c #20221d; ta center |  |  |  |
| ···`p.c732` "Building a pressure-treated deck t…" | 342×163 | 17px/27.2px 400; ls 0.6px; c #4f453f; ta center |  |  |  |
| ··`ol.c733` | 342×539 |  |  | grid; cols repeat(2, 164px); rows 233.188px 273.5px; gap 32px 14px |  |
| ···`li.c734` ×4 | 164×233, 164×274 |  |  | flex column; gap 10px; ai center |  |
| ····`span.c735` ×4 | 46×46 |  | bg #194636 | flex; jc center; ai center | radius 50% |
| ·····`svg.c736` ×4 | 24×24 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden |  |
| ····`span.c737` "Step 1" ×4 | 44×16, 46×16 | 12px/15.6px 500; ls 1.5px; c #c4a484; tt uppercase; ta center; ws nowrap |  |  |  |
| ····`h3.c738` "Choose your deck" ×4 | 97×41, 99×41, 94×41 | 17px/20.4px 500; ls 0.3px; c #20221d; ta center |  |  |  |
| ····`p.c739` "Pick your deck size and any steps,…" ×4 | 164×101, 164×141 | 13px/20.15px 400; ls 0.6px; c #4f453f; ta center |  |  |  |


**Variants**

- **MaterialComp** (`MaterialComp.dc.html` `timeline`, 1440×766px): 2 style signatures not in `MaterialPage`, 2 of `MaterialPage`'s absent.
  - new: `div.c710` {"mar":"0 215.97px","disp":"flex column","ai":"center","gap":"16px"}
  - new: `h2.c712` "How to Build Your Composite De" {"font":"40px/48px 600","ls":"0.6px","color":"#20221d","ta":"center","ws":"nowrap"}

- **SizePage** (`SizePage.dc.html` `timeline`, 1440×766px): 2 style signatures not in `MaterialPage`, 2 of `MaterialPage`'s absent.
  - new: `div.c685` {"mar":"0 231px","disp":"flex column","ai":"center","gap":"16px"}
  - new: `h2.c687` "How to Build Your 12×12 Deck w" {"font":"40px/48px 600","ls":"0.6px","color":"#20221d","ta":"center","ws":"nowrap"}


---

## 27. `stat-band` (`numbers`, size pages)


#### Desktop 1440 (SizePage)

Source: `SizePage.dc.html` `[data-sec="numbers"]` · board width 1440px · region 1440×166px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c105` | 1440×166 |  | bg #194636; pad 40px 0 |  |  |
| ··`ul.c107` | 1282×86 |  |  | grid; cols repeat(4, 296.5px); rows 86.2031px; gap 32px |  |
| ···`li.c108` | 297×86 |  | pad 8px 0 | flex column; gap 6px |  |
| ····`span.c109` "144 sq ft" ×4 | 297×43, 264×43 | 36px/43.2px 500; ls 0.3px; c #ffffff; ws nowrap |  |  |  |
| ····`span.c110` "Finished deck area" ×4 | 297×21, 264×21 | 15px/21px 400; ls 0.6px; c #cfd9d3; ws nowrap |  |  |  |
| ···`li.c111` ×3 | 297×86 |  | pad 8px 0 8px 32px | flex column; gap 6px | border l:1px solid #ffffff@.18 |


#### Mobile 390 (MSizePage)

Source: `MSizePage.dc.html` `[data-sec="numbers"]` · board width 390px · region 390×261px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c83` | 390×261 |  | bg #194636; pad 40px 0 |  |  |
| ··`ul.c85` | 342×181 |  |  | grid; cols repeat(2, 163px); rows 89.6094px 71.4062px; gap 20px 16px |  |
| ···`li.c86` ×2 | 163×90, 163×71 |  | pad 8px 0 | flex column; gap 6px |  |
| ····`span.c87` "144 sq ft" ×4 | 163×31, 146×31 | 26px/31.2px 500; ls 0.3px; c #ffffff; ws nowrap |  |  |  |
| ····`span.c88` "Finished deck area" ×3 | 163×18, 146×18 | 13px/18.2px 400; ls 0.6px; c #cfd9d3; ws nowrap |  |  |  |
| ···`li.c89` ×2 | 163×90, 163×71 |  | pad 8px 0 8px 16px | flex column; gap 6px | border l:1px solid #ffffff@.18 |
| ····`span.c91` "Typical build, one weekend" | 146×36 | 13px/18.2px 400; ls 0.6px; c #cfd9d3 |  |  |  |


**Variants**

- Computed styles **identical** to `SizePage` (copy/counts only differ) on: `SizeComp.dc.html`.


---

## 28. `size-hero` (`hero`, size pages, renders H1)

Uses the same price/promo/financing/ATC styles as `main-product` (§29); compare the tables.


#### Desktop 1440 · wood (SizePage)

Source: `SizePage.dc.html` `[data-sec="hero"]` · board width 1440px · region 1440×791px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1440×791 |  | bg #faf9f6; pad 64px 0 72px |  |  |
| ·`div.c61` | 1282×655 |  | mar 0 79px | grid; cols 651px 591px; rows 654.938px; gap 40px |  |
| ··`div.c62` | 651×655 |  |  | flex column; gap 24px |  |
| ···`p.c63` "A professionally engineered wood d…" | 651×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h1.c64` "12×12 Pressure-Treated Deck" | 651×123 | 52px/61.36px 600; ls 0.6px; c #20221d |  |  |  |
| ···`p.c65` "Build your own 12×12 pressure-trea…" | 651×114 | 19px/28.5px 400; ls 0.6px; c #4f453f |  |  |  |
| ···`div.c66` | 651×249 |  | pad 8px 0 0 | flex column; gap 10px; ai flow-start |  |
| ····`p.c67` "Regular price" | 84×17 | 13px/16.9px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ····`p.c68` "$4,899.00" | 168×36 | 36px/36px 500; ls 0.3px; c #20221d; ws nowrap |  |  |  |
| ····`div.c69` | 320×32 |  |  | flex wrap; gap 10px; ai center |  |
| ·····`span.c70` "or with code" ×2 | 198×23, 88×23 | 18px/23.4px 400; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`button.c71` sdp-code | 113×32 | 14px/14px 600; ls 1.1px; c #194636; ta center; ws nowrap | bg #ffffff; pad 8px 14px | flex; gap 8px; ai center; relative | border 1px dashed #194636; radius 6px |
| ······`span.c72` "WINTER" | 61×14 | 14px/14px 600; ls 1.1px; c #194636; ta center; ws nowrap |  |  | pointer |
| ······`svg.c73` ×2 | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ······`span.c74` "Copied" | 54×19 | 11px/11px 600; ls 0.5px; c #ffffff; ta center; ws nowrap | bg #20221d; pad 4px 8px | absolute t-25px r1.09px b36px l55.39px | radius 4px; opacity 0; transition opacity 0.15s; transform matrix(1, 0, 0, 1, -27.1484, 0); pointer |
| ····`p.c75` "Starting at /mo at 0% APR over 24 …" | 599×22 | 16px/22.4px 400; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`span.c8` "$183" | 35×20 | 16px/22.4px 400; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ····`button.c76` sdp-toggle | 167×30 | 14px/14px 500; ls 0.8px; c #194636; ta center; td underline auto #194636; ws nowrap | pad 8px 0 | flex; gap 8px; ai center |  |
| ·····`span.c77` sdp-toggle__closed "See payment options" | 145×14 | 14px/14px 500; ls 0.8px; c #194636; ta center; ws nowrap |  |  | pointer |
| ·····`svg.c78` | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.2s; transform matrix(-1, 0, 0, -1, 0, 0); pointer |
| ····`p.c79` "*Financing payment based on the $4…" | 651×54 | 12px/18px 400; ls 0.6px; c #7a716b |  |  |  |
| ···`div.c80` | 651×56 |  |  | flex wrap; gap 16px; ai center |  |
| ·······`button.c84` sdp-add.product-form__submit | 291×56 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #194636; pad 18px 32px | inline-flex; gap 10px; jc center; ai center; relative | border 1px solid #194636; radius 6px |
| ········`svg.c85` | 18×18 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden | pointer |
| ········`span.c86` "Add to cart ·" ×2 | 197×15, 78×19 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap |  |  | pointer |
| ····`a.c87` "Show more sizes" | 140×34 | 14px/14px 500; ls 0.6px; c #194636; td underline auto #194636; ws nowrap | pad 10px 4px | flex; gap 8px; ai center |  |
| ··`div.c89` | 591×452 |  | bg #f5f3ee | relative; ovf hidden | radius 8px |
| ···`img.c90` | 591×452 |  | fit cover; obj-pos 50% 60% | ovf clip |  |


#### Mobile 390 · wood (MSizePage)

Source: `MSizePage.dc.html` `[data-sec="hero"]` · board width 390px · region 390×1161px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` | 390×1162 |  | bg #faf9f6; pad 32px 0 56px |  |  |
| ·`div.c39` | 342×1074 |  | mar 0 24px | grid; cols 342px; rows 261.547px 783.938px; gap 28px |  |
| ··`div.c40` | 342×784 |  |  | flex column; gap 24px |  |
| ···`p.c41` "A professionally engineered wood d…" | 342×34 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase |  |  |  |
| ···`h1.c42` "12×12 Pressure-Treated Deck" | 342×76 | 32px/37.76px 600; ls 0.6px; c #20221d |  |  |  |
| ···`p.c43` "Build your own 12×12 pressure-trea…" | 342×179 | 17px/25.5px 400; ls 0.6px; c #4f453f |  |  |  |
| ···`div.c44` | 342×294 |  | pad 8px 0 0 | flex column; gap 10px; ai flow-start |  |
| ····`p.c45` "Regular price" | 84×17 | 13px/16.9px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ····`p.c46` "$4,899.00" | 150×32 | 32px/32px 500; ls 0.3px; c #20221d; ws nowrap |  |  |  |
| ····`div.c47` | 270×28 |  |  | flex; gap 8px; ai center |  |
| ·····`span.c48` "or with code" ×2 | 167×20, 74×19 | 15px/19.5px 400; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`button.c49` sdp-code | 95×28 | 12px/12px 600; ls 0.8px; c #194636; ta center; ws nowrap | bg #ffffff; pad 6px 10px | flex; gap 8px; ai center; relative | border 1px dashed #194636; radius 6px |
| ······`span.c50` "WINTER" | 51×12 | 12px/12px 600; ls 0.8px; c #194636; ta center; ws nowrap |  |  | pointer |
| ······`svg.c51` ×2 | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ······`span.c52` "Copied" | 54×19 | 11px/11px 600; ls 0.5px; c #ffffff; ta center; ws nowrap | bg #20221d; pad 4px 8px | absolute t-25px r-7.67px b32px l46.63px | radius 4px; opacity 0; transition opacity 0.15s; transform matrix(1, 0, 0, 1, -27.1484, 0); pointer |
| ····`p.c53` "Starting at /mo at 0% APR over 24 …" | 342×39 | 14px/19.6px 400; ls 0.6px; c #20221d |  |  |  |
| ·····`span.c8` "$183" | 31×18 | 14px/19.6px 400; ls 0.6px; c #20221d |  |  |  |
| ····`button.c54` sdp-toggle | 167×30 | 14px/14px 500; ls 0.8px; c #194636; ta center; td underline auto #194636; ws nowrap | pad 8px 0 | flex; gap 8px; ai center |  |
| ·····`span.c55` sdp-toggle__closed "See payment options" | 145×14 | 14px/14px 500; ls 0.8px; c #194636; ta center; ws nowrap |  |  | pointer |
| ·····`svg.c56` | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.2s; transform matrix(-1, 0, 0, -1, 0, 0); pointer |
| ····`p.c57` "*Financing payment based on the $4…" | 342×90 | 12px/18px 400; ls 0.6px; c #7a716b |  |  |  |
| ···`div.c58` | 342×106 |  |  | flex wrap; gap 16px; ai center |  |
| ·······`button.c62` sdp-add.product-form__submit | 291×56 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #194636; pad 18px 32px | inline-flex; gap 10px; jc center; ai center; relative | border 1px solid #194636; radius 6px |
| ········`svg.c63` | 18×18 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden | pointer |
| ········`span.c64` "Add to cart ·" ×2 | 197×15, 78×19 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap |  |  | pointer |
| ····`a.c65` "Show more sizes" | 140×34 | 14px/14px 500; ls 0.6px; c #194636; td underline auto #194636; ws nowrap | pad 10px 4px | flex; gap 8px; ai center |  |
| ··`div.c67` | 342×262 |  | bg #f5f3ee | ovf hidden | radius 8px |
| ···`img.c68` | 342×262 |  | fit cover; obj-pos 50% 60% | ovf clip |  |


#### Desktop 1440 · composite (SizeComp)

Source: `SizeComp.dc.html` `[data-sec="hero"]` · board width 1440px · region 1440×844px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1440×844 |  | bg #faf9f6; pad 64px 0 72px |  |  |
| ·`div.c61` | 1282×708 |  | mar 0 79px | grid; cols 651px 591px; rows 707.781px; gap 40px |  |
| ··`div.c62` | 651×708 |  |  | flex column; gap 24px |  |
| ···`p.c63` "A professionally engineered compos…" | 651×17 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase; ws nowrap |  |  |  |
| ···`h1.c64` "12×12 Composite Deck" | 651×61 | 52px/61.36px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ···`p.c65` "Build your own 12×12 composite dec…" | 651×114 | 19px/28.5px 400; ls 0.6px; c #4f453f |  |  |  |
| ···`div.c66` | 651×90 |  |  | grid; cols 651px; rows 23.4062px 58.7969px; gap 8px |  |
| ····`label.c67` "Choose your color" | 651×23 | 13px/23.4px 500; ls 1px; c #7a716b; tt uppercase; ws nowrap |  |  |  |
| ····`select.c68` | 420×59 | 16px/28.8px 400; c #20221d | bg #ffffff; bg-img url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23194636' stroke-width='2'  @calc(100% - 16px) 50%; pad 14px 44px 14px 16px | ovf clip | border 1px solid #20221d; radius 6px |
| ·····`option` "Amazon Gray" ×2 | 0×0 | 16px/28.8px 400; c #20221d; ws nowrap | pad 0 2px 1px |  | pointer |
| ···`div.c69` | 651×249 |  | pad 8px 0 0 | flex column; gap 10px; ai flow-start |  |
| ····`p.c70` "Regular price" | 84×17 | 13px/16.9px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ····`p.c71` "$5,700.00" | 172×36 | 36px/36px 500; ls 0.3px; c #20221d; ws nowrap |  |  |  |
| ····`div.c72` | 324×32 |  |  | flex wrap; gap 10px; ai center |  |
| ·····`span.c73` "or with code" ×2 | 201×23, 91×23 | 18px/23.4px 400; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`button.c74` sdp-code | 113×32 | 14px/14px 600; ls 1.1px; c #194636; ta center; ws nowrap | bg #ffffff; pad 8px 14px | flex; gap 8px; ai center; relative | border 1px dashed #194636; radius 6px |
| ······`span.c75` "WINTER" | 61×14 | 14px/14px 600; ls 1.1px; c #194636; ta center; ws nowrap |  |  | pointer |
| ······`svg.c76` ×2 | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ······`span.c77` "Copied" | 54×19 | 11px/11px 600; ls 0.5px; c #ffffff; ta center; ws nowrap | bg #20221d; pad 4px 8px | absolute t-25px r1.09px b36px l55.39px | radius 4px; opacity 0; transition opacity 0.15s; transform matrix(1, 0, 0, 1, -27.1484, 0); pointer |
| ····`p.c78` "Starting at /mo at 0% APR over 24 …" | 599×22 | 16px/22.4px 400; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`span.c8` "$217" | 34×20 | 16px/22.4px 400; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ····`button.c79` sdp-toggle | 167×30 | 14px/14px 500; ls 0.8px; c #194636; ta center; td underline auto #194636; ws nowrap | pad 8px 0 | flex; gap 8px; ai center |  |
| ·····`span.c80` sdp-toggle__closed "See payment options" | 145×14 | 14px/14px 500; ls 0.8px; c #194636; ta center; ws nowrap |  |  | pointer |
| ·····`svg.c81` | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.2s; transform matrix(-1, 0, 0, -1, 0, 0); pointer |
| ····`p.c82` "*Financing payment based on the $5…" | 651×54 | 12px/18px 400; ls 0.6px; c #7a716b |  |  |  |
| ···`div.c83` | 651×56 |  |  | flex wrap; gap 16px; ai center |  |
| ·······`button.c87.ch2_75` sdp-add.product-form__submit | 293×56 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #194636; pad 18px 32px | inline-flex; gap 10px; jc center; ai center; relative | border 1px solid #194636; radius 6px |
| ········`svg.c88` | 18×18 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden | pointer |
| ········`span.c89` "Add to cart ·" ×2 | 199×15, 79×19 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap |  |  | pointer |
| ····`a.c90` "Show more sizes" | 140×34 | 14px/14px 500; ls 0.6px; c #194636; td underline auto #194636; ws nowrap | pad 10px 4px | flex; gap 8px; ai center |  |
| ··`div.c92` | 591×452 |  | bg #f5f3ee | relative; ovf hidden | radius 8px |
| ···`img.c93` | 591×452 |  | fit cover; obj-pos 50% 60% | ovf clip |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_75:hover` → `background: #123426; border-color: #123426;`
- `.q .c68:focus` → `outline: #194636 solid 2px; outline-offset: 2px;`


#### Mobile 390 · composite (MSizeComp)

Source: `MSizeComp.dc.html` `[data-sec="hero"]` · board width 390px · region 390×1238px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` | 390×1238 |  | bg #faf9f6; pad 32px 0 56px |  |  |
| ·`div.c39` | 342×1150 |  | mar 0 24px | grid; cols 342px; rows 261.547px 860.375px; gap 28px |  |
| ··`div.c40` | 342×860 |  |  | flex column; gap 24px |  |
| ···`p.c41` "A professionally engineered compos…" | 342×34 | 13px/16.9px 500; ls 1.6px; c #194636; tt uppercase |  |  |  |
| ···`h1.c42` "12×12 Composite Deck" | 342×38 | 32px/37.76px 600; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ···`p.c43` "Build your own 12×12 composite dec…" | 342×179 | 17px/25.5px 400; ls 0.6px; c #4f453f |  |  |  |
| ···`div.c44` | 342×90 |  |  | grid; cols 342px; rows 23.4062px 58.7969px; gap 8px |  |
| ····`label.c45` "Choose your color" | 342×23 | 13px/23.4px 500; ls 1px; c #7a716b; tt uppercase; ws nowrap |  |  |  |
| ····`select.c46` | 342×59 | 16px/32.4px 400; c #20221d | bg #ffffff; bg-img url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23194636' stroke-width='2'  @calc(100% - 16px) 50%; pad 14px 44px 14px 16px | ovf clip | border 1px solid #20221d; radius 6px |
| ·····`option` "Amazon Gray" ×2 | 0×0 | 16px/32.4px 400; c #20221d; ws nowrap | pad 0 2px 1px |  | pointer |
| ···`div.c47` | 342×294 |  | pad 8px 0 0 | flex column; gap 10px; ai flow-start |  |
| ····`p.c48` "Regular price" | 84×17 | 13px/16.9px 400; ls 0.6px; c #7a716b; ws nowrap |  |  |  |
| ····`p.c49` "$5,700.00" | 153×32 | 32px/32px 500; ls 0.3px; c #20221d; ws nowrap |  |  |  |
| ····`div.c50` | 273×28 |  |  | flex; gap 8px; ai center |  |
| ·····`span.c51` "or with code" ×2 | 170×20, 77×19 | 15px/19.5px 400; ls 0.6px; c #20221d; ws nowrap |  |  |  |
| ·····`button.c52` sdp-code | 95×28 | 12px/12px 600; ls 0.8px; c #194636; ta center; ws nowrap | bg #ffffff; pad 6px 10px | flex; gap 8px; ai center; relative | border 1px dashed #194636; radius 6px |
| ······`span.c53` "WINTER" | 51×12 | 12px/12px 600; ls 0.8px; c #194636; ta center; ws nowrap |  |  | pointer |
| ······`svg.c54` ×2 | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ······`span.c55` "Copied" | 54×19 | 11px/11px 600; ls 0.5px; c #ffffff; ta center; ws nowrap | bg #20221d; pad 4px 8px | absolute t-25px r-7.67px b32px l46.63px | radius 4px; opacity 0; transition opacity 0.15s; transform matrix(1, 0, 0, 1, -27.1484, 0); pointer |
| ····`p.c56` "Starting at /mo at 0% APR over 24 …" | 342×39 | 14px/19.6px 400; ls 0.6px; c #20221d |  |  |  |
| ·····`span.c8` "$217" | 30×18 | 14px/19.6px 400; ls 0.6px; c #20221d |  |  |  |
| ····`button.c57` sdp-toggle | 167×30 | 14px/14px 500; ls 0.8px; c #194636; ta center; td underline auto #194636; ws nowrap | pad 8px 0 | flex; gap 8px; ai center |  |
| ·····`span.c58` sdp-toggle__closed "See payment options" | 145×14 | 14px/14px 500; ls 0.8px; c #194636; ta center; ws nowrap |  |  | pointer |
| ·····`svg.c59` | 14×14 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.2s; transform matrix(-1, 0, 0, -1, 0, 0); pointer |
| ····`p.c60` "*Financing payment based on the $5…" | 342×90 | 12px/18px 400; ls 0.6px; c #7a716b |  |  |  |
| ···`div.c61` | 342×106 |  |  | flex wrap; gap 16px; ai center |  |
| ·······`button.c65.ch2_75` sdp-add.product-form__submit | 293×56 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap | bg #194636; pad 18px 32px | inline-flex; gap 10px; jc center; ai center; relative | border 1px solid #194636; radius 6px |
| ········`svg.c66` | 18×18 | stroke #ffffff; fill none; sw 1.8px |  | ovf hidden | pointer |
| ········`span.c67` "Add to cart ·" ×2 | 199×15, 79×19 | 15px/15px 400; ls 1px; c #ffffff; tt uppercase; ta center; ws nowrap |  |  | pointer |
| ····`a.c68` "Show more sizes" | 140×34 | 14px/14px 500; ls 0.6px; c #194636; td underline auto #194636; ws nowrap | pad 10px 4px | flex; gap 8px; ai center |  |
| ··`div.c70` | 342×262 |  | bg #f5f3ee | ovf hidden | radius 8px |
| ···`img.c71` | 342×262 |  | fit cover; obj-pos 50% 60% | ovf clip |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_75:hover` → `background: #123426; border-color: #123426;`
- `.q .c46:focus` → `outline: #194636 solid 2px; outline-offset: 2px;`


---

## 29. `main-product` (3 templates: `product`, `product.reserve`, `product.split`)

Behaviour: financing box opens with `max-height` + `transition: max-height .3s` (and `opacity` 0→1); series groups are `<details>` with `transition: grid-template-rows .35s` and chevron `transform .3s`; gallery arrows `opacity .35` when disabled, hover `#2c594d` + `scale(1.05)`; sale timer counts down to the `sale_end` setting. Collapsible tabs rotate the chevron 180° (`.sh[open] > summary svg`).


#### 29a · product (standard) · desktop 1440 (ProductWood)

Source: `ProductWood.dc.html` `[data-sec="main"]` · board width 1440px · region 1440×1788px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1440×1788 |  | bg #f7f9fa; pad 36px 0 52px |  |  |
| ··`div.c62` | 1400×1700 |  | pad 0 50px; mar 0 20px |  |  |
| ······`div.c66` | 780×34 |  | mar 0 0 14px | flex; gap 6px; jc space-between; ai center |  |
| ·······`div.c67` ×4 | 181×34, 188×34, 185×34 (+1) |  | pad 6px | flex; gap 6px; ai center | border 1px solid #c6c6c6; radius 8px |
| ········`img.c68` ×7 | 20×20, 70×25 |  | fit contain | ovf clip |  |
| ········`span.c69` "Assemble within a few hours" ×4 | 141×18, 148×18, 145×18 (+1) | 10px/18px 400; ls 0.6px; c #212121; ws nowrap |  |  |  |
| ·······`div.c77` custom-main-slider | 780×400 |  |  | relative; z 1; ovf hidden | radius 4px |
| ········`div.c78` swiper-wrapper | 780×400 |  |  | flex; relative; z 1 | transform matrix(1, 0, 0, 1, 0, 0) |
| ···········`img.c81` ×42 | 780×400 |  | fit cover | ovf clip | radius 12px |
| ········`div.c82.ch2_315` swiper-button-prev | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t200px r738px b192px l12px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; opacity 0.35; transition 0.3s; pointer |
| ·········`svg` ×2 | 12×20 | stroke #ffffff; fill none; sw 2.2px | mar 5px 9px | absolute t0 r0 b0 l0; ovf hidden | pointer |
| ········`div.c84.ch2_317` swiper-button-next | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t200px r12px b192px l738px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition 0.3s; pointer |
| ······`div.c85` | 780×151 |  | mar 0 0 16px | grid; cols repeat(5, 151.19px); rows 151.188px; gap 6px |  |
| ·······`div.c86` gallery-image-item ×5 | 151×151 |  |  | ovf hidden | radius 12px; shadow #000000@.08 0px 2px 6px 0px |
| ········`img.c87` ×5 | 151×151 |  | fit cover | ovf clip | transition transform 0.3s |
| ····`div.c90` | 520×1700 |  | pad 0 0 0 50px |  |  |
| ·······`a.c93` | 331×23 |  |  |  |  |
| ········`div.c94` | 331×29 |  |  | inline-flex; gap 12px; ai center | pointer |
| ··········`img.c96` | 120×21 |  | fit fill | ovf clip | pointer |
| ·········`div.c97` "4.8 / 5 stars" | 199×29 | 16px/28.8px 400; ls 0.6px; c #000000; ws nowrap |  | flex; gap 8px; ai center | pointer |
| ··········`span.c98` "reviews" ×2 | 101×29, 39×20 | 16px/28.8px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ······`p.c99` "A-DIY Patented Deck System" | 268×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap | bg #eeeeeb; pad 0 10px; mar 15px 0 0 |  | radius 5px |
| ·······`h1.c101` "Wood Deck" | 470×47 | 36px/46.8px 600; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ······`p.c102` "Grade 1 Southern Yellow Pine. Pres…" | 470×27 | 15px/27px 300; ls 0.6px; c #1b3d2f; ws nowrap | mar 5px 0 |  |  |
| ·······`div.c104` | 470×50 |  |  | flex wrap; gap 8px 14px; ai center |  |
| ···········`span.c108` price-item "$4,899.00" | 150×45 | 30px/45px 500; ls 1.3px; c #121212; ws nowrap |  | inline-block |  |
| ········`span.c109` bfcm-price-badge "Free Shipping included" | 174×23 | 12px/normal 600; ls 0.6px; c #194636; ws nowrap | bg #e3ede8; pad 4px 10px | flex; gap 4px; ai center | radius 999px |
| ·········`img.c110` | 14×14 |  | fit fill | ovf clip |  |
| ·······`div.c112` | 300×32 |  |  | inline-flex wrap; gap 6px; ai flow-end |  |
| ········`span.c113` "or" ×2 | 16×27, 69×27 | 15px/27px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ········`span.c114` discounted-price "$4,399.00" | 115×32 | 25px/normal 400; c #ff5a5f; ws nowrap |  |  |  |
| ········`div.c116` | 82×27 |  |  | flex; gap 5px; ai center; relative | pointer |
| ·········`span.c117` "WINTER" | 61×27 | 15px/27px 600; ls 0.5px; c #2c2c2c; ws nowrap |  |  | pointer |
| ·········`button.c118` copy-btn | 16×16 | 13.33px/normal 400; c #2c2c2c; ta center; ws nowrap |  | flex; ai center |  |
| ··········`svg.c119` | 16×16 | stroke #2c2c2c; fill none; sw 2px |  | ovf hidden | transition transform 0.15s; pointer |
| ·······`div.c121` | 470×25 |  |  | flex; gap 12px; ai center |  |
| ··········`p.c124` "Starting at /mo or 0% APR with ." | 294×25 | 14px/25.2px 400; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ···········`span.c8` affirm-ala-price "$205" | 35×18 | 14px/25.2px 400; ls 0.6px; c #333333; ws nowrap |  |  |  |
| ···········`span.c125` ×2 | 44×18 |  | bg-img url(img) / contain @50% 50% | inline-block; relative |  |
| ········`span.c127` "\|" | 4×22 | 12px/21.6px 400; ls 0.6px; c #adadad; ws nowrap |  |  |  |
| ········`button.c128` financing-toggle-btn | 79×15 | 12px/normal 400; c #222222; ta center; ws nowrap |  | flex; gap 4px; ai center |  |
| ·········`span.c129` toggle-text "Show more" | 60×15 | 12px/normal 400; c #222222; ta center; ws nowrap |  |  | pointer |
| ·········`svg.c130` | 10×7 | stroke #222222; fill none; sw 1.5px | mar 0 0 0 5px | flex; jc center; ai center; ovf hidden | transition transform 0.3s; transform matrix(1, 0, 0, 1, 0, 0); pointer |
| ·······`div.c131` financing-box-container | 470×2 |  | bg #ffffff; pad 0 10px | ovf hidden | border 1px solid transparent; radius 8px; opacity 0; transition max-height 0.3s |
| ········`div.c132` ×2 | 448×50 |  | pad 8px 0 | grid; cols 120px 224.34px 87.64px; rows 32.5938px; gap 8px | border b:1px solid #f0f0f0 |
| ·········`div.c135` "Pay Month With Affirm" ×3 | 224×20 | 11px/19.8px 400; ls 0.6px; c #444444; ws nowrap |  |  |  |
| ··········`a.c137.ch2_454` "Learn More" ×3 | 88×30 | 12px/21.6px 500; ls 0.6px; c #ffffff; ws nowrap | bg #1b3d2f; pad 4px 10px | inline-block | radius 6px; transition background-color 0.2s |
| ········`div.c138` | 448×49 |  | pad 8px 0 | grid; cols 120px 224.34px 87.64px; rows 32.5938px; gap 8px |  |
| ······`hr.c139` ×3 | 470×1 |  | bg #121212@.2; mar 15px 0 | ovf hidden |  |
| ·······`div.c141` "Step 1: Choose Material" | 470×35 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ·······`div.c142` | 470×113 |  |  | grid; cols repeat(2, 227px); rows 112.609px; gap 16px |  |
| ········`a.c143.ch2_488` | 227×113 |  | bg #ecebeb; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ··········`img.c145` ×2 | 50×60 |  | max-w 50px; fit contain | ovf clip | pointer |
| ·········`div.c146` "Pressure Treated" ×2 | 115×25, 72×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ········`a.c147.ch2_496` | 227×113 |  | bg #ffffff; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ········`legend.c151` "Step 2: Choose Size (ft.)" | 470×31 | 14px/21px 400; ls 0.4px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ········`div.c152` | 470×422 |  |  | flex column; gap 15px |  |
| ·········`details.c153` ×2 | 470×382, 470×25 |  |  | grid; cols 470px; rows 25.2031px 357px; ovf hidden | transition grid-template-rows 0.35s |
| ··········`summary.c154` ×2 | 470×25 |  |  | list-item; relative |  |
| ···········`span.c8` "Standard Series" ×2 | 108×18, 106×18 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ···········`span.c155` ×2 | 10×7 |  | mar 0 0 0 5px | inline-flex; jc center; ai center | transition transform 0.3s; transform matrix(1, 0, 0, 1, 0, 0); pointer |
| ············`svg.c156` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ··········`div.c157` series-cards-grid ×2 | 470×357, 470×244 |  | pad 15px 0 | grid; cols repeat(3, 148.64px); rows 101px 101px 101px; gap 12px |  |
| ············`label.c159.ch2_530` card-label | 144×92 |  | bg #ecebeb; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ············`i.c160` ×15 | 144×92 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | radius 40px; shadow #121212@0 0px 4px 5px 0px; pointer |
| ············`img.c145` ×3 | 132×52 |  | max-w 131.66px; fit contain | ovf clip | pointer |
| ············`span.c162` size-title "12 x 12" ×15 | 45×14, 49×14, 48×14 (+4) | 14px/14px 400; ls 1px; c #000000; ta center; ws nowrap |  |  | pointer |
| ············`label.c164.ch2_541` card-label ×14 | 144×92 |  | bg #ffffff; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ············`img.c145` ×8 | 132×52 |  | max-w 131.67px; fit contain | ovf clip | pointer |
| ············`svg.c156` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.3s; pointer |
| ······`div.c184` | 470×64 |  | bg #f8f9fa; pad 10px 0 0 |  | radius 6px |
| ·······`h2.c185` "Get it delivered by" | 470×22 | 17px/22.1px 600; c #194636; ta center; ws nowrap | mar 0 0 3px |  |  |
| ········`span.c8` delivery-date-range "December 24–28" | 132×21 | 17px/22.1px 600; c #194636; ta center; ws nowrap |  |  |  |
| ·······`p.c186` delivery-subtext "delivered in 10–14 business days" | 470×29 | 16px/28.8px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  |  |
| ········`span.c187` "In stock" | 59×20 | 16px/28.8px 500; ls 0.6px; c #000000; ta center; ws nowrap | mar 0 6px 0 0 |  |  |
| ··········`button.c192.ch2_729` product-form__submit | 470×66 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap | bg #194636; pad 20px 0; mar 0 0 10px | flex; gap 10px; jc center; ai center; relative | radius 5px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···········`svg.c193` | 20×20 | stroke #ffffff; fill none; sw 1px |  | ovf hidden | pointer |
| ···········`span.c194` "Add to cart" | 110×26 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap |  |  | pointer |
| ········`span.c8` "Starting at /mo or 0% APR with ." ×2 | 415×18, 35×18 | 14px/25.2px 400; ls 0.6px; c #121212@.75; ws nowrap |  |  |  |
| ·········`a.c198` "See if you qualify" | 115×18 | 14px/25.2px 400; ls 0.6px; c #000000; td underline auto #000000; ws nowrap |  |  |  |
| ······`div.c199` | 470×47 |  | bg #a33429; pad 10px 16px; mar 12px 0 | flex; gap 12px; jc center; ai center | radius 6px; shadow #000000@.1 0px 2px 4px 0px |
| ·······`div.c200` | 163×26 |  |  | flex; gap 10px; ai center |  |
| ········`span.c201` "%" | 26×26 | 13px/23.4px 700; ls 0.6px; c #a33429; ws nowrap | bg #ffffff | flex; jc center; ai center | radius 50% |
| ········`span.c202` "Winter Sale Ends in:" | 127×25 | 14px/25.2px 400; ls 0.2px; c #ffffff; ws nowrap |  |  |  |
| ·······`div.c203` ": : :" | 147×27 | 15px/27px 600; ls 0.6px; c #ffffff; ws nowrap |  |  |  |
| ········`span.c8` js-timer-days "10d" ×4 | 26×19, 29×19, 31×19 (+1) | 15px/27px 600; ls 0.6px; c #ffffff; ws nowrap |  |  |  |
| ······`div.c204` | 470×169 |  | bg #f4f4f4; pad 22px; mar 20px 0 |  | radius 8px |
| ·······`div.c205` | 426×52 |  | mar 0 0 20px | flex; gap 16px; ai flow-start |  |
| ·········`img.c207` | 52×52 |  | fit cover | ovf clip | radius 50% |
| ·········`span.c208` | 14×14 |  | bg #52c41a | absolute t38px r0 b0 l38px | border 2px solid #ffffff; radius 50% |
| ········`div.c209` | 228×43 |  |  | flex column; gap 3px |  |
| ·········`h2.c210` "Need Assistance?" | 228×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ·········`p.c211` "Talk to an A-DIY Product Specialis…" | 228×20 | 13.5px/19.57px 400; ls 0.6px; c #555555; ws nowrap |  |  |  |
| ·······`div.c212` | 426×53 |  |  | grid; cols repeat(2, 207px); rows 53.2031px; gap 12px |  |
| ········`a.c213.ch2_793` ×2 | 207×53 |  | bg #ffffff; pad 12px 14px | flex; gap 10px; jc center; ai center | border 2px solid #194636; radius 6px; transition 0.2s |
| ·········`svg.c214` ×2 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·········`span.c215` "+1 (786) 358-2872" ×2 | 120×25, 85×25 | 14px/25.2px 600; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ······`div.c217` | 470×63 |  | mar 25px 0 0 |  | border t:1px solid #121212@.08 b:1px solid #121212@.08 |
| ········`summary.c219` ×3 | 470×61 |  | pad 20px 0 | flex; relative |  |
| ··········`h2.c221` "Product Details" ×3 | 118×21, 143×21, 73×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·········`svg.c222` ×3 | 10×6 | stroke none; fill #121212@.75; sw 1px |  | absolute t28.39px r15px b26.42px l445px; ovf hidden | transition transform 0.3s; pointer |
| ········`div.c223` ×3 | 470×1695, 470×227, 470×101 |  | pad 0 10px; mar 0 0 15px | ovf auto |  |
| ··········`span.c8` "Premium Kiln Dried Pressure Treate…" ×4 | 329×20, 409×20, 388×20 (+1) | 16px/20.8px 400; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ··········`span.c8` "Skip the stress of measuring, cutt…" ×22 | 444×68, 431×43, 209×18 (+18) | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ·········`ul.c228` ×3 | 450×429, 450×146, 450×226 |  | pad 0 0 0 15px; mar 10px 0 |  |  |
| ··········`span.c8` "Effortless DIY Installation – Pate…" | 410×41 | 16px/20.8px 400; ls 0.6px; c #121212 |  |  |  |
| ·········`h2.c235` "Product Dimensions" | 450×23 | 18px/23.4px 600; ls 0.6px; c #121212; ws nowrap | mar 14.94px 0 |  |  |
| ·········`p.c236` "All dimensions advertised by A-DIY…" ×2 | 450×151 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 |  |  |
| ·········`p.c237` "Customers are responsible for ensu…" | 450×76 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 0 |  |  |
| ······`div.c239` ×2 | 470×62 |  |  |  | border b:1px solid #121212@.08 |
| ·········`p.c243` "Your deck ships via LTL ground fre…" ×2 | 450×227, 450×101 | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ··········`strong.c244` "Shipping:" ×2 | 60×18, 215×18 | 14px/25.2px 700; c #121212@.75 |  |  |  |
| ··········`a.c245.ch2_979` ×2 | 156×18, 390×43 |  |  |  | transition text-decoration-thickness 0.1s |
| ···········`strong.c246` "View Shipping Details →" ×3 | 156×18, 390×43, 14×18 | 14px/25.2px 700; c #121212@.85 |  |  | pointer |
| ··········`a.c245.ch2_1017` "View Warranty Details" | 156×18 | 14px/25.2px 400; c #121212@.85; td underline auto #121212@.85 |  |  | transition text-decoration-thickness 0.1s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .sh[open] > summary svg` → `transform: rotate(180deg) !important;`
- `.q .ch2_991:hover` (×3 selectors) → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .ch2_317:hover` (×2 selectors) → `background-color: #2c594d; transform: scale(1.05);`
- `.q .ch2_541:hover` (×15 selectors) → `border-color: #121212;`
- `.q .ch2_729:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`
- `.q .ch2_496:hover` (×2 selectors) → `border: 1.5px solid #1b3d2f;`
- `.q .ch2_454:hover` (×3 selectors) → `background-color: #122b21;`
- `.q .ch2_799:hover` (×2 selectors) → `background-color: #194636; color: #ffffff;`


#### 29a · mobile 390 (MProductWood)

Source: `MProductWood.dc.html` `[data-sec="main"]` · board width 390px · region 390×2120px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` | 390×2120 |  | bg #f7f9fa; pad 10px 0 39px |  |  |
| ··`div.c40` | 390×2071 |  | pad 0 15px |  |  |
| ······`div.c44` | 360×66 |  | mar 0 0 14px | flex wrap; gap 6px; jc space-between; ai center |  |
| ·······`div.c45` ×4 | 176×30 |  | pad 6px | flex; gap 6px; ai center | border 1px solid #c6c6c6; radius 8px |
| ········`img.c46` ×7 | 15×15, 55×20 |  | fit contain | ovf clip |  |
| ········`span.c47` "Assemble within a few hours" ×4 | 128×16, 135×16, 132×16 (+1) | 9px/16.2px 400; ls 0.6px; c #212121; ws nowrap |  |  |  |
| ·······`div.c52` custom-main-slider | 360×200 |  |  | relative; z 1; ovf hidden | radius 4px |
| ········`div.c53` swiper-wrapper | 360×200 |  |  | flex; relative; z 1 | transform matrix(1, 0, 0, 1, 0, 0) |
| ···········`img.c56` ×42 | 360×200 |  | fit cover | ovf clip | radius 12px |
| ········`div.c57.ch2_315` swiper-button-prev | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t100px r318px b92px l12px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; opacity 0.35; transition 0.3s; pointer |
| ·········`svg` ×2 | 12×20 | stroke #ffffff; fill none; sw 2.2px | mar 5px 9px | absolute t0 r0 b0 l0; ovf hidden | pointer |
| ········`div.c59.ch2_317` swiper-button-next | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t100px r12px b92px l318px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition 0.3s; pointer |
| ······`div.c60` | 360×67 |  | mar 0 0 16px | grid; cols repeat(5, 67.19px); rows 67.1875px; gap 6px |  |
| ·······`div.c61` gallery-image-item ×5 | 67×67 |  |  | ovf hidden | radius 12px; shadow #000000@.08 0px 2px 6px 0px |
| ········`img.c62` ×5 | 67×67 |  | fit cover | ovf clip | transition transform 0.3s |
| ·······`a.c68` | 331×23 |  |  |  |  |
| ········`div.c69` | 331×32 |  |  | inline-flex; gap 12px; ai center | pointer |
| ··········`img.c71` | 120×21 |  | fit fill | ovf clip | pointer |
| ·········`div.c72` "4.8 / 5 stars" | 199×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap |  | flex; gap 8px; ai center | pointer |
| ··········`span.c73` "reviews" ×2 | 101×32, 44×23 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ······`p.c74` "A-DIY Patented Deck System" | 268×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap | bg #eeeeeb; pad 0 10px; mar 15px 0 0 |  | radius 5px |
| ·······`h1.c76` "Wood Deck" | 360×47 | 36px/46.8px 600; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ······`p.c77` "Grade 1 Southern Yellow Pine. Pres…" | 360×54 | 15px/27px 300; ls 0.6px; c #1b3d2f | mar 5px 0 |  |  |
| ·······`div.c79` | 360×50 |  |  | flex; gap 8px; ai center |  |
| ···········`span.c83` price-item "$4,899.00" | 150×45 | 30px/45px 500; ls 1.3px; c #121212; ws nowrap |  | inline-block |  |
| ········`span.c84` bfcm-price-badge "Free Shipping included" | 143×19 | 9.72px/normal 600; ls 0.6px; c #194636; ws nowrap | bg #e3ede8; pad 3px 8px | flex; gap 3px; ai center | radius 999px |
| ·········`img.c85` | 12×12 |  | fit fill | ovf clip |  |
| ·······`div.c87` | 300×32 |  |  | inline-flex wrap; gap 6px; ai flow-end |  |
| ········`span.c88` "or" ×2 | 16×27, 69×27 | 15px/27px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ········`span.c89` discounted-price "$4,399.00" | 115×32 | 25px/normal 400; c #ff5a5f; ws nowrap |  |  |  |
| ········`div.c91` | 82×27 |  |  | flex; gap 5px; ai center; relative | pointer |
| ·········`span.c92` "WINTER" | 61×27 | 15px/27px 600; ls 0.5px; c #2c2c2c; ws nowrap |  |  | pointer |
| ·········`button.c93` copy-btn | 16×16 | 13.33px/normal 400; c #2c2c2c; ta center; ws nowrap |  | flex; ai center |  |
| ··········`svg.c94` | 16×16 | stroke #2c2c2c; fill none; sw 2px |  | ovf hidden | transition transform 0.15s; pointer |
| ·······`div.c96` | 360×22 |  |  | flex; gap 12px; ai center |  |
| ··········`p.c99` "Starting at /mo or 0% APR with ." | 235×21 | 11px/19.8px 400; ls 0.6px; c #333333; ta center; ws nowrap |  |  |  |
| ···········`span.c8` affirm-ala-price "$205" | 28×14 | 11px/19.8px 400; ls 0.6px; c #333333; ta center; ws nowrap |  |  |  |
| ···········`span.c100` ×2 | 44×18 |  | bg-img url(img) / contain @50% 50% | inline-block; relative |  |
| ········`span.c102` "\|" | 4×22 | 12px/21.6px 400; ls 0.6px; c #adadad; ws nowrap |  |  |  |
| ········`button.c103` financing-toggle-btn | 74×14 | 11px/normal 400; c #222222; ta center; ws nowrap |  | flex; gap 4px; ai center |  |
| ·········`span.c104` toggle-text "Show more" | 55×14 | 11px/normal 400; c #222222; ta center; ws nowrap |  |  | pointer |
| ·········`svg.c105` | 10×7 | stroke #222222; fill none; sw 1.5px | mar 0 0 0 5px | flex; jc center; ai center; ovf hidden | transition transform 0.3s; transform matrix(1, 0, 0, 1, 0, 0); pointer |
| ·······`div.c106` financing-box-container | 360×2 |  | bg #ffffff; pad 0 10px | ovf hidden | border 1px solid transparent; radius 8px; opacity 0; transition max-height 0.3s |
| ········`div.c107` ×2 | 338×49 |  | pad 8px 0 | grid; cols 60px 189.75px 72.25px; rows 32.4062px; gap 8px | border b:1px solid #f0f0f0 |
| ·········`div.c110` "Pay Month With Affirm" ×3 | 190×20 | 11px/19.8px 400; ls 0.6px; c #444444; ws nowrap |  |  |  |
| ··········`a.c112.ch2_454` "Learn More" ×3 | 72×24 | 9px/16.2px 500; ls 0.6px; c #ffffff; ws nowrap | bg #1b3d2f; pad 4px 10px | inline-flex; ai center | radius 6px; transition background-color 0.2s |
| ········`div.c113` | 338×48 |  | pad 8px 0 | grid; cols 60px 189.75px 72.25px; rows 32.4062px; gap 8px |  |
| ······`hr.c114` ×3 | 360×1 |  | bg #121212@.2; mar 15px 0 | ovf hidden |  |
| ·······`div.c116` "Step 1: Choose Material" | 360×35 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ·······`div.c117` | 360×111 |  |  | grid; cols repeat(2, 172px); rows 111.406px; gap 16px |  |
| ········`a.c118.ch2_488` | 172×111 |  | bg #ecebeb; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ··········`img.c120` ×2 | 50×59 |  | max-w 50px; fit contain | ovf clip | pointer |
| ·········`div.c121` "Pressure Treated" ×2 | 115×25, 72×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ········`a.c122.ch2_496` | 172×111 |  | bg #ffffff; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ········`legend.c126` "Step 2: Choose Size (ft.)" | 360×31 | 14px/21px 400; ls 0.4px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ········`div.c127` | 360×422 |  |  | flex column; gap 15px |  |
| ·········`details.c128` ×2 | 360×382, 360×25 |  |  | grid; cols 360px; rows 25.2031px 357px; ovf hidden | transition grid-template-rows 0.35s |
| ··········`summary.c129` ×2 | 360×25 |  |  | list-item; relative |  |
| ···········`span.c8` "Standard Series" ×2 | 108×18, 106×18 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ···········`span.c130` ×2 | 10×7 |  | mar 0 0 0 5px | inline-flex; jc center; ai center | transition transform 0.3s; transform matrix(1, 0, 0, 1, 0, 0); pointer |
| ············`svg.c131` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ··········`div.c132` series-cards-grid ×2 | 360×357, 360×244 |  | pad 15px 0 | grid; cols repeat(3, 112px); rows 101px 101px 101px; gap 12px |  |
| ············`label.c134.ch2_530` card-label | 107×92 |  | bg #ecebeb; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ············`i.c135` ×15 | 107×92 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | radius 40px; shadow #121212@0 0px 4px 5px 0px; pointer |
| ············`img.c120` ×11 | 95×52 |  | max-w 95px; fit contain | ovf clip | pointer |
| ············`span.c137` size-title "12 x 12" ×15 | 45×14, 49×14, 48×14 (+4) | 14px/14px 400; ls 1px; c #000000; ta center; ws nowrap |  |  | pointer |
| ············`label.c138.ch2_541` card-label ×14 | 107×92 |  | bg #ffffff; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ············`svg.c131` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.3s; pointer |
| ······`div.c155` | 360×68 |  | bg #f8f9fa; pad 10px 0 0 |  | radius 6px |
| ·······`h2.c156` "Get it delivered by" | 360×22 | 17px/22.1px 600; c #194636; ta center; ws nowrap | mar 0 0 3px |  |  |
| ········`span.c8` delivery-date-range "December 24–28" | 132×21 | 17px/22.1px 600; c #194636; ta center; ws nowrap |  |  |  |
| ·······`p.c157` delivery-subtext "delivered in 10–14 business days" | 360×32 | 18px/32.4px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  |  |
| ········`span.c158` "In stock" | 66×23 | 18px/32.4px 500; ls 0.6px; c #000000; ta center; ws nowrap | mar 0 6px 0 0 |  |  |
| ··········`button.c163.ch2_729` product-form__submit | 360×66 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap | bg #194636; pad 20px 0; mar 0 0 10px | flex; gap 10px; jc center; ai center; relative | radius 5px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···········`svg.c164` | 20×20 | stroke #ffffff; fill none; sw 1px |  | ovf hidden | pointer |
| ···········`span.c165` "Add to cart" | 110×26 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap |  |  | pointer |
| ········`span.c169` "Starting at /mo or 0% APR with ." ×2 | 360×21, 28×14 | 11px/19.8px 400; ls 0.6px; c #121212@.75; ta center; ws nowrap |  |  |  |
| ·········`a.c170` "See if you qualify" | 93×14 | 11px/19.8px 400; ls 0.6px; c #000000; ta center; td underline auto #000000; ws nowrap |  |  |  |
| ······`div.c171` | 360×46 |  | bg #a33429; pad 10px 12px; mar 12px 0 | flex; gap 10px; jc center; ai center | radius 6px; shadow #000000@.1 0px 2px 4px 0px |
| ·······`div.c172` | 154×26 |  |  | flex; gap 10px; ai center |  |
| ········`span.c173` "%" | 26×26 | 13px/23.4px 700; ls 0.6px; c #a33429; ws nowrap | bg #ffffff | flex; jc center; ai center | radius 50% |
| ········`span.c174` "Winter Sale Ends in:" | 118×23 | 13px/23.4px 400; ls 0.2px; c #ffffff; ws nowrap |  |  |  |
| ·······`div.c175` ": : :" | 132×25 | 14px/25.2px 600; ls 0.6px; c #ffffff; ws nowrap |  |  |  |
| ········`span.c8` js-timer-days "10d" ×4 | 24×18, 27×18, 22×18 | 14px/25.2px 600; ls 0.6px; c #ffffff; ws nowrap |  |  |  |
| ······`div.c176` | 360×144 |  | bg #f4f4f4; pad 15px 10px; mar 20px 0 |  | radius 8px |
| ·······`div.c177` | 340×52 |  | mar 0 0 20px | flex; gap 16px; ai flow-start |  |
| ·········`img.c179` | 52×52 |  | fit cover | ovf clip | radius 50% |
| ·········`span.c180` | 14×14 |  | bg #52c41a | absolute t38px r0 b0 l38px | border 2px solid #ffffff; radius 50% |
| ········`div.c181` | 228×43 |  |  | flex column; gap 3px |  |
| ·········`h2.c182` "Need Assistance?" | 228×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ·········`p.c183` "Talk to an A-DIY Product Specialis…" | 228×20 | 13.5px/19.57px 400; ls 0.6px; c #555555; ws nowrap |  |  |  |
| ·······`div.c184` | 340×42 |  |  | grid; cols repeat(2, 164px); rows 41.5938px; gap 12px |  |
| ········`a.c185.ch2_793` ×2 | 164×42 |  | bg #ffffff; pad 8px 4px | flex; gap 8px; jc center; ai center | border 2px solid #194636; radius 6px; transition 0.2s |
| ·········`svg.c186` ×2 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·········`span.c187` "+1 (786) 358-2872" ×2 | 104×22, 74×22 | 12px/21.6px 600; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ······`div.c189` | 360×63 |  | mar 25px 0 0 |  | border t:1px solid #121212@.08 b:1px solid #121212@.08 |
| ········`summary.c191` ×3 | 360×61 |  | pad 20px 0 | flex; relative |  |
| ··········`h2.c193` "Product Details" ×3 | 118×21, 143×21, 73×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·········`svg.c194` ×3 | 10×6 | stroke none; fill #121212@.75; sw 1px |  | absolute t28.39px r15px b26.42px l335px; ovf hidden | transition transform 0.3s; pointer |
| ········`div.c195` ×3 | 360×1981, 360×277, 360×101 |  | pad 0 10px; mar 0 0 15px | ovf auto |  |
| ··········`span.c8` "Premium Kiln Dried Pressure Treate…" ×2 | 367×23, 272×23 | 18px/20.8px 400; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ··········`span.c8` "A High-Quality Deck, Without the H…" ×3 | 330×44, 327×44, 303×44 | 18px/20.8px 400; ls 0.6px; c #121212 |  |  |  |
| ··········`span.c8` "Skip the stress of measuring, cutt…" ×22 | 338×94, 340×68, 209×18 (+19) | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ·········`ul.c200` ×3 | 340×591, 340×171, 340×226 |  | pad 0 0 0 15px; mar 10px 0 |  |  |
| ·········`h2.c208` "Product Dimensions" | 340×23 | 18px/23.4px 600; ls 0.6px; c #121212; ws nowrap | mar 14.94px 0 |  |  |
| ·········`p.c209` "All dimensions advertised by A-DIY…" ×2 | 340×202, 340×176 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 |  |  |
| ·········`p.c211` "Customers are responsible for ensu…" | 340×101 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 0 |  |  |
| ······`div.c213` ×2 | 360×62 |  |  |  | border b:1px solid #121212@.08 |
| ·········`p.c217` "Your deck ships via LTL ground fre…" ×2 | 340×277, 340×101 | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ··········`strong.c218` "Shipping:" ×2 | 60×18, 215×18 | 14px/25.2px 700; c #121212@.75 |  |  |  |
| ··········`a.c219.ch2_979` ×2 | 290×43, 337×43 |  |  |  | transition text-decoration-thickness 0.1s |
| ···········`strong.c220` "View Shipping Details →" ×3 | 290×43, 337×43, 14×18 | 14px/25.2px 700; c #121212@.85 |  |  | pointer |
| ··········`a.c219.ch2_1017` "View Warranty Details" | 156×18 | 14px/25.2px 400; c #121212@.85; td underline auto #121212@.85 |  |  | transition text-decoration-thickness 0.1s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .sh[open] > summary svg` → `transform: rotate(180deg) !important;`
- `.q .ch2_991:hover` (×3 selectors) → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .ch2_317:hover` (×2 selectors) → `background-color: #2c594d; transform: scale(1.05);`
- `.q .ch2_541:hover` (×15 selectors) → `border-color: #121212;`
- `.q .ch2_729:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`
- `.q .ch2_496:hover` (×2 selectors) → `border: 1.5px solid #1b3d2f;`
- `.q .ch2_454:hover` (×3 selectors) → `background-color: #122b21;`
- `.q .ch2_799:hover` (×2 selectors) → `background-color: #194636; color: #ffffff;`


**29a composite variant**

- **ProductComposite** (`ProductComposite.dc.html` `main`, 1440×1888px): 9 style signatures not in `ProductWood`, 4 of `ProductWood`'s absent.
  - new: `div.c176` {"disp":"flex","jc":"center","ai":"center","gap":"16px"}
  - new: `label.c178` {"bg":"#f2f5f3","pad":"10px","bd":"2px solid #194636","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `img.c180` {"rad":"4px","fit":"contain","ovf":"clip","cur":"pointer"}
  - new: `span.c181` "Amazon Gray" {"font":"14px/25.2px 600","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `label.c183` {"bg":"#ffffff","pad":"10px","bd":"1px solid #cccccc","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `span.c186` "Forest Wood" {"font":"14px/25.2px 400","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `span.c8` "Premium, Low-Maintenance Decki" {"font":"18px/23.4px 600","ls":"0.6px","color":"#121212","ws":"nowrap"}
  - new: `span.c8` "A High-End Composite Deck, Wit" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212"}
  - new: `span.c8` "Built to Last" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212","ws":"nowrap"}


**29a composite variant (mobile)**

- **MProductComposite** (`MProductComposite.dc.html` `main`, 390×2193px): 9 style signatures not in `MProductWood`, 4 of `MProductWood`'s absent.
  - new: `div.c147` {"disp":"flex","jc":"center","ai":"center","gap":"16px"}
  - new: `label.c149` {"bg":"#f2f5f3","pad":"10px","bd":"2px solid #194636","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `img.c151` {"rad":"4px","fit":"contain","ovf":"clip","cur":"pointer"}
  - new: `span.c152` "Amazon Gray" {"font":"14px/25.2px 600","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `label.c154` {"bg":"#ffffff","pad":"10px","bd":"1px solid #cccccc","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `span.c157` "Forest Wood" {"font":"14px/25.2px 400","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `span.c8` "Premium, Low-Maintenance Decki" {"font":"18px/23.4px 600","ls":"0.6px","color":"#121212","ws":"nowrap"}
  - new: `span.c8` "A High-End Composite Deck, Wit" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212"}
  - new: `span.c8` "Built to Last" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212","ws":"nowrap"}


#### 29b · product.reserve · desktop 1440 (ProductReserve)

Source: `ProductReserve.dc.html` `[data-sec="main"]` · board width 1440px · region 1440×2461px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1440×2461 |  | bg #f7f9fa; pad 36px 0 52px |  |  |
| ··`div.c62` | 1400×2373 |  | pad 0 50px; mar 0 20px |  |  |
| ······`div.c66` | 780×34 |  | mar 0 0 14px | flex; gap 6px; jc space-between; ai center |  |
| ·······`div.c67` ×4 | 181×34, 188×34, 185×34 (+1) |  | pad 6px | flex; gap 6px; ai center | border 1px solid #c6c6c6; radius 8px |
| ········`img.c68` ×4 | 20×20 |  | fit contain | ovf clip |  |
| ········`span.c69` "Assemble within a few hours" ×4 | 141×18, 148×18, 145×18 (+1) | 10px/18px 400; ls 0.6px; c #212121; ws nowrap |  |  |  |
| ·······`div.c77` custom-main-slider | 780×400 |  |  | relative; z 1; ovf hidden | radius 4px |
| ········`div.c78` swiper-wrapper | 780×400 |  |  | flex; relative; z 1 | transform matrix(1, 0, 0, 1, 0, 0) |
| ···········`img.c81` ×47 | 780×400 |  | fit cover | ovf clip | radius 12px |
| ········`div.c82.ch2_345` swiper-button-prev | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t200px r738px b192px l12px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; opacity 0.35; transition 0.3s; pointer |
| ·········`svg` ×2 | 12×20 | stroke #ffffff; fill none; sw 2.2px | mar 5px 9px | absolute t0 r0 b0 l0; ovf hidden | pointer |
| ········`div.c84.ch2_347` swiper-button-next | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t200px r12px b192px l738px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition 0.3s; pointer |
| ······`div.c85` | 780×151 |  | mar 0 0 16px | grid; cols repeat(5, 151.19px); rows 151.188px; gap 6px |  |
| ·······`div.c86` gallery-image-item ×5 | 151×151 |  |  | ovf hidden | radius 12px; shadow #000000@.08 0px 2px 6px 0px |
| ········`img.c87` ×5 | 151×151 |  | fit cover | ovf clip | transition transform 0.3s |
| ····`div.c90` | 520×2373 |  | pad 0 0 0 50px |  |  |
| ·······`a.c93` | 331×23 |  |  |  |  |
| ········`div.c94` | 331×29 |  |  | inline-flex; gap 12px; ai center | pointer |
| ··········`img.c96` | 120×21 |  | fit fill | ovf clip | pointer |
| ·········`div.c97` "4.8 / 5 stars" | 199×29 | 16px/28.8px 400; ls 0.6px; c #000000; ws nowrap |  | flex; gap 8px; ai center | pointer |
| ··········`span.c98` "reviews" ×2 | 101×29, 39×20 | 16px/28.8px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ······`p.c99` "A-DIY Patented Deck System" | 268×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap | bg #eeeeeb; pad 0 10px; mar 15px 0 0 |  | radius 5px |
| ·······`h1.c101` "Wood Deck" | 470×47 | 36px/46.8px 600; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ······`hr.c102` ×3 | 470×1 |  | bg #121212@.2; mar 15px 0 | ovf hidden |  |
| ·······`div.c104` "Step 1: Choose Material" | 470×35 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ·······`div.c105` | 470×168 |  |  | grid; cols repeat(2, 227px); rows 168.406px; gap 16px |  |
| ········`a.c106.ch2_408` | 227×168 |  | bg #ecebeb; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ··········`img.c108` ×2 | 50×60 |  | max-w 50px; fit contain | ovf clip | pointer |
| ·········`div.c109` "Pressure Treated" ×2 | 115×25, 72×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ··········`div.c111` "$4,399.00" ×2 | 84×31, 147×31 | 17px/30.6px 500; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ··········`div.c112` "12 x 12" ×2 | 84×25, 147×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | opacity 0.8; pointer |
| ········`a.c113.ch2_422` | 227×168 |  | bg #ffffff; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ········`legend.c120` "Step 2: Choose Size (ft.)" | 470×31 | 14px/21px 400; ls 0.4px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ········`div.c121` | 470×422 |  |  | flex column; gap 15px |  |
| ·········`details.c122` ×2 | 470×382, 470×25 |  |  | grid; cols 470px; rows 25.2031px 357px; ovf hidden | transition grid-template-rows 0.35s |
| ··········`summary.c123` ×2 | 470×25 |  |  | list-item; relative |  |
| ···········`span.c8` "Standard Series" ×2 | 108×18, 106×18 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ···········`span.c124` ×2 | 10×7 |  | mar 0 0 0 5px | inline-flex; jc center; ai center | transition transform 0.3s; transform matrix(1, 0, 0, 1, 0, 0); pointer |
| ············`svg.c125` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ··········`div.c126` series-cards-grid ×2 | 470×357, 470×244 |  | pad 15px 0 | grid; cols repeat(3, 148.64px); rows 101px 101px 101px; gap 12px |  |
| ············`label.c128.ch2_462` card-label | 144×92 |  | bg #ecebeb; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ············`i.c129` ×15 | 144×92 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | radius 40px; shadow #121212@0 0px 4px 5px 0px; pointer |
| ············`img.c108` ×3 | 132×52 |  | max-w 131.66px; fit contain | ovf clip | pointer |
| ············`span.c131` size-title "12 x 12" ×15 | 45×14, 49×14, 48×14 (+4) | 14px/14px 400; ls 1px; c #000000; ta center; ws nowrap |  |  | pointer |
| ············`label.c133.ch2_473` card-label ×14 | 144×92 |  | bg #ffffff; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ············`img.c108` ×8 | 132×52 |  | max-w 131.67px; fit contain | ovf clip | pointer |
| ············`svg.c125` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.3s; pointer |
| ·········`div.c156` | 470×647 |  | bg #f1f1f1; pad 15px |  | border 1px solid #26170c@.2; radius 15px |
| ··········`div.c157` dp-card.dp-deccard | 438×96 |  | bg #e9e9e9; pad 18px 20px; mar 0 0 12px |  | border 1px solid #26170c@.18; radius 12px; shadow #000000@.01 0px 1px 3px 0px |
| ············`span.c160` dp-label "Deck Price:" | 97×23 | 18px/32.4px 500; ls 0.6px; c #1a1a1a |  |  |  |
| ············`span.c161` dp-selected-size-subtext "Size: 12 x 12" | 97×23 | 13px/23.4px 400; ls 0.6px; c #666666; ws nowrap | mar 2px 0 0 |  |  |
| ············`span.c162` dp-value "$4,399" ×3 | 59×32, 90×32, 187×32 | 18px/32.4px 500; ls 0.6px; c #1a1a1a; ws nowrap |  |  |  |
| ··········`div.c163` dp-card.dp-due-card ×2 | 438×95, 438×388 |  | bg #ffffff; pad 18px 20px; mar 0 0 12px |  | border 1px solid #e3e3e3; radius 12px; shadow #000000@.01 0px 1px 3px 0px |
| ············`span.c166` dp-value "$250" | 50×36 | 20px/36px 700; ls 0.6px; c #1a1a1a; ws nowrap |  |  |  |
| ···········`div.c167` dp-subtext "Non-refundable Reservation Fee." | 396×17 | 12px/16.8px 400; ls 0.6px; c #666666; ws nowrap | mar 4px 0 0 |  |  |
| ············`div.c172` dp-inline-picker | 396×308 |  | bg #ffffff; pad 14px |  | border 1px solid #d0d0d0; radius 8px |
| ············`div.c175` dp-year-title "2026" ×2 | 366×25 | 14px/25.2px 700; ls 0.6px; c #1a1a1a; ta center; ws nowrap | pad 0 0 0 2px; mar 0 0 8px |  |  |
| ············`div.c176` dp-months-grid ×2 | 366×45, 366×152 |  |  | grid; cols repeat(4, 85.5px); rows 45.4062px; gap 8px |  |
| ············`div.c177` dp-month-cell "Dec" ×12 | 86×45 | 13px/23.4px 500; ls 0.6px; c #333333; ta center; ws nowrap | bg #f9f9f9; pad 10px 0 |  | border 1px solid #e3e3e3; radius 6px; transition 0.2s; pointer |
| ·········`div.c180` dp-agreement-footer | 470×59 |  | pad 0 5px; mar 15px 0 |  |  |
| ··········`div.c181` dp-agreement-text "By placing this order, I agree to …" | 460×21 | 14px/21px 400; ls 0.6px; c #555555; ta center; ws nowrap | mar 0 0 6px |  |  |
| ···········`a.c183.ch2_732` dp-info-link "Terms & Conditions" | 123×16 | 13px/23.4px 600; ls 0.6px; c #1e5fa6; ta center; ws nowrap |  |  |  |
| ············`button.c186.ch2_746` product-form__submit | 470×66 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap | bg #194636; pad 20px 0; mar 0 0 10px | flex; gap 10px; jc center; ai center; relative | radius 5px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ············`svg.c187` | 20×20 | stroke #ffffff; fill none; sw 1px |  | ovf hidden | pointer |
| ············`span.c188` "Add to cart" | 110×26 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap |  |  | pointer |
| ············`div.c189` ×2 | 470×80, 470×18 |  |  |  | opacity 0.5 |
| ············`a.c191` "More payment options" | 470×18 | 12px/18px 400; ls 0.5px; c #121212; ta center; td underline auto #121212; ws nowrap | mar 16px 0 10px |  |  |
| ······`div.c193` | 470×169 |  | bg #f4f4f4; pad 22px; mar 20px 0 |  | radius 8px |
| ·······`div.c194` | 426×52 |  | mar 0 0 20px | flex; gap 16px; ai flow-start |  |
| ·········`img.c196` | 52×52 |  | fit cover | ovf clip | radius 50% |
| ·········`span.c197` | 14×14 |  | bg #52c41a | absolute t38px r0 b0 l38px | border 2px solid #ffffff; radius 50% |
| ········`div.c198` | 228×43 |  |  | flex column; gap 3px |  |
| ·········`h2.c199` "Need Assistance?" | 228×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ·········`p.c200` "Talk to an A-DIY Product Specialis…" | 228×20 | 13.5px/19.57px 400; ls 0.6px; c #555555; ws nowrap |  |  |  |
| ·······`div.c201` | 426×53 |  |  | grid; cols repeat(2, 207px); rows 53.2031px; gap 12px |  |
| ········`a.c202.ch2_794` ×2 | 207×53 |  | bg #ffffff; pad 12px 14px | flex; gap 10px; jc center; ai center | border 2px solid #194636; radius 6px; transition 0.2s |
| ·········`svg.c203` ×2 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·········`span.c204` "+1 (786) 358-2872" ×2 | 120×25, 85×25 | 14px/25.2px 600; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ······`div.c206` | 470×63 |  | mar 25px 0 0 |  | border t:1px solid #121212@.08 b:1px solid #121212@.08 |
| ········`summary.c208` ×3 | 470×61 |  | pad 20px 0 | flex; relative |  |
| ··········`h2.c210` "Product Details" ×3 | 118×21, 143×21, 73×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·········`svg.c211` ×3 | 10×6 | stroke none; fill #121212@.75; sw 1px |  | absolute t28.39px r15px b26.42px l445px; ovf hidden | transition transform 0.3s; pointer |
| ········`div.c212` ×3 | 470×1662, 470×227, 470×101 |  | pad 0 10px; mar 0 0 15px | ovf auto |  |
| ··········`span.c8` "Premium Kiln Dried Pressure Treate…" ×4 | 329×20, 409×20, 388×20 (+1) | 16px/20.8px 400; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ··········`span.c8` "Skip the stress of measuring, cutt…" ×22 | 444×68, 431×43, 209×18 (+18) | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ·········`ul.c217` ×3 | 450×429, 450×113, 450×226 |  | pad 0 0 0 15px; mar 10px 0 |  |  |
| ··········`span.c8` "Effortless DIY Installation – Pate…" | 410×41 | 16px/20.8px 400; ls 0.6px; c #121212 |  |  |  |
| ·········`h2.c224` "Product Dimensions" | 450×23 | 18px/23.4px 600; ls 0.6px; c #121212; ws nowrap | mar 14.94px 0 |  |  |
| ·········`p.c225` "All dimensions advertised by A-DIY…" ×2 | 450×151 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 |  |  |
| ·········`p.c226` "Customers are responsible for ensu…" | 450×76 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 0 |  |  |
| ······`div.c228` ×2 | 470×62 |  |  |  | border b:1px solid #121212@.08 |
| ·········`p.c232` "Your deck ships via LTL ground fre…" ×2 | 450×227, 450×101 | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ··········`strong.c233` "Shipping:" ×2 | 60×18, 215×18 | 14px/25.2px 700; c #121212@.75 |  |  |  |
| ··········`a.c234.ch2_981` ×2 | 156×18, 390×43 |  |  |  | transition text-decoration-thickness 0.1s |
| ···········`strong.c235` "View Shipping Details →" ×3 | 156×18, 390×43, 14×18 | 14px/25.2px 700; c #121212@.85 |  |  | pointer |
| ··········`a.c234.ch2_1019` "View Warranty Details" | 156×18 | 14px/25.2px 400; c #121212@.85; td underline auto #121212@.85 |  |  | transition text-decoration-thickness 0.1s |
| ······`div.c241` | 510×100 |  | bg #ffffff; pad 18px 24px; mar 20px -20px 15px | relative; z 6 | border 1px solid #e5e5e5; radius 8px; shadow #000000@.12 0px 5px 25px 0px |
| ·······`div.c242` | 460×62 |  |  | flex; gap 12px; jc space-between; ai center |  |
| ··········`div.c245` | 156×32 |  |  | flex wrap; gap 10px; ai center |  |
| ···········`span.c246` rac-compare-price "$4,399.00" | 70×25 | 14px/25.2px 400; ls 0.6px; c #888888; td line-through auto #888888; ws nowrap |  |  |  |
| ···········`span.c247` "$250.00" | 76×32 | 18px/32.4px 700; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ·········`div.c248` | 299×30 |  | pad 8px 0 0 | flex; gap 15px; ai center |  |
| ··········`span.c249` "10-Year Warranty" ×2 | 126×22, 147×22 | 12px/21.6px 400; ls 0.6px; c #555555; ws nowrap |  | flex; gap 6px; ai center |  |
| ···········`svg.c250` ×2 | 15×17, 15×15 | stroke #555555; fill none; sw 1px |  | ovf hidden |  |
| ·········`button.c254.ch2_1050` rac-btn | 138×47 | 16px/19.2px 600; ls 1px; c #ffffff; ta center; ws nowrap | bg #194636; pad 14px 20px | inline-flex; jc center; ai center; relative | radius 4px; transition background-color 0.2s |
| ··········`span.c255` "Add to cart" | 92×19 | 16px/19.2px 600; ls 1px; c #ffffff; ta center; ws nowrap |  |  | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .sh[open] > summary svg` → `transform: rotate(180deg) !important;`
- `.q .ch2_1019:hover` (×3 selectors) → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .ch2_345:hover` (×2 selectors) → `background-color: #2c594d; transform: scale(1.05);`
- `.q .ch2_473:hover` (×15 selectors) → `border-color: #121212;`
- `.q .ch2_746:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`
- `.q .ch2_408:hover` (×2 selectors) → `border: 1.5px solid #1b3d2f;`
- `.q .ch2_794:hover` (×2 selectors) → `background-color: #194636; color: #ffffff;`
- `.q .ch2_732:hover` → `text-decoration: underline;`
- `.q .ch2_1050:hover` → `background-color: #123327 !important;`


#### 29b · mobile 390 (MProductReserve)

Source: `MProductReserve.dc.html` `[data-sec="main"]` · board width 390px · region 390×2542px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` | 390×2542 |  | bg #f7f9fa; pad 10px 0 39px |  |  |
| ··`div.c40` | 390×2493 |  | pad 0 15px |  |  |
| ·······`div.c45` custom-main-slider | 360×200 |  |  | relative; z 1; ovf hidden | radius 4px |
| ········`div.c46` swiper-wrapper | 360×200 |  |  | flex; relative; z 1 | transform matrix(1, 0, 0, 1, 0, 0) |
| ···········`img.c49` ×47 | 360×200 |  | fit cover | ovf clip | radius 12px |
| ········`div.c50.ch2_320` swiper-button-prev | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t100px r318px b92px l12px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; opacity 0.35; transition 0.3s; pointer |
| ·········`svg` ×2 | 12×20 | stroke #ffffff; fill none; sw 2.2px | mar 5px 9px | absolute t0 r0 b0 l0; ovf hidden | pointer |
| ········`div.c52.ch2_322` swiper-button-next | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t100px r12px b92px l318px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition 0.3s; pointer |
| ······`p.c55` "A-DIY Patented Deck System" | 268×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap | bg #eeeeeb; pad 0 10px; mar 15px 0 0 |  | radius 5px |
| ·······`h1.c57` "Wood Deck" | 360×47 | 36px/46.8px 600; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ······`hr.c58` ×3 | 360×1 |  | bg #121212@.2; mar 15px 0 | ovf hidden |  |
| ·······`div.c60` "Step 1: Choose Material" | 360×35 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ·······`div.c61` | 360×167 |  |  | grid; cols repeat(2, 172px); rows 167.203px; gap 16px |  |
| ········`a.c62.ch2_347` | 172×167 |  | bg #ecebeb; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ··········`img.c64` ×2 | 50×59 |  | max-w 50px; fit contain | ovf clip | pointer |
| ·········`div.c65` "Pressure Treated" ×2 | 115×25, 72×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ··········`div.c67` "$4,399.00" ×2 | 84×31, 147×31 | 17px/30.6px 500; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ··········`div.c68` "12 x 12" ×2 | 84×25, 147×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | opacity 0.8; pointer |
| ········`a.c69.ch2_361` | 172×167 |  | bg #ffffff; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ········`legend.c76` "Step 2: Choose Size (ft.)" | 360×31 | 14px/21px 400; ls 0.4px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ········`div.c77` | 360×422 |  |  | flex column; gap 15px |  |
| ·········`details.c78` ×2 | 360×382, 360×25 |  |  | grid; cols 360px; rows 25.2031px 357px; ovf hidden | transition grid-template-rows 0.35s |
| ··········`summary.c79` ×2 | 360×25 |  |  | list-item; relative |  |
| ···········`span.c8` "Standard Series" ×2 | 108×18, 106×18 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ···········`span.c80` ×2 | 10×7 |  | mar 0 0 0 5px | inline-flex; jc center; ai center | transition transform 0.3s; transform matrix(1, 0, 0, 1, 0, 0); pointer |
| ············`svg.c81` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ··········`div.c82` series-cards-grid ×2 | 360×357, 360×244 |  | pad 15px 0 | grid; cols repeat(3, 112px); rows 101px 101px 101px; gap 12px |  |
| ············`label.c84.ch2_401` card-label | 107×92 |  | bg #ecebeb; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ············`i.c85` ×15 | 107×92 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | radius 40px; shadow #121212@0 0px 4px 5px 0px; pointer |
| ············`img.c64` ×11 | 95×52 |  | max-w 95px; fit contain | ovf clip | pointer |
| ············`span.c87` size-title "12 x 12" ×15 | 45×14, 49×14, 48×14 (+4) | 14px/14px 400; ls 1px; c #000000; ta center; ws nowrap |  |  | pointer |
| ············`label.c88.ch2_412` card-label ×14 | 107×92 |  | bg #ffffff; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ············`svg.c81` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.3s; pointer |
| ·········`div.c108` | 360×647 |  | bg #f1f1f1; pad 15px |  | border 1px solid #26170c@.2; radius 15px |
| ··········`div.c109` dp-card.dp-deccard | 328×96 |  | bg #e9e9e9; pad 18px 20px; mar 0 0 12px |  | border 1px solid #26170c@.18; radius 12px; shadow #000000@.01 0px 1px 3px 0px |
| ············`span.c112` dp-label "Deck Price:" | 97×23 | 18px/32.4px 500; ls 0.6px; c #1a1a1a |  |  |  |
| ············`span.c113` dp-selected-size-subtext "Size: 12 x 12" | 97×23 | 13px/23.4px 400; ls 0.6px; c #666666; ws nowrap | mar 2px 0 0 |  |  |
| ············`span.c114` dp-value "$4,399" ×3 | 59×32, 90×32, 187×32 | 18px/32.4px 500; ls 0.6px; c #1a1a1a; ws nowrap |  |  |  |
| ··········`div.c115` dp-card.dp-due-card ×2 | 328×95, 328×388 |  | bg #ffffff; pad 18px 20px; mar 0 0 12px |  | border 1px solid #e3e3e3; radius 12px; shadow #000000@.01 0px 1px 3px 0px |
| ············`span.c118` dp-value "$250" | 50×36 | 20px/36px 700; ls 0.6px; c #1a1a1a; ws nowrap |  |  |  |
| ···········`div.c119` dp-subtext "Non-refundable Reservation Fee." | 286×17 | 12px/16.8px 400; ls 0.6px; c #666666; ws nowrap | mar 4px 0 0 |  |  |
| ············`div.c124` dp-inline-picker | 286×308 |  | bg #ffffff; pad 14px |  | border 1px solid #d0d0d0; radius 8px |
| ············`div.c127` dp-year-title "2026" ×2 | 256×25 | 14px/25.2px 700; ls 0.6px; c #1a1a1a; ta center; ws nowrap | pad 0 0 0 2px; mar 0 0 8px |  |  |
| ············`div.c128` dp-months-grid ×2 | 256×45, 256×152 |  |  | grid; cols repeat(4, 58px); rows 45.4062px; gap 8px |  |
| ············`div.c129` dp-month-cell "Dec" ×12 | 58×45 | 13px/23.4px 500; ls 0.6px; c #333333; ta center; ws nowrap | bg #f9f9f9; pad 10px 0 |  | border 1px solid #e3e3e3; radius 6px; transition 0.2s; pointer |
| ·········`div.c132` dp-agreement-footer | 360×80 |  | pad 0 5px; mar 15px 0 |  |  |
| ··········`div.c133` dp-agreement-text "By placing this order, I agree to …" | 350×42 | 14px/21px 400; ls 0.6px; c #555555; ta center | mar 0 0 6px |  |  |
| ···········`a.c135.ch2_671` dp-info-link "Terms & Conditions" | 123×16 | 13px/23.4px 600; ls 0.6px; c #1e5fa6; ta center; ws nowrap |  |  |  |
| ············`button.c138.ch2_685` product-form__submit | 360×66 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap | bg #194636; pad 20px 0; mar 0 0 10px | flex; gap 10px; jc center; ai center; relative | radius 5px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ············`svg.c139` | 20×20 | stroke #ffffff; fill none; sw 1px |  | ovf hidden | pointer |
| ············`span.c140` "Add to cart" | 110×26 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap |  |  | pointer |
| ············`div.c141` ×2 | 360×80, 360×18 |  |  |  | opacity 0.5 |
| ············`a.c143` "More payment options" | 360×18 | 12px/18px 400; ls 0.5px; c #121212; ta center; td underline auto #121212; ws nowrap | mar 16px 0 10px |  |  |
| ······`div.c145` | 360×144 |  | bg #f4f4f4; pad 15px 10px; mar 20px 0 |  | radius 8px |
| ·······`div.c146` | 340×52 |  | mar 0 0 20px | flex; gap 16px; ai flow-start |  |
| ·········`img.c148` | 52×52 |  | fit cover | ovf clip | radius 50% |
| ·········`span.c149` | 14×14 |  | bg #52c41a | absolute t38px r0 b0 l38px | border 2px solid #ffffff; radius 50% |
| ········`div.c150` | 228×43 |  |  | flex column; gap 3px |  |
| ·········`h2.c151` "Need Assistance?" | 228×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ·········`p.c152` "Talk to an A-DIY Product Specialis…" | 228×20 | 13.5px/19.57px 400; ls 0.6px; c #555555; ws nowrap |  |  |  |
| ·······`div.c153` | 340×42 |  |  | grid; cols repeat(2, 164px); rows 41.5938px; gap 12px |  |
| ········`a.c154.ch2_733` ×2 | 164×42 |  | bg #ffffff; pad 8px 4px | flex; gap 8px; jc center; ai center | border 2px solid #194636; radius 6px; transition 0.2s |
| ·········`svg.c155` ×2 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·········`span.c156` "+1 (786) 358-2872" ×2 | 104×22, 74×22 | 12px/21.6px 600; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ······`div.c158` | 360×66 |  | mar 15px 0 14px | flex wrap; gap 6px; jc space-between; ai center |  |
| ·······`div.c159` ×4 | 176×30 |  | pad 6px | flex; gap 6px; ai center | border 1px solid #c6c6c6; radius 8px |
| ········`img.c160` ×4 | 15×15 |  | fit contain | ovf clip |  |
| ········`span.c161` "Assemble within a few hours" ×4 | 128×16, 135×16, 132×16 (+1) | 9px/16.2px 400; ls 0.6px; c #212121; ws nowrap |  |  |  |
| ······`div.c165` | 360×63 |  | mar 25px 0 0 |  | border t:1px solid #121212@.08 b:1px solid #121212@.08 |
| ········`summary.c167` ×3 | 360×61 |  | pad 20px 0 | flex; relative |  |
| ··········`h2.c169` "Product Details" ×3 | 118×21, 143×21, 73×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·········`svg.c170` ×3 | 10×6 | stroke none; fill #121212@.75; sw 1px |  | absolute t28.39px r15px b26.42px l335px; ovf hidden | transition transform 0.3s; pointer |
| ········`div.c171` ×3 | 360×1981, 360×277, 360×101 |  | pad 0 10px; mar 0 0 15px | ovf auto |  |
| ··········`span.c8` "Premium Kiln Dried Pressure Treate…" ×2 | 367×23, 272×23 | 18px/20.8px 400; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ··········`span.c8` "A High-Quality Deck, Without the H…" ×3 | 330×44, 327×44, 303×44 | 18px/20.8px 400; ls 0.6px; c #121212 |  |  |  |
| ··········`span.c8` "Skip the stress of measuring, cutt…" ×22 | 338×94, 340×68, 209×18 (+18) | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ·········`ul.c176` ×3 | 340×591, 340×171, 340×226 |  | pad 0 0 0 15px; mar 10px 0 |  |  |
| ·········`h2.c184` "Product Dimensions" | 340×23 | 18px/23.4px 600; ls 0.6px; c #121212; ws nowrap | mar 14.94px 0 |  |  |
| ·········`p.c185` "All dimensions advertised by A-DIY…" ×2 | 340×202, 340×176 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 |  |  |
| ·········`p.c187` "Customers are responsible for ensu…" | 340×101 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 0 |  |  |
| ······`div.c189` ×2 | 360×62 |  |  |  | border b:1px solid #121212@.08 |
| ·········`p.c193` "Your deck ships via LTL ground fre…" ×2 | 340×277, 340×101 | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ··········`strong.c194` "Shipping:" ×2 | 60×18, 215×18 | 14px/25.2px 700; c #121212@.75 |  |  |  |
| ··········`a.c195.ch2_945` ×2 | 290×43, 337×43 |  |  |  | transition text-decoration-thickness 0.1s |
| ···········`strong.c196` "View Shipping Details →" ×3 | 290×43, 337×43, 14×18 | 14px/25.2px 700; c #121212@.85 |  |  | pointer |
| ··········`a.c195.ch2_983` "View Warranty Details" | 156×18 | 14px/25.2px 400; c #121212@.85; td underline auto #121212@.85 |  |  | transition text-decoration-thickness 0.1s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .sh[open] > summary svg` → `transform: rotate(180deg) !important;`
- `.q .ch2_957:hover` (×3 selectors) → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .ch2_322:hover` (×2 selectors) → `background-color: #2c594d; transform: scale(1.05);`
- `.q .ch2_412:hover` (×15 selectors) → `border-color: #121212;`
- `.q .ch2_685:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`
- `.q .ch2_361:hover` (×2 selectors) → `border: 1.5px solid #1b3d2f;`
- `.q .ch2_733:hover` (×2 selectors) → `background-color: #194636; color: #ffffff;`
- `.q .ch2_671:hover` → `text-decoration: underline;`


**29b composite variant**

- **ReserveComp** (`ReserveComp.dc.html` `main`, 1440×2593px): 9 style signatures not in `ProductReserve`, 3 of `ProductReserve`'s absent. Same-text element deltas:
  - `span` "Add to cart": font: 22px/26.4px 400 → 16px/19.2px 600; ls: – → 1px
  - new: `div.c146` {"disp":"flex","jc":"center","ai":"center","gap":"16px"}
  - new: `label.c148` {"bg":"#f2f5f3","pad":"10px","bd":"2px solid #194636","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `img.c150` {"rad":"4px","fit":"contain","ovf":"clip","cur":"pointer"}
  - new: `span.c151` "Amazon Gray" {"font":"14px/25.2px 600","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `label.c153` {"bg":"#ffffff","pad":"10px","bd":"1px solid #cccccc","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `span.c156` "Forest Wood" {"font":"14px/25.2px 400","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `span.c8` "Premium, Low-Maintenance Decki" {"font":"18px/23.4px 600","ls":"0.6px","color":"#121212","ws":"nowrap"}
  - new: `span.c8` "A High-End Composite Deck, Wit" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212"}
  - new: `span.c8` "Built to Last" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212","ws":"nowrap"}


**29b composite variant (mobile)**

- **MReserveComp** (`MReserveComp.dc.html` `main`, 390×2657px): 14 style signatures not in `MProductReserve`, 9 of `MProductReserve`'s absent. Same-text element deltas:
  - `span` "Deck Price:": ws: – → nowrap
  - `span` "Galvanized Hardware": ws: – → nowrap
  - `span` "Galvanized screws & hardware": ws: – → nowrap
  - `strong` "Shipping:": ws: – → nowrap
  - `a` "View Warranty Details": ws: – → nowrap
  - `strong` "→": ws: – → nowrap
  - new: `img.c105` {"fit":"contain","ovf":"clip","cur":"pointer"}
  - new: `div.c142` {"disp":"flex","jc":"center","ai":"center","gap":"16px"}
  - new: `label.c144` {"bg":"#f2f5f3","pad":"10px","bd":"2px solid #194636","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `img.c146` {"rad":"4px","fit":"contain","ovf":"clip","cur":"pointer"}
  - new: `span.c147` "Amazon Gray" {"font":"14px/25.2px 600","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `label.c149` {"bg":"#ffffff","pad":"10px","bd":"1px solid #cccccc","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `span.c152` "Forest Wood" {"font":"14px/25.2px 400","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `span.c222` "Premium, Low-Maintenance Decki" {"font":"18px/23.4px 600","ls":"0.6px","color":"#121212","ws":"nowrap"}
  - new: `span.c224` "A High-End Composite Deck, Wit" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212"}
  - new: `span.c228` "Built to Last" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212","ws":"nowrap"}
  - new: `span.c232` "Premium Composite Deck Boards" {"font":"14px/25.2px 400","color":"#121212@.75","ws":"nowrap"}
  - new: `strong.c280` "Shipping:" {"font":"14px/25.2px 700","color":"#121212@.75","ws":"nowrap"}
  - new: `a.c290` "View Warranty Details" {"font":"14px/25.2px 400","color":"#121212@.85","td":"underline auto #121212@.85","ws":"nowrap","tr":"text-decoration-thickness 0.1s"}
  - new: `strong.c291` "→" {"font":"14px/25.2px 700","color":"#121212@.85","ws":"nowrap","cur":"pointer"}


#### 29c · product.split · desktop 1440 (ProductSplit)

Source: `ProductSplit.dc.html` `[data-sec="main"]` · board width 1440px · region 1440×1989px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1440×1989 |  | bg #f7f9fa; pad 36px 0 52px |  |  |
| ··`div.c62` | 1400×1901 |  | pad 0 50px; mar 0 20px |  |  |
| ······`div.c66` | 780×34 |  | mar 0 0 14px | flex; gap 6px; jc space-between; ai center |  |
| ·······`div.c67` ×4 | 181×34, 188×34, 185×34 (+1) |  | pad 6px | flex; gap 6px; ai center | border 1px solid #c6c6c6; radius 8px |
| ········`img.c68` ×4 | 20×20 |  | fit contain | ovf clip |  |
| ········`span.c69` "Assemble within a few hours" ×4 | 141×18, 148×18, 145×18 (+1) | 10px/18px 400; ls 0.6px; c #212121; ws nowrap |  |  |  |
| ·······`div.c77` custom-main-slider | 780×400 |  |  | relative; z 1; ovf hidden | radius 4px |
| ········`div.c78` swiper-wrapper | 780×400 |  |  | flex; relative; z 1 | transform matrix(1, 0, 0, 1, 0, 0) |
| ···········`img.c81` ×42 | 780×400 |  | fit cover | ovf clip | radius 12px |
| ········`div.c82.ch2_315` swiper-button-prev | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t200px r738px b192px l12px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; opacity 0.35; transition 0.3s; pointer |
| ·········`svg` ×2 | 12×20 | stroke #ffffff; fill none; sw 2.2px | mar 5px 9px | absolute t0 r0 b0 l0; ovf hidden | pointer |
| ········`div.c84.ch2_317` swiper-button-next | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t200px r12px b192px l738px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition 0.3s; pointer |
| ······`div.c85` | 780×151 |  | mar 0 0 16px | grid; cols repeat(5, 151.19px); rows 151.188px; gap 6px |  |
| ·······`div.c86` gallery-image-item ×5 | 151×151 |  |  | ovf hidden | radius 12px; shadow #000000@.08 0px 2px 6px 0px |
| ········`img.c87` ×5 | 151×151 |  | fit cover | ovf clip | transition transform 0.3s |
| ····`div.c90` | 520×1901 |  | pad 0 0 0 50px |  |  |
| ·······`a.c93` | 331×23 |  |  |  |  |
| ········`div.c94` | 331×29 |  |  | inline-flex; gap 12px; ai center | pointer |
| ··········`img.c96` | 120×21 |  | fit fill | ovf clip | pointer |
| ·········`div.c97` "4.8 / 5 stars" | 199×29 | 16px/28.8px 400; ls 0.6px; c #000000; ws nowrap |  | flex; gap 8px; ai center | pointer |
| ··········`span.c98` "reviews" ×2 | 101×29, 39×20 | 16px/28.8px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ······`p.c99` "A-DIY Patented Deck System" | 268×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap | bg #eeeeeb; pad 0 10px; mar 15px 0 0 |  | radius 5px |
| ·······`h1.c101` "Wood Deck" | 470×47 | 36px/46.8px 600; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ······`p.c102` "Grade 1 Southern Yellow Pine. Pres…" | 470×27 | 15px/27px 300; ls 0.6px; c #1b3d2f; ws nowrap | mar 5px 0 |  |  |
| ··········`span.c107` price-item "$4,899.00" | 150×45 | 30px/45px 500; ls 1.3px; c #121212; ws nowrap |  | inline-block |  |
| ······`hr.c108` ×4 | 470×1 |  | bg #121212@.2; mar 15px 0 | ovf hidden |  |
| ·······`div.c110` "Step 1: Choose Material" ×2 | 470×35 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ·······`div.c111` | 470×113 |  |  | grid; cols repeat(2, 227px); rows 112.609px; gap 16px |  |
| ········`a.c112.ch2_394` | 227×113 |  | bg #ecebeb; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ··········`img.c114` ×2 | 50×60 |  | max-w 50px; fit contain | ovf clip | pointer |
| ·········`div.c115` "Pressure Treated" ×2 | 115×25, 72×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ········`a.c116.ch2_402` | 227×113 |  | bg #ffffff; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ········`legend.c120` "Step 2: Choose Size (ft.)" | 470×31 | 14px/21px 400; ls 0.4px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ········`div.c121` | 470×422 |  |  | flex column; gap 15px |  |
| ·········`details.c122` ×2 | 470×382, 470×25 |  |  | grid; cols 470px; rows 25.2031px 357px; ovf hidden | transition grid-template-rows 0.35s |
| ··········`summary.c123` ×2 | 470×25 |  |  | list-item; relative |  |
| ···········`span.c8` "Standard Series" ×2 | 108×18, 106×18 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ···········`span.c124` ×2 | 10×7 |  | mar 0 0 0 5px | inline-flex; jc center; ai center | transition transform 0.3s; transform matrix(1, 0, 0, 1, 0, 0); pointer |
| ············`svg.c125` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ··········`div.c126` series-cards-grid ×2 | 470×357, 470×244 |  | pad 15px 0 | grid; cols repeat(3, 148.64px); rows 101px 101px 101px; gap 12px |  |
| ············`label.c128.ch2_436` card-label | 144×92 |  | bg #ecebeb; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ············`i.c129` ×15 | 144×92 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | radius 40px; shadow #121212@0 0px 4px 5px 0px; pointer |
| ············`img.c114` ×3 | 132×52 |  | max-w 131.66px; fit contain | ovf clip | pointer |
| ············`span.c131` size-title "12 x 12" ×15 | 45×14, 49×14, 48×14 (+4) | 14px/14px 400; ls 1px; c #000000; ta center; ws nowrap |  |  | pointer |
| ············`label.c133.ch2_447` card-label ×14 | 144×92 |  | bg #ffffff; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ············`img.c114` ×8 | 132×52 |  | max-w 131.67px; fit contain | ovf clip | pointer |
| ············`svg.c125` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.3s; pointer |
| ·······`fieldset.c154` | 470×131 |  |  | grid; cols repeat(4, 1fr); gap 12px |  |
| ········`label.c155.ch2_620` payment-plan-card ×3 | 109×131 |  | bg #ffffff; pad 12px 5px 10px | flex column; gap 2px; ai center; relative | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ·········`input.c156` "[radio] " ×4 | 13×13 | 13.33px/normal 400; c #000000 | mar 3px 3px 0 5px | absolute t12px r42.75px b100.8px l42.75px | radius 50%; opacity 0 |
| ·········`span.c157` payment-plan-card__title "Pay in full" ×4 | 66×25, 53×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ·········`s.c158` payment-plan-card__compare "$4,899" | 44×23 | 13px/23.4px 400; ls 0.6px; c #000000; ta center; td line-through auto #000000; ws nowrap |  |  | opacity 0.6; pointer |
| ·········`span.c159` payment-plan-card__amount "$4,654" ×4 | 56×31, 77×31, 61×31 (+1) | 17px/30.6px 500; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ·········`span.c160` payment-plan-card__note.payment-plan-card__save "Save $245" | 62×22 | 12px/21.6px 600; ls 0.6px; c #1b3d2f; ta center; ws nowrap |  |  | pointer |
| ········`label.c161.ch2_634` payment-plan-card | 109×131 |  | bg #ecebeb; pad 12px 5px 10px | flex column; gap 2px; ai center; relative | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ··········`span.c164` payment-plan-card__per "/mo" ×3 | 25×16 | 13px/23.4px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ·········`span.c165` payment-plan-card__note "4 monthly payments" ×3 | 97×43 | 12px/21.6px 400; ls 0.6px; c #000000; ta center |  |  | opacity 0.8; pointer |
| ·······`p.c170` "Payment plans: first payment today…" | 470×36 | 13px/18.2px 400; ls 0.6px; c #121212@.75 | mar 10px 0 0 |  | opacity 0.8 |
| ······`div.c171` | 470×64 |  | bg #f8f9fa; pad 10px 0 0 |  | radius 6px |
| ·······`h2.c172` "Get it delivered by" | 470×22 | 17px/22.1px 600; c #194636; ta center; ws nowrap | mar 0 0 3px |  |  |
| ········`span.c8` delivery-date-range "March 25–31, 2027" | 143×21 | 17px/22.1px 600; c #194636; ta center; ws nowrap |  |  |  |
| ········`span.c174` "Ships after your final payment" | 233×20 | 16px/28.8px 500; ls 0.6px; c #000000; ta center; ws nowrap | mar 0 6px 0 0 |  |  |
| ··········`button.c179.ch2_699` product-form__submit | 470×66 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap | bg #194636; pad 20px 0; mar 0 0 10px | flex; gap 10px; jc center; ai center; relative | radius 5px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···········`svg.c180` | 20×20 | stroke #ffffff; fill none; sw 1px |  | ovf hidden | pointer |
| ···········`span.c181` "Add to cart" | 110×26 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap |  |  | pointer |
| ······`div.c183` | 470×169 |  | bg #f4f4f4; pad 22px; mar 20px 0 |  | radius 8px |
| ·······`div.c184` | 426×52 |  | mar 0 0 20px | flex; gap 16px; ai flow-start |  |
| ·········`img.c186` | 52×52 |  | fit cover | ovf clip | radius 50% |
| ·········`span.c187` | 14×14 |  | bg #52c41a | absolute t38px r0 b0 l38px | border 2px solid #ffffff; radius 50% |
| ········`div.c188` | 228×43 |  |  | flex column; gap 3px |  |
| ·········`h2.c189` "Need Assistance?" | 228×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ·········`p.c190` "Talk to an A-DIY Product Specialis…" | 228×20 | 13.5px/19.57px 400; ls 0.6px; c #555555; ws nowrap |  |  |  |
| ·······`div.c191` | 426×53 |  |  | grid; cols repeat(2, 207px); rows 53.2031px; gap 12px |  |
| ········`a.c192.ch2_731` ×2 | 207×53 |  | bg #ffffff; pad 12px 14px | flex; gap 10px; jc center; ai center | border 2px solid #194636; radius 6px; transition 0.2s |
| ·········`svg.c193` ×2 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·········`span.c194` "+1 (786) 358-2872" ×2 | 120×25, 85×25 | 14px/25.2px 600; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ······`div.c196` | 470×63 |  | mar 25px 0 0 |  | border t:1px solid #121212@.08 b:1px solid #121212@.08 |
| ········`summary.c198` ×3 | 470×61 |  | pad 20px 0 | flex; relative |  |
| ··········`h2.c200` "Product Details" ×3 | 118×21, 143×21, 73×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·········`svg.c201` ×3 | 10×6 | stroke none; fill #121212@.75; sw 1px |  | absolute t28.39px r15px b26.42px l445px; ovf hidden | transition transform 0.3s; pointer |
| ········`div.c202` ×3 | 470×1662, 470×227, 470×101 |  | pad 0 10px; mar 0 0 15px | ovf auto |  |
| ··········`span.c8` "Premium Kiln Dried Pressure Treate…" ×4 | 329×20, 409×20, 388×20 (+1) | 16px/20.8px 400; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ··········`span.c8` "Skip the stress of measuring, cutt…" ×22 | 444×68, 431×43, 209×18 (+18) | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ·········`ul.c207` ×3 | 450×429, 450×113, 450×226 |  | pad 0 0 0 15px; mar 10px 0 |  |  |
| ··········`span.c8` "Effortless DIY Installation – Pate…" | 410×41 | 16px/20.8px 400; ls 0.6px; c #121212 |  |  |  |
| ·········`h2.c214` "Product Dimensions" | 450×23 | 18px/23.4px 600; ls 0.6px; c #121212; ws nowrap | mar 14.94px 0 |  |  |
| ·········`p.c215` "All dimensions advertised by A-DIY…" ×2 | 450×151 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 |  |  |
| ·········`p.c216` "Customers are responsible for ensu…" | 450×76 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 0 |  |  |
| ······`div.c218` ×2 | 470×62 |  |  |  | border b:1px solid #121212@.08 |
| ·········`p.c222` "Your deck ships via LTL ground fre…" ×2 | 450×227, 450×101 | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ··········`strong.c223` "Shipping:" ×2 | 60×18, 215×18 | 14px/25.2px 700; c #121212@.75 |  |  |  |
| ··········`a.c224.ch2_917` ×2 | 156×18, 390×43 |  |  |  | transition text-decoration-thickness 0.1s |
| ···········`strong.c225` "View Shipping Details →" ×3 | 156×18, 390×43, 14×18 | 14px/25.2px 700; c #121212@.85 |  |  | pointer |
| ··········`a.c224.ch2_955` "View Warranty Details" | 156×18 | 14px/25.2px 400; c #121212@.85; td underline auto #121212@.85 |  |  | transition text-decoration-thickness 0.1s |
| ······`div.c231` | 510×100 |  | bg #ffffff; pad 18px 24px; mar 20px -20px 15px | relative; z 6 | border 1px solid #e5e5e5; radius 8px; shadow #000000@.12 0px 5px 25px 0px |
| ·······`div.c232` | 460×62 |  |  | flex; gap 12px; jc space-between; ai center |  |
| ··········`div.c235` | 91×32 |  |  | flex wrap; gap 10px; ai center |  |
| ···········`span.c236` "$4,899.00" | 91×32 | 18px/32.4px 700; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ·········`div.c237` | 299×30 |  | pad 8px 0 0 | flex; gap 15px; ai center |  |
| ··········`span.c238` "10-Year Warranty" ×2 | 126×22, 147×22 | 12px/21.6px 400; ls 0.6px; c #555555; ws nowrap |  | flex; gap 6px; ai center |  |
| ···········`svg.c239` ×2 | 15×17, 15×15 | stroke #555555; fill none; sw 1px |  | ovf hidden |  |
| ·········`button.c243.ch2_984` rac-btn | 138×47 | 16px/19.2px 600; ls 1px; c #ffffff; ta center; ws nowrap | bg #194636; pad 14px 20px | inline-flex; jc center; ai center; relative | radius 4px; transition background-color 0.2s |
| ··········`span.c244` "Add to cart" | 92×19 | 16px/19.2px 600; ls 1px; c #ffffff; ta center; ws nowrap |  |  | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .sh[open] > summary svg` → `transform: rotate(180deg) !important;`
- `.q .ch2_929:hover` (×3 selectors) → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .ch2_317:hover` (×2 selectors) → `background-color: #2c594d; transform: scale(1.05);`
- `.q .ch2_480:hover` (×15 selectors) → `border-color: #121212;`
- `.q .ch2_699:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`
- `.q .ch2_634:hover` (×6 selectors) → `border: 1.5px solid #1b3d2f;`
- `.q .ch2_731:hover` (×2 selectors) → `background-color: #194636; color: #ffffff;`
- `.q .ch2_984:hover` → `background-color: #123327 !important;`


#### 29c · mobile 390 (MProductSplit)

Source: `MProductSplit.dc.html` `[data-sec="main"]` · board width 390px · region 390×2340px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` | 390×2340 |  | bg #f7f9fa; pad 10px 0 39px |  |  |
| ··`div.c40` | 390×2291 |  | pad 0 15px |  |  |
| ······`div.c44` | 360×66 |  | mar 0 0 14px | flex wrap; gap 6px; jc space-between; ai center |  |
| ·······`div.c45` ×4 | 176×30 |  | pad 6px | flex; gap 6px; ai center | border 1px solid #c6c6c6; radius 8px |
| ········`img.c46` ×4 | 15×15 |  | fit contain | ovf clip |  |
| ········`span.c47` "Assemble within a few hours" ×4 | 128×16, 135×16, 132×16 (+1) | 9px/16.2px 400; ls 0.6px; c #212121; ws nowrap |  |  |  |
| ·······`div.c52` custom-main-slider | 360×200 |  |  | relative; z 1; ovf hidden | radius 4px |
| ········`div.c53` swiper-wrapper | 360×200 |  |  | flex; relative; z 1 | transform matrix(1, 0, 0, 1, 0, 0) |
| ···········`img.c56` ×42 | 360×200 |  | fit cover | ovf clip | radius 12px |
| ········`div.c57.ch2_315` swiper-button-prev | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t100px r318px b92px l12px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; opacity 0.35; transition 0.3s; pointer |
| ·········`svg` ×2 | 12×20 | stroke #ffffff; fill none; sw 2.2px | mar 5px 9px | absolute t0 r0 b0 l0; ovf hidden | pointer |
| ········`div.c59.ch2_317` swiper-button-next | 30×30 |  | bg #3f7b6b; mar -22px 0 0 | flex; jc center; ai center; absolute t100px r12px b92px l318px; z 10 | radius 50%; shadow #000000@.2 0px 2px 8px 0px; transition 0.3s; pointer |
| ······`div.c60` | 360×67 |  | mar 0 0 16px | grid; cols repeat(5, 67.19px); rows 67.1875px; gap 6px |  |
| ·······`div.c61` gallery-image-item ×5 | 67×67 |  |  | ovf hidden | radius 12px; shadow #000000@.08 0px 2px 6px 0px |
| ········`img.c62` ×5 | 67×67 |  | fit cover | ovf clip | transition transform 0.3s |
| ·······`a.c68` | 331×23 |  |  |  |  |
| ········`div.c69` | 331×32 |  |  | inline-flex; gap 12px; ai center | pointer |
| ··········`img.c71` | 120×21 |  | fit fill | ovf clip | pointer |
| ·········`div.c72` "4.8 / 5 stars" | 199×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap |  | flex; gap 8px; ai center | pointer |
| ··········`span.c73` "reviews" ×2 | 101×32, 44×23 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ······`p.c74` "A-DIY Patented Deck System" | 268×32 | 18px/32.4px 400; ls 0.6px; c #000000; ws nowrap | bg #eeeeeb; pad 0 10px; mar 15px 0 0 |  | radius 5px |
| ·······`h1.c76` "Wood Deck" | 360×47 | 36px/46.8px 600; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ······`p.c77` "Grade 1 Southern Yellow Pine. Pres…" | 360×54 | 15px/27px 300; ls 0.6px; c #1b3d2f | mar 5px 0 |  |  |
| ··········`span.c82` price-item "$4,899.00" | 150×45 | 30px/45px 500; ls 1.3px; c #121212; ws nowrap |  | inline-block |  |
| ······`hr.c83` ×4 | 360×1 |  | bg #121212@.2; mar 15px 0 | ovf hidden |  |
| ·······`div.c85` "Step 1: Choose Material" ×2 | 360×35 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ·······`div.c86` | 360×111 |  |  | grid; cols repeat(2, 172px); rows 111.406px; gap 16px |  |
| ········`a.c87.ch2_394` | 172×111 |  | bg #ecebeb; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ··········`img.c89` ×2 | 50×59 |  | max-w 50px; fit contain | ovf clip | pointer |
| ·········`div.c90` "Pressure Treated" ×2 | 115×25, 72×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ········`a.c91.ch2_402` | 172×111 |  | bg #ffffff; pad 10px 5px 5px | flex column; jc space-between; ai center | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ········`legend.c95` "Step 2: Choose Size (ft.)" | 360×31 | 14px/21px 400; ls 0.4px; c #ffffff; ws nowrap | bg #194636; pad 5px 16px; mar 0 0 12px |  | radius 10px 10px 0 0 |
| ········`div.c96` | 360×422 |  |  | flex column; gap 15px |  |
| ·········`details.c97` ×2 | 360×382, 360×25 |  |  | grid; cols 360px; rows 25.2031px 357px; ovf hidden | transition grid-template-rows 0.35s |
| ··········`summary.c98` ×2 | 360×25 |  |  | list-item; relative |  |
| ···········`span.c8` "Standard Series" ×2 | 108×18, 106×18 | 14px/25.2px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ···········`span.c99` ×2 | 10×7 |  | mar 0 0 0 5px | inline-flex; jc center; ai center | transition transform 0.3s; transform matrix(1, 0, 0, 1, 0, 0); pointer |
| ············`svg.c100` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | pointer |
| ··········`div.c101` series-cards-grid ×2 | 360×357, 360×244 |  | pad 15px 0 | grid; cols repeat(3, 112px); rows 101px 101px 101px; gap 12px |  |
| ············`label.c103.ch2_436` card-label | 107×92 |  | bg #ecebeb; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ············`i.c104` ×15 | 107×92 |  |  | absolute t-1px r-1px b-1px l-1px; z -1 | radius 40px; shadow #121212@0 0px 4px 5px 0px; pointer |
| ············`img.c89` ×11 | 95×52 |  | max-w 95px; fit contain | ovf clip | pointer |
| ············`span.c106` size-title "12 x 12" ×15 | 45×14, 49×14, 48×14 (+4) | 14px/14px 400; ls 1px; c #000000; ta center; ws nowrap |  |  | pointer |
| ············`label.c107.ch2_447` card-label ×14 | 107×92 |  | bg #ffffff; pad 10px 5px 5px; mar 7px 5px 2px 0 | flex column; jc space-between; ai center; relative | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ············`svg.c100` | 10×7 | stroke #194636; fill none; sw 2px |  | ovf hidden | transition transform 0.3s; pointer |
| ·······`fieldset.c125` | 360×248 |  |  | grid; cols repeat(2, 1fr); gap 12px |  |
| ········`label.c126.ch2_620` payment-plan-card ×3 | 174×131, 174×105 |  | bg #ffffff; pad 12px 5px 10px | flex column; gap 2px; ai center; relative | border 1px solid #e2e2e2; radius 3px; transition 0.2s |
| ·········`input.c127` "[radio] " ×4 | 13×13 | 13.33px/normal 400; c #000000 | mar 3px 3px 0 5px | absolute t12px r75.5px b100.8px l75.5px | radius 50%; opacity 0 |
| ·········`span.c128` payment-plan-card__title "Pay in full" ×4 | 66×25, 53×25 | 14px/25.2px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ·········`s.c129` payment-plan-card__compare "$4,899" | 44×23 | 13px/23.4px 400; ls 0.6px; c #000000; ta center; td line-through auto #000000; ws nowrap |  |  | opacity 0.6; pointer |
| ·········`span.c130` payment-plan-card__amount "$4,654" ×4 | 56×31, 77×31, 61×31 (+1) | 17px/30.6px 500; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ·········`span.c131` payment-plan-card__note.payment-plan-card__save "Save $245" | 62×22 | 12px/21.6px 600; ls 0.6px; c #1b3d2f; ta center; ws nowrap |  |  | pointer |
| ········`label.c132.ch2_634` payment-plan-card | 174×131 |  | bg #ecebeb; pad 12px 5px 10px | flex column; gap 2px; ai center; relative | border 1px solid #1b3d2f; radius 3px; transition 0.2s |
| ··········`span.c135` payment-plan-card__per "/mo" ×3 | 25×16 | 13px/23.4px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | pointer |
| ·········`span.c136` payment-plan-card__note "4 monthly payments" ×3 | 119×22, 118×22 | 12px/21.6px 400; ls 0.6px; c #000000; ta center; ws nowrap |  |  | opacity 0.8; pointer |
| ·······`p.c144` "Payment plans: first payment today…" | 360×55 | 13px/18.2px 400; ls 0.6px; c #121212@.75 | mar 10px 0 0 |  | opacity 0.8 |
| ······`div.c145` | 360×68 |  | bg #f8f9fa; pad 10px 0 0 |  | radius 6px |
| ·······`h2.c146` "Get it delivered by" | 360×22 | 17px/22.1px 600; c #194636; ta center; ws nowrap | mar 0 0 3px |  |  |
| ········`span.c8` delivery-date-range "March 25–31, 2027" | 143×21 | 17px/22.1px 600; c #194636; ta center; ws nowrap |  |  |  |
| ········`span.c148` "Ships after your final payment" | 259×23 | 18px/32.4px 500; ls 0.6px; c #000000; ta center; ws nowrap | mar 0 6px 0 0 |  |  |
| ··········`button.c153.ch2_699` product-form__submit | 360×66 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap | bg #194636; pad 20px 0; mar 0 0 10px | flex; gap 10px; jc center; ai center; relative | radius 5px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···········`svg.c154` | 20×20 | stroke #ffffff; fill none; sw 1px |  | ovf hidden | pointer |
| ···········`span.c155` "Add to cart" | 110×26 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap |  |  | pointer |
| ······`div.c157` | 360×144 |  | bg #f4f4f4; pad 15px 10px; mar 20px 0 |  | radius 8px |
| ·······`div.c158` | 340×52 |  | mar 0 0 20px | flex; gap 16px; ai flow-start |  |
| ·········`img.c160` | 52×52 |  | fit cover | ovf clip | radius 50% |
| ·········`span.c161` | 14×14 |  | bg #52c41a | absolute t38px r0 b0 l38px | border 2px solid #ffffff; radius 50% |
| ········`div.c162` | 228×43 |  |  | flex column; gap 3px |  |
| ·········`h2.c163` "Need Assistance?" | 228×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  |  |
| ·········`p.c164` "Talk to an A-DIY Product Specialis…" | 228×20 | 13.5px/19.57px 400; ls 0.6px; c #555555; ws nowrap |  |  |  |
| ·······`div.c165` | 340×42 |  |  | grid; cols repeat(2, 164px); rows 41.5938px; gap 12px |  |
| ········`a.c166.ch2_731` ×2 | 164×42 |  | bg #ffffff; pad 8px 4px | flex; gap 8px; jc center; ai center | border 2px solid #194636; radius 6px; transition 0.2s |
| ·········`svg.c167` ×2 | 20×20 | stroke #194636; fill none; sw 1.8px |  | ovf hidden | pointer |
| ·········`span.c168` "+1 (786) 358-2872" ×2 | 104×22, 74×22 | 12px/21.6px 600; ls 0.6px; c #194636; ws nowrap |  |  | pointer |
| ······`div.c170` | 360×63 |  | mar 25px 0 0 |  | border t:1px solid #121212@.08 b:1px solid #121212@.08 |
| ········`summary.c172` ×3 | 360×61 |  | pad 20px 0 | flex; relative |  |
| ··········`h2.c174` "Product Details" ×3 | 118×21, 143×21, 73×21 | 16px/20.8px 400; ls 0.6px; c #000000; ws nowrap |  |  | pointer |
| ·········`svg.c175` ×3 | 10×6 | stroke none; fill #121212@.75; sw 1px |  | absolute t28.39px r15px b26.42px l335px; ovf hidden | transition transform 0.3s; pointer |
| ········`div.c176` ×3 | 360×1981, 360×277, 360×101 |  | pad 0 10px; mar 0 0 15px | ovf auto |  |
| ··········`span.c8` "Premium Kiln Dried Pressure Treate…" ×2 | 367×23, 272×23 | 18px/20.8px 400; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ··········`span.c8` "A High-Quality Deck, Without the H…" ×3 | 330×44, 327×44, 303×44 | 18px/20.8px 400; ls 0.6px; c #121212 |  |  |  |
| ··········`span.c8` "Skip the stress of measuring, cutt…" ×22 | 338×94, 340×68, 209×18 (+18) | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ·········`ul.c181` ×3 | 340×591, 340×171, 340×226 |  | pad 0 0 0 15px; mar 10px 0 |  |  |
| ·········`h2.c189` "Product Dimensions" | 340×23 | 18px/23.4px 600; ls 0.6px; c #121212; ws nowrap | mar 14.94px 0 |  |  |
| ·········`p.c190` "All dimensions advertised by A-DIY…" ×2 | 340×202, 340×176 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 |  |  |
| ·········`p.c192` "Customers are responsible for ensu…" | 340×101 | 14px/25.2px 400; c #121212@.75 | mar 14px 0 0 |  |  |
| ······`div.c194` ×2 | 360×62 |  |  |  | border b:1px solid #121212@.08 |
| ·········`p.c198` "Your deck ships via LTL ground fre…" ×2 | 340×277, 340×101 | 14px/25.2px 400; c #121212@.75 |  |  |  |
| ··········`strong.c199` "Shipping:" ×2 | 60×18, 215×18 | 14px/25.2px 700; c #121212@.75 |  |  |  |
| ··········`a.c200.ch2_917` ×2 | 290×43, 337×43 |  |  |  | transition text-decoration-thickness 0.1s |
| ···········`strong.c201` "View Shipping Details →" ×3 | 290×43, 337×43, 14×18 | 14px/25.2px 700; c #121212@.85 |  |  | pointer |
| ··········`a.c200.ch2_955` "View Warranty Details" | 156×18 | 14px/25.2px 400; c #121212@.85; td underline auto #121212@.85 |  |  | transition text-decoration-thickness 0.1s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .sh[open] > summary svg` → `transform: rotate(180deg) !important;`
- `.q .ch2_929:hover` (×3 selectors) → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .ch2_317:hover` (×2 selectors) → `background-color: #2c594d; transform: scale(1.05);`
- `.q .ch2_480:hover` (×15 selectors) → `border-color: #121212;`
- `.q .ch2_699:hover` → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`
- `.q .ch2_634:hover` (×6 selectors) → `border: 1.5px solid #1b3d2f;`
- `.q .ch2_731:hover` (×2 selectors) → `background-color: #194636; color: #ffffff;`


**29c composite variant**

- **SplitComp** (`SplitComp.dc.html` `main`, 1440×2089px): 8 style signatures not in `ProductSplit`, 4 of `ProductSplit`'s absent. Same-text element deltas:
  - `span` "Add to cart": font: 22px/26.4px 400 → 16px/19.2px 600; ls: – → 1px
  - new: `div.c145` {"disp":"flex","jc":"center","ai":"center","gap":"16px"}
  - new: `label.c147` {"bg":"#f2f5f3","pad":"10px","bd":"2px solid #194636","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `img.c149` {"rad":"4px","fit":"contain","ovf":"clip","cur":"pointer"}
  - new: `span.c150` "Amazon Gray" {"font":"14px/25.2px 600","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `label.c152` {"bg":"#ffffff","pad":"10px","bd":"1px solid #cccccc","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `span.c8` "Premium, Low-Maintenance Decki" {"font":"18px/23.4px 600","ls":"0.6px","color":"#121212","ws":"nowrap"}
  - new: `span.c8` "A High-End Composite Deck, Wit" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212"}
  - new: `span.c8` "Built to Last" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212","ws":"nowrap"}


**29c composite variant (mobile)**

- **MSplitComp** (`MSplitComp.dc.html` `main`, 390×2404px): 17 style signatures not in `MProductSplit`, 9 of `MProductSplit`'s absent. Same-text element deltas:
  - `span` "Galvanized Hardware": ws: – → nowrap
  - `span` "Galvanized screws & hardware": ws: – → nowrap
  - `strong` "Shipping:": ws: – → nowrap
  - `a` "View Warranty Details": ws: – → nowrap
  - `strong` "→": ws: – → nowrap
  - new: `span.c123` "Regular price" {"font":"18px/24px 400","ls":"1.3px","color":"#121212","ws":"nowrap","pos":"absolute","ovf":"hidden"}
  - new: `img.c131` {"fit":"contain","ovf":"clip","cur":"pointer"}
  - new: `div.c162` {"disp":"flex","jc":"center","ai":"center","gap":"16px"}
  - new: `label.c164` {"bg":"#f2f5f3","pad":"10px","bd":"2px solid #194636","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `img.c166` {"rad":"4px","fit":"contain","ovf":"clip","cur":"pointer"}
  - new: `span.c167` "Amazon Gray" {"font":"14px/25.2px 600","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","cur":"pointer"}
  - new: `label.c169` {"bg":"#ffffff","pad":"10px","bd":"1px solid #cccccc","rad":"6px","disp":"flex column","jc":"center","ai":"center","tr":"0.2s"}
  - new: `legend.c175` "Payment plan" {"font":"18px/32.4px 400","ls":"0.6px","color":"#121212@.75","ws":"nowrap","mar":"-1px","pos":"absolute","ovf":"hidden"}
  - new: `span.c180` "Regular price" {"font":"13px/23.4px 400","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","mar":"-1px","pos":"absolute","ovf":"hidden","cur":"pointer"}
  - new: `span.c182` "Sale price" {"font":"17px/30.6px 500","ls":"0.6px","color":"#000000","ta":"center","ws":"nowrap","mar":"-1px","pos":"absolute","ovf":"hidden","cur":"pointer"}
  - new: `span.c230` "Premium, Low-Maintenance Decki" {"font":"18px/23.4px 600","ls":"0.6px","color":"#121212","ws":"nowrap"}
  - new: `span.c232` "A High-End Composite Deck, Wit" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212"}
  - new: `span.c236` "Built to Last" {"font":"16px/20.8px 500","ls":"0.6px","color":"#121212","ws":"nowrap"}
  - new: `span.c240` "Premium Composite Deck Boards" {"font":"14px/25.2px 400","color":"#121212@.75","ws":"nowrap"}
  - … 3 more new signatures


**29 · state: after add-to-cart (PAdded = ProductWood main, seed `only=main`)**

- Computed styles **identical** to `ProductWood` (copy/counts only differ) on: `PAdded.dc.html`.


---

## 30. `main-cart-items` / `main-cart-footer`

Quantity, remove and price behaviour per Dawn; the empty-cart page state (`CartPEmpty.dc.html`, seed `do=.k-button--tertiary`) renders outside a `[data-sec]` region and was not captured (see Not determined).


#### Desktop 1440 · items (Cart)

Source: `Cart.dc.html` `[data-sec="cart-items"]` · board width 1440px · region 1440×392px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1440×392 |  | bg #f7f9fa; pad 36px 0 | relative; z 0 |  |
| ·`div.c61` | 1400×320 |  | pad 0 50px; mar 0 20px |  |  |
| ··`div.c62` | 1300×73 |  | mar 0 0 30px | flex wrap; gap 10px; jc space-between; ai center |  |
| ···`h1.c63` "Your cart" | 241×73 | 56px/72.8px 700; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ···`a.c64.ch2_20` "Continue shopping" | 158×32 | 18px/32.4px 400; ls 0.6px; c #121212@.85; td underline auto #121212@.85; ws nowrap |  |  | transition text-decoration-thickness 0.1s |
| ···`div.c66` | 1300×217 |  | pad 0 0 40px | relative | border b:1px solid #121212@.08 |
| ········`th.c71` "Product" | 780×31 | 10px/12px 400; ls 1.3px; c #121212@.75; tt uppercase; ws nowrap | pad 0 0 18px | table-cell | border b:1px solid #121212@.08; opacity 0.85 |
| ········`th.c72` cart-items__heading--wide.cart-items__heading--quantity "Quantity" | 344×31 | 10px/12px 400; ls 1.3px; c #121212@.75; tt uppercase; ws nowrap | pad 0 0 18px 50px | table-cell | border b:1px solid #121212@.08; opacity 0.85 |
| ········`th.c73` "Total" | 176×31 | 10px/12px 400; ls 1.3px; c #121212@.75; tt uppercase; ta right; ws nowrap | pad 0 0 18px 40px | table-cell | border b:1px solid #121212@.08; opacity 0.85 |
| ········`td.c76` cart-item__media | 130×145 |  | pad 40px 0 0 | table-cell; relative |  |
| ·········`a.c77` cart-item__link | 130×145 |  |  | absolute t0 r0 b0 l0 |  |
| ·········`div.c78` cart-item__image-container | 130×74 |  | bg #f7f9fa | inline-flex; ai flow-start; relative | border 1px solid #121212@.05 |
| ··········`img.c79` cart-item__image | 128×72 |  | fit fill | ovf clip |  |
| ········`td.c80` cart-item__details | 650×145 |  | pad 40px 0 0 40px | table-cell |  |
| ·········`div.c81` cart-item__title | 300×26 |  |  | flex; gap 6px; ai flow-start |  |
| ··········`a.c82.ch2_59` cart-item__name "A-DIY Composite Deck Kit" | 248×26 | 20px/26px 400; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ·········`div.c83` "$5,700.00" | 300×21 | 14px/21px 400; ls 0.6px; c #121212@.75; ws nowrap | mar 6px 0 0 |  |  |
| ···········`dt.c86` "Size (ft):" ×2 | 56×18, 42×18 | 14px/21px 400; ls 0.6px; c #121212@.75; ws nowrap |  |  |  |
| ···········`dd.c87` "12 x 12" ×2 | 42×18, 93×18 | 14px/21px 400; ls 0.6px; c #121212@.75; ws nowrap |  |  |  |
| ········`td.c89` cart-item__quantity | 344×145 |  | pad 40px 0 0 50px | table-cell |  |
| ···········`div.c92` | 147×57 |  | pad 5px 5px 5px 0 | flex; ai center |  |
| ············`div.c93` quantity | 142×47 |  | bg #ffffff | flex; relative |  |
| ············`button.c94` quantity__button | 45×47 | 18px/normal 400; c #121212; ta center | mar 0 0 0 1px | flex; jc center; ai center |  |
| ············`svg.c96` ×3 | 10×20, 15×15 | stroke none; fill #121212; sw 1px |  | ovf hidden | pointer |
| ············`input.c97` quantity__input "[number] 1" | 50×47 | 16px/normal 500; c #000000; ta center | pad 0 5px |  | opacity 0.85 |
| ············`button.c98` quantity__button | 45×47 | 18px/normal 400; c #121212; ta center | mar 0 1px 0 0 | flex; jc center; ai center |  |
| ············`a.c100.ch2_109` button--tertiary | 35×56 |  | bg #ffffff@0; mar 0 1px 1px 0 | flex; jc center; ai center; relative | transition box-shadow 0.1s |
| ········`td.c104` cart-item__totals | 176×145 |  | pad 40px 0 0 40px | table-cell; relative |  |
| ··········`span.c106` "$5,700.00" | 136×24 | 16px/24px 400; ls 1px; c #121212; ta right; ws nowrap | mar 10px 0 0 |  |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_20:hover` → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .ch2_59:hover` → `text-decoration: underline 0.2rem; text-underline-offset: 0.3rem;`
- `.q .ch2_109:hover` → `color: #121212;`


#### Desktop 1440 · footer (Cart)

Source: `Cart.dc.html` region cart-footer · board width 1440px · region 1440×254px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c108` | 1440×254 |  | bg #f7f9fa |  |  |
| ·`div.c109` | 1400×254 |  | pad 0 50px; mar 0 20px |  |  |
| ··`div.c110` | 1300×254 |  | pad 20px 0 50px | flex; jc space-between; relative; z 0 |  |
| ······`h2.c114` totals__total "Estimated total" | 121×16 | 16px/16px 600; ls 0.6px; c #121212; ws nowrap | mar 5px 0 0 |  |  |
| ······`p.c115` totals__total-value "$5,700.00 USD" | 131×18 | 18px/18px 400; ls 0.6px; c #121212@.75; ws nowrap | mar 0 0 0 20px |  |  |
| ·····`small.c116` "Taxes, discounts and calculated at…" | 350×20 | 13px/19.5px 400; c #121212@.75; ta right; ws nowrap | mar 22px 0 |  |  |
| ······`a.c117.ch3_28` "shipping" | 48×16 | 13px/19.5px 400; c #121212@.85; ta right; td underline auto #121212@.85; ws nowrap |  |  | transition text-decoration-thickness 0.1s |
| ····`div.c119` | 350×47 |  | mar 10px 0 0 | flex; gap 10px |  |
| ·····`button.c120.ch3_32` "Check out" | 350×47 | 15px/18px 400; ls 1px; c #ffffff; ta center | bg #121212; pad 0 30px | flex; jc center; ai center; relative | transition box-shadow 0.1s |
| ······`div.c8` | 350×42 |  |  | grid; cols repeat(2, 170px); rows 42px; gap 10px |  |
| ········`button.zz-wal.zz-shop` | 170×42 | 17px/32.4px 400; ls 0.6px; c #ffffff; ta center | bg #5a31f4 | flex; jc center; ai center | radius 6px; transition filter 0.15s |
| ·········`span` "shop" | 37×32 | 17px/32.4px 700; ls -0.2px; c #ffffff; ta center |  |  | pointer |
| ·········`span` "Pay" | 34×34 | 13px/32.4px 700; ls 0.6px; c #5a31f4; ta center | bg #ffffff; pad 1px 5px; mar 0 0 0 4px |  | radius 4px; pointer |
| ········`button.zz-wal.zz-gpay` | 170×42 | 17px/32.4px 400; ls 0.6px; c #ffffff; ta center | bg #000000 | flex; jc center; ai center | radius 6px; transition filter 0.15s |
| ·········`span.zz-g` "G" | 16×32 | 19px/32.4px 700; ls 0.6px; ta center | bg-img conic-gradient(from -45deg, rgb(234, 67, 53) 0deg, rgb(234, 67, 53) 25%, rgb(66, 133, 244) 25%, rgb(66, 133, 244) 50%, rgb(52, 168, 83) 50%, rgb(52, 168, 83) 75 |  | pointer |
| ·········`span` "Pay" | 30×32 | 17px/32.4px 500; ls 0.6px; c #ffffff; ta center | mar 0 0 0 5px |  | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch3_28:hover` → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .zz-wal:hover` → `filter: brightness(1.15);`


#### Mobile 390 · items (MCart)

Source: `MCart.dc.html` `[data-sec="cart-items"]` · board width 390px · region 390×453px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` | 390×453 |  | bg #f7f9fa; pad 27px 0 | relative; z 0 |  |
| ·`div.c39` | 390×399 |  | pad 0 15px |  |  |
| ··`div.c40` | 360×44 |  | mar 0 0 30px | flex; gap 10px; jc space-between; ai baseline |  |
| ···`h1.c41` "Your cart" | 132×44 | 30px/40px 700; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ···`a.c42.ch2_20` "Continue shopping" | 134×32 | 15px/32.4px 400; ls 0.6px; c #121212@.85; td underline auto #121212@.85; ws nowrap |  |  | transition text-decoration-thickness 0.1s |
| ···`div.c44` | 360×325 |  | pad 0 0 30px | relative | border b:1px solid #121212@.08 |
| ·······`tr.c48` | 360×31 |  | mar 0 0 40px | flex; jc space-between | border b:1px solid #121212@.2 |
| ········`th.c49` "Product" | 56×30 | 10px/12px 400; ls 1.3px; c #121212@.75; tt uppercase; ws nowrap | pad 0 0 18px |  | opacity 0.85 |
| ········`th.c50` "Total" | 37×30 | 10px/12px 400; ls 1.3px; c #121212@.75; tt uppercase; ta right; ws nowrap | pad 0 0 18px |  | opacity 0.85 |
| ·······`tr.c52` cart-item | 360×223 |  |  | grid; cols 102px 69.13px 69.13px 74.75px; rows 149.219px 59px; gap 15px |  |
| ·········`a.c54` cart-item__link | 102×223 |  |  | absolute t0 r0 b0.05px l0 |  |
| ·········`div.c55` cart-item__image-container | 102×58 |  | bg #f7f9fa | inline-flex; ai flow-start; relative | border 1px solid #121212@.05 |
| ··········`img.c56` cart-item__image | 100×56 |  | fit fill | ovf clip |  |
| ·········`div.c58` cart-item__title | 144×70 |  | max-w 100% | flex; gap 6px; ai flow-start |  |
| ··········`a.c59.ch2_58` cart-item__name "A-DIY Composite Deck Kit" | 144×70 | 18px/23.4px 400; ls 0.6px; c #121212 | max-w 100% |  |  |
| ·········`div.c60` "$5,700.00" | 144×21 | 14px/21px 400; ls 0.6px; c #121212@.75; ws nowrap | mar 6px 0 0; max-w 100% |  |  |
| ·········`dl.c61` | 144×46 |  | mar 6px 0 0; max-w 100% |  |  |
| ··········`div.c62` | 144×21 |  | max-w 100% |  |  |
| ···········`dt.c63` "Size (ft):" ×2 | 56×18, 42×18 | 14px/21px 400; ls 0.6px; c #121212@.75; ws nowrap |  |  |  |
| ···········`dd.c64` "12 x 12" ×2 | 42×18, 93×18 | 14px/21px 400; ls 0.6px; c #121212@.75; ws nowrap |  |  |  |
| ··········`div.c65` | 144×21 |  | mar 4px 0 0; max-w 100% |  |  |
| ··········`span.c68` "$5,700.00" | 75×24 | 15px/24px 400; ls 0.5px; c #121212; ta right; ws nowrap |  |  |  |
| ···········`div.c72` | 147×57 |  | pad 5px 5px 5px 0 | flex; ai center |  |
| ············`div.c73` quantity | 142×47 |  | bg #ffffff | flex; relative |  |
| ············`button.c74` quantity__button | 45×47 | 18px/normal 400; c #121212; ta center | mar 0 0 0 1px | flex; jc center; ai center |  |
| ············`svg.c76` ×3 | 10×20, 15×15 | stroke none; fill #121212; sw 1px |  | ovf hidden | pointer |
| ············`input.c77` quantity__input "[number] 1" | 50×47 | 16px/normal 500; c #000000; ta center | pad 0 5px |  | opacity 0.85 |
| ············`button.c78` quantity__button | 45×47 | 18px/normal 400; c #121212; ta center | mar 0 1px 0 0 | flex; jc center; ai center |  |
| ············`a.c80.ch2_114` button--tertiary | 45×56 |  | bg #ffffff@0; mar 0 1px 1px 0 | flex; jc center; ai center; relative | transition box-shadow 0.1s |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_20:hover` → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .ch2_58:hover` → `text-decoration: underline 0.2rem; text-underline-offset: 0.3rem;`
- `.q .ch2_114:hover` → `color: #121212;`


#### Mobile 390 · footer (MCart)

Source: `MCart.dc.html` region cart-footer · board width 390px · region 390×243px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c85` | 390×243 |  | bg #f7f9fa |  |  |
| ·`div.c86` | 390×243 |  | pad 0 15px |  |  |
| ··`div.c87` | 360×243 |  | pad 15px 0 50px | relative; z 0 |  |
| ······`h2.c91` totals__total "Estimated total" | 121×16 | 16px/16px 600; ls 0.6px; c #121212; ws nowrap | mar 5px 0 0 |  |  |
| ······`p.c92` totals__total-value "$5,700.00 USD" | 131×18 | 18px/18px 400; ls 0.6px; c #121212@.75; ws nowrap | mar 0 0 0 20px |  |  |
| ·····`small.c93` "Taxes, discounts and calculated at…" | 360×20 | 13px/19.5px 400; c #121212@.75; ta center; ws nowrap | mar 22px 0 16px |  |  |
| ······`a.c94.ch3_28` "shipping" | 48×16 | 13px/19.5px 400; c #121212@.85; ta center; td underline auto #121212@.85; ws nowrap |  |  | transition text-decoration-thickness 0.1s |
| ·····`button.c97.ch3_32` "Check out" | 360×47 | 15px/18px 400; ls 1px; c #ffffff; ta center | bg #121212; pad 0 30px | inline-flex; jc center; ai center; relative | transition box-shadow 0.1s |
| ······`div.c8` | 360×42 |  |  | grid; cols repeat(2, 175px); rows 42px; gap 10px |  |
| ········`button.zz-wal.zz-shop` | 175×42 | 17px/32.4px 400; ls 0.6px; c #ffffff; ta center | bg #5a31f4 | flex; jc center; ai center | radius 6px; transition filter 0.15s |
| ·········`span` "shop" | 37×32 | 17px/32.4px 700; ls -0.2px; c #ffffff; ta center |  |  | pointer |
| ·········`span` "Pay" | 34×34 | 13px/32.4px 700; ls 0.6px; c #5a31f4; ta center | bg #ffffff; pad 1px 5px; mar 0 0 0 4px |  | radius 4px; pointer |
| ········`button.zz-wal.zz-gpay` | 175×42 | 17px/32.4px 400; ls 0.6px; c #ffffff; ta center | bg #000000 | flex; jc center; ai center | radius 6px; transition filter 0.15s |
| ·········`span.zz-g` "G" | 16×32 | 19px/32.4px 700; ls 0.6px; ta center | bg-img conic-gradient(from -45deg, rgb(234, 67, 53) 0deg, rgb(234, 67, 53) 25%, rgb(66, 133, 244) 25%, rgb(66, 133, 244) 50%, rgb(52, 168, 83) 50%, rgb(52, 168, 83) 75 |  | pointer |
| ·········`span` "Pay" | 30×32 | 17px/32.4px 500; ls 0.6px; c #ffffff; ta center | mar 0 0 0 5px |  | pointer |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch3_28:hover` → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .zz-wal:hover` → `filter: brightness(1.15);`


---

## 31. `main-search` (+ predictive search)

Dawn search restyled; result cards and facet/sort controls as captured.


#### Desktop 1440 · results (Search)

Source: `Search.dc.html` `[data-sec="main"]` · board width 1440px · region 1440×860px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1440×860 |  | pad 36px 0 |  |  |
| ·`div.c61` | 1400×157 |  | pad 0 50px; mar 0 20px 50px |  |  |
| ··`h1.c62` "Search results" | 1300×73 | 56px/72.8px 700; ls 0.6px; c #121212; ta center; ws nowrap | mar 37.52px 0 |  |  |
| ······`i.c66` ×5 | 741×47, 319×179, 319×319 |  |  | absolute t0 r0 b0 l0; z -1 | shadow #121212@0 0px 4px 5px 0px |
| ······`input.c67` "[search] Search" | 739×45 | 16px/24px 400; ls 0.4px; c #121212 | bg #ffffff; pad 22px 98px 8px 20px; mar 1px | relative | transition box-shadow 0.1s |
| ······`label.c68` "Search" | 33×15 | 10px/15px 400; ls 0.4px; c #121212@.75; ws nowrap |  | absolute t6px r686.7px b26px l21px | transition top 0.1s, font-size 0.1s |
| ······`button.c69` ×2 | 44×44 | 13.33px/normal 400; c #121212@.75; ta center |  | flex; jc center; ai center; absolute t1px r45px b2px l652px; ovf hidden |  |
| ········`svg.c71` | 18×18 | stroke #121212@.75; fill none; sw 1px |  | ovf hidden | pointer |
| ·······`i.c72` | 1×26 |  |  | absolute t9px r0 b9px l43px | border r:1px solid #121212@.08; pointer |
| ········`svg.c74` | 18×18 | stroke none; fill #121212@.75; sw 1px |  | ovf hidden | pointer |
| ······`i.c75` | 739×45 |  |  | absolute t1px r1px b1px l1px; z 1 | border 1px solid transparent; shadow #121212@.55 0px 0px 0px 1px; transition box-shadow 0.1s |
| ··`aside.c77` | 1400×51 |  | pad 0 50px; mar 0 20px |  |  |
| ···`div.c78` | 1300×51 |  | pad 10px 0 0 | grid; cols repeat(2, 650px); rows 41px |  |
| ·····`form.c80` | 1300×36 |  | mar 0 0 5px | grid; cols 941.44px 231.64px 56.89px; rows 36px 0px; gap 0 35px |  |
| ·······`h2.c82` "Filter:" | 39×21 | 14px/21px 400; ls 0.4px; c #121212@.85; ws nowrap | mar -15px 20px 0 0 |  |  |
| ········`summary.c84.ch2_66` | 90×21 |  | pad 0 17.5px 0 0; mar 0 0 15px | list-item; relative |  |
| ··········`span.c87.ch2_70` "Availability" | 73×18 | 14px/21px 400; ls 0.4px; c #121212; ws nowrap |  |  | transition text-decoration 0.1s; pointer |
| ··········`svg.c88` | 10×6 | stroke none; fill #121212; sw 1px |  | absolute t8.5px r0 b6.5px l80.41px; ovf hidden | transition transform 0.3s; pointer |
| ········`div.c89` | 350×145 |  | bg #ffffff | absolute t41px r-247.61px b-185.55px l-12px; z 2; ovf auto | border 1px solid #121212@.1; shadow #121212@.05 0px 4px 5px 0px |
| ·········`div.c90` | 348×56 |  | bg #ffffff; pad 15px 20px | flex; jc space-between; relative; z 1 | border b:1px solid #121212@.2 |
| ···········`span.c8` "0 selected" | 70×18 | 14px/25.2px 400; ls 0.6px; c #121212@.75; ws nowrap |  |  |  |
| ···········`a.c93.ch2_84` "Reset" | 37×25 | 14px/25.2px 400; ls 0.6px; c #121212@.85; td underline auto #121212@.85; ws nowrap |  | inline-block | transition text-decoration-thickness 0.1s |
| ··········`ul.c95` | 348×86 |  | pad 5px 20px |  |  |
| ············`label.c97.ch2_93` | 308×38 |  | pad 10px 20px 10px 0 | flex; relative |  |
| ············`input.c98` "[checkbox] 1" | 16×16 | 13.33px/normal 400; c #000000 | mar 3px 5px 3px 4px | absolute t7px r287px b9.2px l-4px; z -1 |  |
| ············`svg.c99` ×2 | 16×16 | stroke #121212@.75; fill none; sw 1px | bg #ffffff; mar 0 12px 0 0 | ovf hidden | pointer |
| ············`span.c100` "(2)" ×4 | 73×18, 52×18, 105×18 (+1) | 14px/18.2px 400; ls 0.6px; c #121212@.75; ws nowrap |  |  | pointer |
| ············`label.c101.ch2_107` | 308×38 |  | pad 10px 20px 10px 0 | flex; relative | opacity 0.4 |
| ············`input.c102` "[checkbox] 0" | 16×16 | 13.33px/normal 400; c #545454 | mar 3px 5px 3px 4px | absolute t7px r287px b9.2px l-4px; z -1 |  |
| ······`div.c105` | 232×36 |  | pad 0 0 0 30px | flex; ai flow-start |  |
| ·········`label.c108` "Sort by:" | 51×18 | 14px/21px 400; ls 0.4px; c #121212@.85; ws nowrap |  |  |  |
| ·········`select.c110.ch2_132` facet-filters__sort | 131×21 | 14px/21px 400; ls 0.4px; c #000000 | pad 0 17.5px 0 0 | relative |  |
| ··········`option` "Relevance" ×3 | 0×0 | 14px/21px 400; ls 0.4px; c #000000; ws nowrap | pad 0 2px 1px |  | pointer |
| ··········`svg.c112` | 10×6 | stroke none; fill #121212@.75; sw 1px |  | ovf hidden |  |
| ······`div.c113` | 57×21 |  |  | relative | opacity 0.7 |
| ········`span.c8` "4 results" | 57×18 | 14px/21px 400; ls 0.6px; c #121212; ta right; ws nowrap |  |  |  |
| ···`div.c116` | 1400×474 |  | pad 0 50px; mar 0 20px | relative |  |
| ····`ul.c117` | 1300×474 |  | mar 18px 0 0 | flex wrap; gap 8px |  |
| ·········`div.c122` ×4 | 319×179, 319×319 |  | bg #f7f9fa | flex; relative | transform matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1) |
| ············`img.c126.ch2_177` ×4 | 319×179, 319×319 |  | fit cover | absolute t0 r0 b0 l0; ovf clip | transition transform 0.5s |
| ··········`div.c127` ×2 | 319×179 |  | pad 10px | grid; cols none; relative |  |
| ·········`div.c129` ×4 | 319×86, 319×107, 319×155 |  |  | grid; cols 319px; rows 0px 85.7969px |  |
| ··········`div.c130` ×4 | 319×86, 319×107, 319×155 |  | pad 17px 0 |  |  |
| ············`a.c132.ch2_189` "A-DIY Composite Deck Kit" | 319×21 | 16px/20.8px 300; ls 0.6px; c #121212; ws nowrap |  |  |  |
| ············`span.c138` price-item "From $5,700.00" ×2 | 130×24, 128×24 | 16px/24px 400; ls 1px; c #121212; ws nowrap |  | inline-block |  |
| ············`a.c145.ch2_231` "Pressure Treated (Kiln Dried) Wood…" | 319×42 | 16px/20.8px 300; ls 0.6px; c #121212 |  |  |  |
| ··········`div.c155` ×2 | 319×319 |  | bg #121212@.1 | absolute t0 r0 b0 l0; ovf hidden |  |
| ·········`div.c157` ×2 | 319×319 |  | pad 10px | grid; cols 299px; rows 88.8594px 88.8594px 121.281px; relative |  |
| ···········`span.c159` "Blog" ×2 | 56×25 | 12px/12px 400; ls 1px; c #121212; ta center; ws nowrap | bg #ffffff; pad 5px 13px 6px | inline-block | border 1px solid #121212@.1; radius 40px |
| ···········`a.c164.ch2_274` "7 Deck Privacy Ideas for Your Outd…" ×2 | 319×109 | 28px/36.4px 500; ls 0.6px; c #121212 |  |  |  |
| ············`time.c8` "May 14, 2026" ×2 | 75×13, 87×13 | 10px/12px 300; ls 1.3px; c #121212; tt uppercase; ws nowrap |  |  |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .sh[open] > summary svg` → `transform: rotate(180deg) !important;`
- `.q .ch2_84:hover` → `color: #121212; text-decoration-thickness: 0.2rem;`
- `.q .ch2_38:hover` → `border-color: #000000@0 !important;`
- `.q .ch2_209:hover .ch2_219` (×8 selectors) → `transform: scale(1.03);`
- `.q .ch2_249:hover .ch2_274` (×5 selectors) → `text-decoration: underline; text-underline-offset: 0.3rem;`
- `.q .ch2_132:hover` → `box-shadow: none; filter: none; transition: none;`
- `.q .ch2_66:hover` (×3 selectors) → `color: #121212;`
- `.q .ch2_93:hover .ch2_102` (×2 selectors) → `text-decoration: underline;`


#### Mobile 390 · results (MSearch)

Source: `MSearch.dc.html` `[data-sec="main"]` · board width 390px · region 390×821px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` | 390×822 |  | pad 27px 0 |  |  |
| ·`div.c39` | 390×121 |  | pad 0 15px; mar 0 0 30px |  |  |
| ··`h1.c40` "Search results" | 360×44 | 34px/44.2px 700; ls 0.6px; c #121212; ta center; ws nowrap | mar 22.78px 0 |  |  |
| ······`i.c44` ×5 | 360×47, 178×100, 178×178 |  |  | absolute t0 r0 b0 l0; z -1 | shadow #121212@0 0px 4px 5px 0px |
| ······`input.c45` "[search] Search" | 358×45 | 16px/24px 400; ls 0.4px; c #121212 | bg #ffffff; pad 22px 98px 8px 20px; mar 1px | relative | transition box-shadow 0.1s |
| ······`label.c46` "Search" | 33×15 | 10px/15px 400; ls 0.4px; c #121212@.75; ws nowrap |  | absolute t6px r305.7px b26px l21px | transition top 0.1s, font-size 0.1s |
| ······`button.c47` ×2 | 44×44 | 13.33px/normal 400; c #121212@.75; ta center |  | flex; jc center; ai center; absolute t1px r45px b2px l271px; ovf hidden |  |
| ········`svg.c49` | 18×18 | stroke #121212@.75; fill none; sw 1px |  | ovf hidden | pointer |
| ·······`i.c50` | 1×26 |  |  | absolute t9px r0 b9px l43px | border r:1px solid #121212@.08; pointer |
| ········`svg.c52` | 18×18 | stroke none; fill #121212@.75; sw 1px |  | ovf hidden | pointer |
| ······`i.c53` | 358×45 |  |  | absolute t1px r1px b1px l1px; z 1 | border 1px solid transparent; shadow #121212@.55 0px 0px 0px 1px; transition box-shadow 0.1s |
| ··`aside.c55` | 390×40 |  | pad 0 15px |  |  |
| ···`div.c56` | 360×40 |  | pad 10px 0 0 | grid; cols 283.09px 56.89px; rows 30px 0px; gap normal 20px |  |
| ······`summary.c59` | 138×30 |  |  | list-item; relative |  |
| ·······`i.c60` | 138×757 |  | bg #121212@.5 | absolute t30px r0 b-757px l0; z 2 | opacity 0 |
| ·······`span.c61` | 138×30 |  | pad 5px 0 | flex; ai center | pointer |
| ·········`svg.c63` | 20×20 | stroke none; fill #121212@.85; sw 1px |  | ovf hidden | transition transform 0.3s; pointer |
| ········`span.c64` "Filter and sort" | 108×18 | 15px/18px 400; ls 1px; c #121212@.85; ws nowrap | mar 0 0 0 10px |  | transition text-decoration 0.1s; pointer |
| ····`div.c67` | 57×21 |  |  | relative | opacity 0.7 |
| ······`span.c8` "4 results" | 57×18 | 14px/21px 400; ls 0.6px; c #121212; ta right; ws nowrap |  |  |  |
| ···`div.c70` | 390×531 |  | pad 0 15px | relative |  |
| ····`ul.c71` | 360×531 |  | mar 18px 0 0 | flex wrap; gap 4px |  |
| ·········`div.c76` ×4 | 178×100, 178×178 |  | bg #f7f9fa | flex; relative | transform matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1, 0, 0, 0, 1) |
| ············`img.c80` ×4 | 178×100, 178×178 |  | fit cover | absolute t0 r0 b0 l0; ovf clip | transition opacity 0.4s |
| ··········`div.c81` ×2 | 178×100 |  | pad 10px | grid; cols none; relative |  |
| ·········`div.c83` ×4 | 178×96, 178×152 |  |  | grid; cols 178px; rows 0px 96px |  |
| ··········`div.c84` ×4 | 178×96, 178×152 |  | pad 13px 0 |  |  |
| ············`a.c86` "A-DIY Composite Deck Kit" ×2 | 178×39 | 15px/19.5px 300; ls 0.6px; c #121212 |  |  |  |
| ············`span.c92` price-item "From $5,700.00" ×2 | 130×24, 128×24 | 18px/24px 400; ls 1px; c #121212; ws nowrap |  | inline-block |  |
| ··········`div.c102` ×2 | 178×178 |  | bg #121212@.1 | absolute t0 r0 b0 l0; ovf hidden |  |
| ·········`div.c104` ×2 | 178×178 |  | pad 10px | grid; cols 158px; rows 41.8594px 41.8594px 74.2812px; relative |  |
| ···········`span.c106` "Blog" ×2 | 56×25 | 12px/12px 400; ls 1px; c #121212; ta center; ws nowrap | bg #ffffff; pad 5px 13px 6px | inline-block | border 1px solid #121212@.1; radius 40px |
| ···········`a.c111` "7 Deck Privacy Ideas for Your Outd…" ×2 | 178×114 | 22px/28.6px 500; ls 0.6px; c #121212 |  |  |  |
| ············`time.c8` "May 14, 2026" ×2 | 75×13, 87×13 | 10px/12px 300; ls 1.3px; c #121212; tt uppercase; ws nowrap |  |  |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .sh[open] > summary svg` → `transform: rotate(180deg) !important;`
- `.q .ch2_38:hover` → `border-color: #000000@0 !important;`


#### Desktop 1440 · no results (SearchNone)

Source: `SearchNone.dc.html` `[data-sec="main"]` · board width 1440px · region 1440×384px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1440×384 |  | pad 36px 0 |  |  |
| ·`div.c61` | 1400×225 |  | pad 0 50px; mar 0 20px 50px |  |  |
| ··`h1.c62` "Search results" | 1300×73 | 56px/72.8px 700; ls 0.6px; c #121212; ta center; ws nowrap | mar 37.52px 0 |  |  |
| ······`i.c66` | 741×47 |  |  | absolute t0 r0 b0 l0; z -1 | shadow #121212@0 0px 4px 5px 0px |
| ······`input.c67` "[search] Search" | 739×45 | 16px/24px 400; ls 0.4px; c #121212 | bg #ffffff; pad 22px 98px 8px 20px; mar 1px | relative | transition box-shadow 0.1s |
| ······`label.c68` "Search" | 33×15 | 10px/15px 400; ls 0.4px; c #121212@.75; ws nowrap |  | absolute t6px r686.7px b26px l21px | transition top 0.1s, font-size 0.1s |
| ······`button.c69` ×2 | 44×44 | 13.33px/normal 400; c #121212@.75; ta center |  | flex; jc center; ai center; absolute t1px r45px b2px l652px; ovf hidden |  |
| ········`svg.c71` | 18×18 | stroke #121212@.75; fill none; sw 1px |  | ovf hidden | pointer |
| ·······`i.c72` | 1×26 |  |  | absolute t9px r0 b9px l43px | border r:1px solid #121212@.08; pointer |
| ········`svg.c74` | 18×18 | stroke none; fill #121212@.75; sw 1px |  | ovf hidden | pointer |
| ······`i.c75` | 739×45 |  |  | absolute t1px r1px b1px l1px; z 1 | border 1px solid transparent; shadow #121212@.55 0px 0px 0px 1px; transition box-shadow 0.1s |
| ··`p.c76` "No results found for “zzzzqq”. Che…" | 1300×32 | 18px/32.4px 400; ls 0.6px; c #121212@.75; ws nowrap | mar 18px 0 |  |  |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.q .ch2_38:hover` → `border-color: #000000@0 !important;`


---

## 32. `main-404`


#### Desktop 1440 (NotFound)

Source: `NotFound.dc.html` `[data-sec="main"]` · board width 1440px · region 1440×392px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c60` | 1400×252 |  | pad 0 50px; mar 70px 20px |  |  |
| ·`p.c61` "404" | 1300×32 | 18px/32.4px 400; ls 0.6px; c #121212@.75; ta center; ws nowrap | mar 18px 0 |  |  |
| ·`h1.c62` "Page not found" | 1300×73 | 56px/72.8px 700; ls 0.6px; c #121212; ta center; ws nowrap | mar 50px 0 30px |  |  |
| ·`a.c63.ch2_11` "Continue shopping" | 201×47 | 15px/18px 400; ls 1px; c #ffffff; ta center | bg #121212; pad 0 30px; mar 20px 0 0 | inline-flex; jc center; ai center; relative | transition box-shadow 0.1s |


#### Mobile 390 (MNotFound)

Source: `MNotFound.dc.html` `[data-sec="main"]` · board width 390px · region 390×324px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.c38` | 390×184 |  | pad 0 15px; mar 70px 0 |  |  |
| ·`p.c39` "404" | 360×32 | 18px/32.4px 400; ls 0.6px; c #121212@.75; ta center; ws nowrap | mar 18px 0 |  |  |
| ·`h1.c40` "Page not found" | 360×44 | 34px/44.2px 700; ls 0.6px; c #121212; ta center; ws nowrap | mar 30px 0 20px |  |  |
| ·`a.c41.ch2_11` "Continue shopping" | 201×47 | 15px/18px 400; ls 1px; c #ffffff; ta center | bg #121212; pad 0 30px; mar 10px 0 0 | inline-flex; jc center; ai center; relative | transition box-shadow 0.1s |


---

## 33. Button reference (`StyleButtons.dc.html`: normal / mouse-over / pressed per button)

Each button appears three times: normal, hover (the `.zz-hov` twin of `:hover`), pressed (inline `transform:scale(.98);filter:brightness(.88)`). This is the `button` snippet variant source.

Source: `StyleButtons.dc.html` `[data-sec="buttons"]` · board width 1440px · region 1440×1104px (computed)

| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |
|---|---|---|---|---|---|
| `div.pg` | 1440×1104 |  | bg #f7f9fa; pad 60px |  |  |
| ·`h1` "Buttons" | 1320×57 | 38px/57px 600; c #121212 | mar 0 0 6px |  |  |
| ·`p` "The live buttons. Move the mouse o…" | 1320×26 | 17px/25.5px 400; c #555555 | mar 0 0 30px |  |  |
| ·`div` | 1320×866 |  |  | grid; cols 230px 343.33px 343.33px 343.34px; gap 22px 20px |  |
| ··`b` "Normal" ×3 | 343×26 | 17px/25.5px 700; c #121212 |  |  |  |
| ··`div` "Main button" ×9 | 230×26 | 17px/25.5px 500; c #121212 |  |  |  |
| ··`div.bm` ×21 | 288×71, 160×69, 170×68 (+3) |  | pad 12px; max-w 100% | flex; ai center; ovf clip visible | radius 8px |
| ···`a.c130.ch5_57` "Build Your Deck" | 264×47 | 16px/19.2px 400; ls 1px; c #f3f3f3 | bg #194636; pad 0 30px | flex; jc center; ai center; relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···`a.c130.ch5_57` "Build Your Deck" ×2 | 264×47 | 16px/19.2px 400; ls 1px; c #ffffff | bg #000000; pad 0 30px | flex; jc center; ai center; relative | border 1px solid #194636; radius 8px; shadow #2b4f42 0px 0px 10px 0px, #000000 0px 0px 2px 0px, #2b4f42@.6 0px 0px 30px 0px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(1, 0, 0, 1, 0, -2) |
| ···`a.c130.ch5_57` "Build Your Deck" | 259×46 | 16px/19.2px 400; ls 1px; c #f3f3f3 | bg #194636; pad 0 30px | flex; jc center; ai center; relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(0.98, 0, 0, 0.98, 0, 0); filter brightness(0.88) |
| ···`a.c131.ch5_59` "Learn More" | 264×47 | 16px/19.2px 400; ls 1px; c #000000 | bg #eff9f5; pad 0 30px | flex; jc center; ai center; relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···`a.c131.ch5_59` "Learn More" | 259×46 | 16px/19.2px 400; ls 1px; c #000000 | bg #eff9f5; pad 0 30px | flex; jc center; ai center; relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(0.98, 0, 0, 0.98, 0, 0); filter brightness(0.88) |
| ··`div.bm` ×6 | 181×71, 195×77 |  | bg #202422; pad 12px; max-w 100% | flex; ai center; ovf clip visible | radius 8px |
| ···`a.c73.ch2_28` "Build Yours" | 157×47 | 18px/21.6px 500; ls 1px; c #000000 | bg #ffffff; pad 0 30px | flex; jc center; ai center; relative | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···`a.c73.ch2_28` "Build Yours" | 157×47 | 18px/21.6px 500; ls 1px; c #ffffff | bg #000000; pad 0 30px | flex; jc center; ai center; relative | radius 8px; shadow #2b4f42 0px 0px 10px 0px, #000000 0px 0px 2px 0px, #2b4f42@.6 0px 0px 30px 0px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(1, 0, 0, 1, 0, -2) |
| ···`a.c73.ch2_28` "Build Yours" | 154×46 | 18px/21.6px 500; ls 1px; c #000000 | bg #ffffff; pad 0 30px | flex; jc center; ai center; relative | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(0.98, 0, 0, 0.98, 0, 0); filter brightness(0.88) |
| ···`a.c149.ch6_36` "Shop Now →" | 136×45 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap | bg #1b4d3e; pad 10px 25px | flex; gap 5px; ai center; relative | radius 6px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···`a.c149.ch6_36` "Shop Now →" | 136×45 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap | bg #000000; pad 10px 25px | flex; gap 5px; ai center; relative | radius 6px; shadow #2b4f42 0px 0px 10px 0px, #000000 0px 0px 2px 0px, #2b4f42@.6 0px 0px 30px 0px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(1, 0, 0, 1, 0, -2) |
| ···`a.c149.ch6_36` "Shop Now →" | 133×44 | 14px/25.2px 400; ls 0.6px; c #ffffff; ws nowrap | bg #1b4d3e; pad 10px 25px | flex; gap 5px; ai center; relative | radius 6px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(0.98, 0, 0, 0.98, 0, 0); filter brightness(0.88) |
| ···`button.c230.ch9_96` "LOAD MORE" | 146×44 | 14px/normal 400; c #000000; ta center; ws nowrap | bg #eff9f5; pad 12px 32px | relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···`button.c230.ch9_96` "LOAD MORE" | 146×44 | 14px/normal 400; c #ffffff; ta center; ws nowrap | bg #000000; pad 12px 32px | relative | border 1px solid #000000; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···`button.c230.ch9_96` "LOAD MORE" | 143×43 | 14px/normal 400; c #000000; ta center; ws nowrap | bg #eff9f5; pad 12px 32px | relative | border 1px solid #194636; radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(0.98, 0, 0, 0.98, 0, 0); filter brightness(0.88) |
| ···`a.c612.ch10_2322` "See More" | 140×51 | 15px/27px 600; ls 0.6px; c #ffffff; ws nowrap | bg #1e4d3b; pad 12px 36px | relative | radius 6px; shadow #000000@.15 0px 4px 12px 0px; transition background-color 0.2s, transform 0.2s |
| ···`a.c612.ch10_2322` "See More" | 140×51 | 15px/27px 600; ls 0.6px; c #ffffff; ws nowrap | bg #143528; pad 12px 36px | relative | radius 6px; shadow #000000@.15 0px 4px 12px 0px; transition background-color 0.2s, transform 0.2s; transform matrix(1, 0, 0, 1, 0, -2) |
| ···`a.c612.ch10_2322` "See More" | 137×50 | 15px/27px 600; ls 0.6px; c #ffffff; ws nowrap | bg #1e4d3b; pad 12px 36px | relative | radius 6px; shadow #000000@.15 0px 4px 12px 0px; transition background-color 0.2s, transform 0.2s; transform matrix(0.98, 0, 0, 0.98, 0, 0); filter brightness(0.88) |
| ···`a.c648.ch12_17` "Talk to an Expert" | 171×53 | 14px/25.2px 500; ls 0.6px; c #ffffff; ws nowrap | bg #1b4d3e; pad 14px 28px | flex; jc center; ai center; relative | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ···`a.c648.ch12_17` "Talk to an Expert" | 171×53 | 14px/25.2px 500; ls 0.6px; c #ffffff; ws nowrap | bg #000000; pad 14px 28px | flex; jc center; ai center; relative | radius 8px; shadow #2b4f42 0px 0px 10px 0px, #000000 0px 0px 2px 0px, #2b4f42@.6 0px 0px 30px 0px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(1, 0, 0, 1, 0, -2) |
| ···`a.c648.ch12_17` "Talk to an Expert" | 168×52 | 14px/25.2px 500; ls 0.6px; c #ffffff; ws nowrap | bg #1b4d3e; pad 14px 28px | flex; jc center; ai center; relative | radius 8px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(0.98, 0, 0, 0.98, 0, 0); filter brightness(0.88) |
| ···`a.c138` "In-Depth Deck Comparison →" ×2 | 202×25 | 14px/25.2px 400; ls 0.6px; c #194636; td underline auto #194636; ws nowrap |  | relative |  |
| ···`a.c138` "In-Depth Deck Comparison →" | 198×25 | 14px/25.2px 400; ls 0.6px; c #194636; td underline auto #194636; ws nowrap |  | relative | transform matrix(0.98, 0, 0, 0.98, 0, 0); filter brightness(0.88) |
| ···`button.p192.ph2_729` product-form__submit | 343×66 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap | bg #194636; pad 20px 0 | flex; gap 10px; jc center; ai center; relative | radius 5px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s |
| ····`svg.p193` ×3 | 20×20 | stroke #ffffff; fill none; sw 1px |  | ovf hidden | pointer |
| ····`span.p194` "Add to cart" ×3 | 110×26, 108×26 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap |  |  | pointer |
| ···`button.p192.ph2_729` product-form__submit | 343×66 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap | bg #000000; pad 20px 0 | flex; gap 10px; jc center; ai center; relative | radius 5px; shadow #2b4f42 0px 0px 10px 0px, #000000 0px 0px 2px 0px, #2b4f42@.6 0px 0px 30px 0px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(1, 0, 0, 1, 0, -2) |
| ···`button.p192.ph2_729` product-form__submit | 337×65 | 22px/26.4px 400; c #ffffff; ta center; ws nowrap | bg #194636; pad 20px 0 | flex; gap 10px; jc center; ai center; relative | radius 5px; transition background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s; transform matrix(0.98, 0, 0, 0.98, 0, 0); filter brightness(0.88) |

Interaction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):

- `.bm .ch2_28:hover` (×6 selectors) → `background: #000000; box-shadow: #2b4f42 0px 0px 10px, #000000 0px 0px 2px, #2b4f42@.6 0px 0px 30px; transform: translateY(-2px); color: #ffffff;`
- `.bm .ch9_96:hover` → `border-color: #000000; background: #000000; color: #ffffff;`
- `.bm .ch10_2322:hover` → `background-color: #143528; color: #ffffff; transform: translateY(-2px);`


---

## Not determined / caveats

1. **Focus and keyboard states.** No in-scope board has a `:focus`, `:focus-visible` or `:active` rule, so focus rings, focus-within behaviour and keyboard-open states of the mega menu/drawers are **not specified** by the wireframe. (The only outline colours used are JS ones: `3px solid #7fb39f` for the directory search highlight — out of scope — and `2px solid #b3261e` for invalid required fields.) Needs a decision.
2. **Image intrinsic ratios and art direction.** All `/_blob/` photos render as grey placeholders, so only the CSS box (size, `object-fit`, `object-position`, radius) is known. Where a box is sized by the image itself (no CSS width/height and no inline max-width hint), the printed size is the placeholder's, not the photo's: treat logo/icon sizes from inline hints as exact (`max-width` values are printed) and photo heights in auto-height boxes (e.g. review photo cards) as unknown.
3. **Fluid behaviour between 390 and 1440.** The live capture froze many widths in px; behaviour at 750–1439px and 391–749px is not drawn. Only one breakpoint (749px) is evidenced.
4. **`margin:auto`, `fr` and percentage values** are reported resolved (px). Original authored units are not recoverable from computed style where they were captured as px in the board CSS.
5. **Empty cart page** (`CartPEmpty.dc.html`, Cart with seed `do=.k-button--tertiary`): the empty state renders outside any `[data-sec]` region and was not extracted; build from Dawn `main-cart-items` empty markup with the Cart page tokens (§30) or capture separately.
6. **Fonts other than Outfit** (`Poppins-Klaviyo-Hosted` in the newsletter embed, `affirm` badge text) fall back to Arial/sans-serif locally; their metrics are approximate.
7. **Hover on phone** is not applicable; hover rules printed in mobile tables are inherited from the same stylesheet.
8. **Marquee/carousel offsets** (`transform: matrix(...,-80.13,0)` etc.) are the frame at capture time, not CSS to copy.
9. **Product state boards `PError` / `PSold`** import `OldProduct` (an unbuilt "extra" page, library §1.2 "Not built"), so their states were not specced here; `PAdded` = ProductWood main + open drawer, identical styles (§29).
10. **Sale timer, delivery dates, review counts** are content; only their styles are given.

Reproduce: scripts in the session scratchpad (`extract-page.js`, `run.js`, `gen.js`, `assemble.js`) re-render the boards with `tools/dc-runtime.js` and regenerate this file; they are not part of the repo.
