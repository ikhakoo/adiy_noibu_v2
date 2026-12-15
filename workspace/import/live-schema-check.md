# Live schema check: a-diy.com vs theme (`restructure`) vs import plan

Read-only check, 2026-12-15. Only Admin GraphQL queries were run (no mutations). No theme or git repo was changed. Theme = `/home/user/adiy_noibu_v2` on branch `restructure`. Seed-to-live handle map: `handle-map.json` (same folder).

## 0. Top mismatches (read first)

1. **Several reused types do not match what the plan assumes.**
   - `city_seo_state.cities` points to **`city_seo_city`**, not `state_seo_city`.
   - The 100 seed cities are exactly the 100 live `city_seo_city` entries, all of which already have images.
   - Live `state_seo_city.state` is a **single_line_text_field**, so step 7 (`state` as metaobject_reference) cannot be created.
   - Drop step 7 and all 100 `state_seo_city` entries, and fix the step 8 validation.
2. **111 of the 265 FAQ entries already exist live.** All of them matched by question text:
   - 59 are `state_seo_faq` entries: NY, CA, Buffalo and Albany. They are already attached to their pages.
   - 52 are `deck_faq` entries, not `state_seo_faq`: 12×12 wood, 12×12 composite, wood material and composite material. `deck_size_page.faqs` only accepts `deck_faq`.
   - Upserting the seed handles would create duplicates, and the `faqs` assignments would be rejected by validation.
   - Only 154 FAQ entries are new: site tabs, deck-vs-patio, directory, financing, how-to, partners, RV, why-customers, and articles.
3. **`deck_size_page` already has most of the fields the plan adds, under other names.**
   - Live handles are `<seed>-seo` (all 24 map).
   - The theme reads new keys (`h1`, `build_stat`, `build_stat_label`, `fit_intro`, `twin_*`, `fit_cards`, `quote_review`, `deck_material`) where live data already sits in `hero_heading`, `build_value`, `build_label`, `fits_intro`, `xl_*`, `use_cases`, `quote_*`.
   - `layers_intro` already exists, so step 9 would fail on it.
   - The meaning of `build_label` conflicts. Live it holds the stat label ("Typical build, one weekend"). The seed uses it for card text (" Builds in 8–16 hrs ").
4. **No `deck_material` type exists live, and the theme reads `ds.deck_material` in 8 files.** That field is not live and is not in the plan.
   - Live material data sits on `deck_size_page` entries `wood-material` and `composite-material`. The two material collections point to them through `custom.deck_size`.
   - The planned `deck_material` type is also missing 9 fields the theme reads (§1.6).
5. **`product.custom.specs` already exists** as `list.single_line_text_field`, with no values on any product. Step 12 (create it as `list.metaobject_reference`) will fail.
6. **No new type exists live yet:** `content_card`, `review`, `customer_video`, `faq_category`, `deck_material`.
   - Section schemas and `templates/index.json` point at these types, and JSON templates bind dynamic sources to missing definitions (`page.custom.faqs`, `page.custom.type_*`, `collection.custom.deck_material`). Create the definitions before uploading the theme.
   - `index.json` refers to `faq_category.about…warranty`, but the import uses `faq-tab-about…`.
7. **Templates:**
   - No live page uses `deck-type` or `policy` yet: the 7 deck-type pages and 8 policy pages are on old suffixes.
   - 12 live page suffixes and 2 collection suffixes have no template in `restructure`.
   - 40 of the 50 states have no `city_seo_state` entry (only 10 do).

## 1. Metaobject definitions: theme expects / plan assumes / live has

Live definitions present: `shopify--material`, `shopify--color-pattern`, `swatch`, `sibling_product`, `platter_performance`, `review_card` (38), `product_badge`, `shopify--knowledge-base-fact`, `deck_use_case` (166), `deck_faq` (131), `deck_size_page` (26), `state_seo_city` (588), `state_seo_faq` (1643), `city_seo_city` (100), `city_seo_state` (10).
**Not live:** `content_card`, `review`, `customer_video`, `faq_category`, `deck_material`.

Access: every type the theme reads has storefront access `PUBLIC_READ`. Capabilities:

| Type | onlineStore | renderable | publishable |
|---|---|---|---|
| `state_seo_city` | off | off | **ON** |
| `state_seo_faq` | off | off | **ON** |
| `deck_size_page` | off | off | off |
| `city_seo_*` | off | off | off |

