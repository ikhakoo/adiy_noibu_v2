# 23 · Live URLs on a-diy.com and how they map to the wireframe

Fetched on 2026-12-15 from `https://a-diy.com/sitemap.xml` and its 6 child sitemaps: products, pages, collections, blogs, articles and `sitemap_agentic_discovery.xml`. Each `<title>` was then fetched once with a generic User-Agent, at well under 2 requests a second. **All 231 sitemap URLs returned HTTP 200 with no redirects.** A few URLs that are not in the sitemap were also checked, because the wireframe or the live theme refers to them (see §0.2). Wireframe boards and templates come from `02`–`08` in this folder. Live-theme templates come from `09-live-theme.md` and `git ls-tree origin/main templates` in `adiy_noibu_v2` (read only).

Nothing was changed: no repo was modified and no redirects were created.

## 0. Summary

| Sitemap | URLs |
|---|---|
| products (home `/` + 2 products) | 3 |
| collections | 30 |
| pages | 179 |
| blogs | 1 |
| articles | 17 |
| agentic discovery (`/agents.md`) | 1 |
| **Total** | **231** |

| Cross-reference group | Count |
|---|---|
| (1) Live URLs the new theme must keep serving (sitemap URLs with a wireframe page) | **228** (+6 off-sitemap URLs, §0.2) |
|   …of which a proposal in the wireframe reports would change the URL (§4) | 28 collections (+1 thank-you page off-sitemap) |
| (2) Live URLs with no wireframe page (flag only) | **3** in the sitemap (+3 off-sitemap and 6 orphan live templates, §2) |
| (3) Wireframe pages with no live URL (new pages needed) | **0 real content pages**; 1 handle mismatch (thank-you); 2 product modes whose live URL was not found (§3) |
| (4) Proposed URL changes that would need Shopify URL redirects | up to **28** (+1 optional), and none if the hubs, materials and sizes stay as collections (§4) |

### 0.1 Coverage check
- **States 48/48 and cities 100/100:** the 148 `deck-builders-*` handles in `05-location-tracking.md` §5 match the live sitemap exactly. The only other `deck-builders-*` URL in the sitemap is `deck-builders-near-me` (the Directory).
- **Sizes 24/24:** 15 wood and 9 composite size collections, the same set as `03-shop.md` §11.
- **Articles 17/17:** each live article matches one wireframe Article board. Its live `<title>` equals the board's canvas title.
- **Deck-type pages 7/7. Company, guide and policy pages:** all matched except `free-design-consultation`.

### 0.2 Live URLs outside the sitemap (checked by hand)
| URL | HTTP / title | Notes |
|---|---|---|
| `/pages/tracking` | 200 · "Tracking – A-DIY" (noindex) | Wireframe Tracking (A-DIY Hub), `page.tracking.json`, linked from the footer. **Keep.** |
| `/pages/dc-ty-page` | 200 · "DC TY PAGE – A-DIY" (noindex) | Live Klaviyo thank-you page (`page.dc-ty-page.json`). Wireframe ThankYou proposes `/pages/consultation-thank-you`, which is **404** live (see §3 and §4). |
| `/products/250-pressure-treated-kiln-dried-wood-deck-kit`, `/products/250-a-diy-composite-deck-kit` | 200, unlisted (not in sitemap or `products.json`) | Wireframe ProductReserve / ReserveComp → `product.reserve.json`. The cart drawer reads these handles in hard-coded code. **Keep the handles.** |
| `/policies/shipping-policy`, `/refund-policy`, `/privacy-policy`, `/terms-of-service` | 200 (Shopify built-in policies) | These duplicate the `/pages/*-policy` pages. The live footer links to the **pages** (`/pages/privacy-policy` etc.), and only `/policies/shipping-policy` is also linked from the home page. The Reserve T&C body cites `/policies/terms-of-service`. |
| `/collections/all` | 200 "Products – A-DIY" | Linked from the live home page. Shopify serves it by default; the generic `collection.json` covers it. |
| `/cart`, `/search`, 404 | 200 | Wireframe Cart / Search / NotFound → `cart.json`, `search.json`, `404.json`. |

---
## 1. Every live URL, grouped by type, with title and template in the new theme

"Template in new theme" is the proposal in the wireframe report named in **Ref**. Where that proposal would change a live URL, the cell says so, followed by the option that keeps the URL ("→ keep as …"). That option is not decided; see §4.

### Home (1)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/` | 200 | A-DIY \| Pro Grade DIY Deck Kits. Built Smart. Priced Right. Delivered | Main | index.json | 02 |

