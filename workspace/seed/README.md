# A-DIY metaobject seed data (extracted from the wireframe)

Generated 2026-12-15 from `/home/user/wireframe/*.dc.html` (raw boards; the analysis reports were used only to locate content) and `/home/user/wireframe/live/products1.json` (live store). Data prep only: the theme repo was not touched.

## Rules applied

- **Verbatim.** All text is copied from the raw HTML or from the board scripts (JS data arrays/objects). Nothing was fixed, rewritten or invented. Typos, odd spacing, leading/trailing spaces, curly vs straight quotes and `\n` line breaks are kept exactly. A field the wireframe does not have is `null`.
- **Source tracking.** Every item has `source_boards` (all boards it appears on, desktop `X`, phone `MX`, scroll-crops `X_2`…). File names are wireframe board names, e.g. `Main.dc.html`.
- **Deduplication.** Identical items on several boards are stored once. Items are matched on whitespace-normalised text (and media `src` for media items). When boards differ in any detail, the most common version is the main record and the others are listed under `variants: [{fields: {…only the differing fields…}, boards: […]}]`; `canonical_boards` then lists the boards that match the main record exactly.
- **Images and videos are references only.** Only `src` (wireframe `/_blob/<hash>` path) and `alt` are recorded, for matching during re-upload. Do not depend on these paths or file names; the client re-uploads the media.
- **HTML fields.** `*_html` fields taken from the DOM have build-only attributes removed (`class`, `style`, `loading`, `data-*`) and attribute-less `<span>` wrappers unwrapped; text and links are unchanged. HTML that comes from board scripts (FAQ answers in `FTABS`/`FAQS`) is kept exactly as written, including `style` attributes. Links still point at wireframe board files (e.g. `Article09.dc.html`) and must be remapped to store URLs on import.
- **Extra boards.** Boards on the canvas "Extra" page (`ReviewsWall`, `FaqTabs`, `Videos`, `Gallery`, `SizeAll`, `StateAll`, `CityAll`, `OldProduct`) are included as sources where they hold the same data; they are planning aids, not live pages.

## Files and counts

| File | Items | Content |
|---|---|---|
| `reviews.json` | 112 reviews (103 wall cards + 9 landing cards; + 7 line-ups) | Review-wall cards; group `landing` = HowTo / WhyCustomers cards |
| `faqs.json` | 265 Q&As in 29 groups | FAQs grouped by page/topic |
| `states.json` | 50 states | 48 StateAll states + Alaska and Hawaii (Directory only) |
| `cities.json` | 100 cities | CityAll cities |
| `deck_sizes.json` | 24 sizes (+ 4 spec-row groups) | 15 pressure-treated + 9 composite, merged with live variants |
| `videos.json` | 24 videos (+ 4 carousel line-ups) | 16 carousel videos, 4 inline videos, 4 video embeds without a source |
| `gallery.json` | 41 images in 3 groups | Real-life gallery (29), product-page image grid (5), RV gallery (7) |
| `articles.json` | 17 articles | Blog articles with Blog-listing data |

## Field reference

### reviews.json
`reviews[]`: `id`; `type` (`text`, `text+photo`, `image` = screenshot card, `video`); `name`; `source` (`Trustpilot`/`Google` = the logo `alt`; `null` when there is no logo or the logo is an inline SVG); `source_logo` (`{src, alt}` or `{inline_svg: true, note}`; Paula Y. shows an inline SVG of the Facebook "f" glyph and has no source text); `rating_stars` (count of ★ in `rating_text`); `rating_text`; `title`; `body` (plain text; several `<p>` are joined with a blank line); `body_html`; `media[]` (`{kind: image, src, alt}` or `{kind: video, src, poster, poster_img_src, alt}`); `source_boards`; `variants`.
`walls[]`: each distinct line-up of cards (`card_count`, `boards`, `review_ids_in_order`). The 103-card wall (Reviews, ByMaterial, Material*, Size*) and the 99-card wall (Main, product pages, Consultation, WhyADIY, RV…) use the same cards in different orders; DeckVsPatio shows 24. Variants: MReserveComp/MSplitComp keep original line breaks in 8 review bodies (other boards have spaces); ReviewsWall (Extra) has no alt text, star string or logo alt, so only text/media differences are listed for it.
Group `landing` (`review-landing-01`..`09`, walls `landing-how-to-build` and `landing-why-customers`): the landing pages' review cards. Originally verbatim from HowTo / WhyCustomers (placeholder names, `verify: true`); since 2026-12-15 replaced by real reviews from the live reviews page (https://a-diy.com/pages/reviews), name/headline/text verbatim, `verify: false`, with `source_url` and `source_wall_id` (the matching wall entry). Extra fields: `group`, `verify`, `verified_label` (as drawn, e.g. "✓ Verified" / "Verified buyer"), `date_text` (`null`: the live page shows no dates), `landing_page`, `note`. The theme renders them as `review` blocks of sections/landing-reviews (not as Review metaobjects), so they never reach the 103-card walls or structured data.

### faqs.json
`groups[]`: `group_id` (`site-faq-tabs`, `page-<Board>`, `article-<Board>`); `topic`; `heading` (section H2 as written; for the tabbed FAQ see `headings_by_board`, `null` on FAQ.dc.html); `tabs` (tabbed FAQ only); `source_boards`; `count`; `note`; `items[]`.
`items[]`: `id`; `question`; `answer_html`; `answer_text`; `tab` (tabbed FAQ); `subgroup_title`/`subgroup_badge`/`subgroup_anchor` (Directory only); `source_boards`; `variants`. Sources: `FTABS` script array (tabbed FAQ), `FAQS` script object (Material/Size pages), `<details>` accordions (State, City, DeckVsPatio, RV, Financing, Partners, Directory), button lists (WhyCustomers, HowTo — questions only, `answer_* = null`), and h3/p runs inside blog article bodies. State/City groups: `page-State` = New York, `page-StateB` = California, `page-City` = Buffalo, `page-CityB` = Albany.

