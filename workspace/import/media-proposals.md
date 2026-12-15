# Metaobject media: mapping proposals (build/media, 2026-12-15)

**Nothing here has been written to the store.** These are proposals for metaobject file fields (store data) for your review. The theme setting values that build/media did set are in the `build/media` commit. Every file named below was confirmed to exist in Content › Files with read-only Admin GraphQL (`files` / `nodes`) on 2026-12-15. Each mapping copies what the LIVE theme (`adiy_noibu_v2` `origin/main`) shows for the same item.

To apply after review: Admin › Content › Metaobjects › (type) › (entry), pick the file; or one `metaobjectUpdate(id, metaobject: {fields: [{key, value}]})` per entry. A `file_reference` value is the file GID; a `list.file_reference` value is a JSON array of GIDs.

Confidence: **high** = same item by title, author or position on the live site; **medium** = same purpose, but the live site used one shared image; **none** = no proposal.

## 1. customer_video (15 entries): `video`

Source: live home page `video_carousel_Fe9ewP` (the same 16 cards are on live `collection.deck-material.json` and `collection.deck-size-master.json`). The entries' titles and captions were written from these videos' captions, so each matches one file by its text. All 15 have an empty `video` and `poster` today.

`poster`: leave empty. The live cards set no poster except the truck card. `snippets/video-card.liquid` falls back to the video's own preview image when `poster` is blank.

| Entry | Title | Proposed `video` file | GID | Confidence |
|---|---|---|---|---|
| video-01 | Built solo in about six hours, six weeks postpartum | `I built this entire @decks by myself… six weeks postpartum in about 6 hours! The best part This .mp4` | `gid://shopify/Video/56033862385686` | high |
| video-02 | (same title and caption as video-01) | `truck video.mp4` (poster `truck_ss.png`) | `gid://shopify/Video/56037687754774` (poster `gid://shopify/MediaImage/56037688082454`) | client's call |
| video-03 | A 12x20 deck kit that goes together like Lego | `This project got a billion times easier… @decks 12x20 deck kit was like building a Lego set. So .mp4` | `gid://shopify/Video/56033862287382` | high |
| video-04 | Why we finally added a deck | `Comment “deck” and I’ll send you the deets & a discount code! 😍We totally needed a deck to make.mp4` | `gid://shopify/Video/56033862221846` | high |
| video-05 | A deck built in two days | `We built a deck in TWO DAYS!!! 🤯 If you’re in the market for a new deck, check out A-DIY @decks.mp4` | `gid://shopify/Video/56033862189078` | high |
| video-06 | Creating a dream backyard with a kit shipped to the door | `Creating my DREAM backyard with the help from A-DIY @decks and their custom, ship to your door, .mp4` | `gid://shopify/Video/56033862025238` | high |
| video-07 | A DIY deck walkway for better backyard flow | `DIY deck walkway ✔️One of the biggest goals for our backyard makeover has been creating better f.mp4` | `gid://shopify/Video/56033862320150` | high |
| video-08 | From overgrown patio to deck extension | `From overgrown patio area to deck extension! As easy as 1,2,3 thanks to @decks. Their deck kits .mp4` | `gid://shopify/Video/56033862090774` | high |
| video-09 | Almost hired a contractor, built it instead | `✨Follow + Type YES DIY and I’ll DM you a link  I almost hired a contractor to build our deck, un.mp4` | `gid://shopify/Video/56033862058006` | high |
| video-10 | A 16x20 deck that transformed a backyard | `✨ One project completely transformed our backyard.We partnered with @decks to build this 16x20 c.mp4` | `gid://shopify/Video/56033862352918` | high |
| video-11 | A finished deck that looks the part | `Our new deck is finally done thanks to A-DIY @decks 🤍✨I wanted something that looked beautiful .mp4` | `gid://shopify/Video/56033862254614` | high |
| video-12 | Satisfying to assemble, and the result shows | `Had a great time assembling my new deck by @decks! So satisfying and the results are amazing! So.mp4` | `gid://shopify/Video/56033862156310` | high |
| video-13 | A deck kit customized to 18 x 28 feet | `We got the deck kit from @decks and customized it to be 18x28 ft and we havent gotten to it yet.mp4` | `gid://shopify/Video/56033862123542` | high |
| video-14 | A-DIY deck built for the Maker's Mark activation in Orlando | `We loved seeing our deck come to life for the Maker’s Mark activation in Orlando! If you’re in t.mp4` | `gid://shopify/Video/56033861992470` | high |
| video-15 | Another finished A-DIY deck | `Another A-DIYer officially in their deck era ✨Nothing better than happy customers, fresh lumber,.mp4` | `gid://shopify/Video/56033861959702` | high |

