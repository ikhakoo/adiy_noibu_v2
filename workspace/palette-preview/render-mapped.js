#!/usr/bin/env node
/* Palette preview: render wireframe boards with every off-palette colour swapped for its
 * suggested brand-palette mapping (analysis/99-decisions.md, section A1).
 *
 *   cd /home/user/wireframe
 *   export NODE_PATH=/opt/node-tools/node_modules
 *   node palette-preview/render-mapped.js                  # the default six boards
 *   node palette-preview/render-mapped.js Main MState      # any boards
 *   MAP_ERRORS=1 node palette-preview/render-mapped.js     # also map the error reds
 *
 * Output (palette-preview/out/):
 *   <Board>-mapped.png   native width, same size as shots/<Board>.png
 *   <Board>-compare.png  shots/<Board>.png | mapped, side by side, <=1600px wide
 *   report.json          per board: contrast failures (before/after), colours still off-palette
 *   contrast.md          the same as a readable list
 *   mapping.json         the hex -> role -> target table that was applied
 *
 * This is a copy of tools/render.js (not edited, not imported because it runs on load) with
 * one extra step after the board settles: recolour() runs in the page and
 *   1. rewrites every colour in every CSS rule (incl. @media, :hover, ::before, keyframes),
 *   2. rewrites every inline style attribute,
 *   3. rewrites SVG presentation attributes (fill, stroke, stop-color ...),
 * choosing the target by the role of the property (background / text / border / svg fill).
 * Text colours are then re-checked against the (mapped) background they sit on: text that
 * ends up on a dark band gets the "on dark" target (white at 85%) instead.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');            // /home/user/wireframe
const TOOLS = path.join(ROOT, 'tools');
const SHOTS = path.join(ROOT, 'shots');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const OUT = path.resolve(opt('--out', path.join(__dirname, 'out')));
const WAIT = +opt('--wait', 1200);
const JOBS = +opt('--jobs', 3);
const MAP_ERRORS = !!process.env.MAP_ERRORS;
const canvas = JSON.parse(fs.readFileSync(path.join(ROOT, 'canvas.json'), 'utf8')).boards;
const expectH = {};
for (const k in canvas) { const m = k.match(/^(.*?)(_\d+)?\.dc\.html$/); expectH[m[1]] = (expectH[m[1]] || 0) + canvas[k].h; }
let names = args.filter(a => !a.startsWith('--')).map(a => a.replace(/\.dc\.html$/, ''));
if (!names.length) names = ['Main', 'MMain', 'ProductWood', 'MProductWood', 'State', 'Reviews'];
fs.mkdirSync(OUT, { recursive: true });

/* ------------------------------------------------------------------ mapping table */
const G = '#194636', W = '#ffffff', T = '#EFF9F5', ON_DARK = 'rgba(255,255,255,.85)';
const BG = '#F7F9FA', GREY = '#F5F5F5', LINE = '#E0E0E0', INK = '#121212', BODY = 'rgba(18,18,18,.75)', MID = '#555555', SOFT = '#6F6F6F';
// role targets: bg | text (on light) | dark (text that sits on a dark band) | border | fill (svg)
const fam = {
  darkGreen:  { bg: G, text: G, dark: ON_DARK, border: G, fill: G },
  hoverGreen: { bg: G, text: G, dark: ON_DARK, border: G, fill: G },
  tint:       { bg: T, text: G, dark: ON_DARK, border: LINE, fill: T },
  tintAccent: { bg: T, text: G, dark: ON_DARK, border: G, fill: G },      // focus ring, saturated mints
  nearBlack:  { bg: G, text: INK, dark: W, border: G, fill: INK },
  beigeLight: { bg: BG, text: SOFT, dark: ON_DARK, border: LINE, fill: LINE },
  beigeMid:   { bg: GREY, text: SOFT, dark: ON_DARK, border: LINE, fill: LINE },
  beigeDark:  { bg: LINE, text: SOFT, dark: ON_DARK, border: LINE, fill: LINE },
  brownDark:  { bg: G, text: BODY, dark: ON_DARK, border: G, fill: G },
  brownMid:   { bg: T, text: MID, dark: ON_DARK, border: LINE, fill: G },
  gold:       { bg: T, text: G, dark: ON_DARK, border: LINE, fill: G },   // accent labels / gold headings
  yellow:     { bg: T, text: G, dark: ON_DARK, border: G, fill: G },
  redStrong:  { bg: G, text: G, dark: ON_DARK, border: G, fill: G },      // sale timer / sale price
  redLight:   { bg: T, text: G, dark: ON_DARK, border: LINE, fill: T },
  blue:       { bg: G, text: G, dark: ON_DARK, border: G, fill: G },
  navyText:   { bg: G, text: INK, dark: W, border: G, fill: INK },
  trustpilot: { bg: G, text: G, dark: ON_DARK, border: G, fill: G },
  greyGreenDark:  { bg: GREY, text: MID, dark: ON_DARK, border: LINE, fill: MID },
  greyGreenLight: { bg: GREY, text: SOFT, dark: ON_DARK, border: LINE, fill: SOFT },
  keep: null,                                                              // left as is (decision needed)
};
const groups = {
  darkGreen: '#1B4D3E #1E4D3B #1B3D2F #3A6958 #396958 #426B58 #2D5A43 #1D4333 #3F7B6B #2C594D #1B4332 #12352A #22513F #0F2D22 #2B5A49 #17603F',
  hoverGreen: '#123327 #123426 #143528 #132E23 #0D261D #122B21 #2B5244 #2B4F42',
  tint: '#EDF3F0 #EEF4EE #E3EDE8 #E8F3ED #EEF6F2 #EEF3EF #EEF3F0 #E8F0EC #F2F7F4 #EAF3EF #F0F8F5 #D7E3DD #DEE9E0 #E3E8E5 #F3F5F4 #CFD9D3 #CFE0D8 #C2DDD6 #9FE0C0',
  tintAccent: '#7FB39F #9FC2B3 #7ECFB5',
  nearBlack: '#292A29 #1E1E1E #1C1D1A #1A1D1A #232723 #2E332E #20221D #1B201E #1C1B18 #18201C #1C2620 #111810 #1C1C19',
  beigeLight: '#F5F3EE #F2EEE9 #F7F5F3 #F0ECE8 #F6F4F2 #F4F3F0 #F5F3F1 #FAF9F5 #FAF9F6 #F4F5F2 #F2F1F0 #FBF6F0 #FBF3E2',
  beigeMid: '#EEEAE4 #ECE8E4 #E5E3DD #E4E2DD #EBE8E1 #EEEEEB #F3E7D8',
  beigeDark: '#E3E0D8 #CFCAC0 #DDE1DA #D3D0C8',
  brownDark: '#4A3E3D #4F453F #26170C #3E261A #4F3A25 #3D2B1F #2B1C11',
  brownMid: '#968068 #9C7C5D #6B5A2E #755845 #7A5512 #7A716B #8A8580',
  gold: '#C4A484 #D2C4BC #D2B48C #B3923B #E2C792 #E9C8A7',
  yellow: '#E9B949 #E8A33C #F2C94C',
  redStrong: '#A33429 #FF5A5F #B03A2E #E5735B',
  redLight: '#FFEEEE #F5C0BC #FDF0EC #F2C6B9',
  blue: '#0000EE #0066CC #1E5FA6 #4177AD #305D8A',
  navyText: '#002B49',
  trustpilot: '#00B67A #73CF11 #FFCE00 #FF8622 #FF5023',
  greyGreenDark: '#3E4A44 #4A554A #2B3834 #4F5F5B',
  greyGreenLight: '#59635F #5C6862 #7C938D',
  // decision needed: kept so the preview shows them as they are
  keepError: '#B3261E #9C231B #FDECEA #FDF1F0 #FFB4AC',
  keepThirdParty: '#4A4AF4 #FFA8CD #0B051D #5A31F4 #52C41A #FFD773 #B5CC18 #F3F6D8 #F8FAF0',
};
if (MAP_ERRORS) { groups.redStrong += ' #B3261E #9C231B'; groups.redLight += ' #FDECEA #FDF1F0 #FFB4AC'; groups.keepError = ''; }
const MAP = {};      // '#rrggbb' -> {family, bg, text, dark, border, fill} | {family, keep:true}
for (const g in groups) for (const h of groups[g].split(/\s+/).filter(Boolean)) {
  MAP[h.toLowerCase()] = fam[g] ? Object.assign({ family: g }, fam[g]) : { family: g, keep: true };
}
// #000 is only mapped as an opaque background (black footer / hover); black text and
// translucent black shadows/overlays are neutral and stay.
MAP['#000000'] = { family: 'black', bgOnly: true, bg: G, text: null, dark: null, border: null, fill: null };
fs.writeFileSync(path.join(OUT, 'mapping.json'), JSON.stringify({ groups, roles: fam, MAP }, null, 1));

