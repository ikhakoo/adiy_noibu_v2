# A-DIY import: dry-run plan (live store a-diy.com)

Dry run 2026-12-15, read-only Admin GraphQL. `node validate.mjs` = PASS (388 entries, 0 errors).
Scope: store data only (definitions, metaobject entries, metafield values). No theme is read for writing, changed or published.

## Limits checked

| Limit | Live now | After plan | Max |
|---|---|---|---|
| Merchant metaobject definitions | 15 | 19 | 128 (staff_business plan) |
| Fields on `city_seo_state` | 2 | 7 | 40 |
| Fields on `deck_size_page` | **40** | 40 (nothing can be added) | 40 |
| Entries per definition | state_seo_faq 1,643 | 1,778 | 1,000,000 |
| List metafield refs | max 103 | | 1,024 |

## Live-theme safety check (origin/main = live theme source)

- `deck-directory-states.liquid` loops `metaobjects.city_seo_state.values`; a state with an entry but no `cities` renders as the same "guide" tile as a state with no entry, so the 40 new states (no cities) change nothing live. `state-seo-cities.liquid` only uses `cities` (unchanged).
- The live theme does not read `review`, `customer_video`, `content_card`, `faq_category`, `page.custom.faqs/type_*`, `product.custom.spec_cards/included/material_sibling/product_details`, nor the new `city_seo_state` fields.
- New `state_seo_faq` handles (`faq-*`, `article-*`) are not referenced by any live page.

## Definitions

| Step | Item | Live state | Action |
|---|---|---|---|
| 1 | metaobject `content_card` | missing | **create** |
| 2 | metaobject `review` | missing | **create** |
| 3 | metaobject `customer_video` | missing | **create** |
| 4 | metaobject `faq_category` (items → state_seo_faq 152769331222) | missing | **create** |
| 5 | `city_seo_city` | matches live_fields | check only |
| 6 | `deck_faq` | matches live_fields | check only |
| 7 | `state_seo_faq` | matches (+ live-only `state` text field, untouched); publishable ON | check only |
| 8 | `city_seo_state` +abbreviation, page, delivery_available, directory_teaser, popular | none of the 5 keys exist; storefront PUBLIC_READ already | **add 5 fields** |
| 9 | `deck_size_page` +10 fields | **CONFLICT: definition already has 40 fields = Shopify max** | **skip** (cannot add without removing live fields) |
| 10–13 | product `custom.material_sibling`, `product_details`, `spec_cards`, `included` | missing | **create** |
| 14–18 | page `custom.type_h1`, `type_intro`, `type_detail_heading`, `type_detail_body`, `faqs` | missing | **create** |
| 19 | article `custom.faqs` | missing | **skip** (package: only if the article-FAQ move is approved; conflicts with BUILD_PLAN §2.6) |

## Entries

| Type | Total | Action |
|---|---|---|
| content_card | 37 | **create 37** (new type). 27 material cards (crate/layers/timeline) will have no owner until step 9 is solved. |
| review | 112 | **create 112** (new type) |
| customer_video | 16 | **create 15**; skip `video-16` (no text fields, files only) |
| state_seo_faq | 135 | **create 135** (no handle exists live; `capabilities.publishable.status: ACTIVE`) |
| faq_category | 12 | **create 12** (after FAQs; refs resolved to new GIDs) |
| city_seo_state | 50 | **create 40** new handles (upsert); **update 10** live handles (new-york, california, pennsylvania, virginia, ohio, new-jersey, florida, colorado, illinois, maryland) with only the new empty fields (abbreviation, page, delivery_available, directory_teaser, popular). Live `name` / `cities` untouched. All 48 `page` refs exist live. |
| deck_size_page | 26 | **skip all** (the fields they write do not exist: step 9 conflict). 22 had file-only payloads anyway. |
| state_seo_city, deck_material | 0 | dropped by package |

## Assignments (metafieldsSet, only where empty)

| # | Owner | Target | Action |
|---|---|---|---|
| 0 | faq_category entries | items | done inside the faq_category entries |
| 1,2,6,7,10–13 | — | — | NO-OP (package) |
| 3 | page deck-vs-patio | custom.faqs (14) | **set** (empty) |
| 4 | page deck-builders-near-me | "section setting or custom.faqs" | **skip**: target ambiguous (decide in theme work) |
| 5 | page financing | custom.faqs (13) | **set** |
| 8 | page partners | custom.faqs (8) | **set** |
| 9 | page rv-decks | custom.faqs (16) | **set** |
| 14–26 | 13 articles | custom.faqs | **skip** (needs approval; also needs article body edits) |
| 27, 29 | product a-diy-composite-deck-kit | spec_cards / included | **skip**: package note "confirm for composite" (rows are wood copy, e.g. "Kiln Dried Pressure Treated Wood") |
| 28, 30 | product pressure-treated-kiln-dried-wood-deck-kit | spec_cards (6) / included (4) | **set** (empty) |
| 31–41 | reviews-wall / video-carousel | section settings | **skip**: theme settings, out of scope |
| 42–48 | 7 deck-type pages | custom.type_* | **set** metafields (all empty). `template_suffix` change **skipped** (page change not allowed) |