Because `state_seo_city` and `state_seo_faq` are publishable, new entries must be upserted with `capabilities.publishable.status: ACTIVE`, or they stay draft and do not render.

### 1.1 `state_seo_faq` (live 1,643 = 50 states × 15 `<abbr>-faq-NN`, plus 100 cities × ~9 `<city>-<abbr>-faq-NN`)

| Key | Theme reads | Plan | Live | Status |
|---|---|---|---|---|
| question | `.question.value` | single_line (assumed) | single_line_text_field, **required** | OK |
| answer | faq-accordion: `metafield_tag` if rich_text; **faq-tabs.liquid:75 `.answer.value`** | rich_text (assumed) | rich_text_field, **required** | Type OK. The 17 seed questions without an answer will be **rejected** (required). |
| state | – | – | single_line_text_field | live only; leave it |
| category | – (not read) | NEW single_line | – | can be added (step 6) |

### 1.2 `state_seo_city` (live 588: state-page grid cards `<abbr>-city-<slug>`, e.g. `ny-city-buffalo`; NYC is `ny-city-nyc`)

| Key | Theme reads (location-cities, State mode) | Plan | Live | Status |
|---|---|---|---|---|
| name | `c.name` | single_line | single_line_text_field, required | OK |
| link | `c.link` | url | url | OK |
| image / image_alt | `c.image`, `c.image_alt` | file / single_line | file_reference (Image) / single_line | OK |
| state | – | **NEW metaobject_reference → city_seo_state** | **single_line_text_field** ("New York") | **CONFLICT**: the key exists with another type, so step 7 cannot create it |
| page_handle | `c.page_handle` (only on items of `city_seo_state.cities`) | NEW | – | not needed: those items are `city_seo_city` |
| page | `c.page` | – | – | not live; the theme falls back to `page_handle` |

### 1.3 `city_seo_city` (live 100, `<abbr>-<slug>`; not covered by the plan)

Fields: `name` (single_line, required), `page_handle` (single_line, required), `image` (file, all 100 set), `image_alt`. The theme reads `name`, `page_handle`, `image`, `image_alt` and `page` (`page` is missing; the theme falls back to `/pages/<page_handle>`). **This is the type the seed's 100 cities belong to.**

### 1.4 `city_seo_state` (live 10: new-york, california, pennsylvania, virginia, ohio, new-jersey, florida, colorado, illinois, maryland; 10 cities each)

| Key | Theme reads | Plan | Live | Status |
|---|---|---|---|---|
| name | location-context.liquid:34, hero-split.liquid:292, token-replace | assumed single_line | single_line, required | OK |
| cities | location-cities.liquid:33/46, location-directory.liquid:78 | assumed list → **state_seo_city** | list.metaobject_reference → **city_seo_city** | **Plan wrong**: change step 8 validation and the entry refs to `city_seo_city` handles. The reference cycle goes away, so no 2-pass import is needed. |
| abbreviation | location-context:35, location-directory:72, token-replace:28 | NEW | – | add (step 8) |
| page | location-context:37, location-directory:75, hero-split:291 | NEW page_reference | – | add |
| delivery_available | location-directory:83 | NEW | – | add |
| directory_teaser | location-directory:116 | NEW | – | add |
| popular | hero-split:291 | NEW | – | add |
| region, city_permit_footnote, state_code_card | not read | NEW | – | optional |

### 1.5 `deck_size_page` (live 26: 24 sizes `<material>-<WxL>-seo` + `wood-material`, `composite-material`)