### Products (2)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/products/pressure-treated-kiln-dried-wood-deck-kit` | 200 | Pressure Treated Kiln Dried Wood Deck Kit \| Easy DIY Installation – A-DIY | ProductWood | product.json | 04 |
| `/products/a-diy-composite-deck-kit` | 200 | A-DIY Composite Deck Kit \| Easy DIY Decking Solution – A-DIY | ProductComposite | product.json | 04 |

### Collections: shop (2)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/collections/deck-kit` | 200 | Deck Kit – A-DIY | **none** | ? (no wireframe; empty duplicate of deck-kits, 0 products) |  |
| `/collections/deck-kits` | 200 | DIY Deck Kits – Wood & Composite Deck Kits \| A-DIY | DeckKits | collection.deck-kits.json | 03 §1 |

### Collections: hubs (2)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/collections/deck-kits-by-size` | 200 | Deck Kits by Size – Wood & Composite DIY Deck Kits \| A-DIY | BySize | wireframe proposes page.by-size.json -> keep as collection.by-size.json | 03 §2 |
| `/collections/deck-kits-by-material` | 200 | Deck Kits by Material \| Pressure Treated & Composite \| A-DIY | ByMaterial | wireframe proposes page.by-material.json -> keep as collection.by-material.json | 03 §3 |

### Collections: material (2)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/collections/pressure-treated-wood-deck-kits` | 200 | Pressure Treated Wood Deck Kits \| DIY Deck Kits \| A-DIY | MaterialPage | wireframe proposes page.material.json -> keep as collection.material.json | 03 §4 |
| `/collections/composite-deck-kits` | 200 | Composite Deck Kits \| DIY Deck Kits \| A-DIY | MaterialComp | wireframe proposes page.material.json -> keep as collection.material.json | 03 §4 |

### Collections: size (24)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/collections/12x12-pressure-treated-deck-kit` | 200 | 12x12 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/12x18-pressure-treated-deck-kit` | 200 | 12x18 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/12x20-pressure-treated-deck-kit` | 200 | 12x20 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/12x24-pressure-treated-deck-kit` | 200 | 12x24 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/12x28-pressure-treated-deck-kit` | 200 | 12x28 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/16x16-pressure-treated-deck-kit` | 200 | 16x16 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/16x20-pressure-treated-deck-kit` | 200 | 16x20 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/16x24-pressure-treated-deck-kit` | 200 | 16x24 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/16x28-pressure-treated-deck-kit` | 200 | 16x28 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/6x12-pressure-treated-deck-kit` | 200 | 6x12 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/6x16-pressure-treated-deck-kit` | 200 | 6x16 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/6x20-pressure-treated-deck-kit` | 200 | 6x20 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/8x12-pressure-treated-deck-kit` | 200 | 8x12 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/8x16-pressure-treated-deck-kit` | 200 | 8x16 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/8x20-pressure-treated-deck-kit` | 200 | 8x20 Pressure Treated Deck \| DIY Deck Kit \| A-DIY | SizePage | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/12x12-composite-deck-kit` | 200 | 12x12 Composite Deck \| DIY Deck Kit \| A-DIY | SizeComp | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/12x16-composite-deck-kit` | 200 | 12x16 Composite Deck \| DIY Deck Kit \| A-DIY | SizeComp | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/12x20-composite-deck-kit` | 200 | 12x20 Composite Deck \| DIY Deck Kit \| A-DIY | SizeComp | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/12x24-composite-deck-kit` | 200 | 12x24 Composite Deck \| DIY Deck Kit \| A-DIY | SizeComp | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/12x28-composite-deck-kit` | 200 | 12x28 Composite Deck \| DIY Deck Kit \| A-DIY | SizeComp | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/16x16-composite-deck-kit` | 200 | 16x16 Composite Deck \| DIY Deck Kit \| A-DIY | SizeComp | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/16x20-composite-deck-kit` | 200 | 16x20 Composite Deck \| DIY Deck Kit \| A-DIY | SizeComp | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/16x24-composite-deck-kit` | 200 | 16x24 Composite Deck \| DIY Deck Kit \| A-DIY | SizeComp | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |
| `/collections/16x28-composite-deck-kit` | 200 | 16x28 Composite Deck \| DIY Deck Kit \| A-DIY | SizeComp | wireframe proposes metaobject/deck_size.json or page.size.json -> keep as collection.size.json | 03 §5 |

