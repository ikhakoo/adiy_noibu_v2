// Shopify filters that liquidjs lacks (or does differently). Registered by engine.mjs.
// Every handler gets (value, positional..., kw) where kw = {key: value} from `name: value` args.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Drop, toValue, filters as builtin } from 'liquidjs';
import { ColorDrop, FontDrop, ImageDrop, ImageUrlDrop, MetafieldDrop, RichTextDrop, RatingDrop, VideoDrop, parseColor, rgbToHsl, hslToRgb, hashId } from './drops.mjs';

// HTML produced by tag filters (image_tag): left alone by `escape`
class SafeHtml extends String {}
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const val = (v) => toValue(v);
const str = (v) => { v = val(v); return v == null ? '' : String(v); };
const attrs = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false).map(([k, v]) => v === true ? ` ${k}` : ` ${k}="${esc(str(v))}"`).join('');
export const handleize = (s) => str(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/['’"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// ---------------------------------------------------------------- money
function formatAmount(cents, fmt) {
  const n = (Number(val(cents)) || 0) / 100;
  const group = (num, dec, th, ds) => { const [i, d] = num.toFixed(dec).split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, th) + (d ? ds + d : ''); };
  return fmt.replace(/\{\{\s*(\w+)\s*\}\}/, (_, k) => ({
    amount: group(n, 2, ',', '.'), amount_no_decimals: group(n, 0, ',', '.'), amount_with_comma_separator: group(n, 2, '.', ','),
    amount_no_decimals_with_comma_separator: group(n, 0, '.', ','), amount_with_apostrophe_separator: group(n, 2, "'", '.'),
    amount_with_period_and_space_separator: group(n, 2, ' ', '.'), amount_with_space_separator: group(n, 2, ' ', ','),
  }[k] ?? group(n, 2, ',', '.')));
}
const trimZeros = (s) => s.replace(/([.,])00(?!\d)/, '');

// ---------------------------------------------------------------- dates
const NAMED_DATE = { abbreviated_date: '%b %d, %Y', basic: '%m/%d/%Y', date: '%B %d, %Y', date_at_time: '%B %d, %Y at %-l:%M %P', default: '%a, %b %d, %Y, %-l:%M %P %z', on_date: 'on %B %d, %Y', short: '%d %b %H:%M', long: '%B %d, %Y %H:%M', month_day_year: '%B %d, %Y', iso8601: '%Y-%m-%dT%H:%M:%S%z' };

// ---------------------------------------------------------------- images
const imgOf = (v) => {
  v = v instanceof ImageUrlDrop ? v.image : v;
  if (v instanceof ImageDrop) return v;
  if (v && typeof v === 'object') {
    if (v.preview_image instanceof ImageDrop) return v.preview_image;
    if (v.featured_image instanceof ImageDrop) return v.featured_image;
    if (v.featured_media?.preview_image) return v.featured_media.preview_image;
    if (v.image instanceof ImageDrop) return v.image;
    if (v.src) return new ImageDrop(v);
  }
  if (typeof v === 'string' && v) return new ImageDrop({ src: v, alt: '' });
  return null;
};
function sizeFor(img, w, h) {
  const W = img.width, H = img.height;
  w = w ? +w : null; h = h ? +h : null;
  if (w && h) return [w, h];
  if (w) return [Math.min(w, W) || w, Math.round((Math.min(w, W) || w) * H / W)];
  if (h) return [Math.round((Math.min(h, H) || h) * W / H), Math.min(h, H) || h];
  return [Math.min(W, 5760), Math.round(Math.min(W, 5760) * H / W)];
}
function parseSizeString(s) { const m = String(s || '').match(/^(\d*)x(\d*)$/); return m ? [m[1] ? +m[1] : null, m[2] ? +m[2] : null] : [null, null]; }

// ---------------------------------------------------------------- color helpers
const C = (v) => ColorDrop.from(v);
const mod = (c, fn) => { if (!c) return ''; const hsl = rgbToHsl(c.r, c.g, c.b); fn(hsl); const rgb = hslToRgb(hsl.h, hsl.s, hsl.l); return new ColorDrop({ ...rgb, a: c.a }); };
const brightness = (c) => (c.r * 299 + c.g * 587 + c.b * 114) / 1000;
const lum = (c) => { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };

// ---------------------------------------------------------------- json (cycle-safe, drop aware)
export function toJson(v) {
  const seen = new WeakSet();
  return JSON.stringify(v, function (k, x) {
    if (x && typeof x === 'object') {
      if (typeof x.toJSON === 'function') return x;
      if (seen.has(x)) return undefined;
      seen.add(x);
      if (x instanceof Drop && !Array.isArray(x)) { const o = {}; for (const kk of Object.keys(x)) o[kk] = x[kk]; return o; }
    }
    return x;
  }) ?? 'null';
}

// ---------------------------------------------------------------- the filters
export function shopifyFilters(engine) {
  const E = engine;
  const theme = E.theme;
  const F = {
    // assets / urls
    asset_url: (v) => `/assets/${str(v)}`,
    asset_img_url: (v) => `/assets/${str(v)}`,
    file_url: (v) => `/files/${str(v)}`,
    file_img_url: (v, size) => { const [w, h] = parseSizeString(size); const im = new ImageDrop({ src: str(v), alt: str(v) }); return new ImageUrlDrop(im, ...sizeFor(im, w, h)); },
    shopify_asset_url: (v) => `/__shopify/${str(v)}`,
    global_asset_url: (v) => `/__shopify/global/${str(v)}`,
    inline_asset_content: (v) => {
      const f = path.join(theme.dir, 'assets', str(v));
      try { return fs.readFileSync(f, 'utf8'); } catch { E.warn(`inline_asset_content: missing asset ${str(v)}`); return ''; }
    },
    stylesheet_tag: (v, kw) => (kw.preload ? `<link href="${esc(str(v))}" rel="preload" as="style">` : '') + `<link href="${esc(str(v))}" rel="stylesheet" type="text/css" media="${esc(kw.media || 'all')}" />`,
    script_tag: (v) => `<script src="${esc(str(v))}" type="text/javascript"></script>`,
    preload_tag: (v, kw) => { const { as, ...rest } = kw; return `<link href="${esc(str(v))}" rel="preload" as="${esc(as || 'style')}"${attrs(rest)}>`; },
    link_to: (v, url, title, kw) => `<a href="${esc(str(url))}"${title ? ` title="${esc(str(title))}"` : ''}${attrs(kw)}>${str(v)}</a>`,
    link_to_type: (v) => `<a href="/collections/types?q=${encodeURIComponent(str(v))}" title="${esc(str(v))}">${str(v)}</a>`,
    link_to_vendor: (v) => `<a href="/collections/vendors?q=${encodeURIComponent(str(v))}" title="${esc(str(v))}">${str(v)}</a>`,
    link_to_tag: (v, tag) => `<a href="?tag=${encodeURIComponent(str(tag))}" title="Show products matching tag ${esc(str(tag))}">${str(v)}</a>`,
    link_to_add_tag: (v, tag) => `<a href="?tag=${encodeURIComponent(str(tag))}">${str(v)}</a>`,
    link_to_remove_tag: (v) => `<a href="?">${str(v)}</a>`,
    url_for_type: (v) => `/collections/types?q=${encodeURIComponent(str(v))}`,
    url_for_vendor: (v) => `/collections/vendors?q=${encodeURIComponent(str(v))}`,
    within: (url, coll) => { const h = coll && (coll.handle || str(coll)); return h ? `/collections/${h}${str(url)}` : str(url); },
    sort_by: (url, s) => `${str(url)}?sort_by=${encodeURIComponent(str(s))}`,
    // Dawn writes `... | image_tag: alt: x | escape` (product-media-gallery thumbnails); Shopify does not escape the tag HTML
    escape: (v) => (v instanceof SafeHtml ? v : esc(str(v))),
    url_escape: (v) => encodeURI(str(v)).replace(/'/g, '%27'),
    url_param_escape: (v) => encodeURIComponent(str(v)),
    customer_login_link: (v) => `<a href="/account/login" id="customer_login_link">${str(v)}</a>`,
    customer_logout_link: (v) => `<a href="/account/logout" id="customer_logout_link">${str(v)}</a>`,
    customer_register_link: (v) => `<a href="/account/register" id="customer_register_link">${str(v)}</a>`,
    default_pagination: (p, kw) => {
      if (!p || !p.parts) return '';
      return `<span class="prev">${p.previous ? `<a href="${p.previous.url}">${kw.previous || '&laquo; Previous'}</a>` : ''}</span>` + p.parts.map(pt => pt.is_link ? `<span class="page"><a href="${pt.url}">${pt.title}</a></span>` : `<span class="page current">${pt.title}</span>`).join('') + `<span class="next">${p.next ? `<a href="${p.next.url}">${kw.next || 'Next &raquo;'}</a>` : ''}</span>`;
    },
    default_errors: (v) => (v && (Array.isArray(v) ? v.length : true) ? `<div class="errors"><ul>${[].concat(v.messages ? Object.values(v.messages) : v).map(m => `<li>${esc(str(m))}</li>`).join('')}</ul></div>` : ''),
    highlight: (v, terms) => { const t = str(terms).split(/\s+/).filter(Boolean).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); return t.length ? str(v).replace(new RegExp(`(${t.join('|')})`, 'gi'), '<strong class="highlight">$1</strong>') : str(v); },
    highlight_active_tag: (v) => `<span class="active">${str(v)}</span>`,

    // strings
    handle: (v) => handleize(v),
    handleize: (v) => handleize(v),
    camelize: (v) => str(v).replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : '')).replace(/^./, c => c.toUpperCase()),
    pluralize: (n, one, many) => (Number(val(n)) === 1 ? one : many),
    md5: (v) => crypto.createHash('md5').update(str(v)).digest('hex'),
    sha1: (v) => crypto.createHash('sha1').update(str(v)).digest('hex'),
    sha256: (v) => crypto.createHash('sha256').update(str(v)).digest('hex'),
    hmac_sha1: (v, k) => crypto.createHmac('sha1', str(k)).update(str(v)).digest('hex'),
    hmac_sha256: (v, k) => crypto.createHmac('sha256', str(k)).update(str(v)).digest('hex'),
    base64_url_safe_encode: (v) => Buffer.from(str(v)).toString('base64url'),
    base64_url_safe_decode: (v) => Buffer.from(str(v), 'base64url').toString(),
    json: (v) => toJson(val(v) instanceof Drop ? v : val(v)),
    format_code: (v) => str(v),
    t: (key, kw) => E.translate(str(key), kw),
    translate: (key, kw) => E.translate(str(key), kw),
    date: function (v, fmt, kw) {
      let f = kw.format || fmt;
      if (f && (NAMED_DATE[f] || E.locale?.date_formats?.[f])) f = E.locale?.date_formats?.[f] || NAMED_DATE[f];
      if (v === 'now' || v === 'today') v = new Date();
      return builtin.date.call(this, val(v), f || NAMED_DATE.default);
    },
    time_tag: function (v, fmt, kw) {
      const d = v === 'now' ? new Date() : new Date(val(v));
      const text = F.date.call(this, d, fmt, kw);
      return `<time datetime="${isNaN(d) ? '' : d.toISOString().replace(/\.\d{3}Z$/, 'Z')}">${text}</time>`;
    },
    weight_with_unit: (v, unit) => `${((Number(val(v)) || 0) / 453.592).toFixed(2).replace(/\.?0+$/, '')} ${unit || 'lb'}`,
    unit_price_with_measurement: () => '',
    format_address: (a) => (a ? `<p>${[a.name, a.company, a.address1, a.address2, [a.city, a.province_code, a.zip].filter(Boolean).join(' '), a.country].filter(Boolean).map(esc).join('<br>')}</p>` : ''),
    avatar: () => '',
    class_list: (v) => str(v),

    // money (cents in, shop formats)
    money: (v) => (val(v) == null || val(v) === '' ? '' : formatAmount(v, E.shop.money_format)),
    money_with_currency: (v) => (val(v) == null || val(v) === '' ? '' : formatAmount(v, E.shop.money_with_currency_format)),
    money_without_currency: (v) => (val(v) == null || val(v) === '' ? '' : formatAmount(v, '{{amount}}')),
    money_without_trailing_zeros: (v) => (val(v) == null || val(v) === '' ? '' : trimZeros(formatAmount(v, E.shop.money_format))),
    money_amount: (v) => formatAmount(v, '{{amount}}'),

    // images / media
    image_url: (v, kw) => {
      const im = imgOf(v); if (!im) return '';
      const [w, h] = sizeFor(im, kw.width, kw.height);
      return new ImageUrlDrop(im, w, h, kw.crop);
    },
    img_url: (v, size) => {
      const im = imgOf(v); if (!im) return '';
      const [w, h] = size === 'master' || !size ? [null, null] : parseSizeString(size === 'small' ? '100x100' : size === 'medium' ? '240x240' : size === 'large' ? '480x480' : size === 'grande' ? '600x600' : size);
      return new ImageUrlDrop(im, ...sizeFor(im, w, h));
    },
    product_img_url: (v, size) => F.img_url(v, size), collection_img_url: (v, size) => F.img_url(v, size), article_img_url: (v, size) => F.img_url(v, size),
    image_tag: (v, kw) => {
      const u = v instanceof ImageUrlDrop ? v : F.image_url(v, {});
      if (!u) return '';
      const im = u.image;
      const width = kw.width ?? u.w, height = kw.height ?? (kw.width ? Math.round(kw.width * u.h / u.w) : u.h);
      let widths = kw.widths ? str(kw.widths).split(',').map(x => +x.trim()).filter(Boolean)
        : [352, 832, 1200, 1920, 2560, 3840].filter(x => x < u.w).concat([u.w]);
      widths = widths.filter(x => x <= Math.max(u.w, im.width));
      const srcset = kw.srcset === null || kw.srcset === 'nil' ? undefined : widths.map(x => `${new ImageUrlDrop(im, x, Math.round(x * u.h / u.w))} ${x}w`).join(', ');
      const { widths: _w, width: _x, height: _y, srcset: _s, preload, alt, ...rest } = kw;
      return new SafeHtml(`<img src="${esc(str(u))}" alt="${esc(alt ?? im.alt ?? '')}"${srcset ? ` srcset="${esc(srcset)}"` : ''} width="${width}" height="${height}"${attrs(rest)}>`);
    },
    img_tag: (v, alt, cls) => `<img src="${esc(str(v))}" alt="${esc(str(alt))}"${cls ? ` class="${esc(str(cls))}"` : ''} />`,
    placeholder_svg_tag: (name, cls) => `<svg class="${esc(str(cls) || 'placeholder-svg')}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 525.5 525.5" preserveAspectRatio="xMidYMid slice" data-placeholder="${esc(str(name))}"><rect width="525.5" height="525.5" fill="#d9d9d9"/><path d="M0 0L525.5 525.5M525.5 0L0 525.5" stroke="#c4c4c4" stroke-width="2"/></svg>`,
    payment_type_svg_tag: (t, kw) => `<svg class="${esc(kw.class || 'icon icon--full-color')}" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" aria-labelledby="pi-${esc(str(t))}"><title id="pi-${esc(str(t))}">${esc(str(t))}</title><rect x=".5" y=".5" width="37" height="23" rx="3" fill="#fff" stroke="#bbb"/><text x="19" y="15" font-size="6" text-anchor="middle" font-family="sans-serif" fill="#555">${esc(str(t).slice(0, 8))}</text></svg>`,
    payment_type_img_url: (t) => `/__ph/38x24.svg?t=${encodeURIComponent(str(t))}`,
    media_tag: (m, kw) => (m?.media_type === 'video' ? F.video_tag(m, kw) : F.image_tag(m, kw)),
    video_tag: (m, kw) => { const poster = m?.preview_image ? str(F.image_url(m.preview_image, { width: 1100 })) : ''; return `<video${attrs({ ...kw, image_size: undefined, poster: kw.poster ?? (poster || undefined), playsinline: kw.playsinline ?? true, preload: kw.preload || 'metadata' })}>${(m?.sources || []).map(s => `<source src="${esc(s.url)}" type="${esc(s.mime_type)}">`).join('')}</video>`; },
    external_video_url: (m, kw) => { const id = m?.external_id || m?.id || ''; const host = m?.host === 'vimeo' ? `https://player.vimeo.com/video/${id}` : `https://www.youtube.com/embed/${id}`; const q = new URLSearchParams(Object.entries(kw).map(([k, x]) => [k, str(x)])).toString(); return host + (q ? `?${q}` : ''); },
    external_video_tag: (url, kw) => `<iframe src="${esc(str(url))}"${attrs(kw)} allow="autoplay; encrypted-media" allowfullscreen></iframe>`,
    model_viewer_tag: () => '<div class="model-viewer-placeholder"></div>',

    // fonts (Outfit is served from @fontsource/outfit; others fall back to local())
    font_face: (f, kw) => E.fontFace(f, kw),
    font_url: (f) => E.fontUrl(f),
    font_modify: (f, prop, v) => {
      if (!(f instanceof FontDrop)) return null;
      if (prop === 'style') { if (v === 'normal') return new FontDrop(`${f.slug}_n${f.weight / 100}`); if (E.fontHasItalic(f)) return new FontDrop(`${f.slug}_i${f.weight / 100}`); return null; }
      if (prop === 'weight') {
        let w = f.weight; const s = String(v);
        if (s === 'bold') w = 700; else if (s === 'normal') w = 400; else if (s === 'bolder') w = Math.min(900, w + 300); else if (s === 'lighter') w = Math.max(100, w - 300);
        else if (/^[+-]\d+$/.test(s)) w = w + +s; else if (/^\d+$/.test(s)) w = +s;
        if (w < 100 || w > 900) return null;
        return new FontDrop(`${f.slug}_${f.style === 'italic' ? 'i' : 'n'}${Math.round(w / 100)}`);
      }
      return f;
    },

    // colors
    color_to_rgb: (v) => { const c = C(v); return c ? (c.a < 1 ? `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` : `rgb(${c.r}, ${c.g}, ${c.b})`) : ''; },
    color_to_hsl: (v) => { const c = C(v); if (!c) return ''; const h = rgbToHsl(c.r, c.g, c.b); return c.a < 1 ? `hsla(${h.h}, ${h.s}%, ${h.l}%, ${c.a})` : `hsl(${h.h}, ${h.s}%, ${h.l}%)`; },
    color_to_hex: (v) => C(v)?.hex || '',
    color_to_oklch: (v) => { const c = C(v); return c ? `oklch(from ${c.hex} l c h)` : ''; },
    color_extract: (v, comp) => { const c = C(v); if (!c) return ''; return { red: c.r, green: c.g, blue: c.b, alpha: c.a, hue: c.hue, saturation: c.saturation, lightness: c.lightness }[comp]; },
    color_brightness: (v) => { const c = C(v); return c ? +brightness(c).toFixed(2) : 0; },
    color_modify: (v, comp, amount) => {
      const c = C(v); if (!c) return ''; const n = Number(amount);
      if (comp === 'alpha') return new ColorDrop({ ...c, r: c.r, g: c.g, b: c.b, a: n });
      if (['red', 'green', 'blue'].includes(comp)) return new ColorDrop({ r: comp === 'red' ? n : c.r, g: comp === 'green' ? n : c.g, b: comp === 'blue' ? n : c.b, a: c.a });
      return mod(c, h => { h[{ hue: 'h', saturation: 's', lightness: 'l' }[comp]] = n; });
    },
    color_lighten: (v, n) => mod(C(v), h => { h.l = Math.min(100, h.l + +n); }),
    color_darken: (v, n) => mod(C(v), h => { h.l = Math.max(0, h.l - +n); }),
    color_saturate: (v, n) => mod(C(v), h => { h.s = Math.min(100, h.s + +n); }),
    color_desaturate: (v, n) => mod(C(v), h => { h.s = Math.max(0, h.s - +n); }),
    color_mix: (a, b, w) => { const x = C(a), y = C(b); if (!x || !y) return ''; const p = (+w) / 100; return new ColorDrop({ r: x.r * p + y.r * (1 - p), g: x.g * p + y.g * (1 - p), b: x.b * p + y.b * (1 - p), a: x.a * p + y.a * (1 - p) }); },
    color_contrast: (a, b) => { const x = C(a), y = C(b); if (!x || !y) return 0; const [l1, l2] = [lum(x), lum(y)].sort((p, q) => q - p); return +((l1 + 0.05) / (l2 + 0.05)).toFixed(1); },
    color_difference: (a, b) => { const x = C(a), y = C(b); if (!x || !y) return 0; return Math.abs(x.r - y.r) + Math.abs(x.g - y.g) + Math.abs(x.b - y.b); },
    brightness_difference: (a, b) => { const x = C(a), y = C(b); if (!x || !y) return 0; return Math.round(Math.abs(brightness(x) - brightness(y))); },
    hex_to_rgba: (v, a) => { const c = C(v); return c ? `rgba(${c.r},${c.g},${c.b},${a ?? c.a})` : ''; },

    // commerce helpers
    item_count_for_variant: (cart, id) => (cart?.items || []).filter(i => String(i.variant_id) === String(val(id))).reduce((s, i) => s + i.quantity, 0),
    line_items_for: (cart, obj) => (cart?.items || []).filter(i => obj && (i.product_id === obj.id || i.variant_id === obj.id)),
    payment_button: () => '<div data-shopify="payment-button" class="shopify-payment-button"><button class="shopify-payment-button__button shopify-payment-button__button--unbranded" type="button">Buy it now</button></div>',
    payment_terms: () => '',
    login_button: () => '',
    currency_selector: () => '<select name="currency"><option value="USD" selected>USD</option></select>',
    applicable_disclosures: () => [],
    standard_event_data: (o) => toJson({ type: o?.title ? 'product' : 'object', id: o?.id ?? null }),
    structured_data: (o) => {
      if (!o || typeof o !== 'object') return '';
      let d;
      if (o.variants) d = { '@context': 'http://schema.org/', '@type': 'Product', name: o.title, url: `${E.shop.url}${o.url}`, description: str(o.description).replace(/<[^>]+>/g, '').trim(), image: o.featured_image ? [`https:${str(o.featured_image)}`] : [], brand: { '@type': 'Brand', name: o.vendor }, offers: o.variants.map(v => ({ '@type': 'Offer', sku: v.sku, price: (v.price / 100).toFixed(2), priceCurrency: 'USD', availability: v.available ? 'http://schema.org/InStock' : 'http://schema.org/OutOfStock', url: `${E.shop.url}${v.url}` })) };
      else if (o.content !== undefined && o.author) d = { '@context': 'http://schema.org/', '@type': 'BlogPosting', headline: o.title, datePublished: o.published_at, author: { '@type': 'Person', name: o.author }, url: `${E.shop.url}${o.url}` };
      else return '';
      return `<script type="application/ld+json">${JSON.stringify(d)}</script>`;
    },
    metafield_tag: (m, kw = {}) => {
      const v = m instanceof MetafieldDrop ? m.value : m;
      const type = m instanceof MetafieldDrop ? m.type : '';
      if (v == null || v === '') return '';
      if (v instanceof RichTextDrop) return `<div class="metafield-rich_text_field">${v.html}</div>`;
      if (v instanceof VideoDrop) return F.video_tag(v, {});
      if (v instanceof ImageDrop) return F.image_tag(v, {});
      if (v instanceof RatingDrop) return `<span class="metafield-rating">${v.rating}</span>`;
      if (Array.isArray(v)) return `<ul class="metafield-${type || 'list'}">${v.map(x => `<li class="metafield-${type || 'list'}__item">${x instanceof ImageDrop ? F.image_tag(x, {}) : esc(str(x?.title ?? x?.system?.handle ?? x))}</li>`).join('')}</ul>`;
      if (v && typeof v === 'object' && v.url && v.title) return `<a href="${esc(v.url)}" class="metafield-link">${esc(v.title)}</a>`;
      const s = str(v);
      if (type === 'multi_line_text_field') return `<p>${esc(s).replace(/\n/g, '<br>')}</p>`;
      if (type === 'rich_text_field' || (!type && /<[a-z]/i.test(s))) return `<div class="metafield-rich_text_field">${s}</div>`;
      if (type === 'url') return `<a href="${esc(s)}" class="metafield-link">${esc(s)}</a>`;
      if (type === 'boolean') return `<span class="metafield-boolean">${s}</span>`;
      return /<[a-z]/i.test(s) ? s : `<span class="metafield-${type || 'single_line_text_field'}">${esc(s)}</span>`;
    },
    metafield_text: (m) => {
      const v = m instanceof MetafieldDrop ? m.value : m;
      if (v instanceof RichTextDrop) return v.html.replace(/<\/(p|h\d|li)>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      return Array.isArray(v) ? v.map(x => str(x?.title ?? x)).join(', ') : str(v).replace(/<[^>]+>/g, '');
    },
  };
  return F;
}
export { hashId };