### states.json
`stateall_template_strings`: StateAll heading/URL templates. `states[]`: `name`, `abbreviation`, `region`, `handle` (StateAll); `stateall` {`intro`, `cities_intro`, `permit_lead`, `building_office`, `city_guides` (StateAll order)} — `null` for AK/HI; `directory_tile` {`region_label`, `region_count_text`, `abbr`, `name`, `sub`, `pill`, `href`, `delivery_available` (false when the tile has class `k-dd-tile--off`, which shows "Kit delivery not available"), `tile_classes`, `source_boards`}; `popular_chip` (Directory "Popular:" chip text/href, else `null`); `full_page` (NY and CA only, else `null`): `canonical_board`, `boards`, `h1`, `testimonial` (blockquote text/html and cite), `cities_grid` (card label, href, image), `faq_group_id` (→ faqs.json), `sections` (ordered verbatim blocks per `data-sec` section, excluding the shared video carousel, consultant banner and FAQ: `{tag, text, href?, links?}` and `{tag: img, src, alt}`), `text_differences_on_other_boards`.

### cities.json
`cities[]`: `name`, `state_abbreviation`, `state_name`, `handle`; `cityall` {`hero_intro`, `permit_rule_of_thumb`, `delivery`, `image` (only the 6 cities CityAll maps to a photo; other cities fall back to generic placeholders in CityAll, not recorded)}; `stateall_city_guide_position` (position in the StateAll list); `directory_teaser_position` (1 or 2 when named in the Directory tile teaser); `state_page_card` (NY and CA state pages only: position, label, href, image); `full_page` (Buffalo and Albany only; same structure as for states).

### deck_sizes.json
`live_products`: live product ids, handles, titles and option values. `sizes[]`: `id` (`wood-12x12`…), `material` (`wood` = pressure-treated, `composite`), `width_ft`, `length_ft`;
- `wireframe_card`: BySize/MaterialPage/MaterialComp card (`title`, `material_label`, `badges`, `specs` (sq ft, build time), `price_now_text`, `price_was_text`, `code_text`, `swatches`, `image`, `href`, `source_boards`).
- `wireframe_sizeall`: SizeAll script data (`width`, `length`, `price`, `image`).
- `wireframe_product_variant_card`: product-page size picker (`label`, `thumbnail`, `gallery_image` = product-gallery slide the board script `IMG` map shows for this size).
- `wireframe_size_page` (12×12 wood and 12×12 composite only): `h1`, `sections` (verbatim blocks), `spec_rows` (dt/dd table), `faq_group_id`.
- `live`: **authoritative** product id/handle/title and `variants[]` (`variant_id`, `title`, `option1`, `option2` colour, `sku`, `price`, `compare_at_price`, `available`, `featured_image`). Composite sizes have two live variants (Amazon Gray, Forest Wood).
- `wireframe_promo`: the with-code price the cards show (not a live price). `price_checks[]`: each wireframe regular price compared with the live price (`matches_live`). `mismatch_flags[]`: wireframe/live mismatches (none for regular prices, sizes or colours).
`spec_row_groups[]`: shared spec tables — Material page dt/dd tables (wood, composite) and the product-page "Product Specs" / "What's Included" rows (`{image, label, value}`; identical on all six product boards, see `also_identical_on`).

### videos.json
`videos[]`: `id`; `kind` (`carousel`, `inline` = `<video>` in a section, `embed_placeholder` = poster + play button with no video source in the wireframe, so `video_src = null`); `section` (`data-sec`); `video_src`; `poster`; `poster_img`; `caption_title`/`caption_text` (carousel captions exist only on MReserveComp/MSplitComp, see `field_sources`; embeds: caption on the poster or section heading/text); `title` (play-button aria-label); `context_heading_before`/`context_heading_after`/`context_text_after` (inline videos); `autoplay_attr`; `source_boards`; `variants`. `carousels[]`: each distinct carousel (`heading`, `description`, `boards`, `video_ids_in_order`). Review-card videos are in reviews.json.

### gallery.json
`groups[]`: `group_id`, `heading`, `subheading`, `source_boards`, `count`, `sets` (ordered line-ups per board group), `items[]` (`id`, `position`, `src`, `alt`, `loaded_by` (`initial` or LOAD MORE from the `GMORE` script array, which has no alt), `source_boards`). Consultation boards show a different 6th image than the other boards (item `real-life-gallery-06` vs `-29`).

### articles.json
`articles[]`: `id`, `canonical_board`, `source_boards`, `title` (H1 as written, incl. spaces), `date_text`, `excerpt` (the Blog listing excerpt as shown, truncated with "..." by the listing; no full excerpt exists), `blog_listing` (`image`, `title_as_shown`, `href`, `date_text`, `excerpt_as_shown`, `blog_page`, `position_on_page`, `boards`), `hero_image`, `body_html` (everything between Share and "Back to blog"), `body_text_blocks` (same body as ordered verbatim text blocks), `faq_group_id` (→ faqs.json, which repeats the article FAQ as Q&As), `differences_on_other_boards`.

## FLAGS

Automatic text scan of every extracted text field (not `src`/`href`/board names, not live-store data). One flag = one item × one category; the matched words are quoted. These are for owner review; nothing was changed.

- **pre-cut**: `pre-cut`, `precut`, `pre cut` (any case).
- **Forest Wood**: any mention of the colour (it exists as a live variant colour).
- **Footing wording other than "Tuff Blocks"**: footing(s), foundation block(s), deck block(s), pier(s), pedestal, concrete block(s), post base(s), "Tuff Block" in the singular (e.g. "Tuff Block footings", "Tuff Block foundation blocks") and "TuffBlocks".
- **Prices not matching live**: with-code/sale prices on deck-size cards and size pages (all equal live price − $500), plus dollar amounts ≥ $1,000 in a sentence that mentions a kit, A-DIY, "regular price" or "add to cart" and that do not equal any live variant price. All wireframe regular prices match the live store.

**Total flags: 243** (footing wording other than "Tuff Blocks": 177; pre-cut: 18; Forest Wood: 21; price not matching a live variant price: 27).

### pre-cut (18)

