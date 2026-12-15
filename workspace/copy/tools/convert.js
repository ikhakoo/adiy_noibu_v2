// Build /home/user/wireframe/copy/<page>.json from the DOM dumps.
const fs = require('fs'), path = require('path');
const DUMP = path.join(__dirname, 'dump');
const OUT = '/home/user/wireframe/copy';
const canvas = JSON.parse(fs.readFileSync('/home/user/wireframe/canvas.json', 'utf8')).boards;
const load = n => JSON.parse(fs.readFileSync(path.join(DUMP, n + '.json'), 'utf8'));
const title = n => (canvas[n + '.dc.html'] || {}).title || n;

// ---------------------------------------------------------------- pages
const P = (page, board, mobile, template, states = [], extra = {}) => ({ page, board, mobile, template, states, ...extra });
const PAGES = [
  P('home', 'Main', 'MMain', 'templates/index.json', ['GalMore', 'GalBox', 'VidPlay']),
  P('deck-kits', 'DeckKits', 'MDeckKits', 'templates/collection.deck-kits.json'),
  P('by-size', 'BySize', 'MBySize', 'templates/page.by-size.json', ['SzComp', 'SzK']),
  P('by-material', 'ByMaterial', 'MByMaterial', 'templates/page.by-material.json'),
  P('material-wood', 'MaterialPage', 'MMaterialPage', 'templates/collection.deck-material.json'),
  P('material-composite', 'MaterialComp', 'MMaterialComp', 'templates/collection.deck-material.json'),
  P('size-wood-12x12', 'SizePage', 'MSizePage', 'templates/collection.deck-size.json', ['SzPay']),
  P('size-composite-12x12', 'SizeComp', 'MSizeComp', 'templates/collection.deck-size.json'),
  P('product-wood', 'ProductWood', 'MProductWood', 'templates/product.json', ['PAcc', 'PShip', 'PWarr', 'PFin', 'PCompact', 'PSize', 'PCopy', 'PAdding', 'PAdded', 'PError@OldProduct', 'PSold@OldProduct'], { mstates: ['MPAcc', 'MPShip', 'MPWarr', 'MPCompact'] }),
  P('product-composite', 'ProductComposite', 'MProductComposite', 'templates/product.json'),
  P('product-reserve-wood', 'ProductReserve', 'MProductReserve', 'templates/product.reserve.json', ['PResErr', 'PResOk', 'PCompReserve'], { mstates: ['MPCompReserve'] }),
  P('product-reserve-composite', 'ReserveComp', 'MReserveComp', 'templates/product.reserve.json'),
  P('product-split-wood', 'ProductSplit', 'MProductSplit', 'templates/product.split.json', ['PSplit8', 'PSplitFull', 'PCompSplit'], { mstates: ['MPCompSplit'] }),
  P('product-split-composite', 'SplitComp', 'MSplitComp', 'templates/product.split.json'),
  P('cart', 'Cart', 'MCart', 'templates/cart.json', ['CartPEmpty']),
  P('search', 'Search', 'MSearch', 'templates/search.json', ['SearchNone']),
  P('404', 'NotFound', 'MNotFound', 'templates/404.json'),
  P('directory', 'Directory', 'MDirectory', 'templates/page.deck-builders-near-me.json', ['DiWest', 'DiSearch', 'DiNone']),
  P('state', 'State', 'MState', 'templates/page.state-seo.json', [], { instanceNote: 'Copy is the New York instance; StateB (California) is another instance of the same template. Instance-specific strings come from state_seo.* metafields / city_seo_state metaobjects (seed).' }),
  P('city', 'City', 'MCity', 'templates/page.city-seo.json', [], { instanceNote: 'Copy is the Buffalo, NY instance; CityB (Albany) is another instance. Instance-specific strings come from city_seo.* metafields (seed).' }),
  P('tracking', 'Tracking', 'MTracking', 'templates/page.tracking.json', ['TrackEmpty', 'TrackBusy', 'TrackFound@HubInside', 'TrackDay1@HubInside', 'TrackDay2@HubInside', 'TrackDay3@HubInside', 'TrackDay4@HubInside', 'TrackDay7@HubInside'], { hub: true }),
  P('why-a-diy', 'WhyADIY', 'MWhyADIY', 'templates/page.why-a-diy.json'),
  P('reviews', 'Reviews', 'MReviews', 'templates/page.reviews.json'),
  P('consultation', 'Consultation', 'MConsultation', 'templates/page.free-design-consultation.json'),
  P('thank-you', 'ThankYou', 'MThankYou', 'templates/page.dc-ty-page.json'),
  P('contact', 'Contact', 'MContact', 'templates/page.contact-us.json', ['CoEmpty', 'CoSent']),
  P('faq', 'FAQ', 'MFAQ', 'templates/page.faq.json', []),
  P('about', 'About', 'MAbout', 'templates/page.about-us.json'),
  P('financing', 'Financing', 'MFinancing', 'templates/page.deck-financing.json'),
  P('partners', 'Partners', 'MPartners', 'templates/page.partners.json'),
  P('deck-vs-patio', 'DeckVsPatio', 'MDeckVsPatio', 'templates/page.deck-vs-patio.json'),
  P('rv-decks', 'RV', 'MRV', 'templates/page.rv-decks.json'),
  P('how-to-build', 'HowTo', 'MHowTo', 'templates/page.landing-how-to.json (layout theme.landing)'),
  P('why-customers', 'WhyCustomers', 'MWhyCustomers', 'templates/page.landing-why-customers.json (layout theme.landing)'),
  P('type-floating', 'Floating', 'MFloating', 'templates/page.deck-type.json'),
  P('type-backyard', 'TypeBackyard', 'MTypeBackyard', 'templates/page.deck-type.json'),
  P('type-diy', 'TypeDIY', 'MTypeDIY', 'templates/page.deck-type.json'),
  P('type-mobile', 'TypeMobile', 'MTypeMobile', 'templates/page.deck-type.json'),
  P('type-patio', 'TypePatio', 'MTypePatio', 'templates/page.deck-type.json'),
  P('type-platform', 'TypePlatform', 'MTypePlatform', 'templates/page.deck-type.json'),
  P('type-prefab', 'TypePrefab', 'MTypePrefab', 'templates/page.deck-type.json'),
  P('composite-vs-wood', 'CompositeVsWood', 'MCompositeVsWood', 'templates/page.json'),
  P('build-it-right', 'BuildRight', 'MBuildRight', 'templates/page.json'),
  P('policy-warranty', 'PolicyWarranty', 'MPolicyWarranty', 'templates/page.policy.json'),
  P('policy-accessibility', 'PolicyAccess', 'MPolicyAccess', 'templates/page.policy.json'),
  P('policy-deposit-terms', 'PolicyReserve', 'MPolicyReserve', 'templates/page.policy.json'),
  P('data-sharing', 'DataSharing', 'MDataSharing', 'templates/page.policy.json'),
  P('policy-shipping', 'Policy', 'MPolicy', '/policies/shipping-policy (Shopify policy, no template; body = policy text)'),
  P('policy-refund', 'PolicyRefund', 'MPolicyRefund', '/policies/refund-policy (Shopify policy, no template)'),
  P('policy-privacy', 'PolicyPrivacy', 'MPolicyPrivacy', '/policies/privacy-policy (Shopify policy, no template)'),
  P('policy-terms', 'PolicyTerms', 'MPolicyTerms', '/policies/terms-of-service (Shopify policy, no template)'),
  P('blog', 'Blog', 'MBlog', 'templates/blog.json'),
  P('article', 'Article', 'MArticle', 'templates/article.json'),
];

