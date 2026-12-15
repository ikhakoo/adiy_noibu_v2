# Wireframe screenshots

`render.js` turns the design-canvas artboards (`../*.dc.html`) into PNGs in `../shots/`, so a
theme build can be compared with the approved wireframes side by side at 1440px and 390px.

## Render

```sh
cd /home/user/wireframe
export NODE_PATH=/opt/node-tools/node_modules        # where playwright is installed
node tools/render.js Main                  # -> shots/Main.png
node tools/render.js Main MMain ProductWood # several
node tools/render.js --all --jobs 6        # every non-crop board in canvas.json (~215, takes a few minutes)
node tools/render.js Header --seed "cart=comp,12 x 12 / Amazon Gray,5700,1;open=1"   # with a state seed
```

Options: `--out DIR` (default `shots/`), `--jobs N` (parallel pages, default 4),
`--wait MS` (settle time after render, default 1200), `--seed "k=v;..."` (props.s for the board).

One-time setup (already done): `cd tools && npm i` installs `@fontsource/outfit`.

## What it does

- Each screenshot is exactly the board's size on the canvas: width `w` from `canvas.json`
  (1440, 390, or 1280 for the Spec boards), height = the base board plus its scroll crops
  (`Name_2`, `Name_3`, ...). So `shots/Main.png` covers what `Main` + `Main_2` show. Scale 1.
- The `_N` crop boards are not rendered separately.
- `support.js` (the canvas runtime) isn't available, so `dc-runtime.js` stands in for it in the page:
  - `<helmet>` and `<head>` stylesheets/styles go into the document head (wf.css too)
  - the `class Component extends DCLogic` script runs; `renderVals()` feeds the `{{ hole }}`s
    in text and attributes; `ref` holes are called; `onClick`-style holes become listeners;
    `setState` re-renders
  - `<sc-for list as>` and `<sc-if value>` are expanded
  - `<dc-import name s>` is rendered recursively with `s` as the seed (state boards such as
    `CartBusy` or `TrackDay3` work through this), as a block-level `<dc-import>` element
  - the components' own `wire()` code runs, so `do=`/`only=`/`bare=` seeds, tabs, prices etc.
    are applied as on the canvas
- Everything is served offline through Playwright request routing (`http://dc.local/...`).
  Other hosts are blocked.
- The browser runs with `prefers-reduced-motion: reduce`. That turns off the scroll fade-in in the Header, which
  would otherwise leave sections below the fold at opacity 0.01.
- The log prints each board's rendered content height against the canvas height:
  `CONTENT-TALLER(clipped)` means content was cut off at the frame, and
  `content-shorter` means the frame has empty space at the bottom. On pages without crops this is usually
  just the canvas frame being taller than the page.

## Known limits

- **Images are grey placeholders.** We don't have `/_blob/<id>` files locally, so every blob
  image, poster and CSS background is flat `#d9d9d9`. Box sizes stay correct: an image gets a
  placeholder of the size given by its inline `max-width`/`max-height` hint, otherwise a small
  8x8 one that the CSS stretches to the box (set `PLACEHOLDER=1600x1067` to change this). With
  this, the total heights match the canvas exactly on the boards that have scroll crops. Logos (header, press bar, payment brands that are blobs)
  show as grey bars. Inline SVG and `data:` images render normally.
- **Video** shows only the grey poster. Nothing plays.
- **Fonts:** Outfit comes from the local `@fontsource/outfit` package (latin + latin-ext,
  weights 100-900) in place of Google Fonts. Text using other font names (`Poppins-Klaviyo-Hosted`,
  `affirm`) falls back to Arial or sans-serif.
- Hover-only states, the lightbox, and timers (the countdown keeps its starting value) are only
  shown when a seed (`do=`, `hov=`) asks for them, as on the canvas.
- The runtime is a re-implementation. Where support.js treats an edge case differently
  (attribute coercion, how `dc-import` is laid out, list keys), output can differ slightly.
  Check the per-board height comparison in the log first.
- Fixed elements (the "Chat with us" pill) are placed relative to the whole board, so they show at
  the bottom of the screenshot, as in the canvas's last crop.

Boards that render differently from the canvas are listed below (from the last `--all` run).

### Last full run (`tools/last-run.log`)

All 215 boards render with no JS errors. 176 match the canvas height to within 4px.
**Every page that has scroll crops matches exactly**, which is the strongest check that layout is
right: Main, MMain, Reviews, MArticle, MCity, the policy pages and so on.

The rest:

- About 10px taller (Outfit line metrics, most likely), clipped at the frame. Nothing is visibly missing:
  ProductWood/Composite/Reserve/Split, ReserveComp, SplitComp, the mobile product pages (+9px),
  and StyleFade (+26px).
- Clipped on purpose, where the canvas frame is smaller than the content: Header and HeaderM
  (a hidden mega-menu or drawer adds height) and OldProduct (an "extra"-page board with a
  6981px frame on a 9656px page).
- Content shorter than the frame, leaving empty space at the bottom. Mostly mobile pages with no crops
  (MBlog, MContact, MCart, MFAQ, MSearch, MTracking ... about 120-190px), Cart, Financing,
  CityAll/StateAll/SizeAll, StyleButtons, TrackDay1-7/TrackFound/HubInside (about 85px). These frames
  were probably just drawn taller than the page. Confirm by eye on the canvas if exact
  bottom spacing matters.
- Animated marquees (the badges strip under the mobile hero) are caught at whatever offset
  they have at capture time.
