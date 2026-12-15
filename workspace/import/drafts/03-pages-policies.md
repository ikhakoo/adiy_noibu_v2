# 03 — Pages and policies

> DRAFT ONLY — nothing below has been run. Source: live Admin API read on 2026-12-15 (read-only queries).
> Each mutation sends the **whole** field value; re-read the record right before running and abort if the
> live value no longer matches the "current" text (someone may have edited it since).

Scope scanned: all 176 pages. 158 have an empty body (content comes from the theme template / metaobjects — not in scope, theme untouched).
Bodies scanned: build-it-right-build-it-yourself, privacy-policy, refund-policy, terms-of-service, shipping-policy, composite-vs-wood, why-a-diy-2 (unpublished),
financing, accessibility-statement, reviews, why-do-customers-choose-a-diy, how-to-build-your-own-deck, a-diy-warranty, 250-deck-deposite-terms-conditions,
data-sharing-opt-out, deck-builders-near-me. Shopify legal policies are served from these pages (`templateSuffix: informatic-pages`).
Support e-mail: every body already uses support@a-diy.com (no change needed).

## How to build your own deck

- Handle: `how-to-build-your-own-deck`
- GID: `gid://shopify/Page/740338237462`
- Published: True
- Body: hand-coded HTML landing page (76,119 chars incl. `<style>`)

### Field: `body`

**Change 1** — pre-cut (hero)

Current (exact):
```html
A-DIY deck kits are <strong>pre-cut, pre-measured, and engineered to fit perfectly</strong>
```
Proposed:
```html
A-DIY deck kits are <strong>pre-measured and engineered to fit perfectly</strong>
```

**Change 2** — pre-cut

Current (exact):
```html
<span>Every board pre-cut, labeled, and ready to connect</span>
```
Proposed:
```html
<span>Every board engineered, labeled, and ready to connect</span>
```

**Change 3** — pre-cut + Tuff Blocks spelling

Current (exact):
```html
Everything arrives in one crate. Pre-cut lumber, hardware, TuffBlocks, drill bit,
```
Proposed:
```html
Everything arrives in one crate. Engineered lumber, hardware, Tuff Blocks, drill bit,
```

**Change 4** — footings

Current (exact):
```html
Choose deck blocks, sono tubes, or helical piles.
```
Proposed:
```html
Choose Tuff Blocks, sono tubes, or helical piles.
```

**Change 5** — patent claim

Current (exact):
```html
precision cut to fit a patent-pending engineered subfloor system.
```
Proposed:
```html
precision cut to fit a patented engineered subfloor system.
```

**Change 6** — Tuff Blocks spelling

Current (exact):
```html
</strong> — TuffBlocks, no digging required
```
Proposed:
```html
</strong> — Tuff Blocks, no digging required
```

**Change 7** — shipping time

Current (exact):
```html
Ships in 2–3 days · Everything included · Pay over 24 months
```
Proposed:
```html
Ships in 10 to 14 business days · Everything included · Pay over 24 months
```

**Change 8** — pre-cut + Tuff Block spelling (FAQ)

Current (exact):
```html
lumber (pre-cut and labeled), all galvanized screws and hardware, TuffBlock deck foundations,
```
Proposed:
```html
lumber (engineered and labeled), all galvanized screws and hardware, Tuff Block deck foundations,
```

Mutation (full new body in `variables/page-how-to-build-your-own-deck.json`):
```graphql
mutation UpdatePage($id: ID!, $page: PageUpdateInput!) {
  pageUpdate(id: $id, page: $page) {
    page { id handle title }
    userErrors { field message code }
  }
}
```

## Why Do Customers Choose A-DIY

- Handle: `why-do-customers-choose-a-diy`
- GID: `gid://shopify/Page/739783049238`
- Published: True
- Body: hand-coded HTML landing page (45,382 chars incl. `<style>`)

### Field: `body`

**Change 1** — pre-cut (hero)

Current (exact):
```html
A-DIY deck kits arrive pre-cut, pre-measured, and ready to assemble
```
Proposed:
```html
A-DIY deck kits arrive engineered, pre-measured, and ready to assemble
```

**Change 2** — pre-cut

Current (exact):
```html
Every board arrives <strong>pre-cut to size</strong>
```
Proposed:
```html
Every board arrives <strong>prepared to fit</strong>
```

**Change 3** — pre-cut

Current (exact):
```html
Every board is pre-cut, pre-measured, and labeled.
```
Proposed:
```html
Every board is engineered, pre-measured, and labeled.
```

**Change 4** — footings

Current (exact):
```html
Choose your base: deck blocks (no digging required),
```
Proposed:
```html
Choose your base: Tuff Blocks (no digging required),
```

**Change 5** — pre-cut (benefit title)

Current (exact):
```html
<div class="adiy-benefit__title">Pre-Cut, Pre-Measured, Pre-Labeled</div>
```
Proposed:
```html
<div class="adiy-benefit__title">Engineered, Pre-Measured, Pre-Labeled</div>
```

**Change 6** — pre-cut (FAQ)

