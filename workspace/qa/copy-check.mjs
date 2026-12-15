#!/usr/bin/env node
// copy-check.mjs: verify that the wireframe copy (copy/<page>.json) is carried verbatim into a theme's
// JSON templates / section groups (settings + blocks, recursive, plus section schema defaults for unset
// settings and optional metafield imports).
//
// Reports per template:
//   (a) wireframe strings missing from the template: exact match -> whitespace-normalised match ->
//       fuzzy match with a char-by-char diff (or "no near match")
//   (b) template strings not present in the wireframe copy (possible rewrites / inventions)
//   (c) altered strings: found only after normalising quotes / dashes / case / punctuation
// Seed-backed content ("@seed" placeholders in copy, and any template text found in seed/*.json) is ignored.
//
// Usage: node copy-check.mjs --theme <dir> [--map copy-map.json] [--only a.json,b.json]
//          [--out report.md] [--json report.json] [--schema-dir <dir>]... [--wf <wireframe dir>] [--strict]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

// ---------- args ----------
function parseArgs(argv) {
  const a = { schemaDirs: [], only: null };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const v = () => argv[++i];
    if (k === '--theme') a.theme = v();
    else if (k === '--map') a.map = v();
    else if (k === '--only') a.only = v().split(',').map(s => s.trim()).filter(Boolean);
    else if (k === '--out') a.out = v();
    else if (k === '--json') a.json = v();
    else if (k === '--schema-dir') a.schemaDirs.push(v());
    else if (k === '--wf') a.wf = v();
    else if (k === '--strict') a.strict = true;
    else if (k === '--max-diff') a.maxDiff = +v();
    else if (k === '-h' || k === '--help') a.help = true;
    else if (!a.theme && !k.startsWith('-')) a.theme = k;
    else { console.error('Unknown arg ' + k); process.exit(2); }
  }
  return a;
}
const args = parseArgs(process.argv.slice(2));
if (args.help || !args.theme) {
  console.log(`Usage: node copy-check.mjs --theme <theme dir> [--map copy-map.json] [--only templates/x.json,...]
  [--out report.md] [--json report.json] [--schema-dir dir]... [--wf /home/user/wireframe] [--strict]
Exit 1 when anything is missing/altered/extra (only with --strict), 2 on usage errors.`);
  process.exit(args.help ? 0 : 2);
}
const WF = path.resolve(args.wf || path.join(HERE, '..'));
const THEME = path.resolve(args.theme);
const MAP = JSON.parse(fs.readFileSync(path.resolve(args.map || path.join(HERE, 'copy-map.json')), 'utf8'));

