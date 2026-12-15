#!/usr/bin/env node
/* Live-data layer of the fixtures (run by build.mjs after the wireframe fixtures; can also run alone).
 *   node preview/fixtures/build-live.mjs
 * Reads (all local, read only):
 *   fixtures/live/*.json            snapshot of public a-diy.com data (refresh: node fixtures/fetch-live.mjs)
 *   ../import/definitions.graphql.json, entries/*.jsonl, handle-map.json, assignments.json   live metaobject schema + content
 *   ../seed/{faqs,states,cities,deck_sizes,gallery}.json                                     text for live entries the import does not resend
 * Rewrites fixtures/{products,collections,pages,linklists,metaobjects,shop}.json so they follow the LIVE data model the theme
 * reads (live-schema-check.md): deck_size_page <material>-<WxL>-seo + wood-material/composite-material, city_seo_state ->
 * city_seo_city, deck_faq, state_seo_faq, faq_category, review, customer_video, content_card, deck_use_case; owner metafields
 * custom.deck_size, state_seo.*, city_seo.*, custom.faqs, custom.spec_cards ... Every value is typed ({type, value}) and
 * references use "gid://REF/<type>/<handle>"; lib/data.mjs resolves them. Files are grey placeholders ({_placeholder, width,
 * height, alt}); no store photo is ever used.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WF = path.resolve(HERE, '../..');
const LIVE = path.join(HERE, 'live');
const IMP = path.join(WF, 'import');
const rd = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const rdOpt = (f, d = null) => (fs.existsSync(f) ? rd(f) : d);
const jsonl = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(l => l.trim()).map(l => JSON.parse(l)) : []);
const fx = (n) => rd(path.join(HERE, n));
const out = (name, obj) => { fs.writeFileSync(path.join(HERE, name), JSON.stringify(obj, null, 2) + '\n'); console.log('wrote', name, '(live layer)'); };
const cents = (s) => (s == null || s === '' ? null : Math.round(parseFloat(s) * 100));
const REF = (t, h) => `gid://REF/${t}/${h}`;
const ph = (width, height, alt = '', extra = {}) => ({ _placeholder: true, width, height, alt: alt || '', ...extra });
const T = (type, value) => ({ type, value });
const warn = (m) => console.warn('! ' + m);

const live = {
  products: rdOpt(path.join(LIVE, 'products.json')), menus: rdOpt(path.join(LIVE, 'menus.json')), pages: rdOpt(path.join(LIVE, 'pages.json')),
  sizes: rdOpt(path.join(LIVE, 'sizes.json')), images: rdOpt(path.join(LIVE, 'images.json'), {}),
};
for (const [k, v] of Object.entries(live)) if (!v) warn(`fixtures/live/${k}.json missing (run node fixtures/fetch-live.mjs); that part keeps the wireframe data`);

// ============================================================ products (live products.json + reserve / split-payment products)
let products = fx('products.json').products;
if (live.products) {
  const std = {};
  products = live.products.products.map(p => {
    const images = (p.images || []).map(i => ({ id: i.id, src: i.src, width: i.width, height: i.height, alt: i.alt || p.title, position: i.position, variant_ids: i.variant_ids || [] }));
    const byImg = new Map(images.map(i => [i.id, i]));
    const variants = p.variants.map(v => ({
      id: v.id, title: v.title, option1: v.option1, option2: v.option2, option3: v.option3, sku: v.sku,
      available: v.available !== false, price: cents(v.price), compare_at_price: cents(v.compare_at_price),
      requires_shipping: v.requires_shipping, taxable: v.taxable, weight: v.grams || 0, barcode: v.barcode || null,
      featured_image: v.image_id && byImg.get(v.image_id) ? { ...byImg.get(v.image_id) } : (v.featured_image ? { id: v.featured_image.id, src: v.featured_image.src, width: v.featured_image.width, height: v.featured_image.height, alt: v.featured_image.alt || p.title } : null),
      inventory_management: 'shopify', inventory_policy: 'deny', inventory_quantity: 50, metafields: {},
    }));
    const metafields = {};
    if (p._rating?.value) metafields.reviews = { rating: T('rating', { value: p._rating.value, scale_min: p._rating.scale_min, scale_max: p._rating.scale_max }), rating_count: T('number_integer', Number(p._rating.count || 0)) };
    return {
      id: p.id, title: p.title, handle: p.handle, vendor: p.vendor, type: p.product_type,
      tags: typeof p.tags === 'string' ? p.tags.split(/,\s*/).filter(Boolean) : (p.tags || []),
      description: p.body_html || '', published_at: p.published_at, created_at: p.created_at, updated_at: p.updated_at,
      options: p.options.map(o => ({ name: o.name, position: o.position, values: o.values })),
      images, variants, template_suffix: p.template_suffix || null, metafields,
    };
  });
  for (const p of products) if (!p.template_suffix) for (const v of p.variants) std[`${/compos/.test(p.handle) ? 'c' : 'w'}|${v.title}`] = v;
  for (const p of products) for (const v of p.variants) {
    const size = String(v.option1 || '').match(/(\d+)\s*x\s*(\d+)/);
    // derived (variant metafields are not public): size series from the width; deposit variants carry the kit price
    if (size) v.metafields.smart = { size_series: T('single_line_text_field', +size[1] < 12 ? 'Compact' : 'Standard') };
    if (p.template_suffix === '250-products') { const s = std[`${/compos/.test(p.handle) ? 'c' : 'w'}|${v.title}`]; if (s) v.metafields.custom = { deck_price: T('number_decimal', s.price / 100) }; }
  }
}
const pByH = Object.fromEntries(products.map(p => [p.handle, p]));
const WOOD = 'pressure-treated-kiln-dried-wood-deck-kit', COMP = 'a-diy-composite-deck-kit';

