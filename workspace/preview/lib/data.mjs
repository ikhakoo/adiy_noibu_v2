// Fixtures (preview/fixtures/*.json) -> Shopify-like Liquid objects for one request.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Drop } from 'liquidjs';
import { ImageDrop, MetafieldDrop, MetafieldsDrop, RatingDrop, RichTextDrop, VideoDrop, fillImages } from './drops.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const FIXTURES = path.resolve(HERE, '../fixtures');
const load = (dir, n) => { const f = path.join(dir, n); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}; };

// map-like drop: obj['handle'] lookups, iterable as a list, size
class HandleMap extends Drop {
  constructor(list, fallback) { super(); this._list = list; this._fallback = fallback; for (const x of list) if (x.handle != null) this[x.handle] = x; }
  liquidMethodMissing(k) { return this._fallback ? this._fallback(k) : null; }
  get size() { return this._list.length; }
  get first() { return this._list[0]; }
  get last() { return this._list[this._list.length - 1]; }
  [Symbol.iterator]() { return this._list[Symbol.iterator](); }
  toJSON() { return this._list; }
}

class OptionValue extends Drop {
  constructor(o) { super(); Object.assign(this, o); }
  valueOf() { return this.name; }
  toJSON() { return this.name; }
}

export function loadFixtures(dir = FIXTURES) {
  return {
    shop: load(dir, 'shop.json'), products: load(dir, 'products.json').products || [], collections: load(dir, 'collections.json').collections || [],
    blogs: load(dir, 'blogs.json').blogs || [], pages: load(dir, 'pages.json').pages || [], linklists: load(dir, 'linklists.json').linklists || [],
    carts: load(dir, 'carts.json'), metaobjects: load(dir, 'metaobjects.json').metaobjects || {}, metaobjectDefs: load(dir, 'metaobjects.json').definitions || {}, routes: load(dir, 'routes.json'),
    customer: load(dir, 'customer.json').customer ?? null,
  };
}

const img = (o, extra) => (o ? new ImageDrop({ ...o, ...extra }) : null);

export function buildProduct(p, selectedVariantId, R) {
  const images = (p.images || []).map((i, n) => new ImageDrop({ ...i, position: n + 1, product_id: p.id }));
  const byId = new Map(images.map(i => [String(i.id), i]));
  const url = `/products/${p.handle}`;
  const prod = {
    id: p.id, title: p.title, handle: p.handle, vendor: p.vendor || '', type: p.type || '', tags: p.tags || [],
    description: p.description || '', content: p.description || '', url, template_suffix: p.template_suffix || null,
    published_at: p.published_at, created_at: p.created_at, updated_at: p.updated_at,
    images, media: images, featured_image: images[0] || null, featured_media: images[0] || null, image: images[0] || null,
    'gift_card?': false, requires_selling_plan: false, selling_plan_groups: [], selected_selling_plan: null, selected_or_first_available_selling_plan_allocation: null,
    'quantity_price_breaks_configured?': false, category: null, collections: [], metafields: new MetafieldsDrop(p.metafields, R?.resolve), options: (p.options || []).map(o => o.name),
  };
  const variants = (p.variants || []).map(v => {
    const fi = v.featured_image ? (byId.get(String(v.featured_image.id)) || img(v.featured_image)) : null;
    if (fi && fi.media_type) fi.variants = [...(fi.variants || []), v.id];
    return {
      ...v, product: prod, url: `${url}?variant=${v.id}`, options: [v.option1, v.option2, v.option3].filter(x => x != null),
      featured_image: fi, featured_media: fi, image: fi, weight_unit: 'lb', weight_in_unit: +(((v.weight || 0) / 453.592).toFixed(2)),
      quantity_rule: { min: 1, max: null, increment: 1 }, quantity_price_breaks: [], requires_selling_plan: false, selling_plan_allocations: [],
      store_availabilities: [], unit_price_measurement: null, unit_price: null, incoming: false, next_incoming_date: null, matched: true,
      metafields: new MetafieldsDrop(v.metafields, R?.resolve), selected_selling_plan_allocation: null, 'title': v.title,
    };
  });
  prod.variants = variants;
  prod.variants_count = variants.length;
  const selected = selectedVariantId ? variants.find(v => String(v.id) === String(selectedVariantId)) : null;
  prod.selected_variant = selected || null;
  prod.first_available_variant = variants.find(v => v.available) || variants[0] || null;
  prod.selected_or_first_available_variant = selected || prod.first_available_variant;
  prod.available = variants.some(v => v.available);
  const prices = variants.map(v => v.price); const cmp = variants.map(v => v.compare_at_price).filter(x => x != null);
  Object.assign(prod, {
    price: prod.selected_or_first_available_variant?.price ?? 0, price_min: Math.min(...prices), price_max: Math.max(...prices), price_varies: new Set(prices).size > 1,
    compare_at_price: prod.selected_or_first_available_variant?.compare_at_price ?? null, compare_at_price_min: cmp.length ? Math.min(...cmp) : 0, compare_at_price_max: cmp.length ? Math.max(...cmp) : 0, compare_at_price_varies: new Set(cmp).size > 1,
    has_only_default_variant: variants.length === 1 && variants[0].title === 'Default Title',
  });
  const sel = prod.selected_or_first_available_variant;
  prod.options_with_values = (p.options || []).map((o, idx) => {
    const key = `option${idx + 1}`;
    const values = o.values.map((name, j) => {
      const match = variants.find(v => v[key] === name && [1, 2, 3].every(k => k === idx + 1 || !sel || v[`option${k}`] == null || v[`option${k}`] === sel[`option${k}`])) || variants.find(v => v[key] === name);
      return new OptionValue({ id: p.id * 10 + idx * 1000 + j, name, available: variants.some(v => v[key] === name && v.available), selected: sel ? sel[key] === name : j === 0, swatch: null, variant: match || null, product_url: null, position: j + 1 });
    });
    return { name: o.name, position: idx + 1, values, selected_value: sel ? sel[key] : o.values[0] };
  });
  prod.options_by_name = Object.fromEntries(prod.options_with_values.map(o => [o.name, o]).concat(prod.options_with_values.map(o => [o.name.toLowerCase(), o])));
  return prod;
}

