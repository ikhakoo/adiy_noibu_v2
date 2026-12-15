# 99 · Decisions the client must make (deduplicated)

Sources: reports 01–10 in this folder plus `live/products1.json` and `live/collections.json`. Quotes are exact (copied from the reports, which quote the wireframe). Board names are wireframe artboards. "Rec." = recommended default if the client does not answer. Nothing has been changed in any repo.

**Live-store facts used below** (from `live/*.json`):
- Wood product `pressure-treated-kiln-dried-wood-deck-kit`, 15 sizes. Composite `a-diy-composite-deck-kit`, 9 sizes × Color **"Amazon Gray"** and **"Forest Wood"** (18 variants, both live and available).
- **All 24 wireframe prices match the live variants** (wood $3,699–$10,199; composite $5,700–$12,799). No variant has `compare_at_price`, so "Save $500" / "WINTER" prices are code-based, not Shopify prices.
- Size pages are live **collections**: 24 handles such as `12x12-pressure-treated-deck-kit`, `12x16-composite-deck-kit`. Hubs: `deck-kits`, `deck-kits-by-size`, `deck-kits-by-material`, `pressure-treated-wood-deck-kits`, `composite-deck-kits`.

Blocking = must be answered before that part is built.

---

## A. Rule conflicts (ask before building)

### A1. Off-palette colours — "No new colours" vs 1:1 wireframe (BLOCKING, global)
Allowed: Outfit; **#194636**; white; soft greys; **#EFF9F5**. #EFF9F5 is used only on "Learn More" and "LOAD MORE". Every other colour below is outside the palette.

| Family | Hex values | Where used | Suggested mapping |
|---|---|---|---|
| Alternate dark greens | #1B4D3E, #1E4D3B, #1B3D2F, #3A6958, #396958, #426B58, #2D5A43, #1D4333, #3F7B6B, #2C594D, #1B4332, #12352A, #22513F, #0F2D22, #2B5A49, #17603F | CTA-banner button "Talk to an Expert" (121 boards), deck-card "Shop Now →", "See More"/"More Reviews"/"Read More", cart "Secure Checkout", `video_6dQyqG` band, Directory buttons/eyebrows/chips, "SCHEDULE MY FREE CONSULTATION", comparison A-DIY column, contact icons + "Send Message", PDP slider arrows/subtitle, HowTo/WhyCustomers primary, Financing/RV headings, Partners accent | **#194636** |
| Hover/active greens | #123327, #123426, #143528, #132E23, #0D261D, #122B21, #2B5244, #2B4F42 (header border + button glow) | hover/pressed states, glow shadow | #194636 + the existing pressed filter (`brightness(.88)`); glow → #194636 at reduced opacity |
| Light green tints | #EDF3F0, #EEF4EE, #E3EDE8, #E8F3ED, #EEF6F2, #EEF3EF/#EEF3F0, #E8F0EC, #F2F7F4, #EAF3EF, #F0F8F5, #D7E3DD, #DEE9E0, #E3E8E5, #F3F5F4, #CFD9D3, #9FC2B3, #CFE0D8, #7FB39F (focus ring), #7ECFB5, #C2DDD6, #9FE0C0 (newsletter success) | badge/chip backgrounds, FAQ items, icon circles, success boxes, text on green | **#EFF9F5** (fills); white at 70–85% opacity (text on green); focus ring → #194636 |
| Near-blacks | #292A29, #1E1E1E (home header/announcement), #1C1D1A (cart strip), #1A1D1A / #232723 / #2E332E (CTA banner on 121 boards), #20221D, #1B201E (Hub button), #1C1B18, #18201C, #1C2620, #111810, #1C1C19, #000 (footer bg, button hover) | dark bands, headings | **#194636** for brand bands (CTA banner, dark CTAs); #121212 grey for text; ask whether the black footer/hover stays |
| Warm off-whites / beige | #F5F3EE, #F2EEE9, #EEEAE4, #F7F5F3, #F0ECE8 (cart drawer), #F6F4F2, #F4F3F0, #F5F3F1, #FAF9F5, #FAF9F6, #F4F5F2, #F2F1F0, #ECE8E4, #E5E3DD, #E4E2DD, #E3E0D8, #CFCAC0, #EBE8E1, #DDE1DA, #EEEEEB, #F3E7D8, #FBF6F0, #D3D0C8, #FBF3E2 | page/section backgrounds (Contact, FAQ, Directory, Type pages, State/City), borders, wood table column | soft grey **#F7F9FA** (bg) / #F5F5F5 / #E0E0E0 (borders) |
| Browns / tan / gold text | #968068 (CTA-banner paragraph, 121 boards), #C4A484 (gold H2 on dark CTAs, step labels, truck icon), #D2C4BC, #4A3E3D, #4F453F, #26170C, #3E261A, #4F3A25, #3D2B1F, #9C7C5D, #6B5A2E, #755845, #7A5512, #D2B48C, #2B1C11, #7A716B, #8A8580, #B3923B (footer legal links), #E2C792, #E9C8A7 (peach banner) | body text, eyebrows, badges, links | text → rgba(18,18,18,.75) / #555 / #6F6F6F; on dark bands → white; accent labels → #194636 |
| Yellows | #E9B949 ("Save $500" badge, "This page" tag), #E8A33C (stars), #F2C94C (Hub number badges), #FFD773 (Klaviyo submit), #B5CC18 + #F3F6D8→#F8FAF0 (chat pill) | badges, stars | badges → #194636 on #EFF9F5; **ask** about star colour; Klaviyo/chat are set in those apps |
| Reds / pinks | #B3261E, #9C231B, #FDECEA, #FDF1F0, #FFB4AC (errors), #A33429 (sale timer bar), #FF5A5F (WINTER price), #B03A2E, #FFEEEE, #F5C0BC (landing pages), #E5735B, #FDF0EC, #F2C6B9 (Hub alert) | errors, sale emphasis | **ask**: keep one error red for form errors (accessibility); sale price/timer → #194636 |
| Blues | #0000EE, #0066CC (default links), #1E5FA6 (T&C link), #4177AD / #305D8A (HowTo/WhyCustomers "B" buttons and links), #002B49 (Tracking text) | links, buttons | #194636 (links/buttons), #121212 (text) |
| Third-party | Trustpilot bars #00B67A #73CF11 #FFCE00 #FF8622 #FF5023 and "Excellent" badge; Affirm #4A4AF4; Klarna #FFA8CD/#0B051D; Shop Pay #5A31F4; #52C41A "online" dot | review bars, lender chips, wallet buttons | bars → #194636 on #E3E6E5 (the Extra `ReviewsWall` board already does this); lender/wallet colours stay as logos (images); online dot → ask |
| Greenish greys | #59635F, #5C6862, #3E4A44, #4A554A, #7C938D, #2B3834, #4F5F5B | body/note text | neutral greys #555 / #6F6F6F |

