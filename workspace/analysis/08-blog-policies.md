# 08 · Blog, articles and policy pages: wireframe analysis

Scope: Blog, Blog2, Blog3, MBlog · Article, Article01, Article03–Article17, MArticle · Policy (shipping), PolicyRefund, PolicyWarranty, PolicyPrivacy, PolicyTerms, PolicyAccess, PolicyReserve, plus the phone versions MPolicy, MPolicyAccess, MPolicyPrivacy, MPolicyRefund, MPolicyReserve, MPolicyTerms, MPolicyWarranty. The `_2/_3…` scroll-crops were ignored.

Method: section tree and class CSS extracted from each `.dc.html` file. Layout was checked by rendering 10 boards in headless Chrome (1440 / 390 wide) and reading the computed geometry. **Note:** several boards add `!important` override rules in `<helmet>` that change the captured class values. The *effective* values below already include those overrides; where they differ from the raw class CSS, this is called out.

Canvas section notes: "10. Blog and articles" and "11. Policy pages". No blue interaction notes exist for these pages.

---

## 0. Summary for the build plan

| Page | Proposed template | Sections (in order) |
|---|---|---|
| Blog listing (`/blogs/news`, 3 pages) | `blog.json` | `main-blog` (blog grid + pagination) → `consultant-cta-banner` |
| Article (all 17) | `article.json` (one template) | `main-article` (hero image, H1, date, Share, body, "Back to blog") → `consultant-cta-banner` |
| Policies (7) + DataSharing | `page.policy.json` (one template), or Shopify policy pages styled via CSS (see §3.6) | `main-policy` (centred H1 + rich-text body) → `consultant-cta-banner` |

Header (`Header`/`HeaderM` import, sticky, 119px / 116px spacer) and Footer (`Footer`/`FooterM` import) are shared site-wide (see the header/footer report).

**What the wireframe does *not* show on these pages:** no breadcrumbs, no author, no read time, no tags or tag filters, no TOC, no related articles, no article FAQ, no comments, no newsletter block in main, no policy sidebar or TOC, and no contact box component. The user brief asks for "breadcrumbs on … blog and policy pages", which conflicts with 1:1. **Ask before adding them.**

---

## 1. Blog listing (Blog, Blog2, Blog3, MBlog)

### 1.1 Sections
`{Header}` → `data-sec="main"` (Dawn main-blog, collage layout) → `data-sec="consultant_cta_banner_qfpJDQ"` → `{Footer}`.
No filters, no tag list, no search, no intro text, no featured strip.

### 1.2 Fixed copy
- H1: `News` (this is the blog title, so render `blog.title`)
- Card: H2 title (linked) · date · excerpt. There is no "Read more" link, author, tag or read time.
- Pagination: numbers `1` `2` `3` plus an arrow icon (prev and/or next). There is no visible text label.
- CTA banner (shared): `Not sure what your space needs?` / `Whatever your space calls for, our team can help you plan it right.` / `Talk to an Expert` (href `#chat`, opens chat).

### 1.3 Card layout and order: Dawn "collage" grid (6 per page)
- Grid: 2 columns `646px 646px`, gap `8px`, inside a 1300px content box.
- Span rule (matches Dawn): item `3n+1` spans 2 columns (featured), and also an item `3n+2` when it is the last one. Page 1 and page 2 are full, half, half, full, half, half. Page 3 (5 posts) is full, half, half, full, full.
- **Featured (full-width) card:** image box 1300×**550px**, object-fit cover. Text centred. Text block padding `17px 0`. Title H2 is 40px / 52px / 600, #121212, margin-bottom 6px. The excerpt is inset `margin: 12px 240px 20px` (820px wide).
- **Half card:** image box 646×**307px**. Text left-aligned, same type scale. Excerpt margin `12px 0 20px`.
- Image box background `rgba(18,18,18,.1)` (placeholder grey). There is an inner overlay div with padding 10px (no content), and a shadow layer `rgba(18,18,18,0) 0 4px 5px` (invisible).
- Date: `<time>`, 10px / 12px, **weight 300**, letter-spacing 1.3px, **uppercase** (so it renders "MAY 14, 2026"), colour #121212, padding-top 4px.
- Excerpt: 18px / 32.4px, rgba(18,18,18,.75), letter-spacing .6px.
- Title truncation: `truncate: 50` (47 characters + "..."), e.g. `How to Decorate a New Deck: Outdoor Deck Decora...`. Desktop and phone both truncate.
- Excerpt truncation: `truncatewords: 30` + "..." (one manual excerpt, Article05, is shown whole).
- Hover (whole card): image `transform: scale(1.03)` with a 0.5s transform transition. Title gets `text-decoration: underline; text-underline-offset: .3rem`.

