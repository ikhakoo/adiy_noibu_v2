#!/usr/bin/env node
// Dry-run validator for the A-DIY metaobject import. Reads definitions.graphql.json and entries/*.jsonl,
// checks every entry against its definition (field keys, value types, required fields, references), the
// ACTIVE status of entries of publishable live types, and the references in assignments.json.
// Live data model (2026-12-15): kinds metaobjectDefinitionLive (read-only, live types) and metaobjectDefinitionUpdate
// carry the CONFIRMED live field types (live_fields); entry files listed in dropped_entry_files must stay empty.
// Shopify limits checked: field / metafield keys 2-64 chars ([a-z0-9_]), at most 40 fields per metaobject definition
// (deck_size_page is at 40 live, so its planned fields live on deck_size_extra).
// No network calls; nothing is sent to Shopify.
//   node /home/user/wireframe/import/validate.mjs [--verbose]
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const VERBOSE = process.argv.includes('--verbose');
const defs = JSON.parse(readFileSync(join(DIR, 'definitions.graphql.json'), 'utf8'));

// ---------------------------------------------------------------- schema from definitions
const schema = {};          // type -> { fields: {key: fd}, reused: bool, publishable: bool }
const defErrors = [];
const created = new Set();
const liveTypes = new Set();
for (const op of defs.operations) {
  if (op.kind === 'metaobjectDefinitionLive' || op.kind === 'metaobjectDefinitionUpdate') liveTypes.add(op.variables.type || op.variables.id.replace('$def:', ''));
}
const known = (t) => created.has(t) || liveTypes.has(t);
const KEY_RX = /^[a-z0-9_]{2,64}$/;     // Shopify: key too short (min 2) was the live failure of content_card x / y
const MAX_FIELDS = 40;
for (const op of defs.operations) {
  if (op.kind === 'metaobjectDefinitionCreate') {
    const d = op.variables.definition;
    const fields = {};
    for (const f of d.fieldDefinitions) {
      if (fields[f.key]) defErrors.push(`${d.type}: duplicate field ${f.key}`);
      if (!KEY_RX.test(f.key)) defErrors.push(`${d.type}: field key "${f.key}" invalid (2-64 chars, a-z 0-9 _)`);
      fields[f.key] = f;
    }
    if (d.fieldDefinitions.length > MAX_FIELDS) defErrors.push(`${d.type}: ${d.fieldDefinitions.length} fields > ${MAX_FIELDS}`);
    if (d.displayNameKey != null && !fields[d.displayNameKey]) defErrors.push(`${d.type}: displayNameKey ${d.displayNameKey} is not a field`);
    if (d.capabilities?.onlineStore?.enabled || d.capabilities?.renderable?.enabled) defErrors.push(`${d.type}: onlineStore/renderable enabled, plan says no`);
    if (d.access?.storefront !== 'PUBLIC_READ') defErrors.push(`${d.type}: storefront access is not PUBLIC_READ`);
    if (liveTypes.has(d.type)) defErrors.push(`${d.type}: created but it already exists live`);
    for (const dep of op.depends_on || []) {
      if (!known(dep)) defErrors.push(`${d.type}: depends on ${dep} which is not created earlier or live`);
    }
    created.add(d.type);
    schema[d.type] = { fields, reused: false, publishable: !!d.capabilities?.publishable?.enabled };
  } else if (op.kind === 'metaobjectDefinitionLive') {
    const type = op.variables.type;
    const fields = {};
    for (const f of op.live_fields || []) fields[f.key] = { ...f, live: true };
    if (!op.live_id) defErrors.push(`${type}: live definition without live_id`);
    if (/mutation/i.test(op.query || '')) defErrors.push(`${type}: live check must be a query, not a mutation`);
    schema[type] = { fields, reused: true, publishable: !!op.publishable_live };
  } else if (op.kind === 'metaobjectDefinitionUpdate') {
    const type = op.variables.id.replace('$def:', '');
    const fields = {};
    for (const f of op.live_fields || op.assumed_live_fields || []) fields[f.key] = { ...f, live: !!op.live_fields, assumed: !op.live_fields };
    for (const c of op.variables.definition.fieldDefinitions) {
      const f = c.create;
      if (fields[f.key]) defErrors.push(`${type}: field ${f.key} both assumed live and added`);
      if (!KEY_RX.test(f.key)) defErrors.push(`${type}: field key "${f.key}" invalid (2-64 chars, a-z 0-9 _)`);
      fields[f.key] = f;
      for (const v of f.validations || []) {
        if (v.name === 'metaobject_definition_id') {
          const t = v.value.replace('$def:', '');
          if (!known(t)) defErrors.push(`${type}.${f.key}: references ${t} not created before this step or live`);
        }
      }
    }
    if (!(op.variables.definition.fieldDefinitions || []).length) defErrors.push(`${type}: update with no field to add (use a live check instead)`);
    schema[type] = { fields, reused: true, publishable: !!op.publishable_live };
  } else if (op.kind === 'metafieldDefinitionCreate') {
    const d = op.variables.definition;
    if (!KEY_RX.test(d.key) || !d.namespace || !d.ownerType || !d.type) defErrors.push(`metafield ${d.namespace}.${d.key}: incomplete definition`);
    for (const v of d.validations || []) {
      if (v.name === 'metaobject_definition_id' && !schema[v.value.replace('$def:', '')]) defErrors.push(`metafield ${d.namespace}.${d.key}: unknown metaobject ${v.value}`);
    }
  }
}

