#!/usr/bin/env node
// Settings-key checker. For every section instance in templates/*.json, sections/*.json (section groups) and
// config/settings_data.json (current.sections, static sections), flags:
//   - unknown_section : the section type has no sections/<type>.liquid
//   - unknown_setting : a section setting key that is not an input setting id in that section's {% schema %}
//   - unknown_block   : a block type the section schema does not declare (and no "@theme"/"@app" fallback)
//   - unknown_block_setting : a block setting key that is not an input setting id of that block type's schema
//     (section-local block, or a theme block in blocks/<type>.liquid; nested theme blocks are checked recursively)
// theme-check's ValidSettingsKey misses block-level keys in JSON templates, which is why this exists.
// Usage: node settings-keys-check.mjs <theme dir> [--json] [--quiet]   (exit 1 if anything is flagged)
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const root = path.resolve(args.find((a) => !a.startsWith('--')) || '.');
const asJson = args.includes('--json');
const quiet = args.includes('--quiet');
const ls = (d) => (fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d)).sort() : []);
const rd = (p) => fs.readFileSync(path.join(root, p), 'utf8');

// Shopify JSON files may open with a /* ... */ comment.
const parseJson = (txt) => JSON.parse(txt.replace(/^﻿?\s*\/\*[\s\S]*?\*\/\s*/, ''));
const NON_INPUT = new Set(['header', 'paragraph']);
const ids = (settings = []) => new Set(settings.filter((s) => s && s.id && !NON_INPUT.has(s.type)).map((s) => s.id));

const schemaCache = new Map();
function schemaOf(kind, type) {
  const key = `${kind}/${type}`;
  if (schemaCache.has(key)) return schemaCache.get(key);
  let schema = null;
  const file = `${kind}/${type}.liquid`;
  if (fs.existsSync(path.join(root, file))) {
    const m = rd(file).match(/\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/);
    try { schema = m ? JSON.parse(m[1]) : {}; } catch (e) { schema = { __error: e.message }; }
  }
  schemaCache.set(key, schema);
  return schema;
}

const issues = { unknown_section: [], unknown_setting: [], unknown_block: [], unknown_block_setting: [], parse_error: [] };

function checkBlocks(where, blocks, declared, parentAcceptsTheme) {
  for (const [bid, b] of Object.entries(blocks || {})) {
    if (!b || typeof b !== 'object') continue;
    const t = b.type;
    if (typeof t === 'string' && t.startsWith('shopify://apps/')) continue; // app block
    const local = (declared || []).find((d) => d.type === t);
    let bschema = null;
    if (local && local.settings !== undefined) bschema = local;
    else if (local && !local.settings && !local.name) bschema = schemaOf('blocks', t); // { "type": "x" } -> theme block
    else if (local) bschema = local;
    else if (parentAcceptsTheme && schemaOf('blocks', t)) bschema = schemaOf('blocks', t);
    if (!bschema) { issues.unknown_block.push(`${where} block "${bid}" type "${t}"`); continue; }
    const allowed = ids(bschema.settings);
    for (const k of Object.keys(b.settings || {})) {
      if (!allowed.has(k)) issues.unknown_block_setting.push(`${where} block "${bid}" (${t}): "${k}"`);
    }
    if (b.blocks && Object.keys(b.blocks).length) {
      const nested = bschema.blocks || [];
      checkBlocks(`${where} > ${bid}`, b.blocks, nested, nested.some((d) => d.type === '@theme'));
    }
  }
}

function checkSection(where, sid, s) {
  if (!s || typeof s !== 'object' || !s.type) return;
  if (s.type.startsWith('shopify://apps/') || s.type === '_blocks' && !schemaOf('sections', '_blocks')) return;
  const schema = schemaOf('sections', s.type);
  const at = `${where} section "${sid}" (${s.type})`;
  if (!schema) { issues.unknown_section.push(at); return; }
  if (schema.__error) { issues.parse_error.push(`sections/${s.type}.liquid schema: ${schema.__error}`); return; }
  const allowed = ids(schema.settings);
  for (const k of Object.keys(s.settings || {})) if (!allowed.has(k)) issues.unknown_setting.push(`${at}: "${k}"`);
  const declared = schema.blocks || [];
  checkBlocks(at, s.blocks, declared, declared.some((d) => d.type === '@theme'));
}

const files = [
  ...ls('templates').filter((f) => f.endsWith('.json')).map((f) => `templates/${f}`),
  ...ls('templates/customers').filter((f) => f.endsWith('.json')).map((f) => `templates/customers/${f}`),
  ...ls('sections').filter((f) => f.endsWith('.json')).map((f) => `sections/${f}`),
];
for (const f of files) {
  let j;
  try { j = parseJson(rd(f)); } catch (e) { issues.parse_error.push(`${f}: ${e.message}`); continue; }
  for (const [sid, s] of Object.entries(j.sections || {})) checkSection(f, sid, s);
}
if (fs.existsSync(path.join(root, 'config/settings_data.json'))) {
  try {
    const sd = parseJson(rd('config/settings_data.json'));
    const cur = typeof sd.current === 'object' ? sd.current : {};
    for (const [sid, s] of Object.entries(cur.sections || {})) checkSection('config/settings_data.json current', sid, s);
    for (const [pn, p] of Object.entries(sd.presets || {})) for (const [sid, s] of Object.entries(p.sections || {})) checkSection(`config/settings_data.json preset ${pn}`, sid, s);
  } catch (e) { issues.parse_error.push(`config/settings_data.json: ${e.message}`); }
}

const total = Object.values(issues).reduce((n, a) => n + a.length, 0);
if (asJson) console.log(JSON.stringify({ root, total, issues }, null, 2));
else {
  for (const [k, list] of Object.entries(issues)) {
    if (!list.length) continue;
    console.log(`\n${k} (${list.length})`);
    if (!quiet) for (const x of list) console.log('  ' + x);
  }
  console.log(`\nsettings-keys-check: ${files.length} JSON files, ${total} issue(s)`);
}
process.exit(total ? 1 : 0);
