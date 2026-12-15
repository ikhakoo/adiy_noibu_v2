# Store Files: rename plan (2026-12-15)

**Result: 0 files renamed.** Each file with an unclear name that the new theme (`restructure`) uses is also used by name in the **live theme** (`adiy_noibu_v2/main`, gid 236198330390, role MAIN). Renaming any of them would break the live site. Nothing was changed in Shopify, the live theme or git.

## Why a rename would break the live site

- Theme image settings store the file **name**, e.g. `"icon": "shopify://shop_images/Picture-1.png"`, not a file GID. `fileUpdate { filename }` keeps the GID but changes the name and the CDN URL (`/s/files/1/0456/9638/5046/files/<name>`). A setting that still holds the old name would then point at a file that no longer exists, and that block would show no image.
- `snippets/cart-drawer.liquid` on the live theme hard-codes a full CDN URL (`.../files/Untitled_design_32_png_0dfb3211-...png?v=1788216133`).
- The Admin API cannot rename videos. `fileUpdate.filename` works only on images and generic files, so the three `.mp4`/`.MOV` files can't be renamed with it.
- The live theme's checksums match `origin/main` for the files involved: product.json, page.tracking.json, page.state-seo.json, collection.deck-material.json, header-group.json, footer-group.json and cart-drawer.liquid. `index.json` and `settings_data.json` were edited live after the last sync, so the live site may use some of these files in more places than the list below shows.

## Files used by the new theme with unclear names: proposed name, status and where the live site uses them

| GID | Current name | What it is (alt text / context) | Proposed name | Status | Where the LIVE theme uses it by name |
|---|---|---|---|---|---|
| MediaImage/56050280988694 | ChatGPT_Image_Sep_30_2026_03_01_28_PM_1.png | "A-DIY Hub logo" | a-diy-hub-logo.png | UNSAFE | templates/page.tracking.json (logo_image) |
| MediaImage/55333402247190 | Feat-Icon-1.png | Icon for "3D Instructional App" (included list) | icon-included-3d-instruction-app.png | UNSAFE | collection.deck-material.json, collection.deck-size-master.json, product.250-products.json |
| MediaImage/55333402214422 | Feat-Icon_8aaa5ffc-9318-4b50-8bc2-b68bbb0b633c.png | Icon for "Engineered Lumber Parts" | icon-included-engineered-lumber.png | UNSAFE | collection.deck-material.json, collection.deck-size-master.json, product.250-products.json |
| MediaImage/55333590859798 | Group_1597879819.png | Material switch: Pressure Treated swatch | material-swatch-pressure-treated.png | UNSAFE | product.json, product.250-products.json, product.products-testing.json, product.split-payments.json (image_1) |
| MediaImage/55333590892566 | Group_1597879819_1.png | Material switch: Composite swatch | material-swatch-composite.png | UNSAFE | same 4 product templates (image_2) |
| MediaImage/55333402312726 | Picture-1.png | Icon for "Tuff Blocks" | icon-included-tuff-blocks.png | UNSAFE | collection.deck-material.json, collection.deck-size-master.json, 4 product templates |
| MediaImage/55333402279958 | Picture_a8c6bc61-3422-4b88-8ed2-1ff0bd3e6db6.png | Icon for "Screw & Metal Brackets" | icon-included-screws-brackets.png | UNSAFE | collection.deck-material.json, collection.deck-size-master.json, 4 product templates |
| MediaImage/55333636079638 | Untitled_design_32_png_1624df21-e928-4e67-9587-aa3c52112551.png | "Shop Pay logo" | logo-shop-pay.png | UNSAFE | product.json, product.250-products.json, product.products-testing.json, product.split-payments.json (logo_3) |
| MediaImage/55333636046870 | Untitled_design_32.png-1.png | "Klarna logo" | logo-klarna.png | UNSAFE | same 4 product templates (logo_2) |
| MediaImage/55333636112406 | Untitled_design_32.png-2.png | "Affirm logo" | logo-affirm.png | UNSAFE | same 4 product templates (logo_1) |
| MediaImage/55333704499222 | Untitled_design_32_png_f393bc2c-1b8e-45f6-9e17-3bc9f47c23e7.png | "Affirm logo" (financing strip) | logo-affirm-financing.png | UNSAFE | collection.json, list-collections.json, page.city-seo.json, page.state-seo.json, product.250-products.json (financing_logo / logo) |
| MediaImage/56036407869462 | image_51.png | "Smiling A-DIY customer support specialist wearing a headset" | support-specialist-headset.png | UNSAFE | sections/header-group.json (contact_icon), 4 product templates (avatar) |
| MediaImage/56034743517206 | magnific_remove-the-deck-underneat_rgwzURBxtc.png | "Elevated pressure-treated wood deck with railing and wide stairs behind a gray house" | elevated-wood-deck-railing-stairs.png | UNSAFE | collection.deck-material.json, collection.deck-size-master.json (+ a `_1.jpg` sibling on index.json, page.deck-vs-patio.json) |
| MediaImage/56034743549974 | magnific_remove-the-front-tree-and_dtvjtN9XSL.png | "Homeowner standing on a large composite deck built on a wooded slope" | composite-deck-wooded-slope.png | UNSAFE | same as above |
| MediaImage/55333402116118 | responsive_image_png.png | "Engineered A-DIY deck kit lumber pieces with notched joints" | deck-kit-lumber-notched-joints.png | UNSAFE | 4 product templates (specs_image) |
| Video/55298237104150 | 202606280055 (1).mp4 | Video card "Your Backyard Retreat" | backyard-retreat.mp4 | UNSAFE + the API can't rename videos | page.new-jersey.json, page.seo.json, product.json, product.250-products.json |
| Video/55298237169686 | 202606280055.mp4 | Video card "Made for Gathering" | made-for-gathering.mp4 | UNSAFE + the API can't rename videos | same as above |
| Video/55298237235222 | IMG_2698 2.MOV | Video card "Room to Reset" | room-to-reset.mov | UNSAFE + the API can't rename videos | page.new-jersey.json, page.seo.json, product.json, product.250-products.json, product.products-testing.json, product.split-payments.json |
| look up in Content > Files | fi_2400561.png | Feature icon "Real wood beauty" | icon-feature-real-wood.png | UNSAFE | collection.json, list-collections.json, page.city-seo.json, page.state-seo.json |
| look up in Content > Files | fi_2105376_9c708284-5876-4a16-ba6b-8371a1bbd753.png | Feature icon "Kiln-dried, pressure-treated lumber" | icon-feature-kiln-dried-lumber.png | UNSAFE | same 4 templates |
| look up in Content > Files | fi_5848780.png | Feature icon "Finish it your way" | icon-feature-finish-your-way.png | UNSAFE | same 4 templates |
| look up in Content > Files | fi_4497559.png | Feature icon "Ongoing maintenance required" / "Premium long-term ownership" | icon-feature-maintenance.png | UNSAFE | same 4 templates |
| look up in Content > Files | fi_4692414.png | Feature icon "Best for:" | icon-feature-best-for.png | UNSAFE | same 4 templates |
| look up in Content > Files | fi_9873586_24882e8a-3fbd-4785-a1f9-41caee37f7bf.png | Feature icon "Premium wood-inspired finish" | icon-feature-wood-look-finish.png | UNSAFE | same 4 templates + page.new-jersey.json, page.seo.json |
| look up in Content > Files | fi_17293052.png | Feature icon "Low-maintenance surface" | icon-feature-low-maintenance.png | UNSAFE | same 4 templates |
| look up in Content > Files | fi_11531296.png | Feature icon "Fade and splinter resistant" | icon-feature-fade-resistant.png | UNSAFE | same 4 templates |
| look up in Content > Files | fi_2394090.png | Feature icon "Lower upfront investment" | icon-feature-lower-cost.png | UNSAFE | same 4 templates |
| look up in Content > Files | magnific_just-need-same-icons-on-w_SyyQ4hvUb8_6.png | Feature icon "25-Year Warranty" | icon-feature-warranty.png | UNSAFE | header-group.json, collection.json, index.json, list-collections.json, page.city-seo.json, page.dc-ty-page.json, page.deck-vs-patio.json, page.faq.json, page.state-seo.json |

