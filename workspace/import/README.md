# A-DIY metaobject import (prep only, nothing has been sent to Shopify)

Built by `tools/build_import.py` from `seed/*.json`, `copy/material-*.json`, `import/deck-type-metafields.json`, `import/article-faqs.md` **and the live data model** in `import/handle-map.json` / `import/live-schema-check.md` (read-only Admin GraphQL, 2026-12-15). No store, theme or git repo was touched.

Rebuild: `python3 -I tools/build_import.py` · Validate: `node validate.mjs [--verbose]`

## Live data model (what changed on 2026-12-15, live-schema-check.md §6)

The theme (branch `build/live-data`) now reads the store's existing fields, so the import only adds what has no live equivalent:

| # | Change |
|---|---|
| I1/I2 | `deck_size_page` entries use the live `<seed>-seo` handles. Not created/written (live key already holds it): `h1`→`hero_heading`, `fit_intro`→`fits_intro`, `build_stat`/`build_stat_label`→`build_value`/`build_label`, `layers_intro`, `quote_review`→`quote_text`/`quote_name`/`quote_cite`, `fit_cards`→`use_cases` (deck_use_case), `area_sqft` (theme uses width × length). **`build_label` is never written** (live = stat label "Typical build, one weekend"; the card text is built from `build_value`). Seed values for those keys sit in `_meta.live_compare` for a manual check. |
| I3 | `state_seo_city` step and its 100 entries **dropped** (live `state` is text; the 100 seed cities are the 100 live `city_seo_city` entries, all with images). `entries/state_seo_city.jsonl` is kept but empty. |
| I4 | `city_seo_state.cities` validates to **`city_seo_city`** (live). The 10 live states keep their live `name` + `cities` (only new fields are written); the 40 new states have no seed cities. Single pass, no cycle. |
| I5 | FAQs that exist live are **not upserted** (matched by question text, `handle-map.json`): 59 `state_seo_faq` (NY, CA, Buffalo, Albany) and 52 **`deck_faq`** (12×12 wood/composite, wood/composite material: `deck_size_page.faqs` only accepts `deck_faq`). Their assignments point at the live handles and are marked `NO-OP` (already attached). 17 questions without an answer are dropped (`answer` is required live). 2 duplicate questions reuse the first entry. **135** new `state_seo_faq` entries, each upserted with `capabilities.publishable.status: ACTIVE` (the live type is publishable; without it they stay draft). The skip lists are in `assignments.json` → `faq_not_upserted`. |
| I6 | Live `product.custom.specs` is `list.single_line_text_field` (empty). It is kept; the content_card list uses the **new key `custom.spec_cards`** (theme `kit-inclusions` reads it). |
| I7/I8 | **No `deck_material` type and no `collection.custom.deck_material`.** Material data lives on `deck_size_page` `wood-material` / `composite-material`, which the material collections already reference through `custom.deck_size`. The material-only fields the theme reads (`crate_items`, `layers`, `layers_image`, `timeline`, `timeline_intro`, `warranty_stat`, `warranty_stat_label`) are on their **`deck_size_extra`** companions (I10). Spec rows are not imported (live `specs` "Label \| Value" list). `entries/deck_material.jsonl` is kept but empty. |
| I10 | **`deck_size_page` is at Shopify's 40-field maximum** (run 2026-12-15): no field can be added and no live field is removed. The 10 planned fields (`eyebrow`, `card_image`, `fit_heading`, `timeline_intro`, `crate_items`, `layers`, `layers_image`, `timeline`, `warranty_stat`, `warranty_stat_label`) are on the NEW type **`deck_size_extra`**: one entry per `deck_size_page` entry with the **same handle**, plus `deck_size` (→ `deck_size_page`). Each size / material collection gets the NEW metafield **`custom.deck_size_extra`** (→ its entry), next to `custom.deck_size`. Theme: `snippets/deck-extra` (collection link, else same handle). `entries/deck_size_page.jsonl` is kept but empty (no live entry is written). Chosen over 10 collection metafields: one definition + one metafield instead of 10 × 26 values, the data stays one editable entry beside its `deck_size_page`, typed list/file fields work the same, and size cards / the material entry resolve it by handle without the collection object. |
| I11 | `content_card` hotspot keys are **`hotspot_x` / `hotspot_y`** (Shopify rejected `x` / `y`: keys need 2+ characters). `validate.mjs` now checks key length (2-64) and the 40-field limit. |
| I9 | `faq_category` handles `faq-tab-*` = `templates/index.json` (fixed on `restructure`). |
| — | Only definitions with no live equivalent that the theme reads are created. Dropped: `state_seo_faq.category`, `city_seo_state.region` / `city_permit_footnote` / `state_code_card`, `product.custom.feature_list` (never read). Live types the import references are checked read-only (`metaobjectDefinitionLive`, with `live_id`). |

