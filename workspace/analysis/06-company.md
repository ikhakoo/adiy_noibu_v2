# 06 — Company and support pages: wireframe analysis

Scope: WhyADIY, Reviews, Consultation, ThankYou, Contact (+ CoEmpty / CoSent states), FAQ, About, Financing, Partners, DataSharing, their phone artboards (M*), plus SpecForms and SpecMedia. Read-only analysis; no theme code.

Method: section structure from `data-sec` wrappers, copy from the HTML text nodes, layout values from each artboard's computed inline CSS (`.q .cNN{…}` rules), interactions from each artboard's `data-dc-script`. Desktop = 1440px artboard, phone = 390px artboard. All copy below is verbatim, with typos and punctuation kept as they are. Section order is identical on desktop and phone for every page in this group. Copy is identical on desktop and phone except where noted.

Colour notation: the wireframe's computed CSS is in `rgb()`. Hex values are given for readability. "Ink" = `#121212`.

---

## 0. Summary of what needs the owner's decision before build

These are conflicts with the brand and content rules. The brief says to stop and ask before building those parts.

1. **"pre-cut" appears in owner-written copy**: Partners hero paragraph: “…Or join Trade and buy **pre-cut**, crated deck kits at pro prices for your clients’ jobs.” It also appears in customer reviews, which are real quotes: Holland A Mertell “…the box beams were **pre-cut** and partially assembled…”, Cindy A. Siller “**Precut** and color coded pieces…” and Danny “**Precut** lumber is amazing…”.
2. **Composite colour other than Amazon Grey**: FAQ › General › “What sizes and colours can I order?”: “Composite kits add a colour choice; wood kits ship in a single natural finish.” This implies more than one composite colour. A review title, “16 x 28 grey composite deck”, is a customer quote and is acceptable.
3. **Footings other than "Tuff Blocks"**:
   - WhyADIY › multirow › “Customizable Options”: “Choose to raise your deck with **deck blocks, sono tubes, or helical piles**.”
   - FAQ › Assembly: “Our **adjustable pedestal feet** accommodate slopes up to 15°.”
   - FAQ › General correctly says “Tuff Block foundation blocks”.
   - Reviews mention “footing pads” and “footings” (customer quotes).
4. **Off-palette colours throughout.** The palette is limited to #194636, white, greys and #EFF9F5. The wireframe uses many other colours (full list in §13): greens #1B4D3E, #1E4D3B, #1D4333, #3A6958, #426B58, #2D5A43, #0F2D22, #123426, #132E23, #143528 and #2B4F42 (hover glow); browns and tans #968068, #9C7C5D, #6B5A2E, #755845, #7A5512, #D2B48C, #2B1C11 and #3E261A; cream #FBF3E2; Klaviyo yellow #FFD773; link blues #0000EE and #0066CC; Trustpilot bar colours; and lender brand chips on Financing. **Decide**: map each of these to the palette tokens, or approve them as additional tokens.
5. **Non-Outfit fonts**: the Klaviyo consultation form (Consultation › `custom_contact_section_BLBbkP`) renders in `Poppins-Klaviyo-Hosted, Arial, "Helvetica Neue", Helvetica, sans-serif`, and the disclaimer uses `Arial`. These fonts come from the Klaviyo form's own styling, so the fix belongs in the Klaviyo form editor, not the theme.
6. **Partners page type sizes are probably a wireframe scaling bug**. The page uses H1 35px, H2 24px, H3 11–12.5px, an 8px eyebrow and 9–11.5px body text on desktop. On phone it uses H1 21px, H2 16px and an 8.5px table label. Copying these 1:1 would fail accessibility (WCAG) and Lighthouse checks. Confirm the intended sizes. Every other page uses H1 56px and H2 40px.
7. **A stray editing instruction is printed under the WhyADIY footer**: “Remove the duplicate **Every Deck Has a Story** section so it renders only once above **A-DIY, in real life**, keeping the single heading, subtitle, arrow controls, and four vertical video cards intact.” It is not copy, so do not build it. The video carousel in the wireframe has 16 cards, not 4. Confirm whether the owner wants 4.
8. **Review data that may be invented or inconsistent** (details in §12): the rating summary “4.8 / Based on 1,865 reviews / 5 stars 91% / 4 stars 9%” has a weighted mean of 4.91, not 4.8. Partners says “4.8/5 from 1,830 reviews”. Review “MS” says “I gave 4 stars” but shows ★★★★★. The Partners hero quote is an edited version of Paula Y.’s review.

---

## 1. Shared building blocks (reuse map)

Section reuse is based on `data-sec` names found in other base artboards. Same name usually means the same section with different settings.

| Wireframe `data-sec` | Purpose | Pages in this group | Also used on (other groups) | Proposed theme section |
|---|---|---|---|---|
| `consultant_cta_banner_qfpJDQ` | Dark CTA band “Not sure what your space needs?” + “Talk to an Expert” (opens chat) | all 10 pages | virtually every page: Home, products, shop, size/material, state/city, guides, blog, articles, policies, cart, 404, search | `cta-banner` (one section, on every template; consider a static section in `footer-group` with a per-template toggle) |
| `image_banner_HeJkDJ` | Full-bleed image hero with H1 (variants: eyebrow + text; stars line; CTA button) | WhyADIY, Consultation, ThankYou, About | — | `image-hero` with blocks: `eyebrow`, `rating` (stars image + text), `heading`, `text`, `button` |
| `rich_text_C9Eb3B` | Centered page title H1 + subtitle on grey | Contact, FAQ | — | `rich-text` (heading level setting h1/h2) |
| `rich_text_bJ8wL8` | Centered H2 + text + CTA “SCHEDULE MY FREE CONSULTATION” | Contact, FAQ, Consultation | — | same `rich-text` section |
| `rich_text_QTiMjr`, `rich_text_J6iGry` | Single centered button band | WhyADIY (×2) | — | same `rich-text` section (button block only) |
| `contact_cards_pEMcBK` | 3 cards: Email / Phone / Chat | Contact, FAQ | — | `contact-cards` with `card` blocks |
| `contact_form_simple_6gbHac` | Shopify contact form | Contact | — | `contact-form` |
| `tabbed_faq_accordion_wXDX99` | 7-tab FAQ (About, General, Assembly, Permit, Finance, Shipping, Warranty) | FAQ (no heading), Consultation (H2 “Frequently Asked Questions”) | Home (Main), all product pages (Wood, Composite, Split, Reserve, ReserveComp, SplitComp) | `faq-tabs`, driven by an FAQ metaobject list; heading optional |
| `comparison_cards_i9fVnQ` | Wood vs Composite product cards “A real deck, engineered to come together.” | FAQ, ThankYou | Home | `kit-comparison-cards` (product pickers + feature blocks) |
| `material_selection_BdHRbe` | “Select Your Material” two kit cards | About (full variant), WhyADIY (compact variant) | — | `material-selection` with toggles for eyebrow, sub-title, description and bullet list |
| `video_carousel_Fe9ewP` | “Every Deck Has a Story” vertical video carousel (16 videos) | WhyADIY, Consultation | Home, all product pages | `video-carousel` |
| `real_life_gallery_cBDXVt` | “A-DIY, in real life” mosaic gallery + LOAD MORE + lightbox | WhyADIY, Consultation | Home | `photo-gallery` |
| `verified_reviews_wall_new_A44Cdr` | Rating summary + masonry review wall | Reviews (H1, all cards, no button), WhyADIY and Consultation (H2 + “More Reviews” button) | Home, all product pages | `reviews-wall`, driven by a review metaobject list; heading level setting; card limit; button toggle |
| `image_with_text_WPrWpk` | Video + “A Deck So Easy, / Anyone Can Build It” | Consultation | Home | `image-with-text` (video variant) |
| `image_with_text_2_LU9JJA` | “OUR MISSION” text + icons + image | About | — | `image-with-text` (icon-list variant) or `mission` |
| `old_comparison_table_XkFyyw` / `_mLp7K4` | A-DIY vs Traditional DIY vs Contractor table | WhyADIY / Consultation | — | `comparison-table` (row blocks; header logo image_picker) |
| `multicolumn_y7P8hn`, `multicolumn_cReQwD` | 4-column icon features | Consultation (×2) | — | `multicolumn` |
| `multirow_KDHCBy` | Alternating image + text rows | WhyADIY | — | `multirow` |
| `text_comparison_KknYdp` | Two pain-point panels (Contractors vs DIY) | WhyADIY | — | `text-comparison` |
| `steps_process_section_Ygi4pa` | “The 5-Step Path…” image + numbered steps | WhyADIY | — | `steps-image` |
| `custom_contact_section_BLBbkP` | Contact methods + Klaviyo project form | Consultation | — | `consultation-form` (Klaviyo embed) |
| `hero` | Two-column hero, H1 + 2 pill buttons + image card with price | Financing | RV, Directory, State, City, SizePage, DeckVsPatio (same name; RV hero has the same tag structure) | `split-hero` (compare with RV analysis) |
| `ways` | 6 payment-option cards | Financing | TypeX/Floating “Three ways to build a deck”, a **different** design | `payment-options` (new) |
| `compare` | Financing comparison table | Financing | DeckVsPatio `compare` is a **different** design | `data-table` (could be shared with Partners tier table) |
| `steps` | 5 numbered step cards | Financing | RV `steps` is a **different** design | `numbered-steps` |
| `faq` | Two-column FAQ: H2 + text + button left, `<details>` list right | Financing | RV (same structure: h2 + button + details/summary/h3); State/City/Size `faq` variants | `faq-accordion` (shared with RV/State/City; FAQPage JSON-LD) |
| `partners` | Whole Partners page in one wrapper (8 sub-sections) | Partners | — | split into 6–8 sections (see §10) |
| `main` | Privacy opt-out text + email form | DataSharing | policy pages and articles use `main` (generic) | Shopify page template + `main-page` (Shopify injects the form) |

Header and footer: desktop imports `Header` and `Footer`; phone imports `HeaderM` and `FooterM`. Every hero (`image_banner_HeJkDJ`) uses `margin-top:-150px` under a 119px header spacer, so the hero image runs up behind the header by 31px. This needs a visual check against the header analysis (transparent or overlay header?).

Global interactions defined in the shared prototype script (the same on every page):

- Any `a[href="#chat"]` or button whose text matches “chat / deck specialist / talk to a specialist / message us / learn more” opens the chat app (`adiy-chat` event). SpecMedia says the chat window belongs to the chat app and is not drawn.
- Hover on the primary dark buttons: background `#000`, with box-shadow `#2B4F42 0 0 10px, #000 0 0 2px, rgba(43,79,66,.6) …` (a green glow).
- Hover on Financing pill buttons: background `#123426`.

---

## 2. Why A-DIY — `page.why-a-diy`

Desktop artboard 1440×5333. Phone 390×7127.

H1 count: 1 (“Transform Your Backyard Without The Hassle”).

| # | `data-sec` | Purpose |
|---|---|---|
| 1 | `image_banner_HeJkDJ` | Hero with rating line + H1 |
| 2 | `text_comparison_KknYdp` | Two pain-point panels |
| 3 | `multirow_KDHCBy` | “Why Choose A-DIY?” 3 alternating rows |
| 4 | `rich_text_QTiMjr` | Button band |
| 5 | `steps_process_section_Ygi4pa` | 5-step path |
| 6 | `rich_text_J6iGry` | Button band |
| 7 | `old_comparison_table_XkFyyw` | Old way vs A-DIY table |
| 8 | `video_carousel_Fe9ewP` | Every Deck Has a Story |
| 9 | `real_life_gallery_cBDXVt` | Gallery |
| 10 | `verified_reviews_wall_new_A44Cdr` | Reviews wall (H2) |
| 11 | `material_selection_BdHRbe` | Select Your Material (compact) |
| 12 | `consultant_cta_banner_qfpJDQ` | CTA band |

### 2.1 Hero (`image_banner_HeJkDJ`)

**Copy:**

- Stars image, alt “Stars Rating”, 141.5×25 `object-fit:contain`.
- Rating line: `4.8/5 Stars 1,865 Reviews`. The number `1,865` is in its own span.
- `<h1>`: Transform Your Backyard Without The Hassle

**Image:** alt “Corner detail of an A-DIY pressure-treated wood deck kit frame”. The phone uses a different image, alt “Corner detail of a pressure-treated wood deck kit frame and boards”. Two image settings are needed (desktop and mobile).

**Layout:**

- Desktop: section bg `#F6F4F2`. Image box 1440×519.75, `object-fit:cover`, overlay `rgba(18,18,18,.1)`. Content inset 20px with 50px padding, aligned bottom-left.
- Rating text: 16px/28.8 weight 500, letter-spacing .5px, uppercase, `#333`.
- H1: 56px/72.8 weight 700, `#121212`, margin-bottom 10px.
- Phone: H1 28px/36.4. The image is shown as **3 stacked tiles of the same picture**, each 390×550 inside a 550px-high strip. Confirm with the owner whether this is meant to be a single image.

### 2.2 `text_comparison_KknYdp`

Two cards side by side. Each card: 640px wide, `#F4F3F0` background, radius 16, padding 25px 20px. Section bg `#FFFFFF`, padding 60/60.

**Left card:**

- `<h2>` Struggling with Contractors?
- `<h3>` Endless Quotes: “Spending weeks getting multiple quotes from contractors who may charge more than expected?”
- `<h3>` High Costs: “Facing quotes that are often sky-high and not within your budget?”
- `<h3>` Uncertain Timelines: “Frustrated with delays and the uncertainty of whether your deck will be completed on time?”

**Right card:**

- `<h2>` Considering DIY?
- `<h3>` Complexity: “Endless hours watching how-to videos, renting or buying tools, and making multiple store trips.”
- `<h3>` Time-Consuming: “Planning a deck requires time off work and away from family”. **No final period** (typo flag).
- `<h3>` Hidden Costs: “What seems like a cost-effective option can quickly become stress and more expensive with mistakes and added expenses.”

**Type:**

- H2: 40/52 weight 600.
- H3: 16/20.8 weight 600, `#333`, margin-bottom 2.5px.
- Body: 14/21, `#666`, items spaced 15px apart.
- Phone: H2 28/36.4, H3 15/19.5. The cards stack.

### 2.3 `multirow_KDHCBy`

- `<h2>` Why Choose A-DIY? (centered)
- Three rows. Each row has an image card (640×695, radius 20, image `object-fit:cover`) and a text card (640 wide, white, radius 20, padding 25, gap 10). Row 1 uses `flex-direction:row-reverse` (image on the right). Rows alternate.
- Each text card starts with a 25×25 icon image (empty alt).

**Row 1:**

- Image: “Friends lounging on white sun loungers on a wood deck”.
- `<h2>` Affordable and Simple
- Text: “Our deck kits make it easy to upgrade your space without the high costs or complicated assembly. No cutting, no measuring, just quick and effortless setup.”
- `<h3>` Significant Savings: “Our decks cost 30 to 50% less than what local contractors would charge.”
- `<h3>` Easy Assembly: “Our kits come together like Lego blocks. Assemble your deck in a few hours.”