// ---------------------------------------------------------------- typed values (metafields + metaobject fields)
// Fixture values are stored like the Admin API: references as "gid://REF/<type>/<handle>" (Page/Product/Collection/
// ProductVariant/Article/Blog or a metaobject type), lists as arrays, files as {width,height,alt[,media_type]} (placeholders),
// rating as {value,scale_min,scale_max}, rich_text_field as the JSON tree. R.resolve(type, raw) turns them into Liquid objects.
const GID = /^gid:\/\/(?:REF|shopify)\/([^/]+)\/(.+)$/;
export function parseRef(v) {
  if (v == null || typeof v === 'object') return null;
  const s = String(v); let m;
  if ((m = s.match(GID))) return [m[1], decodeURIComponent(m[2])];
  if ((m = s.match(/^([a-z_]+)[./]([\w-]+)$/))) return [m[1], m[2]];
  return null;
}
export function makeResolver() {
  const R = { lookup: {} };
  const file = (raw) => {
    if (raw == null || raw === '') return null;
    if (raw instanceof ImageDrop || raw instanceof VideoDrop) return raw;
    if (typeof raw === 'string') return new ImageDrop({ src: raw, alt: '' });
    if (raw._placeholder && !fillImages()) return null;
    if (raw.media_type === 'video') return new VideoDrop(raw);
    return new ImageDrop({ src: raw.src || `placeholder-${raw.width}x${raw.height}`, width: raw.width, height: raw.height, alt: raw.alt || '' });
  };
  const ref = (kind, raw) => {
    const r = parseRef(raw); const L = R.lookup;
    const [t, h] = r || [kind, String(raw)];
    switch (t) {
      case 'Page': return L.page?.(h) ?? null;
      case 'Product': return L.product?.(h) ?? null;
      case 'Collection': return L.collection?.(h) ?? null;
      case 'ProductVariant': return L.variant?.(h) ?? null;
      case 'Article': return L.article?.(h) ?? null;
      case 'Blog': return L.blog?.(h) ?? null;
      default: return L.metaobject?.(t, h) ?? null;
    }
  };
  R.resolve = (type, raw) => {
    type = String(type || '');
    if (raw === undefined || raw === null) return null;
    if (type.startsWith('list.')) {
      let arr = raw;
      if (typeof arr === 'string') { try { arr = JSON.parse(arr); } catch { arr = [arr]; } }
      return (Array.isArray(arr) ? arr : [arr]).map(x => R.resolve(type.slice(5), x)).filter(x => x != null);
    }
    switch (type) {
      case 'metaobject_reference': case 'mixed_reference': return ref(null, raw);
      case 'product_reference': return ref('Product', raw);
      case 'collection_reference': return ref('Collection', raw);
      case 'page_reference': return ref('Page', raw);
      case 'variant_reference': return ref('ProductVariant', raw);
      case 'article_reference': return ref('Article', raw);
      case 'file_reference': return file(raw);
      case 'rating': return new RatingDrop(raw);
      case 'rich_text_field': return new RichTextDrop(raw);
      case 'boolean': return raw === true || raw === 'true';
      case 'number_integer': case 'number_decimal': return raw === '' ? null : Number(raw);
      case 'json': return typeof raw === 'string' ? JSON.parse(raw) : raw;
      default: return raw;
    }
  };
  return R;
}

