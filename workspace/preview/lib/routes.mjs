// URL -> render options (template type/suffix + main object), like the Shopify storefront router.
import fs from 'node:fs';

const titleize = (h) => h.split('-').map(w => w ? w[0].toUpperCase() + w.slice(1) : w).join(' ');

// Template suffix, in order: ?view=, routes table (fixtures/routes.json), object template_suffix, a template named after the handle.
function suffixFor(engine, type, handle, url, query, objSuffix) {
  if (query.view) return query.view;
  const r = engine.fx.routes?.routes?.[url];
  const fromTable = r?.template && r.template.startsWith(type + '.') ? r.template.slice(type.length + 1) : null;
  const cands = [fromTable, objSuffix, handle].filter(Boolean);
  for (const s of cands) if (engine.theme.exists('templates', `${type}.${s}.json`) || engine.theme.exists('templates', `${type}.${s}.liquid`)) return s;
  return cands[0] && cands[0] !== handle ? cands[0] : null; // engine falls back to the base template with a warning
}

export function resolveRoute(engine, urlStr, defaults = {}) {
  const u = new URL(urlStr, 'http://preview.local');
  const query = Object.fromEntries(u.searchParams);
  const p = decodeURIComponent(u.pathname).replace(/\/+$/, '') || '/';
  const base = { path: p, query, cart: query.cart || defaults.cart };
  const seg = p.split('/').filter(Boolean);
  const fx = engine.fx;
  const nf = () => ({ ...base, type: '404', status: 404, pageType: '404' });
  if (p === '/') return { ...base, type: 'index', suffix: query.view };
  switch (seg[0]) {
    case 'products': {
      if (!seg[1]) return { ...base, type: 'list-collections', suffix: query.view, pageType: 'list-collections' };
      const pr = fx.products.find(x => x.handle === seg[1]); if (!pr) return nf();
      return { ...base, type: 'product', product: pr.handle, suffix: suffixFor(engine, 'product', pr.handle, p, query, pr.template_suffix) };
    }
    case 'collections': {
      if (!seg[1]) return { ...base, type: 'list-collections', suffix: query.view };
      if (seg[2] === 'products' && seg[3]) { const pr = fx.products.find(x => x.handle === seg[3]); if (!pr) return nf(); return { ...base, type: 'product', product: pr.handle, suffix: suffixFor(engine, 'product', pr.handle, `/products/${pr.handle}`, query, pr.template_suffix) }; }
      const c = fx.collections.find(x => x.handle === seg[1]); if (!c) return nf();
      return { ...base, type: 'collection', collection: c.handle, suffix: suffixFor(engine, 'collection', c.handle, p, query, c.template_suffix) };
    }
    case 'pages': {
      if (!seg[1]) return nf();
      let pg = fx.pages.find(x => x.handle === seg[1]);
      if (!pg) { // unknown handle: make a page so any page.<suffix> template can be previewed
        pg = { id: 8000 + fx.pages.length, handle: seg[1], title: titleize(seg[1]), content: `<p>${titleize(seg[1])}</p>`, template_suffix: null, metafields: {} };
        fx.pages.push(pg); engine.warn(`page "${seg[1]}" not in fixtures/pages.json; using a generated page`);
      }
      return { ...base, type: 'page', page: pg.handle, suffix: suffixFor(engine, 'page', pg.handle, p, query, pg.template_suffix) };
    }
    case 'blogs': {
      const b = fx.blogs.find(x => x.handle === seg[1]); if (!b) return nf();
      if (seg[2] && seg[2] !== 'tagged') {
        const a = b.articles.find(x => x.handle === seg[2]); if (!a) return nf();
        return { ...base, type: 'article', blog: b.handle, article: a.handle, suffix: query.view };
      }
      return { ...base, type: 'blog', blog: b.handle, suffix: query.view };
    }
    case 'cart': return { ...base, type: 'cart', suffix: query.view };
    case 'search': return { ...base, type: 'search', search: query.q || '', suffix: query.view };
    case 'password': return { ...base, type: 'password', suffix: query.view };
    case 'gift_cards': return { ...base, type: 'gift_card', suffix: query.view };
    case 'account': {
      const m = { undefined: 'account', login: 'login', register: 'register', addresses: 'addresses', reset: 'reset_password', activate: 'activate_account', orders: 'order' }[seg[1]];
      return m ? { ...base, type: m, pageType: `customers/${m}`, suffix: query.view } : nf();
    }
    case '404': return nf();
    default: return nf();
  }
}

// --template product.reserve --handle x  ->  render options
export function optionsFromTemplate(engine, template, { handle, cart, query = {} } = {}) {
  const [type, ...rest] = template.split('.');
  const suffix = rest.join('.') || null;
  const fx = engine.fx;
  const o = { type, suffix, cart, query, path: '/' };
  if (type === 'product') { const p = (handle && fx.products.find(x => x.handle === handle)) || fx.products[0]; o.product = p?.handle; o.path = `/products/${p?.handle}`; }
  else if (type === 'collection') { const c = (handle && fx.collections.find(x => x.handle === handle)) || fx.collections.find(x => x.handle === 'all') || fx.collections[0]; o.collection = c?.handle; o.path = `/collections/${c?.handle}`; }
  else if (type === 'page') {
    const h = handle || suffix || 'about';
    if (!fx.pages.find(x => x.handle === h)) fx.pages.push({ id: 8999, handle: h, title: titleize(h), content: `<p>${titleize(h)}</p>`, metafields: {} });
    o.page = h; o.path = `/pages/${h}`;
  } else if (type === 'blog') { o.blog = handle || fx.blogs[0]?.handle; o.path = `/blogs/${o.blog}`; }
  else if (type === 'article') { const b = fx.blogs[0]; o.blog = b?.handle; o.article = handle || b?.articles[0]?.handle; o.path = `/blogs/${o.blog}/${o.article}`; }
  else if (type === 'search') { o.search = query.q || ''; o.path = '/search'; }
  else if (type === 'cart') o.path = '/cart';
  else if (type === '404') { o.status = 404; o.path = '/404'; }
  return o;
}
