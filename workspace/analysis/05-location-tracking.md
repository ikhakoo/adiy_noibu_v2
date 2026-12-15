# 05 – Location pages (deck builders by state / city) and order tracking (A-DIY Hub)

Sources (all in `/home/user/wireframe/`): `Directory`, `DiWest`, `DiSearch`, `DiNone`, `State` (New York), `StateB` (California), `City` (Buffalo NY), `CityB` (Albany NY), `StateAll`, `CityAll`, `MDirectory`, `MState`, `MCity`, `Tracking`, `HubInside`, `TrackEmpty`, `TrackBusy`, `TrackFound`, `TrackDay1/2/3/4/7`, `MTracking`, `SpecHub`, plus `SpecMedia` (it has the written Directory rules), `canvas.json` and `wf.css`.
I read everything programmatically: DOM walk, computed `.q .cNN{}` classes, `:hover` rules and the `renderVals()` / `wire()` logic. Copy in this report was extracted from the DOM by script, not retyped. Treat it as verbatim.

**Artboard sizes:** Directory 1440×7677 · MDirectory 390×6132 · State 1440×5507 (StateB 5559) · MState 390×6187 · City 1440×5875 (CityB 5791) · MCity 390×7138 · Tracking 1440×1461 · MTracking 390×2688 · HubInside 1440×1472 · TrackFound 1500 · TrackDay1–3 3824 · TrackDay4/7 2970 · StateAll 1440×2800 · CityAll 1440×2285 (both on the "Extra" page) · SpecHub 1280×726.

**canvas.json notes:** this group has no sticky notes (`n-*`). Section titles are "6. Order tracking" and "7. Location pages: deck builders by state and city". The written behaviour is in **SpecHub** (tracking) and **SpecMedia** (Directory search, tiles, load more). Both are quoted below.

**Style layer:** Directory, State, City and Tracking (plus their phone boards) are *captured live-site* pages (`.q` classes with computed px values). **HubInside** (the found and progress screens) is drawn only in the generic `wf.css` layer plus its own `.th-*` styles, so it has no live-site pixel values. For HubInside, take the values from its `<style>` block (listed in §6).

---

## 0. TL;DR for the build plan

| Page | Template (proposal) | Sections, in order |
|---|---|---|
| Deck builders near me (Directory) | `page.deck-builders.json` | `location-directory-hero` → `stat-bar` → `location-directory` (region tabs) → `faq-grouped` → `cta-band` → `consultant-cta-banner` (global) |
| State page ×48 | `page.state.json` (one template, data from a `deck_state` metaobject referenced by a page metafield) | `location-hero-split` → `three-ways` → `video-carousel`* → `comparison-table`* → `contractor-checklist` → `questions-grid` → `state-permits` → `diagrams` → `testimonial-quote` → `which-deck-intro`* → `icon-marquee`* → `which-deck`* → `elevation`* → `how-it-works`* → `engineering-warranty` → `location-cities-grid` → `faq-accordion`* → `cta-dark` → `consultant-cta-banner`* |
| City page ×100 | `page.city.json` (data from a `deck_city` metaobject) | `location-hero-overlay` → `builders-options` → `which-deck-intro`* → `icon-marquee`* → `which-deck`* → `video-carousel`* → `city-climate` → `how-it-works`* → `included` → `elevation`* → `city-permits` → `service-area` → `faq-accordion`* → `cta-dark` (city variant) → `consultant-cta-banner`* |
| Order tracking (A-DIY Hub) | `page.tracking.json` (`/pages/tracking`) | `order-hub` (one section with three views: search / order found / live progress) |

\* = shared with other pages (see §7). The State and City pages share `which-deck*`, `elevation`, `how-it-works`, `faq-accordion`, `video-carousel` and `consultant-cta-banner`.

**Biggest open questions (need your answer before building):**
1. **Composite colour conflict:** the City FAQ says *"in Amazon Gray or Forest Wood"* (Buffalo, Albany, MCity). Your rule says Amazon Grey only, and the wireframe spells it "Gray". → STOP, ask.
2. **Hub order lookup** cannot be done by a theme alone. It needs a backend (app proxy or the existing tracking endpoint). Showing name, email and phone for any typed order number is a privacy risk. → ask (§6.6).
3. **Hub progress trigger.** The prototype moves to "Step 2 / Packing" on working day 4. SpecHub and the board title "Working day 3 and later, 62%" say step 1 stays at 62%. → ask what starts step 2.
4. **Directory behaviour conflict.** The prototype boards (DiSearch / DiNone) show "Find my guide" with *"Guide found: Texas"* / *"We could not find that place. Try the full state name."*. SpecMedia says the search *"Filters states as you type; city names work too"* with *"No state or city matches that search. Try a state name, or clear the filter."* The state-tile **city panel** ("opens a panel of 10 city cards") is specified but **not drawn**. → ask which applies, and for a panel design.
5. **"Load more cities"** is on New York (10 cities, all already shown) but not on California (also 10). SpecMedia says it "Reveals the rest of the state's city cards". → ask whether there should be more than 10 cities, or whether the button should only show when there are more than 10.
6. **URLs.** The wireframe data uses `/pages/deck-builders-<state>` and `/pages/deck-builders-<city>-<st>` (live-site style). This report recommends keeping these as Shopify **pages** + metaobject reference rather than metaobject web pages (`/pages/<type>/<handle>`), to avoid redirects. → confirm.

---
## 1. Directory – "Deck builders near me" (`Directory`, `MDirectory`, `DiWest`, `DiSearch`, `DiNone`)

Root: `.q` page font Outfit, base `18px/32.4px`, letter-spacing .6px, page bg `#f7f9fa`. Header import 119px (sticky), Footer import 844px (desktop). Phone: HeaderM / FooterM.
Every section uses the same container: desktop `margin 0 96px` = **1248px** content width. Phone: `margin 0 20px` = **350px**.

### 1.1 Sections in order, with layout (desktop → phone)

| # | data-sec | Purpose | Key layout values (desktop · phone) |
|---|---|---|---|
| 1 | `hero` | Breadcrumb, eyebrow, H1, lede, search ("Find my guide"), "Popular:" state chips, trust row, image | bg #fff; padding 55.68/72 · 32/40. Row flex gap 80: copy 428px + media **740×600 radius 24** (bg #e8ebe6) · stacked, media 350×218.75 radius 24. Breadcrumb 14px/18.2 #8a8580, current 500 #20221d, separator #e3e0d8. Eyebrow 14px/600 uppercase ls 1.2px #3a6958 with a 10px dot. **H1 68px/500/74.12 ls −1.768px #20221d** · 38px/41.42 ls −.988. Lede 21px/31.92. Search form: white, 1px #cfcac0, radius 14, shadow `0 8px 24px rgba(26,38,31,.08)`, padding 8/8/8/24 (phone 8/8/8/16), gap 14. Input 18px, h54. Button "Find my guide" bg #3a6958, radius 10, 17px/600, padding 0 28, hover bg #194636. Chips: padding 9/16, radius 999, bg #f5f3ee, text #194636, 15px/500; hover bg #edf3f0. Trust row 15px, gap 22, 4px dot separators #cfcac0, stars ★★★★★ (#e8a33c) |
| 2 | `facts` | 4-stat band | bg **#194636**, padding 40/40 · 28/28. Value 38px/600/44.08 #fff. Label under it. 1px dividers rgba(255,255,255,.18) |
| 3 | `states` | Region tabs, "Only states with city guides" toggle, region groups with state tiles | bg #f5f3ee, padding 96/96 · 56/56. H2 46px/600/53.82 ls −.92 · 30px/35.1. Intro 18px/27.9, max 820. **Tabs** pill box: white, 1px #e3e0d8, radius 12, padding 4, gap 4. Tab padding 12/18, radius 9, 15px; active bg #194636 #fff 600; idle transparent #20221d 500, hover bg #f5f3ee. Phone: same box, 350 wide, scrolls sideways. Toggle switch 40×24, radius 999, off #cfcac0, on #194636 (JS), knob 18px white. Region H3 26px/600/33.02 + count 15px #8a8580. **Grid 5 columns × 236.8px, gap 16** · **2 columns × 169px, gap 12**. Tile: white, 1px #e3e0d8, radius 18, padding 20/22, column gap 12. Badge 44×44, radius 12 (bg #f5f3ee guide / #edf3f0 cities). Arrow circle 34px. Tile name H4 22px/600/28. Sub 14px/20: guide "Open state guide" #3a6958 500; cities "X · Y + 8 more" #4f453f; pill "10 city guides" 13px/600 #3a6958 on #edf3f0 radius 999. Hover: border #3a6958 + shadow `0 8px 24px rgba(26,38,31,.08)`. **Off tile (AK, HI):** bg #f5f3ee, text #8a8580, badge #ebe8e1, not a link |
| 4 | `faq` | Grouped FAQ: left side (eyebrow, H2, intro, group nav, help card) + right (search + 5 groups of `<details>`) | bg #fff, padding 109.44/109.44 · 56/56. Grid **440px + 712px, column-gap 96** · 1 column. H2 44px/600/51.92 ls −.88 · 30px/35.4. Nav box bg #f5f3ee radius 20 padding 10; link padding 14/14/14/18 radius 12; number 13px/600 #8a8580; count pill white #3a6958 13px/600; active link bg #194636, white 600 (num #9fc2b3, count bg #2b5a49). Phone: nav wraps. Help card bg #194636 radius 20 padding 28; H3 22px/600 #fff; text 15px/23 #cfe0d8; button white→#194636 text, radius 10, padding 13/22, hover bg #edf3f0. **Phone: the help card is not shown.** FAQ search box bg #f5f3ee radius 14, input h56 16px. Group badge 40×40 radius 10 bg #edf3f0, H3 26px/600/32, count 15px #8a8580. Item `<details>` bg #edf3f0, radius 16; question H4 20px/600/28; toggle 36px circle #194636 with a 12px white bar (rotates); answer 17px/27, padding 0 24 26 28, margin-top −10. First item (`Delivery & shipping` #1) starts **open** |
| 5 | `cta` | Dark-green CTA band | bg #194636, padding 80/80 · 48/48. Row: copy (flex-basis 480) + buttons, gap 48. H2 40px/600/48 #fff · 28px/33.6. Text 20px/30 #fff. Buttons padding 16/36, radius 6, 14px/600 uppercase ls 1.4px: solid white (#194636 text, hover #edf3f0) and outline white (hover white bg, #194636 text) |
| 6 | `consultant_cta_banner_qfpJDQ` | Global "Not sure what your space needs?" banner (shared by ~110 pages) | outer bg #1a1d1a, padding 36/36 · 27/27. Inner card bg #232723, 1px #2e332e, radius 12, padding 40/50. H2 40px/600/52 ls −.4 · 28px/36.4 centred. Button bg #1b4d3e radius 8 padding 14/28 14px/500; hover bg #000 + glow `0 0 10px #2b4f42, 0 0 2px #000, 0 0 30px rgba(43,79,66,.6)`, translateY(−2px) |

### 1.2 Behaviour

- **Region tabs:** `All 50` · `Northeast · 9` · `Midwest · 12` · `South · 16` · `West · 13`. A tab click hides the other regions (`DiWest` = West tab active, only the West group shows). `All 50` shows every region.
- **Toggle** "Only states with city guides": hides tiles without a city count, and hides a region when it is left empty.
- **"Find my guide" search**, as the prototype boards draw it:
  - Empty: the error message *"Type a state or city name first."*
  - A match on the start of a state tile name: *"Guide found: Texas"*. The tile scrolls into view with a 3px #7fb39f outline (`DiSearch`, typed "Texas").
  - No match: *"We could not find that place. Try the full state name."* (`DiNone`, typed "Paris").
  - The message box is injected after the form: error bg #fdecea / text #9c231b, success bg #e8f3ed / text #194636, radius 8, 15px. ⚠ These are prototype-tool colours, off-palette.
- **SpecMedia (written spec) differs.** Quoted verbatim:
  - *"Directory search — Filters states as you type; city names work too. "No state or city matches that search. Try a state name, or clear the filter.""*
  - *"State tiles — With cities: opens a panel of 10 city cards. Without: opens the state guide. Alaska and Hawaii read "Kit delivery not available" and cannot be clicked."*
  - *"Directory FAQ search — Filters questions and answers as you type. "No questions match that search. Try another word, or chat with a deck specialist.""*
  - *"Load more cities — Reveals the rest of the state's city cards. The button disappears afterwards."*
  - City-tile anchors point to `#dd-panel-<state>` (for example `#dd-panel-new-york`) and the pill has a `k-dd-tile__pill-closed` span, so an open state exists. **But no panel markup is drawn anywhere.** → need a design.
  - Placeholder text promises city search ("e.g. Ohio or Buffalo"). The prototype JS cannot find "Buffalo". Production should search a JSON index of states and cities rendered from the metaobjects.
- **FAQ group nav** links to `#faq-delivery-shipping`, `#faq-ordering-payment`, `#faq-building-installation`, `#faq-materials-specs`, `#faq-local-builders-permits`. Group 05 is drawn as active. → build as scroll-spy: the active group follows scroll.
- **Chips and tiles** are prototype links (some tiles wrongly point at `City.dc.html`). In the build: guide tile → that state's page; cities tile → the panel (or the state page); chip → the state page.
- "Chat with a deck specialist" opens the chat app (`#chat`).

### 1.3 Data the section needs
- Each state's name, abbreviation, region, page URL, number of city guides, a 2-city teaser (*"Buffalo · Brentwood + 8 more"*) and delivery availability (AK/HI = false). Region counts (*"9 states · 3 with city guides"*) can be computed from the metaobjects.
- Teaser pairs as drawn (not the first two of the StateAll city list, so store them explicitly): NJ *South Jersey · Verona*, NY *Buffalo · Brentwood*, PA *Philadelphia · Pittsburgh*, IL *Chicago · Naperville*, OH *Columbus · Cincinnati*, FL *Tampa · Jacksonville*, MD *Frederick · Baltimore*, VA *Northern Virginia · Fairfax*, CA *Los Angeles · Sacramento*, CO *Denver · Colorado Springs*. "+ 8 more" = city count − 2.
- Tile counts: Northeast 9 (3 with cities: NJ, NY, PA) · Midwest 12 (2: IL, OH) · South 16 (3: FL, MD, VA) · West 13 (2: CA, CO, plus AK and HI as "Kit delivery not available"). Total 50 tiles, 48 guides.
- FAQ: 5 groups of `faq_item`s (4/3/4/3/3 = 17 questions). The facts band: 4 blocks.

### 1.4 Phone differences (MDirectory)
H1 38px. Image goes under the copy, 350×218.75. Tile grid 2 columns. Tabs scroll sideways. FAQ is one column; the group nav wraps. **"Still have a question?" help card is hidden.** Section paddings are 56 (hero 32/40, facts 28, cta 48). Banner H2 28px centred. The copy is otherwise identical.

### 1.5 Verbatim copy – Directory (desktop; phone identical except the help card)
Consecutive `(p)` / `(a)` / `(p)` lines are one paragraph with an inline link.

- _(shared Header)_

#### `hero`
- (a) Home
- (nav) /
- (nav) Deck Builders Near Me
- (p) Deck guides for 48 states · 100 city guides
- **H1:** Deck Builders Near Me
- (p) Find your state, then your city: local deck costs, permit rules and what to ask a builder, plus a faster way to build it yourself with an engineered A-DIY kit.
- [input type=search placeholder="Search a state or city — e.g. Ohio or Buffalo"]
- (button) Find my guide
- Popular:
- (a) New York
- (a) California
- (a) Pennsylvania
- (a) New Jersey
- (a) Florida
- (a) Ohio
- ★★★★★
- 4.8 / 5 from 1,137 reviews
- Kit delivery in 10–14 business days
- Free design consultation
- [img alt="A-DIY pressure-treated wood deck with lounge seating in a backyard"]

#### `facts`
- (li) 48
- (li) State deck guides
- (li) 100
- (li) City guides across 10 states
- (li) 4.8 / 5
- (li) From 1,137 customer reviews
- (li) 10–14 days
- (li) Kit delivery (business days)

#### `states`
- **H2:** Browse deck guides by state
- (p) Pick your state for statewide costs and permit rules. States with a city count also have local guides for their busiest deck markets — open one to see its cities.
- (button) All 50
- (button) Northeast · 9
- (button) Midwest · 12
- (button) South · 16
- (button) West · 13
- [input type=checkbox placeholder="None"]
- (label) Only states with city guides
- **H3:** Northeast
- 9 states · 3 with city guides
- (a) CT
- **H4:** Connecticut
- (a) Open state guide
- (a) ME
- **H4:** Maine
- (a) Open state guide
- (a) MA
- **H4:** Massachusetts
- (a) Open state guide
- (a) NH
- **H4:** New Hampshire
- (a) Open state guide
- (a) NJ
- (a) 10 city guides
- **H4:** New Jersey
- (a) South Jersey · Verona + 8 more
- (a) NY
- (a) 10 city guides
- **H4:** New York
- (a) Buffalo · Brentwood + 8 more
- (a) PA
- (a) 10 city guides
- **H4:** Pennsylvania
- (a) Philadelphia · Pittsburgh + 8 more
- (a) RI
- **H4:** Rhode Island
- (a) Open state guide
- (a) VT
- **H4:** Vermont
- (a) Open state guide
- **H3:** Midwest
- 12 states · 2 with city guides
- (a) IL
- (a) 10 city guides
- **H4:** Illinois
- (a) Chicago · Naperville + 8 more
- (a) IN
- **H4:** Indiana
- (a) Open state guide
- (a) IA
- **H4:** Iowa
- (a) Open state guide
- (a) KS
- **H4:** Kansas
- (a) Open state guide
- (a) MI
- **H4:** Michigan
- (a) Open state guide
- (a) MN
- **H4:** Minnesota
- (a) Open state guide
- (a) MO
- **H4:** Missouri
- (a) Open state guide
- (a) NE
- **H4:** Nebraska
- (a) Open state guide
- (a) ND
- **H4:** North Dakota
- (a) Open state guide
- (a) OH
- (a) 10 city guides
- **H4:** Ohio
- (a) Columbus · Cincinnati + 8 more
- (a) SD
- **H4:** South Dakota
- (a) Open state guide
- (a) WI
- **H4:** Wisconsin
- (a) Open state guide
- **H3:** South
- 16 states · 3 with city guides
- (a) AL
- **H4:** Alabama
- (a) Open state guide
- (a) AR
- **H4:** Arkansas
- (a) Open state guide
- (a) DE
- **H4:** Delaware
- (a) Open state guide
- (a) FL
- (a) 10 city guides
- **H4:** Florida
- (a) Tampa · Jacksonville + 8 more
- (a) GA
- **H4:** Georgia
- (a) Open state guide
- (a) KY
- **H4:** Kentucky
- (a) Open state guide
- (a) LA
- **H4:** Louisiana
- (a) Open state guide
- (a) MD
- (a) 10 city guides
- **H4:** Maryland
- (a) Frederick · Baltimore + 8 more
- (a) MS
- **H4:** Mississippi
- (a) Open state guide
- (a) NC
- **H4:** North Carolina
- (a) Open state guide
- (a) OK
- **H4:** Oklahoma
- (a) Open state guide
- (a) SC
- **H4:** South Carolina
- (a) Open state guide
- (a) TN
- **H4:** Tennessee
- (a) Open state guide
- (a) TX
- **H4:** Texas
- (a) Open state guide
- (a) VA
- (a) 10 city guides
- **H4:** Virginia
- (a) Northern Virginia · Fairfax + 8 more
- (a) WV
- **H4:** West Virginia
- (a) Open state guide
- **H3:** West
- 13 states · 2 with city guides
- (li) AK
- **H4:** Alaska
- (li) Kit delivery not available
- (a) AZ
- **H4:** Arizona
- (a) Open state guide
- (a) CA
- (a) 10 city guides
- **H4:** California
- (a) Los Angeles · Sacramento + 8 more
- (a) CO
- (a) 10 city guides
- **H4:** Colorado
- (a) Denver · Colorado Springs + 8 more
- (li) HI
- **H4:** Hawaii
- (li) Kit delivery not available
- (a) ID
- **H4:** Idaho
- (a) Open state guide
- (a) MT
- **H4:** Montana
- (a) Open state guide
- (a) NV
- **H4:** Nevada
- (a) Open state guide
- (a) NM
- **H4:** New Mexico
- (a) Open state guide
- (a) OR
- **H4:** Oregon
- (a) Open state guide
- (a) UT
- **H4:** Utah
- (a) Open state guide
- (a) WA
- **H4:** Washington
- (a) Open state guide
- (a) WY
- **H4:** Wyoming
- (a) Open state guide

