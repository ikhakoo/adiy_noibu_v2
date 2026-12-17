# preview: local Shopify-like renderer for visual QA (no store connection)

Renders an OS 2.0 theme directory with [liquidjs](https://liquidjs.com) and fixture data, so templates can be
screenshotted at 1440/390 and diffed against `../shots/*.png` with `../qa/`. It never contacts Shopify.
The theme path is an argument, so it works on any git worktree. The theme repo is only read.

```bash
cd /home/user/wireframe/preview && npm install        # liquidjs (already installed)

# static server (theme files re-read on every request: edit + reload)
node serve.mjs --theme /home/user/adiy_noibu_v2 --port 9292 [--fixture cart=one] [--quiet]

# one template to a file
node render.mjs --theme <dir> --template index --out /tmp/index.html
node render.mjs --theme <dir> --template product.reserve --handle a-diy-composite-deck-kit --fixture cart=two --out p.html
node render.mjs --theme <dir> --url '/pages/privacy-policy?view=policy' --base http://127.0.0.1:9292 --out x.html

# screenshots (default: index, product, collection, cart, page, 404 at 1440 and 390, full page)
node shoot.mjs [--base http://127.0.0.1:9292] [--widths 1440,390] [--prefix dawn-] [name=/path ...]

# QA against the wireframe
../qa/run-all.sh http://127.0.0.1:9292/ Main
node ../qa/shot.mjs http://127.0.0.1:9292/products/a-diy-composite-deck-kit out.png --match ../shots/ProductComposite.png

# refresh the a-diy.com snapshot (read-only GETs via curl: products, menus, page bodies, size/material collection content)
node fixtures/fetch-live.mjs            # -> fixtures/live/*.json   (--only products,menus,pages,sizes)
# regenerate fixtures: wireframe layer (../live, ../seed, ../copy, ../analysis/23-live-urls.md), then the live layer
node fixtures/build.mjs                 # runs fixtures/build-live.mjs at the end (also runnable alone)
```
Refresh order after the store or `../import` changes: `fetch-live.mjs` (only if live content changed) → `build.mjs` → reload the page
(`serve.mjs` re-reads fixtures on every request; restart it only after editing `lib/*.mjs`).

`render.mjs` writes root-relative URLs (`/assets/…`, `/__ph/…`, `/__fonts/…`). Open its output through `serve.mjs`,
or pass `--base` pointing at a running server.

## Routes (serve.mjs)
`/`, `/products/<h>`, `/collections`, `/collections/<h>`, `/collections/<c>/products/<h>`, `/pages/<h>`, `/blogs/news`,
`/blogs/news/<h>`, `/cart`, `/search?q=`, `/404` (any unknown path renders `404` with status 404), `/account/login` and similar, `/password`.
Query: `?view=<suffix>`, `?variant=<id>`, `?cart=empty|one|two`, `?page=N` (paginate).
Template suffix, in order: `?view=`, then `fixtures/routes.json` (live URL table), then the object's `template_suffix`, then a
template named after the handle (so `/pages/contact` uses `page.contact.json`). A missing suffix template falls back to the base template, with a warning.
An unknown `/pages/<handle>` gets a generated page, so any `page.<suffix>` template can be previewed.
Other endpoints: `/assets/<f>` (theme assets; `x.css.liquid` is rendered), `/__ph/WxH.svg` (flat grey placeholder; `&label=1` draws size + alt),
`/__fonts/<family>/<file>` (@fontsource), `/compiled_assets/scripts.js`, `/cart.js`, stub `/cart/add|change|update(.js)`,
`/__preview/warnings` (warnings so far).

## What is emulated
- JSON templates: sections in `order`, `disabled` skipped, settings/blocks with schema defaults (incl. `t:` schema strings),
  `section.id` = `template--preview__<key>` / `sections--preview__<key>`, `section.index`, `section.location`, `block.id/type/settings`,
  `block.shopify_attributes` (empty), wrapper `<div id="shopify-section-…" class="shopify-section [group class] [schema class]">`
  (schema `tag` respected). Template `layout` key (`false` or a name), `{% layout %}` in liquid templates.
- Section groups via `{% sections 'header-group' %}`; static `{% section 'x' %}` (settings_data `sections` or schema `default`).
- `{% render %}` with isolated scope (`section` stays visible, as on Shopify), `for`/`with`/`as`; missing snippets warn and render a comment.
- `{% schema %}`, `{% doc %}` stripped; `{% stylesheet %}` / `{% javascript %}` bodies of every section/snippet/block are bundled into
  `content_for_header` (inline `<style>` + `/compiled_assets/scripts.js`), like Shopify's compiled assets.
- `{% form %}` (product, cart, contact, customer, localization, login…; `form` object inside), `{% paginate %}` (pages the collection in place,
  `paginate` object with parts), `{% style %}`, `{% liquid %}`, `{% content_for 'blocks' %}` / `{% content_for 'block' %}` (theme blocks in `blocks/`).
- Global settings: `settings_schema.json` defaults + `settings_data.json` current/preset. Typed: color → color drop (`.red .rgb .alpha`, outputs hex),
  `color_schemes` (list + by id), font_picker → font drop (`.family .weight .style .fallback_families .system?`), image_picker, url (`shopify://` mapped),
  link_list, collection(_list), product(_list), page, blog, article, metaobject(_list), video, video_url, `liquid` settings rendered.
- Dynamic sources in template JSON: `"{{ page.metafields.ns.key.value }}"` in an object setting (metaobject(_list), product, collection,
  page, image_picker, video, link_list, number, checkbox …) binds the object/list itself, like Shopify; text settings and
  expressions with filters (`"{{ page.metafields.x.y | metafield_tag }}"`) are rendered to a string.
- Typed metafields and metaobject fields (`{type, value}` in fixtures; metaobject field types in `metaobjects.json` → `definitions`):
  `metaobject_reference`, `list.metaobject_reference`, `product_reference`, `collection_reference`, `page_reference`,
  `variant_reference`, `article_reference`, `file_reference` (grey placeholder image / video object), `rating` (`.value.rating`,
  `.scale_max`), `rich_text_field` (`metafield_tag` → HTML, `.value` = the JSON, like Shopify), boolean, numbers, json, lists.
  References are `gid://REF/<type|Page|Product|Collection|ProductVariant|Article>/<handle or id>` and resolve lazily, so entries can
  point at each other (deck_size_page `twin`). `metafield.type` is set, so `answer.type contains 'rich_text'` works.
- `metaobjects.<type>.<handle>`, `metaobjects[type][handle]`, `metaobjects.<type>.values` (+ `values_count`), `entry.system.handle/type/id`.
- `SHOPIFY_STRICT_METAOBJECT_SETTINGS=1` (env, opt-in; e.g. `SHOPIFY_STRICT_METAOBJECT_SETTINGS=1 node serve.mjs --theme … --port 9742`):
  `metaobject` / `metaobject_list` setting values written in template JSON (`"faq_category.faq-tab-about"`, `"gid://shopify/Metaobject/…"`)
  render blank (null / empty list), as on Shopify, which resolves such pickers only when they were saved through the theme editor.
  Dynamic sources (`"{{ page.metafields.… }}"`) and `metaobjects.<type>[handle]` lookups keep working. Off by default, the preview
  resolves hand-written picker values (convenient, but it hid that Shopify shows them blank); use it to check a theme's fallbacks.
- Images: every image is a flat `#d9d9d9` SVG = the wireframe's photo placeholder (`qa/wf-html.mjs` serves each `/_blob/` photo as
  grey 217), at the real aspect ratio where known (live product images, `fixtures/live/images.json` for theme `shopify://shop_images/…`
  files, live hero/use-case/crosslink images on size pages). Empty primary photo settings (`image`, `image_1`, `*_image`, or any picker
  whose `*_alt` is filled) get a placeholder too (logos/icons/mobile/overlay pickers excluded), so sections do not collapse where the
  store has a photo. `PREVIEW_FILL_IMAGES=0` turns every placeholder file/setting off (theme empty states); `PREVIEW_PH_LABELS=1` draws
  the old labelled boxes. No a-diy.com photo is ever downloaded or shown.
