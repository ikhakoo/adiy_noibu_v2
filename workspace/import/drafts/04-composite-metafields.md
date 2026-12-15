# 04 — Composite kit metafields `custom.spec_cards` and `custom.included`

> DRAFT ONLY — nothing has been run.

- Product: **A-DIY Composite Deck Kit** — `a-diy-composite-deck-kit` — `gid://shopify/Product/10482443714582`. Both metafields are currently **empty** on it.
- Source: wood kit `pressure-treated-kiln-dried-wood-deck-kit` (`gid://shopify/Product/10482297798678`): `custom.spec_cards` (metafield `gid://shopify/Metafield/205439916834838`, 6 entries) and `custom.included` (`gid://shopify/Metafield/205439916802070`, 4 entries).
- Definitions (PRODUCT, namespace `custom`): `spec_cards` "Product spec cards" (`gid://shopify/MetafieldDefinition/6298356285462`) and `included` "What's included" (`gid://shopify/MetafieldDefinition/6298356318230`) — both `list.metaobject_reference`, restricted to metaobject definition `gid://shopify/MetaobjectDefinition/258471329814` (type `content_card`, not publishable; fields eyebrow, title, value, text, image, icon, link, hotspot_x, hotspot_y — none required). The wood entries use only `title` and `text`.
- Approach: entries that are factually identical for composite **reuse the wood metaobject** (same GID — editing one later edits both; if the owner prefers independent copies, create duplicates instead). Entries that differ are **new** `content_card` entries; the handles below were checked and are free.
- Other composite reserve / split / balance / testing products are not included (the task names only the composite kit); the same `metafieldsSet` can be repeated with their ownerIds if wanted.
- Images/icons: the wood entries have none, so none are proposed.

## custom.spec_cards

Wood (current, exact):

| # | GID | Handle | Title | Text |
|---|---|---|---|---|
| 1 | `gid://shopify/Metaobject/943326396438` | `product-specs-01` | Kiln Dried Pressure Treated Wood | Resistant to warping, cracking, and moisture damage for a long-lasting, sturdy deck. |
| 2 | `gid://shopify/Metaobject/943326429206` | `product-specs-02` | Pre-Sealed Deck Boards | 5.5-inch wide boards ensure a polished, high-end finish while offering long-term protection from the elements. |
| 3 | `gid://shopify/Metaobject/943326461974` | `product-specs-03` | 6 x 6 Beams | Heavy-duty beams provide superior strength and stability. |
| 4 | `gid://shopify/Metaobject/943326494742` | `product-specs-04` | 2 x 8 Joists | Strategically spaced 13 to 14 inches on center, meeting standard deck codes for maximum support. |
| 5 | `gid://shopify/Metaobject/943326527510` | `product-specs-05` | Modern Picture Frame Border | A sleek, professionally designed edge gives the deck a clean, finished appearance. |
| 6 | `gid://shopify/Metaobject/943326560278` | `product-specs-06` | Galvanized Hardware | Corrosion-resistant screws and hardware prevent rust and ensure a secure build. |


Composite (proposed):

| # | Status | Entry | Title | Text | Note |
|---|---|---|---|---|---|
| 1 | **NEW** | `product-specs-composite-01` | Premium Composite Deck Boards | Fade, stain, and moisture-resistant with a 25-year warranty. Available in Amazon Gray and Forest Wood. | CHANGED. Replaces wood card 'Pre-Sealed Deck Boards' (5.5-inch pre-sealed wood boards). Title and first sentence are the composite description's own words ('Premium Composite Deck Boards – Fade, stain, and moisture-resistant with a 25-year warranty.'); colours from the product's Color option. Board width is not stated for composite, so the 5.5-inch claim is dropped. Placed first because boards are the composite kit's headline difference (order is a suggestion). |
| 2 | **NEW** | `product-specs-composite-02` | Kiln-Dried Pressure-Treated Substructure | Resistant to warping, cracking, and moisture damage for a long-lasting, sturdy deck. | CHANGED (title only). Replaces wood card 'Kiln Dried Pressure Treated Wood': on the composite kit only the substructure is pressure-treated wood (composite description: 'Kiln-Dried Pressure-Treated Substructure'). Text copied unchanged from the wood card — UNSURE: owner to confirm the claim reads right for a substructure. |
| 3 | REUSE | `gid://shopify/Metaobject/943326461974` | 6 x 6 Beams | Heavy-duty beams provide superior strength and stability. | Unchanged — composite description: 'Heavy-Duty 6 x 6 Beams'. |
| 4 | REUSE | `gid://shopify/Metaobject/943326494742` | 2 x 8 Joists | Strategically spaced 13 to 14 inches on center, meeting standard deck codes for maximum support. | Unchanged — composite MAIN description says '2 x 8 joists spaced 13 to 14 inches on center'; the client confirmed 2 x 8 (01 aligns the copies that said 2 x 6). |
| 5 | REUSE | `gid://shopify/Metaobject/943326527510` | Modern Picture Frame Border | A sleek, professionally designed edge gives the deck a clean, finished appearance. | Unchanged — composite description lists 'Modern Picture Frame Border'. |
| 6 | REUSE | `gid://shopify/Metaobject/943326560278` | Galvanized Hardware | Corrosion-resistant screws and hardware prevent rust and ensure a secure build. | Unchanged — composite description lists 'Galvanized Hardware'. |

## custom.included

Wood (current, exact):