// ---------------------------------------------------------------- canonical map
const GLOBAL = {
  image_banner: 'image-banner', image_banner_HeJkDJ: 'image-banner',
  feature_icons_bar_g8dW8t: 'icon-strip', feature_icons_bar_2_QPfVGQ: 'icon-strip', which_deck_icons: 'icon-strip', proof: 'icon-strip',
  logo_bar_YaqFDM: 'logo-bar',
  image_with_text_WPrWpk: 'image-with-text', image_with_text_LqDRXM: 'image-with-text', image_with_text_2_LU9JJA: 'image-with-text', multirow_KDHCBy: 'image-with-text',
  crosslink: 'image-with-text', story: 'image-with-text', ground_level: 'image-with-text', foundation: 'image-with-text', delivery: 'image-with-text', diagrams: 'image-with-text', engineering: 'image-with-text',
  comparison_cards_i9fVnQ: 'product-cards', material_selection_BdHRbe: 'product-cards', deck_comparison_rfM8Xr: 'product-cards', which_deck: 'product-cards', deck_cards: 'product-cards', materials: 'product-cards',
  video_carousel_Fe9ewP: 'video-carousel', video_6dQyqG: 'video', video_carousel: 'video-carousel',
  real_life_gallery_cBDXVt: 'photo-gallery', gallery: 'photo-gallery',
  verified_reviews_wall_new_A44Cdr: 'reviews-wall', reviews: 'reviews-wall',
  tabbed_faq_accordion_wXDX99: 'faq-tabs', faq: 'faq-accordion',
  consultant_cta_banner_qfpJDQ: 'cta-banner',
  rich_text_PhdpyR: 'rich-text', which_deck_intro: 'rich-text', rich_text_C9Eb3B: 'rich-text', rich_text_bJ8wL8: 'rich-text', rich_text_QTiMjr: 'rich-text', rich_text_J6iGry: 'rich-text', intro: 'rich-text', detail: 'rich-text', quote: 'rich-text', answer: 'rich-text',
  multicolumn_y7P8hn: 'multicolumn', multicolumn_cReQwD: 'multicolumn', multicolumn_rWxgmR: 'multicolumn', tailored: 'multicolumn', outdoor_moments_cbeyy9: 'multicolumn', contact_cards_pEMcBK: 'multicolumn', text_comparison_KknYdp: 'multicolumn',
  ways: 'multicolumn', buying: 'multicolumn', three_ways: 'multicolumn', contractor: 'multicolumn', questions: 'multicolumn', builders: 'multicolumn', included: 'multicolumn', fits: 'multicolumn', reasons: 'multicolumn', best: 'multicolumn',
  old_comparison_table_mLp7K4: 'comparison-table', old_comparison_table_XkFyyw: 'comparison-table', comparison_table_FdTdct: 'comparison-table', comparison: 'comparison-table', compare: 'comparison-table',
  steps_process_section_Ygi4pa: 'steps', how_it_works: 'steps', timeline: 'steps',
  numbers: 'stat-band', facts: 'stat-band', layers: 'deck-layers', product_details_specs_ffcgeN: 'kit-inclusions',
  sizes: 'size-grid', long_view: 'before-after', cities: 'location-cities', service_area: 'location-cities', permits: 'location-permits', climate: 'location-climate', elevation: 'deck-elevation',
  custom_contact_section_BLBbkP: 'consultation-form', tracking_widget_CmXDPP: 'order-hub', contact_form_simple_6gbHac: 'contact-form',
  'cart-items': 'main-cart-items', 'cart-footer': 'main-cart-footer',
};
const PAGE_MAIN = { Blog: 'main-blog', Article: 'main-article', BuildRight: 'main-page', CompositeVsWood: 'main-page', DataSharing: 'main-page', NotFound: 'main-404', Search: 'main-search', BySize: 'size-grid', MaterialPage: 'size-grid', MaterialComp: 'size-grid' };
const SPLIT = { // per top-level child of single-wrapper boards
  HowTo: ['announcement-bar', 'hero-split', 'icon-strip', 'multicolumn', 'photo-gallery', 'steps', 'image-with-text', 'stat-band', 'cta-banner', 'image-with-text', 'reviews-wall', 'photo-gallery', 'multicolumn', 'image-with-text', 'multicolumn', 'faq-accordion', 'cta-banner'],
  WhyCustomers: ['announcement-bar', 'hero-split', 'stat-band', 'multicolumn', 'multicolumn', 'comparison-table', 'cta-banner', 'steps', 'stat-band', 'reviews-wall', 'multicolumn', 'faq-accordion', 'cta-banner'],
  Partners: ['hero-split', 'multicolumn', 'steps', 'comparison-table', 'multicolumn', 'faq-accordion', 'cta-banner'],
};
const MERGE = { WhyCustomers: { 4: 3 } }; // heading-only top 3 + cards top 4 = one section
function canonical(board, base, sub, top) {
  const b = board.replace(/^M(?=[A-Z])/, '');
  if (SPLIT[b] && (base === 'how_to_build_deck_UgzKMb' || base === 'why_customers_choose_adiy' || base === 'partners')) return SPLIT[b][top] || 'multicolumn';
  if (base === 'main') {
    if (/^Product|Comp$|^ReserveComp|^SplitComp/.test(b) && !/^MaterialComp|^SizeComp/.test(b)) return 'main-product';
    if (/^Policy/.test(b)) return 'main-page';
    if (b === 'ByMaterial') return ['product-cards', 'comparison-table', 'multicolumn', 'icon-strip'][sub] || 'product-cards';
    return PAGE_MAIN[b] || 'main-page';
  }
  if (base === 'hero') return /^(State|RV|Financing|Directory)/.test(b) ? 'hero-split' : /^Size/.test(b) ? 'size-hero' : 'image-banner';
  if (base === 'kit') return /^(Material|Size)/.test(b) ? 'kit-inclusions' : b === 'DeckVsPatio' ? 'steps' : 'multicolumn';
  if (base === 'steps') return b === 'RV' ? 'image-with-text' : 'steps';
  if (base === 'cta') return /^(Type|Floating)/.test(b) ? 'rich-text' : 'cta-banner';
  if (base === 'states') return 'location-directory';
  if (base === 'faq' && b === 'Directory') return 'faq-accordion';
  return GLOBAL[base] || '?';
}
const SEED = { // canonical -> seed file for repeated data owned by the seed agent
  'reviews-wall': 'seed/reviews.json', 'video-carousel': 'seed/videos.json', 'faq-tabs': 'seed/faqs.json', 'faq-accordion': 'seed/faqs.json',
  'location-cities': 'seed/cities.json', 'location-directory': 'seed/states.json', 'size-grid': 'seed/sizes.json', 'main-blog': 'seed/articles.json', 'main-article': 'seed/articles.json',
};
const ALWAYS_COLLAPSE = new Set(['location-cities', 'location-directory', 'video-carousel', 'main-blog', 'size-grid']);
const BLOCK_TYPE = { multicolumn: 'card', 'product-cards': 'card', 'icon-strip': 'item', 'logo-bar': 'logo', steps: 'step', 'stat-band': 'stat', 'faq-tabs': 'tab', 'faq-accordion': 'item', 'comparison-table': 'row', 'photo-gallery': 'image', 'reviews-wall': 'review', 'video-carousel': 'video', 'deck-layers': 'layer', 'kit-inclusions': 'item', 'image-with-text': 'row', 'size-grid': 'card', 'location-cities': 'city', 'location-directory': 'state', 'location-permits': 'item', 'location-climate': 'card', 'deck-elevation': 'card', 'before-after': 'panel', 'header': 'item', 'footer': 'link_column', 'main-product': 'item', 'announcement-bar': 'item', 'cta-banner': 'card', 'hero-split': 'item', 'image-banner': 'item', 'rich-text': 'item', 'main-page': 'rte_node', 'main-blog': 'article', 'consultation-form': 'item', 'order-hub': 'item' };

