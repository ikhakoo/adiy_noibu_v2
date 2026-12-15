# 01 — Product descriptions, SEO descriptions and shipping metafield (deck kits)

> DRAFT ONLY — nothing below has been run. Source: live Admin API read on 2026-12-15 (read-only queries).
> Each mutation sends the **whole** field value; re-read the record right before running and abort if the
> live value no longer matches the "current" text (someone may have edited it since).

## 1A. `descriptionHtml`

### Wood kit — main

| Title | Handle | GID | Status |
|---|---|---|---|
| Pressure Treated (Kiln Dried) Wood Deck Kit | `pressure-treated-kiln-dried-wood-deck-kit` | `gid://shopify/Product/10482297798678` | ACTIVE |

**Change 1** — patent claim

Current (exact):
```html
Effortless DIY Installation – Patent-Pending Assembly System
```
Proposed:
```html
Effortless DIY Installation – Patented Assembly System
```

Mutation for `pressure-treated-kiln-dried-wood-deck-kit` (variables: full new `descriptionHtml`, file `variables/product-pressure-treated-kiln-dried-wood-deck-kit.json`):

```graphql
mutation UpdateDescription($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/10482297798678",
    "descriptionHtml": "<h4 dir=\"ltr\"><span>Premium Kiln Dried Pressure Treated Wood</span></h4>\n<h4 dir=\"ltr\"><span>A High-Quality Deck, Without the High Cost or Hassle</span></h4>\n<p dir=\"ltr\"><span>Skip the stress of measuring, cutting, and expensive contractor fees with our Deck Kits. This innovative kit delivers a professional-grade deck in just a few hours—with no special skills required.</span></p>\n<h4 dir=\"ltr\"><span>Built to Last – Engineered for Strength &amp; Durability</span></h4>\n<p dir=\"ltr\"><span>A-DIY decks aren’t just convenient—they’re built to industry standards with the same structural integrity as high end contractor-built decks.</span></p>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Kiln Dried Pressure Treated Wood</span><span> – Resistant to warping, cracking, and moisture damage for a long-lasting, sturdy deck.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>6 x 6 Beams</span><span> – Heavy-duty beams provide superior strength and stability.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>2 x 8 Joists</span><span> – Strategically spaced 13 to 14 inches on center, meeting standard deck codes for maximum support.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Pre-Sealed Deck Boards</span><span> – 5.5-inch wide boards ensure a polished, high-end finish while offering long-term protection from the elements.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Galvanized Hardware</span><span> – Corrosion-resistant screws and hardware prevent rust and ensure a secure build.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Modern Picture Frame Border</span><span> – A sleek, professionally designed edge gives the deck a clean, finished appearance.</span></p>\n</li>\n</ul>\n<h4 dir=\"ltr\"><span>Effortless DIY Installation – Patented Assembly System</span></h4>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>No cutting, measuring, or specialty tools required.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Only a power drill is needed (drill bit included).</span><span></span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Professionally engineered components are prepared to fit together.</span></p>\n</li>\n</ul>\n<h4 dir=\"ltr\"><span>Everything You Need in One Box</span></h4>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Engineered kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Tuff Block footings for secure foundation support</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Galvanized screws &amp; hardware</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Custom drill bit</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Step-by-step assembly guide</span></p>\n</li>\n</ul>\n<h2>Product Dimensions</h2>\n<p>All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances.</p>\n<p>Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim.</p>\n<p>Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances.</p>"
  }
}
```

### Wood kit — $250 reserve / split payments / balance payment (identical bodies)

| Title | Handle | GID | Status |
|---|---|---|---|
| $250 / Pressure Treated (Kiln Dried) Wood Deck Kit | `250-pressure-treated-kiln-dried-wood-deck-kit` | `gid://shopify/Product/15252726022166` | UNLISTED |
| Pressure Treated (Kiln Dried) Wood Deck Kit (Split Payments) | `pressure-treated-kiln-dried-wood-deck-kit-split-payments` | `gid://shopify/Product/15266649866262` | UNLISTED |
| Pressure Treated (Kiln Dried) Wood Deck Kit - Balance Payment | `pressure-treated-kiln-dried-wood-deck-kit-balance-payment` | `gid://shopify/Product/15256041488406` | UNLISTED |

**Change 1** — typo: span split 'Borde</span><span>r' (matches main kit markup)

Current (exact):
```html
<span>Modern Picture Frame Borde</span><span>r – A sleek
```
Proposed:
```html
<span>Modern Picture Frame Border</span><span> – A sleek
```

**Change 2** — patent claim

Current (exact):
```html
Effortless DIY Installation – Patent-Pending Assembly System
```
Proposed:
```html
Effortless DIY Installation – Patented Assembly System
```

**Change 3** — pre-cut (main kit wording)

Current (exact):
```html
Precision pre-cut lumber ensures a perfect fit every time.
```
Proposed:
```html
Professionally engineered components are prepared to fit together.
```

**Change 4** — pre-cut (main kit wording)

Current (exact):
```html
Pre-cut kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)
```
Proposed:
```html
Engineered kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)
```

**Change 5** — footings (main kit wording)

Current (exact):
```html
Deck blocks for secure foundation support
```
Proposed:
```html
Tuff Block footings for secure foundation support
```

**Change 6** — joist size: client confirmed 2 x 8 (matches main kit)

Current (exact):
```html
<span>2 x 6 Joists</span>
```
Proposed:
```html
<span>2 x 8 Joists</span>
```

Mutation for `250-pressure-treated-kiln-dried-wood-deck-kit` (variables: full new `descriptionHtml`, file `variables/product-250-pressure-treated-kiln-dried-wood-deck-kit.json`):

