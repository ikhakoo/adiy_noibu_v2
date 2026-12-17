// Shopify-like rendering of an OS 2.0 theme directory with liquidjs.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { Liquid, Tag, Hash, Value, Drop, Tokenizer, toValue, evalToken } from 'liquidjs';
import { Theme, readJson, preprocess } from './theme.mjs';
import { ColorDrop, FontDrop, ImageDrop, MetafieldDrop, fillImages } from './drops.mjs';
import { shopifyFilters, toJson, handleize } from './filters.mjs';
import { loadFixtures, buildGlobals, FIXTURES } from './data.mjs';
const strictMetaobjectSettings = () => process.env.SHOPIFY_STRICT_METAOBJECT_SETTINGS === '1';

const require = createRequire(import.meta.url);
const FONTSOURCE_DIRS = ['/home/user/wireframe/tools/node_modules/@fontsource', path.resolve(path.dirname(new URL(import.meta.url).pathname), '../node_modules/@fontsource')];
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

class TemplateDrop extends Drop {
  constructor(name, suffix, directory = null) { super(); this.name = name; this.suffix = suffix || null; this.directory = directory; }
  valueOf() { return this.suffix ? `${this.name}.${this.suffix}` : this.name; }
}

export class PreviewEngine {
  constructor({ themeDir, fixturesDir = FIXTURES, quiet = false } = {}) {
    this.theme = new Theme(themeDir);
    this.fixturesDir = fixturesDir;
    this.fx = loadFixtures(fixturesDir);
    this.quiet = quiet;
    this.warned = new Set();
    this.locale = this.theme.locale;
    this.shop = this.fx.shop.shop;
    this.parseCache = new Map();
  }
  warn(msg) { if (this.warned.has(msg)) return; this.warned.add(msg); if (!this.quiet) console.warn(`[preview] ${msg}`); }
  reload() { this.theme = new Theme(this.theme.dir); this.locale = this.theme.locale; this.parseCache.clear(); this.fx = loadFixtures(this.fixturesDir); this.shop = this.fx.shop.shop; }