// ---------------------------------------------------------------- helpers
const strOf = i => i.text ?? (i.alt || null) ?? i.placeholder ?? i.aria ?? (i.options ? i.options.join('\n') : null);
const keyOf = i => [i.tag, strOf(i), i.href || ''].join('|');
function roleOf(i, scope) {
  if (i.tag === 'img') return 'image_alt';
  if (i.tag === 'input' || i.tag === 'textarea') return (i.name ? i.name.replace(/\W+/g, '_') + '_' : '') + (i.placeholder ? 'placeholder' : 'value');
  if (i.tag === 'select') return 'select_options';
  if (i.text == null && i.aria) return 'a11y_label';
  if (i.tag === 'video' || i.tag === 'iframe') return 'a11y_label';
  const t = i.text;
  if (i.summary) return 'question';
  if (i.h === 'h1' || i.h === 'h2') return scope.block ? 'title' : 'heading';
  if (i.h) return scope.block ? 'title' : 'subheading';
  if (i.href != null || i.button || i.tag === 'a' || i.tag === 'button') return 'button_label';
  if (i.tag === 'li') return 'list_item';
  if (i.tag === 'blockquote') return 'quote';
  if (i.tag === 'cite') return 'cite';
  if (i.tag === 'label' || i.tag === 'legend') return 'label';
  if (i.tag === 'th') return 'column_heading';
  if (i.tag === 'td') return 'cell';
  if (i.tag === 'dt') return 'term';
  if (i.tag === 'dd') return 'definition';
  if (!scope.sawHeading && t.length <= 60 && !/[.!?]$/.test(t)) return 'eyebrow';
  if (t.length <= 30) return 'label';
  return 'text';
}
function assign(items, scope, out, meta) {
  const cnt = {};
  const id = r => { cnt[r] = (cnt[r] || 0) + 1; return cnt[r] === 1 ? r : r + '_' + cnt[r]; };
  for (const i of items) {
    const s = strOf(i);
    if (s == null || s === '') continue;
    const r = roleOf(i, scope);
    if (r === 'heading' || r === 'subheading' || r === 'title') scope.sawHeading = true;
    const k = id(r);
    out[k] = s;
    meta.count++;
    meta.all.push({ id: (scope.prefix || '') + k, text: s });
    if (i.h && /^h[1-6]$/.test(i.h)) out[k + '_tag'] = i.h;
    if (r === 'button_label' && i.href != null) out[k.replace('button_label', 'button_link')] = i.href;
    if (i.links) out[k + '_links'] = i.links;
    if (i.hidden) (out._hidden_on_load = out._hidden_on_load || []).push(k);
  }
  return out;
}

