#!/usr/bin/env node
/* Regenerates the JSON fixtures in this folder from the wireframe data (read only):
 *   ../../live/products1.json, ../../live/collections.json, ../../seed/*.json,
 *   ../../copy/header-group.json, ../../copy/footer-group.json, ../../analysis/23-live-urls.md
 *   node preview/fixtures/build.mjs
 * Then runs build-live.mjs (live data model: fixtures/live/* snapshot from fetch-live.mjs + ../../import + ../../seed).
 * Shapes follow Shopify Liquid objects (prices in cents, images {src,width,height,alt}).
 * lib/data.mjs hydrates them (derived fields, image drops, options_with_values ...).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WF = path.resolve(HERE, '../..');
const rd = (p) => JSON.parse(fs.readFileSync(path.join(WF, p), 'utf8'));
const out = (name, obj) => { fs.writeFileSync(path.join(HERE, name), JSON.stringify(obj, null, 2) + '\n'); console.log('wrote', name); };
const cents = (s) => (s == null || s === '' ? null : Math.round(parseFloat(s) * 100));
const handleize = (s) => String(s).toLowerCase().replace(/['’"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// ---------- live URL table: board -> URL, URL -> {title, template suffix}
const md = fs.readFileSync(path.join(WF, 'analysis/23-live-urls.md'), 'utf8');
const routes = {}; const boardUrl = {};
for (const line of md.split('\n')) {
  const m = line.match(/^\| `(\/[^`]*)` \| (\d+) \| (.*)$/);
  if (!m || m[1].includes(',')) continue;
  const cells = m[3].split(/(?<!\\)\|/).map(s => s.trim());
  const [title, board, tpl] = cells;
  const url = m[1];
  let suffix = null; let type = null;
  const tpls = (tpl || '').match(/[a-z_]+(?:\.[a-z0-9_-]+)?\.json/g);
  if (tpls) { const t = tpls[tpls.length - 1].replace(/\.json$/, ''); const [ty, ...rest] = t.split('.'); type = ty; suffix = rest.join('.') || null; }
  routes[url] = { title: (title || '').replace(/\\\|/g, '|').replace(/\s+–\s+A-DIY$/, ''), board: board || null, template: type ? (suffix ? `${type}.${suffix}` : type) : null };
  for (const b of (board || '').split(/\s*\/\s*/)) { const bb = b.replace(/\s*\(.*\)$/, '').trim(); if (bb && bb !== 'none' && !boardUrl[bb]) boardUrl[bb] = url; }
}
// boards that are not in the table
Object.assign(boardUrl, { Main: '/', Cart: '/cart', Search: '/search', NotFound: '/404', DeckKits: boardUrl.DeckKits || '/collections/deck-kits' });
const mapHref = (h) => {
  if (!h) return '#';
  const m = String(h).match(/^([A-Za-z0-9_]+)\.dc\.html(#.*)?$/);
  if (!m) return h;
  const b = m[1].replace(/_\d+$/, '');
  return (boardUrl[b] || `/pages/${handleize(b)}`) + (m[2] || '');
};

// ---------- products
const live = rd('live/products1.json').products;
const products = live.map(p => {
  const images = p.images.map(i => ({ id: i.id, src: i.src, width: i.width, height: i.height, alt: i.alt || p.title, position: i.position, variant_ids: i.variant_ids || [] }));
  const variants = p.variants.map(v => ({
    id: v.id, title: v.title, option1: v.option1, option2: v.option2, option3: v.option3, sku: v.sku,
    available: v.available !== false, price: cents(v.price), compare_at_price: cents(v.compare_at_price),
    requires_shipping: v.requires_shipping, taxable: v.taxable, weight: v.grams || 0, barcode: v.barcode || null,
    featured_image: v.featured_image ? { id: v.featured_image.id, src: v.featured_image.src, width: v.featured_image.width, height: v.featured_image.height, alt: v.featured_image.alt || p.title } : null,
    inventory_management: 'shopify', inventory_policy: 'deny', inventory_quantity: 50,
  }));
  return {
    id: p.id, title: p.title, handle: p.handle, vendor: p.vendor, type: p.product_type,
    tags: typeof p.tags === 'string' ? p.tags.split(/,\s*/).filter(Boolean) : (p.tags || []),
    description: p.body_html || '', published_at: p.published_at, created_at: p.created_at, updated_at: p.updated_at,
    options: p.options.map(o => ({ name: o.name, position: o.position, values: o.values })),
    images, variants, template_suffix: null, metafields: {},
  };
});
out('products.json', { _about: 'From live/products1.json; prices in cents', products });

// ---------- collections (sizes from live/collections.json)
const liveCols = rd('live/collections.json').collections;
const prodFor = (h) => {
  const wood = products.find(p => /wood/.test(p.handle)); const comp = products.find(p => /composite/.test(p.handle));
  if (/composite/.test(h)) return [comp.handle];
  if (/pressure-treated|wood/.test(h)) return [wood.handle];
  return [wood.handle, comp.handle];
};
const collections = liveCols.map(c => ({
  id: c.id, title: c.title, handle: c.handle, description: c.description || '', published_at: c.published_at, updated_at: c.updated_at,
  image: c.image ? { src: c.image.src, width: c.image.width, height: c.image.height, alt: c.image.alt || c.title } : null,
  product_handles: c.handle === 'deck-kit' ? [] : prodFor(c.handle),
  template_suffix: routes[`/collections/${c.handle}`]?.template?.split('.').slice(1).join('.') || null,
  metafields: {},
}));
collections.push({ id: 1, title: 'Products', handle: 'all', description: '', product_handles: products.map(p => p.handle), template_suffix: null, metafields: {} });
out('collections.json', { _about: 'From live/collections.json; product_handles assigned by material keyword in the handle', collections });

// ---------- blog + articles
const arts = rd('seed/articles.json').articles;
const artUrl = {}; for (const [u, r] of Object.entries(routes)) if (u.startsWith('/blogs/news/')) artUrl[(r.board || '').trim()] = u.split('/').pop();
const articles = arts.map((a, i) => {
  const board = a.canonical_board.replace(/\.dc\.html$/, '');
  const d = new Date(a.date_text + ' 12:00 UTC');
  const img = a.hero_image || a.blog_listing?.image;
  return {
    id: 9000 + i, title: (a.title || '').trim(), handle: artUrl[board] || handleize(a.title),
    author: 'A-DIY', published_at: isNaN(d) ? '2026-01-01T12:00:00Z' : d.toISOString(), created_at: isNaN(d) ? '2026-01-01T12:00:00Z' : d.toISOString(),
    excerpt: (a.excerpt || '').trim(), content: (a.body_html || '').replace(/href="([A-Za-z0-9_]+\.dc\.html(?:#[^"]*)?)"/g, (_, h) => `href="${mapHref(h)}"`),
    image: img ? { src: img.src, width: 1600, height: 900, alt: img.alt || a.title } : null,
    tags: [], blog_position: [a.blog_listing?.blog_page || 9, a.blog_listing?.position_on_page || 99], board,
  };
}).sort((x, y) => x.blog_position[0] - y.blog_position[0] || x.blog_position[1] - y.blog_position[1]);
out('blogs.json', { _about: 'From seed/articles.json; ordered like the Blog listing boards', blogs: [{ id: 1, title: 'News', handle: 'news', articles }] });