Rec.: map everything to the palette as above. Keep only (a) one error red and (b) third-party logos, with written approval.

### A2. "pre-cut" — owner-written copy (BLOCKING per page)
| Page / board | Exact sentence |
|---|---|
| ProductReserve, ReserveComp, ProductSplit, SplitComp (+ phones), Product Details accordion | "Precision pre-cut lumber ensures a perfect fit every time." · "Pre-cut kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)" · "Pre-cut, precision-engineered components for a perfect fit." · "Pre-cut composite deck boards" · "Pre-cut kiln-dried substructure (joists, beams, framing)" |
| Partners hero | "…Or join Trade and buy pre-cut, crated deck kits at pro prices for your clients’ jobs." |
| HowTo | "A-DIY deck kits are pre-cut, pre-measured, and engineered to fit perfectly — …" · "Every board pre-cut, labeled, and ready to connect" · "Everything arrives in one crate. Pre-cut lumber, hardware, TuffBlocks, drill bit, and 3D instructions — nothing missing." |
| WhyCustomers | "A-DIY deck kits arrive pre-cut, pre-measured and labeled — …" · "Pre-cut lumber, hardware, screws and a drill bit ship together, typically within 10 to 14 business days." · tile title "Pre-cut, pre-measured, labeled" |
| Blog3/MBlog excerpt (Article17) | "…With pre-cut materials and clear instructions, you can build a custom deck in a..." |
| Article04 | "everything arrives pre-cut and spec'd for the material you choose." |
| Article05 | "A-DIY's pre-engineered modular deck kits arrive pre-cut and ready to assemble with just a power drill." |
| Article06 | "Moderate (or very low with a pre-cut kit)." · "The pre-cut precision really is complete…" |
| Article07 | "everything arrives pre-cut and ready to assemble." · "by providing pre-cut, pre-engineered components…" |
| Article09 | "Everything's pre-cut." · "Pre-cut deck kits eliminate that completely." |
| Article10 | "built by a homeowner with a kit or pre-cut materials" · "arrives with every component pre-cut, pre-measured" · "But pre-cut, precision-fit deck kits…" |
| Article11 | "a pre-cut kit removes most cutting and measuring" · "A-DIY kits arrive pre-cut" · H4 "If you choose pre-cut ready to assemble deck kits" · "A-DIY ready to assemble deck kits come pre-cut" · "A-DIY kits are described as arriving pre-cut…" · "a pre-cut kit can remove a lot of measuring and cutting stress." |
| Article13 | "…foundation blocks, are pre-cut, pre-drilled…" |
| Article14 | "No cutting or measuring is requires as everything is pre-cut and precision-engineered at the factory." |
| Article17 | "With pre-cut materials and step-by-step instructions…" |