| File | Item | Matched | Example |
|---|---|---|---|
| reviews.json | `review-007` | "pre-cut" | I loved the pre-cut and pre-measured pieces to this deck. I feel it's very good… |
| reviews.json | `review-014` | "pre-cut" | … by the thoughtful design. Everything arrived pre-measured, pre-cut, pre-drilled, and complete with all the necessary hardware,… |
| reviews.json | `review-054` | "Precut" | Precut and color coded pieces were extremely easy to work with. Go… |
| reviews.json | `review-076` | "pre-cut" | …I could do myself is that everything and the box beams were pre-cut and partially assembled. The step by step instructions left… |
| reviews.json | `review-083` | "Precut" | Precut lumber is amazing and makes for fast assembly. |
| faqs.json | `article-Article07-04` | "pre-cut" | …Pre-engineered deck kits remove that challenge by providing pre-cut, pre-engineered components that fit together without any me… |
| faqs.json | `article-Article10-03` | "pre-cut" | …ires some carpentry skill and comfort with power tools. But pre-cut, precision-fit deck kits are designed specifically for home… |
| faqs.json | `article-Article11-05` | "pre-cut" | A-DIY kits are described as arriving pre-cut with the needed screws and hardware, deck blocks, and an as… |
| articles.json | `article04` | "pre-cut" | …k kits remove most of these variables as everything arrives pre-cut and spec'd for the material you choose. |
| articles.json | `article05` | "pre-cut" | …rth a look. A-DIY's pre-engineered modular deck kits arrive pre-cut and ready to assemble with just a power drill. Up to 50% ch… |
| articles.json | `article06` | "pre-cut" | Moderate (or very low with a pre-cut kit). |
| articles.json | `article07` | "pre-cut" | … work of measuring and cutting boards as everything arrives pre-cut and ready to assemble. |
| articles.json | `article09` | "Pre-cut", "pre-cut" | …e equation. The panels come already assembled. Everything's pre-cut. You're basically putting together large puzzle pieces, exc… |
| articles.json | `article10` | "pre-cut" | …ating deck, for example, built by a homeowner with a kit or pre-cut materials, can cost $1,500 to $4,000 in materials, versus $… |
| articles.json | `article11` | "pre-cut" | However, if you want to keep it drill-first, a pre-cut kit removes most cutting and measuring. A-DIY is one exampl… |
| articles.json | `article13` | "pre-cut" | …, joists, deck boards, hardware, and foundation blocks, are pre-cut, pre-drilled, and designed to fit together in a specific, d… |
| articles.json | `article14` | "pre-cut" | No cutting or measuring is requires as everything is pre-cut and precision-engineered at the factory. |
| articles.json | `article17` | "pre-cut" | …o create a stylish outdoor space—no contractor needed. With pre-cut materials and clear instructions, you can build a custom de… |

### Forest Wood (21)

| File | Item | Matched | Example |
|---|---|---|---|
| faqs.json | `page-City-15` | "Forest Wood" | … kits come in 9 sizes from 12x12 to 16x28 in Amazon Gray or Forest Wood. Custom sizes are available on request. |
| faqs.json | `page-CityB-10` | "Forest Wood" | … kits come in 9 sizes from 12x12 to 16x28 in Amazon Gray or Forest Wood. Custom sizes are available on request. |
| faqs.json | `page-MaterialComp-01` | "Forest Wood" | …ut. Each size has its own price, the same in Amazon Gray or Forest Wood; every kit covers the composite deck boards, the engineered… |
| faqs.json | `page-MaterialComp-03` | "Forest Wood" | Amazon Gray and Forest Wood. Both are fade and stain resistant, finished with a picture… |
| faqs.json | `page-MaterialComp-04` | "Forest Wood" | …e deck kit includes composite deck boards in Amazon Gray or Forest Wood; Grade 1 Southern Yellow Pine 2×8 joists and 6×6 beams, kil… |
| faqs.json | `page-MaterialComp-07` | "Forest Wood" | …-DIY, composite deck kits start at $5,700 in Amazon Gray or Forest Wood, with a 25-year warranty on the composite boards. Pressure-… |
| faqs.json | `page-MaterialPage-07` | "Forest Wood" | …anty. Composite deck kits start at $5,700 in Amazon Gray or Forest Wood, with a 25-year warranty on the composite boards. Both use … |
| faqs.json | `page-SizeComp-11` | "Forest Wood" | …A-DIY, the 12×12 composite deck is $5,700 in Amazon Gray or Forest Wood, with a 25-year warranty on the composite boards. The 12×12… |
| faqs.json | `page-SizeComp-14` | "Forest Wood" | …e deck kit includes composite deck boards in Amazon Gray or Forest Wood; Grade 1 Southern Yellow Pine 2×8 joists and 6×6 beams, kil… |
| faqs.json | `page-SizePage-11` | "Forest Wood" | …ranty. The 12×12 composite deck is $5,700 in Amazon Gray or Forest Wood, with a 25-year warranty on the composite boards. Compare t… |
| deck_sizes.json | `wood-12x12` | "Forest Wood" | $5,700 · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the struct… |
| deck_sizes.json | `composite-12x12` | "Forest Wood" | Forest Wood |
| deck_sizes.json | `composite-12x16` | "Forest Wood" | Forest Wood |
| deck_sizes.json | `composite-12x20` | "Forest Wood" | Forest Wood |
| deck_sizes.json | `composite-12x24` | "Forest Wood" | Forest Wood |
| deck_sizes.json | `composite-12x28` | "Forest Wood" | Forest Wood |
| deck_sizes.json | `composite-16x16` | "Forest Wood" | Forest Wood |
| deck_sizes.json | `composite-16x20` | "Forest Wood" | Forest Wood |
| deck_sizes.json | `composite-16x24` | "Forest Wood" | Forest Wood |
| deck_sizes.json | `composite-16x28` | "Forest Wood" | Forest Wood |
| deck_sizes.json | `spec:material-page-composite/Composite deck kit specifications` | "Forest Wood" | Composite deck boards, Amazon Gray or Forest Wood, fade and stain resistant, with a picture-frame border |

### price not matching a live variant price (27)

