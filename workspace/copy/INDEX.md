# Page copy for section setting defaults

Extracted from `/home/user/wireframe/*.dc.html` (desktop board = source; the phone board's differences are under each section's `mobile` key). Text is **verbatim** from the rendered DOM (renderVals applied through `tools/dc-runtime.js` in Chromium): typos, curly quotes, dashes and line breaks (`\n` = `<br>` or a line break in the markup) are kept.

## How to read a page file

- `{page, template, source, sections:[{canonical, data_sec, settings, blocks:[{type, settings}]}]}`. `canonical` = section file from `analysis/00-section-library.md`; `data_sec` = the wireframe `data-sec` (for one-wrapper boards such as HowTo, WhyCustomers, Partners and ByMaterial `main`, `> child N` / `> section N` names the sub-part).
- Setting ids are **proposals** derived from role and order: `eyebrow`, `heading` (+`heading_tag`), `subheading`, `text`, `label`, `button_label`/`button_link`, `list_item`, `quote`, `image_alt`, `*_placeholder`, `select_options`, `a11y_label` (aria-label only, not visible), `question`, `column_heading`/`cell`; repeats get `_2`, `_3`… `*_links` lists inline links inside a text. `_hidden_on_load` = ids present in the DOM but hidden at load (e.g. "SHOW LESS"). Links are the wireframe hrefs (`X.dc.html` = the board for that page; map to live URLs with `analysis/23-live-urls.md`).
- Blocks come from repeated sibling markup (cards, steps, rows); `type` is a proposed block type.
- **Not duplicated here** (owned by the seed extraction in `seed/`): review cards, FAQ question/answer items, video cards, state/city lists, size cards, blog/article content. Each is a `{"type":"@seed", source, count, sample}` placeholder; samples are not counted.
- The shared consultant CTA (`consultant_cta_banner_qfpJDQ`) is listed in each page for order only; its copy is in `footer-group.json`. Header, announcement bar, cart drawer and footer copy are in `header-group.json` / `footer-group.json`.
- `states`: strings added by the state boards (drawer open, errors, success messages, tabs). `revealed_from_hidden` = present but hidden on the base board.
- State and City pages are single instances (New York / Buffalo NY); their place-specific copy becomes metafield/metaobject data, not defaults.

## Pages (55)

| page file | template | desktop board | phone board | sections | strings |
|---|---|---|---|---|---|
| [home.json](home.json) | `templates/index.json` | Main.dc.html | MMain.dc.html | 11 | 98 |
| [deck-kits.json](deck-kits.json) | `templates/collection.deck-kits.json` | DeckKits.dc.html | MDeckKits.dc.html | 5 | 59 |
| [by-size.json](by-size.json) | `templates/page.by-size.json` | BySize.dc.html | MBySize.dc.html | 2 | 5 |
| [by-material.json](by-material.json) | `templates/page.by-material.json` | ByMaterial.dc.html | MByMaterial.dc.html | 6 | 77 |
| [material-wood.json](material-wood.json) | `templates/collection.deck-material.json` | MaterialPage.dc.html | MMaterialPage.dc.html | 11 | 140 |
| [material-composite.json](material-composite.json) | `templates/collection.deck-material.json` | MaterialComp.dc.html | MMaterialComp.dc.html | 11 | 139 |
| [size-wood-12x12.json](size-wood-12x12.json) | `templates/collection.deck-size.json` | SizePage.dc.html | MSizePage.dc.html | 13 | 170 |
| [size-composite-12x12.json](size-composite-12x12.json) | `templates/collection.deck-size.json` | SizeComp.dc.html | MSizeComp.dc.html | 13 | 173 |
| [product-wood.json](product-wood.json) | `templates/product.json` | ProductWood.dc.html | MProductWood.dc.html | 11 | 269 |
| [product-composite.json](product-composite.json) | `templates/product.json` | ProductComposite.dc.html | MProductComposite.dc.html | 11 | 230 |
| [product-reserve-wood.json](product-reserve-wood.json) | `templates/product.reserve.json` | ProductReserve.dc.html | MProductReserve.dc.html | 11 | 280 |
| [product-reserve-composite.json](product-reserve-composite.json) | `templates/product.reserve.json` | ReserveComp.dc.html | MReserveComp.dc.html | 11 | 242 |
| [product-split-wood.json](product-split-wood.json) | `templates/product.split.json` | ProductSplit.dc.html | MProductSplit.dc.html | 11 | 266 |
| [product-split-composite.json](product-split-composite.json) | `templates/product.split.json` | SplitComp.dc.html | MSplitComp.dc.html | 11 | 227 |
| [cart.json](cart.json) | `templates/cart.json` | Cart.dc.html | MCart.dc.html | 3 | 25 |
| [search.json](search.json) | `templates/search.json` | Search.dc.html | MSearch.dc.html | 2 | 24 |
| [404.json](404.json) | `templates/404.json` | NotFound.dc.html | MNotFound.dc.html | 2 | 3 |
| [directory.json](directory.json) | `templates/page.deck-builders-near-me.json` | Directory.dc.html | MDirectory.dc.html | 6 | 111 |
| [state.json](state.json) | `templates/page.state-seo.json` | State.dc.html | MState.dc.html | 19 | 287 |
| [city.json](city.json) | `templates/page.city-seo.json` | City.dc.html | MCity.dc.html | 15 | 315 |
| [tracking.json](tracking.json) | `templates/page.tracking.json` | Tracking.dc.html | MTracking.dc.html | 2 | 12 |
| [why-a-diy.json](why-a-diy.json) | `templates/page.why-a-diy.json` | WhyADIY.dc.html | MWhyADIY.dc.html | 13 | 147 |
| [reviews.json](reviews.json) | `templates/page.reviews.json` | Reviews.dc.html | MReviews.dc.html | 2 | 13 |
| [consultation.json](consultation.json) | `templates/page.free-design-consultation.json` | Consultation.dc.html | MConsultation.dc.html | 12 | 123 |
| [thank-you.json](thank-you.json) | `templates/page.dc-ty-page.json` | ThankYou.dc.html | MThankYou.dc.html | 3 | 29 |
| [contact.json](contact.json) | `templates/page.contact-us.json` | Contact.dc.html | MContact.dc.html | 5 | 21 |
| [faq.json](faq.json) | `templates/page.faq.json` | FAQ.dc.html | MFAQ.dc.html | 6 | 51 |
| [about.json](about.json) | `templates/page.about-us.json` | About.dc.html | MAbout.dc.html | 4 | 35 |
| [financing.json](financing.json) | `templates/page.deck-financing.json` | Financing.dc.html | MFinancing.dc.html | 6 | 107 |
| [partners.json](partners.json) | `templates/page.partners.json` | Partners.dc.html | MPartners.dc.html | 8 | 104 |
| [deck-vs-patio.json](deck-vs-patio.json) | `templates/page.deck-vs-patio.json` | DeckVsPatio.dc.html | MDeckVsPatio.dc.html | 15 | 173 |
| [rv-decks.json](rv-decks.json) | `templates/page.rv-decks.json` | RV.dc.html | MRV.dc.html | 12 | 107 |
| [how-to-build.json](how-to-build.json) | `templates/page.landing-how-to.json (layout theme.landing)` | HowTo.dc.html | MHowTo.dc.html | 17 | 287 |
| [why-customers.json](why-customers.json) | `templates/page.landing-why-customers.json (layout theme.landing)` | WhyCustomers.dc.html | MWhyCustomers.dc.html | 12 | 186 |
| [type-floating.json](type-floating.json) | `templates/page.deck-type.json` | Floating.dc.html | MFloating.dc.html | 8 | 43 |
| [type-backyard.json](type-backyard.json) | `templates/page.deck-type.json` | TypeBackyard.dc.html | MTypeBackyard.dc.html | 8 | 43 |
| [type-diy.json](type-diy.json) | `templates/page.deck-type.json` | TypeDIY.dc.html | MTypeDIY.dc.html | 8 | 43 |
| [type-mobile.json](type-mobile.json) | `templates/page.deck-type.json` | TypeMobile.dc.html | MTypeMobile.dc.html | 8 | 43 |
| [type-patio.json](type-patio.json) | `templates/page.deck-type.json` | TypePatio.dc.html | MTypePatio.dc.html | 8 | 43 |
| [type-platform.json](type-platform.json) | `templates/page.deck-type.json` | TypePlatform.dc.html | MTypePlatform.dc.html | 8 | 43 |
| [type-prefab.json](type-prefab.json) | `templates/page.deck-type.json` | TypePrefab.dc.html | MTypePrefab.dc.html | 8 | 43 |
| [composite-vs-wood.json](composite-vs-wood.json) | `templates/page.json` | CompositeVsWood.dc.html | MCompositeVsWood.dc.html | 2 | 28 |
| [build-it-right.json](build-it-right.json) | `templates/page.json` | BuildRight.dc.html | MBuildRight.dc.html | 2 | 13 |
| [policy-warranty.json](policy-warranty.json) | `templates/page.policy.json` | PolicyWarranty.dc.html | MPolicyWarranty.dc.html | 2 | 57 |
| [policy-accessibility.json](policy-accessibility.json) | `templates/page.policy.json` | PolicyAccess.dc.html | MPolicyAccess.dc.html | 2 | 5 |
| [policy-deposit-terms.json](policy-deposit-terms.json) | `templates/page.policy.json` | PolicyReserve.dc.html | MPolicyReserve.dc.html | 2 | 268 |
| [data-sharing.json](data-sharing.json) | `templates/page.policy.json` | DataSharing.dc.html | MDataSharing.dc.html | 2 | 8 |
| [policy-shipping.json](policy-shipping.json) | `/policies/shipping-policy (Shopify policy, no template; body = policy text)` | Policy.dc.html | MPolicy.dc.html | 2 | 22 |
| [policy-refund.json](policy-refund.json) | `/policies/refund-policy (Shopify policy, no template)` | PolicyRefund.dc.html | MPolicyRefund.dc.html | 2 | 126 |
| [policy-privacy.json](policy-privacy.json) | `/policies/privacy-policy (Shopify policy, no template)` | PolicyPrivacy.dc.html | MPolicyPrivacy.dc.html | 2 | 71 |
| [policy-terms.json](policy-terms.json) | `/policies/terms-of-service (Shopify policy, no template)` | PolicyTerms.dc.html | MPolicyTerms.dc.html | 2 | 115 |
| [blog.json](blog.json) | `templates/blog.json` | Blog.dc.html | MBlog.dc.html | 2 | 2 |
| [article.json](article.json) | `templates/article.json` | Article.dc.html | MArticle.dc.html | 2 | 2 |
| [header-group.json](header-group.json) | `sections/header-group.json` | Header.dc.html (as imported by Main, home=1) | HeaderM.dc.html | 3 | 51 |
| [footer-group.json](footer-group.json) | `sections/footer-group.json` | Footer.dc.html (as imported by Main) | FooterM.dc.html | 2 | 39 |
| **total** | | | | | **5643** |

String count = settings and block settings emitted (excludes `_tag`/`_link` keys, seed samples, mobile diffs and state diffs).

## FLAGS

1003 flagged occurrences (416 distinct strings), scanned over settings, blocks, mobile diffs and state strings. Categories (occurrences / distinct): stat 556 / 195 · price 194 / 122 · footing wording 111 / 64 · Gray 106 / 27 · review count 44 / 15 · Forest Wood 16 / 8 · date 38 / 29 · pre-cut 22 / 15.

Rules: **pre-cut** /pre-?cut/i · **Forest Wood** · **Gray** /\bgr[ae]y\b/i (also catches "grey" and image alts such as "gray house") · **footing wording** = footing, pier, deck/concrete/foundation block, ground screw… (any footing wording, including strings that also say "Tuff Block") · **price** = `$` amounts, 0% interest/APR · **date** = month + day, d/m/y, years 2010–2029, © · **stat** = numbers with %, +, lbs, sq ft, hours/days/weeks/months/years, "x/5", "N stars" · **review count** = "N reviews", "based on N".

### pre-cut (15 distinct)