/* ------------------------------------------------------------------ in-page step */
// runs inside the page (serialised by Playwright)
function recolour(MAP) {
  const hex2 = n => n.toString(16).padStart(2, '0');
  const parse = s => {
    s = String(s).trim();
    let m = s.match(/^#([0-9a-f]{3,8})$/i);
    if (m) { let h = m[1]; if (h.length <= 4) h = h.split('').map(c => c + c).join(''); return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 }; }
    m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+%?)\s*)?\)$/i);
    if (m) { let a = m[4] == null ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]); return { r: +m[1], g: +m[2], b: +m[3], a }; }
    return null;
  };
  const key = c => '#' + hex2(Math.round(c.r)) + hex2(Math.round(c.g)) + hex2(Math.round(c.b));
  const fmt = c => c.a >= 0.999 ? `rgb(${c.r}, ${c.g}, ${c.b})` : `rgba(${c.r}, ${c.g}, ${c.b}, ${+c.a.toFixed(3)})`;
  const COLOR_RE = /#[0-9a-f]{3,8}\b|rgba?\([^()]*\)/gi;
  const roleOf = p => {
    if (/^(fill|stroke|stop-color|flood-color|lighting-color)$/.test(p)) return 'fill';
    if (/^(color|-webkit-text-fill-color|caret-color|-webkit-text-stroke-color|text-decoration-color|text-emphasis-color)$/.test(p)) return 'text';
    if (/^background/.test(p)) return 'bg';
    if (/border|outline|shadow|column-rule|accent-color/.test(p)) return 'border';
    if (/^--/.test(p)) return /text|fg|ink|font/.test(p) ? 'text' : /border|line|ring|shadow/.test(p) ? 'border' : 'bg';
    return null;
  };
  const stats = {};
  const mapColour = (str, role, ctx) => {
    const c = parse(str); if (!c) return null;
    const k = key(c), m = MAP[k]; if (!m || m.keep) return null;
    if (m.bgOnly && !(role === 'bg' && c.a >= 0.999)) return null;
    const t = m[role]; if (!t) return null;
    const tc = parse(t); tc.a = tc.a * c.a;
    stats[k + ' ' + role + ' ' + ctx] = (stats[k + ' ' + role + ' ' + ctx] || 0) + 1;
    return fmt(tc);
  };
  const mapValue = (val, role, ctx) => val.replace(COLOR_RE, s => mapColour(s, role, ctx) || s);
  const mapDecl = (st, ctx) => {
    if (!st) return;
    const props = []; for (let i = 0; i < st.length; i++) props.push(st[i]);
    for (const p of props) {
      const role = roleOf(p); if (!role) continue;
      const v = st.getPropertyValue(p); if (!v || !COLOR_RE.test(v)) { COLOR_RE.lastIndex = 0; continue; }
      COLOR_RE.lastIndex = 0;
      const nv = mapValue(v, role, ctx);
      if (nv !== v) st.setProperty(p, nv, st.getPropertyPriority(p));
    }
  };
  const walkRules = rules => { for (const r of rules) { if (r.style) mapDecl(r.style, 'css'); if (r.cssRules) walkRules(r.cssRules); } };
  for (const sh of document.styleSheets) { try { walkRules(sh.cssRules); } catch (e) { /* cross-origin font css */ } }
  for (const el of document.querySelectorAll('[style]')) mapDecl(el.style, 'inline');
  for (const el of document.querySelectorAll('[fill],[stroke],[stop-color],[flood-color],[color]')) {
    for (const a of ['fill', 'stroke', 'stop-color', 'flood-color', 'color']) {
      const v = el.getAttribute(a); if (!v) continue;
      const nv = mapValue(v, a === 'color' ? 'text' : 'fill', 'attr'); if (nv !== v) el.setAttribute(a, nv);
    }
  }
  return stats;
}

