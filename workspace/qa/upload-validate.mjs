#!/usr/bin/env node
// Shopify upload validator (offline). Mirrors the server-side checks Shopify runs when a theme file is uploaded,
// as far as they are documented (shopify.dev input-settings, theme limits) or observed on preview syncs.
// Usage: node upload-validate.mjs <theme dir> [--json] [--warn] [--only <glob-substring>]
//   exit code 1 if any ERROR (Shopify rejects the file); WARN = accepted but ignored/odd value.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const root = path.resolve(args.find((a) => !a.startsWith('--')) || '.');
const asJson = args.includes('--json');
const showWarn = args.includes('--warn');
const onlyIdx = args.indexOf('--only');
const only = onlyIdx >= 0 ? args[onlyIdx + 1] : null;

const issues = [];
const add = (sev, file, where, msg) => {
  if (only && !file.includes(only)) return;
  issues.push({ sev, file, where, msg });
};
const E = (f, w, m) => add('ERROR', f, w, m);
const W = (f, w, m) => add('WARN', f, w, m);

const rd = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const ls = (d) => (fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d)) : []);
const stripComment = (s) => s.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '');
const parseJSON = (file) => {
  try { return JSON.parse(stripComment(rd(file))); } catch (e) { E(file, '', `JSON parse error: ${e.message}`); return null; }
};

// ---------- reference data ----------
const INPUT_TYPES = new Set(['article', 'blog', 'checkbox', 'collection', 'collection_list', 'color', 'color_background',
  'color_scheme', 'color_scheme_group', 'font_picker', 'html', 'image_picker', 'inline_richtext', 'link_list', 'liquid',
  'metaobject', 'metaobject_list', 'number', 'page', 'product', 'product_list', 'radio', 'range', 'richtext', 'select',
  'text', 'text_alignment', 'textarea', 'url', 'video', 'video_url', 'article_list', 'blog_list']);
const SIDEBAR_TYPES = new Set(['header', 'paragraph']);
const NO_DEFAULT = new Set(['image_picker', 'video', 'product', 'collection', 'page', 'blog', 'article', 'product_list',
  'collection_list', 'metaobject', 'metaobject_list', 'article_list', 'blog_list']);

// colour schemes
let schemes = new Set();
const sd = parseJSON('config/settings_data.json');
if (sd) {
  const cur = typeof sd.current === 'string' ? sd.presets?.[sd.current] : sd.current;
  Object.keys(cur?.color_schemes || {}).forEach((k) => schemes.add(k));
}
// schema translations
const schemaLocale = (() => {
  const f = ls('locales').find((x) => /\.default\.schema\.json$/.test(x));
  if (!f) return null;
  try { return JSON.parse(rd('locales/' + f)); } catch { return null; }
})();
const tKey = (file, where, v) => {
  if (typeof v !== 'string' || !v.startsWith('t:') || !schemaLocale) return;
  const val = v.slice(2).split('.').reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), schemaLocale);
  if (typeof val !== 'string') E(file, where, `missing schema translation "${v}"`);
};

