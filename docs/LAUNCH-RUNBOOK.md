# Launch-day runbook: switching a-diy.com to the A-DIY theme

Prepared 2026-12-15; updated for `restructure` at eefe448 (docs4), at a50af09 (docs5, 2026-12-16: steps at a glance, B7 two ways to remove the leftover Dawn files, B10 Hawaii, B11 promotion switch, §2 counts, §6.5 decisions) and at fae6b4c (docs6, 2026-12-16: alias templates, Shop Pay reserve test, LocalBusiness, §2 rename counts incl. header-group). This is a plan only: **nothing in it has been run.** Every mutation, theme push and publish below is written out to be run on launch day by the person doing the launch.

| | |
|---|---|
| New theme | `gid://shopify/OnlineStoreTheme/324555735062`, "A-DIY Restructure – preview [DO NOT PUBLISH]", role UNPUBLISHED. Source: repo `/home/user/adiy_noibu_v2`, branch `restructure` (live checks at `a706e9b`; the branch is now at a50af09, so re-check at T-1) |
| Current live theme (rollback target) | `gid://shopify/OnlineStoreTheme/236198330390`, "adiy_noibu_v2/main", role MAIN |
| Store | a-diy.com (`0456/9638/5046` CDN path) |
| Related notes | `adiy_noibu_v2/docs/LAUNCH.md` (checklist), `adiy_noibu_v2/docs/CONTENT-CHECKLIST.md` (store content), `qa/reports/launch-templates.md`, `qa/reports/apps-compat.md`, `qa/reports/seo-audit.md`, `import/file-renames.md` |

## Launch steps at a glance

Each step is covered below. In order:

1. **Template reassignments**: 7 deck-type pages → `deck-type`, Shop collection `deck-kits` → `deck-kits`, 8 policy pages → `policy`, at T+1 min (§1.2, mutations M1–M3). The alias templates cover 14 of these on publish; `deck-kits` (M2) and `data-sharing-opt-out` (M3 `optout`) are the two visitors would notice.
2. **App embeds**: check on the preview at T-1 and on the live theme at T+5 that Gorgias, Klaviyo, Aimerce, Noibu, partner-attribution, referred-banner and TinySEO broken-link are on (§3, B4).
3. **TinySEO structured data off**: the 5 TinySEO JSON-LD embeds are off in the new theme; also turn JSON-LD off in the TinySEO app at T-1, and re-check at T+5 (B6, §3). The theme's own LocalBusiness (home page, 53 Knightsbridge Rd, Piscataway) replaces TinySEO's store block.
4. **Promotion switch off**: `promo_enabled` off and `free_shipping_threshold` blank at launch (B10, B11).
5. **Test checkouts**: standard, $250 reserve (one paid with Shop Pay: the order must carry the `Estimated Delivery Month` property) and split payments, on the preview at T-1 and live at T+5 (§4 T-1 step 7, T+5 checks). Also check that Affirm shows one line only.
6. **File renames**: 15 images and 3 videos, after publishing. 14 images with one `fileUpdate` at T+1 h once the go/no-go passes, with the theme references updated and pushed in the same minute; the 15th (unused by the new theme) after 7 days; the 3 videos renamed in Admin (§2).
7. **Rollback**: re-publish the old theme, revert the suffixes, revert the file names if §2 ran (§5). Store content writes have their own rollback files (`docs/CONTENT-CHECKLIST.md`, "How to undo a write").
8. **Leftover Dawn files**: remove the 211 leftover Dawn files on the preview theme before it is published, with a full CLI push or by moving to a fresh unpublished theme (B7).

## How this was checked (read-only, 2026-12-15)

- Admin GraphQL, every connection read in full: `pages` (188), `collections` (30), `products` (17), `blogs` (1), `articles` (20), `themes`, the 18 file nodes, `files` name search, the page metafields `custom.type_*` and `custom.faqs`, and the `faq_category`, `review` and `customer_video` metaobjects.
- Live theme `236198330390`: `config/settings_data.json`, `layout/theme.liquid` and `snippets/cart-drawer.liquid`, read with `cat`, `jq` and `grep` only.
- Preview theme `324555735062`: the file list and checksums, and `config/settings_data.json`, read through GraphQL `theme.files`.
- Repo `restructure`: `git status` was clean. I compared md5 checksums with the preview and grepped every `templates/*.json`, `sections/*.json` and `config/settings_data.json` for the 18 file names, as `shopify://shop_images/…`, `shopify://files/videos/…` and CDN `/files/…` URLs.

---

## 0. Launch blockers and go/no-go gates

Clear each of these before T-0. Each one is explained further down.