// ---------- pages (every /pages/ URL in the live table, with template suffix)
const pages = Object.entries(routes).filter(([u]) => u.startsWith('/pages/')).map(([u, r], i) => ({
  id: 7000 + i, handle: u.slice(7), title: r.title || u.slice(7), board: r.board,
  template_suffix: r.template && r.template.startsWith('page.') ? r.template.slice(5) : null,
  content: `<p>${(r.title || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>`, metafields: {},
}));
out('pages.json', { _about: 'From analysis/23-live-urls.md (/pages/* rows); template_suffix from the "Template in new theme" column', pages });

// ---------- linklists from the wireframe header / footer copy
const hg = rd('copy/header-group.json'); const fg = rd('copy/footer-group.json');
const pairs = (s) => { const r = []; for (let i = 1; i < 20; i++) { const k = i === 1 ? '' : `_${i}`; if (s[`button_label${k}`] != null) r.push({ title: s[`button_label${k}`], url: mapHref(s[`button_link${k}`]) }); } return r; };
const header = hg.sections.find(s => s.canonical === 'header');
const navTop = pairs(header.settings).filter(l => !/cart/i.test(l.title));
const shopChildren = (header.blocks || []).filter(b => b.type === 'item').map(b => ({ title: b.settings.title, url: mapHref(b.settings.button_link), links: [] }));
const mainMenu = navTop.map(l => ({ ...l, links: /^shop$/i.test(l.title) ? shopChildren : [] }));
const footer = fg.sections.find(s => s.canonical === 'footer');
const cols = (footer.blocks || []).filter(b => b.settings.title && pairs(b.settings).length);
const footerMenu = cols.map(c => ({ title: c.settings.title, url: '#', links: pairs(c.settings).map(l => ({ ...l, links: [] })) }));
const legal = pairs(footer.settings).map(l => ({ ...l, links: [] }));
const linklists = [
  { handle: 'main-menu', title: 'Main menu', links: mainMenu },
  { handle: 'footer', title: 'Footer menu', links: footerMenu },
  ...cols.map(c => ({ handle: handleize(c.settings.title), title: c.settings.title, links: pairs(c.settings).map(l => ({ ...l, links: [] })) })),
  { handle: 'legal', title: 'Legal', links: legal },
  { handle: 'customer-account-main-menu', title: 'Customer account main menu', links: [{ title: 'Shop', url: '/', links: [] }, { title: 'Orders', url: '/account', links: [] }] },
];
out('linklists.json', { _about: 'From copy/header-group.json (main-menu) and copy/footer-group.json (footer + one menu per column, legal); wireframe board links mapped to live URLs', linklists });