Rec.: the client supplies replacement wording. For the PDP accordion, use the version A/B text ("No cutting, measuring, or specialty tools required."), which has no "pre-cut". Blog bodies are store content, not theme content: flag them, do not edit them in the theme.

### A3. "pre-cut" — customer reviews (separate decision)
- Cindy S. (Google): "I loved the pre-cut and pre-measured pieces to this deck."
- Holland A Mertell (Trustpilot): "…everything and the box beams were pre-cut and partially assembled."
- Cindy A. Siller (Trustpilot): "Precut and color coded pieces were extremely easy to work with."
- Danny (Trustpilot): "Precut lumber is amazing and makes for fast assembly."
- Victor Ainza (Trustpilot; Extra `ReviewsWall`, Reviews page, shop reviews wall): "Everything arrived pre-measured, pre-cut, pre-drilled…"
- HowTo "Holland M.": "Everything but the box beams was pre-cut and partially assembled." This **contradicts the original** ("everything and the box beams were…"), so it is an altered quote. See B9.

These appear on Home, Reviews, WhyADIY, Consultation, ByMaterial, Material ×2, Size ×2, product pages, RV and DeckVsPatio. Rec.: keep the reviews verbatim (they are real quotes, and editing them would mean inventing). Restore the HowTo quote to the original text.

### A4. Footing wording — rule says "Tuff Blocks" (BLOCKING for kit/spec copy)
Every variant found:
- Singular/adjective "Tuff Block": "Tuff Block foundation blocks carry the beams on prepared, level ground, subject to your site." · "Tuff Block foundation blocks (included)" · "Tuff Block footings, galvanized brackets and screws in the crate" · "the beams carry the load down to the Tuff Block foundation" · "Tuff Block foundation spreads the load to the ground. In-ground footings, sono tubes or helical piles can also be used." · "Tuff Block footings for secure foundation support" (PDP A) · "Tuff Block footings for secure foundation" (PDP B) · image alt "…beams and Tuff Block footings" · Home FAQ #4 "Tuff Block foundation blocks".
- One word "TuffBlocks": HowTo step 2 and "Customizable" bullet; Article11 "A-DIY kits include deck blocks (TuffBlocks)…".
- "Deck blocks": PDP reserve/split "Deck blocks for secure foundation support" / "Deck blocks for secure foundation" · WhyADIY "Choose to raise your deck with deck blocks, sono tubes, or helical piles." · HowTo step 3 "Choose deck blocks, sono tubes, or helical piles." · WhyCustomers "Deck blocks with no digging, sono tubes, or helical piles for elevated builds." · Buffalo FAQ "rests on surface footings or deck blocks instead of deep piers" · Article06 "Pre-cast deck blocks are included in every kit." + table row "Footings / Deck Blocks" · Article08 "…deck blocks or footings…" · Article11 "…deck blocks, and an assembly guide" · Article16 "45–90 min: Set and level the deck blocks" / "…screws/brackets, deck blocks, and a drill bit."
- "Foundation blocks": Article13 "…hardware, and foundation blocks, are pre-cut…" · "engineered framing, foundation blocks, and surface boards".
- "Pedestal feet": Home/FAQ "Our adjustable pedestal feet accommodate slopes up to 15°." (a different product? also a fact to check)
- Generic "footings": "Footings and hardware included" (BySize/Material USP) · layer "05 Footings" · "Dig a few inches where the footings sit to lower the deck." · Home FAQ #6 "digging a few inches where the footings sit" · gallery alt "Pressure-treated wood deck on footings in a high-desert landscape" · SpecHub/Hub "footing plan" (resource card) · RV "in ground footings".
- Alternatives: Elevation "Sonotubes / Helical piles / Ground screws / In-ground posts…"; Directory "no concrete to mix or pour".
- Customer quotes: "once I got the footings in place" (Anthony V.) · "leveling the locations of the footing pads" (Holland A Mertell).

