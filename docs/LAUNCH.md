# Launch checklist

What to do in Shopify Admin before and when the new theme goes live. Nothing here is done by uploading the theme.
Do every test on the preview (unpublished) theme first. Background: [README](../README.md).
Store content written on 2026-12-15/16 (import package, videos, media links, hero photos and alt text, SEO descriptions, copy fixes, deleted TEST articles, size-page texts, city permit questions, reserve Deck Prices, video upload dates) and how to undo it: [`CONTENT-CHECKLIST.md`](CONTENT-CHECKLIST.md), "Store content already written".
The timed launch-day plan (exact mutations, order, rollback) is [`LAUNCH-RUNBOOK.md`](LAUNCH-RUNBOOK.md); the store content still missing is [`CONTENT-CHECKLIST.md`](CONTENT-CHECKLIST.md). Where these three files give a status, the runbook (most recent live check, 2026-12-15) wins.
Updated for theme fae6b4c (docs6, 2026-12-16).

## At a glance

Every item below must be ticked for launch. Details are in the numbered sections.

- [ ] **Publish only with the owner's OK.** Nobody publishes the preview theme, or runs any store mutation below, without the owner's go-ahead on the day (runbook §4).
- [ ] **Assign templates** right after publishing (§4): `deck-kits` collection → `deck-kits`; the 7 deck-type pages → `deck-type`; the 8 policy pages → `policy`. Alias templates already cover 14 of them on publish, so the two that change what visitors see are `deck-kits` and `data-sharing-opt-out`; do all 16 anyway.
- [ ] **App embeds** (§2, runbook §3): Gorgias, Klaviyo, Aimerce, Noibu, partner-attribution, referred-banner and TinySEO broken-link on; Affirm cart drawer and the 5 TinySEO JSON-LD embeds off.
- [ ] **Turn off TinySEO's JSON-LD** in the app too (§2). The theme now prints Organization, WebSite, Product/ProductGroup, CollectionPage, BreadcrumbList, VideoObject, Article and the home page LocalBusiness itself.
- [ ] **Rename the 15 image files** after publishing (14 at T+1 h, the unused Affirm logo after 7 days) and the 3 videos in Admin (§5). The list is `/home/user/wireframe/import/file-renames.md`.
- [ ] **Alaska page**: keep `/pages/deck-builders-alaska` unpublished (it is now) and add a redirect if the owner wants one (§6b).
- [ ] **Fill the "[DATE]" placeholders** on the $250 Order Deposit Terms page (content checklist "Still to do", row 1).
- [ ] **Test orders** (§7): standard, Pay in 4, split, and a **$250 reserve paid with Shop Pay** whose order shows the **Estimated Delivery Month** property.
- [ ] **Affirm duplicate line check** (§7): one Affirm "as low as" line per page, and none added in the cart drawer.
- [ ] **Order tracker** (§6): the tracking service must return **shipping status only**, never name, email, phone or address.
- [ ] **Order tracker origins** (§6): the worker at adiy-order-tracker.a-diy.workers.dev must send `Access-Control-Allow-Origin` for the page origins that call it. Echo the request's `Origin` only when it is in an exact list: `https://a-diy.com`, `https://www.a-diy.com`, and the theme preview hosts you use (`https://<id>.shopifypreview.com`, matched exactly or by the pattern `^https://[a-z0-9]+-45696385046\.shopifypreview\.com$`). Add `Vary: Origin`. Never send `*`. Without this the draft preview shows "Failed to fetch order details. Please try again." while a-diy.com works.
- [ ] **Store data changed during the build** is listed with its undo steps in [`CONTENT-CHECKLIST.md`](CONTENT-CHECKLIST.md), "Store content already written". Read it before launch so nobody is surprised (for example the reserve Deck Prices, now equal to the regular kit prices).

## 1. Before the theme upload

