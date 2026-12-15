# Location data: seed → live metafields / metaobjects (import plan only)

Written by the location build agent (branch `build/location`) on 2026-12-15. **No store was contacted.** This is a plan, to be run (or turned into GraphQL) after someone reads the live definitions.
It complements the metaobject package in this folder (`README.md`, `entries/city_seo_state.jsonl`, `entries/state_seo_city.jsonl`, `entries/state_seo_faq.jsonl`, `assignments.json`). That package already covers the **metaobject entries**. This file covers what it leaves out (`stateall_text_not_imported_here`): the **page metafields** (`state_seo.*`, `city_seo.*`) that the new templates read, plus how each seed field lands.

Templates (theme branch `build/location`): `page.deck-builders-near-me`, `page.state-seo` (one template for all 48 lower states), `page.city-seo` (one template for all 100 cities), `page.tracking` (no data import; the order tracker worker is reused).

## 1. Rules

- **Reuse live keys.** Every key below already exists on the live theme (checked against `adiy_noibu_v2 origin/main` sections/templates), except the ones marked **NEW**.
- **Empty → hidden.** A permit, climate, cities or FAQ section whose data is empty does not render. Do not fill gaps with made-up permit or climate facts. Leave the field empty.
- **Tokens.** Text may contain `[state]`, `[abbr]`, `[city]`, `[city_state]`. The theme replaces them (snippet `token-replace`). Seed template strings use `{{ n }}` / `{{ a }}`: convert them to `[state]` / `[abbr]` on import.
- **Handles.**
  - State page: `deck-builders-<state-handle>` (e.g. `deck-builders-new-york`).
  - `city_seo_state` entry: bare `<state-handle>` (`new-york`). The state template finds it with `page.handle | remove: 'deck-builders-'`.
  - City page: `deck-builders-<city>-<abbr>` (e.g. `deck-builders-buffalo-ny`).
- **Template suffix.** State pages use `state-seo`. City pages use `city-seo`. The directory page keeps `deck-builders-near-me`.

## 2. States: `seed/states.json` (50 entries, 48 with delivery)

| Seed field | Target | Notes |
|---|---|---|
| `name`, `abbreviation`, `region`, `handle` | `city_seo_state` entry `name`, `abbreviation`, `region`, `page` (Page ref) | Already in `entries/city_seo_state.jsonl`. |
| `directory_tile.delivery_available` | `city_seo_state.delivery_available` | **AK and HI are false.** The directory tile shows "not available"; no state page is linked. |
| `directory_tile.sub` ("Buffalo · Brentwood + 8 more") | built by the theme from `city_seo_state.cities` | Do not import the text. `location-directory` builds it from the first two cities plus the count. |
| `directory_tile.pill` ("10 city guides") | built by the theme (count of cities with a page) | Not imported. |
| `popular_chip` | Admin menu **`popular-states`** (NEW menu) | The hero `chips` block reads a link list. Add one link per state where `popular_chip` is set, in seed order. |
| `stateall.intro` | `state_seo.hero_intro` (rich text) | Hero paragraph. |
| `stateall_template_strings.h1` | `state_seo.hero_heading` | Convert to `Deck Builders in [state]: [abbr] Deck Costs, Permits and a Faster Way to Build`, or leave empty and set the template default once. |
| `stateall.cities_intro` | `state_seo.cities_intro` (**multi-line plain text** live) | `location-cities` intro. Import plain text, not rich-text JSON. |
| `stateall.permit_lead` | `state_seo.permits_lead` (**multi-line plain text** live) | Permits section shows when `permits_lead` or `permits_body` has text. Import plain text. |
| `stateall.building_office` | none (no field) | ⚠ Not shown by any drawn section. Keep it for a future `permits_callout` only if the copy team writes the sentence; do not generate one. |
| `stateall.city_guides` | `city_seo_state.cities` (list of **`city_seo_city`** live) | Live already for the 10 states with an entry; the import does not rewrite them (single pass, no cycle). |
| `full_page.*` (only **New York** and **California**) | the remaining `state_seo.*` keys, see §2.1 | The other 46 states get only the StateAll fields above. Their other sections fall back to the template text, or hide when empty (permits, cities, FAQ). |
| `full_page.faq_group_id` | `state_seo.faq` (list of `state_seo_faq`) | In `assignments.json`. |
| `full_page.cities_grid` | `state_seo.cities` (list of `state_seo_city`) | The section shows `city_seo_state.cities` first, then extra `state_seo.cities` entries without duplicate names. "Load more cities" appears after 10. NY holds **67** live; the theme reads the page metafield list directly (not the 50-capped section setting). |
| `full_page.testimonial` | `state_seo.quote_text`, `state_seo.quote_attribution` | |

### 2.1 `state_seo.*` keys read by `page.state-seo` (all live keys)

`hero_heading`, `hero_intro`, `hero_image` (`hero_image_alt` exists live but the new hero has no alt binding: see report).
`ways_heading`, `way_1..3_title`, `way_1..3_text`.
`contractor_heading`, `contractor_intro`, `panel_1..3_title`, `panel_1..3_items`, `panel_1..3_note`.
`questions_heading`, `questions_items`.
`permits_heading`, `permits_lead`, `permits_body`, `permits_callout`, `permits_card_heading`, `permits_questions`, `permits_city_heading`, `permits_city_text`.
`quote_text`, `quote_attribution`.
`cities_heading`, `cities_intro`, `cities`, `cities_footnote`.
`faq`, `cta_heading`, `cta_text`, `region_name`.