Rec.: accept "Tuff Block(s)" where it names the included part. Client to supply wording for "deck blocks", "TuffBlocks" and "pedestal feet". Keep generic "footings" (the category word), the alternative foundations, and customer quotes.

### A5. Composite colour — Amazon Grey only (BLOCKING for colour step, swatches, cart text)
**The live store sells "Forest Wood" (9 variants, SKUs `-C-B`) and spells the colour "Amazon Gray".** Wireframe occurrences:
- Step 3 colour on ProductComposite/ReserveComp/SplitComp: swatches "Amazon Gray" · "Forest Wood"; SpecProduct "Amazon Gray or Forest Wood."; SizeComp select "Choose your color": "Amazon Gray" / "Forest Wood".
- BySize / MaterialComp swatches "Amazon Gray" · "Forest Wood".
- ByMaterial: "Composite boards in Amazon Gray or Forest Wood, with a picture-frame border" · "Two factory colors made to resist fading and stains".
- MaterialComp description "…composite boards in Amazon Gray or Forest Wood…" · MaterialComp FAQ "composite deck kits start at $5,700 in Amazon Gray or Forest Wood".
- Crosslink (MaterialPage, SizePage): "Amazon Gray or Forest Wood".
- Kit: "Fade, stain and moisture resistant boards in Amazon Gray or Forest Wood, with a 25-year warranty." · spec "Composite deck boards, Amazon Gray or Forest Wood, fade and stain resistant, with a picture-frame border".
- Layers: "Composite boards in Amazon Gray or Forest Wood, fade and stain resistant".
- City / CityB / MCity FAQ: "Composite kits come in 9 sizes from 12x12 to 16x28 in Amazon Gray or Forest Wood."
- Implied multiple colours: Home/FAQ "What sizes and colours can I order? … Composite kits add a colour choice; wood kits ship in a single natural finish." · State/City which_deck "Rich, natural-looking colors designed to deliver the look of wood…".
- Brown composite media: slides "A-DIY brown composite deck kit with wicker sofa set and white railing", "…with railing, steps and patio dining set"; review alt "Brown composite deck with matching railing beside a white house".
- Spelling "Gray": cart "Color: Amazon Gray", seeds "12 x 12 / Amazon Gray" (CartOne/Two/Busy/Err, MCart1, header image maps), image alt "A-DIY composite deck in Amazon Gray with lounge chairs", gallery/review alts "Gray composite deck…", product script default `'Amazon Gray'`. "Dark composite deck" alts.
- Customer text (leave): "The Amazon grey color is beautiful." (Roy M.); "16 x 28 grey composite deck… in grey" (BILLI-JO S).

Rec.: (1) The client decides whether Forest Wood is discontinued. If it is, the store (not the theme) archives those variants, and the theme hides the colour step when only one value exists. (2) Rendered option text must equal the variant value. Either rename the live value to "Amazon Grey" or accept "Gray" as the product's proper name. (3) Brown-deck images are replaced or dropped.

---

## B. Factual / copy inconsistencies (list for client; copy stays verbatim until told)