```graphql
mutation UpdateDescription($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15252726022166",
    "descriptionHtml": "<h4 dir=\"ltr\"><span>Premium Kiln Dried Pressure Treated Wood</span></h4>\n<h4 dir=\"ltr\"><span>A High-Quality Deck, Without the High Cost or Hassle</span></h4>\n<p dir=\"ltr\"><span>Skip the stress of measuring, cutting, and expensive contractor fees with our Deck Kits. This innovative kit delivers a professional-grade deck in just a few hours—with no special skills required.</span></p>\n<h4 dir=\"ltr\"><span>Built to Last – Engineered for Strength &amp; Durability</span></h4>\n<p dir=\"ltr\"><span>A-DIY decks aren’t just convenient—they’re built to industry standards with the same structural integrity as high end contractor-built decks.</span></p>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Kiln Dried Pressure Treated Wood</span><span> – Resistant to warping, cracking, and moisture damage for a long-lasting, sturdy deck.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>6 x 6 Beams</span><span> – Heavy-duty beams provide superior strength and stability.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>2 x 8 Joists</span><span> – Strategically spaced 13 to 14 inches on center, meeting standard deck codes for maximum support.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Pre-Sealed Deck Boards</span><span> – 5.5-inch wide boards ensure a polished, high-end finish while offering long-term protection from the elements.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Galvanized Hardware</span><span> – Corrosion-resistant screws and hardware prevent rust and ensure a secure build.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Modern Picture Frame Border</span><span> – A sleek, professionally designed edge gives the deck a clean, finished appearance.</span></p>\n</li>\n</ul>\n<h4 dir=\"ltr\"><span>Effortless DIY Installation – Patented Assembly System</span></h4>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>No cutting, measuring, or specialty tools required.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Only a power drill is needed (drill bit included).</span><span></span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Professionally engineered components are prepared to fit together.</span></p>\n</li>\n</ul>\n<h4 dir=\"ltr\"><span>Everything You Need in One Box</span></h4>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Engineered kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Tuff Block footings for secure foundation support</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Galvanized screws &amp; hardware</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Custom drill bit</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Step-by-step assembly guide</span></p>\n</li>\n</ul>\n<h2>Product Dimensions</h2>\n<p>All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances.</p>\n<p>Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim.</p>\n<p>Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances.</p>"
  }
}
```

Mutation for `pressure-treated-kiln-dried-wood-deck-kit-split-payments` (variables: full new `descriptionHtml`, file `variables/product-pressure-treated-kiln-dried-wood-deck-kit-split-payments.json`):

```graphql
mutation UpdateDescription($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15266649866262",
    "descriptionHtml": "<h4 dir=\"ltr\"><span>Premium Kiln Dried Pressure Treated Wood</span></h4>\n<h4 dir=\"ltr\"><span>A High-Quality Deck, Without the High Cost or Hassle</span></h4>\n<p dir=\"ltr\"><span>Skip the stress of measuring, cutting, and expensive contractor fees with our Deck Kits. This innovative kit delivers a professional-grade deck in just a few hours—with no special skills required.</span></p>\n<h4 dir=\"ltr\"><span>Built to Last – Engineered for Strength &amp; Durability</span></h4>\n<p dir=\"ltr\"><span>A-DIY decks aren’t just convenient—they’re built to industry standards with the same structural integrity as high end contractor-built decks.</span></p>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Kiln Dried Pressure Treated Wood</span><span> – Resistant to warping, cracking, and moisture damage for a long-lasting, sturdy deck.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>6 x 6 Beams</span><span> – Heavy-duty beams provide superior strength and stability.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>2 x 8 Joists</span><span> – Strategically spaced 13 to 14 inches on center, meeting standard deck codes for maximum support.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Pre-Sealed Deck Boards</span><span> – 5.5-inch wide boards ensure a polished, high-end finish while offering long-term protection from the elements.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Galvanized Hardware</span><span> – Corrosion-resistant screws and hardware prevent rust and ensure a secure build.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Modern Picture Frame Border</span><span> – A sleek, professionally designed edge gives the deck a clean, finished appearance.</span></p>\n</li>\n</ul>\n<h4 dir=\"ltr\"><span>Effortless DIY Installation – Patented Assembly System</span></h4>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>No cutting, measuring, or specialty tools required.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Only a power drill is needed (drill bit included).</span><span></span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Professionally engineered components are prepared to fit together.</span></p>\n</li>\n</ul>\n<h4 dir=\"ltr\"><span>Everything You Need in One Box</span></h4>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Engineered kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Tuff Block footings for secure foundation support</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Galvanized screws &amp; hardware</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Custom drill bit</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Step-by-step assembly guide</span></p>\n</li>\n</ul>\n<h2>Product Dimensions</h2>\n<p>All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances.</p>\n<p>Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim.</p>\n<p>Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances.</p>"
  }
}
```

Mutation for `pressure-treated-kiln-dried-wood-deck-kit-balance-payment` (variables: full new `descriptionHtml`, file `variables/product-pressure-treated-kiln-dried-wood-deck-kit-balance-payment.json`):

