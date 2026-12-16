# SEO description and hero alt fixes (applied 2026-12-16)

Owner approval: "yes to descriptions and alt text". No theme was touched.
Rollback: `/home/user/wireframe/import/rollback/seo-alt-20261216T101508Z/` (`seo-before.json`, `seo-plan.json`, `alt-before-and-plan.json`). Log: `run-log.jsonl`, run `seo-alt-fixes`.

## Task 1: SEO meta descriptions (10 records)

Written only to the `global.description_tag` metafield in one atomic `metafieldsSet` with compareDigest, so SEO titles could not be touched. Read-back confirmed new values; title_tag, title, handle and status are unchanged. The collection and the two products have no SEO title override (null before and after).

| Type | Handle | Old | New (chars) |
|---|---|---|---|
| page | `diy-deck-kits` | Find the right DIY deck kit for your yard, RV, mobile home, or patio. A-DIY's patent-pending kits are pre-cut, and built to contractor standards. Shop your deck today. (167) | Find the right DIY deck kit for your yard, RV, mobile home, or patio. A-DIY's patented kits are precision-cut and built to contractor standards. Shop today. (156) |
| page | `prefabricated-diy-deck-kits` | A-DIY prefabricated deck kits are professionally engineered, pre-cut to size, and assembled with one drill. 0% financing available. Shop prefab deck package now. (161) | A-DIY prefabricated deck kits are professionally engineered, precision-cut to size, and assembled with one drill. 0% financing available. Shop now. (147) |
| collection | `deck-kit` | Browse every A-DIY deck kit in one place: composite and pressure-treated wood, pre-cut and ready to assemble in hours. Free shipping and 0% financing available. (160) | Browse every A-DIY deck kit in one place: composite and pressure-treated wood, precision-cut and ready to assemble in hours. 0% financing available. (148) |
| page | `backyard-decks` | Transform your backyard with A-DIY's professional-grade backyard deck kits. Easy assembly and stunning results. Free shipping. 0% financing. Order today. (153) | Transform your backyard with A-DIY's professional-grade backyard deck kits. Easy assembly and stunning results. 0% financing. Order today. (138) |
| page | `portable-patio-deck-kits` | Shop A-DIY portable patio deck kits. Contractor-grade quality, easy assembly, and portable. Free shipping. 0% financing available. Order today (142) | Shop A-DIY portable patio deck kits. Contractor-grade quality, easy assembly, and portable. 0% financing available. Order today. (128) |
| page | `outdoor-platform-deck` | Build your outdoor deck in hours with ready-to-build outdoor platform deck kits. Free shipping, easy assembly, & professional-grade quality. Shop now. (150) | Build your outdoor deck in hours with ready-to-build outdoor platform deck kits. Easy assembly & professional-grade quality. Shop now. (134) |
| page | `deck-kits-for-mobile-homes` | Upgrade your entry with DIY deck kits for mobile homes. Freestanding, adjustable height, builds in under an hour, ships free to your door. (138) | Upgrade your entry with DIY deck kits for mobile homes. Freestanding, adjustable height, builds in under an hour, delivered to your door. (137) |
| page | `floating-deck-kits` | Professional-grade floating deck kits delivered to your door. Our DIY deck kits can be assembled in under 1 hour. Starting at $20/sqft. Browse and shop at A-DIY. (161) | Professional-grade floating deck kits delivered to your door. Our DIY deck kits can be assembled in under 1 hour. Browse and shop at A-DIY. (139) |
| product | `steps-cedar-wood` | Add pressure-treated, kiln-dried wood steps to your A-DIY deck. Pre-cut to size and drill-assembled in minutes. Ships with your kit. Shop wood deck steps now. (158) | Add pressure-treated, kiln-dried wood steps to your A-DIY deck. Precision-cut to size and drill-assembled in minutes. Ships with your kit. Shop now. (148) |
| product | `steps-composite-deck-kit` | Add composite steps to your A-DIY deck. Color-matched and assembled with a drill in minutes. Ships free with your deck kit. Shop composite steps now. (149) | Add composite steps to your A-DIY deck. Color-matched and assembled with a drill in minutes. Ships with your deck kit. Shop composite steps now. (144) |

## Task 2: `deck_size_page` hero_image_alt (24 metaobjects)

Field: `hero_image_alt`. Written with `metaobjectUpdate` sending only that field. A full-field before/after diff showed that only `hero_image_alt` changed on the 24 records; `wood-material` and `composite-material` were not touched.

