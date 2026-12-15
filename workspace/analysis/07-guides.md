# 07 — Guides and deck types: wireframe analysis

Scope: canvas group "9. Guides and deck types" (canvas y ≈ 151039). 13 desktop artboards (1440 px) + 13 phone artboards (390 px):
DeckVsPatio, RV, HowTo, WhyCustomers, CompositeVsWood, BuildRight, Floating, TypeMobile, TypeBackyard, TypeDIY, TypePatio, TypePrefab, TypePlatform (+ `M…` phone twins). `_2/_3` scroll-crops ignored.
canvas.json has no per-board notes for this group (only the group title note "9. Guides and deck types"). Board titles: Deck vs patio · RV decks · How to build your own deck · Why do customers choose A-DIY · Composite vs wood · Build it right, build it yourself · Floating deck kits · Deck kits for mobile homes · Backyard decks · DIY deck kits · Portable patio deck kits · Prefabricated DIY deck kits · Outdoor platform deck.

Method: text extracted from each base file's markup (between `</helmet>` and the `<script type="text/x-dc">` runtime); CSS values resolved from each file's inline `.q .cNN{}` rules (computed-style dump at 1440 / 390). All copy below is verbatim; `**…**` = `<strong>`, `_…_` = `<em>`, `<br>` = forced line break; `(link → X)` = the `href` in the wireframe (`X.dc.html` = the wireframe page it points to).

---

## 0. Executive summary

| # | Page (board) | Suggested Shopify template | Header/footer | Sections (data-sec, in order) | Shares with |
|---|---|---|---|---|---|
| 1 | TypeMobile, TypeBackyard, TypeDIY, TypePatio, TypePrefab, TypePlatform **and Floating** (7 pages) | ONE template `page.deck-type.json` (all 7 pages assigned to it; per-page copy from page metafields) | Header / Footer | intro → proof → kit → detail → ways → buying → cta → consultant_cta_banner | intro/detail/cta = Dawn **rich-text** layout (same markup as Contact/FAQ/Consultation `rich_text_*`); kit/ways/buying = Dawn **multicolumn** layout (≈ Consultation `multicolumn_*`); consultant banner = global (121 boards) |
| 2 | DeckVsPatio | `page.deck-vs-patio.json` | Header / Footer | hero → story → answer → compare → video_carousel → reasons → long_view → ground_level → foundation → kit → deck_cards → gallery → reviews → faq → consultant_cta_banner | video_carousel = home `video_carousel_Fe9ewP` (identical); gallery = home `real_life_gallery_cBDXVt` (identical); reviews = home `verified_reviews_wall_new_A44Cdr` (subset, other heading); deck_cards = home `comparison_cards_i9fVnQ` (without its heading/link); hero ≈ home `image_banner` |
| 3 | RV | `page.rv-decks.json` | Header / Footer | hero → story → layers → materials → video_carousel → steps → delivery → best → gallery → reviews → faq → consultant_cta_banner | video_carousel (same component, own heading); reviews = product-page reviews wall (99 cards, own heading); layers ≈ SizePage/SizeComp `layers` (struct 0.95); faq ≈ City `faq` (struct 0.85) and DeckVsPatio faq |
| 4 | HowTo | `page.landing-how-to.json` with **`"layout": "theme.landing"`** (no header/footer in wireframe) | **none** | single wrapper `how_to_build_deck_UgzKMb` containing ~16 sub-sections | shares its whole design system with WhyCustomers (same hero, top bar, split cards, steps, reviews, two-paths, FAQ, final CTA). Not used elsewhere. |
| 5 | WhyCustomers | `page.landing-why-customers.json`, `"layout": "theme.landing"` | **none** | single wrapper `why_customers_choose_adiy` (~13 sub-sections) | as above (HowTo) |
| 6 | CompositeVsWood | default `page.json` (main-page renders `page.content`; table lives in the page body) | Header / Footer | main → consultant_cta_banner | `main` = generic page/article body (67 boards: Article*, Policy*, Blog…) |
| 7 | BuildRight | default `page.json` | Header / Footer | main → consultant_cta_banner | same as above |

H1 count: exactly 1 `<h1>` on every desktop and phone board (26/26). All fonts are `Outfit` (one runtime fallback string in `wf.css`: `Outfit,'Century Gothic',system-ui,sans-serif` — not used by these boards' inline CSS).

Desktop vs phone copy is word-for-word identical on every page, except: DeckVsPatio phone drops the "What matters" column caption; RV phone adds hotspot numbers "1"–"5" on the exploded-view image and the review wall shows two fewer "Read More" buttons.

---

## 1. The seven "deck type" pages (TypeMobile, TypeBackyard, TypeDIY, TypePatio, TypePrefab, TypePlatform, Floating)

### 1.1 Diff result — what varies vs what is fixed

Text diff of all seven desktop boards against TypeMobile: **only 5 strings differ per page** — the H1, the two intro paragraphs, the `detail` H2 and the `detail` paragraph. Everything else (proof ticker, kit cards, ways cards, buying cards, cta, consultant banner) is byte-identical. CSS diff (ignoring auto-sized widths/heights): 0 differences on all 7 desktop boards and on MTypeBackyard/MTypeDIY/MTypePrefab/MTypePlatform; MTypePatio and MFloating differ only by class renumbering caused by different line wrapping (same values). Phone copy = desktop copy.

→ Build ONE template; per-page content from page metafields (or a `deck_type` metaobject referenced by the page):

| Variable field | Suggested metafield (page) | Type |
|---|---|---|
| H1 | `custom.type_h1` (fallback `page.title`) | single_line_text |
| Intro paragraph 1 & 2 | `custom.type_intro` | rich_text (2 paragraphs) |
| Detail H2 | `custom.type_detail_heading` | single_line_text |
| Detail paragraph | `custom.type_detail_body` | rich_text |

Per-page values (verbatim):

| Page | H1 | Intro ¶1 | Intro ¶2 | Detail H2 | Detail ¶ |
|---|---|---|---|---|---|
| TypeMobile | DIY Deck Kits for Mobile Homes | Mobile and manufactured homes are usually best served by a freestanding deck. Rather than attaching a ledger to the home, the deck carries its own load on its own foundation, which keeps the structure independent of the building. | A-DIY kits are freestanding by design. They arrive with the lumber cut to length, galvanized hardware, Tuff Block foundations and instructions, and assemble in 8 to 16 hours with a standard power drill. | Height, steps and access | Kits ship ready to assemble at 15 to 17 inches off the ground. Where the door sits higher, longer post kits with bracing raise the frame; digging a few inches under the footings lowers it. Step units are available separately to bridge the remaining height. |
| TypeBackyard | Backyard Decks: Pro-Grade DIY Deck Kits | A backyard deck is the single change that makes the rest of the yard usable. The hard part has never been wanting one — it is the quotes, the timelines and the assumption that you need a crew to get a structural deck built properly. | A-DIY is a pre-engineered backyard deck kit. The structural design, the cut list and the hardware are worked out before the pallet leaves the warehouse, so what arrives is a deck to assemble rather than a pile of lumber to figure out. A standard build takes 8 to 16 hours with a power drill, and costs 30 to 50% less than hiring a contractor. | Sizing a backyard deck | Start from what the space is for. A seating and grill area works at 12 x 20; a full outdoor room reads better at 16 x 20 or larger. Kits ship ready to assemble at 15 to 17 inches off the ground, and the height is adjustable — longer post kits with bracing raise it, and digging a few inches where the footings sit lowers it. |
| TypeDIY | DIY Deck Kits: Backyard, Floating, RV, Portable and More | A DIY deck kit is a complete, pre-engineered deck delivered to your door: lumber cut to length, galvanized hardware, foundation blocks and instructions, with the structural design already solved. | That is the difference between a kit and a materials list. There is no cutting, no measuring and no span calculation on site — a standard build takes 8 to 16 hours with a standard power drill, and the system is engineered for 15,000+ lbs. | Which kit suits which space | Backyard and patio decks are the most common: a freestanding platform at 15 to 17 inches that turns unused lawn into a room. Floating and ground-level decks suit flat spaces where you do not want to attach to the house. Mobile home, RV and seasonal sites usually want the same freestanding approach, sized to the pad rather than the building. Every kit uses the same structural system; what changes is the footprint and the finish. |
| TypePatio | Portable Patio Deck Kits | A patio deck kit turns a slab, a gravel pad or a flat stretch of lawn into a finished outdoor room, without pouring concrete or hiring a crew. | The deck is freestanding and rests on Tuff Block foundations, so nothing attaches to the house. Boards arrive cut to length, the hardware is galvanized and corrosion-resistant, and a standard build takes 8 to 16 hours with a power drill. | Over an existing patio | A kit can sit over an existing slab as long as the surface drains and the blocks bear evenly. Kits ship at 15 to 17 inches off the ground; where a slab raises the starting height, shorter footings or a shallow dig under the blocks bring it back down. |
| TypePrefab | Prefabricated DIY Deck Kits | Prefabricated means the engineering happens before the delivery, not on your lawn. Spans, joist spacing, beam sizing and the cut list are all resolved in advance, and the components arrive prepared for assembly. | In practice that removes the two things that make deck building hard: the structural maths and the cutting. 6 x 6 beams, 2 x 8 joists at 13 to 14 inches on centre to meet standard deck codes, 5.5-inch pre-sealed boards, galvanized hardware — assembled with a power drill in 8 to 16 hours. | Prefabricated versus a materials list | A materials list leaves you to design the frame, calculate the spans, buy the right lumber and make every cut. A prefabricated kit hands you the finished design and the parts to match it. The trade is flexibility for certainty: the footprint is chosen from set sizes, and everything inside it is already solved. |
| TypePlatform | Outdoor Platform Decks | A platform deck is a low, freestanding deck that sits close to grade — no railings required at standard heights, no attachment to the house, and no complex framing. | A-DIY platform kits ship ready to assemble at 15 to 17 inches off the ground on Tuff Block foundations. The boards are cut to length, the hardware is galvanized, and the structure is engineered for 15,000+ lbs. | Where a platform works best | Platform decks suit flat or gently sloping ground: a seating area away from the house, a landing for a hot tub or sauna, or a level surface over a patch of lawn that never grew well. Because nothing attaches to the building, the deck can go where the space is rather than where the wall is. |
| Floating | Floating Deck Kits — Freestanding, No Attachment to the House | A floating deck is freestanding: it rests on its own foundation rather than being ledger-attached to your home. That avoids cutting into the siding, and it keeps the structure independent of the building. | A-DIY floating deck kits ship with Tuff Block foundation blocks, so the deck sits on its own footings at 15 to 17 inches off the ground. The lumber is cut to length, the hardware is galvanized, and the whole thing assembles with a power drill in 8 to 16 hours. | Ground that is not perfectly flat | Even if your yard is not level, the deck can be. Cut the posts to bring the frame true, and on slightly uneven ground use gravel or cement tiles under the posts to even out the height. For steeper grades, talk to the support team before you order. |

Fixed (template-level section settings, identical on all 7): proof ticker items, "What arrives in the box" cards, "Three ways to build a deck" cards, "Delivery, warranty and payment" cards, "Ready to plan your deck?" cta, consultant banner.

### 1.2 Sections in order (TypeMobile shown; fixed copy is the same on all 7)

Page background: `.q` base = `#F7F9FA`, body text Outfit 18px / 32.4px, letter-spacing .6px, colour `rgba(18,18,18,.75)`. Container pattern (desktop): section 1440 → inner 1400 (margin 0 20px) → padding 0 50px → 1300 content.

**1) `intro`** — Dawn rich-text layout, page H1.
- **H1**: DIY Deck Kits for Mobile Homes
- (p) Mobile and manufactured homes are usually best served by a freestanding deck. Rather than attaching a ledger to the home, the deck carries its own load on its own foundation, which keeps the structure independent of the building.
- (p) A-DIY kits are freestanding by design. They arrive with the lumber cut to length, galvanized hardware, Tuff Block foundations and instructions, and assemble in 8 to 16 hours with a standard power drill.
- Desktop: card bg `#F7F9FA` (no visible shadow: `rgba(18,18,18,0)` 0 4px 5px), padding 64px top / 36px bottom; text column 780px centred (`justify-content:center`, text-align left); H1 56px / 72.8px, weight 700, `#121212`, letter-spacing normal; 20px gap to body; paragraphs 18px/32.4px with 18px between.
- Phone: outer padding 0 15px; card 360px, border-colour `rgba(18,18,18,.1)` style solid (no width given in dump — verify; desktop has none), padding 48px/27px; text column 280px with 40px side margins; H1 34px / 44.2px 700.

**2) `proof`** — infinite horizontal ticker (marquee). Track is the 6 items rendered twice (static frame shows `transform: matrix(...,-379.314,0)` mid-scroll → continuous scroll animation).
- (span) Professionally engineered system
- (span) Assembles in 8 to 16 hours
- (span) Engineered for 15,000+ lbs
- (span) 5-year structural warranty
- (span) Ships nationwide in 10 to 14 business days
- (span) Sourced and manufactured in the USA
- Desktop: full-bleed 1440, bg `#F5F3EE`, text `#4A554A`, height 57.19px, padding 16px 0, white-space nowrap, overflow hidden; item group gap 50px, padding-right 50px; item 14px / 25.2px, weight 600, letter-spacing .7px, uppercase, 12px icon gap (no icon markup present).
- Phone: 13px / 23.4px, letter-spacing .65px, gap 28px, item gap 8px, height 55.39px.
- Hover rules in source (`.ch3_19:hover .ch3_21>i[data-ps]{scaleX(1)}`) target non-existent underline elements — capture artefacts; treat as no hover.