**video-02 — client decision (2026-12-15):** the client said either unmatched file is fine, so video-02 is set to `truck video.mp4` (`gid://shopify/Video/56037687754774`; card 1 on the live carousel, played there by CDN URL `…/8da1c0c9e7844c41b194c3f72f5bba72.mp4`) with `poster` = `truck_ss.png` (`gid://shopify/MediaImage/56037688082454`), as on the live card. This was the client's call, not a match by text. The other unmatched live video, card 16 `e96d071f82fe44dbb1c955b55dbc6f08.mp4` (`gid://shopify/Video/56034725199894`), stays without an entry. Still open: video-02's title and caption repeat video-01's and do not describe the truck video, so they need new text (not drafted here).

## 2. content_card: `image`

`sections/kit-inclusions.liquid` shows `item.image` (48 px on the PDP "What's Included", 67 px in the material/size "In the crate"); it does not read `icon`. All 37 content_card entries have empty `image` and `icon` today.

| Entry | Title | Proposed `image` file | Live source | Confidence |
|---|---|---|---|---|
| product-included-01 | Engineered Lumber Parts | `Feat-Icon_8aaa5ffc-9318-4b50-8bc2-b68bbb0b633c.png` | product.json `product_details_specs_ffcgeN` › `included_item_KNEBcm.icon` | high |
| product-included-02 | Screw & Metal Brackets | `Picture_a8c6bc61-3422-4b88-8ed2-1ff0bd3e6db6.png` | same section › `included_item_4BVXzC.icon` | high |
| product-included-03 | Tuff Blocks | `Picture-1.png` | same section › `included_item_Qp8rKf.icon` | high |
| product-included-04 | 3D Instructional App | `Feat-Icon-1.png` | same section › `included_item_eWX9YV.icon` | high |
| material-wood-crate-01 | Engineered Wood Components | `Feat-Icon_8aaa5ffc-9318-4b50-8bc2-b68bbb0b633c.png` | deck-material / deck-size-master `kit` › `wood_lumber.icon` | high |
| material-wood-crate-02 | Structural Hardware | `Picture_a8c6bc61-3422-4b88-8ed2-1ff0bd3e6db6.png` | `kit` › `brackets.icon` | high |
| material-wood-crate-03 | Deck Foundation | `Picture-1.png` | `kit` › `tuff.icon` | high |
| material-wood-crate-04 | Assembly Instructions | `Feat-Icon-1.png` | `kit` › `app.icon` | high |
| material-composite-crate-01 | Composite Deck Boards | `composite_boards-removebg-preview.png` | `kit` › `comp_boards.icon` | high |
| material-composite-crate-02 | Engineered Frame Lumber | `Feat-Icon_8aaa5ffc-9318-4b50-8bc2-b68bbb0b633c.png` | `kit` › `comp_frame.icon` | high |
| material-composite-crate-03 | Structural Hardware | `Picture_a8c6bc61-3422-4b88-8ed2-1ff0bd3e6db6.png` | `kit` › `brackets.icon` | high |
| material-composite-crate-04 | Deck Foundation | `Picture-1.png` | `kit` › `tuff.icon` | high |
| material-composite-crate-05 | Assembly Instructions | `Feat-Icon-1.png` | `kit` › `app.icon` | high |