### Pages: company, guides, policies (23)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/pages/build-it-right-build-it-yourself` | 200 | Build it right, Build it yourself! – A-DIY | BuildRight | page.json (default) | 07 |
| `/pages/privacy-policy` | 200 | Privacy Policy – A-DIY | PolicyPrivacy | page.policy.json | 08 |
| `/pages/refund-policy` | 200 | Refund & Return Policy – A-DIY | PolicyRefund | page.policy.json | 08 |
| `/pages/terms-of-service` | 200 | Terms of Service – A-DIY | PolicyTerms | page.policy.json | 08 |
| `/pages/shipping-policy` | 200 | Shipping & Delivery Policy – A-DIY | Policy (shipping) | page.policy.json | 08 |
| `/pages/composite-vs-wood` | 200 | Composite vs Wood – A-DIY | CompositeVsWood | page.json (default) | 07 |
| `/pages/financing` | 200 | DIY Deck Kit Financing & Monthly Payments \| A-DIY | Financing | page.financing.json | 06 §9 |
| `/pages/design-consultation` | 200 | Design Consultation – A-DIY | Consultation | page.consultation.json | 06 §4 |
| `/pages/about-us` | 200 | about-us – A-DIY | About | page.about.json | 06 §8 |
| `/pages/contact-us` | 200 | Contact A-DIY - DIY Deck Kit Support & Assistance | Contact | page.contact.json | 06 §6 |
| `/pages/faq` | 200 | A-DIY Deck Kit FAQs | FAQ | page.faq.json | 06 §7 |
| `/pages/why-a-diy` | 200 | Why Choose A-DIY? Easy to Build DIY Deck Kits | WhyADIY | page.why-a-diy.json | 06 §2 |
| `/pages/accessibility-statement` | 200 | Accessibility Statement – A-DIY | PolicyAccess | page.policy.json | 08 |
| `/pages/reviews` | 200 | A-DIY Customer Reviews | Reviews | page.reviews.json | 06 §3 |
| `/pages/rv-decks` | 200 | RV Decks \| Easy Assembly \| A-DIY | RV | page.rv-decks.json | 07 §3 |
| `/pages/why-do-customers-choose-a-diy` | 200 | Why Do Customers Choose A-DIY | WhyCustomers | page.landing-why-customers.json (layout theme.landing) | 07 §5 |
| `/pages/how-to-build-your-own-deck` | 200 | How to build your own deck – A-DIY | HowTo | page.landing-how-to.json (layout theme.landing) | 07 §4 |
| `/pages/a-diy-warranty` | 200 | A-DIY Deck Kit Warranty \| Built to Last | PolicyWarranty | page.policy.json | 08 |
| `/pages/250-deck-deposite-terms-conditions` | 200 | $250 Order Deposit Terms & Conditions – A-DIY | PolicyReserve | page.policy.json | 08 |
| `/pages/data-sharing-opt-out` | 200 | Your privacy choices – A-DIY | DataSharing | page.data-sharing.json | 06 §11 |
| `/pages/partners` | 200 | Partner Program – A-DIY | Partners | page.partners.json | 06 §10 |
| `/pages/deck-builders-near-me` | 200 | Deck Builders by State: Costs, Permits and a Faster Way to Build – A-DIY | Directory | page.deck-builders.json | 05 §1 |
| `/pages/deck-vs-patio` | 200 | Deck vs Patio – A-DIY | DeckVsPatio | page.deck-vs-patio.json | 07 §2 |

### Pages: deck types (7)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/pages/floating-deck-kits` | 200 | Floating Deck Kits - Build in Under 1 Hour \| A-DIY | Floating | page.deck-type.json | 07 §1 |
| `/pages/deck-kits-for-mobile-homes` | 200 | DIY Deck Kits for Mobile Homes - Pre-Built \| A-DIY | TypeMobile | page.deck-type.json | 07 §1 |
| `/pages/backyard-decks` | 200 | Backyard Decks: Pro-Grade DIY Deck Kits \| A-DIY | TypeBackyard | page.deck-type.json | 07 §1 |
| `/pages/diy-deck-kits` | 200 | DIY Deck Kits: Backyard, Floating, RV, Portable & More \| A-DIY | TypeDIY | page.deck-type.json | 07 §1 |
| `/pages/portable-patio-deck-kits` | 200 | Portable Patio Deck Kit \| Assemble in Hours \| A-DIY | TypePatio | page.deck-type.json | 07 §1 |
| `/pages/prefabricated-diy-deck-kits` | 200 | Prefabricated DIY Deck Kits \| Modular Decks \| A-DIY | TypePrefab | page.deck-type.json | 07 §1 |
| `/pages/outdoor-platform-deck` | 200 | Outdoor Platform Deck Kits \| Ready-to-Assemble \| A-DIY | TypePlatform | page.deck-type.json | 07 §1 |