class MetaobjectDrop extends Drop {
  liquidMethodMissing() { return null; }
  valueOf() { return `gid://shopify/Metaobject/${this.id}`; }
}
// metaobjects.<type>.<handle> / metaobjects.<type>.values / metaobjects[type][handle]
function metaobjectsDrop(raw, defs, R) {
  const all = {}; let id = 0;
  for (const [type, entries] of Object.entries(raw)) {
    all[type] = entries.map((e) => {
      const o = new MetaobjectDrop();
      o.id = ++id; o.handle = e.handle; o.type = type;
      o.system = { handle: e.handle, id: o.id, type, url: null, display_name: e.handle };
      o._fields = e.fields || {};
      return o;
    });
  }
  const find = (t, h) => all[t]?.find(x => x.handle === h) || null;
  R.lookup.metaobject = find;
  // legacy fixtures (no definitions): "type.handle" strings that name a known type are references
  const conv = (v) => {
    if (Array.isArray(v)) return v.map(conv);
    if (v && typeof v === 'object' && v.src) return new ImageDrop(v);
    if (typeof v === 'string' && /^[a-z_]+\.[\w-]+$/.test(v) && all[v.split('.')[0]]) return find(...v.split('.'));
    return v;
  };
  for (const [type, list] of Object.entries(all)) for (const o of list) {
    const d = defs[type];
    for (const [k, v] of Object.entries(o._fields)) {
      if (d && d[k]) o[k] = new MetafieldDrop(undefined, d[k], () => R.resolve(d[k], v));
      else o[k] = new MetafieldDrop(conv(v));
    }
    const dn = d && ['name', 'title', 'question', 'author'].find(k => o._fields[k]);
    if (dn) o.system.display_name = o._fields[dn];
    delete o._fields;
  }
  const out = {};
  for (const [type, list] of Object.entries(all)) {
    const d = new HandleMap(list);
    d.values = list; d.values_count = list.length;
    out[type] = d;
  }
  class MetaobjectsRoot extends Drop { liquidMethodMissing() { const e = new HandleMap([]); e.values = []; e.values_count = 0; return e; } }
  return Object.assign(new MetaobjectsRoot(), out);
}