GIDs: `Feat-Icon_8aaa5ffc…png` = `gid://shopify/MediaImage/55333402214422`, `Picture_a8c6bc61…png` = `…/55333402279958`, `Picture-1.png` = `…/55333402312726`, `Feat-Icon-1.png` = `…/55333402247190`, `composite_boards-removebg-preview.png` = `…/35639605723158`.

The four `Feat-Icon*` / `Picture*` files are in the launch-day rename batch (`docs/LAUNCH-RUNBOOK.md` §2, rows 2, 3, 6, 7). A file_reference stores the GID, not the name, so these values survive the rename and need no launch-day edit.

No proposal (the live site had no per-item image): `material-*-layer-01…05` (the live layers section shows one exploded image, now set on the section), `material-*-step-01…04` (live timeline had no images), `product-specs-01…06` (the live PDP shows one specs image, `responsive_image_png.png`, already set on the new `product_details` section).

## 3. deck_size_page and deck_size_extra

Today: the 24 size entries already have `xl_image` and `kit_image`; `hero_image` is empty on all 24 sizes; all 26 `deck_size_extra.card_image` and `layers_image` are empty.

| Entry | Field | Proposed file | GID | Live source | Confidence |
|---|---|---|---|---|---|
| deck_size_page `wood-material` | `xl_image` | `sdp-real-composite-gray-lounge.jpg` | `gid://shopify/MediaImage/73759519997974` | live deck-material `crosslink.image` (the 15 wood sizes already use this file) | high |
| deck_size_page `wood-material` | `kit_image` | `sdp-engineered-lumber-pieces.png` | `gid://shopify/MediaImage/73759402459158` | live deck-material and size-master `kit.image` | high |
| deck_size_page `composite-material` | `kit_image` | `sdp-engineered-lumber-pieces.png` | `gid://shopify/MediaImage/73759402459158` | same | high |
| deck_size_page, all 24 sizes | `hero_image` | `sdp-real-wood-lounge-umbrella.jpg` | `gid://shopify/MediaImage/73759519801366` | live size-master `hero.image`, one image for every size | medium: the live page also showed this wood photo on composite sizes. `size-hero` falls back to the variant/product image when blank, so leaving it empty is also acceptable |
| deck_size_extra, all 26 | `layers_image` | `sdp-exploded-deck-kit.jpg` | `gid://shopify/MediaImage/73759402491926` | live `layers.image` | not needed: build/media set this file on the `layers` section of both templates, and the section setting wins |
| deck_size_extra, all 26 | `card_image` | — | — | live size cards used product/variant images | none: `size-card` falls back to hero_image → variant image → product image |

## 4. review (112 entries): `photos` and `video`

All 112 review entries have empty `photos`, `video` and `poster` today. Entries `review-001` … `review-103` follow the live reviews wall (`sections.reviews` on live `collection.deck-material.json`, also on `collection.deck-size-master.json` and `collection.deck-material-hub.json`) block by block: entry N = live block N. Checked on authors (e.g. 004 Lori V., 044 Nader Sharif, 096 Cheryl G., 101 Keith W., 103 Steven S.) and on type (every live `image_review` is a `photo`/`screenshot` entry, every `video_review` a `video` entry). Text reviews (no media) are left out of the table. `review-landing-01…09` are text-only copies and need nothing.

`photos` is a list: set it to a one-item list with the file. `poster`: leave empty (live set none; the card uses the video preview).