// ---------------------------------------------------------------- load entries
const dropped = defs.dropped_entry_files || {};
const entryFiles = readdirSync(join(DIR, 'entries')).filter((f) => f.endsWith('.jsonl')).sort();
const all = {};             // type -> Map(handle -> entry)
const parsed = [];
const fileErrors = [];
for (const file of entryFiles) {
  const type = file.replace(/\.jsonl$/, '');
  const lines = readFileSync(join(DIR, 'entries', file), 'utf8').split('\n').filter(Boolean);
  all[type] = new Map();
  if (dropped[`entries/${file}`]) {
    if (lines.length) fileErrors.push(`${file}: dropped (${dropped[`entries/${file}`]}) but holds ${lines.length} entries`);
    continue;
  }
  lines.forEach((line, i) => {
    let e;
    try { e = JSON.parse(line); } catch (err) { fileErrors.push(`${file}:${i + 1}: invalid JSON (${err.message})`); return; }
    parsed.push({ file, line: i + 1, type, e });
    const h = e?.variables?.handle?.handle;
    if (all[type].has(h)) fileErrors.push(`${file}:${i + 1}: duplicate handle ${h}`);
    all[type].set(h, e);
  });
}

// ---------------------------------------------------------------- value checks
const isStr = (v) => typeof v === 'string';
function parseJSON(v) { try { return [JSON.parse(v), null]; } catch (e) { return [null, e.message]; } }
const REF_RX = /^gid:\/\/REF\/([A-Za-z_]+)\/(.+)$/;
const RT_NODES = new Set(['root', 'paragraph', 'heading', 'list', 'list-item', 'text', 'link']);

function checkRichText(node, errs, path = 'root') {
  if (!node || typeof node !== 'object' || !RT_NODES.has(node.type)) { errs.push(`rich text: bad node at ${path} (${node?.type})`); return; }
  if (node.type === 'text') { if (!isStr(node.value)) errs.push(`rich text: text without value at ${path}`); return; }
  if (node.type === 'link') {
    if (!isStr(node.url) || !node.url) errs.push(`rich text: link without url at ${path}`);
    else if (/\.dc\.html/.test(node.url)) errs.push(`rich text: link still points at a wireframe board (${node.url})`);
  }
  if (!Array.isArray(node.children) || (node.type !== 'root' && node.children.length === 0)) errs.push(`rich text: ${node.type} without children at ${path}`);
  (node.children || []).forEach((c, i) => checkRichText(c, errs, `${path}.${node.type}[${i}]`));
}

