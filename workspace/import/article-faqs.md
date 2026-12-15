# Article FAQ extraction plan (13 articles) — plan only, nothing imported

Goal: move the FAQ that 13 of the 17 blog posts carry at the end of their body into the article metafield
`custom.faqs`, so the `article-faq` section (templates/article.json) renders one consistent accordion and emits
FAQPage JSON-LD through `json-ld-faq`. Source data already exists: `seed/faqs.json` groups `article-<Board>`
(parsed from each body: last H2 matching "FAQ"/"Frequently Asked", then each H3 = question, following p/li = answer).
Article bodies themselves stay in Shopify (`seed/articles.json` is for import only).

## Definitions (Admin › Settings › Custom data)
- Metaobject `state_seo_faq` (display name "FAQ item"; reused, handle unchanged): `question` single_line_text, `answer` (keep the live type; the section renders rich_text with `metafield_tag`, anything else with `newline_to_br`).
- Article metafield `custom.faqs`: `list.metaobject_reference` → `state_seo_faq`, storefront access on.

## Per-article mapping
| Board | Live URL | Seed group | Body FAQ heading (becomes the section heading only if changed per article — the section default is "Frequently Asked Questions") | Q&As | Missing answers |
|---|---|---|---|---|---|
| Article01 | `/blogs/news/7-deck-privacy-ideas-for-your-outdoor-space-deck` | `article-Article01` | Frequently Asked Questions | 3 | 0 |
| Article03 | `/blogs/news/decorate-new-deck` | `article-Article03` | Frequently Asked Questions | 4 | 0 |
| Article04 | `/blogs/news/best-deck-materials` | `article-Article04` | Frequently Asked Questions | 4 | 0 |
| Article05 | `/blogs/news/deck-design-ideas-backyard` | `article-Article05` | Frequently Asked Questions About Deck Design | 4 | 0 |
| Article07 | `/blogs/news/best-alternatives-to-wooden-decking` | `article-Article07` | Frequently Asked Questions | 4 | 1 |
| Article08 | `/blogs/news/modular-decking-system-worth-it` | `article-Article08` | Frequently Asked Questions | 4 | 0 |
| Article10 | `/blogs/news/backyard-deck-ideas-on-budget` | `article-Article10` | Frequently Asked Questions About Budget Backyard Decks to Build a Pleasant Outdoor Space | 4 | 0 |
| Article11 | `/blogs/news/how-to-build-ground-level-deck-step-by-step` | `article-Article11` | FAQs | 5 | 0 |
| Article12 | `/blogs/news/pvc-vs-composite-decking` | `article-Article12` | Frequently Asked Questions | 3 | 0 |
| Article13 | `/blogs/news/how-to-build-ground-level-deck` | `article-Article13` | Frequently Asked Questions About Modular Deck Kits | 5 | 0 |
| Article14 | `/blogs/news/deck-vs-patio-guide` | `article-Article14` | FAQs | 4 | 0 |
| Article15 | `/blogs/news/does-a-deck-add-value-to-your-home` | `article-Article15` | FAQs | 3 | 0 |
| Article16 | `/blogs/news/how-long-does-it-take-to-build-a-deck` | `article-Article16` | FAQs | 4 | 0 |

Articles with no FAQ (section stays hidden): Article (clean-a-composite-deck), Article06, Article09, Article17.

## Steps per article
1. Create one `state_seo_faq` entry per Q&A from the seed group (handle `article-<handle>-q<n>`), question and answer verbatim (`answer_html` → rich text; links inside answers still point at wireframe boards and must be remapped to store URLs with `analysis/23-live-urls.md`).
2. Set the article's `custom.faqs` to those entries, in seed order.
3. Remove the FAQ block from the article body **in the same edit**: the H2 ("Frequently Asked Questions"/"FAQs"/…) and every H3 + answer after it, up to the next H2 or the end. Never keep both (duplicate text, and FAQPage would then describe content also present elsewhere). If an article keeps its FAQ in the body instead, leave `custom.faqs` empty for it — the section renders nothing.
4. The section heading is one setting for all articles; per-article FAQ headings (e.g. "Frequently Asked Questions About Deck Design") are lost unless the owner wants a per-article heading metafield (not planned).
5. Check on the dev store: one H1, the FAQ H2 renders once, `qa/jsonld-check.mjs` shows one FAQPage with N questions and one BlogPosting.

## Body checks for every imported article and page (all 17 articles, page.json and page.policy.json pages)
The templates print `article.content` / `page.content` as is, so these are content fixes in Admin, done in the same pass:
- **No `<h1>` inside the body.** The section already prints the title as the only H1; a body H1 makes a second one. Demote it to H2.
- **Heading order** inside the body starts at H2 and does not skip levels (known: Article14 H1→H3, Article17 H4 only, Article07 H5, policy bodies jump from the title straight to H3).
- **No inline `style="…"`** (pasted colours and fonts override the theme's RTE styles and the palette). Strip them.
- **Images**: raw `<img>` without `loading="lazy"` and without `alt` text. Re-insert them through the Admin editor (Shopify adds lazy loading) and give each one alt text; never hot-link wireframe `/_blob/` URLs.
- **Empty `<h2><br></h2>` / empty `<p>`**: delete them (the policy CSS hides them, but they stay in the page HTML and in Admin).

## Content gaps to resolve before import (never invent)
- Article07: “What is the cheapest alternative to wooden decking?” has no answer in the parse (the answer is probably a plain paragraph that the parser attached elsewhere). Fix by hand from the live body; until then omit this item, or import it with answer "[To be supplied]" and turn off FAQPage for that article.
- Body defects carried over (owner content fixes, not template): heading skips (Article14 H1→H3, Article17 H4 only, Article07 H5), "pre-cut" wording inside answers, Article08 "7 Reasons" H1 vs "5" SEO title.

## Conflict to confirm
BUILD_PLAN §2.6 says "Article FAQs stay in the body. No FAQPage on articles"; the build brief for step 7d asked for `article-faq` with FAQPage. The section is built and hidden when `custom.faqs` is empty, so nothing changes until this import is approved. FAQ rich results are limited to gov/health sites since 2023; the markup is still valid structured data.