**3) `kit`** — multicolumn, 3 cards.
- **H2**: What arrives in the box
- **H3**: Engineered lumber, cut to size
- (p) Every board arrives cut to length. Wood kits use Grade 1 Southern Yellow Pine, kiln-dried and pressure-treated so it resists warping, cracking and moisture. Composite kits use a blend of wood fibres and recycled plastics.
- (p) 6 x 6 beams carry the load, 2 x 8 joists sit 13 to 14 inches on centre to meet standard deck codes, and 5.5-inch pre-sealed boards finish the surface.
- **H3**: Hardware and foundation included
- (p) Galvanized, corrosion-resistant screws and brackets come in the box, along with Tuff Block foundation blocks. There is no separate parts list to source and no trip to the lumber yard.
- (p) The deck is engineered for 15,000+ lbs and ships ready to assemble at 15 to 17 inches off the ground.
- **H3**: Instructions built for one person
- (p) A standard power drill is the only tool you need. There is no cutting and no measuring on site.
- (p) Every kit ships with step-by-step instructions and access to the 3D instructional app, which walks you through the build one component at a time.
- Desktop: section bg `#F7F9FA`, padding 36px 50px; title row margin-bottom 30px; H2 40px / 52px 600 `#121212`; cards: flex row gap 8px, each 427.95px, bg white + `linear-gradient(rgba(18,18,18,.04))` overlay (≈ `#F5F5F5`), no radius, padding 25px; H3 28px / 42px 500 `#121212`; 10px gap; body 18/32.4.
- Phone: padding 27px 0, title row padding 0 15px; H2 28px / 36.4px 600; cards stack (flex-wrap) gap 4px, 360px wide, 1px-style border `rgba(18,18,18,.1)`; H3 22px / 33px 500.
- Source has `.ch4_19:hover .ch4_25{transform:rotate(180deg)}` (rotates the first card's H3 on hover) — almost certainly a capture artefact of an icon rule; confirm before building.

**4) `detail`** — rich-text (varies per page, see table).
- Desktop: card bg `#F7F9FA`, padding 36px 0; H2 40px / 52px 600; 20px gap; 780px column.
- Phone: padding 27px 0; H2 28px / 36.4px; 280px column.

**5) `ways`** — multicolumn, 3 cards (same styles as `kit`).
- **H2**: Three ways to build a deck
- **H3**: Hire a deck contractor
- (p) A contractor handles design, materials, permits, foundation, construction and cleanup. It is the right answer for a complex build, and it is the most expensive: you are paying a premium for time and labour, and timelines run to weeks.
- **H3**: Build from raw materials
- (p) Buying lumber, hardware and decking separately gives you the lowest upfront cost and the most work. You own the design, the measurements, every cut and the structural layout — typically across several weekends.
- **H3**: Use an engineered deck kit
- (p) A-DIY sits between the two. The structural design is already done and the components arrive prepared for assembly, so a standard build takes 8 to 16 hours and costs 30 to 50% less than hiring a contractor.

**6) `buying`** — multicolumn, 3 cards (same styles).
- **H2**: Delivery, warranty and payment
- **H3**: Delivery
- (p) Kits ship via LTL ground freight anywhere in the United States, typically arriving within 10 to 14 business days. The carrier contacts you to schedule curbside delivery.
- **H3**: Warranty
- (p) Wood kits carry a 5-year structural warranty. Composite kits carry a 25-year warranty that covers the structure as well as staining and fading on the boards.
- **H3**: Paying over time
- (p) Financing is available through Affirm, Klarna and Shop Pay, with $0 down and 0% interest options over terms of up to 24 months. Financing is subject to credit approval; terms and conditions apply.

**7) `cta`** — rich-text, centred.
- **H2**: Ready to plan your deck?
- (p) Book a free design consultation and an A-DIY specialist will size the deck to your space, or browse the kits and pick your size and finish.
- Desktop: padding 44px top / 64px bottom, text-align center, H2 40/52 600. Phone: padding 33px / 48px, H2 28/36.4.
- NOTE: no button exists in this block, although the copy says "Book a free design consultation … or browse the kits". Leave as is (flag below); give the section optional button settings that default to empty.

**8) `consultant_cta_banner_qfpJDQ`** — global banner (see §8).

Interactions: marquee ticker; consultant button hover (black bg, green glow, translateY(-2px)); no accordions, no images on these pages.

---

## 2. DeckVsPatio (Deck vs patio)

Template `page.deck-vs-patio`. Board 1440×6094; phone 390×6381. Colour language of this page: dark green `#12352A` / `#194636`, tan `#C4A484`, warm grey `#F6F4F2`, mint `#EDF3F0`, body text `#4F453F`.

**1) `hero`** — full-bleed image banner with overlay, page H1.
- [img] alt="A-DIY composite deck beside a stone patio with lounge seating"
- **H1**: Patio vs Deck: The Difference Between a Deck and a Patio & How to Decide
- (p) A patio covers the ground. A deck gives you a level, dry outdoor living space that starts at your back door, and its upkeep stays on the surface where you can see it. Here’s how a deck and a patio compare on build, maintenance, durability and resale value.
- (a) Explore A-DIY Deck Kits (link → DeckKits.dc.html)
- Desktop: margin-top 20px, bg `#12352A` behind image, height 992.8px, padding 199.68px 0, image `object-fit:cover` 1440×992.8; content width 1360 (margin 0 40px), column gap 28px; H1 84px / 85.68px 700 white; p 22px / 34.1px `#EDF3F0`; button pill (radius 999px) white bg, text `#194636`, 17px/20.4px 500, padding 18px 32px; hover bg `#EDF3F0`.
- Phone: padding 80px 0, margin-top 12px, image 390×667.8, H1 42px / 42.84px.

**2) `story`** — image + text split.
- [img] alt="A-DIY wood deck with steps that meets the back door"
- (p) It starts at the back door
- **H2**: It starts with one small moment: coffee in hand, back door open, stepping out into your own backyard.
- (p) For a lot of homes, that moment never feels quite right. The door sits a step too high above the lawn. The yard tilts toward the fence. The grass stays soft for days after rain. So the chairs stay folded, and the backyard waits for a better day.
- (p) A patio has to be dug into that ground to fix it. A deck simply rises above it, meeting your door so your first step lands on a level, dry floor. It’s there for the slow morning coffee, the long summer dinner and the evening you didn’t plan to stay out so late, season after season.
- Desktop: bg `#F6F4F2`, padding 140px 0; grid 635.67 / 620.66, gap 103.68px; image card radius 32px, `box-shadow: rgba(18,51,41,.12) 0 18px 40px`, image 599.67×674.6, behind it a tan offset block `rgba(196,164,132,.3)` opacity .62 offset 36px; eyebrow 14px/18.2 600 uppercase ls 1.96px `#3A6958` with a 3A6958 rule before it; H2 48px/55.2 600 `#194636`; body 19.968px/31.95; final paragraph has a 2px-radius tan vertical bar (`#C4A484`) and text `#20221D` 500.
- Phone: padding 64px 0, single column 350px, gap 40px, image 332×373.5, H2 30px/34.5.

**3) `answer`** — dark rounded box with three verdict chips.
- **H2**: Deck or patio: which is better for your backyard?
- (p) **For most backyards, a deck is the more reliable long-term choice.** Choose a deck if your yard slopes, your door sits above the ground, the soil holds water, or you want upkeep you can plan for. Choose a patio if your yard is flat, firm and drains well, and you want a hard surface at ground level. Like the low look of a patio? A ground-level deck gives you both.
- (li) Deck
- (li) Slopes, raised doors, damp soil
- (li) Ground-level deck
- (li) The best of both
- (li) Patio
- (li) Flat, firm, dry ground
- Desktop: section bg white, padding 120px 0; box padding 72px, radius 36px, bg `#12352A`, shadow `rgba(18,51,41,.14) 0 24px 60px`, gap 72px; H2 48px/53.76 700 white; p 19px/31.35 `#D7E3DD` with strong lead 22px/36.3 600 white; chips: padding 22px, radius 20px, gap 18px, 24px icon in 14px-radius tile. Chip 1 bg white (label `#3A6958` 12px uppercase ls 1.44, value 19px `#194636`), chip 2 bg `#C4A484` (label `#4F3A25`, value `#12352A`), chip 3 bg `rgba(255,255,255,.06)` (label `#C4A484`, value white).
- Phone: padding 56px 0, H2 30px/33.6.

**4) `compare`** — 3-column comparison table with photo headers and a "VS" badge.
- **H2**: Deck vs. Patio: What Works Best for Your Backyard?
- (p) From installation and maintenance to durability and cost, see how decks and patios compare and why a deck may be the better fit for your backyard.
- (div) What matters
- [img] alt="A-DIY composite deck with a pergola"
- (span) Built up
- (span) Deck
- (span) Wood or composite boards on a frame and footings
- [img] alt="Flagstone patio with outdoor chairs"
- (span) Laid down
- (span) Patio
- (span) Pavers, concrete or stone laid on the ground
- (span) Best yard
- (p) Slopes, dips, raised doorways and soggy ground
- (p) Flat, firm, well-drained ground
- (span) Height
- (p) Built to meet your door threshold
- (p) Sits at ground level, often a step down
- (span) After it rains
- (p) Water drains between the boards and furniture stays off wet soil
- (p) Needs the right slope and base so water doesn’t pool
- (span) Underfoot
- (p) Softer wood or composite boards
- (p) Hard stone, brick or concrete
- (span) What the build involves
- (p) Footings, a frame and boards, so the yard stays as it is
- (p) Excavation and a compacted gravel base, then pavers or concrete
- (span) Upkeep
- (p) Wood: clean and reseal every 2–3 years. Composite: wash once or twice a year
- (p) Pavers: weed and re-sand joints; sunken spots mean lifting stones to rebuild the base. Concrete: reseal and patch cracks
- (span) Lifespan
- (p) Wood: 20+ years with resealing. Composite: 25–30 years
- (p) Pavers: 30–50 years. Concrete: 25–50 years, if the base holds
- (span) Adding on later
- (p) Add steps or railings when you’re ready
- (p) Concrete is permanent; pavers have to be lifted and relaid
- (span) Resale data
- (p) Wood deck recouped 94.9% of its cost; composite 88.5% (2025 Cost vs Value)
- (p) 50% return, drops as the patio gets older.
- (span) Doing it yourself
- (p) With an A-DIY kit, the only tool you need is a drill
- (p) Heavy digging, hauling and compacting
- (span) VS
- (p) The takeaway
- (p) If your yard is flat and dry, a patio does the job. If it slopes, sits low, stays wet, or you want a true outdoor room, a deck is the better backyard.
- (a) Explore A-DIY Deck Kits (link → DeckKits.dc.html)
- (button) Ask a Deck Specialist
- Desktop: bg `#F6F4F2`, padding 140px 0, gap 56px; H2 56px/61.6 700 `#194636` centred; table card radius 32px white, shadow `rgba(18,51,41,.08) 0 24px 60px`; grid columns 321.1 / 519.4 / 519.5; photo headers 339.8px tall with pill tags (tan / white), title 43.968px 700; row label cell padding 24px 20px 24px 36px with 20px icon in 12px-radius tile `#F6F4F2`, label `#194636` 600; deck cell bg `#EDF3F0`, 17px/25.5 500 `#20221D` with 22px check icon; patio cell 17px/25.5 with 20px icon; "VS" circle white, shadow `rgba(18,51,41,.2) 0 6px 18px`, 16px 700 `#194636`. Takeaway bar: padding 40px 40px 40px 48px, radius 28px, bg `#194636`; eyebrow 13px `#C4A484` uppercase; text 24px white; buttons pill 16px 600 padding 16px 28px (white / transparent-outline).
- Phone: padding 64px 0, H2 32px/35.2; table becomes 2 columns (175/175), photo headers 175×200, title 28px; each row label becomes a full-width band (bg `#F6F4F2`, padding 14px 16px) above the two value cells; "What matters" caption removed.
- Hovers: "Explore A-DIY Deck Kits" → bg `#EDF3F0`; "Ask a Deck Specialist" → bg white, text `#194636`. The button opens chat (`#chat` behaviour in runtime).

**5) `video_carousel`** — shared component (identical to home `video_carousel_Fe9ewP`).
- **H2**: Every Deck Has a Story
- (p) From the first piece coming together to your new favorite place, see the A-DIY experience through the people who’ve built it.
- 16 video cards (autoplay muted loop when in view, play/pause + mute buttons, progress bar), prev/next arrows. Desktop: bg white, padding 56px 0; H2 40px/46 600 `#1C1B18`; cards 310×540, radius 12px, gap 20px; progress `rgba(27,77,62,.42)` track / `#1B4D3E` fill. Arrow hover: bg `#1B4D3E`, white icon. Phone: padding 42px 0 60px, H2 28px/32.2, cards 270×490.

**6) `reasons`** — 6 numbered image cards on dark green.
- **H2**: Six reasons homeowners choose a deck over a patio
- (p) A deck isn’t just a different surface. It solves the problems a yard hands you, and it gives your outdoor living space the shape of a real room.
- [img] alt="A-DIY customer deck sitting level on uneven, rocky ground"
- (li) 01
- **H3**: Level on any ground
- (p) Footings set the height, not the dirt. Slopes, dips and uneven lawns stop being a problem.
- [img] alt="A-DIY customer deck built to the back door with steps and railings"
- (li) 02
- **H3**: Step straight outside
- (p) A deck can meet your door threshold, so indoors and outdoors feel like one floor.
- [img] alt="A-DIY customer deck raised above a gravel drainage border"
- (li) 03
- **H3**: Dry after the rain
- (p) Boards sit above the soil and let water drain through, so you’re not waiting for the ground to dry out.
- [img] alt="Sealed A-DIY customer wood deck beside a gravel path"
- (li) 04
- **H3**: Upkeep you can plan
- (p) Wear stays on the surface: wash composite, reseal wood every 2–3 years. No lifting stones or rebuilding a base.
- [img] alt="A-DIY customer deck set up as an outdoor lounge"
- (li) 05
- **H3**: A room, not a slab
- (p) A raised edge, steps and railings give the space shape, the way walls give shape to a room.
- [img] alt="Home with an A-DIY customer deck, steps and railing"
- (li) 06
- **H3**: Value buyers notice
- (p) In the 2025 Cost vs Value report, a wood deck addition recouped 94.9% of its cost at resale nationally.
- Desktop: bg `#194636`, padding 140px 0; H2 56px/61.6 700 white; intro 22px/34.1 `#EDF3F0`; grid 3 × 437.3, column-gap 24px, row-gap 56px; card radius 24px bg `#22513F`, image 280px tall cover; body padding 32px 32px 36px; number 15px 600 `#C4A484` ls 1.5px; H3 25.92px 600 white; p 17px/26.35 `#D7E3DD`.
- Phone: padding 64px 0, H2 32px/35.2, 1 column 350px gap 24px, images 350×220.