**Row 2:**

- Image: “Wood deck with black gazebo and potted plants on a backyard lawn”.
- `<h2>` Quality You Can Trust
- Text: “Every component is designed for strength and longevity. With expert engineering and rigorous quality control, you get a deck that’s sturdy, reliable, and built to last, giving you peace of mind for years to come.”
- `<h3>` High Standards: “Built to the highest standards, ensuring durability and aesthetic appeal.”
- `<h3>` Customizable Options: “Choose to raise your deck with deck blocks, sono tubes, or helical piles. Add railings and steps easily to fit your vision.” **FLAG: footings.**

**Row 3:**

- Image: “Pressure-treated wood deck overlooking a city view at sunset among palm trees”.
- `<h2>` Stress-Free Experience
- Text: “Skip the hassle of complicated builds and costly contractors. No cutting, no measuring, and no guesswork. With easy assembly, clear 3D instructions, and everything included in the kit, you can enjoy a smooth, frustration-free process from start to finish.”
- `<h3>` Expert Help Available: “Need assistance? Our experts are always ready to help at every step. Whether you have questions about choosing the right deck, assembling your kit, or anything in between, we’re here to make the process smooth and stress-free.”
- `<h3>` Hassle-Free Process: “Forget about multiple quotes, lengthy DIY preparations, and hidden costs. With A-DIY, you get a beautiful, quality deck at a great price, with optional professional help if needed.”

**Type and layout:**

- Section bg `#F6F4F2`, padding 36/36, row gap 25.
- Row H2: 40/52 weight 600.
- Body: 18/25.2.
- H3: 22/28.6 weight 600, black.
- Sub-text: 16/22.4, opacity .8.
- Phone: H2 28/36.4. Rows stack.
- **Heading order note:** row titles are H2 under the section H2. This is valid, but consider making the row titles H3 and the items H4. Do this only if the owner agrees, because the brief requires a 1:1 match.

### 2.4 `rich_text_QTiMjr` / 2.6 `rich_text_J6iGry`

Single button bands. Bg `#F6F4F2`, padding 20/20 (phone 15/15).

- Button: `Chat With Design Consultant`, links to `#chat` (opens chat).
- Button: `Build Your Deck`, links to the Wood product page.
- Button style: bg `#1E4D3B` (off-palette), white text, radius 8, padding 0 30px, line-height 21.6, letter-spacing 1px.

### 2.5 `steps_process_section_Ygi4pa`

- `<h2>` The 5-Step Path to Your New Favorite Place: 40/48 weight 600, `#222`, centered, margin-bottom 40.
- Left image: 610×610, radius 16, alt “Backyard deck by a lake shore with patio furniture”.
- Right column: 5 steps, `justify-content:space-between`. Each step has:
  - a large number, 58px/46.4 weight 700, `#E2E2E2`, letter-spacing −2px;
  - an H3, 18/23.4 weight 600;
  - a text line, 13/19.5, `#555`.

**Steps:**

1. 01 · `<h3>` Start with what you want. · “Choose your size, material, and the details that fit your space.”
2. 02 · `<h3>` We take it from there. · “Every component is engineered, prepared, and organized into one complete deck system.”
3. 03 · `<h3>` Ready when it arrives. · “Your complete kit is delivered to your home, with everything in its place and ready for the build.”
4. 04 · `<h3>` Bring it together. · “Follow the interactive 3D instructions, and assemble it piece by piece with a standard drill.”
5. 05 · `<h3>` Make it yours. · “Add a grill. A hot tub. A dining table. A place to unwind. Whatever you imagined for your backyard, this is where it begins.”

Section bg `#F6F4F2`, padding 60/60. Phone: H2 28/33.6, H3 16/20.8. Static: no click interaction.

### 2.7 `old_comparison_table_XkFyyw`

- `<h2>` There’s the old way. And there’s A-DIY. (40/52, margin-top 50, margin-bottom 30)
- Column headers: `FEATURE` | [A-DIY logo image, 100×25, header bg `#426B58`] | `Traditional DIY` | `Contractor`

| Row | A-DIY | Traditional DIY | Contractor |
|---|---|---|---|
| Price | 30-50% less | Costs vary, often higher than expected | Paying premium for time and labor |
| Time to Build | Few Hours | Endless weekends, losing precious time | Weeks of waiting and delays |
| Family Time | More time to create memories | Missed moments with loved ones | Time spent coordinating and stressing |
| Ease & Convenience | Like LEGO for adults | Frustrating and overwhelming | Stressful scheduling and oversight |
| Fulfillment | Instant gratification | Frustrating trial and error | Watching someone else do it |
| Customization | Tailored to your dreams | Depends on skill and time | Limited by budget and contractor |
| Stress Level | Low — focus on what matters | High — unexpected complications | High — unforeseen challenges |
| Memories | Building together, bonding | Struggling, less time to enjoy | Waiting, watching, worrying |

**Table styling:**

- Table: white, radius 20, 1300 wide.
- Header cells: `#121212` (A-DIY column `#426B58`), white text, 13/23.4 weight 700, uppercase, letter-spacing .65, padding 18px 20px.
- Body cells: 15/27, padding 18/20, bottom border 1px `#EEF0F2`. The first column is bold `#121212`. The A-DIY column has bg `#EDF3F0`. The other columns use `#333`.
- Phone: the table stays 1021px wide inside a 360px scroll container (`cursor:grab`), so it scrolls sideways by drag. Body font 11/19.8. H2 28/36.4.

### 2.8 Video carousel, 2.9 Gallery, 2.10 Reviews wall

These sections are shared with Home and the product pages; their full specs belong in the Home/Product reports. Key facts for this page:

**Video carousel:**

- `<h2>` Every Deck Has a Story (40/46 weight 600, `#1C1B18`)
- Text: “From the first piece coming together to your new favorite place, see the A-DIY experience through the people who’ve built it.” (`#666`)
- 16 videos, each card 310×540 with a poster image, a play/pause button and a mute button (white round buttons).
- Prev/next arrows: round, 1px border `rgba(0,0,0,.15)`. Hover: bg `#1B4D3E`, border `#3E261A` (off-palette).
- Section padding 56/56 (phone 42/60). Phone H2 28/32.2.
- MWhyADIY lacks the poster `<img>` on the first card (probably a wireframe slip).

**Gallery:**

- `<h2>` A-DIY, in real life (40/48)
- `TAG US @decks` (uppercase, `#666`). **FLAG: the handle “@decks” looks like a placeholder; confirm the real Instagram handle.**
- 14 photos in two mosaic groups of 7 (featured tile 512×512 + small tiles 250×250; the featured tile alternates left/right).
- `LOAD MORE` button: bg `#EFF9F5`, 1px `#194636` border, radius 8, padding 12/32. Each click adds the next 7 photos (14 more exist, so 2 clicks), then the button hides.
- Click a photo to open a lightbox with ‹ › arrows and a × close button.
- SpecMedia also mentions “Show less”, but no Show less button is drawn. Confirm.
- Section bg `#F4F4F4`.

**Reviews wall:**

- `<h2>` The Deck Gets The Compliments. The Experience Earns The Reviews.
- Summary: “4.8”, “Based on 1,865 reviews”, then bars: 5 stars 91% / 4 stars 9% / 3 stars 0% / 2 stars 0% / 1 stars 0%. **Typo: “1 stars”.**
- 99 cards on this page: 71 text, 7 image, 21 video (see §3 and Appendix A).
- Button `More Reviews` links to the Reviews page. Bg `#1E4D3B`, shadow `0 4px 12px rgba(0,0,0,.15)`, padding 12/36, radius 6. Hover `#143528`.

### 2.11 `material_selection_BdHRbe` (compact variant)

- `<h2>` Select Your Material
- Sub-text: “Two distinct paths to outdoor luxury, engineered for the same seamless build experience.”

**Card 1:**

- Image: “Low-angle close-up of natural wood deck boards on a modern patio”.
- Badge `CLASSIC`: bg `#D2B48C` tan, off-palette.
- `<h3>` Pressure Treated (Kiln Dried) Wood Deck Kit
- “From $3,699”
- Button `Configure Wood Kit` (white, 1px `#194636`).

**Card 2:**

- Image: “Dark composite deck with glass railing overlooking a landscaped garden”.
- Badge `MODERN`: bg `#3A6958`, off-palette.
- `<h3>` A-DIY Composite Deck Kit
- “From $5,700”
- Button `Configure Composite Kit` (bg `#194636`).

This variant has no overlay title, description or bullet list (compare About §8.3). Prices must come from the products (lowest variant price), not text settings. Phone: H2 28/36.4, H3 20/28.

### 2.12 CTA band (`consultant_cta_banner_qfpJDQ`)

**Copy (same on every page):**

- `<h2>` Not sure what your space needs?
- Text: “Whatever your space calls for, our team can help you plan it right.”
- Button `Talk to an Expert`, links to `#chat` (opens chat).

**Layout:**

- Desktop: outer bg `#F6F4F2`. Band bg `#1A1D1A`, padding 36/36. Inner card bg `#232723`, 1px `#2E332E` border, radius 12, padding 40px 50px, flex with space-between.
- H2: 40/52 weight 600, letter-spacing −.4, white.
- Text: `#968068` (off-palette brown), line-height 27.
- Button: bg `#1B4D3E`, white, 14px weight 500/25.2, padding 14px 28px, radius 8.
- Phone: band padding 27/27. Card column-centred, padding 35px 25px. H2 28/36.4 centred. Text 18/27 centred.

---

## 3. Reviews — `page.reviews`

Desktop 1440×8000 (cropped; full wall height is ~10,868px). Phone 390×8000 (full ~45,066px). H1 count: 1.

Sections:

1. `verified_reviews_wall_new_A44Cdr`
2. `consultant_cta_banner_qfpJDQ`

### 3.1 Reviews wall (H1 variant)

**Heading:** `<h1>` The Deck Gets The Compliments. The Experience Earns The Reviews.

- Desktop: 56/72.8 weight 700, centred, 800px column.
- Phone: 25/32.5.
- On WhyADIY and Consultation the same heading is an H2 at 40/52, so the section needs a heading-level setting.

**Rating summary:**

- Big “4.8”: 64px/57.6 weight 700.
- Star SVG, 120 wide.
- “Based on 1,865 reviews”: 16/28.8 weight 500, `#333`.
- Right side: 5 bars, each 10px high, radius 5, track `#ECECEC`. Fills are Trustpilot colours: 5★ `#00B67A`, 4★ `#73CF11`, 3★ `#FFCE00`, 2★ `#FF8622`, 1★ `#FF5023`. Labels 12/21.6 `#666`.
- Labels: `5 stars` `91%` · `4 stars` `9%` · `3 stars` `0%` · `2 stars` `0%` · `1 stars` `0%`.

**Cards (103 total):**

| Type | Count | Fields |
|---|---|---|
| Text review | 74 | author name; source logo (Trustpilot 39, Google 34, 1 unnamed inline SVG badge on Paula Y.); stars (★★★★★, all 74); optional title/product line; body; optional “Read More”; optional photo |
| Image (screenshot of a customer comment) | 8 | image + alt text only |
| Video | 21 | video src + poster, play button, mute badge |

- Read More appears on 48 text cards.
- Full verbatim list: Appendix A.

**Layout:**

- Desktop: 4-column masonry (cards about 309–311px wide, absolutely positioned, ~14px gaps). Section bg `#F7F9FA`, padding 20/60.
- Phone: single column, 360px.

**Text card:**

- Bg `#F4F4F4`, 1px `#EAEAEA` border, radius 18, shadow `2px 2px 12px rgba(0,0,0,.05)`, padding 15.
- Name: 14/25.2 weight 700.
- Logo: max 70×20.
- Stars: black, letter-spacing 1px.
- Title: 15/27 weight 500.
- Body: `#444`, line-height 27, clamped to 4 lines (108px).
- “Read More”: 13px weight 600, `#1E4D3B`.

**Video card:**

- Radius 18, 311×552.875.
- Round white play button (rgba(255,255,255,.9)).
- Mute badge: rgba(0,0,0,.6) with blur(4px), opacity 0 until hover.

**Interactions** (prototype script + SpecMedia):

- Read More expands the text in place and changes to “Read Less”. Short reviews have no Read More.
- Video cards play muted on hover/click, pause on mouse-leave, and the mute badge toggles sound.
- On other pages, “See More” / “More Reviews” opens the Reviews page.

**Build notes:**

- Rendering 103 cards (and 21 videos) on one page, especially on phone (45,000px), is heavy. Lazy-load the videos (`preload="none"` as in the wireframe).
- Consider pagination or “load more”. This is not in the wireframe, so ask before adding it.
- AggregateRating JSON-LD must only use real data. See §12.

---

## 4. Design consultation — `page.consultation`

Desktop 1440×4794. Phone 390×6421. H1 count: 1.

| # | `data-sec` | Purpose |
|---|---|---|
| 1 | `image_banner_HeJkDJ` | Hero H1 + CTA |
| 2 | `image_with_text_WPrWpk` | Video + “A Deck So Easy, Anyone Can Build It” |
| 3 | `multicolumn_y7P8hn` | “Plan your deck with confidence.” 4 cols |
| 4 | `custom_contact_section_BLBbkP` | Contact methods + Klaviyo form |
| 5 | `video_carousel_Fe9ewP` | Every Deck Has a Story |
| 6 | `multicolumn_cReQwD` | “Why Build With A-DIY?” 4 cols |
| 7 | `old_comparison_table_mLp7K4` | Comparison table (no heading) |
| 8 | `real_life_gallery_cBDXVt` | Gallery |
| 9 | `verified_reviews_wall_new_A44Cdr` | Reviews wall (H2 + More Reviews), same as WhyADIY (99 cards) |
| 10 | `rich_text_bJ8wL8` | Ready to Start Planning… |
| 11 | `tabbed_faq_accordion_wXDX99` | FAQ tabs with H2 |
| 12 | `consultant_cta_banner_qfpJDQ` | CTA band |

### 4.1 Hero

- Image alt: “Corner detail of an A-DIY pressure-treated wood deck kit frame”. A separate phone image is used (same alt, 3 stacked tiles).
- `<h1>` The World's First and Only Professional Grade Deck Kit. **Claim to verify.** Note the straight apostrophe in “World's”.
- Button `SCHEDULE MY FREE CONSULTATION`, links to `#form` (scrolls to the form). Bg `#194636`, white, 15/18, letter-spacing 1, padding 15/30, radius 8.

Layout: image height 560 desktop. H1 56/72.8 weight 700 desktop; phone H1 26/33.8.

**Inconsistency:** the phone H1 size for this same section differs per page:

| Page | Phone H1 |
|---|---|
| WhyADIY | 28 |
| Consultation | 26 |
| ThankYou | 34 |
| About | 34 |

