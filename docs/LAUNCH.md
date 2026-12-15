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

The 18 files below (15 images, 3 videos) have unclear names. Each one is also used **by name** in the live theme, so renaming it earlier breaks the live site (theme image settings store the file name, and the live `snippets/cart-drawer.liquid` hard-codes one CDN URL). Rename them in the same release that publishes the new theme:

1. Make sure the new theme is the only published theme that uses the file.
2. Images: rename (Content > Files, or `fileUpdate { id, filename }`).
3. Push the new theme's template JSON with the new names right away, so its settings point at the renamed files.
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

`logotype.png` and the `state-seo-*.png` files already have clear names. More than 200 other files with unclear names are not used by the new theme and were not renamed.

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