**7) `long_view`** — patio vs deck at year 10 (two panels with 2×2 image tiles) + bottom-line banner + sources.
- (p) The long view
- **H2**: 10 Years Later: Deck vs. Patio
- (p) Both can still be standing at year 10. What separates a paver or concrete patio from a backyard deck is how each one ages, and where the work happens when something needs fixing.
- (span) Common by year 10
- **H3**: The patio at year 10
- [img] alt="Paver patio with sunken, uneven stones"
- **H4**: Sinking, uneven pavers
- (p) The base settles or washes out, leaving trip edges.
- [img] alt="Weeds growing between patio pavers"
- **H4**: Weeds in the joints
- (p) Seeds take root in the joint sand and return every season.
- [img] alt="Rainwater pooling on a paver patio"
- **H4**: Water pooling
- (p) Low spots form as the base shifts, so rain sits on top.
- [img] alt="Frost-heaved patio pavers in winter"
- **H4**: Freeze-thaw heave
- (p) Water in the base freezes, expands and lifts the stones.
- (span) With routine care
- **H3**: The deck at year 10
- [img] alt="A-DIY composite deck, customer photo"
- **H4**: Composite still looks new
- (p) Capped boards resist fading and stains, backed by a 25-year board warranty.
- [img] alt="Close-up of a sealed pressure-treated A-DIY deck"
- **H4**: Wood: weathered, not worn out
- (p) A clean and reseal every 2–3 years keeps the color and sheds water.
- [img] alt="Deck frame on Tuff Block footings"
- **H4**: Frame stays above the soil
- (p) Footings keep it off the ground; a yearly check keeps it level.
- [img] alt="Customer composite deck ready for steps and railing"
- **H4**: Ready for what’s next
- (p) Add steps or railings whenever you’re ready.
- (p) The bottom line
- (p) A patio’s repairs happen underground. <br> A deck’s upkeep stays on the surface.
- (p) Build the deck you’ll still love in ten years. A-DIY composite kits come with a 25-year board warranty.
- (a) Explore Composite Deck Kits (link → ProductComposite.dc.html)
- (a) Explore Wood Deck Kits (link → ProductWood.dc.html)
- (p) Sources: NAHB Study of Life Expectancy of Home Components; InterNACHI Standard Estimated Life Expectancy Chart; JLC 2025 Cost vs. Value report (national averages). Lifespans vary with climate, installation and upkeep.
- Desktop: bg white, padding 140px 0, gap 40px; eyebrow `#C4A484`; H2 56px 700 **`#000`**; intro `#4D4D4D`; two panels 664px each, gap 32px, padding 32px, radius 28px; patio panel bg `#F2F1F0` (tag `#C4A484`), deck panel bg `#22513F` (tag `#EDF3F0`/`#194636`); panel H3 32px/36.8 700; tiles 286–287×220 radius 16px; H4 20px/25 600; p 16px/23.2. Bottom-line banner: padding 44px 56px, radius 28px, bg `#E9C8A7` with full-width background image (1360×237, alt ""), eyebrow 14px uppercase, text 32px/38.4 700; two pill buttons (white / `rgba(255,255,255,.2)`), hover `#EDF3F0` / black. Sources 13px centred black.
- Phone: padding 64px 0, H2 32px; panels stack (350px), tiles 1 column 306–308×220; banner image 350×436.75.

**8) `ground_level`** — 50/50 image + text on dark green.
- [img] alt="Ground-level floating composite deck kit sitting just above the lawn"
- (p) Ground-level (floating) deck vs patio
- **H2**: Love the low look of a patio? Meet the ground-level deck.
- (p) A ground-level, or floating, deck sits just above the grass on footings instead of being dug into it. You keep the relaxed, close-to-the-yard feel people love about patios, and gain a flat, drained, finished floor. It’s also the easiest kind of deck to build yourself.
- **H3**: Already have a concrete patio?
- (p) A low deck can often sit over a sound, well-drained slab. Check it isn’t cracked or heaving, and that your local code allows it.
- (a) Explore Floating Deck Kits (link → Floating.dc.html)
- Desktop: bg `#194636`, grid 720/720; image 720×1153.6 cover; text padding 120px 240px 120px 120px, gap 28px; eyebrow `#C4A484`; H2 52px/57.2 700 white; p 19.968px `#EDF3F0`; inset box padding 24px radius 16px `rgba(255,255,255,.08)`, H3 18px 600 white, p 16px `#D7E3DD`; pill button white/`#194636` (hover `#EDF3F0`).
- Phone: single column, image 390×300.

**9) `foundation`** — heading + one large diagram image (text is inside the image).
- (p) The foundation makes the difference
- **H2**: Why a patio starts with digging, and a deck doesn’t
- (p) Both give you outdoor space, but they’re built very differently. A patio is set into the ground, which means digging, gravel, and prep work. An A-DIY deck is built on footings above the soil, so your yard stays intact and the process is simpler.
- [img] alt="Diagram comparing a patio and an A-DIY deck. A patio is set into the ground: dig it out, build a gravel and sand base, then lay pavers or concrete. An A-DIY deck is built on top of it: deck surface, engineered frame, joists and beams on Tuff Block footings above ground. No digging, a faster build (typically 8–16 hours with 2 adults) and less mess. In one line: a patio changes your ground; a deck sits on top of it." (link → DeckKits.dc.html)
- Desktop: bg `#F6F4F2`, padding 140px 0; H2 56px 700 `#194636`; diagram 1360×906.6 positioned top −172.6px (cropped in a frame), the whole image is a link to DeckKits. Phone: diagram 350×233.3 (top −44.4px).

**10) `kit`** — 3 numbered steps + image.
- (p) Meet the A-DIY deck kit
- **H2**: A deck, without waiting on a contractor
- (p) A-DIY ready-to-assemble (prefab) deck kits are professionally engineered so homeowners can build a solid, beautiful deck themselves. Every kit arrives with the framing, boards, hardware, footings and a custom drill bit, so the only tool you bring is a drill.
- (li) 1
- **H3**: Choose your deck
- (p) Pick kiln-dried pressure-treated wood or low-maintenance composite. Talk it through with our team if you like.
- (li) 2
- **H3**: It arrives at your door
- (p) Ships across the continental US, typically in 10–14 business days. Follow every stage in My A-DIY Hub.
- (li) 3
- **H3**: Build it with a drill
- (p) Follow the step-by-step guide. If you get stuck, call or chat with us.
- [img] alt="A-DIY pressure-treated deck kit assembled by a homeowner"
- Desktop: bg white, padding 140px 0; grid 632/632 gap 96px; eyebrow `#3A6958`; H2 56px 700 `#194636`; numbered circles bg `#194636` white 600; step H3 22px/28.6 600 `#194636`; p 17px/26.35; image 632×613.2 radius 24px. Phone: 1 column 350px, H2 32px, image 350×339.6.

**11) `deck_cards`** — 2 product cards (shared with home `comparison_cards_i9fVnQ`, which additionally has the heading "A real deck, engineered to come together." and link "In-Depth Deck Comparison →" — make heading/link optional settings).
- (span) maintenance
- **H3**: Wood Deck Kit
- (span) From
- (span) $3,699.00
- (p) Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried.
- (a) Shop Now → (link → ProductWood.dc.html)
- (span) Built To Resist The Elements
- (span) Naturally Beautiful
- (span) Engineered for Strength
- (span) 5-Year Structural Warranty
- [img] alt="Wood Deck Kit" (link → ProductWood.dc.html)
- (span) LOW MAINTENANCE
- **H3**: Composite Deck Kit
- (span) From
- (span) $5,700.00
- (p) Engineered For Lasting Beauty.
- (a) Shop Now → (link → ProductComposite.dc.html)
- (span) 25-Year Warranty
- (span) Sustainability
- (span) Stain and Fade Resistance
- (span) barefoot Friendly
- [img] alt="Composite Deck Kit" (link → ProductComposite.dc.html)
- Desktop: bg `#F7F9FA`, padding 36px 0; cards flex gap 20px, radius 16px, card 1 white, card 2 `#EBECEB`; badge 10px uppercase ls 1px on `#1B4D3E` (card 1 badge text "maintenance" is rendered with `opacity:0` — invisible spacer); H3 26px/33.8 **400** `#121212`; price row 16px; button `#1B4D3E` radius 6px padding 10px 25px 14px (hover black + green glow, translateY(-2px)); 4 feature icons grid (112.5px cols, 10px gap) with 10px/12px `#333` labels `text-transform:capitalize` ("barefoot Friendly" therefore renders "Barefoot Friendly"); product image at bottom with 16px bottom radii.
- Prices must come from the products (`product.price_min`), not settings: wireframe shows Wood "From $3,699.00" and Composite "From $5,700.00" (matches the wireframe runtime price table: wood 6 x 12 = 3699, composite 12 x 12 = 5700). Verify on live store.
- Phone: padding 27px 0; feature grid 4 × 74.6px.

**12) `gallery`** — shared "A-DIY, in real life" mosaic (identical to home `real_life_gallery_cBDXVt`).
- **H2**: A-DIY, in real life
- (p) TAG US @decks
- [img] alt="Backyard deck by a lake shore with patio furniture"
- [img] alt="Freestanding A-DIY pressure-treated wood deck beside an Airstream trailer"
- [img] alt="Pressure-treated wood deck on footings in a high-desert landscape"
- [img] alt="Freestanding wood deck with chaise lounges on artificial turf"
- [img] alt="Stained wood deck under a timber gazebo with outdoor seating and planters"
- [img] alt="Gray composite deck with steps along a gravel path in a landscaped yard"
- [img] alt="Small wooden sauna on a freestanding pressure-treated wood deck"
- [img] alt="Elevated pressure-treated wood deck with railing and wide stairs behind a gray house"
- [img] alt="Stained wood deck with rocking chair and steps among hydrangeas"
- [img] alt="Wood deck with railing and steps beside a gray cottage in the woods"
- [img] alt="String-lit backyard deck and gazebo glowing at night"
- [img] alt="Homeowner standing on a large composite deck built on a wooded slope"
- [img] alt="Raised red-stained deck with pergola frame and benches on a turf backyard"
- [img] alt="Backyard deck under a navy hardtop gazebo with outdoor sofa set"
- (button) LOAD MORE
- 14 images in two 7-image blocks (featured 2×2 tile left, then right). Desktop: H2 40px/48 600 `#111`; sub 16px uppercase ls .5px `#666`; grid 5 cols × 250.4px, gap 12px, featured 512.8². Hover: image scale(1.03). Click opens lightbox (prev/next/close). "LOAD MORE" button: padding 12px 32px, radius 8px, bg **`#EFF9F5`**, 14px black; hover black/white; appends more blocks. Phone: 2 cols × 176px, featured 360², gap 8px, H2 28px.

**13) `reviews`** — shared verified reviews wall (home `verified_reviews_wall_new_A44Cdr`; same cards minus three).
- H2: "The Deck Gets The Compliments. The Experience Earns The Reviews." (home uses its own heading — make it a setting).
- Summary: "4.8" / "Based on 1,865" / "reviews"; bars: 5 stars 91% · 4 stars 9% · 3 stars 0% · 2 stars 0% · 1 stars 0% (bar colours `#00B67A`, `#73CF11`, `#FFCE00`, `#FF8622`, `#FF5023`).
- 24 masonry cards (7 with video: hover plays, poster fades; mute badge; "Read More"/"Read Less" clamp toggle), source logos (Trustpilot / Google), "See More" (link → Reviews). Card texts verbatim are in the home/product analysis (same data) — store as review metaobjects.
- Desktop: bg `#F4F4F4`, padding 20px 0 60px; H2 40px/52 600 centred; score 64px 700; cards radius 18px shadow `rgba(0,0,0,.05) 2px 2px 12px`. Phone: H2 25px/32.5, cards 356px.