Expose a mobile heading size setting.

### 4.2 `image_with_text_WPrWpk`

- Left: a video, 628×630, radius 8, autoplay muted loop. **Needs a `video` setting.**
- `<h2>` A Deck So Easy, (black) followed by `<h2>` Anyone Can Build It (`#194636`). These are **two H2s for one heading**; merge them into one H2 with a span. Both are 40/52 weight 600.
- Two features, each with a 50×50 icon image:
  - `DESIGNED TO GO TOGETHER` / “Every part. Every step. Simplified.”
  - `BUILT BY REAL HOMEOWNERS` / “Most have never built a deck before.”
  - Feature label: 12/19.2 weight 500, `#194636`, uppercase. Feature text: 11/14.3, `#333`.
- Buttons:
  - `Build Your Deck` (Deck Kits page): bg `#194636`.
  - `Learn More` (`#chat`, opens chat): bg `#EFF9F5`, border `#194636`.
  - Both radius 8.
- Section bg `#F5F3F1`, padding 52/52 (phone 39/39). This section is shared with Home.

### 4.3 `multicolumn_y7P8hn`

- `<h2>` Plan your deck with confidence. (40/52, centred, margin-bottom 40)
- 4 columns. Each has a 30×30 icon, an H3 (28/42 weight 500) and text. Column cards have a 1px border `rgba(18,18,18,.75)` and padding 16.
  - `<h3>` Personalized Support: “Tailored layout suggestions based on your specific property dimensions and aesthetic goals.”
  - `<h3>` Material Comparison: “A deep dive into composite vs. wood, durability, and maintenance requirements for your climate.”
  - `<h3>` Project Planning Guidance: “Step-by-step breakdown of the DIY timeline, from permitting to final board installation.”
  - `<h3>` Pricing & Financing: “Transparent cost breakdowns and various monthly payment options to fit your budget.”
- Section bg white, padding 92/100. Phone H3 18/27.

### 4.4 `custom_contact_section_BLBbkP`: consultation form

**Layout:** two columns, 590 + 650, gap 60. Bg white, padding 36/50.

**Left column:**

- `<h2>` Let's Start Planning Your Backyard (40/48 weight 600)
- Text:
  - “Complete the form below and one of our deck specialists will contact you to discuss your project.”
  - “Whether you're replacing an old deck, remodeling your backyard, or planning a brand-new outdoor living space, we're here to help every step of the way.”
  - 18/28.8, `#4A4A4A`. The two paragraphs are separated by `<br><br>`.
- Three contact rows, each with a 60×60 icon image, a label (13px uppercase, letter-spacing .5, `#755845` off-palette brown) and a value (weight 600, black):
  - `CHAT WITH US` / `LIVE CHAT`: opens chat (`#chat`).
  - `EMAIL US` / `support@a-diy.com`: `mailto:support@a-diy.com`.
  - `CALL US` / `1 (786) 358-2872`: `tel:+17863582872`.
  - These values must come from global settings (phone, email).

**Right column:**

- `<h3>` Tell Us About Your Project (28/36.4 weight 500)
- Form (Klaviyo):

| Field | Type | Placeholder / label | Required (per wireframe) |
|---|---|---|---|
| First Name | text | placeholder “First Name” | not marked |
| Last Name | text | placeholder “Last Name” | not marked |
| Phone Number | tel, with country picker button (US flag, aria “Search Countries”) | placeholder “Phone Number” | not marked |
| Email | email | placeholder “Enter your email” | not marked |
| Which option best describes your project? | single choice (radio, drawn as circles) | “Just purchased a new home”, “Backyard remodel”, “Replacing old deck” | not marked |
| When do you plan to purchase your deck? | single choice | “Within a week”, “Within a month”, “Within three months”, “Within the next year” | not marked |
| Additional Comments: | text | placeholder “Provide additional details such as area dimensions.” | not marked |
| SUBMIT | button | bg `#FFD773` (Klaviyo yellow, off-palette), text `#0A0A0A`, Arial 16 bold, radius 4 | |

**Disclaimer** (Arial 10px black):

> By submitting this form and signing up for texts, you consent to receive marketing text messages (e.g. promos, cart reminders) from A-DIY at the number provided, including messages sent by autodialer. Consent is not a condition of purchase. Msg & data rates may apply. Msg frequency varies. Unsubscribe at any time by replying STOP or clicking the unsubscribe link (where available). [Privacy Policy] & [Terms].

The links are `#0066CC` and go to the Privacy Policy and Terms pages.

**Input styling:** pill inputs, radius 50, bg `#F6F4F2`, padding-left 16, height 48, Poppins (Klaviyo).

**Form type:**

- SpecForms: “A Klaviyo form. Submitting leads to the thank-you page. Missing or wrong details are marked by Klaviyo.”
- A Shopify contact form cannot do this. **Use a Klaviyo embedded form**: the section outputs `<div class="klaviyo-form-{{ section.settings.klaviyo_form_id }}">` (form ID as a text setting) or uses the Klaviyo app block. Set the redirect to `/pages/consultation-thank-you` in Klaviyo.
- Validation and success copy belong to Klaviyo; none is drawn.
- The disclaimer mentions “signing up for texts” but no SMS opt-in checkbox is drawn. Raise this with the owner (TCPA compliance).

### 4.5 Video carousel

Same as §2.8.

### 4.6 `multicolumn_cReQwD`

- `<h2>` Why Build With A-DIY? (40/52)
- 4 columns, centred. Each has an 80×80 image (radius 15) and an H3 (28/42 weight 500).
  - `<h3>` Precision Engineering: “Every component is laser-cut for a perfect fit, reducing error.” **Claim: “laser-cut”, verify.**
  - `<h3>` DIY Design: “Designed specifically for the ambitious homeowner to build alone.”
  - `<h3>` Premium Materials: “Sustainably sourced, high-durability materials that last decades.” **Claim, verify.**
  - `<h3>` On-Demand Support: “Real experts available via text or call throughout your build.”
- Section bg `#F7F9FA`, padding 92/100. Phone H3 22/33.

### 4.7 `old_comparison_table_mLp7K4` (no heading)

**Column order differs from WhyADIY:**

`FEATURE` | [A-DIY logo, alt “A-DIY logo”] | `CONTRACTOR` | `Traditional DIY`

| Row | A-DIY | CONTRACTOR | Traditional DIY |
|---|---|---|---|
| Total Cost | Middle Ground | Highest (Labor + Markup) | Lowest Upfront |
| Installation Time | Few Hours | Weeks to Months | 3-5 Weekends |
| Design Precision | Made to fit. Exactly | Varies by Contractor | Manual Calculations |
| Long-term Warranty | 5-Year Structural | Depends on the contractor | None |

**Flags:**

- “Middle Ground” cost contradicts “30-50% less” elsewhere.
- “Few Hours” contradicts FAQ “8–16 hours” and reviews (10–16 hours).
- “Made to fit. Exactly” has no final period.
- The warranty row covers only wood (composite is 25-year).

**Styling:** table bg `#FBFBFB`, same cell styles as §2.7, no outer radius. Section padding-bottom 80.

### 4.8–4.9 Gallery and reviews wall

Same as §2.9 and §2.10, including `More Reviews`.

### 4.10 `rich_text_bJ8wL8`

- `<h2>` Ready to Start Planning Your Backyard? (40/52, centred)
- Text: “Take the first step toward your dream deck today. Our experts are waiting to help you bring your vision to life.”
- Button `SCHEDULE MY FREE CONSULTATION`: here it links to `#form`; on Contact and FAQ the same button links to `#chat`. Bg `#3A6958` (off-palette), white, 15/18, letter-spacing 1, padding 18/50, radius 10.
- Section bg `#F6F4F2`, padding 80/80. Phone: padding 60/60, button padding 12/20, H2 28/36.4.

### 4.11 `tabbed_faq_accordion_wXDX99`

- `<h2>` Frequently Asked Questions (40/52, centred, margin 33.2/25). Section bg `#F6F4F2`.
- Content is identical to the FAQ page (see §7.3).

---

## 5. Consultation thank-you — `page.consultation-thank-you`

Desktop 1440×2757. Phone 390×3761. H1 count: 1. Klaviyo redirects here after the form.

Sections:

1. `image_banner_HeJkDJ`: hero, same picture and alt as Consultation (“Corner detail of an A-DIY pressure-treated wood deck kit frame”).
   - Stars image (alt “Stars Rating”).
   - Rating line: `4.8/5 Stars 1,865 Reviews`.
   - `<h1>` Thank You For Your Application
   - Text: “An A-DIY Certified Consultant will be in touch with next steps.” **The term “Certified Consultant” should be verified.**
   - Image height 519.75. H1 56/72.8 (phone 34/44.2).
2. `comparison_cards_i9fVnQ` (shared with Home and FAQ):
   - `<h2>` A real deck, engineered to come together.
   - Link `In-Depth Deck Comparison →` to the Deck Kits page (`#194636`, 14px).
   - **Card 1:**
     - Badge `maintenance`: bg `#1B4D3E` **but opacity:0 (invisible)**.
     - `<h3>` Wood Deck Kit (26/33.8 weight 400)
     - “From” `$3,699.00`
     - “Grade 1 Southern Yellow Pine. Pressure Treated and Kiln Dried.”
     - Button `Shop Now →` to the Wood product: bg `#1B4D3E`, padding 10/25, radius 6.
     - 4 features, each with a 40×40 icon: “Built To Resist The Elements”, “Naturally Beautiful”, “Engineered for Strength”, “5-Year Structural Warranty”.
     - Product image, alt “Wood Deck Kit”.
   - **Card 2:**
     - Badge `LOW MAINTENANCE`.
     - `<h3>` Composite Deck Kit
     - “From” `$5,700.00`
     - “Engineered For Lasting Beauty.”
     - Button `Shop Now →`.
     - Features: “25-Year Warranty”, “Sustainability”, “Stain and Fade Resistance”, “barefoot Friendly”. **Lower-case “b” in the source; CSS `text-transform:capitalize` displays it as “Barefoot Friendly”.**
     - Image alt “Composite Deck Kit”.
   - Feature labels: 10/12, `#333`, capitalize.
   - Section bg `#F7F9FA`, padding 76/76 (on FAQ 36/36).
   - Phone: the cards become a horizontal scroller with a custom scrollbar (“Scroll thumb” button). Button padding 5/25.
3. `consultant_cta_banner_qfpJDQ`.

Wood/Composite prices should come from the product objects. `$3,699.00` and `$5,700.00` match the wireframe’s own price table (wood 6×12 = 3699, composite 12×12 = 5700). They still need checking against the live store, which this analysis could not reach.

---

## 6. Contact — `page.contact`

Desktop 1440×2902. Phone 390×4687. H1 count: 1.

States: **CoEmpty** (1440×1824) imports Contact with `only=contact_form;do=.k-contact-submit-button`, i.e. submit pressed with empty fields. **CoSent** imports it with `fill=1`, i.e. a sent form.

| # | `data-sec` | Purpose |
|---|---|---|
| 1 | `rich_text_C9Eb3B` | Page title |
| 2 | `contact_cards_pEMcBK` | 3 contact cards |
| 3 | `contact_form_simple_6gbHac` | Contact form |
| 4 | `rich_text_bJ8wL8` | Ready to Start Planning… |
| 5 | `consultant_cta_banner_qfpJDQ` | CTA band |

### 6.1 Title (`rich_text_C9Eb3B`)

- `<h1>` Contact Us
- Text: “Question? Our Deck Specialists Are Just a Call Away.”
- Bg `#F6F4F2`, padding 52/52. 780px centred column. H1 56/72.8 weight 700. Text margin-top 20.
- Phone: padding 39/39, H1 34/44.2, text 18/32.4.

### 6.2 `contact_cards_pEMcBK`

3-column grid, 384px each, gap 24, 1200 wide. Card: white, radius 16, padding 32/28, shadow `0 4px 15px rgba(0,0,0,.03)`.

Card head: 24×24 icon image (empty alt) + H2 (20/26 weight 500, black). Icon colour token `#2D5A43` (off-palette).

