# A-DIY Shopify theme

Online Store 2.0 theme for A-DIY deck kits, built on Dawn 16.2.0 (branch `restructure`).
Build plan: `BUILD_PLAN.md` (wireframe repo). Every agent/developer follows `BUILD_CONTRACT.md`.

## File structure

| Path | What lives there |
|---|---|
| `layout/theme.liquid` | Default layout: `layout-head`, header-group, `<main>`, footer-group, `layout-scripts` |
| `layout/theme.landing.liquid` | Landing pages (HowTo, WhyCustomers): same head, `landing-group` top bar, no header/footer groups |
| `layout/password.liquid` | Dawn password page (uses the same tokens + `head-styles`) |
| `config/settings_schema.json` | A-DIY theme settings (logo, colours, typography, layout, buttons, social, contact/chat, promotion, cart/delivery, reserve/split, reviews summary, search, SEO) |
| `assets/adiy-tokens.css` | **The only file with colour values.** Palette, type scale, spacing, section paddings, containers, radius, shadows, motion, focus ring, scheme classes, Dawn compatibility variables |
| `assets/base.css` | Dawn base still needed by kept Dawn modules + the A-DIY layer (document, type, containers, `.section`, focus, reduced motion, button/stars/breadcrumbs/section-heading styles) |
| `assets/section-<name>.css` | One stylesheet per section family, loaded by its section |
| `assets/adiy-*.js` | One custom-element module per job, loaded with `defer` by the section that needs it |
| `sections/` | One section per design; variants are settings, repeated content is blocks or metaobjects |
| `sections/header-group.json`, `footer-group.json`, `landing-group.json` | Section groups |
| `snippets/` | Shared snippets (core API below) and Dawn snippets kept as they are |
| `templates/*.json` | Every page is a JSON template (no page content in Liquid) |
| `locales/en.default.json` | Storefront strings (`adiy.*` keys for A-DIY snippets) |
| `.theme-check.yml` | Theme Check config (`theme-check:recommended`; Dawn stub locales ignored) |

## Conventions (from BUILD_CONTRACT.md)

**Colours.** Only the 11 palette tokens: `--c-brand` #194636, `--c-brand-soft`, `--c-ink`, `--c-text`, `--c-muted`,
`--c-muted-on-dark`, `--c-line`, `--c-surface`, `--c-white`, `--c-error`, `--c-error-soft`. Transparency of a token is
allowed (`color-mix(in srgb, var(--c-ink) 15%, transparent)`); new hues or shades are not. No hex anywhere except
`assets/adiy-tokens.css` and colour defaults in `config/*.json`. Review stars and rating bars are brand green.
Hover: brand → ink. Focus ring: 2px solid brand, offset 2px (white on ink/brand).

**Sections.**
- Top of every Liquid file: `{% comment %}` what it is, templates that use it, dependencies `{% endcomment %}`.
- Every setting has `label` + `info`; group them with `header` settings: Content / Media / Layout / Style / SEO.
- Shared section settings:
  - `padding_top`, `padding_bottom` (range, px) → `{% render 'section-style', section: section %}` prints
    `--pad-top` / `--pad-bottom` for `#shopify-section-<id>` (mobile = 75 % unless `padding_top_mobile` /
    `padding_bottom_mobile` exist).
  - `color_scheme` (select: `white | surface | brand-soft | brand | ink`) → class `scheme-<value>` on the section root.
  - `heading_tag` (select: h1–h4, p). Only one H1 per page.
- Section root markup:
  ```liquid
  {{ 'section-<name>.css' | asset_url | stylesheet_tag }}
  {% render 'section-style', section: section %}
  <div class="section scheme-{{ section.settings.color_scheme }}{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}">
    <div class="page-width"> … </div>
  </div>
  ```
- Containers: `.page-width` (1400 incl. 50px gutters → 1300 content; 15px gutters on mobile), `.container-wide` (1360),
  `.container-narrow` (900), `.container-text` (780).
- One breakpoint: `@media screen and (max-width: 749px)` (desktop rules apply from 750px).
- No hard-coded images: `image_picker` / metafield images go through `render 'responsive-image'`.
- No inline `style=""` except a single custom property for a per-instance value (e.g. `style="--stars-pct: 96%"`).
- JS: custom elements in `assets/adiy-*.js`, `defer`, respect `prefers-reduced-motion`. Global config is in
  `window.adiySettings` (chat, phone, delivery days, promo, financing months, reserve, split) from `snippets/layout-scripts`.