1. **Warranty.** Standard: "5 Years Structural warranty" / "25 Years Composite warranty" / "5-Year Structural Warranty". Conflicts: Reserve/Split in-flow card "10-Year Warranty" and "100-Day Money Back"; SizePage crosslink "25-year warranty on the structure and boards"; CompositeVsWood "Often comes with long life & warranties (25+ years)"; State "Composite surface boards come with a 25 years manufacturer warranty."; Warranty policy says the boards are "manufactured by Deckorators®" (Deckorators warranty); HowTo/WhyCustomers "30-Day Returns" (check against the Refund policy). Rec.: 5-yr structure / 25-yr composite boards; remove "10-Year"/"100-Day" pending the client.
2. **Rating and review counts.** "4.8" + "1,865" (most pages) · "1,866" (MSplitComp, MReserveComp) · "4.8/5 from 1,830 reviews" (Partners) · "4.8 / 5 from 1,137 reviews", "From 1,137 customer reviews" (Directory) · "1765 Verified Reviews", "Trustpilot · 1765 reviews", "Read all 54 reviews on Trustpilot →" (HowTo) · bars 91/9/0/0/0 % (walls) vs 84/7/7/2/0 % (HowTo, WhyCustomers). 91%×5 + 9%×4 = 4.91, not 4.8. "MS" review says "I gave 4 stars" but shows ★★★★★. Live theme has no reviews app (manual blocks). Rec.: one global setting for rating, count and distribution, filled by the client from the real source; no AggregateRating JSON-LD until it is verified.
3. **Prices in copy that don't match the live store or the wireframe's own data.** MaterialComp FAQ "Pressure-treated deck kits start at $4,899" (live minimum is $3,699) · Article08 "A-DIY's professional-grade kits start at $5,500 with everything included and free shipping." / "Complete Kit: $5,500" · Article09 "an A-DIY composite deck kit at around $4,200 up front" (live minimum composite is $5,700) · Article15 "$5,000-$10,000 (with A-DIY kit)", "$5,000-$8,000 with an A-DIY kit" · ReserveComp "$5,400" / "$5,400.00" (should be $5,700 − $500 = $5,200) · financing: PDP/Financing "$205/mo" vs SizePage footnote "about $204/mo at the regular $4,899 price" and "$183" (sale). All the other prices match live. Rec.: render every price from variants; client fixes blog bodies.
4. **Sizes in copy.** HowTo "8 sizes" / "From 12×12 to 16×28" (live has 15 wood + 9 composite). Reviews mention sizes not sold ("16x32", "14x14", wood "12 x 16", composite "12x18"); these are customer quotes, so leave them. Rec.: HowTo copy to client.
5. **Wood species.** About: "Our cedar is sustainably sourced and precision-milled." · CompositeVsWood: "Pure timber from various sources like cedar, pressure treated wood." vs "Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried." Rec.: client replaces "cedar".
6. **Build and ship times.** "in just a few hours" / "Assemble within a few hours" · "8–16 hours" (Home FAQ) · cards "Builds in a day" / "Builds in 8–16 hrs" / "Builds in a weekend" · "Typical build, one weekend" · HowTo "Time to build 1 day" · BuildRight "in under an hour". Shipping "10–14 business days" vs HowTo "Ships in 2–3 days". Rec.: client gives one rule per size band (stored on the size metaobject).
7. **Specs.** Joists "2 x 6" (Reserve/Split accordion) vs "2 x 8" everywhere else. Tool: About "If you can use a wrench" vs "a standard drill" / "Only a power drill is needed". Rec.: 2 x 8 and drill (version A/B text).
8. **Wrong-page or copy-paste content.** SizePage (wood) FAQ 4 "A-DIY's 12×12 composite deck is designed…" and FAQ 5 "A composite deck generally needs composite deck boards…" · SizePage FAQ 3 links "12×16" and "12×20" composite both to SizeComp · composite PDPs show the trust pill "Treated & Kilin Dried Lumber" and wood-only specs · Hub "Composite Installation · Watch video" card on a pressure-treated order · City template contains NY-only text ("New York State Uniform Code" card, quick-check footnote). Rec.: client supplies the correct answers; the NY-only text becomes state data.
9. **Reviews and testimonials that may be invented or altered.** Partners quote "It took them about 2 hours to put together. If they would have built it from scratch it would have taken a full day." (edited from Paula Y.) · HowTo "Holland M." (see A3) · HowTo/WhyCustomers cards ("Lori M.", "Steve J.", "Matthew R.", "Kayla Z.", "Eric C.", "Scott M.", "Dennis D.", "Alexa L.", …) with dates "Oct 2025"…"Sep 2025" · State quotes "— David Miller, Scarsdale", "— Victor Ainza, A-DIY customer" · City "Imran K. · Google review" · Article13 "I saved over $5,000 in contractor fees, and I built the entire deck in just a few hours." · RV "Sin City Country Homestead" / "Nader & Alena" (consent). Rec.: show only quotes the client can source; otherwise use clearly marked "[Review placeholder]" blocks.
10. **Marketing claims to verify.** "Every component is sourced and manufactured in the USA" · "The World's First and Only Professional Grade Deck Kit" · "engineered for 15,000+ lbs" · "slopes up to 15°" · "5,000+ Decks Built" · "Most customers save $8,000–$15,000…" · "30 to 50% less" · "up to 43" high" · "Certified Consultant" (Thank-you) · DeckVsPatio "50% return, drops as the patio gets older." (no source; contradicts its own FAQ), "Wood: 20+ years" vs "10–20+ years"; Article14 "higher ROI (65-80%)" / "(50-69%)". Rec.: keep only confirmed claims.
11. **Shipping area and cost.** "We ship nationwide across the United States" (FAQ) vs "continental US" (Financing) vs AK/HI "Kit delivery not available"; "Shipping is $199 per order…" vs "+ Free Shipping" from $4,000. Rec.: continental US; client confirms the $199 fee.
12. **Local permit and legal facts** (State/City pages, 48 StateAll "building office" names; full list in 05 §8.2): e.g. CSLB "$1,000", frost "≈42 in.", snowfall "≈95 in.". Rec.: client or a reviewer verifies before publishing (see D5).
13. **Promo and dates.** Sale timer ends "20 December 2026, 11:59 pm Eastern" (5 days from today); WINTER $500 applies to 19 of 24 sizes. "December 24–28" and "March 25–31, 2027" are render values. Rec.: settings plus computed dates; client confirms the code and eligible sizes.
14. **Policy template leftovers.** PolicyTerms: "Because many A-DIY products involve natural or preserved florals…", "boutiques" · Privacy: "gift recipients", "receive a gift", "visit one of our boutiques or events" · entity "A-DIY, LLC" vs "Laccoo Outdoors LLC" / "LACCOO OUTDOORS LLC" / "Laccoo Outdoors, LLC" · "content for use in a A-DIY product" · "(“A-DIY,” “A-DIY,” “we,”…" · "Jul 8, 2026" vs "July 8, 2026" · PolicyReserve unfilled "between [DATE] and [April 30, 2027]" · Warranty pasted from PDF (117 hard `<br>`, "•" bullets, "Documentation", "Replacement") · 2 empty `<h2>` in Terms · "Refund Policy" vs footer "Return Policy". Rec.: client/legal supplies cleaned text; the theme does not edit it.
15. **Typos (owner copy).** "1 stars" (all review bars) · "Treated & Kilin Dried Lumber" (12 PDP boards) · "Pay Month With Affirm" · "Modern Picture Frame Borde" + "r – …" · "Effortless to Build.Built to Bring You Together." · "Build is right, Build it yourself!" · "No cutting or measuring is requires…" · "Deck vs patio, Faqs" · "Terms of Services" · "©2026, Laccoo Outdoors, LLC All rights reserved." · "What’s happening right now ( Manufacturing )" · "Estimate:" vs "Estimated:" · "barefoot Friendly" · Article08 "7 Reasons" vs meta "5 Reasons" · "Monday–Friday" vs "Monday-Friday", "9AM - 5 PM" · UK spellings ("colours", "centre", "labour", "neighbours") · mixed 12x12/12×12 and ' vs ’. Full lists: reports 01 §7, 03 §10.7, 04 §8, 06 §13, 07 §9.5, 08 §5.5. Customer-review typos ("Greta consumer service!!", "DONAWA FLOWLER", …) stay verbatim. Rec.: client approves a corrections list; build verbatim until then.
16. **Naming.** Product name in five forms ("Composite Deck Kit"/"Composite Deck"/"Pressure Treated Deck"/"Pressure Treated Deck Kit"/"Wood Deck"); "Design Consultation" vs "Free Design Consultation"; TypePatio "Portable Patio Deck Kits" vs RV FAQ "Not in the fold-up sense.". Rec.: keep as drawn.
17. **Hidden or stray elements.** "Best Selling"/"maintenance" badges at `opacity:0`. A WhyADIY editing note is printed on the page ("Remove the duplicate Every Deck Has a Story section…"). "TAG US @decks" (the live socials use @decks). Rec.: omit the badges and the note; keep @decks.