## Files

| File | What it is |
|---|---|
| `definitions.graphql.json` | 21 ordered operations (`step`): 5 `metaobjectDefinitionCreate` (NEW: content_card, review, customer_video, faq_category, step 20 deck_size_extra), 4 `metaobjectDefinitionLive` (read-only check of city_seo_city, deck_faq, state_seo_faq, deck_size_page; `live_id` + confirmed `live_fields`), 1 `metaobjectDefinitionUpdate` (city_seo_state +5 fields; `check_live` first, skip keys that exist), 11 `metafieldDefinitionCreate` (NEW, incl. step 21 collection `custom.deck_size_extra`). `dropped_entry_files` lists the emptied entry files. |
| `entries/<type>.jsonl` | One `metaobjectUpsert` per line (by handle). `variables` is ready to send once placeholders are resolved; `_meta` is for people (seed source, flags, notes, `todo_files`, `live_compare`) and must not be sent. `_meta.live_handle: true` = the entry exists live (only the listed fields change). |
| `assignments.json` | 75 owner-side settings to apply **after** the entries exist (8 are `NO-OP`, documentation only): page/article/product metafields (`custom.faqs`, `custom.spec_cards`, `custom.included`, `custom.type_*`), 26 collection `custom.deck_size_extra` links and section lists (review walls, video carousels). `faq_not_upserted` lists every FAQ not imported and why. |
| `media-todo.json` | 187 files to re-upload (wireframe alt + `/_blob` src for matching): 146 for metaobject file fields + 41 photo-gallery images. |
| `validate.mjs` | Dry-run validator (no network): definitions, entries, ACTIVE status on publishable types, dropped files empty, assignment references (incl. `deck_size_page.faqs` → `deck_faq` only). |
| `tools/build_import.py` | Generator (verbatim copy, no invented values). |

### Conventions
- **Placeholders** (resolve at run time, never sent as-is): `$def:<type>` = definition GID (create result, or the `live_id` given for live types); `gid://REF/<metaobject type>/<handle>` = entry GID (`metaobjectByHandle`; live handles for entries that already exist); `gid://REF/Page/<handle>`, `gid://REF/Product/<handle>` = page/product GID.
- **Files are not set.** Every image/video field is left out and listed in `_meta.todo_files`. After upload, add `{key, value: <MediaImage/Video GID>}` to the entry.
- **Verbatim.** Text is copied exactly (validator warns on leading/trailing spaces). FAQ answers: seed `answer_html` → `rich_text_field` JSON (live `state_seo_faq.answer` is rich_text_field, confirmed).
- **Upsert on live entries changes only the fields sent.** No live value is sent again (see `_meta.live_compare`).
- **Capabilities.** New types: storefront `PUBLIC_READ`, `publishable`, `onlineStore`, `renderable` off. Live publishable types (`state_seo_faq`): every upsert carries `capabilities.publishable.status: ACTIVE`.

## Run order

