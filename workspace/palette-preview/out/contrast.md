# WCAG contrast after palette mapping

AA thresholds: 4.5:1 normal text, 3:1 large text (>=24px, or >=18.66px bold). Each text node's first line is sampled;
its background is the stack of painted backgrounds under it (grey #D9D9D9 where it sits on an image placeholder,
so on-image results are indicative only). "Involves mapping" = the text or its background colour was changed by the mapping.

## Main

171 text nodes checked, 65 involve a mapped colour (8 distinct pairs). New failures: 0; failing before and after: 0; fixed by mapping: 2; failures not involving mapping: 0.

**Collisions fixed in the preview** (a box that stood out before mapping and merged with its backdrop after)

| element | size | before | after plain mapping | preview fix |
|---|---|---|---|---|
| a "Talk to an Expert" | 171x53 | #1b4d3e on #232723 | #1b4d3e on #194636 | button inverted -> #ffffff / #194636 |

**Colours still off-palette after mapping**

| colour | elements | properties | example |
|---|---|---|---|
| #52C41A | 1 | background-color | span.a20 "" |
| #FF9900 | 1 | fill | path "" |
| #3086C8 | 1 | fill | path "" |
| #F48120 | 1 | fill | path "" |
| #5F6368 | 1 | fill | path "" |
| #4285F4 | 1 | fill | path "" |
| #34A853 | 1 | fill | path "" |
| #FBBC04 | 1 | fill | path "" |
| #EA4335 | 1 | fill | path "" |
| #5A31F4 | 1 | fill | path "" |

## MMain

121 text nodes checked, 44 involve a mapped colour (7 distinct pairs). New failures: 0; failing before and after: 0; fixed by mapping: 2; failures not involving mapping: 2.

**Failures with no mapped colour involved (for reference)**

| mapped pair | ratio | need | was | n | on image | sample text |
|---|---|---|---|---|---|---|
| #ffffff on #f7f9fa | 1.06 | 4.5 | #ffffff on #f7f9fa (1.06) | 2 |  | Shop Now |

**Collisions fixed in the preview** (a box that stood out before mapping and merged with its backdrop after)

| element | size | before | after plain mapping | preview fix |
|---|---|---|---|---|
| a "Talk to an Expert" | 171x53 | #1b4d3e on #232723 | #1b4d3e on #194636 | button inverted -> #ffffff / #194636 |

**Colours still off-palette after mapping**

| colour | elements | properties | example |
|---|---|---|---|
| #52C41A | 1 | background-color | span.m17 "" |
| #FF9900 | 1 | fill | path "" |
| #3086C8 | 1 | fill | path "" |
| #F48120 | 1 | fill | path "" |
| #5F6368 | 1 | fill | path "" |
| #4285F4 | 1 | fill | path "" |
| #34A853 | 1 | fill | path "" |
| #FBBC04 | 1 | fill | path "" |
| #EA4335 | 1 | fill | path "" |
| #5A31F4 | 1 | fill | path "" |

## ProductWood

316 text nodes checked, 94 involve a mapped colour (14 distinct pairs). New failures: 0; failing before and after: 0; fixed by mapping: 3; failures not involving mapping: 1.

**Failures with no mapped colour involved (for reference)**

| mapped pair | ratio | need | was | n | on image | sample text |
|---|---|---|---|---|---|---|
| #adadad on #f7f9fa | 2.13 | 4.5 | #adadad on #f7f9fa (2.13) | 1 |  | / |

**Collisions fixed in the preview** (a box that stood out before mapping and merged with its backdrop after)