// split one board dump into ordered sections
function sectionsOf(board, opts = {}) {
  const d = load(board);
  const secs = [], byKey = new Map();
  const b = board.replace(/^M(?=[A-Z])/, '');
  for (const i of d.items) {
    if (/^IMPORT:/.test(i.sec) && !opts.keepImports) continue;
    const m = i.sec.match(/^(.*?)@(\d+)$/);
    const base = m ? m[1] : i.sec;
    let top = null;
    if (SPLIT[b] && /how_to_build|why_customers|^partners$/.test(base)) { top = i.top ?? -1; if (MERGE[b] && MERGE[b][top] != null) top = MERGE[b][top]; }
    const sub = base === 'main' && b === 'ByMaterial' ? (i.sub ?? 0) : null;
    const key = i.sec + (top != null ? '/' + top : '') + (sub != null ? '#' + sub : '');
    if (!byKey.has(key)) {
      const s = { key, base, sub, top, data_sec: base + (top != null ? ' > child ' + top : '') + (sub != null ? ' > section ' + sub : ''), items: [] };
      byKey.set(key, s); secs.push(s);
    }
    byKey.get(key).items.push(i);
  }
  // dedupe hidden copies of visible items (sticky header clones etc.)
  for (const s of secs) {
    const vis = new Set(s.items.filter(i => !i.hidden).map(keyOf));
    s.items = s.items.filter(i => !(i.hidden && vis.has(keyOf(i))));
  }
  return secs;
}