## Media
`media-todo.json` (187 files): nothing uploaded; stays a todo list.

## Execution notes (2026-12-15)
- Step 1 (`content_card` definition) FAILED at execution: Shopify rejected field keys `x` and `y` ("Key is too short (minimum is 2 characters)"). Nothing was created. As a result, the 37 content_card entries, metafield definitions 12/13 (`product.custom.spec_cards` / `included`) and assignments 28/30 were skipped. The package needs those keys renamed (e.g. `hotspot_x` / `hotspot_y`, plus the matching theme reads) before they can be imported.
- Step 9 (`deck_size_page`, already 40/40 fields) was not attempted, as planned. All 26 deck_size_page entry writes were skipped.
- Everything else ran as planned with no userErrors. See run-log.jsonl.

## Part 2 dry run (2026-12-15, after the content_card / deck_size_page fixes)

Package changes: `content_card` keys `x`/`y` → `hotspot_x`/`hotspot_y` (I11); `deck_size_page` is no longer updated (step 9 is now a read-only live check); the 10 planned fields moved to the NEW type `deck_size_extra` (step 20) + collection metafield `custom.deck_size_extra` (step 21) (I10). `node validate.mjs` = PASS (388 entries, 0 errors; validator now checks key length 2-64 and ≤ 40 fields). Theme reads: worktree `build/import2` (snippet `deck-extra`), nothing on the store's themes.

Live read (read-only, just now): `content_card`, `deck_size_extra` definitions missing; product `custom.spec_cards` / `custom.included` definitions missing and no values on the wood kit; collection `custom.deck_size_extra` definition missing, no value on the 26 size/material collections; `deck_size_page` 26 entries, each `collection` field → its collection (1:1, handles as in assignments). Live theme source (origin/main) reads none of `content_card`, `deck_size_extra`, `custom.deck_size_extra`.

Why a companion metaobject and not 10 collection metafields: 2 definitions instead of 10; the extra data stays one editable entry beside its `deck_size_page` (same handle, `deck_size` back-link); typed list/file fields work the same; the theme reaches it from any `deck_size_page` entry (size cards in grids, the material entry of a size page) by handle, without needing the collection object; deck_size_page's 40 live fields are untouched.

| Step | Item | Action |
|---|---|---|
| 1 | metaobject `content_card` (9 fields, `hotspot_x`/`hotspot_y`) | **create** |
| 12, 13 | product `custom.spec_cards`, `custom.included` (→ content_card) | **create** |
| 20 | metaobject `deck_size_extra` (11 fields: `deck_size` → deck_size_page + the 10) | **create** |
| 21 | collection `custom.deck_size_extra` (→ deck_size_extra) | **create** |
| — | 37 `content_card` entries | **create** (`metaobjectCreate`: fails rather than overwrite if a handle exists) |
| — | 26 `deck_size_extra` entries (handles = deck_size_page handles; 2 sizes with text, 2 materials with lists + text, 22 `deck_size` only) | **create** (`metaobjectCreate`) |
| 28, 30 | wood kit `custom.spec_cards` (6) / `custom.included` (4) | **set** (`compareDigest: null`, empty) |
| 27, 29 | composite kit spec_cards / included | **skip** (unchanged: "confirm for composite") |
| 49-74 | 26 collections `custom.deck_size_extra` | **set** (`compareDigest: null`, all empty) |
| — | `deck_size_page` definition and entries | **no write** |

Not linked: page `deck-builders-alaska` exists live but `city_seo_state` `alaska` has no `page`; left as is (no link added).

## Part 2 execution notes (2026-12-15)
All additive, no userErrors, verified by read-back (run-log.jsonl, `"run": "part2"`):
- Definitions created: metaobject `content_card` (258471329814, keys `hotspot_x`/`hotspot_y`), metaobject `deck_size_extra` (258472607766), metafields product `custom.spec_cards` (6298356285462), product `custom.included` (6298356318230), collection `custom.deck_size_extra` (6298356350998).
- Entries created (`metaobjectCreate`): 37 `content_card`, 26 `deck_size_extra` (4 with text/lists: wood-12x12-seo, composite-12x12-seo, wood-material, composite-material; 22 with the `deck_size` link only).
- Metafields set (empty before, `compareDigest: null`): wood kit `custom.spec_cards` (6) and `custom.included` (4); `custom.deck_size_extra` on all 26 size/material collections.
- Not written: `deck_size_page` (definition still 40 fields, entries untouched); composite kit spec_cards / included (27, 29); article FAQs; section settings; template suffixes.
- Not linked: `deck-builders-alaska` page ↔ `city_seo_state` `alaska`.
- Still open: files (`card_image` ×22+, `layers_image` ×2, content_card images) after upload; `hotspot_x`/`hotspot_y` positions by hand.