// ---------- value checks ----------
const RICH_BLOCK = new Set(['p', 'ul', 'ol', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const RICH_INLINE = new Set(['br', 'strong', 'b', 'em', 'i', 'u', 'span', 'a', 'li', 'ul', 'ol', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const INLINE_OK = new Set(['strong', 'b', 'em', 'i', 'u', 'a', 'span']);
function checkRichtext(v) {
  if (v === '' || v == null) return null;
  if (typeof v !== 'string') return 'richtext value must be a string';
  const s = v.trim();
  // top-level: sequence of <p>/<ul>/<ol> elements only
  let depth = 0, i = 0;
  const re = /<\/?([a-zA-Z0-9]+)(\s[^>]*)?\/?>|[^<]+/g;
  let m; const stack = [];
  while ((m = re.exec(s))) {
    if (!m[1]) { if (stack.length === 0 && m[0].trim()) return `All top level nodes must be <p>, <ul>, <ol> or <h1>-<h6> (Shopify); text at top level: "${m[0].trim().slice(0, 40)}"`; continue; }
    const tag = m[1].toLowerCase(); const closing = m[0][1] === '/'; const selfClose = /\/>$/.test(m[0]) || tag === 'br';
    if (!RICH_INLINE.has(tag)) return `tag <${tag}> not allowed in richtext`;
    if (closing) { if (stack.pop() !== tag) return `mismatched </${tag}>`; continue; }
    if (stack.length === 0 && !RICH_BLOCK.has(tag)) return `top-level <${tag}> (Shopify: all top level nodes must be <p>, <ul>, <ol> or <h1>-<h6>)`;
    if (!selfClose) stack.push(tag);
  }
  if (stack.length) return `unclosed <${stack.at(-1)}>`;
  void depth; void i;
  return null;
}
function checkInlineRich(v) {
  if (v === '' || v == null) return null;
  if (typeof v !== 'string') return 'inline_richtext value must be a string';
  for (const m of v.matchAll(/<\/?([a-zA-Z0-9]+)[^>]*>/g)) {
    const t = m[1].toLowerCase();
    if (!INLINE_OK.has(t)) return `tag <${t}> not allowed in inline_richtext`;
  }
  return null;
}
const isUrlValue = (v) => typeof v === 'string' && (v === '' || /^(https?:\/\/|shopify:\/\/|\/|#|mailto:|tel:|sms:)/.test(v));

function tResolve(v) {
  if (typeof v !== 'string' || !v.startsWith('t:') || !schemaLocale) return v;
  const r = v.slice(2).split('.').reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), schemaLocale);
  return typeof r === 'string' ? r : v;
}
// ---------- dynamic sources (observed on themeFilesUpsert, Dec 2026, and shopify.dev settings/dynamic-sources) ----------
// - Liquid in a stored setting value must be only "{{ <source> }}" output tags; "{%" is never valid:
//   "Setting 'x' can't include Liquid syntax ('{{', '}}', '{%' or '%}') without valid dynamic sources."
// - Setting types that take dynamic sources: text, inline_richtext, richtext, url, image_picker, video, color, product(_list),
//   collection(_list), page, article(_list), blog, metaobject(_list). textarea, html, number, checkbox, select ... take none.
// - A source is resource.attribute or resource.metafields.ns.key[.value[.field[.value]]] (optionally "| metafield_tag").
//   At most ONE reference hop after the metafield: "...deck_size.value.twin.value.collection.value.url" is rejected with
//   "Dynamic source '...' is too deeply nested." (so at most 2 ".value" segments).
// - The metafield (and metaobject field) must exist: "Dynamic source '...' does not exist." and its type must suit the
//   setting: "Dynamic source '...' is type: Multi-line Text. Setting 'heading' can only use types: Text, ...".
//   Checked against qa/shopify-definitions.json (snapshot of the store's definitions) when the file exists.
// - richtext: a bare "{{ x.value }}" breaks "All top level nodes must be <p> ..."; wrap it in <p>. A bare
//   "{{ x | metafield_tag }}" is accepted. Dynamic sources are not available in global theme settings (settings_data).
const DS_TYPES = new Set(['text', 'inline_richtext', 'richtext', 'url', 'image_picker', 'video', 'color', 'product', 'product_list',
  'collection', 'collection_list', 'page', 'article', 'article_list', 'blog', 'metaobject', 'metaobject_list']);
const TEXTY = ['single_line_text_field', 'list.single_line_text_field', 'number_integer', 'number_decimal', 'date', 'date_time',
  'weight', 'volume', 'dimension', 'rating', 'money'];
const DS_COMPAT = {
  text: TEXTY, inline_richtext: TEXTY,
  richtext: [...TEXTY, 'multi_line_text_field', 'rich_text_field', 'link'],
  url: ['url'], image_picker: ['file_reference'], video: ['file_reference'], color: ['color'],
  product: ['product_reference'], product_list: ['list.product_reference'], collection: ['collection_reference'],
  collection_list: ['list.collection_reference'], page: ['page_reference'], article: ['article_reference'],
  article_list: ['list.article_reference'], metaobject: ['metaobject_reference'], metaobject_list: ['list.metaobject_reference'],
};
const DEFS = (() => {
  const p = path.join(path.dirname(new URL(import.meta.url).pathname), 'shopify-definitions.json');
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; }
})();
const TEMPLATE_RESOURCE = { product: 'product', collection: 'collection', page: 'page', article: 'article', blog: 'blog' };
let dsContext = null; // { kind: 'template', type: 'page' } | { kind: 'group' } | { kind: 'preset' } | { kind: 'global' }
function checkDynamic(file, where, s, v) {
  const t = s.type;
  if (dsContext?.kind === 'preset') return 'skip';
  if (dsContext?.kind === 'global') { E(file, where, 'Liquid in a global theme setting: dynamic sources are not available in settings_data'); return 'skip'; }
  if (/\{%|%\}/.test(v)) { E(file, where, `Setting '${s.id}' can't include Liquid syntax ('{{', '}}', '{%' or '%}') without valid dynamic sources ({% tag)`); return 'skip'; }
  if (!DS_TYPES.has(t)) { E(file, where, `Setting '${s.id}' (${t}) can't include Liquid syntax without valid dynamic sources: ${t} settings take no dynamic source (move the lookup into the section's Liquid)`); return 'skip'; }
  let bad = false;
  const placeheld = v.replace(/\{\{([\s\S]*?)\}\}/g, (all, expr) => {
    const m = expr.trim().match(/^([a-z_]+)((?:\.[A-Za-z0-9_-]+)*)\s*(\|\s*metafield_tag\s*)?$/);
    if (!m) { bad = true; E(file, where, `Setting '${s.id}': "${all}" is not a valid dynamic source (only {{ resource.attribute }} / {{ resource.metafields.ns.key.value }} / {{ ... | metafield_tag }})`); return 'X'; }
    const [, root, rest, tag] = m;
    const segs = rest.split('.').filter(Boolean);
    // resource of the template
    if (dsContext?.kind === 'template' && ['product', 'collection', 'page', 'article', 'blog'].includes(root)) {
      const want = TEMPLATE_RESOURCE[dsContext.type];
      if (want && root !== want) { bad = true; E(file, where, `dynamic source "${expr.trim()}" uses ${root} in a ${dsContext.type} template`); }
    } else if (!['closest', 'section', 'block', 'shop', 'settings'].includes(root) && !['product', 'collection', 'page', 'article', 'blog'].includes(root)) {
      bad = true; E(file, where, `dynamic source root "${root}" is not a resource`);
    }
    const values = segs.filter((x) => x === 'value').length;
    if (values > 2) { bad = true; E(file, where, `Dynamic source '${expr.trim()}' is too deeply nested (more than one reference after the metafield; read it in Liquid)`); return 'X'; }
    if (segs[0] === 'metafields') {
      if (segs.length < 3) { bad = true; E(file, where, `dynamic source "${expr.trim()}" needs metafields.namespace.key`); return 'X'; }
      if (!tag && segs[3] !== 'value') W(file, where, `dynamic source "${expr.trim()}" without .value`);
      // type from the definitions snapshot
      const owner = DEFS?.metafields?.[root];
      if (owner && Object.keys(owner).length) {
        const def = owner[segs[1] + '.' + segs[2]];
        let type = def?.type; let mo = def?.metaobject_type;
        if (!def) { bad = true; E(file, where, `Dynamic source '${expr.trim()}' does not exist (no ${root} metafield definition ${segs[1]}.${segs[2]})`); return 'X'; }
        if (segs.length > 4) { // .value.<field>[.value]
          const fdef = mo && DEFS.metaobjects?.[mo]?.[segs[4]];
          if (!fdef) { bad = true; E(file, where, `Dynamic source '${expr.trim()}' does not exist (metaobject ${mo || type} has no field "${segs[4]}")`); return 'X'; }
          type = fdef.type; mo = fdef.metaobject_type;
          if (segs.length > 6) W(file, where, `dynamic source "${expr.trim()}" reads an attribute of a referenced object; unverified`);
        }
        const ok = DS_COMPAT[t];
        if (ok && !ok.includes(type)) { bad = true; E(file, where, `Dynamic source '${expr.trim()}' is type: ${type}. Setting '${s.id}' (${t}) can only use types: ${ok.join(', ')}`); }
        if ((t === 'metaobject' || t === 'metaobject_list') && s.metaobject_type && mo && s.metaobject_type !== mo) { bad = true; E(file, where, `Dynamic source '${expr.trim()}' references metaobject ${mo}; setting '${s.id}' takes ${s.metaobject_type}`); }
      } else if (DEFS && dsContext?.kind === 'template') W(file, where, `no ${root} metafield definitions in shopify-definitions.json; type of "${expr.trim()}" not checked`);
    }
    if (t === 'richtext' && tag) return '<p>X</p>'; // metafield_tag renders a block element
    return 'X';
  });
  if (bad) return 'skip';
  // object-typed settings: the whole value must be one source
  if (!['text', 'inline_richtext', 'richtext'].includes(t) && placeheld.trim() !== 'X' && placeheld.trim() !== '<p>X</p>') {
    E(file, where, `Setting '${s.id}' (${t}): a dynamic source must be the whole value`); return 'skip';
  }
  if (!['text', 'inline_richtext', 'richtext'].includes(t)) return 'skip';
  return placeheld;
}
function checkValue(file, where, s, v, ctx) {
  if (v === null || v === undefined) return;
  if (ctx === 'default') v = tResolve(v);
  const t = s.type;
  // Liquid in a stored value: only valid dynamic sources, in setting types that take them (see checkDynamic)
  if (typeof v === 'string' && /\{\{|\{%|\}\}|%\}/.test(v) && t !== 'liquid') {
    if (ctx === 'default') return;
    const r = checkDynamic(file, where, s, v);
    if (r === 'skip') return;
    v = r; // value with each valid source replaced by a placeholder, checked as plain text below
  }
  switch (t) {
    case 'checkbox': if (typeof v !== 'boolean') E(file, where, `checkbox must be true/false, got ${JSON.stringify(v)}`); break;
    case 'number': if (typeof v !== 'number' && v !== '') E(file, where, `number must be numeric, got ${JSON.stringify(v)}`); break;
    case 'range': {
      if (typeof v !== 'number') { E(file, where, `range must be numeric, got ${JSON.stringify(v)}`); break; }
      if (v < s.min || v > s.max) (ctx === 'default' ? E : W)(file, where, `range ${v} outside ${s.min}..${s.max}`);
      const step = s.step ?? 1; const n = (v - s.min) / step;
      // Shopify rejects stored values too: "Setting 'x' must be a step in the range" (seen on templates/page.deck-type.json)
      if (Math.abs(n - Math.round(n)) > 1e-6) E(file, where, `range ${v} not on step ${step} from ${s.min} (Shopify: must be a step in the range)`);
      break;
    }
    case 'select': case 'radio': {
      const vals = (s.options || []).map((o) => o.value);
      if (!vals.includes(v)) (ctx === 'default' ? E : W)(file, where, `${t} value ${JSON.stringify(v)} not in options ${JSON.stringify(vals)}${vals.includes(String(v)) ? ' (number given, options are strings)' : ''}`);
      break;
    }
    case 'text_alignment': if (!['left', 'center', 'right'].includes(v)) E(file, where, `text_alignment ${JSON.stringify(v)}`); break;
    case 'richtext': { const r = checkRichtext(v); if (r) E(file, where, `richtext: ${r}`); break; }
    case 'inline_richtext': { const r = checkInlineRich(v); if (r) E(file, where, `inline_richtext: ${r}`); break; }
    case 'text': case 'textarea': case 'html': case 'liquid':
      if (typeof v !== 'string') E(file, where, `${t} must be a string`); break;
    case 'image_picker':
      if (typeof v !== 'string' || (v && !/^shopify:\/\/shop_images\/.+/.test(v))) E(file, where, `image_picker must be "shopify://shop_images/..." or empty, got ${JSON.stringify(v)}`); break;
    case 'video':
      if (typeof v !== 'string' || (v && !/^shopify:\/\/files\/videos\/.+/.test(v))) E(file, where, `video must be "shopify://files/videos/..." or empty, got ${JSON.stringify(v)}`); break;
    case 'video_url':
      if (typeof v !== 'string' || (v && !/^https?:\/\/(www\.)?(youtube\.com|youtu\.be|vimeo\.com|player\.vimeo\.com)\//.test(v))) E(file, where, `video_url must be a YouTube/Vimeo URL, got ${JSON.stringify(v)}`); break;
    case 'url':
      if (!isUrlValue(v)) E(file, where, `url must be absolute, shopify://, /relative or #anchor, got ${JSON.stringify(v)}`); break;
    case 'color':
      if (typeof v !== 'string' || (v && !/^(#[0-9a-fA-F]{3,8}|rgba?\(.*\)|transparent)$/.test(v))) E(file, where, `color ${JSON.stringify(v)}`); break;
    case 'collection': case 'product': case 'page': case 'blog': case 'article': case 'link_list': case 'metaobject':
      if (typeof v !== 'string' || /\s|\//.test(v)) E(file, where, `${t} must be a handle string, got ${JSON.stringify(v)}`); break;
    case 'collection_list': case 'product_list': case 'metaobject_list': case 'article_list': case 'blog_list':
      if (!Array.isArray(v) || v.some((x) => typeof x !== 'string')) E(file, where, `${t} must be an array of handles`);
      else if (s.limit && v.length > s.limit) E(file, where, `${t} has ${v.length} > limit ${s.limit}`);
      break;
    case 'color_scheme':
      if (schemes.size && !schemes.has(v)) E(file, where, `color_scheme ${JSON.stringify(v)} not in settings_data color_schemes [${[...schemes].join(', ')}]`); break;
    default: break;
  }
}

// ---------- schema checks ----------
function checkDefault(file, where, s) {
  if (!('default' in s)) {
    if (s.type === 'range') E(file, where, 'range requires a default');
    if (s.type === 'font_picker') E(file, where, 'font_picker requires a default');
    return;
  }
  const v = s.default; const t = s.type;
  if (NO_DEFAULT.has(t)) { E(file, where, `${t} does not support a default`); return; }
  if (t === 'url' && !['/', '/collections', '/collections/all'].includes(v)) { E(file, where, `url default must be "/", "/collections" or "/collections/all", got ${JSON.stringify(v)}`); return; }
  if (t === 'link_list' && !['main-menu', 'footer'].includes(v)) W(file, where, `link_list default documented as main-menu/footer, got ${JSON.stringify(v)} (Dawn ships others)`);
  checkValue(file, where, s, v, 'default');
}
function checkSettingsList(file, where, settings) {
  const ids = new Map();
  for (const [i, s] of (settings || []).entries()) {
    const w = `${where}.settings[${s.id ?? i}]`;
    if (!s || typeof s !== 'object') { E(file, w, 'setting is not an object'); continue; }
    if (SIDEBAR_TYPES.has(s.type)) { if (!s.content) E(file, w, `${s.type} requires content`); tKey(file, w, s.content); continue; }
    if (!INPUT_TYPES.has(s.type)) { E(file, w, `unknown setting type "${s.type}"`); continue; }
    if (!s.id) { E(file, w, 'input setting without id'); continue; }
    if (!/^[A-Za-z0-9_-]+$/.test(s.id)) E(file, w, `invalid id "${s.id}"`);
    if (ids.has(s.id)) E(file, w, `duplicate setting id "${s.id}"`);
    ids.set(s.id, s);
    if (!s.label && s.type !== 'color_scheme_group') E(file, w, 'missing label');
    tKey(file, w, s.label); tKey(file, w, s.info);
    // Shopify: "setting with id="X" info is too long (max 500 characters)".
    if (typeof s.info === 'string' && !s.info.startsWith('t:') && [...s.info].length > 500) E(file, w, `info is ${[...s.info].length} characters (Shopify max 500)`);
    if (s.type === 'select' || s.type === 'radio') {
      if (!Array.isArray(s.options) || !s.options.length) E(file, w, `${s.type} needs options`);
      else {
        const vs = s.options.map((o) => o.value);
        if (new Set(vs).size !== vs.length) E(file, w, 'duplicate option values');
        s.options.forEach((o) => { if (typeof o.value !== 'string') E(file, w, `option value must be a string (${JSON.stringify(o.value)})`); if (!o.label) E(file, w, 'option without label'); tKey(file, w, o.label); });
      }
    }
    if (s.type === 'range') {
      for (const k of ['min', 'max', 'step']) if (k in s && typeof s[k] !== 'number') E(file, w, `range ${k} must be a number`);
      if (typeof s.min !== 'number' || typeof s.max !== 'number') E(file, w, 'range requires numeric min and max');
      else {
        const steps = (s.max - s.min) / (s.step ?? 1) + 1;
        if (steps > 101) E(file, w, `range has ${steps} steps (max 101)`);
        if (s.max <= s.min) E(file, w, 'range max must exceed min');
      }
    }
    if (s.type === 'video_url' && !Array.isArray(s.accept)) E(file, w, 'video_url requires accept');
    if ((s.type === 'collection_list' || s.type === 'product_list') && s.limit > 50) E(file, w, 'limit max 50');
    checkDefault(file, w, s);
  }
  // Shopify upsert error: "Invalid schema: setting link_list type can only be inserted once in the settings."
  const linkLists = (settings || []).filter((s) => s && s.type === 'link_list');
  if (linkLists.length > 1) E(file, where, `${linkLists.length} link_list settings (${linkLists.map((s) => s.id).join(', ')}): Shopify allows one link_list per settings list ("setting link_list type can only be inserted once in the settings")`);
  return ids;
}

const sections = new Map(); // name -> schema
for (const f of ls('sections').filter((x) => x.endsWith('.liquid'))) {
  const file = 'sections/' + f; const src = rd(file);
  const m = src.match(/\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/);
  if (!m) { sections.set(f.replace(/\.liquid$/, ''), { settings: [], blocks: [], _file: file, _noschema: true }); continue; }
  let sc; try { sc = JSON.parse(m[1]); } catch (e) { E(file, 'schema', `schema JSON error: ${e.message}`); continue; }
  sc._file = file;
  if (!sc.name) E(file, 'schema', 'missing name');
  else if (!String(sc.name).startsWith('t:') && sc.name.length > 25) E(file, 'schema', `name "${sc.name}" longer than 25 characters`);
  tKey(file, 'schema.name', sc.name);
  sc._ids = checkSettingsList(file, 'schema', sc.settings);
  if (sc._ids.size > 40) W(file, 'schema', `${sc._ids.size} settings with an id (theme-check ExcessiveSettingsCount max 40; not an upload error)`);
  if (sc.max_blocks != null && (typeof sc.max_blocks !== 'number' || sc.max_blocks > 50)) E(file, 'schema', `max_blocks ${sc.max_blocks} (max 50)`);
  const btypes = new Set();
  sc._blocks = new Map();
  for (const b of sc.blocks || []) {
    const w = `block[${b.type}]`;
    if (!b.type) { E(file, w, 'block without type'); continue; }
    if (btypes.has(b.type)) E(file, w, 'duplicate block type');
    btypes.add(b.type);
    if (b.type === '@app' || b.type === '@theme') { sc._blocks.set(b.type, b); continue; }
    if (!b.name) E(file, w, 'block without name');
    else if (!String(b.name).startsWith('t:') && b.name.length > 25) E(file, w, `block name "${b.name}" longer than 25 characters`);
    tKey(file, w, b.name);
    b._ids = checkSettingsList(file, w, b.settings);
    sc._blocks.set(b.type, b);
  }
  // presets / default validated like template data
  for (const [pi, p] of (sc.presets || []).entries()) {
    if (!p.name) E(file, `preset[${pi}]`, 'preset without name');
    tKey(file, `preset[${pi}]`, p.name);
    dsContext = { kind: 'preset' };
    checkInstance(file, `preset[${p.name}]`, sc, { settings: p.settings, blocks: arrBlocks(p.blocks) }, true);
    dsContext = null;
  }
  if (sc.default) { dsContext = { kind: 'preset' }; checkInstance(file, 'schema.default', sc, { settings: sc.default.settings, blocks: arrBlocks(sc.default.blocks) }, true); dsContext = null; }
  if (sc.presets && sc.enabled_on && sc.disabled_on) E(file, 'schema', 'enabled_on and disabled_on are mutually exclusive');
  sections.set(f.replace(/\.liquid$/, ''), sc);
}
function arrBlocks(b) {
  if (!b) return undefined;
  if (Array.isArray(b)) return Object.fromEntries(b.map((x, i) => [`b${i}`, x]));
  return b;
}

// ---------- instance (template section / preset) ----------
function checkInstance(file, where, sc, inst, isPreset = false) {
  if (!sc) return;
  for (const [k, v] of Object.entries(inst.settings || {})) {
    const s = sc._ids?.get(k);
    if (!s) { W(file, `${where}.settings.${k}`, `unknown setting id "${k}" (not in ${sc._file})`); continue; }
    checkValue(file, `${where}.settings.${k}`, s, v, 'value');
  }
  const blocks = inst.blocks || {};
  const n = Object.keys(blocks).length;
  const max = sc.max_blocks ?? 50;
  if (n > max) E(file, where, `${n} blocks > max_blocks ${max}`);
  const counts = {};
  for (const [bid, b] of Object.entries(blocks)) {
    const w = `${where}.blocks.${bid}`;
    if (!b || !b.type) { E(file, w, 'block without type'); continue; }
    if (b.type.startsWith('shopify://apps/')) {
      if (!sc._blocks?.has('@app')) E(file, w, `app block "${b.type}" but section has no @app block`);
      continue;
    }
    const bs = sc._blocks?.get(b.type);
    if (!bs) { E(file, w, `unknown block type "${b.type}" (not in ${sc._file})`); continue; }
    counts[b.type] = (counts[b.type] || 0) + 1;
    if (bs.limit && counts[b.type] > bs.limit) E(file, w, `block type "${b.type}" over its limit ${bs.limit}`);
    for (const [k, v] of Object.entries(b.settings || {})) {
      const s = bs._ids?.get(k);
      if (!s) { W(file, `${w}.settings.${k}`, `unknown block setting id "${k}" (block ${b.type})`); continue; }
      checkValue(file, `${w}.settings.${k}`, s, v, 'value');
    }
    if (b.blocks && Object.keys(b.blocks).length) E(file, w, 'nested blocks not supported by this section');
  }
  if (!isPreset && inst.block_order) {
    const ids = new Set(Object.keys(blocks));
    for (const id of inst.block_order) if (!ids.has(id)) E(file, where, `block_order lists unknown block "${id}"`);
    if (inst.block_order.length !== new Set(inst.block_order).size) E(file, where, 'block_order has duplicates');
  }
}

// ---------- templates and section groups ----------
const jsonFiles = [
  ...ls('templates').filter((x) => x.endsWith('.json')).map((x) => 'templates/' + x),
  ...ls('templates/customers').filter((x) => x.endsWith('.json')).map((x) => 'templates/customers/' + x),
  ...ls('sections').filter((x) => x.endsWith('.json')).map((x) => 'sections/' + x),
];
let blockTotal = 0;
for (const file of jsonFiles) {
  const d = parseJSON(file); if (!d) continue;
  const isGroup = file.startsWith('sections/');
  const groupType = isGroup ? d.type : null;
  dsContext = isGroup ? { kind: 'group' } : { kind: 'template', type: path.basename(file).split('.')[0] };
  if (isGroup && !d.name) E(file, '', 'section group without name');
  if (isGroup && !/^(header|footer|aside|custom\.[a-z0-9_-]+)$/.test(d.type || '')) E(file, '', `invalid group type ${JSON.stringify(d.type)}`);
  if (!isGroup && d.layout !== undefined && d.layout !== false && !fs.existsSync(path.join(root, 'layout', d.layout + '.liquid'))) E(file, '', `layout "${d.layout}" not found`);
  const secs = d.sections || {};
  const ids = Object.keys(secs);
  if (ids.length > 25) E(file, '', `${ids.length} sections (max 25)`);
  const order = d.order || [];
  for (const id of order) if (!secs[id]) E(file, 'order', `order lists missing section "${id}"`);
  // Shopify rejects the file: "Section id 'X' must exist in order" (every section, main included).
  for (const id of ids) if (!order.includes(id)) E(file, 'order', `section "${id}" not in order (Shopify: "Section id '${id}' must exist in order")`);
  if (order.length !== new Set(order).size) E(file, 'order', 'order has duplicates');
  blockTotal = 0;
  for (const [id, s] of Object.entries(secs)) {
    const w = `sections.${id}`;
    if (!/^[A-Za-z0-9_-]+$/.test(id)) E(file, w, 'invalid section id');
    if (!s.type) { E(file, w, 'section without type'); continue; }
    if (s.type.startsWith('shopify://apps/')) continue;
    if (s.type === 'apps' || s.type === '_blocks') { /* fine */ }
    const sc = sections.get(s.type);
    if (!sc) { E(file, w, `section type "${s.type}" does not exist`); continue; }
    if (s.disabled !== undefined && typeof s.disabled !== 'boolean') E(file, w, 'disabled must be boolean');
    // enabled_on / disabled_on
    const tmplType = isGroup ? null : path.basename(file).split('.')[0];
    if (sc.enabled_on) {
      if (isGroup) { const g = sc.enabled_on.groups; if (g && !g.includes('*') && !g.includes(groupType) && !g.includes(groupType?.replace(/^custom\./, ''))) E(file, w, `section ${s.type} not enabled_on group ${groupType}`); if (!g) E(file, w, `section ${s.type} not enabled on groups`); }
      else { const t = sc.enabled_on.templates; if (!t || (!t.includes('*') && !t.includes(tmplType))) E(file, w, `section ${s.type} not enabled_on template ${tmplType}`); }
    }
    if (sc.disabled_on) {
      if (isGroup) { const g = sc.disabled_on.groups || []; if (g.includes('*') || g.includes(groupType)) E(file, w, `section ${s.type} disabled_on group ${groupType}`); }
      else { const t = sc.disabled_on.templates || []; if (t.includes('*') || t.includes(tmplType)) E(file, w, `section ${s.type} disabled_on template ${tmplType}`); }
    }
    checkInstance(file, w, sc, s);
    blockTotal += Object.keys(s.blocks || {}).length;
  }
  if (blockTotal > 1250) E(file, '', `${blockTotal} blocks (max 1250)`);
}

// settings_schema.json
const ss = parseJSON('config/settings_schema.json');
if (ss) {
  const all = new Map();
  for (const g of ss) {
    if (g.name === 'theme_info') continue;
    const ids = checkSettingsList('config/settings_schema.json', `[${g.name}]`, g.settings);
    for (const k of ids.keys()) { if (all.has(k)) E('config/settings_schema.json', `[${g.name}].${k}`, 'duplicate global setting id'); all.set(k, ids.get(k)); }
  }
  if (sd) {
    const cur = typeof sd.current === 'string' ? sd.presets?.[sd.current] : sd.current;
    for (const [k, v] of Object.entries(cur || {})) {
      if (k === 'sections' || k === 'content_for_index' || k === 'blocks') continue;
      const s = all.get(k);
      if (!s) { W('config/settings_data.json', k, `unknown global setting "${k}"`); continue; }
      if (s.type === 'color_scheme_group') continue;
      dsContext = { kind: 'global' };
      checkValue('config/settings_data.json', k, s, v, 'value');
      dsContext = null;
    }
  }
}

// static sections stored in settings_data (current.sections): same instance checks as templates
if (sd) {
  const cur = typeof sd.current === 'string' ? sd.presets?.[sd.current] : sd.current;
  for (const [id, inst] of Object.entries(cur?.sections || {})) {
    const sc = sections.get(inst?.type);
    if (!sc) { if (inst?.type && !inst.type.startsWith('shopify://')) W('config/settings_data.json', `sections.${id}`, `static section type "${inst.type}" not found`); continue; }
    dsContext = { kind: 'group' };
    checkInstance('config/settings_data.json', `sections.${id}`, sc, inst);
    dsContext = null;
  }
}

// color_scheme_group roles (Shopify: "Section N: setting with id=\"color_schemes\" role: background.gradient must refer to a
// definition with type: color_background"). Roles: text, background, primary_button, secondary_button, *_border,
// on_primary_button, on_secondary_button, links, icons. background / primary_button / secondary_button may be
// {solid, gradient}: solid -> a color definition, gradient -> a color_background definition; the rest -> a color definition.
if (ss) {
  ss.forEach((g, gi) => (g.settings || []).forEach((st) => {
    if (st.type !== 'color_scheme_group') return;
    const where = `Section ${gi + 1}: setting id="${st.id}"`;
    const defs = new Map((st.definition || []).filter((d) => d.id).map((d) => [d.id, d.type]));
    const role = st.role || {};
    const REQUIRED = ['text', 'background', 'primary_button', 'secondary_button', 'primary_button_border', 'secondary_button_border', 'on_primary_button', 'on_secondary_button', 'links', 'icons'];
    const GRADIENT_OK = new Set(['background', 'primary_button', 'secondary_button']);
    for (const k of REQUIRED) if (!(k in role)) E('config/settings_schema.json', where, `role.${k} is required`);
    const want = (key, ref, type) => {
      if (typeof ref !== 'string') { E('config/settings_schema.json', where, `role: ${key} must name a definition id`); return; }
      if (!defs.has(ref)) E('config/settings_schema.json', where, `role: ${key} refers to "${ref}", not a definition id`);
      else if (defs.get(ref) !== type) E('config/settings_schema.json', where, `role: ${key} must refer to a definition with type: ${type} ("${ref}" is ${defs.get(ref)})`);
    };
    for (const [k, v] of Object.entries(role)) {
      if (v && typeof v === 'object') {
        if (!GRADIENT_OK.has(k)) { E('config/settings_schema.json', where, `role: ${k} cannot have solid/gradient`); continue; }
        if ('solid' in v) want(`${k}.solid`, v.solid, 'color'); else E('config/settings_schema.json', where, `role: ${k} needs solid`);
        if ('gradient' in v) want(`${k}.gradient`, v.gradient, 'color_background');
      } else want(k, v, 'color');
    }
  }));
}

// layouts: Shopify rejects a layout without {{ content_for_layout }} printed in <body> ("Missing {{content_for_layout}} in the
// body section of the template") and needs {{ content_for_header }} in <head>. Passing content_for_layout to a snippet
// does not count: print the literal output tag (a capture around it is fine).
for (const f of ls('layout').filter((x) => x.endsWith('.liquid'))) {
  const file = 'layout/' + f;
  const src = rd(file).replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, '').replace(/\{%-?\s*#[^%]*%\}/g, '');
  const body = src.slice(Math.max(0, src.search(/<body[\s>]/i)));
  const head = src.slice(0, Math.max(0, src.search(/<\/head>/i)));
  if (!/\{\{-?\s*content_for_layout\s*-?\}\}/.test(body)) E(file, '', 'Missing {{content_for_layout}} in the body section of the template (print the output tag itself, not only pass it to a snippet)');
  if (!/\{\{-?\s*content_for_header\s*-?\}\}/.test(head)) E(file, '', 'Missing {{content_for_header}} in the head section of the template');
}

// ---------- Liquid syntax Shopify's tokenizer rejects ----------
const liquidDirs = ['layout', 'sections', 'snippets', 'templates', 'blocks'];
for (const d of liquidDirs) for (const f of ls(d).filter((x) => x.endsWith('.liquid'))) {
  const file = `${d}/${f}`; const src = rd(file);
  // strip raw/comment bodies roughly
  const body = src.replace(/\{%-?\s*raw\s*-?%\}[\s\S]*?\{%-?\s*endraw\s*-?%\}/g, (m) => m.replace(/[^\n]/g, ' '));
  const tokRe = /\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}?/g;
  let m;
  while ((m = tokRe.exec(body))) {
    const t = m[0];
    if (t.startsWith('{{') && !t.endsWith('}}')) {
      const line = body.slice(0, m.index).split('\n').length;
      E(file, `line ${line}`, `output tag ends at a single "}" (a "}" inside {{ }} — Shopify's tokenizer stops there): ${t.slice(0, 80).replace(/\s+/g, ' ')}`);
    }
    if (t.startsWith('{{') && /\{\{[^}]*\{\{/.test(t)) {
      const line = body.slice(0, m.index).split('\n').length;
      E(file, `line ${line}`, 'nested "{{" inside an output tag');
    }
  }
  // tags in output, and unterminated {% (no closing %})
  const opens = (body.match(/\{%/g) || []).length; const closes = (body.match(/%\}/g) || []).length;
  if (opens !== closes) W(file, '', `{% count ${opens} vs %} count ${closes}`);
}

// ---------- report ----------
const errs = issues.filter((i) => i.sev === 'ERROR');
const warns = issues.filter((i) => i.sev === 'WARN');
if (asJson) console.log(JSON.stringify({ errors: errs.length, warnings: warns.length, issues }, null, 1));
else {
  const show = showWarn ? issues : errs;
  const byFile = {};
  for (const i of show) (byFile[i.file] ||= []).push(i);
  for (const [f, list] of Object.entries(byFile).sort()) {
    console.log(f);
    for (const i of list) console.log(`  ${i.sev === 'ERROR' ? 'E' : 'w'} ${i.where}: ${i.msg}`);
  }
  console.log(`\n${errs.length} error(s), ${warns.length} warning(s)${showWarn ? '' : ' (use --warn to list warnings)'}`);
}
process.exit(errs.length ? 1 : 0);
