# A-DIY new theme: content still needed before launch

**Update 2026-12-16 (docs6, theme `restructure` fae6b4c).** The store-write table now lists every run in `run-log.jsonl`, including the later 2026-12-16 runs (size-page texts, city permit questions, directory permit FAQ, reserve Deck Prices, video upload dates). **Earlier update (docs5, a50af09).** The store writes of 2026-12-15 and 2026-12-16 are in. The three lists below are the current state; the page-by-page rows further down were updated where a write changed them (marked **Done (docs5)**). Earlier updates: build/media and docs4 (2026-12-15).

## Client decisions in force

- **Warranty:** 5-year structural, plus 25 years on composite boards. The reserve and split card reads "5-Year Structural Warranty · 30-Day Money Back".
- **Joists:** 2 x 8.
- **Spelling:** "Kiln Dried" (not "Kilin").
- **Patent:** "patented" (not "patent-pending").
- **Shipping:** standard shipping is $199. Free shipping is an offer setting (`free_shipping_threshold`), off (blank) by default.
- **Rating:** the page shows the store-wide 4.8 / 1,872 (live figure on 17 Dec 2026). Product JSON-LD uses only the product's own reviews.
- **Support email:** support@a-diy.com.
- **Promotion switch** (`promo_enabled`): off at launch.
- **Colours:** Forest Wood is kept; the grey is spelled "Amazon Gray".
- **Alaska:** not served.
- **Order tracking:** by order number only.
- **Financing:** Affirm's own "as low as" message.
- **Chat:** icon only on phones.
- Other brand rules: never "pre-cut"; footings are "Tuff Blocks"; shipping takes 10 to 14 business days.

## Store content already written

All writes were approved by the owner, re-read just before writing, and read back after. Every write is one line in `/home/user/wireframe/import/run-log.jsonl` (958 lines, 2026-12-15/16) with the record id, the field and the old value; the records are `wireframe/import/APPLIED.md`, `MEDIA-APPLIED.md`, `META-APPLIED.md`, `SEO-ALT-APPLIED.md`, `CONTENT2-APPLIED.md`. Nothing was written to the live theme. Grouped by run (the `"run"` field):

| Run | Lines | What changed in the store | Old values / rollback |
|---|---|---|---|
| (no run name) import package, 2026-12-15 | 383 | Metaobject definitions `review`, `customer_video`, `faq_category` created; 5 fields added to `city_seo_state`; 7 metafield definitions; entries created: 135 `state_seo_faq`, 112 `review`, 40 `city_seo_state` (+10 existing ones updated), 15 `customer_video`, 12 `faq_category`; 32 page metafields (the 4 `custom.type_*` texts on the 7 deck-type pages, `custom.faqs` on 4 pages). `content_card` failed here (key too short, redone in `part2`), `deck_size_page` was skipped (40-field maximum), article FAQs were not written (need approval) | All new: undo = delete the created entries / definitions by the `gid` in the log. Definition rollback note in the `city_seo_state` line |
| `part2` | 100 | `content_card` and `deck_size_extra` definitions created (keys `hotspot_x` / `hotspot_y`), 37 `content_card` and 26 `deck_size_extra` entries, 3 metafield definitions, 28 metafield links (26 collection `custom.deck_size_extra`, `spec_cards` and `included` on the wood kit) | All new: delete by `gid` |
| `fix3` | 3 | `timeline_intro` on `wood-material` / `composite-material` (`deck_size_extra`) | `before` in the log line |
| `media-apply` | 86 | 85 empty file fields filled with files already in Content › Files: 15 customer videos + the video-02 poster, 13 content card images, `wood-material` xl_image and kit_image, `composite-material` kit_image, 53 reviews (32 photos, 21 videos) | `rollback/media-20261215T222719Z/` (`batch-0…4.json` = reads before each write, `applied-plan.json`) |
| `video-02-text` | 1 | video-02 title and caption: "Engineered to hold up to 15,000 lbs" (it is the truck video) | `old` in the log line |
| `content-fixes-apply` | 79 | 160 text rows for the client decisions, in 18 product, 16 article, 4 page, 16 metaobject and 20 metafield updates (incl. the composite spec and included cards) and 4 new content cards. One logged `incident`: 4 product SEO titles blanked and restored at once (APPLIED.md) | `rollback/20261215T222726Z/` (one JSON per field: id, field, full old value) |
| `hero-apply` | 25 | `hero_image` on all 24 size entries (`deck_size_page`) | `rollback/hero-20261215T223833Z/` (`before.json`, `applied-plan.json`) |
| `delete-test-articles` | 3 | Deleted the unpublished articles Test, TEST 1, TEST 2 | `rollback/deleted-articles-20261215T224014Z.json` (full articles, to re-create; they get new ids) |
| `meta-descriptions` | 8 | 7 empty SEO descriptions written: tracking, dc-ty-page, deck-vs-patio, partners, deposit terms, data-sharing, blog `news` | `rollback/meta-20261215T224207Z/` (empty before: delete the `global.description_tag` metafield) |
| `seo-alt-fixes` | 34 | 10 SEO descriptions rewritten to drop "pre-cut", "patent-pending", "free shipping", "$20/sqft"; `hero_image_alt` on the 24 size entries | `rollback/seo-alt-20261216T101508Z/` (`seo-before.json`, `seo-plan.json`, `alt-before-and-plan.json`) |
| `dvp-alt` | 2 | Alt text on `dvp-cmp-deck.png` and `dvp-cmp-patio.png` | `old` in the log lines |
| `content2` | 81 | New field `short_name` on `deck_size_extra` ("Pressure-Treated" / "Composite"); `eyebrow`, `fit_heading`, `timeline_intro` on 22 size entries; `custom.spec_cards` and `custom.included` on the 6 reserve, split and balance products | `rollback/content2-20261216T112238Z/before-and-plan.json` (all were empty before) |
| `fin-faq-links` | 2 | Financing FAQ answers 05 and 06: the link now goes to the split-payments / $250 reserve product (only the URL changed) | `old_link` in the log lines |
| `warranty-faq-fix` | 1 | FAQ `faq-site-faq-tabs-18`: composite kits also have the 5-year structural warranty, plus 25 years on the boards | `old` in the log line |
| `loc2` | 100 | `city_seo.permit_questions` on all 100 city pages (the live 8 questions, word for word) | `rollback/loc2-20261216T114232Z/city_seo.permit_questions.json` (all empty before) |
| `locfinish` | 2 | New `state_seo_faq` "Do I need a permit to build a deck?" (live directory wording), put in `directory-faq-local-builders-permits` in place of the old item | `rollback/locfinish/faq_category-directory-faq-local-builders-permits.before.json` |
| `reserve-deck-price` | 33 | **`custom.deck_price` on all 33 reserve ($250) variants raised so each equals the regular price of the same kit and size** (e.g. wood 12×12 $4,399 → $4,899, composite 16×28 $12,499 → $12,799). This is the "Deck Price" on the reserve page and the `Price` property on reserve orders | `rollback/reserve-deck-price/` (`plan.json` old → new per variant; `batch0/1.json`) |
| `video-upload-date` | 15 | `upload_date` 2026-08-13 on customer videos 01–15 (from the live home page JSON-LD), for VideoObject structured data | all empty before |