### Pages: states (48)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/pages/deck-builders-new-york` | 200 | Deck Builders in New York, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-california` | 200 | Deck Builders in California, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-new-jersey` | 200 | Deck Builders in New Jersey, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-massachusetts` | 200 | Deck Builders in Massachusetts, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-texas` | 200 | Deck Builders in Texas, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-florida` | 200 | Deck Builders in Florida, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-ohio` | 200 | Deck Builders in Ohio, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-michigan` | 200 | Deck Builders in Michigan, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-pennsylvania` | 200 | Deck Builders in Pennsylvania, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-virginia` | 200 | Deck Builders in Virginia, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-washington` | 200 | Deck Builders in Washington, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-alabama` | 200 | Deck Builders in Alabama, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-arizona` | 200 | Deck Builders in Arizona, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-arkansas` | 200 | Deck Builders in Arkansas, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-colorado` | 200 | Deck Builders in Colorado, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-connecticut` | 200 | Deck Builders in Connecticut, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-delaware` | 200 | Deck Builders in Delaware, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-georgia` | 200 | Deck Builders in Georgia, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-idaho` | 200 | Deck Builders in Idaho, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-illinois` | 200 | Deck Builders in Illinois, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-indiana` | 200 | Deck Builders in Indiana, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-iowa` | 200 | Deck Builders in Iowa, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-kansas` | 200 | Deck Builders in Kansas, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-kentucky` | 200 | Deck Builders in Kentucky, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-louisiana` | 200 | Deck Builders in Louisiana, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-maine` | 200 | Deck Builders in Maine, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-maryland` | 200 | Deck Builders in Maryland, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-minnesota` | 200 | Deck Builders in Minnesota, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-mississippi` | 200 | Deck Builders in Mississippi, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-missouri` | 200 | Deck Builders in Missouri, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-montana` | 200 | Deck Builders in Montana, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-nebraska` | 200 | Deck Builders in Nebraska, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-nevada` | 200 | Deck Builders in Nevada, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-north-carolina` | 200 | Deck Builders in North Carolina, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-north-dakota` | 200 | Deck Builders in North Dakota, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-oklahoma` | 200 | Deck Builders in Oklahoma, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-new-hampshire` | 200 | Deck Builders in New Hampshire, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-new-mexico` | 200 | Deck Builders in New Mexico, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-oregon` | 200 | Deck Builders in Oregon, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-rhode-island` | 200 | Deck Builders in Rhode Island, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-south-carolina` | 200 | Deck Builders in South Carolina, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-south-dakota` | 200 | Deck Builders in South Dakota, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-vermont` | 200 | Deck Builders in Vermont, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-west-virginia` | 200 | Deck Builders in West Virginia, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-tennessee` | 200 | Deck Builders in Tennessee, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-utah` | 200 | Deck Builders in Utah, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-wisconsin` | 200 | Deck Builders in Wisconsin, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |
| `/pages/deck-builders-wyoming` | 200 | Deck Builders in Wyoming, Costs, Permits and a Faster Way to Build – A-DIY | State / StateB (+StateAll data) | page.state.json | 05 §2 |