- Filters: all liquidjs standard filters plus asset_url, image_url, image_tag (width/height/srcset → placeholder generator), img_url, money,
  money_with_currency, money_without_currency, money_without_trailing_zeros (USD `${{amount}}`), t (en.default.json, count plurals, interpolation),
  json (cycle-safe), handle/handleize, font_face/font_url/font_modify (Outfit from @fontsource/outfit; any other @fontsource family found works),
  stylesheet_tag, script_tag, preload_tag, url_escape, url_param_escape, structured_data (basic Product/BlogPosting), metafield_tag/text,
  placeholder_svg_tag, inline_asset_content, link_to*, within, highlight, payment_type_svg_tag, color_* (to_rgb/hsl/hex, extract, modify,
  lighten/darken/saturate/desaturate, mix, brightness, contrast, difference), date (Shopify named formats), time_tag, md5/sha*/hmac,
  item_count_for_variant, line_items_for, payment_button, external_video_*, video_tag, media_tag, default_pagination, … (see `lib/filters.mjs`).
- Unknown tags and filters warn once and pass through (block tags render their body); render errors in a section become an HTML comment.

## Fixtures (`fixtures/*.json`, built by `fixtures/build.mjs` + `fixtures/build-live.mjs`)
Two layers. `build.mjs` writes the wireframe layer (routes, blog, carts, page list); `build-live.mjs` then rewrites the files below with
the **live data model** (`../import/live-schema-check.md`) from `fixtures/live/*.json` (a-diy.com snapshot by `fetch-live.mjs`),
`../import/` (definitions, entries, handle-map, assignments) and `../seed/` (text of live entries the import does not resend).

