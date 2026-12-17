# CONTENT2 — drafted content written to the store (2026-12-16)

Run id: `content2` (81 lines appended to `run-log.jsonl`). Rollback: `rollback/content2-20261216T112238Z/before-and-plan.json`
(every target's value before the write, all empty/absent, plus the planned values and the definition's field list before the change).

## Counts

| What | Records | Field writes | Result |
|---|---|---|---|
| `deck_size_extra.fit_heading` | 22 size entries | 22 | written, read back OK |
| `deck_size_extra.timeline_intro` | same 22 | 22 | written, read back OK |
| `deck_size_extra.eyebrow` | same 22 | 22 | written, read back OK |
| Product `custom.spec_cards` (list.metaobject_reference) | 6 products | 6 | written, read back OK |
| Product `custom.included` (list.metaobject_reference) | same 6 | 6 | written, read back OK |
| `deck_size_extra.short_name` (new field) | wood-material, composite-material | 2 | written, read back OK |
| Definition change | `deck_size_extra` | 1 | field added |
| **Total** | 30 records + 1 definition | **81** (80 field values + 1 definition change) | 0 errors |

Size entries (22): wood 6x12, 6x16, 6x20, 8x12, 8x16, 8x20, 12x18, 12x20, 12x24, 12x28, 16x16, 16x20, 16x24, 16x28;
composite 12x16, 12x20, 12x24, 12x28, 16x16, 16x20, 16x24, 16x28 (`<material>-<WxL>-seo`).
Each got exactly the three planned fields in one `metaobjectUpdate` (only those keys sent); every other field read back unchanged.
"What Can You Fit on a 8×12 / 8×16 / 8×20 Deck?" were written as on the live site ("a 8×…").

Products (reusing the main kits' `content_card` references, no new text):
- wood → main wood kit's references: `250-pressure-treated-kiln-dried-wood-deck-kit`, `pressure-treated-kiln-dried-wood-deck-kit-split-payments`, `pressure-treated-kiln-dried-wood-deck-kit-balance-payment`
- composite → main composite kit's references: `250-a-diy-composite-deck-kit`, `a-diy-composite-deck-kit-split-payments`, `a-diy-composite-deck-kit-balance-payment`

Written with `metafieldsSet`, existing type `list.metaobject_reference`, `compareDigest: null` (succeeds only if the metafield still does not exist). No product SEO, title or other field was sent.

## Skipped

| Row | Reason |
|---|---|
| `a-diy-composite-deck-kit-testing-pdp` `custom.spec_cards` | testing copy, skipped by decision (still empty) |
| `a-diy-composite-deck-kit-testing-pdp` `custom.included` | testing copy, skipped by decision (still empty) |

No target was found non-empty: every field was re-read just before the write and was still empty.

## Field definition change

`deck_size_extra` (`gid://shopify/MetaobjectDefinition/258472607766`): `metaobjectDefinitionUpdate` with one
`create`: key `short_name`, name "Short name", `single_line_text_field`, not required. Now 12 fields; the 11 existing fields are unchanged.
Values: `wood-material` = "Pressure-Treated"; `composite-material` = "Composite" (the live short name: a-diy.com
uses "How Is an A-DIY Composite Deck Built?", "Composite deck kit specifications"; analysis/03-shop.md lines 296, 304, 424).
Rollback: remove the field (deletes its 2 values).

## Theme (worktree /home/user/wt/content2, branch build/content2)

Commit **f3895d2** on top of 5484878 (not pushed or merged; nothing written to the store theme).
- `snippets/deck-tokens.liquid`: `[material]` = `dm.short_name`, else the material's `deck_size_extra.short_name` (via `deck-extra`, ds: dm), else the name.
- To keep the live H1, added token `[material_name]` (full name) and set the deck-material template H1 to `[material_name] Deck Kits`.
  Without it the material page H1 would have become "Pressure-Treated Deck Kits"; live is "Pressure-Treated Wood Deck Kits".
- Docs: deck-extra comment, size-grid heading info, README.

Preview check (temp copy of the fixtures with `short_name` added, rendered with the preview engine): wood material page and
12×12 / 8×12 wood size pages now match a-diy.com headings exactly ("Pressure-Treated Wood Deck Kits" H1, "Shop Pressure-Treated Deck Kits by Size",
"How Is a 12×12 Pressure-Treated Deck Built?", "Explore Other Pressure-Treated Deck Sizes", "Frequently Asked Questions About 12×12 Pressure-Treated Decks").
Composite pages are unchanged. 0 Liquid errors. With the stock fixtures (no `short_name`) the fallback still gives the old long name.
Checks: theme check valid (3 LiquidComplexity warnings in facets, image-with-text and multicolumn; these were already there), upload-validate 0 errors,
devnotes 0 gaps, settings-keys 0, palette 0, visible-if 0.

## For the owner

1. **Preview fixtures** live in /home/user/wireframe/preview/fixtures, not in the worktree, so they were not changed. To show the
   short name in the local preview, add `"short_name": "Pressure-Treated"` / `"Composite"` to the `wood-material` /
   `composite-material` entries of `deck_size_extra` in fixtures/metaobjects.json (and to its definitions block).
2. **Port 9624** was already in use by another preview server (an ed3 base theme), so this run used 9634 and stopped only its own server.
3. **Balance-payment pages** now have Product Details data. They render only once a theme that has the kit-inclusions section is live (the live theme snapshot does not read
   `custom.spec_cards` / `custom.included`). If the owner does not want the block on payment pages, remove the section from that template or clear the two metafields.
4. Optional grammar fix: the three "a 8×…" fit headings were kept as written on the live site.
5. Testing PDP was left empty.