#### `faq`
- (p) Frequently asked questions
- **H2:** Deck Builder FAQs
- (p) Straight answers on delivery, ordering, building and permits. For local prices and permit offices, open your state or city guide.
- (a) 01
- (a) Delivery & shipping
- (a) 4
- (a) 02
- (a) Ordering & payment
- (a) 3
- (a) 03
- (a) Building & installation
- (a) 4
- (a) 04
- (a) Materials & specs
- (a) 3
- (a) 05
- (a) Local builders & permits
- (a) 3
- **H3:** Still have a question?
- (p) A-DIY deck specialists answer by live chat and phone, before and after you order.
- (button) Chat with a deck specialist
- [input type=search placeholder="Search questions — e.g. delivery, sizes, permits"]
- 01
- **H3:** Delivery & shipping
- 4 questions
- **H4:** How long does delivery take for an A-DIY deck kit?
- (p) Most A-DIY deck kits arrive within 10–14 business days of your order. After you order, your kit moves through manufacturing, assembly and inspection, and packing, and you can follow each stage in your
- (a) My A-DIY Hub
- (p) . If you'd rather have your deck arrive on a specific date, A-DIY Reserve lets you choose a future delivery date instead.
- **H4:** Which states does A-DIY ship to?
- (p) A-DIY delivers deck kits to homes anywhere in the continental United States, the lower 48 states. Delivery to Alaska and Hawaii isn't available yet. For deck costs, permit rules and local advice where you live, open your state guide in the
- (a) directory above
- (p) .
- **H4:** How much does shipping cost?
- (p) Shipping is $199 per order to any address in the continental US. Orders of $4,000 or more can ship free when a free-shipping offer is running; orders under $4,000 don't qualify. The kit price and shipping are both shown at checkout, so you know your full cost before you buy.
- **H4:** How can I track my deck kit order?
- (p) Track your order anytime in the My A-DIY Hub at
- (a) a-diy.com/pages/tracking
- (p) . It shows exactly where your kit is: order confirmed, manufacturing, assembly and inspection, packing, and shipped. If you have a question about your delivery, our team can help by live chat or phone.
- 02
- **H3:** Ordering & payment
- 3 questions
- **H4:** What payment options does A-DIY offer?
- (p) You can pay in four ways. Pay in full at checkout. Split the cost into 0% interest monthly payments for up to eight months, and your deck ships once it's paid off. Build now, pay later with financing if you're approved, and your deck is delivered right away. Or hold your deck with a $250 A-DIY Reserve deposit.
- **H4:** Can I reserve a deck now and have it delivered later?
- (p) Yes. With A-DIY Reserve, you pay a $250 non-refundable deposit to lock in today's price, then choose the future date you want your deck delivered. It works well if you're planning a deck for next season or still waiting on a permit, because your price is held in the meantime.
- **H4:** Can I order a custom deck size?
- (p) Yes. If you need a size that isn't listed, such as 20x20, our team can prepare a custom order with your dimensions, which you then purchase like any other kit. The easiest way to start is a
- (a) free design consultation
- (p) , where a deck specialist reviews your space and the size you have in mind.
- 03
- **H3:** Building & installation
- 4 questions
- **H4:** What tools do I need to build an A-DIY deck?
- (p) Just a drill. Everything else you need to assemble your A-DIY deck comes in the kit, including all the hardware and the Tuff Block footings, so there's no concrete to mix or pour.
- **H4:** What foundation does an A-DIY deck sit on?
- (p) Every A-DIY kit includes Tuff Block footings, so your deck sits on footing blocks rather than poured concrete footings. If your yard slopes or the ground is uneven, talk to a deck specialist before you order so we can plan the right setup for your site.
- **H4:** Do I need a contractor to install the deck, or can I build it myself?
- (p) You can build it yourself. A-DIY decks are professionally engineered kits that assemble in modular sections, and a drill is the only tool you need. A-DIY doesn't install decks, so if you'd rather not build it, hire a local handyman, carpenter or licensed contractor to assemble the kit. That's a middle path between a full-service deck builder and building from scratch: the kit supplies the engineered materials, and a local pro supplies the labor.
- **H4:** Can I get help while I build?
- (p) Yes. A-DIY deck specialists are available by phone and live chat before you order, while you build and after your deck is finished. Before you buy, you can also book a
- (a) free design consultation
- (p) to talk through your space, deck size and materials with a specialist.
- 04
- **H3:** Materials & specs
- 3 questions
- **H4:** What materials are A-DIY deck kits made from?
- (p) A-DIY deck kits come in two materials: pressure-treated, kiln-dried wood and composite decking. Both are framed with 2x8 joists and made in the USA. To compare the two on look, upkeep and cost, see our
- (a) composite vs wood guide
- (p) .
- **H4:** What deck sizes are available?
- (p) Pressure-treated wood kits come in 15 sizes, from 6x12 to 16x28. Composite kits come in 9 sizes, from 12x12 to 16x28, including 12x12, 12x20 and 16x20. See every size on the
- (a) Deck Kits by Size
- (p) page, and if you need something different, ask our team about a custom size.
- **H4:** Are steps and railings included?
- (p) Steps and railings are available as add-ons rather than included by default. Chat with our team to add them to your order, and a deck specialist can help you work out how many steps and how much railing your deck needs based on its height and layout.
- 05
- **H3:** Local builders & permits
- 3 questions
- **H4:** How do I find a good deck builder near me?
- (p) Start with your state in the
- (a) directory above
- (p) . Each state guide covers typical deck costs, the permits a builder should pull and the questions to ask before you hire. Then get at least three written, itemized quotes and check each contractor's license and insurance. Ask for photos of recent decks and references, and make sure the contract spells out materials, timeline, permits and the payment schedule.
- **H4:** Do I need a permit to build a deck?
- (p) Usually, yes. Most US cities and counties require a permit for a deck that's attached to your house or sits more than about 30 inches above the ground, and some require one for any deck. Rules vary by location, so open your city guide to find the office that issues deck permits where you live. A-DIY engineering diagrams show your deck's framing and footing layout, which you can take to your building department.
- **H4:** Is a deck kit a good alternative to hiring a deck builder?
- (p) For many ground-level and freestanding decks, yes. A local deck builder designs the deck, sources the materials and builds it, and their labor is part of your price. With an A-DIY kit, the engineered components, hardware and footings are delivered to your door, and you supply the labor yourself or hire a handyman to assemble it. For attached, raised or multi-level decks, a licensed deck builder is usually the better choice.

#### `cta`
- **H2:** Not sure which route is right for you?
- (p) Talk to a deck specialist about your state, your yard and your budget. We will tell you plainly whether a builder, a DIY build or an engineered A-DIY kit makes the most sense — no pressure.
- (a) Book a free design consultation
- (a) Call +1 (786) 358-2872

#### `consultant_cta_banner_qfpJDQ`
- **H2:** Not sure what your space needs?
- (p) Whatever your space calls for, our team can help you plan it right.
- (a) Talk to an Expert
- _(shared Footer)_

---

## 2. State page – New York (`State`, `MState`), compared with California (`StateB`)

Container: desktop `margin 0 40px` = **1360px** (hero row and most sections). Phone `margin 0 20px` = 350px. Breadcrumb: `Home / Deck Builders Near Me / Deck Builders in New York` (13px/18.2). The last crumb is plain text. **H1 count: 1** (hero). Heading order H1 → H2 per section → H3 → H4. The `which_deck_intro` section has **two H2s** ("Which deck is right for you?" + "Every A-DIY deck includes:"). That is acceptable, but note it.

### 2.1 Sections in order with layout (desktop · phone)

| # | data-sec | Purpose | Layout values | Varies per state? |
|---|---|---|---|---|
| 1 | `hero` | Breadcrumb, H1, 3 intro paragraphs, 2 buttons, photo | bg #fff, pad 69.12/72 · 40/40. Grid **637.19 + 669.06** (gap ≈54) · stacked; on phone the copy comes first (`order:1`), then the image (`order:2`). **H1 56px/500/64.4 ls −1.12 #000** · 34px/39.1 ls −.68. Image box 669×503.6 radius 20 (object-position 50% 60%) · 350×263.45 radius 20. Buttons `k-ss-btn`: padding 15/30 (phone 14/20), radius 8, 15px/500 uppercase ls 1.5, shadow `0 25px 25px rgba(61,43,31,.08)`. Primary bg #3a6958 (hover #194636). Second "dark" bg #000 | **Yes**: crumb, H1, 3 paragraphs, image + alt |
| 2 | `three_ways` | 3 option cards | bg #f5f3ee, pad 72 · 56. H2 40px/700/48 centred · 28px/33.6. 3 columns × 430.69, cards white radius 24 padding 28. H3 28px/400/36.4. Card 3 has a button "See Deck Kit Options" (`k-ss-btn--ink`, bg #20221d) | H2 name only |
| 3 | `video_carousel` | "Every Deck Has a Story" carousel of 16 videos | bg #fff, pad 56 · 42/60. H2 40px/600/46 #1c1b18 · 28/32.2. Cards **310×540 radius 12**, black. Prev/next 42px outline circles (hover bg #1b4d3e white). Per-card play/pause + mute 38px white circles, progress bar. Videos are muted and autoplay when in view | No |
| 4 | `comparison` | "Old way vs A-DIY" table | container margin 0 20 + padding 40/50 (1300 table). H2 40px/600/52 #121212. Table bg #fbfbfb, radius 4, h 636; header cells bg #121212 (A-DIY column **#426b58** with the logo image 100×25); body 15px/27, A-DIY column bg #edf3f0; row label bold. Button "Learn more" bg #3a6958 radius 8 padding 12/20 (hover #194636) | No |
| 5 | `contractor` | "How do you find and hire…": 3 cards (prepare / verify / quote) | bg #f5f3ee, pad 72. Grid **416.5 · 478.98 · 416.5**. Cards radius 24 padding 28; card 1 and 2 white, card 3 **dark #20221d** with its H3 in **#c4a484**. H3 24px/600/30.72 with a 1px bottom rule. Inner note box radius 12 padding 18 bg rgba(0,0,0,.08) | **Yes**: H2, intro, authority note, verify item 2, licensing note |
| 6 | `questions` | "Essential Questions to Ask": 10 rows | bg #f5f3ee, pad 72. H2 centred. Rows: white radius 8, padding 18/24, 20px/30 #20221d, gap 12 | Item 2 only |
| 7 | `permits` | State permits: intro, statewide code text, note, diagram figure, "Questions to Ask the Building Department" (8 items, 2 columns), local callout (NYC / Los Angeles) | bg #fff, pad 72. Top grid 629.13 + 666.88; note pill bg #edf3f0 radius 12 padding 14/18; figure white radius 24 padding 28.8. Lower grid **894.81 + 445.19**: left card bg #f6f4f2 radius 24 padding 36, list 2 columns × 405.4 with white items radius 12 padding 14/16, 44px icon tile #194636 radius 12. Right card **bg #194636** radius 24 padding 36 (icon rgba(255,255,255,.1)). H2 40px/700/46 #121212; H3 24px/600 | **Yes**: H2, lead line, statewide paragraph, note line, local callout H3 + body |
| 8 | `diagrams` | "What Do A-DIY Engineering Diagrams Show?" | bg #f5f3ee, pad 72. Grid 636.05 + 683.94 gap 40; image 636×490 radius 16 | No |
| 9 | `quote` | One testimonial, no heading | bg #fff, pad 72. Blockquote margin 0 104 (1152), centred; text 28px/600/37.24 #1b1c19; cite 15px/600 uppercase ls 2.25 **#c4a484** | **Yes** (quote + name) |
| 10 | `which_deck_intro` | Two H2s | bg #f7f9fa, pad 40/8 · 30/6. H2 40px/600/52 #121212 (phone 28 and 22) | No |
| 11 | `which_deck_icons` | 5 icon specs strip | bg #f8f8f8 pad 10 (phone 20). Strip bg #e9e9e9 radius 16 padding 24/30, space-around; icon 32×32; text 13px/16.25 #111 (first line 500). **Phone: items are duplicated, so it is an auto-scrolling marquee** | No |
| 12 | `which_deck` | Wood vs Composite product cards | bg #f7f9fa, pad 36 · 27. 2 columns × 637.5 gap 25 (wood card white, composite #ebeceb), radius 16. H3 22px/400 #000; price "From $3,699.00" / "From $5,700.00"; button "SHOP NOW →" bg #1b3d2f radius 6 13px ls 1 (hover black + glow). Feature rows: H4 17px/700 | No (prices = live product data) |
| 13 | `elevation` | Uneven ground / elevation / foundations | bg #fff, pad 72. Grid 629.13 + 666.88 (two photos 544×386 radius 24 and 333×246 radius 20, plus a badge "UP TO APPROX. 40 inches", bg #194636 radius 14). Lower 2 cards 670+670: **green #194636** card and **#f6f4f2** card, radius 24 padding 36. Foundations list 2 columns × 293, white items radius 12 | No |
| 14 | `how_it_works` | 6 steps + video | bg #f6f4f2, pad 72. Steps grid **6 × 210** gap 20; step cards white radius 16 padding 24/20. Number + phase label (PLAN/DELIVER/BUILD); H3 18px/600. Video 1360×585.5 radius 24, play button 86px white circle (hover scale 1.05), caption "WATCH / How Does A-DIY Work" | No (City changes H2 only) |
| 15 | `engineering` | Engineering, strength, warranty | bg **#194636**, pad 72 · 48. H2 #fff. Grid 670 + 670: video 670×671 radius 24 + 2 articles rgba(255,255,255,.06) radius 20 padding 32. "Review warranty →" link 13px/600 uppercase ls 1.3, #edf3f0 underline (hover white) | No |
| 16 | `cities` | City guide cards | bg #f5f3ee, pad 72. H2 40px/600/44. Intro. Grid **5 × 259.2**; card white radius 20 padding 12; media 235×236.7 radius 14; name 16px uppercase ls 1.6. Hover translateY(−3px) + shadow `0 30px 30px rgba(61,43,31,.08)`. Button "Load more cities" bg #194636 radius 6 padding 14/30 14px/600 uppercase (+ "↓" button). Footer line "Don’t see your community? A-DIY can still deliver to your area." | **Yes**: H2, intro, city list (+ load-more; NY has it, CA doesn't) |
| 17 | `faq` | 14 Q&A accordion | bg #fff, pad 72. H2 40px/600 centred. `<details>`, **first open**; question H3 18px/600/27 #26170c; chevron rotates 180°. | **Yes**: all 14 Q&As |
| 18 | `cta` | "Build the Deck You Need. Your Way." | bg **#20221d**, pad 72. H2 40px/600 **#c4a484**. 2 paragraphs. 3 feature cards (384 each, rgba(255,255,255,.1) radius 16 padding 24/20; H3 20px/400 #f6f4f2). Buttons "Explore Deck Kits" (#3a6958) + "Chat With a Design Consultant" (white) | **Yes**: paragraph 1 and 2 |
| 19 | `consultant_cta_banner_qfpJDQ` | Global banner | see §1.1 | No |

### 2.2 What varies between New York and California (verbatim, A = New York, B = California)
Everything not listed here is identical on both pages, so it is **fixed copy** (section settings / blocks), not state data.

**`hero`** (replace)
  - A: (li) Deck Builders in New York
  - A: **H1:** Deck Builders in New York: NY Deck Costs, Permits and a Faster Way to Build
  - A: (p) Planning a deck in New York usually begins with a few big questions: Should you hire a deck builder, purchase the materials yourself or use a professionally engineered system that arrives prepared for assembly?
  - A: (p) This guide explains the main options, what affects the cost, how permits work, what to ask a contractor and how to choose between pressure-treated wood and composite decking.
  - A: (p) A-DIY offers a third way to complete the project: a professionally engineered deck system delivered with coordinated components prepared for assembly. You can build it yourself or hire a local handyman, carpenter or contractor to help.
  - B: (li) Deck Builders in California
  - B: **H1:** Deck Builders in California: CA Deck Costs, Permits and a Faster Way to Build
  - B: (p) Planning a deck in California tends to start with the same few decisions: Do you hire a licensed deck contractor, buy the lumber and hardware yourself or order a professionally engineered deck system that arrives with its components prepared for assembly?
  - B: (p) This guide walks through each option, what drives the price, how California permits and fire-hazard-zone rules work, what to ask a contractor and how to decide between pressure-treated wood and composite decking.
  - B: (p) A-DIY offers a third route: a professionally engineered deck kit delivered with coordinated components prepared for assembly. Build it yourself or bring in a local handyman, carpenter or CSLB-licensed contractor to help.

**`hero`** (replace)
  - A: [img alt="A-DIY pressure-treated wood deck with outdoor lounge seating and a fire pit in a New York backyard"]
  - B: [img alt="Pressure-treated floating deck with a dining set and wicker patio chairs in front of a gray house"]

**`three_ways`** (replace)
  - A: **H2:** Three Ways to Build a Deck in New York
  - B: **H2:** Three Ways to Build a Deck in California

**`contractor`** (replace)
  - A: **H2:** How Do You Find and Hire a Deck Contractor in New York?
  - A: Start by defining the project before collecting estimates. Contractors cannot provide directly comparable quotes when each is pricing a different size, material, height or scope of work.
  - B: **H2:** How Do You Find and Hire a Deck Contractor in California?
  - B: Define the project before you start collecting estimates. Contractors cannot give you comparable quotes when each one is pricing a different size, material, height or scope of work.

**`contractor`** (replace)
  - A: (p) The New York Attorney General recommends obtaining multiple estimates, checking references, confirming insurance and understanding permit responsibilities before hiring a home-improvement contractor.
  - B: (p) The Contractors State License Board (CSLB) recommends getting at least three bids, checking references, verifying the license and confirming bond and workers’ compensation status before you hire, and California law caps the down payment at 10 percent of the contract price or $1,000, whichever is less.

**`contractor`** (replace)
  - A: (li) Required license or registration
  - B: (li) Active CSLB license number

**`contractor`** (replace)
  - A: (p) Home improvement contractor licensing requirements apply in certain New York jurisdictions, including New York City and several counties and municipalities. Confirm current requirements with the applicable local authority.
  - B: (p) In California, contracting work worth $1,000 or more in labor and materials requires an active CSLB license in the proper classification, and the small-job exemption applies only when the person has no employees and no building permit is needed. Look up the license, bond and workers’ compensation status at cslb.ca.gov before signing.

**`questions`** (replace)
  - A: (p) Are you licensed or registered where required?
  - B: (p) Is your CSLB license active and in the right classification?

**`permits`** (replace)
  - A: **H2:** New York Deck Permits
  - A: A permit may be required depending on the deck’s dimensions, height, location, attachment method and local rules.
  - A: (p) The New York State Uniform Code establishes minimum construction standards throughout the state except New York City. Local cities, towns, villages and counties generally administer and enforce the applicable codes. New York City maintains its own construction-code and permit system.
  - A: (p) Requirements may differ between neighboring municipalities.
  - B: **H2:** California Deck Permits
  - B: Whether a permit is needed depends on the deck’s size, height, location, attachment method and the rules of the city or county where you live.
  - B: (p) California adopts a statewide Building Standards Code (Title 24), which includes the California Residential Code, and the 2025 edition applies to permit applications filed on or after January 1, 2026. Cities and counties enforce the code and may add stricter local amendments. Under the statewide code, a freestanding deck of 200 square feet or less that sits no more than 30 inches above grade and does not serve the required exit door is exempt from a building permit, but zoning, setback and fire-hazard-zone rules can still apply.
  - B: (p) Properties in a Fire Hazard Severity Zone may fall under CBC Chapter 7A and CRC Section R337, which limit the decking materials you can use.

**`permits`** (replace)
  - A: **H3:** New York City
  - A: (p) New York City homeowners must follow current Department of Buildings requirements. The city may require approved plans and design work completed by a New York State licensed professional engineer or registered architect.
  - B: **H3:** Los Angeles
  - B: (p) Los Angeles homeowners work with the Los Angeles Department of Building and Safety (LADBS). Simple projects on the LADBS Express Permit eligibility list can be permitted online through PermitLA without plan review; everything else, including most new structures, is submitted through ePlanLA and goes through plan check. Confirm which path your deck falls under before you order.

**`quote`** (replace)
  - A: (blockquote) "The structural engineering was so precise that even the municipal inspector was impressed. I never thought I could build something this solid on my own."
  - A: (blockquote) — David Miller, Scarsdale
  - B: (blockquote) "As an engineer myself, I have a deep appreciation for good design and thoughtful execution. The engineering, material quality, packaging, instructions, logistics, and overall assembly process reflect a tremendous amount of planning and attention to detail."
  - B: (blockquote) — Victor Ainza, A-DIY customer

**`cities`** (replace)
  - A: **H2:** Building a Deck Across New York
  - A: From the tight permit requirements of the Five Boroughs to the heavy snow loads of Buffalo, our kits are engineered for the specific demands of New York State geography.
  - A: [img alt="Buffalo, NY"]
  - A: (a) Buffalo
  - A: [img alt="Brentwood, NY"]
  - A: (a) Brentwood
  - A: [img alt="Rochester, NY"]
  - A: (a) Rochester
  - A: [img alt="Albany, NY"]
  - A: (a) Albany
  - A: [img alt="New York City"]
  - A: (a) New York City
  - A: [img alt="Kings Park, NY"]
  - A: (a) Kings Park
  - A: [img alt="Central Islip, NY"]
  - A: (a) Central Islip
  - A: [img alt="Binghamton, NY"]
  - A: (a) Binghamton
  - A: [img alt="Brooklyn, NY"]
  - A: (a) Brooklyn
  - A: [img alt="Holtsville, NY"]
  - A: (a) Holtsville
  - A: (button) Load more cities
  - A: (button) ↓
  - B: **H2:** Building a Deck Across California
  - B: From the salt air of the San Diego coast to the dry summer heat of the Central Valley and the snow country of the Sierra, our kits are engineered for the demands of California’s many climates.
  - B: [img alt="Los Angeles, CA"]
  - B: (a) Los Angeles
  - B: [img alt="Sacramento, CA"]
  - B: (a) Sacramento
  - B: [img alt="San Diego, CA"]
  - B: (a) San Diego
  - B: [img alt="Orange County, CA"]
  - B: (a) Orange County
  - B: [img alt="Concord, CA"]
  - B: (a) Concord
  - B: [img alt="Winnetka, CA"]
  - B: (a) Winnetka
  - B: [img alt="Lancaster, CA"]
  - B: (a) Lancaster
  - B: [img alt="San Jose, CA"]
  - B: (a) San Jose
  - B: [img alt="Belmont, CA"]
  - B: (a) Belmont
  - B: [img alt="San Francisco Bay Area, CA"]
  - B: (a) Bay Area

**`faq`** (replace)
  - A: **H3:** Who builds decks in New York?
  - A: (p) In New York, you can hire a local deck contractor, build from raw lumber yourself, or use an A-DIY engineered deck kit. A-DIY delivers a complete deck system to your door, and you, a friend or a local handyman can assemble it in a few hours with just a drill.
  - A: **H3:** How much does it cost to build a deck in New York?
  - A: (p) Contractor prices in New York depend on your region, deck size, materials, height and local labor rates, and quotes in the NYC metro area are usually the highest. A-DIY deck kits start at $3,699 for pressure-treated wood and $5,700 for composite, typically 30–50% less than hiring a contractor. Use our deck cost calculator to compare prices in your area.
  - A: **H3:** Is there a cheaper alternative to hiring a deck builder in New York?
  - A: (p) Yes. An engineered deck kit gives you a real, structural deck without paying for a contractor’s design time and full labor. A-DIY kits arrive with everything you need, footings included, so there is no cutting, measuring or sourcing of materials.
  - A: **H3:** Is A-DIY a New York deck contractor?
  - A: (p) No. A-DIY does not install decks. We design, engineer and deliver complete deck kits anywhere in New York State. You can build it yourself or hire any local handyman, carpenter or contractor to assemble it for you.
  - B: **H3:** Who builds decks in California?
  - B: (p) California homeowners can hire a CSLB-licensed deck contractor, frame a deck from raw lumber themselves, or order an engineered A-DIY deck kit. A-DIY ships a complete deck system to your door, and you, a friend or a local handyman can put it together in a few hours with just a drill.
  - B: **H3:** How much does it cost to build a deck in California?
  - B: (p) Contractor pricing in California varies with the region, deck size, material, height and local labor rates, and quotes in the Bay Area and coastal metros tend to run highest. A-DIY deck kits start at $3,699 for pressure-treated wood and $5,700 for composite, typically 30–50% less than hiring a contractor. Use our deck cost calculator to compare prices in your area.
  - B: **H3:** Is there a cheaper alternative to hiring a deck builder in California?
  - B: (p) Yes. An engineered deck kit delivers a real, structural deck without the cost of a contractor’s design time and full crew labor. Every A-DIY kit arrives complete, Tuff Block footings included, so there is no cutting, measuring or sourcing of materials on your end.
  - B: **H3:** Is A-DIY a California deck contractor?
  - B: (p) No. A-DIY does not install decks and is not a contractor. We design, engineer and deliver complete deck kits to every part of California. Assemble it yourself or hire any local handyman, carpenter or CSLB-licensed contractor to do it for you.

