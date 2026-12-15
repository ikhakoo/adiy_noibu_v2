#!/usr/bin/env node
// Developer-notes checker. Enforces the owner's rule set on a theme:
//   - every input setting (section, block, settings_schema) has a `label` and an `info` (header/paragraph excluded)
//   - `t:` keys in label/info/content resolve in locales/en.default.schema.json
//   - section settings are grouped under `header` settings (first input setting must follow a header)
//   - every .liquid in sections/, snippets/, layout/ (and blocks/) opens with a top comment
//     ({% comment %} / {%- comment -%} / {% doc %} as the first non-blank content; a bare theme-check directive does not count)
// Usage: node devnotes-check.mjs <theme dir> [--json] [--quiet]   (exit 1 if any gap)
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const root = path.resolve(args.find((a) => !a.startsWith('--')) || '.');
const asJson = args.includes('--json');
const quiet = args.includes('--quiet');
const rd = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const ls = (d) => (fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d)).sort() : []);

const gaps = { missing_label: [], missing_info: [], bad_t_key: [], ungrouped: [], no_top_comment: [], parse_error: [] };

const localeFile = ls('locales').find((x) => /\.default\.schema\.json$/.test(x));
const locale = localeFile ? JSON.parse(rd('locales/' + localeFile)) : {};
const resolves = (v) => {
  const val = v.slice(2).split('.').reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), locale);
  return typeof val === 'string' && val.trim() !== '';
};
const checkT = (file, where, field, v) => {
  if (typeof v === 'string' && v.startsWith('t:') && !resolves(v)) gaps.bad_t_key.push(`${file} ${where} ${field}: ${v}`);
};

const SIDEBAR = new Set(['header', 'paragraph']);
function checkSettings(file, where, settings, requireGroup) {
  if (!Array.isArray(settings)) return;
  let seenHeader = false; let flagged = false;
  settings.forEach((s, i) => {
    if (!s || typeof s !== 'object') return;
    const w = `${where}.settings[${s.id ?? i}]`;
    if (SIDEBAR.has(s.type)) {
      if (s.type === 'header') seenHeader = true;
      checkT(file, w, 'content', s.content);
      checkT(file, w, 'info', s.info);
      return;
    }
    if (requireGroup && !seenHeader && !flagged) { gaps.ungrouped.push(`${file} ${where}: first setting "${s.id}" is not under a header`); flagged = true; }
    if (!s.label && s.type !== 'color_scheme_group') gaps.missing_label.push(`${file} ${w}`);
    if (!s.info && s.type !== 'color_scheme_group') gaps.missing_info.push(`${file} ${w}`);
    checkT(file, w, 'label', s.label);
    checkT(file, w, 'info', s.info);
  });
}

const SCHEMA_RE = /\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/;
for (const dir of ['sections', 'blocks']) {
  for (const f of ls(dir).filter((x) => x.endsWith('.liquid'))) {
    const file = `${dir}/${f}`;
    const m = rd(file).match(SCHEMA_RE);
    if (!m) continue;
    let schema;
    try { schema = JSON.parse(m[1]); } catch (e) { gaps.parse_error.push(`${file}: ${e.message}`); continue; }
    checkT(file, 'schema', 'name', schema.name);
    checkSettings(file, 'schema', schema.settings, true);
    for (const b of schema.blocks || []) {
      if (!b.settings) continue;
      checkT(file, `blocks[${b.type}]`, 'name', b.name);
      checkSettings(file, `blocks[${b.type}]`, b.settings, false);
    }
  }
}
try {
  const ss = JSON.parse(rd('config/settings_schema.json'));
  for (const g of ss) {
    if (g.name === 'theme_info') continue;
    checkT('config/settings_schema.json', g.name, 'name', g.name);
    checkSettings('config/settings_schema.json', `[${g.name}]`, g.settings, false);
  }
} catch (e) { gaps.parse_error.push(`config/settings_schema.json: ${e.message}`); }

const TOP_RE = /^\s*\{%-?\s*(comment|doc)\s*-?%\}/;
for (const dir of ['sections', 'snippets', 'layout', 'blocks']) {
  for (const f of ls(dir).filter((x) => x.endsWith('.liquid'))) {
    const file = `${dir}/${f}`;
    const src = rd(file);
    if (!TOP_RE.test(src)) { gaps.no_top_comment.push(file); continue; }
    // a top comment that is only a theme-check directive does not describe the file
    const body = (src.match(/^\s*\{%-?\s*(?:comment|doc)\s*-?%\}([\s\S]*?)\{%-?\s*end(?:comment|doc)\s*-?%\}/) || [])[1] || '';
    if (!body.replace(/theme-check-(?:disable|enable)[^\n]*/g, '').trim()) gaps.no_top_comment.push(`${file} (top comment is only a theme-check directive)`);
  }
}

const total = Object.values(gaps).reduce((n, a) => n + a.length, 0);
if (asJson) console.log(JSON.stringify({ total, counts: Object.fromEntries(Object.entries(gaps).map(([k, v]) => [k, v.length])), gaps }, null, 2));
else {
  for (const [k, v] of Object.entries(gaps)) {
    console.log(`${k}: ${v.length}`);
    if (!quiet) v.forEach((x) => console.log('  ' + x));
  }
  console.log(`TOTAL gaps: ${total}`);
}
process.exit(total ? 1 : 0);