function refTargetType(fd) {
  const v = (fd.validations || []).find((x) => x.name === 'metaobject_definition_id');
  return v ? v.value.replace('$def:', '') : null;
}

function checkScalar(base, value, fd, errs, warns) {
  switch (base) {
    case 'single_line_text_field': {
      if (!isStr(value)) return errs.push('not a string');
      if (/[\r\n]/.test(value)) errs.push('single_line_text_field contains a line break');
      if (value !== value.trim()) warns.push(`leading/trailing whitespace kept verbatim: ${JSON.stringify(value)}`);
      const ch = (fd.validations || []).find((x) => x.name === 'choices');
      if (ch && !JSON.parse(ch.value).includes(value)) errs.push(`"${value}" is not one of ${ch.value}`);
      return;
    }
    case 'multi_line_text_field': if (!isStr(value)) errs.push('not a string'); return;
    case 'rich_text_field': {
      const [j, err] = parseJSON(value);
      if (err) return errs.push(`rich text JSON: ${err}`);
      if (j.type !== 'root') errs.push('rich text: top node is not root');
      checkRichText(j, errs);
      return;
    }
    case 'number_integer': if (!/^-?\d+$/.test(value)) errs.push(`not an integer: ${value}`); return;
    case 'number_decimal': if (!/^-?\d+(\.\d+)?$/.test(value)) errs.push(`not a decimal: ${value}`); return;
    case 'boolean': if (value !== 'true' && value !== 'false') errs.push(`not a boolean: ${value}`); return;
    case 'date': if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) errs.push(`not a date: ${value}`); return;
    case 'url': if (!/^(https?:\/\/|mailto:|tel:|sms:)/.test(value)) errs.push(`url needs a scheme: ${value}`); return;
    case 'rating': {
      const [j, err] = parseJSON(value);
      if (err) return errs.push(`rating JSON: ${err}`);
      const min = Number((fd.validations || []).find((x) => x.name === 'scale_min')?.value ?? j.scale_min);
      const max = Number((fd.validations || []).find((x) => x.name === 'scale_max')?.value ?? j.scale_max);
      const n = Number(j.value);
      if (!(n >= min && n <= max)) errs.push(`rating ${j.value} outside ${min}-${max}`);
      if (String(Number(j.scale_min)) !== String(min) || String(Number(j.scale_max)) !== String(max)) errs.push('rating scale differs from definition');
      return;
    }
    case 'file_reference':
      if (!/^gid:\/\/shopify\/(MediaImage|Video|GenericFile)\/\d+$/.test(value)) errs.push(`file reference must be a real file GID: ${value}`);
      return;
    case 'page_reference': case 'product_reference': case 'collection_reference': {
      const want = { page_reference: 'Page', product_reference: 'Product', collection_reference: 'Collection' }[base];
      const m = REF_RX.exec(value);
      if (m) { if (m[1] !== want) errs.push(`expects ${want}, got ${m[1]}`); else warns.push(`placeholder ${want} "${m[2]}" must exist live`); }
      else if (!new RegExp(`^gid://shopify/${want}/\\d+$`).test(value)) errs.push(`bad ${want} reference: ${value}`);
      return;
    }
    case 'metaobject_reference': {
      const t = refTargetType(fd);
      const m = REF_RX.exec(value);
      if (!m) { if (!/^gid:\/\/shopify\/Metaobject\/\d+$/.test(value)) errs.push(`bad metaobject reference: ${value}`); return; }
      if (t && m[1] !== t) errs.push(`reference to ${m[1]} but field allows ${t}`);
      if (all[m[1]]?.has(m[2])) return;
      if (schema[m[1]]?.reused || liveTypes.has(m[1])) warns.push(`reference ${m[1]}/${m[2]} not in this import: must exist live`);
      else errs.push(`dangling reference ${m[1]}/${m[2]}`);
      return;
    }
    default: errs.push(`validator does not know type ${base}`);
  }
}