function buildSection(board, s, meta, canon) {
  canon = canon || canonical(board, s.base, s.sub, s.top);
  const sec = { canonical: canon, data_sec: s.data_sec, settings: {}, blocks: [] };
  let qaSeed = null;
  if (/^faq-/.test(canon)) {
    const qa = s.items.filter(i => i.summary || i.inDetails);
    if (qa.length) {
      const q = qa.filter(i => i.summary).length;
      const sample = {}; assign(qa.slice(0, qa.findIndex((i, k) => k > 0 && i.summary) > 0 ? qa.findIndex((i, k) => k > 0 && i.summary) : qa.length), { block: true, sawHeading: true }, sample, { count: 0, all: [] });
      qaSeed = { type: '@seed', source: SEED[canon], count: q, note: 'question/answer items (inside <details>) owned by the seed extraction; first shown as a sample (not counted)', sample };
      s = { ...s, items: s.items.filter(i => !(i.summary || i.inDetails)) };
    }
  }
  // fallback grouping for items the browser pass did not put in a block: repeated sibling subtrees
  offlineGroups(s.items);
  // group items into blocks by outermost repeated ancestor
  const loose = [], blocks = new Map(), groups = new Map();
  for (const i of s.items) {
    if (i.blk) {
      if (!blocks.has(i.blk)) { blocks.set(i.blk, { grp: i.grp, items: [] }); if (!groups.has(i.grp)) groups.set(i.grp, []); groups.get(i.grp).push(i.blk); }
      blocks.get(i.blk).items.push(i);
    } else loose.push(i);
  }
  // settings: loose items in order; blocks in order of first appearance
  const order = [];
  const seenBlk = new Set();
  for (const i of s.items) { if (!i.blk) order.push({ loose: i }); else if (!seenBlk.has(i.blk)) { seenBlk.add(i.blk); order.push({ blk: i.blk }); } }
  const scope = { sawHeading: false };
  assign(loose, scope, sec.settings, meta);
  const seedSrc = SEED[canon];
  const collapsed = new Set();
  if (seedSrc) {
    for (const [g, list] of groups) {
      const bl = list.map(k => blocks.get(k));
      const big = bl.some(x => x.items.some(i => i.tag === 'img' || (i.aria && !i.text) || (i.text && i.text.length > 25) || i.summary));
      if (list.length >= 3 && (ALWAYS_COLLAPSE.has(canon) || big)) collapsed.add(g);
    }
  }
  const doneGrp = new Set();
  let n = 0;
  for (const o of order) {
    if (!o.blk) continue;
    const blk = blocks.get(o.blk);
    if (collapsed.has(blk.grp)) {
      if (doneGrp.has(blk.grp)) continue;
      doneGrp.add(blk.grp);
      const list = groups.get(blk.grp);
      const sample = {};
      const m2 = { count: 0, all: [] };
      assign(blk.items, { block: true, sawHeading: true }, sample, m2);
      sec.blocks.push({ type: '@seed', source: seedSrc, count: list.length, note: 'repeated data owned by the seed extraction; first item shown as a sample (not counted)', sample });
      continue;
    }
    n++;
    const settings = {};
    assign(blk.items, { block: true, sawHeading: true, prefix: `blocks[${n - 1}].` }, settings, meta);
    if (Object.keys(settings).length) sec.blocks.push({ type: BLOCK_TYPE[canon] || 'item', settings });
  }
  if (qaSeed) sec.blocks.push(qaSeed);
  if (!sec.blocks.length) delete sec.blocks;
  return sec;
}