| Handle | Photo | Old | New |
|---|---|---|---|
| `wood-12x12-seo` | wood-lounge-umbrella | 12x12 pressure-treated wood deck with outdoor lounge seating outside a sliding door | Unstained pressure-treated wood deck with a sectional sofa and teal umbrella, in a yard by a garage |
| `wood-12x18-seo` | wood-lounge-umbrella | 12x18 pressure-treated wood deck kit from A-DIY, built by a customer, with stairs added | A-DIY pressure-treated wood deck kit, built by a customer, with a sectional sofa and teal umbrella |
| `wood-12x20-seo` | wood-lounge-umbrella | 12x20 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | Customer-built A-DIY pressure-treated wood deck set up as an outdoor lounge with a sectional sofa and teal umbrella |
| `wood-12x24-seo` | wood-lounge-umbrella | 12x24 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | A-DIY pressure-treated wood deck kit, built by a customer, with a sectional sofa and teal umbrella beside a garage |
| `wood-12x28-seo` | wood-lounge-umbrella | 12x28 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | Unstained pressure-treated wood deck from A-DIY, built by a customer and set up as a lounge with a teal umbrella |
| `wood-16x16-seo` | wood-lounge-umbrella | 16x16 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | Customer-built A-DIY pressure-treated wood deck set up as an outdoor lounge with a sectional sofa and teal umbrella |
| `wood-16x20-seo` | wood-airstream | 16x20 pressure-treated wood deck kit from A-DIY, built by a customer beside their RV | A-DIY pressure-treated wood deck kit, built by a customer beside an Airstream trailer |
| `wood-16x24-seo` | wood-lounge-umbrella | 16x24 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | A-DIY pressure-treated wood deck kit, built by a customer, with a sectional sofa and teal umbrella beside a garage |
| `wood-16x28-seo` | wood-lounge-umbrella | 16x28 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | Unstained pressure-treated wood deck from A-DIY, built by a customer and set up as a lounge with a teal umbrella |
| `wood-6x12-seo` | wood-lounge-umbrella | 6x12 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | Customer-built A-DIY pressure-treated wood deck set up as an outdoor lounge with a sectional sofa and teal umbrella |
| `wood-6x16-seo` | wood-lounge-umbrella | 6x16 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | A-DIY pressure-treated wood deck kit, built by a customer, with a sectional sofa and teal umbrella beside a garage |
| `wood-6x20-seo` | wood-lounge-umbrella | 6x20 pressure-treated wood deck kit from A-DIY, assembled by a customer in a day | A-DIY pressure-treated wood deck kit, built by a customer and set up as an outdoor lounge with a teal umbrella |
| `wood-8x12-seo` | wood-lounge-umbrella | 8x12 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | Unstained pressure-treated wood deck from A-DIY, built by a customer and set up as a lounge with a teal umbrella |
| `wood-8x16-seo` | wood-lounge-umbrella | 8x16 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | Customer-built A-DIY pressure-treated wood deck set up as an outdoor lounge with a sectional sofa and teal umbrella |
| `wood-8x20-seo` | wood-lounge-umbrella | 8x20 pressure-treated wood deck kit from A-DIY, built by a customer and set up as an outdoor lounge | A-DIY pressure-treated wood deck kit, built by a customer, with a sectional sofa and teal umbrella beside a garage |
| `composite-12x12-seo` | composite-gray-lounge | 12x12 composite deck kit from A-DIY, built by a customer | Gray composite deck kit from A-DIY, built by a customer, with patio furniture |
| `composite-12x16-seo` | composite-gray-lounge | 12x16 composite deck kit from A-DIY, in Amazon Gray, built by a customer | A-DIY composite deck kit in Amazon Gray, built by a customer, with patio furniture |
| `composite-12x20-seo` | composite-gray-lounge | 12x20 composite deck kit from A-DIY, in Amazon Gray, built by a customer | Customer-built A-DIY composite deck in Amazon Gray, set out with patio furniture |
| `composite-12x24-seo` | composite-gray-lounge | 12x24 composite deck kit from A-DIY, in Amazon Gray, built by a customer | Amazon Gray composite deck kit from A-DIY, built by a customer and set up with patio furniture |
| `composite-12x28-seo` | composite-gray-lounge | 12x28 composite deck kit from A-DIY, in Amazon Gray, built by a customer | A-DIY composite deck kit in Amazon Gray, built by a customer, with patio furniture |
| `composite-16x16-seo` | composite-gray-lounge | 16x16 composite deck kit from A-DIY, in Amazon Gray, built by a customer | Customer-built A-DIY composite deck in Amazon Gray, set out with patio furniture |
| `composite-16x20-seo` | composite-gray-lounge | 16x20 composite deck kit from A-DIY, in Amazon Gray, built by a customer | Amazon Gray composite deck kit from A-DIY, built by a customer and set up with patio furniture |
| `composite-16x24-seo` | composite-gray-lounge | 16x24 composite deck kit from A-DIY, in Amazon Gray, built by a customer | A-DIY composite deck kit in Amazon Gray, built by a customer, with patio furniture |
| `composite-16x28-seo` | composite-gray-lounge | 16x28 composite deck kit from A-DIY, in Amazon Gray, built by a customer | Customer-built A-DIY composite deck in Amazon Gray, set out with patio furniture |