| File | Content |
|---|---|
| `shop.json` | shop (A-DIY, USD, payment types), `routes`, `images` (live file name → width/height, for image-setting aspect ratios) |
| `products.json` | the 6 live products: 2 kits + `250-*` (template `250-products`, $250 variants) + `*-split-payments` (template `split-payments`), live variants/prices (cents); metafields `reviews.rating` / `rating_count` (live JSON-LD), `custom.spec_cards` / `custom.included` (import assignments); derived: variant `smart.size_series` (Compact < 12 ft), reserve variants `custom.deck_price` = the kit variant price |
| `collections.json` | 30 live collections + `all`; live template suffixes (`deck-size-master`, `deck-material`, `deck-material-hub`, `deck-sizes`, `deck-kits`); 24 size + 2 material collections have `custom.deck_size` / `custom.deck_size_seo` → `deck_size_page` |
| `blogs.json` | blog `news`, 17 articles (live handles); `custom.faqs` from assignments |
| `pages.json` | 180 `/pages/*` with the theme's template suffixes (`state-seo`, `city-seo`, `policy`, `deck-type`, `deck-financing` …); live body HTML for the 10 policy/info pages (images → placeholders); metafields: `state_seo.faq` / `city_seo.faq` / `custom.faqs` / `custom.type_*` (assignments), `state_seo.hero_intro/cities_intro/permits_lead/region_name` (all states), NY/CA `hero_heading`, `ways_*`, `quote_*`, `city_seo.city_name` + `city_seo.state` → `city_seo_state` + `hero_intro` (100 cities) |
| `linklists.json` | live menus `a-diy-header-left/right/mobile`, `a-diy-footer-shop`, `smart-3-0-footer-about-us/support/bottom`, `popular-states` (NY, CA, PA, NJ, FL, OH) as rendered on a-diy.com; plus the wireframe `main-menu`, `footer`, `shop`/`explore`/`support`, `legal` |
| `carts.json` | `empty` (default), `one`, `two` |
| `metaobjects.json` | `definitions` (field types) + entries by live handle: `deck_size_page` 26 (`<material>-<WxL>-seo` + `wood-material`/`composite-material`; hero, build stat, fits, quote, crosslink `xl_*`, steps, `faqs` → `deck_faq`, `use_cases` → `deck_use_case`, `twin`, `product`/`variants`/`collection`; values read from the live size/material collection pages), `deck_faq`, `deck_use_case`, `city_seo_state` 50 (10 live with `cities` → `city_seo_city`), `city_seo_city` 100, `state_seo_city` 83, `state_seo_faq` (135 import + live NY/CA/Buffalo/Albany), `faq_category` 12, `review` 112, `customer_video` 16, `content_card` 37, `gallery_photo` |
| `routes.json` | live URL → title/board/template (wireframe plan names; the object's template suffix wins when the plan name has no template) |
| `live/*.json` | snapshot from `fetch-live.mjs`: `products`, `menus`, `pages` (bodies), `sizes` (deck_size_page content per collection), `images` |
`customer` is null. Add `fixtures/customer.json` (`{"customer": {...}}`) to test logged-in states.
Hand-edited metafields: `"metafields": {"ns": {"key": {"type": "list.metaobject_reference", "value": ["gid://REF/deck_faq/x"]}}}`
(an untyped value still works as plain text).

## Known gaps
- Images/videos are flat grey placeholders (no store photos); videos have no sources (poster only), so players never play.
- Not public, so not in the snapshot: menu titles (column headings used), metafields on variants/products other than ratings
  (`smart.size_series` and reserve `custom.deck_price` are derived), `shop.metafields.payment_plans.*`, the 67 NY `state_seo.cities`
  cards, most `state_seo.*` / `city_seo.*` text (only intro text from seed; NY/CA hero, three ways, quote), live `deck_faq` handles
  outside 12×12 and the material pages (synthesized `<size>-faq-NN`, so there are more deck_faq entries than live), live
  `deck_size_page.specs` rows, `review_card` entries, metaobject `system.id`/GIDs, unpublished products (`products-testing`).
- No Section Rendering API (`?section_id=`), predictive search, product recommendations or real cart mutations: the JS endpoints return
  stubs, so drawers/quick-add do not update. Cart state comes only from the fixture (`?cart=`).
- No theme editor (`design_mode` false, `shopify_attributes` empty), no `@app` blocks, no filters/facets on collections (`collection.filters` empty),
  no customer accounts data, no selling plans, no localization switching, no Shopify policies (`/policies/*` → 404; the `/pages/*-policy` pages have live bodies).
- Fonts: only families installed under `@fontsource` are served; other Shopify fonts emit `local()` (falls back to system).
- Scripts from cdn.shopify.com (e.g. Dawn's standard-events module) are blocked offline; harmless for layout.
- liquidjs vs Shopify Liquid: minor differences possible in whitespace, `date` edge cases, and error messages. Shopify's 50-item loop limit
  and `metaobjects` lookup limits are not enforced.
- `structured_data`, `standard_event_data`, `payment_terms`, `unit_price_with_measurement` are simplified stubs.