**`faq`** (replace)
  - A: (p) Yes. Many New York homeowners hire a local handyman to assemble their A-DIY kit. Because the parts arrive ready to assemble with step-by-step instructions, assembly takes far less time than a custom build, which helps keep labor costs low.
  - A: **H3:** Do I need a permit to build a deck in New York?
  - A: (p) Often, yes. It depends on the deck’s size, height, location, whether it is attached to the house and your local rules. The New York State Uniform Code applies throughout the state except New York City, and your city, town or village enforces it. Always check with your local building department before you build.
  - A: **H3:** What are the deck permit rules in New York City?
  - A: (p) New York City has its own construction code and permit system, administered by the Department of Buildings. The city may require approved plans prepared by a New York State licensed professional engineer or registered architect, so contact the Department of Buildings before you order or build.
  - A: **H3:** How deep do deck footings need to be in New York?
  - A: (p) Under the Residential Code of New York State, footings for decks attached to a house must be protected from frost, which usually means extending below the local frost line set by your building department. Freestanding decks are exempt from the frost-line requirement, but some municipalities add their own rules, so always confirm locally.
  - A: **H3:** Can I build a deck on uneven or sloped ground in New York?
  - A: (p) Yes. An A-DIY deck can be installed over sloped or uneven ground by adjusting the supporting post heights to create a level deck surface. Supported configurations can be elevated to approximately 40 inches using the appropriate posts, foundations and bracing.
  - B: (p) Yes. Plenty of California homeowners hire a local handyman to assemble their A-DIY kit. Because the parts arrive ready to assemble with step-by-step instructions, the job takes far less time than a custom build, which keeps labor costs down. Keep in mind that an unlicensed handyperson in California may only take jobs under $1,000 with no employees and no building permit involved; larger jobs call for a CSLB-licensed contractor.
  - B: **H3:** Do I need a permit to build a deck in California?
  - B: (p) Often, yes. The California Residential Code exempts a freestanding deck of 200 square feet or less that is no more than 30 inches above grade and does not serve the required exit door, but anything larger, taller or attached to the house usually needs a permit. Your city or county enforces the code and may apply stricter local rules, so check with the building department before you build.
  - B: **H3:** What are the deck permit rules in Los Angeles?
  - B: (p) In the City of Los Angeles, permits are issued by the Los Angeles Department of Building and Safety (LADBS). Simple projects on the Express Permit eligibility list can be permitted online through PermitLA without plan review, while other work is submitted through ePlanLA for plan check. Contact LADBS to confirm which route applies to your deck before you order or build.
  - B: **H3:** How deep do deck footings need to be in California?
  - B: (p) Under the California Residential Code, deck footings must be placed at least 12 inches below undisturbed ground, and a deck attached to a frost-protected house must have footings that extend below the local frost line. Frost depth is shallow across most of California but increases in mountain areas, and freestanding decks are not held to the frost-line rule. Always confirm the depth with your building department.
  - B: **H3:** Can I build a deck on uneven or sloped ground in California?
  - B: (p) Yes. Sloped and hillside lots are common in California, and an A-DIY deck can be installed over uneven ground by adjusting the supporting post heights to create a level deck surface. Supported configurations can be elevated to approximately 40 inches using the appropriate posts, foundations and bracing.

**`faq`** (replace)
  - A: (p) Every A-DIY kit includes Tuff Block footings. Depending on your property, deck height and local requirements, other foundation systems may be used instead, such as sonotubes, helical piles, ground screws, in-ground posts or approved surface footing systems.
  - A: **H3:** Is pressure-treated wood or composite better for New York weather?
  - A: (p) Both work well in New York. Pressure-treated wood costs less upfront and can be stained or sealed, but it needs regular upkeep through snow, freeze-thaw cycles and humid summers. Composite costs more but needs no sanding, staining or sealing, resists fading and splintering, and its boards carry a 25-year warranty.
  - B: (p) Every A-DIY kit includes Tuff Block footings. Depending on your soil, slope, deck height and local requirements, a different foundation system may be used instead, such as sonotubes, helical piles, ground screws, in-ground posts or another approved surface footing system.
  - B: **H3:** Is pressure-treated wood or composite better for California weather?
  - B: (p) Both perform well in California. Pressure-treated wood costs less upfront and can be stained or sealed, but strong sun, coastal fog and winter rain mean it needs regular care as it ages. Composite costs more but needs no sanding, staining or sealing, resists fading and splintering, and its boards carry a 25-year warranty. In a fire hazard severity zone, confirm which decking materials your building department allows.

**`faq`** (replace)
  - A: **H3:** How long does delivery to New York take?
  - A: (p) A-DIY delivers to cities and towns across New York State, typically within 10–14 business days. Your deck arrives with all components and hardware included, so you can start building as soon as it arrives.
  - A: **H3:** Can I finance a deck in New York?
  - B: **H3:** How long does delivery to California take?
  - B: (p) A-DIY delivers to cities and towns throughout California, typically within 10–14 business days. The kit arrives with every component and all hardware included, so you can begin assembling as soon as it lands in your driveway.
  - B: **H3:** Can I finance a deck in California?

**`faq`** (replace)
  - A: (p) Yes. Diagrams for an applicable A-DIY configuration show dimensions, structural layout, beam, joist and post locations, lumber sizes and major connections, which can support your permit application. Your building department may still request a survey, site plan or stamped documents, and approval is not guaranteed.
  - B: (p) Yes. Diagrams for an applicable A-DIY configuration show dimensions, structural layout, beam, joist and post locations, lumber sizes and major connections, which can support your permit application. Your building department may still ask for a survey, site plan, fire-zone material details or stamped documents, and approval is not guaranteed.

**`cta`** (replace)
  - A: (p) A-DIY gives New York homeowners another option beyond commissioning a completely custom deck or building from loose raw materials.
  - A: (p) Choose the size and material, review the available engineering information and decide whether to assemble it yourself or hire local help.
  - B: (p) A-DIY gives California homeowners a practical alternative to commissioning a fully custom deck or starting from a pile of raw lumber.
  - B: (p) Pick the size and material, review the engineering information available for your configuration and decide whether to assemble it yourself or bring in local help.

Other per-state differences (not text):
- **Hero photo** differs: NY "…fire pit in a New York backyard" vs CA "Pressure-treated floating deck with a dining set…".
- NY `cities` shows **"Load more cities" + "↓"**. CA has no button (both have 10 cities).
- FAQ count: both 14. FAQ #2 ("How much does it cost…") repeats the prices $3,699 / $5,700.

### 2.3 Phone (MState)
Same copy. Hero stacks copy → image. H1 34px. All H2s 28px (cities 28/30.8; which_deck_intro H2 28 and 22). Section paddings 56 (video 42/60, engineering 48, which_deck 27, icons strip 20). Grids collapse to one column. The comparison table scrolls sideways (`overflow-x:auto`). The icon strip becomes a looping marquee (5 items duplicated). City cards in one column.

### 2.4 Verbatim copy – State page, New York (desktop = phone)
- _(shared Header)_

#### `hero`
- (a) Home
- (li) /
- (a) Deck Builders Near Me
- (li) /
- (li) Deck Builders in New York
- **H1:** Deck Builders in New York: NY Deck Costs, Permits and a Faster Way to Build
- (p) Planning a deck in New York usually begins with a few big questions: Should you hire a deck builder, purchase the materials yourself or use a professionally engineered system that arrives prepared for assembly?
- (p) This guide explains the main options, what affects the cost, how permits work, what to ask a contractor and how to choose between pressure-treated wood and composite decking.
- (p) A-DIY offers a third way to complete the project: a professionally engineered deck system delivered with coordinated components prepared for assembly. You can build it yourself or hire a local handyman, carpenter or contractor to help.
- (a) Explore Deck Options
- (a) See How A-DIY Works
- [img alt="A-DIY pressure-treated wood deck with outdoor lounge seating and a fire pit in a New York backyard"]

#### `three_ways`
- **H2:** Three Ways to Build a Deck in New York
- **H3:** Hire a Full Service Deck Contractor
- A deck builder can manage design, materials, permits, foundations, construction, inspections and cleanup. This is often the best choice when the project is highly customized or the homeowner wants one company to manage the entire job.
- **H3:** Build From Raw Materials
- The homeowner or builder purchases lumber, hardware and decking separately, then handles the design, measurements, cuts, structural layout and assembly. This approach offers flexibility but requires more planning and construction knowledge.
- **H3:** Use a Professionally Engineered Deck System
- A ready-to-assemble system uses a standardized design and coordinated components prepared for assembly. A-DIY is designed for homeowners who want a real structural deck without beginning with a loose pile of raw materials or completing every cut at the property.
- (a) See Deck Kit Options

#### `video_carousel`
- **H2:** Every Deck Has a Story
- (p) From the first piece coming together to your new favorite place, see the A-DIY experience through the people who’ve built it.
- [video cards ×16, poster alt=""]

#### `comparison`
- **H2:** There’s the old way. And there’s A-DIY.
- (th) FEATURE
- [img alt="A-DIY logo"]
- (th) Traditional DIY
- (th) Contractor
- (td) Price
- (td) 30-50% less
- (td) Costs vary, often higher than expected
- (td) Paying premium for time and labor
- (td) Time to Build
- (td) Few Hours
- (td) Endless weekends, losing precious time
- (td) Weeks of waiting and delays
- (td) Family Time
- (td) More time to create memories
- (td) Missed moments with loved ones
- (td) Time spent coordinating and stressing
- (td) Ease & Convenience
- (td) Like LEGO for adults
- (td) Frustrating and overwhelming
- (td) Stressful scheduling and oversight
- (td) Fulfillment
- (td) Instant gratification
- (td) Frustrating trial and error
- (td) Watching someone else do it
- (td) Customization
- (td) Tailored to your dreams
- (td) Depends on skill and time
- (td) Limited by budget and contractor
- (td) Stress Level
- (td) Low — focus on what matters
- (td) High — unexpected complications
- (td) High — unforeseen challenges
- (td) Memories
- (td) Building together, bonding
- (td) Struggling, less time to enjoy
- (td) Waiting, watching, worrying
- (a) Learn more

#### `contractor`
- **H2:** How Do You Find and Hire a Deck Contractor in New York?
- Start by defining the project before collecting estimates. Contractors cannot provide directly comparable quotes when each is pricing a different size, material, height or scope of work.
- **H3:** Prepare a short written description containing:
- (li) Approximate deck dimensions
- (li) Preferred material
- (li) Proposed height
- (li) Attached or freestanding design
- (li) Stairs and railings
- (li) Existing deck removal
- (li) Site conditions
- (li) Permit responsibility
- (p) Then collect multiple written estimates and compare the same scope.
- (p) The New York Attorney General recommends obtaining multiple estimates, checking references, confirming insurance and understanding permit responsibilities before hiring a home-improvement contractor.
- **H3:** What Should You Verify?
- (li) Business identity and address
- (li) Required license or registration
- (li) Liability and workers’ compensation coverage
- (li) Recent references and completed projects
- (li) Written project scope
- (li) Payment schedule
- (li) Warranty terms
- (li) Expected start and completion dates
- (p) Home improvement contractor licensing requirements apply in certain New York jurisdictions, including New York City and several counties and municipalities. Confirm current requirements with the applicable local authority.
- **H3:** What Should a Written Deck Quote Include?
- (li) Deck dimensions and layout
- (li) Lumber grade and framing dimensions
- (li) Surface material and brand
- (li) Hardware and connectors
- (li) Footings, posts and bracing
- (li) Stairs and railings
- (li) Permit and engineering responsibility
- (li) Demolition, disposal and cleanup
- (li) Schedule, payments and warranty
- (li) All exclusions and allowances

#### `questions`
- **H2:** Essential Questions to Ask
- (p) Have you completed similar decks in this city or county?
- (p) Are you licensed or registered where required?
- (p) Can you provide current proof of insurance?
- (p) What lumber, framing dimensions and decking product are included?
- (p) What foundation system is proposed?
- (p) Who handles permits, plans and inspections?
- (p) Are stairs, railings, demolition and cleanup included?
- (p) How are changes and unexpected work priced?
- (p) What is the payment schedule?
- (p) What workmanship and material warranties apply?

#### `permits`
- **H2:** New York Deck Permits
- A permit may be required depending on the deck’s dimensions, height, location, attachment method and local rules.
- (p) The New York State Uniform Code establishes minimum construction standards throughout the state except New York City. Local cities, towns, villages and counties generally administer and enforce the applicable codes. New York City maintains its own construction-code and permit system.
- (p) Requirements may differ between neighboring municipalities.
- [img alt="Exploded engineering diagram of an A-DIY deck kit showing decking, joists, beams and footings"]
- **H3:** Questions to Ask the Building Department
- (li) Does the proposed deck require a permit?
- (li) Is zoning approval, a site plan or a survey required?
- (li) What setbacks apply?
- (li) Are stamped plans required?
- (li) What footing information must be submitted?
- (li) What inspections are required?
- (li) Are stairs or railings required at the proposed height?
- (li) Can the homeowner perform the work?
- **H3:** New York City
- (p) New York City homeowners must follow current Department of Buildings requirements. The city may require approved plans and design work completed by a New York State licensed professional engineer or registered architect.

#### `diagrams`
- **H2:** What Do A-DIY Engineering Diagrams Show?
- [img alt="Pressure-treated A-DIY deck sections stacked before assembly"]
- (p) Diagrams for an applicable A-DIY configuration may show:
- (li) Overall dimensions and structural layout
- (li) Beam and joist locations
- (li) Post locations
- (li) Lumber dimensions and type
- (li) Major connections
- (li) Assembly configuration
- (p) The building department may still request property specific information, such as a survey, site plan, setbacks, foundation details, stairs, railings, attachment details or professionally stamped documents.
- (p) Requirements vary by municipality, and the local building department has final authority. A-DIY diagrams can support a permit application but do not guarantee approval.

#### `quote`
- (blockquote) "The structural engineering was so precise that even the municipal inspector was impressed. I never thought I could build something this solid on my own."
- (blockquote) — David Miller, Scarsdale

#### `which_deck_intro`
- **H2:** Which deck is right for you?
- (p) Wood or composite. Two ways to make it yours. One remarkably simple way to build it.
- **H2:** Every A-DIY deck includes:

#### `which_deck_icons`
- [img alt="Engineered for"]
- (p) Engineered for
- (p) 15,000+ lbs
- [img alt="Assembles in a"]
- (p) Assembles in a
- (p) few hours
- [img alt="Grade 1 Treated &"]
- (p) Grade 1 Treated &
- (p) Kiln-Dried Lumber
- [img alt="Professional-grade"]
- (p) Professional-grade
- (p) structural system
- [img alt="5-year structural"]
- (p) 5-year structural
- (p) warranty

#### `which_deck`
- Best Selling
- **H3:** Wood Deck Kit
- From
- $3,699.00
- (p) Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried.
- (a) SHOP NOW →
- [img alt="Wood Deck Kit"]
- [img alt=""]
- **H4:** Real wood beauty
- (p) Authentic Southern Yellow Pine with the warmth, texture, and character only real wood can offer.
- [img alt=""]
- **H4:** Kiln-dried, pressure-treated lumber
- (p) Grade 1 lumber engineered to help reduce warping, twisting, and shrinking over time.
- [img alt=""]
- **H4:** Finish it your way
- (p) Can be stained or sealed to match your home, your backyard, and your style.
- [img alt=""]
- **H4:** Lower upfront investment
- (p) A more budget-friendly way to get a professional-grade deck system.
- [img alt=""]
- **H4:** Ongoing maintenance required
- (p) Best for homeowners who don’t mind occasional sealing, staining, and upkeep.
- [img alt=""]
- **H4:** Best for:
- (p) Homeowners who want the natural look of real wood and more flexibility at a lower starting price.
- LOW MAINTENANCE
- **H3:** Composite Deck Kit
- From
- $5,700.00
- (p) Engineered For Lasting Beauty.
- (a) SHOP NOW →
- [img alt="Composite Deck Kit"]
- [img alt=""]
- **H4:** Premium wood-inspired finish
- (p) Rich, natural-looking colors designed to deliver the look of wood with a more refined finish.
- [img alt=""]
- **H4:** Low-maintenance surface
- (p) No sanding, staining, or sealing required
- [img alt=""]
- **H4:** Fade and splinter resistant
- (p) Built to stay beautiful season after season with less upkeep.
- [img alt=""]
- **H4:** 25-Year Warranty
- (p) Structural, stain & fade warranty on composite boards.
- [img alt=""]
- **H4:** Premium long-term ownership
- (p) A higher-end option for homeowners who want less maintenance and more convenience.
- [img alt=""]
- **H4:** Best for:
- (p) Homeowners who want the look of wood without the regular upkeep.

#### `elevation`
- **H2:** Uneven Ground, Elevated Decks and Foundation Options
- (p) An A-DIY deck may be installed over sloped or uneven ground by adjusting the supporting post heights to establish a level deck surface.
- [img alt="Elevated A-DIY deck with stairs and railings beside a home"]
- [img alt="A-DIY deck on adjustable posts over sloped ground"]
- UP TO APPROX.
- 40
- inches
- Supported elevation
- **H3:** Supported Elevation
- (p) Supported configurations may be elevated to approximately 40 inches using the appropriate posts, foundations and bracing.
- (p) Depending on the height and configuration, the project may also require:
- (li) +
- (li) Longer posts
- (li) +
- (li) Additional bracing
- (li) +
- (li) Stairs
- (li) +
- (li) Railings
- (li) +
- (li) Additional engineering
- (li) +
- (li) Permit approval
- **H3:** Foundation and Footing Options
- (p) Depending on the property, configuration and local approval, suitable systems may include:
- (li) Sonotubes
- (li) Helical piles
- (li) Ground screws
- (li) In-ground posts
- (li) Approved surface footing systems
- (li) Other site-specific foundations

#### `how_it_works`
- **H2:** How Does A-DIY Work?
- (li) 01
- (li) PLAN
- **H3:** Choose the Size and Material
- (p) Select an available deck size, pressure treated or composite surface and applicable options.
- (li) 02
- (li) PLAN
- **H3:** Review the Property
- (p) Confirm the available space, ground conditions, slope, proposed height, drainage and delivery access.
- (li) 03
- (li) PLAN
- **H3:** Confirm Permits and Foundations
- (p) Contact the local building department and select a suitable foundation system for the property.
- (li) 04
- (li) DELIVER
- **H3:** Receive the Deck Kit
- (p) The coordinated components are delivered to the property.
- (li) 05
- (li) BUILD
- **H3:** Assemble It or Hire Local Help
- (p) Complete the assembly yourself or hire a local handyman.
- (li) 06
- (li) BUILD
- **H3:** Complete Required Inspections
- (p) Arrange any inspections or final approvals required by the municipality.
- [img alt="A homeowner assembling A-DIY deck joists beside a travel trailer"]
- WATCH
- How Does A-DIY Work

#### `engineering`
- **H2:** Engineering, Strength and Warranty
- (p) A-DIY deck configurations are professionally engineered.
- [img alt="A pickup truck parked on an A-DIY deck during a load test"]
- STRUCTURAL RATING
- **H3:** Verified Structural Rating
- (p) Applicable A-DIY deck configurations are engineered to hold up to 15,000 pounds when properly assembled, supported and installed according to the applicable specifications.
- Structural performance depends on correct assembly, the selected configuration, suitable foundations, footing installation, site conditions, post height, bracing, connections and compliance with applicable engineering information.
- WARRANTY
- **H3:** Five-Year Structural Warranty
- (p) A-DIY deck systems include a five-year structural warranty, subject to the written terms, approved uses, correct installation, limitations and exclusions.
- Composite surface boards come with a 25 years manufacturer warranty.
- (a) Review warranty
- (a) →

#### `cities`
- **H2:** Building a Deck Across New York
- From the tight permit requirements of the Five Boroughs to the heavy snow loads of Buffalo, our kits are engineered for the specific demands of New York State geography.
- [img alt="Buffalo, NY"]
- (a) Buffalo
- [img alt="Brentwood, NY"]
- (a) Brentwood
- [img alt="Rochester, NY"]
- (a) Rochester
- [img alt="Albany, NY"]
- (a) Albany
- [img alt="New York City"]
- (a) New York City
- [img alt="Kings Park, NY"]
- (a) Kings Park
- [img alt="Central Islip, NY"]
- (a) Central Islip
- [img alt="Binghamton, NY"]
- (a) Binghamton
- [img alt="Brooklyn, NY"]
- (a) Brooklyn
- [img alt="Holtsville, NY"]
- (a) Holtsville
- (button) Load more cities
- (button) ↓
- (p) Don’t see your community? A-DIY can still deliver to your area.