function offlineGroups(items) {
  const L = items.filter(i => !i.blk && i.path != null && i.path !== '');
  if (L.length < 6) return;
  const P = L.map(i => i.path.split('.'));
  const minDepth = Math.min(...P.map(p => p.length));
  const claimed = new Set();
  for (let d = 0; d < minDepth + 6; d++) {
    // candidate parents at depth d
    const byParent = new Map();
    L.forEach((i, k) => { if (claimed.has(k) || P[k].length <= d + 1) return; const par = P[k].slice(0, d + 1).join('.'); const child = P[k][d + 1]; if (!byParent.has(par)) byParent.set(par, new Map()); const m = byParent.get(par); if (!m.has(child)) m.set(child, []); m.get(child).push(k); });
    for (const [par, kids] of byParent) {
      if (kids.size < 2) continue;
      const sig = ks => [...new Set(ks.map(k => (L[k].h || L[k].tag) + (L[k].href != null ? 'a' : '')))].sort().join(',');
      const freq = new Map(); for (const ks of kids.values()) { const g = sig(ks); freq.set(g, (freq.get(g) || 0) + 1); }
      const top = Math.max(...freq.values());
      const multi = [...kids.values()].filter(ks => ks.length >= 2).length;
      const rich = [...kids.values()].filter(ks => ks.length >= 3).length;
      if ((top >= 3 && top / kids.size >= 0.6 && multi >= 3) || kids.size >= 8 || (kids.size >= 2 && top === kids.size && rich === kids.size)) {
        for (const [child, ks] of kids) {
          if (ks.length < 1) continue;
          for (const k of ks) { L[k].blk = par + '.' + child; L[k].grp = par + '>offline'; claimed.add(k); }
        }
      }
    }
  }
}
// strings of a dump (for diffs)
function strings(board, keepImports) {
  return sectionsOf(board, { keepImports }).flatMap(s => s.items.map(i => ({ s, i, str: strOf(i) })).filter(x => x.str));
}
function multiset(arr) { const m = new Map(); for (const x of arr) m.set(x, (m.get(x) || 0) + 1); return m; }
function diffStrings(a, b) { // items of a not in b (multiset)
  const mb = multiset(b.map(x => x.str)); const out = [];
  for (const x of a) { const c = mb.get(x.str) || 0; if (c > 0) mb.set(x.str, c - 1); else out.push(x); }
  return out;
}
function mobileDiff(dSecs, mSecs) {
  const res = new Map();
  const mByKey = new Map(mSecs.map(s => [s.key, s]));
  for (const s of dSecs) {
    const m = mByKey.get(s.key);
    if (!m) { res.set(s.key, { missing_on_mobile: true }); continue; }
    const ds = s.items.map(i => ({ str: strOf(i), i })).filter(x => x.str);
    const ms = m.items.map(i => ({ str: strOf(i), i })).filter(x => x.str);
    const onlyM = diffStrings(ms, ds).map(x => x.str), onlyD = diffStrings(ds, ms).map(x => x.str);
    if (onlyM.length || onlyD.length) res.set(s.key, { mobile_only: onlyM, desktop_only: onlyD });
  }
  const extra = mSecs.filter(m => !dSecs.find(s => s.key === m.key)).map(m => ({ key: m.key, strings: m.items.map(strOf).filter(Boolean) }));
  return { res, extra };
}
function stateDiff(stateBoard, baseBoard, keepImports) {
  const a = strings(stateBoard, keepImports), b = strings(baseBoard, keepImports);
  let added = diffStrings(a, b);
  // strings that exist hidden in the base but become visible in the state (short microcopy only)
  const bVis = new Set(b.filter(x => !x.i.hidden).map(x => x.str));
  const addedSet = new Set(added.map(x => x.str));
  const revealed = a.filter(x => !x.i.hidden && !bVis.has(x.str) && !addedSet.has(x.str) && x.str.length <= 80);
  const seenR = new Set();
  added = added.concat(revealed.filter(x => !seenR.has(x.str) && seenR.add(x.str)).map(x => ({ ...x, revealed: true })));
  const removed = diffStrings(b, a);
  return {
    board: stateBoard, title: title(stateBoard),
    added: added.map(x => ({ data_sec: x.s.data_sec, tag: x.i.h || x.i.tag, text: x.str, ...(x.i.href != null ? { href: x.i.href } : {}), ...(x.revealed ? { revealed_from_hidden: true } : {}) })),
    removed_vs_base: removed.length > 40 ? `${removed.length} strings` : removed.map(x => x.str),
  };
}

// ---------------------------------------------------------------- flags
const FLAG_RULES = [
  ['pre-cut', /pre-?cut/i],
  ['Forest Wood', /forest\s*wood/i],
  ['Gray', /\bgr[ae]y\b/i],
  ['footing wording', /footing|footer block|deck blocks?\b|pier|concrete block|cinder|foundation block|ground screw|helical|post base|blocks? (on|under) the ground|dek ?block/i],
  ['price', /\$\s?\d|\d\s?(USD|dollars)\b|\bfree shipping\b.*\$|0% interest|\bAPR\b/i],
  ['date', /\b(Jan(uary)?|Feb(ruary)?|Mar(ch)?|Apr(il)?|May|June?|July?|Aug(ust)?|Sep(t(ember)?)?|Oct(ober)?|Nov(ember)?|Dec(ember)?)\.? \d{1,2}\b|\b\d{1,2}\/\d{1,2}\/\d{2,4}\b|\b20[12]\d\b|©/],
  ['stat', /\d[\d,.]*\s?(%|\+(?!\d)|\s?lbs?\b|\s?sq\.? ?ft|-?year|\s?years?\b|\s?hours?\b|\s?days?\b|\s?weeks?\b|\s?months?\b)|\b\d[\d,.]*\s?(out of|\/)\s?5\b|\b\d+(\.\d+)?\s?stars?\b/i],
  ['review count', /[\d,.]+\+?\s+(verified\s+)?(reviews?|ratings?)\b|based on [\d,]+/i],
];
function flagsFor(text) {
  const c = [];
  for (const [n, re] of FLAG_RULES) if (re.test(text)) {
    if (n === 'footing wording' && !/footing|pier|block|screw|helical|post base/i.test(text.replace(/Tuff Blocks?/gi, ''))) continue;
    c.push(n);
  }
  return c;
}