| text | also | where (page: section › setting) |
|---|---|---|
| Pre-cut kiln-dried pressure-treated lumber (joists, beams, deck boards, framing) |  | product-reserve-wood: main-product (main) › blocks[89].settings.text_3<br>product-split-wood: main-product (main) › blocks[77].settings.text_3 |
| Precision pre-cut lumber ensures a perfect fit every time. |  | product-reserve-wood: main-product (main) › blocks[100].settings.text<br>product-split-wood: main-product (main) › blocks[88].settings.text |
| Pre-cut, precision-engineered components for a perfect fit. |  | product-reserve-composite: main-product (main) › blocks[64].settings.text<br>product-split-composite: main-product (main) › blocks[51].settings.text |
| Pre-cut composite deck boards |  | product-reserve-composite: main-product (main) › blocks[66].settings.label<br>product-split-composite: main-product (main) › blocks[53].settings.label |
| Pre-cut kiln-dried substructure (joists, beams, framing) |  | product-reserve-composite: main-product (main) › blocks[67].settings.text<br>product-split-composite: main-product (main) › blocks[54].settings.text |
| What made it a project that I could do myself is that everything and the box beams were pre-cut and partially assembled.⏎The step by step instructions left very little guesswork. I think almost anyone could build from on… | footing wording | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[7]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[7] |
| What made it a project that I could do myself is that everything and the box beams were pre-cut and partially assembled. The step by step instructions left very little guesswork. I think almost anyone could build from on… | footing wording | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[7]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[7] |
| Two ways to work with A-DIY. Refer a friend or your audience and earn on every kit delivered. Or join Trade and buy pre-cut, crated deck kits at pro prices for your clients’ jobs. |  | partners: hero-split (partners > child 0) › settings.text |
| A-DIY deck kits are pre-cut, pre-measured, and engineered to fit perfectly — so any homeowner can build a professional-quality deck in hours, not weeks, for 30–50% less than a contractor. | stat | how-to-build: hero-split (how_to_build_deck_UgzKMb > child 1) › settings.text |
| Every board pre-cut, labeled, and ready to connect |  | how-to-build: multicolumn (how_to_build_deck_UgzKMb > child 3) › blocks[4].settings.text |
| Everything arrives in one crate. Pre-cut lumber, hardware, TuffBlocks, drill bit, and 3D instructions — nothing missing. |  | how-to-build: steps (how_to_build_deck_UgzKMb > child 5) › blocks[1].settings.text |
| "Everything but the box beams was pre-cut and partially assembled. The step-by-step instructions left very little guesswork. I think almost anyone could build from one of these kits." |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[15].settings.text_2 |
| A-DIY deck kits arrive pre-cut, pre-measured and labeled — so a homeowner with a power drill can assemble a professional-quality deck in 8 to 16 hours, for 30–50% less than hiring a contractor. | stat | why-customers: hero-split (why_customers_choose_adiy > child 1) › settings.text |
| Pre-cut lumber, hardware, screws and a drill bit ship together, typically within 10 to 14 business days. |  | why-customers: steps (why_customers_choose_adiy > child 7) › blocks[1].settings.text |
| Pre-cut, pre-measured, labeled |  | why-customers: stat-band (why_customers_choose_adiy > child 8) › blocks[3].settings.label |

### Forest Wood (8 distinct)

| text | also | where (page: section › setting) |
|---|---|---|
| Composite boards in Amazon Gray or Forest Wood, with a picture-frame border | Gray | by-material: comparison-table (main > section 1) › blocks[2].settings.text_2 |
| From $5,700 · Amazon Gray or Forest Wood · fade and stain resistant · 25-year warranty on the composite boards. Same engineered frame, same build. | Gray, price, stat | material-wood: image-with-text (crosslink) › settings.text |
| Build your own composite deck with A-DIY. Every kit pairs fade and stain resistant composite boards in Amazon Gray or Forest Wood with an engineered, kiln-dried pressure-treated frame, with every component prepared to fi… | Gray | material-composite: size-grid (main) › settings.text |
| Fade, stain and moisture resistant boards in Amazon Gray or Forest Wood, with a 25-year warranty. | Gray, stat | material-composite: kit-inclusions (kit) › blocks[0].settings.text<br>size-composite-12x12: kit-inclusions (kit) › blocks[0].settings.text |
| Composite deck boards, Amazon Gray or Forest Wood, fade and stain resistant, with a picture-frame border | Gray | material-composite: kit-inclusions (kit) › blocks[5].settings.definition_3<br>size-composite-12x12: kit-inclusions (kit) › blocks[5].settings.definition_4 |
| Composite boards in Amazon Gray or Forest Wood, fade and stain resistant | Gray | material-composite: deck-layers (layers) › blocks[0].settings.text<br>size-composite-12x12: deck-layers (layers) › blocks[0].settings.text |
| $5,700 · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. | Gray, price, stat | size-wood-12x12: image-with-text (crosslink) › settings.text |
| Forest Wood |  | product-composite: main-product (main) › blocks[32].settings.image_alt_2<br>product-composite: main-product (main) › blocks[32].settings.label_4<br>product-reserve-composite: main-product (main) › blocks[32].settings.image_alt_2<br>product-reserve-composite: main-product (main) › blocks[32].settings.label_4<br>product-split-composite: main-product (main) › blocks[28].settings.image_alt_2<br>product-split-composite: main-product (main) › blocks[28].settings.label_4 |

### footing wording (62 distinct)

| text | also | where (page: section › setting) |
|---|---|---|
| Pressure-treated wood deck on footings in a high-desert landscape |  | home: photo-gallery (real_life_gallery_cBDXVt) › blocks[0].settings.image_alt_3<br>home: state GalMore<br>why-a-diy: photo-gallery (real_life_gallery_cBDXVt) › blocks[0].settings.image_alt_3<br>consultation: photo-gallery (real_life_gallery_cBDXVt) › blocks[0].settings.image_alt_3<br>deck-vs-patio: photo-gallery (gallery) › blocks[0].settings.image_alt_3 |
| Tuff Block footings, galvanized brackets and screws in the crate |  | by-material: icon-strip (main > section 3) › blocks[1].settings.text |
| Tuff Block foundation blocks carry the beams on prepared, level ground, subject to your site. |  | material-wood: kit-inclusions (kit) › blocks[2].settings.text<br>material-composite: kit-inclusions (kit) › blocks[3].settings.text<br>size-wood-12x12: kit-inclusions (kit) › blocks[2].settings.text<br>size-composite-12x12: kit-inclusions (kit) › blocks[3].settings.text |
| Tuff Block foundation blocks (included) |  | material-wood: kit-inclusions (kit) › blocks[4].settings.definition_7<br>material-composite: kit-inclusions (kit) › blocks[5].settings.definition_7<br>size-wood-12x12: kit-inclusions (kit) › blocks[4].settings.definition_8<br>size-composite-12x12: kit-inclusions (kit) › blocks[5].settings.definition_8 |
| Exploded diagram of an A-DIY pressure-treated deck showing deck boards, frame, joists, beams and Tuff Block footings |  | material-wood: deck-layers (layers) › settings.image_alt<br>size-wood-12x12: deck-layers (layers) › settings.image_alt |
| Footings |  | material-wood: deck-layers (layers) › settings.subheading<br>material-composite: deck-layers (layers) › settings.subheading<br>size-wood-12x12: deck-layers (layers) › settings.subheading<br>size-composite-12x12: deck-layers (layers) › settings.subheading<br>city: multicolumn (included) › blocks[0].settings.title<br>rv-decks: deck-layers (layers) › blocks[4].settings.title |
| Tuff Block foundation spreads the load to the ground. In-ground footings, sono tubes or helical piles can also be used. |  | material-wood: deck-layers (layers) › settings.text_2<br>material-composite: deck-layers (layers) › settings.text_2<br>size-wood-12x12: deck-layers (layers) › settings.text_2<br>size-composite-12x12: deck-layers (layers) › settings.text_2 |
| Decrease Height:⏎Dig a few inches where the footings sit to lower the deck. |  | material-wood: multicolumn (tailored) › blocks[1].settings.text<br>material-composite: multicolumn (tailored) › blocks[1].settings.text<br>size-wood-12x12: multicolumn (tailored) › blocks[1].settings.text<br>size-composite-12x12: multicolumn (tailored) › blocks[1].settings.text<br>product-wood: multicolumn (multicolumn_rWxgmR) › blocks[1].settings.text<br>product-composite: multicolumn (multicolumn_rWxgmR) › blocks[1].settings.text<br>… +4 more |
| Every kit includes Tuff Block foundation blocks. They sit on prepared, level ground and carry the beams, which spread the deck's load to the ground. Depending on your site and local rules, the frame can also be set on in… |  | material-wood: faq-accordion (faq) › blocks[2].settings.text<br>material-composite: faq-accordion (faq) › blocks[2].settings.text |
| Exploded diagram of an A-DIY composite deck showing deck boards, frame, joists, beams and Tuff Block footings |  | material-composite: deck-layers (layers) › settings.image_alt<br>size-composite-12x12: deck-layers (layers) › settings.image_alt |
| Tuff Block footings for secure foundation support |  | product-wood: main-product (main) › blocks[94].settings.text |
| Tuff Block footings for secure foundation |  | product-composite: main-product (main) › blocks[60].settings.text |
| Deck blocks for secure foundation support |  | product-reserve-wood: main-product (main) › blocks[102].settings.text<br>product-split-wood: main-product (main) › blocks[90].settings.text |
| Deck blocks for secure foundation |  | product-reserve-composite: main-product (main) › blocks[68].settings.text<br>product-split-composite: main-product (main) › blocks[55].settings.text |
| The deck itself seems to be good quality and once I got the footings in place went together pretty easily.  Yes, all and all I would definitely recommend this kit. Happy building peeps!!! |  | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[2]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[2] |
| The deck itself seems to be good quality and once I got the footings in place went together pretty easily. Yes, all and all I would definitely recommend this kit. Happy building peeps!!! |  | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[2]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[2] |
| Footings, posts and bracing |  | state: multicolumn (contractor) › blocks[17].settings.label |
| Exploded engineering diagram of an A-DIY deck kit showing decking, joists, beams and footings |  | state: location-permits (permits) › settings.image_alt |
| What footing information must be submitted? |  | state: location-permits (permits) › blocks[4].settings.text |
| Foundation and Footing Options |  | state: deck-elevation (elevation) › settings.subheading_2<br>city: deck-elevation (elevation) › settings.subheading_2 |
| Helical piles |  | state: deck-elevation (elevation) › blocks[7].settings.list_item<br>city: deck-elevation (elevation) › blocks[7].settings.list_item |
| Ground screws |  | state: deck-elevation (elevation) › blocks[8].settings.list_item<br>city: deck-elevation (elevation) › blocks[8].settings.list_item |
| Approved surface footing systems |  | state: deck-elevation (elevation) › blocks[10].settings.list_item<br>city: deck-elevation (elevation) › blocks[10].settings.list_item |
| Structural performance depends on correct assembly, the selected configuration, suitable foundations, footing installation, site conditions, post height, bracing, connections and compliance with applicable engineering in… |  | state: image-with-text (engineering) › blocks[0].settings.text_2 |
| Build your own deck with professionally engineered, ready-to-assemble wood and composite deck kits, delivered curbside to homes across Buffalo and Erie County. Framing, decking, footings and hardware are included, so a d… |  | city: image-banner (hero) › settings.text |
| A full-service deck contractor or deck installer handles design, permits, footings, framing and cleanup. It is the best fit for multi-level, attached or highly custom decks. Expect to compare several written quotes and s… |  | city: multicolumn (builders) › settings.text_2 |
| Professionally engineered DIY deck kits in 15 wood and 9 composite sizes, delivered to your Buffalo home with labeled components, footings and hardware. Build it yourself with a drill or hire local help to assemble it. |  | city: multicolumn (builders) › settings.text_4 |
| How deep will footings go, and how do you stop frost heave? |  | city: multicolumn (builders) › blocks[12].settings.list_item |
| Footings set too shallow can lift as the ground freezes. Attached decks generally need footings below the frost line. Freestanding ground-level decks, like A-DIY kits that assemble 15–17 inches off the ground on Tuff Blo… |  | city: location-climate (climate) › settings.text_4 |
| Exploded diagram of an A-DIY deck kit showing decking, joists, beams and footings |  | city: multicolumn (included) › settings.image_alt |
| Tuff Block footings for a stable, freestanding base. |  | city: multicolumn (included) › blocks[0].settings.text |
| Every city, town and village in New York enforces the NYS Uniform Fire Prevention and Building Code, so deck framing, footing and guard standards stay consistent even where local zoning differs. |  | city: location-permits (permits) › blocks[3].settings.text |
| Book the footing or final inspections your permit requires, then enjoy the deck. |  | city: location-permits (permits) › blocks[7].settings.text |
| How deep must the footings be? |  | city: location-permits (permits) › blocks[11].settings.list_item |
| Enter your order number to access your A-DIY Hub. Live order tracking, footing plans, installation guides, build videos, and your interactive 3D guide, all in one place. |  | tracking: order-hub (tracking_widget_CmXDPP) › settings.text<br>tracking: order-hub (HubInside.dc.html: NOSEC) › settings.text |
| Choose to raise your deck with deck blocks, sono tubes, or helical piles. Add railings and steps easily to fit your vision. |  | why-a-diy: image-with-text (multirow_KDHCBy) › blocks[1].settings.text_3 |
| Footings set the height, not the dirt. Slopes, dips and uneven lawns stop being a problem. |  | deck-vs-patio: multicolumn (reasons) › blocks[0].settings.text |
| Deck frame on Tuff Block footings |  | deck-vs-patio: before-after (long_view) › blocks[6].settings.image_alt |
| Footings keep it off the ground; a yearly check keeps it level. |  | deck-vs-patio: before-after (long_view) › blocks[6].settings.text |
| A ground-level, or floating, deck sits just above the grass on footings instead of being dug into it. You keep the relaxed, close-to-the-yard feel people love about patios, and gain a flat, drained, finished floor. It’s … |  | deck-vs-patio: image-with-text (ground_level) › settings.text |
| Both give you outdoor space, but they’re built very differently. A patio is set into the ground, which means digging, gravel, and prep work. An A-DIY deck is built on footings above the soil, so your yard stays intact an… |  | deck-vs-patio: image-with-text (foundation) › settings.text |
| Diagram comparing a patio and an A-DIY deck. A patio is set into the ground: dig it out, build a gravel and sand base, then lay pavers or concrete. An A-DIY deck is built on top of it: deck surface, engineered frame, joi… | stat | deck-vs-patio: image-with-text (foundation) › settings.image_alt |
| A-DIY ready-to-assemble (prefab) deck kits are professionally engineered so homeowners can build a solid, beautiful deck themselves. Every kit arrives with the framing, boards, hardware, footings and a custom drill bit, … |  | deck-vs-patio: steps (kit) › settings.text |
| An A-DIY RV deck kit is a floating wood or composite deck that you build beside your camper or travel trailer at a seasonal site. It stands on its own footings, assembles with one drill in 8–16 hours, and ships to your d… | stat | rv-decks: hero-split (hero) › settings.text |
| Exploded view of an A-DIY RV deck kit: decking, frame, joists, beams and Tuff Block footings |  | rv-decks: deck-layers (layers) › settings.image_alt |
| Tuff Block foundation. You have flexibility to use in ground footings, sono tubes, helical piles. |  | rv-decks: deck-layers (layers) › blocks[4].settings.text |
| For a seasonal or long stay site, the best deck for an RV is a floating deck on its own footings, sized to the door side of your rig. It feels like a real deck, never puts load on the RV, and keeps the trailer free to mo… |  | rv-decks: multicolumn (best) › settings.text |
| Your seasonal site is where mornings start slow and evenings run long. It deserves more than a mat on the grass. Every A-DIY kit is a professionally engineered deck system: the structure is designed in advance, the parts… |  | rv-decks: multicolumn (best) › settings.text_2 |
| Stands on its own footings beside your RV and is never fastened to it. |  | rv-decks: multicolumn (best) › blocks[0].settings.text |
| Choose deck blocks, sono tubes, or helical piles. We guide you to the right base for your ground type and height. |  | how-to-build: steps (how_to_build_deck_UgzKMb > child 5) › blocks[2].settings.text |
| Elevated builds — sono tubes or helical piles, up to 43" high |  | how-to-build: image-with-text (how_to_build_deck_UgzKMb > child 9) › blocks[1].settings.text |
| "Customer service was excellent. The deck seems to be good quality and once I got the footings in place, it went together pretty easily. All in all I am very pleased with the end result." |  | how-to-build: multicolumn (how_to_build_deck_UgzKMb > child 12) › settings.text |
| Deck blocks with no digging, sono tubes, or helical piles for elevated builds. We tell you which one your yard needs. |  | why-customers: steps (why_customers_choose_adiy > child 7) › blocks[2].settings.text |
| A-DIY floating deck kits ship with Tuff Block foundation blocks, so the deck sits on its own footings at 15 to 17 inches off the ground. The lumber is cut to length, the hardware is galvanized, and the whole thing assemb… | stat | type-floating: rich-text (intro) › settings.text_2 |
| Galvanized, corrosion-resistant screws and brackets come in the box, along with Tuff Block foundation blocks. There is no separate parts list to source and no trip to the lumber yard. |  | type-floating: multicolumn (kit) › blocks[0].settings.text<br>type-backyard: multicolumn (kit) › blocks[0].settings.text<br>type-diy: multicolumn (kit) › blocks[0].settings.text<br>type-mobile: multicolumn (kit) › blocks[0].settings.text<br>type-patio: multicolumn (kit) › blocks[0].settings.text<br>type-platform: multicolumn (kit) › blocks[0].settings.text<br>… +1 more |
| Start from what the space is for. A seating and grill area works at 12 x 20; a full outdoor room reads better at 16 x 20 or larger. Kits ship ready to assemble at 15 to 17 inches off the ground, and the height is adjusta… |  | type-backyard: rich-text (detail) › settings.text |
| A DIY deck kit is a complete, pre-engineered deck delivered to your door: lumber cut to length, galvanized hardware, foundation blocks and instructions, with the structural design already solved. |  | type-diy: rich-text (intro) › settings.text |
| Kits ship ready to assemble at 15 to 17 inches off the ground. Where the door sits higher, longer post kits with bracing raise the frame; digging a few inches under the footings lowers it. Step units are available separa… |  | type-mobile: rich-text (detail) › settings.text |
| A kit can sit over an existing slab as long as the surface drains and the blocks bear evenly. Kits ship at 15 to 17 inches off the ground; where a slab raises the starting height, shorter footings or a shallow dig under … |  | type-patio: rich-text (detail) › settings.text |
| This warranty covers the A-DIY-supplied structural components only. It does not cover installation labor, site⏎conditions, footing systems not supplied by A-DIY, modifications, or damage caused by improper use,⏎improper … |  | policy-warranty: main-page (main) › blocks[11].settings.text |
| This Limited Warranty does not cover:⏎• Normal wear and tear⏎• Cosmetic imperfections⏎• Normal wood movement⏎• Surface checking or cosmetic cracking⏎• Minor warping, twisting, bowing, or cupping⏎• Shrinkage, expansion, o… |  | policy-warranty: main-page (main) › blocks[27].settings.text |
| • Inspect all materials immediately upon delivery⏎• Report missing, damaged, or incorrect components before installation begins⏎• Follow all A-DIY installation instructions⏎• Install the deck in accordance with applicabl… |  | policy-warranty: main-page (main) › blocks[33].settings.text |