#### `faq`
- **H2:** Frequently Asked Questions
- **H3:** Who builds decks in New York?
- (p) In New York, you can hire a local deck contractor, build from raw lumber yourself, or use an A-DIY engineered deck kit. A-DIY delivers a complete deck system to your door, and you, a friend or a local handyman can assemble it in a few hours with just a drill.
- **H3:** How much does it cost to build a deck in New York?
- (p) Contractor prices in New York depend on your region, deck size, materials, height and local labor rates, and quotes in the NYC metro area are usually the highest. A-DIY deck kits start at $3,699 for pressure-treated wood and $5,700 for composite, typically 30–50% less than hiring a contractor. Use our deck cost calculator to compare prices in your area.
- **H3:** Is there a cheaper alternative to hiring a deck builder in New York?
- (p) Yes. An engineered deck kit gives you a real, structural deck without paying for a contractor’s design time and full labor. A-DIY kits arrive with everything you need, footings included, so there is no cutting, measuring or sourcing of materials.
- **H3:** Is A-DIY a New York deck contractor?
- (p) No. A-DIY does not install decks. We design, engineer and deliver complete deck kits anywhere in New York State. You can build it yourself or hire any local handyman, carpenter or contractor to assemble it for you.
- **H3:** Can I hire someone to assemble an A-DIY deck?
- (p) Yes. Many New York homeowners hire a local handyman to assemble their A-DIY kit. Because the parts arrive ready to assemble with step-by-step instructions, assembly takes far less time than a custom build, which helps keep labor costs low.
- **H3:** Do I need a permit to build a deck in New York?
- (p) Often, yes. It depends on the deck’s size, height, location, whether it is attached to the house and your local rules. The New York State Uniform Code applies throughout the state except New York City, and your city, town or village enforces it. Always check with your local building department before you build.
- **H3:** What are the deck permit rules in New York City?
- (p) New York City has its own construction code and permit system, administered by the Department of Buildings. The city may require approved plans prepared by a New York State licensed professional engineer or registered architect, so contact the Department of Buildings before you order or build.
- **H3:** How deep do deck footings need to be in New York?
- (p) Under the Residential Code of New York State, footings for decks attached to a house must be protected from frost, which usually means extending below the local frost line set by your building department. Freestanding decks are exempt from the frost-line requirement, but some municipalities add their own rules, so always confirm locally.
- **H3:** Can I build a deck on uneven or sloped ground in New York?
- (p) Yes. An A-DIY deck can be installed over sloped or uneven ground by adjusting the supporting post heights to create a level deck surface. Supported configurations can be elevated to approximately 40 inches using the appropriate posts, foundations and bracing.
- **H3:** Which footings come with an A-DIY deck?
- (p) Every A-DIY kit includes Tuff Block footings. Depending on your property, deck height and local requirements, other foundation systems may be used instead, such as sonotubes, helical piles, ground screws, in-ground posts or approved surface footing systems.
- **H3:** Is pressure-treated wood or composite better for New York weather?
- (p) Both work well in New York. Pressure-treated wood costs less upfront and can be stained or sealed, but it needs regular upkeep through snow, freeze-thaw cycles and humid summers. Composite costs more but needs no sanding, staining or sealing, resists fading and splintering, and its boards carry a 25-year warranty.
- **H3:** How strong is an A-DIY deck?
- (p) Applicable A-DIY deck configurations are engineered to hold up to 15,000 pounds when properly assembled, supported and installed according to the applicable specifications. Every A-DIY deck system also includes a five-year structural warranty.
- **H3:** How long does delivery to New York take?
- (p) A-DIY delivers to cities and towns across New York State, typically within 10–14 business days. Your deck arrives with all components and hardware included, so you can start building as soon as it arrives.
- **H3:** Can I finance a deck in New York?
- (p) Yes. You can choose Build Now, Pay Later financing through Affirm (subject to approval), 0% split payments over up to eight months, or A-DIY Reserve, a $250 deposit that locks in today’s price for a future delivery date.
- **H3:** Can A-DIY engineering diagrams help with my permit?
- (p) Yes. Diagrams for an applicable A-DIY configuration show dimensions, structural layout, beam, joist and post locations, lumber sizes and major connections, which can support your permit application. Your building department may still request a survey, site plan or stamped documents, and approval is not guaranteed.

#### `cta`
- **H2:** Build the Deck You Need. Your Way.
- (p) A-DIY gives New York homeowners another option beyond commissioning a completely custom deck or building from loose raw materials.
- (p) Choose the size and material, review the available engineering information and decide whether to assemble it yourself or hire local help.
- **H3:** No cutting
- (p) Every part is precision cut and engineered to fit seamlessly.
- **H3:** No measuring
- (p) Follow the step by step instructions and all parts fit together like lego.
- **H3:** No guesswork
- (p) 3D instructional app, guiding you step by step for a seamless build.
- (a) Explore Deck Kits
- (button) Chat With a Design Consultant

#### `consultant_cta_banner_qfpJDQ`
- **H2:** Not sure what your space needs?
- (p) Whatever your space calls for, our team can help you plan it right.
- (a) Talk to an Expert
- _(shared Footer)_

---

## 3. City page – Buffalo NY (`City`, `MCity`), compared with Albany NY (`CityB`)

Container 1360 (margin 0 40). Breadcrumb `Home / Deck Builders Near Me / Deck Builders in New York / Buffalo` (13px, white on the hero). **H1 count: 1.** ⚠ Desktop Buffalo H1 has a `<br>` (*"Deck Builders Near Me in Buffalo, NY? <br>Build Your Own Deck With an A-DIY Kit"*). Albany desktop and Buffalo phone have no `<br>`. → make the line break a setting (or put it in the data).

### 3.1 Sections in order with layout

| # | data-sec | Purpose | Layout values (desktop · phone) | Varies per city? |
|---|---|---|---|---|
| 1 | `hero` | Full-bleed photo card with dark gradient, location pill, breadcrumb, H1, intro, 2 buttons | Outer padding 24/40/0. Card **1360×653 radius 32** bg #123426, image cover, overlay `linear-gradient(90deg, rgba(13,31,23,.9), rgba(13,31,23,.62), rgba(13,31,23,.05))`. Content grid padding **64/96**, 848 wide, gap 20. Pill "Buffalo, NY" padding 9/16, radius 999, bg rgba(255,255,255,.12), 1px rgba(255,255,255,.28), blur 16, 13px/600. **H1 51.84px/500/57.024 ls −1.0368 #fff**. Buttons "Shop Deck Kits" (#3a6958) + "Free Design Consultation" (white). **Phone:** no card radius; image on top 390×240, then a green (#194636) panel with padding 4/20/36, H1 34px/37.4; **the button styles swap** (first = white fill, second = outline white) | **Yes**: image, pill, crumb, H1, intro |
| 2 | `builders` | H2 + intro, 3 option cards with meters, testimonial + "ask these questions" panel | bg #fff, pad 72 · 56. Intro grid 1100. Cards 3 × 434.66 gap 28, card 3 dark (H3 white, "Smart Choice" badge, button "See Deck Kit Options" white). H3 28px/400/35. Meters (`dl`): "Upfront cost / Your time & effort / Planning guesswork", 3 dots each. **Contractor 3/2/2 · Traditional DIY 2/3/3 · A-DIY 2/1/1** (aria-label "n of 3"). Lower panel grid **600 + 760**, radius 28, bg #f5f3ee, h 520: photo with a glass caption (rgba(25,70,54,.86), blur 20, radius 16, padding 22/24; quote 19px/28; caption 13px/600 uppercase **#c4a484**) + questions (H3 28px/600; numbered list 2 columns × 312; buttons "Chat with a Deck Specialist" (#3a6958) + "Shop Deck Kits" (outline)) | **Yes**: H2, intro, option-1 title/alt/body, option-2 body, option-3 body, H3, 8 questions |
| 3–5 | `which_deck_intro`, `which_deck_icons`, `which_deck` | Same as State §2.1 rows 10–12 | | No |
| 6 | `video_carousel` | Same component, different heading/description | H2 "See How Easy It Is to Build an A-DIY Deck Kit" | No (page-type copy) |
| 7 | `climate` | Climate H2 + intro, photo + 4 climate cards, 4-stat bar, "best time" card with a 4-step timeline + Reserve button | bg **#194636**, pad 72. Head 1100 centred. Grid **700 + 620** gap 40 (image with label + cards; H3 22px/500). Stat bar: 4 × 335.5, radius 22, bg rgba(255,255,255,.07), 1px dividers, cell padding 24/30. Best-time card white radius 28, grid **520 + 840**, padding 48/52, H3 28px/600, timeline 4 × 172. Button "Reserve for Spring Delivery — $250" (#3a6958). Phone: stats 2 × 168; timeline vertical. ⚠ On phone the timeline card's inner grid is 411px inside a 350px card (overflow bug in the wireframe) | **Yes**: H2, intro, image label, 4 cards, stats 1, 2 and 4 labels, best-time H3/intro, 4 timeline bodies |
| 8 | `how_it_works` | Same as State, H2 "…for Buffalo Homeowners?" | | H2 name |
| 9 | `included` | "What's Included": 8 cards + "Make It Yours" panel | bg #f5f3ee, pad 72. Cards grid 4 × 325 gap 20, white, 1px border, radius 20, padding 26, H3 20px/600. Panel white radius 24, shadow `0 30px 30px rgba(61,43,31,.08)`, padding 32/48/32/32, grid 520 + 712 gap 48, H3 28px/600, button "Shop Deck Kits" (ink #20221d) | No |
| 10 | `elevation` | Same as State | | No |
| 11 | `permits` | H2, intro, rule of thumb, **interactive-looking "Permit quick check" decision tree**, 3 jurisdiction cards, 4-step "How to get a permit", questions + diagrams card | bg #fff, pad 72. Top grid **588 + 700** gap 72; quick-check card bg #f5f3ee radius 28 padding 32 (tree: Yes → "A permit is usually required"; No → "Is it more than 30 in. above grade?" → Yes "Permit usually required" / No "Often exempt*"). H3 "Deck Permits & Building Codes in Buffalo, NY" 28px/600 centred, margin-top 64. 3 cards (image + eyebrow chip + H4 24px/400 + text). Steps card bg #f5f3ee radius 28 padding 44/48/48, 4 × 301. Bottom grid **732 + 600**: questions (2 columns × 319) + "Not sure what your lot allows?" box with button "Talk to a Specialist" (#194636, radius 6), and the **green #194636 card** radius 28 padding 40 ("Can A-DIY Diagrams Help With My Permit?", tags "Dimensions · 2x8 joists · Beams · Post locations" on #3a6958 radius 16, button "Ask About Permit Diagrams" white) | **Yes** (see diff). ⚠ The footnote *"…under the NYS Residential Code"*, the card "New York State Uniform Code" and the FAQ "Under the New York State Residential Code…" are **state-level**. They read the same for Buffalo and Albany but must change for cities in other states |
| 12 | `service_area` | H2 + paragraph + the other cities of the same state (9 cards, centred flex-wrap, gap 28/20) | bg #fff, pad 72 | **Yes**: H2 (region name), paragraph. List = state's cities minus the current one, in the state's order |
| 13 | `faq` | City FAQ accordion (Buffalo 17, Albany 12) | as State. First item open | **Yes** (count varies) |
| 14 | `cta` | "Ready to Build Your Own Deck in Buffalo?" + 3 cards + 2 buttons + phone line | bg #20221d, pad 72. H2 40px/**700** #c4a484. Cards 3 × 437.33, rgba(255,255,255,.06), 1px border, radius 16, padding 28, centred. "Prefer to talk? Call our deck specialists at **1 (786) 358-2872**" | **Yes**: H2, paragraph, "Delivered to Buffalo" |
| 15 | `consultant_cta_banner_qfpJDQ` | Global banner | | No |

### 3.2 What varies between Buffalo and Albany (verbatim, A = Buffalo, B = Albany)

**`hero`** (replace)
  - A: [img alt="Pressure-treated wood deck with steps and patio dining set behind a white house"]
  - A: Buffalo, NY
  - B: [img alt="Pressure-treated wood deck with grill and chairs beside a shingled house"]
  - B: Albany, NY

**`hero`** (replace)
  - A: (li) Buffalo
  - A: **H1:** Deck Builders Near Me in Buffalo, NY?
  - A: **H1:** Build Your Own Deck With an A-DIY Kit
  - A: (p) Build your own deck with professionally engineered, ready-to-assemble wood and composite deck kits, delivered curbside to homes across Buffalo and Erie County. Framing, decking, footings and hardware are included, so a drill is the only tool you need.
  - B: (li) Albany
  - B: **H1:** Deck Builders Near Me in Albany, NY? Build Your Own Deck With an A-DIY Kit
  - B: (p) Skip the contractor waitlist and build your own deck. A-DIY delivers professionally engineered wood and composite deck kits curbside to homes in Albany and throughout Albany County and the Capital Region. Framing, decking, Tuff Block footings and hardware come in the kit, so a drill is the only tool you need.

**`builders`** (replace)
  - A: **H2:** Contractor, Traditional DIY or Deck Kit: 3 Ways to Get a Deck in Buffalo
  - A: (p) Searching “deck builders near me” or “deck contractors near me” in Buffalo usually turns up local crews whose calendars fill quickly once the snow melts. Compare the three ways to get a new deck, from hiring a deck installer to assembling a DIY deck kit, and see which fits your budget and timeline.
  - A: [img alt="Hire a Buffalo Deck Builder"]
  - B: **H2:** Contractor, Traditional DIY or Deck Kit: 3 Ways to Get a Deck in Albany
  - B: (p) Searching “deck contractors near me” in Albany turns up Capital Region crews whose spring schedules fill up early. Compare the three main ways to get a new deck, from hiring a deck installer to assembling a DIY deck kit, and pick the one that fits your budget and timing.
  - B: [img alt="Hire an Albany Deck Builder"]

**`builders`** (replace)
  - A: **H3:** Hire a Buffalo Deck Builder
  - A: (p) A full-service deck contractor or deck installer handles design, permits, footings, framing and cleanup. It is the best fit for multi-level, attached or highly custom decks. Expect to compare several written quotes and schedule around Buffalo’s short building season.
  - B: **H3:** Hire an Albany Deck Builder
  - B: (p) A full-service deck contractor manages design, permits, footings, framing and cleanup. It is the right call for attached, elevated or highly custom decks. Compare several written quotes and plan around a busy Capital Region building season.

**`builders`** (replace)
  - A: (p) Buy lumber, hardware and decking from a local supplier, then handle the design, span calculations, measurements, cuts and layout yourself. It suits experienced builders with their own tools and plenty of free weekends.
  - B: (p) Buy lumber, hardware and decking from a local yard, then work out the design, spans, measurements, cuts and layout yourself. It suits seasoned DIYers with a full set of tools and time to spare.

**`builders`** (replace)
  - A: (p) Professionally engineered DIY deck kits in 15 wood and 9 composite sizes, delivered to your Buffalo home with labeled components, footings and hardware. Build it yourself with a drill or hire local help to assemble it.
  - B: (p) Professionally engineered deck kits in 15 wood and 9 composite sizes, delivered to your Albany home with labeled components, footings and hardware. Build it yourself with a drill or hire local help to assemble it.

**`builders`** (replace)
  - A: **H3:** Hiring a Deck Contractor in Buffalo? Ask These Questions
  - B: **H3:** Hiring a Deck Contractor in Albany? Ask These Questions

**`builders`** (replace)
  - A: (li) Have you built decks in Buffalo or Erie County recently?
  - B: (li) Have you built decks in Albany County or the Capital Region recently?

**`builders`** (replace)
  - A: (li) Who applies for the permit with the City or my town?
  - B: (li) Who files the permit with the City of Albany or my town?

**`builders`** (replace)
  - A: (li) How deep will footings go, and how do you stop frost heave?
  - B: (li) How deep will the footings go, and how do you guard against frost heave?

**`builders`** (replace)
  - A: (li) Which lumber grade and decking product is in the quote?
  - B: (li) Which lumber grade and decking product does the quote include?

**`builders`** (replace)
  - A: (li) Are stairs, railings, demolition and haul-away included?
  - B: (li) Are stairs, railings, demolition and haul-away part of the price?

**`builders`** (replace)
  - A: (li) What is the payment schedule and start date?
  - B: (li) What is the payment schedule, and when could you start?

**`builders`** (replace)
  - A: (li) What workmanship warranty do you provide?
  - B: (li) What workmanship warranty comes with the deck?

**`climate`** (replace)
  - A: **H2:** Planning a Deck in Buffalo: Climate, Snow and Weather Considerations
  - A: (p) Lake-effect snow off Lake Erie, deep winter freezes and humid summers all shape how a Buffalo deck should be sited, built and maintained. Plan for all four before you choose decking materials and a deck foundation.
  - A: [img alt="Built for four-season Buffalo backyards"]
  - A: Built for four-season Buffalo backyards
  - A: **H3:** Lake-Effect Snow and Deck Load
  - A: (p) Heavy, wet snow can sit on a deck for weeks. Applicable A-DIY configurations are engineered to hold up to 15,000 lbs when properly assembled and supported. Push snow off with a plastic shovel instead of piling it against the house.
  - A: **H3:** Freeze-Thaw Cycles and Frost Heave
  - A: (p) Footings set too shallow can lift as the ground freezes. Attached decks generally need footings below the frost line. Freestanding ground-level decks, like A-DIY kits that assemble 15–17 inches off the ground on Tuff Block footings, should be checked for level each spring.
  - A: **H3:** Snowmelt, Drainage and Airflow
  - A: (p) Choose a spot that drains away from the house, keep board gaps clear of leaves and leave airflow under ground-level decks so the framing can dry between storms.
  - A: **H3:** Humid Summers and UV
  - A: (p) Seal pressure-treated wood every one to two years to limit checking and graying, or choose composite decking for a surface that never needs staining.
  - A: ≈95 in.
  - A: (p) Average yearly snowfall at the Buffalo airport
  - A: ≈42 in.
  - A: (p) Frost depth commonly cited for Western New York
  - B: **H2:** Planning a Deck in Albany: Climate, Snow and Weather Considerations
  - B: (p) Albany’s Hudson Valley weather brings nor’easters, cold winters with repeated freeze-thaw swings and hot, humid summers. Each one affects where a deck should sit, how it is supported and how it is maintained.
  - B: [img alt="Built for four-season Capital Region backyards"]
  - B: Built for four-season Capital Region backyards
  - B: **H3:** Nor’easters and Deck Load
  - B: (p) Albany averages about 59 inches of snow a year, often in heavy, wet storms. Applicable A-DIY configurations are engineered to hold up to 15,000 lbs when properly assembled and supported. Shovel with a plastic blade and push snow off the deck rather than against the house.
  - B: **H3:** Freeze-Thaw Swings and Frost Heave
  - B: (p) Repeated freezing and thawing can lift shallow footings. Attached decks generally need footings below the frost line, set at 42 inches in Albany County towns such as Guilderland. Freestanding A-DIY kits rest on Tuff Block footings and should be checked for level each spring.
  - B: **H3:** Rain, Snowmelt and Drainage
  - B: (p) Spring thaws and summer downpours both need somewhere to go. Choose a spot that drains away from the house, keep board gaps clear and leave airflow under ground-level decks so the framing dries.
  - B: **H3:** Hot, Humid Summers
  - B: (p) Capital Region summers can be hot and sticky. Seal pressure-treated wood every one to two years to limit checking and graying, or choose composite decking that never needs staining.
  - B: 59.2 in.
  - B: (p) Average yearly snowfall at Albany International Airport (1991–2020)
  - B: 42 in.
  - B: (p) Frost depth used by Albany County towns like Guilderland

**`climate`** (replace)
  - A: (p) Typical deck-building window in Buffalo
  - B: (p) Typical deck-building window in the Capital Region

**`climate`** (replace)
  - A: **H3:** When Is the Best Time to Build a Deck in Buffalo?
  - A: (p) Most Buffalo homeowners build between late spring and early fall. Plan and order over the winter so your kit can arrive as soon as the ground firms up.
  - B: **H3:** When Is the Best Time to Build a Deck in Albany?
  - B: (p) Most Albany homeowners build between late spring and early fall. Planning and ordering over the winter means your kit can arrive as soon as the ground is firm.

**`climate`** (replace)
  - A: (p) Measure, choose size and material, check permits and lock in today’s price.
  - B: (p) Measure, choose a size and material, check local permit rules and lock in today’s price.

**`climate`** (replace)
  - A: (p) Schedule delivery after the thaw and level the site once the ground is firm.
  - B: (p) Let the ground thaw and drain, then schedule delivery and level the site.

**`climate`** (replace)
  - A: (p) Prime weather for a weekend DIY build or a local installer.
  - B: (p) Comfortable weather for a weekend DIY build or a local installer.

**`climate`** (replace)
  - A: (p) Seal wood before the first snow and clear debris for winter.
  - B: (p) Enjoy summer on the deck, then seal wood and clear leaves before the first snow.

**`how_it_works`** (replace)
  - A: **H2:** How Does A-DIY Work for Buffalo Homeowners?
  - B: **H2:** How Does A-DIY Work for Albany Homeowners?

**`permits`** (replace)
  - A: **H2:** Buffalo Deck Permits and Building Code Information
  - A: (p) Whether your Buffalo deck needs a permit depends on its height, size, attachment to the house and position on the lot. Freestanding (floating) decks are often treated differently from attached decks. Use the quick check, then confirm with the building department that covers your address.
  - B: **H2:** Albany Deck Permits and Building Code Information
  - B: (p) Whether your Albany deck needs a permit depends on its height, size, attachment to the house and location on the lot. Freestanding (floating) decks are often treated differently from attached decks. Run through the quick check, then confirm with the building department for your address.

**`permits`** (replace)
  - A: (p) General guidance for Buffalo-area decks
  - B: (p) General guidance for Albany-area decks

**`permits`** (replace)
  - A: **H3:** Deck Permits & Building Codes in Buffalo, NY
  - A: [img alt="Inside Buffalo City Limits"]
  - A: City of Buffalo
  - A: **H4:** Inside Buffalo City Limits
  - A: (p) Deck permits are handled by the City of Buffalo Department of Permit & Inspection Services. Expect questions about setbacks, lot coverage and how the deck is supported.
  - A: [img alt="Buffalo Suburbs and Towns"]
  - A: Erie & Niagara counties
  - A: **H4:** Buffalo Suburbs and Towns
  - A: (p) Amherst, Cheektowaga, Tonawanda, West Seneca, Orchard Park, Hamburg and other towns and villages run their own building departments, with their own forms, fees and setbacks.
  - B: **H3:** Deck Permits & Building Codes in Albany, NY
  - B: [img alt="Inside Albany City Limits"]
  - B: City of Albany
  - B: **H4:** Inside Albany City Limits
  - B: (p) Building permits are issued by the City of Albany Department of Buildings & Regulatory Compliance, which publishes a deck permit application package. Expect to show setbacks and how the deck is supported.
  - B: [img alt="Capital Region Towns and Suburbs"]
  - B: Albany & Rensselaer counties
  - B: **H4:** Capital Region Towns and Suburbs
  - B: (p) Colonie, Guilderland, Bethlehem, East Greenbush and nearby towns and villages run their own building departments, each with its own forms, fees and setbacks.