```graphql
mutation UpdateDescription($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15256041488406",
    "descriptionHtml": "<h4 dir=\"ltr\"><span>Premium Kiln Dried Pressure Treated Wood</span></h4>\n<h4 dir=\"ltr\"><span>A High-Quality Deck, Without the High Cost or Hassle</span></h4>\n<p dir=\"ltr\"><span>Skip the stress of measuring, cutting, and expensive contractor fees with our Deck Kits. This innovative kit delivers a professional-grade deck in just a few hours—with no special skills required.</span></p>\n<h4 dir=\"ltr\"><span>Built to Last – Engineered for Strength &amp; Durability</span></h4>\n<p dir=\"ltr\"><span>A-DIY decks aren’t just convenient—they’re built to industry standards with the same structural integrity as high end contractor-built decks.</span></p>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Kiln Dried Pressure Treated Wood</span><span> – Resistant to warping, cracking, and moisture damage for a long-lasting, sturdy deck.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>6 x 6 Beams</span><span> – Heavy-duty beams provide superior strength and stability.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>2 x 8 Joists</span><span> – Strategically spaced 13 to 14 inches on center, meeting standard deck codes for maximum support.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Pre-Sealed Deck Boards</span><span> – 5.5-inch wide boards ensure a polished, high-end finish while offering long-term protection from the elements.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Galvanized Hardware</span><span> – Corrosion-resistant screws and hardware prevent rust and ensure a secure build.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Modern Picture Frame Border</span><span> – A sleek, professionally designed edge gives the deck a clean, finished appearance.</span></p>\n</li>\n</ul>\n<h4 dir=\"ltr\"><span>Effortless DIY Installation – Patented Assembly System</span></h4>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>No cutting, measuring, or specialty tools required.</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Only a power drill is needed (drill bit included).</span><span></span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Professionally engineered components are prepared to fit together.</span></p>\n</li>\n</ul>\n<h4 dir=\"ltr\"><span>Everything You Need in One Box</span></h4>\n<ul>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Engineered kiln-dried pressure-treated lumber (joists, beams, deck boards, framing)</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Tuff Block footings for secure foundation support</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Galvanized screws &amp; hardware</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Custom drill bit</span></p>\n</li>\n<li dir=\"ltr\">\n<p role=\"presentation\" dir=\"ltr\"><span>Step-by-step assembly guide</span></p>\n</li>\n</ul>\n<h2>Product Dimensions</h2>\n<p>All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances.</p>\n<p>Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim.</p>\n<p>Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances.</p>"
  }
}
```

### Composite kit — main

| Title | Handle | GID | Status |
|---|---|---|---|
| A-DIY Composite Deck Kit | `a-diy-composite-deck-kit` | `gid://shopify/Product/10482443714582` | ACTIVE |

**Change 1** — patent claim

Current (exact):
```html
A-DIY’s patent-pending, engineer-designed
```
Proposed:
```html
A-DIY’s patented, engineer-designed
```

Mutation for `a-diy-composite-deck-kit` (variables: full new `descriptionHtml`, file `variables/product-a-diy-composite-deck-kit.json`):

```graphql
mutation UpdateDescription($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/10482443714582",
    "descriptionHtml": "<h2 dir=\"ltr\"><span>Premium, Low-Maintenance Decking</span></h2>\n<h3 dir=\"ltr\"><span>A High-End Composite Deck, Without the High Cost or Hassle</span></h3>\n<p dir=\"ltr\"><span>Skip the complexity of traditional deck building with A-DIY’s patented, engineer-designed Composite Deck Kit. No cutting, measuring, or specialty tools required—just a power drill and a few hours.</span></p>\n<h3 dir=\"ltr\"><span>Built to Last</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Premium Composite Deck Boards</span><span> – Fade, stain, and moisture-resistant with a </span><span>25-year warranty</span><span>.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Heavy-Duty 6 x 6 Beams</span><span> – Engineered for superior strength.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Kiln-Dried Pressure-Treated Substructure</span><span> – 2 x 8 joists spaced 13 to 14 inches on center, meeting standard deck codes.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized Hardware</span><span> – Corrosion-resistant screws for long-term durability.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Modern Picture Frame Border</span><span> – A sleek, professional finish with no exposed cut edges.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>Effortless DIY Assembly</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>No cutting or measuring required.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Only a power drill needed (drill bit included).</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Professionally engineered components prepared to fit together.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>What’s Included</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Composite deck boards</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Engineered kiln-dried substructure (joists, beams, framing)</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Tuff Block footings for secure foundation</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized screws &amp; hardware</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Custom drill bit &amp; step-by-step guide</span></p>\n</li>\n</ul>\n<p> </p>\n<h2>Product Dimensions</h2>\n<p>All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances.</p>\n<p>Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim.</p>\n<p>Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances.</p>"
  }
}
```

### Composite kit — $250 reserve / split payments / balance payment / testing PDP (identical bodies)

| Title | Handle | GID | Status |
|---|---|---|---|
| $250 / A-DIY Composite Deck Kit | `250-a-diy-composite-deck-kit` | `gid://shopify/Product/15252725497878` | UNLISTED |
| A-DIY Composite Deck Kit (Split Payments) | `a-diy-composite-deck-kit-split-payments` | `gid://shopify/Product/15266641969174` | UNLISTED |
| A-DIY Composite Deck Kit - Balance Payment | `a-diy-composite-deck-kit-balance-payment` | `gid://shopify/Product/15255996727318` | UNLISTED |
| A-DIY Composite Deck Kit (testing PDP) | `a-diy-composite-deck-kit-testing-pdp` | `gid://shopify/Product/15335588954134` | UNLISTED |

**Change 1** — patent claim

Current (exact):
```html
A-DIY’s patent-pending, engineer-designed
```
Proposed:
```html
A-DIY’s patented, engineer-designed
```

**Change 2** — pre-cut (main kit wording)

Current (exact):
```html
Pre-cut, precision-engineered components for a perfect fit.
```
Proposed:
```html
Professionally engineered components prepared to fit together.
```

**Change 3** — pre-cut (main kit wording)

Current (exact):
```html
<span>Pre-cut composite deck boards</span>
```
Proposed:
```html
<span>Composite deck boards</span>
```

**Change 4** — pre-cut (main kit wording)

