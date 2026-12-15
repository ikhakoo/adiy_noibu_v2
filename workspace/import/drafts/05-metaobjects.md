# 05 — Metaobject text (deck size pages, product badge)

> DRAFT ONLY — nothing below has been run. Source: live Admin API read on 2026-12-15 (read-only queries).
> Each mutation sends the **whole** field value; re-read the record right before running and abort if the
> live value no longer matches the "current" text (someone may have edited it since).

Scanned on 2026-12-15 for the client's final decisions (warranty 5-year structural + 25 years on composite boards; joists 2 x 8; "Kiln Dried"): metaobject types `content_card` (37), `deck_size_page` (26), `deck_size_extra` (26), `deck_faq` (131), `product_badge` (4), `faq_category` (12), `shopify--knowledge-base-fact` (8), `deck_use_case` (first 100 of 166), `city_seo_city` (100), `city_seo_state` (50), `review_card` (38), `state_seo_faq` (first 100 of 1,778), `state_seo_city` (first 100 of 588).
Everything else already matches: wood = "5-year structural warranty", composite = "25-year warranty on the composite boards" (+ "5-year structural warranty"), joists "2×8" / "2 x 8". Only the entries below disagree. `state_seo_faq` / `state_seo_city` / `deck_use_case` were sampled, not read in full.
Each mutation sends only the changed field (the field's full new value).

## deck_size_page `xl_text` — composite cross-sell on the 15 wood size pages

**Change 1** — warranty: structure is 5 years, not 25; wording = the store's own 'wood-material' entry

Current (exact):
```html
25-year warranty on the structure and boards.
```
Proposed:
```html
25-year warranty on the composite boards.
```

| Entry | GID | Current (exact) |
|---|---|---|
| `wood-12x12-seo` | `gid://shopify/Metaobject/598875439126` | [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-12x18-seo` | `gid://shopify/Metaobject/599133323286` | 12x12 from [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-12x20-seo` | `gid://shopify/Metaobject/599133421590` | [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-12x24-seo` | `gid://shopify/Metaobject/599133487126` | [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-12x28-seo` | `gid://shopify/Metaobject/599140499478` | [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-16x16-seo` | `gid://shopify/Metaobject/599140630550` | [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-16x20-seo` | `gid://shopify/Metaobject/599140761622` | [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-16x24-seo` | `gid://shopify/Metaobject/599149314070` | [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-16x28-seo` | `gid://shopify/Metaobject/599149346838` | [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-6x12-seo` | `gid://shopify/Metaobject/599149543446` | 12x12 from [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-6x16-seo` | `gid://shopify/Metaobject/599158226966` | 12x12 from [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-6x20-seo` | `gid://shopify/Metaobject/599158292502` | 12x12 from [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-8x12-seo` | `gid://shopify/Metaobject/599158390806` | 12x12 from [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-8x16-seo` | `gid://shopify/Metaobject/599166976022` | 12x12 from [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |
| `wood-8x20-seo` | `gid://shopify/Metaobject/599167074326` | 12x12 from [twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the structure and boards. Same engineered frame, same weekend build. |

Mutation (one per entry; variables in `variables/metaobject-update-<handle>.json`):
```graphql
mutation UpdateMetaobjectText($id: ID!, $metaobject: MetaobjectUpdateInput!) {
  metaobjectUpdate(id: $id, metaobject: $metaobject) {
    metaobject { id handle }
    userErrors { field message code }
  }
}
```
Example (`variables/metaobject-update-wood-12x12-seo.json`):
```json
{
  "id": "gid://shopify/Metaobject/598875439126",
  "metaobject": {
    "fields": [
      {
        "key": "xl_text",
        "value": "[twin_price] · Amazon Gray or Forest Wood · stain and fade resistant · 25-year warranty on the composite boards. Same engineered frame, same weekend build."
      }
    ]
  }
}
```

## product_badge `text`

**Change 1** — spelling: Kiln Dried

Current (exact):
```html
Treated & Kilin Dried Lumber
```
Proposed:
```html
Treated & Kiln Dried Lumber
```

| Entry | GID | Current (exact) |
|---|---|---|
| `grade-1-treated-kilin-dried-lumber` | `gid://shopify/Metaobject/532804698134` | Treated & Kilin Dried Lumber |

Mutation (one per entry; variables in `variables/metaobject-update-<handle>.json`):
```graphql
mutation UpdateMetaobjectText($id: ID!, $metaobject: MetaobjectUpdateInput!) {
  metaobjectUpdate(id: $id, metaobject: $metaobject) {
    metaobject { id handle }
    userErrors { field message code }
  }
}
```
Example (`variables/metaobject-update-grade-1-treated-kilin-dried-lumber.json`):
```json
{
  "id": "gid://shopify/Metaobject/532804698134",
  "metaobject": {
    "fields": [
      {
        "key": "text",
        "value": "Treated & Kiln Dried Lumber"
      }
    ]
  }
}
```

Note: the badge's handle `grade-1-treated-kilin-dried-lumber` also has the misspelling. Handles are internal (not shown to shoppers) and may be referenced by the theme, so it is not changed.
