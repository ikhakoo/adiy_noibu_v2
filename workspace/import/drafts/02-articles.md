# 02 — Blog articles (blog `news`)

> DRAFT ONLY — nothing below has been run. Source: live Admin API read on 2026-12-15 (read-only queries).
> Each mutation sends the **whole** field value; re-read the record right before running and abort if the
> live value no longer matches the "current" text (someone may have edited it since).

Scope scanned: all 20 articles (17 published + 3 unpublished drafts), fields `body`, `summary`, SEO title/description metafields, tags. Terms: patent-pending, free shipping, pre-cut/precut, deck blocks / TuffBlock(s), and any shipping time other than 10 to 14 business days. Re-scanned 2026-12-15 for the client's final decisions: warranty (5-year structural + 25 years on composite boards), joists (2 x 8) and the spelling "Kilin".

Replacement wording used for "pre-cut": *engineered* / *prepared to fit together* (the main kit's wording "Professionally engineered components are prepared to fit together"). Where "pre-cut" sat next to "pre-engineered" or "precision-engineered", the word is simply dropped.

## Best Deck Material Options for 2026: What to Know Before You Build

- Handle: `best-deck-materials` (`/blogs/news/best-deck-materials`)
- GID: `gid://shopify/Article/570092847126`
- Published: True

### Field: `body`

**Change 1** — pre-cut

Current (exact):
```html
remove most of these variables as everything arrives pre-cut and spec'd
```
Proposed:
```html
remove most of these variables as everything arrives engineered and spec'd
```

Mutation (variables carry the full new value(s): `variables/article-best-deck-materials.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## 18 Deck Design Ideas That Transform Your Backyard

- Handle: `deck-design-ideas-backyard` (`/blogs/news/deck-design-ideas-backyard`)
- GID: `gid://shopify/Article/570092552214`
- Published: True

### Field: `body`

**Change 1** — pre-cut

Current (exact):
```html
arrive pre-cut and ready to assemble with just a power drill.
```
Proposed:
```html
arrive engineered and ready to assemble with just a power drill.
```

**Change 2** — shipping time

Current (exact):
```html
Ships nationwide in 7–14 days.
```
Proposed:
```html
Ships nationwide in 10 to 14 business days.
```

**Change 3** — warranty: client decision 5-year structural + 25 years on composite boards

Current (exact):
```html
come with a 25-year warranty and resist fading, splintering, and moisture
```
Proposed:
```html
come with a 25-year warranty on the composite boards and a 5-year structural warranty, and resist fading, splintering, and moisture
```

**Change 4** — warranty: client decision 5-year structural + 25 years on composite boards

Current (exact):
```html
and a 25-year warranty, <a href="https://a-diy.com/products/a-diy-composite-deck-kit">composite deck kits</a> win.
```
Proposed:
```html
and a 25-year board warranty, <a href="https://a-diy.com/products/a-diy-composite-deck-kit">composite deck kits</a> win.
```

Mutation (variables carry the full new value(s): `variables/article-deck-design-ideas-backyard.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## DIY Outdoor Platform Deck: A Complete Guide for Homeowners

- Handle: `diy-outdoor-platform-deck-guide` (`/blogs/news/diy-outdoor-platform-deck-guide`)
- GID: `gid://shopify/Article/570092388374`
- Published: True

### Field: `body`

**Change 1** — footings (A-DIY spec table row label) — suggestion

Current (exact):
```html
<p dir="ltr"><span>Footings / Deck Blocks</span></p>
```
Proposed:
```html
<p dir="ltr"><span>Footings / Tuff Blocks</span></p>
```

**Change 2** — footings

Current (exact):
```html
Pre-cast deck blocks are included in every kit.
```
Proposed:
```html
Tuff Block footings are included in every kit.
```

**Change 3** — pre-cut

Current (exact):
```html
Moderate (or very low with a pre-cut kit).
```
Proposed:
```html
Moderate (or very low with an engineered kit).
```

**Change 4** — patent claim

Current (exact):
```html
<strong>patent-pending, pre-engineered deck kit system</strong>
```
Proposed:
```html
<strong>patented, pre-engineered deck kit system</strong>
```

**Change 5** — footings

Current (exact):
```html
center beams, joists, deck blocks, and full hardware
```
Proposed:
```html
center beams, joists, Tuff Block footings, and full hardware
```

**Change 6** — pre-cut

Current (exact):
```html
The pre-cut precision really is complete
```
Proposed:
```html
The engineered precision really is complete
```

**Change 7** — warranty: client decision 5-year structural + 25 years on composite boards; 'for the life of the deck' dropped (the structural term is 5 years)

Current (exact):
```html
carries a 25-year warranty to give you true peace of mind for the life of the deck.
```
Proposed:
```html
carries a 25-year warranty on the composite boards and a 5-year structural warranty to give you true peace of mind.
```

Mutation (variables carry the full new value(s): `variables/article-diy-outdoor-platform-deck-guide.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## The 6 Best Alternatives to Wooden Decking

- Handle: `best-alternatives-to-wooden-decking` (`/blogs/news/best-alternatives-to-wooden-decking`)
- GID: `gid://shopify/Article/570091864086`
- Published: True

### Field: `body`

**Change 1** — pre-cut

Current (exact):
```html
as everything arrives pre-cut and ready to assemble.
```
Proposed:
```html
as everything arrives engineered and ready to assemble.
```

**Change 2** — pre-cut

Current (exact):
```html
by providing pre-cut, pre-engineered components that fit together
```
Proposed:
```html
by providing pre-engineered components that fit together
```

Mutation (variables carry the full new value(s): `variables/article-best-alternatives-to-wooden-decking.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## Is A Modular Decking System Worth It? 7 Reasons That Prove It Is

- Handle: `modular-decking-system-worth-it` (`/blogs/news/modular-decking-system-worth-it`)
- GID: `gid://shopify/Article/570091765782`
- Published: True

### Field: `body`

**Change 1** — footings

Current (exact):
```html
engineered substructure, deck blocks or footings, and all necessary hardware
```
Proposed:
```html
engineered substructure, Tuff Block footings, and all necessary hardware
```

**Change 2** — patent claim

Current (exact):
```html
we've pioneered patent-pending <a
```
Proposed:
```html
we've pioneered patented <a
```

**Change 3** — free shipping (in the body's FAQ block, 'How much does a modular deck cost?'-style answer). '$5,500' start price left as is — OWNER to verify

Current (exact):
```html
with everything included and free shipping.
```
Proposed:
```html
with everything included and $199 standard shipping.
```

Mutation (variables carry the full new value(s): `variables/article-modular-decking-system-worth-it.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## Deck vs. Patio: Which Is Better for Your Home? A Cost & Value Guide

- Handle: `deck-vs-patio-guide` (`/blogs/news/deck-vs-patio-guide`)
- GID: `gid://shopify/Article/569575079958`
- Published: True

### Field: `body`

**Change 1** — pre-cut ('is requires' typo left untouched)

Current (exact):
```html
as everything is pre-cut and precision-engineered at the factory.
```
Proposed:
```html
as everything is precision-engineered at the factory.
```

Mutation (variables carry the full new value(s): `variables/article-deck-vs-patio-guide.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## 6 Ways a Deck Adds Value to Your Home (And Why It's Worth It)

- Handle: `does-a-deck-add-value-to-your-home` (`/blogs/news/does-a-deck-add-value-to-your-home`)
- GID: `gid://shopify/Article/569574653974`
- Published: True

### Field: `body`

**Change 1** — shipping time

Current (exact):
```html
<span>Shipping:</span><span> 5-10 business days</span>
```
Proposed:
```html
<span>Shipping:</span><span> 10 to 14 business days</span>
```

**Change 2** — total time no longer true with 10–14 business-day shipping — SUGGESTION, OWNER DECISION

Current (exact):
```html
<span> Under 2 weeks from decision to completion</span>
```
Proposed:
```html
<span> About 3 weeks from decision to completion</span>
```

Mutation (variables carry the full new value(s): `variables/article-does-a-deck-add-value-to-your-home.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## How Long Does It Take to Build a Deck? (A-DIY vs Contractor)

- Handle: `how-long-does-it-take-to-build-a-deck` (`/blogs/news/how-long-does-it-take-to-build-a-deck`)
- GID: `gid://shopify/Article/569513279510`
- Published: True

### Field: `body`

**Change 1** — shipping time (A-DIY column of the timeline table)

Current (exact):
```html
<span>7–14 days</span><span> of shipping is common</span>
```
Proposed:
```html
<span>10 to 14 business days</span><span> of shipping is common</span>
```

**Change 2** — footings

Current (exact):
```html
Set and level the deck blocks (sloped ground adds time)
```
Proposed:
```html
Set and level the Tuff Blocks (sloped ground adds time)
```

**Change 3** — footings

Current (exact):
```html
screws/brackets, deck blocks, and a drill bit.
```
Proposed:
```html
screws/brackets, Tuff Block footings, and a drill bit.
```

Mutation (variables carry the full new value(s): `variables/article-how-long-does-it-take-to-build-a-deck.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## 5 Ways to Save Money When Building A Deck For Your Home

- Handle: `save-money-building-a-deck` (`/blogs/news/save-money-building-a-deck`)
- GID: `gid://shopify/Article/569577701398`
- Published: True

### Field: `body`

**Change 1** — pre-cut (author narration, not a customer quote)

Current (exact):
```html
The panels come already assembled. Everything's pre-cut.
```
Proposed:
```html
The panels come already assembled. Everything's engineered to fit.
```

**Change 2** — pre-cut (link text)

Current (exact):
```html
<span>Pre-cut deck kits</span></a>
```
Proposed:
```html
<span>Engineered deck kits</span></a>
```

Mutation (variables carry the full new value(s): `variables/article-save-money-building-a-deck.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## Backyard Deck Ideas on a Budget: How to Build and Style a Beautiful Outdoor Space Without Overspending

- Handle: `backyard-deck-ideas-on-budget` (`/blogs/news/backyard-deck-ideas-on-budget`)
- GID: `gid://shopify/Article/569577570326`
- Published: True

### Field: `body`

**Change 1** — pre-cut

Current (exact):
```html
built by a homeowner with a kit or pre-cut materials
```
Proposed:
```html
built by a homeowner with a kit or engineered materials
```

**Change 2** — pre-cut

Current (exact):
```html
arrives with every component pre-cut, pre-measured, and designed to fit together precisely.
```
Proposed:
```html
arrives with every component engineered, pre-measured, and designed to fit together precisely.
```

**Change 3** — pre-cut

Current (exact):
```html
But pre-cut, precision-fit deck kits are designed
```
Proposed:
```html
But precision-fit deck kits are designed
```

**Change 4** — warranty: client decision 5-year structural + 25 years on composite boards

Current (exact):
```html
low-maintenance finish with a 25-year warranty.</span>
```
Proposed:
```html
low-maintenance finish with a 25-year warranty on the composite boards and a 5-year structural warranty.</span>
```

Mutation (variables carry the full new value(s): `variables/article-backyard-deck-ideas-on-budget.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## How to Build a DIY Ground Level Deck Without Heavy Tools (Step-by-Step)

- Handle: `how-to-build-ground-level-deck-step-by-step` (`/blogs/news/how-to-build-ground-level-deck-step-by-step`)
- GID: `gid://shopify/Article/569577013270`
- Published: True

### Field: `body`

**Change 1** — pre-cut

Current (exact):
```html
if you want to keep it drill-first, a pre-cut kit removes most cutting and measuring.
```
Proposed:
```html
if you want to keep it drill-first, an engineered kit removes most cutting and measuring.
```

**Change 2** — pre-cut

Current (exact):
```html
since A-DIY kits arrive pre-cut and are designed to assemble
```
Proposed:
```html
since A-DIY kits arrive prepared to fit together and are designed to assemble
```

**Change 3** — footings / spelling

Current (exact):
```html
A-DIY kits include deck blocks (TuffBlocks) as part of the kit foundation.
```
Proposed:
```html
A-DIY kits include Tuff Block footings as part of the kit foundation.
```

**Change 4** — pre-cut (H4)

Current (exact):
```html
<span>If you choose pre-cut ready to assemble deck kits</span>
```
Proposed:
```html
<span>If you choose engineered ready to assemble deck kits</span>
```

**Change 5** — pre-cut

Current (exact):
```html
this is the point where a pre-cut kit can change the experience.
```
Proposed:
```html
this is the point where an engineered kit can change the experience.
```

**Change 6** — pre-cut

Current (exact):
```html
<span> come pre-cut and require no cutting or measuring,
```
Proposed:
```html
<span> come engineered to fit together and require no cutting or measuring,
```

**Change 7** — pre-cut + footings (FAQ answer)

Current (exact):
```html
A-DIY kits are described as arriving pre-cut with the needed screws and hardware, deck blocks, and an assembly guide
```
Proposed:
```html
A-DIY kits are described as arriving engineered to fit together with the needed screws and hardware, Tuff Block footings, and an assembly guide
```

**Change 8** — pre-cut

Current (exact):
```html
, a pre-cut kit can remove a lot of measuring and cutting stress.
```
Proposed:
```html
, an engineered kit can remove a lot of measuring and cutting stress.
```

Mutation (variables carry the full new value(s): `variables/article-how-to-build-ground-level-deck-step-by-step.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## The Benefits of Modular Deck Kits

- Handle: `how-to-build-ground-level-deck` (`/blogs/news/how-to-build-ground-level-deck`)
- GID: `gid://shopify/Article/569576456214`
- Published: True

### Field: `body`

**Change 1** — pre-cut

Current (exact):
```html
hardware, and foundation blocks, are pre-cut, pre-drilled, and designed to fit together
```
Proposed:
```html
hardware, and foundation blocks, are pre-engineered, pre-drilled, and designed to fit together
```

Mutation (variables carry the full new value(s): `variables/article-how-to-build-ground-level-deck.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## Transform Your Backyard: Why DIY Deck Kits Are the Smart Choice for Homeowners

- Handle: `transform-your-backyard-why-diy-deck-kits-are-the-smart-choice-for-homeowners` (`/blogs/news/transform-your-backyard-why-diy-deck-kits-are-the-smart-choice-for-homeowners`)
- GID: `gid://shopify/Article/568931123222`
- Published: True

### Field: `body`

**Change 1** — pre-cut

Current (exact):
```html
With pre-cut materials and step-by-step instructions,
```
Proposed:
```html
With engineered materials and step-by-step instructions,
```

### Field: `summary`

**Change 1** — pre-cut

Current (exact):
```html
With pre-cut materials and clear instructions,
```
Proposed:
```html
With engineered materials and clear instructions,
```

### Field: SEO meta description (`global.description_tag`)

Current:
```
DIY deck kits make a stylish outdoor space affordable, no contractor needed. Pre-cut materials and clear instructions let you build a custom deck in a weekend.
```
Proposed:
```
DIY deck kits make a stylish outdoor space affordable, no contractor needed. Engineered materials and clear instructions let you build a custom deck in a weekend.
```

Mutation (variables carry the full new value(s): `variables/article-transform-your-backyard-why-diy-deck-kits-are-the-smart-choice-for-homeowners.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## TEST 1

- Handle: `transform-your-backyard-why-diy-deck-kits-are-the-smart-choice-for-homeowners-1` (`/blogs/news/transform-your-backyard-why-diy-deck-kits-are-the-smart-choice-for-homeowners-1`)
- GID: `gid://shopify/Article/568993710102`
- Published: False

### Field: `body`

**Change 1** — pre-cut (UNPUBLISHED draft 'TEST 1' — optional; consider deleting the draft instead)

Current (exact):
```html
With pre-cut materials and step-by-step instructions,
```
Proposed:
```html
With engineered materials and step-by-step instructions,
```

### Field: `summary`

**Change 1** — pre-cut (unpublished draft)

Current (exact):
```html
With pre-cut materials and clear instructions,
```
Proposed:
```html
With engineered materials and clear instructions,
```

Mutation (variables carry the full new value(s): `variables/article-transform-your-backyard-why-diy-deck-kits-are-the-smart-choice-for-homeowners-1.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## TEST 2

- Handle: `test-2` (`/blogs/news/test-2`)
- GID: `gid://shopify/Article/568993742870`
- Published: False

### Field: `body`

**Change 1** — pre-cut (UNPUBLISHED draft 'TEST 2' — optional; consider deleting the draft instead)

Current (exact):
```html
With pre-cut materials and step-by-step instructions,
```
Proposed:
```html
With engineered materials and step-by-step instructions,
```

### Field: `summary`

**Change 1** — pre-cut (unpublished draft)

Current (exact):
```html
With pre-cut materials and clear instructions,
```
Proposed:
```html
With engineered materials and clear instructions,
```

Mutation (variables carry the full new value(s): `variables/article-test-2.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## How to Decorate a New Deck: Outdoor Deck Decorating Ideas of 2026

- Handle: `decorate-new-deck` (`/blogs/news/decorate-new-deck`)
- GID: `gid://shopify/Article/570567622678`
- Published: True

### Field: `body`

**Change 1** — warranty: client decision 5-year structural + 25 years on composite boards

Current (exact):
```html
decorating styles and come with a 25-year warranty.</p>
```
Proposed:
```html
decorating styles and come with a 25-year warranty on the composite boards and a 5-year structural warranty.</p>
```

Mutation (variables carry the full new value(s): `variables/article-decorate-new-deck.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## How to Clean Composite Decking the Right Way

- Handle: `clean-a-composite-deck` (`/blogs/news/clean-a-composite-deck`)
- GID: `gid://shopify/Article/570567655446`
- Published: True

### Field: `body`

**Change 1** — warranty: client decision 5-year structural + 25 years on composite boards

Current (exact):
```html
use cap construction and carry a 25-year warranty covering fading and staining.
```
Proposed:
```html
use cap construction; the boards carry a 25-year warranty covering fading and staining, and the kit a 5-year structural warranty.
```

Mutation (variables carry the full new value(s): `variables/article-clean-a-composite-deck.json`):
```graphql
mutation UpdateArticle($id: ID!, $article: ArticleUpdateInput!) {
  articleUpdate(id: $id, article: $article) {
    article { id handle }
    userErrors { field message code }
  }
}
```

## Scanned, deliberately NOT changed
- `diy-outdoor-platform-deck-guide`: "It rests on deck blocks or surface footings…" and "…sits on surface footings or deck blocks." — generic definition of a platform deck (not a claim about A-DIY's kit). Left as is; change to "Tuff Blocks" only if the owner wants every mention branded.
- `backyard-deck-ideas-on-budget`: "Ground-level decks typically sit on surface-mounted deck blocks or small concrete pads…" — generic. Left.
- `how-to-build-ground-level-deck-step-by-step`: "deck blocks, pads, or pavers on a compacted base keep things manageable" — generic. Left.
- `how-to-build-ground-level-deck`: "The measuring was done at the factory. The cuts were made before shipping." — implies pre-cut without the word. Flag for owner.
- `how-long-does-it-take-to-build-a-deck`, `deck-vs-patio-guide`, `does-a-deck-add-value-to-your-home`, `diy-outdoor-platform-deck-guide`: the "1–3 weeks", "2–6 weeks", "4–8 weeks" figures describe contractor timelines, not A-DIY shipping. Left.
- `modular-decking-system-worth-it` (Article08): the only "free shipping" is in the FAQ block that lives inside the body (H3 FAQ answer) — drafted above. The same answer says kits "start at $5,500" — price not verified here; OWNER to check. Also H1 says 7 reasons vs SEO title "5 Reasons" (known, not in scope).
- `pvc-vs-composite-decking`: "Tool-Free Assembly: Our interlocking system…" contradicts "only a power drill needed". Flag for owner (not in the requested phrase list).
- `deck-vs-patio-guide`: typo "No cutting or measuring is requires" left untouched (only the pre-cut part is changed).
- Warranty (client decision 5-year structural + 25 years on composite boards): left as is where the 25 years is clearly about boards or about composite decking in general — `best-deck-materials` ("25-year warranty on the boards"), `clean-a-composite-deck` ("composite deck boards use cap construction with a 25-year warranty", plus generic manufacturer-warranty advice), `backyard-deck-ideas-on-budget` ("Many come with 25-year warranties"), `best-alternatives-to-wooden-decking` (generic 25–50 yr ranges for composite/PVC/aluminum). Joists: articles already say 2×8 / 2x8; none says 2 x 6. No "Kilin".
- Unpublished drafts `Test` (body "Tes"), `TEST 1`, `TEST 2`: TEST 1/2 are copies of the "Transform Your Backyard" article. Drafts included above as optional; deleting them may be simpler (owner decision).