### Pages: cities (100)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/pages/deck-builders-buffalo-ny` | 200 | Deck Builders Near Me in Buffalo, NY \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-brentwood-ny` | 200 | Deck Builders Near Me in Brentwood, NY \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-new-york-city` | 200 | Deck Builders Near Me in New York City \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-brooklyn-ny` | 200 | Deck Builders Near Me in Brooklyn, NY \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-central-islip-ny` | 200 | Deck Builders Near Me in Central Islip, NY \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-kings-park-ny` | 200 | Deck Builders Near Me in Kings Park, NY \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-rochester-ny` | 200 | Deck Builders Near Me in Rochester, NY \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-albany-ny` | 200 | Deck Builders Near Me in Albany, NY \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-holtsville-ny` | 200 | Deck Builders Near Me in Holtsville, NY \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-binghamton-ny` | 200 | Deck Builders Near Me in Binghamton, NY \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-los-angeles-ca` | 200 | Deck Builders Near Me in Los Angeles, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-san-jose-ca` | 200 | Deck Builders Near Me in San Jose, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-winnetka-ca` | 200 | Deck Builders Near Me in Winnetka, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-san-diego-ca` | 200 | Deck Builders Near Me in San Diego, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-belmont-ca` | 200 | Deck Builders Near Me in Belmont, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-sacramento-ca` | 200 | Deck Builders Near Me in Sacramento, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-lancaster-ca` | 200 | Deck Builders Near Me in Lancaster, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-concord-ca` | 200 | Deck Builders Near Me in Concord, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-bay-area-ca` | 200 | Deck Builders Near Me in the Bay Area, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-orange-county-ca` | 200 | Deck Builders Near Me in Orange County, CA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-pittsburgh-pa` | 200 | Deck Builders Near Me in Pittsburgh, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-west-chester-pa` | 200 | Deck Builders Near Me in West Chester, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-cranberry-township-pa` | 200 | Deck Builders Near Me in Cranberry Township, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-chester-county-pa` | 200 | Deck Builders Near Me in Chester County, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-bucks-county-pa` | 200 | Deck Builders Near Me in Bucks County, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-doylestown-pa` | 200 | Deck Builders Near Me in Doylestown, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-philadelphia-pa` | 200 | Deck Builders Near Me in Philadelphia, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-lansdale-pa` | 200 | Deck Builders Near Me in Lansdale, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-blue-bell-pa` | 200 | Deck Builders Near Me in Blue Bell, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-horsham-pa` | 200 | Deck Builders Near Me in Horsham, PA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-ashburn-va` | 200 | Deck Builders Near Me in Ashburn, VA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-northern-virginia` | 200 | Deck Builders Near Me in Northern Virginia \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-loudoun-county-va` | 200 | Deck Builders Near Me in Loudoun County, VA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-fairfax-va` | 200 | Deck Builders Near Me in Fairfax, VA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-leesburg-va` | 200 | Deck Builders Near Me in Leesburg, VA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-richmond-va` | 200 | Deck Builders Near Me in Richmond, VA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-fredericksburg-va` | 200 | Deck Builders Near Me in Fredericksburg, VA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-alexandria-va` | 200 | Deck Builders Near Me in Alexandria, VA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-bristow-va` | 200 | Deck Builders Near Me in Bristow, VA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-chantilly-va` | 200 | Deck Builders Near Me in Chantilly, VA \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-columbus-oh` | 200 | Deck Builders Near Me in Columbus, OH \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-westerville-oh` | 200 | Deck Builders Near Me in Westerville, OH \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-dayton-oh` | 200 | Deck Builders Near Me in Dayton, OH \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-toledo-oh` | 200 | Deck Builders Near Me in Toledo, OH \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-cincinnati-oh` | 200 | Deck Builders Near Me in Cincinnati, OH \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-cleveland-oh` | 200 | Deck Builders Near Me in Cleveland, OH \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-akron-oh` | 200 | Deck Builders Near Me in Akron, OH \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-northern-ohio` | 200 | Deck Builders Near Me in Northern Ohio \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-mason-oh` | 200 | Deck Builders Near Me in Mason, OH \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-hudson-oh` | 200 | Deck Builders Near Me in Hudson, OH \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-elizabeth-nj` | 200 | Deck Builders Near Me in Elizabeth, NJ \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-cherry-hill-nj` | 200 | Deck Builders Near Me in Cherry Hill, NJ \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-haddonfield-nj` | 200 | Deck Builders Near Me in Haddonfield, NJ \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-plainfield-nj` | 200 | Deck Builders Near Me in Plainfield, NJ \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-colts-neck-nj` | 200 | Deck Builders Near Me in Colts Neck, NJ \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-middletown-nj` | 200 | Deck Builders Near Me in Middletown, NJ \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-south-jersey` | 200 | Deck Builders Near Me in South Jersey \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-bergen-county-nj` | 200 | Deck Builders Near Me in Bergen County, NJ \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-verona-nj` | 200 | Deck Builders Near Me in Verona, NJ \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-bloomfield-nj` | 200 | Deck Builders Near Me in Bloomfield, NJ \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-pensacola-fl` | 200 | Deck Builders Near Me in Pensacola, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-panama-city-fl` | 200 | Deck Builders Near Me in Panama City, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-gainesville-fl` | 200 | Deck Builders Near Me in Gainesville, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-miami-fl` | 200 | Deck Builders Near Me in Miami, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-tampa-fl` | 200 | Deck Builders Near Me in Tampa, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-deerfield-beach-fl` | 200 | Deck Builders Near Me in Deerfield Beach, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-brandon-fl` | 200 | Deck Builders Near Me in Brandon, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-riverview-fl` | 200 | Deck Builders Near Me in Riverview, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-jacksonville-fl` | 200 | Deck Builders Near Me in Jacksonville, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-orlando-fl` | 200 | Deck Builders Near Me in Orlando, FL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-parker-co` | 200 | Deck Builders Near Me in Parker, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-denver-co` | 200 | Deck Builders Near Me in Denver, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-castle-rock-co` | 200 | Deck Builders Near Me in Castle Rock, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-aurora-co` | 200 | Deck Builders Near Me in Aurora, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-highlands-ranch-co` | 200 | Deck Builders Near Me in Highlands Ranch, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-colorado-springs-co` | 200 | Deck Builders Near Me in Colorado Springs, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-arvada-co` | 200 | Deck Builders Near Me in Arvada, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-fort-collins-co` | 200 | Deck Builders Near Me in Fort Collins, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-boulder-co` | 200 | Deck Builders Near Me in Boulder, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-littleton-co` | 200 | Deck Builders Near Me in Littleton, CO \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-glenview-il` | 200 | Deck Builders Near Me in Glenview, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-wilmette-il` | 200 | Deck Builders Near Me in Wilmette, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-deerfield-il` | 200 | Deck Builders Near Me in Deerfield, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-highland-park-il` | 200 | Deck Builders Near Me in Highland Park, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-northbrook-il` | 200 | Deck Builders Near Me in Northbrook, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-chicago-il` | 200 | Deck Builders Near Me in Chicago, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-long-grove-il` | 200 | Deck Builders Near Me in Long Grove, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-naperville-il` | 200 | Deck Builders Near Me in Naperville, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-rockford-il` | 200 | Deck Builders Near Me in Rockford, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-palatine-il` | 200 | Deck Builders Near Me in Palatine, IL \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-montgomery-county-md` | 200 | Deck Builders Near Me in Montgomery County, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-silver-spring-md` | 200 | Deck Builders Near Me in Silver Spring, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-baltimore-md` | 200 | Deck Builders Near Me in Baltimore, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-bethesda-md` | 200 | Deck Builders Near Me in Bethesda, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-baltimore-county-md` | 200 | Deck Builders Near Me in Baltimore County, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-annapolis-md` | 200 | Deck Builders Near Me in Annapolis, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-rockville-md` | 200 | Deck Builders Near Me in Rockville, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-gaithersburg-md` | 200 | Deck Builders Near Me in Gaithersburg, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-glen-burnie-md` | 200 | Deck Builders Near Me in Glen Burnie, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |
| `/pages/deck-builders-frederick-md` | 200 | Deck Builders Near Me in Frederick, MD \| DIY Deck Kits \| A-DIY | City / CityB (+CityAll data) | page.city.json | 05 §3 |