| File | Item | Matched | Example |
|---|---|---|---|
| faqs.json | `article-Article08-01` | "$12,000", "$15,000", "$5,500" | Traditional contractor installations cost $12,000-$15,000 including labor, while modular kits eliminate labor costs entirely. |
| articles.json | `article08` | "$12,000", "$15,000", "$5,000", "$5,500" | Complete Kit: $5,500 |
| articles.json | `article09` | "$12,000", "$4,200", "$6,000" | After helping over 50,000 homeowners build beautiful outdoor spaces, our team at A-DIY has identified five proven strategies that can save you anywhere from … |
| articles.json | `article10` | "$1,500", "$15,000", "$4,000", "$8,000" | A pressure-treated floating deck, for example, built by a homeowner with a kit or pre-cut materials, can cost $1,500 to $4,000 in materials, versus $8,000 to… |
| articles.json | `article12` | "$1,000" | Complete kit: $1,000-1,400 |
| articles.json | `article13` | "$5,000" | One A-DIY customer put it plainly: "I saved over $5,000 in contractor fees, and I built the entire deck in just a few hours." |
| articles.json | `article14` | "$10,000", "$7,000", "$8,000" | That means a $10,000 DIY deck kit could add $7,000-$8,000 to your home's value, a potential 70-80% return. |
| articles.json | `article15` | "$10,000", "$5,000", "$8,000" | Cost: $5,000-$10,000 (with A-DIY kit) |
| deck_sizes.json | `wood-12x12` | "$4,399", "$4,399.00" | $4,399 (was $4,899) with code WINTER; live price 4899.00 |
| deck_sizes.json | `wood-12x18` | "$5,469" | $5,469 (was $5,969) with code WINTER; live price 5969.00 |
| deck_sizes.json | `wood-12x20` | "$6,100" | $6,100 (was $6,600) with code WINTER; live price 6600.00 |
| deck_sizes.json | `wood-12x24` | "$6,799" | $6,799 (was $7,299) with code WINTER; live price 7299.00 |
| deck_sizes.json | `wood-12x28` | "$7,799" | $7,799 (was $8,299) with code WINTER; live price 8299.00 |
| deck_sizes.json | `wood-16x16` | "$5,799" | $5,799 (was $6,299) with code WINTER; live price 6299.00 |
| deck_sizes.json | `wood-16x20` | "$7,100" | $7,100 (was $7,600) with code WINTER; live price 7600.00 |
| deck_sizes.json | `wood-16x24` | "$8,499" | $8,499 (was $8,999) with code WINTER; live price 8999.00 |
| deck_sizes.json | `wood-16x28` | "$9,699" | $9,699 (was $10,199) with code WINTER; live price 10199.00 |
| deck_sizes.json | `composite-12x12` | "$5,200", "$5,200.00" | $5,200 (was $5,700) with code WINTER; live price 5700.00 |
| deck_sizes.json | `composite-12x16` | "$6,100" | $6,100 (was $6,600) with code WINTER; live price 6600.00 |
| deck_sizes.json | `composite-12x20` | "$8,100" | $8,100 (was $8,600) with code WINTER; live price 8600.00 |
| deck_sizes.json | `composite-12x24` | "$9,100" | $9,100 (was $9,600) with code WINTER; live price 9600.00 |
| deck_sizes.json | `composite-12x28` | "$9,799" | $9,799 (was $10,299) with code WINTER; live price 10299.00 |
| deck_sizes.json | `composite-16x16` | "$7,699" | $7,699 (was $8,199) with code WINTER; live price 8199.00 |
| deck_sizes.json | `composite-16x20` | "$9,699" | $9,699 (was $10,199) with code WINTER; live price 10199.00 |
| deck_sizes.json | `composite-16x24` | "$10,799" | $10,799 (was $11,299) with code WINTER; live price 11299.00 |
| deck_sizes.json | `composite-16x28` | "$12,299" | $12,299 (was $12,799) with code WINTER; live price 12799.00 |
| deck_sizes.json | `wood-8x20` | "$4,299" | $4,299 (was $4,799) with code WINTER; live price 4799.00 |

### footing wording other than "Tuff Blocks" (177)