Current (exact):
```html
Pre-cut kiln-dried substructure (joists, beams, framing)
```
Proposed:
```html
Engineered kiln-dried substructure (joists, beams, framing)
```

**Change 5** — footings (main kit wording)

Current (exact):
```html
Deck blocks for secure foundation</span>
```
Proposed:
```html
Tuff Block footings for secure foundation</span>
```

**Change 6** — joist size: client confirmed 2 x 8 (matches main kit)

Current (exact):
```html
</span><span> – 2 x 6 joists spaced 13 to 14 inches on center
```
Proposed:
```html
</span><span> – 2 x 8 joists spaced 13 to 14 inches on center
```

Mutation for `250-a-diy-composite-deck-kit` (variables: full new `descriptionHtml`, file `variables/product-250-a-diy-composite-deck-kit.json`):

```graphql
mutation UpdateDescription($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15252725497878",
    "descriptionHtml": "<h2 dir=\"ltr\"><span>Premium, Low-Maintenance Decking</span></h2>\n<h3 dir=\"ltr\"><span>A High-End Composite Deck, Without the High Cost or Hassle</span></h3>\n<p dir=\"ltr\"><span>Skip the complexity of traditional deck building with A-DIY’s patented, engineer-designed Composite Deck Kit. No cutting, measuring, or specialty tools required—just a power drill and a few hours.</span></p>\n<h3 dir=\"ltr\"><span>Built to Last</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Premium Composite Deck Boards</span><span> – Fade, stain, and moisture-resistant with a </span><span>25-year warranty</span><span>.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Heavy-Duty 6 x 6 Beams</span><span> – Engineered for superior strength.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Kiln-Dried Pressure-Treated Substructure</span><span> – 2 x 8 joists spaced 13 to 14 inches on center, meeting standard deck codes.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized Hardware</span><span> – Corrosion-resistant screws for long-term durability.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Modern Picture Frame Border</span><span> – A sleek, professional finish with no exposed cut edges.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>Effortless DIY Assembly</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>No cutting or measuring required.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Only a power drill needed (drill bit included).</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Professionally engineered components prepared to fit together.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>What’s Included</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Composite deck boards</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Engineered kiln-dried substructure (joists, beams, framing)</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Tuff Block footings for secure foundation</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized screws &amp; hardware</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Custom drill bit &amp; step-by-step guide</span></p>\n</li>\n</ul>\n<p> </p>\n<h2>Product Dimensions</h2>\n<p>All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances.</p>\n<p>Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim.</p>\n<p>Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances.</p>"
  }
}
```

Mutation for `a-diy-composite-deck-kit-split-payments` (variables: full new `descriptionHtml`, file `variables/product-a-diy-composite-deck-kit-split-payments.json`):

```graphql
mutation UpdateDescription($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15266641969174",
    "descriptionHtml": "<h2 dir=\"ltr\"><span>Premium, Low-Maintenance Decking</span></h2>\n<h3 dir=\"ltr\"><span>A High-End Composite Deck, Without the High Cost or Hassle</span></h3>\n<p dir=\"ltr\"><span>Skip the complexity of traditional deck building with A-DIY’s patented, engineer-designed Composite Deck Kit. No cutting, measuring, or specialty tools required—just a power drill and a few hours.</span></p>\n<h3 dir=\"ltr\"><span>Built to Last</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Premium Composite Deck Boards</span><span> – Fade, stain, and moisture-resistant with a </span><span>25-year warranty</span><span>.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Heavy-Duty 6 x 6 Beams</span><span> – Engineered for superior strength.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Kiln-Dried Pressure-Treated Substructure</span><span> – 2 x 8 joists spaced 13 to 14 inches on center, meeting standard deck codes.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized Hardware</span><span> – Corrosion-resistant screws for long-term durability.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Modern Picture Frame Border</span><span> – A sleek, professional finish with no exposed cut edges.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>Effortless DIY Assembly</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>No cutting or measuring required.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Only a power drill needed (drill bit included).</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Professionally engineered components prepared to fit together.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>What’s Included</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Composite deck boards</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Engineered kiln-dried substructure (joists, beams, framing)</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Tuff Block footings for secure foundation</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized screws &amp; hardware</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Custom drill bit &amp; step-by-step guide</span></p>\n</li>\n</ul>\n<p> </p>\n<h2>Product Dimensions</h2>\n<p>All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances.</p>\n<p>Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim.</p>\n<p>Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances.</p>"
  }
}
```

Mutation for `a-diy-composite-deck-kit-balance-payment` (variables: full new `descriptionHtml`, file `variables/product-a-diy-composite-deck-kit-balance-payment.json`):

```graphql
mutation UpdateDescription($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15255996727318",
    "descriptionHtml": "<h2 dir=\"ltr\"><span>Premium, Low-Maintenance Decking</span></h2>\n<h3 dir=\"ltr\"><span>A High-End Composite Deck, Without the High Cost or Hassle</span></h3>\n<p dir=\"ltr\"><span>Skip the complexity of traditional deck building with A-DIY’s patented, engineer-designed Composite Deck Kit. No cutting, measuring, or specialty tools required—just a power drill and a few hours.</span></p>\n<h3 dir=\"ltr\"><span>Built to Last</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Premium Composite Deck Boards</span><span> – Fade, stain, and moisture-resistant with a </span><span>25-year warranty</span><span>.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Heavy-Duty 6 x 6 Beams</span><span> – Engineered for superior strength.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Kiln-Dried Pressure-Treated Substructure</span><span> – 2 x 8 joists spaced 13 to 14 inches on center, meeting standard deck codes.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized Hardware</span><span> – Corrosion-resistant screws for long-term durability.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Modern Picture Frame Border</span><span> – A sleek, professional finish with no exposed cut edges.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>Effortless DIY Assembly</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>No cutting or measuring required.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Only a power drill needed (drill bit included).</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Professionally engineered components prepared to fit together.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>What’s Included</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Composite deck boards</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Engineered kiln-dried substructure (joists, beams, framing)</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Tuff Block footings for secure foundation</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized screws &amp; hardware</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Custom drill bit &amp; step-by-step guide</span></p>\n</li>\n</ul>\n<p> </p>\n<h2>Product Dimensions</h2>\n<p>All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances.</p>\n<p>Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim.</p>\n<p>Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances.</p>"
  }
}
```