### Pages: no wireframe (1)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/pages/free-design-consultation` | 200 | free-design-consultation – A-DIY | **none** | ? |  |

### Blog (1)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/blogs/news` | 200 | News – A-DIY | Blog / Blog2 / Blog3 | blog.json | 08 §1 |

### Articles (17)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/blogs/news/transform-your-backyard-why-diy-deck-kits-are-the-smart-choice-for-homeowners` | 200 | Transform Your Backyard: Why DIY Deck Kits Are the Smart Choice for Ho – A-DIY | Article17 | article.json | 08 §2 |
| `/blogs/news/how-long-does-it-take-to-build-a-deck` | 200 | How Long Does It Take to Build a Deck? A-DIY vs Contractor | Article16 | article.json | 08 §2 |
| `/blogs/news/does-a-deck-add-value-to-your-home` | 200 | 6 Ways a Deck Adds Value to Your Home \| A-DIY | Article15 | article.json | 08 §2 |
| `/blogs/news/deck-vs-patio-guide` | 200 | Deck vs. Patio: Which Is Better for Your Home (2026 Guide) \| A-DIY | Article14 | article.json | 08 §2 |
| `/blogs/news/how-to-build-ground-level-deck` | 200 | The Benefits of A Modular Deck Kit Explained \| A-DIY | Article13 | article.json | 08 §2 |
| `/blogs/news/pvc-vs-composite-decking` | 200 | PVC vs. Composite Decking - Which is Better? A-DIY | Article12 | article.json | 08 §2 |
| `/blogs/news/how-to-build-ground-level-deck-step-by-step` | 200 | How to Build a DIY Ground Level Deck Without Heavy Tools \| A-DIY | Article11 | article.json | 08 §2 |
| `/blogs/news/backyard-deck-ideas-on-budget` | 200 | Backyard Deck Ideas on a Budget (2026) \| A-DIY | Article10 | article.json | 08 §2 |
| `/blogs/news/save-money-building-a-deck` | 200 | 5 Ways to Save Money When Building a Deck in 2026 \| A-DIY | Article09 | article.json | 08 §2 |
| `/blogs/news/modular-decking-system-worth-it` | 200 | 5 Reasons A Modular Decking System is Worth It \| A-DIY | Article08 | article.json | 08 §2 |
| `/blogs/news/best-alternatives-to-wooden-decking` | 200 | The Best Alternatives to Wooden Decking in 2026 \| A-DIY | Article07 | article.json | 08 §2 |
| `/blogs/news/diy-outdoor-platform-deck-guide` | 200 | DIY Outdoor Platform Decks: Everything You Need to Know \| A-DIY | Article06 | article.json | 08 §2 |
| `/blogs/news/deck-design-ideas-backyard` | 200 | 18 Deck Design Ideas to Transform Your Backyard in 2026 \| A-DIY | Article05 | article.json | 08 §2 |
| `/blogs/news/best-deck-materials` | 200 | Best Deck Material Options for 2026: A Buying Guide \| A-DIY | Article04 | article.json | 08 §2 |
| `/blogs/news/decorate-new-deck` | 200 | How to Decorate a New Deck? Deck Decorating Ideas \| A-DIY | Article03 | article.json | 08 §2 |
| `/blogs/news/clean-a-composite-deck` | 200 | How to Clean Composite Decking? (From Experts) \| A-DIY | Article | article.json | 08 §2 |
| `/blogs/news/7-deck-privacy-ideas-for-your-outdoor-space-deck` | 200 | 7 Deck Privacy Ideas for Your Backyard Deck \| A-DIY | Article01 | article.json | 08 §2 |