| Theme key (file:line) | Plan step 9 | Live key with the same data | Status |
|---|---|---|---|
| `deck_material` (faq-accordion:27, deck-layers:19, size-hero:23, size-grid:19, steps:19, rich-text:17, stat-band:17, size-card:37; templates `twin.value.deck_material`) | **not in plan** | none (`material` = text "wood"/"composite") | **MISSING everywhere** |
| `h1` (size-hero:77, deck-size-master.json:229) | NEW | `hero_heading` (all 24 filled) | duplicate |
| `eyebrow` (size-hero:76) | NEW | – | new OK |
| `hero_lede`, `hero_image` (size-hero:75,78) | – | same keys | OK |
| `card_image` (size-card:134, deck-size-master.json:102) | NEW | `hero_image` / `xl_image` | new, or use the fallback (already coded) |
| `area_sqft` (deck-tokens:32, size-card:23) | NEW int | – (`width` × `length` live) | new OK (fallback exists in deck-tokens) |
| `build_stat`, `build_stat_label` (stat-band:42-46, deck-tokens:12) | NEW ×2 | **`build_value`** ("8–16 hrs"), **`build_label`** ("Typical build, one weekend") | duplicate |
| `build_label` (size-card:191-194, card text) | sets " Builds in 8–16 hrs " | `build_label` = stat label | **semantic conflict**: the import would overwrite the live stat label |
| `layers_intro` (deck-layers:28) | NEW | **exists** (multi_line) | step 9 fails on an existing key: remove it from the create list |
| `timeline_intro` (steps:32) | NEW | – (`step_3/4_title/text` live) | new OK |
| `fit_heading` (deck-size-master.json:167) | NEW | – | new OK |
| `fit_intro` (deck-size-master.json:169) | NEW | `fits_intro` | duplicate |
| `fit_cards` (deck-size-master.json:174 → multicolumn `cards`, `metaobject_type: content_card`) | **not in plan** | `use_cases` → **`deck_use_case`** (3 per size) | missing + type mismatch |
| `quote_review` (deck-size-master.json:173 → multicolumn `quote_review`, type `review`) | NEW → review | `quote_text`, `quote_name`, `quote_source`, `quote_cite` (text) | live data is text, not a reference |
| `twin_heading`, `twin_text`, `twin_button` (deck-size-master.json:75/82/88) | not in plan | `xl_heading`, `xl_text`, `xl_button_label` | **MISSING**: rename in the template |
| `twin`, `twin.collection` (deck-size-master.json:89) | – | same keys | OK |
| `specs` (deck-size-master.json:235 as `specs_source`) | – | list.single_line_text_field "Label \| Value" (15 rows) | `kit-inclusions` has **no `specs_source` setting**, so the binding is ignored |
| `faqs` (faq-accordion:32) | assignments point to **state_seo_faq** | list → **`deck_faq`** (14 per page, already set) | validation would reject the plan's refs |
| `material`, `width`, `length`, `product`, `variants`, `collection`, `name` | – | same | OK |

### 1.6 `deck_material`: NEW (not live). Theme reads vs plan step 5

| Theme reads (file) | In plan? |
|---|---|
| name, h1, intro, crate_items, spec_rows, layers, timeline, faqs, sizes, crosslink_eyebrow, crosslink_heading, crosslink_text, crosslink_button | yes |
| **short_name** (deck-tokens, collection.deck-material.json:168,173, collection templates) | **no** |
| **collection** (size-grid) | **no** |
| **layers_image**, **layers_intro** (deck-layers) | **no** |
| **timeline_intro** (steps) | **no** |
| **warranty_stat**, **warranty_stat_label** (stat-band) | **no** |
| **crosslink_collection**, **crosslink_image** (collection.deck-material.json:106,119) | **no** |
| eyebrow, product, card_image (plan) | not read by the theme |

`faqs` is planned → `state_seo_faq`, but live material FAQs are `deck_faq` (`mat-w-*`, `mat-c-*`, `mat-all-*`, already on `wood-material` and `composite-material`).

### 1.7 New types: theme reads vs plan (no conflict, just not created yet)

| Type | Theme reads | Plan fields | Gap |
|---|---|---|---|
| `review` | author, title, body, rating, source, type, photos, video, poster, size_label, featured, product (review-card snippet, reviews-wall); rich-text.liquid also tries `name`/`text` as fallbacks | all of these + date | none. Live has `review_card` (author, title, review, read_more_url, show_image, image; 38 entries, used by `page.smart.review_cards`): a possible source of real reviews. |
| `customer_video` | video, poster, title, caption | + upload_date | none |
| `content_card` | eyebrow, title, value, text, image, icon, x, y | + link | none |
| `faq_category` | title, anchor, items (→ question/answer) | same | none. `items` is validated to `state_seo_faq` only. |

## 2. Owner metafield definitions: theme vs live

**PRODUCT, live:** `custom.sqft`, `custom.specs` (**list.single_line_text_field**), `custom.image_gallery_top_badges`, `custom.accessory_products`, `custom.product_gallery_images`, `custom.short_description`, `custom.product_sub_title`, `custom.product_title`, `smart.*` (features, shipping, warranty, watch, addons, sibling_products, label, buy_text, short_name, steps, addons_test), `reviews.rating` (rating), `reviews.rating_count`, `shopify.*`.