// contrast / background helpers (in page). Used before and after recolouring.
function textAudit(opts) {
  const parse = s => { const m = String(s).match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+)\s*)?\)/); return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] == null ? 1 : +m[4] } : null; };
  const over = (top, bot) => ({ r: top.r * top.a + bot.r * (1 - top.a), g: top.g * top.a + bot.g * (1 - top.a), b: top.b * top.a + bot.b * (1 - top.a), a: 1 });
  const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = c => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  const W = innerWidth, H = innerHeight;
  window.__orig = window.__orig || new Map();
  const out = [];
  let id = 0;
  const all = document.querySelectorAll('x-dc *');
  for (const el of all) {
    if (/^(SCRIPT|STYLE|SVG|svg|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) continue;
    const tn = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim().length > 0);
    if (!tn) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility !== 'visible' || cs.display === 'none') continue;
    const rng = document.createRange(); rng.selectNodeContents(tn);
    const rect = [...rng.getClientRects()].find(r => r.width > 1 && r.height > 1);
    if (!rect) continue;
    const x = rect.left + Math.min(rect.width / 2, 6), y = rect.top + rect.height / 2;
    if (x < 0 || y < 0 || x >= W || y >= H) continue;
    let op = 1; for (let p = el; p && p !== document.documentElement; p = p.parentElement) op *= +getComputedStyle(p).opacity;
    if (op < 0.2) continue;
    const stack = document.elementsFromPoint(x, y);
    let i = stack.indexOf(el);
    if (i < 0) { const j = stack.findIndex(s => el.contains(s) || s.contains(el)); if (j < 0) continue; i = j; }
    // collect background layers from the text element downwards, until opaque
    const layers = []; let onImage = false;
    for (let k = i; k < stack.length; k++) {
      const s = stack[k], scs = getComputedStyle(s);
      if (/^(IMG|VIDEO|CANVAS|PICTURE)$/.test(s.tagName) && !el.contains(s)) { onImage = true; layers.push({ r: 217, g: 217, b: 217, a: 1 }); break; }
      if (scs.backgroundImage && scs.backgroundImage !== 'none' && /url\(/.test(scs.backgroundImage)) { onImage = true; layers.push({ r: 217, g: 217, b: 217, a: 1 }); break; }
      const bc = parse(scs.backgroundColor);
      if (bc && bc.a > 0) { layers.push(bc); if (bc.a >= 0.999) break; }
      if (scs.backgroundImage && /gradient/.test(scs.backgroundImage)) { const g = scs.backgroundImage.match(/rgba?\([^()]*\)/); if (g) { const gc = parse(g[0]); layers.push(gc); if (gc.a >= 0.999) break; } }
    }
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    for (let k = layers.length - 1; k >= 0; k--) bg = over(layers[k], bg);
    const fg0 = parse(cs.color); if (!fg0) continue;
    const fg = over(Object.assign({}, fg0, { a: fg0.a * Math.min(1, op) }), bg);
    const size = parseFloat(cs.fontSize), weight = +cs.fontWeight || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    if (!el.__pid) el.__pid = ++id;
    out.push({ el, pid: el.__pid, text: tn.textContent.trim().replace(/\s+/g, ' ').slice(0, 60), fg: hex(fg), fgRaw: cs.color, bg: hex(bg), bgLum: lum(bg), onImage, ratio: +ratio(fg, bg).toFixed(2), need: large ? 3 : 4.5, size, weight, y: Math.round(y) });
  }
  return out;
}

