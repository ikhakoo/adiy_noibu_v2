// Theme files: JSON with comments, settings defaults, section schemas, locales.
import fs from 'node:fs';
import path from 'node:path';

export function stripJsonComments(s) {
  let out = '', i = 0, inStr = false;
  while (i < s.length) {
    const c = s[i], n = s[i + 1];
    if (inStr) { out += c; if (c === '\\') { out += n ?? ''; i += 2; continue; } if (c === '"') inStr = false; i++; continue; }
    if (c === '"') { inStr = true; out += c; i++; continue; }
    if (c === '/' && n === '*') { const e = s.indexOf('*/', i + 2); i = e < 0 ? s.length : e + 2; continue; }
    if (c === '/' && n === '/') { const e = s.indexOf('\n', i); i = e < 0 ? s.length : e; continue; }
    out += c; i++;
  }
  return out.replace(/,(\s*[}\]])/g, '$1');
}
export const readJson = (f, fallback = null) => { try { return JSON.parse(stripJsonComments(fs.readFileSync(f, 'utf8'))); } catch (e) { if (fallback !== null) return fallback; throw new Error(`${f}: ${e.message}`); } };

const SCHEMA_RE = /\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/;
const STRIP = ['schema', 'javascript', 'stylesheet', 'doc'];
// Remove raw-body tags before liquid parsing (they can contain anything); collect stylesheet/javascript bodies.
export function preprocess(src) {
  const css = [], js = [];
  for (const tag of STRIP) {
    const re = new RegExp(`\\{%-?\\s*${tag}\\s*-?%\\}([\\s\\S]*?)\\{%-?\\s*end${tag}\\s*-?%\\}`, 'g');
    src = src.replace(re, (_, body) => { if (tag === 'stylesheet') css.push(body); if (tag === 'javascript') js.push(body); return ''; });
  }
  return { src, css, js };
}

export class Theme {
  constructor(dir) {
    this.dir = path.resolve(dir);
    if (!fs.existsSync(path.join(this.dir, 'layout'))) throw new Error(`${this.dir} does not look like a theme (no layout/)`);
    this.schemaCache = new Map();
    this.settingsSchema = readJson(path.join(this.dir, 'config/settings_schema.json'), []);
    this.settingsData = readJson(path.join(this.dir, 'config/settings_data.json'), {});
    this.locale = this.loadLocale(false);
    this.schemaLocale = this.loadLocale(true);
  }
  p(...a) { return path.join(this.dir, ...a); }
  exists(...a) { return fs.existsSync(this.p(...a)); }
  read(...a) { return fs.readFileSync(this.p(...a), 'utf8'); }
  loadLocale(schema) {
    const dir = this.p('locales');
    if (!fs.existsSync(dir)) return {};
    const files = fs.readdirSync(dir);
    const f = files.find(x => schema ? /^en\.default\.schema\.json$/.test(x) : /^en\.default\.json$/.test(x))
      || files.find(x => schema ? /\.default\.schema\.json$/.test(x) : /\.default\.json$/.test(x) && !/schema/.test(x));
    return f ? readJson(path.join(dir, f), {}) : {};
  }
  // "t:sections.x.name" -> schema locale string
  tSchema(v) {
    if (typeof v !== 'string' || !v.startsWith('t:')) return v;
    const r = v.slice(2).split('.').reduce((o, k) => (o == null ? o : o[k]), this.schemaLocale);
    return typeof r === 'string' ? r : v;
  }
  sectionSchema(type) {
    if (this.schemaCache.has(type)) return this.schemaCache.get(type);
    let s = {};
    const f = this.p('sections', `${type}.liquid`);
    if (fs.existsSync(f)) { const m = fs.readFileSync(f, 'utf8').match(SCHEMA_RE); if (m) { try { s = JSON.parse(stripJsonComments(m[1])); } catch (e) { s = { _error: e.message }; } } }
    this.schemaCache.set(type, s);
    return s;
  }
  blockSchema(type) { // theme blocks (blocks/*.liquid)
    const key = `block:${type}`;
    if (this.schemaCache.has(key)) return this.schemaCache.get(key);
    let s = {};
    const f = this.p('blocks', `${type}.liquid`);
    if (fs.existsSync(f)) { const m = fs.readFileSync(f, 'utf8').match(SCHEMA_RE); if (m) { try { s = JSON.parse(stripJsonComments(m[1])); } catch {} } }
    this.schemaCache.set(key, s);
    return s;
  }
  // global settings: schema defaults <- settings_data current
  rawSettings() {
    const out = {}; const types = {};
    for (const group of this.settingsSchema) for (const st of group.settings || []) {
      if (!st.id) continue; types[st.id] = st;
      if (st.default !== undefined) out[st.id] = this.tSchema(st.default);
    }
    let cur = this.settingsData.current;
    if (typeof cur === 'string') cur = this.settingsData.presets?.[cur] || {};
    for (const [k, v] of Object.entries(cur || {})) if (k !== 'sections' && k !== 'content_for_index' && k !== 'blocks') out[k] = v;
    return { values: out, types, current: cur || {} };
  }
  templatePath(type, suffix) {
    const dirs = ['templates', 'templates/customers'];
    const names = suffix ? [`${type}.${suffix}`, type] : [type];
    for (const n of names) for (const d of dirs) for (const ext of ['.json', '.liquid']) {
      const f = this.p(d, n + ext); if (fs.existsSync(f)) return f;
    }
    return null;
  }
  // all {% stylesheet %} / {% javascript %} bodies (Shopify bundles them into compiled_assets)
  compiledAssets() {
    if (this._compiled) return this._compiled;
    const css = [], js = [];
    for (const d of ['sections', 'snippets', 'blocks']) {
      const dir = this.p(d); if (!fs.existsSync(dir)) continue;
      for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.liquid')).sort()) {
        const r = preprocess(fs.readFileSync(path.join(dir, f), 'utf8'));
        if (r.css.join('').trim()) css.push(`/* ${d}/${f} */\n${r.css.join('\n')}`);
        if (r.js.join('').trim()) js.push(`/* ${d}/${f} */\n(function(){\n${r.js.join('\n')}\n})();`);
      }
    }
    return (this._compiled = { css: css.join('\n'), js: js.join('\n') });
  }
}