| # | Item | Status | Gate |
|---|---|---|---|
| B1 | **The order-tracker worker leaks personal data.** `/track?order=N` returns name, email, phone and PDFs for any order number. The new `order-hub` looks up by **order number only** (owner decision: no email asked), so the worker must return **shipping status only** (status, dates, items, resource links), never name, email, phone or address; plus rate limit, CORS to a-diy.com and POST (LAUNCH.md §6). | Open (worker owner) | **Blocking.** Don't publish until the worker returns shipping status only for a guessable number, or until `page.tracking` is held back. |
| B2 | **The preview theme has drifted from `restructure`.** 12 of 42 checked files have different checksums: `config/settings_data.json`, `templates/article.json`, `collection.deck-kits`, `collection.deck-material-hub`, `collection.deck-material`, `collection.deck-size-master`, `page.city-seo`, `page.deck-type`, `page.free-design-consultation`, `page.state-seo`, `page.why-a-diy` and `password`. Several preview files were saved at 18:22–18:34 UTC, after the last repo commit at 18:15. | Open | **Blocking.** At T-1, decide which side is right. Either pull the preview into the repo, or push `restructure` to the preview. Then re-verify. |
| B3 | **The preview theme's `theme_bash` workspace holds stale pending edits.** It has a Dawn-style tree: 14 templates, `"current": "Dawn"`, and pending edits to `layout/theme.liquid`, `locales/en.default.json`, `templates/404.json`, `cart.json`, `collection.deck-sizes.json`, `index.json` and `search.json`. A `theme_commit` on this theme would overwrite the real A-DIY files with them. | Open (not caused by this audit; nothing was changed) | **Blocking for tooling.** Never call `theme_commit` or `theme_publish` from the MCP on `324555735062`. Do every push with Shopify CLI from the repo. Ask whoever owns that MCP session to **discard the pending edits** (do not commit them), or ignore them and never commit. **Never `theme_publish` via the MCP**, on any theme. |
| B4 | **App embeds sit under `presets["A-DIY"].blocks` with `"current": "A-DIY"`, not under `current.blocks`.** Shopify should apply the preset, but this is not proven on this store. | Verify at T-1 | Open the preview with `?preview_theme_id=324555735062` and view the source. Gorgias, Klaviyo, Noibu (`data-noibu-source="theme-app-embed"`), Aimerce and adiy-payment-plans must all be present. If one is missing, turn it on in Theme editor › App embeds on the preview **before** publishing. |
| B5 | **Organization logo.** The preview `settings_data.json` had no `logo` or `seo_org_logo` on 2026-12-15. build/media has since set the header logo `Site_Logo.png` in the repo (`seo_org_logo` stays empty on purpose, so the header logo is used); it reaches the preview with the B2 push. | Resolved in the repo; verify on the preview after B2 | At T-1, check that Organization JSON-LD on the preview has a `logo`. |
| B6 | **TinySEO JSON-LD.** It is on in the live theme (5 embeds) and off in the new preset. The in-app JSON-LD setting must also be turned off, or every page shows Product, Organization and WebSite twice. | Open (owner) | Do it at T-1. Re-check at T+5 min. |
| B7 | **211 leftover Dawn files on the preview theme.** Dawn sections, snippets, assets and locale files that the repo deleted are still on `324555735062` (count from `qa/reports/shopify-preview-2.md`; the list `qa/reports/preview-leftover-files.txt` has 214 lines, including `templates/page.contact.json`). The MCP could not delete them ("Theme deletion is blocked"). Since then the repo also dropped `assets/component-localization-form.css` and `assets/localization-form.js` (52979b0). | Open | Remove them at T-1, during the B2 reconcile, in one of two ways. **(a) Full CLI push:** `shopify theme push --theme 324555735062` from a clean `restructure` checkout **without** `--nodelete` removes every remote file that is not in the repo (read the CLI's deletion list before you confirm). **(b) Fresh unpublished theme:** `shopify theme push --unpublished` from the same checkout creates a new theme with only the repo files; publish that one instead, and redo B4 (app embeds), B5 and the B9 check on it. Either way, the theme's file count must then equal `git ls-files` for the theme folders. Never with the MCP `theme_commit` (B3). |
| B9 | **Preview-only QA debug files.** `sections/qa-debug.liquid` and `templates/collection.qa-debug.json` were put on the preview theme for live QA. They are not in the repo. | Open | Delete both from `324555735062` at T-1 (Edit code, or the full push in B7, which removes files not in the repo). Then `?view=qa-debug` on a collection renders the normal collection template, and no `qa-debug` file is listed in the preview's `theme.files`. |
| B10 | **Free-shipping offer vs $199 shipping markup.** Standard shipping is $199; free shipping is an offer setting, off by default. The theme ships with `free_shipping_threshold` **blank** (no free-shipping text anywhere) and `seo_ship_rate` = 199 in Product JSON-LD (`seo_ship_excluded_regions` = `AK,HI` in settings_data since 43afc77; schema default `AK`). | Decide at T-1 | Keep the threshold blank at launch. If the theme goes live **before** the offer ends, checkout charges $0 on qualifying orders while the markup says $199: Merchant Center may flag a shipping mismatch until the offer ends (owner: accepted). Do not set the threshold just for those days unless the owner asks; if set, clear it the day the offer ends (README §6.9). |
| B11 | **Promotion switch off.** `promo_enabled` (Theme settings › Promotion and announcement) is off in settings_data and by default. While it is off, no sale price, promo line, copy-code button or announcement sale message shows. | Verify at T-1 | On the preview: Theme settings › Promotion and announcement › **Promotion on** is unticked. A PDP, a size page and the open cart drawer show no "WINTER", "$500 OFF" or "free shipping" text (as in `qa/reports/cart-flow-live.md`). Turn it on only for a real sale with a matching discount code (README §6.9). |
| B8 | **Header menus are typed by handle.** `menu_right` and `menu_mobile` in `sections/header-group.json` are text settings with the handles `a-diy-header-right` and `a-diy-header-mobile` (Shopify allows one menu picker per section). | Verify at T-1 | Online Store › Navigation must have menus with exactly these handles (and `a-diy-header-left`). On the preview, the desktop right menu and the phone drawer show their links. |

Items that were blockers in earlier notes and are now **resolved** (re-checked today):

- The deck-type metafields `custom.type_h1`, `type_intro`, `type_detail_heading` and `type_detail_body` are set on all 7 pages. Earlier notes said 0 of 7. So the 7 pages no longer render empty once they are reassigned.
- `faq_category` has 12 entries: 7 `faq-tab-*` and 5 `directory-faq-*`. The `review` and `customer_video` entries exist. `financing` has `custom.faqs`.
- `templates/robots.txt.liquid` is now in `restructure` and on the preview, so the AI-crawler groups are kept.
- Ahrefs is now `snippets/layout-head.liquid` plus the setting `ahrefs_key`, whose schema default is the live key `FzcT246Tz+uAN8SEhnAcCQ`. It is unset in `settings_data`, so the default applies. Verify at T+5.
- The footer Klaviyo form `YqJLxx` is set in `sections/footer-group.json`.
- The partner URLs are set to `/apps/hub/partner/apply` and `/apps/hub/partner`.
- Affirm: owner decision 53bfe3b. The theme renders Affirm's live "as low as" message itself, through `snippets/affirm-promo.liquid` and `assets/adiy-affirm.js` with setting `affirm_public_key` (default `M97BIX0W3ONNSNNH`). The app block `affirm_app` stays `disabled: true`.

---

## 1. Template suffix reassignments

### 1.1 Current state, re-verified 2026-12-15

All suffixes are the same as in `launch-templates.md`. Nothing has been reassigned yet. Every target template exists on **both** the repo and the preview theme: `page.deck-type`, `page.policy` and `collection.deck-kits`.

| Bucket | Records | Template in new theme | Action |
|---|---|---|---|
| 48 + 1 state pages (`state-seo`), 100 city pages (`city-seo`) | 149 | exists | none |
| Company, landing and guide pages: about-us, contact-us, faq, why-a-diy, reviews, rv-decks, financing, design-consultation, free-design-consultation, dc-ty-page, tracking, partners, deck-builders-near-me, deck-vs-patio, why-do-customers-choose-a-diy, how-to-build-your-own-deck | 16 | exists | none |
| `""` pages: build-it-right-build-it-yourself, composite-vs-wood | 2 | page.json | none |
| Unpublished pages: faqs, why-a-diy-2, adiy-actually-do-it-yourself, design-consultation-2, seo, pavers-vs-decks | 6 | n/a | none (all redirected) |
| **Deck-type pages** | **7** | page.deck-type ✓ | **REQUIRED → `deck-type`** |
| **Policy pages** | **8** | page.policy ✓ | **REQUIRED → `policy`** |
| **Collection `deck-kits`** | **1** | collection.deck-kits ✓ | **REQUIRED → `deck-kits`** |
| 24 size collections, 2 material collections, the 2 hubs | 28 | exists | none |
| Collection `deck-kit` (`deck-kit-mac-version`, 0 products) | 1 | missing on both themes | optional → default |
| Products on `""` or null, plus `250-products` ×2 and `split-payments` ×3 | 16 | exists | none |
| Product `a-diy-composite-deck-kit-testing-pdp` (`products-testing`) | 1 | **missing in new theme**, falls back to product.json | optional → default |
| Blog `news` (null) | 1 | blog.json | none |
| Articles: 16 on `custom`, 1 on `article` (the 3 TEST articles on `article` were deleted on 2026-12-15) | 17 | neither exists on either theme; all render article.json now | optional → default (no visual change) |

**Required: 16 records** (15 pages, 1 collection). **Optional tidy-up: 19 records** (1 collection, 1 product, 17 articles). Every required record's new template already exists.

### 1.2 Required mutations (run at T-0 + 1 min, right after publish)

> **Update (build/parityc):** the theme now ships alias templates for every live suffix: `page.floating-deck-kits`, `page.deck-kits-for-mobile-home`, `page.backyard-deck`, `page.DIY-Deck-Kits`, `page.patio-deck-kits`, `page.pre-fabricated`, `page.outdoorplatform` (copies of `page.deck-type`), and `page.informatic-pages`, `page.page` (copies of `page.policy`). So the 7 deck-type pages and 7 of the 8 policy pages render correctly the moment the theme is published, and M1 and most of M3 become optional tidy-ups. **Still required: `data-sharing-opt-out`** (suffix null, so it falls back to `page.json`): set it to `policy` with the `optout` line of M3. If M1/M3 are run, keep each alias identical to its source template until then.

The 16 records, with their suffix today (also the rollback values in §5):

| Record | Handle | Suffix now (old theme) | New suffix |
|---|---|---|---|
| Page | floating-deck-kits | `floating-deck-kits` | `deck-type` |
| Page | backyard-decks | `backyard-deck` | `deck-type` |
| Page | diy-deck-kits | `DIY-Deck-Kits` | `deck-type` |
| Page | outdoor-platform-deck | `outdoorplatform` | `deck-type` |
| Page | deck-kits-for-mobile-homes | `deck-kits-for-mobile-home` | `deck-type` |
| Page | portable-patio-deck-kits | `patio-deck-kits` | `deck-type` |
| Page | prefabricated-diy-deck-kits | `pre-fabricated` | `deck-type` |
| Page ×5 | privacy-policy, refund-policy, terms-of-service, shipping-policy, accessibility-statement | `informatic-pages` | `policy` |
| Page ×2 | a-diy-warranty, 250-deck-deposite-terms-conditions | `page` | `policy` |
| Page | data-sharing-opt-out | null | `policy` |
| Collection | deck-kits | `""` (default) | `deck-kits` |

Run them with `graphql_mutation`, the Admin GraphiQL app, or `shopify app` tooling. Each document has one aliased mutation per record, so a failure shows up on its own alias. I checked the input types against the schema: `PageUpdateInput.templateSuffix` and `CollectionUpdateInput.{id, templateSuffix}`.

**M1. 7 deck-type pages → `deck-type`**

```graphql
mutation LaunchDeckTypePages {
  backyard:   pageUpdate(id: "gid://shopify/Page/739762995222", page: {templateSuffix: "deck-type"}) { page { handle templateSuffix } userErrors { field message } }
  diy:        pageUpdate(id: "gid://shopify/Page/741936070678", page: {templateSuffix: "deck-type"}) { page { handle templateSuffix } userErrors { field message } }
  floating:   pageUpdate(id: "gid://shopify/Page/739034005526", page: {templateSuffix: "deck-type"}) { page { handle templateSuffix } userErrors { field message } }
  mobile:     pageUpdate(id: "gid://shopify/Page/739497050134", page: {templateSuffix: "deck-type"}) { page { handle templateSuffix } userErrors { field message } }
  patio:      pageUpdate(id: "gid://shopify/Page/743446741014", page: {templateSuffix: "deck-type"}) { page { handle templateSuffix } userErrors { field message } }
  prefab:     pageUpdate(id: "gid://shopify/Page/745225256982", page: {templateSuffix: "deck-type"}) { page { handle templateSuffix } userErrors { field message } }
  platform:   pageUpdate(id: "gid://shopify/Page/745354625046", page: {templateSuffix: "deck-type"}) { page { handle templateSuffix } userErrors { field message } }
}
```

**M2. Shop collection → `deck-kits`**

```graphql
mutation LaunchDeckKitsCollection {
  collectionUpdate(collection: {id: "gid://shopify/Collection/640270434326", templateSuffix: "deck-kits"}) {
    collection { handle templateSuffix }
    userErrors { field message }
  }
}
```

**M3. 8 policy pages → `policy`**

```graphql
mutation LaunchPolicyPages {
  privacy:   pageUpdate(id: "gid://shopify/Page/21498560534",  page: {templateSuffix: "policy"}) { page { handle templateSuffix } userErrors { field message } }
  refund:    pageUpdate(id: "gid://shopify/Page/21498593302",  page: {templateSuffix: "policy"}) { page { handle templateSuffix } userErrors { field message } }
  terms:     pageUpdate(id: "gid://shopify/Page/21498724374",  page: {templateSuffix: "policy"}) { page { handle templateSuffix } userErrors { field message } }
  shipping:  pageUpdate(id: "gid://shopify/Page/21500035094",  page: {templateSuffix: "policy"}) { page { handle templateSuffix } userErrors { field message } }
  a11y:      pageUpdate(id: "gid://shopify/Page/693942878230", page: {templateSuffix: "policy"}) { page { handle templateSuffix } userErrors { field message } }
  warranty:  pageUpdate(id: "gid://shopify/Page/792303271958", page: {templateSuffix: "policy"}) { page { handle templateSuffix } userErrors { field message } }
  deposit:   pageUpdate(id: "gid://shopify/Page/802143469590", page: {templateSuffix: "policy"}) { page { handle templateSuffix } userErrors { field message } }
  optout:    pageUpdate(id: "gid://shopify/Page/846507474966", page: {templateSuffix: "policy"}) { page { handle templateSuffix } userErrors { field message } }
}
```

Run them in the order M1 → M2 → M3, by impact. Between publish and M1, the deck-type pages render `page.json`, which shows the title and an empty body because those pages have no body HTML. M2 and M3 only fix styling.

> **Alternative with zero gap:** run M1–M3 a few seconds **before** publishing. The old live theme has no `deck-type`, `policy` or `deck-kits` template, so it falls back to its defaults. For the 7 deck-type pages that means an empty page on the old theme instead of the new one. The gap is the same length either way, so use the order above. It keeps the rollback simpler.

### 1.3 Optional tidy-up (T+1 day, no visual change)

```graphql
mutation LaunchOptionalSuffixClears {
  deckKitDup: collectionUpdate(collection: {id: "gid://shopify/Collection/627251871766", templateSuffix: ""}) { collection { handle templateSuffix } userErrors { field message } }
  testingPdp: productUpdate(product: {id: "gid://shopify/Product/15335588954134", templateSuffix: ""}) { product { handle templateSuffix } userErrors { field message } }
}
```

```graphql
mutation LaunchArticleSuffixClears {
  a02: articleUpdate(id: "gid://shopify/Article/568931123222", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a05: articleUpdate(id: "gid://shopify/Article/569513279510", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a06: articleUpdate(id: "gid://shopify/Article/569574653974", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a07: articleUpdate(id: "gid://shopify/Article/569575079958", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a08: articleUpdate(id: "gid://shopify/Article/569576456214", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a09: articleUpdate(id: "gid://shopify/Article/569576587286", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a10: articleUpdate(id: "gid://shopify/Article/569577013270", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a11: articleUpdate(id: "gid://shopify/Article/569577570326", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a12: articleUpdate(id: "gid://shopify/Article/569577701398", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a13: articleUpdate(id: "gid://shopify/Article/570091765782", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a14: articleUpdate(id: "gid://shopify/Article/570091864086", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a15: articleUpdate(id: "gid://shopify/Article/570092388374", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a16: articleUpdate(id: "gid://shopify/Article/570092552214", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a17: articleUpdate(id: "gid://shopify/Article/570092847126", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a18: articleUpdate(id: "gid://shopify/Article/570567622678", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a19: articleUpdate(id: "gid://shopify/Article/570567655446", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
  a20: articleUpdate(id: "gid://shopify/Article/570985283606", article: {templateSuffix: ""}) { article { handle templateSuffix } userErrors { field message } }
}
```

a02 (the published "transform-your-backyard…") is on `article`; a05–a20 are on `custom`. a01, a03 and a04 were the TEST articles, deleted on 2026-12-15 (`wireframe/import/META-APPLIED.md`), so their lines are gone. Before running these, confirm that `""` is accepted as "default". If a userError says otherwise, use `null`.

---

## 2. File renames after publishing (15 images; 3 videos done in Admin)

### 2.1 Verified state

All 18 nodes exist, have `fileStatus: READY` and still have their old names. A `files` search for every proposed new name returned **0 hits**, so there are no name collisions.

References in `restructure` and in the preview: the checksums of `product.json`, `product.250-products.json`, `product.split-payments.json` and `page.tracking.json` match the repo exactly (2026-12-15). **Update (docs6, fae6b4c):** `sections/header-group.json` now also uses `image_51.png` (announcement bar phone block `avatar`, added by the header parity commit 1cbc727); there are none in `config/settings_data.json` and no CDN `/files/<name>` URLs anywhere in the theme. `product.products-testing.json` and `sections/header-group.json`, which used some of these names on the live theme, are not in the new theme or don't use them.

| # | GID | Current name → new name | New-theme references in `restructure` (setting path) |
|---|---|---|---|
| 1 | MediaImage/56050280988694 | `ChatGPT_Image_Sep_30_2026_03_01_28_PM_1.png` → `a-diy-hub-logo.png` | page.tracking `sections.hub.settings.logo` |
| 2 | MediaImage/55333402247190 | `Feat-Icon-1.png` → `icon-included-3d-instruction-app.png` | product, 250-products, split-payments: `sections.product_details.blocks.included_4.settings.image` |
| 3 | MediaImage/55333402214422 | `Feat-Icon_8aaa5ffc-9318-4b50-8bc2-b68bbb0b633c.png` → `icon-included-engineered-lumber.png` | same 3: `included_1.settings.image` |
| 4 | MediaImage/55333590859798 | `Group_1597879819.png` → `material-swatch-pressure-treated.png` | same 3: `sections.main.blocks.material_switch.settings.image_1` |
| 5 | MediaImage/55333590892566 | `Group_1597879819_1.png` → `material-swatch-composite.png` | same 3: `material_switch.settings.image_2` |
| 6 | MediaImage/55333402312726 | `Picture-1.png` → `icon-included-tuff-blocks.png` | same 3: `included_3.settings.image` |
| 7 | MediaImage/55333402279958 | `Picture_a8c6bc61-3422-4b88-8ed2-1ff0bd3e6db6.png` → `icon-included-screws-brackets.png` | same 3: `included_2.settings.image` |
| 8 | MediaImage/55333636079638 | `Untitled_design_32_png_1624df21-e928-4e67-9587-aa3c52112551.png` → `logo-shop-pay.png` | product.json only: `sections.main.blocks.financing.settings.row_3_logo` |
| 9 | MediaImage/55333636046870 | `Untitled_design_32.png-1.png` → `logo-klarna.png` | product.json only: `financing.settings.row_2_logo` |
| 10 | MediaImage/55333636112406 | `Untitled_design_32.png-2.png` → `logo-affirm.png` | product.json only: `financing.settings.row_1_logo` |
| 11 | MediaImage/55333704499222 | `Untitled_design_32_png_f393bc2c-1b8e-45f6-9e17-3bc9f47c23e7.png` → `logo-affirm-financing.png` | **none.** Commit 53bfe3b removed its last 2 uses from product.json |
| 12 | MediaImage/56036407869462 | `image_51.png` → `support-specialist-headset.png` | same 3: `sections.main.blocks.help_card.settings.avatar`; **+ sections/header-group.json: announcement-bar `phone` block `avatar`** (since 1cbc727) |
| 13 | MediaImage/56034743517206 | `magnific_remove-the-deck-underneat_rgwzURBxtc.png` → `elevated-wood-deck-railing-stairs.png` | same 3: `sections.tailored.blocks.deck_height.settings.image`; **+ collection.deck-material, collection.deck-size-master: `sections.tailored.blocks.card_1.settings.image`** (added by build/media) |
| 14 | MediaImage/56034743549974 | `magnific_remove-the-front-tree-and_dtvjtN9XSL.png` → `composite-deck-wooded-slope.png` | same 3: `tailored.blocks.uneven_ground.settings.image`; **+ collection.deck-material, collection.deck-size-master: `sections.tailored.blocks.card_2.settings.image`** (added by build/media) |
| 15 | MediaImage/55333402116118 | `responsive_image_png.png` → `deck-kit-lumber-notched-joints.png` | same 3: `sections.product_details.settings.image` |
| V1 | Video/55298237104150 | `202606280055 (1).mp4` → `backyard-retreat.mp4` (**Admin only**) | same 3: `sections.outdoor_moments.blocks.card_1.settings.video` = `shopify://files/videos/202606280055 (1).mp4` |
| V2 | Video/55298237169686 | `202606280055.mp4` → `made-for-gathering.mp4` (**Admin only**) | same 3: `card_2.settings.video` |
| V3 | Video/55298237235222 | `IMG_2698 2.MOV` → `room-to-reset.mov` (**Admin only**) | same 3: `card_3.settings.video` |

Recounted at fae6b4c (docs6): **48 setting values in 7 files**: **39 image values** (page.tracking 1, product.json 13, product.250-products 10, product.split-payments 10, collection.deck-material 2, collection.deck-size-master 2, sections/header-group 1) and **9 video values** (3 in each product template). #13 and #14 are in the two collection templates since build/media (the Tailored cards, as on the live size/material pages). The index.json real-life gallery uses the `_1.jpg` siblings (`magnific_remove-the-deck-underneat_rgwzURBxtc_1.jpg`, `magnific_remove-the-front-tree-and_dtvjtN9XSL_1.jpg`), which are separate files and are **not** renamed.

**Recommendation for #11:** the new theme doesn't use it, so renaming it gains nothing for the launch. The old theme still uses it in about 5 templates, so renaming it would break those templates if you roll back. Leave it out of the batch, or rename it at T+1 week. The mutation below therefore has **14 images**; #11 is listed separately.

**Not verifiable through the API:** whether any page or article body HTML, Klaviyo email or ad embeds one of these files by CDN URL. The search on page body is not supported. A renamed image's old CDN URL stops working. Before renaming, at T-1, search Admin › Content › Files › (file) › "Used in", plus Klaviyo templates, for `Untitled_design_32`, `image_51`, `Picture`, `Feat-Icon`, `Group_1597879819`, `magnific_` and `responsive_image_png`.

### 2.2 When to rename

Rename **after publishing**: at **T+1 h, once the go/no-go passes**, not before publishing and not at T-0:

- Renaming breaks the old live theme's references (the 4 product templates, the size and material collections, header-group, page.tracking), which is the rollback target. If you rename at T+1 h, a rollback inside the first hour needs no file revert.
- Renaming takes effect immediately. The file keeps its GID but gets a new name and CDN URL. The theme JSON stores the **name**, so the rename and the theme-ref push must happen in the same minute (2.3 and 2.4). For the seconds between the two steps, the product pages show missing icons, swatches and the avatar. Pick a low-traffic minute.
- After the rename, check the four files: open them in the theme editor or pull them, and make sure the image pickers show the renamed files rather than empty. If Shopify rewrote the references itself, step 2.4 is a no-op, which is harmless.

### 2.3 fileUpdate mutation (14 images, one call)

```graphql
mutation LaunchRenameImages {
  fileUpdate(files: [
    {id: "gid://shopify/MediaImage/56050280988694", filename: "a-diy-hub-logo.png"},
    {id: "gid://shopify/MediaImage/55333402247190", filename: "icon-included-3d-instruction-app.png", alt: "3D instructional app"},
    {id: "gid://shopify/MediaImage/55333402214422", filename: "icon-included-engineered-lumber.png", alt: "Engineered lumber parts"},
    {id: "gid://shopify/MediaImage/55333590859798", filename: "material-swatch-pressure-treated.png", alt: "Pressure-treated wood swatch"},
    {id: "gid://shopify/MediaImage/55333590892566", filename: "material-swatch-composite.png", alt: "Composite decking swatch"},
    {id: "gid://shopify/MediaImage/55333402312726", filename: "icon-included-tuff-blocks.png", alt: "Tuff Blocks"},
    {id: "gid://shopify/MediaImage/55333402279958", filename: "icon-included-screws-brackets.png", alt: "Screws and metal brackets"},
    {id: "gid://shopify/MediaImage/55333636079638", filename: "logo-shop-pay.png"},
    {id: "gid://shopify/MediaImage/55333636046870", filename: "logo-klarna.png"},
    {id: "gid://shopify/MediaImage/55333636112406", filename: "logo-affirm.png"},
    {id: "gid://shopify/MediaImage/56036407869462", filename: "support-specialist-headset.png"},
    {id: "gid://shopify/MediaImage/56034743517206", filename: "elevated-wood-deck-railing-stairs.png"},
    {id: "gid://shopify/MediaImage/56034743549974", filename: "composite-deck-wooded-slope.png"},
    {id: "gid://shopify/MediaImage/55333402116118", filename: "deck-kit-lumber-notched-joints.png"}
  ]) {
    files { id fileStatus ... on MediaImage { image { url } } }
    userErrors { field message code }
  }
}
```

- The `alt` values on rows 2–7 fill alt text that is empty today. They are optional: remove them if you want a name-only change.
- Every extension stays `.png`, as `fileUpdate` requires.
- If you rename #11 later: `{id: "gid://shopify/MediaImage/55333704499222", filename: "logo-affirm-financing.png"}`.

### 2.4 Theme file edits (the same edit to the repo and to the now-live theme)

Run this from a clean checkout of `restructure`, after the mutation in 2.3 returns no userErrors:

```bash
cd /home/user/adiy_noibu_v2
FILES="templates/product.json templates/product.250-products.json templates/product.split-payments.json templates/page.tracking.json templates/collection.deck-material.json templates/collection.deck-size-master.json sections/header-group.json"
while IFS='|' read -r OLD NEW; do
  OLD="$OLD" NEW="$NEW" perl -pi -e 's/\Qshopify:\/\/shop_images\/$ENV{OLD}"\E/shopify:\/\/shop_images\/$ENV{NEW}"/g' $FILES
done <<'MAP'
ChatGPT_Image_Sep_30_2026_03_01_28_PM_1.png|a-diy-hub-logo.png
Feat-Icon-1.png|icon-included-3d-instruction-app.png
Feat-Icon_8aaa5ffc-9318-4b50-8bc2-b68bbb0b633c.png|icon-included-engineered-lumber.png
Group_1597879819.png|material-swatch-pressure-treated.png
Group_1597879819_1.png|material-swatch-composite.png
Picture-1.png|icon-included-tuff-blocks.png
Picture_a8c6bc61-3422-4b88-8ed2-1ff0bd3e6db6.png|icon-included-screws-brackets.png
Untitled_design_32_png_1624df21-e928-4e67-9587-aa3c52112551.png|logo-shop-pay.png
Untitled_design_32.png-1.png|logo-klarna.png
Untitled_design_32.png-2.png|logo-affirm.png
image_51.png|support-specialist-headset.png
magnific_remove-the-deck-underneat_rgwzURBxtc.png|elevated-wood-deck-railing-stairs.png
magnific_remove-the-front-tree-and_dtvjtN9XSL.png|composite-deck-wooded-slope.png
responsive_image_png.png|deck-kit-lumber-notched-joints.png
MAP
# Verify: expect 0 old names left; 39 renamed image refs (1 + 13 + 10 + 10 + 2 + 2 + 1). grep -c counts all shop_images refs, not only renamed ones
grep -c 'shopify://shop_images/' $FILES
for f in $FILES; do sed '/^\/\*/,/\*\//d' "$f" | jq empty || echo "BAD JSON $f"; done
git diff --stat
```

Matching includes the closing `"`, so `Group_1597879819.png` can't match inside `Group_1597879819_1.png`. `\Q…\E` makes the dots, `-` and `_` literal.

Expected `git diff --stat` (counted at fae6b4c): 39 lines changed: page.tracking 1, product.json 13, product.250-products 10, product.split-payments 10, collection.deck-material 2, collection.deck-size-master 2, sections/header-group 1. Re-run the count at T-1: other branches may add references.

**Videos (V1–V3):**

1. Rename them in Admin › Content › Files.
2. Read back the exact new filename:
   ```graphql
   query { nodes(ids: ["gid://shopify/Video/55298237104150", "gid://shopify/Video/55298237169686", "gid://shopify/Video/55298237235222"]) { ... on Video { id filename } } }
   ```
3. Replace each value in all 3 product templates (9 values):
   - `shopify://files/videos/202606280055 (1).mp4` → `shopify://files/videos/<new V1 name>`
   - `shopify://files/videos/202606280055.mp4` → `shopify://files/videos/<new V2 name>`
   - `shopify://files/videos/IMG_2698 2.MOV` → `shopify://files/videos/<new V3 name>`

   Use the same perl loop with `shop_images` replaced by `files\/videos`.
4. Do the video renames in the **same** minute as the image push, or skip them entirely. They are cosmetic.

Push to the live new theme. It is MAIN after T-0, so the push needs `--allow-live`. Use **Shopify CLI**, not the MCP `theme_commit` (see B3):

```bash
shopify theme push --store a-diy.myshopify.com --theme 324555735062 --allow-live --nodelete \
  --only templates/product.json --only templates/product.250-products.json \
  --only templates/product.split-payments.json --only templates/page.tracking.json \
  --only templates/collection.deck-material.json --only templates/collection.deck-size-master.json \
  --only sections/header-group.json
git commit -am "Launch: point theme image settings at renamed files" && git push origin restructure
```

Check afterwards:

- `/products/a-diy-composite-deck-kit` shows the 4 included icons, 2 swatches, 3 financing logos, the help avatar, the specs image and the 2 tailored images.
- `/products/250-a-diy-composite-deck-kit` and `/products/a-diy-composite-deck-kit-split-payments` show the same.
- `/pages/tracking` shows the hub logo.
- The announcement bar on any page shows the support avatar next to the phone.
- A material page (`/collections/<material>?view=deck-material`) and a size page (`?view=deck-size-master`) show the 2 Tailored card images.

---

## 3. App embeds: live versus the new theme

The live theme stores embeds in `current.blocks`. The new theme stores them in `presets["A-DIY"].blocks` with `"current": "A-DIY"`, in both the repo and the preview. Both themes have the same 14 block IDs.

| Embed | Live (236198330390) | New preset (324555735062) | Action after publish |
|---|---|---|---|
| Gorgias `gorgias/blocks/gorgias` | on | on | verify only |
| Klaviyo onsite `klaviyo-onsite-embed` | on | on | verify only |
| Affirm cart-drawer embed | **on** | **off** | intentional: the native cart financing line plus the theme's Affirm message replace it. Leave off, owner decision |
| Aimerce `c-track-embed` | on | on | verify only |
| TinySEO article JSON-LD | **on** | **off** | intentional. Also turn JSON-LD off in the TinySEO app (B6) |
| TinySEO breadcrumbs JSON-LD | off | off | none |
| TinySEO broken-link | on | on | verify only (optional) |
| TinySEO collection JSON-LD | **on** | **off** | intentional |
| TinySEO product JSON-LD | **on** | **off** | intentional |
| TinySEO store JSON-LD | **on** | **off** | intentional |
| TinySEO website JSON-LD | **on** | **off** | intentional |
| Noibu `noibu-core` | on | on | verify only |
| adiy-payment-plans `partner-attribution` | on | on | verify only |
| adiy-payment-plans `referred-banner` | on, background `#1B4D3E` | on, background **`#194636`** | colour differs. `#194636` is the new `color_brand`, so the change looks intentional; confirm with the owner |

**Toggles needed after publish: 0 expected** (if B4 passes). **Intentional differences: 6 embeds go from on to off**: the Affirm cart drawer and 5 TinySEO JSON-LD embeds. The embeds that must be seen **on** after publish are Gorgias, Klaviyo, Aimerce, Noibu, partner-attribution, referred-banner and TinySEO broken-link.

If any of these is off after publish: go to Theme editor (live theme) › App embeds › toggle on › Save. Then check whether the editor has turned `current` into an object, and pull `config/settings_data.json` back into the repo.

Re-check after publish: some SEO apps re-enable their embeds on the `themes/publish` webhook. If TinySEO JSON-LD shows up in the page source at T+5, turn it off again.

---

## 4. Timed sequence

### T-1 day (preparation; nothing customer-facing)

1. **Close blockers B1–B10** (section 0).
2. **Reconcile the theme (B2).** Pull the preview into a scratch branch and diff it against `restructure`:
   ```bash
   shopify theme pull --theme 324555735062 --path /tmp/preview-pull
   ```
   Decide which side is right, push the result **without `--nodelete`** so the 211 leftover Dawn files go too, or push to a fresh unpublished theme (B7), and check that the `theme.files` list and checksums match `git ls-files | xargs md5sum`. Freeze `restructure`: no further pushes without the launch owner.
3. **Clean the preview theme.** Delete the QA debug files (B9) and the 211 leftover Dawn files (B7); make sure no MCP pending edits are committed (B3).
4. **Shipping and promotion settings (B10, B11).** On the preview: `promo_enabled` off, `free_shipping_threshold` blank, `seo_ship_rate` 199, `seo_ship_excluded_regions` `AK,HI`, `states_not_served` Alaska. Check one PDP's JSON-LD shows `shippingRate` 199 and a `doesNotShip` entry for AK and HI, and that no sale price or promo line shows.
5. **Back up.**
   - Run `shopify theme pull --theme 236198330390 --path backups/live-2026-12-XX` (the rollback target).
   - Run the suffix inventory query in 6.4 and save its output as the rollback source of truth.
   - Export Files › the 18 file names.
6. **Verify the embeds on the preview (B4).** Use `https://a-diy.com/?preview_theme_id=324555735062` and view the source. Look for `GorgiasChat`, `klaviyo.js`, `collect-core.js` with `data-noibu-source="theme-app-embed"`, the Aimerce script and `partner-attribution.js`. Confirm there is **no** TinySEO `application/ld+json`.
7. **Test checkouts on the preview: standard, $250 reserve, split payments.** Use the `preview_theme_id` link. Use Shopify Payments test mode or Bogus Gateway, or a real card with an immediate refund. The add-to-cart, drawer and `/cart` steps of all three already passed on the preview (`qa/reports/cart-flow-live.md`, 2026-12-15); checkout itself was not opened there.
   - **Pay in 4**: `/products/a-diy-composite-deck-kit-split-payments` (template `split-payments`). Pick the "Pay in 4" selling plan. The cart drawer shows the selling plan name, and checkout shows the plan and deferred amounts.
   - **$250 reserve**: `/products/250-a-diy-composite-deck-kit` (template `250-products`). Pick a delivery month (current month through 11 months ahead). The cart drawer shows the reserve line, month and deck price (= the regular kit price since the 2026-12-16 `reserve-deck-price` run). Checkout total = $250 (`reserve_deposit` 250).
   - **$250 reserve with Shop Pay**: same page, pick a month, then **Buy with Shop Pay** (dimmed until a month is picked). In the test order, the line item must show `Estimated Delivery Month` (YYYY-MM) and `Price`. Repeat once from the phone slide-up bar.
   - **Split payments**: `/products/pressure-treated-kiln-dried-wood-deck-kit-split-payments` with a non-default plan (6 or 8 payments). The plan reaches checkout.
   - **Standard**: `/products/a-diy-composite-deck-kit`. Add to cart, pay with Shop Pay, and check that the Shop Pay Installments banner shows.
   - **Affirm**: on the PDP, the "as low as" message renders from `affirm.js` and the prequal modal opens. Also check the size page `/collections/12x12-composite-deck-kit` and `/pages/financing`.
8. **Content checks on the preview**: render with `?view=deck-type`, `?view=policy` and the collection `?view=deck-kits`.
   - `/pages/backyard-decks?view=deck-type` (H1 "Backyard Decks: Pro-Grade DIY Deck Kits").
   - `/pages/privacy-policy?view=policy`.
   - `/collections/deck-kits?view=deck-kits`.
9. **SEO prep.**
   - Check the Organization logo (B5).
   - Set the Admin meta descriptions listed in LAUNCH.md §3: home, blog, and the section-only pages (Partners, Deck vs Patio); `deck-kits` is already filled.
   - TinySEO: JSON-LD off in the app.
10. **Pre-stage the rename edit** (2.4) on a local branch `launch/file-renames`, verified but not pushed.
11. **Monitoring baselines.**
   - Noibu: note the current error rate and checkout completion for a-diy.com, and create a Noibu **release** "A-DIY theme launch" so the comparison is clean.
   - Note the Shopify Analytics conversion rate and sessions for the same weekday and hour.
   - Note the Search Console coverage and sitemap status.
12. **Announce a change freeze** to anyone who edits the store: no theme-editor saves on either theme, no file edits.

### T-0: publish (pick a low-traffic window, e.g. a weekday 07:00–08:00 ET)

| Time | Step |
|---|---|
| T-5 min | Re-read the live theme ID (`themes(roles:[MAIN])` must be 236198330390) and the 16 suffixes (6.4). Confirm the preview has no pending edits. |
| **T-0** | **Publish 324555735062.** Admin › Online Store › Themes › "A-DIY Restructure – preview [DO NOT PUBLISH]" › Publish, or `shopify theme publish --theme 324555735062`. Rename it first to drop "[DO NOT PUBLISH]", e.g. "A-DIY 2026-12 (launch)". Do **not** use the MCP `theme_publish` (B3). |
| T+1 min | Run **M1** (deck-type), then **M2** (deck-kits), then **M3** (policy). Every alias must return the new `templateSuffix` and an empty `userErrors`. |
| T+2 min | Smoke-test in a private window: `/`, `/collections/deck-kits`, `/pages/backyard-decks`, `/pages/privacy-policy`, `/products/a-diy-composite-deck-kit`, `/cart`. |

### T+5 min (go/no-go checks)

- [ ] **Theme**: `themes(roles:[MAIN])` returns 324555735062. `<body>` shows the new theme's classes and assets.
- [ ] **Header**: desktop left and right menus and the phone drawer menu show their links (B8).
- [ ] **Templates**: the 7 deck-type pages show H1 from `custom.type_h1`, an intro, and a detail section. `/collections/deck-kits` is the custom Shop page, not a Dawn grid. The 8 policy pages use the policy layout with breadcrumbs.
- [ ] **Promotion**: no sale price, promo line or "WINTER" text on the PDP, size page or cart drawer (B11).
- [ ] **Checkout (live, real)**: standard, Pay in 4, $250 reserve (cart and Shop Pay) and split payments, as at T-1. Get each to the checkout payment step, then either complete one low-value order and refund it, or stop at payment. Selling plan and reserve line items must reach checkout; a completed reserve order shows `Estimated Delivery Month` in Admin › Orders.
- [ ] **Affirm**: the "as low as" message is on the PDP, the size page and the financing page, **once** on each. There is no second Affirm line in the cart drawer (that embed is off).
- [ ] **Klaviyo**:
  - The consultation form `VFGEp4` renders on `/pages/design-consultation` and `/pages/free-design-consultation`. Submit a test entry: it redirects to `/pages/dc-ty-page` and the profile appears in Klaviyo.
  - The footer form `YqJLxx` renders.
- [ ] **Chat**:
  - "Chat with us" opens Gorgias on desktop and mobile; on mobile it is icon-only.
  - `/products/a-diy-composite-deck-kit#chat` opens chat on load.
  - The Gorgias bubble doesn't overlap the theme pill.
- [ ] **Tracking**: `/pages/tracking` asks for the order number only. A real order number returns shipping status only; a guessed number returns no name, email, phone or address (B1).
- [ ] **Shipping copy**: no "free shipping" text on the PDP, size page or cart drawer (threshold blank, B10). The reserve and split pages show "5-Year Structural Warranty · 30-Day Money Back".
- [ ] **Noibu**:
  - The page source has `<meta name="noibu-shopify-page" data-template=…>` and `collect-core.js` (`theme-app-embed`).
  - Noibu live sessions show traffic on the new template names.
- [ ] **Pixels**:
  - Shopify Admin › Settings › Customer events: all web pixels "Connected".
  - Meta Events Manager test events: PageView, ViewContent and AddToCart.
  - The Aimerce script is present.
  - Ahrefs `analytics.js` with data-key `FzcT246Tz+uAN8SEhnAcCQ` is present.
- [ ] **Referral**: `/?ref=<test partner code>` shows the "You were referred by …" banner.
- [ ] **JSON-LD**: exactly one each of Organization, WebSite and Product / ProductGroup on the PDP; one LocalBusiness on `/` (address 53 Knightsbridge Rd, Piscataway). No TinySEO blocks (B6). Run Rich Results Test on `/`, one PDP and `/pages/faq`.
- [ ] **robots.txt**: `https://a-diy.com/robots.txt` has the default `*` group plus the named AI-crawler groups (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot), each with the same disallows. The `Sitemap:` line is present.
- [ ] **Sitemap**: `/sitemap.xml` still lists 6 child sitemaps and about 229 URLs. Spot-check that 10 random URLs return 200.

**Go/no-go:** if checkout, any payment plan, or reserve fails, **roll back immediately** (section 5). Cosmetic issues are fixed forward.

### T+1 hour

- [ ] **Noibu**: compare with the T-1 baseline (error rate, new JS errors, checkout funnel). Use `noibu_list_priority_errors` and `noibu_search_errors` filtered to after T-0. Watch for `adiy-chat.js`, `order-hub.js`, `adiy-affirm.js` and `e.target.closest`.
- [ ] **Orders**: at least one real order, or none abnormal against the baseline hour. Check that selling-plan orders have their plan.
- [ ] **404s**:
  - Admin › Analytics › Reports › "Online store sessions by landing page" with response 404, plus Noibu page visits with HTTP 404.
  - Known pre-existing problems: `/products/steps` → `/products/steps-pressure-treated` (404) and the `/quote` 2-hop. Fix both now:
    - `/products/steps` → `/products/steps-cedar-wood`
    - `/quote` → `/pages/design-consultation`
- [ ] **Search Console**: inspect `/`, `/pages/backyard-decks` and `/collections/deck-kits` with URL Inspection › Test live URL.
- [ ] **Go/no-go for the file renames.** If this is green, run section 2: 2.3 fileUpdate, then the 2.4 push in the same minute, then verify.
- [ ] Merge `restructure` → `main` (or tag `launch-2026-12-XX`), so the repo matches the live theme.

### T+1 day

- [ ] Noibu: 24 h error and checkout comparison. Close the Noibu release.
- [ ] Klaviyo: form submits and signups against the previous day.
- [ ] Affirm, Shop Pay Installments and Klarna applications or orders: present.
- [ ] Referral attributions (adiy-payment-plans) recorded.
- [ ] Search Console: no spike in "Not found (404)" or "Excluded by noindex". The sitemap was re-read.
- [ ] Duplicate meta descriptions: re-run `qa/seo-check.mjs` against production, or use Ahrefs Site Audit.
- [ ] Optional tidy-up mutations (1.3).
- [ ] Optional: redirect `/pages/deck-builders-alaska` (already unpublished) to `/pages/deck-builders-near-me` (owner).
- [ ] After 7 days without a rollback: rename #11, and archive the old theme. Keep it unpublished, do not delete it.

---

## 5. Rollback plan

**Trigger**: a checkout or payment-plan failure, or a site-wide error spike in Noibu that a fix-forward can't solve within about 15 minutes.

1. **Re-publish the old theme** `236198330390` ("adiy_noibu_v2/main"): Admin › Online Store › Themes › Publish, or `shopify theme publish --theme 236198330390`. Its embeds are stored in its own `settings_data.json` (all 14 as before), so no toggles are needed. Re-check TinySEO's in-app JSON-LD if it was switched off at T-1. The old theme relied on it.
2. **Revert the template suffixes.** The old theme has no `deck-type`, `policy` or `deck-kits` templates, so without this the 7 deck-type pages render empty:

```graphql
mutation RollbackSuffixes {
  backyard:  pageUpdate(id: "gid://shopify/Page/739762995222", page: {templateSuffix: "backyard-deck"})             { page { handle templateSuffix } userErrors { field message } }
  diy:       pageUpdate(id: "gid://shopify/Page/741936070678", page: {templateSuffix: "DIY-Deck-Kits"})             { page { handle templateSuffix } userErrors { field message } }
  floating:  pageUpdate(id: "gid://shopify/Page/739034005526", page: {templateSuffix: "floating-deck-kits"})        { page { handle templateSuffix } userErrors { field message } }
  mobile:    pageUpdate(id: "gid://shopify/Page/739497050134", page: {templateSuffix: "deck-kits-for-mobile-home"}) { page { handle templateSuffix } userErrors { field message } }
  patio:     pageUpdate(id: "gid://shopify/Page/743446741014", page: {templateSuffix: "patio-deck-kits"})           { page { handle templateSuffix } userErrors { field message } }
  prefab:    pageUpdate(id: "gid://shopify/Page/745225256982", page: {templateSuffix: "pre-fabricated"})            { page { handle templateSuffix } userErrors { field message } }
  platform:  pageUpdate(id: "gid://shopify/Page/745354625046", page: {templateSuffix: "outdoorplatform"})           { page { handle templateSuffix } userErrors { field message } }
  shop:      collectionUpdate(collection: {id: "gid://shopify/Collection/640270434326", templateSuffix: ""})        { collection { handle templateSuffix } userErrors { field message } }
  privacy:   pageUpdate(id: "gid://shopify/Page/21498560534",  page: {templateSuffix: "informatic-pages"}) { page { handle templateSuffix } userErrors { field message } }
  refund:    pageUpdate(id: "gid://shopify/Page/21498593302",  page: {templateSuffix: "informatic-pages"}) { page { handle templateSuffix } userErrors { field message } }
  terms:     pageUpdate(id: "gid://shopify/Page/21498724374",  page: {templateSuffix: "informatic-pages"}) { page { handle templateSuffix } userErrors { field message } }
  shipping:  pageUpdate(id: "gid://shopify/Page/21500035094",  page: {templateSuffix: "informatic-pages"}) { page { handle templateSuffix } userErrors { field message } }
  a11y:      pageUpdate(id: "gid://shopify/Page/693942878230", page: {templateSuffix: "informatic-pages"}) { page { handle templateSuffix } userErrors { field message } }
  warranty:  pageUpdate(id: "gid://shopify/Page/792303271958", page: {templateSuffix: "page"})             { page { handle templateSuffix } userErrors { field message } }
  deposit:   pageUpdate(id: "gid://shopify/Page/802143469590", page: {templateSuffix: "page"})             { page { handle templateSuffix } userErrors { field message } }
  optout:    pageUpdate(id: "gid://shopify/Page/846507474966", page: {templateSuffix: ""})                 { page { handle templateSuffix } userErrors { field message } }
}
```

- `data-sharing-opt-out` was `null`; `""` renders the same default template.
- If the 1.3 tidy-ups ran, also restore:
  - `deck-kit` → `deck-kit-mac-version`
  - the testing PDP → `products-testing`
  - article a02 → `article`
  - articles a05–a20 → `custom`

3. **Revert the file names**, only if section 2 ran. The old theme references the old names:

```graphql
mutation RollbackRenameImages {
  fileUpdate(files: [
    {id: "gid://shopify/MediaImage/56050280988694", filename: "ChatGPT_Image_Sep_30_2026_03_01_28_PM_1.png"},
    {id: "gid://shopify/MediaImage/55333402247190", filename: "Feat-Icon-1.png"},
    {id: "gid://shopify/MediaImage/55333402214422", filename: "Feat-Icon_8aaa5ffc-9318-4b50-8bc2-b68bbb0b633c.png"},
    {id: "gid://shopify/MediaImage/55333590859798", filename: "Group_1597879819.png"},
    {id: "gid://shopify/MediaImage/55333590892566", filename: "Group_1597879819_1.png"},
    {id: "gid://shopify/MediaImage/55333402312726", filename: "Picture-1.png"},
    {id: "gid://shopify/MediaImage/55333402279958", filename: "Picture_a8c6bc61-3422-4b88-8ed2-1ff0bd3e6db6.png"},
    {id: "gid://shopify/MediaImage/55333636079638", filename: "Untitled_design_32_png_1624df21-e928-4e67-9587-aa3c52112551.png"},
    {id: "gid://shopify/MediaImage/55333636046870", filename: "Untitled_design_32.png-1.png"},
    {id: "gid://shopify/MediaImage/55333636112406", filename: "Untitled_design_32.png-2.png"},
    {id: "gid://shopify/MediaImage/56036407869462", filename: "image_51.png"},
    {id: "gid://shopify/MediaImage/56034743517206", filename: "magnific_remove-the-deck-underneat_rgwzURBxtc.png"},
    {id: "gid://shopify/MediaImage/56034743549974", filename: "magnific_remove-the-front-tree-and_dtvjtN9XSL.png"},
    {id: "gid://shopify/MediaImage/55333402116118", filename: "responsive_image_png.png"}
  ]) { files { id ... on MediaImage { image { url } } } userErrors { field message code } }
}
```

- Shopify may refuse to give back a name it still has reserved, or may add a suffix such as `_1`. Check the returned `image.url` for each file.
- If any name differs from the original, the old theme's settings for that file must be edited to the actual name: use theme editor or a CLI push to 236198330390 from the T-1 backup, with that one string changed.
- Rename the videos back in Admin: `202606280055 (1).mp4`, `202606280055.mp4`, `IMG_2698 2.MOV`.
- The old theme's hard-coded `cart-drawer.liquid` CDN URL (`Untitled_design_32_png_0dfb3211-…`) is a different file and is not affected.

4. **Verify the rollback**:
   - `/pages/backyard-decks` shows the old live content.
   - `/collections/deck-kits` shows the old Shop page.
   - A PDP shows its icons, swatches and videos.
   - One test checkout works.
   - Noibu error rate is back to baseline.
   - Store data written during the build (metaobjects, metafields, SEO descriptions, the reserve `custom.deck_price` values) is **not** undone by a theme rollback, and does not need to be: it only filled empty fields, fixed copy or added new entries. The reserve `custom.deck_price` values apply to whichever theme reads them. Undo a write only if the owner asks, with `docs/CONTENT-CHECKLIST.md`, "How to undo a write".
5. **Record it**: write down what failed in the Noibu release notes and in `qa/reports/`. Fix the problem on 324555735062, which stays as an unpublished theme, and schedule a new launch.

---

## 6. Reference

### 6.1 Counts

- Leftover Dawn files on the preview theme: **211** (B7).
- Template reassignments: **16 required** (7 deck-type, 8 policy, 1 collection) and **19 optional** (1 collection, 1 product, 17 articles). **0** target templates are missing.
- File renames:
  - **15 images**: 14 at T+1 h after publishing; the 15th, #11, is not used by the new theme, so it waits 7 days.
  - **3 videos** renamed in Admin.
  - **47 setting values** in **6 theme files** updated: 38 image values and 9 video values.
- App embeds: **0 toggles expected**, subject to the B4 check. 6 embeds go from on to off on purpose (Affirm cart drawer and 5 TinySEO JSON-LD). 7 must be verified on.

### 6.2 IDs

| Record | ID |
|---|---|
| Live theme (rollback) | gid://shopify/OnlineStoreTheme/236198330390 |
| New theme | gid://shopify/OnlineStoreTheme/324555735062 |
| Collection deck-kits / deck-kit | 640270434326 / 627251871766 |
| Testing PDP | Product/15335588954134 |
| Split-payments products | 15266641969174 (composite), 15266649866262 (PT), 15266670706710 (internal test) |
| $250 reserve products | 15252725497878 (composite), 15252726022166 (PT) |
| Blog news | Blog/67884711958 |

### 6.3 Still open, not blocking

From `launch-templates.md` and `seo-audit.md`; check that they are fixed on the preview, or accept them.

- `/collections/all` links in 404, cart and cart drawer (the `cart-drawer` `shop_all_link` is now `/collections/deck-kits` in settings_data).
- The `responsive-image` lazy/fetchpriority bug.
- "Multicolumn" fake H2s.
- `/password` with no noindex.
- Possible empty-answer FAQ blocks on how-to-build and why-customers.

Earlier audits said `faq-tabs` and `reviews-wall` read `shop.metaobjects` and render empty. The data now exists (12 `faq_category`, `review` and `customer_video` entries), so confirm on the preview that `/pages/faq` and `/pages/reviews` render.

### 6.4 Suffix inventory query (run at T-1 and T-5 min; save the output)

```graphql
query SuffixInventory {
  pages(first: 100) { nodes { id handle templateSuffix isPublished } pageInfo { hasNextPage endCursor } }
  collections(first: 100) { nodes { id handle templateSuffix } }
  products(first: 100) { nodes { id handle status templateSuffix } }
  articles(first: 100) { nodes { id handle templateSuffix isPublished } }
}
```

There are 188 pages, so page 2 needs `after: <endCursor>`.

### 6.5 Owner decisions

Settled (no action):
- **Warranty:** 5-year structural, plus 25 years on composite boards. The reserve and split card now reads "5-Year Structural Warranty · 30-Day Money Back" (f92155b); store text was aligned by `content-fixes-apply`.
- **Media proposals:** written to the store (`wireframe/import/MEDIA-APPLIED.md`); every video carousel picks video-01…15 (d0482b5).
- **Deck vs Patio "Doing it yourself" row:** added (f92155b).
- Joists 2 x 8; "Kiln Dried"; "patented"; shipping $199 with free shipping as an offer setting, off by default; store-wide rating 4.8 / 1,872 on the page (live's figure on 17 Dec 2026; update Theme settings › Reviews summary at launch to live's figure that day), product JSON-LD from the product's own reviews only; support@a-diy.com; promotion switch off at launch; Forest Wood kept and "Amazon Gray"; Alaska not served; tracking by order number only; Affirm "as low as"; chat icon-only on phones; size-page payment plan / reserve links go to the existing `<handle>-split-payments` and `250-<handle>` products.

Still open: the content items in `docs/CONTENT-CHECKLIST.md` ("Still to do before launch").
