
---

## Not determined / caveats

1. **Focus and keyboard states.** No in-scope board has a `:focus`, `:focus-visible` or `:active` rule, so focus rings, focus-within behaviour and keyboard-open states of the mega menu/drawers are **not specified** by the wireframe. (The only outline colours used are JS ones: `3px solid #7fb39f` for the directory search highlight — out of scope — and `2px solid #b3261e` for invalid required fields.) Needs a decision.
2. **Image intrinsic ratios and art direction.** All `/_blob/` photos render as grey placeholders, so only the CSS box (size, `object-fit`, `object-position`, radius) is known. Where a box is sized by the image itself (no CSS width/height and no inline max-width hint), the printed size is the placeholder's, not the photo's: treat logo/icon sizes from inline hints as exact (`max-width` values are printed) and photo heights in auto-height boxes (e.g. review photo cards) as unknown.
3. **Fluid behaviour between 390 and 1440.** The live capture froze many widths in px; behaviour at 750–1439px and 391–749px is not drawn. Only one breakpoint (749px) is evidenced.
4. **`margin:auto`, `fr` and percentage values** are reported resolved (px). Original authored units are not recoverable from computed style where they were captured as px in the board CSS.
5. **Empty cart page** (`CartPEmpty.dc.html`, Cart with seed `do=.k-button--tertiary`): the empty state renders outside any `[data-sec]` region and was not extracted; build from Dawn `main-cart-items` empty markup with the Cart page tokens (§30) or capture separately.
6. **Fonts other than Outfit** (`Poppins-Klaviyo-Hosted` in the newsletter embed, `affirm` badge text) fall back to Arial/sans-serif locally; their metrics are approximate.
7. **Hover on phone** is not applicable; hover rules printed in mobile tables are inherited from the same stylesheet.
8. **Marquee/carousel offsets** (`transform: matrix(...,-80.13,0)` etc.) are the frame at capture time, not CSS to copy.
9. **Product state boards `PError` / `PSold`** import `OldProduct` (an unbuilt "extra" page, library §1.2 "Not built"), so their states were not specced here; `PAdded` = ProductWood main + open drawer, identical styles (§29).
10. **Sale timer, delivery dates, review counts** are content; only their styles are given.

Reproduce: scripts in the session scratchpad (`extract-page.js`, `run.js`, `gen.js`, `assemble.js`) re-render the boards with `tools/dc-runtime.js` and regenerate this file; they are not part of the repo.