### How to undo a write

1. Find the write in `run-log.jsonl` (filter on `"run"`). Each line has the record id, the field, and the old value (`before`, `old` or `old_value`).
2. Get the full old value from the run's rollback folder in `wireframe/import/rollback/` (table above). Runs without a folder keep the old value in the log line.
3. Write the old value back with the same mutation the run used (`metaobjectUpdate`, `metafieldsSet`, `productVariantsBulkUpdate` / `metafieldsSet` for the reserve prices, `pageUpdate`, `articleUpdate`). A field that was empty before (media links, hero photos, new SEO descriptions, permit questions, upload dates, spec cards) is undone by clearing it: `metaobjectUpdate` with the field set to `""`, or `metafieldsDelete`. Created entries are undone by deleting them; deleted articles are re-created from the JSON file (they get new ids).
4. Do not undo anything without the owner's OK, and read the value back afterwards.

## Still to do before launch

| # | What | Where | Row |
|---|---|---|---|
| 1 | Deposit terms: replace the "[DATE]" and "[April 30, 2027]" placeholders | Online Store › Pages › $250 Order Deposit Terms & Conditions, §4 | 22.7 |
| 2 | Refund policy: decide the wording of the 20% restocking fee (and customer-paid return freight) | Online Store › Pages › Refund policy | 22.11 |
| 3 | Articles: "Tool-Free Assembly" (`pvc-vs-composite-decking`) and "cuts were made before shipping" (`how-to-build-ground-level-deck`) | Online Store › Blog posts | 22.12 |
| 4 | Heading levels in Admin text (H4/H3 straight under the page H1) | product descriptions, policies, articles | 22.9 |
| 5 | Home page meta description (also used by cart, search and 404) | Online Store › Preferences | 21.1 |
| 6 | Cover images for the 14 customer videos without one (all but video-02) | Metaobjects › Customer video › **poster** | 2.2 |
| 7 | A larger patio photo: `dvp-cmp-patio.png` is small | Deck vs Patio › Comparison table › Patio column › **Photo (phones)** | 13.7 |
| 8 | The existing Alaska page: keep it unpublished (or delete it) and add a redirect | Online Store › Pages; Navigation › URL redirects | 1.9 |
| 9 | The tracking service must return shipping status only | the order tracker worker (outside Shopify) | 1.3 |

## Summary

Launch-day steps (template switches, tracker fix, TinySEO, file renames, deleting the 211 leftover Dawn files on the preview theme) are listed here for the owner; their exact order is in `docs/LAUNCH-RUNBOOK.md`, which wins where a status differs.

The counts by priority below were made at docs4 and are not recounted; rows marked **Done** no longer count.

| Priority | What it means |
|---|---|
| **Blocks launch** | A page looks broken or empty, something is unsafe, a launch-day step must happen, or a purchase page contradicts an owner decision |
| **Looks incomplete** | The page works, but sections show without photos or icons, or are missing, or store copy is out of date |
| **Nice to have** | Polish, optional extras, or facts worth double-checking |

**Launch blockers still open:**
1. Switch the **7 deck-type pages** to the `deck-type` template on launch day. Without it they show a blank page.
2. Switch the **Deck kits (Shop) collection** to the `deck-kits` template on launch day.
3. Switch the **8 policy pages** to the `policy` template on launch day.
4. **Order tracker security fix.** Today anyone can type an order number and see another customer's name, email and phone. The service must return shipping status only. This needs the tracker's developer.
5. **TinySEO:** turn off its JSON-LD (structured data) in the app settings, then check after publishing.
6. **Consultation form:** confirm Klaviyo form "Imran | New Platter Form" (VFGEp4) is the right form.

**Blockers closed since docs4:** logo and home hero photo (filled by build/media); the video sliders (videos written, carousels pick them); the review numbers (client decision: one store-wide figure; 4.8 / 1,872 to match live on 17 Dec 2026); the composite kit specs (written, 4 new content cards); the "pre-cut", "deck blocks", "patent-pending" and "2 x 6" product descriptions (rewritten).

**Good news from the store check:** the State pages (48) and City pages (100) have every text field the theme reads. That covers contractor, questions, permits, climate, city FAQ heading, CTA and FAQs. The deck-type page texts (7 of 7), the page FAQ lists (Financing, Partners, Deck vs Patio, RV: 4 of 4) and the 12 FAQ tab groups are all filled too.

### How to read the "Where" column
- **Theme editor** = Online Store › Themes › new A-DIY theme › Customize. Pick the page type in the top bar, then the section on the left, then the block, then the setting. Written as *Page type › Section › Block › Setting*.
- **Theme settings** = in the theme editor, the gear icon at the bottom left.
- **Metaobjects** = Content › Metaobjects › *type* › *entry* › *field*.
- **Page / product / collection fields** = open the item in Admin and scroll to the "Metafields" card at the bottom.
- Many photos already exist on the live site. Upload them first in **Content › Files**, then choose them in the setting. The file list is in `wireframe/import/media-todo.json` (187 files).

---

## Store data check (counts from the live store)

Counts from the 2026-12-15 check; the docs5 notes in brackets add the writes made since.

| Data type (Content › Metaobjects) | Entries | Still empty |
|---|---|---|
| Content card (`content_card`) | 37 | **image 0 of 37 filled, icon 0 of 37** [docs5: image now on 13: product-included-01…04 and the 9 crate cards]. Hotspot left/top: **0 of 10** layer cards |
| Deck size page (extra) (`deck_size_extra`) | 26 | **card_image 0 of 26**. layers_image 0 of 2 materials. fit_heading only on 2 of 24 sizes (12×12 wood and composite). eyebrow and timeline_intro also only on those 2 |
| Deck size page (`deck_size_page`) | 26 | hero_image empty on all **24 sizes** (only the 2 material entries have one) [docs5: filled on all 24, with new alt text] |
| Customer video (`customer_video`) | 15 | **video 0 of 15, poster 0 of 15** (titles are filled) [docs5: video on 15 of 15; poster on video-02 only] |
| Review (`review`) | 112 | Re-checked for docs4: still no media on any of them. 24 "photo" reviews have no photo. **21 "video" reviews have no video, poster or body. 8 "screenshot" reviews have no image or body**. 31 have no source (Google or Trustpilot) [docs5: media written on all 53: 32 photos, 21 videos; posters left empty] |
| FAQ category (`faq_category`) | 12 | none: all 12 have questions |
| City SEO · State (`city_seo_state`) | 50 | directory teaser on 10 of 50 (the 10 states with city pages). Alaska and Hawaii have no page (intended) |
| State pages (`state_seo` page fields) | 48 published | none: all 48 pages have all 46 fields |
| City pages (`city_seo` page fields) | 100 | none: all 100 pages have all 51 fields |
| Products: `custom.spec_cards` / `custom.included` | 7 deck-kit products | filled only on the **Pressure-treated wood kit** (re-checked for docs4). Empty on the Composite kit, both $250 reserve kits, both split-payment kits and both balance-payment kits [docs5: now also on the Composite kit] |

---

## 1. Launch day and site-wide