| File | Item | Matched | Example |
|---|---|---|---|
| reviews.json | `review-005` | "footings" | The deck itself seems to be good quality and once I got the footings in place went together pretty easily. Yes, all and all I wo… |
| reviews.json | `review-076` | "footing" | …e or knowledge beforehand was leveling the locations of the footing pads |
| faqs.json | `site-faq-tabs-04` | "Tuff Block", "foundation blocks" | …ressure-treated wood; galvanized screws and metal brackets; Tuff Block foundation blocks; and access to the 3D instructional app t… |
| faqs.json | `site-faq-tabs-06` | "footings" | …s with bracing raise it, and digging a few inches where the footings sit lowers it. |
| faqs.json | `site-faq-tabs-09` | "pedestal" | Our adjustable pedestal feet accommodate slopes up to 15°. For steeper grades, cont… |
| faqs.json | `page-City-02` | "footings" |  The cost depends on size, material, height, footings, permits and local labor. A-DIY deck kits range from $3,699… |
| faqs.json | `page-City-03` | "footings" | …s $7,600 in wood or $10,199 in composite. Framing, decking, footings and hardware are included. |
| faqs.json | `page-City-07` | "Footings", "Tuff Block", "footings" | How deep do deck footings need to be in Buffalo?  |
| faqs.json | `page-City-08` | "Tuff Block", "deck blocks", "footings", "piers" | … deck that isn’t attached to the house and rests on surface footings or deck blocks instead of deep piers. A-DIY kits are built … |
| faqs.json | `page-City-13` | "Tuff Block", "footings" | …and posts are removed first and the new kit sits on its own Tuff Block footings. Second-story decks are better handled by a local … |
| faqs.json | `page-CityB-02` | "footings" |  The price depends on size, material, height, footings, permits and local labor. A-DIY deck kits range from $3,699… |
| faqs.json | `page-CityB-03` | "footings" | …s $7,600 in wood or $10,199 in composite. Framing, decking, footings and hardware are included. |
| faqs.json | `page-CityB-06` | "Footings", "Tuff Block", "footings" | How deep do deck footings need to be in Albany, and will a floating deck work?  |
| faqs.json | `page-DeckVsPatio-01` | "footings" | …atform of wood or composite boards on a frame, supported by footings. A patio is a paved surface, such as concrete, pavers or st… |
| faqs.json | `page-DeckVsPatio-02` | "footings" | … raised platform of wood or composite boards on a frame and footings. A patio is a hard surface, such as pavers, concrete or sto… |
| faqs.json | `page-DeckVsPatio-06` | "footings" |  A deck is an open platform on footings, usually off the back of the house. A porch is a covered sp… |
| faqs.json | `page-DeckVsPatio-07` | "footings" |  A deck. Its footings set the height, so the floor stays level while the ground s… |
| faqs.json | `page-DeckVsPatio-08` | "footings" | …ed base and is permanent once poured. A wood deck stands on footings, handles slopes and damp soil, and feels softer underfoot. … |
| faqs.json | `page-DeckVsPatio-09` | "footings" | …cted fill to hold the surface up. A deck holds itself up on footings and a frame, and an A-DIY kit goes together with a drill, w… |
| faqs.json | `page-DeckVsPatio-14` | "Tuff Block", "footings" | …s and joists), deck boards, galvanized screws and hardware, Tuff Block footings, a custom drill bit and a step-by-step assembly gu… |
| faqs.json | `page-Directory-08` | "Tuff Block", "footings" | …Y deck comes in the kit, including all the hardware and the Tuff Block footings, so there's no concrete to mix or pour. |
| faqs.json | `page-Directory-09` | "Tuff Block", "footing", "footings" |  Every A-DIY kit includes Tuff Block footings, so your deck sits on footing blocks rather than p… |
| faqs.json | `page-Directory-16` | "footing" | …ve. A-DIY engineering diagrams show your deck's framing and footing layout, which you can take to your building department. |
| faqs.json | `page-Directory-17` | "footings" | … With an A-DIY kit, the engineered components, hardware and footings are delivered to your door, and you supply the labor yourse… |
| faqs.json | `page-MaterialComp-01` | "Tuff Block", "foundation blocks" | … deck boards, the engineered pressure-treated frame lumber, Tuff Block foundation blocks, galvanized hardware, drill bit and assem… |
| faqs.json | `page-MaterialComp-04` | "Tuff Block", "foundation blocks" | … 6×6 beams, kiln-dried and pressure-treated and cut to fit; Tuff Block foundation blocks; galvanized screws and metal brackets; th… |
| faqs.json | `page-MaterialComp-05` | "Tuff Block", "foundation blocks" | …2×8 joists set 13–14 in. on center, carried by 6×6 beams on Tuff Block foundation blocks. It is the same frame used under the A-DI… |
| faqs.json | `page-MaterialComp-10` | "Tuff Block", "footings", "foundation blocks" | Every kit includes Tuff Block foundation blocks. They sit on prepared, level ground and c… |
| faqs.json | `page-MaterialPage-01` | "Tuff Block", "foundation blocks" | … has its own price; every kit covers the engineered lumber, Tuff Block foundation blocks, galvanized hardware, drill bit and assem… |
| faqs.json | `page-MaterialPage-04` | "Tuff Block", "foundation blocks" | … beams, all kiln-dried and pressure-treated and cut to fit; Tuff Block foundation blocks; galvanized screws and metal brackets; th… |
| faqs.json | `page-MaterialPage-10` | "Tuff Block", "footings", "foundation blocks" | Every kit includes Tuff Block foundation blocks. They sit on prepared, level ground and c… |
| faqs.json | `page-RV-01` | "Tuff Block", "footings" | … site. An A-DIY RV deck kit includes the engineered lumber, Tuff Block footings, galvanized hardware, a custom drill bit and step-… |
| faqs.json | `page-RV-02` | "footings" | …st deck for an RV trailer is a freestanding deck on its own footings, sized to the door side of your rig. Portable fold-out plat… |
| faqs.json | `page-RV-03` | "footings" |  No. An A-DIY deck is freestanding. It stands on its own footings beside your RV and is never fastened to it, so your RV stay… |
| faqs.json | `page-RV-05` | "Tuff Block", "footings" | …und's rules, choose a size, level the pad, set the included Tuff Block footings, assemble the frame and screw down the boards. A p… |
| faqs.json | `page-RV-08` | "footings" | …s with bracing raise it, and digging a few inches where the footings sit lowers it. Steps can bridge the gap between your RV doo… |
| faqs.json | `page-RV-09` | "footings" | … in the fold-up sense. An A-DIY deck is screwed together on footings rather than set in concrete, and it is built to last for ye… |
| faqs.json | `page-RV-11` | "Tuff Block", "footings" |  Yes, with a little site prep. Your deck sits on Tuff Block footings on a prepared, level pad, so you level the ground … |
| faqs.json | `page-RV-15` | "footings" | …start at $5,700 for a 12x12. Every kit includes the lumber, footings and hardware. Financing and a $250 A-DIY Reserve deposit ar… |
| faqs.json | `page-SizeComp-01` | "Tuff Block", "foundation blocks" | … deck boards, the engineered pressure-treated frame lumber, Tuff Block foundation blocks, galvanized hardware, drill bit and assem… |
| faqs.json | `page-SizeComp-08` | "Tuff Block", "footings", "foundation blocks" | The A-DIY 12×12 includes Tuff Block foundation blocks. They sit on prepared, level ground and c… |
| faqs.json | `page-SizeComp-14` | "Tuff Block", "foundation blocks" | … 6×6 beams, kiln-dried and pressure-treated and cut to fit; Tuff Block foundation blocks; galvanized screws and metal brackets; th… |
| faqs.json | `page-SizePage-01` | "Tuff Block", "foundation blocks" | …lated at checkout. That price covers the engineered lumber, Tuff Block foundation blocks, galvanized hardware, drill bit and assem… |
| faqs.json | `page-SizePage-08` | "Tuff Block", "footings", "foundation blocks" | The A-DIY 12×12 includes Tuff Block foundation blocks. They sit on prepared, level ground and c… |
| faqs.json | `page-SizePage-14` | "Tuff Block", "foundation blocks" | … beams, all kiln-dried and pressure-treated and cut to fit; Tuff Block foundation blocks; galvanized screws and metal brackets; th… |
| faqs.json | `page-State-03` | "footings" | …and full labor. A-DIY kits arrive with everything you need, footings included, so there is no cutting, measuring or sourcing of … |
| faqs.json | `page-State-08` | "footings" | How deep do deck footings need to be in New York?  |
| faqs.json | `page-State-10` | "Tuff Block", "footing", "footings" | Which footings come with an A-DIY deck?  |
| faqs.json | `page-StateB-03` | "Tuff Block", "footings" | …time and full crew labor. Every A-DIY kit arrives complete, Tuff Block footings included, so there is no cutting, measuring or sou… |
| faqs.json | `page-StateB-08` | "footings" | How deep do deck footings need to be in California?  |
| faqs.json | `page-StateB-10` | "Tuff Block", "footing", "footings" | Which footings come with an A-DIY deck?  |
| faqs.json | `article-Article10-01` | "footings" | …ber is the least expensive deck option. It requires minimal footings, no ledger board connection to your home, and often no perm… |
| faqs.json | `article-Article11-02` | "footing" | …th longer posts if you need more height, or dig down at the footing points if you need it lower. Any change is easier when the … |
| faqs.json | `article-Article11-05` | "deck blocks" | …ed as arriving pre-cut with the needed screws and hardware, deck blocks, and an assembly guide, designed to be built with a drill. |
| faqs.json | `article-Article13-04` | "foundation blocks" | …lar deck kit is a full structural deck: engineered framing, foundation blocks, and surface boards that create a freestanding, load-bearin… |
| states.json | `CT` | "footings" | …ered for the freeze-thaw winters, humid summers and 42-inch footings that Connecticut decks are built around. |
| states.json | `NY` | "Footing", "Footings", "footing", "footings" | Footings, posts and bracing |
| states.json | `MI` | "footing" | …he factors that move the price, how permits and the 42-inch footing rule work here, what to check before signing with a contrac… |
| states.json | `MN` | "footings" | …ches above grade, is not attached to a structure with frost footings and is not part of an accessible route is exempt, and zonin… |
| states.json | `OH` | "footings" | …route works in Ohio, what drives the price, how permits and footings are handled under the Residential Code of Ohio, what to che… |
| states.json | `CA` | "Footing", "Footings", "footing", "footings" | Footings, posts and bracing |
| states.json | `NM` | "footings" | …se routes, what moves the price up or down, how permits and footings work under the New Mexico Residential Building Code, what t… |
| cities.json | `deck-builders-elizabeth-nj` | "Tuff Block", "footings" | …roughout Union County. Every kit includes framing, decking, Tuff Block footings and hardware, and a drill is the only tool you nee… |
| cities.json | `deck-builders-cherry-hill-nj` | "footings" | …mes across Cherry Hill and Camden County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-haddonfield-nj` | "footings" | …addonfield and the rest of Camden County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-plainfield-nj` | "Tuff Block", "footings" | …k kits curbside to Plainfield homes, with framing, decking, Tuff Block footings and hardware included. A drill is the only tool yo… |
| cities.json | `deck-builders-colts-neck-nj` | "footings" | …es across Colts Neck and Monmouth County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-middletown-nj` | "Tuff Block", "footings" | …omes. Each ready-to-assemble kit includes framing, decking, Tuff Block footings and hardware, so a drill is the only tool you need… |
| cities.json | `deck-builders-south-jersey` | "footings" | …ry Hill and Voorhees to the Jersey Shore. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-bergen-county-nj` | "footings" | …ack and Paramus to Ridgewood and Teaneck. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-verona-nj` | "footings" | … to homes across Verona and Essex County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-bloomfield-nj` | "footings" | …homes across Bloomfield and Essex County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-buffalo-ny` | "Footing", "Footings", "Tuff Block", "footing", "footings" | … to homes across Buffalo and Erie County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-brentwood-ny` | "Tuff Block", "footings" | … the hamlet and across the Town of Islip. Framing, decking, Tuff Block footings and hardware are included, and a drill is the only… |
| cities.json | `deck-builders-new-york-city` | "footings" | …rbside to homes across the five boroughs. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-brooklyn-ny` | "footings" | …lyn. Every ready-to-assemble kit includes framing, decking, footings and hardware, and a drill is the only tool you need. |
| cities.json | `deck-builders-central-islip-ny` | "Tuff Block", "footings" | …eck kits curbside across the hamlet, with framing, decking, Tuff Block footings and hardware in one delivery and a drill as the on… |
| cities.json | `deck-builders-kings-park-ny` | "Tuff Block", "footings" | …oss the hamlet and the Town of Smithtown. Framing, decking, Tuff Block footings and hardware arrive together, and a drill is the o… |
| cities.json | `deck-builders-rochester-ny` | "Tuff Block", "footings" | … Rochester and across Monroe County, with framing, decking, Tuff Block footings and hardware included, so a drill is the only tool… |
| cities.json | `deck-builders-albany-ny` | "Footing", "Footings", "Tuff Block", "footing", "footings" | …out Albany County and the Capital Region. Framing, decking, Tuff Block footings and hardware come in the kit, so a drill is the on… |
| cities.json | `deck-builders-holtsville-ny` | "Tuff Block", "footings" | …p sides of the hamlet. Every kit includes framing, decking, Tuff Block footings and hardware, and assembles with just a drill. |
| cities.json | `deck-builders-binghamton-ny` | "Tuff Block", "footings" | …ross Broome County and the Southern Tier. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-pittsburgh-pa` | "Tuff Block", "footings" | …s across Pittsburgh and Allegheny County. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-west-chester-pa` | "Tuff Block", "footings" | …ster Borough and the townships around it. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-cranberry-township-pa` | "Tuff Block", "footings" | …erry Township and southern Butler County. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-chester-county-pa` | "Tuff Block", "footings" | …ster County, from Phoenixville to Oxford. Framing, decking, Tuff Block footings and hardware are included, and a drill is the only… |
| cities.json | `deck-builders-bucks-county-pa` | "Tuff Block", "footings" | …ucks County, from Bensalem to Quakertown. Framing, decking, Tuff Block footings and hardware are included, so you only need a dril… |
| cities.json | `deck-builders-doylestown-pa` | "Tuff Block", "footings" | …estown Township and across Central Bucks. Framing, decking, Tuff Block footings and hardware come in the kit, and a drill is the o… |
| cities.json | `deck-builders-philadelphia-pa` | "Tuff Block", "footings" | …ins and single homes across Philadelphia. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-lansdale-pa` | "footings" | … across Lansdale and the North Penn area. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-blue-bell-pa` | "footings" | …s across Blue Bell and Whitpain Township. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-horsham-pa` | "footings" | …wnship, from Maple Glen to Prospectville. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-glenview-il` | "Tuff Block", "footings" | …and the North Suburbs. Every kit includes framing, decking, Tuff Block footings and hardware, so a drill is the only tool you need… |
| cities.json | `deck-builders-wilmette-il` | "Tuff Block", "footings" | …ss the village and Chicago’s North Shore. Framing, decking, Tuff Block footings and hardware come in the delivery, so a drill is t… |
| cities.json | `deck-builders-deerfield-il` | "footings" | …mes across Deerfield and the North Shore. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-highland-park-il` | "footings" | …a to Braeside and across the North Shore. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-northbrook-il` | "Tuff Block", "footings" | …ross the North Shore. Each kit ships with framing, decking, Tuff Block footings and hardware, so a drill is the only tool you need… |
| cities.json | `deck-builders-chicago-il` | "Tuff Block", "footings" | …belt to the lakefront. Every kit includes framing, decking, Tuff Block footings and hardware, so a drill is the only tool you need… |
| cities.json | `deck-builders-long-grove-il` | "footings" | … homes across Long Grove and Lake County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-naperville-il` | "Tuff Block", "footings", "pier" | …es in both DuPage and Will counties, with framing, decking, Tuff Block footings and hardware included. A drill is the only tool yo… |
| cities.json | `deck-builders-rockford-il` | "Tuff Block", "footings" | …es Park and the rest of Winnebago County. Framing, decking, Tuff Block footings and hardware come in the kit, so a drill is the on… |
| cities.json | `deck-builders-palatine-il` | "Tuff Block", "footings" | … Palatine and the Northwest Suburbs, with framing, decking, Tuff Block footings and hardware included. A drill is the only tool yo… |
| cities.json | `deck-builders-columbus-oh` | "Tuff Block", "footings" | …omes across Columbus and Franklin County. Framing, decking, Tuff Block footings and hardware arrive in one shipment, so a drill is… |
| cities.json | `deck-builders-westerville-oh` | "Tuff Block", "footings" | …e and the northern Columbus suburbs, with framing, decking, Tuff Block footings and hardware included and a drill as the only tool… |
| cities.json | `deck-builders-dayton-oh` | "Tuff Block", "footings" | … deck kits curbside to Dayton homes, with framing, decking, Tuff Block footings and hardware in every kit, so a drill is the only … |
| cities.json | `deck-builders-toledo-oh` | "Tuff Block", "footings" | …ledo and Lucas County. Every kit includes framing, decking, Tuff Block footings and hardware, and a drill is the only tool you nee… |
| cities.json | `deck-builders-cincinnati-oh` | "Tuff Block", "footings" | …d wood or composite deck kit. A-DIY ships framing, decking, Tuff Block footings and hardware curbside across Hamilton County, and … |
| cities.json | `deck-builders-cleveland-oh` | "Tuff Block", "footings" | …d and Cuyahoga County. Every kit includes framing, decking, Tuff Block footings and hardware, and a drill is the only tool you nee… |
| cities.json | `deck-builders-akron-oh` | "footings" | …side anywhere in Akron and Summit County. Framing, decking, footings and hardware are included, so all you need is a drill. |
| cities.json | `deck-builders-northern-ohio` | "Tuff Block", "footings" | … deck kits curbside across Northern Ohio. Framing, decking, Tuff Block footings and hardware come in every kit, and a drill is the… |
| cities.json | `deck-builders-mason-oh` | "Tuff Block", "footings" | …ss Mason and Warren County, complete with framing, decking, Tuff Block footings and hardware, so all you need is a drill. |
| cities.json | `deck-builders-hudson-oh` | "Tuff Block", "footings" | …across Hudson and northern Summit County. Framing, decking, Tuff Block footings and hardware are all included, and a drill is the … |
| cities.json | `deck-builders-pensacola-fl` | "footings" | …a, Escambia County and Santa Rosa County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-panama-city-fl` | "footings" | … homes across Panama City and Bay County. Framing, decking, footings and hardware come in the kit, so a drill is the only tool y… |
| cities.json | `deck-builders-gainesville-fl` | "footings" | …es across Gainesville and Alachua County. Framing, decking, footings and hardware are all included, so a drill is the only tool … |
| cities.json | `deck-builders-miami-fl` | "footings" | …homes across Miami and Miami-Dade County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-tampa-fl` | "Tuff Block", "footings" | …mes across Tampa and Hillsborough County. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-deerfield-beach-fl` | "footings" | …cross Deerfield Beach and Broward County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-brandon-fl` | "Tuff Block", "footings" | … Brandon and eastern Hillsborough County. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-riverview-fl` | "Tuff Block", "footings" | …verview and southern Hillsborough County. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-jacksonville-fl` | "footings" | …mes across Jacksonville and Duval County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-orlando-fl` | "Tuff Block", "footings" | …o homes across Orlando and Orange County. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-montgomery-county-md` | "footings" | …k kits curbside across Montgomery County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-silver-spring-md` | "footings" | … deck kits curbside across Silver Spring. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-baltimore-md` | "footings" | …single-family lots across Baltimore City. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-bethesda-md` | "footings" | …to Edgemoor, Wildwood and North Bethesda. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-baltimore-county-md` | "footings" | … to Owings Mills, Perry Hall and Dundalk. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-annapolis-md` | "Tuff Block", "footings" | …across Annapolis and Anne Arundel County. Framing, decking, Tuff Block footings and hardware come in the kit, so a drill is the on… |
| cities.json | `deck-builders-rockville-md` | "footings" | …te deck kits curbside to Rockville homes. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-gaithersburg-md` | "footings" | …Gaithersburg and upper Montgomery County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-glen-burnie-md` | "Tuff Block", "footings" | …n Anne Arundel County. Every kit includes framing, decking, Tuff Block footings and hardware, so a drill is the only tool you need… |
| cities.json | `deck-builders-frederick-md` | "Tuff Block", "footings" | …es across Frederick and Frederick County. Framing, decking, Tuff Block footings and hardware all arrive together, so a drill is th… |
| cities.json | `deck-builders-ashburn-va` | "footings" | …e deck kits curbside across Ashburn, with framing, decking, footings and hardware included, so a drill is the only tool you need… |
| cities.json | `deck-builders-northern-virginia` | "footings" | …t to Loudoun and Prince William counties. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-loudoun-county-va` | "footings" | …across Loudoun County. Every kit includes framing, decking, footings and hardware, and a drill is the only tool you need to asse… |
| cities.json | `deck-builders-fairfax-va` | "footings" | …ity of Fairfax and across Fairfax County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-leesburg-va` | "footings" | …osite deck kits curbside across Leesburg. Framing, decking, footings and hardware are included, and a drill is the only tool req… |
| cities.json | `deck-builders-richmond-va` | "Tuff Block", "footings" | …cross Richmond, Henrico and Chesterfield. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-fredericksburg-va` | "Tuff Block", "footings" | …cross Stafford and Spotsylvania counties. Framing, decking, Tuff Block footings and hardware are included, and a drill is the only… |
| cities.json | `deck-builders-alexandria-va` | "footings" | …rom Del Ray and Rosemont to the West End. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-bristow-va` | "Tuff Block", "footings" | …Bristow and across Prince William County. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-chantilly-va` | "footings" | … Greenbriar, Brookfield and South Riding. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-los-angeles-ca` | "footings" | …side anywhere in the City of Los Angeles. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-san-jose-ca` | "Tuff Block", "footings" | …s across San Jose and Santa Clara County. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-winnetka-ca` | "footings" | …side across the West San Fernando Valley. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-san-diego-ca` | "Tuff Block", "footings" | …ck kits curbside across San Diego County. Framing, decking, Tuff Block footings and hardware come in the kit, so a drill is the on… |
| cities.json | `deck-builders-belmont-ca` | "Tuff Block", "footings" | …omes across Belmont and San Mateo County. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-sacramento-ca` | "Tuff Block", "footings" | …s curbside across Sacramento County, with framing, decking, Tuff Block footings and hardware included, so a drill is the only tool… |
| cities.json | `deck-builders-lancaster-ca` | "footings" | …across Lancaster and the Antelope Valley. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-concord-ca` | "Tuff Block", "footings" | …oss Concord and Contra Costa County, with framing, decking, Tuff Block footings and hardware included, so a drill is the only tool… |
| cities.json | `deck-builders-bay-area-ca` | "Tuff Block", "footings" | …rbside across all nine Bay Area counties. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-orange-county-ca` | "footings" | …vered curbside anywhere in Orange County. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-parker-co` | "Tuff Block", "footings" | …ker homes from Stroh Ranch to The Pinery. Framing, decking, Tuff Block footings and hardware are included, and a drill is the only… |
| cities.json | `deck-builders-denver-co` | "footings" | …orhood, from Highland to Washington Park. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-castle-rock-co` | "footings" | …ross Castle Rock and Douglas County, with framing, decking, footings and hardware in every order and a drill as the only tool yo… |
| cities.json | `deck-builders-aurora-co` | "footings" | …Aurora and the eastern Denver Metro Area. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-highlands-ranch-co` | "Tuff Block", "footings" | … anywhere from Northridge to Backcountry. Framing, decking, Tuff Block footings and hardware are included, so a drill is the only … |
| cities.json | `deck-builders-colorado-springs-co` | "Tuff Block", "footings" | …ross Colorado Springs and El Paso County. Framing, decking, Tuff Block footings and hardware are included, and a drill is the only… |
| cities.json | `deck-builders-arvada-co` | "footings" | …to the neighborhoods along the foothills. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| cities.json | `deck-builders-fort-collins-co` | "Tuff Block", "footings" | …ns and Larimer County. Every kit includes framing, decking, Tuff Block footings and hardware, so a drill is the only tool you need… |
| cities.json | `deck-builders-boulder-co` | "Tuff Block", "footings" | … homes across Boulder and Boulder County. Framing, decking, Tuff Block footings and hardware come in the kit, so all you need is a… |
| cities.json | `deck-builders-littleton-co` | "footings" | …oss Littleton and the south Denver Metro. Framing, decking, footings and hardware are included, so a drill is the only tool you … |
| deck_sizes.json | `wood-12x12` | "Footings", "Tuff Block", "footings", "foundation blocks" | Tuff Block foundation blocks carry the beams on prepared, level ground… |
| deck_sizes.json | `composite-12x12` | "Footings", "Tuff Block", "footings", "foundation blocks" | Tuff Block foundation blocks carry the beams on prepared, level ground… |
| deck_sizes.json | `spec:material-page-wood/Pressure-Treated deck kit specifications` | "Tuff Block", "foundation blocks" | Tuff Block foundation blocks (included) |
| deck_sizes.json | `spec:material-page-composite/Composite deck kit specifications` | "Tuff Block", "foundation blocks" | Tuff Block foundation blocks (included) |
| gallery.json | `real-life-gallery-03` | "footings" | Pressure-treated wood deck on footings in a high-desert landscape |
| articles.json | `article04` | "footings" | … measuring and cutting everything to spec, setting concrete footings or block supports, framing the substructure from scratch, t… |
| articles.json | `article05` | "footings" | A floating deck sits on surface-level footings without attaching to your house. It's the most straightforw… |
| articles.json | `article06` | "Deck Blocks", "Footings", "deck blocks", "footing", "footings" | …the ground without being attached to your home. It rests on deck blocks or surface footings rather than on deep frost depth or a le… |
| articles.json | `article07` | "footings" | You'll need a proper deck structure (beams, joists, footings) that can be leveled regardless of the ground beneath it. C… |
| articles.json | `article08` | "deck blocks", "footings" | …e, with precision-cut deck boards, engineered substructure, deck blocks or footings, and all necessary hardware. |
| articles.json | `article10` | "deck blocks", "footing", "footings" | Materials (lumber, boards, hardware, footings): 40–60% of total cost |
| articles.json | `article11` | "TuffBlocks", "deck blocks", "footing", "footings" | For a ground level build without heavy tools, deck blocks, pads, or pavers on a compacted base keep things manageable… |
| articles.json | `article13` | "footings", "foundation blocks" | …uch as structural beams, joists, deck boards, hardware, and foundation blocks, are pre-cut, pre-drilled, and designed to fit together in … |
| articles.json | `article14` | "footings" | Deep footings |
| articles.json | `article16` | "deck blocks", "footing", "footings" | 1–7+ days (grading, footings, concrete cure windows) |