Mutation for `a-diy-composite-deck-kit-testing-pdp` (variables: full new `descriptionHtml`, file `variables/product-a-diy-composite-deck-kit-testing-pdp.json`):

```graphql
mutation UpdateDescription($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15335588954134",
    "descriptionHtml": "<h2 dir=\"ltr\"><span>Premium, Low-Maintenance Decking</span></h2>\n<h3 dir=\"ltr\"><span>A High-End Composite Deck, Without the High Cost or Hassle</span></h3>\n<p dir=\"ltr\"><span>Skip the complexity of traditional deck building with A-DIY’s patented, engineer-designed Composite Deck Kit. No cutting, measuring, or specialty tools required—just a power drill and a few hours.</span></p>\n<h3 dir=\"ltr\"><span>Built to Last</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Premium Composite Deck Boards</span><span> – Fade, stain, and moisture-resistant with a </span><span>25-year warranty</span><span>.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Heavy-Duty 6 x 6 Beams</span><span> – Engineered for superior strength.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Kiln-Dried Pressure-Treated Substructure</span><span> – 2 x 8 joists spaced 13 to 14 inches on center, meeting standard deck codes.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized Hardware</span><span> – Corrosion-resistant screws for long-term durability.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Modern Picture Frame Border</span><span> – A sleek, professional finish with no exposed cut edges.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>Effortless DIY Assembly</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>No cutting or measuring required.</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Only a power drill needed (drill bit included).</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Professionally engineered components prepared to fit together.</span></p>\n</li>\n</ul>\n<h3 dir=\"ltr\"><span>What’s Included</span></h3>\n<ul>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Composite deck boards</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Engineered kiln-dried substructure (joists, beams, framing)</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Tuff Block footings for secure foundation</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Galvanized screws &amp; hardware</span></p>\n</li>\n<li dir=\"ltr\">\n<p dir=\"ltr\" role=\"presentation\"><span>Custom drill bit &amp; step-by-step guide</span></p>\n</li>\n</ul>\n<p> </p>\n<h2>Product Dimensions</h2>\n<p>All dimensions advertised by A-DIY are nominal dimensions provided for product identification, planning, and estimation purposes. Final assembled deck dimensions may vary slightly due to engineering requirements, framing design, board spacing, picture-frame configurations, manufacturing methods, material dimensions, and normal production tolerances.</p>\n<p>Minor dimensional variations from the advertised size are intentional and are considered a normal characteristic of the product. Such variations do not affect the structural integrity, functionality, or intended performance of the deck and shall not be considered a manufacturing defect, product deficiency, or grounds for rejection, return, cancellation, or warranty claim.</p>\n<p>Customers are responsible for ensuring their installation site provides adequate clearance to accommodate normal manufacturing and construction tolerances.</p>"
  }
}
```

### Joist size — RESOLVED (client: 2 x 8)
The client confirmed the joists are **2 x 8**. The 2 main kits already say 2 x 8 and are not changed for this. The 7 reserve / split-payment / balance-payment / testing-PDP copies said 2 x 6; the last change in each group above aligns them to 2 x 8 (`<span>2 x 6 Joists</span>` → `<span>2 x 8 Joists</span>` on wood; `– 2 x 6 joists spaced …` → `– 2 x 8 joists spaced …` on composite).
Checked and already 2 x 8 (no change): `smart.features` on all 9 kits ("2 x 8 Joists"), wood `custom.spec_cards` entry `product-specs-04` ("2 x 8 Joists"), content cards `material-wood-layer-03` / `material-composite-layer-03` ("2×8"). No SEO description mentions joists. No "2 x 6" / "2x6" left anywhere in product text after these drafts.


## 1B. SEO meta description (`seo.description` = `global.description_tag`)

### $250 / Pressure Treated (Kiln Dried) Wood Deck Kit — `250-pressure-treated-kiln-dried-wood-deck-kit` — `gid://shopify/Product/15252726022166` (UNLISTED)

Current:
```
Build a durable, professional-grade deck in hours with our Kiln Dried Pressure Treated Wood Deck Kit. Pre-cut lumber, galvanized hardware, and no special tools needed. Shop now at A-DIY.
```
Proposed:
```
Build a durable, professional-grade deck in hours with our Kiln Dried Pressure Treated Wood Deck Kit. Engineered lumber, galvanized hardware, and no special tools needed. Shop now at A-DIY.
```
Note: pre-cut (main kit SEO says 'Engineered lumber')

```graphql
mutation UpdateSeo($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { description } }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15252726022166",
    "seo": {
      "description": "Build a durable, professional-grade deck in hours with our Kiln Dried Pressure Treated Wood Deck Kit. Engineered lumber, galvanized hardware, and no special tools needed. Shop now at A-DIY."
    }
  }
}
```

### Pressure Treated (Kiln Dried) Wood Deck Kit (Split Payments) — `pressure-treated-kiln-dried-wood-deck-kit-split-payments` — `gid://shopify/Product/15266649866262` (UNLISTED)

