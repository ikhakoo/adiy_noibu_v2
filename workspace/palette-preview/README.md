# Palette preview: build the wireframe colours 1:1, or map them to the brand palette?

This preview is for decision **A1** in `../analysis/99-decisions.md`. The brand rule allows Outfit, **#194636**, white, soft greys and **#EFF9F5**, and says "no new colours". The wireframe uses about 40 colours outside that set. The images here show the same boards twice: as the wireframe is now, and with every off-palette colour replaced by its suggested mapping.

## Files

| File | What it is |
|---|---|
| `out/<Board>-compare.png` | **Look at these.** Left: the original (`shots/<Board>.png`). Right: mapped to the palette. Scaled to at most 1600px wide. |
| `out/<Board>-mapped.png` | The mapped render at native width (1440 or 390), the same size as `shots/<Board>.png`. |
| `out/contrast.md` | WCAG check for each board: failures, the collisions the preview fixed, and colours still off-palette. |
| `out/report.json` | The same data, machine-readable. |
| `out/mapping.json` | The exact hex → role → target table that was applied. |
| `render-mapped.js` | The script. |

Boards: Main, MMain, ProductWood, MProductWood, State, Reviews.

## Re-run

```sh
cd /home/user/wireframe
export NODE_PATH=/opt/node-tools/node_modules
node palette-preview/render-mapped.js                    # the six boards above
node palette-preview/render-mapped.js MState Contact     # any other boards
MAP_ERRORS=1 node palette-preview/render-mapped.js       # also map the error reds to #194636
```

`render-mapped.js` is a copy of `tools/render.js`. It is not imported, because `render.js` runs as soon as it loads. It serves files offline in the same way, using `tools/dc-runtime.js`, the Outfit fonts and the grey image placeholders. Nothing in `tools/` was changed.

After the board settles, the script adds these steps in the page:

1. **Recolour.** It walks every CSS rule (including `@media`, `:hover` and `::before`), every inline `style` and every SVG `fill`/`stroke`/`stop-color` attribute, and replaces each listed colour. Alpha is kept, so `rgba(43,79,66,.6)` becomes `rgba(25,70,54,.6)`. The target depends on the property's role: **bg** (background, gradients), **text** (`color`), **border** (borders, outlines, shadows) or **fill** (SVG).
2. **Text on dark.** Text whose colour was off-palette and that now sits on a dark band gets the "on dark" target, white at 85%. Text whose *background* was changed by the mapping and that now fails contrast on a dark band gets white at 75%. This covers the footer's grey text once the black footer turns #194636.
3. **Collisions.** A box that stood out from its backdrop before mapping, but blends into it afterwards, gets a minimal fix so the preview stays readable. Each fix is listed in `contrast.md`:
   - a button: inverted (white with #194636 text on dark; #194636 with white text on light)
   - a small chip: #EFF9F5 with #194636 text and a 1px #194636 outline at 25%
   - a divider: #194636
   - a card: 1px #E0E0E0 outline (white at 18% on dark)
4. **Audit.** It runs a WCAG contrast check before and after mapping, then scans for any computed colour that is still off-palette.

## Mapping table used

Targets by role. "On dark" applies to text that ends up on a #194636 band.

| Family | Wireframe hex values | bg | text | text on dark | border | SVG fill |
|---|---|---|---|---|---|---|
| Alternate dark greens | #1B4D3E #1E4D3B #1B3D2F #3A6958 #396958 #426B58 #2D5A43 #1D4333 #3F7B6B #2C594D #1B4332 #12352A #22513F #0F2D22 #2B5A49 #17603F | #194636 | #194636 | white 85% | #194636 | #194636 |
| Hover / glow greens | #123327 #123426 #143528 #132E23 #0D261D #122B21 #2B5244 #2B4F42 | #194636 | #194636 | white 85% | #194636 (glows keep their alpha) | #194636 |
| Light green tints | #EDF3F0 #EEF4EE #E3EDE8 #E8F3ED #EEF6F2 #EEF3EF #EEF3F0 #E8F0EC #F2F7F4 #EAF3EF #F0F8F5 #D7E3DD #DEE9E0 #E3E8E5 #F3F5F4 #CFD9D3 #CFE0D8 #C2DDD6 #9FE0C0 | #EFF9F5 | #194636 | white 85% | #E0E0E0 | #EFF9F5 |
| Saturated mints / focus ring | #7FB39F #9FC2B3 #7ECFB5 | #EFF9F5 | #194636 | white 85% | #194636 | #194636 |
| Near-blacks | #292A29 #1E1E1E #1C1D1A #1A1D1A #232723 #2E332E #20221D #1B201E #1C1B18 #18201C #1C2620 #111810 #1C1C19 | #194636 | #121212 | white | #194636 | #121212 |
| Pure black #000 | #000000 | #194636 (opaque backgrounds only: footer, black buttons) | kept | kept | kept | kept |
| Warm off-whites, light | #F5F3EE #F2EEE9 #F7F5F3 #F0ECE8 #F6F4F2 #F4F3F0 #F5F3F1 #FAF9F5 #FAF9F6 #F4F5F2 #F2F1F0 #FBF6F0 #FBF3E2 | #F7F9FA | #6F6F6F | white 85% | #E0E0E0 | #E0E0E0 |
| Warm off-whites, mid | #EEEAE4 #ECE8E4 #E5E3DD #E4E2DD #EBE8E1 #EEEEEB #F3E7D8 | #F5F5F5 | #6F6F6F | white 85% | #E0E0E0 | #E0E0E0 |
| Warm off-whites, dark (mostly borders) | #E3E0D8 #CFCAC0 #DDE1DA #D3D0C8 | #E0E0E0 | #6F6F6F | white 85% | #E0E0E0 | #E0E0E0 |
| Dark browns (text) | #4A3E3D #4F453F #26170C #3E261A #4F3A25 #3D2B1F #2B1C11 | #194636 | rgba(18,18,18,.75) | white 85% | #194636 | #194636 |
| Mid browns / taupes | #968068 #9C7C5D #6B5A2E #755845 #7A5512 #7A716B #8A8580 | #EFF9F5 | #555555 | white 85% | #E0E0E0 | #194636 |
| Gold / tan accents | #C4A484 #D2C4BC #D2B48C #B3923B #E2C792 #E9C8A7 | #EFF9F5 | #194636 | white 85% | #E0E0E0 | #194636 |
| Yellows (badges, stars) | #E9B949 #E8A33C #F2C94C | #EFF9F5 | #194636 | white 85% | #194636 | #194636 |
| Strong reds (sale price, timer) | #A33429 #FF5A5F #B03A2E #E5735B | #194636 | #194636 | white 85% | #194636 | #194636 |
| Light reds / pinks | #FFEEEE #F5C0BC #FDF0EC #F2C6B9 | #EFF9F5 | #194636 | white 85% | #E0E0E0 | #EFF9F5 |
| Blues (links, B buttons) | #0000EE #0066CC #1E5FA6 #4177AD #305D8A | #194636 | #194636 | white 85% | #194636 | #194636 |
| Navy text | #002B49 | #194636 | #121212 | white | #194636 | #121212 |
| Trustpilot | #00B67A #73CF11 #FFCE00 #FF8622 #FF5023 | #194636 | #194636 | white 85% | #194636 | #194636 |
| Greenish greys, dark | #3E4A44 #4A554A #2B3834 #4F5F5B | #F5F5F5 | #555555 | white 85% | #E0E0E0 | #555555 |
| Greenish greys, light | #59635F #5C6862 #7C938D | #F5F5F5 | #6F6F6F | white 85% | #E0E0E0 | #6F6F6F |
| **Kept: error reds** (decision needed) | #B3261E #9C231B #FDECEA #FDF1F0 #FFB4AC | not mapped; with `MAP_ERRORS=1`, treated like the reds above | | | | |
| **Kept: third party** (set in those apps or logos) | Affirm #4A4AF4, Klarna #FFA8CD #0B051D, Shop Pay #5A31F4, online dot #52C41A, Klaviyo #FFD773, chat pill #B5CC18 #F3F6D8 #F8FAF0 | not mapped | | | | |

The following count as on-palette: #194636, white, #EFF9F5, #F7F9FA, any neutral grey (R, G and B within 8 of each other, including #121212, #555 and #6F6F6F), and alpha versions of these.

## What the preview shows (short version)

- **Most of the change is subtle.** The dark greens are almost the same hue as #194636, the tints become #EFF9F5, and the beige backgrounds become cool grey. The visible differences:
  - The near-black header/announcement bar (Main), CTA banner and black footer become #194636.
  - The beige section backgrounds (State, the ProductWood "Product Details" band) become grey.
  - The tan/gold labels and dividers become #194636.
  - The red "$4,399 with code WINTER" price and red sale-timer bar (ProductWood) become #194636.
  - The Trustpilot rating bars (Reviews) become #194636.
  - The lighter #3A6958 video band (ProductWood) becomes #194636.
- **Collisions the client should know about:**
  - "Talk to an Expert" (CTA banner, about 121 boards). The button was dark green on a near-black band. After mapping, both are #194636 and the button disappears, so the preview shows it inverted (white with green text). Whoever designs the build has to choose this treatment.
  - The CTA banner's inner card (#232723 on #1A1D1A) also merges with the band. The preview leaves it merged.
  - ProductWood/MProductWood "Product Details" band. The beige band becomes #F5F5F5 on a #F7F9FA page, so it barely separates any more. Its white "What's included" cards lose their edge, and the preview adds a 1px #E0E0E0 outline.
  - State: the beige "Best Selling" / "DELIVER" chips on white disappear, and the preview turns them into #EFF9F5 chips.
- **Contrast:** see the next section.

## WCAG contrast result

Each board was checked: Main (171 text nodes), MMain (121), ProductWood (316), MProductWood (267), State (348), Reviews (385). After the "text on dark" step, **no mapped text/background pair fails AA** on any of the six boards. The mapping also *fixes* failures that exist in the 1:1 wireframe:
- The CTA-banner paragraph was #968068 on #232723 (4.03:1). It is now 8.2:1. This is on every board.
- The footer trademark line was #737373 on black (4.43:1). It is now 6.78:1. This is on every board.
- The red "$4,399.00" WINTER price was #FF5A5F on #F7F9FA (2.89:1). It is now 10.1:1 (ProductWood and MProductWood).
- The gold testimonial byline "— David Miller, Scarsdale" was #C4A484 on white (2.34:1). It is now 10.7:1 (State).

With the plain mapping alone, before the "text on dark" step, the footer copy fails on #194636:
- #A0A0A0 at 4.08:1
- #737373 at 2.25:1

So **mapping the footer to #194636 requires its grey text to become white at 75% or more.**

The remaining failures do not involve a mapped colour. They are the same in the 1:1 build and are listed in `out/contrast.md`:
- the MMain/MProductWood "Shop Now" overlay sits on an image, where the background was not detected, so it is most likely a false positive
- the light-grey "/" breadcrumb separators (#ACACAC/#ADADAD, 2.1:1)
- State "WATCH" / "How Does A-DIY Work" over a video placeholder
- State fine print, white at about 60% on #194636 (4.4:1)

Limits of the check:
- Only the first line of each text node is sampled.
- Pseudo-element text and hover states are not checked.
- Backgrounds that are images are grey placeholders, so on-image results are only indicative.
