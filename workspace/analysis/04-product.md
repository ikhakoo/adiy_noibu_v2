# 04 — Product pages (PDP) analysis

Source boards: ProductWood, ProductComposite, ProductReserve, ReserveComp, ProductSplit, SplitComp (desktop 1440), their phone versions (390), 21 state boards, OldProduct/PSold/PError (Extra page), SpecProduct (spec). canvas.json section title: **"5. Product pages"**. No canvas notes beyond the board titles. All copy below is quoted verbatim from the files (curly quotes, en/em dashes kept).

Method: text and structure were extracted by parsing every `data-sec` block; state behaviour was read from each board's `wire()` JS. A state board is just `<dc-import name="ProductX" s="only=main;do=<selector>:<index>">`, i.e. "click element N".

---

## 1. The 6 variants: what differs

All 6 desktop + 6 phone boards have the **same 11 sections in the same order**. The 10 sections below `main` are **byte-identical in copy** across all 6 (diffed). Only the `main` section (gallery + buy box + accordions) differs.

| Board | JS flags | H1 | Subtitle | Price block | Step 3 / 4 | Delivery box | Promo/Affirm/timer | In-flow "sticky" card |
|---|---|---|---|---|---|---|---|---|
| ProductWood | `K="wood"` | Wood Deck | "Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried." | $4,899.00 + Free Shipping badge + WINTER line + Affirm line | – | "Get it delivered by December 24–28" / "In stock delivered in 10–14 business days" | yes | no |
| ProductComposite | `K="comp"` | Composite Deck | **none** | $5,700.00, WINTER $5,200.00, $238/mo | Step 3: Choose Color | same | yes | no |
| ProductReserve | `K="wood" MODE="res"` | Wood Deck | **none** | **no price block**; prices on material cards + reserve cards | – | replaced by reserve form (Deck Price / Due Today / month picker / agreement) | **no** (only "More payment options") | yes ($4,399.00 struck, $250.00) |
| ReserveComp | `K="comp" MODE="res"` | Composite Deck | none | as reserve | Step 3: Choose Color | reserve form | no | yes ($5,400.00 struck, $250.00) |
| ProductSplit | `K="wood"` + `ETA` | Wood Deck | "Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried." | $4,899.00 only (no badge, no WINTER, no Affirm) | Step 3: Choose Your Payment Plan | "Get it delivered by March 25–31, 2027" / "Ships after your final payment" | no | yes ($4,899.00) |
| SplitComp | `K="comp"` + `ETA` | Composite Deck | none | $5,700.00 only | Step 3: Choose Color, Step 4: Choose Your Payment Plan | same as split | no | yes ($5,700.00) |

Other differences:
- **Size heading**: wood "Step 2: Choose Size (ft.)"; composite "Step 2: Choose Size (ft)" (no dot).
- **Sizes**: wood has Standard Series (open) + Compact Series (closed); composite has Standard only. Wood has 12 x 18, composite has 12 x 16 in that slot.
- **Product Details accordion copy**: three versions — (A) wood standard, (B) composite, (C) reserve/split wood & composite ("pre-cut", "Deck blocks", "2 x 6 Joists"). See §4.
- **Gallery**: wood 42 slides, composite 14, reserve wood 47 / reserve comp 19 (reserve versions insert the 5 lifestyle photos as slides 2–6).
- **Material cards (Step 1)**: reserve versions show a price + option under each card ("$4,399.00 / 12 x 12", "$5,400.00 / 12 x 12 / Amazon Gray"); others show label only. Cards link to the sibling variant (wood↔composite of the same mode).

### Recommendation: 3 templates, 1 set of sections
Wood vs composite is **product data**, not layout (sizes, colours, subtitle, description, gallery all come from the product/variants/metafields). Standard vs Reserve vs Split is a **purchase mode** that changes the buy box. Shopify products are likely different anyway (reserve = $250 deposit line; split = selling plans — the radios in the wireframe are literally `name="selling_plan"` with values `708414144534 / 708414177302 / 708414210070`).

- `templates/product.json` — standard (Wood, Composite)
- `templates/product.reserve.json` — $250 reserve (Reserve wood/comp)
- `templates/product.split.json` — split payments (Split wood/comp)

All three use the **same** `main-product` section (setting `purchase_mode`: standard / reserve / split, which shows/hides blocks) and the same 10 below-fold sections. A single template with a product metafield `custom.purchase_mode` would also work; alternate templates are easier for merchants to see in the editor. Do **not** build OldProduct.

---

## 2. Section order (all 6 variants, desktop and phone)

| # | data-sec | Purpose | Also used on (same data-sec id) |
|---|---|---|---|
| – | Header import (Header / HeaderM) | global | all |
| 1 | `main` | gallery + buy box + accordions | – |
| 2 | `outdoor_moments_cbeyy9` | 3 autoplay video cards | products only |
| 3 | `image_with_text_LqDRXM` | "BUILD NOW, PAY LATER" finance banner | Main (same id); `image_with_text_*` also on About, Consultation |
| 4 | `video_6dQyqG` | "A Real Deck. Made Simple." video | DeckKits |
| 5 | `product_details_specs_ffcgeN` | Specs + What's Included | products only |
| 6 | `multicolumn_rWxgmR` | "Tailored to Your Space" | `multicolumn_*` on Consultation |
| 7 | `video_carousel_Fe9ewP` | "Every Deck Has a Story" UGC videos (16) | Main, Consultation, State, City, WhyADIY, RV, SizePage, MaterialPage… |
| 8 | `comparison_table_FdTdct` | A-DIY vs Contractor vs Traditional DIY | products only |
| 9 | `verified_reviews_wall_new_A44Cdr` | reviews wall | Main, Consultation, Reviews, WhyADIY |
| 10 | `tabbed_faq_accordion_wXDX99` | tabbed FAQ | Main, Consultation, FAQ, State |
| 11 | `consultant_cta_banner_qfpJDQ` | "Not sure what your space needs?" | ~every page |
| – | Footer import (Footer / FooterM) | global | all |

(`data-sec="states"` only appears inside a JS string; it is not a section on these pages.)

---

## 3. `main` section — gallery + buy box (verbatim)

Desktop layout: 1440 page, section padding 36/52, background `rgb(247,249,250)`; container 1300px; left gallery column 780px; buy box right. Phone: single column.