- **Email:** `<h2>` Email · “Monday–Friday, 9AM - 5 PM EST excluding holidays.” · “Send us an email at [support@a-diy.com](mailto:support@a-diy.com).”
- **Phone:** `<h2>` Phone · “Monday-Friday, 9AM - 5 PM EST excluding holidays.” · “Give us a call [1 (786) 358-2872](tel:17863582872).”
- **Chat:** `<h2>` Chat · “Launch our chat to talk with a specialist now.” · [Launch Chat](#chat) (opens chat).

Copy flags:

- The Email card uses an en dash “Monday–Friday” and the Phone card a hyphen “Monday-Friday”.
- “9AM - 5 PM” has inconsistent spacing.
- The tel link is `17863582872`; other pages use `+17863582872`.

Type: hours 16/28.8; body 18/27 with links weight 500. Phone: single column, 350px.

**Heading note:** these H2s (“Email”, “Phone”, “Chat”) are small labels. Keep them as H2 for the 1:1 match, or consider H3; ask the owner.

### 6.3 `contact_form_simple_6gbHac`

**Card:** 680px wide centred, bg `#F4F3F0`, 1px `#EAEAEA` border, radius 4, padding 48/40. Section bg `#F6F4F2`.

- `<h2>` Or Send Us A Message (40/48 weight 600, letter-spacing −.5, colour `#2B1C11`, off-palette brown)
- Text: “Our customer service team is available via email Monday-Friday, 9AM - 5 PM EST excluding holidays. We generally respond to all inquiries within one business day.” (18/27)

**Fields:**

- Row 1: two columns of 289px, gap 20.
- Fields have a label above them (13/23.4, black). There are no placeholders.
- Inputs: padding 12/14, 1px `#E5E3DD` border, radius 2, bg `#FAF9F5`, text `#2B1C11`, Outfit 14 (phone 16).

| Label | Name attribute | Type | Width |
|---|---|---|---|
| Name | `contact[Name]` | text | 289 |
| Email | `contact[email]` | email | 289 |
| Subject | `contact[Subject]` | text | 598 |
| Message | `contact[body]` | textarea | 598 |

**Button** `Send Message`: bg `#1D4333` (off-palette), white, 12px weight 700, uppercase, letter-spacing 1, padding 14/28, radius 4. Hover `#132E23`.

**Form type:** Shopify `{% form 'contact' %}`. SpecForms: “Sends to the support inbox.”

**Validation conflict** (ask the owner):

| Source | Required fields | Error | Success |
|---|---|---|---|
| SpecForms | “Only email is required.” | “Please adjust the following:” with the reason, and the email box is marked. This matches Dawn’s default `contact.form.error_heading`. | “Thanks for contacting us. We’ll get back to you as soon as possible.” |
| Prototype script (CoEmpty / CoSent) | all four fields | “Please fill in the marked fields.” with a 2px `#B3261E` outline on empty fields | the same success text |

- The prototype’s message box sits above the form: radius 8, padding 12/16, 15/1.5 Outfit. Error box bg `#FDECEA`, text `#9C231B`. Success box bg `#E8F3ED`, text `#194636`. **All of these colours except #194636 are off-palette.**
- Recommendation: follow SpecForms (Shopify’s native behaviour). Expose the messages as section settings or locale strings.

### 6.4 `rich_text_bJ8wL8`

Same as §4.10, but the button links to `#chat`.

### 6.5 CTA band

---

## 7. FAQ — `page.faq`

Desktop 1440×3490. Phone 390×5256. H1 count: 1.

Related artboards:

- `FaqTabs` (1440×417, a template artboard: `<h2>` Frequently Asked Questions + tabs + accordion bound to data)
- `FaqOpen`, `FaqAbout`, `FaqAssembly`, `FaqFinance`, `FaqPermit`, `FaqShipping`, `FaqWarranty` (tab and answer-open states imported from Main)

Canvas note: “Each tab has its own questions. A click opens the answer.”

| # | `data-sec` |
|---|---|
| 1 | `rich_text_C9Eb3B` |
| 2 | `contact_cards_pEMcBK` |
| 3 | `tabbed_faq_accordion_wXDX99` (no heading) |
| 4 | `rich_text_bJ8wL8` (button links to `#chat`) |
| 5 | `comparison_cards_i9fVnQ` |
| 6 | `consultant_cta_banner_qfpJDQ` |

### 7.1 Title

- `<h1>` Frequently Asked Questions
- Text (two paragraphs): “Need clarity?” and “You’re in the right place. Here you’ll find answers to our most frequently asked questions.”

### 7.2 Contact cards

Identical to §6.2.

### 7.3 `tabbed_faq_accordion_wXDX99`: all Q&As verbatim

**Tabs:** `About` `General` `Assembly` `Permit` `Finance` `Shipping` `Warranty`

- Tab buttons: padding 8px 38px (phone 8px 20px), radius 8, 15px weight 500, Outfit.
- Inactive tab: bg `#F7F7F7`, 1px `#E5E5E5` border, text `#444`.
- Active tab: bg `#ECE8E4`, **3px `#194636` border**, text `#111`, shadow `0 2px 8px rgba(0,0,0,.05)`.
- Hover: border `#1B4D3E`, text `#111`.
- Tabs are centred and wrap, gap 8, margin-bottom 35.

**Panel:** 900px centred. Each item has a bottom border of 1px `#E5E5E5`.

- Question button: padding 18/0, 18px weight 500, `#111`.
- Icon: 24px circle, bg `#F0F0F0`, chevron that rotates 180° when open.
- Answer: `#555`, line-height 28.8, padding-bottom 18. Opens with a max-height transition of .3s.
- Spec: one answer open at a time; all answers start closed.
- Switching tabs fades the panel in (.35s).
- Section bg `#F7F9FA` on FAQ, padding 40/40 (phone 30/30).

**About**

- Q: What makes A-DIY different from traditional deck building?
  A: A-DIY is a pre-engineered deck system. The lumber arrives cut to size with the hardware and structural layout worked out in advance, so you assemble a finished deck rather than building one from raw materials.
- Q: Why should I choose A-DIY over hiring a contractor?
  A: You save 30–50% compared with hiring a contractor, and you keep full creative control over the design.
- Q: Who makes A-DIY deck kits?
  A: A-DIY is a registered trademark of Laccoo Outdoors, LLC, based at 53 Knightsbridge Rd Suite 204, Piscataway, NJ 08854. Every component is sourced and manufactured in the USA.

**General**

- Q: What is included in a deck kit?
  A: Engineered lumber parts in Grade 1 kiln-dried, pressure-treated wood; galvanized screws and metal brackets; Tuff Block foundation blocks; and access to the 3D instructional app that walks you through the build step by step.
- Q: What sizes and colours can I order?
  A: Choose your deck size on the product page. Composite kits add a colour choice; wood kits ship in a single natural finish. Every size is a complete kit — no separate parts list to assemble. **FLAG: composite colour choice vs Amazon Grey only; British spelling “colours”.**
- Q: How high off the ground does the deck sit?
  A: Each kit is ready to assemble at 15–17 inches off the ground. Longer post kits with bracing raise it, and digging a few inches where the footings sit lowers it.

**Assembly**

- Q: How long does it take to build?
  A: Most standard deck kits can be assembled in a single weekend — typically 8–16 hours.
- Q: Do I need special tools or experience?
  A: No prior experience and no specialty tools. A standard power drill is enough — there is no cutting and no measuring. Every kit ships with step-by-step instructions and the 3D instructional app.
- Q: What if I have uneven ground or a slope?
  A: Our adjustable pedestal feet accommodate slopes up to 15°. For steeper grades, contact our support team. **FLAG: footings must be Tuff Blocks; claim to verify.**
- Q: How is the deck built structurally?
  A: 6 x 6 beams carry the load, 2 x 8 joists are spaced 13 to 14 inches on centre to meet standard deck codes, and 5.5-inch pre-sealed boards finish the surface. The system is engineered for 15,000+ lbs, with galvanized corrosion-resistant hardware throughout. **Claims to verify; “centre” is British spelling.**

**Permit**

- Q: Do I need a permit to build a deck?
  A: Permit requirements are set by your local municipality and vary with deck height, size and placement, so check with your local building department before you build. Engineering diagrams are available to support a permit application.
- Q: Does the deck meet building codes?
  A: Joists are spaced 13 to 14 inches on centre, meeting standard deck codes for support. Local codes still vary, so confirm the requirements with your building department.

**Finance**

- Q: Can I pay for my deck over time?
  A: Yes! Financing is available through Affirm, Klarna, and Shop Pay. 0% APR financing options for up to 24 months are available. Financing is subject to credit approval. Terms and conditions apply.
- Q: What payment methods do you accept?
  A: Visa, Mastercard, American Express, Discover and Diners Club, plus Apple Pay, Google Pay, Amazon Pay and Shop Pay.

**Shipping**

- Q: How long does delivery take?
  A: Your deck ships via LTL ground freight and is typically delivered within 10–14 business days. The carrier will contact you to schedule curbside delivery.
- Q: Where do you ship?
  A: We ship nationwide across the United States. **Note:** SpecMedia says “Alaska and Hawaii read ‘Kit delivery not available’”, and Financing step 2 says “continental US”. These contradict “nationwide”.
- Q: Can I cancel or return my order?
  A: Plans change. Cancellations and returns are covered by our refund policy, which sets out eligibility, any applicable fees and the next steps.

**Warranty**

- Q: What warranty comes with the deck?
  A: Wood kits carry a 5-year structural warranty. Composite kits carry a 25-year warranty covering the structure as well as staining and fading on the composite boards.
- Q: How does the lumber hold up to weather?
  A: Boards are kiln-dried and pressure-treated, which makes them resistant to warping, cracking and moisture damage. All screws and hardware are galvanized to prevent rust.

**Data model:**

- Metaobject `faq_item` with fields:
  - `question` (single-line text)
  - `answer` (rich text)
  - `category` (single-line text, or a reference to `faq_category`)
- Metaobject `faq_category` with fields `name` and `items` (list of `faq_item`).
- The section setting picks a list of categories, and each category becomes a tab.
- Output FAQPage JSON-LD. Only the visible tab is shown, but all Q&As are in the DOM, so include them all.

### 7.4 `rich_text_bJ8wL8`

Same as §6.4.

### 7.5 `comparison_cards_i9fVnQ`

Same as §5.2. Padding 36/36.

### 7.6 CTA band

---

## 8. About us — `page.about`

Desktop 1440×3734. Phone 390×5256. H1 count: 1.

| # | `data-sec` |
|---|---|
| 1 | `image_banner_HeJkDJ` |
| 2 | `image_with_text_2_LU9JJA` |
| 3 | `material_selection_BdHRbe` (full variant) |
| 4 | `consultant_cta_banner_qfpJDQ` |

### 8.1 Hero

- Image: “Wood deck with outdoor lounge chairs and coffee table on a hillside terrace”. 720px high, `object-position:50% 100%`.
- The phone uses a different image: “Faded image of a deck with outdoor lounge chairs used as a background” (3 tiles, 550px).
- Eyebrow: `THE DECK. REINVENTED.` (`#747878`)
- `<h1>` Build It Right, Build It Yourself!
  - 56/72.8 weight 700, padding-bottom 30.
  - Decorative underline bar: 119.6×5, radius 2, `#111`, centred under the text start.
- Text: “A-DIY is redefining the outdoor experience through architectural precision and effortless assembly. We bring legacy grade engineering to your backyard.” (18/32.4, black)
- Text column 598px. Section bg `#F6F4F2`, min-height 570. The desktop overlay uses `#F6F4F2` at alpha .82/.94 (a fade gradient).
- Phone: H1 34/44.2.

### 8.2 `image_with_text_2_LU9JJA`

- Eyebrow `OUR MISSION`: 13/23.4 weight 700, letter-spacing 1.5, uppercase, `#9C7C5D` (off-palette).
- `<h2>` Effortless to Build.Built to Bring You Together. **Typo: missing space after “Build.”** (40/48 weight 600; phone 28/33.6)
- Two icon items (inline SVG icons: wrench, map pin; stroke `rgba(18,18,18,.75)`). An icon-picker or SVG setting is needed:
  - `<h3>` No Tools, No Guesswork: “Our pre-engineered systems eliminate the complexity of traditional construction. If you can use a wrench, you can build an A-DIY deck.” **Contradiction: the heading says “No Tools”, the text says “use a wrench”, and other pages say “a standard drill”.**
  - `<h3>` USA-Made Quality: “Every component is sourced and manufactured in the USA, ensuring the highest structural standards and local reliability.” **Claim to verify.**
  - H3 18/23.4 weight 600. Text 15/22.5, `#555`.
- Image: “Two people chatting on lounge chairs on a wood deck outside a modern townhouse”, 570×631. Phone 312×345.
- Layout: flex, padding 60/50, gap 60, radius 16. Section bg `#F6F4F2`. Phone stacks, padding 40/24.

### 8.3 `material_selection_BdHRbe` (full variant)

- `<h2>` Select Your Material
- Sub-text: “Two distinct paths to outdoor luxury, engineered for the same seamless build experience.”

**Wood card:**

- Image 637.5×398.4 (linked to the Wood product).
- Overlay badge `CLASSIC HERITAGE` (tan `#D2B48C`) + `<h3>` Authentic Wood Kit (white, 20/26 weight 400).
- `<h3>` Pressure Treated (Kiln Dried) Wood Deck Kit (24/38.4 weight 400)
- “From $3,699”
- Description: “For the purist who values the unmistakable feel and fragrance of real timber. Our cedar is sustainably sourced and precision-milled.” **FLAG: “cedar” contradicts “Grade 1 Southern Yellow Pine / Pressure Treated”.**
- Checklist: “Authentic look and feel”, “Naturally pest resistant”, “5-Year structural warranty” (16/28.8, `#333`).
- Button `Configure Wood Kit` (white, 1px `#194636`, padding 12, radius 8).

**Composite card:**

- Overlay `MODERN PERFORMANCE` (`#3A6958`) + `<h3>` Ultimate Composite Kit
- `<h3>` A-DIY Composite Deck Kit
- “From $5,700”
- Description: “Designed for those who prioritize longevity and leisure. Zero staining, zero splinters, and unmatched weather resistance.”
- Checklist: “Minimal maintenance required”, “Fade and scratch resistant”, “25-Year performance warranty”.
- Button `Configure Composite Kit` (bg `#194636`).

**Notes:**

- Each card uses two H3s; the overlay title could be a `<p>`. Ask the owner.
- The image link `<a>` uses the default `#0000EE` colour (wireframe artefact).
- The composite image alt says “Dark composite deck”. The only composite colour is Amazon Grey, so the alt text should describe Amazon Grey.

### 8.4 CTA band

---

## 9. Financing — `page.financing`

Desktop 1440×6440. Phone 390×4923. H1 count: 1.

This page has its own visual language: text colour `#3E4A44`, headings `#0F2D22`, eyebrows `#6B5A2E`, pill buttons, and backgrounds `#FFFFFF` and `#F4F5F2`.

| # | `data-sec` |
|---|---|
| 1 | `hero` |
| 2 | `ways` |
| 3 | `compare` |
| 4 | `steps` |
| 5 | `faq` |
| 6 | `consultant_cta_banner_qfpJDQ` |

### 9.1 `hero`

**Layout:** grid, two columns of 644px, gap 72. Padding 39.9/96. Bg white.

**Left column:**

- Eyebrow: `A-DIY Deck Kit Financing` (14/18.2 weight 600, letter-spacing 1.96, uppercase, `#6B5A2E`)
- `<h1>` A-DIY Deck Financing & Monthly Payment Plans (67.968/72.046 weight 700, letter-spacing −1.359, `#0F2D22`; phone 40/42.4). The odd px value suggests a fluid `clamp()`.
- Text: “Build your A-DIY deck now and pay over time. Choose Affirm, Klarna or Shop Pay Installments at checkout, split your kit into 4, 6 or 8 interest free A-DIY payments, or lock today's price with a $250 A-DIY Reserve.” (20.928/32.44)
- Buttons:
  - `Shop Wood Deck Kits` (filled `#194636`, pill radius 999, padding 16/30)
  - `Shop Composite Deck Kits` (outline)
  - Hover: `#123426`.

**Right column:** image card 644×600, alt “A-DIY pressure-treated wood deck kit assembled in a backyard”, with an overlay price card:

- `Wood Deck 12×12` (15px weight 500, `#5C6862`)
- `$4,899` (34/37.4 weight 700)
- `Starting at $205/mo or 0% APR with Affirm` (16px weight 600, `#194636`)
- `Subject to eligibility. Estimate excludes taxes and shipping.` (12px)

**Build note:** the price and monthly figure must come from the product/variant (and Shopify’s installment calculation). They must not be typed text. `$205/mo` needs owner verification.

### 9.2 `ways`

**Heading:**

- `<h2>` 6 Ways to Pay for Your Deck Kit (52/57.2 weight 600, letter-spacing −.78; phone 32/35.2)
- Text: “Pick the one that fits your budget and your build date.”

**Cards:** 6 `<li>` cards. Bg `#FAF9F6`, 1px `#E2E5DE` border, radius 20, padding 32, gap 14. Each card has:

- a brand chip (padding 6/12, radius 8, 14px weight 700);
- an eyebrow (13px weight 600, uppercase, letter-spacing 1.56, `#6B5A2E`);
- an `<h3>` (26/31.2 weight 600; phone 22/26.4);
- body text (17/26.35);
- a link (16px weight 600, `#194636`, with “→”).

| Chip (colour) | Eyebrow | H3 | Body | Link (target) |
|---|---|---|---|---|
| Affirm (`#4A4AF4`) | Build now, pay monthly | Affirm — Build Now, Pay Monthly | **(no body text in wireframe; flag)** | See if you qualify → (Wood product) |
| Klarna (`#FFA8CD` on `#0B051D`) | Pay in 4 or over time | Klarna — Pay in 4 or Pay Over Time | Split eligible purchases into 4 interest-free payments every 2 weeks, or finance monthly for 3–24 months at 0.00–35.99% APR (issued by WebBank). Options shown depend on your order and eligibility. | Pay with Klarna at checkout → (Wood product) |
| Shop Pay (`#5A31F4`) | Powered by Affirm | Shop Pay Installments | Pay monthly over 3, 6, 12, 18 or 24 months on orders from $150 to $30,000, at 0–36% APR depending on eligibility. Choose installments inside your Shop Pay checkout; your first payment is due at checkout. | Choose Shop Pay at checkout → (Wood product) |
| A-DIY (`#194636`) | 0% interest · no fees | A-DIY Split Payments | Split your kit into 4, 6 or 8 equal monthly payments. The first is charged today, the rest go to the same card each month. No fees or interest — your deck ships after your final payment. | Choose a split-payment kit → (Wood product) |
| A-DIY (`#6B5A2E`) | Build later, lock the price | A-DIY Reserve — $250 | Planning a spring build? Reserve your kit with a $250 non-refundable deposit, lock today's price and choose your future delivery date. The $250 comes off your kit price when you pay the balance. | Reserve my deck → (Wood product) |
| Pay in full (chip colour: see note) | Card, wallet or bank | Pay in Full | Visa, Mastercard, American Express and more, plus Shop Pay, Google Pay and Apple Pay. Orders over $3,000 can also pay by ACH bank transfer with Bank Deposit at checkout. | Shop deck kits → (Deck Kits page) |

Notes:

- The lender brand colours are third-party brand colours. Decide whether to keep them or use palette chips.
- The Pay in Full chip colour is not shown in the extract (it is a light chip).
- The links for split payments and Reserve go to the Wood product page in the wireframe. They should probably go to the split-payment and Reserve products (ProductSplit, ProductReserve). Confirm.

### 9.3 `compare`

**Heading:**

- `<h2>` Compare Deck Financing Options
- Text: “Same kit price whichever way you pay. Here is how each plan works.”
- Section bg `#F4F5F2`, padding 120/120 (phone 64/64).

| Option | Best for | Payment schedule | Interest (APR) | Credit check | When your deck ships |
|---|---|---|---|---|---|
| Affirm | Building now and spreading the cost | Monthly plans; Pay in 4 on eligible orders | 0–36% APR · 0% offers for qualified buyers | Eligibility check that won't affect your credit score | Immediately after your order is placed |
| Klarna | Shoppers who already use Klarna | Pay in 4 every 2 weeks, or 3–24 monthly payments | Pay in 4: 0% · Financing 0.00–35.99% APR | Soft check for Pay in 4; credit check for Pay over time | Immediately after your order is placed |
| Shop Pay Installments | A fast Shop Pay checkout | 3, 6, 12, 18 or 24 monthly payments | 0–36% APR | Eligibility check by Affirm | Immediately after your order is placed |
| A-DIY Split Payments | Paying no interest at all | 4, 6 or 8 monthly payments | 0% · no fees | None | After your final payment |
| A-DIY Reserve | Building later at today's price | $250 deposit today, balance before delivery | None | None | On the future date you choose |
| Pay in Full | Visa, Mastercard, AMEX and more, plus Shop Pay, Google Pay and Apple Pay. Orders over $3,000 can also pay by ACH bank transfer with Bank Deposit. | Paid upfront | None | None | Immediately after your order is placed |

- Footnote: “Lender terms come from Affirm, Klarna and Shopify and can change. Your exact rate, term and any down payment are shown before you confirm.”
- Header cells: `#194636`, white, 15/21.75 weight 600, padding 20/20/20/24.
- Row headers: `#EEF3EF`, `#0F2D22` weight 600.
- Cells: 16/23.2, padding 24/20/24/24.
- Phone: the table sits in a white 14px-radius bordered box (1px `#E2E5DE`) with `overflow:auto`. The table is 1100px wide and scrolls sideways.
- Note: the Pay in Full row puts payment-method copy in the “Best for” column.

### 9.4 `steps`

- Eyebrow `Step by step`
- `<h2>` How to Finance Your Deck in 5 Steps
- Text: “Most shoppers are done in a few minutes, right inside checkout.”
- 5 white cards (radius 18, padding 28/24). Each has a numbered circle (`#194636`, white, 16px weight 700), an H3 (21/26.25 weight 600) and text (16/24):
  1. 01 · `<h3>` Choose your deck kit · “Pick pressure-treated wood or composite and your size.”
  2. 02 · `<h3>` Add to cart and check out · “Enter your delivery address in the continental US.”
  3. 03 · `<h3>` Select your payment method · “Choose Affirm, Klarna or Shop Pay installments, or open the split-payment version of your kit.”
  4. 04 · `<h3>` Get a quick decision · “Affirm and Klarna ask a few details and show your plan, rate and total before you agree.”
  5. 05 · `<h3>` Confirm and track your deck · “Follow every stage, from manufacturing to delivery, in My A-DIY Hub.”
- Section bg `#F4F5F2`, padding 120/120 (phone 64/64).

### 9.5 `faq`

**Layout:** grid, 420px + 860px columns, gap 80. Padding 48/120. Bg white.

**Left column:**

- `<h2>` Deck Financing FAQs (52/58.24)
- Text: “Still deciding? A deck specialist can walk you through every payment option.”
- Button `Talk to a Deck Specialist` (outline pill, opens chat; hover `#123426`).

**Right column:** 13 `<details>` items.

- Each has a `<summary>` containing an `<h3>` (20/27 weight 600, `#0F2D22`; phone 17/22.95), padding 24/24, and a +/− sign that rotates 45° when open.
- Answer: 18/27.9.
- Bottom border: 1px `#E2E5DE`.
- SpecMedia: “Plus and minus show open and closed. The first answer starts open.”

**Q&As:**

1. Does A-DIY offer 0% APR financing? — Yes. Through Affirm, qualified buyers see offers as low as 0% APR, such as $205/mo for the $4,899 12×12 wood deck. A-DIY Split Payments are always 0% with no fees.
2. Will checking my rate affect my credit score? — Checking eligibility with Affirm won't affect your credit score, and Klarna Pay in 4 uses a soft check. Klarna's Pay over time runs a credit check when you apply.
3. What do I need to apply? — Affirm and Klarna require you to be at least 18, live in the US, and verify by text; you may be asked for your Social Security number.
4. How long can I finance a deck? — Affirm and Shop Pay Installments offer monthly plans up to 24 months or longer depending on eligibility; Klarna offers 3–24 months; A-DIY Split Payments run 4, 6 or 8 months.
5. What is A-DIY Split Payments? — An interest-free plan where your kit price is divided into 4, 6 or 8 monthly charges to one card. There are no fees, and your deck ships after the last payment. [Choose a split-payment kit].
6. What is A-DIY Reserve? — A $250 non-refundable deposit that locks today's kit price and lets you choose a future delivery date. The deposit comes off your balance. [Reserve your deck].
7. Are there fees or prepayment penalties? — Affirm doesn't charge late fees, and you can pay Klarna financing off early at no extra cost. Klarna Pay in 4 may charge a late fee of up to $7. A-DIY Split Payments have no fees.
8. Is a down payment required? — Lenders may ask for a down payment depending on your order and eligibility; you'll see it before you confirm.
9. Can I combine financing with a discount code? — Yes. Apply your code at checkout and the financed amount is your discounted total.
10. Does the monthly estimate include tax and shipping? — No. Estimates exclude taxes and shipping; your lender shows the final amount at checkout.
11. Can I pay by bank transfer? — Yes, for orders over $3,000 choose Bank Deposit. Your order stays pending until the transfer arrives and ships within 10–14 business days of receipt; transfers not received within 7 business days are cancelled.
12. What happens if I return a financed deck? — Refunds go back to your lender. With Shop Pay Installments monthly plans, interest already paid isn't refunded.
13. Can I finance a custom-size deck? — Yes. Our deck specialists can create a custom order you pay with the same checkout options.

The links in answers 5 and 6 go to the Wood product page in the wireframe.

**Reuse:** this section shares its structure with RV’s `faq` (“RV Deck Kit FAQs”). Use one `faq-accordion` section with a metaobject list and FAQPage JSON-LD.

### 9.6 CTA band

---

## 10. Partners — `page.partners`

Desktop 1440×5137. Phone 390×4287. H1 count: 1.

The wireframe wraps everything in one `data-sec="partners"` container: 1300px wide, inset 20+50px. Inside it are 8 `<section>`s, each with padding 64/16 and its own background.

**Build split:**

| Sub-section | Background | Proposed theme section |
|---|---|---|
| Hero | `#F2F7F4` | `partner-hero` |
| Two tracks | `#F4F4F4` | `partner-tracks` |
| How it works | | `partner-steps` (two lists) |
| Trade tiers | | `data-table` (tiers); shared with Financing `compare` |
| Our promises | | `icon-grid` |
| Partner FAQ | | `faq-accordion` (shared) |
| Final CTA | `#1B4D3E` | `cta-banner` variant |
| Global CTA band | | `consultant_cta_banner_qfpJDQ` |

**Type sizes:** this page’s sizes are abnormally small (see §0.6). Values below are as drawn.

**Links:** all “Apply” and “login” links point to Partners.dc.html. SpecForms: “Partner apply and login — Open the partner portal. Customers sign in there with Shopify. Not signed in: the sign-in screen comes first.” The partner-portal URL must be a link setting (an external app).

### 10.1 Hero

**Layout:** grid, 603 + 549 columns, gap 48.

**Copy:**

- Eyebrow: `A-DIY Partner Program` (8px weight 600, letter-spacing .64, uppercase, `#1B4D3E`)
- `<h1>` Send us homeowners.`<br>`<span style="color #1B4D3E">Or build their deck.</span> (35/40.25 weight 700, letter-spacing −.35; phone 21/24.15)
- Text (11.5/17.25, `#444`): “Two ways to work with A-DIY. Refer a friend or your audience and earn on every kit delivered. Or join Trade and buy **pre-cut**, crated deck kits at pro prices for your clients’ jobs.” **FLAG: “pre-cut”.**
- Buttons:
  - `Apply to join` + arrow icon (filled `#1B4D3E`, 2px border, radius 8, padding 12/24)
  - `Partner login` (outline)
- Small line (9/13.5, `#5F5F5F`): `4.8/5 from 1,830 reviews · Referral approval is instant`. **FLAG: 1,830 vs 1,865 elsewhere.**

**Right figure:** box 548.6×360, bg `#1B4D3E`, radius 16. **No image is drawn**: the figure is a green box holding a white quote card. Likely an image placeholder; an image_picker is needed.

- Quote card: white, radius 12, padding 18/20, shadow `0 6px 24px rgba(0,0,0,.12)`.
- `<blockquote>` (10px italic, left border 2px `rgba(18,18,18,.2)`): “It took them about 2 hours to put together. If they would have built it from scratch it would have taken a full day.”
- `<figcaption>`: `A-DIY customer, on her landscaping crew`
- **FLAG:** this is an edited version of Paula Y.’s review (“…Whereas if they would have built it from scratch would have taken a full day.”). Altering a customer quote may count as an invented review. Use the exact text or get approval.

### 10.2 Two tracks

**Heading:**

- Eyebrow `Two tracks`
- `<h2>` Pick the way you work with A-DIY (24/27.6 weight 700; phone 16/18.4)
- Text: “One application. Trade partners get a referral link too.”

Two `<article>` cards: 588px each, gap 24, white, 1px `#E4E4E4` border, radius 16, padding 32.

**Card 1:**

- Chip `Referral` (bg `#E8F0EC`, text `#1B4D3E`, users icon)
- `<h3>` Earn on every kit you send our way
- Text: “Share your link. The homeowner buys on a-diy.com, A-DIY ships and supports the order, and you get paid once it’s delivered.”
- Tags: `Customers` `Influencers` `Affiliates`
- Checklist: “8% of the order for influencers and affiliates” · “$300 per friend for A-DIY customers, and your friend gets $300 off” · “Weekly PayPal payouts, $25 minimum” · “Approved instantly, no documents”
- Button `Apply as a referral partner`

**Card 2:**

- Chip `Trade` (bg `#FBF3E2`, text `#7A5512`, off-palette)
- `<h3>` Pro pricing on kits that ship to your job site
- Text: “Buy A-DIY deck kits at pro prices, quote your client for the kit and your labour, and we deliver crated to the site.” (British “labour”)
- Tags: `Contractors` `Installers` `Landscapers` `Handymen`
- Checklist: “15% off on approval, up to 20% as you grow” · “A minimum 15% margin on every order, even during our sales” · “Prepaid by card or ACH, tax-exempt with a resale certificate” · “Approved in minutes when your documents check out”
- Button `Apply for Trade`

### 10.3 How it works

`<h2>` How it works. Two columns; numbered steps use circles (`#1B4D3E` with white text).

**Referral column:** chip `Referral`, `<h3>` Share, they buy, you get paid

1. Apply and get your link — “Approved on the spot. Copy your personal link or QR code from the Partner Hub.”
2. Share it your way — “Posts, stories, a text to a neighbour. We give you disclosure text and photos.”
3. Get paid after delivery — “Commission clears 30 days after the kit is delivered, then goes out by PayPal on the weekly run.”

**Trade column:** chip `Trade`, `<h3>` Quote, order, install

1. Apply with your documents — “Business details, certificate of insurance and resale certificate. The automatic check reads them in minutes.”
2. Quote your client — “See your pro price on every size, add your labour, send a branded quote.”
3. Order and install — “Pay by card or ACH. The kit ships crated to the job site in 10–14 business days.”

Step titles are `<div>`, not headings.

### 10.4 Trade tiers

- Eyebrow `Trade tiers`
- `<h2>` The more you build, the more you keep
- Text: “Tiers update automatically from your last 12 months of A-DIY orders. No minimum order.”

| Tier | Discount off retail | Qualifies at | Includes | Wood Deck Kit 12 x 12 |
|---|---|---|---|---|
| Trade | 15% off | On approval | Pro pricing, quote builder, job-site delivery, tax-exempt checkout | $4,164 |
| Trade Plus | 18% off | $25,000 trailing 12-month spend | Everything in Trade + dedicated account manager | $4,017 |
| Trade Elite | 20% off | $75,000 trailing 12-month spend | Everything in Trade Plus + priority production scheduling | $3,919 |

- Footnote: “Every Trade order keeps a minimum 15% margin, even during our sales. a-diy.com follows the same published minimum advertised price you do, so we never undercut your quote.”
- The tier prices equal $4,899 × 0.85 / 0.82 / 0.80, rounded down. If the price changes, these must update. **Compute them from the product price in Liquid; do not type them.**
- Phone: the table collapses to stacked cards with inline labels “Discount off retail:”, “Qualifies at:”, “Includes:”, “Wood Deck Kit 12 x 12:” (8.5px, `#5F5F5F`).

### 10.5 Our promises

- Eyebrow `Our promises`
- `<h2>` We never undercut your quote
- Text: “a-diy.com follows the same published minimum advertised price you do, so a homeowner can’t find your kit cheaper on our own site.”
- 6 icon items, each `<h3>` + text, with icon tiles bg `#E8F0EC`:
  - Prepaid card or ACH — “Pay at checkout. No credit applications, no invoices to chase. Tax-exempt with your resale certificate on file.”
  - Ships to the job site — “Crated curbside freight, US-wide, in 10–14 business days.”
  - We warranty the kit, you own the install — “A-DIY covers the kit: 5 years structural, 25 years on composite boards. You bill your client for labour and warranty your own installation. We never collect labour money.”
  - Weekly PayPal payouts — “Referral commissions clear once the kit is delivered and 30 days have passed, then go out by PayPal on the weekly run. $25 minimum.”
  - A minimum 15% margin — “On every Trade order, even during our sales. If retail drops, your price drops with it.”
  - Published minimum advertised price — “One price floor for every kit size. a-diy.com follows it too.”

### 10.6 Partner FAQ

- `<h2>` Partner FAQ
- Text: “Still unsure which track fits? Call or email us.”
- Links: `+1 (786) 358-2872` (`tel:+17863582872`) · `partners@a-diy.com` (mailto). **New email address: verify. It needs a global setting.**
- 8 `<details>` items (all closed). Each `summary` is **not** a heading here, unlike Financing.
  1. Who can join? — Referral: any A-DIY customer, influencer or affiliate with a US PayPal account. Trade: contractors, installers, landscapers and handymen with a US business.
  2. Do I need a contractor licence? — No. For Trade we ask for a registered business, a certificate of insurance with general liability, and a resale certificate. Referral needs none of these.
  3. How fast is approval? — Referral is instant. Trade is usually approved in minutes by an automatic check of your documents. If something can’t be confirmed, our team takes a quick look, usually within 1 business day.
  4. Who handles the installation warranty? — You do. A Trade partner sells and warranties their own installation. A-DIY warranties the kit: 5 years structural, 25 years on composite boards.
  5. How do payouts work? — Referral commissions clear once the order is delivered and 30 days have passed, then go out weekly by PayPal when you’re owed $25 or more. Refunded orders reverse the commission.
  6. How do Trade partners pay for kits? — Prepaid by card or ACH at checkout. There are no credit terms. Upload your resale certificate once and checkout drops the sales tax.
  7. Can Trade partners refer homeowners too? — Yes. Every Trade partner also gets a referral link, so you earn on homeowners who would rather build it themselves.
  8. Do I need to disclose that I earn a commission? — Yes. When you post, say you earn a commission, for example “#ad, I earn a commission”. The FTC requires it, and we give you the wording.

### 10.7 Final CTA

- Bg `#1B4D3E`, white text.
- `<h2>` Ready to partner with A-DIY?
- Text: “One application, about 5 minutes. Choose your track on the first step.”
- Buttons: `Apply now` (white fill) and `Partner login`.

### 10.8 CTA band

The global CTA band (“Not sure what your space needs?”) also appears directly after the green final CTA, giving two CTAs in a row. Confirm this is intended.

**Facts to verify** (all program terms): 8%, $300/$300, $25 minimum, weekly payouts, 30-day clearing, 15/18/20% tiers, $25,000/$75,000 thresholds, “minimum 15% margin”, MAP policy, “about 5 minutes”, “within 1 business day”, “approved in minutes”.

---

## 11. Data sharing opt-out — `page.data-sharing` (Shopify “Your privacy choices”)

Desktop 1440×1838. Phone 390×3716. H1 count: 1.

Sections:

1. `main`
2. `consultant_cta_banner_qfpJDQ`

### 11.1 `main`

- `<h1>` Your privacy choices: 56/72.8, **weight 400** (every other H1 is 700), centred, margin-bottom 40. Phone 34/44.2.
- Four paragraphs (18/32.4, 1400 wide; phone 360):
  1. “As described in our Privacy Policy, we collect personal information from your interactions with us and our website, including through cookies and similar technologies. We may also share this personal information with third parties, including advertising partners. We do this in order to show you ads on other websites that are more relevant to your interests and for other reasons outlined in our privacy policy.”
  2. “Sharing of personal information for targeted advertising based on your interaction on different websites may be considered "sales", "sharing," or "targeted advertising" under certain U.S. state privacy laws. Depending on where you live, you may have the right to opt out of these activities. If you would like to exercise this opt-out right, please follow the instructions below.”
  3. “If you visit our website with the Global Privacy Control opt-out preference signal enabled, depending on where you are, we will treat this as a request to opt-out of activity that may be considered a “sale” or “sharing” of personal information or other uses that may be considered targeted advertising for the device and browser you used to visit our website.”
  4. “If you would like to opt out of activity that may be considered a "sale" or "share," or "targeted advertising", please submit your email.” (margin-bottom 40)
- Note the mixed straight and curly quotes, verbatim. “Privacy Policy” in paragraph 1 is not a link in the wireframe.
- Form:
  - Email input with a floating label `Email`, name `opt_out_email`, 360×47, padding 15/50/15/15, Outfit 16, letter-spacing .4.
  - Border drawn as a 1px `rgba(18,18,18,.55)` ring.
  - Submit: a 44×47 icon button (arrow SVG, aria “Opt out of sale of data”, `name="pc--commit"`).
- This is Shopify’s built-in Customer Privacy page (the `pc--` markup is from Shopify’s privacy app). The theme provides the page template; Shopify supplies the text and form.
- **No success or error state is drawn.** Confirm whether the theme should style Shopify’s confirmation.

### 11.2 CTA band

---

## 12. Reviews, stats and claims that may be invented (owner to verify)

**Rating aggregate:**

- “4.8/5 Stars 1,865 Reviews” appears in the WhyADIY and ThankYou heroes.
- “4.8 · Based on 1,865 reviews · 5 stars 91% · 4 stars 9% · 3/2/1 stars 0%” appears in the reviews wall.
- Partners says “4.8/5 from 1,830 reviews”.
- **91%×5 + 9%×4 = 4.91**, not 4.8.
- The card counts (74 text, all 5★) do not support an AggregateRating on their own. Use the review app’s real totals for JSON-LD.

**Individual reviews:**

- **“MS” review**: the text says “I gave 4 stars because of the initial frustration” but the card shows ★★★★★.
- Size mentions that are not in the store’s size list (the wireframe’s price map has wood 6×12…16×28 and composite 12×12…16×28): “Wood Deck 16x32” (Paula Y.), “14x14 deck” (Patrick Mungovan). These are possibly custom orders; verify against the review source.
- The Partners quote is altered from Paula Y.’s review (§10.1).
- Source logos (Trustpilot / Google) are claims of provenance; each review must really come from that platform. Recommend importing from the review app (e.g. Judge.me or Trustpilot) instead of hand-entered metaobjects. If metaobjects are used, store `source`, `rating`, `author`, `title`, `product`, `body`, `photo`, `video` and `date`. **No dates are shown in the wireframe**; do not invent them.

**Numeric and marketing claims:**

- “30 to 50% less” / “30-50% less” / “save 30–50%”.
- “Assemble your deck in a few hours” / “Few Hours” vs “8–16 hours”.
- “3-5 Weekends” (Traditional DIY).
- “The World's First and Only Professional Grade Deck Kit”.
- “laser-cut”.
- “Every component is sourced and manufactured in the USA”.
- “legacy grade engineering”.
- “engineered for 15,000+ lbs”.
- “slopes up to 15°”.
- “15–17 inches off the ground”.
- “13 to 14 inches on centre”.
- “10–14 business days”.
- “We generally respond to all inquiries within one business day”.
- “Monday–Friday, 9AM - 5 PM EST”.
- Company details: “Laccoo Outdoors, LLC, 53 Knightsbridge Rd Suite 204, Piscataway, NJ 08854”.
- Phone 1 (786) 358-2872; support@a-diy.com; partners@a-diy.com.

**Financing figures:**

- “$205/mo” for the $4,899 12×12.
- Klarna 0.00–35.99% APR (WebBank), late fee “up to $7”.
- Shop Pay $150–$30,000, 0–36% APR, 3/6/12/18/24 months.
- “Affirm doesn't charge late fees”.
- Bank Deposit over $3,000, 7 business days.
- The $250 Reserve.
- Split 4/6/8.

**Prices:**

- Wood “From $3,699” / “$3,699.00”; Composite “From $5,700” / “$5,700.00”; Wood 12×12 “$4,899”.
- These are consistent with the wireframe’s price table but **must be checked against a-diy.com**. That host was blocked from this environment, so it was not verified.

---

## 13. Content-rule checks: full findings

| Rule | Result |
|---|---|
| “pre-cut” | **FAIL**: Partners hero (owner copy). Also 3 customer reviews (Holland A Mertell “pre-cut”; Cindy A. Siller and Danny “Precut”). FAQ uses “cut to size” and “pre-engineered”, “pre-sealed”: acceptable. |
| Composite colour = Amazon Grey only | **FAIL**: FAQ “Composite kits add a colour choice”. Image alts say “Dark composite deck”, “gray composite deck”: harmless, but align to Amazon Grey. |
| Footings = “Tuff Blocks” | **FAIL**: WhyADIY “deck blocks, sono tubes, or helical piles”; FAQ “adjustable pedestal feet”. FAQ General uses “Tuff Block foundation blocks” (singular “Block”: confirm the wording “Tuff Blocks”). |
| Wood species | About says “Our cedar is sustainably sourced” vs “Grade 1 Southern Yellow Pine” elsewhere: **conflict**. |
| Font Outfit only | **FAIL** in the Klaviyo form (Poppins-Klaviyo-Hosted / Arial). Everything else uses Outfit. |
| Palette | **FAIL**, see the list below. |
| H1 count | **PASS**: exactly one H1 per page, desktop and phone. A second `<h1>` string exists only inside the prototype script for the empty-cart state. Consultation `image_with_text_WPrWpk` uses two H2s for one heading (merge). Contact cards use H2 for small labels. |
| Heading order | WhyADIY multirow: row titles are H2 under the section H2, and the items are H3. Partners FAQ uses `<summary>` text without headings, while Financing uses H3. About material cards use two H3s per card. |

**Off-palette colours found** (excluding greys), with where they are used:

| Colour | Used on |
|---|---|
| `#1B4D3E` | Primary buttons (Talk to an Expert, Shop Now), Partners accent, video arrow hover, tab hover border |
| `#1E4D3B` | WhyADIY button bands, More Reviews, Read More |
| `#1D4333` | Contact submit |
| `#132E23` | Contact submit hover |
| `#143528` | More Reviews hover |
| `#3A6958` | SCHEDULE MY FREE CONSULTATION button, MODERN badge |
| `#426B58` | A-DIY column header in the comparison tables |
| `#2D5A43` | Contact card icon colour |
| `#0F2D22` | Financing headings |
| `#123426` | Financing hover |
| `#2B4F42` | Hover glow |
| `#968068` | CTA band text |
| `#9C7C5D` | About eyebrow |
| `#6B5A2E` | Financing eyebrows and Reserve chip |
| `#755845` | Consultation contact labels |
| `#7A5512` / `#FBF3E2` | Partners Trade chip |
| `#D2B48C` | CLASSIC badge |
| `#2B1C11` | Contact form heading and input text |
| `#3E261A` | Video arrow hover border |
| `#FFD773` | Klaviyo submit |
| `#0000EE`, `#0066CC` | Default link blue |
| `#00B67A`, `#73CF11`, `#FFCE00`, `#FF8622`, `#FF5023` | Trustpilot rating bars |
| `#4A4AF4`, `#FFA8CD` / `#0B051D`, `#5A31F4` | Affirm / Klarna / Shop Pay chips |
| `#FDECEA` / `#9C231B` / `#B3261E` / `#E8F3ED` | Contact form messages |

**Warm greys and creams** (acceptable as “soft grey”? confirm): `#F6F4F2` (main page bg), `#F4F3F0`, `#F5F3F1`, `#FAF9F5`, `#FAF9F6`, `#ECE8E4`, `#E5E3DD`, `#F4F5F2`, `#EEF3EF`, `#EDF3F0`, `#E8F0EC`, `#F2F7F4`. Body text colour is `rgba(18,18,18,.75)`; page bg `#F7F9FA`.

**Typos and inconsistencies** (left as-is in build, listed for the owner):

- About H2 “Effortless to Build.Built to Bring You Together.” (missing space).
- WhyADIY “Planning a deck requires time off work and away from family” (no period).
- Consultation table “Made to fit. Exactly” (no period).
- Rating bar “1 stars”.
- Comparison cards “barefoot Friendly” (lower-case b; rendered capitalised by CSS) and a hidden “maintenance” badge (opacity 0).
- Contact/FAQ “Monday–Friday” (en dash) vs “Monday-Friday” (hyphen); “9AM - 5 PM” spacing.
- Phone formats: “1 (786) 358-2872” vs “+1 (786) 358-2872”; `tel:17863582872` vs `tel:+17863582872`.
- “World's” and “Let's” use straight apostrophes; most other copy uses curly ones. Mixed quote styles in DataSharing.
- British spellings on a US site: “colours”, “centre” (FAQ); “labour”, “neighbour”, “licence” (Partners); “cancelled” (Financing).
- Consultation and WhyADIY tables put the columns in different orders (CONTRACTOR before Traditional DIY on Consultation). Consultation headers are upper-case “CONTRACTOR” but “Traditional DIY” is mixed case.
- Contradiction: About “No Tools, No Guesswork … If you can use a wrench” vs “a standard drill” (WhyADIY step 4, FAQ).
- “TAG US @decks” (handle placeholder?).
- Financing Affirm card has no description text.
- Shipping: FAQ “We ship nationwide across the United States” vs Financing “continental US” vs SpecMedia (Alaska and Hawaii unavailable).
- Customer-review typos (e.g. “Greta consumer service”, “They customer support it's great”, “there way”, “all ready”, “rod iron”, “DONAWA FLOWLER”, “Steven hall”, “karen”, “jeb”, “richard”) are real quotes: do not edit.

---

## 14. Forms: summary

| Form | Page | Shopify mechanism | Fields | Required | Error copy | Success |
|---|---|---|---|---|---|---|
| Contact | Contact | `{% form 'contact' %}`, Dawn contact form; posts to the store’s support inbox | Name (`contact[Name]`), Email (`contact[email]`), Subject (`contact[Subject]`), Message (`contact[body]`) | Spec: email only. Prototype: all | Spec: “Please adjust the following:” + reason, email box marked. Prototype: “Please fill in the marked fields.” | “Thanks for contacting us. We’ll get back to you as soon as possible.” (form resets) |
| Project / consultation | Consultation | **Klaviyo embedded form** (form-ID setting or app block); redirect to the thank-you page | First Name, Last Name, Phone Number (+country), Email, project type (3 options), purchase timeframe (4 options), Additional Comments | marked by Klaviyo (not drawn) | Klaviyo | Redirect to `page.consultation-thank-you` |
| Newsletter | footer (all pages) | Klaviyo | email | yes | Klaviyo | Klaviyo; NewsDone/NewsEmpty artboards in group 2 |
| Data-sharing opt-out | DataSharing | Shopify Customer Privacy (built-in page) | Email (`opt_out_email`) | — | not drawn | not drawn |
| Partner apply / login | Partners | external partner portal (link settings) | — | — | “Not signed in: the sign-in screen comes first.” | — |

---

## 15. Proposed sections, blocks and metaobjects

**Templates (all JSON):**

| Template | Sections |
|---|---|
| `page.why-a-diy.json` | image-hero, text-comparison, multirow, rich-text, steps-image, rich-text, comparison-table, video-carousel, photo-gallery, reviews-wall, material-selection, cta-banner |
| `page.reviews.json` | reviews-wall (heading level h1, button off, no limit), cta-banner |
| `page.consultation.json` | image-hero, image-with-text (video), multicolumn, consultation-form, video-carousel, multicolumn, comparison-table, photo-gallery, reviews-wall, rich-text, faq-tabs, cta-banner |
| `page.consultation-thank-you.json` | image-hero, kit-comparison-cards, cta-banner |
| `page.contact.json` | rich-text (h1), contact-cards, contact-form, rich-text, cta-banner |
| `page.faq.json` | rich-text (h1), contact-cards, faq-tabs (heading off), rich-text, kit-comparison-cards, cta-banner |
| `page.about.json` | image-hero, image-with-text (icon list), material-selection, cta-banner |
| `page.financing.json` | split-hero, payment-options, data-table, numbered-steps, faq-accordion, cta-banner |
| `page.partners.json` | partner-hero, partner-tracks, partner-steps, data-table (tier rows computed from a product price), icon-grid, faq-accordion (summary-only variant), cta-banner (green variant), cta-banner |
| `page.data-sharing.json` | main-page (Shopify privacy content), cta-banner |

**Key section settings and blocks:**

- **`image-hero`**
  - Settings: desktop image, mobile image, overlay opacity, height (720 / 560 / 519.75), content alignment, mobile heading size, heading level (h1/h2).
  - Blocks: `eyebrow`, `rating` (image_picker for stars + text; or render from the review app), `heading`, `text`, `button` (label, link, style).
- **`rich-text`**
  - Settings: background, padding top/bottom (desktop and mobile), heading level, alignment.
  - Blocks: heading, text, button.
- **`cta-banner`**: heading, text, button label, button link (default `#chat`), colour-scheme choice.
- **`contact-cards`**: blocks `card` with icon (image_picker), title, hours text, rich text with link. The phone and email values should come from `settings.phone` / `settings.email` with an override.
- **`contact-form`**: heading, intro text, field labels, button label, required-fields option, error/success text (or locales).
- **`consultation-form`**: heading, rich text, contact rows (blocks: icon, label, value, link type chat/email/tel), form heading, Klaviyo form ID, disclaimer rich text.
- **`faq-tabs`**: heading (optional), list of `faq_category` metaobjects, background, one-open-at-a-time toggle. Emits FAQPage JSON-LD.
- **`faq-accordion`**:
  - Settings: heading, text, button (opens chat), list of `faq_item` metaobjects, “first item open” toggle, icon style (+/− vs chevron), question as H3 toggle.
  - Used on Financing and Partners; also RV, State and City.
- **`reviews-wall`**:
  - Settings: heading, heading level, summary on/off, card limit, “More Reviews” button.
  - Data: list of `review` metaobjects, or a review-app block.
  - Summary values from a `review_summary` metaobject or the app. **Do not type them.**
- **`material-selection`** / **`kit-comparison-cards`**: product pickers (price from `product.price_min`), per-card badge, overlay title, description, feature list blocks (icon + label), button labels, and toggles for the compact variant.
- **`comparison-table`**: header logo (image_picker), column labels, row blocks (4 cells each), mobile horizontal drag-scroll.
- **`data-table`**: column headers + row blocks. A Partners tier variant computes the price from a chosen product variant × (1 − discount).
- **`payment-options`**: card blocks (chip label, chip colour from a palette select, eyebrow, heading, text, link label, URL).
- **`video-carousel`**: video blocks (`video` setting, poster from the video preview image).
- **`photo-gallery`**: image blocks, group size 7, load-more label; lightbox.

**Metaobjects:**

- `faq_item` (question, answer rich text)
- `faq_category` (name, items)
- `review`:
  - `author`
  - `rating` (1–5)
  - `source` (Trustpilot / Google / other)
  - `title`
  - `product_label`
  - `body` (multi-line)
  - `photo` (file)
  - `video` (file)
  - `type` (text / image / video)
  - `image_alt`
  - `date` (optional, real only)
- `review_summary`: average, total, percentage per star. **Or use the review app.**
- `partner_tier`: name, discount %, threshold, includes.
- `financing_option`: optional, for the cards and the compare table.

**Global settings (settings_schema):** phone (display + tel), support email, partners email, business hours text, chat launcher selector, partner-portal URLs (apply, login), Instagram handle (for “TAG US”), rating summary (if no app).

---

## 16. Phone differences: summary

- All pages keep the same section order and copy. Only the header and footer are swapped (HeaderM / FooterM).
- **Hero:** different mobile image (needs a mobile image_picker), drawn as 3 stacked tiles in a 550px strip. H1 sizes vary by page: 28, 26, 34, 34 (WhyADIY, Consultation, ThankYou, About). Contact/FAQ title H1 34/44.2. Reviews H1 25/32.5. Financing H1 40/42.4. DataSharing H1 34/44.2 (weight 400).
- **Standard H2 sizes:** 40/52 becomes 28/36.4 (some 28/33.6). The CTA band H2 is 28/36.4 centred.
- **Containers:** 20px side margin + 50px padding becomes 15px padding (360px content). Vertical padding is reduced by roughly 25% (36→27, 52→39, 80→60, 120→64).
- **Grids:** contact cards, multicolumns, text-comparison, material cards and multirow stack into one column.
- **Horizontal scrollers:** the comparison cards (custom scrollbar with a “Scroll thumb”). The comparison tables (WhyADIY and Consultation drag-scroll; Financing `overflow:auto`).
- **Partners tier table:** becomes cards with inline labels.
- **Reviews wall:** single column, all 103 cards (~45,000px tall).
- **FAQ tabs:** padding 8/20 and the tabs wrap.

---

Appendix A follows: the reviews wall card list, verbatim.

## Appendix A: Reviews wall content (Reviews page, 103 cards, in wireframe order)

Cards appear in this order in `verified_reviews_wall_new_A44Cdr` on Reviews/MReviews. WhyADIY and Consultation use the same wall minus 3 text cards (Victor Ainza, Jan-nio J., It’s Me) and 1 image card (“Customer comment thread about an A-DIY deck order”); Vicente B. has no Read More there. Video cards (21) are not listed individually: each is a vertical video (src + poster) with a play button and mute badge, no text. Text is verbatim, including customer typos (do not correct). Stars are all ★★★★★ (5).

| # | Type | Name | Source logo | Title / product line | Read More | Text |
|---|---|---|---|---|---|---|
| 1 | Image (screenshot) | | | | | alt: “Customer comments praising the quality of an A-DIY deck kit” |
| 2 | Image (screenshot) | | | | | alt: “Customer comment about assembling an A-DIY deck in a weekend, with photo” |
| 3 | Text | Victor Ainza | Trustpilot | Backyard went from blah to WOW!!! | yes | My wife and I wanted to make better use of a portion of our backyard and transform it into something both practical and enjoyable. To create more usable space facing our swimming pool, we decided to remove a built-in grill island that I had constructed in the early 2000s. This opened up the area and gave us the opportunity to create a true outdoor living and entertainment space rather than simply maintaining a patch of grass. After many discussions about our vision for the space, we decided on a wood deck topped with a pergola. Our goal was to create a dedicated entertainment and relaxation area overlooking the shallow end of the pool, where family and friends could gather and enjoy the outdoors. As with any project I take on, I devoted a significant amount of time to research. I reviewed hundreds of photos, studied landscaping concepts, compared deck designs, and explored numerous options before making a decision. After extensive evaluation, I chose A-DIY as the deck provider for several key reasons: competitive pricing, the kit-based assembly system, the warranty, and the fact that the product was engineered by professionals. I was particularly impressed by the thoughtful design. Everything arrived pre-measured, pre-cut, pre-drilled, and complete with all the necessary hardware, making the process incredibly efficient. The ordering process was straightforward and user-friendly. I reviewed the available layouts and dimensions, selected the design that best suited our space, and was pleasantly surprised to receive a discount as well. A few weeks after placing the order, three pallets of materials arrived. I reviewed the plans and overall design concept with my handyman so he could fully understand the intended look and layout. He was immediately impressed by the quality of the materials and confidently stated that the deck could be assembled in days rather than weeks. He was absolutely right. The entire project took approximately eight days to complete. Along the way, we incorporated a few custom touches, including a built-in step and wrap-around skirting to prevent animals from nesting beneath the deck. Since completing the deck and pergola, we've hosted several gatherings with family and friends. The feedback has been overwhelmingly positive: “Oh my God, that's beautiful!” “That came from a kit?” “It took less than 10 days to build?” “This looks like something you'd see at a resort!” My wife and I couldn't agree more. We are absolutely thrilled with our decision to choose an A-DIY deck. From the initial consultation and material selection process to delivery and assembly, every aspect of the experience exceeded our expectations. As an engineer myself, I have a deep appreciation for good design and thoughtful execution. The engineering, material quality, packaging, instructions, logistics, and overall assembly process reflect a tremendous amount of planning and attention to detail. Kudos to the entire A-DIY team, from the designers and manufacturing staff to the shipping and customer service teams, for creating such an exceptional product. The finished deck has completely transformed our backyard. Not only does it look incredible, but with the durability of the Trex materials, we're confident it will provide years of enjoyment and stand the test of time. Thank you, A-DIY, for delivering an outstanding product, a seamless ordering experience, and excellent customer service. We couldn't be happier with the result. |
| 4 | Image (screenshot) | | | | | alt: “Customer comment thread about an A-DIY deck order” |
| 5 | Image (screenshot) | | | | | alt: “Customer review recommending A-DIY with a photo of their finished deck” |
| 6 | Image (screenshot) | | | | | alt: “Customer review describing a great A-DIY deck buying experience, with photo” |
| 7 | Image (screenshot) | | | | | alt: “Customer comment thread asking about an A-DIY deck” |
| 8 | Image (screenshot) | | | | | alt: “Customer comment thanking A-DIY, with a photo of their gray composite deck” |
| 9 | Text | FRANK | Trustpilot | ★★★★★ | yes | Every board is clearly marked for quick assembly. The fitment was good, impressed with the strength of the deck.Overall appearance was excellent. |
| 10 | Text | Jan-nio J. | Google | Pressure treated - 12 x 18 | yes | Absolutely love it! The experience has been exceptional, and I’ve already recommended it to several friends. It’s always a pleasure to support a service that truly delivers quality and excellence. |
| 11 | Text | It’s Me | Trustpilot | I would highly recommend this company | yes | I would highly recommend this company. I ordered the 12x12 deck and with the easy instructions I was able to build the deck by myself in a day. I’m already looking into another deck. |
| 12 | Text | Mary O. | Google | Wood Deck - 12x12 | yes | I’m a 62yr old nurse. I put this together by myself . The instructions are wonderful. I feel blessed to have this space for rest and relaxation. |
| 13 | Text | Rob C. | Google | I did it myself | yes | I recently built my own deck kit from A-DIY, and the experience was beyond my expectations! I’m not a DIY expert by any means, but the instructions were incredibly user-friendly, and all the materials arrived securely packaged and ready for assembly. The most impressive part? I didn’t have to hire a contractor! The assembly process was smooth, ... |
| 14 | Text | Paula Y. | inline SVG badge (unnamed) | Wood Deck 16x32 | yes | Deck was perfect. My landscapers installed it and one of them happens to be a framer by trade. He was impressed by how it went together rather quickly. It took them about 2 hours to put together. Whereas if they would have built it from scratch would have taken a full day. He said he would recommend this deck if anyone was looking to have one built. That speaks volumes! I am glad I found your company and I will recommend that people purchase this item from you if they are looking for a deck. And just as advertised with all the bits and pieces that went to put it together. Everything was there and everything went smoothly. I couldn't be more pleased! |
| 15 | Text | John Taylor | Trustpilot | ★★★★★ | yes | A great product well put together will definitely refer you to other people and I might buy an extension for another 12 x 12 platform to go off the one I have. Thank you so much for a great product. |
| 16 | Text | Darrell | Google | Everything was as Promised | yes | Everything was as promised with the quality and ease of putting pieces together. The delivery personnel were very courteous and professional. |
| 17 | Text | Arick Hedin | Trustpilot | ★★★★★ | no | They worked to create my custom size. |
| 18 | Text | Steven hall | Trustpilot | ★★★★★ | yes | Quality, PROFESSIONAL service, Quality materials...I even had extra pieces 👏 👌...PROFESSIONAL and timely delivery |
| 19 | Text | Thomas | Trustpilot | Very Impressive Deck | yes | I’m just the person to prove this product is foolproof. Very easy to follow and build. I highly recommend using A-DIY. They are easy to work with and they use a great carrier in Estes. |
| 20 | Text | Lori V. | Google | Composite Deck - 12x12 | yes | We are so proud of our deck! We saved a ton of money by building it ourselves, giving us a sense of accomplishment. Thanks to A-DIY, the directions were easy to follow and materials well packed and arranged. We have been able to enjoy sitting out with a drink and have had a family gathering all ready. |
| 21 | Text | Vicente B. | Google | Great Product | yes | Great product and the customer support is the best . Went out of there way to make sure everything was right . |
| 22 | Text | MS | Trustpilot | I'm going to be totally honest | yes | I'm going to be totally honest. The end result makes me so happy. My deck is beautiful and sturdy but the installation was frustrating.A shout out and big appreciation to Jay. Once she escalated my problems to upper management, they were resolved and I was a very happy customer. When a business explodes like A-DIY did, some manufacturing oversight gets lost. They promised they were going to do better. Their product is fabulous. My husband and I did not kill each other during installation so that is a big plus. I gave 4 stars because of the initial frustration. The finished deck is perfect. |
| 23 | Text | DONAWA FLOWLER | Trustpilot | ★★★★★ | yes | Directions were good with the addition of the app. Everything lined up and it looks great. The quality is good. |
| 24 | Text | MARTIN | Trustpilot | Very easy | no | Very easy, quality wood. Very, very good customer service. |
| 25 | Text | Gary Fagan | Trustpilot | Very nice deck. 16x16 I put together myself. Great product. | no | It was a lot cheaper and of the best quality. THANK YOU! |
| 26 | Text | Steven hall | Trustpilot | ★★★★★ | no | professional, quality 👌 👏 materials |
| 27 | Text | Charly M. | Google | Customer support is great! | no | They customer support it's great, I had a little issue and they helped me to get it done right away! Thank you! |
| 28 | Text | Andrea M. | Trustpilot | ★★★★★ | yes | The deck materials were delivered and there was no damage. Nice looking boards and easy to assemble. A little disappointed that 6 divider boards were missing and had to wait 2 weeks to get them to finish assembly, but pleased nonetheless. |
| 29 | Text | Nader Sharif | Google | Just finished building our 16x20 deck… | yes | Just finished building our 16x20 deck and I couldn’t be happier with the experience from start to finish. Everything we needed came in the kit, even the bit for the impact driver. The only thing we had to supply was the screw gun or impact driver itself. The deck turned out solid and all of the wood arrived in excellent condition. |
| 30 | Text | William Vasalofsky | Trustpilot | ★★★★★ | yes | Overall the project came together but I did a lot of research on building decks before building this deck and I was looking for areas where it said to level the foundation or make sure the whole project was square before moving from one step to another but I felt the directions lacked those caveats. I built the deck for about 2 hours a day after work in the hot sun and between heat exhaustion, heavy beams, and just being a little sick it took about 10 hours or would have if not taking the occasional day off |
| 31 | Text | John Moreau | Trustpilot | ★★★★★ | no | I got a great quality deck kit at a great price. Assembly and directions were easy to follow. |
| 32 | Text | Daniel Gifford | Trustpilot | Great product! | yes | The ease of ordering my new deck, the cost was in line with my budget. The staff was professional and answered all my questions. |
| 33 | Text | Anthony V. | Google | Wood Deck 12x12 | yes | The deck itself seems to be good quality and once I got the footings in place went together pretty easily. Yes, all and all I would definitely recommend this kit. Happy building peeps!!! |
| 34 | Text | Travis Ramsdell | Trustpilot | ★★★★★ | yes | The customer service from day one was great. I had not seen the specific size deck I wanted so reached out and the team was very responsive and said it wasn't a problem at all accommodating the size I needed. Absolutely everything needed came with the kit. I didn't need to get anything extra. The build process could not have been simpler. |
| 35 | Text | Charlene Vallee | Trustpilot | ★★★★★ | yes | The deck expert answered all my questions. I was able to track my order easily. When it arrived there was one cracked board. I took a picture and responded to the email they sent asking if the order had arrived in good condition. I received my new board within a week. The quality of the wood was outstanding! The instructions are clear and all the pieces are clearly marked. We have already highly recommended ADIY to our friends. We will be putting it together next week and are beyond excited! |
| 36 | Text | Tal D. | Google | Very easy to assemble. | no | Very easy to assemble! Greta consumer service!! The price was great! Highly recommend! |
| 37 | Text | David Owens | Trustpilot | Easy build 12x12 pressure treated deck | yes | I bought a 12x12 pressure treated deck. Great company communication throughout. All materials come packaged in a crate. The material is packaged in order of use as you take from the top, allowing us to time our build over several evenings without having lumber scattered across the yard and remaining protected in the crate. Instructions are clear and there’s also an online step by step video guide. I’m not a construction oriented individual, but my wife and I put it all together (including site prep) in four evenings. About 16 hours, including beer breaks - and it still came out level and great looking. We put a sauna on it and now it’s our favorite place in the yard. Easy, painless, cost effective. I am planning on a second deck and will use A-Diy again. |
| 38 | Text | BILLI-JO S | Trustpilot | 16 x 28 grey composite deck | yes | I ordered the 16 x 28 composite deck in grey, with 39 inch risers, for my front porch. It went together very well. I love it. I am so happy with it that I ordered another 16 x 28 for my back porch. The front is finished except the gazebo and rod iron railings ( which will be later). The back porch is almost finished, and I ordered another smaller deck for my sliding glass door. 5 star. |
| 39 | Text | Michael B. | Google | Composite Deck 16x20  | yes | Great service with a real effort towards the customer. Can’t complain a bit. I loved the approach of “here is what we understand and how we are proceeding, if this doesn’t work for you please let us know, no need to get back with us if everything is ok”. I missed a call or two along the way and this was the approach taken. Information provided in the messages was detailed so I was well informed, I had the opportunity to make a correction if necessary and if all was good then there was no need to follow up. I hate when companies just say to call them back with no info and it was something completely trivial and wasting my time. The A-DIY approach was PERFECT for me as it progressed the order and I was fully informed even if I missed the call. |
| 40 | Text | Cindy A. Siller | Trustpilot | ★★★★★ | no | Precut and color coded pieces were extremely easy to work with. Good quality material. |
| 41 | Text | Monica W. | Google | I absolutely love my deck | yes | I absolutely love my deck. From the start, the A DIY team was super helpful. They gave me great advice on what size would work best for my space and made the whole process really smooth. The kit arrived in about 10 days, packaged securely in a solid case. One of the parts looked a little damaged, so I reached out and they sent me a replacement t... |
| 42 | Text | Steven M. | Google | Coming along great! | yes | I am almost done assembling the deck kit. I had to stop in between and give a review and share my progress, as I was so surprised by how easy the process has been so far. My wife cant believe that I am able to build a deck myself :). Thank you A-DIY. |
| 43 | Text | David Owens | Trustpilot | ★★★★★ | no | Good communication. Easy construction with clear instructions. Looks good, functions great. |
| 44 | Text | Megan | Google | I am glad I found your product | yes | I am a single mom to a 12 year old autistic son. I work full time and am always strapped for time and resources. I got this deck up myself! I am glad I found your product. |
| 45 | Text | Ryker Walker | Trustpilot | Great company, great quality | yes | The customer service from the start was useful and very thorough. I needed to see if my space would be a good match for the kit and was guided through the process. And, yes it works and it looks great. The instructions were clear and straightforward. |
| 46 | Text | Chris Gilligan | Trustpilot | It went together so easily and nothing… | yes | It went together so easily and nothing was missing. Great quality and satisfying experience.Looks perfect in its place. |
| 47 | Text | karen | Google | It's done | no | Cant wait for the grandkids to enjoy it now! |
| 48 | Text | Beth | Trustpilot | Can be built by one person | yes | As a 61-year-old retiree, I was able to assemble my 12 x 24 composite deck completely by myself (on a compound slope, no less). This is a credit to their design team's ability to make the build process nearly "Lincoln Log" esque. The fit was spot on for the most part, and only minor adjustments were needed. Typical of any large construction project. I came up short of a few composite screws and plugs, but their customer service quickly sent me the missing parts. They even reimbursed me for one board I had to replace due to warpage. I saved enough money by doing it myself, it was like getting the hot tub I put on it for free. |
| 49 | Text | Marina | Trustpilot | ★★★★★ | yes | I had a fantastic experience from start to finish and can highly recommend this company. The whole process was smooth, professional and stress free. Customer service was excellent, always available, even after the initial purchase and delivery. That level of support really made a difference. The delivery was also great. Everything arrived exactly as expected and in perfect condition. Most importantly, the deck looks amazing. It was fairly easy to install, being this my first ever big DIY project (never used a drill and never worked with wood before). I am extremely happy with the final results and would definitely recommend them to anyone looking for quality products and outstanding service. |
| 50 | Text | Andre Huggins | Trustpilot | Great service all around! | yes | From start to finish the service was great. I was constantly updated on the status of my order and it was delivered on time. All parts were there and no damage. |
| 51 | Text | Alexa Luria | Trustpilot | 10/10 recommend | no | It’s amazing. So easy and quick to put together, super efficient, amazing quality. 10/10 |
| 52 | Text | Patrick Mungovan | Trustpilot | 14x14 deck | yes | The deck came beautifully packaged and all in great shape. I printed the instructions and read them a couple times and then we started the process of putting everything together. The instructions were spot on and every piece fit perfectly. It was so easy to build…just like a Lego set. I highly recommend A-DIY! I wish I could add photos but it won’t let me |
| 53 | Text | richard | Trustpilot | ★★★★★ | no | It saves me a lot of time putting it together. |
| 54 | Text | Henry G. | Google | I love my deck | no | I love my deck, thanks A-DIY. |
| 55 | Text | Sandra | Trustpilot | It will take two people, but so worth it. | yes | The communication was great during the order and shipping process. The boards were cut perfectly and once we found the video instructions it was fairly easy to assemble. You will need 2 people to assemble the base, but one person can easily finish the top and skirt boards. I also used a sealant because I live in Florida and summers are wicked. It took quite a while to receive my kit, but they updated me quickly when I made inquiries. I have a gravel driveway. The driver chose to wait until the end of the day, to unload my crate so that he could back down my driveway and not leave it sitting on the curb. I really appreciated that. He was gracious and did the best he could to get it as close to the site as possible. The deck is amazing. I love using it. I put a protective pad under my firepit and plan on using it until it gets too hot. 12' X 12' is large enough for 4 Adirondack chairs, 2 footstools, 2 small tables and a small square firepit. |
| 56 | Text | Imran K. | Google | I am far from a handyman | yes | I am far from a handyman but the wife wanted a deck in the backyard and I couldn’t see myself dishing out $20,000 for someone to come build it for us. I ended up seeing an ad for this company and was blown away by the price and ease of install. 2 of our neighbours ended up ordering as well! |
| 57 | Text | jeb | Trustpilot | It comes together | yes | The quality of the material was not compromised and customer service stepped up for a few pcs. that were damaged. |
| 58 | Text | Holland A Mertell | Trustpilot | A good project that I did myself. | yes | What made it a project that I could do myself is that everything and the box beams were pre-cut and partially assembled. The step by step instructions left very little guesswork. I think almost anyone could build from one of these kits. The only part that took experience or knowledge beforehand was leveling the locations of the footing pads |
| 59 | Text | Chad | Trustpilot | Easy peasy | no | Easy to follow the steps to install. The customer service team was great as well. |
| 60 | Text | Kayla Zsilavetz | Trustpilot | ★★★★★ | yes | We built a full 16x20 deck in one weekend with the A DIY kit. Just me, my wife, and a drill. No contractors, no measuring, no guessing. Every single piece was labeled, organized, and easy to follow. The best part? It goes together like legos for adults. We saved thousands doing it ourselves and actually enjoyed the process. Well… most of it. These kinds of projects definitely test your marriage 🤣🤣 The instructions were clear, the kit was complete, and the results look like something we waited months for… but we built it ourselves. I’ve never seen a DIY product this well thought out and user-friendly. If you want a deck fast and don’t want to deal with contractors, this is it. We are blown away. Thank you for giving us our favorite space in our new home. |
| 61 | Text | Rick H | Trustpilot | Deck went together easy and looks great | no | The deck went together easily and looks great. Had one little issue and A-DIY made it right fast. |
| 62 | Text | Danny | Trustpilot | ★★★★★ | no | Precut lumber is amazing and makes for fast assembly. |
| 63 | Text | Roy M. | Google | Love mine, Getting another for my parents! | yes | I love my composite deck. The Amazon grey color is beautiful. The assembly of the kit is very easy. Just purchase another one for my parents house. |
| 64 | Text | Greg P. | Google | Lego! | yes | All the pieces fit together like lego. At first I was sceptical, but once I started assembling the deck, everything came together so seamlessly. I was able to add railings and a step to the deck myself. This is a great product and absolutely love the customer support team. |
| 65 | Text | charles | Trustpilot | ★★★★★ | no | The price was great and the delivery time was great. Will look great once I get it installed. |
| 66 | Text | John H. | Google | Love my Deck! | no | Easy to assemble and love my deck. |
| 67 | Text | Gee A. | Google | Customer support is great | yes | My spouse &amp; I built this A-DIY 12 x 16 deck for our Airstream. It took as about 8 hours, that includes level the ground. Customer support is great. |
| 68 | Text | eric chambers | Trustpilot | Was a fun project | yes | It was a fun project! I'm no carpenter by any means! I've always wanted a deck for my small backyard but 10s of thousands of dollars will never be in my budget. My 93 year old grandmother stays with me and now she can walk comfortably out the back door and enjoy the outside gathering. My friend and I put it up in a day and a half. We raised it from its designed height and built steps. Everything was in the neatly organized crate!! I didn't see a single board! My friend and I had fun and my Grandma was over the moon. Just need Deck railing and possibly a pergola. The price was right!! |
| 69 | Text | Timothy G. | Google | Composite Deck 16x16 | yes | This is the only way to go if you're considering replacing your old deck. High quality materials delivered to your home. Comes with everything you need and is pretty easy to construct. I love mine! |
| 70 | Text | Cindy S. | Google | Composite Deck 12 x 12 | yes | I loved the pre-cut and pre-measured pieces to this deck. I feel it's very good quality. The color coating of the parts was very helpful. |
| 71 | Text | David O. | Google | Wood Deck 12 x 12 | no | Easy |
| 72 | Text | Chris G. | Google | Composite Deck Kit 12x16 | no | Super easy and awesome quality |
| 73 | Text | Cheryl G. | Google | Wood Deck 12x18 | no | Great product. Awesome quality. |
| 74 | Text | Ryker w. | Google | Wood Deck 12x18 | no | Beautiful, easy, one weekend job! |
| 75 | Image (screenshot) | | | | | alt: “Customer review with four photos of their finished A-DIY deck” |
| 76 | Text | Scott H. | Google | Wood Deck 12x20 | no | Went together real easy. Plans were easy to follow. |
| 77 | Text | Shane M. | Google | Wood Deck - 6x20 | yes | Ordering was easy, shipping took a little longer than originally expected, but wasn't an issue. The materials were well packed and protected, assembly was easy. I was able to assemble a 6' x 20' deck myself in a day. Highly recommended. |
| 78 | Text | Keith W. | Google | Wood Deck 12x18 | yes | The deck turned out great. I built it on my own and added a few small custom touches, like stairs and supports for a future pergola. The overall process was pretty straightforward, and I didn’t have to worry about the engineering side of things. All in all, it took about five days, including staining and building the pergola. |
| 79 | Text | Debra N. | Google | Composite Deck - 16x20 | no | Great product. Looks beautiful! |
| 80 | Text | Frank M. | Google | Wood Deck - 12x12 | no | As easy to assemble as advertised. Nice fitment. Friends have complimented on it. |
| 81 | Text | Brian H. | Google | Wood Deck Kit - 12x12 | no | We love the finished product and will be using it for years to come. |
| 82 | Text | Steven S. | Google | Composite Deck - 12x18 | yes | I have been very satisfied with the quality and structure of this deck. I would definitely recommend it to anyone looking to upgrade their backyard! |
