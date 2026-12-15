// Liquid "drops": objects whose {{ output }} is a string but which also expose properties.
import { Drop } from 'liquidjs';

// ---------------------------------------------------------------- colors
export function parseColor(input) {
  if (input instanceof ColorDrop) return { r: input.r, g: input.g, b: input.b, a: input.a };
  let s = String(input ?? '').trim().toLowerCase();
  if (!s) return null;
  let m;
  if ((m = s.match(/^#?([0-9a-f]{3,8})$/))) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = h.split('').map(c => c + c).join('');
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? +(n(6) / 255).toFixed(3) : 1 };
  }
  if ((m = s.match(/^rgba?\(([^)]+)\)$/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 };
  }
  if ((m = s.match(/^hsla?\(([^)]+)\)$/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
    const { r, g, b } = hslToRgb(p[0], p[1], p[2]);
    return { r, g, b, a: p[3] ?? 1 };
  }
  const named = { white: '#ffffff', black: '#000000', transparent: '#00000000', red: '#ff0000', green: '#008000', blue: '#0000ff', gray: '#808080', grey: '#808080' };
  if (named[s]) return parseColor(named[s]);
  return null;
}
export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b); let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min; s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}
export function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360; s = Math.max(0, Math.min(100, s)) / 100; l = Math.max(0, Math.min(100, l)) / 100;
  if (s === 0) { const v = Math.round(l * 255); return { r: v, g: v, b: v }; }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t) => { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; };
  return { r: Math.round(f(h + 1 / 3) * 255), g: Math.round(f(h) * 255), b: Math.round(f(h - 1 / 3) * 255) };
}
export class ColorDrop extends Drop {
  constructor(c) { super(); this.r = Math.round(c.r); this.g = Math.round(c.g); this.b = Math.round(c.b); this.a = c.a ?? 1; }
  static from(v) { if (v instanceof ColorDrop) return v; const c = parseColor(v); return c ? new ColorDrop(c) : null; }
  get red() { return this.r; } get green() { return this.g; } get blue() { return this.b; } get alpha() { return this.a; }
  get rgb() { return `${this.r} ${this.g} ${this.b}`; }
  get rgba() { return `${this.r} ${this.g} ${this.b} / ${this.a.toFixed ? +this.a.toFixed(2) : this.a}`; }
  get hsl() { return rgbToHsl(this.r, this.g, this.b); }
  get hue() { return this.hsl.h; } get saturation() { return this.hsl.s; } get lightness() { return this.hsl.l; }
  get hex() { return '#' + [this.r, this.g, this.b].map(x => x.toString(16).padStart(2, '0')).join(''); }
  valueOf() { return this.a < 1 ? `rgba(${this.r}, ${this.g}, ${this.b}, ${+this.a.toFixed(2)})` : this.hex; }
  toString() { return this.valueOf(); }
  toJSON() { return this.valueOf(); }
}