- Copy defaults are the exact strings from `copy/<page>.json`. Missing facts are never invented: an empty value shows
  `[To be supplied]` in the theme editor only and is hidden on the storefront.
- Prices always come from product/variant data with money filters.
- noindex: search, password, template suffix `dc-ty-page`, and pages with the `seo.hidden` metafield = 1.

## Core snippets (API)

| Snippet | Parameters |
|---|---|
| `responsive-image` | `image`, `widths` ('375,750,1100,1500,1880'), `sizes` ('100vw'), `eager` (LCP: eager + fetchpriority high), `class`, `alt`, `decorative` |
| `button` | `label`, `link` (blank → `<button>`), `style` primary · secondary · light · outline · textlink · pill · loadmore (+ card · seemore · atc), `class`, `attrs`, `type`, `icon`, `new_tab` |
| `section-heading` | `eyebrow`, `heading`, `tag` (h1–h4, p), `visual` (size class), `subheading`, `align` (left · center), `class` |
| `icon` | `name`, `size` (20), `class`, `label` (else decorative) |
| `stars` | `rating`, `size` (16), `class` — brand green, accessible name "Rated X out of 5" |
| `breadcrumbs` | `items` CANONICAL `'Home::/||Label::/url||Current::'` (entries `||`, label/url `::`, Home optional and always shown, last = current, URL may be empty); also accepts `'Label|/url||Current|'` and `'Label|/url::Current'`. Visible labels truncated to 50 chars, JSON-LD keeps them whole. `class`, `schema` (default true → BreadcrumbList) |
| `section-style` | `section` |
| `token-replace` | `text`, `state`, `city`, `abbr`, `wood_from`, `composite_from` — `[state] [abbr] [city] [city_state] [wood_from] [composite_from]` |
| `json-ld-organization`, `json-ld-website` | none — already rendered once per page by `layout-head`; never render them in sections |
| `json-ld-breadcrumbs` | `items` optional (same formats as `breadcrumbs`); without it the trail is built from the template (product / collection / page / blog / policy title, or blog > article) |
| `json-ld-faq` | `items` (FAQ item metaobjects or blocks with `question`/`answer`; blank or "[… to be supplied]" answers skipped) |
| `json-ld-product` | `product`, `use_deck_price` (reserve), `price_valid_until`, `url`. AggregateRating only from `reviews.rating` + `reviews.rating_count` > 0 |
| `json-ld-article` | `article` |
| Global settings ids (selection) | `email`, `phone_display`, `phone_tel`, `partners_email`, `partner_apply_url`, `partner_login_url`, `tracking_phone`, `rating_value`, `rating_count`, `rating_distribution`, `financing_months`, `promo_code`, `promo_amount`, `sale_end`, `delivery_min_days`, `delivery_max_days`, `chat_selector` |
| Layout helpers | `layout-head`, `layout-scripts`, `head-styles` (used by the layouts only) |

## Adding pages

**State page (one of 48).** Admin → Online Store → Pages → Add page, handle `deck-builders-<state>`, template
`page.state-seo`. Fill the `state_seo.*` page metafields (they override the `[state]` patterns in the template) and link
the `city_seo_state` metaobject entry (name, abbreviation, cities). Sections whose fields are empty hide themselves.
No template edits.

**City page (one of 100).** Add page, handle `deck-builders-<city>-<st>`, template `page.city-seo`; fill `city_seo.*`
metafields and link the city's `state_seo_city` entry (name, link, image) and its state. Breadcrumbs become
Home / Deck Builders Near Me / Deck Builders in [state] / [city] automatically.

**Policy page.** Add page (e.g. `/pages/a-diy-warranty`), template `page.policy`, paste the policy text into the page
content. Shopify's own `/policies/*` pages are styled by CSS only (no template).

Never create a per-page copy of a section or template: reuse the canonical section and change settings.

## Sections

To be filled by the build agents (name · templates · settings summary · JS/CSS files).

| Section | Used on | Notes |
|---|---|---|
| | | |

## Checks

- `shopify theme check --fail-level error` (offline) must show no new errors on touched files.
- `grep -rnE '#[0-9a-fA-F]{3,8}\b' assets sections snippets layout --include=*.css --include=*.liquid --include=*.js | grep -v adiy-tokens.css`
  must stay empty for A-DIY files (Dawn files are cleaned as they are restyled).
- Previews only on a separate development store (`shopify theme dev`), never the live store.
