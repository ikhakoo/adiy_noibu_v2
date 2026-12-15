# A-DIY theme — build contract (every build agent must follow this)

Repo: /home/user/adiy_noibu_v2, branch `restructure` (Dawn 16.2.0). Plan: /home/user/wireframe/BUILD_PLAN.md.
Specs: analysis/00-section-library.md (canonical names), specs/css-commerce.md + specs/css-content.md (exact CSS, computed),
specs/interactions.md (behaviour), copy/<page>.json (verbatim copy → setting defaults), seed/*.json (repeated content),
analysis/99-decisions.md. Wireframe shots: shots/<Board>.png; render tool tools/render.js; QA: qa/run-all.sh.

## Client decisions (final)
- Colours: build the ORIGINAL wireframe look (black footer, dark CTA banner) but with ONE consistent, minimal palette.
  Every wireframe colour collapses to the nearest token below. No other hex values anywhere (third-party logos excepted).
- Review stars (and rating/distribution bars): brand green #194636 (Trustpilot-like), not gold.
- Repo visibility: ignore.
- Everything else: the recommended defaults in BUILD_PLAN.md §8 / 99-decisions.md.
- Copy stays verbatim EXCEPT rule conflicts, which follow the defaults: owner copy "pre-cut" → leave the wireframe string
  in a setting but flag in your report (do not rewrite); customer reviews verbatim. Composite colour: theme renders the
  variant value from the store (no hard-coded "Forest Wood"/"Gray").

## Palette — the ONLY colours (assets/adiy-tokens.css)
| token | value | replaces |
|---|---|---|
| --c-brand | #194636 | all greens (dark/hover/accent/gold/tan/yellow/blue links/stars/Trustpilot) |
| --c-brand-soft | #EFF9F5 | all mint/green tints, beige chips |
| --c-ink | #000000 | footer, CTA banner, all near-blacks, primary-button hover |
| --c-text | #121212 | headings/body text, brown text |
| --c-muted | #6F6F6F | all mid greys, warm/brown/grey-green secondary text |
| --c-muted-on-dark | #A0A0A0 | secondary text on ink/brand |
| --c-line | #E0E0E0 | every border/divider/track |
| --c-surface | #F5F5F5 | page grey + all beige/sand/grey backgrounds |
| --c-white | #FFFFFF | |
| --c-error | #B3261E | error text/borders |
| --c-error-soft | #FDECEA | error backgrounds |
Transparency of these tokens (e.g. rgba(255,255,255,.15) borders on ink, shadows rgba(0,0,0,x)) is allowed; new hues/shades are not.
Hover: brand → ink (as wireframe). Focus ring: 2px solid --c-brand, offset 2px (white on ink/brand backgrounds).
Where two adjacent areas collapse to the same token, separate them with --c-line border or white, never a new colour.

## Code rules
- OS 2.0: every page a JSON template; sections + blocks; no page content in Liquid. Reuse canonical sections; never copy per page.
- Every setting: `label` + `info` (one line: what + where). Group with `header` settings: Content / Media / Layout / Style / SEO.
- Top of every Liquid file: `{% comment %}` what it is, templates that use it, dependencies `{% endcomment %}`.
- No hard-coded images anywhere (Liquid/CSS/JS). image_picker / video / video_url → `render 'responsive-image'`.
- No inline `style=""` (exception: a single CSS custom property for a per-instance setting value, e.g. `style="--pad-top:{{…}}px"`).
- CSS: one file per section family `assets/section-<name>.css`, loaded in the section; only `var(--…)` from tokens, no hex.
- JS: one module per job (`assets/adiy-*.js`, custom elements, `defer`), no duplication, respect prefers-reduced-motion.
- Headings: every section heading has a `heading_tag` select (h1–h4, p); default per the plan. Only one H1 per page.
- Copy defaults: exact strings from copy/<page>.json. Repeated content via metaobjects/metafields per the plan.
- Never invent facts, prices, reviews, dates: empty → visible-in-editor placeholder `[To be supplied]`, hidden on storefront.
- Prices always from product/variant data (money filters), never typed.
- `shopify theme check` must show no new errors on files you touched.

## Shared files — ownership (avoid merge conflicts)
Only the FOUNDATION agent edits: layout/theme.liquid, layout/theme.landing.liquid, config/settings_schema.json,
config/settings_data.json, assets/adiy-tokens.css, assets/base.css, locales/*, snippets listed under "Core snippets",
.theme-check.yml, README.md. Other agents: if you need a change there, put it in your final report under
"REQUESTS FOR FOUNDATION" (exact snippet/setting), and code against the API below.

## Core snippets (API — foundation implements, everyone uses)
- `render 'responsive-image', image: img, widths: '375,750,1100,1500,1880', sizes: '...', eager: bool, class: '', alt: override`
  (alt falls back to image.alt; eager → loading=eager + fetchpriority=high; else lazy; width/height always set; no image → grey placeholder div in editor only)
- `render 'button', label:, link:, style: 'primary|secondary|light|outline|textlink|pill|loadmore', class:, attrs:`
- `render 'section-heading', eyebrow:, heading:, tag:, subheading:, align:, class:`
- `render 'icon', name:, size:` (inline SVG set: arrow, chevron, close, menu, cart, search, play, pause, star, check, plus, minus, phone, mail, chat, truck, shield, tool, social icons)
- `render 'stars', rating:, size:` (green #194636, a11y text "Rated X out of 5")
- `render 'breadcrumbs', items:` (visible + BreadcrumbList JSON-LD)
- `render 'section-style', section: section` (outputs the section's padding/colour-scheme CSS vars as a `<style>` scoped to #shopify-section-{{id}})
- `render 'token-replace', text:, state:, city:` ([state]/[city] tokens)
- `render 'json-ld-organization'`, `'json-ld-website'`, `'json-ld-breadcrumbs'`, `'json-ld-faq', items:`, `'json-ld-product', product:`, `'json-ld-article', article:`
- Section padding settings: `padding_top`, `padding_bottom` (range px) → `section-style`.
- Colour scheme per section: `color_scheme` select with values `white | surface | brand-soft | brand | ink` → class `scheme-<value>`.

## Process
1. Work only in your git worktree/branch; commit with clear messages ending with:
   Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
2. Never push. Never touch main/development. Never connect to any Shopify store. Never delete Dawn files (list candidates in report).
3. Verify: theme check on your files; QA visual comparison where the local preview harness (/home/user/wireframe/preview, if present) can render your section; otherwise compare your markup/CSS values line by line against specs/.
4. Final report: files added/changed, commits, what matches, what could not be matched and why, copy flags, REQUESTS FOR FOUNDATION.