| Entry | Author | Field | Proposed file | Confidence |
|---|---|---|---|---|
| review-004 | Lori V. | `photos` | `b19ef24e-604f-482b-ba58-7e221a219c69.jpg` | high |
| review-005 | Anthony V. | `photos` | `image_58.png` | high |
| review-010 | Brian H. | `photos` | `image_52.png` | high |
| review-011 | — | `photos` | `review_3.png` | high |
| review-012 | — | `photos` | `review_5.png` | high |
| review-013 | — | `video` | `VicenteReview_Captions.mov` (`gid://shopify/Video/55227415822358`) | high |
| review-014 | Victor Ainza | `photos` | `WhatsApp_Image_2026-09-10_at_20.06.38.jpg` | high |
| review-015 | — | `photos` | `Background_Border_Shadow.jpg` | high |
| review-016 | — | `video` | `Comment “deck” and I’ll send you the deets & a discount code! 😍We totally needed a deck to make.mp4` (`gid://shopify/Video/56033862221846`) | high |
| review-017 | — | `photos` | `review_4.png` | high |
| review-018 | — | `photos` | `review_7.png` | high |
| review-019 | — | `video` | `16 Home Carousel Video Portrait 1.mp4` (`gid://shopify/Video/51465050882070`) | high |
| review-020 | — | `video` | `I built this entire @decks by myself… six weeks postpartum in about 6 hours! The best part This .mp4` (`gid://shopify/Video/56033862385686`) | high |
| review-021 | — | `photos` | `review_6.png` | high |
| review-022 | — | `photos` | `review_1.png` | high |
| review-025 | — | `video` | `NaderReview_NoText.mov` (`gid://shopify/Video/55227415724054`) | high |
| review-026 | Rob C. | `photos` | `WhatsApp_Image_2025-09-11_at_10.45.30_3fba2d48.webp` | high |
| review-028 | — | `video` | `From overgrown patio area to deck extension! As easy as 1,2,3 thanks to @decks. Their deck kits .mp4` (`gid://shopify/Video/56033862090774`) | high |
| review-033 | Vicente B. | `photos` | `IMG_0566_1.webp` | high |
| review-034 | — | `video` | `16 Home Carousel Video Portrait 2.mp4` (`gid://shopify/Video/51465050914838`) | high |
| review-035 | — | `video` | `We loved seeing our deck come to life for the Maker’s Mark activation in Orlando! If you’re in t.mp4` (`gid://shopify/Video/56033861992470`) | high |
| review-040 | — | `video` | `Another A-DIYer officially in their deck era ✨Nothing better than happy customers, fresh lumber,.mp4` (`gid://shopify/Video/56033861959702`) | high |
| review-042 | Charly M. | `photos` | `WhatsApp_Image_2025-09-11_at_10.37.46_6d7298f1.webp` | high |
| review-044 | Nader Sharif | `photos` | `IMG_5631.webp` | high |
| review-047 | — | `video` | `PasadenaReview_NoText.mov` (`gid://shopify/Video/55227416117270`) | high |
| review-051 | Tal D. | `photos` | `WhatsApp_Image_2025-09-11_at_10.47.30_cf04d30f.webp` | high |
| review-053 | Michael B. | `photos` | `image_56.png` | high |
| review-055 | Monica W. | `photos` | `WhatsApp_Image_2025-09-11_at_10.49.19_4962fb08.webp` | high |
| review-056 | Steven M. | `photos` | `image_8349_7255ec6a-9c2b-4e2f-ac74-b7c6ab871e4f.png` | high |
| review-058 | Megan | `photos` | `WhatsApp_Image_2025-09-11_at_11.05.12_11aa0e6c_3680dc4a-c0ee-47f6-b135-bf2af2b8bd47.jpg` | high |
| review-060 | — | `video` | `reelUp_4tt3gvxgh0m1731437157245_original.mp4` (`gid://shopify/Video/51374730903574`) | high |
| review-062 | karen | `photos` | `WhatsApp_Image_2025-09-22_at_10.42.45_5384d9a4.webp` | high |
| review-063 | — | `video` | `DIY deck walkway ✔️One of the biggest goals for our backyard makeover has been creating better f.mp4` (`gid://shopify/Video/56033862320150`) | high |
| review-066 | — | `video` | `16 Home Carousel Video Portrait 3.mp4` (`gid://shopify/Video/51465050980374`) | high |
| review-069 | — | `video` | `✨Follow + Type YES DIY and I’ll DM you a link  I almost hired a contractor to build our deck, un.mp4` (`gid://shopify/Video/56033862058006`) | high |
| review-072 | Henry G. | `photos` | `image_8361_6b661a47-1c0f-474a-a201-77f06bb919bd.png` | high |
| review-074 | Imran K. | `photos` | `WhatsApp_Image_2025-09-11_at_11.24.10_d84eae16.webp` | high |
| review-077 | — | `video` | `Had a great time assembling my new deck by @decks! So satisfying and the results are amazing! So.mp4` (`gid://shopify/Video/56033862156310`) | high |
| review-079 | — | `video` | `Our new deck is finally done thanks to A-DIY @decks 🤍✨I wanted something that looked beautiful .mp4` (`gid://shopify/Video/56033862254614`) | high |
| review-081 | — | `video` | `This project got a billion times easier… @decks 12x20 deck kit was like building a Lego set. So .mp4` (`gid://shopify/Video/56033862287382`) | high |
| review-084 | Roy M. | `photos` | `WhatsApp_Image_2025-09-11_at_10.40.16_1d63bec2.webp` | high |
| review-085 | Greg P. | `photos` | `WhatsApp_Image_2025-09-11_at_10.42.29_122ab7f1.webp` | high |
| review-086 | — | `video` | `We got the deck kit from @decks and customized it to be 18x28 ft and we havent gotten to it yet.mp4` (`gid://shopify/Video/56033862123542`) | high |
| review-088 | John H. | `photos` | `WhatsApp_Image_2025-09-11_at_11.00.01_63f99c9e.webp` | high |
| review-089 | Gee A. | `photos` | `WhatsApp_Image_2025-09-13_at_21.31.41_2d8be7b1.webp` | high |
| review-091 | — | `video` | `✨ One project completely transformed our backyard.We partnered with @decks to build this 16x20 c.mp4` (`gid://shopify/Video/56033862352918`) | high |
| review-092 | — | `video` | `We built a deck in TWO DAYS!!! 🤯 If you’re in the market for a new deck, check out A-DIY @decks.mp4` (`gid://shopify/Video/56033862189078`) | high |
| review-094 | — | `video` | `Creating my DREAM backyard with the help from A-DIY @decks and their custom, ship to your door, .mp4` (`gid://shopify/Video/56033862025238`) | high |
| review-096 | Cheryl G. | `photos` | `image_8361.png` | high |
| review-098 | — | `photos` | `review_2.png` | high |
| review-100 | Shane M. | `photos` | `IMG_3028.jpg` | high |
| review-101 | Keith W. | `photos` | `image_57_1.png` | high |
| review-103 | Steven S. | `photos` | `WhatsApp_Image_2026-08-25_at_12.18.22_PM.jpg` | high |

Notes: several live photos are the `.webp` copies (`IMG_0566_1.webp`, `IMG_5631.webp`, `WhatsApp_Image_2025-09-…*.webp`); each exists in Files next to a `.jpg` original of the same name. Use the `.webp` (that is what the live site shows) or the `.jpg`; both are the same photo. `16 Home Carousel Video Portrait 1/2/3.mp4` and `reelUp_…original.mp4` are older uploads with no caption; they were on the live wall at these positions.

## 5. Not proposed

- `deck_use_case` (166): `image` is already set on all of the first 100 entries read; the other 66 were not read.
- `state_seo_city` / `city_seo_city` card images: not checked against the live site in this pass (no live theme file sets them; the live city/state pages read them from data).
- `product_badge`, `review_card`, `swatch`, `shopify--color-pattern`: not used for the media gaps in `docs/CONTENT-CHECKLIST.md`.