1. **Read live** (read-only): the `metaobjectDefinitionLive` steps and each update's `check_live`. Stop if a live type differs from `live_fields`.
2. **Definitions** in `step` order. Step 19 (`article.custom.faqs`) only if the article-FAQ move is approved (conflicts with BUILD_PLAN §2.6; see `article-faqs.md`). Create all definitions **before the theme upload** (template dynamic sources bind `page.custom.faqs`, `page.custom.type_*`, `collection.custom.deck_size_extra` → `fit_heading`).
3. **Upload files** in `media-todo.json`, then add the file GIDs to the entries.
4. **Entries**, in this order: `content_card` (37) → `review` (112) → `customer_video` (16) → `state_seo_faq` (135, ACTIVE) → `faq_category` (12) → `city_seo_state` (50: 10 live updated, 40 new) → `deck_size_extra` (26 new, same handles as the live `deck_size_page` entries: 2 with text for 12×12, 22 `deck_size` link only (card image after upload), `wood-material` / `composite-material` with the material lists).
5. **Assignments** (`assignments.json`) with `metafieldsSet` / theme editor; skip `NO-OP` items.
6. Run `node validate.mjs` again after any edit; it must PASS.

## Counts

| Type | Status | Entries | Source | Files to set |
|---|---|---|---|---|
| `content_card` | NEW | 37 | material pages: 9 crate items, 10 layers, 8 steps (copy/material-*.json); product page: 6 "Product Specs" + 4 "What's Included" | 14 |
| `review` | NEW | 112 | seed/reviews.json (incl. 9 `review-landing-*` real reviews from the live reviews page) | 74 |
| `customer_video` | NEW | 16 | seed/videos.json carousel videos | 32 |
| `faq_category` | NEW | 12 | 7 FAQ tabs + 5 Directory groups | 0 |
| `state_seo_faq` | LIVE (no field added) | 135 new | seed FAQ groups minus 111 live, 17 without answer, 2 duplicates | 0 |
| `city_seo_state` | LIVE (+5 fields) | 50 (10 live, 40 new) | seed/states.json | 0 |
| `deck_size_extra` | NEW (companion of live `deck_size_page`, at 40 fields) | 26 (same handles) | seed/deck_sizes.json, copy/material-*.json | 26 |
| `state_seo_city`, `deck_material` | dropped | 0 | (files kept empty) | 0 |
| **Total** | | **388** | | 146 (+41 gallery) |

## Validator result (`node validate.mjs`)

```
A-DIY metaobject import: dry-run validation
definitions: 21 operations, 0 problem(s)

type                 entries  errors  warnings  flagged  files-todo
city_seo_state            50       0        48        2           0
    warn  x48: page: placeholder Page … must exist live
content_card              37       0         0        6          14
customer_video            16       0        18       16          32
    warn  x16: seed gap missing:upload_date
    warn  x1: no text fields: entry holds only files, import it after the files are uploaded
    warn  x1: seed gap missing:title
deck_size_extra           26       0        48       22          26
    warn  x15: deck_size: reference deck_size_page/wood-…x…-seo not in this import: must exist live
    warn  x22: seed gap missing:size-page-copy (only …x… wood/composite have full copy)
    warn  x9: deck_size: reference deck_size_page/composite-…x…-seo not in this import: must exist live
    warn  x1: deck_size: reference deck_size_page/wood-material not in this import: must exist live
    warn  x1: deck_size: reference deck_size_page/composite-material not in this import: must exist live
faq_category              12       0         0        0           0
review                   112       0         1        9          74
    warn  x1: title: leading/trailing whitespace kept verbatim: …
state_seo_faq            135       0        66       35           0
    warn  x66: question: leading/trailing whitespace kept verbatim: …
state_seo_city             0  (dropped, kept empty: live type has `state` as text and the seed cities are the live city_seo_city entries (live-schema-check.md I3))
deck_material              0  (dropped, kept empty: no deck_material type live; material data is on deck_size_page wood-material / composite-material (I7))
deck_size_page             0  (dropped, kept empty: live entries are not written: the definition is at the 40-field max; the planned fields are on deck_size_extra (same handles))

assignments.json: 75 items (8 NO-OP), 0 error(s), 0 reference(s) to live entries

388 entries, 0 error(s). PASS (warnings are review items, not blockers for the dry run)
```

## What's missing (nothing was invented)