For NY and CA, take the values section by section from `full_page.sections` (verbatim; keep the seed's typos and flag them, do not fix them).

## 3. Cities: `seed/cities.json` (100 entries)

| Seed field | Target | Notes |
|---|---|---|
| `name`, `state_abbreviation`, `handle` | `state_seo_city` entry `name`, `link`, `page_handle`, `state` | Already in `entries/state_seo_city.jsonl`. |
| (page) | Page `deck-builders-<city>-<abbr>`, suffix `city-seo`, metafields `city_seo.city_name` = `name` and `city_seo.state` = `city_seo_state` ref | `city_seo.state` drives the breadcrumb, `[state]` and the sibling list. The theme also accepts a plain state handle string. |
| `cityall.hero_intro` | `city_seo.hero_intro` | |
| `cityall.permit_rule_of_thumb` | `city_seo.permits_rule` | The city "quick check" box shows only when `permits_rule` or `permits_note` is set **and** the section's quick-check setting is on. ⚠ The thresholds in the drawn copy (30 in., 200 sq ft) are New York rules. Use them only on NY cities. |
| `cityall.delivery` | `city_seo.service_intro` | "Deck Kit Delivery Across [city]" section, siblings mode. |
| `cityall.image` | `city_seo_city.image` (+ `image_alt`) | All 100 live `city_seo_city` entries already have an image: not imported. |
| `stateall_city_guide_position` | order inside `city_seo_state.cities` | |
| `directory_teaser_position` | order inside `city_seo_state.cities` (the first two give the tile teaser) | |
| `full_page.*` (only **Buffalo** and **Albany**) | the remaining `city_seo.*` keys, see §3.1 | The other 98 cities keep the template text. Their climate and city-permit sections stay **hidden**. |

### 3.1 `city_seo.*` keys read by `page.city-seo` (all live keys)

- **Hero:** `hero_eyebrow`, `hero_heading`, `hero_intro`, `hero_image`.
- **Builders:** `builders_heading`, `builders_intro`, `option_1..3_title/text/image`, `questions_heading`, `questions_items`, `panel_image`, `review_text`, `review_author`.
- **Climate** (`location-climate`):
  - `climate_heading`, `climate_intro`, `climate_image`, `climate_image_tag`;
  - `climate_cards` JSON `[{icon,title,text}]` (4 maximum);
  - `climate_stats` JSON `[{icon,value,label}]`;
  - `season_image`, `season_heading`, `season_text`;
  - `seasons` JSON `[{months,title,text}]`.
- **How it works:** `how_heading`.
- **Permits** (`location-permits`, city layout):
  - `permits_heading`, `permits_intro`, `permits_rule`, `permits_note`;
  - `jurisdictions_heading`, `jurisdictions` JSON `[{tag,title,text}]`, `jurisdiction_images` (files, same order);
  - `process_heading`, `process_steps` JSON `[{icon,title,text}]`;
  - `permit_questions` (one per line).
- **Service area:** `service_heading`, `service_intro`, `service_cities` (fallback list when the state entry has no cities).
- **FAQ and CTA:** `faq_heading`, `faq`, `cta_heading`, `cta_text`.

The JSON icon names the theme can draw today are `check`, `info`, `truck`, `shield`, `tool`, `map-pin`, `phone`, `lock` and `alert`. Others (`snowflake`, `thermometer`, `droplet`, `calendar`, `ruler`) fall back to `info`/`check` until the foundation adds them.

## 4. Order of work

1. Read the live definitions (read-only). Then run the metaobject package in `README.md` (definitions, `city_seo_state` pass 1, `state_seo_city`, `city_seo_state` pass 2).
2. Create or adjust the 48 state pages and 100 city pages: handle, template suffix, `city_seo.state` / `city_seo.city_name`.
3. Write the page metafields from §2/§3. NY, CA, Buffalo and Albany get full copy. All others get only the StateAll/CityAll fields.
4. Create the `popular-states` menu.
5. Spot-check in the theme preview: NY, CA, one StateAll-only state, Buffalo, one CityAll-only city, and AK.

## 5. Open points

- Existing live `state_seo_city` handles and values are unknown. Upsert by handle could overwrite curated entries, so diff first.
- City pages that already exist live may hold richer `city_seo.*` values than the seed. Never blank a live value with an empty seed field.
- `hero_image_alt` (live) has no target in the new hero (request filed to the foundation/company agents).
- The review count on the directory hero ("1,137") differs from the global review count. The copy team decides which one to show.

## Live check notes (2026-12-15)

- City FAQ key is **`city_seo.faq`** (state: `state_seo.faq`). NY, CA, Buffalo and Albany already hold their FAQ entries.
- `state_seo.answer_summary`, `permits_official_url`, `permits_official_label`, `permits_reviewed_date`, `nearby_states` exist on the NY page without definitions. The theme (build/live-data) renders the official link + reviewed date in the permits section and `nearby_states` as chips under the city cards; `answer_summary` has no wireframe slot.
