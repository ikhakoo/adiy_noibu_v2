# Integration notes (collected from build-agent reports)
## content (build/content, 4 commits)
- Assumed setting/block ids for other owners' sections: see the agent report (rich-text, icon-strip, multicolumn, image-with-text, hero-split, comparison-table, steps, stat-band, product-cards, photo-gallery, reviews-wall, faq-accordion, cta-banner, announcement-bar style landing, image-banner) -> reconcile at integration.
- rich-text: fall back to page.title when the deck-type H1 metafield is blank. faq-accordion: "[To be supplied]" for blank answers in the editor only, skip in JSON-LD.
- image-with-text needs an image-above full-width "card" variant with media_link (DvP foundation diagram).
- Admin: reassign 7 deck-type pages -> page.deck-type; 8 policy pages -> page.policy; create custom.type_* + custom.faqs metafields (import/deck-type-metafields.json, import/article-faqs.md).
- Flags: pre-cut in HowTo/WhyCustomers; TuffBlocks/deck blocks; typed review numbers 1765/54/4.8; distribution 84/7/7/2.
## company (build/company, 4 commits)
- Templates: page.why-a-diy, page.reviews, page.free-design-consultation (assign to design-consultation too; pick canonical), page.dc-ty-page (noindex), page.contact-us, page.faq, page.about-us, page.deck-financing, page.partners. page.contact.json modified.
- Assumed ids for image-banner, multicolumn, image-with-text, rich-text, steps, comparison-table, product-cards, reviews-wall, faq-tabs, faq-accordion, cta-banner (see report) -> reconcile.
- Breadcrumb format clash: content uses `Label::url||`, company uses `Label|url||` -> align to foundation's final API.
- Admin: Klaviyo app embed must be enabled.
- Flags: cedar (About), pre-cut (Partners hero), edited Paula Y. quote, "1 stars", "Build.Built", footings line, claims to verify (World's First, Certified Consultant, laser-cut, USA-made, Sustainably sourced, No Tools), phone display +1 vs 1, partners@a-diy.com new, TCPA SMS disclaimer w/o checkbox.
- Scratchpad shared by agents: give each agent its own subfolder.
## chrome (worktree-agent-a6a41ddd…, 5e26312)
- Menus to create in admin: main-menu, header-mobile, shop, explore, support, legal (see report). Phone shown in 3 formats as drawn.
- Remove Dawn header's own Organization/WebSite JSON-LD (foundation request) — check at integration.
- cart-icon-bubble now renders header-cart-icon (cart agent to know).
- Footer legal links gold -> white (contrast).
## foundation (worktree-agent-af0fe78…, a01028a f0a8f26 0745f13 + pending follow-up)
- Body bg = surface; breadcrumbs accept both formats; section roots need scheme-<value> class; password.liquid & gift_card.liquid touched.
- landing-group.json exists: put announcement-bar style landing there (not in landing templates).
- Rating settings empty -> client to fill.
## copy-check (qa/reports/copy-content.md)
- Landing pages: wireframe-only review cards (Kayla Z., Alexa L., Lori M., Steve J., Matthew R., HowTo dated cards) not rendered -> add to seed/reviews as `landing` group flagged "verify" + render via reviews-wall filter; ask client if they are real.
- WhyCustomers: "1,865 verified reviews"/"Based on 1,865 verified reviews" shortened to "Verified reviews" -> render "[count] verified reviews" from rating_count.
- WhyCustomers comparison heading "Category" missing. HowTo top bar "4.8 out of 5 on Trustpilot", "1765 Verified Reviews" missing.
- DvP: 27 comparison rows missing from copy JSON (copy JSON gap, verbatim on board) — ok.
- Re-run copy-check with --schema-dir after all sections land. Policy/page bodies (382 strings) must be entered in Admin verbatim (no checker).