// ---------------------------------------------------------------- fonts
// Shopify font handles look like "assistant_n4" / "outfit_n7" / "sans-serif_n4".
const SYSTEM = { 'sans-serif': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', serif: 'Iowan Old Style, Apple Garamond, Baskerville, Times New Roman, serif', monospace: 'Menlo, Consolas, monospace' };
export class FontDrop extends Drop {
  constructor(handle) {
    super();
    const m = String(handle || 'sans-serif_n4').match(/^(.*)_([nio])(\d)$/) || [null, String(handle), 'n', '4'];
    this.handle = String(handle);
    this.slug = m[1];
    this.family = SYSTEM[m[1]] ? m[1] : m[1].split(/[-_]/).map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
    this.style = m[2] === 'n' ? 'normal' : m[2] === 'i' ? 'italic' : 'oblique';
    this.weight = +m[3] * 100;
    this.fallback_families = SYSTEM[m[1]] ? SYSTEM[m[1]] : (/serif|garamond|playfair|lora|merriweather/i.test(m[1]) && !/sans/i.test(m[1]) ? 'serif' : 'sans-serif');
    this['system?'] = !!SYSTEM[m[1]];
    this.baseline_ratio = 0.7;
  }
  get variants() { return [100, 200, 300, 400, 500, 600, 700, 800, 900].map(w => new FontDrop(`${this.slug}_n${w / 100}`)); }
  valueOf() { return this.handle; }
  toJSON() { return { family: this.family, style: this.style, weight: this.weight }; }
}

// ---------------------------------------------------------------- images
export class ImageDrop extends Drop {
  constructor(o = {}) {
    super();
    this.id = o.id ?? hashId(o.src || o.alt || 'img');
    this.src = o.src || '';
    this.width = +o.width || 1600;
    this.height = +o.height || 1200;
    this.alt = o.alt ?? '';
    this.position = o.position ?? 1;
    this.media_type = 'image';
    this.variants = o.variants || [];
    this.product_id = o.product_id ?? null;
    this['attached_to_variant?'] = !!(o.variant_ids && o.variant_ids.length);
    this.presentation = { focal_point: '50.0% 50.0%' };
    this.focal_point = '50.0% 50.0%';
  }
  get aspect_ratio() { return +(this.width / this.height).toFixed(3); }
  get preview_image() { return this; }
  get url() { return this.valueOf(); }
  get name() { return (this.src.split('/').pop() || 'image').split('?')[0]; }
  valueOf() { return placeholderUrl(this, this.width, this.height); }
  toString() { return this.valueOf(); }
  toJSON() { return { id: this.id, src: this.valueOf(), width: this.width, height: this.height, alt: this.alt, aspect_ratio: this.aspect_ratio }; }
}
// result of image_url: a URL string that remembers its image and size (so image_tag can size the <img>)
export class ImageUrlDrop extends Drop {
  constructor(image, w, h, crop) { super(); this.image = image; this.w = w; this.h = h; this.crop = crop; }
  valueOf() { return placeholderUrl(this.image, this.w, this.h); }
  toString() { return this.valueOf(); }
  toJSON() { return this.valueOf(); }
}
export function hashId(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }
export function placeholderUrl(image, w, h) {
  const label = encodeURIComponent((image?.alt || image?.name || '').slice(0, 40));
  return `/__ph/${Math.round(w)}x${Math.round(h)}.svg${label ? `?t=${label}` : ''}`;
}
// Flat #d9d9d9 = the wireframe's photo placeholder (qa/wf-html.mjs serves every /_blob/ photo as a 1x1 PNG of grey 217),
// so preview and wireframe screenshots compare like with like. PREVIEW_PH_LABELS=1 (or ?label=1) draws the old
// crossed box with "WxH · alt" for debugging.
export const PH_GREY = '#d9d9d9';
export function placeholderSvg(w, h, text = '', label = process.env.PREVIEW_PH_LABELS === '1') {
  if (!label) return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="${PH_GREY}"/></svg>`;
  const fs = Math.max(10, Math.min(w, h) / 12);
  const esc = String(text).replace(/[<&>"]/g, c => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;', '"': '&quot;' }[c]));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="${PH_GREY}"/>` +
    `<path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#c4c4c4" stroke-width="${Math.max(1, fs / 10)}"/>` +
    `<text x="50%" y="50%" fill="#8a8a8a" font-family="sans-serif" font-size="${fs}" text-anchor="middle" dominant-baseline="middle">${w}×${h}${esc ? ' · ' + esc : ''}</text></svg>`;
}
// Placeholder files stand in for every image/video the live store has (never real photos). PREVIEW_FILL_IMAGES=0 drops them
// (fields/settings become empty), to check the theme's empty states.
export const fillImages = () => process.env.PREVIEW_FILL_IMAGES !== '0';

// ---------------------------------------------------------------- metafields / metaobjects
export class MetafieldDrop extends Drop {
  // value may be computed lazily (references are resolved on first read, so metaobjects can point at each other)
  constructor(value, type, lazy) { super(); this._v = value; this._lazy = lazy || null; this.type = type || (lazy ? 'single_line_text_field' : guessType(value)); }
  get value() { if (this._lazy) { const f = this._lazy; this._lazy = null; this._v = f(); } return this._v; }
  valueOf() { const v = this.value; if (v == null) return ''; if (Array.isArray(v)) return JSON.stringify(v.map(x => x?.valueOf ? x.valueOf() : x)); if (v instanceof Drop) return v.valueOf(); return typeof v === 'object' ? JSON.stringify(v) : v; }
  toJSON() { return this.value; }
  get list() { return Array.isArray(this.value) ? this.value : null; }
}
// rating metafield value: {{ x.value }} prints the rating; .rating .scale_min .scale_max
export class RatingDrop extends Drop {
  constructor(o) { super(); const r = typeof o === 'string' ? JSON.parse(o) : (o || {}); this.rating = Number(r.value ?? r.rating ?? 0); this.scale_min = Number(r.scale_min ?? 1); this.scale_max = Number(r.scale_max ?? 5); }
  valueOf() { return this.rating; }
  toJSON() { return { value: String(this.rating), scale_min: String(this.scale_min), scale_max: String(this.scale_max) }; }
}
// rich_text_field value: the Shopify JSON tree (or an HTML string from seed data). metafield_tag renders .html
export class RichTextDrop extends Drop {
  constructor(v) { super(); this.raw = typeof v === 'string' && v.trim().startsWith('{') ? JSON.parse(v) : v; }
  get html() { return typeof this.raw === 'string' ? this.raw : richTextHtml(this.raw); }
  valueOf() { return typeof this.raw === 'string' ? this.raw : JSON.stringify(this.raw); }
  toJSON() { return this.raw; }
}
const escH = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function richTextHtml(n) {
  if (!n) return '';
  if (Array.isArray(n)) return n.map(richTextHtml).join('');
  const kids = () => richTextHtml(n.children || []);
  switch (n.type) {
    case 'root': return kids();
    case 'paragraph': return `<p>${kids()}</p>`;
    case 'heading': return `<h${n.level || 2}>${kids()}</h${n.level || 2}>`;
    case 'list': return n.listType === 'ordered' ? `<ol>${kids()}</ol>` : `<ul>${kids()}</ul>`;
    case 'list-item': return `<li>${kids()}</li>`;
    case 'link': return `<a href="${escH(n.url)}"${n.title ? ` title="${escH(n.title)}"` : ''}${n.target ? ` target="${escH(n.target)}"` : ''}>${kids()}</a>`;
    case 'text': { let t = escH(n.value).replace(/\n/g, '<br>'); if (n.italic) t = `<em>${t}</em>`; if (n.bold) t = `<strong>${t}</strong>`; return t; }
    default: return kids();
  }
}
// file_reference to a video (placeholder: no sources, grey poster)
export class VideoDrop extends Drop {
  constructor(o = {}) {
    super();
    this.id = o.id ?? hashId(o.alt || 'video'); this.media_type = 'video'; this.alt = o.alt || '';
    this.preview_image = new ImageDrop({ src: o.src || 'video-poster', width: o.width || 720, height: o.height || 1280, alt: o.alt || '' });
    this.aspect_ratio = this.preview_image.aspect_ratio; this.sources = o.sources || []; this.duration = o.duration || 0;
  }
  valueOf() { return this.preview_image.valueOf(); }
  toJSON() { return { id: this.id, media_type: 'video', alt: this.alt, preview_image: this.preview_image }; }
}
function guessType(v) {
  if (typeof v === 'number') return Number.isInteger(v) ? 'number_integer' : 'number_decimal';
  if (typeof v === 'boolean') return 'boolean';
  if (v instanceof ImageDrop) return 'file_reference';
  if (Array.isArray(v)) return 'list.single_line_text_field';
  if (typeof v === 'string' && /<\/?[a-z][\s\S]*>/i.test(v)) return 'multi_line_text_field';
  return 'single_line_text_field';
}
// metafields namespace: missing keys return nil instead of undefined property errors.
// A fixture value {type, value} is a typed metafield; `resolve(type, value)` turns references into objects (lazily).
const isTyped = (v) => v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Drop) && typeof v.type === 'string' && 'value' in v && Object.keys(v).every(k => k === 'type' || k === 'value');
export class NamespaceDrop extends Drop {
  constructor(obj = {}, resolve) {
    super();
    for (const [k, v] of Object.entries(obj)) {
      if (v instanceof MetafieldDrop) this[k] = v;
      else if (isTyped(v) && resolve) this[k] = new MetafieldDrop(undefined, v.type, () => resolve(v.type, v.value));
      else if (isTyped(v)) this[k] = new MetafieldDrop(v.value, v.type);
      else this[k] = new MetafieldDrop(v);
    }
  }
  liquidMethodMissing() { return null; }
}
export class MetafieldsDrop extends Drop {
  constructor(obj = {}, resolve) { super(); for (const [ns, keys] of Object.entries(obj || {})) this[ns] = new NamespaceDrop(keys, resolve); }
  liquidMethodMissing() { return new NamespaceDrop({}); }
}