**`permits`** (replace)
  - A: **H3:** How to Get a Deck Permit in Buffalo
  - B: **H3:** How to Get a Deck Permit in Albany

**`permits`** (replace)
  - A: (p) Apply to Permit & Inspection Services or your town building department.
  - B: (p) Apply to Buildings & Regulatory Compliance or your town building department.

**`permits`** (replace)
  - A: (p) Book the footing or final inspections your permit requires, then enjoy the deck.
  - B: (p) Book the inspections your permit lists, from footings to final, then enjoy the deck.

**`service_area`** (replace)
  - A: **H2:** Deck Kit Delivery Across Buffalo and Western New York
  - A: (p) A-DIY ships deck kits by LTL freight to homes throughout the City of Buffalo, Erie County and Niagara County. The carrier calls ahead to schedule curbside delivery, typically within 10–14 business days.
  - B: **H2:** Deck Kit Delivery Across Albany and the Capital Region
  - B: (p) A-DIY ships deck kits by LTL freight to homes throughout the City of Albany, Albany County and neighboring Rensselaer, Schenectady and Saratoga counties. The carrier calls ahead to schedule curbside delivery, typically within 10–14 business days.
  - B: [img alt="Buffalo, NY"]
  - B: (a) Buffalo

**`service_area`** (delete)
  - A: [img alt="Albany, NY"]
  - A: (a) Albany

**`faq`** (replace)
  - A: **H2:** Buffalo Deck FAQs
  - A: **H3:** Are there deck builders near me in Buffalo, NY, or can I build a deck myself?
  - A: (p) Both are options. Buffalo-area deck contractors design and build custom decks, so compare two or three written quotes with proof of insurance and recent Erie County projects. If you would rather build your own deck, A-DIY delivers professionally engineered wood and composite deck kits to Buffalo homes, and you or a local handyman can assemble one with just a drill.
  - A: **H3:** How much does it cost to build a deck in Buffalo, NY?
  - A: (p) The cost depends on size, material, height, footings, permits and local labor. A-DIY deck kits range from $3,699 for a 6x12 pressure-treated kit to $12,799 for a 16x28 composite kit, and homeowners typically spend 30–50% less than hiring a contractor. Kit prices don’t include permits, site prep or hired labor.
  - B: **H2:** Albany Deck FAQs
  - B: **H3:** Are there deck builders near me in Albany, NY, or can I build a deck myself?
  - B: (p) Both are options. Capital Region deck contractors design and build custom decks, so collect two or three written quotes with proof of insurance and recent Albany County projects. If you would rather build your own deck, A-DIY delivers professionally engineered wood and composite deck kits to Albany homes, and you or a local handyman can assemble one with just a drill.
  - B: **H3:** How much does it cost to build a deck in Albany, and is it cheaper to DIY?
  - B: (p) The price depends on size, material, height, footings, permits and local labor. A-DIY deck kits range from $3,699 for a 6x12 pressure-treated kit to $12,799 for a 16x28 composite kit. Labor is one of the biggest parts of a contractor’s quote, so homeowners typically spend 30–50% less when they assemble a kit themselves. Kit prices don’t include permits, site prep or hired labor.

**`faq`** (replace)
  - A: **H3:** Is it cheaper to build a deck yourself in Buffalo?
  - A: (p) Usually. Labor is one of the largest parts of a contractor’s price, so doing the work yourself saves the most. Building from raw lumber means designing, measuring and cutting everything yourself. An A-DIY kit arrives engineered and labeled, so you skip the guesswork, and many standard kits go together in a weekend with just a drill.
  - A: **H3:** Do I need a permit to build a deck in Buffalo, NY?
  - A: (p) Usually, if the deck is attached to your house, sits more than 30 inches above grade, is larger than 200 square feet or serves a required exit door. Inside city limits, permits come from the City of Buffalo Department of Permit & Inspection Services; suburbs such as Amherst, Cheektowaga and Tonawanda have their own building departments. Always confirm before you build.
  - A: **H3:** What size deck can I build without a permit in Buffalo?
  - A: (p) Under the New York State Residential Code, a deck is generally exempt from a building permit only if it is 200 square feet or smaller, no more than 30 inches above grade, not attached to the house and not serving a required exit door. A-DIY’s Compact Series (6x12 to 8x20), the 12x12 kit and the 12x16 composite kit are all under 200 square feet. Zoning setbacks still apply, so confirm with your building department.
  - A: **H3:** How deep do deck footings need to be in Buffalo?
  - A: (p) Footings for attached decks generally need to reach below the frost line, commonly cited as about 42 inches in Western New York. Freestanding ground-level decks, including A-DIY kits, typically sit on surface footings, and every A-DIY kit includes Tuff Block footings. Your building department sets the requirement for your project.
  - A: **H3:** What is a floating deck, and does it work in Buffalo’s climate?
  - A: (p) A floating deck is a freestanding, ground-level deck that isn’t attached to the house and rests on surface footings or deck blocks instead of deep piers. A-DIY kits are built this way, assembling 15–17 inches off the ground on Tuff Block footings. Because Buffalo’s freeze-thaw cycles can shift the ground, check the deck for level each spring and adjust if needed.
  - A: **H3:** Can a deck kit handle Buffalo snow and lake-effect storms?
  - A: (p) Applicable A-DIY configurations are engineered to hold up to 15,000 lbs when properly assembled, supported and installed. Clear heavy snow with a plastic shovel, push it off the deck instead of piling it in one spot, and keep the gaps between boards clear so meltwater can drain.
  - B: **H3:** Do I need a permit to build a deck in Albany, NY?
  - B: (p) Usually, if the deck is attached to your house, sits more than 30 inches above grade, is larger than 200 square feet or serves a required exit door. Inside city limits, building permits come from the City of Albany Department of Buildings & Regulatory Compliance; Colonie, Guilderland, Bethlehem and other towns have their own building departments. Always confirm before you build.
  - B: **H3:** What size deck can I build without a permit in Albany?
  - B: (p) Under the New York State Residential Code, a deck is generally exempt from a building permit only if it is 200 square feet or smaller, no more than 30 inches above grade, not attached to the house and not serving a required exit door. A-DIY’s Compact Series (6x12 to 8x20), the 12x12 kit and the 12x16 composite kit all fall under 200 square feet. Zoning setbacks still apply, so check with your local office.
  - B: **H3:** How deep do deck footings need to be in Albany, and will a floating deck work?
  - B: (p) Footings for attached decks generally must reach below the frost line, which Albany County towns such as Guilderland set at 42 inches. The NYS code doesn’t require freestanding deck footings to extend below the frost line, so a floating deck on surface footings is a common choice. A-DIY kits are freestanding, assemble 15–17 inches off the ground and include Tuff Block footings. Check the deck for level each spring after the freeze-thaw season.
  - B: **H3:** Can a deck kit handle Albany snow and nor’easters?
  - B: (p) Albany averages about 59 inches of snow a year, often in heavy, wet storms. Applicable A-DIY configurations are engineered to hold up to 15,000 lbs when properly assembled, supported and installed. Use a plastic shovel, push snow off the deck instead of piling it in one place and keep board gaps clear so meltwater can drain.

**`faq`** (replace)
  - A: **H3:** When is the best time to build a deck in Buffalo?
  - A: (p) Late spring through early fall. Many homeowners plan and order over the winter so the kit arrives once the ground is firm. A-DIY Reserve holds today’s price for a future delivery date with a $250 non-refundable deposit.
  - A: **H3:** Is composite or pressure-treated decking better for Buffalo winters?
  - A: (p) Both work well when installed correctly. Pressure-treated wood costs less up front but needs regular sealing to handle snowmelt and freeze-thaw cycles. Composite decking costs more but needs no staining and carries a 25-year board warranty.
  - A: **H3:** Can I replace my old deck with a deck kit?
  - A: (p) Often, yes, as long as the new deck can be freestanding. A-DIY kits aren’t attached to the house, so the old deck, ledger and posts are removed first and the new kit sits on its own Tuff Block footings. Second-story decks are better handled by a local contractor.
  - A: **H3:** Should I build a deck or a paver patio in Buffalo?
  - A: (p) A paver patio sits on the ground, needs a well-compacted base to resist frost heave and works best on flat yards. A deck gives you a level surface on sloped or uneven ground, sits above snowmelt and can step out from a raised door. A deck is usually the better fit when the yard slopes or the back door sits above grade.
  - B: **H3:** When is the best time to build a deck in Albany?
  - B: (p) Late spring through early fall works best for most Capital Region homeowners. Planning and ordering over the winter lets the kit arrive once the ground is firm. A-DIY Reserve holds today’s price for a future delivery date with a $250 non-refundable deposit.

**`faq`** (replace)
  - A: **H3:** How is a deck kit delivered to Buffalo and nearby towns?
  - A: (p) Kits ship by LTL ground freight to Buffalo, Amherst, Cheektowaga, Tonawanda, West Seneca, Orchard Park, Hamburg and the rest of Western New York, typically within 10–14 business days. The carrier calls to schedule curbside delivery, and you can follow each stage in your A-DIY Hub.
  - A: **H3:** How can I pay for a deck in Buffalo?
  - B: **H3:** How is a deck kit delivered to Albany and nearby towns?
  - B: (p) Kits ship by LTL ground freight to Albany, Colonie, Guilderland, Bethlehem, Troy, Schenectady, Clifton Park and the rest of the Capital Region, typically within 10–14 business days. The carrier calls to schedule curbside delivery, and you can follow each stage in your A-DIY Hub.
  - B: **H3:** How can I pay for a deck in Albany?

**`cta`** (replace)
  - A: **H2:** Ready to Build Your Own Deck in Buffalo?
  - A: (p) Choose from 15 pressure-treated and 9 composite deck kit sizes, talk to a deck specialist about your yard and get a professionally engineered deck kit delivered anywhere in Buffalo and Erie County.
  - B: **H2:** Ready to Build Your Own Deck in Albany?
  - B: (p) Choose from 15 pressure-treated and 9 composite deck kit sizes, get advice from a deck specialist about your yard and have a professionally engineered deck kit delivered anywhere in Albany and the Capital Region.

**`cta`** (replace)
  - A: Delivered to Buffalo
  - B: Delivered to Albany

Notes on the diff:
- **FAQ list:** Buffalo has 17 questions, Albany 12 (Albany merges "cost" + "cheaper to DIY" and "footings" + "floating deck", and drops "composite or pressure-treated", "replace my old deck" and "deck or paver patio"). Shared, word-identical Q&As on both: "How much does a 12x12, 12x16 or 16x20 deck cost?", "Can I put a hot tub on an A-DIY deck?", "What deck kit sizes does A-DIY offer?" (the last one has the **Amazon Gray / Forest Wood** issue). So FAQs are a **per-city ordered list**, not a fixed set.
- The fixed parts are identical on both pages: the 3 meter rows, the testimonial (Imran K.), the "15,000 lbs" and "May – Oct" stats, the timeline month labels and step titles, permit steps 1–2, the quick-check tree and footnote, the included cards, how-it-works steps and the CTA cards.
- Albany stat values show more precision (*"59.2 in."*, *"42 in."*) than Buffalo's *"≈95 in."*, *"≈42 in."*.

### 3.3 Phone (MCity)
Same copy (H1 without `<br>`). Hero becomes image-on-top + green panel (buttons swapped). H2 28px everywhere. Option cards, panels and grids are one column. Climate stats are 2 × 2. The icon strip is a marquee. Paddings 56.

### 3.4 Verbatim copy – City page, Buffalo (desktop; phone identical except the H1 `<br>`)
- _(shared Header)_

#### `hero`
- [img alt="Pressure-treated wood deck with steps and patio dining set behind a white house"]
- Buffalo, NY
- (a) Home
- (li) /
- (a) Deck Builders Near Me
- (li) /
- (a) Deck Builders in New York
- (li) /
- (li) Buffalo
- **H1:** Deck Builders Near Me in Buffalo, NY?
- **H1:** Build Your Own Deck With an A-DIY Kit
- (p) Build your own deck with professionally engineered, ready-to-assemble wood and composite deck kits, delivered curbside to homes across Buffalo and Erie County. Framing, decking, footings and hardware are included, so a drill is the only tool you need.
- (a) Shop Deck Kits
- (a) Free Design Consultation

#### `builders`
- **H2:** Contractor, Traditional DIY or Deck Kit: 3 Ways to Get a Deck in Buffalo
- (p) Searching “deck builders near me” or “deck contractors near me” in Buffalo usually turns up local crews whose calendars fill quickly once the snow melts. Compare the three ways to get a new deck, from hiring a deck installer to assembling a DIY deck kit, and see which fits your budget and timeline.
- [img alt="Hire a Buffalo Deck Builder"]
- Option 01
- **H3:** Hire a Buffalo Deck Builder
- (p) A full-service deck contractor or deck installer handles design, permits, footings, framing and cleanup. It is the best fit for multi-level, attached or highly custom decks. Expect to compare several written quotes and schedule around Buffalo’s short building season.
- Upfront cost
- Your time & effort
- Planning guesswork
- [img alt="Traditional DIY"]
- Option 02
- **H3:** Traditional DIY
- (p) Buy lumber, hardware and decking from a local supplier, then handle the design, span calculations, measurements, cuts and layout yourself. It suits experienced builders with their own tools and plenty of free weekends.
- Upfront cost
- Your time & effort
- Planning guesswork
- [img alt="Use an A-DIY Deck Kit"]
- Smart Choice
- Option 03
- **H3:** Use an A-DIY Deck Kit
- (p) Professionally engineered DIY deck kits in 15 wood and 9 composite sizes, delivered to your Buffalo home with labeled components, footings and hardware. Build it yourself with a drill or hire local help to assemble it.
- Upfront cost
- Your time & effort
- Planning guesswork
- (a) See Deck Kit Options
- [img alt="Finished A-DIY wood deck"]
- (blockquote) I am far from a handyman but the wife wanted a deck in the backyard and I couldn’t see myself dishing out $20,000 for someone to come build it for us. I ended up seeing an ad for this company and was blown away by the price and ease of install. 2 of our neighbours ended up ordering as well!
- (figcaption) Imran K. · Google review
- **H3:** Hiring a Deck Contractor in Buffalo? Ask These Questions
- (li) 01
- (li) Have you built decks in Buffalo or Erie County recently?
- (li) 02
- (li) Can you show current liability and workers’ comp insurance?
- (li) 03
- (li) Who applies for the permit with the City or my town?
- (li) 04
- (li) How deep will footings go, and how do you stop frost heave?
- (li) 05
- (li) Which lumber grade and decking product is in the quote?
- (li) 06
- (li) Are stairs, railings, demolition and haul-away included?
- (li) 07
- (li) What is the payment schedule and start date?
- (li) 08
- (li) What workmanship warranty do you provide?
- (button) Chat with a Deck Specialist
- (a) Shop Deck Kits

#### `which_deck_intro`
- **H2:** Which deck is right for you?
- (p) Wood or composite. Two ways to make it yours. One remarkably simple way to build it.
- **H2:** Every A-DIY deck includes:

#### `which_deck_icons`
- [img alt="Engineered for"]
- (p) Engineered for
- (p) 15,000+ lbs
- [img alt="Assembles in a"]
- (p) Assembles in a
- (p) few hours
- [img alt="Grade 1 Treated &"]
- (p) Grade 1 Treated &
- (p) Kiln-Dried Lumber
- [img alt="Professional-grade"]
- (p) Professional-grade
- (p) structural system
- [img alt="5-year structural"]
- (p) 5-year structural
- (p) warranty

#### `which_deck`
- Best Selling
- **H3:** Wood Deck Kit
- From
- $3,699.00
- (p) Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried.
- (a) SHOP NOW →
- [img alt="Wood Deck Kit"]
- [img alt=""]
- **H4:** Real wood beauty
- (p) Authentic Southern Yellow Pine with the warmth, texture, and character only real wood can offer.
- [img alt=""]
- **H4:** Kiln-dried, pressure-treated lumber
- (p) Grade 1 lumber engineered to help reduce warping, twisting, and shrinking over time.
- [img alt=""]
- **H4:** Finish it your way
- (p) Can be stained or sealed to match your home, your backyard, and your style.
- [img alt=""]
- **H4:** Lower upfront investment
- (p) A more budget-friendly way to get a professional-grade deck system.
- [img alt=""]
- **H4:** Ongoing maintenance required
- (p) Best for homeowners who don’t mind occasional sealing, staining, and upkeep.
- [img alt=""]
- **H4:** Best for:
- (p) Homeowners who want the natural look of real wood and more flexibility at a lower starting price.
- LOW MAINTENANCE
- **H3:** Composite Deck Kit
- From
- $5,700.00
- (p) Engineered For Lasting Beauty.
- (a) SHOP NOW →
- [img alt="Composite Deck Kit"]
- [img alt=""]
- **H4:** Premium wood-inspired finish
- (p) Rich, natural-looking colors designed to deliver the look of wood with a more refined finish.
- [img alt=""]
- **H4:** Low-maintenance surface
- (p) No sanding, staining, or sealing required
- [img alt=""]
- **H4:** Fade and splinter resistant
- (p) Built to stay beautiful season after season with less upkeep.
- [img alt=""]
- **H4:** 25-Year Warranty
- (p) Structural, stain & fade warranty on composite boards.
- [img alt=""]
- **H4:** Premium long-term ownership
- (p) A higher-end option for homeowners who want less maintenance and more convenience.
- [img alt=""]
- **H4:** Best for:
- (p) Homeowners who want the look of wood without the regular upkeep.

#### `video_carousel`
- **H2:** See How Easy It Is to Build an A-DIY Deck Kit
- (p) Watch real homeowners assemble their DIY deck kits, step by step. See how the pre-engineered components fit together without hiring a contractor.
- [video cards ×16, poster alt=""]

#### `climate`
- **H2:** Planning a Deck in Buffalo: Climate, Snow and Weather Considerations
- (p) Lake-effect snow off Lake Erie, deep winter freezes and humid summers all shape how a Buffalo deck should be sited, built and maintained. Plan for all four before you choose decking materials and a deck foundation.
- [img alt="Built for four-season Buffalo backyards"]
- Built for four-season Buffalo backyards
- **H3:** Lake-Effect Snow and Deck Load
- (p) Heavy, wet snow can sit on a deck for weeks. Applicable A-DIY configurations are engineered to hold up to 15,000 lbs when properly assembled and supported. Push snow off with a plastic shovel instead of piling it against the house.
- **H3:** Freeze-Thaw Cycles and Frost Heave
- (p) Footings set too shallow can lift as the ground freezes. Attached decks generally need footings below the frost line. Freestanding ground-level decks, like A-DIY kits that assemble 15–17 inches off the ground on Tuff Block footings, should be checked for level each spring.
- **H3:** Snowmelt, Drainage and Airflow
- (p) Choose a spot that drains away from the house, keep board gaps clear of leaves and leave airflow under ground-level decks so the framing can dry between storms.
- **H3:** Humid Summers and UV
- (p) Seal pressure-treated wood every one to two years to limit checking and graying, or choose composite decking for a surface that never needs staining.
- ≈95 in.
- (p) Average yearly snowfall at the Buffalo airport
- ≈42 in.
- (p) Frost depth commonly cited for Western New York
- 15,000 lbs
- (p) Engineered load rating for applicable A-DIY decks
- May – Oct
- (p) Typical deck-building window in Buffalo
- [img alt="Homeowners enjoying a finished A-DIY deck in spring"]
- Order in winter · build in spring
- **H3:** When Is the Best Time to Build a Deck in Buffalo?
- (p) Most Buffalo homeowners build between late spring and early fall. Plan and order over the winter so your kit can arrive as soon as the ground firms up.
- (li) Nov – Feb
- (li) Plan & reserve
- (p) Measure, choose size and material, check permits and lock in today’s price.
- (li) Mar – Apr
- (li) Prep the site
- (p) Schedule delivery after the thaw and level the site once the ground is firm.
- (li) May – Jun
- (li) Build
- (p) Prime weather for a weekend DIY build or a local installer.
- (li) Jul – Oct
- (li) Enjoy & protect
- (p) Seal wood before the first snow and clear debris for winter.
- (a) Reserve for Spring Delivery — $250
- (p) A-DIY Reserve: a non-refundable $250 deposit holds today’s price for a future delivery date you choose.

#### `how_it_works`
- **H2:** How Does A-DIY Work for Buffalo Homeowners?
- (li) 01
- (li) PLAN
- **H3:** Choose the Size and Material
- (p) Select an available deck size, pressure treated or composite surface and applicable options.
- (li) 02
- (li) PLAN
- **H3:** Review the Property
- (p) Confirm the available space, ground conditions, slope, proposed height, drainage and delivery access.
- (li) 03
- (li) PLAN
- **H3:** Confirm Permits and Foundations
- (p) Contact the local building department and select a suitable foundation system for the property.
- (li) 04
- (li) DELIVER
- **H3:** Receive the Deck Kit
- (p) The coordinated components are delivered to the property.
- (li) 05
- (li) BUILD
- **H3:** Assemble It or Hire Local Help
- (p) Complete the assembly yourself or hire a local handyman.
- (li) 06
- (li) BUILD
- **H3:** Complete Required Inspections
- (p) Arrange any inspections or final approvals required by the municipality.
- [img alt="A homeowner assembling A-DIY deck joists beside a travel trailer"]
- WATCH
- How Does A-DIY Work

#### `included`
- **H2:** What’s Included in Every A-DIY Deck Kit
- (p) Each A-DIY deck kit arrives as one coordinated system packed in a crate, so the only tool you supply is a drill. The driver bit is included.
- **H3:** Footings
- (p) Tuff Block footings for a stable, freestanding base.
- **H3:** 6x6 Beams and 2x8 Joists
- (p) Heavy-duty 6x6 beams and 2x8 joists spaced 13–14 inches on center.
- **H3:** Decking Boards
- (p) Pre-sealed 5.5-inch pressure-treated boards or composite boards.
- **H3:** Hardware and Fasteners
- (p) Galvanized, corrosion-resistant screws and brackets, plus the driver bit.
- **H3:** Labeled, Color-Coded Parts
- (p) Every component is marked so you know where it goes.
- **H3:** Step-by-Step and 3D Instructions
- (p) A printed guide plus an online 3D instructional app.
- **H3:** Engineering Diagrams
- (p) Structural layout, beam and joist sizes and post locations for your permit questions.
- **H3:** Real Build Support
- (p) Deck specialists by phone and live chat from order to final board.
- [img alt="Exploded diagram of an A-DIY deck kit showing decking, joists, beams and footings"]
- **H3:** Make It Yours: Steps, Railings and Custom Sizes
- (p) Kits assemble 15–17 inches off the ground. Add steps, railings or a longer post kit with bracing for a raised deck, or ask about a size that isn’t listed. Our deck specialists will help you plan the right layout for your yard.
- (a) Shop Deck Kits