  // ------------------------------------------------------------ translations
  translate(key, kw = {}) {
    let v = key.split('.').reduce((o, k) => (o == null ? o : o[k]), this.locale);
    if (v && typeof v === 'object' && 'count' in kw) {
      const n = Number(toValue(kw.count));
      v = (n === 0 && v.zero) || (n === 1 && v.one) || v.other || v.one;
    }
    if (typeof v !== 'string') { this.warn(`t: translation missing: en.${key}`); return `Translation missing: en.${key}`; }
    return v.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, k) => { const x = toValue(kw[k]); return x == null ? '' : String(x); });
  }

  // ------------------------------------------------------------ fonts
  fontDir(f) {
    for (const d of FONTSOURCE_DIRS) { const p = path.join(d, f.slug.toLowerCase()); if (fs.existsSync(path.join(p, 'files'))) return p; }
    return null;
  }
  fontFile(f) {
    const d = this.fontDir(f); if (!d) return null;
    const name = `${f.slug.toLowerCase()}-latin-${f.weight}-${f.style}.woff2`;
    return fs.existsSync(path.join(d, 'files', name)) ? name : null;
  }
  fontHasItalic(f) { const d = this.fontDir(f); return d ? fs.existsSync(path.join(d, 'files', `${f.slug.toLowerCase()}-latin-${f.weight}-italic.woff2`)) : true; }
  fontUrl(f) { if (!(f instanceof FontDrop)) return ''; const n = this.fontFile(f); return n ? `/__fonts/${f.slug.toLowerCase()}/${n}` : ''; }
  fontFace(f, kw = {}) {
    if (!(f instanceof FontDrop) || f['system?']) return '';
    const url = this.fontUrl(f);
    if (!url) this.warn(`font_face: no local files for "${f.family}" (only @fontsource families are served); using local()`);
    return `@font-face {\n  font-family: ${JSON.stringify(f.family)};\n  font-weight: ${f.weight};\n  font-style: ${f.style};\n  font-display: ${kw.font_display || 'auto'};\n  src: ${url ? `url("${url}") format("woff2")` : `local(${JSON.stringify(f.family)})`};\n}`;
  }

  // ------------------------------------------------------------ settings
  mapUrl(v) {
    if (typeof v !== 'string' || !v) return v || null;
    if (v.startsWith('shopify://')) {
      const p = v.slice(10);
      if (p.startsWith('shop_images/') || p.startsWith('files/')) return `/files/${p.split('/').pop()}`;
      return '/' + p;
    }
    return v;
  }
  imageFromSetting(v) {
    if (!v) return null;
    if (v instanceof ImageDrop) return v;
    if (typeof v === 'object') return new ImageDrop(v);
    const name = String(v).split('/').pop();
    const known = this.fx.shop.images?.[name];
    return new ImageDrop({ src: v, alt: '', width: known?.width || 1600, height: known?.height || 900 });
  }
  // Dynamic sources ("{{ page.metafields.ns.key.value }}", "{{ product.metafields.x.y | metafield_tag }}"): object-typed settings
  // get the referenced object/list itself (Shopify binds the metafield value), text settings get the rendered string.
  async dynamicSource(type, v, ctx) {
    const OBJ = new Set(['metaobject', 'metaobject_list', 'product', 'product_list', 'collection', 'collection_list', 'page', 'page_list', 'blog', 'article', 'article_list', 'image_picker', 'video', 'link_list', 'number', 'range', 'checkbox', 'color']);
    const m = v.match(/^\s*\{\{-?\s*([^|{}]+?)\s*-?\}\}\s*$/);
    if (!m || !OBJ.has(type)) return this.renderString(v, ctx);
    let out;
    try { out = await ctx.liquid.evalValue(m[1], { ...ctx.globals, ...(ctx.scope || {}) }); }
    catch (e) { this.warn(`dynamic source ${v.trim()} failed: ${e.message.split('\n')[0]}`); return null; }
    if (out instanceof MetafieldDrop) out = out.value;
    if (out == null || out === '') return null;
    if (type.endsWith('_list')) return Array.isArray(out) ? out : [out];
    if (type === 'image_picker') return out instanceof ImageDrop ? out : this.imageFromSetting(out);
    if (type === 'checkbox') return !!out;
    if (type === 'number' || type === 'range') return Number(out);
    return out;
  }
  // Empty image settings get a grey placeholder at a plausible aspect ratio (the live store has photos there), so screenshots
  // compare with the wireframe's grey photos. Not for logos/icons. PREVIEW_FILL_IMAGES=0 turns this off.
  placeholderFor(id, label) {
    if (!fillImages() || /logo|icon|favicon|badge|payment|flag|signature|svg|mobile|overlay|pattern|texture|swatch/i.test(id)) return null;
    const [w, h] = /hero|banner|background|bg|cover|slide|wide/i.test(id) ? [1920, 1080] : /avatar|author|portrait|headshot|profile/i.test(id) ? [600, 600] : /poster|story|reel|vertical/i.test(id) ? [720, 1280] : [1600, 1200];
    return new ImageDrop({ src: `placeholder-${id}`, width: w, height: h, alt: label || '' });
  }
  async convert(type, v, ctx) {
    const G = ctx.G;
    if (v === undefined) return undefined;
    if (typeof v === 'string' && v.includes('{{') && type !== 'liquid') return this.dynamicSource(type, v, ctx);
    switch (type) {
      case 'color': return v ? ColorDrop.from(v) : null;
      case 'font_picker': return v ? new FontDrop(v) : null;
      case 'image_picker': return this.imageFromSetting(v);
      case 'video': { if (!v) return null; const im = new ImageDrop({ src: v, alt: '', width: 1280, height: 720 }); return { id: 1, media_type: 'video', alt: '', aspect_ratio: 1.778, sources: [{ url: this.mapUrl(v), mime_type: 'video/mp4', format: 'mp4', width: 1280, height: 720 }], preview_image: im }; }
      case 'video_url': { if (!v) return null; const yt = String(v).match(/(?:youtu\.be\/|v=)([\w-]+)/); const vm = String(v).match(/vimeo\.com\/(\d+)/); return { type: yt ? 'youtube' : vm ? 'vimeo' : 'unknown', id: yt?.[1] || vm?.[1] || '', valueOf() { return v; } }; }
      case 'url': return this.mapUrl(v);
      case 'link_list': return v ? (G.linklists[v] ?? (this.warn(`link_list "${v}" not in fixtures/linklists.json`), null)) : null;
      case 'collection': return v ? (G.collectionsMap[v] ?? (this.warn(`collection "${v}" not in fixtures`), null)) : null;
      case 'collection_list': return (v || []).map(h => G.collectionsMap[h]).filter(Boolean);
      case 'product': return v ? (G.all_products[v] ?? (this.warn(`product "${v}" not in fixtures`), null)) : null;
      case 'product_list': return (v || []).map(h => G.all_products[h]).filter(Boolean);
      case 'page': return v ? G.pagesMap[v] ?? null : null;
      case 'page_list': return (v || []).map(h => G.pagesMap[h]).filter(Boolean);
      case 'blog': return v ? G.blogsMap[v] ?? null : null;
      case 'article': return v ? G.articles.find(a => a.handle === String(v).split('/').pop()) ?? null : null;
      case 'article_list': return (v || []).map(h => G.articles.find(a => a.handle === String(h).split('/').pop())).filter(Boolean);
      // Shopify resolves metaobject(_list) values only when saved through the theme editor: values written into template JSON
      // by hand ("type.handle" or "gid://shopify/Metaobject/N") render blank there. SHOPIFY_STRICT_METAOBJECT_SETTINGS=1 does the same here
      // (dynamic sources "{{ … }}" above and metaobjects.<type>[handle] lookups keep working).
      case 'metaobject': if (strictMetaobjectSettings()) return null; return v ? G.metaobjects[String(v).split('.')[0]]?.[String(v).split('.').pop()] ?? null : null;
      case 'metaobject_list': if (strictMetaobjectSettings()) return []; return (v || []).map(x => G.metaobjects[String(x).split('.')[0]]?.[String(x).split('.').pop()]).filter(Boolean);
      case 'number': case 'range': return v === '' || v == null ? null : Number(v);
      case 'checkbox': return !!v;
      case 'liquid': return v ? await this.renderString(v, ctx) : '';
      default: return v;
    }
  }
  async renderString(src, ctx) {
    try { return await ctx.liquid.parseAndRender(src, ctx.scope || {}, { globals: ctx.globals }); }
    catch (e) { this.warn(`setting render failed: ${e.message.split('\n')[0]}`); return src; }
  }
  async convertSettings(values = {}, defs = [], ctx, { fill = false } = {}) {
    const out = {}; const types = {};
    for (const d of defs) {
      if (!d.id) continue; types[d.id] = d.type;
      if (d.type === 'color_scheme_group') continue;
      if (values[d.id] === undefined && d.default !== undefined) out[d.id] = this.theme.tSchema(d.default);
    }
    for (const [k, v] of Object.entries(values)) out[k] = typeof v === 'string' ? this.theme.tSchema(v) : v;
    for (const k of Object.keys(out)) { const t = types[k]; out[k] = await this.convert(t, out[k], ctx); if (out[k] === undefined) out[k] = null; }
    // primary photo slots (image, image_1, hero_image, background_image, *_image) or any picker whose *_alt is filled in
    if (fill) for (const d of defs) {
      if (d.type !== 'image_picker' || !d.id || out[d.id] != null) continue;
      const alt = values[`${d.id}_alt`] ?? values[d.id.replace(/image/, 'alt')];
      if (!(alt || /^(image|image_\d|image_desktop|photo|picture|media|[a-z]+_image)$/.test(d.id))) continue;
      const ph = this.placeholderFor(d.id, typeof alt === 'string' && !alt.includes('{{') ? alt : ''); if (ph) out[d.id] = ph;
    }
    return out;
  }
  async globalSettings(ctx) {
    const { values, types, current } = this.theme.rawSettings();
    const defs = Object.values(types);
    const s = await this.convertSettings(values, defs, ctx);
    const csDef = defs.find(d => d.type === 'color_scheme_group');
    if (csDef) {
      const raw = current[csDef.id] || values[csDef.id] || {};
      const list = [];
      for (const [id, sc] of Object.entries(raw)) {
        const st = await this.convertSettings(sc.settings || {}, csDef.definition || [], ctx);
        const scheme = { id, settings: st, valueOf() { return id; } };
        list.push(scheme); list[id] = scheme;
      }
      s[csDef.id] = list;
    }
    return s;
  }

  // ------------------------------------------------------------ section objects
  async buildBlocks(data, schemaBlocks, ctx, sectionId) {
    const order = data.block_order || Object.keys(data.blocks || {});
    const out = [];
    for (const key of order) {
      const b = data.blocks?.[key]; if (!b || b.disabled) continue;
      if (String(b.type).startsWith('@app')) continue;
      let def = (schemaBlocks || []).find(x => x.type === b.type);
      if (!def && this.theme.exists('blocks', `${b.type}.liquid`)) def = this.theme.blockSchema(b.type);
      if (!def && !(schemaBlocks || []).length) this.warn(`block type "${b.type}" has no schema`);
      const settings = await this.convertSettings(b.settings || {}, def?.settings || [], ctx, { fill: true });
      const block = { id: key, type: b.type, settings, shopify_attributes: '', static: !!b.static, name: this.theme.tSchema(b.name || def?.name || b.type) };
      if (b.blocks) block.blocks = await this.buildBlocks(b, def?.blocks || this.theme.blockSchema(b.type).blocks, ctx, sectionId);
      out.push(block);
    }
    return out;
  }
  async buildSection(type, key, data, ctx, idPrefix) {
    const schema = this.theme.sectionSchema(type);
    if (schema._error) this.warn(`sections/${type}.liquid: bad {% schema %} JSON (${schema._error})`);
    const settings = await this.convertSettings(data.settings || {}, schema.settings || [], ctx, { fill: true });
    const blocks = await this.buildBlocks(data, schema.blocks, ctx, key);
    const id = idPrefix ? `${idPrefix}__${key}` : key;
    return { id, type, key, settings, blocks, block_order: blocks.map(b => b.id), location: ctx.location || 'template', index: ctx.index ?? null, index0: ctx.index != null ? ctx.index - 1 : null, name: this.theme.tSchema(schema.name || type), schema };
  }
  parseFile(liquid, rel) {
    const f = this.theme.p(rel);
    let st; try { st = fs.statSync(f); } catch { return null; }
    const k = `${f}:${st.mtimeMs}`;
    if (!this.parseCache.has(k)) this.parseCache.set(k, liquid.parse(preprocess(fs.readFileSync(f, 'utf8')).src, f));
    return this.parseCache.get(k);
  }
  async renderSection(type, key, data, ctx, { idPrefix, groupClass } = {}) {
    const file = `sections/${type}.liquid`;
    if (!this.theme.exists(file)) { this.warn(`missing section file ${file}`); return `<!-- preview: missing ${file} -->`; }
    let html, section;
    try {
      section = await this.buildSection(type, key, data, ctx, idPrefix);
      const tpl = this.parseFile(ctx.liquid, file);
      html = await ctx.liquid.render(tpl, { section }, { globals: { ...ctx.globals, section } }); // Shopify exposes `section` inside {% render %}ed snippets
    } catch (e) {
      this.warn(`render error in ${file}: ${e.message.split('\n')[0]}`);
      html = `<!-- preview: render error in ${file}: ${esc(e.message.split('\n')[0])} -->`;
    }
    const schema = this.theme.sectionSchema(type);
    const tag = schema.tag || 'div';
    const id = section?.id || key;
    return `<${tag} id="shopify-section-${esc(id)}" class="shopify-section${groupClass ? ' ' + groupClass : ''}${schema.class ? ' ' + esc(schema.class) : ''}">${html}</${tag}>`;
  }
  async renderGroup(name, ctx) {
    const f = `sections/${name}.json`;
    if (!this.theme.exists(f)) { this.warn(`missing section group ${f}`); return ''; }
    const g = readJson(this.theme.p(f));
    const order = g.order || Object.keys(g.sections || {});
    const parts = [];
    let i = 0;
    for (const key of order) {
      const s = g.sections[key]; if (!s || s.disabled) continue;
      parts.push(await this.renderSection(s.type, key, s, { ...ctx, location: name, index: ++i }, { idPrefix: `sections--preview`, groupClass: `shopify-section-group-${name}` }));
    }
    return parts.join('\n');
  }
  async renderStatic(name, ctx) {
    const cur = this.theme.rawSettings().current;
    const data = cur.sections?.[name] || this.theme.sectionSchema(name).default || {};
    return this.renderSection(name, name, { ...data, blocks: data.blocks && !Array.isArray(data.blocks) ? data.blocks : Object.fromEntries((data.blocks || []).map((b, i) => [`${name}-${i}`, b])) }, { ...ctx, location: 'static' });
  }

  // ------------------------------------------------------------ liquid instance with Shopify tags / filters
  createLiquid(state) {
    const engine = this;
    const theme = this.theme;
    const fsImpl = {
      exists: async () => true, existsSync: () => true, contains: () => true, dirname: path.dirname, sep: path.sep,
      resolve: (root, file, ext) => path.resolve(root, file.endsWith(ext) ? file : file + ext),
      readFileSync: (f) => { if (!fs.existsSync(f)) { engine.warn(`missing file ${path.relative(theme.dir, f)}`); return `<!-- preview: missing ${esc(path.relative(theme.dir, f))} -->`; } return preprocess(fs.readFileSync(f, 'utf8')).src; },
      readFile: async (f) => fsImpl.readFileSync(f),
    };
    const liquid = new Liquid({ root: [theme.dir], partials: [theme.p('snippets')], layouts: [theme.p('layout')], extname: '.liquid', fs: fsImpl, ownPropertyOnly: false, strictFilters: false, strictVariables: false, cache: false, dateFormat: '%B %d, %Y' });
    liquid.preview = { engine, state };

    // filters (kw args -> trailing object)
    const F = shopifyFilters(this);
    for (const [name, fn] of Object.entries(F)) {
      liquid.registerFilter(name, function (value, ...args) {
        const pos = [], kw = {};
        args.forEach((a, i) => { if (Array.isArray(this.token.args[i])) kw[a[0]] = a[1]; else pos.push(a); });
        while (pos.length < fn.length - 2) pos.push(undefined);
        try { return fn.call(this, value, ...pos, kw); } catch (e) { engine.warn(`filter ${name} failed: ${e.message}`); return value; }
      });
    }
    const filters = liquid.filters;
    liquid.filters = new Proxy(filters, { get(t, k) { if (typeof k === 'string' && !(k in t)) { engine.warn(`unknown filter "${k}" (passed through)`); return (v) => v; } return t[k]; } });

    // tags
    const readArg = (tok) => { tok.skipBlank(); const v = tok.readValue(); tok.skipBlank(); if (tok.peek() === ',') tok.advance(); return v; };
    class SectionTag extends Tag {
      constructor(t, r, l) { super(t, r, l); this.v = readArg(this.tokenizer); }
      *render(ctx, em) { const name = yield evalToken(this.v, ctx); em.write(yield engine.renderStatic(String(name), state)); }
    }
    class SectionsTag extends Tag {
      constructor(t, r, l) { super(t, r, l); this.v = readArg(this.tokenizer); }
      *render(ctx, em) { const name = yield evalToken(this.v, ctx); em.write(yield engine.renderGroup(String(name), state)); }
    }
    const blockTag = (name, open, close) => class extends Tag {
      constructor(t, remain, l, parser) {
        super(t, remain, l); this.tpls = []; this.args = t.args;
        const stream = parser.parseStream(remain).on(`tag:end${name}`, () => stream.stop()).on('template', (x) => this.tpls.push(x)).on('end', () => { throw new Error(`tag ${t.getText()} not closed`); });
        stream.start();
      }
      *render(ctx, em) { em.write(open); yield this.liquid.renderer.renderTemplates(this.tpls, ctx, em); em.write(close); }
    };
    liquid.registerTag('style', blockTag('style', '<style data-shopify>', '</style>'));
    liquid.registerTag('section', SectionTag);
    liquid.registerTag('sections', SectionsTag);
    liquid.registerTag('layout', class extends Tag {
      constructor(t, r, l) { super(t, r, l); this.arg = t.args.trim(); }
      *render(ctx) { const a = this.arg; state.layout = a === 'none' ? false : a.replace(/^['"]|['"]$/g, ''); }
    });
    liquid.registerTag('form', class extends Tag {
      constructor(t, remain, l, parser) {
        super(t, remain, l); this.tpls = [];
        const tok = this.tokenizer;
        this.type = readArg(tok);
        const rest = tok.input.slice(tok.p, tok.N);
        if (rest.trim() && !/^\s*[\w-]+\s*:/.test(rest)) this.obj = readArg(tok);
        this.hash = new Hash(tok);
        const stream = parser.parseStream(remain).on('tag:endform', () => stream.stop()).on('template', (x) => this.tpls.push(x)).on('end', () => { throw new Error('form not closed'); });
        stream.start();
      }
      *render(ctx, em) {
        const type = String(yield evalToken(this.type, ctx));
        const obj = this.obj ? yield evalToken(this.obj, ctx) : null;
        const h = yield this.hash.render(ctx);
        const ACT = { product: '/cart/add', cart: '/cart', contact: '/contact#contact_form', customer: '/contact#contact_form', localization: '/localization', new_comment: obj?.url ? `${obj.url}/comments` : '/comments', customer_login: '/account/login', create_customer: '/account', recover_customer_password: '/account/recover', reset_customer_password: '/account/reset', activate_customer_password: '/account/activate', guest_login: '/account/login', customer_address: '/account/addresses', storefront_password: '/password', currency: '/cart/update' };
        const id = h.id ?? ({ product: `product_form_${obj?.id ?? ''}`, contact: 'contact_form', customer: 'contact_form', localization: 'localization_form', customer_login: 'customer_login', create_customer: 'create_customer', new_comment: 'comment_form', storefront_password: 'login_form' }[type]);
        const attrs = { method: 'post', action: h.return_to && type === 'product' ? ACT[type] : ACT[type] || `/${type}`, id, 'accept-charset': 'UTF-8', class: h.class, enctype: type === 'product' ? 'multipart/form-data' : undefined };
        for (const [k, v] of Object.entries(h)) if (!['id', 'class', 'return_to'].includes(k) && v != null) attrs[k] = v;
        em.write(`<form${Object.entries(attrs).filter(([, v]) => v != null && v !== '').map(([k, v]) => ` ${k}="${esc(toValue(v))}"`).join('')}><input type="hidden" name="form_type" value="${esc(type)}" /><input type="hidden" name="utf8" value="✓" />`);
        if (h.return_to) em.write(`<input type="hidden" name="return_to" value="${esc(h.return_to)}" />`);
        ctx.push({ form: { errors: null, 'posted_successfully?': false, posted_successfully: false, id, email: '', body: '', name: '', phone: '', set_as_default_checkbox: '', author: '', password_needed: false } });
        yield this.liquid.renderer.renderTemplates(this.tpls, ctx, em);
        ctx.pop();
        em.write('</form>');
      }
    });
    liquid.registerTag('paginate', class extends Tag {
      constructor(t, remain, l, parser) {
        super(t, remain, l); this.tpls = [];
        const m = t.args.match(/^\s*(.+?)\s+by\s+([^,\s]+)(?:\s*,\s*window_size\s*:\s*(\S+))?\s*$/);
        if (!m) throw new Error(`bad paginate: ${t.args}`);
        this.expr = m[1].trim(); this.coll = new Value(this.expr, l); this.by = new Value(m[2], l); this.win = m[3] ? +m[3] : 3;
        const stream = parser.parseStream(remain).on('tag:endpaginate', () => stream.stop()).on('template', (x) => this.tpls.push(x)).on('end', () => { throw new Error('paginate not closed'); });
        stream.start();
      }
      *render(ctx, em) {
        const all = toValue(yield this.coll.value(ctx)) || [];
        const arr = Array.isArray(all) ? all : Array.from(all.values || all || []);
        const size = Math.max(1, Number(yield this.by.value(ctx)) || 50);
        const pages = Math.max(1, Math.ceil(arr.length / size));
        const cur = Math.min(pages, Math.max(1, Number(state.req.query?.page) || 1));
        const slice = arr.slice((cur - 1) * size, cur * size);
        const url = (n) => `${state.req.path}?page=${n}`;
        const parts = [];
        for (let n = 1; n <= pages; n++) {
          if (n === 1 || n === pages || Math.abs(n - cur) < this.win) parts.push({ title: n, url: url(n), is_link: n !== cur });
          else if (parts[parts.length - 1]?.title !== '&hellip;') parts.push({ title: '&hellip;', url: '', is_link: false });
        }
        const paginate = { current_page: cur, current_offset: (cur - 1) * size, items: arr.length, page_size: size, pages, parts, page_param: 'page',
          previous: cur > 1 ? { title: '&laquo; Previous', url: url(cur - 1), is_link: true } : null, next: cur < pages ? { title: 'Next &raquo;', url: url(cur + 1), is_link: true } : null };
        // replace the paginated collection for the body (Shopify pages it in place)
        const dot = this.expr.lastIndexOf('.');
        let restore = null;
        if (dot > 0) {
          const parent = toValue(yield new Value(this.expr.slice(0, dot), this.liquid).value(ctx)); const key = this.expr.slice(dot + 1);
          if (parent && typeof parent === 'object') {
            const own = Object.getOwnPropertyDescriptor(parent, key);
            Object.defineProperty(parent, key, { value: slice, configurable: true, writable: true, enumerable: true });
            restore = () => { if (own) Object.defineProperty(parent, key, own); else delete parent[key]; };
          }
        }
        ctx.push(dot > 0 ? { paginate } : { paginate, [this.expr]: slice });
        try { yield this.liquid.renderer.renderTemplates(this.tpls, ctx, em); } finally { ctx.pop(); restore && restore(); }
      }
    });
    liquid.registerTag('content_for', class extends Tag {
      constructor(t, r, l) { super(t, r, l); this.kind = readArg(this.tokenizer); this.hash = new Hash(this.tokenizer); }
      *render(ctx, em) {
        const kind = String(yield evalToken(this.kind, ctx));
        const h = yield this.hash.render(ctx);
        const section = ctx.getSync(['section']); const parent = ctx.getSync(['block']) || section;
        const renderBlock = function* (b) {
          const f = `blocks/${b.type}.liquid`;
          if (!theme.exists(f)) { engine.warn(`content_for: missing ${f}`); return; }
          const tpl = engine.parseFile(liquid, f);
          const c = ctx.spawn({ block: b, section, ...h });
          em.write(`<!-- block ${esc(b.id)} -->`);
          yield liquid.renderer.renderTemplates(tpl, c, em);
        };
        if (kind === 'blocks') { for (const b of parent?.blocks || []) if (!b.static) yield* renderBlock(b); }
        else if (kind === 'block') {
          let b = (parent?.blocks || []).find(x => x.id === h.id);
          if (!b) { const def = theme.blockSchema(h.type); b = { id: h.id, type: h.type, static: true, shopify_attributes: '', settings: yield engine.convertSettings({}, def.settings || [], state), blocks: [] }; }
          yield* renderBlock(b);
        } else engine.warn(`content_for '${kind}' not supported`);
      }
    });
    // anything else: warn once, render the body (block tags) or nothing
    const tags = liquid.tags;
    liquid.tags = new Proxy(tags, {
      get(t, k) {
        if (typeof k !== 'string' || k in t) return t[k];
        return class extends Tag {
          constructor(tok, remain, l, parser) {
            super(tok, remain, l); this.tpls = [];
            engine.warn(`unknown tag "${k}" (passed through)`);
            if (k.startsWith('end')) return;
            let depth = 0; let found = false;
            for (const x of remain) { if (x.name === k) depth++; if (x.name === `end${k}`) { if (depth === 0) { found = true; break; } depth--; } }
            if (!found) return;
            const stream = parser.parseStream(remain).on(`tag:end${k}`, () => stream.stop()).on('template', (x) => this.tpls.push(x));
            stream.start();
          }
          *render(ctx, em) { if (this.tpls.length) yield this.liquid.renderer.renderTemplates(this.tpls, ctx, em); }
        };
      },
    });
    return liquid;
  }

  // ------------------------------------------------------------ page render
  // opts: { type, suffix, path, query, product, collection, page, blog, article, cart, variant, status, pageType }
  async render(opts) {
    const req = { path: opts.path || '/', query: opts.query || {}, cart: opts.cart, product: opts.product, variant: opts.query?.variant };
    const G = buildGlobals(this.fx, req);
    const state = { req, layout: undefined, G };
    const liquid = this.createLiquid(state);
    state.liquid = liquid;
    const type = opts.type;
    const objects = {};
    if (opts.product) objects.product = G.all_products[opts.product] || null;
    if (opts.collection) objects.collection = G.collectionsMap[opts.collection] || null;
    if (opts.page) objects.page = G.pagesMap[opts.page] || null;
    if (opts.blog) objects.blog = G.blogsMap[opts.blog] || null;
    if (opts.article && objects.blog) objects.article = objects.blog.articles.find(a => a.handle === opts.article) || null;
    if (opts.search !== undefined) {
      const q = String(opts.search || '').toLowerCase(); const terms = q.split(/\s+/).filter(Boolean);
      const hit = (s) => terms.length && terms.every(t => String(s || '').toLowerCase().includes(t));
      const results = q ? [...G.products.filter(p => hit(p.title + ' ' + p.description)).map(p => Object.assign(p, { object_type: 'product' })), ...G.articles.filter(a => hit(a.title + ' ' + a.content)).map(a => Object.assign(a, { object_type: 'article' })), ...G.pages.filter(p => hit(p.title)).map(p => Object.assign(p, { object_type: 'page' }))] : [];
      objects.search = { performed: !!q, terms: opts.search || '', results, results_count: results.length, types: ['product', 'article', 'page'], filters: [], sort_options: [{ value: 'relevance', name: 'Relevance' }, { value: 'price-ascending', name: 'Price, low to high' }], sort_by: 'relevance', default_sort_by: 'relevance' };
    }
    const main = objects.product || objects.article || objects.collection || objects.page || objects.blog;
    const tplFile = this.theme.templatePath(type, opts.suffix);
    if (opts.suffix && tplFile && !path.basename(tplFile).startsWith(`${type}.${opts.suffix}.`)) this.warn(`template ${type}.${opts.suffix} not found; using ${path.basename(tplFile)}`);
    const suffix = tplFile && path.basename(tplFile).split('.').length > 2 ? path.basename(tplFile).split('.').slice(1, -1).join('.') : null;
    const ctx = { liquid, G };
    ctx.globals = {
      shop: G.shop, routes: G.routes, localization: G.localization, cart: G.cart, customer: G.customer, linklists: G.linklists, collections: G.collectionsMap,
      all_products: G.all_products, pages: G.pagesMap, blogs: G.blogsMap, articles: G.articlesMap, metaobjects: G.metaobjects, images: {},
      request: { page_type: opts.pageType || type, design_mode: false, visual_preview_mode: false, host: 'a-diy.com', origin: 'https://a-diy.com', path: req.path, locale: { iso_code: 'en', name: 'English', endonym_name: 'English', primary: true, root_url: '/' } },
      template: new TemplateDrop(type, suffix, tplFile && tplFile.includes('/customers/') ? 'customers' : null),
      page_title: main?.title || (type === 'index' ? this.shop.name : type === '404' ? 'Page not found' : type === 'cart' ? 'Your Shopping Cart' : type === 'search' ? 'Search' : this.shop.name),
      page_description: main ? String(main.description || main.excerpt || main.content || '').replace(/<[^>]+>/g, '').trim().slice(0, 160) || null : this.shop.description,
      canonical_url: `https://a-diy.com${req.path}`, current_page: Number(req.query.page) || 1, current_tags: null, handle: main?.handle || null,
      powered_by_link: '<a target="_blank" rel="nofollow" href="https://www.shopify.com">Powered by Shopify</a>', additional_checkout_buttons: false, content_for_additional_checkout_buttons: '',
      recommendations: { 'performed?': false, performed: false, products: [], products_count: 0, intent: 'related' }, predictive_search: { performed: false, resources: { products: [], articles: [], pages: [], collections: [], queries: [] }, terms: '' },
      scripts: [], now: new Date(), ...objects,
    };
    ctx.globals.settings = await this.globalSettings(ctx);
    ctx.globals.content_for_header = this.contentForHeader(type);
    Object.assign(state, ctx);

    // template
    let content = ''; let layout = 'theme'; let status = opts.status || 200;
    if (!tplFile) { this.warn(`no template for ${type}${opts.suffix ? '.' + opts.suffix : ''}`); content = `<!-- preview: no template ${type} -->`; }
    else if (tplFile.endsWith('.json')) {
      const t = readJson(tplFile);
      if (t.layout !== undefined) layout = t.layout;
      const order = t.order || Object.keys(t.sections || {});
      const parts = []; let i = 0;
      for (const key of order) {
        const s = t.sections[key]; if (!s || s.disabled) continue;
        parts.push(await this.renderSection(s.type, key, s, { ...ctx, location: 'template', index: ++i }, { idPrefix: 'template--preview' }));
      }
      content = parts.join('\n');
    } else {
      try { content = await liquid.render(this.parseFile(liquid, path.relative(this.theme.dir, tplFile)), {}, { globals: ctx.globals }); }
      catch (e) { this.warn(`render error in ${path.relative(this.theme.dir, tplFile)}: ${e.message.split('\n')[0]}`); content = `<!-- preview: ${esc(e.message)} -->`; }
    }
    if (state.layout !== undefined) layout = state.layout;
    if (layout === false || layout === null) return { html: content, status, template: tplFile };
    const lf = `layout/${layout}.liquid`;
    if (!this.theme.exists(lf)) { this.warn(`missing ${lf}`); return { html: content, status, template: tplFile }; }
    let html;
    try { html = await liquid.render(this.parseFile(liquid, lf), {}, { globals: { ...ctx.globals, content_for_layout: content } }); }
    catch (e) { this.warn(`render error in ${lf}: ${e.message.split('\n')[0]}`); html = `<!doctype html><html><head>${ctx.globals.content_for_header}</head><body><!-- preview: layout error ${esc(e.message)} -->${content}</body></html>`; }
    return { html, status, template: tplFile };
  }
  contentForHeader(type) {
    const { css, js } = this.theme.compiledAssets();
    const shopify = { shop: this.shop.permanent_domain, locale: 'en', currency: { active: 'USD', rate: '1.0' }, country: 'US', theme: { name: 'preview', id: 1, role: 'main' }, routes: { root: '/' }, designMode: false, PaymentButton: { init() {} } };
    return `<script>window.Shopify = ${JSON.stringify(shopify)}; window.ShopifyAnalytics = { meta: { page: { pageType: ${JSON.stringify(type)} } }, lib: { track() {} } };</script>` +
      (css ? `\n<style data-preview="compiled_assets/styles.css">${css}</style>` : '') + (js ? `\n<script data-preview="compiled_assets/scripts.js" defer src="/compiled_assets/scripts.js"></script>` : '');
  }
}

export { toJson, handleize };