// ---------- carts
const wood = products.find(p => /wood/.test(p.handle)); const comp = products.find(p => /composite/.test(p.handle));
const line = (p, v, q) => ({ product_handle: p.handle, variant_id: v.id, quantity: q, properties: {} });
out('carts.json', {
  _about: 'Cart variants: --fixture cart=empty|one|two (lines reference products.json by handle/variant id)',
  default: 'empty',
  carts: { empty: { note: '', items: [] }, one: { note: '', items: [line(wood, wood.variants[0], 1)] }, two: { note: '', items: [line(wood, wood.variants[0], 1), line(comp, comp.variants[0], 1)] } },
});

// ---------- metaobjects: built by build-live.mjs in the LIVE data model (import/ + seed/ + fixtures/live), see below

// ---------- shop + routes table
out('shop.json', {
  shop: {
    id: 45696385046, name: 'A-DIY', email: 'support@a-diy.com', phone: '+17863582872', domain: 'a-diy.com', permanent_domain: 'a-diy.myshopify.com',
    url: 'https://a-diy.com', secure_url: 'https://a-diy.com', currency: 'USD', money_format: '${{amount}}', money_with_currency_format: '${{amount}} USD',
    description: 'Pro grade DIY deck kits.', customer_accounts_enabled: true, customer_accounts_optional: true, accepts_gift_cards: true,
    enabled_payment_types: ['american_express', 'apple_pay', 'diners_club', 'discover', 'google_pay', 'master', 'paypal', 'shopify_pay', 'venmo', 'visa'],
    address: { address1: '', city: 'Miami', province: 'Florida', province_code: 'FL', country: 'United States', country_code: 'US', zip: '' },
    brand: { short_description: 'Pro grade DIY deck kits.', slogan: 'Built Smart. Priced Right.', logo: null, colors: {} },
    policies: [], metafields: {},
  },
  routes: { root_url: '/', account_url: '/account', account_login_url: '/account/login', account_logout_url: '/account/logout', account_register_url: '/account/register',
    account_addresses_url: '/account/addresses', collections_url: '/collections', all_products_collection_url: '/collections/all', search_url: '/search',
    predictive_search_url: '/search/suggest', cart_url: '/cart', cart_add_url: '/cart/add', cart_change_url: '/cart/change', cart_clear_url: '/cart/clear',
    cart_update_url: '/cart/update', product_recommendations_url: '/recommendations/products', storefront_login_url: '/password' },
});
out('routes.json', { _about: 'Live URL table (analysis/23-live-urls.md): url -> {title, board, template}. serve.mjs uses template to pick the suffix.', routes, boards: boardUrl });

// ---------- live layer: live products/menus/page bodies/metaobjects/metafields (fixtures/live/*.json + ../import)
await import('./build-live.mjs');