| # | GID | Handle | Title | Text |
|---|---|---|---|---|
| 1 | `gid://shopify/Metaobject/943326593046` | `product-included-01` | Engineered Lumber Parts | Premium Grade 1, kiln- dried and pressure-treated for maximum strength and longevity. |
| 2 | `gid://shopify/Metaobject/943326658582` | `product-included-02` | Screw & Metal Brackets | Galvanized parts for superior durability and long-lasting performance. |
| 3 | `gid://shopify/Metaobject/943326691350` | `product-included-03` | Tuff Blocks | Tuff Blocks deliver a lightweight, durable, and easy-to-install deck foundation built to last. |
| 4 | `gid://shopify/Metaobject/943326724118` | `product-included-04` | 3D Instructional App | Assemble with confidence using our 3D instructional app, guiding you step by step for a seamless build. |


Composite (proposed):

| # | Status | Entry | Title | Text | Note |
|---|---|---|---|---|---|
| 1 | **NEW** | `product-included-composite-01` | Composite Deck Boards | Fade, stain, and moisture-resistant composite boards in Amazon Gray or Forest Wood, backed by a 25-year board warranty. | CHANGED / NEW. Composite description 'What’s Included' lists 'Composite deck boards'; claims taken from its 'Premium Composite Deck Boards' line and the Color option. No wood equivalent (wood boards are part of 'Engineered Lumber Parts'). |
| 2 | **NEW** | `product-included-composite-02` | Engineered Substructure | Premium Grade 1, kiln-dried and pressure-treated joists, beams, and framing for maximum strength and longevity. | CHANGED. Replaces wood card 'Engineered Lumber Parts'. Composite description: 'Engineered kiln-dried substructure (joists, beams, framing)'. 'Premium Grade 1 … for maximum strength and longevity' copied from the wood card — UNSURE: the composite description does not state the grade; owner to confirm or delete 'Premium Grade 1,'. Wood card's 'kiln- dried' typo not copied. |
| 3 | REUSE | `gid://shopify/Metaobject/943326658582` | Screw & Metal Brackets | Galvanized parts for superior durability and long-lasting performance. | Unchanged — composite description: 'Galvanized screws & hardware'. |
| 4 | REUSE | `gid://shopify/Metaobject/943326691350` | Tuff Blocks | Tuff Blocks deliver a lightweight, durable, and easy-to-install deck foundation built to last. | Unchanged — composite description: 'Tuff Block footings for secure foundation'. |
| 5 | REUSE | `gid://shopify/Metaobject/943326724118` | 3D Instructional App | Assemble with confidence using our 3D instructional app, guiding you step by step for a seamless build. | Unchanged. UNSURE (low): composite description says 'step-by-step guide' and does not mention the app (the wood description doesn't either, yet the wood card has it). |

## Step 1 — create the 4 new entries (run 4×)

```graphql
mutation CreateCard($metaobject: MetaobjectCreateInput!) {
  metaobjectCreate(metaobject: $metaobject) {
    metaobject { id handle displayName }
    userErrors { field message code }
  }
}
```
```json
{
  "metaobject": {
    "type": "content_card",
    "handle": "product-specs-composite-01",
    "fields": [
      {
        "key": "title",
        "value": "Premium Composite Deck Boards"
      },
      {
        "key": "text",
        "value": "Fade, stain, and moisture-resistant with a 25-year warranty. Available in Amazon Gray and Forest Wood."
      }
    ]
  }
}
```
```json
{
  "metaobject": {
    "type": "content_card",
    "handle": "product-specs-composite-02",
    "fields": [
      {
        "key": "title",
        "value": "Kiln-Dried Pressure-Treated Substructure"
      },
      {
        "key": "text",
        "value": "Resistant to warping, cracking, and moisture damage for a long-lasting, sturdy deck."
      }
    ]
  }
}
```
```json
{
  "metaobject": {
    "type": "content_card",
    "handle": "product-included-composite-01",
    "fields": [
      {
        "key": "title",
        "value": "Composite Deck Boards"
      },
      {
        "key": "text",
        "value": "Fade, stain, and moisture-resistant composite boards in Amazon Gray or Forest Wood, backed by a 25-year board warranty."
      }
    ]
  }
}
```
```json
{
  "metaobject": {
    "type": "content_card",
    "handle": "product-included-composite-02",
    "fields": [
      {
        "key": "title",
        "value": "Engineered Substructure"
      },
      {
        "key": "text",
        "value": "Premium Grade 1, kiln-dried and pressure-treated joists, beams, and framing for maximum strength and longevity."
      }
    ]
  }
}
```
## Step 2 — attach the lists to the composite kit

Replace each `<GID of …>` with the id returned in step 1.

```graphql
mutation SetMetafields($metafields: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $metafields) {
    metafields { id namespace key }
    userErrors { field message code }
  }
}
```
```json
{
  "metafields": [
    {
      "ownerId": "gid://shopify/Product/10482443714582",
      "namespace": "custom",
      "key": "spec_cards",
      "type": "list.metaobject_reference",
      "value": "[\"<GID of product-specs-composite-01>\", \"<GID of product-specs-composite-02>\", \"gid://shopify/Metaobject/943326461974\", \"gid://shopify/Metaobject/943326494742\", \"gid://shopify/Metaobject/943326527510\", \"gid://shopify/Metaobject/943326560278\"]"
    },
    {
      "ownerId": "gid://shopify/Product/10482443714582",
      "namespace": "custom",
      "key": "included",
      "type": "list.metaobject_reference",
      "value": "[\"<GID of product-included-composite-01>\", \"<GID of product-included-composite-02>\", \"gid://shopify/Metaobject/943326658582\", \"gid://shopify/Metaobject/943326691350\", \"gid://shopify/Metaobject/943326724118\"]"
    }
  ]
}
```