| Theme reads | Live | Status / plan step |
|---|---|---|
| custom.specs → content_card list (kit-inclusions.liquid:25) | list.single_line_text_field, empty on all 17 products | **CONFLICT with step 12**: delete and recreate the empty definition, or use a new key |
| custom.included (kit-inclusions:26) | – | step 13 OK |
| custom.material_sibling (main-product:221) | – | step 10 OK |
| custom.product_details (main-product:563) | – | step 11 OK |
| custom.feature_list | – | step 14 creates it, but the theme never reads it |
| custom.product_title, product_sub_title, short_description, image_gallery_top_badges, reviews.rating(_count), smart.short_name | live, same types | OK |
| custom.promo_code (promo-line:21) | no definition | unstructured; optional |
| VARIANT: custom.deck_price, discount_value, variant_image, smart.size_series | live | OK |

**COLLECTION, live:** `custom.deck_size` and `custom.deck_size_seo` (both → deck_size_page), `custom.seo_variant_id`.

| Theme reads | Live | Status |
|---|---|---|
| custom.deck_size | live; set on 24 size and 2 material collections | OK |
| custom.deck_material (faq-accordion:25, deck-layers:17, steps:17, size-grid:17, stat-band:15, rich-text:15, kit-inclusions:28, collection.deck-material.json) | – | step 15 creates it. The material collections currently point to `wood-material` / `composite-material` via `custom.deck_size`. |

**PAGE, live:** `smart.review_cards`, `custom.deck_size`, 43 `state_seo.*` and 55 `city_seo.*`. Every `state_seo.*` and `city_seo.*` key the theme reads exists live. Notes:

| Key | Notes |
|---|---|
| state_seo.cities_intro, state_seo.permits_lead | live **multi_line_text_field**; location-mapping.md says rich text. The theme uses `metafield_tag`, so either works. Import plain text, not rich_text JSON. |
| state_seo.faq / city_seo.faq | live key for the assignment "city_seo.<faq key>" is **`city_seo.faq`**. NY, CA, Buffalo and Albany already hold the matching entries. |
| state_seo.cities | NY page holds **67** cards. A `metaobject_list` setting is limited to 50, so the dynamic-source binding may truncate or reject it. |
| custom.faqs, custom.type_h1 / type_intro / type_detail_heading / type_detail_body | not live (steps 16–20). `page.partners.json:400`, `page.deck-financing.json:378` and `page.deck-type.json:9,16,139,146` bind them as dynamic sources: **create them before the theme upload.** |
| seo.hidden | unstructured standard key; no definition needed |
| unstructured on the NY page, no definition, theme does not read them | `state_seo.answer_summary`, `permits_official_url`, `permits_official_label`, `permits_reviewed_date`, `nearby_states`: live content would stop rendering |

**ARTICLE, live:** only `smart.article_date`. `custom.faqs` (article-faq.liquid:10) is not live (step 21, pending approval).
**SHOP:** `payment_plans.pay_in_full` (json) is live (payment-plans.liquid:26). OK.

## 3. Entries and handles (full map in `handle-map.json`)

| Import type | Seed count | Live | Mapping |
|---|---|---|---|
| deck_size_page | 24 | 26 | `wood-12x12` → `wood-12x12-seo`, and so on for all 24. Plus `wood-material` and `composite-material` (material hubs). |
| city_seo_state | 50 | 10 | 10 same handle; 40 new (incl. alaska; hawaii has no page) |
| state_seo_city (seed) | 100 | city_seo_city 100 / state_seo_city 588 | by page_handle → `city_seo_city` `<abbr>-<slug>` (100/100). `state_seo_city` `<abbr>-city-<slug>` exists for 83; 17 missing (5 IL, 5 MD, 5 CO, plus NYC = `ny-city-nyc`). |
| state_seo_faq | 265 | 1,643 + deck_faq 131 | 59 → state_seo_faq (`ny-faq-01..15`, `ca-faq-01..15`, `buffalo-ny-faq-01..17`, Albany = `albany-ny-faq-01..09` + `buffalo-ny-faq-03/10/15`); 52 → deck_faq (`seo12-*`, `seo-faq-*`/`seo-big-composite-12x12`, `mat-w-*`/`mat-all-*`, `mat-c-*`); 154 new |
| faq_category | 12 | type not live | index.json:736-742 uses `about, general, assembly, permit, finance, shipping, warranty`; the import uses `faq-tab-<same>` |
| review / customer_video | 103 / 16 | type not live | index.json uses `review-0NN` and `video-01..16`, the same as the import |

## 4. Templates assigned live