// ---------------------------------------------------------------- run
const report = {};
const details = [];
for (const { file, line, type, e } of parsed) {
  const r = (report[type] ||= { entries: 0, errors: 0, warnings: 0, flagged: 0, todo_files: 0, errSamples: new Map(), warnSamples: new Map() });
  r.entries++;
  const errs = []; const warns = [];
  const sch = schema[type];
  if (!sch) errs.push(`no definition for type ${type}`);
  if (!/metaobjectUpsert\(/.test(e.query || '')) errs.push('query is not metaobjectUpsert');
  const hv = e.variables?.handle;
  if (hv?.type !== type) errs.push(`handle.type ${hv?.type} != file type ${type}`);
  if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(hv?.handle || '') || hv.handle.length > 255) errs.push(`bad handle ${hv?.handle}`);
  const fields = e.variables?.metaobject?.fields || [];
  const status = e.variables?.metaobject?.capabilities?.publishable?.status;
  if (sch?.publishable && status !== 'ACTIVE') errs.push('publishable type: capabilities.publishable.status must be ACTIVE (else the entry stays draft and does not render)');
  if (sch && !sch.publishable && status) errs.push('status set on a type that is not publishable');
  const seen = new Set();
  for (const f of fields) {
    const ferr = []; const fwarn = [];
    if (seen.has(f.key)) ferr.push('duplicate key');
    seen.add(f.key);
    const fd = sch?.fields[f.key];
    if (!fd) { errs.push(`${f.key}: not a field of ${type}`); continue; }
    if (!isStr(f.value)) { errs.push(`${f.key}: value must be a string`); continue; }
    if (f.value === '') ferr.push('empty value (omit the field instead)');
    if (fd.type.startsWith('list.')) {
      const [arr, err] = parseJSON(f.value);
      if (err || !Array.isArray(arr)) ferr.push('list value is not a JSON array');
      else {
        if (arr.length === 0) ferr.push('empty list (omit the field instead)');
        if (new Set(arr).size !== arr.length) fwarn.push('list has duplicates');
        arr.forEach((v) => checkScalar(fd.type.slice(5), v, fd, ferr, fwarn));
      }
    } else checkScalar(fd.type, f.value, fd, ferr, fwarn);
    if (fd.assumed) fwarn.push(`field type ${fd.type} assumed (check live type)`);
    if (fd.live && e._meta?.live_handle) fwarn.push('writes a field that already holds live data on this live entry');
    ferr.forEach((m) => errs.push(`${f.key}: ${m}`));
    fwarn.forEach((m) => warns.push(`${f.key}: ${m}`));
  }
  if (sch && !e._meta?.live_handle) for (const [k, fd] of Object.entries(sch.fields)) {
    if (fd.required && !seen.has(k)) errs.push(`required field ${k} missing`);
  }
  if (sch?.reused && fields.length === 0) warns.push('no text fields: files only (set them after upload)');
  if (!sch?.reused && fields.length === 0) {
    if (Object.keys(e._meta?.todo_files || {}).length) warns.push('no text fields: entry holds only files, import it after the files are uploaded');
    else errs.push('no fields');
  }
  const flags = e._meta?.flags || [];
  if (flags.length) r.flagged++;
  const tf = Object.values(e._meta?.todo_files || {}).reduce((n, l) => n + l.length, 0);
  r.todo_files += tf;
  for (const m of flags.filter((x) => x.startsWith('missing:'))) warns.push(`seed gap ${m}`);
  if (/check live/.test(e._meta?.handle_status || '')) warns.push('handle not confirmed against live');
  r.errors += errs.length; r.warnings += warns.length;
  const norm = (m) => m.replace(/"[^"]*"|gid:\/\/REF\/\S+|\$[\d,]+|\d+(\.\d+)?/g, '…');
  for (const m of errs) r.errSamples.set(norm(m), (r.errSamples.get(norm(m)) || 0) + 1);
  for (const m of warns) r.warnSamples.set(norm(m), (r.warnSamples.get(norm(m)) || 0) + 1);
  if (VERBOSE && (errs.length || warns.length)) details.push(`${file}:${line} ${hv?.handle}\n  ${[...errs.map((x) => 'ERROR ' + x), ...warns.map((x) => 'warn  ' + x)].join('\n  ')}`);
}

