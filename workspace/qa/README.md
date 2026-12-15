# QA tooling (wireframe vs build)

Complements the screenshot harness in `../tools/` (not modified; `wf-html.mjs` only *reads* `../tools/dc-runtime.js`).
Everything runs offline-capable on the preinstalled Playwright/Chromium. **Never run `playwright install`.**

```
cd /home/user/wireframe/qa && npm install     # pixelmatch, pngjs, lighthouse (already installed)
```

Targets (`<url-or-file>`) can be an `http(s)://` URL, a `file://` URL or a local HTML path. Local files are served from
their folder on `127.0.0.1:<random>`; requests to other hosts are **aborted** for local files (deterministic, offline)
unless `--allow-external` / `ALLOW_EXTERNAL=1`.

| Script | What it does |
|---|---|
| `run-all.sh <url-or-file> <name>` | One shot: SEO (desktop+mobile), JSON-LD, Lighthouse, and screenshot+pixel diff vs `../shots/<name>.png` and `../shots/M<name>.png` if present. Reports in `reports/<name>/`. Exit 1 if any check reported errors. |
| `pixel-diff.mjs <wf.png> <build.png>` | pixelmatch diff PNG + mismatch %. `--out diff.png --threshold 0.1 --size pad\|crop --fail-above PCT --json f --aa` |
| `shot.mjs <url-or-file> <out.png>` | Screenshot at a fixed viewport. `--match ref.png` copies the size of a wireframe PNG; `--width/--height/--full` |
| `lighthouse.mjs <url-or-file>` | Lighthouse 13 (local) with `/opt/pw-browsers/chromium-*/chrome-linux64/chrome` (`--headless=new --no-sandbox`). `--name N --out-dir DIR --preset mobile\|desktop --html --min 90`. Writes full JSON + `*.summary.json` (scores, CWV metrics, failing audits). |
| `jsonld-check.mjs <url-or-file>` | Extracts every `application/ld+json`, reports parse errors and Google rich-result required (error) / recommended (warning) properties for Organization/LocalBusiness, WebSite, Product/ProductGroup/Offer/AggregateOffer/AggregateRating/Review, BreadcrumbList, FAQPage, Article/BlogPosting/NewsArticle. Handles `@graph`, arrays, `@id` refs. `--no-js --dump --json f --strict` |
| `seo-check.mjs <url-or-file>` | H1 count, heading-level skips, title/description length, canonical, lang/viewport/noindex, img alt, img width/height, lazy-loading vs fold. `--mobile --no-js --json f --strict --verbose` |
| `wf-html.mjs <Board> [out.html]` | Renders a wireframe board via the dc runtime and saves the DOM as static HTML so the same checks run on the wireframe (e.g. compare heading outlines). |
| `live-shot.mjs [--label L] [--only a,b] [--widths 1440,390]` | Real storefront screenshots of the **unpublished preview theme** via `https://a-diy.com/?preview_theme_id=324555735062` (cookie), theme id/role asserted on every page. Pages from `live-pages.json` (69: name, path, boards per width). Writes `shopify-shots/<label>/`: `<page>-<w>.live.png`, `.sbs.png` (wireframe \| live), `.diff.png`, `summary.md`, `index.html`, `results.json`. Read-only. `--help` for all options. |

Exit codes: `seo-check`/`jsonld-check` exit 1 on errors (or warnings with `--strict`); `pixel-diff` exits 2 above
`--fail-above`; `lighthouse` exits 2 when any category is below `--min`.

## Examples

```bash
# full run against a local build HTML / theme preview URL, diffed against shots/ProductComposite.png (+ MProductComposite.png)
./run-all.sh ./fixtures/sample-product.html ProductComposite
LH_PRESETS="mobile desktop" ./run-all.sh http://127.0.0.1:9292/products/x ProductComposite
WF_PNG=../shots/Cart.png SKIP="lighthouse" ./run-all.sh build-cart.html Cart

# individual tools
node pixel-diff.mjs ../shots/ProductComposite.png reports/x/build.png --out reports/x/diff.png --threshold 0.1
node shot.mjs http://127.0.0.1:9292/ reports/home.png --match ../shots/Main.png
node lighthouse.mjs fixtures/sample-product.html --preset desktop --html
node jsonld-check.mjs fixtures/sample-product.html --dump
node seo-check.mjs fixtures/sample-product.html --mobile --json reports/seo.json
node wf-html.mjs ProductComposite reports/wf/ProductComposite.html && node seo-check.mjs reports/wf/ProductComposite.html
```

