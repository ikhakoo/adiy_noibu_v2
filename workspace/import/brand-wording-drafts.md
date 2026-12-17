# Brand wording drafts (store content)

Generated 2026-12-16 from a read-only Admin API scan of the live store. Nothing was written to the store.

Rules applied: "pre-cut"/"precut" -> "precision-cut" ("Precision-cut" at sentence start); "deck blocks"/"deck block"/"TuffBlock(s)" -> "Tuff Blocks"/"Tuff Block". Correct "Tuff Block(s)" left alone. Replacements are applied only to visible text (HTML text nodes, rich-text `text` values); no URL, handle, href or image filename is touched. Machine-readable version: `brand-wording-drafts.json` (full old and new values).

## Scope scanned

- Blog articles: 17 (title, summary, body, image alt, all metafields incl. global.title_tag/description_tag)
- Pages: 188 (title, body, all metafields incl. SEO)
- Products: 17 (title, description, SEO, media alt, metafields); Collections: 30 (description, SEO, image alt, metafields)
- Menus: 22 (all item titles and URLs, 3 levels); Shop metafields
- Metaobjects, every entry of: state_seo_faq (1,779), deck_faq (131), deck_use_case (166), deck_size_page (26), deck_size_extra (26), content_card (41), faq_category (12), city_seo_state (50), city_seo_city (100), state_seo_city (588, alt/name only), review (112), review_card (38), customer_video (15), knowledge-base facts (8), product_badge, sibling_product, material, color, swatch

## Counts

| | Resources | Fields | Occurrences |
|---|---|---|---|
| Drafted changes | 7 | 7 | 10 |
| Excluded (customer words, not changed) | 6 | 6 | 6 |

By rule (drafted): pre-cut -> precision-cut: 3; deck block(s) -> Tuff Block(s): 7 (one "Deck Blocks" table header). No "TuffBlock(s)" spellings exist in store content. Products, collections, pages (outside one customer quote), menus, deck_faq, deck_size_page/extra, content_card, faq_category and all other metaobject types are already clean.

## Metaobjects: state_seo_faq (FAQ entries) (4 fields, 5 occurrences)

### `buffalo-ny-faq-08` - field `answer` (used by page `deck-builders-buffalo-ny` via metafield city_seo.faq)

- gid: `gid://shopify/Metaobject/699977760790`  format: rich_text_field (JSON)
- before: ...eck that isn’t attached to the house and rests on surface footings or deck blocks instead of deep piers. A-DIY kits are built this...
  - after: ...eck that isn’t attached to the house and rests on surface footings or Tuff Blocks instead of deep piers. A-DIY kits are built this...