Added 2026-12-15: the 10 feature icons (`fi_*.png`, `magnific_just-need-same-icons-…png`) that the new theme uses in `collection.deck-kits.json`, `page.city-seo.json` and `page.state-seo.json`. The live theme (`origin/main`) uses them too, so they are UNSAFE until launch like the rest. Proposed names come from the feature each icon sits next to; check the image first.

`logotype.png` and `state-seo-*.png` already have clear names and are left as they are.

## Other store files with unclear names (not used by the new theme)

The Files search (`IMG_*`, `Screenshot*`, `ChatGPT*`, `*copy*`, `image_*`, `Group_*`, `Frame_*`, `Rectangle*`, `unnamed*`, `download*`, `Untitled*`) returns **more than 200 files**. Only 2 pages were read, and more results remain. They include about 50 `Image_Ratios_*`, about 30 `Image_fx_*`, about 40 `Group_1597879819*` / `Group_1597879820*`, `Frame_2147260*`, `Rectangle_46x`, `ChatGPT_Image_*`, `Screenshot_*`, and `IMG_*.heic`. The new theme does not use them, so renaming them does not help this build. Many are used by name in the live theme, for example `IMG_0566_1.*` and `IMG_5631.*` in index.json and the collection templates. Others may sit in page or article HTML, Klaviyo emails or ads as CDN URLs that this check can't see. **None were renamed.**

## Every file reference in the new theme

Generated 2026-12-15 from `build/editor2` (34 files, 90 references in templates, section groups and `config/settings_data.json`; no Liquid, CSS or JS file references a store file by name). A rename must update **every** row for that file in the same push. Re-run before launch, since other branches still edit templates:

```bash
grep -rnoE 'shopify://(shop_images|files/videos)/[^"]+' templates sections/*.json config/settings_data.json
```