Current (exact):
```html
Everything. Pre-cut and labeled lumber,
```
Proposed:
```html
Everything. Engineered and labeled lumber,
```

**Change 7** — footings (FAQ)

Current (exact):
```html
(deck blocks for ground-level, sono tubes
```
Proposed:
```html
(Tuff Blocks for ground-level, sono tubes
```

Mutation (full new body in `variables/page-why-do-customers-choose-a-diy.json`):
```graphql
mutation UpdatePage($id: ID!, $page: PageUpdateInput!) {
  pageUpdate(id: $id, page: $page) {
    page { id handle title }
    userErrors { field message code }
  }
}
```

Not changed on `how-to-build-your-own-deck`: the customer quote "Everything but the box beams was pre-cut and partially assembled…" (customer's own words — owner decision whether to edit a testimonial).

## Page title suggestions (SUGGESTIONS — owner to approve)

| Page | Handle | GID | Current title | Suggested title | Note |
|---|---|---|---|---|---|
| about-us | `about-us` | `gid://shopify/Page/235343380502` | about-us | About Us | SUGGESTION (requested) |
| DC TY PAGE | `dc-ty-page` | `gid://shopify/Page/136981610518` | DC TY PAGE | Thank You | SUGGESTION (requested); live title is 'DC TY PAGE' |
| faq | `faq` | `gid://shopify/Page/235343446038` | faq | FAQ | SUGGESTION (optional, same issue) |
| free-design-consultation | `free-design-consultation` | `gid://shopify/Page/235343478806` | free-design-consultation | Free Design Consultation | SUGGESTION (optional, same issue) |
| why-a-diy | `why-a-diy` | `gid://shopify/Page/235343511574` | why-a-diy | Why A-DIY? | SUGGESTION (optional; matches unpublished page 'Why A-DIY?') |

Handles are not changed (URLs stay the same). Mutation per page:
```graphql
mutation UpdatePage($id: ID!, $page: PageUpdateInput!) {
  pageUpdate(id: $id, page: $page) {
    page { id handle title }
    userErrors { field message code }
  }
}
```
Example variables (`variables/page-title-about-us.json`):
```json
{
  "id": "gid://shopify/Page/235343380502",
  "page": {
    "title": "About Us"
  }
}
```
## FLAGS — legal pages (not rewritten; owner / legal to decide)

### $250 Order Deposit Terms & Conditions — `250-deck-deposite-terms-conditions` — `gid://shopify/Page/802143469590`
1. **Unfilled placeholder.** Current text (exact):
```html
<p>Orders may be placed under this program between <strong>[DATE]</strong> and <strong>[April 30, 2027]</strong>. A-DIY may close, suspend, or modify the program for new orders at any time; doing so does not affect orders already placed.</p>
```
`[DATE]` is a placeholder and `[April 30, 2027]` is still in brackets. Owner must supply the program start date and confirm the end date. (The page's own "Effective Date" is September 17, 2026 — possibly the intended start date, but not assumed.)
2. **§3 "Standard Shipping Is Included and Locked" — RESOLVED, no change.** The client confirmed freight is included in the deposit program, so §3 stays as written.
3. Shipping lead time here ("approximately 10–14 business days", peak "20–22 business days") is consistent with the brief; the Shipping Policy page says peak "approximately 22 business days". Minor wording difference only.

### Warranty — `a-diy-warranty` — `gid://shopify/Page/792303271958`
Client decision: **5-year structural + 25 years on composite boards**. The page states a **5-Year Limited Structural Warranty** — consistent. For composite boards it refers to the applicable **Deckorators** manufacturer warranty without naming a term; that does not contradict the 25-year figure, so the legal text is **not changed**. If the owner wants "25 years" stated on this page, that wording should come from whoever owns the legal text (not drafted; no new terms invented). Page meta description ("…our 5-year structural warranty…") is consistent.

### Refund Policy — `refund-policy` — `gid://shopify/Page/21498593302`
Returns within 30 days of delivery, but with a **20% restocking fee**, customer-paid return freight and non-refundable original shipping. Not changed (legal text; not part of the warranty decision).

### Shipping Policy — `shipping-policy` — OK
"standard estimated shipping timeline is 10 to 14 business days"; does not state the $199 price (owner may want to add it — not drafted, no wording supplied).

### Theme / template content seen on the live storefront (not page bodies — not drafted, theme untouched)
- `why-do-customers-choose-a-diy` live page also shows "The crate arrives — Pre-cut lumber, hardware, screws and a drill bit ship together…" and "Deck blocks with no digging…" from a theme section, not from the page body.
- Customer reviews (Reviews page, review app) use "pre-cut"/"Precut" — customers' words; not changed.

### Warranty and joist scan of page bodies (client decisions) — nothing to change
All 188 pages were re-scanned on 2026-12-15. `how-to-build-your-own-deck` already says "5-Year Structural Warranty", "5-year structural warranty · 25-year on composite boards" and "2×8 joists"; `composite-vs-wood` only has a generic "warranties (25+ years)" for composite as a material. No page body says "Kilin" or "2 x 6".
