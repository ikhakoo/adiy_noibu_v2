# Content fixes: applied to the live A-DIY store

Run: `content-fixes-apply`, 2026-12-15, from about 22:27 to 23:01 UTC. Source: `drafts/` (169 rows) plus `drafts/variables/*.json`.
Approval: the owner said "yes to both store writes".

## Counts

| File | Rows | Applied | Skipped | Failed |
|---|---|---|---|---|
| 01-products.md | 75 | 75 | 0 | 0 |
| 02-articles.md | 47 | 41 | 6 | 0 |
| 03-pages-policies.md | 20 | 17 | 3 | 0 |
| 04-composite-metafields.md | 11 | 11 | 0 | 0 |
| 05-metaobjects.md | 16 | 16 | 0 | 0 |
| **Total** | **169** | **160** | **9** | **0** |

For every write:
- the live value was re-read just before writing, and the old text matched the draft exactly once for each row;
- the full old value went to rollback;
- the record was read back after the write and was byte-identical to the intended value.

No row was skipped because the live text had changed since drafting.

## Skipped (not applied on purpose: out of scope)
- 81: the "Footings / Deck Blocks" table label in the `diy-outdoor-platform-deck-guide` article. The draft marks it as a suggestion for the owner to decide.
- 95: "About 3 weeks from decision to completion" in the `does-a-deck-add-value-to-your-home` article. Also a suggestion; "Under 2 weeks" was kept.
- 117–120: the TEST 1 and TEST 2 draft articles (body and summary). Editing or deleting them is the owner's decision.
- 140–142: the optional page-title suggestions for `faq`, `free-design-consultation` and `why-a-diy`. Only the two definite titles were applied: about-us is now "About Us" and dc-ty-page is now "Thank You".

## Flagged only, left for an owner decision (not applied)
- Deposit terms: the "[DATE]" and "[April 30, 2027]" placeholders.
- Refund policy: the 20% restocking fee and return freight. The legal and policy pages were flagged only.
- The "$5,500" article claim was left as-is. Row 92 ("$199 standard shipping") was applied.
- "Tool-Free Assembly" in the `pvc-vs-composite-decking` article.
- "cuts were made before shipping" in the `how-to-build-ground-level-deck` article.
- The steps SEO line "Ships free with your deck kit" was kept.
- Customer testimonials that say "pre-cut" were left as the customers wrote them (e.g. the Holland M. quote on how-to-build-your-own-deck).
- Theme sections were not touched.
- The customer video-02 caption.
- Some 04 rows were marked UNSURE but were approved and applied: "Premium Grade 1", the substructure text, and the 3D app card.
- The other composite product copies still have no `spec_cards` / `included` metafields.
- Handles were not renamed. This includes the product_badge "grade-1-treated-kilin-dried-lumber".

## Created (04)
- 4 content_card metaobjects:
  - product-specs-composite-01: 947419709462
  - product-specs-composite-02: 947419742230
  - product-included-composite-01: 947419774998
  - product-included-composite-02: 947419807766
- `custom.spec_cards` and `custom.included` were set on Product 10482443714582. Existing wood cards were reused by reference, as drafted.

## Incident (fixed)
An early productUpdate sent `seo{description}` without the title. This set seo.title to null on 4 products: 15252726022166, 15266649866262, 15256041488406 and 10482443714582. The titles were restored right away from rollback, and a read-back confirms all 4 show their original titles. It is logged as op `incident`.

## Note (not from this run)
The run log has a separate `delete-test-articles` run at 22:40 UTC. It deleted three unpublished articles: Test, TEST 1 and TEST 2. This run did not delete anything.

## Files
- Rollback: `/home/user/wireframe/import/rollback/20261215T222726Z/` (75 JSON files: id, field, full old value).
- Log: `/home/user/wireframe/import/run-log.jsonl`, lines with `"run": "content-fixes-apply"` (79 lines).

## Spot-check (5 random rows, live text after the run)
- 115, article `transform-your-backyard-…` summary: "With engineered materials and clear instructions, you can build a custom deck in a weekend"
- 139, page `dc-ty-page` title: "Thank You"
- 104, article `backyard-deck-ideas-on-budget` body: "a 25-year warranty on the composite boards and a 5-year structural warranty."
- 30, product `a-diy-composite-deck-kit-split-payments`: "Engineered kiln-dried substructure (joists, beams, framing)"
- 83, article `diy-outdoor-platform-deck-guide` body: "Moderate (or very low with an engineered kit)."

In each one the new text appears once and the old text does not appear.
