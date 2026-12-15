# 01 – Global chrome and design system

Sources: `Header`, `HeaderM`, `HShop`, `Cart*`, `MCart0/1`, `MMenu`, `MMenu2`, `Footer`, `FooterM`, `NewsEmpty/Done`, `StyleButtons`, `StyleFade`, `StyleMenu`, `Spec*` (.dc.html), `wf.css`, `canvas.json`.
Artboards: Header 1440×132 · HeaderM 390×116 · Footer 1440×844 · FooterM 390×1851 · cart drawers 1440×900 / 390×844 · MMenu 390×844 · MMenu2 390×1000.

**Two style layers exist. Build from the right one.**
- **Captured live-site layer.** About 127 of 215 pages (`class="q pg"`), plus Header, HeaderM, Footer, FooterM, the cart and StyleButtons, use computed styles copied from the live theme. The root for that layer is `font:18px/32.4px Outfit; letter-spacing:.6px; color:rgba(18,18,18,.75); background:#f7f9fa`. **For the global chrome, this layer is the source of truth.**
- **Generic `wf.css` layer.** About 84 wireframe-only pages use `.pg` classes (`.btn`, `.card`, `.sec`, `.w`, …).
- `wf.css` also contains header, drawer and menu classes that no artboard uses: `.abar .hwr .drw .pmenu .ecard .chatb .mli`. Ignore them. Use `.hbar/.hl/.hdr.hm` only as the StyleMenu illustration.

---

## 1. Design tokens

### 1.1 Colours

Values are given as hex; the rgb() values in the source have been converted.