Current:
```
Build a durable, professional-grade deck in hours with our Kiln Dried Pressure Treated Wood Deck Kit. Pre-cut lumber, galvanized hardware, and no special tools needed. Shop now at A-DIY.
```
Proposed:
```
Build a durable, professional-grade deck in hours with our Kiln Dried Pressure Treated Wood Deck Kit. Engineered lumber, galvanized hardware, and no special tools needed. Shop now at A-DIY.
```
Note: pre-cut (main kit SEO says 'Engineered lumber')

```graphql
mutation UpdateSeo($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { description } }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15266649866262",
    "seo": {
      "description": "Build a durable, professional-grade deck in hours with our Kiln Dried Pressure Treated Wood Deck Kit. Engineered lumber, galvanized hardware, and no special tools needed. Shop now at A-DIY."
    }
  }
}
```

### Pressure Treated (Kiln Dried) Wood Deck Kit - Balance Payment — `pressure-treated-kiln-dried-wood-deck-kit-balance-payment` — `gid://shopify/Product/15256041488406` (UNLISTED)

Current:
```
Build a durable, professional-grade deck in hours with our Kiln Dried Pressure Treated Wood Deck Kit. Pre-cut lumber, galvanized hardware, and no special tools needed. Shop now at A-DIY.
```
Proposed:
```
Build a durable, professional-grade deck in hours with our Kiln Dried Pressure Treated Wood Deck Kit. Engineered lumber, galvanized hardware, and no special tools needed. Shop now at A-DIY.
```
Note: pre-cut (main kit SEO says 'Engineered lumber')

```graphql
mutation UpdateSeo($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { description } }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15256041488406",
    "seo": {
      "description": "Build a durable, professional-grade deck in hours with our Kiln Dried Pressure Treated Wood Deck Kit. Engineered lumber, galvanized hardware, and no special tools needed. Shop now at A-DIY."
    }
  }
}
```

### Steps - Composite Deck Kit — `steps-composite-deck-kit` — `gid://shopify/Product/15247412658198` (UNLISTED)

Current:
```
Add composite steps to your A-DIY deck. Pre-cut, color-matched and assembled with a drill in minutes. Ships free with your deck kit. Shop composite steps now.
```
Proposed:
```
Add composite steps to your A-DIY deck. Color-matched and assembled with a drill in minutes. Ships free with your deck kit. Shop composite steps now.
```
Note: pre-cut. NOTE: 'Ships free with your deck kit' kept — OWNER DECISION (shipping is $199 standard)

```graphql
mutation UpdateSeo($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { description } }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15247412658198",
    "seo": {
      "description": "Add composite steps to your A-DIY deck. Color-matched and assembled with a drill in minutes. Ships free with your deck kit. Shop composite steps now."
    }
  }
}
```

### A-DIY Composite Deck Kit — `a-diy-composite-deck-kit` — `gid://shopify/Product/10482443714582` (ACTIVE)

Current:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year warranty, and nationwide shipping. Shop now at A-DIY.
```
Proposed:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY.
```
Note: warranty: '25-year warranty' read as the whole kit; client decision 5-year structural + 25 years on composite boards

```graphql
mutation UpdateSeo($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { description } }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/10482443714582",
    "seo": {
      "description": "Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY."
    }
  }
}
```

### $250 / A-DIY Composite Deck Kit — `250-a-diy-composite-deck-kit` — `gid://shopify/Product/15252725497878` (UNLISTED)

Current:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year warranty, and nationwide shipping. Shop now at A-DIY.
```
Proposed:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY.
```
Note: warranty: '25-year warranty' read as the whole kit; client decision 5-year structural + 25 years on composite boards

```graphql
mutation UpdateSeo($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { description } }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15252725497878",
    "seo": {
      "description": "Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY."
    }
  }
}
```

### A-DIY Composite Deck Kit (Split Payments) — `a-diy-composite-deck-kit-split-payments` — `gid://shopify/Product/15266641969174` (UNLISTED)

Current:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year warranty, and nationwide shipping. Shop now at A-DIY.
```
Proposed:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY.
```
Note: warranty: '25-year warranty' read as the whole kit; client decision 5-year structural + 25 years on composite boards

```graphql
mutation UpdateSeo($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { description } }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15266641969174",
    "seo": {
      "description": "Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY."
    }
  }
}
```

### A-DIY Composite Deck Kit - Balance Payment — `a-diy-composite-deck-kit-balance-payment` — `gid://shopify/Product/15255996727318` (UNLISTED)

Current:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year warranty, and nationwide shipping. Shop now at A-DIY.
```
Proposed:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY.
```
Note: warranty: '25-year warranty' read as the whole kit; client decision 5-year structural + 25 years on composite boards

```graphql
mutation UpdateSeo($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { description } }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15255996727318",
    "seo": {
      "description": "Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY."
    }
  }
}
```

### A-DIY Composite Deck Kit (testing PDP) — `a-diy-composite-deck-kit-testing-pdp` — `gid://shopify/Product/15335588954134` (UNLISTED)

Current:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year warranty, and nationwide shipping. Shop now at A-DIY.
```
Proposed:
```
Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY.
```
Note: warranty: '25-year warranty' read as the whole kit; client decision 5-year structural + 25 years on composite boards

```graphql
mutation UpdateSeo($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { description } }
    userErrors { field message }
  }
}
```
```json
{
  "product": {
    "id": "gid://shopify/Product/15335588954134",
    "seo": {
      "description": "Build your dream deck effortlessly with A-DIY's Composite Deck Kit. No cutting or measuring required—just a power drill and a few hours. Premium materials, 25-year board warranty, 5-year structural warranty, and nationwide shipping. Shop now at A-DIY."
    }
  }
}
```


## 1C. Metafield `smart.shipping` (rich_text_field) — delivery time

All 9 deck-kit products carry "estimated delivery time of 7 to 14 days". Composite copies also link "support team" to `https://a-diy.com/pages/support@laccoo.com` (an old e-mail used as a page path, so a 404); the wood copies link to `/pages/contact-us`.

