# Launch checklist

What to do in Shopify Admin before and when the new theme goes live. Nothing here is done by uploading the theme.
Do every test on the preview (unpublished) theme first. Background: [README](../README.md).

## 1. Before the theme upload

- [ ] **Create the IMPORT definitions** (README §5): the 5 new metaobject types (`content_card`, `review`, `customer_video`, `faq_category`, `deck_size_extra`), the new `city_seo_state` fields, and the new product / page / collection (`custom.deck_size_extra`) metafield definitions (`deck_size_page` is at the 40-field maximum and is not changed). Templates bind some of them as dynamic sources. Run order and files: `wireframe/import/README.md`.

## 2. Theme settings and apps

- [ ] **Turn off TinySEO's JSON-LD.** The theme prints Organization and WebSite on every page (`snippets/layout-head`) and Product on product and size pages. With TinySEO's JSON-LD on, these types can appear twice.
- [ ] **Upload a logo for the Organization JSON-LD.** Theme settings > SEO and structured data > Organization logo (`seo_org_logo`), or the header logo (`logo`), which is the fallback. Both are empty in `config/settings_data.json`. Without one, Organization and BlogPosting have no logo.
- [ ] **Promotion switch stays off.** Theme settings > Promotion and announcement > `promo_enabled` = off (the default). Turn it on only for a real sale with a matching discount code (README §6.9).

## 3. SEO descriptions

Six pages show the shop description **"Pro grade DIY deck kits."** as their meta description: Home, the `deck-kits` collection, cart, search, 404 and the blog. `snippets/layout-head` uses the Admin "Search engine listing" description first, then the item's own text, then `custom.meta_description` (pages), then the shop description.

- [ ] Home: Online Store > Preferences > Home page meta description. This is the shop description, so cart, search and 404 (which have no SEO field of their own) use the new text too.
- [ ] `deck-kits` collection: Products > Collections > Deck kits > Search engine listing.
- [ ] Blog: Online Store > Blog posts > Manage blogs > News > Search engine listing.
- [ ] Section-built pages with an empty page body: fill the Search engine listing description (or the page metafield `custom.meta_description`).

## 4. Template assignments

No live item uses `deck-type` or `policy` yet (live check 2026-12-15). Pages on a suffix the new theme does not have fall back to `page.json`.

| Item | Admin | Set template to |
|---|---|---|
| 7 deck-type pages: `/pages/backyard-decks`, `/pages/diy-deck-kits`, `/pages/floating-deck-kits`, `/pages/deck-kits-for-mobile-homes`, `/pages/portable-patio-deck-kits`, `/pages/outdoor-platform-deck`, `/pages/prefabricated-diy-deck-kits` | Online Store > Pages > page > Theme template | `deck-type` |
| 8 policy pages: `/pages/privacy-policy`, `/pages/refund-policy`, `/pages/terms-of-service`, `/pages/shipping-policy`, `/pages/accessibility-statement`, `/pages/a-diy-warranty`, `/pages/250-deck-deposite-terms-conditions`, `/pages/data-sharing-opt-out` | Online Store > Pages > page > Theme template | `policy` |
| `deck-kits` collection | Products > Collections > Deck kits > Theme template | `deck-kits` |

Also check: the `deck-kit` collection (suffix `deck-kit-mac-version`) and one unlisted product (suffix `products-testing`) use templates the new theme does not have. Reassign them or accept the default template.

- [ ] Deck-type pages: fill `custom.type_h1`, `custom.type_intro`, `custom.type_detail_heading`, `custom.type_detail_body` before or right after the switch (the H1 falls back to the page title).
- [ ] **FAQ categories.** After the `faq_category` import, check the tabs show: the 7 `faq-tab-*` entries on home, the FAQ page, the consultation page and the 3 product templates, the 5 `directory-faq-*` groups on Deck Builders Near Me (the templates list these handles).

## 5. File renames (at launch time only)

The 28 files below (25 images, 3 videos) have unclear names. Each one is also used **by name** in the live theme, so renaming it earlier breaks the live site (theme image settings store the file name, and the live `snippets/cart-drawer.liquid` hard-codes one CDN URL). Rename them in the same release that publishes the new theme:

1. Make sure the new theme is the only published theme that uses the file.
2. Images: rename (Content > Files, or `fileUpdate { id, filename }`).
3. Push the new theme's JSON with the new names right away, so its settings point at the renamed files: update **every** reference listed in §5b (templates, section groups and `config/settings_data.json`), not only the templates named in the mapping.
4. Check the pages that use the file.
5. Skip any file that a page, article or email uses by CDN URL.

The 3 videos cannot be renamed through the API: **rename them in Admin** (Content > Files).

Mapping (from `wireframe/import/file-renames.md`, 2026-12-15). "UNSAFE" means unsafe to rename while the old theme is live:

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

The 10 feature icons (`fi_*.png` and `magnific_just-need-same-icons-…png`) were added to this list on 2026-12-15: the new theme uses them in `collection.deck-kits.json`, `page.city-seo.json` and `page.state-seo.json`, and the live theme uses them too (checked in `origin/main`), so they follow the same launch-time rule. Their proposed names come from the feature each icon sits next to; check the image before renaming.

`logotype.png` and the `state-seo-*.png` files already have clear names. More than 200 other files with unclear names are not used by the new theme and were not renamed.

### 5b. Every file reference in the new theme (update all of them)

Theme settings store a file by **name** (`shopify://shop_images/<name>` for images, `shopify://files/videos/<name>` for videos). When a file is renamed, every reference below must get the new name in the same push, or that setting shows no image. The list covers all templates, the section groups and `config/settings_data.json` (generated 2026-12-15 from `build/editor2`: 34 files, 90 references; no Liquid, CSS or JS file references a store file by name). Re-run the search right before launch, because other branches still edit templates:

```bash
grep -rnoE 'shopify://(shop_images|files/videos)/[^"]+' templates sections/*.json config/settings_data.json
```

For each renamed file, replace `shopify://shop_images/<old name>` with `shopify://shop_images/<new name>` in every file listed (one search-and-replace per file name across those three places), push, then check the pages.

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


## 6. Order tracker worker (security, outside the theme)

- [ ] **The worker owner must fix this before launch.** The A-DIY Hub (`order-hub`, /pages/tracking) now asks for the **order number only** (owner decision: no order email is asked for, sent or checked anywhere, not even in the browser). `https://adiy-order-tracker.a-diy.workers.dev/track?order=N` currently returns the customer's name, email, phone, items and PDFs for **any** order number, so anyone can step through order numbers and read other customers' details.
- Needed on the worker: never return personal details (name, email, phone, address) for a number that could be guessed (return only order status, dates, items and resource links, or require a server-side secret such as Shopify's order status token), rate-limit, restrict CORS to a-diy.com, and accept POST.
- After the worker accepts POST, set the `order-hub` setting **Lookup request** (`request_method`) to POST, so the order number leaves the URL query string.

## 6b. Alaska (owner follow-up, store data)

- [ ] A-DIY does not ship to or offer anything in Alaska (owner decision). The theme shows Alaska as "not served" with no link anywhere (state directory tile and search index, popular-state chips, nearby-state chips, ItemList JSON-LD). No template expects an Alaska page.
- The live page `deck-builders-alaska` (/pages/deck-builders-alaska) still exists in the store. Unpublishing it or redirecting it (Online Store > Navigation > URL redirects, e.g. to /pages/deck-builders-near-me) is the owner's call; the theme does not touch store data. Also remove Alaska from the `popular-states` menu and from any `state_seo.nearby_states` page metafield if it is listed there (the theme already hides it).

## 7. Test checkouts on the preview theme

- [ ] One **Pay in 4** checkout on a split-payments product (`product.split-payments`, selling plans from the adiy-payment-plans app).
- [ ] One **reserve** checkout: the $250 deposit product (`product.250-products`, product listed in `reserve_products`). Check the delivery month and the deck price shown.
- [ ] One **split** payment checkout with another plan (the site copy mentions 4, 6 or 8 payments).
- [ ] Check the cart drawer for each: lines, reserve line, delivery estimate, no sale text while the promotion is off.
