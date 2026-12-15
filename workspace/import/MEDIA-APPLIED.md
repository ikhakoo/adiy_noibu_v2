# Metaobject media: applied (2026-12-15, run `media-apply`)

Source: `import/media-proposals.md`. The store owner approved this ("yes to both store writes"). Only empty file-reference fields were filled. No text fields, themes or files were changed. No file was uploaded, renamed or deleted.

- Rollback: `import/rollback/media-20261215T222719Z/` holds `batch-0.json` … `batch-4.json`, one per write batch. Each file is the read taken just before its write: record id, handle, updatedAt and each target field's old value (all `null`). `applied-plan.json` lists every field, the file and the value written. To undo a field, run `metaobjectUpdate` with the field set to `""`, which clears it.
- Log: `import/run-log.jsonl`, lines with `"run": "media-apply"`. There are 85 `metaobjectUpdate` lines (one per field) and 1 closing `verify` line.

## Checks

1. Every file GID (62 distinct) was read with `nodes(ids:)` before any write. All exist in Files with `fileStatus: READY`. Each name matches the proposal: `Video.filename` for videos, the URL basename for images. Review photo names were turned into GIDs with exact `files(query:"filename:…")` lookups. The `.webp` copies were used, as named in the proposal.
2. Each batch was re-read immediately before its write. The write was blocked unless every target field was empty.
3. Each batch was written with one aliased `metaobjectUpdate` per record. There were 0 `userErrors`.
4. Each batch was then read back with a separate query. All 85 values match the plan.

## Counts

| Type | Records | Fields applied | Skipped (field not empty) | Failed |
|---|---|---|---|---|
| customer_video | 15 | 16 (15 `video`, plus `poster` on video-02) | 0 | 0 |
| content_card | 13 | 13 `image` | 0 | 0 |
| deck_size_page (material pages) | 2 | 3 (`wood-material` xl_image + kit_image, `composite-material` kit_image) | 0 | 0 |
| review | 53 | 53 (32 `photos` as one-item lists, 21 `video`) | 0 | 0 |
| **Total** | **83** | **85** | **0** | **0** |

The client chose video-02's file: `truck video.mp4` (`gid://shopify/Video/56037687754774`), with poster `truck_ss.png` (`gid://shopify/MediaImage/56037688082454`).

## Not applied (by design: no proposal, or the proposal needs a decision)

- **deck_size_page `hero_image` on all 24 size entries**: the proposal rates this *medium*. The same wood photo (`sdp-real-wood-lounge-umbrella.jpg`) would also appear on composite sizes, and the proposal says leaving the field empty is acceptable. **Needs a decision.**
- **deck_size_extra `layers_image` (26)**: the proposal says it is not needed because the section setting on both templates wins.
- **deck_size_extra `card_image` (26)**: no proposal. The card falls back to hero, then variant, then product image.
- **content_card `material-*-layer-*`, `material-*-step-*`, `product-specs-*`**: no proposal, because the live site had no per-item image.
- **customer_video `poster`, except video-02**: the proposal says to leave these empty (the card uses the video preview).
- **review `poster`, and the text-only reviews including `review-landing-01…09`**: the proposal says to leave these empty or that there is nothing to set.
- **Unmatched live video `gid://shopify/Video/56034725199894`** (card 16): no entry, per the proposal.
- **Section 5 types** (`deck_use_case`, the city and state SEO card images, `product_badge`, `review_card`, `swatch`, `shopify--color-pattern`): not proposed.

## Still open (outside this run)

- video-02's `title` and `caption` are still a copy of video-01's and do not describe the truck video. This is a text fix for the content agent and was not touched here.