Current (wood, exact JSON):
```json
{"type":"root","children":[{"type":"paragraph","children":[{"type":"text","value":"All shipping is done using ground transportation, with an estimated delivery time of 7 to 14 days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. "}]},{"type":"paragraph","children":[{"type":"text","value":"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our ","italic":true},{"type":"link","url":"https://a-diy.com/pages/contact-us","title":null,"children":[{"type":"text","value":"Support Team","italic":true}]},{"type":"text","value":" will be able to share the approximated shipping duration","italic":true}]}]}
```
Current (composite, exact JSON):
```json
{"type":"root","children":[{"type":"paragraph","children":[{"type":"text","value":"All shipping is done using ground transportation, with an estimated delivery time of 7 to 14 days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. "}]},{"type":"paragraph","children":[{"type":"text","value":"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our ","italic":true},{"type":"link","url":"https://a-diy.com/pages/support@laccoo.com","title":null,"target":null,"children":[{"type":"text","value":"support team","italic":true}]},{"type":"text","value":" will be able to share the approximated shipping duration","italic":true}]}]}
```
**Change 1** — shipping time

Current (exact):
```html
with an estimated delivery time of 7 to 14 days.
```
Proposed:
```html
with an estimated delivery time of 10 to 14 business days.
```

**Change 2** — broken 'support team' link (old laccoo email used as a page path); wood kits link to /pages/contact-us

Current (exact):
```html
"url":"https://a-diy.com/pages/support@laccoo.com"
```
Proposed:
```html
"url":"https://a-diy.com/pages/contact-us"
```

One `metafieldsSet` call for all 9 products (`variables/metafields-smart-shipping.json`):

```graphql
mutation SetMetafields($metafields: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $metafields) {
    metafields { id namespace key owner { ... on Product { handle } } }
    userErrors { field message code }
  }
}
```
```json
{
  "metafields": [
    {
      "ownerId": "gid://shopify/Product/10482297798678",
      "namespace": "smart",
      "key": "shipping",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"All shipping is done using ground transportation, with an estimated delivery time of 10 to 14 business days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. \"}]},{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our \",\"italic\":true},{\"type\":\"link\",\"url\":\"https://a-diy.com/pages/contact-us\",\"title\":null,\"children\":[{\"type\":\"text\",\"value\":\"Support Team\",\"italic\":true}]},{\"type\":\"text\",\"value\":\" will be able to share the approximated shipping duration\",\"italic\":true}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15252726022166",
      "namespace": "smart",
      "key": "shipping",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"All shipping is done using ground transportation, with an estimated delivery time of 10 to 14 business days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. \"}]},{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our \",\"italic\":true},{\"type\":\"link\",\"url\":\"https://a-diy.com/pages/contact-us\",\"title\":null,\"children\":[{\"type\":\"text\",\"value\":\"Support Team\",\"italic\":true}]},{\"type\":\"text\",\"value\":\" will be able to share the approximated shipping duration\",\"italic\":true}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15266649866262",
      "namespace": "smart",
      "key": "shipping",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"All shipping is done using ground transportation, with an estimated delivery time of 10 to 14 business days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. \"}]},{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our \",\"italic\":true},{\"type\":\"link\",\"url\":\"https://a-diy.com/pages/contact-us\",\"title\":null,\"children\":[{\"type\":\"text\",\"value\":\"Support Team\",\"italic\":true}]},{\"type\":\"text\",\"value\":\" will be able to share the approximated shipping duration\",\"italic\":true}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15256041488406",
      "namespace": "smart",
      "key": "shipping",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"All shipping is done using ground transportation, with an estimated delivery time of 10 to 14 business days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. \"}]},{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our \",\"italic\":true},{\"type\":\"link\",\"url\":\"https://a-diy.com/pages/contact-us\",\"title\":null,\"children\":[{\"type\":\"text\",\"value\":\"Support Team\",\"italic\":true}]},{\"type\":\"text\",\"value\":\" will be able to share the approximated shipping duration\",\"italic\":true}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/10482443714582",
      "namespace": "smart",
      "key": "shipping",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"All shipping is done using ground transportation, with an estimated delivery time of 10 to 14 business days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. \"}]},{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our \",\"italic\":true},{\"type\":\"link\",\"url\":\"https://a-diy.com/pages/contact-us\",\"title\":null,\"target\":null,\"children\":[{\"type\":\"text\",\"value\":\"support team\",\"italic\":true}]},{\"type\":\"text\",\"value\":\" will be able to share the approximated shipping duration\",\"italic\":true}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15252725497878",
      "namespace": "smart",
      "key": "shipping",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"All shipping is done using ground transportation, with an estimated delivery time of 10 to 14 business days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. \"}]},{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our \",\"italic\":true},{\"type\":\"link\",\"url\":\"https://a-diy.com/pages/contact-us\",\"title\":null,\"target\":null,\"children\":[{\"type\":\"text\",\"value\":\"support team\",\"italic\":true}]},{\"type\":\"text\",\"value\":\" will be able to share the approximated shipping duration\",\"italic\":true}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15266641969174",
      "namespace": "smart",
      "key": "shipping",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"All shipping is done using ground transportation, with an estimated delivery time of 10 to 14 business days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. \"}]},{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our \",\"italic\":true},{\"type\":\"link\",\"url\":\"https://a-diy.com/pages/contact-us\",\"title\":null,\"target\":null,\"children\":[{\"type\":\"text\",\"value\":\"support team\",\"italic\":true}]},{\"type\":\"text\",\"value\":\" will be able to share the approximated shipping duration\",\"italic\":true}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15255996727318",
      "namespace": "smart",
      "key": "shipping",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"All shipping is done using ground transportation, with an estimated delivery time of 10 to 14 business days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. \"}]},{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our \",\"italic\":true},{\"type\":\"link\",\"url\":\"https://a-diy.com/pages/contact-us\",\"title\":null,\"target\":null,\"children\":[{\"type\":\"text\",\"value\":\"support team\",\"italic\":true}]},{\"type\":\"text\",\"value\":\" will be able to share the approximated shipping duration\",\"italic\":true}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15335588954134",
      "namespace": "smart",
      "key": "shipping",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"All shipping is done using ground transportation, with an estimated delivery time of 10 to 14 business days. Please note that delivery times may vary depending on your location and any unforeseen circumstances. \"}]},{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"*Shipping times may vary for any deliveries made outside the highlighted area in the map above. Our \",\"italic\":true},{\"type\":\"link\",\"url\":\"https://a-diy.com/pages/contact-us\",\"title\":null,\"target\":null,\"children\":[{\"type\":\"text\",\"value\":\"support team\",\"italic\":true}]},{\"type\":\"text\",\"value\":\" will be able to share the approximated shipping duration\",\"italic\":true}]}]}"
    }
  ]
}
```