// ============================================================ metaobject definitions (live types the theme reads + planned types)
const defsSrc = rd(path.join(IMP, 'definitions.graphql.json')).operations;
const defs = {};
const addDef = (type, fields) => { defs[type] = { ...(defs[type] || {}), ...fields }; };
for (const op of defsSrc) {
  if (op.kind === 'metaobjectDefinitionCreate') addDef(op.variables.definition.type, Object.fromEntries(op.variables.definition.fieldDefinitions.map(f => [f.key, f.type])));
  if (op.kind === 'metaobjectDefinitionLive') addDef(op.variables.type, Object.fromEntries(op.live_fields.map(f => [f.key, f.type])));
  if (op.kind === 'metaobjectDefinitionUpdate') {
    const t = op.check_live.variables.type;
    addDef(t, Object.fromEntries(op.live_fields.map(f => [f.key, f.type])));
    addDef(t, Object.fromEntries(op.variables.definition.fieldDefinitions.map(f => [f.create.key, f.create.type])));
  }
}
// live keys documented in live-schema-check.md §1 that the definition file does not list
addDef('deck_size_page', {
  width: 'number_integer', length: 'number_integer', hero_lede: 'multi_line_text_field', hero_image: 'file_reference', hero_image_alt: 'single_line_text_field',
  product: 'product_reference', variants: 'list.variant_reference', collection: 'collection_reference', twin: 'metaobject_reference',
  xl_heading: 'single_line_text_field', xl_text: 'multi_line_text_field', xl_button_label: 'single_line_text_field', xl_image: 'file_reference', xl_image_alt: 'single_line_text_field',
  use_cases: 'list.metaobject_reference', quote_text: 'multi_line_text_field', quote_name: 'single_line_text_field', quote_source: 'single_line_text_field', quote_cite: 'single_line_text_field',
  specs: 'list.single_line_text_field', kit_image: 'file_reference',
  step_1_title: 'single_line_text_field', step_1_text: 'multi_line_text_field', step_2_title: 'single_line_text_field', step_2_text: 'multi_line_text_field',
  step_3_title: 'single_line_text_field', step_3_text: 'multi_line_text_field', step_4_title: 'single_line_text_field', step_4_text: 'multi_line_text_field',
});
addDef('deck_use_case', { title: 'single_line_text_field', text: 'multi_line_text_field', image: 'file_reference', image_alt: 'single_line_text_field' });
addDef('state_seo_city', { name: 'single_line_text_field', link: 'url', image: 'file_reference', image_alt: 'single_line_text_field', state: 'single_line_text_field' });
addDef('gallery_photo', { image: 'file_reference', group: 'single_line_text_field' });