// ---------------------------------------------------------------- assignments.json references
const asg = JSON.parse(readFileSync(join(DIR, 'assignments.json'), 'utf8'));
const asgErrors = []; let asgWarn = 0; let asgNoop = 0;
const ACCEPTS = { 'deck_size_page|faqs (deck_faq list)': 'deck_faq', 'Collection|custom.deck_size_extra': 'deck_size_extra' };
for (const a of asg.assignments || []) {
  if (/^NO-OP/.test(a.status || '')) { asgNoop++; continue; }
  const vals = Array.isArray(a.values) ? a.values : (typeof a.values === 'string' ? [a.values] : []);
  for (const v of vals) {
    const m = REF_RX.exec(v); if (!m) continue;
    const [, t, h] = m;
    if (['Page', 'Product', 'Collection'].includes(t)) continue;
    if (dropped[`entries/${t}.jsonl`]) { asgErrors.push(`${a.owner} ${a.target}: references dropped type ${t}/${h}`); continue; }
    const want = ACCEPTS[`${a.owner_type}|${a.target}`];
    if (want && t !== want) asgErrors.push(`${a.owner} ${a.target}: ${t}/${h} but the live field accepts ${want}`);
    if (all[t]?.has(h)) continue;
    if (liveTypes.has(t)) { asgWarn++; continue; }
    asgErrors.push(`${a.owner} ${a.target}: dangling reference ${t}/${h}`);
  }
}

// ---------------------------------------------------------------- output
console.log('A-DIY metaobject import: dry-run validation');
console.log(`definitions: ${defs.operations.length} operations, ${defErrors.length} problem(s)`);
defErrors.forEach((m) => console.log('  ERROR ' + m));
fileErrors.forEach((m) => console.log('  ERROR ' + m));
let totalE = defErrors.length + fileErrors.length; let totalN = 0;
console.log('\ntype                 entries  errors  warnings  flagged  files-todo');
for (const t of Object.keys(report)) {
  const r = report[t];
  totalE += r.errors; totalN += r.entries;
  console.log(`${t.padEnd(20)} ${String(r.entries).padStart(7)} ${String(r.errors).padStart(7)} ${String(r.warnings).padStart(9)} ${String(r.flagged).padStart(8)} ${String(r.todo_files).padStart(11)}`);
  for (const [m, n] of r.errSamples) console.log(`    ERROR x${n}: ${m}`);
  for (const [m, n] of r.warnSamples) console.log(`    warn  x${n}: ${m}`);
}
if (VERBOSE) console.log('\n' + details.join('\n'));
for (const [f, why] of Object.entries(dropped)) console.log(`${f.replace('entries/', '').replace('.jsonl', '').padEnd(20)}       0  (dropped, kept empty: ${why})`);
console.log(`\nassignments.json: ${(asg.assignments || []).length} items (${asgNoop} NO-OP), ${asgErrors.length} error(s), ${asgWarn} reference(s) to live entries`);
asgErrors.slice(0, 20).forEach((m) => console.log('  ERROR ' + m));
totalE += asgErrors.length;
console.log(`\n${totalN} entries, ${totalE} error(s). ${totalE ? 'FAIL' : 'PASS (warnings are review items, not blockers for the dry run)'}`);
process.exit(totalE ? 1 : 0);