**14) `faq`** — split FAQ (sticky-style left column + accordion). First item open by default.
- (p) Questions homeowners ask
- **H2**: Deck vs patio, Faqs
- (p) Still weighing it up? A deck specialist can look at your yard with you.
- (button) Talk to a Deck Specialist
- **H3**: What is the difference between a deck and a patio?
- (p) A deck is a raised platform of wood or composite boards on a frame, supported by footings. A patio is a paved surface, such as concrete, pavers or stone, laid directly on prepared ground.
- **H3**: Is a deck considered a patio?
- (p) No. A deck is a raised platform of wood or composite boards on a frame and footings. A patio is a hard surface, such as pavers, concrete or stone, laid on the ground. A ground-level deck can sit as low as a patio, but it’s still a deck.
- **H3**: Which lasts longer, a deck or a patio?
- (p) A paver patio can last 30–50 years and concrete 25–50, as long as the base holds. A wood deck typically lasts 10–20+ years with regular resealing, and composite decking 25–30 years. The bigger difference is upkeep: a patio’s problems start underground, while a deck’s wear stays on the surface where it’s easy to fix.
- **H3**: Is a deck or a patio easier to maintain?
- (p) A composite deck is the easiest: wash it once or twice a year. A wood deck needs cleaning and resealing every 2–3 years. A paver patio needs weeding and re-sanding, and sunken areas mean lifting stones and rebuilding the base.
- **H3**: Deck or patio: which adds more resale value to a home?
- (p) Yes, a deck adds value to a home, and decks have the clearer data. In the 2025 Cost vs Value report, a wood deck addition recouped 94.9% of its cost at resale nationally, and a composite deck recouped 88.5%. Patios aren’t included in that report, so there’s no comparable national figure.
- **H3**: Deck vs patio vs porch vs balcony: what’s the difference?
- (p) A deck is an open platform on footings, usually off the back of the house. A porch is a covered space attached to the house, typically at an entrance. A balcony is an elevated platform on an upper floor that you reach from inside. In most backyards, the real choice is between a deck and a patio.
- **H3**: Deck vs pavers: which works better on a sloped yard?
- (p) A deck. Its footings set the height, so the floor stays level while the ground slopes underneath. Pavers need a flat, compacted base, so a paver patio on a slope usually means regrading or retaining walls.
- **H3**: Concrete patio vs wood or composite deck: which is better?
- (p) It depends on your ground. A concrete patio needs a flat, well-prepared base and is permanent once poured. A wood deck stands on footings, handles slopes and damp soil, and feels softer underfoot. Wood needs cleaning and resealing now and then; composite just needs cleaning.
- **H3**: Raised patio vs deck: which is easier to build?
- (p) Usually the deck. A raised patio needs retaining walls and compacted fill to hold the surface up. A deck holds itself up on footings and a frame, and an A-DIY kit goes together with a drill, with no cutting or measuring.
- **H3**: Floating deck vs patio: is a ground-level deck better?
- (p) It depends on what you want underfoot. A floating (ground-level) deck and a patio both sit low to the yard, but the deck adds a finished, drained floor that feels softer than stone and needs no excavation. A patio gives you a hard surface for a grill or fire pit.
- **H3**: Can you build a deck over a concrete patio?
- (p) Often, yes. A low deck can sit over a sound, well-drained slab. Check that the concrete isn’t cracked or heaving, that water can still run off, and that your local code allows it.
- **H3**: Can I build a deck myself without special tools?
- (p) Yes. A-DIY kits are engineered so there’s no cutting or measuring. A power drill is the only tool you need, and the custom drill bit comes in the box.
- **H3**: Do I need a permit to build a deck?
- (p) It depends on your town. Some codes exempt low, freestanding decks under a set height and size; others don’t. Check with your local building department before you build.
- **H3**: What comes in an A-DIY deck kit?
- (p) Engineered framing (beams and joists), deck boards, galvanized screws and hardware, Tuff Block footings, a custom drill bit and a step-by-step assembly guide.
- Desktop: bg `#F6F4F2`, padding 140px 0; grid 432.6 / 831.4, gap 96px; eyebrow `#3A6958`; H2 52px/57.2 700 `#194636`; outline pill button (`#194636`, 17px 500, padding 18px 32px; opens chat); questions are `<details>`, summary padding 28px 0, H3 20.928px/28.25 600 `#194636`, +/− icon built from 2 bars (`#194636`); answer p 18px/28.8, padding-bottom 28px. Phone: summary padding 22px 0, single column.
- Must output FAQPage JSON-LD.

**15) `consultant_cta_banner_qfpJDQ`** — global banner (§8).

---

## 3. RV (RV decks)

Template `page.rv-decks`. Board 1440×6208; phone 390×5538. Colour language: headings `#0F2D22`, body `#3E4A44`, olive eyebrow `#6B5A2E`, off-white `#F4F5F2` / `#FAF9F6`, image placeholder `#DDE1DA`, buttons `#194636` (hover `#123426`).

**1) `hero`** — split text + image, page H1.
- (p) Floating deck kits
- **H1**: RV and Camper Decks for Seasonal Campsites
- (p) An A-DIY RV deck kit is a floating wood or composite deck that you build beside your camper or travel trailer at a seasonal site. It stands on its own footings, assembles with one drill in 8–16 hours, and ships to your door in 10–14 business days.
- (a) Shop RV Deck Sizes (link → ProductWood.dc.html)
- (a) Plan My Deck With an Expert (link → Consultation.dc.html)
- [img] alt="A-DIY pressure-treated wood deck beside a travel trailer at a campground"
- Desktop: bg white, padding 32px 0 96px; grid 644/644 gap 72px; eyebrow 14px 600 uppercase ls 1.96 `#6B5A2E`; H1 67.968px/72.05 700, ls −1.36px, `#0F2D22`; p 20.928px/32.44; buttons pill padding 16px 30px 17px 600: primary `#194636` white, secondary outline `#194636` (hover both → `#123426` / `#194636` fill); image 644×600 radius 24px.
- Phone: padding 20px 0 48px, 1 column 350, gap 32px, H1 40px/42.4 ls −0.8px.

**2) `story`** — customer video story (YouTube creator) + 4 photos.
- **H2**: From RV Living to Outdoor Living.
- (p) The couple behind Sin City Country Homestead, transformed the space outside their RV in rural Tennessee with an A-DIY deck kit.
- (p) Sin City Country on YouTube
- **H3**: Nader & Alena's A-DIY RV Deck
- (p) Nader and Alena decided to transform the space outside their RV with an A-DIY deck kit, creating a dedicated outdoor area to relax, gather, and enjoy life beyond the camper walls.
- (p) Their RV deck project shows how a thoughtfully designed deck can turn an ordinary RV or camper setup into a more inviting outdoor living space, without the complexity of traditional deck construction.
- (a) Watch the Build Video (link → https://www.youtube.com/watch?v=X3tNt4ZaIwY)
- (a) Read Customer Reviews (link → Reviews.dc.html)
- [img] alt="A-DIY deck kit delivery arriving at the Sin City Country homestead"
- [img] alt="Nader and Alena unpacking their A-DIY deck kit"
- [img] alt="Assembling the A-DIY deck frame beside an RV"
- [img] alt="Finished A-DIY wood deck with chairs at the Sin City Country homestead"
- Desktop: bg `#F4F5F2`, padding 120px 0, gap 40px; H2 48px/53.76 600 centred; card: padding 32px, radius 24px, white, grid 627/627 gap 40px; video 627×352.9 radius 18px with 84px white round play button (shadow `rgba(0,0,0,.18) 0 6px 24px`, hover scale 1.06; spinner state); H3 32px/36.8 600 `#18201C`; photos grid 4 × 325, gap 20px, 325×260 radius 16px.
- Phone: padding 64px 0, H2 32px, card padding 16px, 1 column, play 64px, photos 2 × 169 gap 12px.

**3) `layers`** — exploded-view image with 5 hotspots + numbered list.
- (p) What’s under a deck matters more than what’s on top
- **H2**: How an A-DIY RV Deck Kit Is Built
- (p) An A-DIY deck is built the way a lasting deck should be: on its own foundation, with a real wood frame, and with nothing fastened to your RV.
- [img] alt="Exploded view of an A-DIY RV deck kit: decking, frame, joists, beams and Tuff Block footings"
- (li) 01
- **H3**: Decking
- (p) Premium Grade 1 Southern Yellow Pine & Kiln Dried
- (li) 02
- **H3**: Frame
- (p) Rim that keeps it square
- (li) 03
- **H3**: Joists
- (p) 2×8, set 13–14" apart
- (li) 04
- **H3**: Beams
- (p) 6×6, notched for joists
- (li) 05
- **H3**: Footings
- (p) Tuff Block foundation. You have flexibility to use in ground footings, sono tubes, helical piles.
- Desktop: bg white, padding 112px 0, gap 50px; eyebrow 13px 500 uppercase ls 1.6 `#194636`; H2 40px/48 600; grid 550/420 gap 90px; image 550×469.3; 5 hotspot dots (`#194636`, ring `0 0 0 3px #fff, 0 0 0 4px #194636`); list gap 26px, number circles `#194636` 19px 600 white, H3 24px/30 700 `#194636`.
- Phone: padding 72px 0, H2 32px/38.4, single column 342px, list items padding 14px 0, hotspots numbered 1–5.
- Same component structure as SizePage/SizeComp `layers` → one shared "exploded view" section with blocks.

**4) `materials`** — two material cards.
- **H2**: Wood or Composite for a Camper Deck?
- [img] alt="A-DIY pressure-treated wood deck kit with steps beside a travel trailer"
- **H3**: Pressure Treated Wood Deck Kit
- (a) Shop Wood Deck Kit (link → ProductWood.dc.html)
- [img] alt="A-DIY composite deck kit beside a travel trailer at a wooded campsite"
- **H3**: Composite Deck Kit
- (a) Shop Composite Deck Kit (link → ProductComposite.dc.html)
- (a) Compare Pressure Treated and Composite Decking → (link → DeckKits.dc.html)
- Desktop: bg `#F4F5F2`, padding 100px 0, gap 40px; H2 52px/58.24 600 centred; grid 666/666 gap 28px; card radius 24px white; image 664×380; body padding 30px 32px 34px gap 14px; H3 36px/54 600; buttons as hero; text link 17px 600 `#194636` (hover underline offset 4px). Phone: padding 64px, 1 column, H2 32px.

**5) `video_carousel`** — same component as §2.5 with own copy:
- **H2**: RV Deck Ideas. Endless Possibilities.
- (p) Turn the space outside your RV, camper, or travel trailer into your favorite place to be. Explore real A-DIY deck builds, discover inspiring outdoor spaces, and see how our RV deck kits make it easier to create a home away from home.
- Phone: padding 72px 0 60px.

**6) `steps`** — two cards: steps/railings (image + text + chat button) and covered decks (green card).
- [img] alt="A-DIY deck with steps and railings leading to an RV door"
- **H2**: RV Deck Steps, Railings and Porch Entry
- (p) RV doors often sit higher than the deck. Steps make the walk from door to deck to ground easy and safe, and railings add a finished look, like a porch for your camper. Our team will match steps and railings to your deck height.
- (button) Chat with design team
- (p) Shade and shelter
- **H2**: Covered RV Decks: Adding a Gazebo or Shelter
- (p) You can make a permanent-feeling RV shelter by setting a freestanding gazebo or pergola over a 12x12 or 16x16 A-DIY deck. It adds shade and shelter from rain without attaching anything to your RV. Check your campground's rules on covered structures first.
- [img] alt="Freestanding gazebo set over an A-DIY deck"
- Desktop: bg white, padding 100px 0; grid 656/656 gap 48px; image 656×460 radius 20px; H2 39.936px/44.73 600 `#0F2D22`; button "Chat with design team" `#194636` 18px 600 (opens chat); green card padding 43.968px radius 24px bg `#194636`, eyebrow `#E2C792`, H2 white, image 568×436 radius 16px. Phone: 1 column 350, H2 28px/31.36.

**7) `delivery`**
- **H2**: Delivered to Your Door or Your Campground
- (p) Your kit ships by LTL ground freight nationwide. Delivery is typically within 10–14 business days, and the carrier calls ahead to schedule it.
- (p) Shipping to a campground? Let your park office know a freight delivery is coming, and tell our team if a truck can’t reach your site. We’ll help you plan the drop off.
- (a) Build your RV deck (link → ProductWood.dc.html)
- [img] alt="A-DIY customers sitting on their deck kit shipping crate after delivery"
- Desktop: bg `#FAF9F6`, padding 100px 0; grid 699.7/564.3 gap 96px; H2 43.968px/51.88 **500** `#20221D`; second paragraph is a callout: padding 24px 28px 24px 24px, radius 14px, bg `#EEF3F0`, 17px/27.03, with a `#3A6958` icon bar; button `#194636`; image 564×516 radius 16px. Phone: H2 28px/33.04.

**8) `best`** — answer paragraph + 6 feature tiles + tall image.
- **H2**: What's the Best Deck for an RV or Camper?
- (p) For a seasonal or long stay site, the best deck for an RV is a floating deck on its own footings, sized to the door side of your rig. It feels like a real deck, never puts load on the RV, and keeps the trailer free to move. Portable fold out platforms suit travelers who change campsites every few days.
- (p) Your seasonal site is where mornings start slow and evenings run long. It deserves more than a mat on the grass. Every A-DIY kit is a professionally engineered deck system: the structure is designed in advance, the parts arrive ready to assemble, and the footings and hardware come in the box.
- **H3**: Floating
- (p) Stands on its own footings beside your RV and is never fastened to it.
- **H3**: Sized for door sides
- (p) Narrow 6-foot and 8-foot widths run along the length of your rig.
- **H3**: Built strong
- (p) Engineered for 15,000+ lbs with galvanized, corrosion-resistant hardware.
- **H3**: One tool
- (p) A power drill is all you need, and the custom drill bit is included.
- **H3**: A weekend build
- (p) Most kits go together in 8–16 hours.
- **H3**: Real help
- (p) Talk to a deck specialist by chat or phone before and during your build.
- [img] alt="Two dogs relaxing on an A-DIY wood deck outside a camper"
- Desktop: bg `#F4F5F2`, padding 120px 0; grid 641.4/686.6; H2 52px 600; lead p 19.968px `#18201C`; tiles grid 2 × 312.7 gap 16px, padding 20px 22px, radius 16px white, H3 18px/23.4 600, p 15px/22.5; image 686.6×759.9 radius 24px. Phone: tiles 1 column 350 gap 12px.

**9) `gallery`** — 7-image mosaic (no captions).
- **H2**: RV and Camper Deck Ideas for Your Seasonal Site
- (p) The best RV deck ideas start with how you'll use the space. Here are four layouts you can build with A-DIY's standard kit sizes.
- [img] alt="A-DIY deck with dining and lounge seating beside a fifth-wheel camper at dusk"
- [img] alt="A-DIY composite deck beside a travel trailer at a wooded campsite"
- [img] alt="A-DIY wood deck with bistro set beside a motorhome"
- [img] alt="A-DIY wood deck beside a travel trailer at sunset"
- [img] alt="A-DIY pressure-treated wood deck beside an Airstream trailer"
- [img] alt="Two dogs relaxing on an A-DIY wood deck outside a camper"
- [img] alt="A-DIY wood deck beside an overland truck camper"
- Desktop: bg `#ECEBEB`, padding 90px 0, gap 44px; H2 52px 600 centred; p 19px/28.5; grid 511.6 + 3 × 274.3, gap 8.5px; feature image 511.6×502, small 274.3×246.75. Phone: 2 × 171, gap 8px, H2 32px.