### Gray (20 distinct)

| text | also | where (page: section › setting) |
|---|---|---|
| Gray composite deck with steps along a gravel path in a landscaped yard |  | home: photo-gallery (real_life_gallery_cBDXVt) › blocks[0].settings.image_alt_6<br>home: state GalMore<br>deck-vs-patio: photo-gallery (gallery) › blocks[0].settings.image_alt_6 |
| Elevated pressure-treated wood deck with railing and wide stairs behind a gray house |  | home: photo-gallery (real_life_gallery_cBDXVt) › blocks[1].settings.image_alt<br>material-wood: multicolumn (tailored) › settings.image_alt<br>material-composite: multicolumn (tailored) › settings.image_alt<br>size-wood-12x12: multicolumn (tailored) › settings.image_alt<br>size-composite-12x12: multicolumn (tailored) › settings.image_alt<br>product-wood: main-product (main) › blocks[46].settings.image_alt<br>… +18 more |
| Wood deck with railing and steps beside a gray cottage in the woods |  | home: photo-gallery (real_life_gallery_cBDXVt) › blocks[1].settings.image_alt_3<br>why-a-diy: photo-gallery (real_life_gallery_cBDXVt) › blocks[1].settings.image_alt_3<br>consultation: photo-gallery (real_life_gallery_cBDXVt) › blocks[1].settings.image_alt_3<br>deck-vs-patio: photo-gallery (gallery) › blocks[1].settings.image_alt_3 |
| Customer assembling an A-DIY gray composite deck with a drill |  | by-material: product-cards (main > section 0) › blocks[1].settings.image_alt |
| A-DIY composite deck in Amazon Gray with lounge chairs |  | material-wood: image-with-text (crosslink) › settings.image_alt<br>size-wood-12x12: image-with-text (crosslink) › settings.image_alt |
| Gray A-DIY composite deck with bistro chairs under a covered porch |  | size-composite-12x12: multicolumn (fits) › blocks[0].settings.image_alt |
| Bistro chairs and planters on a gray deck under a covered porch. |  | size-composite-12x12: multicolumn (fits) › blocks[0].settings.text |
| Gray A-DIY composite deck with two chairs outside French doors |  | size-composite-12x12: multicolumn (fits) › blocks[1].settings.image_alt |
| A pair of chairs on a gray deck outside French doors. |  | size-composite-12x12: multicolumn (fits) › blocks[1].settings.text |
| Homeowner sitting on a gray A-DIY composite deck |  | size-composite-12x12: multicolumn (fits) › blocks[2].settings.image_alt |
| A homeowner taking a seat on a finished gray deck outside the back doors. |  | size-composite-12x12: multicolumn (fits) › blocks[2].settings.text |
| Gray A-DIY composite deck kit built with a dining table, railing and umbrella |  | size-composite-12x12: kit-inclusions (kit) › settings.image_alt |
| A-DIY gray composite deck kit with outdoor sofa set behind a house |  | product-composite: main-product (main) › blocks[4].settings.image_alt<br>product-composite: main-product (main) › blocks[5].settings.image_alt<br>product-reserve-composite: main-product (main) › blocks[4].settings.image_alt<br>product-reserve-composite: main-product (main) › blocks[10].settings.image_alt<br>product-split-composite: main-product (main) › blocks[4].settings.image_alt<br>product-split-composite: main-product (main) › blocks[5].settings.image_alt<br>… +2 more |
| A-DIY gray composite deck kit behind a house |  | product-composite: main-product (main) › blocks[6].settings.image_alt<br>product-composite: main-product (main) › blocks[7].settings.image_alt<br>product-composite: main-product (main) › blocks[8].settings.image_alt<br>product-composite: main-product (main) › blocks[9].settings.image_alt<br>product-composite: main-product (main) › blocks[10].settings.image_alt<br>product-composite: main-product (main) › blocks[11].settings.image_alt<br>… +24 more |
| Amazon Gray |  | product-composite: main-product (main) › blocks[32].settings.image_alt<br>product-composite: main-product (main) › blocks[32].settings.label_3<br>product-reserve-composite: main-product (main) › blocks[32].settings.image_alt<br>product-reserve-composite: main-product (main) › blocks[32].settings.label_3<br>product-split-composite: main-product (main) › blocks[28].settings.image_alt<br>product-split-composite: main-product (main) › blocks[28].settings.label_3<br>… +3 more |
| 12 x 12 / Amazon Gray |  | product-reserve-wood: main-product (main) › blocks[59].settings.button_label_6<br>product-reserve-composite: main-product (main) › blocks[31].settings.button_label_6 |
| Size: 12 x 12 / Amazon Gray |  | product-reserve-composite: main-product (main) › blocks[42].settings.label_2 |
| I ordered the 16 x 28 composite deck in grey, with 39 inch risers, for my front porch. It went together very well. I love it. I am so happy with it that I ordered another 16 x 28 for my back porch. The front is finished … | stat | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[5]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[5] |
| I ordered the 16 x 28 composite deck in grey, with 39 inch risers, for my front porch. It went together very well. I love it. I am so happy with it that I ordered another 16 x 28 for my back porch. The front is finished … | stat | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[5]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[5] |
| Remove A-DIY Composite Deck Kit - 12 x 12 / Amazon Gray |  | cart: main-cart-items (cart-items) › settings.a11y_label |

### review count (15 distinct)

