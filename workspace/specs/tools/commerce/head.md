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
