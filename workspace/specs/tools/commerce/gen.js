const fs = require('fs');
const O = n => JSON.parse(fs.readFileSync(__dirname + '/out/' + n + '.json'));
const cache = {}; const B = n => cache[n] || (cache[n] = O(n));
const esc = v => String(v).replace(/\|/g, '\\|');
const sigS = s => { const c = Object.assign({}, s); if (c.pos) c.pos = c.pos.replace(/ t.*$/, ''); delete c.rows; if (c.cols && /^[\d.]+px$/.test(c.cols)) delete c.cols; return JSON.stringify(c); };
function rows(region) {
  const m = new Map(); const order = [];
  const min = Math.min(...region.items.map(i => i.d));
  for (const i of region.items) {
    const k = i.tag + sigS(i.s) + (i.isText ? '' : '');
    if (!m.has(k)) { m.set(k, { i, n: 0, sizes: new Set() }); order.push(k); }
    const e = m.get(k); e.n++; e.sizes.add(Math.round(i.w) + '×' + Math.round(i.h));
  }
  return order.map(k => { const e = m.get(k); e.i.d -= 0; e.rel = e.i.d - min; return e; });
}
function cell(s, keys, lab) { return keys.filter(k => s[k] != null).map(k => (lab[k] ? lab[k] + ' ' : '') + s[k]).join('; '); }
const LAB = { ls: 'ls', color: 'c', tt: 'tt', ta: 'ta', ff: 'ff', td: 'td', fs: '', ws: 'ws', clamp: 'clamp', bg: 'bg', bgi: 'bg-img', pad: 'pad', mar: 'mar', maxw: 'max-w', fit: 'fit', opos: 'obj-pos', ar: 'ar', disp: '', cols: 'cols', rows: 'rows', flow: 'flow', gap: 'gap', jc: 'jc', ai: 'ai', pos: '', z: 'z', ovf: 'ovf', bd: 'border', rad: 'radius', sh: 'shadow', ol: 'outline', op: 'opacity', tr: 'transition', tf: 'transform', anim: 'anim', flt: 'filter', bdf: 'backdrop', cur: '', stroke: 'stroke', fill: 'fill', sw: 'sw' };
function table(board, key, opts = {}) {
  const d = B(board); const r = d.regions[key];
  if (!r) return `_(region \`${key}\` not found in ${board})_\n`;
  const out = [];
  out.push(`Source: \`${board}.dc.html\` ${key.startsWith('k-') || /bar|header|menu|drawer|footer|pill/.test(key) && !/_/.test(key) ? 'region ' + key : '`[data-sec="' + key.replace(/#\d+$/, '').replace(/\/.*$/, '') + '"]`' + (key.includes('/') ? ' › section ' + key.split('/')[1] : '')}${d.seed ? ' · seed `' + d.seed + '`' : ''} · board width ${d.width}px · region ${Math.round(r.w)}×${Math.round(r.h)}px (computed)\n`);
  out.push('| Element (selector, sample text) ×n | Size px | Type | Box | Layout | Decoration / motion |');
  out.push('|---|---|---|---|---|---|');
  for (const e of rows(r)) {
    const i = e.i, s = i.s;
    const name = '·'.repeat(Math.min(e.rel, 12)) + '`' + i.tag + ((i.sel || i.c0) ? '.' + (i.sel || i.c0) : '') + '`' + (i.k ? ' ' + i.k.replace(/k-/g, '') : '') + (i.txt ? ' "' + i.txt.slice(0, 34) + (i.txt.length > 34 ? '…' : '') + '"' : '') + (e.n > 1 ? ' ×' + e.n : '');
    const sizes = [...e.sizes]; const sz = sizes.slice(0, 3).join(', ') + (sizes.length > 3 ? ` (+${sizes.length - 3})` : '');
    const type = s.font ? s.font + (cell(s, ['ls', 'color', 'tt', 'ta', 'ff', 'td', 'fs', 'ws', 'clamp'], LAB) ? '; ' + cell(s, ['ls', 'color', 'tt', 'ta', 'ff', 'td', 'fs', 'ws', 'clamp'], LAB) : '') : (s.stroke || s.fill ? cell(s, ['stroke', 'fill', 'sw'], LAB) : '');
    out.push('| ' + [name, sz, type, cell(s, ['bg', 'bgi', 'pad', 'mar', 'maxw', 'fit', 'opos', 'ar'], LAB), cell(s, ['disp', 'cols', 'rows', 'flow', 'gap', 'jc', 'ai', 'pos', 'z', 'ovf'], LAB), cell(s, ['bd', 'rad', 'sh', 'ol', 'op', 'tr', 'tf', 'anim', 'flt', 'bdf', 'cur'], LAB)].map(esc).join(' | ') + ' |');
  }
  if (!opts.noHover) {
    const hv = new Map();
    for (const h of r.hover) { const k = h.css + h.media; if (!hv.has(k)) hv.set(k, { h, n: 0 }); hv.get(k).n++; }
    if (hv.size) {
      out.push('\nInteraction-state rules (from the board stylesheet; `.zz-hov` is the canvas hover-preview twin of `:hover`):\n');
      for (const { h, n } of hv.values()) out.push(`- \`${h.sel}\`${n > 1 ? ' (×' + n + ' selectors)' : ''}${h.media ? ' @media ' + h.media : ''} → \`${h.css}\``);
    }
  }
  return out.join('\n') + '\n';
}
// variant diff
function multiset(board, key) { const r = B(board).regions[key]; if (!r) return null; const m = new Map(); for (const i of r.items) { const k = i.tag + sigS(i.s); m.set(k, (m.get(k) || 0) + 1); } return { m, r }; }
function diff(a, ak, b, bk, label) {
  const A = multiset(a, ak), Bm = multiset(b, bk);
  if (!A || !Bm) return `- ${label}: region missing (${!A ? a : b})\n`;
  const ka = new Set(A.m.keys()), kb = new Set(Bm.m.keys());
  const onlyB = [...kb].filter(k => !ka.has(k)), onlyA = [...ka].filter(k => !kb.has(k));
  const hA = new Set(A.r.hover.map(h => h.css)), hB = new Set(Bm.r.hover.map(h => h.css));
  const hd = [...hB].filter(x => !hA.has(x));
  if (!onlyA.length && !onlyB.length) return `- **${label}** (\`${b}.dc.html\` \`${bk}\`): computed styles **identical** to \`${a}\` (${Math.round(Bm.r.w)}×${Math.round(Bm.r.h)}px; only copy/counts differ)${hd.length ? '; extra hover rules: ' + hd.map(x => '`' + x + '`').join(', ') : ''}.\n`;
  // text-keyed property diffs
  const tA = new Map(); A.r.items.forEach(i => i.txt && !tA.has(i.tag + i.txt) && tA.set(i.tag + i.txt, i));
  const lines = []; const seen = new Set();
  for (const i of Bm.r.items) {
    const ia = i.txt && tA.get(i.tag + i.txt); if (!ia) continue;
    const ch = []; for (const k of new Set([...Object.keys(ia.s), ...Object.keys(i.s)])) { if (k === 'pos') continue; if (ia.s[k] !== i.s[k]) ch.push(`${LAB[k] || k}: ${ia.s[k] ?? '–'} → ${i.s[k] ?? '–'}`); }
    if (ch.length) { const l = `\`${i.tag}\` "${i.txt.slice(0, 30)}": ${ch.join('; ')}`; if (!seen.has(l)) { seen.add(l); lines.push(l); } }
  }
  let s = `- **${label}** (\`${b}.dc.html\` \`${bk}\`, ${Math.round(Bm.r.w)}×${Math.round(Bm.r.h)}px): ${onlyB.length} style signatures not in \`${a}\`, ${onlyA.length} of \`${a}\`'s absent.`;
  if (lines.length) s += ' Same-text element deltas:\n' + lines.slice(0, 18).map(l => '  - ' + esc(l)).join('\n') + (lines.length > 18 ? `\n  - … ${lines.length - 18} more` : '');
  const first = new Map(); Bm.r.items.forEach(i => { const k = i.tag + sigS(i.s); if (!first.has(k)) first.set(k, i); });
  const extra = onlyB.slice(0, 14).map(k => { const t = k.indexOf('{'); const i = first.get(k); return '  - new: `' + k.slice(0, t) + (i && (i.sel || i.c0) ? '.' + (i.sel || i.c0) : '') + '`' + (i && i.txt ? ' "' + esc(i.txt.slice(0, 30)) + '"' : '') + ' ' + esc(k.slice(t)).slice(0, 260); });
  if (extra.length) s += '\n' + extra.join('\n') + (onlyB.length > extra.length ? `\n  - … ${onlyB.length - extra.length} more new signatures` : '');
  if (hd.length) s += '\n  - extra hover rules: ' + hd.slice(0, 6).map(x => '`' + x + '`').join(', ');
  return s + '\n';
}
module.exports = { table, diff, B };