- [x] **Create the IMPORT definitions** (README §5): the 5 new metaobject types (`content_card`, `review`, `customer_video`, `faq_category`, `deck_size_extra`), the new `city_seo_state` fields, and the new product / page / collection (`custom.deck_size_extra`) metafield definitions (`deck_size_page` is at the 40-field maximum and is not changed). Templates bind some of them as dynamic sources. Run order and files: `wireframe/import/README.md`. **Done:** the 2026-12-15 store check found the entries (12 `faq_category`, 112 `review`, 15 `customer_video`, 37 `content_card`, 26 `deck_size_extra`, 50 `city_seo_state`). Their missing photos and videos are in the content checklist.
- [ ] **Remove the 211 leftover Dawn files on the preview theme** (Dawn sections, snippets, assets and locales that are no longer in the repo; list: `wireframe/qa/reports/preview-leftover-files.txt`). They do not render, but they are still in the theme and would go live with it. Remove them at T-1 when the preview is reconciled with the repo (runbook B7), in one of two ways: a full `shopify theme push` from a clean checkout **without** `--nodelete` (it removes every remote file that is not in the repo), or `shopify theme push --unpublished` to a fresh unpublished theme that is then the one published. Not with the MCP `theme_commit` (runbook B3).

- [ ] **Delete the 2 QA debug files on the preview theme**: `sections/qa-debug.liquid` and `templates/collection.qa-debug.json` (preview only, not in the repo; runbook B9). Discard, never commit, the stale pending edits in the Shopify MCP theme workspace, and never `theme_publish` via the MCP (runbook B3).

## 2. Theme settings and apps

- [ ] **Turn off TinySEO's JSON-LD.** The theme prints Organization and WebSite on every page (`snippets/layout-head`), Product (ProductGroup) on product and size pages, CollectionPage + ItemList on collections, BreadcrumbList everywhere, VideoObject with the video carousels, Article on blog posts and state / city pages, and LocalBusiness on the home page (it replaces TinySEO's "store" block). With TinySEO's JSON-LD on, these types can appear twice.
- [x] **Local business data** (Theme settings › SEO and structured data › Local business): type Local business, address from Contact › Address "53 Knightsbridge Rd Suite 204, Piscataway, NJ 08854" (owner-confirmed; TinySEO had 45B Enterprise Ave, Secaucus), hours Mon–Fri 09:00–17:00, price range "$3,699 - $12,799". Check the home page in the Rich Results Test after publishing. Update the price range if kit prices change.
- [x] **Logo for the Organization JSON-LD.** The header logo (`logo` = `Site_Logo.png`, set by build/media) is the fallback for Theme settings > SEO and structured data > Organization logo (`seo_org_logo`, left empty on purpose). Check on the preview after the B2 push that Organization and BlogPosting JSON-LD carry it (runbook B5).
- [ ] **Header menus exist with the typed handles.** The header's right and phone menus are text settings holding a menu handle (README §2.6): Online Store > Navigation must have `a-diy-header-left`, `a-diy-header-right` and `a-diy-header-mobile`. A missing handle shows no links (right menu: the left menu is split instead).
- [ ] **Affirm key.** Theme settings > Cart and delivery > Affirm public API key (`affirm_public_key`) uses the live site's public key by default. Keep Affirm's own cart-drawer app embed off (owner decision).
- [ ] **Free shipping stays off.** Theme settings > Promotion and announcement > `free_shipping_threshold` blank (standard shipping $199; free shipping is an offer setting, off by default). SEO and structured data: `seo_ship_rate` 199, `seo_ship_excluded_regions` `AK,HI` (runbook B10).
- [ ] **Promotion switch stays off.** Theme settings > Promotion and announcement > `promo_enabled` = off (the default). Turn it on only for a real sale with a matching discount code (README §6.9; runbook B11).

## 3. SEO descriptions

`snippets/layout-head` uses the Admin "Search engine listing" description first, then the item's own text, then `custom.meta_description` (pages). Since 5a2efc5 there is **no shop-description fallback** (as on the live theme): a page with none of these prints no meta description instead of repeating the home page text. The 24 size and 2 material collections take their title and description from the size entry's `seo_meta` (README §2.7), so edit those there, not in the collection's Search engine listing. Details: content checklist §21.

- [ ] Home: Online Store > Preferences > Home page meta description. The Admin API cannot write it: do it by hand. (Cart, search and 404 have no description of their own and now print none.)
- [x] `deck-kits` collection: Products > Collections > Deck kits > Search engine listing. **Filled** ("Shop Professional Grade DIY Deck Kits…").
- [x] Blog: Online Store > Blog posts > Manage blogs > News > Search engine listing. **Written** 2026-12-15.
- [x] Section-built pages with an empty page body: Partners, Deck vs Patio, tracking, dc-ty-page, deposit terms and data-sharing descriptions **written** 2026-12-15.
- [ ] Out-of-date claims in existing descriptions: "pre-cut", "patent-pending", "free shipping" and "$20/sqft" were removed from 10 descriptions on 2026-12-16; the rest is in content checklist §21.5.