export function buildCart(fx, variant, productsByHandle) {
  const def = fx.carts.carts?.[variant] || { items: [], note: '' };
  const items = (def.items || []).map((l, i) => {
    const p = productsByHandle[l.product_handle]; if (!p) return null;
    const v = p.variants.find(x => String(x.id) === String(l.variant_id)) || p.variants[0];
    const linePrice = v.price * l.quantity;
    return {
      id: v.id, key: `${v.id}:preview${i}`, index: i, product: p, product_id: p.id, variant: v, variant_id: v.id, title: `${p.title} - ${v.title}`,
      product_title: p.title, variant_title: v.title, quantity: l.quantity, price: v.price, original_price: v.price, final_price: v.price,
      line_price: linePrice, original_line_price: linePrice, final_line_price: linePrice, discounted_price: v.price, total_discount: 0,
      line_level_discount_allocations: [], line_level_total_discount: 0, discounts: [], discount_allocations: [], properties: l.properties || {},
      image: v.featured_image || p.featured_image, featured_image: v.featured_image || p.featured_image, url: v.url, sku: v.sku, vendor: p.vendor,
      options_with_values: p.options_with_values.map((o, k) => ({ name: o.name, value: v.options[k] })), product_has_only_default_variant: p.has_only_default_variant,
      selling_plan_allocation: null, unit_price_measurement: null, unit_price: null, requires_shipping: true, taxable: true, gift_card: false,
      url_to_remove: `/cart/change?line=${i + 1}&quantity=0`, error_message: null, has_components: false, item_components: [], instructions: { can_remove: true, can_update_quantity: true },
    };
  }).filter(Boolean);
  const total = items.reduce((s, i) => s + i.final_line_price, 0);
  return {
    items, item_count: items.reduce((s, i) => s + i.quantity, 0), total_price: total, original_total_price: total, items_subtotal_price: total, total_discount: 0,
    total_weight: 0, cart_level_discount_applications: [], discount_applications: [], note: def.note || '', attributes: {}, currency: { iso_code: 'USD', symbol: '$' },
    requires_shipping: items.length > 0, taxes_included: false, duties_included: false, empty: items.length === 0, checkout_charge_amount: total,
  };
}