### Agentic discovery (1)

| URL | HTTP | Live `<title>` | Wireframe board | Template in new theme | Ref |
|---|---|---|---|---|---|
| `/agents.md` | 200 | – | **none** | Shopify-generated (not a theme template) |  |

---
## 2. Live URLs with no wireframe page (flagged, not decided)

| URL | What it is live | Flag |
|---|---|---|
| `/pages/free-design-consultation` | 200, title "free-design-consultation – A-DIY" (raw handle). It uses the **same template and the same sections** as `/pages/design-consultation`, and both pages point their canonical tag at themselves. | Duplicate of the Consultation page. The live footer and home page link to `design-consultation`. Decide whether to keep it, assign it `page.consultation.json` too, or redirect it. |
| `/collections/deck-kit` | 200, "Deck Kit – A-DIY", **0 products** | Empty near-duplicate of `/collections/deck-kits`. The generic `collection.json` will render it unless it is removed or redirected. |
| `/agents.md` | 200, Shopify-generated agentic-discovery file | Not a theme page. No template is needed; noted only for completeness. |
| *(off-sitemap)* `/policies/*` ×4 | Shopify built-in policy pages | They duplicate the `/pages/*-policy` pages. A theme can only style them (`08-blog-policies.md` §3.6). |
| *(off-sitemap)* split-payment products | Live has `product.split-payments.json`, but no product URL using it was found (`products.json` lists only the 2 standard products, and the sitemap has only 2) | See §3. |
| *(live theme only, origin/main)* orphan page templates | `page.pavers-vs-decks`, `page.deck-kits-usa`, `page.florida-deck-kits`, `page.new-jersey`, `page.new-york-deck-guide`, `page.texas-deck-kit`, `page.seo`, `page.informatic-pages`, `product.products-testing` | No sitemap URL uses them by handle. They may serve unpublished or hidden pages. Check in Shopify admin (Online Store → Pages → template) before the switch, because pages assigned to a template that no longer exists fall back to `page.json`. |

Also check: `templates/robots.txt.liquid` on live (named AI-crawler groups). The wireframe has no equivalent. Carry it over if wanted.

## 3. Wireframe pages with no live URL (new pages needed)

Every wireframe content page already has a live URL, so **no new content page is needed**. Remaining items:

| Wireframe board | Proposed URL / template | Live status | Note |
|---|---|---|---|
| ThankYou (`06` §5) | `/pages/consultation-thank-you`, `page.consultation-thank-you.json` | **404**. Live uses `/pages/dc-ty-page` | Handle mismatch. Either assign the new template to the existing `dc-ty-page` (no change), or create the new page and update the Klaviyo form redirect. The page is noindex, so a URL redirect is optional. |
| ProductSplit / SplitComp (`04`) | `product.split.json` | Live template `product.split-payments.json` exists, but no product URL was found | Find which product(s) use it in admin. If they are the 2 main products with an alternate template, nothing new is needed. |
| ProductReserve / ReserveComp | `product.reserve.json` | Live as unlisted `/products/250-*` | Not new: assign the template to those 2 products. |
| Cart, Search, NotFound | system templates | exist | Not new. |
| SizeAll, StateAll, CityAll, OldProduct | – | – | Reviewer or extra boards only (do not build). |

## 4. Proposed URL changes that would need a Shopify URL redirect

None of these are decided. Redirects are only needed if the option in the "Wireframe proposal" column is chosen. **The live theme already serves every one of these URLs as a collection with metaobject data** (`collection.deck-size-master`, `collection.deck-material`, `collection.deck-material-hub`, `collection.deck-sizes`, via `collection.metafields.custom.deck_size` → `deck_size_page`). That shows the "keep" option works without any redirect.

| # | Live URL(s) | Wireframe proposal | New URL it would create | Redirects | Keep option (no redirect) |
|---|---|---|---|---|---|
| 1 | 24 × `/collections/<WxL>-pressure-treated-deck-kit` / `-composite-deck-kit` | `03` §0.1: metaobject web pages `templates/metaobject/deck_size.json`, or `page.size.json` | `/pages/<prefix>/<entry>` or `/pages/<handle>` | **24** | `collection.size.json` with a collection metafield pointing to `deck_size` (as live does) |
| 2 | `/collections/pressure-treated-wood-deck-kits`, `/collections/composite-deck-kits` | `page.material.json` | `/pages/…` | **2** | `collection.material.json` |
| 3 | `/collections/deck-kits-by-size` | `page.by-size.json` | `/pages/…` | **1** | `collection.by-size.json` (render the cards from metaobjects, not `collection.products`) |
| 4 | `/collections/deck-kits-by-material` | `page.by-material.json` | `/pages/…` | **1** | `collection.by-material.json` |
| 5 | `/pages/dc-ty-page` (off-sitemap, noindex) | `/pages/consultation-thank-you` | new page | 1 (optional) | Assign the new template to `dc-ty-page` |
| 6 | 148 × `/pages/deck-builders-*` | `05` §4.1 already recommends **keeping** these as pages. The metaobject-page alternative would move them to `/pages/deck_state/<h>` and `/pages/deck_city/<h>` | – | 0 (148 if the alternative is chosen) | as proposed |
| 7 | `/pages/{privacy,refund,terms-of-service,shipping}-policy` | `08` §3.6 option (a) would make the built-in `/policies/*` the footer targets | – | 0. The pages can stay (the live footer already uses them); only links change | Keep the pages on `page.policy.json`. The `/policies/*` duplicates remain because Shopify always serves them. |

**Total, if every proposal is taken as drawn: 28 collection redirects (+1 optional thank-you redirect).** If the hub, material and size pages stay as collections, no redirects are needed. Products, blog, articles, location pages, deck-type, company and guide pages keep their live handles under every proposal.

## 5. Other things noticed (titles)
- Some live `<title>` values look like raw handles: `/pages/about-us` "about-us – A-DIY" and `/pages/free-design-consultation` "free-design-consultation – A-DIY". Article17's title is cut off ("…Smart Choice for Ho – A-DIY"); the wireframe canvas title is cut off the same way.
- `/blogs/news/how-to-build-ground-level-deck` has the title "The Benefits of A Modular Deck Kit Explained" (Article13). The handle does not match the content, and a second article, `…-step-by-step`, covers the ground-level deck topic. Keep the handle (it is live), but be aware of this.
- The handle `/pages/250-deck-deposite-terms-conditions` contains the typo "deposite". The reserve product template links to it, so keep it.
- `/pages/deck-vs-patio` (DeckVsPatio guide page) and `/blogs/news/deck-vs-patio-guide` (Article14) both exist live and both have wireframe boards. They target the same topic.
- City titles use "Deck Builders Near Me in <City>, <ST> | DIY Deck Kits | A-DIY". State titles use "Deck Builders in <State>, Costs, Permits and a Faster Way to Build – A-DIY".