#### `elevation`
- **H2:** Uneven Ground, Elevated Decks and Foundation Options
- (p) An A-DIY deck may be installed over sloped or uneven ground by adjusting the supporting post heights to establish a level deck surface.
- [img alt="Elevated A-DIY deck with stairs and railings beside a home"]
- [img alt="A-DIY deck on adjustable posts over sloped ground"]
- UP TO APPROX.
- 40
- inches
- Supported elevation
- **H3:** Supported Elevation
- (p) Supported configurations may be elevated to approximately 40 inches using the appropriate posts, foundations and bracing.
- (p) Depending on the height and configuration, the project may also require:
- (li) +
- (li) Longer posts
- (li) +
- (li) Additional bracing
- (li) +
- (li) Stairs
- (li) +
- (li) Railings
- (li) +
- (li) Additional engineering
- (li) +
- (li) Permit approval
- **H3:** Foundation and Footing Options
- (p) Depending on the property, configuration and local approval, suitable systems may include:
- (li) Sonotubes
- (li) Helical piles
- (li) Ground screws
- (li) In-ground posts
- (li) Approved surface footing systems
- (li) Other site-specific foundations

#### `permits`
- **H2:** Buffalo Deck Permits and Building Code Information
- (p) Whether your Buffalo deck needs a permit depends on its height, size, attachment to the house and position on the lot. Freestanding (floating) decks are often treated differently from attached decks. Use the quick check, then confirm with the building department that covers your address.
- (p) Rule of thumb: attached decks and decks more than 30 inches above grade usually need a building permit.
- **H3:** Permit quick check
- (p) General guidance for Buffalo-area decks
- Is the deck attached to your house?
- Yes
- A permit is usually required
- No
- Is it more than 30 in. above grade?
- Yes
- Permit usually required
- No
- Often exempt*
- (p) *Freestanding decks 200 sq ft or smaller, no more than 30 in. above grade and not serving a required exit door are generally exempt under the NYS Residential Code. Zoning setbacks and lot-coverage rules can still apply.
- **H3:** Deck Permits & Building Codes in Buffalo, NY
- [img alt="Inside Buffalo City Limits"]
- City of Buffalo
- **H4:** Inside Buffalo City Limits
- (p) Deck permits are handled by the City of Buffalo Department of Permit & Inspection Services. Expect questions about setbacks, lot coverage and how the deck is supported.
- [img alt="Buffalo Suburbs and Towns"]
- Erie & Niagara counties
- **H4:** Buffalo Suburbs and Towns
- (p) Amherst, Cheektowaga, Tonawanda, West Seneca, Orchard Park, Hamburg and other towns and villages run their own building departments, with their own forms, fees and setbacks.
- [img alt="New York State Uniform Code"]
- New York State
- **H4:** New York State Uniform Code
- (p) Every city, town and village in New York enforces the NYS Uniform Fire Prevention and Building Code, so deck framing, footing and guard standards stay consistent even where local zoning differs.
- **H3:** How to Get a Deck Permit in Buffalo
- (li) Step 1
- (li) Check zoning and setbacks
- (p) Confirm how close the deck can sit to property lines, the house and other structures.
- (li) Step 2
- (li) Prepare a site plan and drawings
- (p) Show the deck’s location, size, height and setbacks. A-DIY engineering diagrams can help.
- (li) Step 3
- (li) Submit your application
- (p) Apply to Permit & Inspection Services or your town building department.
- (li) Step 4
- (li) Schedule inspections
- (p) Book the footing or final inspections your permit requires, then enjoy the deck.
- **H3:** Questions to Ask Your Building Department
- (li) Does my deck need a permit?
- (li) What setbacks apply to my lot?
- (li) Is a site plan or survey required?
- (li) How deep must the footings be?
- (li) Are stamped plans required?
- (li) Which inspections are required?
- (li) Are guards required at this height?
- (li) Can the homeowner do the work?
- Not sure what your lot allows?
- (p) Our deck specialists can help you plan size, height and placement before you apply.
- (button) Talk to a Specialist
- (li) Dimensions
- (li) 2x8 joists
- (li) Beams
- (li) Post locations
- **H3:** Can A-DIY Diagrams Help With My Permit?
- (p) Yes. Engineering diagrams for applicable A-DIY configurations show dimensions, structural layout, beam and joist sizes and post locations to support your application. Your department may still ask for a survey, site plan or stamped documents.
- (button) Ask About Permit Diagrams
- (p) Requirements change and can differ between neighboring municipalities. Always confirm current rules with your local building department before you build.

#### `service_area`
- **H2:** Deck Kit Delivery Across Buffalo and Western New York
- (p) A-DIY ships deck kits by LTL freight to homes throughout the City of Buffalo, Erie County and Niagara County. The carrier calls ahead to schedule curbside delivery, typically within 10–14 business days.
- [img alt="Brentwood, NY"]
- (a) Brentwood
- [img alt="Rochester, NY"]
- (a) Rochester
- [img alt="Albany, NY"]
- (a) Albany
- [img alt="New York City"]
- (a) New York City
- [img alt="Kings Park, NY"]
- (a) Kings Park
- [img alt="Central Islip, NY"]
- (a) Central Islip
- [img alt="Binghamton, NY"]
- (a) Binghamton
- [img alt="Brooklyn, NY"]
- (a) Brooklyn
- [img alt="Holtsville, NY"]
- (a) Holtsville

#### `faq`
- **H2:** Buffalo Deck FAQs
- **H3:** Are there deck builders near me in Buffalo, NY, or can I build a deck myself?
- (p) Both are options. Buffalo-area deck contractors design and build custom decks, so compare two or three written quotes with proof of insurance and recent Erie County projects. If you would rather build your own deck, A-DIY delivers professionally engineered wood and composite deck kits to Buffalo homes, and you or a local handyman can assemble one with just a drill.
- **H3:** How much does it cost to build a deck in Buffalo, NY?
- (p) The cost depends on size, material, height, footings, permits and local labor. A-DIY deck kits range from $3,699 for a 6x12 pressure-treated kit to $12,799 for a 16x28 composite kit, and homeowners typically spend 30–50% less than hiring a contractor. Kit prices don’t include permits, site prep or hired labor.
- **H3:** How much does a 12x12, 12x16 or 16x20 deck cost?
- (p) With A-DIY, a 12x12 deck kit is $4,899 in pressure-treated wood or $5,700 in composite. A 12x16 composite kit is $6,600; the closest wood size is 12x18 at $5,969. A 16x20 kit is $7,600 in wood or $10,199 in composite. Framing, decking, footings and hardware are included.
- **H3:** Is it cheaper to build a deck yourself in Buffalo?
- (p) Usually. Labor is one of the largest parts of a contractor’s price, so doing the work yourself saves the most. Building from raw lumber means designing, measuring and cutting everything yourself. An A-DIY kit arrives engineered and labeled, so you skip the guesswork, and many standard kits go together in a weekend with just a drill.
- **H3:** Do I need a permit to build a deck in Buffalo, NY?
- (p) Usually, if the deck is attached to your house, sits more than 30 inches above grade, is larger than 200 square feet or serves a required exit door. Inside city limits, permits come from the City of Buffalo Department of Permit & Inspection Services; suburbs such as Amherst, Cheektowaga and Tonawanda have their own building departments. Always confirm before you build.
- **H3:** What size deck can I build without a permit in Buffalo?
- (p) Under the New York State Residential Code, a deck is generally exempt from a building permit only if it is 200 square feet or smaller, no more than 30 inches above grade, not attached to the house and not serving a required exit door. A-DIY’s Compact Series (6x12 to 8x20), the 12x12 kit and the 12x16 composite kit are all under 200 square feet. Zoning setbacks still apply, so confirm with your building department.
- **H3:** How deep do deck footings need to be in Buffalo?
- (p) Footings for attached decks generally need to reach below the frost line, commonly cited as about 42 inches in Western New York. Freestanding ground-level decks, including A-DIY kits, typically sit on surface footings, and every A-DIY kit includes Tuff Block footings. Your building department sets the requirement for your project.
- **H3:** What is a floating deck, and does it work in Buffalo’s climate?
- (p) A floating deck is a freestanding, ground-level deck that isn’t attached to the house and rests on surface footings or deck blocks instead of deep piers. A-DIY kits are built this way, assembling 15–17 inches off the ground on Tuff Block footings. Because Buffalo’s freeze-thaw cycles can shift the ground, check the deck for level each spring and adjust if needed.
- **H3:** Can a deck kit handle Buffalo snow and lake-effect storms?
- (p) Applicable A-DIY configurations are engineered to hold up to 15,000 lbs when properly assembled, supported and installed. Clear heavy snow with a plastic shovel, push it off the deck instead of piling it in one spot, and keep the gaps between boards clear so meltwater can drain.
- **H3:** Can I put a hot tub on an A-DIY deck?
- (p) Many customers use their A-DIY decks for hot tubs and saunas. Applicable configurations are engineered to hold up to 15,000 lbs when properly assembled and supported, but tub weight, placement and wiring vary, so talk to a deck specialist before you order and check local electrical and permit rules.
- **H3:** When is the best time to build a deck in Buffalo?
- (p) Late spring through early fall. Many homeowners plan and order over the winter so the kit arrives once the ground is firm. A-DIY Reserve holds today’s price for a future delivery date with a $250 non-refundable deposit.
- **H3:** Is composite or pressure-treated decking better for Buffalo winters?
- (p) Both work well when installed correctly. Pressure-treated wood costs less up front but needs regular sealing to handle snowmelt and freeze-thaw cycles. Composite decking costs more but needs no staining and carries a 25-year board warranty.
- **H3:** Can I replace my old deck with a deck kit?
- (p) Often, yes, as long as the new deck can be freestanding. A-DIY kits aren’t attached to the house, so the old deck, ledger and posts are removed first and the new kit sits on its own Tuff Block footings. Second-story decks are better handled by a local contractor.
- **H3:** Should I build a deck or a paver patio in Buffalo?
- (p) A paver patio sits on the ground, needs a well-compacted base to resist frost heave and works best on flat yards. A deck gives you a level surface on sloped or uneven ground, sits above snowmelt and can step out from a raised door. A deck is usually the better fit when the yard slopes or the back door sits above grade.
- **H3:** What deck kit sizes does A-DIY offer?
- (p) Pressure-treated wood kits come in 15 sizes: Standard 12x12, 12x18, 12x20, 12x24, 12x28, 16x16, 16x20, 16x24 and 16x28, plus Compact 6x12, 6x16, 6x20, 8x12, 8x16 and 8x20. Composite kits come in 9 sizes from 12x12 to 16x28 in Amazon Gray or Forest Wood. Custom sizes are available on request.
- **H3:** How is a deck kit delivered to Buffalo and nearby towns?
- (p) Kits ship by LTL ground freight to Buffalo, Amherst, Cheektowaga, Tonawanda, West Seneca, Orchard Park, Hamburg and the rest of Western New York, typically within 10–14 business days. The carrier calls to schedule curbside delivery, and you can follow each stage in your A-DIY Hub.
- **H3:** How can I pay for a deck in Buffalo?
- (p) Pay in full, hold today’s price with a $250 non-refundable A-DIY Reserve deposit, use 0% split payments for up to eight months, or choose build now, pay later financing through Affirm, Klarna or Shop Pay, subject to approval.

#### `cta`
- **H2:** Ready to Build Your Own Deck in Buffalo?
- (p) Choose from 15 pressure-treated and 9 composite deck kit sizes, talk to a deck specialist about your yard and get a professionally engineered deck kit delivered anywhere in Buffalo and Erie County.
- Engineered system
- (p) Coordinated, labeled components with engineering diagrams.
- Delivered to Buffalo
- (p) Typically within 10–14 business days.
- Real deck specialists
- (p) Phone and live chat support from planning to the final board.
- (a) Explore Deck Kits
- (button) Chat With a Design Consultant
- (p) Prefer to talk? Call our deck specialists at
- (a) 1 (786) 358-2872

#### `consultant_cta_banner_qfpJDQ`
- **H2:** Not sure what your space needs?
- (p) Whatever your space calls for, our team can help you plan it right.
- (a) Talk to an Expert
- _(shared Footer)_

---

## 4. Data model: `deck_state` and `deck_city` metaobjects, and how one template renders 48 / 100 pages