| element | size | before | after plain mapping | preview fix |
|---|---|---|---|---|
| button "" | 1298x600 | #000000 on #3a6958 | #194636 on #194636 | container merged -> 1px white 18% outline |
| section "Product Details Product Specs Kiln Dried" | 1440x812 | #ece8e4 on #f7f9fa | #f5f5f5 on #f7f9fa | full-width band now blends with the page (left as is) |
| div "Engineered Lumber Parts Premium Grade 1," | 324x96 | #ffffff on #ece8e4 | #ffffff on #f5f5f5 | container merged -> 1px #E0E0E0 outline |
| div "Screw & Metal Brackets Galvanized parts " | 324x96 | #ffffff on #ece8e4 | #ffffff on #f5f5f5 | container merged -> 1px #E0E0E0 outline |
| div "Tuff Blocks Tuff Blocks deliver a lightw" | 324x96 | #ffffff on #ece8e4 | #ffffff on #f5f5f5 | container merged -> 1px #E0E0E0 outline |
| div "3D Instructional App Assemble with confi" | 324x96 | #ffffff on #ece8e4 | #ffffff on #f5f5f5 | container merged -> 1px #E0E0E0 outline |
| a "Talk to an Expert" | 171x53 | #1b4d3e on #232723 | #1b4d3e on #194636 | button inverted -> #ffffff / #194636 |

**Colours still off-palette after mapping**

| colour | elements | properties | example |
|---|---|---|---|
| #52C41A | 2 | background-color | span.b20 "" |
| #FF9900 | 1 | fill | path "" |
| #3086C8 | 1 | fill | path "" |
| #F48120 | 1 | fill | path "" |
| #5F6368 | 1 | fill | path "" |
| #4285F4 | 1 | fill | path "" |
| #34A853 | 1 | fill | path "" |
| #FBBC04 | 1 | fill | path "" |
| #EA4335 | 1 | fill | path "" |
| #5A31F4 | 1 | fill | path "" |

## MProductWood

267 text nodes checked, 83 involve a mapped colour (14 distinct pairs). New failures: 0; failing before and after: 0; fixed by mapping: 3; failures not involving mapping: 3.

**Failures with no mapped colour involved (for reference)**

| mapped pair | ratio | need | was | n | on image | sample text |
|---|---|---|---|---|---|---|
| #ffffff on #f7f9fa | 1.06 | 4.5 | #ffffff on #f7f9fa (1.06) | 2 |  | Shop Now |
| #adadad on #f7f9fa | 2.13 | 4.5 | #adadad on #f7f9fa (2.13) | 1 |  | / |

**Collisions fixed in the preview** (a box that stood out before mapping and merged with its backdrop after)

| element | size | before | after plain mapping | preview fix |
|---|---|---|---|---|
| button "" | 358x201 | #000000 on #3a6958 | #194636 on #194636 | container merged -> 1px white 18% outline |
| section "Product Details Product Specs Kiln Dried" | 390x1552 | #ece8e4 on #f7f9fa | #f5f5f5 on #f7f9fa | full-width band now blends with the page (left as is) |
| div "Engineered Lumber Parts Premium Grade 1," | 360x90 | #ffffff on #ece8e4 | #ffffff on #f5f5f5 | container merged -> 1px #E0E0E0 outline |
| div "Screw & Metal Brackets Galvanized parts " | 360x73 | #ffffff on #ece8e4 | #ffffff on #f5f5f5 | container merged -> 1px #E0E0E0 outline |
| div "Tuff Blocks Tuff Blocks deliver a lightw" | 360x90 | #ffffff on #ece8e4 | #ffffff on #f5f5f5 | container merged -> 1px #E0E0E0 outline |
| div "3D Instructional App Assemble with confi" | 360x90 | #ffffff on #ece8e4 | #ffffff on #f5f5f5 | container merged -> 1px #E0E0E0 outline |
| a "Talk to an Expert" | 171x53 | #1b4d3e on #232723 | #1b4d3e on #194636 | button inverted -> #ffffff / #194636 |

**Colours still off-palette after mapping**

| colour | elements | properties | example |
|---|---|---|---|
| #52C41A | 2 | background-color | span.m17 "" |
| #FF9900 | 1 | fill | path "" |
| #3086C8 | 1 | fill | path "" |
| #F48120 | 1 | fill | path "" |
| #5F6368 | 1 | fill | path "" |
| #4285F4 | 1 | fill | path "" |
| #34A853 | 1 | fill | path "" |
| #FBBC04 | 1 | fill | path "" |
| #EA4335 | 1 | fill | path "" |
| #5A31F4 | 1 | fill | path "" |