// ---------- text helpers ----------
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…', middot: '·', times: '×', bull: '•', copy: '©', reg: '®', trade: '™' };
function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENT[e.toLowerCase()] ?? m;
  });
}
const isHtml = s => /<\/?[a-z][a-z0-9]*[\s>/]/i.test(s);
// Strip tags; <br> -> \n, block boundaries -> \n\n.
function stripHtml(s) {
  if (!isHtml(s)) return decodeEntities(s);
  return decodeEntities(s
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|li|h[1-6]|div|tr|ul|ol|blockquote)>\s*/gi, '\n\n')
    .replace(/<(li)[^>]*>/gi, '')
    .replace(/<[^>]+>/g, ''))
    .replace(/[ \t]*\n[ \t]*/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
const ws = s => s.replace(/[\s   ]+/g, ' ').trim();

// Typographic normalisation with an index map back to the source string.
const TYPO_MAP = { '’': "'", '‘': "'", '‛': "'", '′': "'", '´': "'", '`': "'", '“': '"', '”': '"', '„': '"', '″': '"',
  '–': '-', '—': '-', '‒': '-', '―': '-', '−': '-', '‐': '-', '‑': '-', '×': 'x', ' ': ' ', ' ': ' ', ' ': ' ' };
const PUNCT = new Set(['.', ',', ';', ':', '!', '?', '(', ')', '"', "'", '-', '*']);
function typoNorm(s) {
  const out = []; const map = [];
  let prevSpace = true;
  for (let i = 0; i < s.length; i++) {
    let c = s[i];
    if (c === '…') { c = '.'; }
    c = TYPO_MAP[c] ?? c;
    if (PUNCT.has(c)) continue;                 // punctuation, quotes and dashes are dropped entirely
    if (/\s/.test(c)) { if (prevSpace) continue; c = ' '; prevSpace = true; }
    else prevSpace = false;
    out.push(c.toLowerCase()); map.push(i);
  }
  while (out.length && out[out.length - 1] === ' ') { out.pop(); map.pop(); }
  return { s: out.join(''), map };
}

// ---------- diff ----------
function lcsDiff(a, b) {
  // returns ops [{t:'=',s}|{t:'-',s}|{t:'+',s}] on characters (or words when large)
  let A = [...a], B = [...b], joiner = '';
  if (A.length * B.length > 6e6) { A = a.split(/(\s+)/); B = b.split(/(\s+)/); }
  const n = A.length, m = B.length;
  if (n * m > 2.5e7) return [{ t: '-', s: a }, { t: '+', s: b }];
  const W = m + 1; const dp = new Uint32Array((n + 1) * W);
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i * W + j] = A[i] === B[j] ? dp[(i + 1) * W + j + 1] + 1 : Math.max(dp[(i + 1) * W + j], dp[i * W + j + 1]);
  const ops = []; let i = 0, j = 0;
  const push = (t, s) => { const l = ops[ops.length - 1]; if (l && l.t === t) l.s += s; else ops.push({ t, s }); };
  while (i < n && j < m) {
    if (A[i] === B[j]) { push('=', A[i]); i++; j++; }
    else if (dp[(i + 1) * W + j] >= dp[i * W + j + 1]) { push('-', A[i]); i++; }
    else { push('+', B[j]); j++; }
  }
  while (i < n) push('-', A[i++]); while (j < m) push('+', B[j++]);
  void joiner;
  return ops;
}
function ratio(ops, a, b) { const same = ops.filter(o => o.t === '=').reduce((x, o) => x + o.s.length, 0); return (2 * same) / ((a.length + b.length) || 1); }
const vis = s => s.replace(/\n/g, '⏎').replace(/ /g, '⍽');
// Render ops as  [-wireframe-]{+template+}  with context trimming around changes.
function renderDiff(ops, ctx = 40) {
  let out = '';
  for (let k = 0; k < ops.length; k++) {
    const o = ops[k];
    if (o.t === '=') {
      let s = o.s;
      const first = k === 0, last = k === ops.length - 1;
      if (s.length > ctx * 2 + 5) {
        if (first) s = '…' + s.slice(-ctx);
        else if (last) s = s.slice(0, ctx) + '…';
        else s = s.slice(0, ctx) + ' … ' + s.slice(-ctx);
      } else if (first && s.length > ctx) s = '…' + s.slice(-ctx);
      else if (last && s.length > ctx) s = s.slice(0, ctx) + '…';
      out += vis(s);
    } else if (o.t === '-') out += '[-' + vis(o.s) + '-]';
    else out += '{+' + vis(o.s) + '+}';
  }
  return out;
}
// Classify what differs between two strings that are equal after typoNorm.
function classify(ops) {
  const cls = new Set();
  const changed = ops.filter(o => o.t !== '=').map(o => o.s).join('');
  for (const ch of changed) {
    if (/['’‘‛′´`"“”„″]/.test(ch)) cls.add('quotes');
    else if (/[-–—‒―−‐‑]/.test(ch)) cls.add('dashes');
    else if (/[.,;:!?()…*]/.test(ch)) cls.add('punctuation');
    else if (/[\s ]/.test(ch)) cls.add('whitespace');
    else if (ch === '×' || ch === 'x') cls.add('x/×');
    else if (/\p{L}/u.test(ch)) cls.add('capitalisation');
    else cls.add('other');
  }
  return [...cls];
}

// ---------- template extraction ----------
const SKIP_KEY = /(^|_)(tag|link|links|url|color|colour|scheme|image|images|video|id|ids|handle|handles|style|layout|align|alignment|width|height|padding|size|position|mode|ratio|columns|animation|container|collection|collections|product|products|menu|blog|page|font|opacity|speed|spacing|gap|radius|aspect|limit|count|max|min|icon|svg|faqs|source|variant|css|class|anchor|target|loading|order|type|weight|background|border|shadow|overlay|desktop|mobile)$/i;
const KEEP_KEY = /(alt|label|text|heading|title|caption|quote|eyebrow|placeholder|message|question|answer|name|note|subheading|description|copy|cell|chip|value|prefix|suffix|line)(_\d+)?$/i;
function isCopyValue(key, v) {
  if (typeof v !== 'string') return false;
  const t = v.trim();
  if (!t) return false;
  if (t.startsWith('t:')) return false;
  if (/^(shopify:\/\/|https?:\/\/|\/|#|mailto:|tel:)/i.test(t) && !/\s/.test(t)) return false;
  if (/^\{\{[\s\S]*\}\}$/.test(t) || /^\{%[\s\S]*%\}$/.test(t)) return false;  // pure liquid / dynamic
  if (/^#[0-9a-f]{3,8}$/i.test(t)) return false;
  if (!/[\p{L}\p{N}]/u.test(t)) return false;
  if (SKIP_KEY.test(key) && !KEEP_KEY.test(key)) return false;
  if (/^[a-z0-9_.-]+$/.test(t) && !KEEP_KEY.test(key)) return false;  // enum-like
  if (/^[a-z0-9_.-]+$/.test(t) && t.length <= 2) return true;
  if (/^[A-Za-z0-9_-]{10,}$/.test(t) && /\d/.test(t) && /[A-Za-z]/.test(t)) return false;  // ids (YouTube, Klaviyo)
  return true;
}
function readJsonLoose(f) {
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/^﻿/, '').replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '');
  return JSON.parse(s);
}
const schemaCache = new Map();
function loadSchema(type) {
  if (schemaCache.has(type)) return schemaCache.get(type);
  let sch = null;
  for (const d of [path.join(THEME, 'sections'), ...args.schemaDirs.map(x => path.resolve(x))]) {
    const f = path.join(d, type + '.liquid');
    if (!fs.existsSync(f)) continue;
    const m = fs.readFileSync(f, 'utf8').match(/\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/);
    if (m) { try { sch = JSON.parse(m[1]); sch._file = f; } catch (e) { sch = { _error: e.message, _file: f }; } }
    break;
  }
  schemaCache.set(type, sch);
  return sch;
}
// Template strings: [{path, key, raw, text, origin}]
function extractTemplate(file, warnings) {
  const j = readJsonLoose(file);
  const out = [];
  const add = (p, key, raw, origin) => { if (isCopyValue(key, raw)) out.push({ path: p, key, raw, text: stripHtml(raw), origin }); };
  const walkSettings = (settings, schemaSettings, p) => {
    const seen = new Set();
    for (const [k, v] of Object.entries(settings || {})) {
      seen.add(k);
      if (Array.isArray(v)) v.forEach((x, i) => add(`${p}.${k}[${i}]`, k, x, 'template'));
      else add(`${p}.${k}`, k, v, 'template');
    }
    for (const s of schemaSettings || []) {
      if (!s.id || seen.has(s.id) || s.default === undefined) continue;
      if (!/^(text|textarea|richtext|inline_richtext|html|liquid)$/.test(s.type)) continue;
      add(`${p}.${s.id}`, s.id, s.default, 'schema-default');
    }
  };
  const walkBlocks = (blocks, order, schema, p) => {
    if (!blocks) return;
    const ids = (order && order.length) ? order.concat(Object.keys(blocks).filter(b => !order.includes(b))) : Object.keys(blocks);
    for (const id of ids) {
      const b = blocks[id]; if (!b || b.disabled) continue;
      const bs = schema?.blocks?.find(x => x.type === b.type);
      walkSettings(b.settings, bs?.settings, `${p}.blocks.${id}(${b.type})`);
      walkBlocks(b.blocks, b.block_order, null, `${p}.blocks.${id}`);
    }
  };
  const order = j.order || Object.keys(j.sections || {});
  for (const sid of order.concat(Object.keys(j.sections || {}).filter(s => !order.includes(s)))) {
    const sec = j.sections[sid]; if (!sec || sec.disabled) continue;
    const schema = loadSchema(sec.type);
    if (!schema) warnings.add(`schema for section type \`${sec.type}\` not found (theme sections/ or --schema-dir): its unset defaults are not checked`);
    walkSettings(sec.settings, schema?.settings, `sections.${sid}(${sec.type})`);
    walkBlocks(sec.blocks, sec.block_order, schema, `sections.${sid}`);
  }
  return out;
}

// ---------- wireframe copy extraction ----------
const WF_SKIP_KEYS = new Set(['canonical', 'data_sec', 'note', 'group', 'source', 'count', 'sample', 'type', '_hidden_on_load', 'heading_tag', 'settings_style']);
const isWfCopy = (key, v) => typeof v === 'string' && v.trim() !== '' && !/(_tag|_link|_links)$/.test(key) && !/\.dc\.html(#.*)?$/.test(v) && !/^(https?:|mailto:|tel:|#)/.test(v);
const kindOf = key => /(^|_)image_alt|(^|_)alt(_\d+)?$/.test(key) ? 'alt' : /a11y_label/.test(key) ? 'aria' : 'text';
// Admin content: lives in the page/article/blog object, not in the template.
function adminContent(canonical, key, inBlock) {
  if (canonical === 'main-page') return true;
  if ((canonical === 'main-blog' || canonical === 'main-article') && !inBlock && /^(heading|title)(_\d+)?$/.test(key)) return true;
  return false;
}
function extractCopy(file, isGroup) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  const out = []; let seedPlaceholders = 0;
  j.sections.forEach((sec, si) => {
    if (sec.group && !isGroup) return;
    const label = `s${si} ${sec.canonical}${sec.data_sec ? ' «' + sec.data_sec + '»' : ''}`;
    const walk = (o, p, key, inBlock) => {
      if (typeof o === 'string') {
        if (!isWfCopy(key, o)) return;
        out.push({ path: p, key, raw: o, kind: kindOf(key), admin: adminContent(sec.canonical, key, inBlock), section: label, tier: 'primary' });
      } else if (Array.isArray(o)) o.forEach((x, i) => walk(x, `${p}[${i}]`, key, inBlock));
      else if (o && typeof o === 'object') {
        if (o.type === '@seed') { seedPlaceholders++; return; }
        for (const [k, v] of Object.entries(o)) { if (!WF_SKIP_KEYS.has(k)) walk(v, `${p}.${k}`, k, inBlock); }
      }
    };
    walk(sec.settings || {}, `${label} › settings`, '', false);
    (sec.blocks || []).forEach((b, bi) => walk(b, `${label} › blocks[${bi}](${b.type})`, '', true));
    for (const m of sec.mobile?.mobile_only || []) if (isWfCopy('', m)) out.push({ path: `${label} › mobile_only`, key: 'mobile_only', raw: m, kind: 'text', admin: adminContent(sec.canonical, 'x', true), section: label, tier: 'secondary' });
  });
  const walkStates = (o, p) => {
    if (typeof o === 'string') { if (isWfCopy('', o)) out.push({ path: p, key: 'state', raw: o, kind: 'text', admin: false, section: 'states', tier: 'secondary' }); }
    else if (Array.isArray(o)) o.forEach((x, i) => walkStates(x, `${p}[${i}]`));
    else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!WF_SKIP_KEYS.has(k) && !/(_tag|_link|_links)$/.test(k)) walkStates(v, `${p}.${k}`);
  };
  if (j.states) walkStates(j.states, 'states');
  // de-duplicate identical strings within a page (keep first path, count repeats)
  const seen = new Map();
  for (const s of out) { const k = s.tier + '\u0000' + s.raw; if (seen.has(k)) seen.get(k).repeats++; else { s.repeats = 1; seen.set(k, s); } }
  return { page: j.page, board: j.source?.desktop, strings: [...seen.values()], seedPlaceholders };
}

// ---------- metafields / seed ----------
function richTextToText(v) {
  let j; try { j = typeof v === 'string' ? JSON.parse(v) : v; } catch { return String(v); }
  if (!j || typeof j !== 'object' || j.type !== 'root') return String(v);
  const blocks = [];
  const inline = n => n.type === 'text' ? (n.value || '') : (n.children || []).map(inline).join('');
  const walk = n => {
    if (['paragraph', 'heading', 'list-item'].includes(n.type)) blocks.push(inline(n));
    else (n.children || []).forEach(walk);
  };
  walk(j);
  return blocks.join('\n\n');
}
function metafieldStrings(file, board) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  const pg = (j.pages || []).find(p => p.board === board);
  if (!pg) return null;
  return Object.entries(pg.metafields || {}).map(([k, v]) => {
    const raw = typeof v === 'string' ? v : JSON.stringify(v);
    const text = /^\s*\{\s*"type"\s*:\s*"root"/.test(raw) ? richTextToText(raw) : stripHtml(raw);
    return { path: `metafield ${k} (${pg.handle})`, key: k, raw, text, origin: 'metafield' };
  });
}
function globFiles(pattern) {
  const dir = path.join(WF, path.dirname(pattern));
  const re = new RegExp('^' + path.basename(pattern).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => re.test(f)).map(f => path.join(dir, f)) : [];
}
function seedCorpus() {
  const set = [];
  for (const pat of MAP.seed || []) for (const f of globFiles(pat)) {
    const walk = o => { if (typeof o === 'string') { if (o.length > 1) set.push(ws(stripHtml(o))); } else if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
    try { walk(JSON.parse(fs.readFileSync(f, 'utf8'))); } catch {}
  }
  return set;
}
function allCopyCorpus() {
  const m = [];
  for (const f of globFiles('copy/*.json')) {
    try { const c = extractCopy(f, true); for (const s of c.strings) m.push({ page: c.page, n: ws(s.raw) }); } catch {}
  }
  return m;
}

// ---------- matching ----------
const words = s => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
function dice(a, b) {
  const A = new Set(a), B = new Set(b); if (!A.size || !B.size) return 0;
  let n = 0; for (const x of A) if (B.has(x)) n++; return (2 * n) / (A.size + B.size);
}
function sentences(t) { return t.split(/(?<=[.!?…])\s+|\n+/).map(s => s.trim()).filter(Boolean); }
// candidate segments of the template corpus for fuzzy matching
function segmentsOf(tpl) {
  const segs = [];
  for (const t of tpl) {
    const add = (s, how) => { s = s.trim(); if (s && /[\p{L}\p{N}]/u.test(s)) segs.push({ s, src: t, how }); };
    add(t.text, 'value');
    if (t.raw !== t.text) add(t.raw, 'raw');
    const paras = t.text.split(/\n\n|\n/);
    if (paras.length > 1) paras.forEach(p => add(p, 'line'));
    const sn = sentences(t.text);
    if (sn.length > 1) for (let i = 0; i < sn.length; i++) for (let k = 1; k <= 4 && i + k <= sn.length; k++) add(sn.slice(i, i + k).join(' '), 'sentences');
  }
  const uniq = new Map(); for (const g of segs) if (!uniq.has(g.s)) uniq.set(g.s, g);
  return [...uniq.values()].map(g => ({ ...g, w: words(g.s), tn: typoNorm(g.s).s }));
}
function bestFuzzy(str, segs, exclude) {
  const w = words(str);
  const cands = segs.map(g => ({ g, d: dice(w, g.w) })).filter(x => x.d > 0.2).sort((a, b) => b.d - a.d).slice(0, 8);
  let best = null;
  for (const { g } of cands) {
    if (exclude && exclude(g)) continue;
    const ops = lcsDiff(str, g.s); const r = ratio(ops, str, g.s);
    if (!best || r > best.r) best = { g, ops, r };
  }
  return best;
}
// find the template substring matching the typo-normalised wf string
function typoLocate(wfStr, tpl) {
  const n = typoNorm(wfStr).s; if (!n) return null;
  for (const t of tpl) for (const text of [t.text, t.raw]) {
    const tn = typoNorm(text); const at = tn.s.indexOf(n);
    if (at < 0) continue;
    // short strings (e.g. "01") must match a whole value or line, not a fragment ("0–1")
    // short strings (< 25 chars normalised) must match a whole value or line: a case-insensitive hit inside a longer
    // sentence ("5,000+ decks built" inside "… • 5,000+ Decks Built") is usually a different string, not an edit
    if (n.length < 25 && !text.split(/\n/).some(l => typoNorm(l).s === n)) continue;
    const startIdx = tn.map[at], endIdx = tn.map[at + n.length - 1] + 1;
    // extend to absorb dropped trailing punctuation / closing quotes so the diff shows it
    let s = startIdx, e = endIdx;
    while (s > 0 && PUNCT.has(TYPO_MAP[text[s - 1]] ?? text[s - 1]) && text[s - 1] !== ' ') s--;
    while (e < text.length && (PUNCT.has(TYPO_MAP[text[e]] ?? text[e]) || text[e] === '…')) e++;
    return { t, sub: text.slice(s, e) };
  }
  return null;
}

// Visible text of the wireframe boards for a copy page (desktop + phone + their _N variants), to tell a copy JSON
// extraction gap (template text that is on the board but not in copy/<page>.json) from an invention.
const boardCache = new Map();
function boardText(copyJson) {
  const names = [copyJson.source?.desktop, copyJson.source?.mobile].filter(Boolean);
  const files = new Set();
  for (const n of names) {
    const base = n.replace(/\.dc\.html$/, '');
    for (const f of fs.readdirSync(WF)) if (f === n || new RegExp('^' + base + '_\\d+\\.dc\\.html$').test(f)) files.add(f);
  }
  const out = [];
  for (const f of files) {
    if (!boardCache.has(f)) {
      const h = fs.readFileSync(path.join(WF, f), 'utf8').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/src="data:[^"]*"/g, '');
      boardCache.set(f, [ws(decodeEntities(h.replace(/<[^>]+>/g, ''))), ws(decodeEntities(h.replace(/<[^>]+>/g, ' ')))]);
    }
    out.push(...boardCache.get(f));
  }
  return { files: [...files], text: out };
}
function checkTemplate(tplRel, entry, ctx) {
  const tplFile = path.join(THEME, tplRel);
  const res = { template: tplRel, exists: fs.existsSync(tplFile), pages: [], extras: [], extrasAltered: [], seedIgnoredTpl: 0, otherPageTpl: [], warnings: [], templateStrings: 0 };
  if (!res.exists) return res;
  const warnings = new Set();
  const tplBase = extractTemplate(tplFile, warnings);
  res.templateStrings = tplBase.length;
  const pages = entry.copy.map(c => extractCopy(path.join(WF, c), !!entry.group));
  const metaByPage = new Map();
  for (const p of pages) {
    let meta = [];
    if (entry.metafields) {
      const m = metafieldStrings(path.join(WF, entry.metafields), p.board);
      if (m) meta = m; else warnings.add(`no metafield entry for board ${p.board} in ${entry.metafields}`);
    }
    metaByPage.set(p.page, meta);
  }
  const wfAllNorm = pages.flatMap(p => p.strings.map(s => ws(s.raw)));
  const boards = entry.copy.map(c => boardText(JSON.parse(fs.readFileSync(path.join(WF, c), 'utf8'))));
  const boardTexts = boards.flatMap(b => b.text);
  res.boards = [...new Set(boards.flatMap(b => b.files))];
  res.boardOnly = [];

  for (const p of pages) {
    const tpl = tplBase.concat(metaByPage.get(p.page));
    const tplWs = tpl.map(t => ({ t, a: ws(t.text), b: ws(t.raw) }));
    const segs = segmentsOf(tpl);
    const pr = { page: p.page, board: p.board, seedPlaceholders: p.seedPlaceholders, counts: {}, items: [] };
    const bump = k => pr.counts[k] = (pr.counts[k] || 0) + 1;
    for (const s of p.strings) {
      const item = { wf: s.raw, path: s.path, kind: s.kind, tier: s.tier, admin: s.admin, repeats: s.repeats };
      let hit = tpl.find(t => t.raw === s.raw || t.text === s.raw);
      if (hit) { item.status = 'exact'; item.where = hit.path; item.origin = hit.origin; }
      else if ((hit = tpl.find(t => t.text.includes(s.raw) || t.raw.includes(s.raw)))) { item.status = 'contained'; item.where = hit.path; item.origin = hit.origin; }
      else {
        const n = ws(s.raw);
        const h2 = tplWs.find(x => x.a === n || x.b === n || x.a.includes(n) || x.b.includes(n));
        if (h2) {
          item.status = 'whitespace'; item.where = h2.t.path; item.origin = h2.t.origin;
          const best = bestFuzzy(s.raw, segs, g => !ws(g.s).includes(n));
          if (best) { item.target = best.g.s; item.diff = renderDiff(best.ops); }
        } else {
          const loc = typoLocate(s.raw, tpl);
          if (loc) {
            const ops = lcsDiff(s.raw, loc.sub);
            item.status = 'altered'; item.where = loc.t.path; item.origin = loc.t.origin; item.target = loc.sub;
            item.classes = classify(ops); item.diff = renderDiff(ops);
          } else {
            const best = bestFuzzy(s.raw, segs);
            if (best && best.r >= (s.raw.length < 20 ? 0.75 : 0.6)) { item.status = 'missing-near'; item.where = best.g.src.path; item.origin = best.g.src.origin; item.target = best.g.s; item.similarity = +best.r.toFixed(3); item.diff = renderDiff(best.ops); }
            else { item.status = 'missing'; if (best) { item.closest = best.g.s.slice(0, 160); item.similarity = +best.r.toFixed(3); } }
          }
        }
      }
      // bucket
      let bucket = item.status;
      if (/^missing/.test(item.status)) {
        const n = ws(s.raw);
        if (s.admin) bucket = 'admin-content';
        else if (!/[\p{L}\p{N}]/u.test(n) || /^0?\d$/.test(n)) bucket = 'glyph';
        else if (n.length > 1 && ctx.seed.some(sd => sd === n || (n.length >= 12 && sd.includes(n)))) bucket = 'seed-backed';
        else if (n.length >= 3 && ctx.themeText.includes(n)) { bucket = 'hardcoded'; }
      }
      if (bucket !== item.status) { /* keep status, re-bucket */ }
      else if (s.tier === 'secondary' && !['exact', 'contained'].includes(item.status)) bucket = 'secondary-' + item.status;
      else if (s.admin && /^missing/.test(item.status)) bucket = 'admin-content';
      else if (s.kind !== 'text' && /^missing/.test(item.status)) bucket = s.kind + '-missing';
      item.bucket = bucket; bump(bucket);
      pr.items.push(item);
    }
    res.pages.push(pr);
  }

  // (b) template -> wireframe
  const wfStrings = pages.flatMap(p => p.strings.map(s => s.raw));
  const wfNorm = wfAllNorm;
  const wfTypo = wfStrings.map(s => typoNorm(s).s);
  const wfSegs = segmentsOf(wfStrings.map(s => ({ raw: s, text: s, path: 'wf' })));
  const alteredTargets = new Set(res.pages.flatMap(p => p.items.filter(i => ['altered', 'missing-near', 'whitespace'].includes(i.status)).map(i => i.target && ws(i.target))));
  const allTpl = tplBase.concat(...pages.map(p => metaByPage.get(p.page)));
  const seen = new Set();
  for (const t of allTpl) {
    const units = t.text.split(/\n\n|\n/).map(x => x.trim()).filter(x => /[\p{L}\p{N}]/u.test(x));
    for (const u of (units.length ? units : [t.text])) {
      const n = ws(u); const key = t.path + '\u0000' + n;
      if (seen.has(key)) continue; seen.add(key);
      if (wfNorm.some(w => w.includes(n))) continue;
      // covered by a concatenation of wireframe strings?
      let rest = n; for (const w of [...wfNorm].sort((a, b) => b.length - a.length)) if (w.length >= 2 && rest.includes(w)) rest = rest.split(w).join(' ');
      if (!/[\p{L}\p{N}]/u.test(rest)) continue;
      // the whole value (not just this unit) equals a wireframe string with \n
      if (wfNorm.includes(ws(t.text))) continue;
      if (ctx.seed.some(sd => sd.includes(n))) { res.seedIgnoredTpl++; continue; }
      if (n.length >= 3 && boardTexts.some(b => b.includes(n))) { res.boardOnly.push({ tpl: u, where: t.path, origin: t.origin }); continue; }
      const tn = typoNorm(u).s;
      if (tn && wfTypo.some(w => w.includes(tn) || (w.length > 3 && tn.includes(w) && false))) {
        if (!alteredTargets.has(n)) { const b = bestFuzzy(u, wfSegs); res.extrasAltered.push({ tpl: u, where: t.path, origin: t.origin, wf: b?.g.s, diff: b ? renderDiff(lcsDiff(b.g.s, u)) : '', classes: b ? classify(lcsDiff(b.g.s, u)) : [] }); }
        continue;
      }
      const other = ctx.allCopy.find(c => c.n.includes(n));
      const b = bestFuzzy(u, wfSegs);
      const ex = { tpl: u, where: t.path, origin: t.origin };
      if (other) ex.otherPage = other.page;
      if (b && b.r >= 0.6) { ex.closest = b.g.s; ex.similarity = +b.r.toFixed(3); ex.diff = renderDiff(lcsDiff(b.g.s, u)); ex.alsoReportedAsMissing = alteredTargets.has(n) || [...alteredTargets].some(x => x && x.includes(n)); }
      res.extras.push(ex);
    }
  }
  res.warnings = [...warnings];
  return res;
}

// ---------- run ----------
function themeText() {
  const parts = [];
  for (const d of ['sections', 'snippets', 'blocks', 'layout']) {
    const dir = path.join(THEME, d); if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.liquid')) parts.push(fs.readFileSync(path.join(dir, f), 'utf8').replace(/\{%-?\s*schema[\s\S]*?endschema\s*-?%\}/g, ''));
  }
  const loc = path.join(THEME, 'locales');
  if (fs.existsSync(loc)) for (const f of fs.readdirSync(loc)) if (/^en\.default(\.schema)?\.json$/.test(f) && !f.includes('schema')) parts.push(fs.readFileSync(path.join(loc, f), 'utf8'));
  return ws(decodeEntities(parts.join('\n')));
}
const ctx = { seed: seedCorpus(), allCopy: allCopyCorpus(), themeText: themeText() };
const entries = Object.entries(MAP.templates).filter(([t]) => !args.only || args.only.some(o => t === o || t.endsWith('/' + o) || path.basename(t) === o));
const results = entries.map(([t, e]) => checkTemplate(t, e, ctx));

// ---------- report ----------
const BUCKETS = ['seed-backed', 'hardcoded', 'glyph', 'exact', 'contained', 'whitespace', 'altered', 'missing-near', 'missing', 'alt-missing', 'aria-missing', 'admin-content'];
function summarise(r) {
  const c = {}; for (const p of r.pages) for (const [k, v] of Object.entries(p.counts)) c[k] = (c[k] || 0) + v;
  const sec = Object.entries(c).filter(([k]) => k.startsWith('secondary-')).reduce((a, [, v]) => a + v, 0);
  return { ...c, missingTotal: (c['missing-near'] || 0) + (c.missing || 0), extra: r.extras.length, boardOnly: r.boardOnly?.length || 0, extraAltered: r.extrasAltered.length, secondary: sec };
}
const md = [];
const code = s => '`' + String(s).replace(/`/g, 'ˋ') + '`';
const block = s => '```text\n' + s + '\n```';
md.push(`# Copy check: ${path.basename(THEME)} (${THEME})`, '');
md.push(`Generated ${new Date().toISOString()} by \`qa/copy-check.mjs\`. Wireframe copy: \`${WF}/copy\`. Map: \`${args.map || 'qa/copy-map.json'}\`.`, '');
md.push('Legend: **exact** = identical to a template value (rich text stripped); **contained** = verbatim inside a longer value; **ws** = matches only after collapsing whitespace/line breaks (`⏎` = line break); **altered** (c) = matches only after normalising quotes/dashes/case/punctuation; **near** = missing, closest template text ≥ 60% similar (diff shown, `[-wireframe-]{+template+}`); **missing** = no near match; **alt/aria** = image alt / aria-label text with no match (often set on the media file instead); **admin** = page/article/blog title or body (lives in Shopify Admin content, not in the template; listed, not counted as missing); **extra** (b) = template text not found in this page\'s wireframe copy (seed-backed text ignored); **seed** = missing from the template but present in `seed/*.json` (rendered from metaobjects; ignored); **liquid** = found hard-coded in section/snippet Liquid or the en.default locale; **glyph** = icon-only strings (★ ✓ ✗) and step numbers (01, 02…); **on board only** = template text not in the copy JSON but found verbatim in the board HTML (copy JSON gap, not an error); **2nd** = phone-only / state strings not found.', '');
md.push('| Template | Copy pages | wf strings | exact | contained | ws | altered (c) | missing near | missing | alt/aria | admin | seed | liquid | glyph | extra (b) | extra altered | on board only | 2nd |');
md.push('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
for (const r of results) {
  if (!r.exists) { md.push(`| ${code(r.template)} | – | template not in theme | | | | | | | | | | | | | | | |`); continue; }
  const s = summarise(r); const total = r.pages.reduce((a, p) => a + p.items.length, 0);
  md.push(`| ${code(r.template)} | ${r.pages.map(p => p.page).join(', ')} | ${total} | ${s.exact || 0} | ${s.contained || 0} | ${s.whitespace || 0} | ${s.altered || 0} | ${s['missing-near'] || 0} | ${s.missing || 0} | ${(s['alt-missing'] || 0) + (s['aria-missing'] || 0)} | ${s['admin-content'] || 0} | ${s['seed-backed'] || 0} | ${s.hardcoded || 0} | ${s.glyph || 0} | ${s.extra} | ${s.extraAltered} | ${s.boardOnly} | ${s.secondary} |`);
}
md.push('');
const max = args.maxDiff || 100000;
for (const r of results) {
  if (!r.exists) continue;
  md.push(`## ${r.template}`, '');
  for (const w of r.warnings) md.push(`- ⚠ ${w}`);
  if (r.warnings.length) md.push('');
  for (const p of r.pages) {
    const items = p.items;
    const pick = b => items.filter(i => i.bucket === b);
    md.push(`### ${p.page} (${p.board})`, '');
    md.push(Object.entries(p.counts).map(([k, v]) => `${k}: ${v}`).join(' · ') + (p.seedPlaceholders ? ` · @seed placeholders skipped: ${p.seedPlaceholders}` : ''), '');
    const sect = (title, list, fmt) => { if (!list.length) return; md.push(`#### ${title} (${list.length})`, ''); list.slice(0, max).forEach(i => md.push(fmt(i), '')); };
    sect('(a) Missing: near match (diff wireframe → template)', pick('missing-near'), i => `- ${code(i.path)} → ${code(i.where)} (${i.origin}, similarity ${i.similarity})\n  - wireframe: ${code(vis(i.wf))}\n  - template: ${code(vis(i.target))}\n  - diff: ${code(i.diff)}`);
    sect('(a) Missing: no near match', pick('missing'), i => `- ${code(i.path)}: ${code(vis(i.wf))}${i.closest ? `\n  - closest (${i.similarity}): ${code(vis(i.closest))}` : ''}`);
    sect('(c) Altered: punctuation / quotes / dashes / capitalisation', pick('altered'), i => `- ${code(i.path)} → ${code(i.where)} [${i.classes.join(', ')}]\n  - wireframe: ${code(vis(i.wf))}\n  - template: ${code(vis(i.target))}\n  - diff: ${code(i.diff)}`);
    sect('(a) Whitespace / line-break only', pick('whitespace'), i => `- ${code(i.path)} → ${code(i.where)}: ${code(vis(i.wf))}${i.diff ? `\n  - diff: ${code(i.diff)}` : ''}`);
    sect('Alt / aria text not found', items.filter(i => /^(alt|aria)-missing$/.test(i.bucket)), i => `- ${code(i.path)}: ${code(vis(i.wf))}`);
    sect('Secondary (phone-only / states) not found verbatim', items.filter(i => i.bucket.startsWith('secondary-')), i => `- ${i.bucket.replace('secondary-', '')} ${code(i.path)}: ${code(vis(i.wf))}${i.diff ? `\n  - diff: ${code(i.diff)}` : ''}`);
    sect('Glyph-only strings not found (icons such as ★ ✓ ✗; usually rendered as SVG)', pick('glyph'), i => `- ${code(i.path)}: ${code(vis(i.wf))}`);
    sect('Hard-coded in section/snippet Liquid or en.default locale (not merchant-editable)', pick('hardcoded'), i => `- ${code(i.path)}: ${code(vis(i.wf))}`);
    const sb = pick('seed-backed');
    if (sb.length) md.push(`#### Seed-backed (in seed/*.json, rendered from metaobjects; ignored) (${sb.length})`, '', sb.map(i => code(vis(i.wf).slice(0, 60))).join(' · '), '');
    const adm = pick('admin-content');
    if (adm.length) { md.push(`#### Admin content (page/article title + body; not in template) (${adm.length})`, '', `Not verifiable from the theme. First: ${code(vis(adm[0].wf).slice(0, 120))}`, ''); }
  }
  if (r.extrasAltered.length) {
    md.push(`### (c) Template text that differs from the wireframe only in punctuation/quotes/dashes/case (${r.extrasAltered.length})`, '');
    r.extrasAltered.forEach(e => md.push(`- ${code(e.where)} [${e.classes.join(', ')}]: ${code(vis(e.tpl))}${e.diff ? `\n  - diff: ${code(e.diff)}` : ''}`, ''));
  }
  if (r.boardOnly?.length) {
    md.push(`### Template text found verbatim on the wireframe board but not in the copy JSON (copy extraction gap; OK) (${r.boardOnly.length})`, '', r.boardOnly.map(e => code(vis(e.tpl).slice(0, 70))).join(' · '), '');
  }
  if (r.extras.length) {
    md.push(`### (b) Template text not in the wireframe copy nor on the boards (${r.boards?.join(', ')}) (${r.extras.length})`, '');
    r.extras.forEach(e => md.push(`- ${code(e.where)} (${e.origin}): ${code(vis(e.tpl))}${e.otherPage ? ` — found in copy/${e.otherPage}.json` : ''}${e.closest ? `\n  - closest wireframe (${e.similarity}): ${code(vis(e.closest))}\n  - diff: ${code(e.diff)}${e.alsoReportedAsMissing ? ' (also listed under missing/altered)' : ''}` : ''}`, ''));
  }
  if (r.seedIgnoredTpl) md.push(`_Seed-backed template strings ignored: ${r.seedIgnoredTpl}_`, '');
}
const report = md.join('\n');
const json = { theme: THEME, generated: new Date().toISOString(), results: results.map(r => ({ ...r, summary: r.exists ? summarise(r) : null })) };
if (args.out) { fs.mkdirSync(path.dirname(path.resolve(args.out)), { recursive: true }); fs.writeFileSync(args.out, report); }
const jsonOut = args.json || (args.out ? args.out.replace(/\.md$/, '') + '.json' : null);
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(json, null, 2));
if (!args.out) console.log(report);
else {
  console.log(`Wrote ${args.out}${jsonOut ? ' and ' + jsonOut : ''}`);
  for (const r of results) { if (!r.exists) { console.log(`  ${r.template}: not in theme`); continue; } const s = summarise(r); console.log(`  ${r.template}: missing ${s.missingTotal} · altered ${s.altered || 0} · ws ${s.whitespace || 0} · extra ${s.extra} (+${s.extraAltered} altered) · alt/aria ${(s['alt-missing'] || 0) + (s['aria-missing'] || 0)} · admin ${s['admin-content'] || 0}`); }
}
const bad = results.some(r => r.exists && (() => { const s = summarise(r); return s.missingTotal || s.altered || s.extra || s.extraAltered; })());
process.exit(args.strict && bad ? 1 : 0);