// ---------------------------------------------------------------- build
fs.mkdirSync(OUT, { recursive: true });
const INDEX = [], FLAGS = [];
let TOTAL = 0;
function walkFlags(page, obj, pathStr) {
  if (typeof obj === 'string') { const f = flagsFor(obj); if (f.length) FLAGS.push({ page, where: pathStr, cats: f, text: obj }); return; }
  if (Array.isArray(obj)) { obj.forEach((x, i) => walkFlags(page, x, `${pathStr}[${i}]`)); return; }
  if (obj && typeof obj === 'object') for (const k in obj) {
    if (/(_tag|_link|_links|_hidden_on_load|^canonical$|^data_sec$|^type$|^source$|^note$|^board$|^href$|^tag$)$/.test(k) || k === 'href' || k === 'removed_vs_base') continue;
    walkFlags(page, obj[k], pathStr ? pathStr + '.' + k : k);
  }
}
function writePage(doc, count) {
  fs.writeFileSync(path.join(OUT, doc.page + '.json'), JSON.stringify(doc, null, 2) + '\n');
  // flags only on emitted (counted) strings + states + mobile diffs, not seed samples
  const clone = JSON.parse(JSON.stringify(doc));
  for (const s of clone.sections || []) if (s.blocks) s.blocks = s.blocks.filter(b => b.type !== '@seed');
  walkFlags(doc.page, { sections: clone.sections, states: clone.states, mobile_extra_sections: clone.mobile_extra_sections }, '');
  INDEX.push({ page: doc.page, template: doc.template, board: doc.source.desktop, mobile: doc.source.mobile, sections: (doc.sections || []).length, strings: count });
  TOTAL += count;
}

for (const p of PAGES) {
  const meta = { count: 0, all: [] };
  const dSecs = sectionsOf(p.board);
  const mSecs = p.mobile && fs.existsSync(path.join(DUMP, p.mobile + '.json')) ? sectionsOf(p.mobile) : [];
  const { res: mdiff, extra } = mobileDiff(dSecs, mSecs);
  const sections = [];
  for (const s of dSecs) {
    const canon = canonical(p.board, s.base, s.sub, s.top);
    if (canon === 'cta-banner' && s.base === 'consultant_cta_banner_qfpJDQ') {
      // global consultant CTA lives in the footer group; only note it here
      sections.push({ canonical: 'cta-banner', data_sec: s.data_sec, group: 'footer-group', note: 'Shared consultant CTA (style consultant); copy is in copy/footer-group.json. Listed here for render order only.' });
      continue;
    }
    let sec;
    if (canon === 'main-article') {
      // keep article chrome only; the body is article.content (seed/articles.json)
      const chrome = s.items.filter(i => i.tag === 'button' || (i.tag === 'a' && /blog/i.test(i.text || '')) || i.aria);
      sec = buildSection(p.board, { ...s, items: chrome }, meta, canon);
      sec.note = 'Only template chrome extracted. Title, date, hero image and body are article fields (seed/articles.json).';
    } else sec = buildSection(p.board, s, meta, canon);
    const md = mdiff.get(s.key);
    if (md) sec.mobile = md;
    sections.push(sec);
  }
  const states = [];
  for (const st0 of p.states) { const [st, base] = st0.split('@'); if (fs.existsSync(path.join(DUMP, st + '.json'))) states.push({ ...stateDiff(st, base || p.board), ...(base ? { base } : {}) }); }
  if (p.hub) { // the order hub's screens live in HubInside (all views in one board)
    for (const s of sectionsOf('HubInside')) { const sec = buildSection('HubInside', s, meta, 'order-hub'); sec.data_sec = 'HubInside.dc.html: ' + s.data_sec; sec.note = 'All hub views (search, found, progress) as drawn on the HubInside board; the Tracking board shows only the search view.'; sections.push(sec); }
  }
  for (const st of p.mstates || []) if (fs.existsSync(path.join(DUMP, st + '.json'))) states.push({ ...stateDiff(st, p.mobile), mobile: true });
  const doc = {
    page: p.page, template: p.template,
    source: { desktop: p.board + '.dc.html', mobile: p.mobile ? p.mobile + '.dc.html' : null, title: title(p.board) },
    ...(p.instanceNote ? { note: p.instanceNote } : {}),
    sections,
    ...(extra.length ? { mobile_extra_sections: extra } : {}),
    ...(states.length ? { states } : {}),
  };
  writePage(doc, meta.count);
}