## State

348 text nodes checked, 171 involve a mapped colour (15 distinct pairs). New failures: 0; failing before and after: 0; fixed by mapping: 3; failures not involving mapping: 6.

**Failures with no mapped colour involved (for reference)**

| mapped pair | ratio | need | was | n | on image | sample text |
|---|---|---|---|---|---|---|
| #f3f3f3 on #c5c5c5 | 1.56 | 4.5 | #f3f3f3 on #c5c5c5 (1.56) | 1 | yes | WATCH |
| #ffffff on #c5c5c5 | 1.72 | 3 | #ffffff on #c5c5c5 (1.72) | 1 | yes | How Does A-DIY Work |
| #acacac on #ffffff | 2.27 | 4.5 | #acacac on #ffffff (2.27) | 2 |  | / |
| #a9b9b3 on #275142 | 4.4 | 4.5 | #a9b9b3 on #275142 (4.4) | 2 |  | Structural performance depends on correct assembly, the sele · Composite surface boards come with a 25 years manufacturer w |

**Collisions fixed in the preview** (a box that stood out before mapping and merged with its backdrop after)

| element | size | before | after plain mapping | preview fix |
|---|---|---|---|---|
| span "" | 120x5 | #c4a484 on #f5f3ee | #eff9f5 on #f7f9fa | divider -> #194636 |
| span "Best Selling" | 112x31 | #eeeeeb on #ffffff | #f5f5f5 on #ffffff | chip -> #EFF9F5 / #194636 text, 1px #194636 25% outline |
| span "DELIVER" | 80x24 | #eeeeeb on #ffffff | #f5f5f5 on #ffffff | chip -> #EFF9F5 / #194636 text, 1px #194636 25% outline |
| div "" | 670x671 | #000000 on #194636 | #194636 on #194636 | container merged -> 1px white 18% outline |
| a "Talk to an Expert" | 171x53 | #1b4d3e on #232723 | #1b4d3e on #194636 | button inverted -> #ffffff / #194636 |

**Colours still off-palette after mapping**

| colour | elements | properties | example |
|---|---|---|---|
| #52C41A | 1 | background-color | span.b20 "" |
| #FF9900 | 1 | fill | path "" |
| #3086C8 | 1 | fill | path "" |
| #F48120 | 1 | fill | path "" |
| #5F6368 | 1 | fill | path "" |
| #4285F4 | 1 | fill | path "" |
| #34A853 | 1 | fill | path "" |
| #FBBC04 | 1 | fill | path "" |
| #EA4335 | 1 | fill | path "" |
| #5A31F4 | 1 | fill | path "" |

## Reviews

385 text nodes checked, 82 involve a mapped colour (5 distinct pairs). New failures: 0; failing before and after: 0; fixed by mapping: 2; failures not involving mapping: 0.

**Collisions fixed in the preview** (a box that stood out before mapping and merged with its backdrop after)

| element | size | before | after plain mapping | preview fix |
|---|---|---|---|---|
| a "Talk to an Expert" | 171x53 | #1b4d3e on #232723 | #1b4d3e on #194636 | button inverted -> #ffffff / #194636 |

**Colours still off-palette after mapping**

| colour | elements | properties | example |
|---|---|---|---|
| #52C41A | 1 | background-color | span.b20 "" |
| #FF9900 | 1 | fill | path "" |
| #3086C8 | 1 | fill | path "" |
| #F48120 | 1 | fill | path "" |
| #5F6368 | 1 | fill | path "" |
| #4285F4 | 1 | fill | path "" |
| #34A853 | 1 | fill | path "" |
| #FBBC04 | 1 | fill | path "" |
| #EA4335 | 1 | fill | path "" |
| #5A31F4 | 1 | fill | path "" |