| text | also | where (page: section › setting) |
|---|---|---|
| Based on 1,865 reviews |  | home: reviews-wall (verified_reviews_wall_new_A44Cdr) › settings.label_2<br>by-material: reviews-wall (reviews) › settings.label_2<br>material-wood: reviews-wall (reviews) › settings.label_2<br>material-composite: reviews-wall (reviews) › settings.label_2<br>size-wood-12x12: reviews-wall (reviews) › settings.label_2<br>size-composite-12x12: reviews-wall (reviews) › settings.label_2<br>… +13 more |
| 1,865 reviews |  | product-wood: main-product (main) › blocks[51].settings.button_label_2<br>product-composite: main-product (main) › blocks[23].settings.button_label_2<br>product-reserve-wood: main-product (main) › blocks[56].settings.button_label_2<br>product-reserve-wood: main-product (main) › mobile.desktop_only[7]<br>product-reserve-composite: main-product (main) › blocks[28].settings.button_label_2<br>product-reserve-composite: main-product (main) › mobile.desktop_only[7]<br>… +3 more |
| Based on 1,866 reviews |  | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[0]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[0] |
| 1,866⏎reviews |  | product-split-composite: main-product (main) › mobile.mobile_only[0] |
| 4.8 / 5 from 1,137 reviews | stat | directory: hero-split (hero) › settings.label_3 |
| Choose the size and material, review the available engineering information and decide whether to assemble it yourself or hire local help. |  | state: cta-banner (cta) › blocks[1].settings.text |
| 4.8/5 Stars 1,865 Reviews | stat | why-a-diy: image-banner (image_banner_HeJkDJ) › settings.eyebrow<br>thank-you: image-banner (image_banner_HeJkDJ) › settings.eyebrow<br>header-group: announcement-bar (Header (announcement row)) › settings.button_label |
| 4.8/5 from 1,830 reviews · Referral approval is instant | stat | partners: hero-split (partners > child 0) › settings.text_2 |
| 1765 Verified Reviews |  | how-to-build: announcement-bar (how_to_build_deck_UgzKMb > child 0) › settings.eyebrow_2 |
| Trustpilot · 1765 reviews |  | how-to-build: icon-strip (how_to_build_deck_UgzKMb > child 2) › settings.eyebrow_3 |
| 1765 reviews on |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › settings.label_3 |
| Read all 54 reviews on Trustpilot → |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › settings.button_label_2 |
| 1,865 verified reviews |  | why-customers: announcement-bar (why_customers_choose_adiy > child 0) › settings.eyebrow_2 |
| Based on 1,865 verified reviews |  | why-customers: reviews-wall (why_customers_choose_adiy > child 9) › settings.text |
| 4.8 / 5 from 1,865 reviews | stat | why-customers: reviews-wall (why_customers_choose_adiy > child 9) › settings.label_8 |

### price (120 distinct)