### 1.4 Layout values (desktop, 1440)
- Section → container `margin 0 20px; padding 36px 50px` (content 1300px).
- H1 `News`: 56px / 72.8px / **700**, #121212, margin 20px 0 20px.
- Pagination: `margin-top: 50px`. List is flex, centred, `flex-wrap: wrap`, no list style. Items are `flex: 1 0 44px`, margin-right 10px. Links are 44×44, 14px / 25.2px, #121212.
  - Current page: no href, opacity .7, cursor not-allowed, 18px. It has a 20×1px #121212 underline 35px from the top, centred.
  - Hover: an `i[data-ps]` underline becomes height .1rem.
  - Arrow: caret svg 20×6, rotated ±90°, margin-right -2px, fill #000.
  - **1:1 warning:** the captured `li` has `flex-grow:1` but no `max-width`. Dawn's `max-width: 4.4rem` was lost, so the wireframe **renders the page numbers spread across the full 1300px row** (x = 70, 397, 725, 1052) rather than clustered. Confirm which is intended.
- Page 2: prev arrow, 1, **2** (current), 3, next arrow. Page 3: prev arrow, 1, 2, **3** (current).

### 1.5 Phone (MBlog, 390)
- Container padding `27px 15px` (content 360).
- H1 `News`: 34px / 44.2px / 700, margin 40px 0 40px.
- Single column, grid gap **4px**. Every card is the same (no featured variant): image 360×**220px**, text left, text padding `13px 0`.
- Title: 28px / 36.4px / 600, margin-bottom 6px. Date is the same as desktop. Excerpt 18px / 32.4px, margin 12px 0 20px.
- Pagination: same, inside 360px (also spread).
- Copy is word-for-word identical to desktop (diffed).

### 1.6 Post order and listing data (as shown)