**10) `reviews`** — shared reviews wall component, own heading.
- H2: "Loved by RV Owners Nationwide 🇺🇸"
- Summary identical to §2.13 (4.8 / Based on 1,865 / reviews / 91% / 9% / 0% / 0% / 0%).
- 99 cards (21 with video) + "See More" (link → Reviews). Same review data as the product pages (99% text overlap with ProductWood `verified_reviews_wall_new_A44Cdr`). Reviews contain customer wording "pre-cut", "Precut", "grey", "Amazon grey" (see §9).

**11) `faq`** — split FAQ (all closed).
- **H2**: RV Deck Kit FAQs
- (p) Still deciding? A deck specialist can answer anything your park office asks.
- (button) Talk to a Deck Specialist
- **H3**: What is an RV deck kit?
- (p) An RV deck kit is a complete, ready-to-assemble deck that you build beside your camper at a seasonal or long-stay site. An A-DIY RV deck kit includes the engineered lumber, Tuff Block footings, galvanized hardware, a custom drill bit and step-by-step instructions, so a power drill is the only tool you need.
- **H3**: What's the best deck for an RV trailer?
- (p) For a seasonal or long-stay site, the best deck for an RV trailer is a freestanding deck on its own footings, sized to the door side of your rig. Portable fold-out platforms suit travelers who change campsites every few days.
- **H3**: Does an RV deck attach to the camper?
- (p) No. An A-DIY deck is freestanding. It stands on its own footings beside your RV and is never fastened to it, so your RV stays free to move.
- **H3**: What size deck is best for a travel trailer or camper?
- (p) Most travel trailers suit a long, narrow deck along the door side, such as 6x16, 8x16 or 8x20. Measure the open strip between your RV and the edge of your site, then check your campground's size limit. Wider lots can fit a 12x12 or larger standard deck.
- **H3**: How do you build a deck for a camper?
- (p) Check your campground's rules, choose a size, level the pad, set the included Tuff Block footings, assemble the frame and screw down the boards. A power drill is the only tool you need, and most owners finish in 8–16 hours.
- **H3**: Do I need my campground's permission to put a deck on my site?
- (p) Usually, yes. Many seasonal parks set their own deck rules for size, height and placement, and ask you to have your plan approved before you build. Check with your park office first. Engineering diagrams are available for every A-DIY kit to support your request.
- **H3**: Do I need a building permit for an RV deck?
- (p) It depends on your town or county. Permit requirements vary with deck height, size and placement, so check with your local building department as well as your campground. A-DIY engineering diagrams are available to support a permit application.
- **H3**: How high off the ground is an RV deck?
- (p) Each A-DIY kit assembles at 15–17 inches off the ground. Longer post kits with bracing raise it, and digging a few inches where the footings sit lowers it. Steps can bridge the gap between your RV door and the deck.
- **H3**: Is an A-DIY RV deck portable?
- (p) Not in the fold-up sense. An A-DIY deck is screwed together on footings rather than set in concrete, and it is built to last for years, not to fold up between trips. If you plan to move sites, talk to our team before you order about taking your deck apart and rebuilding it.
- **H3**: How much weight can an A-DIY RV deck hold?
- (p) Every A-DIY deck system is engineered for 15,000+ lbs. The frame uses 6x6 beams and 2x8 joists spaced 13 to 14 inches on center, with galvanized, corrosion-resistant hardware throughout.
- **H3**: Can I build an RV deck on uneven ground?
- (p) Yes, with a little site prep. Your deck sits on Tuff Block footings on a prepared, level pad, so you level the ground where the footings go before you start. If your site has a noticeable slope, our team will recommend the right setup before you order.
- **H3**: Can I add steps or railings to my RV deck?
- (p) Yes. Steps and railings can be added to your A-DIY kit and matched to your deck height. Ask our team through chat or during your free design consultation.
- **H3**: Can I put a roof or gazebo over my camper deck?
- (p) Yes. A freestanding gazebo or pergola can sit over your deck for shade and shelter. Check your campground's rules on covered structures, and talk to our team about the size and layout before you order.
- **H3**: How is an RV deck kit delivered to a campground?
- (p) Kits ship by LTL ground freight within the continental US, typically in 10–14 business days, with curbside delivery scheduled by the carrier. Let your park office know a freight delivery is coming, and tell our team if a truck can't reach your site.
- **H3**: How much does an RV deck kit cost?
- (p) A-DIY RV deck kits start at $3,699 for a 6x12 pressure-treated wood deck. Composite kits start at $5,700 for a 12x12. Every kit includes the lumber, footings and hardware. Financing and a $250 A-DIY Reserve deposit are available.
- **H3**: Where are A-DIY deck kits made?
- (p) Every A-DIY component is sourced and manufactured in the USA. A-DIY is a registered trademark of Laccoo Outdoors, LLC, based in Piscataway, New Jersey.
- Desktop: bg white, padding 120px 0; grid 380/900 gap 80px; H2 52px 600 `#0F2D22`; p 17px; outline pill button `#194636` (hover fill); summary padding 24px 0, 19.968px/25.96 600 `#18201C`, plus icon bars `#194636` (hover/open rotate 180°); answer 18px/27, padding 0 40px 24px 0. Phone: padding 64px 0, 1 column 350, summary 17px/22.1.
- FAQPage JSON-LD.

**12) `consultant_cta_banner_qfpJDQ`** — global.

---

## 4. HowTo (How to build your own deck) — landing page, NO header/footer

The board has no `Header`/`Footer` import (WhyCustomers same) → use an alternate layout `layout/theme.landing.liquid` (template JSON `"layout": "theme.landing"`), or confirm with the owner that header/footer should show. Everything is inside one `data-sec="how_to_build_deck_UgzKMb"`; split it into reusable sections (suggested names in brackets). Design language differs from the rest of the site: primary green **`#396958`** (hover `#2B5244`), secondary **blue `#4177AD`** (hover `#305D8A`), red ✗ `#B03A2E` on `#FFEEEE`, dark `#1C2620` / `#111810`, warm `#F6F4F2`, greys `#E0DEDA` `#7C7C74` `#4C4C47`, Trustpilot green `#00B67A`. Base text 17px/28.05 `#1C1C19`. Buttons radius 5px (not pills).

Full copy (in order), with the sub-section split:
- (span) 4.8 out of 5 on Trustpilot
- (span) 1765 Verified Reviews
- (span) Ships Across All USA · 30-Day Returns · 5-Year Structural Warranty
- (div) Rated Excellent on Trustpilot • 5,000+ Decks Built
- **H1**: Build a Deck <br> You Are Proud Of. <br> _This Weekend._
- (p) A-DIY deck kits are **pre-cut, pre-measured, and engineered to fit perfectly** — so any homeowner can build a professional-quality deck in hours, not weeks, for 30–50% less than a contractor.
- (a) Book a Free Design Consultation → (link → Consultation.dc.html)
- (a) Browse Deck Kits (link → ProductWood.dc.html)
- (p) Free · 15 minutes · No obligation
- (div) At a Glance
- (span) vs. Contractor cost
- (span) 30–50% less
- (span) Time to build
- (span) 1 day
- (span) Tools required
- (span) 1 drill
- (span) Skill level
- (span) None
- (span) Trustpilot rating
- (span) 4.8 / 5
- (span) Structural warranty
- (span) 5 years
- (span) Rated Excellent on
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) 4.8
- (div) Trustpilot · 1765 reviews
- (span) 5,000+ Decks Built
- (span) Ships Across All USA
- (span) 30-Day Return Policy
- (span) 0% Interest · 24 Months
- (span) The contractor path
- **H2**: Why hiring out costs more than you think
- (p) Labor accounts for 50–60% of a typical contractor invoice. You're paying for their schedule, their markup, and their timeline — not yours.
- (li) ✗
- (li) Quotes 2–3× higher than expected, often $15,000–$30,000+
- (li) ✗
- (li) Two weeks turns into two months with delays and no-shows
- (li) ✗
- (li) No control over materials, finish quality, or timeline
- (li) ✗
- (li) You weren't even there — someone else built your backyard
- (span) The A-DIY path
- **H2**: Professional result. Your hands. Your timeline.
- (p) A-DIY removes everything that makes traditional DIY overwhelming — so you get the satisfaction of building it yourself without any of the guesswork.
- (li) ✓
- (li) Every board pre-cut, labeled, and ready to connect
- (li) ✓
- (li) Assemble in hours with only a power drill
- (li) ✓
- (li) Save 30–50% versus hiring a contractor
- (li) ✓
- (li) Grade 1, kiln-dried, pressure-treated lumber — built to code
- (a) Book a Free Consultation → (link → Consultation.dc.html)
- [img] alt="A-DIY deck kit assembled view"
- [img] alt="A-DIY deck close-up framing"
- [img] alt="A-DIY deck kit boards"
- [img] alt="A-DIY deck assembly step"
- (span) How it works
- **H2**: From Order to Finished Deck in Five Steps
- (div) 1
- (div) Design Your Deck
- (div) Book a free 15-min consultation or browse kit sizes online. We find the right configuration for your space and budget.
- (div) 2
- (div) Your Kit Ships
- (div) Everything arrives in one crate. Pre-cut lumber, hardware, TuffBlocks, drill bit, and 3D instructions — nothing missing.
- (div) 3
- (div) Set Your Foundation
- (div) Choose deck blocks, sono tubes, or helical piles. We guide you to the right base for your ground type and height.
- (div) 4
- (div) Assemble
- (div) Follow the 3D visual guide. Pieces connect systematically — no cuts, no measuring. Most builders finish in one day.
- (div) 5
- (div) Enjoy It
- (div) Add railings, stairs, or a pergola. Sit down on something you built yourself, and enjoy your backyard the way it deserves.
- (a) Browse All Kit Sizes → (link → ProductWood.dc.html)
- [img] alt="A-DIY deck completed in backyard"
- (span) Built to last
- **H2**: Grade 1 Lumber. Contractor-Grade Engineering. DIY Price.
- (p) A-DIY decks are not store-grade lumber dressed up in a box. Every kit uses kiln-dried, pressure-treated wood — the same specification a professional builder would source — precision cut to fit a patent-pending engineered subfloor system.
- (li) ✓
- (li) 6×6 beams and 2×8 joists spaced 13–14" on center
- (li) ✓
- (li) Pre-sealed 5.5" wide deck boards — polished, finished look
- (li) ✓
- (li) Galvanized corrosion-resistant hardware throughout
- (li) ✓
- (li) Supports over 15,000 lbs — hot tubs and pergolas included
- (li) ✓
- (li) 5-year structural warranty · 25-year on composite boards
- (a) See Full Product Specs → (link → ProductWood.dc.html)
- (span) By the numbers
- **H2**: What Makes It Different
- (div) 30–50%
- (div) Less than contractor cost
- (div) Most customers save $8,000–$15,000 compared to the lowest contractor quote they received.
- (div) 1 day
- (div) Average build time
- (div) Most homeowners — including first-time builders with zero construction experience — complete their deck in a single day.
- (div) 1 tool
- (div) All you bring
- (div) A standard power drill. No circular saw, no miter saw, no level, no measuring tape. Everything else ships in the box.
- (div) 15,000+
- (div) Pounds of load capacity
- (div) Engineered to handle hot tubs, pergolas, and heavy outdoor furniture. Built to residential structural code.
- (div) 5 years
- (div) Structural warranty
- (div) Backed by a full 5-year structural warranty and a dedicated support team. Replacement parts ship fast if anything's missing.
- (div) 8 sizes
- (div) Available configurations
- (div) From 12×12 to 16×28. Modular by design — combine kits for larger or custom-shaped builds.
- (div) Not sure which size is right for your yard? _We'll tell you in 15 minutes._
- (div) Free design consultation — no commitment, no pressure.
- (a) Book Free Consultation → (link → Consultation.dc.html)
- [img] alt="A-DIY deck with railings"
- (span) Customizable
- **H2**: Your Backyard, Your Vision
- (p) Every yard is different. A-DIY kits are built for flexibility — choose your foundation type, raise your deck with extended posts, add stairs, railings, or a pergola. The modular design means you can combine multiple kits for L-shaped or oversized builds.
- (div) **Ground-level builds** — TuffBlocks, no digging required
- (div) **Elevated builds** — sono tubes or helical piles, up to 43" high
- (div) **Uneven terrain** — adjustable post heights to level any yard
- (div) **Modular expansion** — combine kits for larger configurations
- (a) Talk to a Design Specialist → (link → Consultation.dc.html)
- (span) Trustpilot reviews
- **H2**: Rated Excellent by Verified Buyers
- (div) 4.8
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) 1765 reviews on
- (a) Trustpilot (link → Reviews.dc.html)
- (span) 5 star
- (span) 84%
- (span) 4 star
- (span) 7%
- (span) 3 star
- (span) 7%
- (span) 2 star
- (span) 2%
- (span) 1 star
- (span) 0%
- (span) TrustScore
- (div) Excellent
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) 16×20 deck. One weekend. Zero experience.
- (p) "We built a full 16×20 deck in one weekend — just me, my wife, and a drill. No contractors, no measuring, no guessing. Every piece was labeled and easy to follow. I've never seen a DIY product this well thought out and user-friendly."
- (div) Kayla Z.
- (div) ✓ Verified
- (div) Oct 2025
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) I didn't saw a single board.
- (p) "I'm no carpenter. My 93-year-old grandmother stays with me and now she can walk comfortably out the back door and enjoy being outside. My friend and I put it up in a day and a half. Everything was in the neatly organized crate. The price was right."
- (div) Eric C.
- (div) ✓ Verified
- (div) Oct 2025
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) A good project that I did myself.
- (p) "Everything but the box beams was pre-cut and partially assembled. The step-by-step instructions left very little guesswork. I think almost anyone could build from one of these kits."
- (div) Holland M.
- (div) ✓ Verified
- (div) Mar 2026
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) Amazing 3D video and easy process.
- (p) "What an amazing product. Easy to follow 3D video and process. Highly recommend this company. You won't regret it. They even include extra lumber in case of damaged shipping or user error."
- (div) Scott M.
- (div) ✓ Verified
- (div) Aug 2025
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) Assembled and completed in the same day.
- (p) "All items were delivered on time, easily assembled, and completed in the same day."
- (div) Dennis D.
- (div) ✓ Verified
- (div) Sep 2025
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) 10/10. So easy and quick.
- (p) "It's amazing. So easy and quick to put together, super efficient, amazing quality. 10/10."
- (div) Alexa L.
- (div) ✓ Verified
- (div) Apr 2026
- (a) Read all 54 reviews on Trustpilot → (link → Reviews.dc.html)
- [img] alt="Customer deck build"
- [img] alt="Nader's finished 16x20 deck"
- [img] alt="Keith W. completed deck"
- [img] alt="Customer deck in progress"
- (span) Real builds. Real people.
- **H2**: Built by Homeowners Just Like You
- [img] alt="Monica W. deck"
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (p) "I absolutely love my deck. The A-DIY team gave me great advice on what size would work best. The kit arrived in about 10 days. One part looked a little damaged so I reached out — they sent a replacement right away."
- (div) Monica W.
- (div) Verified Buyer
- [img] alt="Megan's deck build"
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (p) "I'm a single mom working full time, always strapped for time and resources. I got this deck up myself. I am so glad I found this product."
- (div) Megan
- (div) Verified Buyer
- [img] alt="Anthony V. deck"
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (div) ★
- (p) "Customer service was excellent. The deck seems to be good quality and once I got the footings in place, it went together pretty easily. All in all I am very pleased with the end result."
- (div) Anthony V.
- (div) Verified Buyer
- [img] alt="A-DIY deck kit overview"
- (span) Flexible payments
- **H2**: Get Your Deck Now. Pay Over 24 Months.
- (p) Partner financing through Affirm means you don't have to wait to build the backyard you deserve. Choose 0% interest over 24 months with no down payment required.
- (div) **0% interest** for up to 24 months
- (div) **$0 down** payment options available
- (div) **Transparent** — no hidden fees, no surprises
- (a) Shop Deck Kits → (link → ProductWood.dc.html)
- (p) Financing subject to credit approval. Terms and conditions apply.
- (span) Where are you right now?
- **H2**: Two Paths. One Great Deck.
- (p) Tell us where you are and we'll point you in the right direction.
- (div) Option A
- (div) "I want a deck but I'm not sure what size or configuration is right."
- (div) Questions about size, foundation type, terrain, or budget? That's exactly what our free design consultation is for. A deck specialist walks through your specific backyard — no sales pressure, just clear guidance.
- (a) Book a Free Consultation → (link → Consultation.dc.html)
- (div) Free · 15 minutes · No commitment required
- (div) Option B
- (div) "I know my yard. I'm ready to order and start building."
- (div) Browse the full lineup — pressure-treated, composite, ground-level, or elevated. Choose your size and configuration. Everything ships to your door in one organized crate.
- (a) Browse All Deck Kits → (link → ProductWood.dc.html)
- (div) Ships in 2–3 days · Everything included · Pay over 24 months
- (span) Common questions
- **H2**: Everything You Need to Know Before You Order
- (div) Do I need any special tools? [+ icon]
- (div) How long does the build actually take? [+ icon]
- (div) I've never built anything before. Is this really doable? [+ icon]
- (div) What exactly arrives in the crate? [+ icon]
- (div) Can I customize the size or add railings and stairs? [+ icon]
- (div) Is the structural quality comparable to a contractor-built deck? [+ icon]
- (div) What if I get stuck or something arrives damaged? [+ icon]
- (div) Do I need a permit? [+ icon]
- (a) Still have questions? Book a free call → (link → Consultation.dc.html)
- (span) Your backyard is waiting
- **H2**: A year from now, you will wish <br> you had started this weekend.
- (p) Right now your backyard is just a yard. This time next summer it could be the place your family actually lives in — mornings, evenings, every weekend. You do not need a contractor. You do not need experience. You just need the right system.
- (a) Book My Free Design Consultation → (link → Consultation.dc.html)
- (a) Browse All Deck Kits (link → ProductWood.dc.html)
- (div) Rated Excellent on Trustpilot · 5,000+ Homeowners · Ships Across All USA · Expert Support Included