// background of every painted box and of what is behind it (ancestor chain), for collision checks
function boxAudit() {
  const parse = s => { const m = String(s).match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+)\s*)?\)/); return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] == null ? 1 : +m[4] } : null; };
  const over = (t, b) => ({ r: t.r * t.a + b.r * (1 - t.a), g: t.g * t.a + b.g * (1 - t.a), b: t.b * t.a + b.b * (1 - t.a), a: 1 });
  const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = c => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  const res = new Map();
  for (const el of document.querySelectorAll('x-dc *')) {
    const cs = getComputedStyle(el); const own = parse(cs.backgroundColor);
    if (!own || own.a < 0.05 || cs.display === 'none' || cs.visibility !== 'visible') continue;
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
    const layers = [];
    for (let p = el.parentElement; p; p = p.parentElement) { const c = parse(getComputedStyle(p).backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= 0.999) break; } }
    let back = { r: 255, g: 255, b: 255, a: 1 }; for (let k = layers.length - 1; k >= 0; k--) back = over(layers[k], back);
    const me = over(own, back), a = lum(me), b = lum(back);
    const hasBorder = ['Top', 'Right', 'Bottom', 'Left'].some(s => parseFloat(cs['border' + s + 'Width']) > 0 && (parse(cs['border' + s + 'Color']) || {}).a > 0);
    res.set(el, { bg: hex(me), back: hex(back), backLum: b, ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), w: r.width, h: r.height, hasBorder, text: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) });
  }
  return res;
}

