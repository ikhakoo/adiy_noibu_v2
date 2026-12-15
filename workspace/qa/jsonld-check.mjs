#!/usr/bin/env node
/* Extract and validate all <script type="application/ld+json"> blocks of a page.
 *   node jsonld-check.mjs <url-or-file> [--json out.json] [--no-js] [--allow-external] [--strict] [--dump]
 * --no-js : validate the server HTML only (JS disabled) instead of the rendered DOM
 * --dump  : also print every parsed block
 * Exit code: 1 if any error (or any warning with --strict).
 *
 * Rules are hard-coded from Google Search Central rich-result docs (checked Dec 2026; re-verify when
 * Google updates them). "error" = Google-required property missing/invalid (item ineligible for the
 * rich result); "warning" = recommended property missing or a value Google flags; "info" = advisory.
 * Supports @graph, arrays, nested entities and @id references within the page.
 */
import { openPage, parseArgs, writeJson } from './lib/common.mjs';

const DOCS = {
  organization: 'https://developers.google.com/search/docs/appearance/structured-data/organization',
  localbusiness: 'https://developers.google.com/search/docs/appearance/structured-data/local-business',
  website: 'https://developers.google.com/search/docs/appearance/site-names',
  sitelinks: 'https://developers.google.com/search/blog/2024/10/sitelinks-search-box',
  productSnippet: 'https://developers.google.com/search/docs/appearance/structured-data/product-snippet',
  merchant: 'https://developers.google.com/search/docs/appearance/structured-data/merchant-listing',
  productVariants: 'https://developers.google.com/search/docs/appearance/structured-data/product-variants',
  review: 'https://developers.google.com/search/docs/appearance/structured-data/review-snippet',
  breadcrumb: 'https://developers.google.com/search/docs/appearance/structured-data/breadcrumb',
  faq: 'https://developers.google.com/search/docs/appearance/structured-data/faqpage',
  faqChange: 'https://developers.google.com/search/blog/2023/08/howto-faq-changes',
  article: 'https://developers.google.com/search/docs/appearance/structured-data/article',
  general: 'https://developers.google.com/search/docs/appearance/structured-data/sd-policies',
};

const a = parseArgs(process.argv.slice(2), { 'no-js': false, strict: false, dump: false, 'allow-external': false });
const target = a._[0];
if (!target) { console.error('usage: node jsonld-check.mjs <url-or-file> [--json out.json] [--no-js] [--strict] [--dump]'); process.exit(1); }

const s = await openPage(target, { js: !a['no-js'], allowExternal: !!a['allow-external'] });
const raws = await s.page.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json" i]')].map(e => e.textContent));
await s.close();

const issues = [];
const add = (level, where, msg, doc) => issues.push({ level, where, msg, doc });

// ---------- helpers ----------
const typeName = t => String(t).replace(/^https?:\/\/schema\.org\//, '').replace(/^schema:/, '');
const typesOf = o => (o && typeof o === 'object' ? [].concat(o['@type'] || []).map(typeName) : []);
const isEmpty = v => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
const arr = v => (isEmpty(v) ? [] : [].concat(v));
const isUrl = v => typeof v === 'string' && /^https?:\/\/\S+$/i.test(v);
const isNum = v => (typeof v === 'number' && isFinite(v)) || (typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v.trim()));
const ISO_DATE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/;
const urlOf = v => (typeof v === 'string' ? v : v && typeof v === 'object' ? v['@id'] || v.url : undefined);

// @id map for reference resolution
const idMap = new Map();
function indexIds(v) {
  if (Array.isArray(v)) return v.forEach(indexIds);
  if (!v || typeof v !== 'object') return;
  if (v['@id'] && Object.keys(v).some(k => k !== '@id')) idMap.set(v['@id'], { ...(idMap.get(v['@id']) || {}), ...v });
  for (const k in v) if (k !== '@context') indexIds(v[k]);
}
const deref = v => (v && typeof v === 'object' && !Array.isArray(v) && v['@id'] && Object.keys(v).length === 1 && idMap.has(v['@id']) ? idMap.get(v['@id']) : v);
const get = (o, k) => { const v = o[k]; return Array.isArray(v) ? v.map(deref) : deref(v); };