## 1D. Metafield `smart.warranty` (rich_text_field) — warranty term

Client decision: **5-year structural warranty + 25 years on composite boards**.
- Wood main kit (`pressure-treated-kiln-dried-wood-deck-kit`): "Includes a 5-year structural warranty." — correct, **not changed**; used as the wording for the wood copies.
- Wood $250 / split / balance: "Includes a 5-year structural warranty and 25-year warranty on composite boards." — a wood kit has no composite boards → main wood kit's text.
- Composite main + $250 / split / balance / testing PDP: "…offer a generous 5-year warranty on all our decks." — does not say structural or mention the 25-year board warranty → adds both, keeping the sentence.

Current (wood copies, exact JSON):
```json
{"type":"root","children":[{"type":"paragraph","children":[{"type":"text","value":"Includes a 5-year structural warranty and 25-year warranty on composite boards."}]}]}
```
Current (composite, exact JSON):
```json
{"type":"root","children":[{"type":"paragraph","children":[{"type":"text","value":"We stand by the quality of our product and offer a generous 5-year warranty on all our decks."}]}]}
```
**Wood $250 / split / balance (3 products)**

**Change 1** — warranty: wood kit has no composite boards; text = main wood kit's own smart.warranty

Current (exact):
```html
Includes a 5-year structural warranty and 25-year warranty on composite boards.
```
Proposed:
```html
Includes a 5-year structural warranty.
```

**Composite main + 4 copies (5 products)**

**Change 1** — warranty: client decision 5-year structural + 25 years on composite boards

Current (exact):
```html
offer a generous 5-year warranty on all our decks.
```
Proposed:
```html
offer a generous 5-year structural warranty on all our decks, plus a 25-year warranty on the composite boards.
```

One `metafieldsSet` call for all 8 products (`variables/metafields-smart-warranty.json`):

```graphql
mutation SetMetafields($metafields: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $metafields) {
    metafields { id namespace key owner { ... on Product { handle } } }
    userErrors { field message code }
  }
}
```
```json
{
  "metafields": [
    {
      "ownerId": "gid://shopify/Product/15252726022166",
      "namespace": "smart",
      "key": "warranty",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"Includes a 5-year structural warranty.\"}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15266649866262",
      "namespace": "smart",
      "key": "warranty",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"Includes a 5-year structural warranty.\"}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15256041488406",
      "namespace": "smart",
      "key": "warranty",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"Includes a 5-year structural warranty.\"}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/10482443714582",
      "namespace": "smart",
      "key": "warranty",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"We stand by the quality of our product and offer a generous 5-year structural warranty on all our decks, plus a 25-year warranty on the composite boards.\"}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15252725497878",
      "namespace": "smart",
      "key": "warranty",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"We stand by the quality of our product and offer a generous 5-year structural warranty on all our decks, plus a 25-year warranty on the composite boards.\"}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15266641969174",
      "namespace": "smart",
      "key": "warranty",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"We stand by the quality of our product and offer a generous 5-year structural warranty on all our decks, plus a 25-year warranty on the composite boards.\"}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15255996727318",
      "namespace": "smart",
      "key": "warranty",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"We stand by the quality of our product and offer a generous 5-year structural warranty on all our decks, plus a 25-year warranty on the composite boards.\"}]}]}"
    },
    {
      "ownerId": "gid://shopify/Product/15335588954134",
      "namespace": "smart",
      "key": "warranty",
      "type": "rich_text_field",
      "value": "{\"type\":\"root\",\"children\":[{\"type\":\"paragraph\",\"children\":[{\"type\":\"text\",\"value\":\"We stand by the quality of our product and offer a generous 5-year structural warranty on all our decks, plus a 25-year warranty on the composite boards.\"}]}]}"
    }
  ]
}
```

## 1E. FLAGS on product metafields (not changed — owner decision)
- **`steps-composite-deck-kit` SEO** still says "Ships free with your deck kit." (kept in the draft above). Shipping is $199 standard; free shipping is only the end-of-month offer. Owner: keep, reword, or drop.
- Wood `custom.included` card "Engineered Lumber Parts" has the typo "kiln- dried" (space). Not drafted (outside the asked phrases); trivial fix if wanted.
- Composite SEO descriptions (5 products, 1B) were already ~215 characters and are ~250 after the warranty fix; search engines show about 155–160. Shortening is optional (not drafted).