## 4. Template assignments

No live item uses `deck-type` or `policy` yet (live check 2026-12-15). Pages on a suffix the new theme does not have fall back to `page.json`. Reassign them **right after publishing** (the old theme has none of these templates): runbook §1.2, mutations M1–M3.

**Alias templates (since ca2d379).** The theme also ships copies under the suffixes the live pages use today: `page.backyard-deck`, `page.DIY-Deck-Kits`, `page.floating-deck-kits`, `page.deck-kits-for-mobile-home`, `page.patio-deck-kits`, `page.outdoorplatform`, `page.pre-fabricated` (= `page.deck-type`) and `page.informatic-pages`, `page.page` (= `page.policy`). So the 7 deck-type pages and 7 policy pages look right the moment the theme is published. Two records still show the wrong page until reassigned: the **`deck-kits` collection** (default template = plain product grid) and **`data-sharing-opt-out`** (no suffix = plain page). Still run all of M1–M3 so the pages use one template each; after that the aliases can be deleted.

| Item | Admin | Set template to |
|---|---|---|
| 7 deck-type pages: `/pages/backyard-decks`, `/pages/diy-deck-kits`, `/pages/floating-deck-kits`, `/pages/deck-kits-for-mobile-homes`, `/pages/portable-patio-deck-kits`, `/pages/outdoor-platform-deck`, `/pages/prefabricated-diy-deck-kits` | Online Store > Pages > page > Theme template | `deck-type` |
| 8 policy pages: `/pages/privacy-policy`, `/pages/refund-policy`, `/pages/terms-of-service`, `/pages/shipping-policy`, `/pages/accessibility-statement`, `/pages/a-diy-warranty`, `/pages/250-deck-deposite-terms-conditions`, `/pages/data-sharing-opt-out` | Online Store > Pages > page > Theme template | `policy` |
| `deck-kits` collection | Products > Collections > Deck kits > Theme template | `deck-kits` |

Also check: the `deck-kit` collection (suffix `deck-kit-mac-version`) and one unlisted product (suffix `products-testing`) use templates the new theme does not have. Reassign them or accept the default template.

- [x] Deck-type pages: `custom.type_h1`, `custom.type_intro`, `custom.type_detail_heading`, `custom.type_detail_body` are filled on all 7 pages (2026-12-15).
- [ ] **FAQ categories.** The 12 `faq_category` entries exist; on the preview, check the tabs show: the 7 `faq-tab-*` entries on home, the FAQ page, the consultation page and the 3 product templates, the 5 `directory-faq-*` groups on Deck Builders Near Me (the templates list these handles).

## 5. File renames (after publishing)

The files below have unclear names. Each one is also used **by name** in the live (old) theme, so renaming it breaks the old theme, which is the rollback target. **When:** at T+1 hour, after the go/no-go, not before publishing. **How:** [`LAUNCH-RUNBOOK.md`](LAUNCH-RUNBOOK.md) §2 is the procedure (one `fileUpdate` for 14 images, the theme JSON edit and push in the same minute, the 3 videos renamed in Admin, rollback mutation). In short:

1. Make sure the new theme is published and the go/no-go passed (15 images in all: 14 now, the unused Affirm financing logo after 7 days).
2. Rename the images (`fileUpdate { id, filename }`) and, in the same minute, push the theme JSON with the new names to **every** reference (re-run the search below).
3. Rename the 3 videos in Admin (Content > Files); the API cannot rename videos.
4. Check the pages that use each file. Skip any file that a page, article or email uses by CDN URL.

Batches:
- **Launch batch (runbook §2.3): 14 images + 3 videos**, the rows below with a GID except `Untitled_design_32_png_f393…` (Affirm financing logo), which the new theme no longer uses: rename it after 7 days without a rollback.
- **Feature icons: 11 images** (the 10 `fi_*.png` and `magnific_just-need-same-icons-…png`), no GID captured. They are not in the runbook batch; rename them later the same way (look up the GID in Content > Files), or leave them.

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

Theme settings store a file by **name** (`shopify://shop_images/<name>` for images, `shopify://files/videos/<name>` for videos). When a file is renamed, every reference must get the new name in the same push, or that setting shows no image. No Liquid, CSS or JS file references a store file by name; the references are in templates, section groups and `config/settings_data.json`. There are **205 files and 473 references** (recounted at fae6b4c with the command below; the new galleries added most of them), so the old per-file table was dropped: generate the list right before launch, because other branches still edit templates:

```bash
grep -rnoE 'shopify://(shop_images|files/videos)/[^"]+' templates sections/*.json config/settings_data.json
```

Today the launch-batch files are referenced in `templates/product.json`, `product.250-products.json`, `product.split-payments.json`, `page.tracking.json`, `collection.deck-material.json`, `collection.deck-size-master.json` and, since docs6, `sections/header-group.json` (`image_51.png`, the announcement bar phone avatar) (runbook §2.1, §2.4). The `fi_*` icons are in `collection.deck-kits.json`, `page.city-seo.json` and `page.state-seo.json`; `magnific_just-need-same-icons-…png` also in `sections/header-group.json`, `index.json`, `page.faq.json`, `page.dc-ty-page.json` and `page.deck-vs-patio.json`. For each renamed file, replace `shopify://shop_images/<old name>` with `shopify://shop_images/<new name>` in every file the search lists, push, then check the pages.

## 6. Order tracker worker (security, outside the theme)

- [ ] **The worker owner must fix this before launch: return shipping status only.** The A-DIY Hub (`order-hub`, /pages/tracking) now asks for the **order number only** (owner decision: no order email is asked for, sent or checked anywhere, not even in the browser). `https://adiy-order-tracker.a-diy.workers.dev/track?order=N` currently returns the customer's name, email, phone, items and PDFs for **any** order number, so anyone can step through order numbers and read other customers' details.
- Needed on the worker: for an order-number-only lookup, return **shipping status only** (order status, dates, items and resource links), never personal details (name, email, phone, address); or require a server-side secret such as Shopify's order status token. Also rate-limit, restrict CORS to a-diy.com, and accept POST.
- After the worker accepts POST, set the `order-hub` setting **Lookup request** (`request_method`) to POST, so the order number leaves the URL query string.

## 6b. Alaska (owner follow-up, store data)

- [ ] **Still to do:** keep the Alaska page unpublished (or delete it) and add the redirect below. A-DIY does not ship to or offer anything in Alaska (owner decision). The theme shows Alaska as "not served" with no link anywhere (state directory tile and search index, popular-state chips, nearby-state chips, ItemList JSON-LD). No template expects an Alaska page.
- The page `deck-builders-alaska` (/pages/deck-builders-alaska) still exists in the store but is **unpublished** (2026-12-15 check), and Alaska is not in the `popular-states` menu or any `state_seo.nearby_states` list. Left: an optional URL redirect (Online Store > Navigation > URL redirects, /pages/deck-builders-alaska → /pages/deck-builders-near-me) so old links do not 404. Owner's call; the theme does not touch store data. The list of states not served is Theme settings > Cart and delivery > `states_not_served` (default "Alaska").

## 7. Test checkouts on the preview theme

- [ ] One **standard** checkout on a main kit (`product`).
- [ ] One **Pay in 4** checkout on a split-payments product (`product.split-payments`, selling plans from the adiy-payment-plans app).
- [ ] One **reserve** checkout: the $250 deposit product (`product.250-products`, product listed in `reserve_products`). Pick a delivery month (the picker offers the current month through 11 months ahead) and check the Deck Price shown (= the regular kit price for that size since 2026-12-16).
- [ ] One **reserve paid with Shop Pay** (the "Buy with Shop Pay" button on the reserve page, not the cart). Shop Pay stays dimmed until a month is picked. Open the order in Admin › Orders: the line must show **Estimated Delivery Month** (e.g. `2027-03`) and **Price**. Shop Pay builds its cart from the product form, so this checks that the hidden month field reached the order (3adc987). Do the same from the sticky phone bar on a phone.
- [ ] One **split** payment checkout with another plan (the site copy mentions 4, 6 or 8 payments).
- [ ] Check the cart drawer for each: lines, reserve line, delivery estimate, no sale text while the promotion is off.
- [ ] Affirm's "as low as" message shows on a product page, a size page and `/pages/financing` (needs `affirm.js` to load).
- [ ] **Affirm duplicate line check.** Each of those pages shows **one** Affirm line, and the cart drawer shows no extra Affirm line (Affirm's own cart-drawer app embed stays off). Two lines mean the Affirm app embed or a TinySEO / app block was turned back on: turn it off in Theme editor › App embeds.
- [ ] Product page **Financing › Learn More** opens the "BUILD NOW, PAY LATER" pop-up, and **CLOSE** closes it.