// ---------------------------------------------------------------- header / footer groups
function importSecs(board, name) {
  const d = load(board);
  let items = d.items.filter(i => i.sec === 'IMPORT:' + name);
  const vis = new Set(items.filter(i => !i.hidden).map(keyOf));
  items = items.filter(i => !(i.hidden && vis.has(keyOf(i))));
  return items;
}
{
  const meta = { count: 0, all: [] };
  const items = importSecs('Main', 'Header');
  const cut = items.findIndex(i => i.text === 'Shop');
  const ann = items.slice(0, cut), hdr = items.slice(cut);
  const mk = (canon, its, ds) => buildSection('Header', { base: ds, data_sec: ds, items: its }, meta, canon);
  const mItems = importSecs('MMain', 'HeaderM');
  const mcut = mItems.findIndex(i => /menu/i.test(i.aria || i.text || ''));
  const secA = mk('announcement-bar', ann, 'Header (announcement row)');
  const secH = mk('header', hdr, 'Header (nav + mega menu)');
  const pageItems = importSecs('Header', 'Header').length ? importSecs('Header', 'Header') : load('Header').items;
  // cart drawer = CartOne minus Header
  const drawerAdded = diffStrings(strings('CartOne', true), strings('Header', true)).map(x => x.i);
  const secC = buildSection('CartOne', { base: 'cart-drawer', data_sec: 'cart drawer (CartOne, inside Header)', items: drawerAdded.map(i => ({ ...i, blk: null })) }, meta, 'cart-drawer');
  const md = diffStrings(mItems.map(i => ({ str: strOf(i), i })).filter(x => x.str), items.map(i => ({ str: strOf(i), i })).filter(x => x.str)).map(x => x.str);
  const dd = diffStrings(items.map(i => ({ str: strOf(i), i })).filter(x => x.str), mItems.map(i => ({ str: strOf(i), i })).filter(x => x.str)).map(x => x.str);
  secH.mobile = { board: 'HeaderM.dc.html (as imported by MMain)', mobile_only: md, desktop_only: dd };
  const states = ['HShop', 'CartEmpty', 'CartTwo', 'CartSmall', 'CartBusy', 'CartErr'].map(b => stateDiff(b, b.startsWith('Cart') && b !== 'CartOne' ? 'CartOne' : 'Header', true));
  states.push({ ...stateDiff('MMenu', 'HeaderM', true), mobile: true }, { ...stateDiff('MMenu2', 'MMenu', true), mobile: true }, { ...stateDiff('MCart0', 'HeaderM', true), mobile: true }, { ...stateDiff('MCart1', 'HeaderM', true), mobile: true });
  writePage({ page: 'header-group', template: 'sections/header-group.json', source: { desktop: 'Header.dc.html (as imported by Main, home=1)', mobile: 'HeaderM.dc.html', title: 'Header, menu and cart' }, note: 'Header text read from the Main board import (home variant). Cart drawer strings = CartOne minus Header; other drawer states are diffs against CartOne.', sections: [secA, secH, secC], states }, meta.count);
}
{
  const meta = { count: 0, all: [] };
  const items = importSecs('Main', 'Footer');
  const secF = buildSection('Footer', { base: 'footer', data_sec: 'Footer (import)', items }, meta, 'footer');
  const mItems = importSecs('MMain', 'FooterM');
  const md = diffStrings(mItems.map(i => ({ str: strOf(i), i })).filter(x => x.str), items.map(i => ({ str: strOf(i), i })).filter(x => x.str)).map(x => x.str);
  const dd = diffStrings(items.map(i => ({ str: strOf(i), i })).filter(x => x.str), mItems.map(i => ({ str: strOf(i), i })).filter(x => x.str)).map(x => x.str);
  secF.mobile = { board: 'FooterM.dc.html (as imported by MMain)', mobile_only: md, desktop_only: dd };
  const cta = sectionsOf('Main').find(s => s.base === 'consultant_cta_banner_qfpJDQ');
  const secC = buildSection('Main', cta, meta, 'cta-banner');
  secC.settings_style = 'consultant';
  const mcta = sectionsOf('MMain').find(s => s.base === 'consultant_cta_banner_qfpJDQ');
  const mdc = diffStrings(mcta.items.map(i => ({ str: strOf(i), i })).filter(x => x.str), cta.items.map(i => ({ str: strOf(i), i })).filter(x => x.str)).map(x => x.str);
  if (mdc.length) secC.mobile = { mobile_only: mdc };
  // check the consultant CTA is identical on every page
  const variants = new Map();
  for (const p of PAGES) for (const s of sectionsOf(p.board).filter(s => s.base === 'consultant_cta_banner_qfpJDQ')) { const k = s.items.map(strOf).join(' | '); if (!variants.has(k)) variants.set(k, []); variants.get(k).push(p.board); }
  secC.note = variants.size === 1 ? 'Identical on every page that shows it (not on HowTo, WhyCustomers, Tracking).' : 'Copy differs between pages: ' + JSON.stringify([...variants].map(([k, v]) => ({ text: k, boards: v })));
  const states = [stateDiff('NewsEmpty', 'Footer', true), stateDiff('NewsDone', 'Footer', true)];
  writePage({ page: 'footer-group', template: 'sections/footer-group.json', source: { desktop: 'Footer.dc.html (as imported by Main)', mobile: 'FooterM.dc.html', title: 'Footer' }, sections: [secC, secF], states }, meta.count);
}

fs.writeFileSync(path.join(__dirname, 'index.json'), JSON.stringify({ INDEX, FLAGS, TOTAL }, null, 1));
console.log('pages', INDEX.length, 'strings', TOTAL, 'flags', FLAGS.length);