// Build every global object for one request.
export function buildGlobals(fx, req = {}) {
  const R = makeResolver();
  const shop = { ...fx.shop.shop, metafields: new MetafieldsDrop(fx.shop.shop?.metafields, R.resolve) };
  const routes = fx.shop.routes || {};
  const products = fx.products.map(p => buildProduct(p, req.product === p.handle ? req.variant : null, R));
  const pByH = Object.fromEntries(products.map(p => [p.handle, p]));
  const collections = fx.collections.map(c => {
    const prods = (c.product_handles || []).map(h => pByH[h]).filter(Boolean);
    const col = {
      id: c.id, title: c.title, handle: c.handle, url: `/collections/${c.handle}`, description: c.description || '', published_at: c.published_at,
      image: img(c.image) || (c.image_placeholder && fillImages() ? img(c.image_placeholder) : null), products: prods, products_count: prods.length, all_products_count: prods.length, template_suffix: c.template_suffix || null,
      all_types: [...new Set(prods.map(p => p.type).filter(Boolean))], all_vendors: [...new Set(prods.map(p => p.vendor).filter(Boolean))],
      all_tags: [...new Set(prods.flatMap(p => p.tags))], tags: [], filters: [], current_type: null, current_vendor: null,
      sort_by: req.query?.sort_by || '', default_sort_by: 'manual',
      sort_options: [['manual', 'Featured'], ['best-selling', 'Best selling'], ['title-ascending', 'Alphabetically, A-Z'], ['title-descending', 'Alphabetically, Z-A'], ['price-ascending', 'Price, low to high'], ['price-descending', 'Price, high to low'], ['created-ascending', 'Date, old to new'], ['created-descending', 'Date, new to old']].map(([value, name]) => ({ value, name })),
      metafields: new MetafieldsDrop(c.metafields, R.resolve), next_product: null, previous_product: null,
    };
    col.featured_image = col.image || prods[0]?.featured_image || null;
    for (const p of prods) p.collections.push(col);
    return col;
  });
  const blogs = fx.blogs.map(b => {
    const blog = { id: b.id, title: b.title, handle: b.handle, url: `/blogs/${b.handle}`, 'comments_enabled?': false, 'moderated?': false, tags: [], all_tags: [], metafields: new MetafieldsDrop(b.metafields || {}, R.resolve) };
    blog.articles = b.articles.map(a => {
      const im = img(a.image);
      return {
        id: a.id, title: a.title, handle: a.handle, url: `/blogs/${b.handle}/${a.handle}`, author: a.author, content: a.content, excerpt: a.excerpt,
        excerpt_or_content: a.excerpt || a.content, image: im, published_at: a.published_at, created_at: a.created_at, updated_at: a.published_at,
        tags: a.tags || [], comments: [], comments_count: 0, 'comments_enabled?': false, comment_post_url: '#', moderated: false, blog_id: b.id, template_suffix: null,
        user: { first_name: a.author, last_name: '', name: a.author, bio: '', image: null, account_owner: false, email: '' }, metafields: new MetafieldsDrop(a.metafields, R.resolve),
      };
    });
    blog.articles_count = blog.articles.length;
    return blog;
  });
  const articles = blogs.flatMap(b => b.articles);
  const pages = fx.pages.map(p => ({ id: p.id, title: p.title, handle: p.handle, url: `/pages/${p.handle}`, content: p.content || '', author: 'A-DIY', published_at: '2026-01-01T12:00:00Z', template_suffix: p.template_suffix || null, metafields: new MetafieldsDrop(p.metafields, R.resolve) }));
  const curPath = req.path || '/';
  const mkLink = (l, depth = 1) => {
    const links = (l.links || []).map(x => mkLink(x, depth + 1));
    const u = l.url || '#';
    const current = u === curPath; const childActive = links.some(x => x.active || x.child_active);
    const lvl = links.length ? 1 + Math.max(...links.map(x => x.levels)) : 0;
    let type = 'http_link', object = null;
    let m;
    if ((m = u.match(/^\/products\/([^/?#]+)/))) { type = 'product_link'; object = pByH[m[1]] || null; }
    else if ((m = u.match(/^\/collections\/([^/?#]+)/))) { type = 'collection_link'; object = collections.find(c => c.handle === m[1]) || null; }
    else if ((m = u.match(/^\/pages\/([^/?#]+)/))) { type = 'page_link'; object = pages.find(c => c.handle === m[1]) || null; }
    else if (u === '/') type = 'frontpage_link';
    return { title: l.title, url: u, handle: l.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'), links, levels: lvl, active: current || (u !== '/' && u !== '#' && curPath.startsWith(u + '/')), current, child_active: childActive, child_current: links.some(x => x.current || x.child_current), type, object };
  };
  const linklists = fx.linklists.map(ll => { const links = ll.links.map(x => mkLink(x)); return { handle: ll.handle, title: ll.title, links, levels: links.length ? 1 + Math.max(...links.map(x => x.levels)) : 0 }; });
  const cart = buildCart(fx, req.cart || fx.carts.default || 'empty', pByH);
  const variantsById = new Map(products.flatMap(p => p.variants.map(v => [String(v.id), v])));
  Object.assign(R.lookup, {
    page: (h) => pages.find(x => x.handle === h) || null, product: (h) => pByH[h] || products.find(x => String(x.id) === String(h)) || null,
    collection: (h) => collections.find(x => x.handle === h) || null, variant: (id) => variantsById.get(String(id).split('/').pop()) || null,
    article: (h) => articles.find(a => a.handle === String(h).split('/').pop()) || null, blog: (h) => blogs.find(b => b.handle === h) || null,
  });
  const metaobjects = metaobjectsDrop(fx.metaobjects, fx.metaobjectDefs || {}, R);
  const allColl = new HandleMap(collections);
  const country = { iso_code: 'US', name: 'United States', currency: { iso_code: 'USD', symbol: '$', name: 'United States Dollar' }, unit_system: 'imperial', 'popular?': true, available_languages: [] };
  const language = { iso_code: 'en', name: 'English', endonym_name: 'English', root_url: '/', primary: true };
  country.available_languages = [language];
  return {
    shop, routes, products, pByH, collections, blogs, articles, pages, cart,
    all_products: new HandleMap(products), collectionsMap: allColl, blogsMap: new HandleMap(blogs), pagesMap: new HandleMap(pages),
    articlesMap: new (class extends Drop { liquidMethodMissing(k) { const [b, h] = String(k).split('/'); return articles.find(a => a.handle === (h || b)) || null; } })(),
    linklists: new HandleMap(linklists, () => null),
    metaobjects, resolve: R.resolve,
    localization: { country, language, available_countries: [country], available_languages: [language], market: { id: 1, handle: 'us', metafields: new MetafieldsDrop({}) } },
    customer: fx.customer,
  };
}