const MO = {}; const moIndex = {};
const put = (type, handle, fields) => {
  MO[type] = MO[type] || []; moIndex[type] = moIndex[type] || {};
  let e = moIndex[type][handle];
  if (!e) { e = { handle, fields: {} }; MO[type].push(e); moIndex[type][handle] = e; }
  for (const [k, v] of Object.entries(fields)) if (v !== undefined && v !== null && v !== '') e.fields[k] = v; // later sources win, empty never overwrites
  return e;
};
// Admin field string -> fixture value
const fromAdmin = (type, s) => {
  if (s == null) return null;
  if (type.startsWith('list.') || type === 'rating' || type === 'rich_text_field' || type === 'json') { try { return JSON.parse(s); } catch { return s; } }
  if (type === 'boolean') return s === true || s === 'true';
  if (type.startsWith('number')) return Number(s);
  return s;
};
// placeholders for the files an entry has (import _meta.todo_files: the wireframe/live store has a photo there)
const FILE_SIZE = { card_image: [2400, 1800], layers_image: [1200, 900], hero_image: [2400, 1350], image: [1200, 900], icon: [120, 120], photos: [1200, 1200], poster: [720, 1280], video: [720, 1280], xl_image: [2400, 1800], kit_image: [2400, 1800] };
const todoFiles = (type, meta) => {
  const f = {};
  for (const [k, list] of Object.entries(meta?.todo_files || {})) {
    const [w, h] = FILE_SIZE[k] || [1200, 900]; const ft = defs[type]?.[k] || 'file_reference';
    const one = (x) => (k === 'video' ? ph(w, h, x?.wireframe_alt, { media_type: 'video' }) : ph(w, h, x?.wireframe_alt));
    f[k] = ft.startsWith('list.') ? list.map(one) : one(list[0]);
  }
  return f;
};
for (const file of fs.readdirSync(path.join(IMP, 'entries')).filter(f => f.endsWith('.jsonl'))) {
  for (const e of jsonl(path.join(IMP, 'entries', file))) {
    const { type, handle } = e.variables.handle;
    const fields = {};
    for (const f of e.variables.metaobject.fields) fields[f.key] = fromAdmin(defs[type]?.[f.key] || 'single_line_text_field', f.value);
    put(type, handle, { ...todoFiles(type, e._meta), ...fields });
  }
}

// ---- seed text for live entries the import does not resend
const seedFaqs = rd(path.join(WF, 'seed/faqs.json')).groups.flatMap(g => g.items || []);
const seedFaq = Object.fromEntries(seedFaqs.map(i => [`faq-${i.id.toLowerCase()}`, i]));
const hm = rd(path.join(IMP, 'handle-map.json'));
for (const [sid, m] of Object.entries(hm.state_seo_faq.map)) {
  const it = seedFaq[sid]; if (!m || !it || !it.answer_html) continue;
  if (m.type === 'deck_faq') put('deck_faq', m.handle, { question: it.question, answer: it.answer_text || it.answer_html.replace(/<[^>]+>/g, '') });
  else put('state_seo_faq', m.handle, { question: it.question, answer: it.answer_html });
}
// city_seo_city (live 100, all with images) and the 10 live city_seo_state city lists
const cities = rd(path.join(WF, 'seed/cities.json')).cities;
const cityByPage = Object.fromEntries(cities.map(c => [c.handle, c]));
const liveStateCities = {};
for (const [, c] of Object.entries(hm.state_seo_city__cities.map)) {
  const seed = cityByPage[`deck-builders-${c.page.replace(/^deck-builders-/, '')}`] || cityByPage[c.page];
  const alt = seed?.cityall?.image?.alt || `${c.name} deck`;
  put('city_seo_city', c.city_seo_city, { name: c.name, page_handle: c.page, image: ph(1600, 1200, alt), image_alt: alt });
  if (c.state_seo_city) put('state_seo_city', c.state_seo_city, { name: c.name, link: `/pages/${c.page}`, image: ph(1600, 1200, alt), image_alt: alt, state: seed?.state_name || null });
  (liveStateCities[c.state] = liveStateCities[c.state] || []).push(REF('city_seo_city', c.city_seo_city));
}
const states = rd(path.join(WF, 'seed/states.json')).states;
for (const s of states) {
  const h = s.handle ? s.handle.replace(/^deck-builders-/, '') : s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  if (!moIndex.city_seo_state?.[h] && !liveStateCities[h]) continue; // only entries that exist live or are imported
  put('city_seo_state', h, { name: s.name, ...(liveStateCities[h] ? { cities: liveStateCities[h] } : {}) });
}