**Pages (188):**

| Suffix | Count | Notes |
|---|---|---|
| `state-seo` | 49 | AK unpublished; no `deck-builders-hawaii` |
| `city-seo` | 100 | |
| `deck-builders-near-me` | 1 | |
| `deck-vs-patio` | 1 | |
| `partners` | 1 | |
| `deck-financing` | 1 | `/pages/financing` |
| `free-design-consultation` | 2 | |
| `faq` | 1 | |
| `reviews` | 1 | |
| `why-a-diy` | 1 | |
| `why-customers-choose-adiy` | 1 | |
| `how-to-build-a-deck` | 1 | |
| `modular-rv-deck` | 1 | |
| `about-us` | 1 | |
| `contact-us` | 1 | |
| `dc-ty-page` | 1 | |
| `tracking` | 1 | |
| `deck-type` | **0** | the 7 type pages use backyard-deck, DIY-Deck-Kits, floating-deck-kits, deck-kits-for-mobile-home, patio-deck-kits, outdoorplatform, pre-fabricated |
| `policy` | **0** | privacy, refund, terms, shipping and accessibility use `informatic-pages`; a-diy-warranty and 250-deck-deposite-terms-conditions use `page`; data-sharing-opt-out has none |

Page suffixes with no template in `restructure`:

- informatic-pages
- page
- the 7 deck-type suffixes
- design-consultation (unpublished)
- seo (unpublished)
- pavers-vs-decks (unpublished)

These fall back to `page.json` until they are reassigned.

**Collections (30):**

| Suffix | Count | Collections |
|---|---|---|
| `deck-size-master` | 24 | |
| `deck-material` | 2 | pressure-treated-wood-deck-kits, composite-deck-kits |
| `deck-material-hub` | 1 | |
| `deck-sizes` | 1 | deck-kits-by-size |
| `""` | 1 | deck-kits; the theme's new `collection.deck-kits` needs a reassign |
| **`deck-kit-mac-version`** | 1 | deck-kit; **no template in theme** |

**Products:** the two main kits use the default template. `250-products` and `split-payments` exist in the theme. **`products-testing`** (1 unlisted product) has no template.

## 5. Theme code changes needed (live differs)

| # | File:line | Change |
|---|---|---|
| T1 | faq-accordion.liquid:27, deck-layers.liquid:19, size-hero.liquid:23, size-grid.liquid:19, steps.liquid:19, rich-text.liquid:17, stat-band.liquid:17, snippets/size-card.liquid:37 | `ds.deck_material.value` does not exist. Use `metaobjects.deck_material[ds.material.value]` (handles `wood` / `composite` = live `material` choices), or add a `deck_material` reference field to deck_size_page (I1). |
| T2 | kit-inclusions.liquid:30 | `custom.deck_size.value.material.value` is the text "wood", not a reference. Same fix as T1. |
| T3 | size-hero.liquid:77; collection.deck-size-master.json:229 | `ds.h1` → `ds.h1.value \| default: ds.hero_heading.value` (or use `hero_heading` only). |
| T4 | stat-band.liquid:42-46; snippets/deck-tokens.liquid:12 (+ the `[build]` replace near :43) | `build_stat` / `build_stat_label` → live `build_value` / `build_label`. |
| T5 | snippets/size-card.liquid:191-194 | Card text: build it from `build_value` ("Builds in [build]"). Do not read `build_label` (live = stat label). |
| T6 | collection.deck-size-master.json:75 / 82 / 88 | `twin_heading` / `twin_text` / `twin_button` → `xl_heading` / `xl_text` / `xl_button_label`. |
| T6 | collection.deck-size-master.json:69 | `twin.value.deck_material…crosslink_eyebrow` → `xl_eyebrow`. |
| T6 | collection.deck-size-master.json:102 | `twin.value.card_image` → `twin.value.hero_image` (or `xl_image`). |
| T7 | collection.deck-size-master.json:169 | `fit_intro` → `fits_intro`. |
| T7 | collection.deck-size-master.json:174 + multicolumn.liquid:434-440 | `fit_cards` → live `use_cases` (`deck_use_case`: title, text, image, focal, image_alt). Add a second `metaobject_list` setting with `metaobject_type: deck_use_case`, or change `cards`. |
| T8 | collection.deck-size-master.json:173 + multicolumn.liquid:312 | `quote_review` (review ref) has no live data. Bind the live text fields `quote_text` / `quote_name` / `quote_source` / `quote_cite`, or keep it and fill `quote_review` after reviews exist. |
| T9 | collection.deck-size-master.json:235 + kit-inclusions.liquid:25 | `specs_source` is not a kit-inclusions setting. Live `deck_size_page.specs` is a list of "Label \| Value" strings: add a branch that splits on `\|`. |
| T10 | faq-tabs.liquid:75 | `answer: item.answer.value` → for `rich_text_field` use `item.answer \| metafield_tag`, as faq-accordion.liquid:179-183 does. Otherwise rich-text answers render as raw JSON (verify in preview). |
| T11 | templates/index.json:736-742 | `faq_category.<about…>` ≠ import `faq-tab-<about…>`. Change one side. |
| T12 | kit-inclusions.liquid:25 (if the specs key changes) | read the new product key (e.g. `custom.spec_cards`) if `custom.specs` is not recreated (I6). |
| T13 (no code) | Admin | Reassign the 7 deck-type pages to `deck-type`, the 8 policy pages to `policy`, and `deck-kits` to `deck-kits`. Add or keep templates for `deck-kit-mac-version` and `products-testing`, or reassign them. |