| Hex | Where used |
|---|---|
| **#194636** | Brand green. Header bar (normal pages), main button, Add to cart, mega/phone-menu "Shop Now", cart "Shop All" pill, `.ctg:hover`, spinner top, text links, `.dk` bands, `.tbl thead`, tags, tabs-on |
| **#EFF9F5** | Second button ("Learn More") and "LOAD MORE" background |
| #2b4f42 | 2px header border (both variants). Glow colour of the button hover shadow |
| #123327 | Hover for `.cta` "Shop All" and `.btn` (wf.css) |
| #0d261d | `.btn:active` (wf.css only) |
| #1b4d3e | Deck-card "Shop Now →" and dark-band "Talk to an Expert" background ⚠ off-palette green |
| #1e4d3b / #143528 | "See More" normal / hover ⚠ |
| #3a6958 | Cart "Secure Checkout" button ⚠ |
| #292a29 / #1e1e1e | Home-page header bar / home announcement bar ⚠ near-black |
| #000000 | Footer background, button-hover background, black text |
| #121212, #1a1a1a, #1b201e, #222, #333, #555, #6f6f6f, #737373, #808080, #a0a0a0, #59635f | Text greys. The footer uses #a0a0a0 (sub-text and link hover) and #737373 (legal). The cart uses #6f6f6f (empty text) |
| #f7f9fa | Page background (live layer), cart drawer background |
| #f8fafc | `.pg` background (wf.css) |
| #ecebeb | Announcement bar (normal pages, desktop + phone) |
| #f3f4f2, #ebebeb, #e8e8e8, #f4f4f4, #f5f5f5 | Soft-grey fills. #f4f4f4 is the mega-menu image background; #f5f5f5 is the phone-menu contact buttons |
| #e0e0e0, #eeeeee, #e4e6e6, #dcdfde, #e4e4e0, #262626, #2b2b2b | Dividers. #2b2b2b is the newsletter pill, #262626 the footer rules |
| #f5f3ee / #f2eee9 / #eeeae4 / #f7f5f3 / #f0ece8 / #d2c4bc / #4a3e3d / #c4a484 | Cart drawer beige/brown family: promo box, total box, empty-state cards, qty border, options text, truck icon stroke ⚠ warm tones outside the palette |
| #1c1d1a | Cart top strip ⚠ |
| #52c41a | "Online" dot on the phone icon (announcement bar) ⚠ |
| #b5cc18, #f3f6d8→#f8faf0 | "Chat with us" pill (icon circle, gradient) ⚠ |
| #b3923b | Footer legal links (Privacy, Terms, Accessibility, Affirm) ⚠ gold |
| #b3261e, #fdecea, #9c231b, #fdf1f0 | Errors. #b3261e is the remove-icon hover |
| #9fe0c0 / #ffb4ac | Newsletter success / error message text ⚠ |
| #17603f / #eef6f2 | wf.css `.ok` success box |
| #7fb39f | Focus ring (wf.css) |
| rgba(18,18,18,.5) | Cart overlay |
| rgba(255,255,255,.75) | Header link base colour (hover → #fff) |

### 1.2 Fonts
- **Outfit** for everything. The wireframe loads weights 300/400/500/600/700/800.
- Weights in use: 300 (footer links, newsletter input), 400, 500, 600, 700 (home H1, "@decks").
- Fallbacks seen: `'Century Gothic', system-ui` in wf.css, and `Outfit, Helvetica, Arial` on the Klaviyo input and button (see §7).

### 1.3 Type scale

From wf.css (generic layer). The phone values apply at `@container (max-width:749px)`.

| Style | Desktop | Phone |
|---|---|---|
| h1 | 52px / 1.15 / 600, text-wrap: balance. The home hero h1 is 700 | 34px |
| h2 | 38px / 1.2 / 600 | 27px |
| h3 | 23px / 1.3 / 500 | 20px |
| h4 | 17px / 1.35 / 600 | — |

- Body: 16px / 1.5 / 400, letter-spacing .01em, colour #1b201e.
- Other sizes: `.lg` 18px, `.sm` 14px, `.xs` 12.5px / 1.4, eyebrow `.eb` 13px / 600 / letter-spacing .06em / #59635f.
- Live layer base: 18px / 32.4px, letter-spacing .6px.

### 1.4 Layout
- **Containers:** `.w` max 1360px with padding 0 30px. `.n` max 900px. Phone padding is 0 16px.
- **Header frame:** max 1440px, side margin 30px; the bar is 1380px wide.
- **Footer:** inner 1200px (margin 0 120px, padding 0 20px), giving 1160px of content.
- **Section padding:** `.sec` 46px 0 (phone 40px 0).
- **Stacks:** `.st` 16px, `.st8` 8px, `.st32` 32px.
- **Grids:** `.g2`–`.g6` use a 20px gap and collapse to one column on phone. `.m2`/`.m3` keep 2/3 columns with a 10px gap.

### 1.5 Radii
- 6px: wf.css `.btn`, phone-menu cards and buttons.
- 8px: header bars, announcement bar, live buttons, cart promo box, `.tab` (rounded 24).
- 10px: cards, cart thumbnails.
- 12px: mega-menu card.
- 16px: empty-cart deck cards.
- Pills (50px / 99px): newsletter, Shop All, qty, chat.

### 1.6 Shadows
- **Mega menu:** `rgba(0,0,0,.15) 0 20px 40px -10px, rgba(0,0,0,.04) 0 10px 20px -5px`.
- **Button hover glow:** `#2b4f42 0 0 10px, #000 0 0 2px, rgba(43,79,66,.6) 0 0 30px`.
- **See More:** `rgba(0,0,0,.15) 0 4px 12px`.
- **Chat pill:** `0 2px 10px rgba(0,0,0,.2)`.
- **Card hover (wf.css):** `0 2px 10px rgba(25,70,54,.12)`.

### 1.7 Buttons (StyleButtons, the live layer)

**Pressed state for every button:** `transform:scale(.98); filter:brightness(.88)`.

**Transition** (unless stated otherwise): `.3s ease` on background-color, color, box-shadow and transform.

| Button (sample copy) | Normal | Mouse over |
|---|---|---|
| Main – "Build Your Deck" | bg #194636, 1px #194636 border, radius 8, padding 0 30px, min-h 47, 16px/19.2, ls 1px, colour #f3f3f3 | bg #000, glow shadow, translateY(-2px), colour #fff |
| Second – "Learn More" | bg #EFF9F5, 1px #194636 border, colour #000, same metrics | same black glow |
| On hero photo – "Build Yours" | bg #fff, #000 text, 500 weight, lh 21.6, ls 1px, radius 8, padding 0 30, min-h 47 (18px inherited) | black glow |
| Deck cards – "Shop Now →" | bg #1b4d3e, radius 6, padding 10px 25px, 14px/25.2, gap 5, margin-bottom 25 | black glow |
| Load more – "LOAD MORE" | bg #EFF9F5, 1px #194636, radius 8, padding 12px 32px, 14px, #000 | bg/border #000, text #fff |
| See more – "See More" | bg #1e4d3b, radius 6, padding 12px 36px, 15px/27 600, shadow 0 4px 12px rgba(0,0,0,.15); transition .2s (bg, transform) | bg #143528, translateY(-2px) |
| Dark band – "Talk to an Expert" | bg #1b4d3e, radius 8, padding 14px 28px, 14px/25.2 500, nowrap | black glow |
| Text link – "In-Depth Deck Comparison →" | #194636, 14px/25.2, underline, offset 4px | no change |
| Add to cart – "Add to cart" | bg #194636, radius 5, padding 20px 0, width 470, 22px/26.4, 20px icon, gap 10 | black glow |

**wf.css `.btn` (generic pages only):**
- Normal: min-h 48, padding 10px 28px, 1.5px border, radius 6, weight 500.
- Hover: #123327 and translateY(-2px).
- `.glow` hover: the black glow above.
- Active: #0d261d.
- `.o` outline: hover fills green.
- `.l` light: hover #e3efe9, active #cfe0d8.
- `.off` disabled: #d5dad8.
- Focus ring: 3px #7fb39f, offset 2px. Transition .2s.

### 1.8 Transitions and motion
- **Header links:** underline `i` element, 1px white at the bottom, `scaleX(0→1)`, .3s. In wf.css (`.hl::after`) it is 1.5px with origin left. Chevron rotates 180°, .3s.
- **Mega menu:** opacity/visibility/translateY(-8px→0), .25s. The wf.css version is .35s cubic-bezier(.16,1,.3,1).
- **Cart drawer:** slides in from the right, `translateX(100%)→0`, .35s cubic-bezier(.16,1,.3,1). The overlay fades in over .3s.
- **Phone menu:** `translateX(-100%)→0`, .3s.
- **Header bar background:** .4s. Announcement hide: transform .25s, opacity .2s.
- **Footer:** link colour .2s; social icons opacity .2s (→ .8).
- **Remove-item hover:** colour #b3261e.
- **Cards:** empty-cart card translateY(-1px). Chat pill hover translateY(-2px).
- **Spinner:** 16px circle, 2px #d2c4bc border with #194636 top, rotating linearly over .8s.

### 1.9 Fade-in-and-rise (StyleFade + header script)
- **Keyframes:** `from {opacity:.01; transform:translateY(20px)} to {opacity:1; transform:none}`.
- **Timing:** 600ms, `cubic-bezier(0,0,.3,1)`.
- **Which elements:** every top-level section (`[data-sec]`) whose top is below the viewport at load.
- **Trigger:** an IntersectionObserver with `rootMargin:0px 0px -50px 0px`. It starts on the first scroll and plays once per section.
- **Reduced motion:** skipped when `prefers-reduced-motion: reduce`.
- **Demo copy:** "Each section starts 20 px lower and clear. When it comes into view it fades in and rises in 0.6 seconds. It plays once." The 350ms stagger and the "Play again" button exist only in the demo.

### 1.10 Breakpoints
- **Main breakpoint:** a single container query, `@container (max-width:749px)` on `.pg` (`container-type:inline-size`). Theme equivalent: `@media (max-width:749px)`, which matches Dawn's 750px.
- **Phone rules:** h1 34, h2 27, h3 20; `.w` padding 16; `.sec` 40; grids collapse; `.only-d` hidden and `.only-m` shown.
- **Artboard widths:** 1440 and 390. Header and drawer widths are fixed pixel values from the live capture.

---

## 2. Announcement bar and header

**Structure (desktop):** a sticky wrapper (`position:sticky; top:0; z-index:60; height:0`), followed by a spacer of **119px** (phone **116px**). The stack is announcement 61.39px (10px margin, a 41.39px bar, 10px margin) plus a 58px header bar.

### 2.1 Announcement bar, desktop
- **Bar:** bg #ecebeb, radius 8, padding 0 20px, min-h 41.39, margin 10px 30px. Flex, space-between. Text 14px/25.2 #000.
- **Left:** a stars image (100×17.5) and the text **"4.8/5 Stars 1,865 Reviews"**. The count `1,865` sits in its own span (`k-dynamic-review-count-global`). The whole item links to Reviews.
- **Middle:** **"Winter Sale is Live - $500 OFF + Free Shipping"**. It has no link.
- **Right** (gap 40):
  - Chat button: 22px chat-bubble SVG plus **"Message Us"**. It opens the chat.
  - Phone icon image (22px) with a green online dot (11px, #52c41a, 2px white border), plus **"+1 (786) 358-2872"**. Links to `tel:+17863582872`.
- **Home variant (`home=1`):** bar bg #1e1e1e and the text turns white.

### 2.2 Header bar, desktop
- **Bar:** bg **#194636**, 2px border #2b4f42, radius 8, padding 5px 20px, height 58, 1380px wide. Flex, space-between, column-gap 20.
- **Left nav** (`aria-label="Primary"`), right-aligned, gap 30. Each item has padding 12px and text 14px/18.2 #fff.
  - **"Shop"** with a 10×6 chevron (gap 6). Links to Shop all deck kits; on hover it opens the mega menu.
  - **"Why A-DIY"**.
- **Centre logo:** `alt="A-DIY logo"`, 90px wide with max-height 22px, inside a link with 7.5px padding. Links to home.
- **Right nav** (`aria-label="Secondary"`): **"Reviews"** and **"Design Consultation"**.
- **Cart:** a 15×15 cart icon (alt "cart"), the word **"Cart"** (18px/32.4), and a count bubble **"(n)"** (13px). The bubble is empty when the cart is empty (shown as "(1)" in the static render). A click opens the drawer and does not navigate; the fallback href is the cart page.
- **Link hover:** colour stays #fff (from rgba .75). The underline grows (StyleMenu: "A line grows under the word, the arrow turns and the panel drops down. A click goes to Shop all deck kits.").
- **Home variant:** bar bg #292a29, keeping the 2px #2b4f42 edge (StyleMenu: "Dark bar with a thin green edge, over the photo."). The home hero uses `margin-top:-150px` so the photo runs under the header. After a scroll of more than 60px the bar turns #194636 (.4s).
- **StyleMenu copy:** "Menu styles" · "Normal" / "Green bar with rounded corners on every page." · "Mouse over Shop" / (copy above) · "On the home page" / "Dark bar with a thin green edge, over the photo."

### 2.3 Sticky behaviour
- The header stays at the top of the screen.
- **Past 60px of scroll:**
  - The announcement section fades out (opacity 0, hidden, .2s).
  - The whole block moves up by `20 − announcementHeight` px, about 41px, over .25s. The green bar then sits 20px from the top.
  - The home bar turns green.
- Scrolling back to 60px or less restores everything. Scrolling down also closes the mega menu.
- Spec: "Header on scroll – Stays at the top of the screen. On the home page it is see-through over the photo at first."

### 2.4 Shop mega menu (desktop, HShop)
- **Panel:** absolute, top 58px, z-index above the page. Popup margin 10px 130px, so it is 1180px wide.
- **Card:** white, padding 30px, 1px border rgba(0,0,0,.06), radius 12, the mega-menu shadow (§1.6). It holds two rows with a 20px gap.
- **Each row:** flex, space-between, gap 30, min-h 120.
  - **Left:** padding-right 20, a 1px #e0e0e0 right border, gap 16. Image 150×120, radius 6, bg #f4f4f4, cover.
  - **Info column (gap 3):**
    - Title: 16px / 400 / lh 20.8 / #000 / capitalize.
    - Description: 13px / lh 20 / #121212, margin-bottom 8.
    - Button: padding 5px 16px, radius 4, #194636, white, 13px/23.4.
  - **Right:** a 4-column grid, gap 12. Each spec item has a 60×60 icon (scale-down), gap 6, and a label in 12px / 600 / lh 15.6 / #222, centred and capitalized.
- **Row 1:** image alt "A-DIY Composite Deck Kit".
  - Title "Composite Deck Kit"; description "A clean, modern finish with lasting durability and minimal maintenance."; button "Shop Now →" (links to the composite product).
  - Specs: "25-Year Warranty", "Sustainability", "Stain and Fade Resistance", "Barefoot Friendly".
- **Row 2:** image alt "Pressure Treated (Kiln Dried) Wood Deck Kit".
  - Title "Wood Deck Kit"; description "Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried."; button "Shop Now →" (links to the wood product).
  - Specs: "Built To Resist The Elements", "Naturally Beautiful", "Engineered for Strength", "5-Year Structural Warranty".
- **Behaviour:**
  - Opens on mouseenter of Shop or the panel; closes 160ms after mouseleave. The spec says 0.15s.
  - The chevron rotates 180°.
  - "A deck with no photo set shows a grey placeholder."
- Note: the panel has no "Shop all" link.

### 2.5 Phone header (HeaderM)
- **Announcement bar:** bg #ecebeb, margin 10px, radius 8, padding 0 20, min-h 37.8.
  - Left: stars image (60×10.5) and **"4.8/5 Stars 1,865 Reviews"** (13px/23.4 #000).
  - Right: a chat icon (20px button; 44px hit area via -12px margin) and a phone icon (20px) with the green dot.
  - Spec: "On a phone the sale text and labels are hidden; the icons stay."
- **Header bar:** margin 0 10px, 370×58, bg #194636, 2px #2b4f42, radius 8, padding 5px 20px.
  - Left: hamburger, an 18×16 white SVG that swaps to an X (18×17) when open; 44px hit area.
  - Centre: logo (90px).
  - Right: cart icon, "Cart", "(n)", with the label at 12px.
- **No home variant on phone:** HeaderM has no dark variant, so `home=1` renders the green bar.
- **Chat pill:** "Chat with us", `position:fixed`, bottom 20px, right `max(16px, calc(50vw − 179px))`, 48px high, padding 0 20px, radius 30. Gradient #f3f6d8→#f8faf0, text 600 14.5px #1b1b1b. A 26px #b5cc18 circle holds three white dots. Hover translateY(-2px). On phone artboards it shows only on the last crop, which is an artboard artefact. Spec: "Floats at the right edge of every page and opens the chat window. 'Talk to an Expert' and similar buttons open the same chat."

---

## 3. Cart drawer

**Shared copy and markup**, identical on desktop and phone. Width: desktop `wide` max 500px with height min(900px,100vh); phone `narrow` max 360px with height min(844px,100vh); min-height 560.

- **Overlay:** rgba(18,18,18,.5). A click closes the drawer.
- **Drawer:** `role="dialog" aria-label="Cart"`, bg #f7f9fa.
- **Top strip:** bg #1c1d1a, white, 12px (phone 11px, nowrap, sticky), uppercase, 500, min-h 42. Copy: **"Question? Our Deck Specialists"** followed by the underlined link **"Are Just a Call Away"** (`tel:+17863582872`).
- **Title bar:** white, 60px high, 1px bottom border #e4e6e6. `<h2>` **"YOUR CART (n)"** in 18px / 400 / ls .5 #000; n counts all units. A 44px X button (`aria-label="Close cart"`) scales to 1.1 on hover.

### 3.1 Empty (CartEmpty, MCart0)
- `<h2>` **"Your Cart is Empty"**: 26px / 600 / lh 1.4 / ls −.3 / #121212.
- `<p>` **"Looks like your cart is empty! Feel free to browse our selection and add some items you love."**: 17.5px / 27px / #6f6f6f.
- **Two cards** (bg #f7f5f3, radius 16, min-h 72, 17px 600, 52×52 image with radius 10; hover #f0ece8 and −1px):
  - **"Pressure Treated Deck"** (links to the wood product).
  - **"Composite Deck"** (links to the composite product).
- **Pill button "Shop All"** (links to Deck Kits): 54px high, radius 50, #194636, 18px, margin 15px 35px 48px (phone 15px 15px 30px). Hover #123327.
- Canvas note: "Two decks and Shop All. This is what a new visitor sees."

### 3.2 With items
- **Line item:**
  - Image 90×70, radius 10. Linked title `<h3>` at 16px / 600.
  - Remove button: bin icon, 26px, `aria-label="Remove"`, hover #b3261e.
  - Options in 12px uppercase #4a3e3d, separated by " / ". For example `12 X 12 / AMAZON GRAY`, plus `/ Delivery {month}` for a reserve.
  - Qty pill 90×26 with a 1px #d2c4bc border: "−", n, "+" (`aria-label` "Decrease quantity" / "Increase quantity").
  - Line price 17px #1a1a1a, letter-spacing 1px, for example **"$5,700.00"**.
- **Product names:**
  - **"A-DIY Composite Deck Kit"**
  - **"Pressure Treated (Kiln Dried) Wood Deck Kit"**
  - **"$250 / Pressure Treated (Kiln Dried) Wood Deck Kit"** (reserve)
- **Promo box** (bg #f5f3ee, 1px #f2eee9, radius 8, min-h 86, 13.4px #4a3e3d; 36×33 truck icon with #c4a484 stroke):
  - First line: **"$500 OFF** with code **WINTER"** with **" + Free Shipping"** appended only when the total is **≥ $4,000**.
  - Then `<small>` (11px): **"Get it delivered by December 24–28"** and **"Deliver in 10–14 business days"**.
  - Spec: "10 to 14 business days from today, skipping weekends". The date must be computed; "December 24–28" is the render value.
- **Reserve in the cart:** the promo box is hidden and replaced by a box with bold **"Get it delivered by {month}"** and **"Estimated Pre-order Delivery"**.
- **Total box** (margin 15, padding 30px 15px 24px, bg #f5f3ee, 1px #eeeae4):
  - Optional discount row **"WINTER" / "-$500.00"** (14px), shown when the code is applied.
  - **"Total"** / **"$X"**: 22px / 500.
  - **"Secure Checkout"** button: lock icon, 47px high, radius 8, bg #3a6958 with hover #194636, 18px, ls 2px (phone 16px, 1px), uppercase. It goes to Shopify checkout and is disabled when the cart is empty.
  - **"Build Now, Pay Later"** followed by the Affirm logo (50×23, white, radius 3), in 14px uppercase #4a3e3d.

### 3.3 States (canvas notes in quotes)

| Artboard | Seed | What shows |
|---|---|---|
| CartOne / MCart1 | composite 12 x 12 / Amazon Gray, $5,700 ×1 | "(1)", total $5,700.00, + Free Shipping. "+ and − change the number. The bin removes the deck. At 0 the empty cart shows." |
| CartTwo | + wood 16 x 20, $7,600 | "YOUR CART (2)", total $13,300.00. "The number in the title and beside Cart counts all decks." |
| CartSmall | wood 8 x 12, $3,799 | No "+ Free Shipping". "“+ Free Shipping” is left out when the total is under $4,000." |
| CartBusy | busy=1 | A spinner replaces each line price. "A small spinner shows in place of the price while the number is saved." |
| CartErr | err=1 | Red box (bg #fdecea, text #9c231b, radius 8, 14px) above the items: **"There was an error while updating your cart. Please try again."** "The old number is kept." |
| (spec) | over the limit | **"You can only add [number] of this item to your cart."** |

- **Close:** the X, a click on the overlay, or Esc. Remove has no confirm step; removing the last line shows the empty state.
- **Add-to-cart:** fires an event; the drawer opens and the page scrolls to the top.
- The wf.css `.drw/.ecard/.ci2/.promo/.qty` drawer styles are an older version. Do not use them.

---

## 4. Phone menu (MMenu, MMenu2)
- **Drawer:** opens below the header (top 58px), 390×626, scrolls internally, slides in from the left over .3s. White inner card with margin 0 10px 10px, radius 10 and padding-bottom 50.
- **List:** padding 10px 15px. Each item has a 1px #eee bottom border, padding 10px 0, min-h 48.8, and 18px text in #000 or #1a1a1a.
  1. **"Shop"** (`<details>` with a 12×8 chevron). MMenu2 shows it open.
  2. **"Why A-DIY"**
  3. **"Reviews"**
  4. **"Design Consultation"**
  5. **"Track Your Order"**
- **Shop expanded:** two cards in a column with a 20px gap.
  - Image 340×200, radius 6.
  - Title `<h3>` 16px / 600 #000, margin-bottom 6.
  - Description 12px / 16.8 #555.
  - Specs: 2-column grid (166px each, gap 8). Each has a 20px icon and a label in 10px / 600 / lh 18 / #333.
  - Full-width **"Shop Now"** (no arrow): padding 10px, radius 6, #194636, 13px.
  - **Card 1:** title **"Composite Deck"**; same description and specs as desktop.
  - **Card 2:** title **"Wood Deck"**; same description and specs as desktop.
- **Footer row** (padding 20px 15px 30px): two equal buttons (bg #f5f5f5, radius 6, padding 10, 12px / 500, 14px stroke icons):
  - **"+1 786 358 2872"** (tel).
  - **"Message Us"** (chat).
- Hamburger swaps to an X while open. Spec: "Phone: opens a second menu level."

---

## 5. Footer

### 5.1 Desktop (Footer)
Bg **#000**, text white, padding 36px 0.

- **Centred top block** (margin-bottom 40):
  - Logo `alt="A-DIY"`, 166×41, margin-bottom 15.
  - `<h3>` **"Subscribe for store updates and discounts."**: 28px / 500 / lh 36.4.
  - `<p>` **"Be the first to know of our exclusive store updates, special offers, and discounts."**: #a0a0a0, 18px / 25.2, margin-bottom 24.
  - **Klaviyo form:** pill 480×50, bg #2b2b2b, radius 50, padding 5px 4px 5px 20px.
    - Email input: placeholder **"Enter Email Address"**, 14px / 300, transparent.
    - Button **"Subscribe"**: white, #000 text, radius 50, padding 10px 30px, 14px / 500.
  - **Social row** (margin-top 25, gap 16): handle **"@decks"** (16px / 700), then four 34px circles with 24px icons (gap 12, hover opacity .8):
    - Facebook: `https://www.facebook.com/ADIY.outdoors`
    - Instagram: `https://www.instagram.com/decks/`
    - TikTok: `https://www.tiktok.com/@decks`
    - YouTube: `https://www.youtube.com/@decks`
    - Each has `aria-label="<Name> (opens in a new window)"`.
- **Rule:** 1px rgba(255,255,255,.2), margin 30px 0 40px.
- **4-column grid** (267.5px each, gap 30):
  - **Headings `<h4>`:** 20px / 400 / lh 26, margin 26.6px 0 16px.
  - **Links:** 13px / 300 / lh 23.4, list item margin-bottom 10. Hover colour #a0a0a0 (.2s).

| Shop | Explore | Support | Need Help? We’re here for you! |
|---|---|---|---|
| Pressure Treated Deck Kit · Composite Deck Kit · Deck Kits by Size · Deck Kits by Material · Deck Builders Near Me | Why A-DIY · Free Design Consultation · FAQs · Reviews · Contact Us · Partner Program | Shipping Policy · Return Policy · Warranty · Track Your Order | "Send us an email at **support@a-diy.com**, give us a call **1(786) 358-2872**." / "53 Knightsbridge Rd Suite 204<br>Piscataway, NJ 08854" (13px / 300 / 20.8) |

- **Bottom bar:** margin-top 40, padding-top 25, 1px #262626 top border; flex, space-between, wrap, gap 20.
  - **Legal text** (11px / 17.6 #737373): **"A-DIY is a registered trademark of Laccoo Outdoors, LLC. ©2026, Laccoo Outdoors, LLC All rights reserved."**
  - **Inline links** (#b3923b, gap 12, margin-top 8, underline on hover): **"Privacy Policy"** · **"Terms of Services"** · **"Accessibility Statement"** · **"Affirm Financing"** (links to `https://www.affirm.com/disclosures`).
  - **Payment icons** (38×24 each, padding 5): Amazon, American Express, Apple Pay, Diners Club, Discover, Google Pay, Mastercard, Shop Pay, Visa. Use Shopify `enabled_payment_types`.

### 5.2 Phone (FooterM)
Same copy and order.

- Padding 27px 0, sides 20px, content 350px wide.
- h3 22px / 28.6. p 18px / 25.2.
- Form 350×44, padding 2px 4px 2px 20px; button padding 9px 20px.
- Social icons 44px.
- Grid is one centred column, row-gap 30. Headings 18px / 23.4 with margin-top 23.94. Links are inline-flex with min-h 44 (tap targets).
- Bottom block is centred: legal text, links (min-h 44, centred), then payment icons centred with padding-top 10.
- Not accordions: every column is shown open.

### 5.3 Newsletter states (NewsEmpty / NewsDone)
A message appears centred under the form (15px Outfit, padding 8px).

| State | Message | Colour |
|---|---|---|
| Empty + Subscribe | **"This field is required"** | #ffb4ac |
| Invalid | **"Please enter a valid email address."** | #ffb4ac |
| Valid (`name@example.com`) | **"Thanks for subscribing!"**; the field clears | #9fe0c0 |

- Canvas notes: "Subscribe pressed with no email." / "After a correct email."
- Spec (Forms): "A Klaviyo form in the footer of every page. Empty or wrong email is marked by Klaviyo."

---

## 6. Interactions and written specs

**SpecHeader** (all rows):
- **Top bar:** stars open Reviews; Message Us opens the chat; the phone number starts a call; the sale text has no link. On a phone the sale text and labels are hidden.
- **Shop:** the desktop panel opens on hover and closes 0.15s after the mouse leaves; on a phone it is a second menu level. A deck with no photo shows a grey placeholder.
- **Logo:** goes home.
- **Header on scroll:** sticky; see-through over the photo at first on the home page.
- **Cart button:** opens the drawer from the right and dims the page without leaving it. No number shows when the cart is empty; the empty drawer offers both decks and Shop All.
- **+ and −:** save the new amount and recalculate, with a spinner on that line. Error copy is in §3.
- **Remove:** immediate, no confirm; the last line removed shows the empty cart.
- **$500 OFF strip:** a WINTER reminder; "+ Free Shipping" from $4,000; hidden when the cart holds a $250 reserve.
- **Delivery line:** 10–14 business days, skipping weekends; for a reserve, the month the customer picked.
- **Secure Checkout:** goes to Shopify checkout; disabled when the cart is empty.
- **Close:** X, overlay or Esc.

**SpecProduct:**
- **Photos:** arrows and thumbnails; swipe on a phone.
- **Copy code:** copies WINTER and shows "Copied!" with a tick for 1.8s. The line is hidden for sizes with no discount.
- **Show more (payments):** opens Affirm, Klarna and Shop Pay, and the label changes to Hide. Closed on load.
- **Step 1 Material:** switches between the wood and composite pages (photos, price, sizes, URL).
- **Step 2 Size:** updates price, sale price, monthly amount and URL. No stock means "Sold out".
- **Standard / Compact Series:** headings toggle. Standard starts open and Compact closed. Composite has no Compact group.
- **Step 3 Color:** composite only, "Amazon Gray or Forest Wood" ⚠. Not shown for wood.
- **Add to cart:** spinner, then the drawer opens. On failure, Shopify's reason shows under the button and the drawer stays closed.
- **Reserve:** pick one month, up to 12 ahead. With no month: red border, **"Please select an estimated delivery month."**, and the page scrolls to it.
- **Split payments:** Pay in full, 4, 6 or 8, with 4 preselected. The step is hidden if no plan applies.
- **Sale timer:** counts down to 20 December 2026, 11:59 pm Eastern and stops at zero.
- **Sticky bar:** appears when the main button is off screen and mirrors its price and state. On a phone it waits for a small scroll.

**SpecShop:**
- **Tabs (By size):** filter cards and update the count. Empty: **"No deck kits to show yet."**
- **Sort:** Featured (default), size small→large, size large→small, price low→high, price high→low.
- **Size card:** opens that size's page. Save $500 and the old price are hidden when there is no discount.
- **Payment options (size page):** five choices: Affirm, Klarna, Shop Pay, A-DIY plan, A-DIY Reserve. Closed on load.
- **Other sizes:** each tile opens the product with that size chosen; the current page's tile reads **"This page"**.
- **Search:** Enter or the icon searches; X clears. No results: **"No results found for “[word]”. Check the spelling or use a different word or phrase."**
- **Search filters:** Availability plus a removable chip; options with 0 results are greyed out.
- **404:** "Continue shopping" goes to Shop all deck kits.

**SpecForms:**
- **Contact form:** success **"Thanks for contacting us. We’ll get back to you as soon as possible."** Only email is required; on error **"Please adjust the following:"** and the email box is marked.
- **Consultation form:** Klaviyo; submitting goes to the thank-you page.
- **Newsletter:** Klaviyo.
- **Partner apply / login:** opens the partner portal (Shopify sign-in).

**SpecHub (order tracking):**
- **Search button:** locks and reads **"Searching..."**.
- **Errors:** **"Order not found. Please check your order number."** / **"Failed to fetch order details. Please try again."** A missing detail reads **"N/A"**.
- **Resource cards:** download the installation guide or **footing plan** ⚠; open the video or 3D app in a new tab. A card is hidden when its link is missing; the whole block is hidden when none exist.
- **View Live Progress:** swaps to the progress view.
- **Step 1:** Day 1 22%, Day 2 45%, Day 3 on 62% (working days).
- **Step 2:** 71%, 85%, 95%, then 100%. "On the way" lights up from 95%.
- **Fulfilled orders:** go to efwtrack.com.
- **Back to Search:** returns to an empty search box.

**SpecMedia:**
- **Videos:** play/pause, sound on/off, progress bar, arrows move the row; poster image until loaded.
- **Gallery:** lightbox with arrows. Load more adds a group and hides when all are shown; Show less removes a group and hides when only the first two groups are left.
- **Reviews:** "Read More" expands in place; "See More" goes to the Reviews page. Short reviews have no Read More.
- **FAQ tabs:** one answer open at a time; all start closed.
- **Financing FAQ:** +/− icons; the first answer starts open.
- **Directory search:** filters states and cities. No match: **"No state or city matches that search. Try a state name, or clear the filter."**
- **State tiles:** with cities, a panel of 10 city cards; without, the state guide. Alaska and Hawaii read **"Kit delivery not available"** and cannot be clicked.
- **Directory FAQ search:** no match: **"No questions match that search. Try another word, or chat with a deck specialist."**
- **Load more cities:** reveals the rest, then the button disappears.
- **Chat button:** floats on every page.

---

## 7. Content-rule checks (flags; copy left as-is)

| # | Issue | Exact text / file |
|---|---|---|
| 1 | "pre-cut" | **Not found** in any file of this group. |
| 2 | Composite colour not "Amazon Grey" | "Amazon **Gray**" (US spelling): cart option text from the seeds `12 x 12 / Amazon Gray` in CartOne, CartTwo, CartBusy, CartErr and MCart1; the Header/HeaderM image maps; SpecProduct "Amazon Gray or Forest Wood". |
| 3 | Second composite colour | **"Forest Wood"**: SpecProduct ("Step 3: Color – Composite only. Amazon Gray or Forest Wood.") and the Header/HeaderM image map keys. **This conflicts with the Amazon Grey-only rule. Needs your decision before building the colour step and the cart option text.** |
| 4 | Footings not called Tuff Blocks | SpecHub: "Download the installation guide or **footing plan**". |
| 5 | Off-palette colours | #1b4d3e and #1e4d3b / #143528 (buttons), #3a6958 (checkout), #292a29 / #1e1e1e (home header), #000 (footer, button hover), #b3923b (gold legal links), #52c41a (online dot), #b5cc18 and #f3f6d8→#f8faf0 (chat pill), #9fe0c0 / #ffb4ac (newsletter messages), the cart beige/brown family #f5f3ee #f2eee9 #eeeae4 #f7f5f3 #f0ece8 #d2c4bc #4a3e3d #c4a484, #1c1d1a (cart strip), error reds #b3261e #9c231b #fdecea. Decide whether to keep them as captured (1:1) or map them to #194636 / greys / #EFF9F5. |
| 6 | Fonts other than Outfit | Footer and FooterM Klaviyo input and button: `font-family: Outfit, Helvetica, Arial, sans-serif` (Outfit comes first, so it renders as Outfit). wf.css fallback `'Century Gothic', system-ui`. No Poppins found in this group. The Affirm logo is an image. |
| 7 | Typos / inconsistencies | "Terms of **Services**" (Footer/FooterM). "©2026, Laccoo Outdoors, LLC All rights reserved." has no period after "LLC". Phone number written three ways: "+1 (786) 358-2872" (top bar), "1(786) 358-2872" (footer), "+1 786 358 2872" (phone menu). Product names differ: "Composite Deck Kit" / "Wood Deck Kit" (mega), "Composite Deck" / "Wood Deck" (phone menu), "Pressure Treated Deck" / "Composite Deck" (empty cart), "Pressure Treated Deck Kit" (footer). "Design Consultation" (header) vs "Free Design Consultation" (footer). Title case "Built To Resist The Elements" vs "Engineered for Strength". "Winter Sale is Live - $500 OFF" uses a hyphen. |
| 8 | Facts that need real data (do not invent) | "4.8/5 Stars", "1,865" reviews (should come from the review app or a setting); "December 24–28" (compute it); cart prices $5,700 (composite 12×12), $7,600 (wood 16×20), $3,799 (wood 8×12), $4,899 (wood 12×12, other seed). **Not verified:** a-diy.com is blocked by this session's network. WINTER / $500 / sale end 20 Dec 2026 must be settings. |
| 9 | SEO / heading levels | Mega-menu and phone-menu titles are `<h3>`, the footer uses `<h3>`/`<h4>`, the cart uses `<h2>`/`<h3>`. None is an H1, but they will break heading order on pages. Render them as `<p>`/`<span>` with heading styles. |

---

## 8. Suggested Shopify mapping

### 8.1 `sections/header-group.json`
1. **`announcement-bar.liquid`**
   - Settings: show/hide, colour scheme (normal #ecebeb / home dark), stars image (image_picker), rating text, review count (text or app metafield), review link, sale text (richtext, no link), chat label "Message Us", chat link/trigger, phone icon (image_picker), online-dot toggle, phone display text, tel link, hide text on phone (toggle).
   - Or use blocks `rating`, `message`, `chat`, `phone` so the order is editable.
2. **`header.liquid`** (replaces Dawn's header)
   - Settings: logo image plus width (90), left menu (link_list, e.g. `main-menu-left`), right menu (link_list), cart label "Cart", cart icon (image_picker), sticky toggle, hide-announcement-on-scroll threshold (60), home transparent/dark style toggle with colour settings, home bar colour, scrolled bar colour.
   - **Blocks `mega_card`** (max 2): image, title, mobile title (for "Composite Deck" vs "…Kit"), description, button label (desktop "Shop Now →" / mobile "Shop Now"), button link, plus 4 `spec` icon+label pairs (image_picker + text ×4). The alternative is a metaobject `menu_card` referenced from the section. Attach them to the menu item handle `shop`.
   - Mobile drawer: extra links via a `mobile_menu` link_list (adds "Track Your Order"); phone button label and tel; chat button label.
3. **`cart-drawer.liquid`** (Dawn `cart-drawer` snippet, restyled)
   - Settings: top strip text and link label/URL; empty heading, text and two deck cards (image, label, link) and button label/link; promo strip toggle, code text, discount label, free-shipping threshold (number, default 4000) and "+ Free Shipping" text; delivery min/max business days (10/14) and labels "Get it delivered by", "Deliver in 10–14 business days", "Estimated Pre-order Delivery"; reserve product handle/tag to hide the promo; checkout label; Affirm line text and logo image.
   - Error strings come from locales: `cart_error`, `quantity_limit` → "You can only add [number] of this item to your cart."

### 8.2 `sections/footer-group.json`
1. **`footer.liquid`**
   - Settings: logo, newsletter heading, subtext, placeholder, button label, Klaviyo list ID / form embed toggle, success/required/invalid messages (locales or settings), social handle "@decks", legal text (richtext, with a `{{ year }}` token), legal menu (link_list), payment icons toggle.
   - **Blocks:** `link_column` (heading + link_list) ×3, and `contact_column` (heading, richtext body using global email/phone, address richtext).
2. Optional **`floating-chat.liquid`** app-embed style section ("Chat with us", position). It may come from the chat app itself.

### 8.3 `config/settings_schema.json` (globals)
- **Brand colours:** primary #194636, primary-hover, soft tint #EFF9F5, page bg #f7f9fa, text #121212, plus greys. If kept 1:1, add the captured extras: button glow #2b4f42, footer #000, legal-link #b3923b, checkout #3a6958.
- **Typography:** Outfit via `font_picker`, base size 18 / lh 1.8 / ls .6px.
- **Buttons:** radius 8, hover glow toggle, pressed scale and brightness.
- **Animations:** fade-in-on-scroll toggle (600ms, 20px).
- **Contact:** phone display formats, tel number, support email, address.
- **Social links:** Facebook, Instagram, TikTok, YouTube URLs and handle.
- **Sale/promo:** code "WINTER", amount 500, end datetime, free-shipping threshold 4000.
- **Reviews:** rating and count fallback.
- **Cart type:** drawer.

### 8.4 Snippets
- `icon-*.liquid`: chevron, hamburger, close, chat, phone, lock, bin, truck. These are inline SVGs, not images.
- `button.liquid`, using variant classes: `primary`, `secondary` (EFF9F5), `light` (hero), `card`, `loadmore`, `seemore`, `dark-band`, `textlink`, `atc`.
- `cart-line-item.liquid`, `cart-promo.liquid`, `delivery-estimate.liquid` (JS business-day calculation), `mega-card.liquid` (shared by desktop and mobile), `social-icons.liquid`, `payment-icons.liquid`, `newsletter-form.liquid`, `fade-in.js`, `sticky-header.js`.

### 8.5 JSON-LD hooks
Organization + WebSite go in `layout/theme.liquid` and read from the globals: logo, socials (`sameAs`), phone, email, address.