Sub-sections and key values (desktop → phone):
1. [landing-topbar] bg `#111810`, padding 10px 24px, 13px/21.45 500 `rgba(255,255,255,.6)`, Trustpilot stars `#00B67A`. Same as WhyCustomers (12px there).
2. [landing-hero] bg `#1C2620`, grid 572/420 gap 60px, padding 96px 0 88px; H1 62px/65.1 700 ls −1.86px white, 3 lines, line 3 `<em>` `rgba(255,255,255,.6)` 500; buttons padding 17px 36px radius 5px (`#396958` with shadow `rgba(57,105,88,.3) 0 3px 16px`; outline white); "At a Glance" card padding 32px radius 14px `rgba(255,255,255,.06)`. Phone: 1 column 354.7, H1 38px/39.9.
3. [trust-strip] bg `#F6F4F2`, padding 22px 0; Trustpilot logo image 80×17.6.
4. [contractor-vs-adiy split] grid 719/719 gap 2px; panels padding 56px 48px (white / `#F6F4F2`); H2 27px/33.75 600; ✗ chips `#FFEEEE`/`#B03A2E`, ✓ chips `#EAF3EF`/`#396958`. Phone: 1 column, H2 21px.
5. [image strip] 4 images 360×280 (phone 2 × 195).
6. [steps-5] bg `#F6F4F2`, padding 88px 0; H2 42px/48.3 600 ls −0.84; 5 columns × 210.4 with numbered circles `#396958` (ring shadow); button **blue** `#4177AD`. Phone: H2 27px, 1 column 342.
7. [image-with-text "Built to last"] grid 720/720; image 720×603; text padding 56px 52px bg `#F6F4F2`; H2 26px/31.2. Phone H2 20px.
8. [stats grid "By the numbers"] white, padding 56px; 3 × 349.3 with 1px `#E0DEDA` gaps, radius 14px; cells padding 28px 24px. Phone 1 column 340.
9. [cta band] bg `#396958`, padding 28px 0, outline white button.
10. [image-with-text "Customizable"] image 720×546.5; outline button (hover border `#1C1C19`, bg `#F6F4F2`).
11. [trustpilot reviews] bg `#F6F4F2`, padding 88px; score block, bars `#00B67A`; "Excellent" badge padding 12px 20px radius 6px `#00B67A`; 6 review cards 3 × 337.3 gap 20px padding 28px radius 14px; link `#4177AD` 14px 600 (hover underline); 4 images 360×240.
12. [customer stories] 3 cards 350px with images 349×232.7.
13. [financing split] grid 720/720, text panel `#1C2620`, H2 white 26px; image 720×507.
14. [two paths] bg `#111810`, padding 88px; cards 516/516 gap 20px padding 40px 36px radius 14px (A: `#396958` with white button; B: `rgba(255,255,255,.06)` with blue button). Phone: 1 column 342.
15. [faq list] bg `#F6F4F2`, padding 88px; rows padding 20px 24px white 16px/26.4 600 with "+" icon. **Questions only — no answers exist anywhere in the file** (runtime has no FAQS data). Needs answer placeholders.
16. [final cta] bg `#1C2620`, padding 100px 0 (phone 64px), centred, H2 42px with `<br>`; green + blue buttons.
Hovers: all buttons translateY(−2px); green → `#2B5244` + shadow `rgba(57,105,88,.4) 0 5px 24px`; blue → `#305D8A`; arrow spans translateX(3px); Option A button → bg `#F0F8F5`.

---

## 5. WhyCustomers (Why do customers choose A-DIY) — landing page, NO header/footer

Same layout decision and design system as HowTo (§4). One wrapper `data-sec="why_customers_choose_adiy"`. No images at all. No hover rules in the source other than the FAQ accordion. FAQ uses `.k-wcc-faq__q` buttons; the runtime fills answers from `FAQS[...]` but **no FAQS data is defined** → questions only.

Full copy (in order):
- (span) Rated 4.8 out of 5 on Trustpilot
- (span) 1,865
- (span) verified reviews
- (span) Ships Across All USA · 30-Day Returns · 5-Year Structural Warranty
- (div) Rated Excellent on Trustpilot • 5,000+ Decks Built
- **H1**: Decks Built by <br> the People <br> _Who Own Them._
- (p) A-DIY deck kits arrive **pre-cut, pre-measured and labeled** — so a homeowner with a power drill can assemble a professional-quality deck in 8 to 16 hours, for 30–50% less than hiring a contractor.
- (a) Book a Free Design Consultation → (link → Consultation.dc.html)
- (a) Browse Deck Kits (link → ProductWood.dc.html)
- (p) Free · 15 minutes · No obligation
- (div) At a Glance
- (span) vs. Contractor cost
- (span) 30–50% less
- (span) Time to build
- (span) 8–16 hrs
- (span) Tools required
- (span) One drill
- (span) Structural warranty
- (span) 5 years
- (span) Delivery
- (span) 10–14 days
- (div) 5,000+
- (div) Decks built by homeowners
- (div) 30–50%
- (div) Saved versus a contractor
- (div) 8–16
- (div) Hours to assemble
- (div) 4.8
- (div) Average verified rating
- (span) Where most homeowners start
- **H2**: Two Options. Both Cost More Than They Should.
- (span) Option one
- **H3**: Hiring a Contractor
- (p) "Show up Monday, deck is done Friday." The reality is usually different.
- (li) ✗
- (li) Quotes that land higher than expected
- (li) Most homeowners see estimates 2–3× what they budgeted. Labor accounts for 50–60% of a typical invoice — often more than the entire kit.
- (li) ✗
- (li) A timeline you do not control
- (li) Between scheduling, delays and weather, two weeks routinely becomes two months.
- (li) ✗
- (li) Someone else built your backyard
- (li) You hand over the budget and the space, and wait to see what comes back.
- (span) Option two
- **H3**: Traditional DIY
- (p) "Save money, feel proud, done in a weekend." Also not how it tends to go.
- (li) ✗
- (li) The project starts before the build does
- (li) Lumber calculations, structural planning, material lists — a part-time job before a single board is cut.
- (li) ✗
- (li) Tools and costs you did not plan for
- (li) Circular saw, miter saw, level, post-hole digger. Rental fees and re-cuts add up quickly.
- (li) ✗
- (li) Weekends that keep getting spent
- (li) Traditional builds stretch across months, and family weekends become work weekends.
- (span) The third option
- **H2**: Engineered Kits You Assemble Yourself
- (p) A-DIY kits are designed for homeowners, not for crews. The structural design, the cut list and the hardware are worked out before the pallet leaves the warehouse, so what arrives is a deck to assemble rather than a pile of lumber to figure out.
- (p) This is not traditional DIY, and it is not hiring out. It is the option that produces a deck built to residential code standards at a fraction of the cost — with the part you actually wanted left in.
- (p) Labor accounts for 50–60% of a typical contractor invoice. With a kit, you are paying for materials and engineering — not for someone else's schedule.
- --- row ---
- (th) Category
- (th) Contractor
- (th) Traditional DIY
- (th) A-DIY Kit
- --- row ---
- (th) Cost
- (td) $15,000–$30,000+
- (td) Varies — hidden costs add up
- (td) 30–50% less than a contractor
- --- row ---
- (th) Time to build
- (td) 2–8 weeks with delays
- (td) Months of weekends
- (td) 8 to 16 hours
- --- row ---
- (th) Tools required
- (td) The crew brings their own
- (td) Saws, levels, and more
- (td) A power drill
- --- row ---
- (th) Skill level
- (td) None, but you pay for theirs
- (td) Intermediate to advanced
- (td) First-time builder
- --- row ---
- (th) What can go wrong
- (td) Scheduling and invoices
- (td) Mistakes and re-cuts
- (td) Everything arrives prepared
- --- row ---
- (th) Structure
- (td) Built to code on site
- (td) Depends on the builder
- (td) Engineered for 15,000+ lbs
- (div) Not sure which size fits your yard? _We will tell you in 15 minutes._
- (div) Free design consultation — no commitment, no pressure.
- (a) Book a Free Consultation → (link → Consultation.dc.html)
- (span) How it works
- **H2**: From Order to Finished Deck in Five Steps
- (div) 1
- (div) Size the deck
- (div) Book a free 15-minute consultation or browse standard sizes. We match the kit to your yard, your grade and your budget.
- (div) 2
- (div) The crate arrives
- (div) Pre-cut lumber, hardware, screws and a drill bit ship together, typically within 10 to 14 business days.
- (div) 3
- (div) Set the foundation
- (div) Deck blocks with no digging, sono tubes, or helical piles for elevated builds. We tell you which one your yard needs.
- (div) 4
- (div) Assemble it
- (div) Follow the 3D visual instructions. Boards connect in sequence, and a standard build takes 8 to 16 hours.
- (div) 5
- (div) Use the backyard
- (div) Add railings, stairs or a pergola, then sit down on something you built. That part is the point.
- (span) What is included
- **H2**: Everything in One Crate. Nothing Left to Figure Out.
- (div) 30–50% less than a contractor
- (div) Most customers save $8,000–$15,000 against the lowest quote they were given.
- (div) Assembles in 8 to 16 hours
- (div) A standard build is a single day's work, not a run of lost weekends.
- (div) One tool: a power drill
- (div) No circular saw, no miter saw, no measuring tape. The drill bit is in the crate.
- (div) Pre-cut, pre-measured, labeled
- (div) Every component is prepared in advance. Your job is to follow the steps, not to work them out.
- (div) Engineered for 15,000+ lbs
- (div) Grade 1, kiln-dried, pressure-treated lumber built to residential code standards.
- (div) Sized to your space
- (div) Choose the footprint, the foundation method, railings and stairs. Wood or composite.
- (div) 5-year structural warranty
- (div) Composite kits carry 25 years, covering the structure as well as staining and fading.
- (div) Support through the build
- (div) Our team is reachable by phone and email from design to assembly. Most questions are answered the same day.
- (span) Verified reviews
- **H2**: Rated Excellent by Verified Buyers
- (div) 4.8
- (span) Based on 1,865
- (div) verified reviews
- (span) 5 star
- (span) 84%
- (span) 4 star
- (span) 7%
- (span) 3 star
- (span) 7%
- (span) 2 star
- (span) 2%
- (span) 1 star
- (span) 0%
- (div) Saved thousands
- (div) "I called three contractors. The lowest quote was $16,500. My A-DIY deck cost a fraction of that, and I put it together myself over a Saturday. It looks like a professional built it — because the system practically builds itself."
- (div) Lori M.
- (div) Verified buyer
- (div) Not a builder
- (div) "I'm not the handiest person — I'll say it plainly. But the instructions were so clear and every piece was so carefully labeled that I had the whole deck assembled in a day. My neighbours still don't believe I did it myself."
- (div) Steve J.
- (div) Verified buyer
- (div) Pro-grade engineering
- (div) "I've been in construction for 20 years, and I'm genuinely impressed by the engineering. The modular design is smart. The tolerances are tight. My colleagues keep asking who built it — and I enjoy telling them I did."
- (div) Matthew R.
- (div) Verified buyer
- (span) 5,000+ decks built
- (span) 4.8 / 5 from 1,865
- (span) reviews
- (span) Ships across all USA
- (span) 5-year structural warranty
- (span) Pay over 24 months with Affirm
- (span) Where are you right now?
- **H2**: Two Paths. One Great Deck.
- (p) Tell us where you are and we will point you in the right direction.
- (div) Option A
- (div) "I want a deck, but I am not sure what size or configuration is right."
- (div) Questions about size, foundation options, building on a slope, or budget? That is what the free design consultation is for. A deck specialist works through it with you — no sales pressure, just answers.
- (a) Book My Free Consultation → (link → Consultation.dc.html)
- (div) Free · 15 minutes · No commitment
- (div) Option B
- (div) "I know my yard. I am ready to order and start building."
- (div) You have done the research and you know the size. Browse the full lineup — pressure-treated or composite, ground-level or elevated — and configure the deck you want. Everything ships to your door.
- (a) Browse Deck Kits → (link → ProductWood.dc.html)
- (div) Ships in 10 to 14 business days · Everything included · Pay over 24 months
- (span) Common questions
- **H2**: Everything You Need to Know Before You Order
- (button) Do I need any special tools or equipment?
- (button) How long does the build actually take?
- (button) I have never built anything before. Can I really do this?
- (button) What exactly comes in the kit?
- (button) Can I customize the size, height or features?
- (button) Is the quality as good as a contractor-built deck?
- (button) What happens if I get stuck during the build?
- (button) How does the free design consultation work?
- (a) Still have questions? Book a free call → (link → Consultation.dc.html)
- (span) Your backyard is waiting
- **H2**: A year from now, you will wish you had started this weekend.
- (p) Right now your backyard is just a yard. This time next summer it could be the place your family actually lives in — mornings, evenings, every weekend. You do not need a contractor. You do not need experience. You just need the right system.
- (a) Book My Free Design Consultation → (link → Consultation.dc.html)
- (a) Browse Deck Kits (link → ProductWood.dc.html)
- (p) Rated Excellent on Trustpilot · 5,000+ homeowners · Ships across all USA · Expert support included