---

## C. Functional / behaviour gaps

1. **Order tracking backend and privacy (BLOCKING for Hub).** A theme cannot look up orders. The live `tracking-widget` calls `adiy-order-tracker.a-diy.workers.dev/track?order=N`, and fulfilled orders redirect to `efwtrack.com/track/<n>`. An order number alone reveals name, email and phone. Rec.: reuse the existing endpoint and ask whether to require order number + email or mask the PII.
2. **Hub progress rules.** Prototype starts step 2 on working day 4; SpecHub says "Day 3 on: 62%". Holidays, what happens past 100%, and phone found/live layouts are undefined. Rec.: skip weekends and US holidays; step 2 on an endpoint status change; `Tracking` look for search.
3. **Directory search.** Prototype "Find my guide" → "Guide found: Texas" / "We could not find that place. Try the full state name." vs SpecMedia "Filters states as you type; city names work too" → "No state or city matches that search. Try a state name, or clear the filter." Rec.: SpecMedia (live filter over a JSON index of states and cities).
4. **City panel.** "With cities: opens a panel of 10 city cards" is specified (anchors `#dd-panel-<state>`) but **not drawn**. Rec.: link city tiles to the state page until a panel design exists.
5. **"Load more cities".** Shown on NY (10 cities, all visible), missing on CA (10). Rec.: show only when a state has more than 10 cities.
6. **Load more / pagination elsewhere.** Gallery "LOAD MORE"/"SHOW LESS" (14 + 14 images; the extra images have no alt). Reviews page: 103 cards + 21 videos, no pagination. Rec.: gallery as drawn with real alts; ask before adding load-more to Reviews.
7. **Contact form.** SpecForms "Only email is required." / "Please adjust the following:" vs prototype all four fields required / "Please fill in the marked fields.". Rec.: SpecForms (Shopify native).
8. **Consultation form / Klaviyo.** Live embed `klaviyo-form-VFGEp4` redirects to thank-you. It renders in Poppins/Arial with a #FFD773 button. The disclaimer says "signing up for texts" but no SMS consent checkbox is drawn (TCPA). Rec.: reuse the form; client fixes fonts/colour in Klaviyo and decides on the checkbox.
9. **Blog pagination.** Captured CSS spreads page numbers across 1300px (lost Dawn `max-width`). Rec.: clustered (Dawn default).
10. **Missing FAQ answers.** HowTo (8 questions) and WhyCustomers (8): "Questions only — no answers exist anywhere in the file". Rec.: marked "[Answer to be supplied]" placeholders; no FAQPage JSON-LD until they are filled.
11. **Pages with no header/footer.** HowTo, WhyCustomers (no nav, no breadcrumbs). Rec.: `theme.landing` layout as drawn; client confirms.
12. **Pages with no H1 / several H1s.** DeckKits/MDeckKits (first heading `<h2>` "Which deck is right for you?"); Tracking (heading is a `div`, "Track it. Plan it. Build it."); HubInside has 3 H1s. Rec.: promote those headings to H1 with a heading-level setting; render one Hub view at a time. Also: double H2s and heading-tagged labels (accordions, header/footer). Rec.: keep visuals, retag as `<p>`/`<span>`.
13. **Phone numbers.** Sales "+1 (786) 358-2872" / "1(786) 358-2872" / "+1 786 358 2872" / "1 (786) 358-2872" (`tel:` with and without +); support "(551) 220-9220" (Tracking). Rec.: two global settings, one format, E.164 links.
14. **Spec vs wireframe conflicts.** Sort "Featured…" (spec) vs "Recommended · Price: low to high…" (wireframe); payment options 5 (Affirm, Klarna, Shop Pay, A-DIY plan, A-DIY Reserve) vs 3 drawn; reviews button "See More" vs "More Reviews". Rec.: wireframe labels and 3 options; the button label becomes a setting.
15. **Breadcrumbs.** The brief asks for them on blog/policy (and state/city); the wireframe shows none on blog/article/policy/guides. Rec.: add a small breadcrumb row and BreadcrumbList JSON-LD on state/city/blog/article/policy; ask about guide pages.
16. **Link targets.** Size-page tiles → product page; material-page tiles → size pages; "See if you qualify" → homepage; three "Learn More" → `#klarna`. Rec.: tiles → size pages; financing links → the Financing page.
17. **Data-sharing page.** No success/error state is drawn for Shopify's privacy form. Rec.: style Shopify's default messages.
18. **Partners type sizes.** H1 35px, body 9–11.5px, eyebrow 8px (phone 8.5px labels), probably a scaling bug. Rec.: use the site scale (H1 56 / H2 40 / body 18).
19. **Cart reserve logic.** The live cart detects a reserve by hard-coded product handles. The promo strip is hidden for a $250 reserve. Rec.: detect it by a product tag or setting instead.