| Page | Board | Card title (as shown) | Date |
|---|---|---|---|
| 1 | Article01 | 7 Deck Privacy Ideas for Your Outdoor Space Deck | May 14, 2026 |
| 1 | Article | How to Clean Composite Decking the Right Way | April 30, 2026 |
| 1 | Article03 | How to Decorate a New Deck: Outdoor Deck Decora... | April 30, 2026 |
| 1 | Article04 | Best Deck Material Options for 2026: What to Kn... | April 14, 2026 |
| 1 | Article05 | 18 Deck Design Ideas That Transform Your Backyard | April 14, 2026 |
| 1 | Article06 | DIY Outdoor Platform Deck: A Complete Guide for... | April 14, 2026 |
| 2 | Article07 | The 6 Best Alternatives to Wooden Decking | April 14, 2026 |
| 2 | Article08 | Is A Modular Decking System Worth It? 7 Reasons... | April 14, 2026 |
| 2 | Article14 | Deck vs. Patio: Which Is Better for Your Home? ... | April 3, 2026 |
| 2 | Article15 | 6 Ways a Deck Adds Value to Your Home (And Why ... | April 3, 2026 |
| 2 | Article16 | How Long Does It Take to Build a Deck? (A-DIY v... | April 3, 2026 |
| 2 | Article09 | 5 Ways to Save Money When Building A Deck For Y... | April 3, 2026 |
| 3 | Article10 | Backyard Deck Ideas on a Budget: How to Build a... | April 3, 2026 |
| 3 | Article11 | How to Build a DIY Ground Level Deck Without He... | April 3, 2026 |
| 3 | Article12 | PVC Decking vs Composite Decking: Which Materia... | April 3, 2026 |
| 3 | Article13 | The Benefits of Modular Deck Kits | April 3, 2026 |
| 3 | Article17 | Transform Your Backyard: Why DIY Deck Kits Are ... | October 21, 2025 |

Image alt text equals `<article title> - A-DIY`. This should come from the Shopify article image alt, not be hard-coded.

---

## 2. Article template (17 articles + MArticle)

### 2.1 Shared structure (identical on all 17 boards)
`{Header}` → `data-sec="main"` (`<section><article>`):
1. **Hero image** (featured image; the only `<img>` on each article, with no inline body images).
2. **`<header>`**: H1 (article title) and `<span><time>` date.
3. **Share button** (Dawn share: icon plus the word `Share`).
4. **Body** (rich text = Shopify `article.content`).
5. **`Back to blog`** link (arrow icon plus text, centred, links to the blog).

→ `data-sec="consultant_cta_banner_qfpJDQ"` → `{Footer}`.

There is no author, read time, tags, TOC, related posts, product cards, FAQ accordion, comments or newsletter block.

**Template vs content:** items 1, 2, 3 and 5 plus the CTA come from the template. Everything between Share and "Back to blog" is article body HTML (Shopify article content), including tables, lists, emoji ticks and inline links.

### 2.2 Fixed template copy
`Share` · `Back to blog` · CTA banner copy (see §1.2). The date format is `Month D, YYYY` (e.g. `April 30, 2026`), rendered uppercase by CSS.

### 2.3 Layout values: desktop (effective, after the board's `!important` overrides)
The board overrides set `article { padding: 0 70px }`, `article > * { margin-left/right: 20px }`, tables 100% wide, and `.nw` set to normal wrapping. So the **content column is x = 90, width 1260px** for every block.
- Hero: box 1260px wide, background `rgba(18,18,18,.1)`, object-fit cover. The height comes from the image aspect ratio, captured as `padding-bottom` at a 1300px basis: 866.656px (3:2) on most posts, 725.578px (Article13, Article16), 867.094px (Article15), **1300px (Article17, square)**. Use the image's own ratio ("adapt"). The hero sits directly under the header (no top margin).
- Header: margin-top **50px**, margin-bottom 20px.
  - H1: 56px / 72.8px / **700**, #121212, margin-bottom 10px.
  - Date: 10px / 12px / 400, letter-spacing 1.3px, uppercase.
- Share row: margin-top **30px**, height 44px. The button is 14px Outfit, #121212, no border or background. The share icon is 13×12 with margin-right 10px. Hover: underline, offset .3rem. (There is no open or copied state in the wireframe; Dawn's details/copy-link behaviour is undefined here.)
- Body wrapper: margin **15px 0 30px**, letter-spacing **normal** (headings set their own .6px).
- "Back to blog": margin **50px 0 32px**, centred flex, 18px / 32.4px, #121212. Arrow svg is 20×20, rotated 180°, margin-right 10px. No hover style.

### 2.4 Body typography (rich-text, shared by articles and policies)

| Element | Desktop | Phone |
|---|---|---|
| p | 18px / 32.4px / 400, rgba(18,18,18,.75), margin 18px 0 (first p margin-top 0, last p margin-bottom 0) | same |
| h2 | 40px / 52px / 600, #121212, ls .6px, margin 33.2px 0 | 28px / 36.4px / 600, margin 23.24px 0 |
| h3 | 28px / 36.4px / 500, ls .6px, margin 28px 0 | 22px / 28.6px / 500, margin 22px 0 |
| h4 | 20px / 26px / **400**, ls .6px, margin 26.6px 0 | 18px / 23.4px / 400, margin 23.94px 0 |
| h5 (Article07 only) | 16px / 20.8px / **300**, ls .6px, margin 26.72px 0 | n/a |
| ul / ol | margin 18px 0, padding-left 20px, disc / decimal; li has no extra spacing | same (measured 18px margins) |
| a | underline, `text-underline-offset: 3px`, rgba(18,18,18,.85). Hover: colour #121212, `text-decoration-thickness: .2rem` | same |
| strong / b | 700 (Article16 also has `b` at **500**; Article17 has `strong` at **400**, which looks plain) | same |
| em | italic | same |
| table | width 100%, `table-layout: fixed`, `box-shadow: 0 0 0 1px rgba(18,18,18,.2)`, border-collapse, 14px / 25.2px | same, squeezed to 334px (3 cols ≈ 111px), no scroll wrapper |
| th | padding 14px, 1px solid rgba(18,18,18,.2), 700, centred, vertical-align middle | same |
| td | padding **14px 12px**, same border | padding **14px** |
| p inside cells | 18px / 32.4px, margin 18px 0 (Shopify editor wraps cells in `<p>`) | same |
| hr (policies) | 1px, rgba(18,18,18,.2), margin **70px** 0 | margin **50px** 0 |

Per-article components that need styled classes: **only tables** (with ✔️ / ❌ / ✅ emoji in cells) in Article, 01, 04 (5 tables), 05, 06 (3), 07, 12, 13, 14 (4), 16. The "Important" box in Article is just an unstyled `<div>` holding an h3 and a p, so **there is no callout styling**. There are no product cards, buttons, images, video, blockquotes or details/FAQ inside any body.

### 2.5 Phone (MArticle, 390)
Overrides: `article { padding: 0 13px }`.
- Hero 364×260.
- Header margin-top **44px**, padding 0 15px, so the text column is x = 28, width 334.
- H1: 34px / 44.2px / 700, margin-bottom 10px.
- Share row margin-top 30px, padding 0 15px. Body padding 0 15px, margin 15px 0 30px.
- "Back to blog" margin 50px 0 32px.
- Copy is identical to desktop (diffed word-for-word).

### 2.6 The 17 articles (H1, date as shown; there is no author on any board)

| Board | Canvas title (looks like the SEO/meta title) | H1 on page | Date |
|---|---|---|---|
| Article01 | 7 Deck Privacy Ideas for Your Backyard Deck | 7 Deck Privacy Ideas for Your Outdoor Space Deck | May 14, 2026 |
| Article | How to Clean Composite Decking? (From Experts) | How to Clean Composite Decking the Right Way | April 30, 2026 |
| Article03 | How to Decorate a New Deck? Deck Decorating Ideas | How to Decorate a New Deck: Outdoor Deck Decorating Ideas of 2026 | April 30, 2026 |
| Article04 | Best Deck Material Options for 2026: A Buying Guide | Best Deck Material Options for 2026: What to Know Before You Build | April 14, 2026 |
| Article05 | 18 Deck Design Ideas to Transform Your Backyard in 2026 | 18 Deck Design Ideas That Transform Your Backyard | April 14, 2026 |
| Article06 | DIY Outdoor Platform Decks: Everything You Need to Know | DIY Outdoor Platform Deck: A Complete Guide for Homeowners | April 14, 2026 |
| Article07 | The Best Alternatives to Wooden Decking in 2026 | The 6 Best Alternatives to Wooden Decking | April 14, 2026 |
| Article08 | **5** Reasons A Modular Decking System is Worth It | Is A Modular Decking System Worth It? **7** Reasons That Prove It Is | April 14, 2026 |
| Article09 | 5 Ways to Save Money When Building a Deck in 2026 | 5 Ways to Save Money When Building A Deck For Your Home | April 3, 2026 |
| Article10 | Backyard Deck Ideas on a Budget (2026) | Backyard Deck Ideas on a Budget: How to Build and Style a Beautiful Outdoor Space Without Overspending | April 3, 2026 |
| Article11 | How to Build a DIY Ground Level Deck Without Heavy Tools | How to Build a DIY Ground Level Deck Without Heavy Tools (Step-by-Step) | April 3, 2026 |
| Article12 | PVC vs. Composite Decking - Which is Better? A-DIY | PVC Decking vs Composite Decking: Which Material Is Right for Your DIY Deck? | April 3, 2026 |
| Article13 | The Benefits of A Modular Deck Kit Explained | The Benefits of Modular Deck Kits | April 3, 2026 |
| Article14 | Deck vs. Patio: Which Is Better for Your Home (2026 Guide) | Deck vs. Patio: Which Is Better for Your Home? A Cost & Value Guide | April 3, 2026 |
| Article15 | 6 Ways a Deck Adds Value to Your Home | 6 Ways a Deck Adds Value to Your Home (And Why It's Worth It) | April 3, 2026 |
| Article16 | How Long Does It Take to Build a Deck? A-DIY vs Contractor | How Long Does It Take to Build a Deck? (A-DIY vs Contractor) | April 3, 2026 |
| Article17 | Transform Your Backyard: Why DIY Deck Kits Are the Smart Choice for Ho(meowners) | Transform Your Backyard: Why DIY Deck Kits Are the Smart Choice for Homeowners | October 21, 2025 |

**Dates:** the listing and article dates are consistent with each other. Ten posts share "April 3, 2026" and four share "April 14, 2026", which looks like a bulk-import date rather than real publish dates. a-diy.com was **not reachable** from this session (proxy 403), so the dates could not be checked against the live store. Use the real Shopify `published_at` values and don't copy these dates.

**JSON-LD note:** BlogPosting needs an author, but the wireframe shows none. Use `article.author` in JSON-LD only, without displaying it (or ask).

---

## 3. Policy template (7 pages + DataSharing)

### 3.1 Sections
`{Header}` → `data-sec="main"` (one centred H1 plus a rich-text body) → `consultant_cta_banner_qfpJDQ` → `{Footer}`. No breadcrumbs, no TOC or sidebar, no "last updated" component (dates are typed in the body), no contact box component. **One shared template/section fits all.**

### 3.2 Layout values
- Desktop (effective): container `margin 0 20px; padding 28px 70px` (content x = 90, 1260px).
  - Shipping, Refund, Privacy, Terms and Access have this natively. Reserve, Warranty and DataSharing were captured with `padding: 28px 0` (a page-template variant) and **forced to 70px by board overrides**, so all render the same.
  - H1: 56px / 72.8px / **400** (not 700), #121212, centred, margin-bottom **40px**. Body at x = 90, width 1260. The rich text uses the §2.4 typography with letter-spacing normal.
- Phone: content x = 28, width 334. H1 34px / 44.2px / 400, centred, margin-bottom 30px. The rest of the typography follows the phone column in §2.4.
  - **Inconsistency between boards.** Shipping, Access, Privacy, Refund and Terms have main padding **28px** all round, and the CTA banner's inner wrapper also has **28px** padding (CTA card 334 wide). Reserve and Warranty have main padding 21px top/bottom (28px sides after override), and the CTA inner wrapper has **15px** sides (card 360 wide, the same as Blog and Article). Pick one; 15px matches every other page.

### 3.3 Page-by-page content and heading structure

| Board | H1 (exact) | Body structure / special parts |
|---|---|---|
| Policy | `Shipping Policy` | 6 × H3 sections, no H2. Bold inline text |
| PolicyRefund | `Refund Policy` (footer link says "Return Policy"; canvas title "Return policy") | Starts with H3 `A-DIY Return, Cancellation & Refund Policy`, then H4s (`Simple Policy Overview`, `30-Day Return Policy`, `How to Start a Return`), 12 H3s, then H2 `Product Dimensions`, H3 `Need Help?`. Uses `hr` and bullet lists (li > p inline) |
| PolicyWarranty | `Warranty` | 16 × H3, no H2. Body pasted from a PDF: **117 `<br>` hard line breaks mid-sentence** (e.g. "free from⏎manufacturing", "site⏎conditions") and inline `•` characters used as bullets instead of `<ul>`. Copy says composite boards are "manufactured by Deckorators®" |
| PolicyPrivacy | `Privacy Policy` | No headings at all: section titles are `<p><b>1. Information We Collect</b></p>` … `17. Contact Us`. First lines are `LACCOO OUTDOORS LLC` / `Effective Date: July 8, 2026` |
| PolicyTerms | `Terms of Service` | H2 `Terms of Sale and Website Terms of Use`, then numbered H2s 1–31. **2 empty `<h2><br></h2>`** (before 18 and before 20) and about 33 empty `<p><br></p>` spacers. `Effective Date: Jul 8, 2026` |
| PolicyAccess | `Accessibility Statement` | 4 paragraphs, no headings |
| PolicyReserve | `$250 Order Deposit Terms & Conditions` | `Effective Date: September 17, 2026`, sections `1.`–`29.` as H2 with H3 subsections, `ol`/`ul`, `hr` separators. Ends with: H2 `Contact A-DIY` (address/phone/email with `<br>`s), H2 `Customer Acknowledgment` (ul), `hr`, H3 `PRICE LOCK EXPIRATION` + bold `AUGUST 31, 2027`, H3 `YOUR $250 ORDER DEPOSIT WILL BE CREDITED TOWARD YOUR A-DIY DECK PURCHASE.` All of this is plain rich text, **no boxed component** |

**Special components:** none. Every policy is plain rich text. The only page in this family with a widget is **DataSharing** (email input form, covered in another report).

### 3.4 Fixed template copy
Only the H1 (page or policy title) and the CTA banner copy. Everything else is body content.

### 3.5 Phone
Copy is identical to desktop on all 7 (diffed; the only differences are `<br>` rendering).

### 3.6 Where bodies should come from
- Shipping, Refund, Privacy and Terms map to **Shopify policies** (`shop.policies` / `/policies/...`). The Reserve body itself cites `a-diy.com/policies/terms-of-service`, which confirms the live site uses them.
  - Caveat: Shopify renders `/policies/*` itself. A theme cannot attach a JSON template or sections to those URLs; it can only style `.shopify-policy__title` / `__body` from CSS, and add the CTA banner through the layout or footer section group, conditioned on `request.page_type == 'policy'`.
- Warranty, $250 Deposit, Accessibility (and DataSharing) are **not** Shopify policy types, so they must be **pages** using a `page.policy.json` template with a shared `main-policy` section (`page.content`).
- Recommendation to confirm with the user: either (a) four built-in policies styled to match, plus pages for the rest, or (b) all seven as pages on one template (needs redirects from `/policies/*` and changes the footer links). (b) is the only way to keep everything as editable OS 2.0 sections.

---

## 4. Shared sections (by `data-sec`)

| data-sec / import | Used on | Notes |
|---|---|---|
| `consultant_cta_banner_qfpJDQ` | **121 boards** (every page, including all blog, article and policy boards) | Identical copy everywhere. Desktop: outer padding 36px 0, background `rgb(26,29,26)`; inner padding 0 50px (+20 margins); card `padding 40px 50px`, border 1px `rgb(46,51,46)`, radius 12px, background `rgb(35,39,35)`, flex space-between, gap 20. H2 40px / 52px / 600, white, ls -.4px, margin-bottom 8px. Subtext 18px / 27px `rgb(150,128,104)`. Button padding 14px 28px, radius 8px, background `rgb(27,77,62)`, white, 14px / 25.2px / 500. Button hover: background #000, glow box-shadow `rgb(43,79,66) 0 0 10px, #000 0 0 2px, rgba(43,79,66,.6) 0 0 30px`, translateY(-2px), transitions .3s. Phone: outer 27px; card `35px 25px`, column, centred; H2 28px / 36.4px, ls -.28px |
| `main` | page-specific | Blog = main-blog; Article = main-article; Policy = page/policy |
| `Header` / `HeaderM`, `Footer` / `FooterM` | all | dc-imports, documented elsewhere |

(The `data-sec="states"` hit in every board is a string inside the shared JS, not a section.)

---

## 5. Content-rule checks (exact quotes; leave the copy as is and ask the user)

### 5.1 "pre-cut" (banned word): 20 occurrences
- Blog3 / MBlog listing excerpt for Article17: "…With pre-cut materials and clear instructions, you can build a custom deck in a..."
- Article04: "everything arrives pre-cut and spec'd for the material you choose."
- Article05: "A-DIY's pre-engineered modular deck kits arrive pre-cut and ready to assemble with just a power drill."
- Article06: table cell "Moderate (or very low with a pre-cut kit)." and "The pre-cut precision really is complete…"
- Article07: "everything arrives pre-cut and ready to assemble." and "by providing pre-cut, pre-engineered components…"
- Article09: "Everything's pre-cut." and "Pre-cut deck kits eliminate that completely."
- Article10: "built by a homeowner with a kit or pre-cut materials", "arrives with every component pre-cut, pre-measured", "But pre-cut, precision-fit deck kits…"
- Article11: "a pre-cut kit removes most cutting and measuring", "A-DIY kits arrive pre-cut", **H4 "If you choose pre-cut ready to assemble deck kits"**, "A-DIY ready to assemble deck kits come pre-cut", "A-DIY kits are described as arriving pre-cut…", "a pre-cut kit can remove a lot of measuring and cutting stress."
- Article13: "…foundation blocks, are pre-cut, pre-drilled…"
- Article14: "No cutting or measuring is requires as everything is pre-cut and precision-engineered at the factory."
- Article17: "With pre-cut materials and step-by-step instructions…"

### 5.2 Footings not called "Tuff Blocks" (when describing A-DIY kits)
- Article11: "A-DIY kits include deck blocks **(TuffBlocks)**…" (one word; the rule says "Tuff Blocks")
- Article06: "Pre-cast deck blocks are included in every kit."; table row "Footings / Deck Blocks"
- Article08: "…engineered substructure, deck blocks or footings, and all necessary hardware."
- Article11: "…the needed screws and hardware, deck blocks, and an assembly guide"
- Article13: "…hardware, and foundation blocks, are pre-cut…" and "engineered framing, foundation blocks, and surface boards"
- Article16: "45–90 min: Set and level the deck blocks"; "A-DIY includes engineered lumber parts, screws/brackets, deck blocks, and a drill bit."
- Generic mentions of "footings" in a non-A-DIY sense (Article04, 05, 10, 14, 16, Warranty) are probably fine.

### 5.3 Composite colour
None of these boards names an A-DIY colour. Generic: Article03 "composite decking in gray or weathered tones"; Article05 "a consistent composite board color"; Article15 "Choose stain or composite colors…". Elsewhere in the wireframe, the shared JS and the MaterialComp boards spell it **"Amazon Gray"**, while the rule says "Amazon Grey". Flag for the product report.

### 5.4 Facts and prices that may conflict with the live store (do not change; verify)
- Article08: "A-DIY's professional-grade kits start at $5,500 with everything included and free shipping." and the list "Complete Kit: $5,500". The wireframe product price tables start at $3,699 (wood 6×12) and $5,700 (composite 12×12), and free shipping is not shown for small sizes.
- Article09: "an A-DIY composite deck kit at around $4,200 up front", which is below the $5,700 composite minimum.
- Article15: "$5,000-$10,000 (with A-DIY kit)", "$5,000-$8,000 with an A-DIY kit".
- Article13 customer quote: "I saved over $5,000 in contractor fees, and I built the entire deck in just a few hours." This is presented as a real review and needs a source.
- 25-year composite warranty is claimed in Article, 04, 05 and 06. The Warranty page says composite boards are "manufactured by Deckorators®" and fall under the Deckorators warranty. Confirm the wording.
- Article08 H1 says "7 Reasons" but the canvas/meta title says "5 Reasons".

### 5.5 Typos and copy defects (leave as is; list for the user)
- Article14: "No cutting or measuring **is requires**…"
- PolicyTerms: "content for use in **a A-DIY** product"; "(“A-DIY,” “A-DIY,” “we,”…" (duplicated); entity "A-DIY, LLC" vs "Laccoo Outdoors LLC" in Privacy and Reserve; "**Jul** 8, 2026" vs Privacy "July 8, 2026"; two empty H2s.
- PolicyTerms: "Because many A-DIY products involve **natural or preserved florals**…" and "boutiques". Privacy: "gift recipients", "receive a gift", "visit one of our boutiques or events". These look like copy left over from another business's template.
- PolicyPrivacy: "Laccoo Outdoors LLC." (stray period) and "LACCOO OUTDOORS LLC" header line.
- PolicyReserve: **unfilled placeholders** "Orders may be placed under this program between **[DATE]** and **[April 30, 2027]**."
- PolicyWarranty: PDF-pasted hard line breaks mid-sentence (117 `<br>`) and `•` text bullets. "Deckorators’ official warranty⏎Documentation" (capital D) and "no longer eligible for warranty⏎Replacement" (capital R).
- Footer label "Terms of Services" (footer report). OldProduct board: link text "View Warranty Details →" points to the Shipping policy.
- Article17: body uses only H4 headings; `strong` is set to weight 400 (bold text looks normal).

### 5.6 Heading order / H1 count
- **Every page has exactly one H1** (Blog "News", article title, policy title). The extra `<h1>Your cart is empty</h1>` found in each file is inside the shared JS (empty-cart state on the cart page only), and header/footer imports contain no H1.
- Skipped levels to flag: Article14 (H1 → **H3** first), Article17 (H1 → **H4** × 5, no H2/H3 in body), Article07 (H3 → **H5**), Shipping and Warranty (H1 → H3, no H2), Refund (H1 → H3 → H4, H2 late), Privacy and Access (no subheadings), Terms (2 empty H2s). On every page the CTA banner adds an H2 and the footer adds H3/H4s.

### 5.7 Fonts and palette
- Font: Outfit only (Google Fonts 300–800). wf.css lists the fallback `Outfit,'Century Gothic',system-ui,sans-serif` and the captured pages use `Outfit,sans-serif`. Use Outfit with a system fallback only.
- **Off-palette colours** (all in the shared CTA banner, which sits on every page): `#1A1D1A` (section background), `#232723` (card), `#2E332E` (border), **`#968068` (brown/tan subtext)**, **`#1B4D3E` (button, close to but not #194636)**, hover glow `#2B4F42`, hover background `#000`. These conflict with the rule "Main green #194636 … No new colours". **Ask before building.**
- Other colours on these pages are neutral greys: page background `#F7F9FA` (wf.css `.pg` says `#F8FAFC`), text #121212, body rgba(18,18,18,.75), links rgba(18,18,18,.85), borders and hr rgba(18,18,18,.2), image placeholder rgba(18,18,18,.1), `hr` colour #808080. Neither #194636 nor #EFF9F5 appears anywhere on blog, article or policy boards.

---

## 6. Open questions for the user
1. Breadcrumbs on blog, article and policy pages: the brief requires them, but the wireframe shows none. Add them or keep 1:1?
2. CTA banner colours (#1B4D3E, #968068, dark greys) vs the palette rule.
3. Pagination: spread across the row (as rendered) or clustered (Dawn default)?
4. Policies: built-in Shopify policies (styled via CSS, CTA via section group) or move all seven to pages on one JSON template?
5. Phone policy padding: 28px variant (5 boards) or 15px variant (Reserve, Warranty, and every other page)?
6. Copy issues in §5 (pre-cut, deck blocks / TuffBlocks, prices, florals/boutiques, [DATE] placeholder, typos): leave as is or supply corrected copy?
7. Article dates: use real Shopify `published_at` (the live site could not be checked from here).