Key values: top bar 12px `rgba(255,255,255,.5)`; hero identical to HowTo (H1 62px, 3 lines, line 3 `<em>`); stats band bg `#F6F4F2` grid 4 × 263 (phone 2 × 171); "Two Options" split 719/719 gap 2px, H3 27px; comparison table: white, 14px/23.1, th 11px 700 uppercase ls 1.1 `#7C7C74` on `#F6F4F2`, A-DIY column header `#396958` white, A-DIY cells bg `#EAF3EF` text `#2B5244` 600, row headers 600, cells padding 16px 18px; side note card padding 32px 36px radius 0 8px 8px 0 bg `#EAF3EF`; cta band `#396958`; steps 5 × 210.4; "Everything in One Crate" grid 4 × 261.75 1px `#E0DEDA` gaps radius 14px; reviews bars `#00B67A`, 3 cards 337.3 padding 28px radius 14px; trust pills padding 9px 18px radius 40px white 13px `#4C4C47`; two paths `#111810`; FAQ rows button padding 20px 24px white 16px 600; final CTA `#1C2620` padding 100px (phone 64px). Phone: H1 38px/39.9, H2 27px/31.05, all grids 1 column 342/340.

---

## 6. CompositeVsWood (Composite vs wood)

Template: default `page` (H1 = page title via `main-page`), content = page body HTML table, then consultant banner. Board 1440×1912; phone 390×4133.

**1) `main`**
- **H1**: Composite vs Wood
- --- row ---
- (th) Feature
- (th) Composite Decking
- (th) Wood Decking
- --- row ---
- (td) **Material Composition**
- (td) Blend of wood fibers and recycled plastics.
- (td) Pure timber from various sources like cedar, pressure treated wood.
- --- row ---
- (td) **Durability and Longevity**
- (td) Highly durable, resistant to rot, mold, and insects. Often comes with long life & warranties (25+ years).
- (td) Varies; susceptible to rot, mold, and insects. Lifespan depends on wood type and maintenance.
- --- row ---
- (td) **Maintenance**
- (td) Low; occasional washing needed.
- (td) High; regular staining, sealing, and sanding required.
- --- row ---
- (td) **Aesthetic and Design**
- (td) Mimics wood; various colors and textures. Color stable but may fade slightly.
- (td) Natural wood look; can be stained or painted. Appearance changes over time due to weathering.
- --- row ---
- (td) **Environmental Impact**
- (td) Eco-friendly options available. Energy-intensive production.
- (td) Renewable, but deforestation and treatment impact are concerns.
- --- row ---
- (td) **Cost**
- (td) Higher initial cost; lower maintenance costs. More economical over time.
- (td) Lower initial cost; higher long-term maintenance expenses.
- --- row ---
- (td) **Comfort and Safety**
- (td) Resists splintering, often cooler in hot weather.
- (td) Can splinter; some types get hot in sunlight.
- --- row ---
- (td) **Resale Value**
- (td) Can enhance home resale value due to durability and low maintenance.
- (td) Traditional appeal but maintenance concerns may affect resale value.
- Desktop: container 1400 (margin 0 20px), padding 28px 0; H1 56px/72.8 **400** `#121212` centred, margin-bottom 40px; table full width 1400, `table-layout:fixed`, `border-collapse`, outer `box-shadow 0 0 0 1px rgba(18,18,18,.2)`, cells 1px solid `rgba(18,18,18,.2)`, th padding 14px 700 centred (col widths 179.8 / 623.7 / 596.4), td padding 14px 12px, 14px/25.2, first column `<strong>`.
- Phone: H1 34px/44.2, margin-bottom 30px; table squeezed to 360px (3 columns ≈ 124/118/118, 1594.9px tall) — no horizontal scroll.
- This is the generic page body (same `main` component as Article*/Policy* boards) → style tables in page RTE globally (`.rte table`).

**2) `consultant_cta_banner_qfpJDQ`** — global.

---

## 7. BuildRight (Build it right, build it yourself)

Template: default `page`. Board 1440×2453; phone 390×4899.

**1) `main`**
- **H1**: Build it right, Build it yourself!
- (p) Welcome to **A-DIY**, where we believe creating a beautiful outdoor space should be as effortless as it is rewarding. Born from a passion for innovation and quality, A-DIY offers the world’s first professional-grade, truly DIY deck kits—designed to empower you to build the deck of your dreams, without the need for contractors or complex tools.
- (p) Our journey started with a simple question: _Why can’t building a deck be as easy as putting together a puzzle?_ We knew there had to be a better way—one that combines the craftsmanship of a professional build with the freedom and affordability of doing it yourself. The answer is A-DIY: expertly crafted kits that fit together like LEGO, precision-engineered to deliver exceptional results in under an hour.
- **H3**: Our Mission
- (p) At A-DIY, our mission is clear: **to make high-quality, custom outdoor living accessible to everyone**. We’re here to remove the barriers—high costs, long timelines, and skill requirements—giving homeowners an affordable, enjoyable way to enhance their outdoor spaces. Every kit we produce is meticulously designed to bring you the best of simplicity, flexibility, and durability, all in one package.
- **H3**: What Makes Us Different?
- (p) **Unmatched Simplicity** <br> With A-DIY, anyone can build a deck. Our kits require only a household drill, and all the pieces are ready to assemble. We’ve done the hard work so you can focus on the fun and satisfaction of building your own deck.
- (p) **Premium Quality, Every Time** <br> We are committed to delivering more than just a product—we’re delivering peace of mind. Using sustainably sourced, high-quality materials, each A-DIY deck is crafted to last, giving you a beautiful outdoor space that stands the test of time.
- (p) **Your Deck, Your Way** <br> Our modular design means your A-DIY deck can grow with you. Start with one kit and add on as you go, creating a unique space that adapts to your needs. We believe your outdoor living should be as flexible as your lifestyle.
- **H3**: The A-DIY Promise
- (p) We’re here for you every step of the way. From our easy online ordering to our dedicated customer support, we make sure that your experience is as smooth as your new deck’s finish. And if there’s ever an issue, we stand by our product and our promise to make it right.
- (p) Join us in reimagining what a DIY deck can be. With A-DIY, you’re not just building a deck—you’re building memories, transforming your space, and enhancing the way you live, one easy, rewarding step at a time.
- (p) Build is right, Build it yourself!
- Desktop: H1 56px/72.8 400 centred `#121212` (margin-bottom 40px); body 1400 wide, p margin 18px 0; H3 28px/36.4 500 ls .6px `#121212`, margin 28px 0. Phone: H1 34px/44.2.
- NOTE: no H2 between the H1 and the H3s (heading order skips H2) — page body content, owner to decide.

**2) `consultant_cta_banner_qfpJDQ`** — global.

---

## 8. Global consultant banner (`consultant_cta_banner_qfpJDQ`) — on all 13 pages here, 121 boards total

- H2: "Not sure what your space needs?" · p: "Whatever your space calls for, our team can help you plan it right." · link "Talk to an Expert" (href `#chat` → opens chat).
- Desktop: outer bg `#1A1D1A`, padding 36px 0; inner 1300 card: padding 40px 50px, radius 12px, bg `#232723` (border `#2E332E`), flex space-between gap 20px; H2 40px/52 600 white ls −0.4px, margin-bottom 8px; p 18px/27 colour `#968068`; button padding 14px 28px radius 8px bg `#1B4D3E` white 14px/25.2 500. Hover: bg black, `box-shadow: #2B4F42 0 0 10px, #000 0 0 2px, rgba(43,79,66,.6) 0 0 30px`, translateY(−2px).
- Phone: padding 27px 0, card column, padding 35px 25px, centred, H2 28px/36.4 ls −0.28px.
- Note: on DeckVsPatio a second hover rule also exists (`background:#194636`).
- Build as one section in a **section group** (or a static section) so every template reuses it.

---

## 9. Content-rule checks and flags (leave copy as-is; owner to decide)

### 9.1 "pre-cut" (brand rule: never say it)
- HowTo hero p: "A-DIY deck kits are **pre-cut, pre-measured, and engineered to fit perfectly** — …"
- HowTo ✓ list: "Every board pre-cut, labeled, and ready to connect"
- HowTo step 2: "Everything arrives in one crate. Pre-cut lumber, hardware, TuffBlocks, drill bit, and 3D instructions — nothing missing."
- HowTo review (Holland M.): "Everything but the box beams was pre-cut and partially assembled. …" (customer quote)
- WhyCustomers hero p: "A-DIY deck kits arrive **pre-cut, pre-measured and labeled** — …"
- WhyCustomers step 2: "Pre-cut lumber, hardware, screws and a drill bit ship together, typically within 10 to 14 business days."
- WhyCustomers "What is included" tile title: "Pre-cut, pre-measured, labeled"
- RV reviews wall (customer quotes): "Precut and color coded pieces…", "…everything and the box beams were pre-cut…", "Precut lumber is amazing…", "I loved the pre-cut and pre-measured pieces…" (shared review data; also on product pages).

### 9.2 Footings not called "Tuff Blocks"
- HowTo step 2 and "Customizable" bullet: "TuffBlocks" (one word) ×2.
- HowTo step 3: "Choose deck blocks, sono tubes, or helical piles." / WhyCustomers step 3: "Deck blocks with no digging, sono tubes, or helical piles for elevated builds." (footings called "deck blocks").
- Elsewhere "Tuff Block foundation(s)/footings/foundation blocks" (singular-adjective form) — consistent with the rule.

### 9.3 Composite colour
- No theme copy names a colour. Customer reviews (RV wall): "16 x 28 grey composite deck", "…ordered the 16 x 28 composite deck in grey…", "The Amazon grey color is beautiful." (lower-case g). Image alts use "Gray composite deck…" (several on DeckVsPatio/RV). The wireframe runtime's product logic uses `'Amazon Gray'` (product pages, not this group) — spelling conflict with the "Amazon Grey" rule.