// ---- deck_size_page: live entries (24 sizes + 2 materials) from the rendered collection pages + seed numbers
const sizesSeed = rd(path.join(WF, 'seed/deck_sizes.json')).sizes;
const liveSizes = live.sizes?.collections || {};
const colHandle = (mat, w, l) => `${w}x${l}-${mat === 'wood' ? 'pressure-treated' : 'composite'}-deck-kit`;
const faqLists = {}; for (const a of rd(path.join(IMP, 'assignments.json')).assignments) if (a.owner_type === 'deck_size_page') faqLists[a.owner] = a.values;
const imgDims = (name) => live.images?.[name] || null;
const sizeEntry = (handle, L, base) => {
  const f = { ...base };
  if (L) {
    f.hero_heading = L.hero?.heading; f.hero_lede = L.hero?.lede;
    if (L.hero_image) { f.hero_image = ph(L.hero_image.width, L.hero_image.height, L.hero_image.alt); f.hero_image_alt = L.hero_image.alt; }
    const build = (L.numbers || [])[1]; if (build) { f.build_value = build.value; f.build_label = build.label; }
    f.fits_intro = L.fits?.intro; f.layers_intro = L.layers?.intro;
    // layers_image is a deck_size_extra field (deck_size_page is at the 40-field max live): the companion entry, same handle
    if (L.layers?.image && !moIndex.deck_size_extra?.[handle]?.fields.layers_image) put('deck_size_extra', handle, { layers_image: ph(L.layers.image.width, L.layers.image.height, L.layers.image.alt) });
    if (L.quote) { const [name, ...rest] = String(L.quote.cite || '').split(' · '); f.quote_text = L.quote.text; f.quote_name = name; f.quote_cite = rest.join(' · '); } // rendered "<name> · <cite>"
    if (L.crosslink?.heading) { f.xl_heading = L.crosslink.heading; f.xl_text = L.crosslink.text; f.xl_button_label = L.crosslink.button; if (L.crosslink.image) { f.xl_image = ph(L.crosslink.image.width, L.crosslink.image.height, L.crosslink.image.alt); f.xl_image_alt = L.crosslink.image.alt; } }
    (L.steps || []).slice(0, 4).forEach((st, i) => { f[`step_${i + 1}_title`] = st.title; f[`step_${i + 1}_text`] = st.text; });
    // use cases (live deck_use_case, 3 per size)
    if (L.fits?.use_cases?.length) f.use_cases = L.fits.use_cases.map((u, i) => {
      const uh = `${handle.replace(/-seo$/, '')}-use-${i + 1}`;
      put('deck_use_case', uh, { title: u.title, text: u.text, image: u.image ? ph(u.image.width, u.image.height, u.image.alt) : ph(2400, 1350), image_alt: u.image?.alt });
      return REF('deck_use_case', uh);
    });
    // FAQs (live deck_faq): known live handles (assignments) in page order, synthesized handles for the rest
    const known = faqLists[handle] || [];
    if (L.faq?.items?.length) f.faqs = L.faq.items.map((it, i) => {
      const r = known[i] || REF('deck_faq', `${handle.replace(/-seo$/, '')}-faq-${String(i + 1).padStart(2, '0')}`);
      put('deck_faq', r.split('/').pop(), { question: it.question, answer: it.answer_html.replace(/<\/p>\s*<p>/g, '\n\n').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').trim() });
      return r;
    });
  }
  return f;
};
for (const s of sizesSeed) {
  const handle = `${s.id}-seo`; const ch = colHandle(s.material, s.width_ft, s.length_ft);
  const prod = pByH[s.material === 'wood' ? WOOD : COMP];
  const variants = (prod?.variants || []).filter(v => String(v.option1 || '').replace(/\s/g, '') === `${s.width_ft}x${s.length_ft}`).map(v => REF('ProductVariant', v.id));
  const twinH = `${s.material === 'wood' ? 'composite' : 'wood'}-${s.width_ft}x${s.length_ft}-seo`;
  put('deck_size_page', handle, sizeEntry(handle, liveSizes[ch], {
    name: `${s.width_ft}x${s.length_ft} ${s.material === 'wood' ? 'Pressure-Treated' : 'Composite'}`, material: s.material, width: s.width_ft, length: s.length_ft,
    product: prod ? REF('Product', prod.handle) : null, variants, collection: REF('Collection', ch),
    twin: sizesSeed.some(x => `${x.id}-seo` === twinH) ? REF('deck_size_page', twinH) : null,
  }));
  // card_image lives on the companion deck_size_extra entry (import entries/deck_size_extra.jsonl, same handle)
  if (!moIndex.deck_size_extra?.[handle]?.fields.card_image) put('deck_size_extra', handle, { deck_size: REF('deck_size_page', handle), card_image: ph(2400, 1800, s.wireframe_card?.image?.alt || '') });
}
for (const [mat, ch] of [['wood', 'pressure-treated-wood-deck-kits'], ['composite', 'composite-deck-kits']]) {
  const handle = `${mat}-material`;
  put('deck_size_page', handle, sizeEntry(handle, liveSizes[ch], { name: mat === 'wood' ? 'Pressure-Treated Wood' : 'Composite', material: mat, product: REF('Product', mat === 'wood' ? WOOD : COMP), collection: REF('Collection', ch) }));
}
// gallery photos (no live type; wireframe seed, placeholders only)
for (const g of rd(path.join(WF, 'seed/gallery.json')).groups) for (const i of g.items || []) put('gallery_photo', i.id, { image: ph(i.width || 1200, i.height || 900, i.alt), group: g.group_id });

// order: deck_size_page sizes by material/width/length like the live admin, materials last
MO.deck_size_page.sort((a, b) => (a.fields.width ? 0 : 1) - (b.fields.width ? 0 : 1) || String(a.fields.material).localeCompare(String(b.fields.material)) * -1 || (a.fields.width - b.fields.width) || (a.fields.length - b.fields.length));
const usedDefs = Object.fromEntries(Object.keys(MO).map(t => [t, defs[t] || {}]));
out('metaobjects.json', {
  _about: 'Live data model (import/live-schema-check.md): definitions = field types per type; entries keyed by live handle. Values: references gid://REF/<type>/<handle>, files = grey placeholders {_placeholder,width,height,alt}. Built by fixtures/build-live.mjs from fixtures/live/*.json (a-diy.com snapshot) + import/ + seed/.',
  definitions: usedDefs, metaobjects: MO,
});

// ============================================================ owner metafields from import/assignments.json
const assignments = rd(path.join(IMP, 'assignments.json')).assignments;
const OWNER_TYPES = { 'custom.faqs': 'list.metaobject_reference', 'state_seo.faq': 'list.metaobject_reference', 'city_seo.faq': 'list.metaobject_reference', 'custom.spec_cards': 'list.metaobject_reference', 'custom.included': 'list.metaobject_reference', 'custom.type_h1': 'single_line_text_field', 'custom.type_intro': 'rich_text_field', 'custom.type_detail_heading': 'single_line_text_field', 'custom.type_detail_body': 'rich_text_field' };
const ownerMf = { Page: {}, Product: {}, Article: {} };
const setMf = (kind, owner, nsKey, type, value) => { const [ns, key] = nsKey.split('.'); const o = (ownerMf[kind][owner] = ownerMf[kind][owner] || {}); (o[ns] = o[ns] || {})[key] = T(type, value); };
for (const a of assignments) {
  if (!ownerMf[a.owner_type]) continue;
  const owner = a.owner_type === 'Article' ? a.owner.split('/').pop() : a.owner;
  if (Array.isArray(a.values) && /^[a-z_]+\.[a-z_]+$/.test(a.target)) setMf(a.owner_type, owner, a.target, OWNER_TYPES[a.target] || 'list.metaobject_reference', a.values);
  else if (a.values && typeof a.values === 'object' && !Array.isArray(a.values)) for (const [k, v] of Object.entries(a.values)) setMf(a.owner_type, owner, k, OWNER_TYPES[k] || 'single_line_text_field', fromAdmin(OWNER_TYPES[k] || 'single_line_text_field', v));
}
// location pages: state/city intro text (seed StateAll/CityAll, location-mapping.md) + city -> state reference
for (const s of states) if (s.handle) {
  const st = s.stateall || {};
  if (st.intro) setMf('Page', s.handle, 'state_seo.hero_intro', 'multi_line_text_field', st.intro);
  if (st.cities_intro) setMf('Page', s.handle, 'state_seo.cities_intro', 'multi_line_text_field', st.cities_intro);
  if (st.permit_lead) setMf('Page', s.handle, 'state_seo.permits_lead', 'multi_line_text_field', st.permit_lead);
  setMf('Page', s.handle, 'state_seo.region_name', 'single_line_text_field', `${s.name}, ${s.abbreviation}`);
  // NY + CA have a full wireframe page: hero heading, "three ways" cards and the testimonial (verbatim)
  const fp = s.full_page; if (!fp) continue;
  const h1 = (fp.sections?.hero || []).find(x => x.tag === 'h1'); if (h1) setMf('Page', s.handle, 'state_seo.hero_heading', 'single_line_text_field', h1.text.trim());
  const tw = fp.sections?.three_ways || [];
  const twH = tw.find(x => x.tag === 'h2'); if (twH) setMf('Page', s.handle, 'state_seo.ways_heading', 'single_line_text_field', twH.text.trim());
  let n = 0;
  tw.forEach((x, i) => { if (x.tag !== 'h3' || n >= 3) return; n++; setMf('Page', s.handle, `state_seo.way_${n}_title`, 'single_line_text_field', x.text.trim()); const body = tw[i + 1]; if (body && (body.tag === '#text' || body.tag === 'p')) setMf('Page', s.handle, `state_seo.way_${n}_text`, 'multi_line_text_field', body.text.trim()); });
  const q = fp.testimonial?.blockquote_text?.match(/^(.*?)\s*[—–-]\s*([^—–]+)$/);
  if (q) { setMf('Page', s.handle, 'state_seo.quote_text', 'multi_line_text_field', q[1].trim()); setMf('Page', s.handle, 'state_seo.quote_attribution', 'single_line_text_field', q[2].trim()); }
}
for (const c of cities) {
  setMf('Page', c.handle, 'city_seo.city_name', 'single_line_text_field', c.name);
  const sh = (c.state_name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  if (moIndex.city_seo_state?.[sh]) setMf('Page', c.handle, 'city_seo.state', 'metaobject_reference', REF('city_seo_state', sh));
  if (c.cityall?.hero_intro) setMf('Page', c.handle, 'city_seo.hero_intro', 'multi_line_text_field', c.cityall.hero_intro);
}
for (const [h, mf] of Object.entries(ownerMf.Product)) if (pByH[h]) pByH[h].metafields = { ...pByH[h].metafields, ...mf };
// the reserve / split-payment products show the same kit content
for (const p of products) { const base = /compos/.test(p.handle) ? COMP : WOOD; if (p.handle !== base && ownerMf.Product[base]) p.metafields = { ...ownerMf.Product[base], ...p.metafields }; }
out('products.json', { _about: 'Live products (fixtures/live/products.json: products.json + /products/<h>.json incl. reserve $250 and split-payment products); prices in cents; metafields: reviews.* (live JSON-LD), custom.spec_cards/included (import assignments), derived smart.size_series and custom.deck_price (reserve)', products });

// ============================================================ collections: custom.deck_size, live template suffixes
const COL_SUFFIX = { size: 'deck-size-master', material: 'deck-material', 'by-material': 'deck-material-hub', 'by-size': 'deck-sizes' };
const cols = fx('collections.json');
for (const c of cols.collections) {
  if (COL_SUFFIX[c.template_suffix]) c.template_suffix = COL_SUFFIX[c.template_suffix];
  const m = c.handle.match(/^(\d+)x(\d+)-(pressure-treated|composite)-deck-kit$/);
  const ds = m ? `${m[3] === 'composite' ? 'composite' : 'wood'}-${m[1]}x${m[2]}-seo` : c.handle === 'pressure-treated-wood-deck-kits' ? 'wood-material' : c.handle === 'composite-deck-kits' ? 'composite-material' : null;
  c.metafields = c.metafields || {};
  if (ds && moIndex.deck_size_page[ds]) c.metafields.custom = { ...(c.metafields.custom || {}), deck_size: T('metaobject_reference', REF('deck_size_page', ds)), deck_size_seo: T('metaobject_reference', REF('deck_size_page', ds)) };
  if (ds && moIndex.deck_size_extra?.[ds]) c.metafields.custom.deck_size_extra = T('metaobject_reference', REF('deck_size_extra', ds)); // import assignments (collection -> deck_size_extra)
  // the reserve / split products are not in collections live; keep the standard kits only
  c.product_handles = (c.product_handles || []).filter(h => pByH[h] && !pByH[h].template_suffix);
  if (c.image) c.image = { ...c.image };
}
out('collections.json', { ...cols, _about: cols._about + '; live layer: template suffixes as assigned live, custom.deck_size/custom.deck_size_seo -> deck_size_page, custom.deck_size_extra -> deck_size_extra (import)' });

// ============================================================ pages: live bodies, live template suffixes, metafields
const PAGE_SUFFIX = { city: 'city-seo', state: 'state-seo', financing: 'deck-financing', consultation: 'free-design-consultation', about: 'about-us', contact: 'contact-us', 'rv-decks': 'modular-rv-deck', 'landing-why-customers': 'why-customers-choose-adiy', 'landing-how-to': 'how-to-build-a-deck', 'deck-builders': 'deck-builders-near-me', 'data-sharing': 'policy' };
const pg = fx('pages.json');
for (const p of pg.pages) {
  if (PAGE_SUFFIX[p.template_suffix]) p.template_suffix = PAGE_SUFFIX[p.template_suffix];
  const lp = live.pages?.pages?.[p.handle];
  if (lp) { p.content = lp.body_html.replace(/<meta\b[^>]*>/g, '').replace(/\sdata-mce-fragment="1"/g, '').trim(); p.title = lp.title || p.title; p.content_source = 'live'; }
  const mf = ownerMf.Page[p.handle]; if (mf) p.metafields = { ...(p.metafields || {}), ...mf };
}
// /pages/design-consultation is the live URL in the header/footer menus (template free-design-consultation)
if (!pg.pages.some(p => p.handle === 'design-consultation')) { const src = pg.pages.find(p => p.template_suffix === 'free-design-consultation'); if (src) pg.pages.push({ ...src, id: 7999, handle: 'design-consultation' }); }
out('pages.json', { ...pg, _about: pg._about + '; live layer: template suffixes as in the theme, bodies of policy/info pages from fixtures/live/pages.json, metafields from import/assignments.json + seed (state_seo/city_seo intro, city_seo.state)' });

// articles: custom.faqs (step 19, pending approval live; harmless offline)
const blogs = fx('blogs.json');
for (const b of blogs.blogs) for (const a of b.articles) { const mf = ownerMf.Article[a.handle]; if (mf) a.metafields = { ...(a.metafields || {}), ...mf }; }
out('blogs.json', blogs);

// ============================================================ link lists (rendered live menus)
const ll = fx('linklists.json');
if (live.menus) {
  const keep = ll.linklists.filter(l => !live.menus.linklists.some(m => m.handle === l.handle));
  ll.linklists = [...keep, ...live.menus.linklists];
  ll._about = (ll._about || '').replace(/; live layer.*$/, '') + '; live layer: a-diy-header-*, a-diy-footer-shop, smart-3-0-footer-*, popular-states from fixtures/live/menus.json (rendered a-diy.com header/footer/directory)';
}
out('linklists.json', ll);

// ============================================================ shop: image sizes (aspect ratios for image settings)
const shop = fx('shop.json');
shop.shop.images = Object.fromEntries(Object.entries(live.images || {}).map(([k, v]) => [k, { width: v.width, height: v.height }]));
shop.shop.phone = shop.shop.phone || '+17863582872';
out('shop.json', shop);