---

## D. Structural choices

1. **Size pages (24) — keep collections (BLOCKING, SEO).** Report 03 proposed metaobject pages or `page.size`, but live they are collections (`/collections/12x12-pressure-treated-deck-kit`, …) driven by metaobject `deck_size_page`. Rec.: one collection template on the existing metaobject (URLs kept); prices from the variant.
2. **Hubs and material pages.** DeckKits → `deck-kits`; BySize → `deck-kits-by-size`; ByMaterial → `deck-kits-by-material`; MaterialPage/Comp → `pressure-treated-wood-deck-kits` / `composite-deck-kits` (all live collections). Rec.: collection templates, not new pages; no redirects needed.
3. **Product templates.** Three templates (standard / reserve / split). Live uses `product.250-products` and `product.split-payments` with the `adiy-payment-plans` app. Rec.: keep those template names and the app integration.
4. **Policies.** (a) Shipping/Refund/Privacy/Terms as Shopify policy pages (CSS + CTA via layout), and Warranty/$250 Deposit/Accessibility as pages on `page.policy`; or (b) all seven as pages (redirects from `/policies/*`). Phone padding 28px vs 15px. Rec.: (a); 15px.
5. **Location data model and the 46/98 placeholders (BLOCKING for content).** Only NY/CA and Buffalo/Albany have full copy. "For the other 46 states and 98 cities, every other field (contractor notes, permit body, local callout, FAQs, climate, stats, jurisdictions, …) is missing." Live uses `page.state-seo` / `page.city-seo` with page metafields `state_seo.*` / `city_seo.*` and `/pages/deck-builders-<state>` handles. Rec.: keep the pages and handles; reuse or migrate the live metafields into `deck_state`/`deck_city` metaobjects; mark missing fields as "[To be supplied]" and hide those sections when empty; AK/HI as "Kit delivery not available" tiles. City order: use the State-page order (it differs from StateAll and the Directory teasers).
6. **Reviews source.** No reviews app live. Options: `review` metaobjects (with source, rating, date only if real) or a reviews app. Rec.: metaobjects now; one global rating setting (B2).
7. **Colour/typography plumbing.** Dawn `color_schemes`: remove (option A) or keep 2–3 schemes mapped to tokens (option B-lite). Outfit from the Shopify font library vs self-hosted. Rec.: B-lite schemes (light / soft / brand) plus a fixed token CSS; Outfit via `font_picker` if available, otherwise self-host.
8. **Dawn file removals (sign-off on each).** 15 demo sections (`collage`, `collapsible-content`, `collection-list`, `featured-blog`, `featured-collection`, `featured-product`, `image-banner`, `image-with-text`, `multicolumn`, `multirow`, `newsletter`, `page`, `rich-text`, `slideshow`, `video`), snippet `quick-order-product-row`, `customer.js`, `component-progress-bar.css` and their CSS. First rewrite the templates that use them; never remove sections whose IDs the JS hard-codes. Rec.: approve report 10's list; keep `quick-order-list` unless B2B is unused.
9. **Locale removals.** 90 non-English files (46 storefront + 46 schema minus `en.default*`); 41 are stubs that cause about 35k theme-check errors. Rec.: remove all non-English locales (the store is US English); Shopify falls back to `en.default`.
10. **Landing pages.** HowTo/WhyCustomers as `page.landing-*` with a header-less `theme.landing` layout. Rec.: as drawn (see C11).
11. **Deck-type pages.** Seven pages (TypeMobile…Floating) on one `page.deck-type.json` with page metafields. Rec.: yes.
12. **Duplicate content and JSON-LD.** DeckVsPatio vs Article14 (different figures); TinySEO app and theme both output JSON-LD. Rec.: differentiate Article14; one JSON-LD source.
13. **Article dates.** Ten posts dated "April 3, 2026" (looks like a bulk import). Rec.: render real `published_at`; never hard-code.

---

### Counts
A: 5 items (colours, pre-cut owner copy, pre-cut reviews, footings, composite colour) · B: 17 · C: 19 · D: 13 · **Total 54**.