### 4.1 Recommended rendering approach
- **Keep real Shopify pages** with the live-style handles: `/pages/deck-builders-new-york`, `/pages/deck-builders-buffalo-ny`, and so on. All 148 handles come from `StateAll` / `CityAll` (§5).
- Every state page uses template **`page.state.json`** and every city page **`page.city.json`**.
- A page metafield **`custom.deck_state`** (metaobject_reference → `deck_state`) or **`custom.deck_city`** (→ `deck_city`) points at the data. Sections read `page.metafields.custom.deck_state.value`.
- Why not metaobject web pages? A `deck_state` metaobject with "Online store" enabled would render at `/pages/deck_state/<handle>` (Shopify's fixed pattern). That changes every live URL and needs 148 redirects. Pages also keep Shopify's per-page SEO title/description fields, which the brief wants as the source. (Alternative, if you prefer to have no page records: metaobject templates `metaobject/deck_state.json` + `metaobject/deck_city.json`, plus redirects.)
- **Breadcrumbs and canonical:** use `page.url`. The breadcrumb parent for a city = `city.state.page`. BreadcrumbList JSON-LD on both.
- **FAQPage JSON-LD:** built from the same `faq_item` list that renders the accordion.
- **Directory and the state cities grid** loop over metaobjects. Use `shop.metaobjects.deck_state.values` (paginate) or, better, `state.cities` (an ordered list), so the editor controls order.
- **Token copy.** Headings that follow one pattern on every page (for example "Three Ways to Build a Deck in **[state]**") can be **section settings with tokens** `[state]`, `[abbr]`, `[city]`, `[city_state]`. Liquid replaces each token with metaobject values. That way the wording stays editable in one place and still matches word for word.
  - For any pattern that broke between the two samples (for example "Hire a Buffalo…" vs "Hire **an** Albany…"), use a metaobject field instead.
  - Each tokenised heading also gets an optional per-record override field.

### 4.2 Shared helper metaobjects
| Type | Fields |
|---|---|
| `faq_item` | `question` single_line_text (req) · `answer` rich_text_field (req; keeps inline links) · `group` single_line_text (Directory grouping, optional) |
| `faq_group` (Directory) | `title` single_line_text · `anchor` single_line_text (e.g. `faq-delivery-shipping`) · `items` list.metaobject_reference → faq_item |
| `testimonial` | `quote` multi_line_text · `author` single_line_text · `source` single_line_text (e.g. "Google review", "A-DIY customer", "Scarsdale") · `rating` rating (optional; only if real) · `image` file_reference |
| `info_card` | `title` single_line_text · `body` multi_line_text · `image` file_reference · `eyebrow` single_line_text (used for climate cards, jurisdiction cards and the local permit callout) |
| `stat` | `value` single_line_text · `label` single_line_text |

### 4.3 `deck_state` (48 entries + AK/HI as "no delivery" entries for the Directory)
| Field key | Type | Example (NY) | Used in |
|---|---|---|---|
| `name` | single_line_text (req) | New York | everywhere, tokens |
| `abbreviation` | single_line_text (req, 2 chars) | NY | tile badge, H1 token |
| `region` | single_line_text, choices Northeast/Midwest/South/West | Northeast | Directory tabs |
| `page` | page_reference | Deck Builders in New York | Directory tile link, city breadcrumb |
| `delivery_available` | boolean | true (AK/HI false → "Kit delivery not available" tile, not clickable, no page) | Directory |
| `directory_teaser` | single_line_text | Buffalo · Brentwood | Directory tile sub ("+ N more" = city count − 2) |
| `popular` | boolean | true (NY, CA, PA, NJ, FL, OH) | Directory "Popular:" chips (or a section `metaobject_list` setting) |
| `breadcrumb_label` | single_line_text (optional override; default token "Deck Builders in [state]") | Deck Builders in New York | crumb |
| `h1` | single_line_text (optional override; default "Deck Builders in [state]: [abbr] Deck Costs, Permits and a Faster Way to Build") | | hero H1 |
| `hero_intro` | rich_text_field (3 paragraphs) | "Planning a deck in New York usually begins…" | hero |
| `hero_image` | file_reference (image) | — | hero (alt from the file's alt) |
| `contractor_intro` | multi_line_text | "Start by defining the project…" / CA "Define the project before…" | contractor |
| `contractor_authority_note` | multi_line_text | "The New York Attorney General recommends…" | contractor card 1 note |
| `contractor_verify_items` | list.single_line_text_field (8) | item 2 "Required license or registration" / CA "Active CSLB license number" | contractor card 2 (default list in the section setting; the field overrides it) |
| `contractor_licensing_note` | multi_line_text | "Home improvement contractor licensing requirements apply…" | contractor card 2 note |
| `contractor_questions` | list.single_line_text_field (10) | item 2 "Are you licensed or registered where required?" / CA "Is your CSLB license active and in the right classification?" | questions (default in section; field overrides) |
| `permit_lead` | multi_line_text | "A permit may be required depending on…" | permits |
| `permit_body` | multi_line_text | "The New York State Uniform Code establishes…" | permits |
| `permit_note` | single_line_text | "Requirements may differ between neighboring municipalities." / CA "Properties in a Fire Hazard Severity Zone…" | permits note pill |
| `local_callout_title` | single_line_text | New York City / Los Angeles | permits green card H3 |
| `local_callout_body` | multi_line_text | "New York City homeowners must follow…" | permits green card |
| `building_office` | single_line_text | NYC Department of Buildings (from StateAll) | ⚠ shown only on StateAll; not visible on State/StateB. Keep it as data or drop it |
| `testimonial` | metaobject_reference → testimonial | David Miller, Scarsdale | quote |
| `cities_intro` | multi_line_text | "From the tight permit requirements of the Five Boroughs…" | cities |
| `cities` | list.metaobject_reference → deck_city (ordered) | Buffalo, Brentwood, Rochester, Albany, New York City, Kings Park, Central Islip, Binghamton, Brooklyn, Holtsville (order as drawn on State) | cities grid, Directory count, city service_area |
| `faqs` | list.metaobject_reference → faq_item | 14 items | faq + FAQPage schema |
| `cta_body_1`, `cta_body_2` | multi_line_text | "A-DIY gives New York homeowners another option…" / "Choose the size and material…" | cta |
| *State-level text used on its city pages* | | | |
| `city_permit_footnote` | multi_line_text | "*Freestanding decks 200 sq ft or smaller, … under the NYS Residential Code. …" | city permits quick-check footnote |
| `state_code_card` | metaobject_reference → info_card | eyebrow "New York State", title "New York State Uniform Code", body, image | city permits card 3 |

### 4.4 `deck_city` (100 entries)
| Field key | Type | Example (Buffalo) |
|---|---|---|
| `name` | single_line_text (req) | Buffalo |
| `state` | metaobject_reference → deck_state (req) | New York |
| `page` | page_reference | Deck Builders in Buffalo, NY |
| `location_label` | single_line_text | Buffalo, NY (hero pill; card alt pattern) |
| `card_image` | file_reference | used in the state cities grid + service area (alt e.g. "Buffalo, NY", "New York City") |
| `h1` | single_line_text (default token "Deck Builders Near Me in [city], [abbr]? Build Your Own Deck With an A-DIY Kit") | — |
| `h1_line_break` | boolean | true for Buffalo desktop (⚠ inconsistency, ask) |
| `hero_image` | file_reference | — |
| `hero_intro` | multi_line_text | "Build your own deck with professionally engineered…" |
| `builders_intro` | multi_line_text | "Searching “deck builders near me”…" |
| `option_contractor_title` | single_line_text | Hire a Buffalo Deck Builder / Hire an Albany Deck Builder |
| `option_contractor_image` | file_reference | — |
| `option_contractor_body`, `option_diy_body`, `option_kit_body` | multi_line_text | — |
| `contractor_questions` | list.single_line_text_field (8) | "Have you built decks in Buffalo or Erie County recently?" … |
| `climate_intro` | multi_line_text | "Lake-effect snow off Lake Erie…" |
| `climate_image` + `climate_image_label` | file_reference + single_line_text | "Built for four-season Buffalo backyards" |
| `climate_cards` | list.metaobject_reference → info_card (4) | "Lake-Effect Snow and Deck Load" … |
| `climate_stats` | list.metaobject_reference → stat (4) | ≈95 in. / ≈42 in. / 15,000 lbs / May – Oct (stat 3 is fixed; keep it in the list for simplicity) |
| `best_time_title`, `best_time_intro` | single_line_text, multi_line_text | "When Is the Best Time to Build a Deck in Buffalo?" |
| `timeline_bodies` | list.multi_line_text_field (4) | month labels + titles stay as section blocks |
| `permits_title`, `permits_intro`, `permits_rule_of_thumb`, `quick_check_subtitle` | text | "Buffalo Deck Permits and Building Code Information" … "Rule of thumb: …" (CityAll stores this per city) … "General guidance for Buffalo-area decks" |
| `codes_title` | single_line_text | "Deck Permits & Building Codes in Buffalo, NY" |
| `jurisdiction_cards` | list.metaobject_reference → info_card (2; card 3 comes from the state) | City of Buffalo / Inside Buffalo City Limits … ; Erie & Niagara counties / Buffalo Suburbs and Towns … |
| `permit_steps_title` + `permit_step_bodies` | text + list.multi_line_text (4) | steps 3–4 differ per city; step titles fixed |
| `service_area_title`, `service_area_body` | text | "Deck Kit Delivery Across Buffalo and Western New York" / LTL paragraph (CityAll "delivery") |
| `faqs` | list.metaobject_reference → faq_item | 17 (Buffalo) / 12 (Albany) |
| `cta_title`, `cta_body`, `cta_delivered_label` | text | "Ready to Build Your Own Deck in Buffalo?" … "Delivered to Buffalo" (Albany: "Delivered to Albany") |

**Data sources you can import from the wireframe:** `StateAll` holds per state `[name, abbr, region, handle, intro (hero p1+p2 joined), cities intro, permit lead, building office, cities[]]`. `CityAll` holds per city `[name, abbr, state, handle, hero intro, permit rule of thumb, delivery paragraph]`. Only NY and CA (states) and Buffalo and Albany (cities) have the full page copy. **For the other 46 states and 98 cities, every other field (contractor notes, permit body, local callout, FAQs, climate, stats, jurisdictions, …) is missing.** Per the brief, leave clearly marked placeholders. Do not invent permit rules, snowfall or frost depths.

---

## 5. All states and cities (from `StateAll` / `CityAll`)

`StateAll` = "All 48 state pages, pick any state". Its template shows: eyebrow "ALL 48 STATE PAGES · PICK ONE", state picker buttons, URL `a-diy.com/pages/<handle>`, H1 "Deck Builders in {{ n }}: {{ a }} Deck Costs, Permits and a Faster Way to Build", intro, cities intro, buttons "SHOP DECK KITS" / "FREE DESIGN CONSULTATION", H2 "{{ n }} Deck Permits", permit lead, "Building office named on the page: {{ d }}", H2 "{{ n }} city guides" + city links, or "No city guides for {{ n }} yet. The page ends with the questions and reviews."
`CityAll` = "All 100 city pages, pick a state, then a city": H1 "Deck Builders Near Me in {{ n }}, {{ a }}? Build Your Own Deck With an A-DIY Kit", intro, H2 "{{ n }} permits and delivery" with PERMITS (rule of thumb) / DELIVERY paragraphs.
These two boards are **planning aids on the "Extra" page**, not pages to build. They are the source data for the 148 pages.

⚠ The city order differs between three places:
- NY in StateAll: Buffalo, Brentwood, **New York City, Brooklyn**, Central Islip, Kings Park, Rochester, Albany, Holtsville, Binghamton.
- NY on the State page grid: Buffalo, Brentwood, Rochester, Albany, New York City, Kings Park, Central Islip, Binghamton, Brooklyn, Holtsville.
- The Directory teaser picks yet another pair for most states.

Use the State-page order as `deck_state.cities`.
⚠ CA: StateAll order "Los Angeles, San Jose, Winnetka, …" vs StateB grid "Los Angeles, Sacramento, San Diego, Orange County, Concord, Winnetka, Lancaster, San Jose, Belmont, Bay Area". StateB labels the card "Bay Area", alt "San Francisco Bay Area, CA".
48 states = all US states except Alaska and Hawaii. Region counts in StateAll: Northeast 9, Midwest 12, South 16, West 11 (+AK/HI on the Directory = 13).

| Abbr | State | Region | URL handle (`/pages/…`) | Building office named (StateAll) | City guides (StateAll order) |
|---|---|---|---|---|---|
| CT | Connecticut | Northeast | deck-builders-connecticut | Bridgeport Building Department | — |
| ME | Maine | Northeast | deck-builders-maine | Portland Permitting and Inspections Department | — |
| MA | Massachusetts | Northeast | deck-builders-massachusetts | Boston Inspectional Services Department | — |
| NH | New Hampshire | Northeast | deck-builders-new-hampshire | Manchester Planning and Community Development, Building Division | — |
| NJ | New Jersey | Northeast | deck-builders-new-jersey | City of Newark Department of Engineering, Division of Code Enforcement | Elizabeth, Cherry Hill, Haddonfield, Plainfield, Colts Neck, Middletown, South Jersey, Bergen County, Verona, Bloomfield |
| NY | New York | Northeast | deck-builders-new-york | NYC Department of Buildings | Buffalo, Brentwood, New York City, Brooklyn, Central Islip, Kings Park, Rochester, Albany, Holtsville, Binghamton |
| PA | Pennsylvania | Northeast | deck-builders-pennsylvania | Philadelphia Department of Licenses and Inspections | Pittsburgh, West Chester, Cranberry Township, Chester County, Bucks County, Doylestown, Philadelphia, Lansdale, Blue Bell, Horsham |
| RI | Rhode Island | Northeast | deck-builders-rhode-island | Providence Department of Inspection and Standards | — |
| VT | Vermont | Northeast | deck-builders-vermont | Burlington Department of Permitting and Inspections | — |
| IL | Illinois | Midwest | deck-builders-illinois | Chicago Department of Buildings | Glenview, Wilmette, Deerfield, Highland Park, Northbrook, Chicago, Long Grove, Naperville, Rockford, Palatine |
| IN | Indiana | Midwest | deck-builders-indiana | Indianapolis Department of Business and Neighborhood Services | — |
| IA | Iowa | Midwest | deck-builders-iowa | Des Moines Permit and Development Center | — |
| KS | Kansas | Midwest | deck-builders-kansas | Metropolitan Area Building and Construction Department (MABCD) | — |
| MI | Michigan | Midwest | deck-builders-michigan | Detroit Buildings, Safety Engineering and Environmental Department (BSEED) | — |
| MN | Minnesota | Midwest | deck-builders-minnesota | Minneapolis Construction Code Services | — |
| MO | Missouri | Midwest | deck-builders-missouri | Kansas City City Planning and Development Department | — |
| NE | Nebraska | Midwest | deck-builders-nebraska | Omaha Planning Department, Permits and Inspections Division | — |
| ND | North Dakota | Midwest | deck-builders-north-dakota | City of Fargo Inspections Department | — |
| OH | Ohio | Midwest | deck-builders-ohio | Columbus Department of Building and Zoning Services | Columbus, Westerville, Dayton, Toledo, Cincinnati, Cleveland, Akron, Northern Ohio, Mason, Hudson |
| SD | South Dakota | Midwest | deck-builders-south-dakota | Sioux Falls Building Services | — |
| WI | Wisconsin | Midwest | deck-builders-wisconsin | Milwaukee Department of Neighborhood Services, Permit & Development Center | — |
| AL | Alabama | South | deck-builders-alabama | Birmingham Department of Planning, Engineering and Permits | — |
| AR | Arkansas | South | deck-builders-arkansas | Little Rock Planning and Development, Building Codes Division | — |
| DE | Delaware | South | deck-builders-delaware | Wilmington Department of Land Use and Planning | — |
| FL | Florida | South | deck-builders-florida | City of Jacksonville Building Inspection Division | Pensacola, Panama City, Gainesville, Miami, Tampa, Deerfield Beach, Brandon, Riverview, Jacksonville, Orlando |
| GA | Georgia | South | deck-builders-georgia | Atlanta Office of Buildings | — |
| KY | Kentucky | South | deck-builders-kentucky | Louisville Metro Office of Construction Review | — |
| LA | Louisiana | South | deck-builders-louisiana | New Orleans Department of Safety and Permits | — |
| MD | Maryland | South | deck-builders-maryland | Baltimore City Department of Housing and Community Development, Permits and Inspections | Montgomery County, Silver Spring, Baltimore, Bethesda, Baltimore County, Annapolis, Rockville, Gaithersburg, Glen Burnie, Frederick |
| MS | Mississippi | South | deck-builders-mississippi | Jackson Building Permits Division | — |
| NC | North Carolina | South | deck-builders-north-carolina | Mecklenburg County Code Enforcement | — |
| OK | Oklahoma | South | deck-builders-oklahoma | Oklahoma City Development Center | — |
| SC | South Carolina | South | deck-builders-south-carolina | City of Charleston Building Inspections Division | — |
| TN | Tennessee | South | deck-builders-tennessee | Metro Nashville Department of Codes and Building Safety | — |
| TX | Texas | South | deck-builders-texas | Houston Permitting Center | — |
| VA | Virginia | South | deck-builders-virginia | Virginia Beach Permits and Inspections Division | Ashburn, Northern Virginia, Loudoun County, Fairfax, Leesburg, Richmond, Fredericksburg, Alexandria, Bristow, Chantilly |
| WV | West Virginia | South | deck-builders-west-virginia | City of Charleston Building Commission | — |
| AZ | Arizona | West | deck-builders-arizona | Phoenix Planning and Development Department | — |
| CA | California | West | deck-builders-california | Los Angeles Department of Building and Safety (LADBS) | Los Angeles, San Jose, Winnetka, San Diego, Belmont, Sacramento, Lancaster, Concord, Bay Area, Orange County |
| CO | Colorado | West | deck-builders-colorado | Denver Community Planning and Development | Parker, Denver, Castle Rock, Aurora, Highlands Ranch, Colorado Springs, Arvada, Fort Collins, Boulder, Littleton |
| ID | Idaho | West | deck-builders-idaho | Boise Planning and Development Services, Building Division | — |
| MT | Montana | West | deck-builders-montana | City of Billings Building Division | — |
| NV | Nevada | West | deck-builders-nevada | City of Las Vegas Building and Safety Department | — |
| NM | New Mexico | West | deck-builders-new-mexico | Albuquerque Planning Department, Building Safety Division | — |
| OR | Oregon | West | deck-builders-oregon | Portland Permitting & Development | — |
| UT | Utah | West | deck-builders-utah | Salt Lake City Building Services | — |
| WA | Washington | West | deck-builders-washington | Seattle Department of Construction and Inspections (SDCI) | — |
| WY | Wyoming | West | deck-builders-wyoming | Cheyenne Building Permitting & Licensing | — |

| State | City (label) | URL handle (`/pages/…`) |
|---|---|---|
| New Jersey | Elizabeth, NJ | deck-builders-elizabeth-nj |
| New Jersey | Cherry Hill, NJ | deck-builders-cherry-hill-nj |
| New Jersey | Haddonfield, NJ | deck-builders-haddonfield-nj |
| New Jersey | Plainfield, NJ | deck-builders-plainfield-nj |
| New Jersey | Colts Neck, NJ | deck-builders-colts-neck-nj |
| New Jersey | Middletown, NJ | deck-builders-middletown-nj |
| New Jersey | South Jersey, NJ | deck-builders-south-jersey |
| New Jersey | Bergen County, NJ | deck-builders-bergen-county-nj |
| New Jersey | Verona, NJ | deck-builders-verona-nj |
| New Jersey | Bloomfield, NJ | deck-builders-bloomfield-nj |
| New York | Buffalo, NY | deck-builders-buffalo-ny |
| New York | Brentwood, NY | deck-builders-brentwood-ny |
| New York | New York City, NY | deck-builders-new-york-city |
| New York | Brooklyn, NY | deck-builders-brooklyn-ny |
| New York | Central Islip, NY | deck-builders-central-islip-ny |
| New York | Kings Park, NY | deck-builders-kings-park-ny |
| New York | Rochester, NY | deck-builders-rochester-ny |
| New York | Albany, NY | deck-builders-albany-ny |
| New York | Holtsville, NY | deck-builders-holtsville-ny |
| New York | Binghamton, NY | deck-builders-binghamton-ny |
| Pennsylvania | Pittsburgh, PA | deck-builders-pittsburgh-pa |
| Pennsylvania | West Chester, PA | deck-builders-west-chester-pa |
| Pennsylvania | Cranberry Township, PA | deck-builders-cranberry-township-pa |
| Pennsylvania | Chester County, PA | deck-builders-chester-county-pa |
| Pennsylvania | Bucks County, PA | deck-builders-bucks-county-pa |
| Pennsylvania | Doylestown, PA | deck-builders-doylestown-pa |
| Pennsylvania | Philadelphia, PA | deck-builders-philadelphia-pa |
| Pennsylvania | Lansdale, PA | deck-builders-lansdale-pa |
| Pennsylvania | Blue Bell, PA | deck-builders-blue-bell-pa |
| Pennsylvania | Horsham, PA | deck-builders-horsham-pa |
| Illinois | Glenview, IL | deck-builders-glenview-il |
| Illinois | Wilmette, IL | deck-builders-wilmette-il |
| Illinois | Deerfield, IL | deck-builders-deerfield-il |
| Illinois | Highland Park, IL | deck-builders-highland-park-il |
| Illinois | Northbrook, IL | deck-builders-northbrook-il |
| Illinois | Chicago, IL | deck-builders-chicago-il |
| Illinois | Long Grove, IL | deck-builders-long-grove-il |
| Illinois | Naperville, IL | deck-builders-naperville-il |
| Illinois | Rockford, IL | deck-builders-rockford-il |
| Illinois | Palatine, IL | deck-builders-palatine-il |
| Ohio | Columbus, OH | deck-builders-columbus-oh |
| Ohio | Westerville, OH | deck-builders-westerville-oh |
| Ohio | Dayton, OH | deck-builders-dayton-oh |
| Ohio | Toledo, OH | deck-builders-toledo-oh |
| Ohio | Cincinnati, OH | deck-builders-cincinnati-oh |
| Ohio | Cleveland, OH | deck-builders-cleveland-oh |
| Ohio | Akron, OH | deck-builders-akron-oh |
| Ohio | Northern Ohio, OH | deck-builders-northern-ohio |
| Ohio | Mason, OH | deck-builders-mason-oh |
| Ohio | Hudson, OH | deck-builders-hudson-oh |
| Florida | Pensacola, FL | deck-builders-pensacola-fl |
| Florida | Panama City, FL | deck-builders-panama-city-fl |
| Florida | Gainesville, FL | deck-builders-gainesville-fl |
| Florida | Miami, FL | deck-builders-miami-fl |
| Florida | Tampa, FL | deck-builders-tampa-fl |
| Florida | Deerfield Beach, FL | deck-builders-deerfield-beach-fl |
| Florida | Brandon, FL | deck-builders-brandon-fl |
| Florida | Riverview, FL | deck-builders-riverview-fl |
| Florida | Jacksonville, FL | deck-builders-jacksonville-fl |
| Florida | Orlando, FL | deck-builders-orlando-fl |
| Maryland | Montgomery County, MD | deck-builders-montgomery-county-md |
| Maryland | Silver Spring, MD | deck-builders-silver-spring-md |
| Maryland | Baltimore, MD | deck-builders-baltimore-md |
| Maryland | Bethesda, MD | deck-builders-bethesda-md |
| Maryland | Baltimore County, MD | deck-builders-baltimore-county-md |
| Maryland | Annapolis, MD | deck-builders-annapolis-md |
| Maryland | Rockville, MD | deck-builders-rockville-md |
| Maryland | Gaithersburg, MD | deck-builders-gaithersburg-md |
| Maryland | Glen Burnie, MD | deck-builders-glen-burnie-md |
| Maryland | Frederick, MD | deck-builders-frederick-md |
| Virginia | Ashburn, VA | deck-builders-ashburn-va |
| Virginia | Northern Virginia, VA | deck-builders-northern-virginia |
| Virginia | Loudoun County, VA | deck-builders-loudoun-county-va |
| Virginia | Fairfax, VA | deck-builders-fairfax-va |
| Virginia | Leesburg, VA | deck-builders-leesburg-va |
| Virginia | Richmond, VA | deck-builders-richmond-va |
| Virginia | Fredericksburg, VA | deck-builders-fredericksburg-va |
| Virginia | Alexandria, VA | deck-builders-alexandria-va |
| Virginia | Bristow, VA | deck-builders-bristow-va |
| Virginia | Chantilly, VA | deck-builders-chantilly-va |
| California | Los Angeles, CA | deck-builders-los-angeles-ca |
| California | San Jose, CA | deck-builders-san-jose-ca |
| California | Winnetka, CA | deck-builders-winnetka-ca |
| California | San Diego, CA | deck-builders-san-diego-ca |
| California | Belmont, CA | deck-builders-belmont-ca |
| California | Sacramento, CA | deck-builders-sacramento-ca |
| California | Lancaster, CA | deck-builders-lancaster-ca |
| California | Concord, CA | deck-builders-concord-ca |
| California | Bay Area, CA | deck-builders-bay-area-ca |
| California | Orange County, CA | deck-builders-orange-county-ca |
| Colorado | Parker, CO | deck-builders-parker-co |
| Colorado | Denver, CO | deck-builders-denver-co |
| Colorado | Castle Rock, CO | deck-builders-castle-rock-co |
| Colorado | Aurora, CO | deck-builders-aurora-co |
| Colorado | Highlands Ranch, CO | deck-builders-highlands-ranch-co |
| Colorado | Colorado Springs, CO | deck-builders-colorado-springs-co |
| Colorado | Arvada, CO | deck-builders-arvada-co |
| Colorado | Fort Collins, CO | deck-builders-fort-collins-co |
| Colorado | Boulder, CO | deck-builders-boulder-co |
| Colorado | Littleton, CO | deck-builders-littleton-co |
---

## 6. Order tracking – the A-DIY Hub (`Tracking`, `MTracking`, `HubInside`, `TrackEmpty`, `TrackBusy`, `TrackFound`, `TrackDay1/2/3/4/7`, `SpecHub`)

### 6.1 Screens and states
| Board | What it shows | How it is made |
|---|---|---|
| `Tracking` (1440) / `MTracking` (390) | **Search screen, live-site look** (data-sec `tracking_widget_CmXDPP`, live class `k-stage-1…template--41564985655318…`, so this is an existing live section) | real page |
| `TrackEmpty` | Button pressed with an empty box → red outline + *"Please fill out this field."* | `Tracking` + `do=.k-stage-1__btn` |
| `TrackBusy` | Button locked and reads *"Searching..."* (input pre-filled "A-DIY test") | `Tracking` + `hold=1;fill=1` |
| (prototype after 1.1 s) | *"Order not found. Please check your order number."* | JS |
| `HubInside` | The working prototype: search → found → live. Drawn in the **generic wf.css look**, different from `Tracking` | |
| `TrackFound` | "Order found" screen | `HubInside view=found` |
| `TrackDay1` / `2` / `3` | Live progress step 1 at 22% / 45% / 62% ("Working day 3 and later, 62%") | `view=live;day=1..3` |
| `TrackDay4` / `TrackDay7` | Live progress step 2 at 71% / 100% ("Packing") | `view=live;day=4/7` |

⚠ **Two different designs of the search screen.**
- `Tracking`: logo image 180×40.8, no H1, navy text, button #1e4d3b.
- `HubInside`: text logo "A-DIY HUB", H1 52px (wf.css), `.btn` #194636.

For 1:1, use `Tracking`/`MTracking` for the search screen and `HubInside` for the found and live screens. **Phone versions of found and live are not drawn.** HubInside only reflows through wf.css container rules (`.g4.m2` → 2 columns, `.mcol` stacks the input and button, `.th-flow` 4 columns). → ask, or follow those rules.

### 6.2 SpecHub (verbatim; the written behaviour spec)
| Part | When it is used | When empty, wrong or unavailable |
|---|---|---|
| Order number box | Finds the order. The button locks and reads “Searching...”. | Empty: the browser asks for it. Wrong: “Order not found. Please check your order number.” No connection: “Failed to fetch order details. Please try again.” |
| Order card | Shows customer, email, phone, date, status and items. | Any missing detail reads N/A. |
| Resource cards | Download the installation guide or footing plan; open the video or 3D app in a new tab. | A card is left out when its file or link is missing. With none, the block is hidden. |
| View Live Progress | Swaps the page to the progress view. | Works the same in every case. |
| Progress, step 1 | Day 1: 22%. Day 2: 45%. Day 3 on: 62%. | Counted in working days from the order date. Weekends are skipped. |
| Progress, step 2 | 71%, 85%, 95%, then 100% on later working days. | On the way lights up from 95%. |
| Fulfilled orders | Sent straight to the freight tracker at efwtrack.com. | Step 3 is that outside page, not a page on a-diy.com. |
| Back to Search | Returns to an empty search box. | Works the same in every case. |

### 6.3 Progress logic as coded in HubInside (`renderVals`)
```
P = {1:22, 2:45, 3:62, 4:71, 5:85, 6:95, 7:100}      // % by working day
step2 = day >= 4                                       // ⚠ conflicts with "Day 3 on: 62%"
act (stages lit) = day1→1, day2→2, day3–5→3, day≥6→4   // Manufacturing, QA, Packing, On the way
Manufacturing checklist (done when day ≥ n): Order confirmed(1), Materials selected(1), Components in production(1), Hardware preparation(2)
QA checklist: Your deck comes together(2), Everything lines up(3), Every connection is checked(3)
pill   = step2 ? "Step 2 of 3" : "Step 1 of 3"
eta    = step2 ? "Estimate: 3 to 4 business days" : "Estimated: 3 business days"
lookup = order "0000" → not found; empty → required; otherwise found after 1 s (prototype only)
```
- Step labels: a lit stage shows "✓" + **"Reached"** (bg #194636, white). An unlit stage shows its number + **"Next"**.
- ⚠ Inconsistencies to confirm:
  - (a) What moves an order from step 1 to step 2? The prototype uses working day ≥ 4. SpecHub implies a status change, because step 1 stays at 62% "Day 3 on".
  - (b) On day 3 the "Packing" stage already shows "Reached" while the heading still says "Your deck is now in production."
  - (c) "Working days": SpecHub says only that weekends are skipped. Public holidays are not mentioned.
  - (d) What happens past 100% until fulfilment.
  - (e) "Estimate" vs "Estimated" wording.

### 6.4 Verbatim copy
**Search screen (`Tracking` = `MTracking`):**
- _(shared Header)_

#### `tracking_widget_CmXDPP`
- [img alt="A-DIY"]
- Track it. Plan it. Build it.
- Enter your order number to access your A-DIY Hub. Live order tracking, footing plans, installation guides, build videos, and your interactive 3D guide, all in one place.
- [input type=text placeholder="ORDER NUMBER"]
- (button) ACCESS MY HUB
- (p) For any questions, call
- (p) A-DIY Support Team
- (p) at
- (a) (551) 220-9220
- (p) or email us at
- (a) support@a-diy.com
- _(shared Footer)_

(Placeholder "ORDER NUMBER"; button "ACCESS MY HUB"; the footer line is one sentence: "For any questions, call **A-DIY Support Team** at (551) 220-9220 or email us at support@a-diy.com". Links `tel:5512209220`, `mailto:support@a-diy.com`.)

**HubInside (all views; `{{ }}` = computed values from §6.3):**
- _(shared Header)_
- A-DIY
- HUB
- **H1:** Track it. Plan it. Build it.
- (p) Enter your order number to access your A-DIY Hub. Live order tracking, footing plans, installation guides, build videos, and your interactive 3D guide, all in one place.
- [input type=None placeholder="ORDER NUMBER" aria-label="Order number"]
- {onchange={{ type }}}
- {onclick={{ find }}}
- (button) {{ btn }}
- (p) Please fill out this field. (browser message)
- (p) {{ msg }}
- (p) For any questions, call
- (p) A-DIY Support Team
- (p) at
- (a) (551) 220-9220
- (p) or email us at
- (a) support@a-diy.com
- **H1:** Welcome to your A-DIY Hub, [Customer name]
- (p) Access your live tracking, guides, and 3D build resources below.
- **H3:** Order #[number]
- UNFULFILLED
- Customer Name:
- [name]
- Email:
- [email]
- Phone:
- [phone]
- Order Date:
- Dec 8, 2026, 10:24 AM
- Order Details:
- (p) Product:
- (p) Pressure Treated (Kiln Dried) Wood Deck Kit | 12 x 12
- (p) Quantity:
- (p) 1
- {onclick={{ live }}}
- (button) View Live Progress →
- **H3:** Everything You Need to Build Your Deck — Pressure Treated (Kiln Dried) Wood Deck Kit | (12 x 12)
- (p) Your plans, instructions, videos, and interactive 3D guide for this variant.
- **H4:** Installation Guide
- (button) Download PDF
- **H4:** Footing Plan
- (button) Download PDF
- **H4:** Composite Installation
- (button) Watch video
- **H4:** 3D Instructional App
- (button) Open app
- {onclick={{ back }}}
- (button) ← Back to Search
- {{ pill }}
- **H1:** {{ hd }}
- (p) {{ sb }}
- {{ eta }}
- {{ pct }}
- of your deck is completed.
- Manufacturing
- {{ fs0 }}
- QA
- {{ fs1 }}
- Packing
- {{ fs2 }}
- On the way
- {{ fs3 }}
- (a) View Shipping Policy
- (a) View Return, Cancellation & Refund Policy
- Before we pack your order
- **H3:** Thinking about steps & railings? Now is the time.
- (p) Your deck is still in production, which means we can add them to the same shipment at no additional shipping cost.
- (p) Once your deck leaves our facility, steps and railings become a separate shipment and shipping them on their own can be significantly more expensive.
- (p) Add them now and everything arrives together.
- GET IN TOUCH WITH OUR TEAM TO ADD RAILINGS AND/OR STEPS
- (a) CHAT NOW
- **H3:** What’s happening right now ( Manufacturing )
- {{ c.m }}
- **H4:** {{ c.t }}
- (p) {{ c.d }}
- **H3:** What’s happening right now ( QA )
- (p) Nothing leaves here until all three pass.
- {{ c.m }}
- **H4:** {{ c.t }}
- (p) {{ c.d }}
- [img alt="Video: how the kit goes together"]
- Last chance - leaves in a few days
- **H3:** Last chance to add steps & railings.
- (p) Your deck is being packed for shipment. This is the final point where we can add steps or railings and send everything together at no additional shipping cost.
- (p) Once your deck is picked up, anything added later will need to ship separately with a separate delivery charge.
- (p) This is the last step where adding is free. After pickup it’s a separate delivery, with its own shipping charge.
- GET IN TOUCH WITH OUR TEAM TO ADD RAILINGS AND/OR STEPS
- (a) CHAT NOW
- **H2:** Get ready for delivery day
- (p) Your deck ships by LTL freight. Here’s what to expect once it’s on the way.
- 01
- **H4:** Track it live
- (p) Follow your shipment and delivery progress from the moment it leaves our facility.
- 02
- **H4:** The carrier will call you
- (p) Once your deck reaches the local terminal, the delivery team will contact you to schedule a delivery time.
- 03
- **H4:** Delivered curbside
- (p) Your deck will be delivered to the curb or driveway at your property.
- 04
- **H4:** Check everything within 14 days
- (p) Once delivered, please make sure all parts arrived safely and nothing is missing. If you need more than 14 days to inspect your order, just let our team know.
- GOT A QUESTION?
- (a) MESSAGE US
- _(shared Footer)_

Check-item copy (from the script):
- Manufacturing:
  - "Order confirmed" – "Your deck specifications are finalized and sent to production."
  - "Materials selected" – "Your materials are selected and quality checked."
  - "Components in production" – "Your deck is taking shape. Every component is now in production."
  - "Hardware preparation" – "Your blocks, brackets and fasteners are being prepared for your kit."
- QA:
  - "Your deck comes together" – "We assemble the complete frame to make sure every component fits as intended."
  - "Everything lines up" – "We check the deck for square, level and proper alignment."
  - "Every connection is checked" – "Brackets and connections are secured and the assembled deck is tested for stability."
- Tick aria-label: "Done" / "Not yet".

Live-view headings by step:
- Step 1: H1 **"Your deck is now in production."**, sub "Every A-DIY deck is made just for you, nothing sits in a warehouse."
- Step 2: H1 **"Getting your deck ready to ship."**, sub "We're packing and securing everything for its trip to you."

Step-1-only blocks:
- green alert "Before we pack your order"
- Manufacturing and QA checklists
- video poster "Video: how the kit goes together"

Step-2-only blocks:
- pink alert "Last chance - leaves in a few days"
- "Get ready for delivery day" (01–04)
- "GOT A QUESTION? / MESSAGE US"

Links:
- "View Shipping Policy" → shipping policy
- "View Return, Cancellation & Refund Policy" → refund policy
- "CHAT NOW" and "MESSAGE US" → chat app

### 6.5 Layout values
- **Search (Tracking, live layer):**
  - Section bg #fff, padding 52/52 (phone 39/39), text colour #002b49.
  - Card margin 0 250 → 800 wide (phone 360), padding 30/10/20, centred.
  - Logo 179.98×40.8.
  - Heading 36px/600/64.8 #000 (phone 28px/50.4). It is a `div`, **not an H1**.
  - Description 16px/23.2 #2b3834, margin 0 50 22.
  - Input: padding 12/18, 1px border, radius 6, h44, 14px #333, flex 1.
  - Button: padding 12/32, radius 6, bg **#1e4d3b**, 15px/600 #fff. Phone: input and button stack full width (340).
  - Footer: 12px/18 #000, links #1e4d3b 14px. Footer wrapper 14.5px #4f5f5b.
- **Found (HubInside, wf.css):**
  - `.sec` padding 46/0, `.n` max-width 900. H1 wf default 52px/1.15/600 (`.pg h1`). `.lg` 18px.
  - Order card `.card.f` bg #f3f4f2, border #e4e4e0, radius 10, padding 18–24.
  - Status `.tag.r` "UNFULFILLED": 12.5px/500, 1px #59635f, radius 99, padding 3/9.
  - Details box `.bg2.rd.in` bg #ebebeb, radius 10, padding 16–20.
  - `.btn`: min-h 48, padding 10/28, radius 6, #194636, hover #123327 + translateY(−2px).
  - Resource grid `.g4` (phone `.m2` 2 columns, gap 10): cards with a 40px icon circle #e8efec and an outline button `.btn.o.full`.
- **Live (`.th-*`):**
  - Wrapper bg #f7f9fa, padding 36/24/90, inner max 960, gap 28.
  - Back link 15px/500 #194636, min-h 44.
  - Pill #e3ece7 / #194636, 13px/600 uppercase ls .08em, radius 999.
  - H1 40px/700/1.15. Sub 18px #5c6862.
  - ETA chip: white, 1px #c9d6cf, #194636 14px/500.
  - Progress card: white, 1px #e4e2dd, radius 18, padding 32. Percent 48px/700 + " of your deck is completed." 17px.
  - Bar h12, radius 9, track #e3e8e5, fill #194636.
  - Flow grid 4 columns, gap 14. Step: radius 14, 1px #e4e2dd, bg #fafbfa, padding 18/10. Icon 52px circle #eef2f0 / #7a857f. On: border #194636, bg #f1f6f3, icon #194636/#fff, status #194636 600.
  - Links 15px underlined #194636.
  - Alerts radius 18, padding 30, 16px/1.55, H3 24px:
    - step 1: green, bg #f1f6f3, border #c9d6cf, badge #194636
    - step 2: pink, bg **#fdf0ec**, border **#f2c6b9**, badge **#e5735b**
  - Caption 13px ls .06em.
  - Dark button bg #1b201e, min-h 52, radius 8, 600 15px ls .08em, hover #000.
  - Section H2 30px, H3 22px, note #5c6862.
  - Checklist rows: 1px #e4e2dd bottom, tick 28px circle 1.5px #194636 (filled #194636 when done). H4 18px, p 15px #5c6862.
  - Delivery rows: number badge 44px circle **#f2c94c**.
  - Ask box: white, radius 18, padding 36/30.

### 6.6 Data needed and feasibility (theme only, no app) ⚠
| Need | Feasible in a theme alone? | Recommendation |
|---|---|---|
| Look up any order by order number (no login) | **No.** Liquid has no access to arbitrary orders. The Storefront API only returns the logged-in customer's own orders. Admin API keys must never be in theme JS. | Keep or reuse the backend the live `tracking_widget` already calls (an app proxy `/apps/...` or an external endpoint). The theme section renders the UI and `fetch`es JSON. **Need the endpoint details from you.** |
| Customer name, email, phone, date, status, items | Only through that endpoint | ⚠ Privacy: the order number alone reveals PII. Suggest requiring order number **+ email** (or masking). That would be a UX change, so ask first. |
| Resource files per variant (Installation Guide PDF, Footing Plan PDF, video, 3D app) | **Yes**, if stored as **variant (or product) metafields**: `installation_guide` file_reference, `footing_plan` file_reference, `install_video_url` url, `app_url` url. The section can print a JSON map variant_id → resources for the deck-kit collection, and JS picks the ordered variant's entry. | A card is hidden when its value is missing (SpecHub). ⚠ The wireframe shows a "Composite Installation · Watch video" card for a **pressure-treated wood** order. Confirm which video belongs to which variant. |
| Working-day % and steps | **Yes**, client-side JS from the order's `created_at` (skip Sat/Sun) | Holidays and the step-2 trigger need a rule (§6.3) |
| Fulfilled → efwtrack.com | Only if the endpoint returns the fulfilment status + tracking number | Need the exact efwtrack URL format |
| "No connection" error | Yes (fetch failure) | — |
| Chat buttons | Yes (the chat app's JS API) | — |

**SEO and accessibility notes:**
- `Tracking` has **no H1**. "Track it. Plan it. Build it." should be the H1.
- HubInside puts **three H1s** in the DOM (form / found / live). Render only one view at a time, or demote the others.
- The found view goes H1 → H3 (no H2). The live view goes H1 → H3 → H4, and its H2 appears only in step 2.
- Keep `/pages/tracking` indexable. It is linked from the Directory FAQ ("a-diy.com/pages/tracking") and the footer ("Track Your Order").
- The resource buttons are `<button>`s. Downloads should be `<a download>`; video and app links should be `<a target=_blank rel=noopener>`.


---

## 7. Sections shared with other pages (by data-sec and by text)
Note: almost every board contains the string `data-sec="states"`, but only inside the shared prototype script. The real `states` section exists only on Directory.

| Section | Also on | Build as |
|---|---|---|
| `consultant_cta_banner_qfpJDQ` "Not sure what your space needs?" | ~110 boards (all page types) | one global section |
| `video_carousel` ("Every Deck Has a Story") | Main, ProductComposite/Reserve/Split/Wood, ReserveComp, SplitComp, Consultation, DeckVsPatio, WhyADIY, Videos, MaterialComp/Page, SizeComp/Page, RV (+ phone). City uses a different heading ("See How Easy It Is to Build an A-DIY Deck Kit") | one section; heading/description/videos as settings or blocks |
| `comparison` ("There’s the old way. And there’s A-DIY.") | WhyADIY, MWhyADIY | one section; rows as blocks |
| `which_deck_intro` + `which_deck_icons` + `which_deck` | DeckKits, MDeckKits, City/CityB/MCity | one section group (prices from products) |
| `elevation`, `how_it_works` | State ↔ City only | one section each (City H2 adds "for Buffalo Homeowners?" → token) |
| `permits` | State and City have **different designs** under the same name | two sections: `state-permits`, `city-permits` |
| `faq` | State and City use the same `details` accordion (first item open). DeckVsPatio and Financing also use `details` with the first item open (likely the same component; check it against their reports). RV uses `details`, all closed. MaterialComp/MaterialPage/SizeComp/SizePage use a non-`details` FAQ (a different component). Directory's `faq` is a **different** grouped design | `faq-accordion` (shared) + `faq-grouped` (Directory) |
| `hero` / `cta` | Same name on many pages but different designs. State `cta` (dark #20221d, gold H2) is close to the City `cta` | separate sections |
| `three_ways`, `contractor`, `questions`, `diagrams`, `quote`, `engineering`, `cities` | State only | state-page sections |
| `builders`, `climate`, `included`, `service_area` | City only | city-page sections |
| `facts`, `states` | Directory only | |
| `tracking_widget_CmXDPP` | Tracking, MTracking | `order-hub` |

---

## 8. Content-rule and QA checks (quoted; list them for you, do not "fix")

### 8.1 Brand rule conflicts → **ask before building that part**
1. **Composite colours.** City / CityB / MCity FAQ "What deck kit sizes does A-DIY offer?": *"Composite kits come in 9 sizes from 12x12 to 16x28 in **Amazon Gray or Forest Wood**."* Two problems: a second colour (Forest Wood), and the spelling "Gray" (rule says "Amazon Grey"). The prototype default colour is also `col:'Amazon Gray'`.
2. **"Rich, natural-looking colors designed to deliver the look of wood…"** (which_deck, composite card, on State/StateB/City/CityB): the plural "colors" implies more than one colour.
3. **"pre-cut":** not found anywhere in this group ✓.
   - Close phrases: *"Every part is precision cut and engineered to fit seamlessly."* (State CTA), *"See how the pre-engineered components fit together"* (City video), *"Pre-sealed 5.5-inch pressure-treated boards"* (City included).
4. **Footings:** "Tuff Block(s)" is used consistently ✓.
   - Other foundation words appear as alternatives: "deck blocks" in *"rests on surface footings or deck blocks instead of deep piers"* (Buffalo FAQ, floating deck), and "concrete" in *"no concrete to mix or pour"* (Directory) and *"pier-hole inspection before any concrete is poured"* (CityAll Naperville).
   - Elevation lists "Sonotubes / Helical piles / Ground screws / In-ground posts…" as options. → OK? confirm.
5. **Font:** Outfit only ✓. wf.css fallback stack `'Century Gothic', system-ui`.
6. **Off-palette colours** (palette = #194636, white, greys, #EFF9F5). Found in these boards:
   - Greens: **#3a6958** (primary buttons, eyebrows, chips, links), **#edf3f0** (soft tint used instead of #EFF9F5), #1b4d3e, #1b3d2f, #123426, #2b5a49, #426b58 (comparison A-DIY column), **#1e4d3b** (Tracking button), #9fc2b3, #cfe0d8, #7fb39f (focus/outline).
   - Warm browns/beige: **#c4a484** (gold H2 on dark CTAs, quote cite, captions), #d2c4bc, #3d2b1f (shadow tint), #26170c (FAQ question colour), #4f453f (body text), #8a8580, #e3e0d8, #cfcac0, #ebe8e1, #f5f3ee and #f6f4f2 (warm "soft grey" backgrounds).
   - Others: #e8a33c (stars), **#002b49** navy (Tracking text), #7c938d, #2b3834, #4f5f5b; Hub **#e5735b** red badge, **#fdf0ec / #f2c6b9** pink alert, **#f2c94c** yellow number badges.
   - Near-blacks #20221d / #1a1d1a / #232723 / #1b201e / #121212.
   - Prototype message colours #fdecea / #9c231b / #e8f3ed.

   → the wireframe *is* the approved design, so 1:1 means using these. Tell me if they should be mapped to tokens instead.

### 8.2 Facts, numbers and claims to verify against the live store / real data (do not invent)
- **Prices:**
  - "From $3,699.00" (wood) and "From $5,700.00" (composite) on which_deck.
  - State FAQ: "start at $3,699 … and $5,700".
  - City FAQ: *"$3,699 for a 6x12 pressure-treated kit to $12,799 for a 16x28 composite kit"*; *"a 12x12 deck kit is $4,899 in pressure-treated wood or $5,700 in composite. A 12x16 composite kit is $6,600; the closest wood size is 12x18 at $5,969. A 16x20 kit is $7,600 in wood or $10,199 in composite."*
  - → these should come from product data, not text.
- **Sizes:**
  - "Pressure-treated wood kits come in 15 sizes, from 6x12 to 16x28. Composite kits come in 9 sizes, from 12x12 to 16x28, including 12x12, 12x20 and 16x20" (Directory).
  - City FAQ lists 15 wood sizes and mentions a 12x16 composite kit.
  - "A-DIY’s Compact Series (6x12 to 8x20), the 12x12 kit and the 12x16 composite kit are all under 200 square feet."
- **Reviews:**
  - Directory hero *"4.8 / 5 from 1,137 reviews"* and fact *"From 1,137 customer reviews"* → must come from the reviews app or a metafield.
  - Testimonials *"— David Miller, Scarsdale"* (NY), *"— Victor Ainza, A-DIY customer"* (CA), *"Imran K. · Google review"* (City; contains "$20,000" and "neighbours"). Confirm all three are real.
- **Shipping / payment:**
  - *"Shipping is $199 per order … Orders of $4,000 or more can ship free when a free-shipping offer is running"*
  - *"10–14 business days"* (many places)
  - *"$250 non-refundable deposit"*
  - *"0% interest monthly payments for up to eight months"*
  - *"financing through Affirm, Klarna or Shop Pay"* (City) vs *"through Affirm"* (State)
- **Product claims:**
  - "15,000+ lbs" / "hold up to 15,000 pounds"
  - "30-50% less" / "30–50% less" (hyphen vs en dash)
  - "Few Hours" / "few hours" / "in a weekend" (City FAQ: "many standard kits go together in a weekend")
  - "approximately 40 inches"
  - "15–17 inches off the ground"
  - "2x8 joists spaced 13–14 inches on center"
  - "6x6 beams"
  - "made in the USA"
  - "five-year structural warranty"
  - "25 years manufacturer warranty" / "25-year warranty"
  - "Grade 1 Southern Yellow Pine"
  - "Kiln-Dried"
- **Local permit and legal facts** (high risk of being wrong, owner must verify):
  - NY Attorney General recommendation
  - NYS Uniform Code / NYC DOB / "NYS licensed professional engineer or registered architect"
  - CSLB: 3 bids, "$1,000" small-job limit, down payment cap "10 percent … or $1,000"
  - "Title 24 … 2025 edition applies to permit applications filed on or after January 1, 2026"
  - CRC deck exemption "200 square feet … 30 inches"
  - "CBC Chapter 7A and CRC Section R337"
  - LADBS / PermitLA / ePlanLA
  - CA footings "at least 12 inches below undisturbed ground"
  - "City of Buffalo Department of Permit & Inspection Services"
  - "City of Albany Department of Buildings & Regulatory Compliance, which publishes a deck permit application package"
  - frost depth "≈42 in." (Western NY) / "42 inches" (Guilderland)
  - snowfall "≈95 in." (Buffalo airport) / "59.2 in. … (1991–2020)" / "about 59 inches" (Albany)
  - "May – Oct" building window
  - All 48 "building office" names and the city rules of thumb in StateAll/CityAll (for example *"Under the Maine Uniform Building and Energy Code…"*, *"five-foot frost depth … of Bangor"*, *"30-inch frost depths along the Wasatch Front"*, *"Naperville … pier-hole inspection"*, *"Littleton … permit for any deck"*).
- **Company facts:**
  - *"Headquartered in Piscataway, A-DIY ships deck kits to all 21 New Jersey counties"* (NJ, StateAll). Piscataway matches the footer address.
  - Phone numbers: sales *"+1 (786) 358-2872"* (Directory CTA) vs *"1 (786) 358-2872"* (City CTA, no "+"). Support *"(551) 220-9220"* (Tracking). → two different numbers; confirm both. Format inconsistent.
- **Hub placeholders:** "Order Date: Dec 8, 2026, 10:24 AM", "[Customer name]", "[number]", "Estimated: 3 business days", "Check everything within 14 days".

### 8.3 Typos, inconsistencies and copy issues (leave as is; for your decision)
- "All 50" tab vs "48 State deck guides" / "Deck guides for 48 states" (correct, since AK/HI are listed but unavailable; just noting).
- *"Composite surface boards come with a 25 years manufacturer warranty."* ("25-year").
- *"all parts fit together like lego"* (State CTA) vs *"Like LEGO for adults"* (comparison): trademark capitalisation.
- "Few Hours" (title case inside a table cell); "pressure treated or composite surface" (no hyphen) vs "pressure-treated" elsewhere.
- *"Last chance - leaves in a few days"* (hyphen used as a dash); *"What’s happening right now ( Manufacturing )"* (spaces inside parentheses); "Estimate:" vs "Estimated:".
- Hub resource heading *"… Wood Deck Kit | (12 x 12)"* vs order line *"… Wood Deck Kit | 12 x 12"*.
- Hub found view: *"Composite Installation"* video card on a pressure-treated wood order.
- *"neighbours"* (British spelling, inside a customer quote; leave).
- Buffalo desktop H1 has a line break; Albany and phone do not.
- "Load more cities" shows on NY even though all 10 cities are already shown; CA has no button.
- Directory hero image (the LCP) is `loading="lazy"`. So are the State and City hero images. → build with eager + `fetchpriority="high"`.
- Video posters have `alt=""`, and the icon-strip images use alt text that is a sentence fragment ("Engineered for", "Assembles in a"). → decorative alt="" for the icons.
- The City quick-check footnote, the "New York State Uniform Code" card and the NYS FAQ wording are NY-specific but sit in the "fixed" part of the city template. → they must become state data (see §4.3).

### 8.4 H1 / heading audit
| Page | H1 count | Notes |
|---|---|---|
| Directory / MDirectory | 1 ✓ | H2 → H3 (regions/groups) → H4 (tiles/questions) ✓ |
| State / StateB / MState | 1 ✓ | `which_deck_intro` has 2 H2s; the quote has no heading; which_deck H3 → H4 ✓ |
| City / CityB / MCity | 1 ✓ | permits: H2 → H3 → H4 ✓ |
| Tracking / MTracking | **0 ✗** | heading is a `div` |
| HubInside | 1 visible per view, but 3 in the template | found: H1 → H3 (skips H2) ✗; live: H1 → H3/H4, H2 only in step 2 |
(The "Your cart is empty" `<h1>` in every file is injected by the prototype script on cart pages only. Ignore it.)