| text | also | where (page: section › setting) |
|---|---|---|
| $3,699.00 |  | home: product-cards (comparison_cards_i9fVnQ) › blocks[0].settings.label_3<br>deck-kits: product-cards (deck_comparison_rfM8Xr) › settings.label_2<br>state: product-cards (which_deck) › settings.label_2<br>city: product-cards (which_deck) › settings.label_2<br>thank-you: product-cards (comparison_cards_i9fVnQ) › blocks[0].settings.label_3<br>faq: product-cards (comparison_cards_i9fVnQ) › blocks[0].settings.label_3<br>… +1 more |
| $5,700.00 |  | home: product-cards (comparison_cards_i9fVnQ) › blocks[5].settings.label_3<br>deck-kits: product-cards (deck_comparison_rfM8Xr) › settings.label_5<br>size-composite-12x12: size-hero (hero) › settings.label_3<br>product-composite: main-product (main) › blocks[26].settings.label<br>product-split-composite: main-product (main) › blocks[26].settings.label<br>product-split-composite: main-product (main) › blocks[62].settings.label<br>… +12 more |
| Get your deck now with $0 down and 0% interest. Enjoy flexible and transparent payments up to 24 months.⏎Financing is subject to credit approval. Terms and conditions apply. | stat | home: image-with-text (image_with_text_LqDRXM) › settings.text<br>product-wood: image-with-text (image_with_text_LqDRXM) › settings.text<br>product-composite: image-with-text (image_with_text_LqDRXM) › settings.text<br>product-reserve-wood: image-with-text (image_with_text_LqDRXM) › settings.text<br>product-reserve-composite: image-with-text (image_with_text_LqDRXM) › settings.text<br>product-reserve-composite: image-with-text (image_with_text_LqDRXM) › mobile.desktop_only[0]<br>… +3 more |
| From $3,699 · 15 sizes |  | by-material: product-cards (main > section 0) › blocks[0].settings.button_label_3 |
| From $5,700 · 9 sizes |  | by-material: product-cards (main > section 0) › blocks[1].settings.button_label_3 |
| From $3,699 |  | by-material: comparison-table (main > section 1) › blocks[0].settings.label_2<br>why-a-diy: product-cards (material_selection_BdHRbe) › blocks[0].settings.label_2<br>about: product-cards (material_selection_BdHRbe) › blocks[0].settings.label_2 |
| From $5,700 |  | by-material: comparison-table (main > section 1) › blocks[0].settings.label_3<br>why-a-diy: product-cards (material_selection_BdHRbe) › blocks[1].settings.label_2<br>about: product-cards (material_selection_BdHRbe) › blocks[4].settings.label_2 |
| Pick your deck size and any steps, railings or post kits. Pay in full, reserve for $250 or pick a payment plan. |  | material-wood: steps (timeline) › blocks[0].settings.text<br>material-composite: steps (timeline) › blocks[0].settings.text |
| From $3,699 · Grade 1 Southern Yellow Pine, kiln-dried and pressure-treated · stain it to match your home · 5-year structural warranty. Same engineered frame, same build. | stat | material-composite: image-with-text (crosslink) › settings.text |
| $4,899.00 |  | size-wood-12x12: size-hero (hero) › settings.label_2<br>product-wood: main-product (main) › blocks[55].settings.label<br>product-split-wood: main-product (main) › blocks[55].settings.label<br>product-split-wood: main-product (main) › blocks[98].settings.label<br>product-split-wood: main-product (main) › mobile.desktop_only[0] |
| or $4,399.00 with code |  | size-wood-12x12: size-hero (hero) › settings.label_3 |
| Starting at $183/mo at 0% APR over 24 months if approved, with code WINTER | stat | size-wood-12x12: size-hero (hero) › settings.text_3 |
| *Financing payment based on the $4,399 sale price (code WINTER) over 24 months at 0% APR; about $204/mo at the regular $4,899 price. Subject to eligibility check and approval; terms and conditions apply. Estimated paymen… | stat | size-wood-12x12: size-hero (hero) › settings.text_4 |
| Add to cart · $4,899.00 |  | size-wood-12x12: size-hero (hero) › settings.button_label_4 |
| Select the 12×12 deck and any steps, railings or post kits. Pay in full, reserve for $250 or pick a payment plan. |  | size-wood-12x12: steps (timeline) › blocks[0].settings.text<br>size-composite-12x12: steps (timeline) › blocks[0].settings.text |
| or $5,200.00 with code |  | size-composite-12x12: size-hero (hero) › settings.label_4 |
| Starting at $217/mo at 0% APR over 24 months if approved, with code WINTER | stat | size-composite-12x12: size-hero (hero) › settings.text_3 |
| *Financing payment based on the $5,200 sale price (code WINTER) over 24 months at 0% APR; about $238/mo at the regular $5,700 price. Subject to eligibility check and approval; terms and conditions apply. Estimated paymen… | stat | size-composite-12x12: size-hero (hero) › settings.text_4 |
| Add to cart · $5,700.00 |  | size-composite-12x12: size-hero (hero) › settings.button_label_4 |
| $4,899 · Grade 1 Southern Yellow Pine, kiln-dried and pressure-treated · stain it to match your home · 5-year structural warranty. Same engineered frame, same build. | stat | size-composite-12x12: image-with-text (crosslink) › settings.text |
| $4,399.00 |  | product-wood: main-product (main) › blocks[56].settings.label_2<br>product-reserve-wood: main-product (main) › blocks[59].settings.button_label_2<br>product-reserve-wood: main-product (main) › blocks[110].settings.label<br>product-reserve-wood: main-product (main) › mobile.desktop_only[8]<br>product-reserve-composite: main-product (main) › blocks[31].settings.button_label_2 |
| Starting at $205/mo or 0% APR with . | stat | product-wood: main-product (main) › blocks[57].settings.text |
| Starting at $205/mo or 0% APR with . See if you qualify | stat | product-wood: main-product (main) › blocks[79].settings.text |
| $3,799.00 |  | product-wood: state PCompact<br>header-group: state CartSmall<br>header-group: state CartSmall |
| $3,299.00 |  | product-wood: state PCompact |
| Starting at $159/mo or 0% APR with . | stat | product-wood: state PCompact |
| Starting at $159/mo or 0% APR with . See if you qualify | stat | product-wood: state PCompact |
| $7,600.00 |  | product-wood: state PSize<br>header-group: state CartTwo |
| $7,100.00 |  | product-wood: state PSize |
| Starting at $317/mo or 0% APR with . | stat | product-wood: state PSize |
| Starting at $317/mo or 0% APR with . See if you qualify | stat | product-wood: state PSize |
| $5,200.00 |  | product-composite: main-product (main) › blocks[27].settings.label_2 |
| Starting at $238/mo or 0% APR with . | stat | product-composite: main-product (main) › blocks[28].settings.text |
| Starting at $238/mo or 0% APR with . See if you qualify | stat | product-composite: main-product (main) › blocks[44].settings.text |
| $5,400.00 |  | product-reserve-wood: main-product (main) › blocks[59].settings.button_label_5<br>product-reserve-composite: main-product (main) › blocks[31].settings.button_label_5<br>product-reserve-composite: main-product (main) › blocks[75].settings.label<br>product-reserve-composite: main-product (main) › mobile.desktop_only[8] |
| $4,399 |  | product-reserve-wood: main-product (main) › blocks[76].settings.label_3 |
| $250 |  | product-reserve-wood: main-product (main) › blocks[76].settings.label_5<br>product-reserve-composite: main-product (main) › blocks[42].settings.label_5 |
| By placing this order, I agree to the A-DIY $250 Order Deposit |  | product-reserve-wood: main-product (main) › blocks[76].settings.text_2<br>product-reserve-composite: main-product (main) › blocks[42].settings.text_2 |
| Apr |  | product-reserve-wood: main-product (main) › blocks[80].settings.label<br>product-reserve-composite: main-product (main) › blocks[46].settings.label |
| $250.00 |  | product-reserve-wood: main-product (main) › blocks[110].settings.label_2<br>product-reserve-wood: main-product (main) › mobile.desktop_only[9]<br>product-reserve-composite: main-product (main) › blocks[75].settings.label_2<br>product-reserve-composite: main-product (main) › mobile.desktop_only[9] |
| $5,400 |  | product-reserve-composite: main-product (main) › blocks[42].settings.label_3 |
| Get your deck now with $0 down and 0% interest. Enjoy flexible and transparent payments up to 24 months.⏎Financing is subject to credit approval. Terms and conditions apply. | stat | product-reserve-composite: image-with-text (image_with_text_LqDRXM) › mobile.mobile_only[0]<br>product-split-composite: image-with-text (image_with_text_LqDRXM) › mobile.mobile_only[0] |
| $4,899 |  | product-split-wood: main-product (main) › blocks[73].settings.label_2<br>financing: hero-split (hero) › settings.label_2 |
| $4,654 |  | product-split-wood: main-product (main) › blocks[73].settings.label_3 |
| Save $245 |  | product-split-wood: main-product (main) › blocks[73].settings.label_4 |
| $1,225/mo |  | product-split-wood: main-product (main) › blocks[73].settings.label_6 |
| $817/mo |  | product-split-wood: main-product (main) › blocks[73].settings.label_9 |
| $612/mo |  | product-split-wood: main-product (main) › blocks[73].settings.label_12 |
| $5,700 |  | product-split-composite: main-product (main) › blocks[38].settings.label_2 |
| $5,415 |  | product-split-composite: main-product (main) › blocks[38].settings.label_3 |
| Save $285 |  | product-split-composite: main-product (main) › blocks[38].settings.label_4 |
| $1,425/mo |  | product-split-composite: main-product (main) › blocks[38].settings.label_6 |
| $950/mo |  | product-split-composite: main-product (main) › blocks[38].settings.label_9 |
| $713/mo |  | product-split-composite: main-product (main) › blocks[38].settings.label_12 |
| $5,700.00 USD |  | cart: main-cart-footer (cart-footer) › settings.label |
| From $5,700.00 |  | search: main-search (main) › blocks[2].settings.label |
| From $3,699.00 |  | search: main-search (main) › blocks[3].settings.label |
| I am far from a handyman but the wife wanted a deck in the backyard and I couldn’t see myself dishing out $20,000 for someone to come build it for us. I ended up seeing an ad for this company and was blown away by the pr… |  | city: multicolumn (builders) › settings.quote |
| Reserve for Spring Delivery — $250 |  | city: location-climate (climate) › settings.button_label |
| A-DIY Reserve: a non-refundable $250 deposit holds today’s price for a future delivery date you choose. |  | city: location-climate (climate) › settings.text_8 |
| Mar – Apr |  | city: location-climate (climate) › blocks[6].settings.label |
| Build your A-DIY deck now and pay over time. Choose Affirm, Klarna or Shop Pay Installments at checkout, split your kit into 4, 6 or 8 interest free A-DIY payments, or lock today's price with a $250 A-DIY Reserve. |  | financing: hero-split (hero) › settings.text |
| Starting at $205/mo or 0% APR with Affirm | stat | financing: hero-split (hero) › settings.text_2 |
| Split eligible purchases into 4 interest-free payments every 2 weeks, or finance monthly for 3–24 months at 0.00–35.99% APR (issued by WebBank). Options shown depend on your order and eligibility. | stat | financing: multicolumn (ways) › blocks[1].settings.text |
| Pay monthly over 3, 6, 12, 18 or 24 months on orders from $150 to $30,000, at 0–36% APR depending on eligibility. Choose installments inside your Shop Pay checkout; your first payment is due at checkout. | stat | financing: multicolumn (ways) › blocks[2].settings.text |
| 0% interest · no fees | stat | financing: multicolumn (ways) › blocks[3].settings.label_2 |
| A-DIY Reserve — $250 |  | financing: multicolumn (ways) › blocks[4].settings.title |
| Planning a spring build? Reserve your kit with a $250 non-refundable deposit, lock today's price and choose your future delivery date. The $250 comes off your kit price when you pay the balance. |  | financing: multicolumn (ways) › blocks[4].settings.text |
| Visa, Mastercard, American Express and more, plus Shop Pay, Google Pay and Apple Pay. Orders over $3,000 can also pay by ACH bank transfer with Bank Deposit at checkout. |  | financing: multicolumn (ways) › blocks[5].settings.text |
| Interest (APR) |  | financing: comparison-table (compare) › blocks[3].settings.column_heading |
| 0–36% APR · 0% offers for qualified buyers | stat | financing: comparison-table (compare) › blocks[6].settings.cell |
| Pay in 4: 0% · Financing 0.00–35.99% APR | stat | financing: comparison-table (compare) › blocks[9].settings.cell |
| 0–36% APR | stat | financing: comparison-table (compare) › blocks[12].settings.cell |
| $250 deposit today, balance before delivery |  | financing: comparison-table (compare) › blocks[17].settings.cell |
| Visa, Mastercard, AMEX and more, plus Shop Pay, Google Pay and Apple Pay. Orders over $3,000 can also pay by ACH bank transfer with Bank Deposit. |  | financing: comparison-table (compare) › blocks[19].settings.cell |
| $300 per friend for A-DIY customers, and your friend gets $300 off |  | partners: multicolumn (partners > child 1) › blocks[0].settings.text_3 |
| Weekly PayPal payouts, $25 minimum |  | partners: multicolumn (partners > child 1) › blocks[0].settings.text_4 |
| $25,000 trailing 12-month spend |  | partners: comparison-table (partners > child 3) › settings.cell_2<br>partners: comparison-table (partners > child 3) › mobile.desktop_only[5] |
| $4,017 |  | partners: comparison-table (partners > child 3) › settings.cell_4<br>partners: comparison-table (partners > child 3) › mobile.desktop_only[7] |
| $4,164 |  | partners: comparison-table (partners > child 3) › blocks[0].settings.cell_4<br>partners: comparison-table (partners > child 3) › mobile.desktop_only[3] |
| $75,000 trailing 12-month spend |  | partners: comparison-table (partners > child 3) › blocks[1].settings.cell_2<br>partners: comparison-table (partners > child 3) › mobile.desktop_only[9] |
| $3,919 |  | partners: comparison-table (partners > child 3) › blocks[1].settings.cell_4<br>partners: comparison-table (partners > child 3) › mobile.desktop_only[11] |
| Wood Deck Kit 12 x 12: $4,164 |  | partners: comparison-table (partners > child 3) › mobile.mobile_only[3] |
| Qualifies at: $25,000 trailing 12-month spend |  | partners: comparison-table (partners > child 3) › mobile.mobile_only[5] |
| Wood Deck Kit 12 x 12: $4,017 |  | partners: comparison-table (partners > child 3) › mobile.mobile_only[7] |
| Qualifies at: $75,000 trailing 12-month spend |  | partners: comparison-table (partners > child 3) › mobile.mobile_only[9] |
| Wood Deck Kit 12 x 12: $3,919 |  | partners: comparison-table (partners > child 3) › mobile.mobile_only[11] |
| Referral commissions clear once the kit is delivered and 30 days have passed, then go out by PayPal on the weekly run. $25 minimum. | stat | partners: multicolumn (partners > child 4) › blocks[2].settings.text |
| 0% Interest · 24 Months | stat | how-to-build: icon-strip (how_to_build_deck_UgzKMb > child 2) › settings.eyebrow_7 |
| Quotes 2–3× higher than expected, often $15,000–$30,000+ | stat | how-to-build: multicolumn (how_to_build_deck_UgzKMb > child 3) › blocks[0].settings.text |
| Most customers save $8,000–$15,000 compared to the lowest contractor quote they received. |  | how-to-build: stat-band (how_to_build_deck_UgzKMb > child 7) › blocks[0].settings.text |
| Apr 2026 | date | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[23].settings.label_4 |
| Partner financing through Affirm means you don't have to wait to build the backyard you deserve. Choose 0% interest over 24 months with no down payment required. | stat | how-to-build: image-with-text (how_to_build_deck_UgzKMb > child 13) › settings.text |
| 0% interest for up to 24 months | stat | how-to-build: image-with-text (how_to_build_deck_UgzKMb > child 13) › blocks[0].settings.text |
| $0 down payment options available |  | how-to-build: image-with-text (how_to_build_deck_UgzKMb > child 13) › blocks[1].settings.text |
| $15,000–$30,000+ | stat | why-customers: comparison-table (why_customers_choose_adiy > child 5) › blocks[0].settings.cell |
| Most customers save $8,000–$15,000 against the lowest quote they were given. |  | why-customers: stat-band (why_customers_choose_adiy > child 8) › blocks[0].settings.text |
| "I called three contractors. The lowest quote was $16,500. My A-DIY deck cost a fraction of that, and I put it together myself over a Saturday. It looks like a professional built it — because the system practically build… |  | why-customers: reviews-wall (why_customers_choose_adiy > child 9) › blocks[4].settings.text |
| Financing is available through Affirm, Klarna and Shop Pay, with $0 down and 0% interest options over terms of up to 24 months. Financing is subject to credit approval; terms and conditions apply. | stat | type-floating: multicolumn (buying) › blocks[1].settings.text<br>type-backyard: multicolumn (buying) › blocks[1].settings.text<br>type-diy: multicolumn (buying) › blocks[1].settings.text<br>type-mobile: multicolumn (buying) › blocks[1].settings.text<br>type-patio: multicolumn (buying) › blocks[1].settings.text<br>type-platform: multicolumn (buying) › blocks[1].settings.text<br>… +1 more |
| $250 Order Deposit Terms & Conditions |  | policy-deposit-terms: main-page (main) › settings.heading |
| By placing this order, you acknowledge that the $250 Deposit is non-refundable if you voluntarily cancel, abandon, or fail to complete your order, subject to the exceptions stated in these Terms — including shipping dela… |  | policy-deposit-terms: main-page (main) › settings.text_2 |
| Important: These Terms apply to A-DIY orders placed using the $250 Order Deposit program. By placing an order and paying the $250 Order Deposit, you agree to these Terms. The Deposit is non-refundable if you cancel, exce… |  | policy-deposit-terms: main-page (main) › blocks[0].settings.text |
| These A-DIY Deck Order Terms & Conditions ("Terms") apply to orders placed with Laccoo Outdoors LLC d/b/a A-DIY ("A-DIY," "we," "us," or "our"), 53 Knightsbridge Rd, Suite 204, Piscataway, NJ 08854. You ("Customer," "you… |  | policy-deposit-terms: main-page (main) › blocks[1].settings.text |
| By paying the $250 Order Deposit (the "Deposit"), you are placing an order for the A-DIY deck configuration identified on your Order Confirmation. |  | policy-deposit-terms: main-page (main) › blocks[3].settings.text |
| Deposit means the $250 Order Deposit described in Section 2. |  | policy-deposit-terms: main-page (main) › blocks[19].settings.list_item |
| Remaining Balance means your Locked Order Price minus the $250 Deposit, plus any applicable taxes, governmental charges, special delivery charges, and any products or changes added after your original Order Confirmation. |  | policy-deposit-terms: main-page (main) › blocks[19].settings.list_item_3 |
| 2. The $250 Order Deposit |  | policy-deposit-terms: main-page (main) › blocks[20].settings.title |
| A $250 Deposit is required when the order is placed. |  | policy-deposit-terms: main-page (main) › blocks[21].settings.text |
| Cancel your order and receive a full refund of everything you have paid toward it, including the $250 Deposit, within the time required by applicable law. |  | policy-deposit-terms: main-page (main) › blocks[89].settings.list_item_2 |
| If you cancel before your order is released for fulfillment, A-DIY will refund everything you paid above the $250 Deposit, using your original payment method, within 10 business days of your cancellation request. |  | policy-deposit-terms: main-page (main) › blocks[145].settings.list_item |
| If you cancel after your order is released for fulfillment but before it ships, A-DIY will refund everything you paid above the $250 Deposit, less any non-recoverable costs A-DIY has already incurred on custom or cut-to-… |  | policy-deposit-terms: main-page (main) › blocks[145].settings.list_item_2 |
| Before paying the $250 Order Deposit, you must confirm each of the following: |  | policy-deposit-terms: main-page (main) › blocks[200].settings.text |
| I am placing an A-DIY deck order and understand that my $250 Deposit will be applied toward my final purchase price. |  | policy-deposit-terms: main-page (main) › blocks[201].settings.list_item |
| I understand that the $250 Deposit is non-refundable if I voluntarily cancel, abandon, or fail to complete my order, except where these Terms or applicable law require otherwise. |  | policy-deposit-terms: main-page (main) › blocks[202].settings.list_item |
| YOUR $250 ORDER DEPOSIT WILL BE CREDITED TOWARD YOUR A-DIY DECK PURCHASE. |  | policy-deposit-terms: main-page (main) › blocks[212].settings.title |
| Winter Sale is Live - $500 OFF + Free Shipping |  | header-group: announcement-bar (Header (announcement row)) › settings.eyebrow<br>header-group: header (Header (nav + mega menu)) › mobile.desktop_only[0] |
| $500 OFF with code WINTER + Free Shipping |  | header-group: cart-drawer (cart drawer (CartOne, inside Header)) › settings.text<br>header-group: state MCart1 |
| $13,300.00 |  | header-group: state CartTwo |
| Cart drawer, under $4,000 |  | header-group: states[3].title |
| $500 OFF with code WINTER |  | header-group: state CartSmall |

### date (28 distinct)

| text | also | where (page: section › setting) |
|---|---|---|
| Get it delivered by December 24–28 |  | product-wood: main-product (main) › blocks[77].settings.title<br>product-composite: main-product (main) › blocks[42].settings.title<br>product-split-wood: state PSplitFull<br>header-group: cart-drawer (cart drawer (CartOne, inside Header)) › settings.text_2<br>header-group: state MCart1 |
| 2026 |  | product-reserve-wood: main-product (main) › blocks[76].settings.label_7<br>product-reserve-composite: main-product (main) › blocks[42].settings.label_7 |
| 2027 |  | product-reserve-wood: main-product (main) › blocks[76].settings.label_9<br>product-reserve-composite: main-product (main) › blocks[42].settings.label_9 |
| Get it delivered by March 25–31, 2027 |  | product-split-wood: main-product (main) › blocks[74].settings.title<br>product-split-composite: main-product (main) › blocks[39].settings.title<br>product-split-composite: main-product (main) › mobile.desktop_only[2] |
| Get it delivered by⏎March 25–31, 2027 |  | product-split-composite: main-product (main) › mobile.mobile_only[6] |
| May 14, 2026 |  | search: main-search (main) › blocks[4].settings.label_2 |
| How to Decorate a New Deck: Outdoor Deck Decorating Ideas of 2026 - A-DIY |  | search: main-search (main) › blocks[5].settings.image_alt |
| April 30, 2026 |  | search: main-search (main) › blocks[5].settings.label_2 |
| In the 2025 Cost vs Value report, a wood deck addition recouped 94.9% of its cost at resale nationally. | stat | deck-vs-patio: multicolumn (reasons) › blocks[5].settings.text |
| Sources: NAHB Study of Life Expectancy of Home Components; InterNACHI Standard Estimated Life Expectancy Chart; JLC 2025 Cost vs. Value report (national averages). Lifespans vary with climate, installation and upkeep. |  | deck-vs-patio: before-after (long_view) › settings.text_4 |
| Oct 2025 |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[8].settings.label_8<br>how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[9].settings.label_9 |
| Mar 2026 |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[15].settings.label_3 |
| Aug 2025 |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[16].settings.label_8 |
| Sep 2025 |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[17].settings.label_8 |
| Effective Date: September 17, 2026 |  | policy-deposit-terms: main-page (main) › settings.text |
| The Locked Order Price shown on your Order Confirmation is locked for the configuration shown on that Order Confirmation through August 31, 2027. |  | policy-deposit-terms: main-page (main) › blocks[28].settings.text |
| Orders may be placed under this program between [DATE] and [April 30, 2027]. A-DIY may close, suspend, or modify the program for new orders at any time; doing so does not affect orders already placed. |  | policy-deposit-terms: main-page (main) › blocks[39].settings.text |
| You should notify A-DIY of your desired fulfillment timeframe as early as reasonably possible. Your order must be released for fulfillment no later than August 31, 2027, unless A-DIY approves an extension in writing. |  | policy-deposit-terms: main-page (main) › blocks[68].settings.text |
| 11. August 31, 2027 Deadline and Extensions |  | policy-deposit-terms: main-page (main) › blocks[98].settings.title |
| Your Locked Order Price is valid through August 31, 2027. |  | policy-deposit-terms: main-page (main) › blocks[99].settings.text |
| If you expect that you will need fulfillment after August 31, 2027, you must contact A-DIY to request an extension at least 30 days before that date — that is, no later than August 1, 2027. | stat | policy-deposit-terms: main-page (main) › blocks[100].settings.text |
| If you do not release your order for fulfillment by August 31, 2027 and do not have an approved written extension: |  | policy-deposit-terms: main-page (main) › blocks[102].settings.text |
| I understand that my price is locked only for the configuration shown on my Order Confirmation through August 31, 2027, and that changes or additional products, accessories, or add-ons may be priced at the price in effec… |  | policy-deposit-terms: main-page (main) › blocks[203].settings.list_item |
| AUGUST 31, 2027 |  | policy-deposit-terms: main-page (main) › blocks[208].settings.label |
| Need additional time? Contact A-DIY by August 1, 2027 — at least 30 days before expiration — to request an extension. | stat | policy-deposit-terms: main-page (main) › blocks[209].settings.text |
| Effective Date: July 8, 2026 |  | policy-privacy: main-page (main) › blocks[0].settings.label |
| Effective Date: Jul 8, 2026 |  | policy-terms: main-page (main) › blocks[0].settings.label |
| A-DIY is a registered trademark of Laccoo Outdoors, LLC. ©2026, Laccoo Outdoors, LLC All rights reserved. |  | footer-group: footer (Footer (import)) › settings.text_2 |

### stat (148 distinct)

| text | also | where (page: section › setting) |
|---|---|---|
| 5 Years Structural warranty |  | home: icon-strip (feature_icons_bar_g8dW8t) › blocks[3].settings.image_alt<br>home: icon-strip (feature_icons_bar_g8dW8t) › blocks[3].settings.label<br>home: icon-strip (feature_icons_bar_g8dW8t) › mobile.mobile_only[7]<br>home: icon-strip (feature_icons_bar_g8dW8t) › mobile.mobile_only[8] |
| 25 Years Composite warranty |  | home: icon-strip (feature_icons_bar_g8dW8t) › blocks[3].settings.label_2<br>home: icon-strip (feature_icons_bar_g8dW8t) › mobile.mobile_only[9] |
| 5-Year Structural Warranty |  | home: product-cards (comparison_cards_i9fVnQ) › blocks[4].settings.label<br>product-wood: main-product (main) › blocks[3].settings.label<br>product-composite: main-product (main) › blocks[3].settings.label<br>product-reserve-wood: main-product (main) › blocks[3].settings.label<br>product-reserve-composite: main-product (main) › blocks[3].settings.label<br>product-split-wood: main-product (main) › blocks[3].settings.label<br>… +5 more |
| 25-Year Warranty |  | home: product-cards (comparison_cards_i9fVnQ) › blocks[6].settings.label<br>deck-kits: product-cards (deck_comparison_rfM8Xr) › blocks[8].settings.title<br>state: product-cards (which_deck) › blocks[8].settings.title<br>city: product-cards (which_deck) › blocks[8].settings.title<br>thank-you: product-cards (comparison_cards_i9fVnQ) › blocks[6].settings.label<br>faq: product-cards (comparison_cards_i9fVnQ) › blocks[6].settings.label<br>… +2 more |
| 5 stars |  | home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[0].settings.label<br>by-material: reviews-wall (reviews) › blocks[0].settings.label<br>material-wood: reviews-wall (reviews) › blocks[0].settings.label<br>material-composite: reviews-wall (reviews) › blocks[0].settings.label<br>size-wood-12x12: reviews-wall (reviews) › blocks[0].settings.label<br>size-composite-12x12: reviews-wall (reviews) › blocks[0].settings.label<br>… +11 more |
| 91% |  | home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[0].settings.label_2<br>by-material: reviews-wall (reviews) › blocks[0].settings.label_2<br>material-wood: reviews-wall (reviews) › blocks[0].settings.label_2<br>material-composite: reviews-wall (reviews) › blocks[0].settings.label_2<br>size-wood-12x12: reviews-wall (reviews) › blocks[0].settings.label_2<br>size-composite-12x12: reviews-wall (reviews) › blocks[0].settings.label_2<br>… +11 more |
| 4 stars |  | home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[1].settings.label<br>by-material: reviews-wall (reviews) › blocks[1].settings.label<br>material-wood: reviews-wall (reviews) › blocks[1].settings.label<br>material-composite: reviews-wall (reviews) › blocks[1].settings.label<br>size-wood-12x12: reviews-wall (reviews) › blocks[1].settings.label<br>size-composite-12x12: reviews-wall (reviews) › blocks[1].settings.label<br>… +11 more |
| 9% |  | home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[1].settings.label_2<br>by-material: reviews-wall (reviews) › blocks[1].settings.label_2<br>material-wood: reviews-wall (reviews) › blocks[1].settings.label_2<br>material-composite: reviews-wall (reviews) › blocks[1].settings.label_2<br>size-wood-12x12: reviews-wall (reviews) › blocks[1].settings.label_2<br>size-composite-12x12: reviews-wall (reviews) › blocks[1].settings.label_2<br>… +11 more |
| 3 stars |  | home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[2].settings.label<br>by-material: reviews-wall (reviews) › blocks[2].settings.label<br>material-wood: reviews-wall (reviews) › blocks[2].settings.label<br>material-composite: reviews-wall (reviews) › blocks[2].settings.label<br>size-wood-12x12: reviews-wall (reviews) › blocks[2].settings.label<br>size-composite-12x12: reviews-wall (reviews) › blocks[2].settings.label<br>… +11 more |
| 0% |  | home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[2].settings.label_2<br>home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[3].settings.label_2<br>home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[4].settings.label_2<br>by-material: reviews-wall (reviews) › blocks[2].settings.label_2<br>by-material: reviews-wall (reviews) › blocks[3].settings.label_2<br>by-material: reviews-wall (reviews) › blocks[4].settings.label_2<br>… +47 more |
| 2 stars |  | home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[3].settings.label<br>by-material: reviews-wall (reviews) › blocks[3].settings.label<br>material-wood: reviews-wall (reviews) › blocks[3].settings.label<br>material-composite: reviews-wall (reviews) › blocks[3].settings.label<br>size-wood-12x12: reviews-wall (reviews) › blocks[3].settings.label<br>size-composite-12x12: reviews-wall (reviews) › blocks[3].settings.label<br>… +11 more |
| 1 stars |  | home: reviews-wall (verified_reviews_wall_new_A44Cdr) › blocks[4].settings.label<br>by-material: reviews-wall (reviews) › blocks[4].settings.label<br>material-wood: reviews-wall (reviews) › blocks[4].settings.label<br>material-composite: reviews-wall (reviews) › blocks[4].settings.label<br>size-wood-12x12: reviews-wall (reviews) › blocks[4].settings.label<br>size-composite-12x12: reviews-wall (reviews) › blocks[4].settings.label<br>… +11 more |
| 15,000+ lbs |  | deck-kits: icon-strip (feature_icons_bar_2_QPfVGQ) › blocks[0].settings.label_2<br>deck-kits: icon-strip (feature_icons_bar_2_QPfVGQ) › mobile.mobile_only[2]<br>state: icon-strip (which_deck_icons) › blocks[0].settings.label_2<br>state: icon-strip (which_deck_icons) › mobile.mobile_only[2]<br>city: icon-strip (which_deck_icons) › blocks[0].settings.label_2<br>city: icon-strip (which_deck_icons) › mobile.mobile_only[2] |
| 5-year structural |  | deck-kits: icon-strip (feature_icons_bar_2_QPfVGQ) › blocks[4].settings.image_alt<br>deck-kits: icon-strip (feature_icons_bar_2_QPfVGQ) › blocks[4].settings.label<br>deck-kits: icon-strip (feature_icons_bar_2_QPfVGQ) › mobile.mobile_only[12]<br>deck-kits: icon-strip (feature_icons_bar_2_QPfVGQ) › mobile.mobile_only[13]<br>state: icon-strip (which_deck_icons) › blocks[4].settings.image_alt<br>state: icon-strip (which_deck_icons) › blocks[4].settings.label<br>… +6 more |
| 5-year structural warranty |  | by-material: comparison-table (main > section 1) › blocks[6].settings.label_2<br>material-wood: kit-inclusions (kit) › blocks[5].settings.definition_5<br>size-wood-12x12: kit-inclusions (kit) › blocks[5].settings.definition_5<br>why-customers: stat-band (why_customers_choose_adiy > child 8) › blocks[6].settings.label<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › settings.label_10<br>type-floating: icon-strip (proof) › blocks[0].settings.label_3<br>… +13 more |
| 25-year warranty on the composite boards; 5-year structural warranty |  | by-material: comparison-table (main > section 1) › blocks[6].settings.text<br>material-composite: kit-inclusions (kit) › blocks[6].settings.definition_5<br>size-composite-12x12: kit-inclusions (kit) › blocks[6].settings.definition_5 |
| You want a 25-year warranty on the boards |  | by-material: multicolumn (main > section 2) › blocks[6].settings.text |
| Covered for 5 years |  | material-wood: steps (timeline) › blocks[3].settings.title<br>size-wood-12x12: steps (timeline) › blocks[3].settings.title |
| Every wood kit carries a 5-year structural warranty, with A-DIY specialists a call or chat away. |  | material-wood: steps (timeline) › blocks[3].settings.text<br>size-wood-12x12: steps (timeline) › blocks[3].settings.text |
| Covered for 25 years |  | material-composite: steps (timeline) › blocks[3].settings.title<br>size-composite-12x12: steps (timeline) › blocks[3].settings.title |
| Composite boards carry a 25-year warranty and the structure 5 years, with A-DIY specialists a call or chat away. |  | material-composite: steps (timeline) › blocks[3].settings.text<br>size-composite-12x12: steps (timeline) › blocks[3].settings.text |
| 144 sq ft |  | size-wood-12x12: stat-band (numbers) › settings.eyebrow<br>size-wood-12x12: kit-inclusions (kit) › blocks[4].settings.definition_2<br>size-composite-12x12: stat-band (numbers) › settings.eyebrow<br>size-composite-12x12: kit-inclusions (kit) › blocks[5].settings.definition_2 |
| 15,000 lbs |  | size-wood-12x12: stat-band (numbers) › blocks[1].settings.label<br>size-composite-12x12: stat-band (numbers) › blocks[1].settings.label<br>city: location-climate (climate) › blocks[3].settings.label |
| 5 years |  | size-wood-12x12: stat-band (numbers) › blocks[2].settings.label<br>how-to-build: hero-split (how_to_build_deck_UgzKMb > child 1) › settings.label_3<br>how-to-build: stat-band (how_to_build_deck_UgzKMb > child 7) › blocks[4].settings.label<br>why-customers: hero-split (why_customers_choose_adiy > child 1) › blocks[3].settings.label_2 |
| Engineered for 15,000 lbs |  | size-wood-12x12: kit-inclusions (kit) › blocks[5].settings.definition_3<br>size-composite-12x12: kit-inclusions (kit) › blocks[6].settings.definition_3 |
| 8–16 hours with a drill; varies with experience and site |  | size-wood-12x12: kit-inclusions (kit) › blocks[5].settings.definition_4<br>size-composite-12x12: kit-inclusions (kit) › blocks[6].settings.definition_4 |
| 25 years |  | size-composite-12x12: stat-band (numbers) › blocks[2].settings.label |
| Engineered to hold 15,000 lbs |  | product-wood: main-product (main) › blocks[1].settings.label<br>product-composite: main-product (main) › blocks[1].settings.label<br>product-reserve-wood: main-product (main) › blocks[1].settings.label<br>product-reserve-composite: main-product (main) › blocks[1].settings.label<br>product-split-wood: main-product (main) › blocks[1].settings.label<br>product-split-composite: main-product (main) › blocks[1].settings.label |
| 4.8 / 5 stars |  | product-wood: main-product (main) › blocks[51].settings.button_label<br>product-composite: main-product (main) › blocks[23].settings.button_label<br>product-reserve-wood: main-product (main) › blocks[56].settings.button_label<br>product-reserve-wood: main-product (main) › mobile.desktop_only[6]<br>product-reserve-composite: main-product (main) › blocks[28].settings.button_label<br>product-reserve-composite: main-product (main) › mobile.desktop_only[6]<br>… +2 more |
| 5 Years Structural warranty⏎25 Years Composite warranty⏎View Warranty Details → |  | product-wood: main-product (main) › blocks[101].settings.text<br>product-composite: main-product (main) › blocks[66].settings.text<br>product-reserve-wood: main-product (main) › blocks[109].settings.text<br>product-reserve-composite: main-product (main) › blocks[74].settings.text<br>product-split-wood: main-product (main) › blocks[97].settings.text<br>product-split-composite: main-product (main) › blocks[61].settings.text |
| One simple price, 30–50% less |  | product-wood: comparison-table (comparison_table_FdTdct) › blocks[0].settings.label_2<br>product-composite: comparison-table (comparison_table_FdTdct) › blocks[0].settings.label_2<br>product-reserve-wood: comparison-table (comparison_table_FdTdct) › blocks[0].settings.label_2<br>product-reserve-composite: comparison-table (comparison_table_FdTdct) › blocks[0].settings.label_2<br>product-split-wood: comparison-table (comparison_table_FdTdct) › blocks[0].settings.label_2<br>product-split-composite: comparison-table (comparison_table_FdTdct) › blocks[0].settings.label_2 |
| Premium Composite Deck Boards – Fade, stain, and moisture-resistant with a 25-year warranty. |  | product-composite: main-product (main) › blocks[49].settings.text<br>product-reserve-composite: main-product (main) › blocks[57].settings.text<br>product-split-composite: main-product (main) › blocks[44].settings.text |
| 10-Year Warranty |  | product-reserve-wood: main-product (main) › blocks[110].settings.label_3<br>product-reserve-wood: main-product (main) › mobile.desktop_only[10]<br>product-reserve-composite: main-product (main) › blocks[75].settings.label_3<br>product-reserve-composite: main-product (main) › mobile.desktop_only[10]<br>product-split-wood: main-product (main) › blocks[98].settings.label_2<br>product-split-wood: main-product (main) › mobile.desktop_only[1]<br>… +2 more |
| I'm going to be totally honest. The end result makes me so happy. My deck is beautiful and sturdy but the installation was frustrating.A shout out and big appreciation to Jay. Once she escalated my problems to upper mana… |  | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[1]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[1] |
| I bought a 12x12 pressure treated deck. Great company communication throughout. All materials come packaged in a crate. The material is packaged in order of use as you take from the top, allowing us to time our build ove… |  | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[4]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.mobile_only[4] |
| I'm going to be totally honest. The end result makes me so happy. My deck is beautiful and sturdy but the installation was frustrating.A shout out and big appreciation to Jay. Once she escalated my problems to upper mana… |  | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[1]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[1] |
| I bought a 12x12 pressure treated deck. Great company communication throughout. All materials come packaged in a crate. The material is packaged in order of use as you take from the top, allowing us to time our build ove… |  | product-reserve-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[4]<br>product-split-composite: reviews-wall (verified_reviews_wall_new_A44Cdr) › mobile.desktop_only[4] |
| 4.8 / 5 |  | directory: stat-band (facts) › blocks[1].settings.label<br>how-to-build: hero-split (how_to_build_deck_UgzKMb > child 1) › blocks[4].settings.label_2 |
| 10–14 days |  | directory: stat-band (facts) › blocks[2].settings.label<br>why-customers: hero-split (why_customers_choose_adiy > child 1) › settings.label_3 |
| 30-50% less |  | state: comparison-table (comparison) › blocks[0].settings.cell_2<br>why-a-diy: comparison-table (old_comparison_table_XkFyyw) › blocks[0].settings.cell_2 |
| Composite surface boards come with a 25 years manufacturer warranty. |  | state: image-with-text (engineering) › blocks[1].settings.text_2 |
| Heavy, wet snow can sit on a deck for weeks. Applicable A-DIY configurations are engineered to hold up to 15,000 lbs when properly assembled and supported. Push snow off with a plastic shovel instead of piling it against… |  | city: location-climate (climate) › settings.text_3 |
| *Freestanding decks 200 sq ft or smaller, no more than 30 in. above grade and not serving a required exit door are generally exempt under the NYS Residential Code. Zoning setbacks and lot-coverage rules can still apply. |  | city: location-permits (permits) › settings.text_6 |
| Working day 1, 22% |  | tracking: states[3].title |
| Working day 2, 45% |  | tracking: states[4].title |
| Working day 3 and later, 62% |  | tracking: states[5].title |
| Packing, 71% |  | tracking: states[6].title |
| Packing, 100% |  | tracking: states[7].title |
| Our decks cost 30 to 50% less than what local contractors would charge. |  | why-a-diy: image-with-text (multirow_KDHCBy) › blocks[0].settings.text_2 |
| 5-Year Structural |  | consultation: comparison-table (old_comparison_table_mLp7K4) › blocks[3].settings.cell_2 |
| You save 30–50% compared with hiring a contractor, and you keep full creative control over the design. |  | faq: faq-tabs (tabbed_faq_accordion_wXDX99) › blocks[0].settings.text |
| 5-Year structural warranty |  | about: product-cards (material_selection_BdHRbe) › blocks[3].settings.label |
| 25-Year performance warranty |  | about: product-cards (material_selection_BdHRbe) › blocks[7].settings.label |
| Pay in 4 every 2 weeks, or 3–24 monthly payments |  | financing: comparison-table (compare) › blocks[8].settings.cell |
| 0% · no fees |  | financing: comparison-table (compare) › blocks[15].settings.cell |
| “It took them about 2 hours to put together. If they would have built it from scratch it would have taken a full day.” |  | partners: hero-split (partners > child 0) › settings.quote |
| 8% of the order for influencers and affiliates |  | partners: multicolumn (partners > child 1) › blocks[0].settings.text_2 |
| 15% off on approval, up to 20% as you grow |  | partners: multicolumn (partners > child 1) › blocks[1].settings.text_2 |
| A minimum 15% margin on every order, even during our sales |  | partners: multicolumn (partners > child 1) › blocks[1].settings.text_3 |
| Commission clears 30 days after the kit is delivered, then goes out by PayPal on the weekly run. |  | partners: steps (partners > child 2) › blocks[0].settings.text_3 |
| Tiers update automatically from your last 12 months of A-DIY orders. No minimum order. |  | partners: comparison-table (partners > child 3) › settings.text |
| 18% off |  | partners: comparison-table (partners > child 3) › settings.cell<br>partners: comparison-table (partners > child 3) › mobile.desktop_only[4] |
| Every Trade order keeps a minimum 15% margin, even during our sales. a-diy.com follows the same published minimum advertised price you do, so we never undercut your quote. |  | partners: comparison-table (partners > child 3) › settings.text_2 |
| 15% off |  | partners: comparison-table (partners > child 3) › blocks[0].settings.cell<br>partners: comparison-table (partners > child 3) › mobile.desktop_only[0] |
| 20% off |  | partners: comparison-table (partners > child 3) › blocks[1].settings.cell<br>partners: comparison-table (partners > child 3) › mobile.desktop_only[8] |
| Discount off retail: 15% off |  | partners: comparison-table (partners > child 3) › mobile.mobile_only[0] |
| Discount off retail: 18% off |  | partners: comparison-table (partners > child 3) › mobile.mobile_only[4] |
| Discount off retail: 20% off |  | partners: comparison-table (partners > child 3) › mobile.mobile_only[8] |
| A minimum 15% margin |  | partners: multicolumn (partners > child 4) › settings.subheading_2 |
| A-DIY covers the kit: 5 years structural, 25 years on composite boards. You bill your client for labour and warranty your own installation. We never collect labour money. |  | partners: multicolumn (partners > child 4) › blocks[1].settings.text |
| Wear stays on the surface: wash composite, reseal wood every 2–3 years. No lifting stones or rebuilding a base. |  | deck-vs-patio: multicolumn (reasons) › blocks[3].settings.text |
| 10 Years Later: Deck vs. Patio |  | deck-vs-patio: before-after (long_view) › settings.heading |
| Build the deck you’ll still love in ten years. A-DIY composite kits come with a 25-year board warranty. |  | deck-vs-patio: before-after (long_view) › settings.text_3 |
| Capped boards resist fading and stains, backed by a 25-year board warranty. |  | deck-vs-patio: before-after (long_view) › blocks[4].settings.text |
| A clean and reseal every 2–3 years keeps the color and sheds water. |  | deck-vs-patio: before-after (long_view) › blocks[5].settings.text |
| Engineered for 15,000+ lbs with galvanized, corrosion-resistant hardware. |  | rv-decks: multicolumn (best) › settings.text_3 |
| Most kits go together in 8–16 hours. |  | rv-decks: multicolumn (best) › blocks[2].settings.text |
| 4.8 out of 5 on Trustpilot |  | how-to-build: announcement-bar (how_to_build_deck_UgzKMb > child 0) › settings.eyebrow |
| Ships Across All USA · 30-Day Returns · 5-Year Structural Warranty |  | how-to-build: announcement-bar (how_to_build_deck_UgzKMb > child 0) › settings.text<br>why-customers: announcement-bar (why_customers_choose_adiy > child 0) › settings.text |
| Rated Excellent on Trustpilot • 5,000+ Decks Built |  | how-to-build: hero-split (how_to_build_deck_UgzKMb > child 1) › settings.eyebrow<br>why-customers: hero-split (why_customers_choose_adiy > child 1) › settings.eyebrow |
| 30–50% less |  | how-to-build: hero-split (how_to_build_deck_UgzKMb > child 1) › blocks[0].settings.label_2<br>why-customers: hero-split (why_customers_choose_adiy > child 1) › blocks[0].settings.label_2 |
| 1 day |  | how-to-build: hero-split (how_to_build_deck_UgzKMb > child 1) › blocks[1].settings.label_2<br>how-to-build: stat-band (how_to_build_deck_UgzKMb > child 7) › blocks[1].settings.label |
| 5,000+ Decks Built |  | how-to-build: icon-strip (how_to_build_deck_UgzKMb > child 2) › settings.eyebrow_4 |
| Labor accounts for 50–60% of a typical contractor invoice. You're paying for their schedule, their markup, and their timeline — not yours. |  | how-to-build: multicolumn (how_to_build_deck_UgzKMb > child 3) › settings.text |
| Save 30–50% versus hiring a contractor |  | how-to-build: multicolumn (how_to_build_deck_UgzKMb > child 3) › blocks[6].settings.text |
| Supports over 15,000 lbs — hot tubs and pergolas included |  | how-to-build: image-with-text (how_to_build_deck_UgzKMb > child 6) › blocks[3].settings.text |
| 5-year structural warranty · 25-year on composite boards |  | how-to-build: image-with-text (how_to_build_deck_UgzKMb > child 6) › blocks[4].settings.text |
| 30–50% |  | how-to-build: stat-band (how_to_build_deck_UgzKMb > child 7) › blocks[0].settings.label<br>why-customers: stat-band (why_customers_choose_adiy > child 2) › blocks[1].settings.label |
| 15,000+ |  | how-to-build: stat-band (how_to_build_deck_UgzKMb > child 7) › blocks[3].settings.label |
| Backed by a full 5-year structural warranty and a dedicated support team. Replacement parts ship fast if anything's missing. |  | how-to-build: stat-band (how_to_build_deck_UgzKMb > child 7) › blocks[4].settings.text |
| 1 star |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › settings.label_4<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › settings.label_2 |
| 5 star |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[4].settings.label<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › blocks[0].settings.label |
| 84% |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[4].settings.label_2<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › blocks[0].settings.label_2 |
| 4 star |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[5].settings.label<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › blocks[1].settings.label |
| 7% |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[5].settings.label_2<br>how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[6].settings.label_2<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › blocks[1].settings.label_2<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › blocks[2].settings.label_2 |
| 3 star |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[6].settings.label<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › blocks[2].settings.label |
| 2 star |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[7].settings.label<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › blocks[3].settings.label |
| 2% |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[7].settings.label_2<br>why-customers: reviews-wall (why_customers_choose_adiy > child 9) › blocks[3].settings.label_2 |
| "I'm no carpenter. My 93-year-old grandmother stays with me and now she can walk comfortably out the back door and enjoy being outside. My friend and I put it up in a day and a half. Everything was in the neatly organize… |  | how-to-build: reviews-wall (how_to_build_deck_UgzKMb > child 10) › blocks[9].settings.text |
| "I absolutely love my deck. The A-DIY team gave me great advice on what size would work best. The kit arrived in about 10 days. One part looked a little damaged so I reached out — they sent a replacement right away." |  | how-to-build: multicolumn (how_to_build_deck_UgzKMb > child 12) › blocks[0].settings.text |
| Get Your Deck Now. Pay Over 24 Months. |  | how-to-build: image-with-text (how_to_build_deck_UgzKMb > child 13) › settings.heading |
| Ships in 2–3 days · Everything included · Pay over 24 months |  | how-to-build: multicolumn (how_to_build_deck_UgzKMb > child 14) › blocks[1].settings.text_3 |
| Rated Excellent on Trustpilot · 5,000+ Homeowners · Ships Across All USA · Expert Support Included |  | how-to-build: cta-banner (how_to_build_deck_UgzKMb > child 16) › settings.text_2 |
| Rated 4.8 out of 5 on Trustpilot |  | why-customers: announcement-bar (why_customers_choose_adiy > child 0) › settings.eyebrow |
| 5,000+ |  | why-customers: stat-band (why_customers_choose_adiy > child 2) › blocks[0].settings.label |
| Most homeowners see estimates 2–3× what they budgeted. Labor accounts for 50–60% of a typical invoice — often more than the entire kit. |  | why-customers: multicolumn (why_customers_choose_adiy > child 3) › blocks[0].settings.text_3 |
| Labor accounts for 50–60% of a typical contractor invoice. With a kit, you are paying for materials and engineering — not for someone else's schedule. |  | why-customers: comparison-table (why_customers_choose_adiy > child 5) › settings.text_3 |
| Engineered for 15,000+ lbs |  | why-customers: comparison-table (why_customers_choose_adiy > child 5) › settings.cell_3<br>why-customers: stat-band (why_customers_choose_adiy > child 8) › blocks[4].settings.label<br>type-floating: icon-strip (proof) › blocks[0].settings.label_2<br>type-floating: icon-strip (proof) › blocks[1].settings.label_2<br>type-backyard: icon-strip (proof) › blocks[0].settings.label_2<br>type-backyard: icon-strip (proof) › blocks[1].settings.label_2<br>… +10 more |
| 30–50% less than a contractor |  | why-customers: comparison-table (why_customers_choose_adiy > child 5) › blocks[0].settings.cell_3<br>why-customers: stat-band (why_customers_choose_adiy > child 8) › blocks[0].settings.label |
| 2–8 weeks with delays |  | why-customers: comparison-table (why_customers_choose_adiy > child 5) › blocks[1].settings.cell |
| 8 to 16 hours |  | why-customers: comparison-table (why_customers_choose_adiy > child 5) › blocks[1].settings.cell_3 |
| Follow the 3D visual instructions. Boards connect in sequence, and a standard build takes 8 to 16 hours. |  | why-customers: steps (why_customers_choose_adiy > child 7) › blocks[3].settings.text |
| Assembles in 8 to 16 hours |  | why-customers: stat-band (why_customers_choose_adiy > child 8) › blocks[1].settings.label<br>type-floating: icon-strip (proof) › blocks[0].settings.label<br>type-floating: icon-strip (proof) › blocks[1].settings.label<br>type-backyard: icon-strip (proof) › blocks[0].settings.label<br>type-backyard: icon-strip (proof) › blocks[1].settings.label<br>type-diy: icon-strip (proof) › blocks[0].settings.label<br>… +9 more |
| Composite kits carry 25 years, covering the structure as well as staining and fading. |  | why-customers: stat-band (why_customers_choose_adiy > child 8) › blocks[6].settings.text |
| "I've been in construction for 20 years, and I'm genuinely impressed by the engineering. The modular design is smart. The tolerances are tight. My colleagues keep asking who built it — and I enjoy telling them I did." |  | why-customers: reviews-wall (why_customers_choose_adiy > child 9) › settings.text_2 |
| 5,000+ decks built |  | why-customers: reviews-wall (why_customers_choose_adiy > child 9) › settings.label_7 |
| Pay over 24 months with Affirm |  | why-customers: reviews-wall (why_customers_choose_adiy > child 9) › settings.label_11 |
| Ships in 10 to 14 business days · Everything included · Pay over 24 months |  | why-customers: multicolumn (why_customers_choose_adiy > child 10) › blocks[1].settings.text_3 |
| Rated Excellent on Trustpilot · 5,000+ homeowners · Ships across all USA · Expert support included |  | why-customers: cta-banner (why_customers_choose_adiy > child 12) › settings.text_2 |
| The deck is engineered for 15,000+ lbs and ships ready to assemble at 15 to 17 inches off the ground. |  | type-floating: multicolumn (kit) › blocks[0].settings.text_2<br>type-backyard: multicolumn (kit) › blocks[0].settings.text_2<br>type-diy: multicolumn (kit) › blocks[0].settings.text_2<br>type-mobile: multicolumn (kit) › blocks[0].settings.text_2<br>type-patio: multicolumn (kit) › blocks[0].settings.text_2<br>type-platform: multicolumn (kit) › blocks[0].settings.text_2<br>… +1 more |
| A-DIY sits between the two. The structural design is already done and the components arrive prepared for assembly, so a standard build takes 8 to 16 hours and costs 30 to 50% less than hiring a contractor. |  | type-floating: multicolumn (ways) › blocks[1].settings.text<br>type-backyard: multicolumn (ways) › blocks[1].settings.text<br>type-diy: multicolumn (ways) › blocks[1].settings.text<br>type-mobile: multicolumn (ways) › blocks[1].settings.text<br>type-patio: multicolumn (ways) › blocks[1].settings.text<br>type-platform: multicolumn (ways) › blocks[1].settings.text<br>… +1 more |
| Wood kits carry a 5-year structural warranty. Composite kits carry a 25-year warranty that covers the structure as well as staining and fading on the boards. |  | type-floating: multicolumn (buying) › blocks[0].settings.text<br>type-backyard: multicolumn (buying) › blocks[0].settings.text<br>type-diy: multicolumn (buying) › blocks[0].settings.text<br>type-mobile: multicolumn (buying) › blocks[0].settings.text<br>type-patio: multicolumn (buying) › blocks[0].settings.text<br>type-platform: multicolumn (buying) › blocks[0].settings.text<br>… +1 more |
| A-DIY is a pre-engineered backyard deck kit. The structural design, the cut list and the hardware are worked out before the pallet leaves the warehouse, so what arrives is a deck to assemble rather than a pile of lumber … |  | type-backyard: rich-text (intro) › settings.text_2 |
| That is the difference between a kit and a materials list. There is no cutting, no measuring and no span calculation on site — a standard build takes 8 to 16 hours with a standard power drill, and the system is engineere… |  | type-diy: rich-text (intro) › settings.text_2 |
| A-DIY kits are freestanding by design. They arrive with the lumber cut to length, galvanized hardware, Tuff Block foundations and instructions, and assemble in 8 to 16 hours with a standard power drill. |  | type-mobile: rich-text (intro) › settings.text_2 |
| The deck is freestanding and rests on Tuff Block foundations, so nothing attaches to the house. Boards arrive cut to length, the hardware is galvanized and corrosion-resistant, and a standard build takes 8 to 16 hours wi… |  | type-patio: rich-text (intro) › settings.text_2 |
| A-DIY platform kits ship ready to assemble at 15 to 17 inches off the ground on Tuff Block foundations. The boards are cut to length, the hardware is galvanized, and the structure is engineered for 15,000+ lbs. |  | type-platform: rich-text (intro) › settings.text_2 |
| In practice that removes the two things that make deck building hard: the structural maths and the cutting. 6 x 6 beams, 2 x 8 joists at 13 to 14 inches on centre to meet standard deck codes, 5.5-inch pre-sealed boards, … |  | type-prefab: rich-text (intro) › settings.text_2 |
| Highly durable, resistant to rot, mold, and insects. Often comes with long life & warranties (25+ years). |  | composite-vs-wood: main-page (main) › blocks[1].settings.cell_2 |
| A-DIY provides a 5-Year Limited Structural Warranty on eligible structural components supplied as part of A-DIY pressure-treated wood deck kits. |  | policy-warranty: main-page (main) › blocks[6].settings.text<br>policy-warranty: main-page (main) › mobile.desktop_only[2] |
| 5-Year Limited Structural Warranty |  | policy-warranty: main-page (main) › blocks[8].settings.text |
| A-DIY provides a 5-Year Limited Structural Warranty on eligible structural components supplied as part of A-DIY pressure-treated wood deck kits. |  | policy-warranty: main-page (main) › mobile.mobile_only[2] |
| This program is available to customers ordering delivery to an address in the continental United States (the 48 contiguous states and the District of Columbia). Delivery to Alaska, Hawaii, U.S. territories, P.O. boxes, f… |  | policy-deposit-terms: main-page (main) › blocks[38].settings.text |
| If such an event occurs, A-DIY will notify you and the affected timeframes will be extended for as long as the event reasonably continues. If the event continues for more than 60 days, either you or A-DIY may cancel the … |  | policy-deposit-terms: main-page (main) › blocks[171].settings.text |
| Approved returns are subject to a 20% restocking fee and a 10% non-refundable order handling deduction. |  | policy-refund: main-page (main) › blocks[9].settings.text |
| The return request must be submitted within 30 days of delivery. |  | policy-refund: main-page (main) › blocks[18].settings.text |
| To request a return, email support@a-diy.com within 30 days of delivery. |  | policy-refund: main-page (main) › blocks[27].settings.text |
| 20% restocking fee |  | policy-refund: main-page (main) › blocks[41].settings.label |
| 10% non-refundable order handling deduction |  | policy-refund: main-page (main) › blocks[42].settings.text<br>policy-refund: main-page (main) › blocks[67].settings.text |
| Cancellations Within 24 Hours of Purchase |  | policy-refund: main-page (main) › blocks[59].settings.title |
| Eligible full-price orders may be canceled within 24 hours of purchase. |  | policy-refund: main-page (main) › blocks[60].settings.text |
| A 10% non-refundable order handling deduction will apply. |  | policy-refund: main-page (main) › blocks[61].settings.text |
| Cancellations After 24 Hours but Before Shipping |  | policy-refund: main-page (main) › blocks[64].settings.title |
| If an eligible full-price order is canceled after 24 hours but before it has shipped, the following deductions will apply: |  | policy-refund: main-page (main) › blocks[65].settings.text |
| 10% restocking fee |  | policy-refund: main-page (main) › blocks[66].settings.label |
| If your deck kit arrives damaged or has a manufacturing defect, please contact us within 14 days of delivery. |  | policy-refund: main-page (main) › blocks[87].settings.text |
| A-DIY does not knowingly sell or share personal information of consumers under 16 years of age. |  | policy-privacy: main-page (main) › blocks[48].settings.text |
| You must be at least 18 years old, or the age of majority in your jurisdiction, to place an order or otherwise enter into a binding transaction with A-DIY. By placing an order, you represent that you have legal authority… |  | policy-terms: main-page (main) › blocks[4].settings.text |

