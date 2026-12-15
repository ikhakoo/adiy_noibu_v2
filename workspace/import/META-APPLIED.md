# META-APPLIED — 2026-12-15

Owner approval: "delete test articles, yes to descriptions".

## 1. Deleted test articles (blog `news`)

| Title | Handle | GID | Published |
|---|---|---|---|
| Test | `test` | gid://shopify/Article/568846942230 | no (body "Tes") |
| TEST 1 | `transform-your-backyard-why-diy-deck-kits-are-the-smart-choice-for-homeowners-1` | gid://shopify/Article/568993710102 | no (copy of "Transform Your Backyard") |
| TEST 2 | `test-2` | gid://shopify/Article/568993742870 | no (copy of "Transform Your Backyard") |

Full data (title, handle, body, summary, blog, tags, SEO, image, author, metafields): `/home/user/wireframe/import/rollback/deleted-articles-20261215T224014Z.json`. Read-back: all three ids resolve to null. Blog now has 17 articles, all published.

## 2. Meta descriptions written (`global.description_tag`)

All 7 had no SEO description, so the wireframe theme fell back to the shop description. Each was re-read right before writing (empty, written with compareDigest null), read back after, and logged in `run-log.jsonl`. Rollback: `/home/user/wireframe/import/rollback/meta-20261215T224207Z/` (to undo, delete the metafield).

| Record | Old | New | Chars |
|---|---|---|---|
| page `tracking` | (empty) | Track your A-DIY deck kit order in the A-DIY Hub: live order tracking, footing plans, installation guides, build videos and an interactive 3D build guide. | 154 |
| page `dc-ty-page` | (empty) | Thank you for your application. An A-DIY Certified Consultant will be in touch with next steps. Every A-DIY deck comes with a 5-year structural warranty. | 153 |
| page `deck-vs-patio` | (empty) | Deck vs patio: compare build, upkeep and how each one ages over 10 years, and see why a deck suits sloped yards, raised back doors and damp soil better. | 152 |
| page `partners` | (empty) | Partner with A-DIY: refer homeowners and earn on every deck kit delivered, or join Trade for pro pricing on crated deck kits shipped to your job site. | 150 |
| page `250-deck-deposite-terms-conditions` | (empty) | Terms for A-DIY's $250 Order Deposit: how your deck price is locked through August 31, 2027, deferred fulfillment, order changes, refunds and cancellation. | 155 |
| page `data-sharing-opt-out` | (empty) | Your privacy choices at A-DIY: how we share personal information for targeted advertising, and how to opt out by email or with Global Privacy Control. | 150 |
| blog `news` | (empty) | The A-DIY deck blog: design and privacy ideas, deck material comparisons, composite care, deck vs patio costs, budget tips and step-by-step build guides. | 153 |

## 3. Checked and left alone

- Already unique and 70–160 chars on the live store: about-us, faq, design-consultation, free-design-consultation, why-a-diy, reviews, how-to-build-your-own-deck, why-do-customers-choose-a-diy, contact-us, financing, the policies, the state and city pages, collection `deck-kits`, `deck-kits-by-size`, the material collections, all 17 articles. The short metas in recheck-5 S-6 (about 8 chars, faq 19 and so on) came from preview fixture data. Live already has full descriptions.
- Articles were not touched (another agent is editing them).
- Unpublished pages with no description (`faqs`, `design-consultation-2`, `why-a-diy-2`, `adiy-actually-do-it-yourself`) were not touched.

## 4. Needs the owner or a later pass (not written)

- **Home page / shop description** (S-5): set in Admin > Online Store > Preferences. The Admin API has no mutation for it. Cart, search and password are templates, not records. They show the shop description, so fixing them is a theme change (seo-audit #7).
- **Existing descriptions that break the copy rules** (unique, so outside this task's scope):
  - page `diy-deck-kits`: "patent-pending", "pre-cut", 167 chars
  - page `prefabricated-diy-deck-kits`: "pre-cut to size"
  - collection `deck-kit`: "pre-cut", "Free shipping"
  - pages `backyard-decks`, `portable-patio-deck-kits`, `outdoor-platform-deck`: "Free shipping"; `deck-kits-for-mobile-homes`: "ships free"
  - page `floating-deck-kits`: "Starting at $20/sqft", 162 chars
  - product `steps-cedar-wood`: "Pre-cut"; product `steps-composite-deck-kit`: "Ships free"
- **Duplicates on unlisted helper products**: `250-…`, `…-balance-payment`, `…-split-payments` and `…-testing-pdp` reuse the main kit descriptions word for word. The two BFCM gift products share "Black Friday free gift" (22 chars).