## Notes / caveats
- **Pixel diff**: wireframe PNGs from `../tools/render.js` use a viewport as tall as the whole board, so `shot.mjs --match`
  does the same. Different sizes: `pad` (default) counts the extra area as mismatched (magenta), `crop` compares the
  overlap only. Wireframe images are flat grey placeholders, so expect a baseline mismatch from real photos; use the diff
  PNG for layout drift, and the % for trend/regression rather than as an absolute pass/fail.
- **Lighthouse** numbers are lab runs on an unthrottled-CPU sandbox (mobile preset still simulates throttling). Use for
  regressions and failing audits; confirm real CWV in the field. `errors-in-console` often comes from blocked/404 assets
  (e.g. favicon) in local runs.
- **JSON-LD rules** are hard-coded with doc URLs in `jsonld-check.mjs` (`DOCS`); re-verify when Google changes docs.
  Merchant-listing requirements (image, offers, numeric price, ISO 4217 currency) are applied to every Product since
  this is a store. FAQ rich results are only shown for authoritative gov/health sites since Aug 2023 (reported as info);
  sitelinks search box (WebSite SearchAction) was retired Nov 2024 (info).
- **SEO fold** = viewport height (1440x900 desktop, 390x844 with `--mobile`). Hidden images are skipped for lazy checks.
- `fixtures/sample-product.html` has deliberate issues (2 H1, heading skips, bad price/currency, rating count 0,
  incomplete breadcrumb/FAQ, broken JSON); `fixtures/sample-valid.html` should pass with 0 errors/0 warnings.

## Copy check (wireframe copy → theme JSON templates)

`copy-check.mjs` verifies that the verbatim wireframe copy (`../copy/<page>.json`, extracted from the boards) made it
into a theme's JSON templates / section groups unchanged. Offline, no dependencies.

```bash
# all templates in copy-map.json that exist in the theme
node copy-check.mjs --theme /home/user/wt/content --out reports/copy-content.md      # also writes reports/copy-content.json
# a subset (match by path or file name)
node copy-check.mjs --theme /home/user/wt/content --only page.deck-type.json,article.json --out reports/x.md
# section schemas living in another worktree (to resolve defaults of settings the template leaves unset)
node copy-check.mjs --theme /home/user/wt/content --schema-dir /home/user/wt/company/sections --out reports/x.md
```

Options: `--map <file>` (default `copy-map.json`), `--json <file>` (default: `--out` with `.json`), `--wf <dir>`
(wireframe root, default `..`), `--strict` (exit 1 when anything is missing/altered/extra), `--max-diff N`. Without
`--out` the markdown goes to stdout.

**`copy-map.json`**: template (path inside the theme) → `copy` page files, named per `BUILD_PLAN.md` §2 (live template
names, e.g. `page.modular-rv-deck.json` ← `rv-decks.json`). `metafields` points at an import file whose per-page values
count as template text for the copy page whose board matches (used for `page.deck-type.json` ←
`import/deck-type-metafields.json`; rich_text JSON is flattened). `group: true` marks section groups. `seed` globs the
seed files. The 4 Shopify `/policies/*` pages have no template and are not mapped.

What is compared:
- Template side: every string setting of every section and block (recursive, `block_order` order), plus the schema
  `default` of text/richtext settings the template leaves unset (when `sections/<type>.liquid` is found; otherwise a ⚠
  warning lists the type). Non-copy values are skipped (links, colours, enums, ids, pure Liquid like
  `{{ page.metafields… }}`, `t:` keys). Rich text is compared raw **and** tag-stripped (`<br>` → line break).
- Wireframe side: `settings` + `blocks` strings (not `*_tag`/`*_link`/`*_links`), `@seed` placeholders skipped,
  sections that belong to `footer-group`/`header-group` skipped (unless checking the group), phone-only (`mobile_only`)
  and `states` strings checked as a secondary tier.