const shell = (name) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${name}</title>
<style>img[src*="/_blob/"],video[poster*="/_blob/"]{background:#d9d9d9}</style>
<script src="/__tools/dc-runtime.js"></script>
<script>
(function(){const fix=i=>{const s=i.getAttribute('src')||'';if(s.indexOf('/_blob/')<0||s.indexOf('?')>=0)return;
const w=parseFloat(i.style.maxWidth)||0,h=parseFloat(i.style.maxHeight)||0;if(!w&&!h)return;
i.setAttribute('src',s+'?w='+(w||h)+'&h='+(h||w))};
new MutationObserver(L=>L.forEach(m=>{if(m.type==='attributes')fix(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.tagName==='IMG')fix(n);n.querySelectorAll&&n.querySelectorAll('img').forEach(fix)})}))
.observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['src']})})();
</script></head><body>
<script>window.__done=DC.renderBoard(${JSON.stringify(name)},null).then(()=>document.fonts.ready).then(()=>'ok',e=>'ERR '+(e&&e.stack||e));</script>
</body></html>`;

/* identical to tools/render.js: grey placeholder PNGs + offline fonts */
const zlib = require('zlib');
const pngCache = new Map();
function greyPng(w, h) {
  w = Math.max(1, Math.min(4000, Math.round(w))); h = Math.max(1, Math.min(4000, Math.round(h)));
  const k = w + 'x' + h; if (pngCache.has(k)) return pngCache.get(k);
  const crcT = []; for (let n = 0; n < 256; n++) { let c = n; for (let i = 0; i < 8; i++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
  const crc = b => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 0;
  const row = Buffer.alloc(w + 1, 0xd9); row[0] = 0;
  const raw = Buffer.alloc((w + 1) * h); for (let y = 0; y < h; y++) row.copy(raw, y * (w + 1));
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
  pngCache.set(k, png); return png;
}
const FONT_DIR = path.join(TOOLS, 'node_modules/@fontsource/outfit/files');
const FONT_CSS = [100, 200, 300, 400, 500, 600, 700, 800, 900].map(w =>
  `@font-face{font-family:'Outfit';font-style:normal;font-display:block;font-weight:${w};src:url(http://dc.local/__fonts/outfit-latin-${w}-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n` +
  `@font-face{font-family:'Outfit';font-style:normal;font-display:block;font-weight:${w};src:url(http://dc.local/__fonts/outfit-latin-ext-${w}-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}`
).join('\n');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };

async function main() {
  const browser = await chromium.launch();
  const report = {};
  const queue = names.slice();
  const worker = async () => { while (queue.length) await one(queue.shift()); };
  async function one(name) {
    const b = canvas[name + '.dc.html'] || {};
    const w = b.w || 1440, H = expectH[name] || b.h || 900;
    const ctx = await browser.newContext({ viewport: { width: w, height: H }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
    await page.route('**/*', async route => {
      const u = new URL(route.request().url());
      if (u.pathname.startsWith('/_blob/')) return route.fulfill({ status: 200, contentType: 'image/png', body: greyPng(+u.searchParams.get('w') || 8, +u.searchParams.get('h') || 8) });
      if (u.hostname === 'fonts.googleapis.com') return route.fulfill({ status: 200, contentType: 'text/css', body: FONT_CSS });
      if (u.hostname !== 'dc.local') return route.abort();
      if (u.pathname === '/__shell') return route.fulfill({ status: 200, contentType: 'text/html', body: shell(name) });
      let f;
      if (u.pathname.startsWith('/__tools/')) f = path.join(TOOLS, u.pathname.slice(9));
      else if (u.pathname.startsWith('/__fonts/')) f = path.join(FONT_DIR, u.pathname.slice(9));
      else f = path.join(ROOT, decodeURIComponent(u.pathname));
      if (!f.startsWith(ROOT) || !fs.existsSync(f)) return route.fulfill({ status: 404, body: '' });
      route.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
    });
    try {
      await page.goto('http://dc.local/__shell', { waitUntil: 'load' });
      const r = await page.evaluate(() => window.__done);
      if (r !== 'ok') errors.push(r);
      await page.waitForTimeout(WAIT);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.addScriptTag({ content: `window.__recolour=${recolour.toString()};window.__textAudit=${textAudit.toString()};window.__boxAudit=${boxAudit.toString()};` });
      // 1. audit original text colours
      const before = await page.evaluate(() => { const a = window.__textAudit(); window.__before = new Map(a.map(t => [t.el, t])); return a.map(({ el, ...t }) => t); });
      await page.evaluate(() => { window.__boxes0 = window.__boxAudit(); });
      // 2. recolour CSS, inline styles, svg attributes
      const stats = await page.evaluate(m => window.__recolour(m), MAP);
      // 2b. collisions: a box that stood out from its backdrop before mapping and no longer does
      //     (e.g. a dark-green button on a near-black band that is now #194636 too)
      const collisions = await page.evaluate(() => {
        const now = window.__boxAudit(), out = [];
        for (const [el, o] of window.__boxes0) {
          const n = now.get(el); if (!n || o.ratio < 1.15 || n.ratio >= 1.15) continue;
          const dark = n.backLum < 0.2; let action;
          const btn = n.h <= 72 && n.w <= 420 && (/^(A|BUTTON|INPUT|SELECT|LABEL)$/.test(el.tagName) || n.text);
          if (n.h <= 8 || n.w <= 8) { el.style.setProperty('background-color', dark ? 'rgba(255,255,255,.35)' : '#194636', 'important'); action = 'divider -> ' + (dark ? 'white 35%' : '#194636'); }
          else if (btn && !dark && n.h <= 40) {
            el.style.setProperty('background-color', '#EFF9F5', 'important'); el.style.setProperty('box-shadow', 'inset 0 0 0 1px rgba(25,70,54,.25)', 'important');
            for (const d of [el, ...el.querySelectorAll('*')]) d.style.setProperty('color', '#194636', 'important');
            action = 'chip -> #EFF9F5 / #194636 text, 1px #194636 25% outline';
          } else if (btn) {
            const bg = dark ? '#ffffff' : '#194636', fg = dark ? '#194636' : '#ffffff';
            el.style.setProperty('background-color', bg, 'important');
            for (const d of [el, ...el.querySelectorAll('*')]) { d.style.setProperty('color', fg, 'important'); if (d instanceof SVGElement && d.getAttribute('fill') && d.getAttribute('fill') !== 'none') d.setAttribute('fill', fg); }
            action = 'button inverted -> ' + bg + ' / ' + fg;
          } else if (o.hasBorder) { action = 'container merged (kept its border)'; }
          else if (n.w >= innerWidth * 0.97) { action = 'full-width band now blends with the page (left as is)'; }
          else { el.style.setProperty('box-shadow', 'inset 0 0 0 1px ' + (dark ? 'rgba(255,255,255,.18)' : '#E0E0E0'), 'important'); action = 'container merged -> 1px ' + (dark ? 'white 18%' : '#E0E0E0') + ' outline'; }
          out.push({ tag: el.tagName.toLowerCase(), text: o.text, was: o.bg + ' on ' + o.back, now: n.bg + ' on ' + n.back, size: Math.round(n.w) + 'x' + Math.round(n.h), action });
        }
        return out;
      });
      // 3. text whose original colour was off-palette and now sits on a dark (mapped) band -> "on dark" target
      const darkFix = await page.evaluate(m => {
        const parse = s => { const x = String(s).match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+)\s*)?\)/); return x ? { r: +x[1], g: +x[2], b: +x[3], a: x[4] == null ? 1 : +x[4] } : null; };
        const key = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
        let n = 0;
        for (const t of window.__textAudit()) {
          const o = window.__before.get(t.el); if (!o) continue;
          const oc = parse(o.fgRaw), mm = oc && m[key(oc)];
          if (!mm || mm.keep || !mm.dark) continue;
          if (t.bgLum < 0.2) { t.el.style.setProperty('color', mm.dark, 'important'); n++; }
        }
        // any text whose background was changed by the mapping and now fails on a dark band
        // (e.g. the footer's neutral grey text once the black footer becomes #194636)
        for (const t of window.__textAudit()) {
          const o = window.__before.get(t.el); if (!o || o.bg === t.bg || t.ratio >= t.need || t.bgLum >= 0.2) continue;
          t.el.style.setProperty('color', 'rgba(255,255,255,.75)', 'important'); n++;
        }
        return n;
      }, MAP);
      // re-apply inline mapping in case a late re-render restored inline styles
      await page.waitForTimeout(300);
      await page.evaluate(m => window.__recolour(m), MAP);
      await page.waitForTimeout(200);
      const file = path.join(OUT, name + '-mapped.png');
      await page.screenshot({ path: file, fullPage: false });
      // 4. audit after mapping
      const after = await page.evaluate(() => {
        const a = window.__textAudit();
        return a.map(({ el, ...t }) => { const o = window.__before.get(el); return Object.assign(t, o ? { fg0: o.fg, bg0: o.bg, fgRaw0: o.fgRaw, ratio0: o.ratio } : {}); });
      });
      // 5. colours still off-palette after mapping (computed, all elements)
      const residual = await page.evaluate(() => {
        const parse = s => { const x = String(s).match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+)\s*)?\)/); return x ? { r: +x[1], g: +x[2], b: +x[3], a: x[4] == null ? 1 : +x[4] } : null; };
        const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
        const ok = c => { const h = hex(c); if (['#194636', '#FFFFFF', '#EFF9F5', '#F7F9FA'].includes(h)) return true; return Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b) <= 8; };
        const seen = {};
        for (const el of document.querySelectorAll('x-dc *')) {
          const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility !== 'visible') continue;
          const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
          const props = ['color', 'background-color', 'fill', 'stroke'];
          if (parseFloat(cs.borderTopWidth) > 0) props.push('border-top-color');
          if (parseFloat(cs.borderBottomWidth) > 0) props.push('border-bottom-color');
          if (parseFloat(cs.borderLeftWidth) > 0) props.push('border-left-color');
          for (const p of props) {
            const c = parse(cs.getPropertyValue(p)); if (!c || c.a === 0 || ok(c)) continue;
            if (p === 'color' && !el.textContent.trim()) continue;
            if ((p === 'fill' || p === 'stroke') && !(el instanceof SVGElement)) continue;
            const k = hex(c); seen[k] = seen[k] || { n: 0, props: {}, sample: '' };
            seen[k].n++; seen[k].props[p] = 1;
            if (!seen[k].sample) seen[k].sample = (el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(/\s+/)[0] : '') + ' "' + el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) + '"');
          }
        }
        return seen;
      });
      report[name] = { w, h: H, errors, stats, darkFix, collisions, before, after, residual };
      console.log(`${name}\t${w}x${H}\trecoloured ${Object.values(stats).reduce((a, b) => a + b, 0)} decls, ${darkFix} text->on-dark, ${collisions.length} collisions${errors.length ? '\t' + errors.length + ' error(s): ' + errors[0] : ''}`);
    } catch (e) {
      console.log(`${name}\tFAILED ${e.message.split('\n')[0]}`);
    }
    await ctx.close();
  }
  await Promise.all(Array.from({ length: Math.min(JOBS, names.length) }, worker));
  await browser.close();

  /* ---- side-by-side compare images (ImageMagick) ---- */
  for (const name of names) {
    const orig = path.join(SHOTS, name + '.png'), mapped = path.join(OUT, name + '-mapped.png');
    if (!fs.existsSync(orig) || !fs.existsSync(mapped)) { console.log(`${name}: no compare (missing ${fs.existsSync(orig) ? 'mapped' : 'shots/' + name + '.png'})`); continue; }
    const w = report[name] ? report[name].w : 1440;
    const half = Math.min(w, 790);             // 2*790 + 20 gap = 1600
    const label = (t, f) => ['(', f, '-resize', half + 'x', '-background', 'white', '-gravity', 'north', '-splice', '0x44', '-font', 'DejaVu-Sans-Bold', '-pointsize', '22', '-fill', '#121212', '-annotate', '+0+10', t, ')'];
    execFileSync('convert', [...label('Original (wireframe 1:1)', orig), '(', '-size', '20x10', 'xc:white', ')', ...label('Mapped to brand palette', mapped),
      '-background', 'white', '-gravity', 'north', '+append', path.join(OUT, name + '-compare.png')]);
  }

  /* ---- contrast report ---- */
  const lines = ['# WCAG contrast after palette mapping', '',
    'AA thresholds: 4.5:1 normal text, 3:1 large text (>=24px, or >=18.66px bold). Each text node\'s first line is sampled;',
    'its background is the stack of painted backgrounds under it (grey #D9D9D9 where it sits on an image placeholder,',
    'so on-image results are indicative only). "Involves mapping" = the text or its background colour was changed by the mapping.', ''];
  for (const name of names) {
    const r = report[name]; if (!r) continue;
    const off = a => a.filter(t => t.ratio < t.need);
    const mappedPair = t => t.fg0 !== t.fg || t.bg0 !== t.bg;
    const fails = off(r.after);
    const newF = fails.filter(t => mappedPair(t) && !(t.ratio0 < t.need));
    const stillF = fails.filter(t => mappedPair(t) && t.ratio0 < t.need);
    const preF = fails.filter(t => !mappedPair(t));
    const fixed = r.after.filter(t => mappedPair(t) && t.ratio0 < t.need && t.ratio >= t.need);
    const group = arr => { const g = {}; for (const t of arr) { const k = `${t.fg} on ${t.bg}`; (g[k] = g[k] || { k, n: 0, ratio: t.ratio, need: t.need, from: `${t.fg0} on ${t.bg0} (${t.ratio0})`, img: t.onImage, s: [] }).n++; if (g[k].s.length < 3 && !g[k].s.includes(t.text)) g[k].s.push(t.text); } return Object.values(g).sort((a, b) => a.ratio - b.ratio); };
    const pairs = new Set(r.after.filter(mappedPair).map(t => t.fg + '|' + t.bg));
    r.summary = { textNodes: r.after.length, mappedTextNodes: r.after.filter(mappedPair).length, mappedPairs: pairs.size, newFailures: newF.length, stillFailing: stillF.length, fixedByMapping: fixed.length, unrelatedFailures: preF.length };
    lines.push(`## ${name}`, '', `${r.after.length} text nodes checked, ${r.summary.mappedTextNodes} involve a mapped colour (${pairs.size} distinct pairs). New failures: ${newF.length}; failing before and after: ${stillF.length}; fixed by mapping: ${fixed.length}; failures not involving mapping: ${preF.length}.`, '');
    const tbl = (title, arr) => { const g = group(arr); if (!g.length) return; lines.push(`**${title}**`, '', '| mapped pair | ratio | need | was | n | on image | sample text |', '|---|---|---|---|---|---|---|');
      for (const x of g) lines.push(`| ${x.k} | ${x.ratio} | ${x.need} | ${x.from} | ${x.n} | ${x.img ? 'yes' : ''} | ${x.s.map(s => s.replace(/\|/g, '/')).join(' · ')} |`); lines.push(''); };
    tbl('New failures introduced by the mapping', newF);
    tbl('Failing before and after mapping (mapped colour involved)', stillF);
    tbl('Failures with no mapped colour involved (for reference)', preF);
    if (r.collisions.length) { lines.push('**Collisions fixed in the preview** (a box that stood out before mapping and merged with its backdrop after)', '', '| element | size | before | after plain mapping | preview fix |', '|---|---|---|---|---|');
      for (const c of r.collisions) lines.push(`| ${c.tag} "${c.text.replace(/\|/g, '/')}" | ${c.size} | ${c.was} | ${c.now} | ${c.action} |`); lines.push(''); }
    const res = Object.entries(r.residual).sort((a, b) => b[1].n - a[1].n);
    if (res.length) { lines.push('**Colours still off-palette after mapping**', '', '| colour | elements | properties | example |', '|---|---|---|---|');
      for (const [k, v] of res) lines.push(`| ${k} | ${v.n} | ${Object.keys(v.props).join(', ')} | ${v.sample.replace(/\|/g, '/')} |`); lines.push(''); }
  }
  fs.writeFileSync(path.join(OUT, 'contrast.md'), lines.join('\n'));
  for (const n in report) { delete report[n].before; report[n].after = report[n].after.filter(t => t.ratio < t.need || t.fg0 !== t.fg || t.bg0 !== t.bg); }
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 1));
  console.log('wrote ' + path.relative(ROOT, OUT) + '/{*-mapped.png,*-compare.png,contrast.md,report.json,mapping.json}');
}
main();