## 6. Import / definition changes needed

| # | Where | Change |
|---|---|---|
| I1 | definitions step 9 (deck_size_page) | Remove `layers_intro` (exists). Do not create `h1` / `build_stat` / `build_stat_label` / `fit_intro` (live: `hero_heading` / `build_value` / `build_label` / `fits_intro`; T3–T7). Keep `area_sqft`, `eyebrow`, `card_image`, `timeline_intro`, `fit_heading`, `quote_review`. Add `deck_material` (metaobject_reference) only if T1 is not done. |
| I2 | entries/deck_size_page.jsonl | Use the `<seed>-seo` handles (handle-map). Do not write `build_label` (" Builds in…" would overwrite the live stat label). Map `h1` → `hero_heading`, `fit_intro` → `fits_intro`, `build_stat` → `build_value`. The 12×12 values already exist live: compare before writing. |
| I3 | definitions step 7 + entries/state_seo_city.jsonl | **Drop.** The `state` key exists as text, and the 100 cities are `city_seo_city` (live, with images). Optional: update `city_seo_city.image_alt` only. |
| I4 | definitions step 8 + entries/city_seo_state.jsonl | `cities` validation → `city_seo_city` (`gid://shopify/MetaobjectDefinition/163376889878`). Entry `cities` refs → `city_seo_city` handles (`ny-buffalo`, …). Single pass, no cycle. 40 states are new (no cities). |
| I5 | entries/state_seo_faq.jsonl + assignments.json | Skip the 59 live state/city FAQs (already on NY, CA, Buffalo and Albany: assignments are no-ops). Skip the 52 size/material FAQs (live `deck_faq`, already on `wood-12x12-seo`, `composite-12x12-seo`, `wood-material`, `composite-material`). Upsert the 154 new entries with `status: ACTIVE`. Drop or fill the 17 without an answer (`answer` is required). Answer type `rich_text_field` is correct. |
| I6 | definitions step 12 (product custom.specs) | Key taken (list.single_line_text_field, 0 values). Delete and recreate the definition (safe: empty), or use a new key + T12. |
| I7 | definitions step 5 (deck_material) | Add `short_name`, `collection` (collection_reference), `layers_image`, `layers_intro`, `timeline_intro`, `warranty_stat`, `warranty_stat_label`, `crosslink_collection`, `crosslink_image`. Set `faqs` validation to `deck_faq` and reuse `mat-*`, or create new `state_seo_faq` entries and keep the live ones. Alternative: drop the type and extend the `wood-material` / `composite-material` deck_size_page entries. |
| I8 | assignments.json (collections) | Material collections: set `custom.deck_material` → new `wood` / `composite`. Keep `custom.deck_size` → `*-material` (faq-accordion reads `ds.faqs` first). |
| I9 | faq_category handles | Align with T11. Validation for `items` → `state_seo_faq` is OK. |
| I10 | location-mapping.md §2 | `cities_intro`, `permits_lead` = multi_line live (not rich text). The city FAQ key is `city_seo.faq`. NY `state_seo.cities` has 67 items (>50). |
| I11 | Ordering | Create every definition referenced by template dynamic sources (`page.custom.faqs`, `page.custom.type_*`, `collection.custom.deck_material`, the deck_size_page fields in T6–T8) and the 5 new types **before** the theme upload, so section schemas and dynamic sources validate. |