### 3.1 Gallery (left)
- Trust row (4 pills, 20px icons, 10px text, 1px #c6c6c6 border, radius 8): "Assemble within a few hours" · "Engineered to hold 15,000 lbs" · "Treated & Kilin Dried Lumber" · "5-Year Structural Warranty". (Same on composite pages.)
- Main slider (`aria-label="1 / 42"` …), prev/next arrows (bg `rgb(63,123,107)`), swipe on phone. Selecting a size jumps the slider to that size's image (JS map `IMG`, e.g. wood "12 x 12"→0, "16 x 20"→6, "6 x 12"→37; composite keyed "12 x 12/Amazon Gray"; every "/Forest Wood" → the brown slide).
- 5 photo tiles under the slider (desktop) — open a lightbox (× ‹ ›). Alts: "Elevated pressure-treated wood deck with railing and wide stairs behind a gray house", "Homeowner standing on a large composite deck built on a wooded slope", "Stained wood deck under a timber gazebo with outdoor seating and planters", "Lakeside wood deck with sun loungers in front of a large waterfront home", "Small wooden sauna on a raised pressure-treated wood deck platform".
- Slide alts (wood): "A-DIY pressure-treated wood deck kit with outdoor sofa set behind a house", "A-DIY pressure-treated kiln-dried wood deck kit behind a house", "…with a step and outdoor sofa set", "…with steps and outdoor sofa set", "…kiln-dried wood deck kit with a step behind a house", "…with steps behind a house", plus 5 renders ("Render of a pressure-treated wood deck at the front entrance of a house", "…beside a stepping-stone path at a cottage", "…with bistro chairs outside French doors", "Render of a freestanding wood deck outside a sliding door on a green lawn", "Render of a low wood deck outside floor-to-ceiling windows overlooking a lawn"). Composite: "A-DIY gray composite deck kit with outdoor sofa set behind a house", "A-DIY gray composite deck kit behind a house", "A-DIY brown composite deck kit with wicker sofa set and white railing", "A-DIY brown composite deck kit with railing, steps and patio dining set".
→ Shopify: product media (variant `featured_media` for size jump).

### 3.2 Buy box — standard (ProductWood / ProductComposite)
In order:
1. Rating link → Reviews: [stars img] "4.8 / 5 stars" "1,865" "reviews".
2. Eyebrow pill (bg `rgb(238,238,235)`): "A-DIY Patented Deck System"
3. `<h1>` "Wood Deck" / "Composite Deck" (36px / 600 / 46.8px, #121212)
4. Subtitle (wood only, 15px/300, `rgb(27,61,47)`): "Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried."
5. Price "$4,899.00" (30px/500) + pill badge (bg `rgb(227,237,232)`, text #194636, 12px/600, radius 999) "Free Shipping included" — badge hidden when price < $4,000.
6. Promo line: "or" "$4,399.00" (colour `rgb(255,90,95)`) "with code" "WINTER" [copy icon button]. Whole line hidden for wood sizes under $4,899 except 8 x 20.
7. Financing line: "Starting at" "$205" "/mo or 0% APR with" [Affirm logo] "." "|" button "Show more" (12px). Opens a box with 3 rows, each [logo] + text + "Learn More" link: "Pay Month With Affirm" · "Shop Now. Pay With Klarna." · "Buy Now, Pay Later With Shop Pay". (All three links point to `#klarna` in the wireframe.)
8. `<hr>` · "Step 1: Choose Material" (green tab header bg #194636, white 14px, top radius 10) → 2 image cards "Pressure Treated" / "Composite" (links to sibling product).
9. `<hr>` · fieldset legend "Step 2: Choose Size (ft.)" → `<details open>` "Standard Series": 12 x 12, 12 x 18, 12 x 20, 12 x 24, 12 x 28, 16 x 16, 16 x 20, 16 x 24, 16 x 28 (image + label cards) → `<details>` "Compact Series": 6 x 12, 6 x 16, 6 x 20, 8 x 12, 8 x 16, 8 x 20. Composite: Standard only — 12 x 12, 12 x 16, 12 x 20, 12 x 24, 12 x 28, 16 x 16, 16 x 20, 16 x 24, 16 x 28.
10. Composite only: "Step 3: Choose Color" → "Amazon Gray", "Forest Wood" (swatch image cards). **Content-rule conflict, see §8.**
11. Delivery box (bg `rgb(248,249,250)`, centred): `<h2>` "Get it delivered by" "December 24–28" (17px/600 #194636); "In stock" "delivered in 10–14 business days".
12. Button "Add to cart" (with cart icon).
13. "Starting at" "$205" "/mo or 0% APR with" [Affirm] "." link "See if you qualify".
14. Sale timer bar (bg `rgb(163,52,41)`): round "%" badge, "Winter Sale Ends in:" "10d" ": 08h" ": 25m" ": 56s" (counts down every second).
15. Help card: [avatar] green online dot `rgb(82,196,26)` `<h2>` "Need Assistance?" `<p>` "Talk to an A-DIY Product Specialist" · tel link "+1 (786) 358-2872" (`tel:+17863582872`) · "Chat with us" (`#chat`, opens chat).
16. Accordions (§4): Product Details · Shipping & Returns · Warranty.

### 3.3 Buy box — Reserve (ProductReserve / ReserveComp)
Rating, eyebrow, H1 (no subtitle, **no price/badge/WINTER/Affirm**). Step 1 material cards show "Pressure Treated" "$4,399.00" "12 x 12" and "Composite" "$5,400.00" "12 x 12 / Amazon Gray". Step 2 sizes as standard (composite + Step 3 colour). Then the reserve form:
- Card "Deck Price:" / "Size: 12 x 12" (composite: "Size: 12 x 12 / Amazon Gray") / "$4,399" (composite "$5,400")
- Card "Due Today" "$250" / "Non-refundable Reservation Fee."
- Card "Select Delivery Month": year "2026" → "Dec"; year "2027" → "Jan" "Feb" "Mar" "Apr" "May" "Jun" "Jul" "Aug" "Sep" "Oct" "Nov" (12 months; spec: "One month can be picked, up to 12 months ahead.")
- "By placing this order, I agree to the A-DIY $250 Order Deposit" + link "Terms & Conditions" (→ PolicyReserve; link colour `rgb(30,95,166)`)
- Button "Add to cart", link "More payment options" (`#`)
- Help card, accordions, then in-flow card (white, radius 8, shadow `0 5px 25px rgba(0,0,0,.12)`): "$4,399.00" (struck, #888, 14px) "$250.00" (bold) · shield icon "10-Year Warranty" · "100-Day Money Back" · button "Add to cart".
- Deck Price = price − $500 (or full price when no discount). Cart line: "$250 / Pressure Treated (Kiln Dried) Wood Deck Kit", price $250, with month; drawer shows "Estimated Pre-order Delivery".

### 3.4 Buy box — Split (ProductSplit / SplitComp)
Rating, eyebrow, H1, subtitle (wood), price "$4,899.00" only. Step 1, Step 2 (+ composite Step 3 colour). Then "Step 3: Choose Your Payment Plan" (composite: "Step 4: …"), 4 radio cards (`selling_plan`):
- "Pay in full" ~~"$4,899"~~ "$4,654" "Save $245" (composite: ~~$5,700~~ $5,415 Save $285) — 5% off
- "Pay in 4" "$1,225/mo" "4 monthly payments" (comp $1,425/mo) — **default selected**
- "Pay in 6" "$817/mo" "6 monthly payments" (comp $950/mo)
- "Pay in 8" "$612/mo" "8 monthly payments" (comp $713/mo)
- Note: "Payment plans: first payment today, the rest charged monthly to the same card. No fees or interest. Your deck ships once it's paid in full."
- Delivery: "Get it delivered by March 25–31, 2027" / "Ships after your final payment". Button "Add to cart". Help card, accordions, in-flow card "$4,899.00" · "10-Year Warranty" · "100-Day Money Back" · "Add to cart".
- Cart option text: "12 x 12 / Pay in 4", line price = instalment.

### 3.5 Phone differences (copy identical except as listed)
- Header/Footer → HeaderM/FooterM; timer frozen at "12m 15s".
- Reviews wall: two "Read More" buttons fewer (cards that fit).
- MProductReserve / MReserveComp: **no rating line** and trust row moved **below the help card**; no in-flow sticky card (phone sticky bar is JS only).
- MSplitComp / MReserveComp: review count "1,866" (desktop "1,865") — inconsistency.
- MSplitComp / MReserveComp: video carousel shows captions (title + description per card, e.g. "Built solo in about six hours, six weeks postpartum" / "A customer assembles a complete A-DIY deck on her own, six weeks postpartum, in about six hours." … "A-DIY deck built for the Maker's Mark activation in Orlando", "Another finished A-DIY deck"); other variants have no captions. Decide which is right.
- Size cards on composite/reserve phones are radio inputs (`value="12 x 12"`), plus hidden "Regular price"/"Sale price"/"Payment plan" labels on MSplitComp.

---

## 4. Accordions in `main` (verbatim)

Summary headings are `<h2>` (16px/400, chevron rotates 180° on open). All start closed.

### Product Details — version A (ProductWood)
Inner headings are `<h4>` on wood (composite uses `<h3>`).
- "Premium Kiln Dried Pressure Treated Wood"
- "A High-Quality Deck, Without the High Cost or Hassle"
- "Skip the stress of measuring, cutting, and expensive contractor fees with our Deck Kits. This innovative kit delivers a professional-grade deck in just a few hours—with no special skills required."
- "Built to Last – Engineered for Strength & Durability"
- "A-DIY decks aren’t just convenient—they’re built to industry standards with the same structural integrity as high end contractor-built decks."
- list: **"Kiln Dried Pressure Treated Wood"** "– Resistant to warping, cracking, and moisture damage for a long-lasting, sturdy deck." · **"6 x 6 Beams"** "– Heavy-duty beams provide superior strength and stability." · **"2 x 8 Joists"** "– Strategically spaced 13 to 14 inches on center, meeting standard deck codes for maximum support." · **"Pre-Sealed Deck Boards"** "– 5.5-inch wide boards ensure a polished, high-end finish while offering long-term protection from the elements." · **"Galvanized Hardware"** "– Corrosion-resistant screws and hardware prevent rust and ensure a secure build." · **"Modern Picture Frame Border"** "– A sleek, professionally designed edge gives the deck a clean, finished appearance."
- "Effortless DIY Installation – Patent-Pending Assembly System": "No cutting, measuring, or specialty tools required." · "Only a power drill is needed (drill bit included)." · "Professionally engineered components are prepared to fit together."
- "Everything You Need in One Box": "Engineered kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)" · "Tuff Block footings for secure foundation support" · "Galvanized screws & hardware" · "Custom drill bit" · "Step-by-step assembly guide"
- `<h2>` "Product Dimensions" + 3 paragraphs: "All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances." / "Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim." / "Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances."

### Product Details — version B (ProductComposite)
"Premium, Low-Maintenance Decking" · "A High-End Composite Deck, Without the High Cost or Hassle" · "Skip the complexity of traditional deck building with A-DIY’s patent-pending, engineer-designed Composite Deck Kit. No cutting, measuring, or specialty tools required—just a power drill and a few hours." · "Built to Last" · **"Premium Composite Deck Boards"** "– Fade, stain, and moisture-resistant with a" **"25-year warranty"** "." · **"Heavy-Duty 6 x 6 Beams"** "– Engineered for superior strength." · **"Kiln-Dried Pressure-Treated Substructure"** "– 2 x 8 joists spaced 13 to 14 inches on center, meeting standard deck codes." · **"Galvanized Hardware"** "– Corrosion-resistant screws for long-term durability." · **"Modern Picture Frame Border"** "– A sleek, professional finish with no exposed cut edges." · "Effortless DIY Assembly": "No cutting or measuring required." · "Only a power drill needed (drill bit included)." · "Professionally engineered components prepared to fit together." · "What’s Included": "Composite deck boards" · "Engineered kiln-dried substructure (joists, beams, framing)" · "Tuff Block footings for secure foundation" · "Galvanized screws & hardware" · "Custom drill bit & step-by-step guide" · then the same Product Dimensions block.

### Product Details — version C (Reserve + Split, wood and composite) — **rule violations**
Same as A (wood) / B (composite) except:
- "2 x 6 Joists" / "– 2 x 6 joists spaced…" (A/B say 2 x 8)
- "Modern Picture Frame Borde" + "r – A sleek…" (bold span breaks mid-word)
- wood: "Precision pre-cut lumber ensures a perfect fit every time." · "Pre-cut kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)" · "Deck blocks for secure foundation support"
- composite: "Pre-cut, precision-engineered components for a perfect fit." · "Pre-cut composite deck boards" · "Pre-cut kiln-dried substructure (joists, beams, framing)" · "Deck blocks for secure foundation"
→ Recommend using version A/B text everywhere (needs user OK, see §8).

### Shipping & Returns (all)
**"Shipping:"** "Your deck ships via LTL ground freight and is typically delivered within 10–14 business days. The carrier will contact you to schedule curbside delivery." link **"View Shipping Details →"** (→ shipping policy) **"Returns, Cancellations & Refunds:"** "Plans change. If you need to cancel or return your order, our policy outlines eligibility, applicable fees, and next steps." link **"View Return, Cancellation & Refund Policy →"** (→ refund policy)

### Warranty (all, wood and composite alike)
"5 Years Structural warranty" / "25 Years Composite warranty" / link "View Warranty Details" **"→"** (→ warranty policy)

---

## 5. Below-fold sections (identical on all 6; verbatim)

**2 `outdoor_moments_cbeyy9`** — `<h2>` "Outside feels different now." `<p>` "Your backyard was always part of your home. Now it finally feels like it." 3 cards (autoplay muted looping video + poster): `<h3>` "Your Backyard Retreat" "A calm, beautiful space for sauna nights, cold rinses, deep breaths, and doing absolutely nothing." · `<h3>` "Made for Gathering" "The kind of space where the fire stays on, the chairs fill up, and the night lasts a little longer." · `<h3>` "Room to Reset" "A simple outdoor space for stretching, breathing, moving, and beginning the day outside."

**3 `image_with_text_LqDRXM`** — image (alt "Pay later with Klarna or Affirm"); `<h2>` "BUILD NOW, PAY LATER"; `<h2><strong>` "Flexible Payment Plans"; "Get your deck now with $0 down and 0% interest. Enjoy flexible and transparent payments up to 24 months."; *"Financing is subject to credit approval. Terms and conditions apply."* (Note two H2s in a row.)

**4 `video_6dQyqG`** — `<h2>` "A Real Deck. Made Simple." "Every part is engineered to fit before it reaches your door. All that’s left is to unpack, assemble, and enjoy." poster image + play button (click plays with sound).

**5 `product_details_specs_ffcgeN`** — `<h2>` "Product Details"; `<h3>` "Product Specs" (image alt "Engineered A-DIY deck kit lumber pieces with notched joints"), 6 items `<h4>`+p: "Kiln Dried Pressure Treated Wood" / "Resistant to warping, cracking, and moisture damage for a long-lasting, sturdy deck." · "Pre-Sealed Deck Boards" / "5.5-inch wide boards ensure a polished, high-end finish while offering long-term protection from the elements." · "6 x 6 Beams" / "Heavy-duty beams provide superior strength and stability." · "2 x 8 Joists" / "Strategically spaced 13 to 14 inches on center, meeting standard deck codes for maximum support." · "Modern Picture Frame Border" / "A sleek, professionally designed edge gives the deck a clean, finished appearance." · "Galvanized Hardware" / "Corrosion-resistant screws and hardware prevent rust and ensure a secure build." `<h3>` "What's Included" (straight apostrophe), 4 items with icons: "Engineered Lumber Parts" / "Premium Grade 1, kiln- dried and pressure-treated for maximum strength and longevity." · "Screw & Metal Brackets" / "Galvanized parts for superior durability and long-lasting performance." · "Tuff Blocks" / "Tuff Blocks deliver a lightweight, durable, and easy-to-install deck foundation built to last." · "3D Instructional App" / "Assemble with confidence using our 3D instructional app, guiding you step by step for a seamless build." (Same wood-oriented text on composite pages.)

**6 `multicolumn_rWxgmR`** — `<h2>` "Tailored to Your Space". Col 1 (image alt "Elevated pressure-treated wood deck with railing and wide stairs behind a gray house") `<h3>` "Deck Height": **"Standard Height:"** "Each kit comes ready to assemble at 15–17 inches off the ground." **"Increase Height:"** "Use longer posts to raise the deck. We also offer longer post kits with bracing. Chat with our design specialists for details." **"Decrease Height:"** "Dig a few inches where the footings sit to lower the deck." **"We offer different height post kits:"** "Each kit includes the posts and bracing. Contact our design team for more details." Col 2 (alt "Homeowner standing on a large composite deck built on a wooded slope") `<h3>` "Uneven Ground": "Even if your yard isn’t perfectly flat, your deck can be. Just cut the posts to level things out, or use our longer post when you need more height." **"Pro Tip:"** "On slightly uneven ground, use gravel or cement tiles under the posts to even out the height." **"We offer different height post kits:"** "Each kit includes the posts and bracing. Contact our design team for more details." Button "Chat With Design Consultant" (#chat).

**7 `video_carousel_Fe9ewP`** — `<h2>` "Every Deck Has a Story" "From the first piece coming together to your new favorite place, see the A-DIY experience through the people who’ve built it." 16 video cards (poster, play/pause + mute buttons, progress bar fill `rgb(27,77,62)`), prev/next nav. Captions only on MSplitComp/MReserveComp (see §3.5).

**8 `comparison_table_FdTdct`** — `<h2>` "A better way becomes obvious." Column 1: A-DIY logo (empty `<h3>`), badge "SUPERIOR CHOICE", rows PRICE "One simple price, 30–50% less" · TIME "Hours" · WHO BUILDS IT "You, zero experience needed" · HOW IT'S BUILT "Pieces snap together" · EXPERIENCE "Empowering & Simple", button "Chat With a Design Consultant". `<h3>` "Contractor": "High & unpredictable" · "Weeks of delays" · "Unknown crew" · "Built on-site with tools & labor" · "Stressful management". `<h3>` "Traditional DIY": "Costs vary, hidden fees" · "Endless weekends" · "You (must have skills)" · "You cut, measure, build everything" · "Overwhelming effort".

**9 `verified_reviews_wall_new_A44Cdr`** — `<h2>` "The Deck Gets The Compliments. The Experience Earns The Reviews." Summary "4.8" "Based on 1,865" "reviews"; bars "5 stars 91%" "4 stars 9%" "3 stars 0%" "2 stars 0%" "1 stars 0%" (bar colour Trustpilot green `rgb(0,182,122)`). Masonry of ~70 cards: 6 screenshot images, ~21 video cards (hover/click plays), text cards with name, source logo (Trustpilot / Google), ★★★★★, optional title/size line, clamped text + "Read More"/"Read Less". Button "More Reviews". Full verbatim text is in ProductWood.dc.html (identical to Main/Reviews wall); it is customer content → should come from metaobjects/review app, not code. Note "1 stars" grammar.

**10 `tabbed_faq_accordion_wXDX99`** — `<h2>` "Frequently Asked Questions"; tab buttons "About" "General" "Assembly" "Permit" "Finance" "Shipping" "Warranty" (first active). Questions (verbatim Q / A):
- About: "What makes A-DIY different from traditional deck building?" / "A-DIY is a pre-engineered deck system. The lumber arrives cut to size with the hardware and structural layout worked out in advance, so you assemble a finished deck rather than building one from raw materials." · "Why should I choose A-DIY over hiring a contractor?" / "You save 30–50% compared with hiring a contractor, and you keep full creative control over the design." · "Who makes A-DIY deck kits?" / "A-DIY is a registered trademark of Laccoo Outdoors, LLC, based at 53 Knightsbridge Rd Suite 204, Piscataway, NJ 08854. Every component is sourced and manufactured in the USA."
- General: "What is included in a deck kit?" / "Engineered lumber parts in Grade 1 kiln-dried, pressure-treated wood; galvanized screws and metal brackets; Tuff Block foundation blocks; and access to the 3D instructional app that walks you through the build step by step." · "What sizes and colours can I order?" / "Choose your deck size on the product page. Composite kits add a colour choice; wood kits ship in a single natural finish. Every size is a complete kit — no separate parts list to assemble." · "How high off the ground does the deck sit?" / "Each kit is ready to assemble at 15–17 inches off the ground. Longer post kits with bracing raise it, and digging a few inches where the footings sit lowers it."
- Assembly: "How long does it take to build?" / "Most standard deck kits can be assembled in a single weekend — typically 8–16 hours." · "Do I need special tools or experience?" / "No prior experience and no specialty tools. A standard power drill is enough — there is no cutting and no measuring. Every kit ships with step-by-step instructions and the 3D instructional app." · "What if I have uneven ground or a slope?" / "Our adjustable pedestal feet accommodate slopes up to 15°. For steeper grades, contact our support team." · "How is the deck built structurally?" / "6 x 6 beams carry the load, 2 x 8 joists are spaced 13 to 14 inches on centre to meet standard deck codes, and 5.5-inch pre-sealed boards finish the surface. The system is engineered for 15,000+ lbs, with galvanized corrosion-resistant hardware throughout."
- Permit: "Do I need a permit to build a deck?" / "Permit requirements are set by your local municipality and vary with deck height, size and placement, so check with your local building department before you build. Engineering diagrams are available to support a permit application." · "Does the deck meet building codes?" / "Joists are spaced 13 to 14 inches on centre, meeting standard deck codes for support. Local codes still vary, so confirm the requirements with your building department."
- Finance: "Can I pay for my deck over time?" / "Yes! Financing is available through Affirm, Klarna, and Shop Pay. 0% APR financing options for up to 24 months are available. Financing is subject to credit approval. Terms and conditions apply." · "What payment methods do you accept?" / "Visa, Mastercard, American Express, Discover and Diners Club, plus Apple Pay, Google Pay, Amazon Pay and Shop Pay."
- Shipping: "How long does delivery take?" / "Your deck ships via LTL ground freight and is typically delivered within 10–14 business days. The carrier will contact you to schedule curbside delivery." · "Where do you ship?" / "We ship nationwide across the United States." · "Can I cancel or return my order?" / "Plans change. Cancellations and returns are covered by our refund policy, which sets out eligibility, any applicable fees and the next steps."
- Warranty: "What warranty comes with the deck?" / "Wood kits carry a 5-year structural warranty. Composite kits carry a 25-year warranty covering the structure as well as staining and fading on the composite boards." · "How does the lumber hold up to weather?" / "Boards are kiln-dried and pressure-treated, which makes them resistant to warping, cracking and moisture damage. All screws and hardware are galvanized to prevent rust."
Behaviour: tab click swaps the list with fade (.35s); question click expands (max-height .3s), chevron rotates.

**11 `consultant_cta_banner_qfpJDQ`** — `<h2>` "Not sure what your space needs?" "Whatever your space calls for, our team can help you plan it right." (colour `rgb(150,128,104)`) button "Talk to an Expert" (#chat).

---

## 6. States (every state board)

| Board | Base + action | What changes (exact copy) |
|---|---|---|
| PSize | Wood, click size card 6 | "16 x 20" selected (active card style copied from first card); price "$7,600.00", WINTER "$7,100.00", Affirm "$317"; slider jumps to 16 x 20 image. Spec: URL also updates (`?variant=`). |
| PCompact / MPCompact | Wood, open "Compact Series", pick card 12 ("8 x 12") | Compact group open; price "$3,799.00"; Free Shipping badge hidden (<$4,000); WINTER line hidden; "$159"/mo. |
| PFin | Wood, "Show more" | Affirm/Klarna/Shop Pay box opens (max-height .3s); label becomes "Hide", chevron rotates. |
| PCopy | Wood, copy WINTER | Chip "Copied!" (13px, #194636 on `#e8f3ed`, radius 4) after the icon; removed after 1.8 s; copies "WINTER" to clipboard. |
| PAcc / MPAcc | Wood, open Product Details | accordion version A open. |
| PShip / MPShip | open Shipping & Returns | |
| PWarr / MPWarr | open Warranty | |
| PAdding | Wood, Add to cart pressed | Button label replaced by white spinner (20px ring, keeps height); 900 ms. |
| PAdded | Wood + Header `cart=wood,12 x 12,4899,1;open=1` | Cart drawer opens (Header group): "YOUR CART (1)", item "Pressure Treated (Kiln Dried) Wood Deck Kit" "12 x 12", "$500 OFF" "with code WINTER", "+ Free Shipping" "Get it delivered by December 24–28" "Deliver in 10–14 business days", "WINTER" "-$500.00", "Total", "Secure Checkout", "Build Now, Pay Later". |
| PResErr | Reserve, Add to cart with no month | Red box under the month picker (bg `#fdecea`, text `#9c231b`, radius 8): "Please select an estimated delivery month."; page scrolls to picker. Spec also says red border (old board used `2px solid #b3261e`). |
| PResOk | Reserve, click month cell 3 | "Mar" (2027) filled #194636, white text; error cleared. |
| PCompReserve / MPCompReserve | Reserve, open Compact Series | |
| PSplitFull | Split, click "Pay in full" | Card active; delivery "December 24–28"; subtext "In stock delivered in 10–14 business days". |
| PSplit8 | Split, click "Pay in 8" | Card active; subtext "Ships after your final payment"; date stays "March 25–31, 2027" (ETA for 6/8 is `null` in JS → bug/unknown; old board had "July [dates], 2027"). |
| PCompSplit / MPCompSplit | Split, open Compact Series | |
| PSold (Extra) | OldProduct `sold=1` | Button "Sold out" (disabled style), sticky "Sold Out". |
| PError (Extra) | OldProduct `err=api` | Text under button: "[Shopify error text appears here, for example when stock runs out]"; drawer stays closed. |

Other behaviours (SpecProduct + JS): sale timer counts to **20 December 2026, 11:59 pm Eastern**, stops at zero; sticky bar "Appears when the main button is off screen and copies its price and state. On a phone it waits for a small scroll first."; size with no stock → button "Sold out"; reviews "Read More"↔"Read Less"; gallery lightbox; video cards play on hover (reviews) / click.

**SpecProduct (verbatim table)** — Photos: "Arrows and small photos change the main photo. Swipe on a phone." / "Works the same in every case." · Copy code: "Copies WINTER. “Copied!” and a tick show for 1.8 seconds." / "The whole line is hidden for sizes with no discount." · Show more (payments): "Opens Affirm, Klarna and Shop Pay. The label changes to Hide." / "Closed when the page loads." · Step 1: Material: "Switches between the wood and composite pages. Photos, price, sizes and address change." · Step 2: Size: "Updates price, sale price, monthly amount and the page address." / "A size with no stock turns the button to “Sold out”." · Standard and Compact Series: "Each heading opens or closes its group. Standard starts open, Compact starts closed." / "Composite has no Compact group." · Step 3: Color: "Composite only. Amazon Gray or Forest Wood." / "Not shown for wood." · Add to cart: "Spinner, then the cart drawer opens with the new item." / "Shopify’s reason shows under the button and the drawer stays closed." · Reserve: delivery month: "One month can be picked, up to 12 months ahead." / "No month: red border, “Please select an estimated delivery month.”, and the page scrolls to it." · Split payments: plan: "Pay in full, 4, 6 or 8. Pay in 4 is already chosen." / "If no plan applies, the step is not shown." · Sale timer: "Counts down to 20 December 2026, 11:59 pm Eastern." / "Stops at zero when the date passes." · Sticky bar: as above. (Spec says a tick shows with "Copied!"; the wireframe JS only shows the text chip.)

---

## 7. OldProduct (Extra page) — do not build
Template-driven earlier version. Differences: trust pill spelled correctly "Treated & Kiln Dried Lumber"; composite subtitle "Engineered For Lasting Beauty."; copy button label "Copy"/"Copied!"; Affirm written as text "with affirm"; numbered thumbnails with active border 2.5px #194636; extra "Buy with Shop Pay" button; placeholder Product Details ("[Full product description, …]"); split ETAs "March 24–30, 2027" / "May [dates], 2027" / "July [dates], 2027"; outdoor cards use `<h4>`; plan note uses curly "it’s"; below-fold built from imports (PayBand, Videos, ReviewsWall, FaqTabs). Only useful as the source of the **Sold out** and **error** states, which the new main-product must still support.

---

## 8. Content-rule checks and issues (quote, leave as-is unless user decides)

**"pre-cut" (rule: never say it)**
- Reserve + Split pages (all 4 desktop + 4 phone), Product Details accordion: "Precision pre-cut lumber ensures a perfect fit every time." · "Pre-cut kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)" · "Pre-cut, precision-engineered components for a perfect fit." · "Pre-cut composite deck boards" · "Pre-cut kiln-dried substructure (joists, beams, framing)".
- Customer reviews (all pages with the wall): "Precut and color coded pieces were extremely easy to work with." (Cindy A. Siller) · "everything and the box beams were pre-cut and partially assembled" (Holland A Mertell) · "Precut lumber is amazing and makes for fast assembly." (Danny) · "I loved the pre-cut and pre-measured pieces to this deck." (Cindy S.). Customer quotes — ask whether to keep.
- FAQ "pre-engineered" is fine.

**Footings not "Tuff Blocks"**: reserve/split accordion "Deck blocks for secure foundation support" / "Deck blocks for secure foundation". FAQ "Our adjustable pedestal feet accommodate slopes up to 15°." (pedestal feet ≠ Tuff Blocks; also conflicts with "cut the posts" guidance — verify fact).

**Composite colour (rule: Amazon Grey only)**: Step 3 swatches "Amazon Gray" and **"Forest Wood"**; SpecProduct "Amazon Gray or Forest Wood."; reserve material card "12 x 12 / Amazon Gray"; brown composite slides ("A-DIY brown composite deck kit with wicker sofa set and white railing", "…with railing, steps and patio dining set"); review image alt "Brown composite deck with matching railing beside a white house". Spelling: wireframe "Gray", rule "Grey" (review says "Amazon grey"). **Needs user decision before building Step 3.**

**Facts that conflict / may be invented**
- Sticky card "10-Year Warranty" and "100-Day Money Back" (reserve/split) vs "5-Year Structural Warranty" / "5 Years Structural warranty" / "25 Years Composite warranty" everywhere else. 100-day money back appears nowhere else.
- Joists: "2 x 6" (reserve/split) vs "2 x 8" (everywhere else).
- Composite pages show trust pills "Treated & Kilin Dried Lumber" and "5-Year Structural Warranty", and the wood-only specs section text.
- Composite reserve price "$5,400" / "$5,400.00" vs composite $5,700 − $500 = $5,200 (JS recalculates to $5,200 on any size click).
- Review count "1,865" vs "1,866" (MSplitComp, MReserveComp). Rating 4.8 must come from real review data.
- Split pay-in-6/8 delivery date undefined (stays "March 25–31, 2027").
- FAQ "Every component is sourced and manufactured in the USA." — confirm.

**Typos / copy oddities (keep verbatim, list for user)**
- "Treated & Kilin Dried Lumber" (Kiln) — all 12 boards.
- "Pay Month With Affirm" (Monthly?).
- "Premium Grade 1, kiln- dried and pressure-treated…" (stray space).
- "Modern Picture Frame Borde" + "r – …" (reserve/split; bold split mid-word).
- "1 stars" in review bars.
- "What's Included" (straight ') in specs vs "What’s Included" (curly) in composite accordion; "it's" in split note.
- US/UK mix: "colours", "centre" (FAQ) vs "color", "center" elsewhere.
- "Step 2: Choose Size (ft.)" vs "(ft)".
- "View Warranty Details →" arrow bolded alone; other two links bold incl. arrow.
- Review texts contain typos ("Greta consumer service", "They customer support it's great", "out of there way", "took as about 8 hours", "Cant") — customer quotes.
- "See if you qualify" links to the homepage; all three "Learn More" links go to `#klarna`.

**H1 / headings**: exactly **one H1** on each product board (the product title). The other `<h1>` in the file is inside a JS string for the cart page (not rendered). Heading issues: "Get it delivered by" is an `<h2>`; "Need Assistance?" `<h2>`; accordion titles `<h2>`; wood accordion uses `<h4>` directly under `<h2>` (skips h3; composite uses h3); two consecutive H2s "BUILD NOW, PAY LATER" + "Flexible Payment Plans"; duplicate H2 "Product Details" (accordion + specs section); comparison first column has an empty `<h3>` (logo only); reviews/FAQ questions are not headings. Recommend: keep visual styles but render accordion/delivery/help titles as non-heading or h2/h3 in order — ask user since tags are part of 1:1.

**Fonts**: all Outfit (weights 300–800). Exception: Affirm wordmark span uses `font-family:affirm` and the `.aff` class loads the Affirm logo as a **CSS background image** (`/_blob/60f3…`) → must become an image setting.

**Off-palette colours used on product pages** (palette = #194636, white, greys, #EFF9F5): `#1B3D2F` rgb(27,61,47) subtitle & material borders; `#1B4D3E` rgb(27,77,62) video progress; `#3F7B6B` rgb(63,123,107) slider arrows; `#2B4F42`, `#1E4D3B`, `#2C594D`, `#3A6958`, `#122B21`, `#1B4332`, `#143528`, `#123327` (various green shades); `#E3EDE8` rgb(227,237,232) badge bg and `#e8f3ed` copy chip/success; `#A33429` rgb(163,52,41) sale timer bar; `#FF5A5F` rgb(255,90,95) WINTER price; `#52C41A` online dot; `#00B67A` Trustpilot bars (+ star colours #73CF11, #FFCE00, #FF8622, #FF5023); `#1E5FA6` T&C link; `#968068` rgb(150,128,104) CTA subtext; browns `#3E261A`, `#26170C`, `#4F453F`, `#ECE8E4`, `#F6F4F2`; error `#fdecea`/`#9c231b`/`#b3261e`; page bg `#F7F9FA`, eyebrow `#EEEEEB`. `#EFF9F5` itself is **not used** on product pages. Map all of these to CSS variables/colour settings; ask user whether the reds/coral/brown/blue stay.

---

## 9. All prices and sizes shown (check against a-diy.com)

The live store could not be fetched from this session (host blocked), so these must be checked manually.

Static values shown on boards: Wood 12 x 12 "$4,899.00", WINTER "$4,399.00", "$205"/mo; PSize 16 x 20 "$7,600.00"; Composite 12 x 12 "$5,700.00", "$5,200.00", "$238"/mo; Reserve wood "$4,399" / "$4,399.00", reserve composite "$5,400" / "$5,400.00", deposit "$250" / "$250.00"; Split wood "$4,899" → "$4,654" "Save $245", "$1,225/mo" "$817/mo" "$612/mo"; Split composite "$5,700" → "$5,415" "Save $285", "$1,425/mo" "$950/mo" "$713/mo". Cart drawer: "$500 OFF", "-$500.00".

Full price list hard-coded in the wireframe JS (`W`, `C`) with derived values (JS rules: WINTER = price − $500; promo hidden when wood price < $4,899 except 8 x 20; badge hidden < $4,000; Affirm = ceil(price/24); reserve deck price = WINTER price; split: full = round(price×0.95), n-pay = round(price/n)):


**Wood (K="wood")**

| Size | Series | Price | WINTER price (−$500) | Reserve "Deck Price" | Affirm /mo (ceil ÷24) | "Free Shipping included" badge | Pay in full (round ×0.95) | Save | Pay in 4 | Pay in 6 | Pay in 8 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 12 x 12 | Standard | $4,899.00 | $4,399.00 | $4,399 | $205 | shown | $4,654 | $245 | $1,225/mo | $817/mo | $612/mo |
| 12 x 18 | Standard | $5,969.00 | $5,469.00 | $5,469 | $249 | shown | $5,671 | $298 | $1,492/mo | $995/mo | $746/mo |
| 12 x 20 | Standard | $6,600.00 | $6,100.00 | $6,100 | $275 | shown | $6,270 | $330 | $1,650/mo | $1,100/mo | $825/mo |
| 12 x 24 | Standard | $7,299.00 | $6,799.00 | $6,799 | $305 | shown | $6,934 | $365 | $1,825/mo | $1,217/mo | $912/mo |
| 12 x 28 | Standard | $8,299.00 | $7,799.00 | $7,799 | $346 | shown | $7,884 | $415 | $2,075/mo | $1,383/mo | $1,037/mo |
| 16 x 16 | Standard | $6,299.00 | $5,799.00 | $5,799 | $263 | shown | $5,984 | $315 | $1,575/mo | $1,050/mo | $787/mo |
| 16 x 20 | Standard | $7,600.00 | $7,100.00 | $7,100 | $317 | shown | $7,220 | $380 | $1,900/mo | $1,267/mo | $950/mo |
| 16 x 24 | Standard | $8,999.00 | $8,499.00 | $8,499 | $375 | shown | $8,549 | $450 | $2,250/mo | $1,500/mo | $1,125/mo |
| 16 x 28 | Standard | $10,199.00 | $9,699.00 | $9,699 | $425 | shown | $9,689 | $510 | $2,550/mo | $1,700/mo | $1,275/mo |
| 6 x 12 | Compact | $3,699.00 | n/a (promo line hidden) | $3,699 | $155 | hidden (<$4,000) | $3,514 | $185 | $925/mo | $617/mo | $462/mo |
| 6 x 16 | Compact | $3,899.00 | n/a (promo line hidden) | $3,899 | $163 | hidden (<$4,000) | $3,704 | $195 | $975/mo | $650/mo | $487/mo |
| 6 x 20 | Compact | $3,999.00 | n/a (promo line hidden) | $3,999 | $167 | hidden (<$4,000) | $3,799 | $200 | $1,000/mo | $667/mo | $500/mo |
| 8 x 12 | Compact | $3,799.00 | n/a (promo line hidden) | $3,799 | $159 | hidden (<$4,000) | $3,609 | $190 | $950/mo | $633/mo | $475/mo |
| 8 x 16 | Compact | $3,999.00 | n/a (promo line hidden) | $3,999 | $167 | hidden (<$4,000) | $3,799 | $200 | $1,000/mo | $667/mo | $500/mo |
| 8 x 20 | Compact | $4,799.00 | $4,299.00 | $4,299 | $200 | shown | $4,559 | $240 | $1,200/mo | $800/mo | $600/mo |

**Composite (K="comp")**

| Size | Series | Price | WINTER price (−$500) | Reserve "Deck Price" | Affirm /mo (ceil ÷24) | "Free Shipping included" badge | Pay in full (round ×0.95) | Save | Pay in 4 | Pay in 6 | Pay in 8 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 12 x 12 | Standard | $5,700.00 | $5,200.00 | $5,200 | $238 | shown | $5,415 | $285 | $1,425/mo | $950/mo | $713/mo |
| 12 x 16 | Standard | $6,600.00 | $6,100.00 | $6,100 | $275 | shown | $6,270 | $330 | $1,650/mo | $1,100/mo | $825/mo |
| 12 x 20 | Standard | $8,600.00 | $8,100.00 | $8,100 | $359 | shown | $8,170 | $430 | $2,150/mo | $1,433/mo | $1,075/mo |
| 12 x 24 | Standard | $9,600.00 | $9,100.00 | $9,100 | $400 | shown | $9,120 | $480 | $2,400/mo | $1,600/mo | $1,200/mo |
| 12 x 28 | Standard | $10,299.00 | $9,799.00 | $9,799 | $430 | shown | $9,784 | $515 | $2,575/mo | $1,717/mo | $1,287/mo |
| 16 x 16 | Standard | $8,199.00 | $7,699.00 | $7,699 | $342 | shown | $7,789 | $410 | $2,050/mo | $1,367/mo | $1,025/mo |
| 16 x 20 | Standard | $10,199.00 | $9,699.00 | $9,699 | $425 | shown | $9,689 | $510 | $2,550/mo | $1,700/mo | $1,275/mo |
| 16 x 24 | Standard | $11,299.00 | $10,799.00 | $10,799 | $471 | shown | $10,734 | $565 | $2,825/mo | $1,883/mo | $1,412/mo |
| 16 x 28 | Standard | $12,799.00 | $12,299.00 | $12,299 | $534 | shown | $12,159 | $640 | $3,200/mo | $2,133/mo | $1,600/mo |

Rule reminder: "Deck sizes and prices must match the live store" — in Shopify these come from variants, not settings; the derived numbers above only need to match the formulas.

---

## 10. Shopify build plan (suggested)

### Templates
`product.json`, `product.reserve.json`, `product.split.json` — each: `main-product` + `outdoor-moments` + `image-with-text` + `video-feature` + `product-specs` + `multicolumn` + `video-carousel` + `comparison-table` + `reviews-wall` + `faq-tabs` + `consultant-cta`. Only `main-product` settings differ (`purchase_mode`).

### `main-product` blocks (order editable)
`trust_badges` (4 × icon image + text, desktop/phone position setting) · `rating` (from `product.metafields.reviews.rating` / `rating_count`, link) · `eyebrow` (text) · `title` (renders the single H1) · `subtitle` (text or `product.metafields.custom.subtitle`) · `price` (+ free-shipping badge, threshold setting $4,000, badge text/icon) · `promo_code` (code "WINTER", amount 500, eligibility rule: min price / excluded variants via variant metafield `custom.promo_eligible`, copy confirmation text "Copied!", duration 1800 ms) · `financing` (monthly divisor 24, Affirm logo image, toggle labels "Show more"/"Hide", 3 provider rows: logo image + text + link) · `material_switch` (step label, product references via `custom.material_siblings`, card image, show price toggle for reserve) · `variant_picker` (step label "Step 2: Choose Size (ft.)", series grouping by variant metafield `custom.series` = Standard/Compact, series labels, default open/closed, size thumbnail = variant image or `custom.size_image`) · `color_picker` (step label, swatch images via variant/option metafield — pending colour decision) · `reserve_form` (labels "Deck Price:", "Due Today", "$250", "Non-refundable Reservation Fee.", "Select Delivery Month", months-ahead = 12, agreement text, T&C page link, error text; month saved as line item property; deposit variant/product reference) · `payment_plans` (selling plan group from `product.selling_plan_groups`, labels, note text, pay-in-full discount display, ETA per plan from settings) · `delivery_estimate` (heading text, date range text or metafield, in-stock text, after-plan text) · `buy_buttons` (labels "Add to cart", "Sold out", spinner, error area, "More payment options" link) · `affirm_line` ("See if you qualify" link) · `sale_timer` (label "Winter Sale Ends in:", end datetime 2026-12-20 23:59 America/New_York, badge, colour) · `help_card` (heading, text, avatar image, phone from global settings, chat label) · `collapsible_tab` ×3 (title, content from `product.description` / metafields: `custom.product_details` rich text, page/metaobject for shipping & warranty, link label + URL) · `sticky_bar` (warranty/money-back texts as settings — pending fact check).

### Metafields / metaobjects
- Product: `custom.subtitle` (single line), `custom.eyebrow`, `custom.trust_badges` (metaobject list), `custom.material_siblings` (product list), `custom.product_details` (rich text — 3 versions above), `custom.purchase_mode`, `custom.delivery_estimate`, `custom.specs` (metaobject list: icon, title, text) and `custom.included` (metaobject list), `reviews.rating`, `reviews.rating_count`.
- Variant: `custom.series` (Standard/Compact), `custom.size_image`, `custom.promo_eligible`.
- Metaobjects: `faq_item` (question, answer, tab) + `faq_tab`; `review` (name, source Google/Trustpilot, stars, title, body, image/video, size); `video_story` (video, poster, caption title, caption text); `comparison_row`.
- Global (settings_schema): promo code/amount/end date, free-shipping threshold, phone, chat, Affirm/Klarna/Shop Pay logos, financing months.

### JSON-LD (product pages)
- `Product`: name = product.title, description = product.description (stripped), image = product.media, sku/mpn = variant.sku, brand "A-DIY", `offers` per variant (price = variant.price, priceCurrency USD, availability from variant.available, url = variant url, `priceValidUntil` from timer end only if a sale price is shown). Reserve template: offer should still describe the deck price, not the $250 deposit (or omit Offer and ask user).
- `AggregateRating` only from `reviews.rating`/`reviews.rating_count` (real review app data). Do **not** build it from the hard-coded "4.8 / 1,865" or from the Google/Trustpilot quote cards (third-party reviews are not eligible as self-served Product reviews).
- `FAQPage` from the FAQ metaobjects shown in the tabs (all tabs' Q&As, since all are in the DOM after load — or only the visible tab if lazy).
- `BreadcrumbList` (Home › Deck Kits › Wood Deck) — no visible breadcrumb in the wireframe; JSON-LD only, or ask user.
- Optional `VideoObject` for the "A Real Deck. Made Simple." video (needs name, thumbnail, uploadDate — only if real data exists).

### Reuse with other groups
`video-carousel`, `reviews-wall`, `faq-tabs`, `consultant-cta`, `image-with-text`, `multicolumn` are shared with Main, Consultation, Reviews, WhyADIY, State/City, FAQ, DeckKits — build once. The cart drawer (PAdded) belongs to the Header group.