| File (current name) | Refs | Where (template or group: section > block > setting) |
|---|---|---|
| `202606280055 (1).mp4` (video) | 3 | product.250-products.json, product.json, product.split-payments.json: `outdoor_moments > card_1 > video` |
| `202606280055.mp4` (video) | 3 | product.250-products.json, product.json, product.split-payments.json: `outdoor_moments > card_2 > video` |
| `IMG_2698 2.MOV` (video) | 3 | product.250-products.json, product.json, product.split-payments.json: `outdoor_moments > card_3 > video` |
| `ChatGPT_Image_Sep_30_2026_03_01_28_PM_1.png` | 1 | page.tracking.json: `hub > logo` |
| `Feat-Icon_8aaa5ffc-9318-4b50-8bc2-b68bbb0b633c.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `product_details > included_1 > image` |
| `Feat-Icon-1.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `product_details > included_4 > image` |
| `fi_11531296.png` | 3 | collection.deck-kits.json: `kits > feature_comp_3 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_8 > icon` |
| `fi_17293052.png` | 3 | collection.deck-kits.json: `kits > feature_comp_2 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_7 > icon` |
| `fi_2105376_9c708284-5876-4a16-ba6b-8371a1bbd753.png` | 3 | collection.deck-kits.json: `kits > feature_wood_2 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_2 > icon` |
| `fi_2394090.png` | 3 | collection.deck-kits.json: `kits > card_wood_highlight > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > feature_lower_cost > icon` |
| `fi_2400561.png` | 3 | collection.deck-kits.json: `kits > feature_wood_1 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_1 > icon` |
| `fi_4497559.png` | 6 | collection.deck-kits.json: `kits > feature_wood_4 > icon`<br>collection.deck-kits.json: `kits > feature_comp_5 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_4 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_10 > icon` |
| `fi_4692414.png` | 6 | collection.deck-kits.json: `kits > feature_wood_5 > icon`<br>collection.deck-kits.json: `kits > feature_comp_6 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_5 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_11 > icon` |
| `fi_5848780.png` | 3 | collection.deck-kits.json: `kits > feature_wood_3 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_3 > icon` |
| `fi_9873586_24882e8a-3fbd-4785-a1f9-41caee37f7bf.png` | 3 | collection.deck-kits.json: `kits > feature_comp_1 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_6 > icon` |
| `Group_1597879819_1.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `main > material_switch > image_2` |
| `Group_1597879819.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `main > material_switch > image_1` |
| `image_51.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `main > help_card > avatar` |
| `logotype.png` | 1 | page.state-seo.json: `comparison > col_adiy > logo` |
| `magnific_just-need-same-icons-on-w_SyyQ4hvUb8_6.png` | 3 | collection.deck-kits.json: `kits > feature_comp_4 > icon`<br>page.city-seo.json, page.state-seo.json: `which_deck > card_9 > icon` |
| `magnific_remove-the-deck-underneat_rgwzURBxtc.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `tailored > deck_height > image` |
| `magnific_remove-the-front-tree-and_dtvjtN9XSL.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `tailored > uneven_ground > image` |
| `Picture_a8c6bc61-3422-4b88-8ed2-1ff0bd3e6db6.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `product_details > included_2 > image` |
| `Picture-1.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `product_details > included_3 > image` |
| `responsive_image_png.png` | 3 | product.250-products.json, product.json, product.split-payments.json: `product_details > image` |
| `state-seo-elevated-deck.png` | 2 | page.city-seo.json, page.state-seo.json: `elevation > image_1` |
| `state-seo-engineering-diagrams.png` | 1 | page.state-seo.json: `diagrams > image` |
| `state-seo-how-it-works-poster.png` | 2 | page.city-seo.json, page.state-seo.json: `how_it_works > video_poster` |
| `state-seo-load-test-poster.png` | 1 | page.state-seo.json: `engineering > image` |
| `state-seo-permits-diagram.png` | 2 | page.city-seo.json: `included > make_it_yours > image`<br>page.state-seo.json: `permits > image` |
| `state-seo-sloped-ground-deck.png` | 2 | page.city-seo.json, page.state-seo.json: `elevation > image_2` |
| `Untitled_design_32_png_1624df21-e928-4e67-9587-aa3c52112551.png` | 1 | product.json: `main > financing > row_3_logo` |
| `Untitled_design_32.png-1.png` | 1 | product.json: `main > financing > row_2_logo` |
| `Untitled_design_32.png-2.png` | 1 | product.json: `main > financing > row_1_logo` |

## Safe way to clean these up later

Rename each file **in the same release that publishes the new theme**. The new theme's JSON then switches to the new names when it goes live, and no live theme still uses the old ones. Steps:

1. Make sure the new theme is the only published theme that uses the file.
2. Run `fileUpdate { id, filename }` on the image.
3. Push the updated theme JSON right away: every reference listed in "Every file reference in the new theme" (templates, section groups, settings_data).
4. Check the page.

Do this only for files that no page, article or email uses by CDN URL. Videos have to be renamed in Shopify admin; the API can't do it.
