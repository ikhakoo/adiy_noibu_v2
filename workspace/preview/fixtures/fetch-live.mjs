#!/usr/bin/env node
/* Read-only snapshot of public a-diy.com data for the preview fixtures (GET requests only, no writes anywhere).
 *   node preview/fixtures/fetch-live.mjs [--base https://a-diy.com] [--only products,menus,pages,sizes]
 * Writes preview/fixtures/live/*.json (extracted data only, never photos):
 *   products.json   /products.json + the unlisted reserve ($250) and split-payment products (/products/<h>.json)
 *   menus.json      link lists read from the rendered header/footer (home page) and the directory "Popular" chips
 *   pages.json      body HTML of the policy / info pages (copy-map), images replaced by grey placeholders
 *   sizes.json      deck_size_page values as rendered on the 24 size + 2 material collection pages (hero, stats,
 *                   fits/use cases, quote, crosslink, section intros, steps, FAQ) — the live metaobject content
 *   images.json     file name -> {width, height} of images on the fetched pages (aspect ratios for placeholders)
 * Then run `node preview/fixtures/build.mjs` (it calls build-live.mjs, which reads these files).
 * Uses curl (honours HTTPS_PROXY); Node's fetch does not use the proxy.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'live');
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv[i + 1] : d; };
const BASE = opt('base', 'https://a-diy.com').replace(/\/$/, '');
const ONLY = new Set(String(opt('only', 'products,menus,pages,sizes')).split(','));
fs.mkdirSync(OUT, { recursive: true });

const get = (p) => {
  const url = BASE + p;
  try { return execFileSync('curl', ['-sSfL', '--max-time', '40', '-A', 'Mozilla/5.0 (preview-fixtures; read-only)', url], { encoding: 'utf8', maxBuffer: 64 << 20 }); }
  catch (e) { console.warn(`! GET ${url} failed: ${String(e.stderr || e.message).trim().split('\n')[0]}`); return null; }
};
const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const write = (n, o) => { fs.writeFileSync(path.join(OUT, n), JSON.stringify(o, null, 2) + '\n'); console.log('wrote live/' + n); };
const decode = (s) => String(s ?? '').replace(/&amp;/g, '&').replace(/&#39;|&#x27;|&rsquo;/g, (m) => (m === '&rsquo;' ? '’' : "'")).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&rarr;/g, '→').replace(/&ndash;/g, '–').replace(/&mdash;/g, '—').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
const text = (h) => decode(String(h ?? '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const strip = (h) => String(h).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '');
// inner HTML of the element whose opening tag starts at `start` (balanced on the same tag name)
function inner(html, start) {
  const open = html.slice(start).match(/^<([a-z0-9]+)\b[^>]*>/i); if (!open) return '';
  const tag = open[1].toLowerCase(); const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi'); re.lastIndex = start + open[0].length;
  let depth = 1, m;
  while ((m = re.exec(html))) { if (m[0].endsWith('/>')) continue; depth += m[1] ? -1 : 1; if (!depth) return html.slice(start + open[0].length, m.index); }
  return html.slice(start + open[0].length);
}
const byClass = (html, cls, from = 0) => { const re = new RegExp(`<([a-z0-9]+)\\b[^>]*class="(?:[^"]*\\s)?${cls.replace(/[-]/g, '\\-')}(?:\\s[^"]*)?"[^>]*>`, 'i'); const s = html.slice(from); const m = s.match(re); return m ? { start: from + m.index, html: inner(html, from + m.index), tag: m[0] } : null; };
const allByClass = (html, cls) => { const out = []; let from = 0, r; while ((r = byClass(html, cls, from))) { out.push(r); from = r.start + r.tag.length; } return out; };
const txtOf = (html, cls) => { const r = byClass(html, cls); return r ? text(r.html) : null; };
const imgDims = (h) => { const m = String(h || '').match(/<img\b[^>]*>/); if (!m) return null; const w = m[0].match(/\bwidth="(\d+)"/), hh = m[0].match(/\bheight="(\d+)"/), alt = m[0].match(/\balt="([^"]*)"/); return w && hh ? { width: +w[1], height: +hh[1], alt: decode(alt?.[1] || '') } : null; };

const images = fs.existsSync(path.join(OUT, 'images.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'images.json'), 'utf8')) : {};
const noteImages = (html) => {
  for (const m of String(html || '').matchAll(/<img\b[^>]*>/g)) {
    const src = m[0].match(/\bsrc="([^"]+)"/)?.[1] || ''; const name = src.match(/\/(?:files|products)\/([^/?"]+)/)?.[1];
    const w = m[0].match(/\bwidth="(\d+)"/)?.[1], h = m[0].match(/\bheight="(\d+)"/)?.[1];
    if (name && w && h && !images[decodeURIComponent(name)]) images[decodeURIComponent(name)] = { width: +w, height: +h };
  }
};

// ------------------------------------------------------------------ products
if (ONLY.has('products')) {
  const list = JSON.parse(get('/products.json?limit=250') || '{"products":[]}').products;
  const extra = ['250-pressure-treated-kiln-dried-wood-deck-kit', '250-a-diy-composite-deck-kit', 'pressure-treated-kiln-dried-wood-deck-kit-split-payments', 'a-diy-composite-deck-kit-split-payments'];
  const out = [];
  for (const h of [...list.map(p => p.handle), ...extra]) { // /products/<h>.json carries template_suffix (products.json does not)
    const j = get(`/products/${h}.json`); sleep(250);
    const prod = j ? JSON.parse(j).product : list.find(x => x.handle === h); if (!prod) continue;
    // reviews.rating / reviews.rating_count are only visible in the product page JSON-LD (aggregateRating)
    const page = get(`/products/${h}`); sleep(250);
    const ar = page && page.match(/"aggregateRating"\s*:\s*\{([^}]*)\}/);
    if (ar) { const f = (k) => ar[1].match(new RegExp(`"${k}"\\s*:\\s*"?([\\d.]+)`))?.[1]; prod._rating = { value: f('ratingValue'), count: f('ratingCount'), scale_min: f('worstRating') || '1', scale_max: f('bestRating') || '5' }; }
    noteImages(strip(page || ''));
    out.push(prod);
  }
  write('products.json', { _about: `GET ${BASE}/products.json + /products/<handle>.json (incl. unlisted reserve and split-payment products); prices as strings, as served`, fetched: new Date().toISOString(), products: out });
}

// ------------------------------------------------------------------ menus (rendered header / footer)
function linkTree(ulHtml) { // top-level <li> of a <ul>, with nested <ul> links as children
  const items = []; let from = 0;
  for (;;) {
    const m = ulHtml.slice(from).match(/<li\b[^>]*>/); if (!m) break;
    const start = from + m.index; const body = inner(ulHtml, start); from = start + m[0].length + body.length;
    const sub = body.match(/<ul\b[^>]*>/);
    const own = sub ? body.slice(0, sub.index) : body;
    const a = own.match(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/); const sum = own.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/);
    const title = text(a ? a[2] : sum ? sum[1] : own); if (!title) continue;
    const children = sub ? linkTree(inner(body, sub.index)) : [];
    items.push({ title, url: a ? decode(a[1]) : (children[0] ? '#' : '#'), links: children });
  }
  return items;
}
if (ONLY.has('menus')) {
  const home = strip(get('/') || ''); noteImages(home);
  const nav = (cls) => { const r = byClass(home, cls); if (!r) return []; const ul = r.html.match(/<ul\b[^>]*>/); return ul ? linkTree(inner(r.html, ul.index)) : []; };
  const left = nav('header-menu-left'); const right = nav('header-menu-right'); const mobile = nav('only-for-mob');
  // mega-menu parents ("Shop") render children only in the mobile list: copy them over, keep the desktop URL
  for (const l of left) { const mm = mobile.find(x => x.title === l.title); if (mm && !l.links.length) l.links = mm.links.map(x => ({ ...x })); }
  for (const l of mobile) if (l.url === '#') { const d = left.find(x => x.title === l.title); if (d) l.url = d.url; }
  const footer = (() => {
    const i = home.indexOf('shopify-section-group-footer'); const f = i >= 0 ? home.slice(i) : '';
    const cols = []; const re = /<h[2-4]\b[^>]*>((?:(?!<h[2-4])[\s\S])*?)<\/h[2-4]>\s*(?:<nav\b[^>]*>\s*)?<ul\b[^>]*class="[^"]*link-list[^"]*"[^>]*>/g; let m;
    while ((m = re.exec(f))) cols.push({ heading: text(m[1]), links: linkTree(inner(f, m.index + m[0].lastIndexOf('<ul'))) });
    const pol = byClass(f, 'footer-centered__policy-inline');
    return { cols, legal: pol ? linkTree(pol.html) : [] };
  })();
  const col = (h) => footer.cols.find(c => c.heading.toLowerCase() === h)?.links || [];
  const dir = strip(get('/pages/deck-builders-near-me') || ''); noteImages(dir);
  const pop = byClass(dir, 'dd-popular');
  const popular = pop ? [...pop.html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(m => ({ title: text(m[2]), url: decode(m[1]), links: [] })) : [];
  write('menus.json', {
    _about: `Rendered on ${BASE}/ (header navs, footer columns) and /pages/deck-builders-near-me (.dd-popular chips). Menu titles are not rendered; the column heading is used.`,
    fetched: new Date().toISOString(),
    linklists: [
      { handle: 'a-diy-header-left', title: 'A-DIY Header Left', links: left },
      { handle: 'a-diy-header-right', title: 'A-DIY Header Right', links: right },
      { handle: 'a-diy-header-mobile', title: 'A-DIY Header Mobile', links: mobile },
      { handle: 'a-diy-footer-shop', title: 'Shop', links: col('shop') },
      { handle: 'smart-3-0-footer-about-us', title: 'Explore', links: col('explore') },
      { handle: 'smart-3-0-footer-support', title: 'Support', links: col('support') },
      { handle: 'smart-3-0-footer-bottom', title: 'Footer bottom', links: footer.legal },
      { handle: 'popular-states', title: 'Popular states', links: popular },
    ],
  });
}

// ------------------------------------------------------------------ page bodies
const PAGE_HANDLES = ['privacy-policy', 'refund-policy', 'terms-of-service', 'shipping-policy', 'accessibility-statement', 'a-diy-warranty',
  '250-deck-deposite-terms-conditions', 'data-sharing-opt-out', 'composite-vs-wood', 'build-it-right-build-it-yourself'];
if (ONLY.has('pages')) {
  const pages = {};
  for (const h of PAGE_HANDLES) {
    const raw = get(`/pages/${h}`); sleep(250); if (!raw) continue;
    const html = strip(raw); noteImages(html);
    const main = html.slice(html.indexOf('<main'));
    const t = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/); const rte = byClass(main, 'rte');
    let body = rte ? rte.html.trim() : '';
    // never keep store photos: every <img> becomes a grey placeholder of the same size
    body = body.replace(/<img\b[^>]*>/g, (tag) => { const d = imgDims(tag) || { width: 1200, height: 800, alt: '' }; return `<img src="/__ph/${d.width}x${d.height}.svg" alt="${d.alt.replace(/"/g, '&quot;')}" width="${d.width}" height="${d.height}" loading="lazy">`; })
      .replace(/\s(?:srcset|data-src|data-srcset)="[^"]*"/g, '');
    pages[h] = { title: t ? text(t[1]) : h, body_html: body };
  }
  write('pages.json', { _about: `Body HTML of /pages/<handle> on ${BASE} (main .rte), images replaced by /__ph placeholders`, fetched: new Date().toISOString(), pages });
}

// ------------------------------------------------------------------ deck_size_page values (size + material collections)
if (ONLY.has('sizes')) {
  const cols = JSON.parse(get('/collections.json?limit=250') || '{"collections":[]}').collections;
  const handles = cols.map(c => c.handle).filter(h => /^\d+x\d+-(pressure-treated|composite)-deck-kit$/.test(h)).concat(['pressure-treated-wood-deck-kits', 'composite-deck-kits']);
  const sizes = {};
  for (const h of handles) {
    const raw = get(`/collections/${h}`); sleep(250); if (!raw) continue;
    const html = strip(raw); noteImages(html);
    const sec = (name) => byClass(html, `sdp-${name}`)?.html || '';
    const header = (s) => ({ eyebrow: txtOf(s, 'sdp-eyebrow'), heading: text((s.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || ''), intro: txtOf(s, 'sdp-intro') });
    const e = { collection: h };
    const hero = byClass(html, 'sdp-hero__copy')?.html || '';
    if (hero) {
      e.hero = { eyebrow: txtOf(hero, 'sdp-eyebrow'), heading: txtOf(hero, 'sdp-hero__title'), lede: txtOf(hero, 'sdp-hero__lede') };
      e.hero_image = imgDims(byClass(html, 'sdp-hero__media')?.html || byClass(html, 'sdp-hero')?.html);
    } else { // material collection (sdpc header)
      e.hero = { eyebrow: txtOf(html, 'sdpc__intro') ? txtOf(byClass(html, 'sdpc__intro').html, 'sdp-eyebrow') : null, heading: txtOf(html, 'sdpc__title'), lede: txtOf(html, 'sdpc__desc') };
    }
    e.numbers = allByClass(sec('numbers'), 'sdp-number').map(n => ({ value: txtOf(n.html, 'sdp-number__value'), label: txtOf(n.html, 'sdp-number__label') }));
    const fits = sec('fits'); e.fits = { ...header(fits), use_cases: allByClass(fits, 'sdp-use').map(u => ({ title: txtOf(u.html, 'sdp-use__title'), text: txtOf(u.html, 'sdp-use__text'), image: imgDims(u.html) })) };
    const q = byClass(html, 'sdp-quote'); e.quote = q ? { text: txtOf(q.html, 'sdp-quote__text'), cite: txtOf(q.html, 'sdp-quote__cite') } : null;
    const xl = sec('crosslink'); const xa = xl.match(/<a\b[^>]*class="sdp-btn[^"]*"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/) || xl.match(/<a\b[^>]*href="([^"]+)"[^>]*class="sdp-btn[^"]*"[^>]*>([\s\S]*?)<\/a>/);
    e.crosslink = xl ? { label: txtOf(xl, 'sdp-label'), heading: text((xl.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || ''), text: txtOf(xl, 'sdp-crosslink__text') || text((xl.match(/<p\b[^>]*class="[^"]*text[^"]*"[^>]*>([\s\S]*?)<\/p>/) || [])[1] || ''), button: xa ? text(xa[2]) : null, url: xa ? decode(xa[1]) : null, image: imgDims(xl) } : null;
    for (const k of ['sizes', 'kit', 'layers', 'timeline']) e[k] = header(sec(k));
    e.layers.image = imgDims(byClass(sec('layers'), 'sdp-layers__media')?.html);
    e.steps = allByClass(sec('timeline'), 'sdp-step').map(s => ({ kicker: txtOf(s.html, 'sdp-step__kicker'), title: txtOf(s.html, 'sdp-step__title'), text: txtOf(s.html, 'sdp-step__text') }));
    const faq = sec('faq');
    e.faq = { eyebrow: txtOf(faq, 'sdp-eyebrow'), heading: txtOf(faq, 'sdp-faq__title'), items: allByClass(faq, 'sdp-faq__item').map(it => ({ question: txtOf(it.html, 'sdp-faq__q'), answer_html: (byClass(it.html, 'sdp-faq__a')?.html || '').trim() })) };
    sizes[h] = e;
  }
  write('sizes.json', { _about: `deck_size_page content as rendered on ${BASE}/collections/<size|material> (live theme "sdp" sections). Token-replaced text, as shown.`, fetched: new Date().toISOString(), collections: sizes });
}
write('images.json', images);