- **Files:** 187 (see media-todo). `layers_image` of the two material entries has no seed file.
- **FAQ answers:** 17 questions have no answer (8 HowTo, 8 WhyCustomers, Article07 q1): not imported; the HowTo / WhyCustomers `custom.faqs` assignments are therefore absent. Fill the answers and rebuild to add them.
- **customer_video:** `upload_date` missing for all 16; `video-16` has no caption.
- **deck_size_extra:** only the 12×12 wood/composite have page copy (`eyebrow`, `fit_heading`, `timeline_intro`); the other 22 sizes get the card image only. `quote_review` is not used (the theme reads the live `quote_*` text).
- **city_seo_state:** `popular` only on the 6 Directory chips; AK/HI have no state page; `region` (not read by the theme) is kept in `_meta.region_not_imported`.
- **content_card:** layer hotspot `hotspot_x`/`hotspot_y` not in the wireframe data.
- **review:** `featured`, `product`, `size_label`, `date` not in the seed. `review-027` has no source.

## Blockers before a real import

1. **Files:** 187 uploads; entries can go in without them but sections show no media.
2. **Client review:** flagged items below and the 17 FAQ questions without answers.
3. **Approval needed:** `article.custom.faqs` (step 19 + 13 article assignments) conflicts with BUILD_PLAN §2.6.

## Items carrying flags (client can edit before import)

Flags are in each line's `_meta.flags`, computed only from the text this import writes.

#### pre-cut (8)
`review/review-007`, `review/review-014`, `review/review-054`, `review/review-076`, `review/review-083`, `state_seo_faq/article-best-alternatives-to-wooden-decking-q4`, `state_seo_faq/article-backyard-deck-ideas-on-budget-q3`, `state_seo_faq/article-how-to-build-ground-level-deck-step-by-step-q5`

#### Forest Wood (2)
`content_card/material-composite-crate-01`, `content_card/material-composite-layer-01`

#### footing-wording (31)
`content_card/material-wood-crate-03`, `content_card/material-wood-layer-05`, `content_card/material-composite-crate-04`, `content_card/material-composite-layer-05`, `review/review-005`, `review/review-076`, `state_seo_faq/faq-site-faq-tabs-04`, `state_seo_faq/faq-site-faq-tabs-06`, `state_seo_faq/faq-site-faq-tabs-09`, `state_seo_faq/faq-page-deckvspatio-01`, `state_seo_faq/faq-page-deckvspatio-02`, `state_seo_faq/faq-page-deckvspatio-06`, `state_seo_faq/faq-page-deckvspatio-07`, `state_seo_faq/faq-page-deckvspatio-08`, `state_seo_faq/faq-page-deckvspatio-09`, `state_seo_faq/faq-page-deckvspatio-14`, `state_seo_faq/faq-page-directory-08`, `state_seo_faq/faq-page-directory-09`, `state_seo_faq/faq-page-directory-17`, `state_seo_faq/faq-page-rv-01`, `state_seo_faq/faq-page-rv-02`, `state_seo_faq/faq-page-rv-03`, `state_seo_faq/faq-page-rv-05`, `state_seo_faq/faq-page-rv-08`, `state_seo_faq/faq-page-rv-09`, `state_seo_faq/faq-page-rv-11`, `state_seo_faq/faq-page-rv-15`, `state_seo_faq/article-backyard-deck-ideas-on-budget-q1`, `state_seo_faq/article-how-to-build-ground-level-deck-step-by-step-q2`, `state_seo_faq/article-how-to-build-ground-level-deck-step-by-step-q5`, `state_seo_faq/article-how-to-build-ground-level-deck-q4`

#### price-not-live (10)
`review/review-074`, `review/review-landing-07`, `state_seo_faq/faq-page-directory-03`, `state_seo_faq/faq-page-financing-11`, `state_seo_faq/article-decorate-new-deck-q3`, `state_seo_faq/article-deck-design-ideas-backyard-q3`, `state_seo_faq/article-modular-decking-system-worth-it-q1`, `state_seo_faq/article-backyard-deck-ideas-on-budget-q2`, `state_seo_faq/article-deck-vs-patio-guide-q1`, `state_seo_faq/article-does-a-deck-add-value-to-your-home-q1`

#### source-missing (1)
`review/review-027`

#### city-order-differs (2)
`city_seo_state/new-york`, `city_seo_state/california`

#### duplicate-caption (2)
`customer_video/video-01`, `customer_video/video-02`