// ---------- type rules ----------
const ORG_TYPES = new Set(['Organization', 'Corporation', 'OnlineStore', 'OnlineBusiness', 'NGO', 'EducationalOrganization']);
const LOCAL_TYPES = new Set(['LocalBusiness', 'Store', 'HomeAndConstructionBusiness', 'GeneralContractor', 'HomeGoodsStore', 'HardwareStore', 'FurnitureStore', 'ProfessionalService']);
const ARTICLE_TYPES = new Set(['Article', 'NewsArticle', 'BlogPosting']);
const AVAILABILITY = ['BackOrder', 'Discontinued', 'InStock', 'InStoreOnly', 'LimitedAvailability', 'MadeToOrder', 'OnlineOnly', 'OutOfStock', 'PreOrder', 'PreSale', 'Reserved', 'SoldOut'];
const CONDITION = ['NewCondition', 'RefurbishedCondition', 'UsedCondition', 'DamagedCondition'];
const enumOk = (v, list) => typeof v === 'string' && list.includes(v.replace(/^https?:\/\/schema\.org\//, ''));
const seen = {};

function recommend(o, where, props, doc) {
  const miss = props.filter(p => (Array.isArray(p) ? p.every(q => isEmpty(o[q])) : isEmpty(o[p])));
  if (miss.length) add('warning', where, `missing recommended: ${miss.map(p => (Array.isArray(p) ? p.join('|') : p)).join(', ')}`, doc);
}
function require_(o, where, props, doc, why = '') {
  for (const p of props) {
    const alts = [].concat(p);
    if (alts.every(q => isEmpty(o[q]))) add('error', where, `missing required: ${alts.join(' or ')}${why}`, doc);
  }
}

// Organization — Google: no required properties; recommended list from the Organization doc.
function checkOrganization(o, w, types) {
  recommend(o, w, ['name', 'url', 'logo', 'sameAs', 'description', 'address', 'contactPoint', ['telephone', 'email']], DOCS.organization);
  if (!isEmpty(o.url) && !isUrl(o.url)) add('warning', w, `url should be an absolute URL: ${o.url}`, DOCS.organization);
  const logo = get(o, 'logo'); if (logo && !isUrl(urlOf(logo) || (logo.contentUrl))) add('warning', w, 'logo should be an absolute image URL (or ImageObject with url); min 112x112px', DOCS.organization);
  for (const sa of arr(o.sameAs)) if (!isUrl(sa)) add('warning', w, `sameAs entry is not an absolute URL: ${sa}`, DOCS.organization);
  // LocalBusiness doc: name + address required
  if (types.some(t => LOCAL_TYPES.has(t))) require_(o, w, ['name', 'address'], DOCS.localbusiness, ' (LocalBusiness)');
}

// WebSite — site names doc: name + url required on the home page; alternateName recommended.
function checkWebSite(o, w) {
  require_(o, w, ['name', 'url'], DOCS.website);
  recommend(o, w, ['alternateName'], DOCS.website);
  if (isUrl(o.url) && new URL(o.url).pathname !== '/') add('warning', w, `WebSite.url should be the site home page, got ${o.url}`, DOCS.website);
  if (!isEmpty(o.potentialAction) && arr(o.potentialAction).some(p => typesOf(p).includes('SearchAction')))
    add('info', w, 'SearchAction (sitelinks search box) no longer produces a rich result (retired Nov 2024); harmless', DOCS.sitelinks);
}

// Product — product-snippet doc: name + one of review|aggregateRating|offers. Merchant listing doc
// (ecommerce pages): name, image, offers(price, priceCurrency) required.
function checkProduct(o, w) {
  require_(o, w, ['name'], DOCS.productSnippet);
  require_(o, w, [['offers', 'review', 'aggregateRating']], DOCS.productSnippet);
  require_(o, w, ['image', 'offers'], DOCS.merchant, ' (merchant listing)');
  recommend(o, w, ['description', 'brand', ['sku', 'gtin', 'gtin8', 'gtin12', 'gtin13', 'gtin14', 'mpn'], 'aggregateRating', 'review'], DOCS.merchant);
  for (const img of arr(get(o, 'image'))) if (!isUrl(urlOf(img) || img?.contentUrl)) add('warning', w, `image should be an absolute URL: ${JSON.stringify(img).slice(0, 80)}`, DOCS.merchant);
  const brand = get(o, 'brand'); if (typeof brand === 'string') add('info', w, 'brand as a string is accepted; Google examples use {"@type":"Brand","name":...}', DOCS.merchant);
  arr(get(o, 'offers')).forEach((of, i) => checkOffer(deref(of), `${w}.offers[${i}]`));
  const ar = get(o, 'aggregateRating'); if (ar) checkAggregateRating(ar, `${w}.aggregateRating`, true);
  arr(get(o, 'review')).forEach((r, i) => checkReview(deref(r), `${w}.review[${i}]`, true));
}
// ProductGroup — product-variants doc: name, productGroupID, variesBy, hasVariant.
function checkProductGroup(o, w) {
  require_(o, w, ['name'], DOCS.productVariants);
  recommend(o, w, ['productGroupID', 'variesBy', 'hasVariant'], DOCS.productVariants);
  arr(get(o, 'hasVariant')).forEach((v, i) => { v = deref(v); if (v && typeof v === 'object' && Object.keys(v).length > 1) checkProduct(v, `${w}.hasVariant[${i}]`); });
}

// Offer / AggregateOffer — merchant listing doc.
function checkOffer(o, w) {
  if (!o || typeof o !== 'object') return add('error', w, 'offers must be an Offer object', DOCS.merchant);
  const t = typesOf(o);
  if (t.includes('AggregateOffer')) {
    require_(o, w, ['lowPrice', 'priceCurrency'], DOCS.productSnippet, ' (AggregateOffer)');
    recommend(o, w, ['highPrice', 'offerCount'], DOCS.productSnippet);
    for (const k of ['lowPrice', 'highPrice']) if (!isEmpty(o[k]) && !isNum(o[k])) add('error', w, `${k} must be a plain number ("1299.00"), got ${JSON.stringify(o[k])}`, DOCS.merchant);
  } else {
    if (t.length && !t.includes('Offer')) add('warning', w, `offers @type is ${t.join(',')}, expected Offer/AggregateOffer`, DOCS.merchant);
    const ps = get(o, 'priceSpecification');
    const price = !isEmpty(o.price) ? o.price : ps && !Array.isArray(ps) ? ps.price : undefined;
    const cur = !isEmpty(o.priceCurrency) ? o.priceCurrency : ps && !Array.isArray(ps) ? ps.priceCurrency : undefined;
    if (isEmpty(price)) add('error', w, 'missing required: price (or priceSpecification.price)', DOCS.merchant);
    else if (!isNum(price)) add('error', w, `price must be a plain number with "." decimals, no currency symbols/thousand separators; got ${JSON.stringify(price)}`, DOCS.merchant);
    else if (+price <= 0) add('warning', w, `price is ${price}; merchant listings need a price greater than zero`, DOCS.merchant);
    if (isEmpty(cur)) add('error', w, 'missing required: priceCurrency', DOCS.merchant);
    else if (!/^[A-Z]{3}$/.test(cur)) add('error', w, `priceCurrency must be an ISO 4217 code like "USD", got ${JSON.stringify(cur)}`, DOCS.merchant);
    recommend(o, w, ['availability', 'url', 'itemCondition', 'shippingDetails', 'hasMerchantReturnPolicy'], DOCS.merchant);
  }
  if (!isEmpty(o.availability) && !enumOk(o.availability, AVAILABILITY)) add('error', w, `availability must be a schema.org ItemAvailability value (e.g. https://schema.org/InStock), got ${JSON.stringify(o.availability)}`, DOCS.merchant);
  else if (!isEmpty(o.availability) && !/^https?:\/\/schema\.org\//.test(o.availability)) add('info', w, `availability "${o.availability}": prefer the full URL https://schema.org/${o.availability}`, DOCS.merchant);
  if (!isEmpty(o.itemCondition) && !enumOk(o.itemCondition, CONDITION)) add('warning', w, `itemCondition not a schema.org OfferItemCondition: ${o.itemCondition}`, DOCS.merchant);
  if (!isEmpty(o.priceValidUntil)) {
    if (!ISO_DATE.test(o.priceValidUntil)) add('warning', w, `priceValidUntil should be ISO 8601 (YYYY-MM-DD): ${o.priceValidUntil}`, DOCS.merchant);
    else if (new Date(o.priceValidUntil) < new Date()) add('warning', w, `priceValidUntil is in the past (${o.priceValidUntil})`, DOCS.merchant);
  }
  if (!isEmpty(o.url) && !isUrl(o.url)) add('warning', w, `Offer.url should be absolute: ${o.url}`, DOCS.merchant);
}

// AggregateRating — review snippet doc: ratingValue + (ratingCount|reviewCount) required;
// itemReviewed required unless nested in the reviewed item; bestRating/worstRating default 5/1.
function checkAggregateRating(o, w, nested) {
  require_(o, w, ['ratingValue', ['ratingCount', 'reviewCount']], DOCS.review);
  if (!nested) require_(o, w, ['itemReviewed'], DOCS.review, ' (not nested in the reviewed item)');
  const best = isEmpty(o.bestRating) ? 5 : +o.bestRating, worst = isEmpty(o.worstRating) ? 1 : +o.worstRating;
  if (!isEmpty(o.ratingValue)) {
    if (!isNum(o.ratingValue)) add('error', w, `ratingValue must be numeric, got ${JSON.stringify(o.ratingValue)}`, DOCS.review);
    else if (+o.ratingValue < worst || +o.ratingValue > best) add('error', w, `ratingValue ${o.ratingValue} outside ${worst}..${best} (set bestRating/worstRating)`, DOCS.review);
  }
  for (const k of ['ratingCount', 'reviewCount']) if (!isEmpty(o[k]) && (!isNum(o[k]) || +o[k] <= 0)) add('error', w, `${k} must be a positive number, got ${JSON.stringify(o[k])}`, DOCS.review);
  if (isEmpty(o.bestRating) && +o.ratingValue > 5) add('warning', w, 'ratingValue > 5 without bestRating', DOCS.review);
}
// Review — review snippet doc: author, reviewRating(.ratingValue) required; itemReviewed unless nested.
function checkReview(o, w, nested) {
  require_(o, w, ['author', 'reviewRating'], DOCS.review);
  if (!nested) require_(o, w, ['itemReviewed'], DOCS.review, ' (not nested in the reviewed item)');
  const rr = get(o, 'reviewRating'); if (rr && isEmpty(rr.ratingValue)) add('error', `${w}.reviewRating`, 'missing required: ratingValue', DOCS.review);
  const au = get(o, 'author'); if (typeof au === 'string') add('warning', w, 'author should be a Person/Organization object with name', DOCS.review);
  else if (au && typeof au.name === 'string' && au.name.length > 100) add('error', w, 'author.name must be < 100 characters', DOCS.review);
  recommend(o, w, ['datePublished'], DOCS.review);
}

// BreadcrumbList — breadcrumb doc: itemListElement (>=2 ListItem recommended); ListItem: position,
// name required; item required except for the last crumb.
function checkBreadcrumb(o, w) {
  require_(o, w, ['itemListElement'], DOCS.breadcrumb);
  const items = arr(get(o, 'itemListElement')).map(deref);
  if (items.length && items.length < 2) add('warning', w, 'Google recommends at least two ListItems', DOCS.breadcrumb);
  const pos = [];
  items.forEach((li, i) => {
    const iw = `${w}.itemListElement[${i}]`;
    if (!typesOf(li).includes('ListItem')) add('error', iw, '@type must be ListItem', DOCS.breadcrumb);
    if (isEmpty(li.position)) add('error', iw, 'missing required: position', DOCS.breadcrumb);
    else if (!Number.isInteger(+li.position)) add('error', iw, `position must be an integer, got ${li.position}`, DOCS.breadcrumb);
    else pos.push(+li.position);
    const item = deref(li.item);
    const name = li.name ?? (item && typeof item === 'object' ? item.name : undefined);
    if (isEmpty(name)) add('error', iw, 'missing required: name', DOCS.breadcrumb);
    const last = i === items.length - 1;
    if (isEmpty(li.item) && !last) add('error', iw, 'missing required: item (URL) - only the last crumb may omit it', DOCS.breadcrumb);
    else if (!isEmpty(li.item) && !isUrl(urlOf(item))) add('error', iw, `item must be an absolute URL (or Thing with @id), got ${JSON.stringify(li.item).slice(0, 80)}`, DOCS.breadcrumb);
  });
  const sorted = [...pos].sort((x, y) => x - y);
  if (pos.length && sorted.some((p, i) => p !== i + 1)) add('warning', w, `positions should run 1..${pos.length}, got [${pos.join(',')}]`, DOCS.breadcrumb);
}

// FAQPage — FAQ doc: mainEntity (Question[]) required; Question: name + acceptedAnswer; Answer: text.
function checkFAQ(o, w) {
  add('info', w, 'FAQ rich results are only shown for well-known authoritative government/health sites (since Aug 2023); markup is still valid', DOCS.faqChange);
  require_(o, w, ['mainEntity'], DOCS.faq);
  arr(get(o, 'mainEntity')).map(deref).forEach((q, i) => {
    const qw = `${w}.mainEntity[${i}]`;
    if (!typesOf(q).includes('Question')) add('error', qw, '@type must be Question', DOCS.faq);
    require_(q, qw, ['name', 'acceptedAnswer'], DOCS.faq);
    const ans = arr(get(q, 'acceptedAnswer')).map(deref);
    ans.forEach((an, j) => { if (!typesOf(an).includes('Answer')) add('error', `${qw}.acceptedAnswer`, '@type must be Answer', DOCS.faq); require_(an, `${qw}.acceptedAnswer`, ['text'], DOCS.faq); });
  });
}

// Article / NewsArticle / BlogPosting — article doc: no required properties; recommended author
// (Person/Organization with name, url), dateModified, datePublished, headline, image.
function checkArticle(o, w) {
  recommend(o, w, ['headline', 'image', 'datePublished', 'dateModified', 'author'], DOCS.article);
  for (const au of arr(get(o, 'author')).map(deref)) {
    if (typeof au === 'string') add('warning', w, `author should be a Person/Organization object, not a string ("${au}")`, DOCS.article);
    else if (au && typeof au === 'object') {
      if (isEmpty(au.name)) add('warning', w, 'author.name missing', DOCS.article);
      if (isEmpty(au.url) && isEmpty(au.sameAs)) add('info', w, 'author.url (profile page) recommended', DOCS.article);
      if (!typesOf(au).some(t => ['Person', 'Organization'].includes(t) || ORG_TYPES.has(t))) add('warning', w, 'author @type should be Person or Organization', DOCS.article);
    }
  }
  for (const k of ['datePublished', 'dateModified']) if (!isEmpty(o[k])) {
    if (!ISO_DATE.test(o[k])) add('error', w, `${k} must be ISO 8601, got ${o[k]}`, DOCS.article);
    else if (!/T.*(Z|[+-]\d{2}:?\d{2})$/.test(o[k])) add('info', w, `${k} "${o[k]}" has no time/timezone; Google recommends including a timezone`, DOCS.article);
  }
  for (const img of arr(get(o, 'image'))) if (!isUrl(urlOf(img) || img?.contentUrl)) add('warning', w, 'image should be an absolute URL', DOCS.article);
}

// ---------- walk ----------
const VALIDATED = [];
function visit(o, where, parentKey) {
  if (Array.isArray(o)) return o.forEach((x, i) => visit(x, `${where}[${i}]`, parentKey));
  if (!o || typeof o !== 'object') return;
  const t = typesOf(o);
  const label = `${where}${t.length ? '<' + t.join(',') + '>' : ''}`;
  let handled = false;
  if (t.some(x => ORG_TYPES.has(x) || LOCAL_TYPES.has(x)) && parentKey !== 'author' && parentKey !== 'publisher') { checkOrganization(o, label, t); handled = true; }
  if (t.includes('WebSite')) { checkWebSite(o, label); handled = true; }
  if (t.includes('ProductGroup')) { checkProductGroup(o, label); handled = true; }
  if (t.includes('Product') && parentKey !== 'hasVariant') { checkProduct(o, label); handled = true; }
  if (t.includes('BreadcrumbList')) { checkBreadcrumb(o, label); handled = true; }
  if (t.includes('FAQPage')) { checkFAQ(o, label); handled = true; }
  if (t.some(x => ARTICLE_TYPES.has(x))) { checkArticle(o, label); handled = true; }
  if (t.includes('AggregateRating') && parentKey === null) { checkAggregateRating(o, label, false); handled = true; }
  if (t.includes('Review') && parentKey === null) { checkReview(o, label, false); handled = true; }
  for (const x of t) { seen[x] = (seen[x] || 0) + 1; }
  if (handled) VALIDATED.push(label);
  // descend into children to find further top-level-ish entities (Product nested inside WebPage etc.)
  if (!handled) for (const k in o) if (!k.startsWith('@') || k === '@graph') visit(o[k], `${where}.${k}`, k === '@graph' ? null : k);
}

const blocks = [];
raws.forEach((raw, i) => {
  const where = `block#${i + 1}`;
  try { const j = JSON.parse(raw); blocks.push({ i, json: j }); indexIds(j); }
  catch (e) { add('error', where, `JSON parse error: ${e.message}`, DOCS.general); blocks.push({ i, error: e.message, raw: raw.trim().slice(0, 200) }); }
});
for (const b of blocks) if (b.json) {
  const where = `block#${b.i + 1}`;
  const tops = Array.isArray(b.json) ? b.json : [b.json];
  tops.forEach(t => { const ctx = t && t['@context']; if (!ctx || !/schema\.org/.test(JSON.stringify(ctx))) add('error', where, '@context missing or not schema.org', DOCS.general); });
  visit(b.json, where, null);
}
if ((seen.FAQPage || 0) > 1) add('warning', 'page', `${seen.FAQPage} FAQPage items; use one per page`, DOCS.faq);
for (const t of ['Organization', 'WebSite', 'BreadcrumbList', 'Product']) if ((seen[t] || 0) > 1) add('info', 'page', `${seen[t]} ${t} items on the page (check for duplicates from theme + app)`);
if (!raws.length) add('info', 'page', 'No application/ld+json blocks found');

const count = l => issues.filter(i => i.level === l).length;
const summary = { target, blocks: raws.length, parseErrors: blocks.filter(b => b.error).length, typesSeen: seen, validated: VALIDATED.length,
  errors: count('error'), warnings: count('warning'), info: count('info') };
console.log(`JSON-LD check: ${target}  (${raws.length} block(s); types: ${Object.entries(seen).map(([k, v]) => k + (v > 1 ? 'x' + v : '')).join(', ') || 'none'})`);
for (const i of issues) console.log(`  ${i.level.toUpperCase().padEnd(7)} ${i.where}: ${i.msg}`);
console.log(`  => ${summary.errors} error(s), ${summary.warnings} warning(s), ${summary.info} info`);
if (a.dump) blocks.forEach(b => console.log(`--- block#${b.i + 1}\n` + (b.json ? JSON.stringify(b.json, null, 2) : b.raw)));
if (a.json) writeJson(a.json, { summary, issues, blocks });
process.exit(summary.errors || (a.strict && summary.warnings) ? 1 : 0);