### 1.1 Logo, browser icon and Google logo — **Done** (filled by build/media)
- **What:** the A-DIY logo for the header, footer and landing-page top bar; the small browser-tab icon (favicon); the logo Google shows for the business.
- **Where:** Theme settings › Logo and favicon › **Header logo**, **Footer logo** (leave empty to reuse the header logo) and **Favicon**. Theme settings › SEO and structured data › **Organization logo** (leave empty to reuse the header logo). The live store already has `logotype.png` in Files.
- **Now:** **Filled (build/media):** Header logo `Site_Logo.png`, Footer logo `logotype.png`, Favicon `Size_192x192_2.png` (the live theme's own values). Organization logo left empty on purpose, so it reuses the header logo. Was: all empty.
- **Before build/media:** the header showed the plain words "A-DIY" instead of the logo, the footer has no logo, the browser tab has no icon, and Google's business details and blog posts have no logo.

### 1.2 Template switch on launch day — **Blocks launch** (3 items)
Do this right after publishing, not before: the old theme does not have these templates. Where: Online Store › Pages (or Products › Collections) › open the item › **Theme template** (right side).
- **7 deck-type pages → `deck-type`:** backyard-decks, diy-deck-kits, floating-deck-kits, deck-kits-for-mobile-homes, portable-patio-deck-kits, prefabricated-diy-deck-kits, outdoor-platform-deck. **Now:** on their old suffixes; since docs6 the theme has identical copies under those names, so the pages look right on publish. **Why still switch:** one template per page, so a later edit reaches all 7 (then the copies can be deleted). Their texts (H1, intro, detail) are already filled in, 7 of 7.
- **Deck kits collection (the Shop page) → `deck-kits`.** **Now:** default template. **Why:** without it, /collections/deck-kits shows a plain product grid instead of the designed Shop page.
- **8 policy pages → `policy`:** privacy-policy, refund-policy, terms-of-service, shipping-policy, accessibility-statement, a-diy-warranty, 250-deck-deposite-terms-conditions, data-sharing-opt-out. **Why:** 7 of them already look right on publish through the `informatic-pages` / `page` copies; **`data-sharing-opt-out` has no template and shows in the plain page style** (no breadcrumb or policy layout) until switched.
- Optional tidy-up, no visible change: clear the template on the `deck-kit` collection (`deck-kit-mac-version`), the test product `a-diy-composite-deck-kit-testing-pdp` (`products-testing`) and the 20 articles (`custom` / `article`). Full step order, mutations and rollback: `docs/LAUNCH-RUNBOOK.md` §1 and §5 (checklist: `docs/LAUNCH.md` §4).

### 1.3 Order tracker security fix — **Blocks launch**
- **What:** a fix on the order-tracker service (the Cloudflare worker), made by whoever built it. It is not a theme change.
- **Where:** outside Shopify. After the fix: Theme editor › Tracking page › A-DIY Hub › **Lookup request** → POST.
- **Now:** the tracking page asks only for the order number (your decision). The service still returns the customer's name, email, phone, items and PDFs for **any** order number.
- **Why:** anyone can try order numbers one by one and read other customers' personal details. The service must stop returning personal details, limit how many lookups one visitor can make, only accept requests from a-diy.com, and accept POST. Details: `docs/LAUNCH.md` §6.

### 1.4 TinySEO structured data off — **Blocks launch** (quick check)
- **What:** stop TinySEO adding its own Google data (JSON-LD), because the new theme already adds it.
- **Where:** TinySEO app › settings › turn JSON-LD off. In the theme, the TinySEO JSON-LD app embeds are already off (Theme editor › App embeds). Only "broken-link" stays on, which is your choice.
- **Now:** off in the theme. The app's own setting has not been checked.
- **Why:** if both add it, Google sees two copies of the business, website and product data. After publishing, view a product page's source and check that "Organization" appears only once. Some SEO apps switch themselves back on when a new theme is published.

### 1.5 Review numbers shown everywhere — **Done** (client decision)
- **What:** the star rating, review count and star breakdown shown in the announcement bar, review walls and landing pages.
- **Where:** Theme settings › Reviews summary › **Rating** (4.8), **Review count** (1,872), **Distribution** (91,9,0,0,0).
- **Done (docs5): client decision.** The page shows the store-wide 4.8 / 1,872 / 91-9-0-0-0 (was 30,215; changed 17 Dec 2026 to match what live shows: live's count is a script, 1,746 + 1 a day since 13 Aug 2026, so it moves daily); product JSON-LD uses only the product's own reviews. The notes below stay for reference.
- **Now:** filled with 4.8 / 1,872 / 91-9-0-0-0. The Shopify product reviews say 5.0 from 8 reviews (wood) and 4.75 from 4 (composite). The landing pages also say "Rated Excellent on Trustpilot" and "[rating] out of 5 on Trustpilot".
- **Why:** these are claims customers and Google can check. Confirm the source (Trustpilot? all platforms?) and the current numbers. Google's star snippet uses only the Shopify review data, never these typed numbers.

### 1.6 Klaviyo forms — **Blocks launch** (confirm)
- **What:** the free-design-consultation form and the footer newsletter form.
- **Where:** Theme editor › Free design consultation page › Consultation form › **Klaviyo form ID** (`VFGEp4`). Footer › **Klaviyo form ID** (`YqJLxx`). The Klaviyo app embed is on.
- **Now:** both IDs are set and both forms are live in Klaviyo. VFGEp4 is named **"Imran | New Platter Form"** and was last edited in February 2025. YqJLxx is "Footer - Newsletter".
- **Why:** the consultation page exists mainly for this form. Confirm VFGEp4 is the form you want leads to go to. If not, put the right form ID in the setting. If the form ever fails to load, the page shows an empty frame.

### 1.7 Affirm cart drawer message — Nice to have (decision)
- **What:** whether Affirm's own "as low as" message also shows in the cart drawer.
- **Where:** Theme editor › App embeds › Affirm cart drawer. Turn it on and paste the Affirm **public** key into its "public API key" field. Product, size and financing pages already use Affirm's live message with the public key in Theme settings › Cart and delivery › Affirm public API key, which uses the theme default, the same key as the live site.
- **Now:** embed off, its key field empty.
- **Why:** leave it off unless you want Affirm's message in the cart. If you turn it on, ask the developer to hide the theme's own cart financing line so there are not two.

### 1.8 Rename 18 files after publishing — Nice to have (timed)
- **What:** give 15 images and 3 videos clear names (14 images right after the go/no-go; the 15th, the unused Affirm financing logo, waits 7 days), e.g. `Picture-1.png` → `icon-included-tuff-blocks.png`.
- **Where:** Content › Files. The 3 videos can only be renamed there; the developer's tools cannot rename videos.
- **Now:** not renamed, on purpose.
- **Why:** the live theme uses these files by name, so renaming early breaks the live site. Rename them after publishing, at T+1 hour once the go/no-go has passed (the old theme is the rollback target), and push the theme's updated settings in the same minute. Procedure: `docs/LAUNCH-RUNBOOK.md` §2 (14 images + 3 videos; the unused Affirm financing logo waits 7 days); full list and the 11 feature icons: `docs/LAUNCH.md` §5. build/media added 4 more references to rows 13 and 14 (`magnific_remove-…` in the Tailored cards of `collection.deck-material.json` and `collection.deck-size-master.json`); `docs/LAUNCH-RUNBOOK.md` §2.1 and §2.4 now include them.

### 1.12 "Room to Reset" video as MP4 — Looks incomplete
- **What:** the product-page video card "Room to Reset" uses `IMG_2698 2.MOV`, an iPhone .MOV file. Some browsers (Firefox, older Chrome and Windows) cannot play it, so the card shows its poster or nothing.
- **Where:** convert it to MP4 (H.264), upload it in Content › Files, then pick it in Theme editor › Product (all 3 product templates) › Outdoor moments › Card 3 › **Video**. Do this after the launch renames (1.8), or name the new file `room-to-reset.mp4` and skip V3 in the rename batch.
- **Now:** the .MOV is set on product, 250-products and split-payments.

### 1.9 Alaska page — Looks incomplete (still to do)
- **What:** what happens to /pages/deck-builders-alaska, given that A-DIY does not serve Alaska.
- **Where:** Online Store › Pages › Deck Builders in Alaska (leave unpublished or delete). Optionally Online Store › Navigation › URL redirects: `/pages/deck-builders-alaska` → `/pages/deck-builders-near-me`.
- **Now:** the page exists and is **unpublished**, and there is no redirect. Alaska is not in the "Popular States" menu, and no state page lists it as a neighbour (checked). The theme shows Alaska as "not served".
- **Why:** an old link or search result to that address shows "page not found". A redirect sends those visitors to the directory. Alaska is not served (client decision), so keep the page unpublished (or delete it) and add the redirect.

### 1.10 Header Shop menu (mega menu) photos and icons — Looks incomplete
- **What:** a deck photo and 4 small feature icons for each of the two Shop menu cards (Wood, Composite). They show on desktop hover and in the phone menu.
- **Where:** Theme editor › Header › blocks "Mega card" (wood, composite) › **Image**, **Feature 1–4 icon**.
- **Now:** **Filled (build/media):** Wood card photo `pressure-treated-kiln-dried-wood-deck-kit-736760.jpg`, Composite card photo `a-diy-composite-deck-kit-776156.jpg` (the product photos the live mega menu shows) and the 8 live spec icons (`magnific_…`, `Group_2147228895/6_…png`). Was: all 10 empty.
- **Why:** the Shop dropdown shows an empty photo box and feature labels with no icons.

### 1.11 Other site-wide settings — Nice to have
- **Default share image** (Theme settings › SEO and structured data › Default share image): empty. Pages without their own image show no picture when shared on Facebook or in messages.
- **Other profiles (sameAs)** (same place): empty. These are the links that tell Google which social accounts are yours.
- **Partners email** (Theme settings › Contact and chat): empty. Owner decision: the Partners FAQ shows support@a-diy.com, read from the Support email setting (page.partners `contact_email_source` = `email`).
- **Delivery text per plan** (Theme settings › Reserve and split payments): empty. No extra delivery note shows per payment plan.
- **Announcement bar phone avatar** (Theme editor › Announcement bar › Phone block › Avatar): empty. Optional.
- **Header menus** (Online Store › Navigation): the header reads `a-diy-header-left`, `a-diy-header-right` and `a-diy-header-mobile`. The right and phone menus are typed **by handle** in Theme editor › Header › Right menu (handle) / Phone menu (handle), so renaming a menu's handle in Navigation hides its links until the setting is changed too. Check they exist (runbook B8).
- **Social handle "@decks"** (Footer › Social handle; gallery labels "TAG US @decks"; Theme settings social links instagram.com/decks, tiktok.com/@decks, youtube.com/@decks): check these are A-DIY's own accounts.

---

## 2. Home page

| # | What | Where | Now | Why it matters | Priority |
|---|---|---|---|---|---|
| 2.1 | Hero photo (plus 3 slide photos and a phone version) | Theme editor › Home › Image banner (hero) › **Image**, **Mobile image**; blocks "Slide" 1–3 › **Image** | **Filled (build/media):** Image = `HOMEPAGE_HERO.png`; phone slides 1–3 = `banner_1/2/3.jpg` (live mobile_image_1–3). Was: empty (alt texts are written) | the top of the home page is a plain coloured block behind "Meet Your New Favorite Place" | Done (check the photos on the preview) |
| 2.2 | Customer videos for "Every Deck Has a Story" | Content › Metaobjects › Customer video › video-01 … video-15 › **video**, **poster** (the files are in the media list) | **Done (docs5):** video file on all 15 (`media-apply`); video-02 is the truck video, title "Engineered to hold up to 15,000 lbs". **Still to do:** a cover image (**poster**) on the 14 entries without one (all but video-02); without it the card shows the video's own preview | the sliders now show the 15 videos | Looks incomplete (posters) |
| 2.3 | 4 icons in the trust strip ("World's First…", "American Engineering", "Patented Deck System", "5 Years Structural warranty") | Home › Icon strip › Item 1–4 › **Icon** (or pick a **Built-in icon**) | **Filled (build/media):** `parquet.png`, `Scandinavian_Design.png`, `file-badge.png`, `medal.png`. Was: empty | text only, no icons | Looks incomplete |
| 2.4 | 3 press logos (Home Living Handbook, Medium, Haute Living) | Home › Logo bar › Logo 1–3 › **Logo** | **Filled (build/media):** `logo-homelivinghandbook-color.png`, `image_1.png`, `haute-living.webp`. Was: empty | the press names show as plain text instead of logos | Looks incomplete |
| 2.5 | Video for "A Deck So Easy, Anyone Can Build It" | Home › Image with text (easy_build) › **Video** (Shopify file) or **Video URL**; icons for its 2 icon items | **Filled (build/media):** video `Cropped Video.mov`, poster `Frame_2147260040.png`, icons `Frame_2147260122/123.png`. Was: empty | the section shows the text card only, with no video beside it | Looks incomplete |
| 2.6 | Financing logo strip (Klarna / Affirm) | Home › Image with text (financing) › **Image** | **Filled (build/media):** `Frame_1597879816.png`. Was: empty | "Flexible Payment Plans" shows with no logos | Looks incomplete |
| 2.7 | 8 feature icons under the Wood and Composite cards | Home › Product cards › Feature blocks › **Icon** | **Filled (build/media):** the 8 live mega-menu spec icons. Was: empty | features show without icons. The card photos use the product photo, which is fine | Nice to have |
| 2.8 | Photo gallery "A-DIY, in real life" (127 photos) | Home › Photo gallery › Photo 1–29 › **Image**, then Photo group 1–14 › **Photo 1–7** | **Filled (build/media, build/gallery):** all 127 live gallery photos in live order; 14 at load, +7 per LOAD MORE, like a-diy.com (one live photo, `image_1_3da9fcff-….png`, was not in Files and was skipped; add it as photo 5 if it is uploaded). Was: 29 slots, **0 photos** | the whole section is **hidden** until photos are added (agreed) | Looks incomplete |
| 2.9 | Source logos on the review wall (Google, Trustpilot, Facebook) | Home › Reviews wall › **Google / Trustpilot / Facebook logo** | empty | optional. The source name shows as text | Nice to have |

Claims on this page to confirm (Nice to have): "The World's First and Only…", "A-DIY **Patented** Deck System". Owner decision: "**patented**". The theme's How-to text now says "patented". Store content still says "patent-pending" in the product descriptions and two articles: see §22.

---

## 3. Product pages (Wood kit, Composite kit, $250 reserve, split payments)

| # | What | Where | Now | Why it matters | Priority |
|---|---|---|---|---|---|
| 3.1 | **Composite kit specs and "What's Included"** | Products › A-DIY Composite Deck Kit › Metafields › **Spec cards** (`custom.spec_cards`) and **Included** (`custom.included`). Pick or create Content card entries | **Done (docs5):** set by `content-fixes-apply` (4 new content cards `product-specs-composite-01/02`, `product-included-composite-01/02`, plus reused wood cards, approved by the owner) | the Composite product page shows Product Details | — |
| 3.2 | Specs and "What's Included" on the reserve, split-payment and balance-payment kits | Products › each of the 6 kits (250-…wood, 250-…composite, …-split-payments ×2, …-balance-payment ×2) › Metafields › Spec cards / Included. The wood ones can reuse the wood kit's 6 + 4 entries | empty (only the two main kits have them) | the Product Details section is missing on those pages | Looks incomplete |
| 3.3 | Small images for the 4 "What's Included" cards and the spec cards | Metaobjects › Content card › product-included-01…04 › **image** (or **icon**); product-specs-01 › image | **Done (docs5):** image on product-included-01…04 (`media-apply`). Spec cards: no live per-card image, left empty. Was: empty. The old icons exist: Feat-Icon-1.png, Picture-1.png and others | the included cards show text only, with no icon | Looks incomplete |
| 3.4 | "Every Deck Has a Story" videos on product pages | Same customer video files as 2.2, then Theme editor › Product › Video carousel › **Videos** (pick the entries). Also on the material, size, state, city, consultation, Why A-DIY, Deck vs Patio and RV pages | **Done (docs5):** all 12 carousels pick video-01…15 and fall back to every Customer video entry (theme d0482b5) | — | counted with 2.2 |
| 3.5 | Cover image for the "A Real Deck. Made Simple." video | Theme editor › Product (and Shop page) › Video › **Cover image** | empty (YouTube link set) | optional. Without it, the YouTube player's own thumbnail shows | Nice to have |
| 3.6 | Financing band logo image | Product › Image with text (finance_band) › **Image** (all 3 product templates) | **Filled (build/media):** `Frame_1597879816.png` on product, 250-products and split-payments. Was: empty | "Flexible Payment Plans" shows without the Klarna/Affirm logos | Looks incomplete |
| 3.7 | Comparison column logos (A-DIY / Contractor / Traditional DIY) | Product › Comparison table › column blocks › **Logo** | empty | optional. Column titles show as text | Nice to have |

---

## 4. Shop page (Deck kits collection)

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 4.1 | Template switch | see 1.2 | not switched | | (counted in 1.2) |
| 4.2 | 5 icons in the "Engineered for 15,000+ lbs…" strip | Theme editor › Collection: deck-kits › Icon strip › Item 1–5 › Icon / Built-in icon | **Filled (build/media):** the 5 live `fi_*` icons from live collection.json. Was: empty | text only | Looks incomplete |
| 4.3 | Video cover image | Shop › Video › Cover image | empty | optional (YouTube thumbnail shows) | Nice to have |

---

## 5. Material pages (Wood, Composite) and the 24 size pages

| # | What | Where | Now | Why it matters | Priority |
|---|---|---|---|---|---|
| 5.1 | **Size-card photos** (one per size) | Metaobjects › Deck size page (extra) › each size entry (e.g. wood-12x18-seo) › **card_image** | **No proposal:** the live size cards used product/variant images. Was: **0 of 24** sizes. The card falls back to the size's hero photo, which `hero-apply` set on all 24, then the variant or product photo | every size card falls back to the product or variant photo, so all cards look alike. The file list has 24 card images | Looks incomplete |
| 5.2 | "What can you fit on a [size] deck?" heading | Deck size page (extra) › each size › **fit_heading** (also eyebrow and timeline_intro) | filled on 12×12 wood and 12×12 composite only; **empty on 22 sizes** | on those 22 size pages the "Space planning" section has no heading | Looks incomplete |
| 5.3 | **Deck-layer diagram** (exploded deck) | Deck size page (extra) › wood-material and composite-material › **layers_image** (or Theme editor › Material page / Size page › Deck layers › Exploded image) | **Filled (build/media):** Theme editor › Material and Size pages › Deck layers › Exploded image = `sdp-exploded-deck-kit.jpg` (wins over the metaobject). Was: empty (2 of 2) | "How Is an A-DIY Deck Built?" shows the numbered layer list with no picture | Looks incomplete |
| 5.4 | **Hotspot positions** for the 5 numbered dots on the diagram | Metaobjects › Content card › material-wood-layer-01…05 and material-composite-layer-01…05 › **hotspot_x** (% from left), **hotspot_y** (% from top) | **0 of 10** | no numbered dots on the diagram. Set these after 5.3, by eye in the preview | Looks incomplete |
| 5.5 | Photos for the "In the crate" cards | Content card › material-wood-crate-01…04, material-composite-crate-01…05 › **image** | **Done (docs5):** image on all 9 (`media-apply`). Was: 0 of 9 | — | — |
| 5.6 | **"Tailored to Your Space" photos** (Deck Height, Uneven Ground) | Theme editor › Material page and Size page › Multicolumn "Tailored" › Card 1 and Card 2 › **Media = Image** and **Image**. The product page already uses the two "magnific_…" photos | **Filled (build/media):** `magnific_remove-the-deck-underneat_rgwzURBxtc.png`, `magnific_remove-the-front-tree-and_dtvjtN9XSL.png` (both in the launch rename batch; runbook §2 updated). Was: empty on both templates | two text-only cards where the product page shows photos | Looks incomplete |
| 5.7 | Material page crosslink banner image | Deck size page › wood-material › **xl_image** | **Done (docs5):** wood-material xl_image and kit_image, composite-material kit_image (`media-apply`). Was: empty | — | — |

---

## 6. Deck-type pages (7: Backyard, DIY, Floating, Mobile homes, Patio, Prefab, Platform)

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 6.1 | Template switch | see 1.2 | | | (counted in 1.2) |
| 6.2 | Texts (H1, intro, detail) | Page › Metafields › type_h1, type_intro, type_detail_heading, type_detail_body | **done, 7 of 7** | | — |
| 6.3 | 6 icons in the proof strip | Theme editor › Page: deck-type › Icon strip (proof) › Item 1–6 › Icon / Built-in icon | empty | text only | Looks incomplete |
| 6.4 | Card images for "Buying", "Kit" and "Ways" (3 + 3 + 3 cards) | deck-type › Multicolumn sections › cards › Image | empty | optional. The cards show as text cards | Nice to have |
| 6.5 | Claim to confirm | proof strip item 6 "Sourced and manufactured in the USA…" (also "USA-made" on About, How-to, Why Customers) | | confirm it is accurate | Nice to have |

---

## 7. State pages (48) — template "state-seo"

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 7.1 | Contractor, questions, permits, three ways, cities, FAQ, CTA texts | Page › Metafields (`state_seo`) | **complete on all 48** (46 fields each) | — | — |
| 7.2 | Icons for the "Three Ways to Build" cards | Theme editor › Page: state-seo › Multicolumn (three_ways) › Way 1–3 › **Media** (now "Number" 1, 2, 3; switch to "Icon" and pick an icon if you want the drawn icons) | numbers 1–3 | design choice: numbers or icons | Nice to have |
| 7.3 | 5 icons in the "Which deck" strip | state-seo › Icon strip (which_deck_icons) › Item 1–5 | **Filled (build/media):** same 5 `fi_*` icons. Was: empty | text only | Looks incomplete |
| 7.4 | "Panel 3 note" | page field `state_seo.panel_3_note` | does not exist on any state. The template reads it | the third contractor panel has no note (panels 1 and 2 do). Add it only if you want one | Nice to have |
| 7.5 | Directory tile teasers for the 40 states without city pages | Metaobjects › City SEO · State › each state › **directory_teaser** | 10 of 50 filled | tiles show without a "Buffalo · Brentwood"-style line | Nice to have |

## 8. City pages (100) — template "city-seo"

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 8.1 | Builders, questions, climate, permits, service area, **FAQ heading**, CTA | Page › Metafields (`city_seo`) | **complete on all 100** (51 fields each) | — | — |
| 8.2 | **Bar levels** for the 3 options (Upfront cost / Your time & effort / Planning guesswork) | Theme editor › Page: city-seo › Multicolumn (builders) › Option 01/02/03 › **Meter 1/2/3 value** (0–100 %) | not set. All 9 bars sit at the default 50 % | the bars look identical for Contractor, Traditional DIY and A-DIY kit, so they compare nothing. One setting covers all 100 city pages | Looks incomplete |
| 8.3 | 5 icons in the "Which deck" strip | city-seo › Icon strip (which_deck_icons) | **Filled (build/media):** same 5 `fi_*` icons. Was: empty | text only | Looks incomplete |
| 8.4 | "What's included" card images (8 cards) | city-seo › Multicolumn (included) › cards › Image | empty | text-only cards. Optional | Nice to have |

## 9. Deck Builders Near Me (directory)

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 9.1 | Hero photo | Theme editor › Page: deck-builders-near-me › Hero split › **Image** | **Filled (build/media):** `deck-builders-near-me-hero.png`. Was: empty | no photo beside the heading and search | Looks incomplete |
| 9.2 | Alaska | see 1.9 | | | |

---

## 10. Free design consultation (and /pages/design-consultation)

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 10.1 | Klaviyo form | see 1.6 | | | (counted in 1.6) |
| 10.2 | Hero photo | Theme editor › Page: free-design-consultation › Image banner › Image, Mobile image | **Filled (build/media):** `Why_A_diy.png`, mobile `Group_2147228911.jpg`. Was: empty | plain block behind "The World's First and Only Professional Grade Deck Kit" | Looks incomplete |
| 10.3 | **Icons for the 4 "Plan your deck with confidence" cards** | … › Multicolumn (plan) › Card 1–4 › **Icon** (pick from the built-in list) | all 4 show the default ✓ check icon | four identical icons. Choose one per card (e.g. user, info, calendar, cart) | Looks incomplete |
| 10.4 | 4 round images for "Why Build With A-DIY?" | … › Multicolumn (why_build) › Card 1–4 › Image | **Filled (build/media):** `Background_a9e33581….png`, `Background-1_cc22935e….png`, `Background-2_667581ce….png`, `Background-3.png`. Was: empty | cards show without their round pictures | Looks incomplete |
| 10.5 | "A Deck So Easy" video + 2 icons | … › Image with text (easy_build) › Video; icon items › Icon | **Filled (build/media):** video `Cropped Video.mov`, poster `Frame_2147260040.png`, icons `Frame_2147260122/123.png`. Was: empty | text card only, no video column | Looks incomplete |
| 10.6 | Photo gallery | … › Photo gallery › add Photo blocks | **Filled (eefe448):** the 29 home "A-DIY, in real life" photos (same wireframe section). Was: 0 photos | — | — |
| 10.7 | Icons for the 3 contact rows (chat / email / call) | … › Consultation form › Contact rows › Icon | **Filled (build/media):** `Background-2.png` (chat), `Background.png` (email), `Background-1.png` (call). Was: empty | optional | Nice to have |
| 10.8 | Claims to confirm | why_build cards: "laser-cut for a perfect fit", "Sustainably sourced"; hero "World's First and Only" | | flagged during the build as needing confirmation | Nice to have (grouped in 2.x note) |

## 11. Why A-DIY

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 11.1 | Hero photo | Page: why-a-diy › Image banner › Image, Mobile image | **Filled (build/media):** `Why_A_diy.png`, mobile `Group_2147228911_1.jpg`. Was: empty | plain block | Looks incomplete |
| 11.2 | 6 icons + 3 row images in "Why choose A-DIY" | … › Image with text (why_choose) › icon items (Icon / Built-in icon); Row 1–3 › Image | **Partly filled (build/media):** row 1–3 images (`image_8346*`) and row icons (`Frame_2147260049/50/51.png`). The 6 icon items are still empty (no live equivalent). Was: empty | text only | Looks incomplete |
| 11.3 | Pain-point card images, steps image, comparison logos | … › Multicolumn (pain_points) › Image; Steps › Image; Comparison › Logo | **Partly filled (build/media):** steps image `Photo_Jul_26_2026_3_05_43_PM.jpg`. Pain-point cards are icon/number cards; comparison logos still empty. Was: empty | optional | Nice to have |
| 11.4 | Photo gallery | … › Photo gallery | **Filled (eefe448):** the 29 home real-life photos. Was: 0 photos | — | — |

## 12. About us

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 12.1 | Hero photo | Page: about-us › Image banner › Image, Mobile image | **Filled (build/media):** `About_Us.png`, mobile `Frame_2147260190.png`. Was: empty | plain block | Looks incomplete |
| 12.2 | Mission video or image + 2 icons | … › Image with text (mission) | **Partly filled (build/media):** image `image_8556.png`; the 2 icon items are still empty. Was: empty | text only, no media column | Looks incomplete |
| 12.3 | 6 material feature icons | … › Product cards (materials) › Feature › Icon | empty | features without icons. Card photos use the product photo | Nice to have |

## 13. Deck vs Patio

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 13.1 | Hero photo | Page: deck-vs-patio › Image banner | **Filled (build/media):** `dvp-hero.png`. Was: empty | plain block | Looks incomplete |
| 13.2 | Photos for "story", "ground level" and "foundation" (3 image-with-text sections) | … › Image with text › Image | **Filled (build/media):** `dvp-story.png`, `dvp-ground-level.png`, `dvp-foundation-infographic.png`. Was: empty | three text-only cards in a row of the page | Looks incomplete |
| 13.3 | "The long view" banner + 8 tile photos | … › Before / after › Banner image; Tile 1–8 › Image | **Filled (build/media):** banner `dvp-y10-cta-texture.png`, tiles `dvp-y10-*` (8). Was: empty | the tiles hide and the banner is missing | Looks incomplete |
| 13.4 | 6 "reasons" card images, kit steps image, comparison logos | … | **Partly filled (build/media):** 6 reasons `dvp-reason-1…6.jpg`, kit image `dvp-kit-main.png`. Comparison logos still empty. Was: empty | optional | Nice to have |
| 13.6 | Customer videos and photo gallery | Page: deck-vs-patio › Video carousel › **Videos**; Photo gallery › add Photo blocks | **Videos done (docs5):** video-01…15 picked. Gallery: 0 photos | the gallery is hidden | Looks incomplete (gallery) |
| 13.7 | **Larger patio photo** for the phone comparison | Page: deck-vs-patio › Comparison table › column "Patio" › **Photo (phones)** | Built (theme 3db3574, a50af09): phone layout "One card" with `dvp-cmp-deck.png` and `dvp-cmp-patio.png`, alt text written (`dvp-alt`). The row "Doing it yourself" is in. **Still to do:** `dvp-cmp-patio.png` is small; upload a larger patio photo and pick it here | the patio photo shows small or soft | Looks incomplete |
| 13.5 | SEO description | Online Store › Pages › Deck vs Patio › Search engine listing › Description | **Done (docs5):** written (`meta-descriptions`) | — | — |

## 14. RV decks (Modular RV deck)

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 14.1 | Hero photo | Page: modular-rv-deck › Hero split › Image | **Filled (build/media):** `rv-hero-travel-trailer-deck.png`. Was: empty | no photo | Looks incomplete |
| 14.2 | "Story" image + 4 photos, "delivery" and "steps" images | … › Image with text sections | **Filled (build/media):** story poster `rv-build-video-easiest-deck-thumb.jpg`, photos `rv-sin-city-*` (4), delivery `rv-deck-kit-crate-delivery.png`, steps `rv-deck-steps-railings.png`. Was: empty | text-only cards | Looks incomplete |
| 14.3 | 6 "best for" card images, layer diagram | … › Multicolumn (best); Deck layers › Exploded image | **Partly filled (build/media):** layer diagram `sdp-exploded-deck-kit.jpg`. The 6 "best for" cards are icon cards (live had no card images). Was: empty | optional | Nice to have |
| 14.4 | RV photo gallery (7 photos in the file list, `rv-gallery-*` in `media-todo.json`) | … › Photo gallery | 0 photos | hidden | Looks incomplete |
| 14.5 | Side photo for "Best deck for an RV" | Page: modular-rv-deck › Multicolumn (best) › **Side photo** (`aside_image`) | empty. The wireframe photo ("Two dogs…", `rv-gallery-06`) is not uploaded | a grey panel beside the 6 cards | Looks incomplete |

## 15. Financing

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 15.1 | Hero photo | Page: deck-financing › Hero split › Image | empty | price card moves under the copy, no photo | Looks incomplete |
| 15.2 | "Ways to pay" card images (6), steps image, provider logos in the comparison (6) | … | empty | optional. Provider names show as text | Nice to have |

## 16. Partners

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 16.1 | Hero photo | Page: partners › Hero split › Image | empty | no photo | Looks incomplete |
| 16.2 | Partner portal links | Theme settings › Contact and chat › Partner application URL `/apps/hub/partner/apply`, Partner login URL `/apps/hub/partner` | filled | click both on the preview theme to confirm they open the partner app | Looks incomplete (confirm) |
| 16.3 | SEO description | Pages › Partners › Search engine listing | **Done (docs5):** written (`meta-descriptions`) | — | — |
| 16.4 | Promise, track and "how it works" images | … | empty | optional | Nice to have |

## 17. Landing pages: "How to build your own deck" and "Why customers choose A-DIY"

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 17.1 | Hero photos | Page: how-to-build-a-deck / why-customers-choose-adiy › Hero split › Image | empty | no photo beside the headline | Looks incomplete |
| 17.2 | Crate card images (8) on Why Customers; "paths", "stories" and "options" card images on both | … › Multicolumn › cards › Image | **Partly filled (build/media):** How-to: 3 stories cards (Anthony, Monica, Megan photos from the live page) and the built/custom/financing images. Why Customers and the path/option cards: still empty (icon cards, or no live image). Was: empty | text-only cards | Looks incomplete |
| 17.3 | Trustpilot logo in the top bar | … › Landing top bar › Logo | empty | rating line shows without the logo | Nice to have |
| 17.4 | 2 photo strips (How-to) | … › Photo gallery (strip_1, strip_2) | 0 photos | hidden | Nice to have |
| 17.5 | Claims to confirm | "Rated Excellent on Trustpilot • 5,000+ Decks Built"; patent wording settled: "patented" everywhere in the theme | | confirm the wording | (grouped with 1.5) |

## 18. Reviews (page and every review wall)

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 18.1 | Photos for 24 photo reviews | Metaobjects › Review › e.g. review-004 › **photos** | **Done (docs5):** photos written (`media-apply`) | — | — |
| 18.2 | Videos and posters for 21 video reviews | Review › **video**, **poster** (they also have no body text) | **Done (docs5):** videos written (`media-apply`); posters left empty, as proposed | — | — |
| 18.3 | Images for 8 screenshot reviews | Review › review-011, -012, -015, -017, -018, -021, -022, -098 › **photos** (no body text either) | **Done (docs5):** images written (`media-apply`) | — | — |
| 18.5 | Decision: write the media proposals | `wireframe/import/media-proposals.md` (customer videos, content cards, reviews) | **Done (docs5):** approved and written (`media-apply`, 85 fields) | — | — |
| 18.4 | Source (Google / Trustpilot) for 31 reviews | Review › **source** | empty on 31 | no source logo or label on those cards | Nice to have |

## 19. Tracking page (A-DIY Hub)

- Security fix: see 1.3.
- Video poster: Theme editor › Tracking › A-DIY Hub › Video block › **Poster**. It is empty, so the YouTube thumbnail shows. Nice to have.

## 20. Consultation thank-you page (dc-ty-page)

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 20.1 | Hero photo | Page: dc-ty-page › Image banner | **Filled (build/media):** `Why_A_diy.png`, mobile `Group_2147228911.jpg`. Was: empty | plain block | Looks incomplete |
| 20.2 | 8 kit feature icons | … › Product cards › Feature › Icon | **Filled (build/media):** the 8 live wood/composite feature icons. Was: empty | optional | Nice to have |

---

## 21. Search-engine descriptions (SEO)

| # | What | Where | Now | Why | Priority |
|---|---|---|---|---|---|
| 21.1 | **Home page description** (cart, search, 404 and the blog reuse it). Note: the QA report's "Pro grade DIY deck kits." is the local preview's test data; the live text is the one in "Now" | Online Store › Preferences › Home page meta description | "Welcome to A-DIY – Our DIY Deck Kits are affordable, easy to assemble, and eco-friendly, crafted just for you." The Admin API cannot write it | 4 pages share one generic text. Write a proper home description (**still to do**) | Looks incomplete |
| 21.2 | **Blog description** | Online Store › Blog posts › Manage blogs › News › Search engine listing | **Done (docs5):** written (`meta-descriptions`) | — | — |
| 21.3 | Partners and Deck vs Patio | see 16.3 and 13.5 | | | (counted there) |
| 21.4 | Shop page (Deck kits) | Products › Collections › Deck kits › Search engine listing | **filled** ("Shop Professional Grade DIY Deck Kits…") | done (`docs/LAUNCH.md` §3 updated) | — |
| 21.5 | **Out-of-date claims in existing descriptions** | Pages › Search engine listing on: **Floating deck kits** ("assembled in under 1 hour", "Starting at $20/sqft"), **Deck kits for mobile homes** ("builds in under an hour, ships free"), **Why customers choose A-DIY** ("4.9-star rating from over 5,000 verified buyers"), **About us** ("assemble with a wrench—no tools", "USA-made") | **Partly done (docs5):** "$20/sqft" and "ships free" removed (`seo-alt-fixes`). Still there: "assembled in under 1 hour" (floating), "builds in under an hour" (mobile homes), and the Why customers and About us texts | Google shows numbers that do not match the page | Looks incomplete |

---

## 22. Store copy that contradicts owner decisions

Admin text, not theme text. The theme's own copy already follows the owner decisions (recheck-5: no theme copy mistakes). Rows 22.1–22.6, 22.8 and the "Kilin" badge were rewritten by `content-fixes-apply` on 2026-12-15 (`wireframe/import/APPLIED.md`; undo: rollback `20261215T222726Z/`).

| # | What | Where | Now | Why it matters | Priority |
|---|---|---|---|---|---|
| 22.1 | Reserve, split-payment and balance-payment kit descriptions | Products › `250-…` ×2, `…-split-payments` ×2, `…-balance-payment` ×2 › Description | **Done (docs5):** "pre-cut", "deck blocks", "patent-pending" and "2 x 6 joists" replaced with the main kit's wording ("Tuff Block footings", "patented", "2 x 8") | — | — |
| 22.2 | Wood and Composite kit descriptions | Products › `pressure-treated-kiln-dried-wood-deck-kit`, `a-diy-composite-deck-kit` › Description | **Done (docs5):** "patented" | — | — |
| 22.3 | Typo "Borde r" | wood reserve, split and balance descriptions | **Done (docs5)** | — | — |
| 22.4 | Patent wording in articles | articles `diy-outdoor-platform-deck-guide`, `modular-decking-system-worth-it` | **Done (docs5):** "patented" | — | — |
| 22.5 | Free shipping promise | article `modular-decking-system-worth-it` | **Done (docs5):** now "$199 standard shipping". The "$5,500" claim was left as is (not verified) | — | Nice to have (confirm $5,500) |
| 22.6 | Shipping time | article `does-a-deck-add-value-to-your-home` | **Done (docs5):** "5-10" is now "10 to 14 business days". "Under 2 weeks" from decision to completion was kept (owner to decide) | — | Nice to have |
| 22.7 | **Deposit terms placeholder** | Online Store › Pages › $250 Order Deposit Terms & Conditions, §4 | "between **[DATE]** and **[April 30, 2027]**" (brackets still in). §3 "freight is included" stays (client decision) | an unfinished legal page on the reserve checkout path | Looks incomplete (**still to do**) |
| 22.8 | Page titles | Online Store › Pages | **Done (docs5):** about-us is "About Us", dc-ty-page is "Thank You". Optional titles for faq, free-design-consultation and why-a-diy were not applied; home title in Online Store › Preferences: check it is more than "A-DIY" | — | Nice to have |
| 22.9 | **Heading levels in Admin HTML** | the wood kit description (also its reserve, split and balance copies) starts with `<h4>`; refund, shipping and warranty policies, build-it-right, articles 07, 14, 17 and data-sharing use `<h3>`–`<h5>` straight under the page H1 | heading skips (h1 → h4) | accessibility and SEO outline (a11y-3). Use H2, then H3; no wording change needed | Looks incomplete (**still to do**) |
| 22.10 | Organization description | Online Store › Preferences › Home page meta description (the shop description) | the theme's Organization JSON-LD has no `description` (Google lists it as recommended) | write a proper shop description first (21.1); the developer can then add it to `json-ld-organization` | Nice to have |
| 22.11 | **Refund policy: 20% restocking fee** | Online Store › Pages › Refund policy | the 20% restocking fee and customer-paid return freight were flagged, not changed (legal text) | the owner must confirm or change the wording | Looks incomplete (**still to do**) |
| 22.12 | **Article wording** | Online Store › Blog posts › `pvc-vs-composite-decking` ("Tool-Free Assembly"); `how-to-build-ground-level-deck` ("cuts were made before shipping") | flagged, not changed | contradicts "only a drill is needed" and "never pre-cut" | Looks incomplete (**still to do**) |

Also flagged and left as written: customer testimonials that say "pre-cut" (customers' own words), and the steps (composite) SEO line "Ships free with your deck kit" was rewritten by `seo-alt-fixes` to "Ships with your deck kit".

---

## For the developer (not owner content, not counted)

- **Size pages with no twin (8):** wood 6×12, 6×16, 6×20, 8×12, 8×16, 8×20, 12×18 and composite 12×16. The crosslink banner button links only to the twin's collection, and these have no twin, so the "See the composite / wood deck kits" button has no link. The entries do have `xl_link` (the material collection URL). Bind the button to `twin…url`, else `xl_link`.
- **Empty video sliders:** done. `video-carousel` has **Hide when there are no videos** (`hide_when_empty`, on for Deck vs Patio) and **show all Customer video entries** (`use_all`, on in the 12 templates). Entries without a video file are skipped.
- **Klaviyo footer form:** `YqJLxx` is set in the footer (parity with live). No action needed.

---

## Sources
- docs5 update (2026-12-16): `wireframe/import/APPLIED.md`, `MEDIA-APPLIED.md`, `META-APPLIED.md`, `SEO-ALT-APPLIED.md`, `run-log.jsonl` and the `rollback/` folders; QA reports `recheck-5.md`, `a11y-3.md`, `code-review-3.md`, `cart-flow-live.md`, `visual-diff-4.md`; theme `restructure` at a50af09.
- QA reports for the docs4 update: `recheck-4.md`, `code-review-2.md`, `visual-diff-3.md`, `shopify-shots/fa364ea/summary.md`.
- Theme: `/home/user/adiy_noibu_v2` at `restructure` (a706e9b; docs4 rows at eefe448): templates, section groups, `config/settings_data.json`, section schemas and snippets that read metafields.
- `docs/LAUNCH.md`, `README.md`; `wireframe/import/run-plan.md`, `run-log.jsonl`, `file-renames.md`, `media-todo.json`.
- QA reports: `visual-diff-2.md`, `interactions.md`, `apps-compat.md`, `launch-templates.md`, `theme-editor.md`, `review-home.md`; `wireframe/INTEGRATION_NOTES.md`.
- Live store (read only, 2026-12-15): metaobject definitions and entries (content_card, deck_size_extra, deck_size_page, review, customer_video, faq_category, city_seo_state), all 149 state and city pages' metafield keys, page SEO and custom fields, products' spec, included and badge metafields, menus, the Alaska page and redirects. Klaviyo (read only): forms VFGEp4 and YqJLxx.
