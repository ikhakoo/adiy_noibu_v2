#!/usr/bin/env node
/* Palette check: the theme may only use the colour tokens defined in assets/adiy-tokens.css.
 *   node palette-check.mjs <themeDir> [--inventory] [--json out.json] [--allowlist file] [--quiet]
 *
 * Fails (exit 1) on any colour literal outside assets/adiy-tokens.css:
 *   - hex colours (#rgb, #rgba, #rrggbb, #rrggbbaa)
 *   - colour functions: rgb() rgba() hsl() hsla() hwb() lab() lch() oklab() oklch() color() color-mix() light-dark()
 *   - CSS named colours (white, black, red, ...)
 * Scanned: assets/*.css, CSS inside liquid ({% style %}, {% stylesheet %}, <style>, style="..."),
 *          SVG colour attributes (fill / stroke / stop-color / flood-color / lighting-color / color) in assets/*.svg and
 *          liquid, string literals in assets/*.js.
 * Allowed everywhere: transparent, currentColor, inherit/initial/unset/none, system colours (forced-colors mode),
 *   and Dawn's settings-driven triplet mechanism rgb(var(--color-*)) / rgba(var(--color-*), <alpha>): the triplets are
 *   printed by snippets/head-styles.liquid from theme colour settings (checked below to be palette values).
 * Inside assets/adiy-tokens.css: hex values must be palette colours (the 11 tokens); color-mix() of tokens is allowed.
 * config/settings_data.json, config/settings_schema.json, templates/*.json, sections/*.json and {% schema %} JSON:
 *   every hex string value (colour settings and defaults) must be a palette colour.
 *
 * Allowlist (default: palette-allowlist.json next to this script): [{ "file": "assets/x.css", "match": "literal text",
 *   "reason": "why" }]. "match" is a substring of the offending literal; "file" may be a glob with * . Every entry needs
 *   a reason. Unused entries are reported (not fatal).
 * --inventory : print every colour literal found (including allowed Dawn triplet usages) with file:line.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const optVals = new Set(['--json', '--allowlist'].map((n) => opt(n)).filter(Boolean));
const root = path.resolve(args.find((a) => !a.startsWith('--') && !optVals.has(a)) || '.');
const here = path.dirname(fileURLToPath(import.meta.url));
const allowFile = opt('--allowlist') || path.join(here, 'palette-allowlist.json');
const TOKENS = 'assets/adiy-tokens.css';

const PALETTE = ['#194636', '#eff9f5', '#000000', '#121212', '#6f6f6f', '#a0a0a0', '#e0e0e0', '#f5f5f5', '#ffffff', '#b3261e', '#fdecea'];

const NAMED = new Set(('aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood ' +
  'cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen ' +
  'darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray ' +
  'darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia ' +
  'gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender ' +
  'lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink ' +
  'lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon ' +
  'mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise ' +
  'mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid ' +
  'palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red ' +
  'rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow ' +
  'springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen').split(' '));
const COLOR_FN = /\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark)\(/gi;
// properties whose values can never be colours (keyword lists that happen to share names, e.g. none)
const NON_COLOR_PROPS = /^(font|font-family|content|animation|animation-name|transition|transition-property|grid-template-areas|grid-area|counter-reset|counter-increment|quotes|will-change|view-transition-name|container-name)$/i;

const rel = (f) => path.relative(root, f).split(path.sep).join('/');
const read = (f) => fs.readFileSync(f, 'utf8');
const lsr = (dir, re) => {
  const out = [];
  const walk = (d) => { if (!fs.existsSync(d)) return; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (re.test(e.name)) out.push(p); } };
  walk(path.join(root, dir));
  return out.sort();
};
const lineAt = (text, idx) => text.slice(0, idx).split('\n').length;
const blank = (s) => s.replace(/[^\n]/g, ' ');

// Replace CSS comments and liquid tags/outputs with spaces (keeps offsets and line numbers).
function maskCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, blank)
    .replace(/\{%[\s\S]*?%\}/g, blank)
    .replace(/\{\{[\s\S]*?\}\}/g, (m) => ' '.repeat(m.length).replace(/^ /, '0')); // liquid output = a value, not a colour
}

// matching ")" for "(" at index i
function closeParen(s, i) {
  let d = 0;
  for (let j = i; j < s.length; j++) { if (s[j] === '(') d++; else if (s[j] === ')') { d--; if (!d) return j; } }
  return s.length - 1;
}

const findings = []; // { file, line, kind, literal, context, allowed: 'dawn'|'allowlist'|null }

// Scan one CSS declaration value. base = offset of value in `text` (masked), raw = original text for reporting.
function scanValue(file, text, raw, base, value, prop) {
  if (NON_COLOR_PROPS.test(prop)) return;
  let v = value.replace(/url\([^)]*\)/gi, blank).replace(/(["'])(?:(?!\1).)*\1/g, blank);
  const push = (idx, len, kind, allowed = null) => {
    const at = base + idx;
    const line = lineAt(text, at);
    const literal = raw.slice(at, at + len).replace(/\s+/g, ' ');
    const lineText = raw.split('\n')[line - 1].trim();
    findings.push({ file, line, kind, literal, context: lineText.slice(0, 160), prop, allowed });
  };
  // functions (outermost only)
  COLOR_FN.lastIndex = 0;
  let m;
  const covered = [];
  while ((m = COLOR_FN.exec(v))) {
    const open = m.index + m[0].length - 1;
    const close = closeParen(v, open);
    const inner = v.slice(open + 1, close);
    const fn = m[1].toLowerCase();
    let allowed = null;
    if ((fn === 'rgb' || fn === 'rgba') && /^\s*var\(\s*--color-[\w-]+\s*\)\s*(,[\s\S]*)?$/.test(inner) && !/#|\b(rgba?|hsla?|color-mix)\(/i.test(inner.replace(/^\s*var\([^)]*\)/, ''))) allowed = 'dawn';
    push(m.index, close - m.index + 1, fn, allowed);
    covered.push([m.index, close]);
    COLOR_FN.lastIndex = close + 1;
  }
  const inFn = (i) => covered.some(([a, b]) => i >= a && i <= b);
  // hex
  for (const h of v.matchAll(/(^|[^\w&-])(#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4}))(?![\w-])/g)) {
    const i = h.index + h[1].length;
    if (!inFn(i)) push(i, h[2].length, 'hex');
  }
  // named colours: whole identifiers only (not part of --custom-names, class-like or var() names)
  for (const w of v.matchAll(/[\w-]+/g)) {
    if (NAMED.has(w[0].toLowerCase()) && !inFn(w.index)) push(w.index, w[0].length, 'named');
  }
}

// Split CSS into declarations: segments ended by "{" are preludes; others are "prop: value".
function scanCss(file, raw, offset = 0, whole = raw, maskedWhole = null) {
  const masked = maskCss(raw);
  const mw = maskedWhole || masked;
  let start = 0;
  for (let i = 0; i <= masked.length; i++) {
    const c = masked[i];
    if (c === '{' || c === '}' || c === ';' || i === masked.length) {
      if (c !== '{') {
        const seg = masked.slice(start, i);
        const colon = seg.indexOf(':');
        if (colon > 0) {
          const prop = seg.slice(0, colon).trim();
          if (/^-{0,2}[a-zA-Z][\w-]*$/.test(prop)) scanValue(file, mw, whole, offset + start + colon + 1, seg.slice(colon + 1), prop);
        }
      }
      start = i + 1;
    }
  }
}

// ---------- collect ----------
const files = { css: [], liquid: [], svg: [], js: [] };
files.css = lsr('assets', /\.css$/).filter((f) => rel(f) !== TOKENS);
for (const d of ['layout', 'sections', 'snippets', 'blocks', 'templates']) files.liquid.push(...lsr(d, /\.liquid$/));
files.svg = lsr('assets', /\.svg$/);
files.js = lsr('assets', /\.js$/);

for (const f of files.css) { const t = read(f); scanCss(rel(f), t); }

const SVG_ATTR = /\b(fill|stroke|stop-color|flood-color|lighting-color|color)\s*=\s*(["'])([^"']*)\2/gi;
function scanSvgAttrs(file, text, masked) {
  for (const m of masked.matchAll(SVG_ATTR)) {
    const valStart = m.index + m[0].indexOf(m[2]) + 1;
    scanValue(file, masked, text, valStart, m[3], m[1]);
  }
}

for (const f of files.liquid) {
  const t = read(f);
  // never look inside {% schema %} (setting defaults are JSON, checked under config) or {% comment %}
  let masked = t
    .replace(/\{%-?\s*schema\s*-?%\}[\s\S]*?\{%-?\s*endschema\s*-?%\}/g, blank)
    .replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, blank)
    .replace(/\{%-?\s*doc\s*-?%\}[\s\S]*?\{%-?\s*enddoc\s*-?%\}/g, blank);
  const blocks = [
    /(\{%-?\s*style\s*-?%\})([\s\S]*?)\{%-?\s*endstyle\s*-?%\}/g,
    /(\{%-?\s*stylesheet\s*-?%\})([\s\S]*?)\{%-?\s*endstylesheet\s*-?%\}/g,
    /(<style\b[^>]*>)([\s\S]*?)<\/style>/gi,
  ];
  for (const re of blocks) {
    for (const m of masked.matchAll(re)) {
      const off = m.index + m[1].length;
      scanCss(rel(f), m[2], off, t, maskCss(masked));
    }
  }
  // style="..." attributes (single declarations list)
  const mm = maskCss(masked.replace(/(\{%-?\s*(?:style|stylesheet)\s*-?%\}[\s\S]*?\{%-?\s*end(?:style|stylesheet)\s*-?%\}|<style\b[^>]*>[\s\S]*?<\/style>)/gi, blank));
  for (const m of mm.matchAll(/\sstyle\s*=\s*(["'])([^"']*)\1/gi)) {
    const off = m.index + m[0].indexOf(m[1]) + 1;
    const body = m[2];
    let s = 0;
    for (let i = 0; i <= body.length; i++) {
      if (body[i] === ';' || i === body.length) {
        const seg = body.slice(s, i); const c = seg.indexOf(':');
        if (c > 0) scanValue(rel(f), mm, t, off + s + c + 1, seg.slice(c + 1), seg.slice(0, c).trim());
        s = i + 1;
      }
    }
  }
  scanSvgAttrs(rel(f), t, mm);
}

for (const f of files.svg) {
  const t = read(f);
  scanSvgAttrs(rel(f), t, t);
  for (const m of t.matchAll(/\sstyle\s*=\s*(["'])([^"']*)\1/gi)) scanCss(rel(f), m[2], m.index + m[0].indexOf(m[1]) + 1, t);
}

for (const f of files.js) {
  const t = read(f);
  for (const m of t.matchAll(/(["'`])(#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3}))\1|\b(rgba?|hsla?)\(\s*\d/g)) {
    const line = lineAt(t, m.index);
    findings.push({ file: rel(f), line, kind: m[2] ? 'hex' : m[3], literal: (m[2] || m[0]), context: t.split('\n')[line - 1].trim().slice(0, 160), prop: 'js', allowed: null });
  }
}

// ---------- tokens file: palette hex only ----------
const tokenIssues = [];
const tokFile = path.join(root, TOKENS);
const tokText = fs.existsSync(tokFile) ? read(tokFile) : '';
if (!tokText) tokenIssues.push({ file: TOKENS, line: 0, literal: '', reason: 'missing tokens file' });
const tokMasked = maskCss(tokText);
for (const m of tokMasked.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
  if (!PALETTE.includes(m[0].toLowerCase())) tokenIssues.push({ file: TOKENS, line: lineAt(tokText, m.index), literal: m[0], reason: 'hex not in the 11-colour palette' });
}
for (const m of tokMasked.matchAll(/\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/g)) {
  tokenIssues.push({ file: TOKENS, line: lineAt(tokText, m.index), literal: m[0], reason: 'use color-mix() of a palette token instead' });
}

// ---------- config: colour settings must be palette values ----------
const configIssues = [];
const parseJson = (txt) => JSON.parse(txt.replace(/^﻿?\s*\/\*[\s\S]*?\*\/\s*/, ''));
const walkColours = (node, where, out) => {
  if (Array.isArray(node)) node.forEach((n, i) => walkColours(n, `${where}[${i}]`, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) walkColours(v, `${where}.${k}`, out);
  else if (typeof node === 'string' && /^#(?:[0-9a-fA-F]{3}){1,2}$/.test(node.trim())) out.push([where, node]);
};
// settings, template / section-group JSON and {% schema %} defaults (e.g. a color setting default)
const jsonSources = ['config/settings_data.json', 'config/settings_schema.json']
  .map((cf) => [cf, () => read(path.join(root, cf))])
  .filter(([cf]) => fs.existsSync(path.join(root, cf)));
for (const f of [...lsr('templates', /\.json$/), ...lsr('sections', /\.json$/)]) jsonSources.push([rel(f), () => read(f)]);
for (const f of files.liquid) {
  const m = read(f).match(/\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/);
  if (m) jsonSources.push([rel(f) + ' {% schema %}', () => m[1]]);
}
for (const [cf, get] of jsonSources) {
  let data; try { data = parseJson(get()); } catch (e) { configIssues.push({ file: cf, where: '', literal: '', reason: `parse error: ${e.message}` }); continue; }
  const out = []; walkColours(data, '', out);
  for (const [where, val] of out) if (!PALETTE.includes(val.toLowerCase())) configIssues.push({ file: cf, where, literal: val, reason: 'colour value not in palette' });
}

// ---------- allowlist ----------
let allow = [];
if (fs.existsSync(allowFile)) allow = JSON.parse(read(allowFile));
const badAllow = allow.filter((a) => !a.reason || !a.file || !a.match);
const globRe = (g) => new RegExp('^' + g.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$');
const used = new Set();
for (const f of findings) {
  if (f.allowed) continue;
  const i = allow.findIndex((a) => a.file && a.match && globRe(a.file).test(f.file) && f.literal.includes(a.match));
  if (i >= 0) { f.allowed = 'allowlist'; f.reason = allow[i].reason; used.add(i); }
}
const unused = allow.filter((_, i) => !used.has(i));

// ---------- report ----------
const failing = findings.filter((f) => !f.allowed);
const dawn = findings.filter((f) => f.allowed === 'dawn');
const listed = findings.filter((f) => f.allowed === 'allowlist');
const quiet = flag('--quiet');
const out = [];
if (flag('--inventory')) {
  out.push(`# Colour literal inventory (${root})`);
  for (const f of findings) out.push(`${f.file}:${f.line}\t${f.kind}\t${f.literal}\t${f.allowed ? '[' + f.allowed + ']' : '[FAIL]'}\t${f.prop}`);
  const distinct = new Map();
  for (const f of findings) { const k = f.literal.toLowerCase().replace(/\s+/g, ''); distinct.set(k, (distinct.get(k) || 0) + 1); }
  out.push(`\n# distinct literals: ${distinct.size}`);
  for (const [k, n] of [...distinct].sort((a, b) => b[1] - a[1])) out.push(`${String(n).padStart(5)}  ${k}`);
}
if (!quiet || failing.length || tokenIssues.length || configIssues.length || badAllow.length) {
  for (const f of failing) out.push(`FAIL ${f.file}:${f.line}  ${f.kind}  ${f.literal}   | ${f.context}`);
  for (const t of tokenIssues) out.push(`FAIL ${t.file}:${t.line}  ${t.literal}  ${t.reason}`);
  for (const c of configIssues) out.push(`FAIL ${c.file} ${c.where}  ${c.literal}  ${c.reason}`);
  for (const a of badAllow) out.push(`FAIL allowlist entry without file/match/reason: ${JSON.stringify(a)}`);
}
if (!quiet) for (const a of unused) out.push(`note: unused allowlist entry ${a.file} "${a.match}"`);
const total = failing.length + tokenIssues.length + configIssues.length + badAllow.length;
out.push(`palette-check: ${total} issue(s); ${findings.length} colour literals scanned (${dawn.length} Dawn triplet uses allowed, ${listed.length} allowlisted) in ${files.css.length} css, ${files.liquid.length} liquid, ${files.svg.length} svg, ${files.js.length} js`);
console.log(out.join('\n'));
if (opt('--json')) fs.writeFileSync(opt('--json'), JSON.stringify({ root, issues: total, failing, tokenIssues, configIssues, allowlisted: listed, dawn: dawn.length, unusedAllow: unused }, null, 2));
process.exit(total ? 1 : 0);