Result buckets per wireframe string: `exact` → `contained` (verbatim inside a longer value) → `whitespace` (only after
collapsing spaces/line breaks) → **(c) `altered`** (only after normalising quotes, dashes, `×`, case and punctuation;
the classes that differ and a char diff are shown; strings under 25 chars must match a whole value/line) →
**(a) `missing-near`** (closest template text ≥ 60% similar, ≥ 75% under 20 chars, char diff `[-wireframe-]{+template+}`)
→ **(a) `missing`**. Missing strings are re-bucketed when they are not template copy: `admin-content` (main-page title +
body, blog/article title: Shopify Admin content), `seed-backed` (present in `seed/*.json`), `hardcoded` (found in the
theme's section/snippet Liquid or `en.default.json`), `glyph` (★ ✓ ✗ →, step numbers), `alt-missing`/`aria-missing`.

Template side, **(b) extras**: each line of each template value must be inside a wireframe string (or a concatenation of
them). Seed-backed text is ignored; text found verbatim in the board HTML (desktop + phone + `_N` variants) but not in
the copy JSON is listed as "on board only" (a copy-JSON extraction gap, not an error); text that differs only
typographically is listed as altered; the rest is reported with the closest wireframe string and a diff.

Caveats: fuzzy pairing can pick a coincidental neighbour for short strings (check the path); the copy JSON is the
reference, so a copy-extraction gap shows up as "on board only", never as missing.

## Shopify upload validator (`upload-validate.mjs`)

Offline check for the rules Shopify enforces when a theme file is uploaded (files that fail are dropped silently by
URL-mode `themeFilesUpsert`). Run it before every sync, next to `tc.sh`:

```bash
node upload-validate.mjs /home/user/adiy_noibu_v2            # errors only; exit 1 if any
node upload-validate.mjs <theme dir> --warn                   # also warnings (accepted by Shopify but ignored/odd)
node upload-validate.mjs <theme dir> --only page.about-us     # filter by file path substring; --json for machine output
```

ERROR (Shopify rejects the file): schema JSON, setting types, duplicate ids, missing labels/`t:` keys, url defaults other
than `/`, `/collections`, `/collections/all`, defaults on image_picker/video/product/collection/…, select/range defaults
out of options/range/step, range > 101 steps, richtext not wrapped in `<p>`/`<ul>`/`<ol>` or with other tags,
inline_richtext with block tags, image_picker values not `shopify://shop_images/…`, video/video_url/url/color/handle
formats, checkbox/number types, unknown block types, max_blocks/limit, color_scheme values missing from settings_data,
enabled_on/disabled_on, >25 sections per template/group, a `}` inside `{{ … }}` (Shopify's tokenizer ends the tag there).
WARN: unknown setting ids in templates, select values not in options (Shopify keeps the default), >40 settings.

Rules learned from inline `themeFilesUpsert` errors (Dec 2026), also ERROR:
- layouts must print `{{ content_for_layout }}` in `<body>` (passing it to a snippet does not count; a capture around it is
  fine) and `{{ content_for_header }}` in `<head>`.
- `color_scheme_group` roles: every role names a definition; `background`/`primary_button`/`secondary_button` may be
  `{solid, gradient}` with solid → `color` and gradient → `color_background`; all other roles → `color`.
- richtext top-level nodes must be `<p>`, `<ul>`, `<ol>` or `<h1>`–`<h6>` (templates, section groups, presets, and static
  sections in settings_data). A bare `"{{ x.value }}"` in richtext fails; use `"<p>{{ x.value }}</p>"` or a bare
  `"{{ x | metafield_tag }}"`.
- Liquid in a stored setting value must be valid dynamic sources only: `{{ resource.attribute }}` or
  `{{ resource.metafields.ns.key.value[.field.value] }}` (optionally `| metafield_tag`), never `{% %}`, the template's own
  resource, and only in setting types that take dynamic sources (text, inline_richtext, richtext, url, image_picker, video,
  color, resource pickers, metaobject(_list)). **textarea takes none** (read such values in the section's Liquid, e.g.
  with `snippets/metafield-source` and a `<setting>_source` setting). Text settings may mix text and sources.
- at most one reference hop after the metafield (more than two `.value` → "too deeply nested").
- the metafield / metaobject field must exist and its type must suit the setting (e.g. multi_line_text_field is not
  allowed in text/inline_richtext), metaobject_type must match: checked against `shopify-definitions.json`, a snapshot
  of the store's PAGE/COLLECTION metafield and metaobject definitions (refresh it when definitions change).
- no Liquid in global settings (settings_data `current`).
- one `link_list` setting per settings list (section, block or global): "setting link_list type can only be inserted once
  in the settings". Extra menus are menu-handle `text` settings read with `linklists[handle]`.
- every section id in a template / section group must appear in `order` (main included): "Section id 'X' must exist in
  order"; order must not list unknown ids or duplicates.
- setting `info` at most 500 characters: "setting with id=\"x\" info is too long (max 500 characters)".
- stored range values (templates, groups, settings_data) must sit on the setting's step: "Setting 'x' must be a step in
  the range" (a range value off-step is no longer a warning).
- cascades: a template / section group that uses block types the *remote* section file doesn't define yet fails with
  "Type must be defined in schema" — upload the section file in the same or an earlier batch.

Checksums: Shopify rewrites some JSON files it accepts (templates, settings_data): it adds the "auto-generated" header
comment, adds `"settings": {}` to blocks, re-orders settings, and reports `checksumMd5` as md5 of the **minified** JSON
(with `/` escaped as `\/`). Compare such files semantically, not by raw md5 (tools/sync compare does this).