### 9.4 Off-palette colours (palette = #194636, white, greys, #EFF9F5)
- Global banner: `#1A1D1A`, `#232723`, `#2E332E`, `#968068` (tan text), button `#1B4D3E` (≠ #194636), glow `#2B4F42`.
- Type pages: proof ticker bg `#F5F3EE` (warm beige), text `#4A554A`.
- DeckVsPatio: `#12352A`, `#22513F`, `#3A6958`, `#C4A484` (tan), `#4F3A25`, `#E9C8A7` (peach banner), `#4F453F` (brown body text), `#20221D`, `#D7E3DD`, `#EDF3F0` (close to but not `#EFF9F5`), `#F6F4F2`, `#F2F1F0`, `#E4E2DD`, `#1B4D3E`, `#143528`; rating bars `#00B67A` `#73CF11` `#FFCE00` `#FF8622` `#FF5023`.
- RV: `#0F2D22`, `#123426`, `#18201C`, `#3E4A44`, `#5C6862`, `#6B5A2E` (olive), `#E2C792` (gold), `#F4F5F2`, `#FAF9F6`, `#DDE1DA`, `#EEF3F0`, `#ECEBEB`.
- HowTo / WhyCustomers: primary `#396958` (not #194636), `#2B5244`, **blue `#4177AD` / `#305D8A`**, **red `#B03A2E` / `#FFEEEE`**, `#1C2620`, `#111810`, `#EAF3EF`, `#F0F8F5`, `#7ECFB5`, `#C2DDD6`, `#F5C0BC`, `#E0DEDA`, `#7C7C74`, `#4C4C47`, `#1C1C19`, `#00B67A`.
- `#EFF9F5` is used once (gallery "LOAD MORE" button).
→ Ask owner: map these to the palette or keep as wireframe (1:1 rule vs palette rule conflict).

### 9.5 Typos / style inconsistencies (verbatim)
- BuildRight last line: "Build **is** right, Build it yourself!" (H1 says "Build it right, Build it yourself!").
- BuildRight H1/last line capitalisation "Build it right, Build it yourself!" (capital B after comma).
- DeckVsPatio FAQ H2: "Deck vs patio, Faqs" ("Faqs" casing, comma).
- DeckVsPatio deck card feature: "barefoot Friendly" (CSS capitalises it on screen); hidden badge text "maintenance".
- RV story: "The couple behind Sin City Country Homestead, transformed the space…" (stray comma).
- RV: "in ground footings" (→ in-ground), "long stay site" vs FAQ "long-stay site", "Portable fold out platforms" vs FAQ "fold-out".
- RV hero eyebrow "Floating deck kits" above the RV H1 (possibly intended).
- RV gallery: copy says "Here are four layouts…" but shows 7 uncaptioned photos.
- RV `best` H2 and FAQ: "What's" uses straight apostrophe; most of the site uses ’ (mixed ' and ’ throughout RV/HowTo/WhyCustomers).
- British spellings on a US site: "on centre", "wood fibres" (Type pages; CompositeVsWood says "fibers"), "labour" (Type ways), "maths" (TypePrefab), "neighbours" (WhyCustomers).
- HowTo FAQ / WhyCustomers FAQ: questions without answers.
- Type `cta`: copy invites to book/browse but no buttons.
- TypePatio H1 "Portable Patio Deck Kits" vs RV FAQ "Is an A-DIY RV deck portable? Not in the fold-up sense." (naming conflict).
- CompositeVsWood: "Often comes with long life & warranties (25+ years)" vs 25-year warranty elsewhere; "Pure timber from various sources like cedar, pressure treated wood." (kits are Southern Yellow Pine).
- HowTo/WhyCustomers heading `<br>` breaks are in the copy (H1 3 lines; final H2 2 lines).

### 9.6 Stats / prices / claims to verify (possibly invented — quote)
Prices
- DeckVsPatio cards: "From $3,699.00" (Wood), "From $5,700.00" (Composite). RV FAQ: "A-DIY RV deck kits start at $3,699 for a 6x12 pressure-treated wood deck. Composite kits start at $5,700 for a 12x12. … a $250 A-DIY Reserve deposit". Must match live store.
- HowTo: "8 sizes" / "From 12×12 to 16×28" — conflicts with the wireframe's own price list (15 wood sizes from 6 x 12; 9 composite) and City page copy "15 pressure-treated and 9 composite deck kit sizes".

Ratings / review counts (inconsistent across pages)
- HowTo: "4.8 out of 5 on Trustpilot", "1765 Verified Reviews", "Trustpilot · 1765 reviews", "Read all 54 reviews on Trustpilot →", bars 84% / 7% / 7% / 2% / 0%.
- WhyCustomers: "1,865 verified reviews", bars 84% / 7% / 7% / 2% / 0%.
- Reviews wall (DeckVsPatio/RV/home): "4.8", "Based on 1,865", bars 91% / 9% / 0% / 0% / 0%.
- "Rated Excellent on Trustpilot", "TrustScore Excellent".

Time / delivery (conflicts)
- HowTo "Time to build 1 day", "1 day Average build time", "Most builders finish in one day", "Skill level None" vs "8 to 16 hours" elsewhere.
- HowTo Option B: "Ships in 2–3 days" vs "10–14 business days" everywhere else.
- BuildRight: "precision-engineered to deliver exceptional results in under an hour".

Other claims
- "5,000+ Decks Built" / "5,000+ Homeowners" / "5,000+ decks built" (HowTo, WhyCustomers).
- "30-Day Returns" / "30-Day Return Policy" (HowTo, WhyCustomers) — check refund policy page.
- "Labor accounts for 50–60% of a typical contractor invoice" (HowTo, WhyCustomers).
- "Quotes 2–3× higher than expected, often $15,000–$30,000+"; table "Cost $15,000–$30,000+"; "2–8 weeks with delays".
- "Most customers save $8,000–$15,000 compared to the lowest contractor quote they received." (HowTo, WhyCustomers).
- "patent-pending engineered subfloor system" (HowTo).
- "Elevated builds — sono tubes or helical piles, up to 43" high" (HowTo).
- "Supports over 15,000 lbs — hot tubs and pergolas included"; "Built to residential structural code"; "built to code" (HowTo).
- "Most questions are answered the same day."; "Replacement parts ship fast if anything's missing."
- "the world’s first professional-grade, truly DIY deck kits", "fit together like LEGO", "sustainably sourced" (BuildRight).
- "Every A-DIY component is sourced and manufactured in the USA. A-DIY is a registered trademark of Laccoo Outdoors, LLC, based in Piscataway, New Jersey." (RV FAQ).
- DeckVsPatio data: "Wood deck recouped 94.9% of its cost; composite 88.5% (2025 Cost vs Value)" (sourced), but "50% return, drops as the patio gets older." for patios has no source and contradicts its own FAQ ("Patios aren’t included in that report, so there’s no comparable national figure."). Lifespan row "Wood: 20+ years" vs FAQ "A wood deck typically lasts 10–20+ years". Blog Article14 (Deck vs. Patio guide) states different figures ("higher ROI (65-80%)", patios "(50-69%)") → content conflict and keyword cannibalisation between page DeckVsPatio and Article14 (set canonical / differentiate).
- Testimonials that look like placeholders (no source, round numbers, generic): WhyCustomers "Lori M." ("…The lowest quote was $16,500…"), "Steve J.", "Matthew R." ("I've been in construction for 20 years…"); HowTo cards "Kayla Z.", "Eric C." ("My 93-year-old grandmother…"), "Holland M.", "Scott M.", "Dennis D.", "Alexa L." with dates "Oct 2025", "Mar 2026", "Apr 2026", "Aug 2025", "Sep 2025"; "Monica W.", "Megan", "Anthony V." — must be backed by real review records or replaced by placeholders.
- RV story: "Sin City Country Homestead", "rural Tennessee", "Nader & Alena" — real creator; confirm permission/consent.

### 9.7 Other technical flags
- Icons are `<img>` files (DeckVsPatio answer/compare 20–24px icons, deck-card feature icons, Trustpilot/Google logos) → must be `image_picker` settings or inline SVG snippets (no hard-coded asset files).
- Foundation diagram: all explanatory text is inside the image (only the alt carries it) — accessibility/SEO; keep alt as setting.
- Type pages: card borders on phone are `border-style:solid` with no width in the dump (browser default would be 3px) — confirm intended 1px.
- Proof/kit hover rules point to non-existent elements (capture artefacts).
- HowTo/WhyCustomers have no header/footer → no site nav, no breadcrumbs; owner to confirm.

---

## 10. Suggested sections, blocks and metafields

### 10.1 New/shared sections

| Section file | Used by (this group) | Also used by | Blocks / settings |
|---|---|---|---|
| `rich-text` (Dawn, restyled) | Type intro / detail / cta | Contact, FAQ, Consultation | blocks: heading (H1/H2 select — only one H1 allowed; intro block = H1 from `custom.type_h1` or page title), text (rich text, dynamic source), buttons (optional); settings: padding top/bottom desktop/mobile (64/36, 36/36, 44/64; phone 48/27, 27/27, 33/48), alignment left/center, text column width 780. |
| `marquee-ticker` | Type proof | — | blocks: item (text, optional icon image_picker); settings: speed, bg colour (`#F5F3EE` default), text colour, font size 14/13. |
| `multicolumn-cards` (Dawn multicolumn restyled) | Type kit / ways / buying | Consultation multicolumn | blocks: column (heading H3, rich text); settings: heading H2, card bg, gap 8 / 4, padding. |
| `image-banner-hero` | DeckVsPatio hero | Home `image_banner` | image, overlay, H1/H2 select, text, button(s), height, padding (199.68/80). |
| `split-image-text` (story) | DeckVsPatio story, kit; RV steps/delivery/best; HowTo/WhyCustomers splits | — | image_picker, eyebrow, heading, rich text, list blocks, buttons, image side, colour scheme. |
| `verdict-box` | DeckVsPatio answer | — | heading, rich text, chip blocks (icon image, label, value, style 1/2/3). |
| `comparison-table-visual` | DeckVsPatio compare | — | 2 header blocks (image, tag, title, subtitle) + row blocks (icon, label, deck text, patio text) + takeaway (eyebrow, text, 2 buttons). Data could be a `comparison` metaobject. |
| `numbered-image-cards` | DeckVsPatio reasons | — | blocks: card (image, number, H3, text); columns 3/1. |
| `before-after-panels` | DeckVsPatio long_view | — | 2 panel blocks each with 4 tile sub-blocks (theme blocks), bottom banner (image, eyebrow, text, 2 buttons), sources text. |
| `feature-split-dark` | DeckVsPatio ground_level | — | image, eyebrow, H2, text, inset box (H3 + text), button. |
| `image-diagram` | DeckVsPatio foundation | — | eyebrow, H2, text, image_picker (alt from image), link. |
| `numbered-steps-image` | DeckVsPatio kit; RV layers (variant with hotspots) | SizePage/SizeComp `layers` | steps blocks (H3, text), image, hotspot positions (range settings). |
| `comparison-cards` (shared) | DeckVsPatio deck_cards | Home, ThankYou, FAQ | product pickers (price from product), badge, subtitle, 4 feature blocks (icon image + label), optional heading/link. |
| `video-carousel` (shared) | DeckVsPatio, RV | Home, product, State/City, Consultation | heading, text, video blocks (`video` setting + poster). |
| `real-life-gallery` (shared) | DeckVsPatio gallery | Home, Consultation, WhyADIY | image blocks, featured position, load-more count, lightbox. |
| `simple-gallery-mosaic` | RV gallery | — | heading, text, 7 image blocks. |
| `reviews-wall` (shared) | DeckVsPatio, RV | Home, product, Reviews, SizePage | heading setting; cards from `review` metaobjects (name, source, rating, title, text, image, video, product tag) filtered by list/collection; summary numbers from a `review_summary` metaobject (no hard-coded 4.8/1,865). |
| `faq-split` | DeckVsPatio faq, RV faq | City/State `faq` | eyebrow, H2, text, chat button; FAQ items from a `faq` metaobject list (page metafield `custom.faqs`); first-open toggle; style preset (DeckVsPatio vs RV colours); outputs FAQPage JSON-LD. |
| `material-cards` | RV materials | — | 2 card blocks (image, H3, button), text link. |
| `video-story` | RV story | — | video (video/video_url), poster, eyebrow, H3, text, buttons, 4 photo blocks. |
| Landing sections (`landing-topbar`, `landing-hero`, `landing-split-list`, `landing-steps`, `landing-stats-grid`, `landing-cta-band`, `landing-reviews`, `landing-two-paths`, `landing-faq`, `landing-final-cta`, `landing-compare-table`) | HowTo, WhyCustomers | — | each with blocks; shared between the two landing pages (only copy differs). FAQ items via metaobject; answers missing → placeholder. |
| `main-page` (Dawn) + RTE table styles | CompositeVsWood, BuildRight | Policies, Articles | page content. |
| `consultant-cta-banner` (section group) | all | 121 boards | heading, text, button label, link (`#chat` → opens chat widget). |

### 10.2 Metafields / metaobjects
- Page (deck type): `custom.type_h1`, `custom.type_intro` (rich_text), `custom.type_detail_heading`, `custom.type_detail_body` (rich_text). Or a `deck_type` metaobject (h1, intro, detail_heading, detail_body, seo fields) referenced by `page.metafields.custom.deck_type`.
- `faq_item` metaobject (question, answer rich_text); page metafield `custom.faqs` (list of faq_item) — DeckVsPatio (13), RV (15), HowTo (8, answers missing), WhyCustomers (8, answers missing).
- `review` metaobject (author, source Trustpilot/Google, rating, title, body, image, video, product/size, date) + `review_summary` (average, count, distribution) — single source for 4.8 / 1,865 / bars.
- `comparison_row` metaobject for DeckVsPatio compare (label, icon, deck, patio) — optional; blocks also fine.
- Product prices on deck cards from product objects.

### 10.3 SEO notes
- H1 sources: Type pages → metafield/page title; DeckVsPatio/RV hero → section setting (heading tag select, default H1 only on hero); HowTo/WhyCustomers → landing-hero H1; CompositeVsWood/BuildRight → page title in main-page.
- JSON-LD: FAQPage on DeckVsPatio and RV (answers exist); NOT on HowTo/WhyCustomers until answers exist. BreadcrumbList on guide pages (none shown in wireframe — confirm whether visible breadcrumbs are wanted on these "guide" pages; brief requires them on state/city/blog/policy only).
- DeckVsPatio vs blog Article14 overlap → canonical/differentiation decision.
- Large images below the fold → lazy; hero images eager + `fetchpriority=high`.