- Note: Generic industry usage ("deck blocks" as a category of footing, not A-DIY's product). Replacement follows the brand rule, but reviewer should confirm the sentence still reads correctly, or reword (e.g. "surface footings such as Tuff Blocks").

### `article-best-alternatives-to-wooden-decking-q4` - field `answer` (article FAQ; FLAGS ids: Article07-04)

- gid: `gid://shopify/Metaobject/943259025430`  format: rich_text_field (JSON)
- before: ...re right. Pre-engineered deck kits remove that challenge by providing pre-cut, pre-engineered components that fit together with...
  - after: ...re right. Pre-engineered deck kits remove that challenge by providing precision-cut, pre-engineered components that fit together with...

### `article-backyard-deck-ideas-on-budget-q3` - field `answer` (article FAQ; FLAGS ids: Article10-03)

- gid: `gid://shopify/Metaobject/943259287574`  format: rich_text_field (JSON)
- before: ...umber requires some carpentry skill and comfort with power tools. But pre-cut, precision-fit deck kits are designed specificall...
  - after: ...umber requires some carpentry skill and comfort with power tools. But precision-cut, precision-fit deck kits are designed specificall...
- Note: Result reads "precision-cut, precision-fit"; consider "precision-cut, ready-to-fit" if the repetition is unwanted.

### `article-how-to-build-ground-level-deck-step-by-step-q5` - field `answer` (article FAQ; FLAGS ids: Article11-05)

- gid: `gid://shopify/Metaobject/943259516950`  format: rich_text_field (JSON)
- before: ...ildren":[{"type":"text","value":"A-DIY kits are described as arriving pre-cut with the needed screws and hardware, deck blocks,...
  - after: ...ildren":[{"type":"text","value":"A-DIY kits are described as arriving precision-cut with the needed screws and hardware, Tuff Blocks,...
- before: ...re described as arriving pre-cut with the needed screws and hardware, deck blocks, and an assembly guide, designed to be built with...
  - after: ...re described as arriving precision-cut with the needed screws and hardware, Tuff Blocks, and an assembly guide, designed to be built with...

## Blog articles (body HTML) (3 fields, 5 occurrences)

### `how-to-build-ground-level-deck-step-by-step` - field `body`

- gid: `gid://shopify/Article/569577013270`  format: HTML
- before: .../h3> For a ground level build without heavy tools, deck blocks, pads, or pavers on a compacted base keep things...
  - after: .../h3> For a ground level build without heavy tools, Tuff Blocks, pads, or pavers on a compacted base keep things...
- Note: Generic industry usage ("deck blocks" as a category of footing, not A-DIY's product). Replacement follows the brand rule, but reviewer should confirm the sentence still reads correctly, or reword (e.g. "surface footings such as Tuff Blocks").

### `backyard-deck-ideas-on-budget` - field `body`

- gid: `gid://shopify/Article/569577570326`  format: HTML
- before: ...Minimal footings. Ground-level decks typically sit on surface-mounted deck blocks or small concrete pads rather than deep footing p...
  - after: ...Minimal footings. Ground-level decks typically sit on surface-mounted Tuff Blocks or small concrete pads rather than deep footing p...
- Note: Generic industry usage ("deck blocks" as a category of footing, not A-DIY's product). Replacement follows the brand rule, but reviewer should confirm the sentence still reads correctly, or reword (e.g. "surface footings such as Tuff Blocks").

### `diy-outdoor-platform-deck-guide` - field `body`

- gid: `gid://shopify/Article/570092388374`  format: HTML
- before: ...close to the ground without being attached to your home. It rests on deck blocks or surface footings rather than on deep frost dep...
  - after: ...close to the ground without being attached to your home. It rests on Tuff Blocks or surface footings rather than on deep frost dep...
- before: ...freestanding) deck is self-supporting and sits on surface footings or deck blocks. It is simpler and faster to <a href="https://a-d...
  - after: ...freestanding) deck is self-supporting and sits on surface footings or Tuff Blocks. It is simpler and faster to <a href="https://a-d...
- before: ...Y Spec Footings / Deck Blocks Transfer...
  - after: ...Y Spec Footings / Tuff Blocks Transfer...
- Note: Generic industry usage ("deck blocks" as a category of footing, not A-DIY's product). Replacement follows the brand rule, but reviewer should confirm the sentence still reads correctly, or reword (e.g. "surface footings such as Tuff Blocks").

## Excluded, listed only (not changed)

- `review` gid://shopify/Metaobject/943221014550 `review-007` field `body`: "pre-cut" - customer review, verbatim customer words
- `review` gid://shopify/Metaobject/943221374998 `review-014` field `body`: "pre-cut" - customer review, verbatim customer words
- `review` gid://shopify/Metaobject/943229665302 `review-054` field `body`: "Precut" - customer review, verbatim customer words
- `review` gid://shopify/Metaobject/943232745494 `review-076` field `body`: "pre-cut" - customer review, verbatim customer words
- `review` gid://shopify/Metaobject/943233040406 `review-083` field `body`: "Precut" - customer review, verbatim customer words
- `page` gid://shopify/Page/740338237462 `how-to-build-your-own-deck` field `body`: "pre-cut" - pre-cut appears inside a quoted customer review (ab2-tp-quote) in the page body; verbatim customer words

## Ambiguous / left out

- Generic "deck blocks" in the three articles and buffalo-ny-faq-08 describe footings in general (e.g. "deck blocks, pads, or pavers"; "surface footings or deck blocks"), not A-DIY's kit. Drafts follow the rule, but each is marked with a note for a reviewer; rewording such as "surface footings such as Tuff Blocks" may read better.
- Page `how-to-build-your-own-deck` body contains a quoted customer review ("Everything but the box beams was pre-cut and partially assembled") — treated as verbatim customer words and left out (it is a variant of review-076). If that block is a paraphrase rather than a real quote, it would become "precision-cut".
- "foundation block(s)" (50 fields, e.g. deck_faq `seo-faq-all-foundation-an` "Tuff Block foundation blocks", article FAQ "foundation blocks") and singular "Tuff Block footings" phrasing were NOT changed: outside the two rules given (the seed FLAGS list counts them as footing-wording flags, so a separate pass may be wanted).
- The three article FAQ metaobjects (Article07-04/10-03/11-05) are state_seo_faq entries; no article metafield references them by gid, so they are probably wired by handle in the theme.
- Product variant titles/metafields and translations were not scanned.
