// Build css-content.md from cs/*.json
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, 'cs');
const load = b => { const f = path.join(DIR, b + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; };
const hex = v => String(v).replace(/rgba?\(([^)]+)\)/g, (m, a) => {
  const p = a.split(/[,\s/]+/).filter(Boolean).map(Number);
  const h = '#' + p.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
  if (p.length > 3 && p[3] < 1) return p[3] === 0 ? 'transparent' : h + '@' + (+p[3].toFixed(3));
  return h;
});

// ---------- canonical map ----------
const C = {
  8: 'main-blog', 9: 'main-article', 10: 'main-page', 12: 'contact-form', 15: 'cta-banner', 16: 'image-banner', 17: 'hero-split', 18: 'rich-text', 19: 'icon-strip',
  21: 'image-with-text', 23: 'video-carousel', 24: 'photo-gallery', 25: 'reviews-wall', 26: 'faq-tabs', 27: 'faq-accordion', 28: 'product-cards', 29: 'comparison-table',
  30: 'multicolumn', 31: 'steps', 32: 'stat-band', 33: 'deck-layers', 37: 'before-after', 38: 'location-directory', 39: 'location-cities', 40: 'location-permits',
  41: 'location-climate', 42: 'deck-elevation', 43: 'consultation-form', 44: 'order-hub', 99: 'composite landing / single-block pages (split by block)'
};
const FAM = {
  Directory: { d: 'Directory', m: 'MDirectory', states: { DiSearch: 'search, found', DiNone: 'search, not found', DiWest: 'West tab' }, map: { hero: 17, facts: 32, states: 38, faq: 27, cta: 15 } },
  State: { d: 'State', m: 'MState', vars: ['StateB'], map: { hero: 17, three_ways: 30, video_carousel: 23, comparison: 29, contractor: 30, questions: 30, permits: 40, diagrams: 21, quote: 18, which_deck_intro: 18, which_deck_icons: 19, which_deck: 28, elevation: 42, how_it_works: 31, engineering: 21, cities: 39, faq: 27, cta: 15 } },
  City: { d: 'City', m: 'MCity', vars: ['CityB'], map: { hero: 16, builders: 30, which_deck_intro: 18, which_deck_icons: 19, which_deck: 28, video_carousel: 23, climate: 41, how_it_works: 31, included: 30, elevation: 42, permits: 40, service_area: 39, faq: 27, cta: 15 } },
  Tracking: { d: 'Tracking', m: 'MTracking', states: { TrackBusy: 'searching', TrackEmpty: 'empty submit' }, map: { tracking_widget_CmXDPP: 44 } },
  Hub: { d: 'HubInside', m: 'HubInside_390', full: ['TrackFound', 'TrackDay1', 'TrackDay4'], vars: [], map: { hub1: 44 }, note: 'HubInside.dc.html uses wf.css (`.pg` container, container query ≤749px). Only a 1440 board exists; the 390 values were read by rendering the same board in a 390px viewport (its `.pg` container then matches `@container (max-width:749px)`). TrackFound / TrackDay* import it with seeds (view=found / day=N). Verified: TrackDay2 and TrackDay3 have the same computed row styles as TrackDay1 (step 1 of 3; only %, copy and tick fills change), TrackDay7 uses only row styles present in TrackDay4 (step 2 of 3, packing; 4 TrackDay4 row styles are absent at 100%).' },
  WhyADIY: { d: 'WhyADIY', m: 'MWhyADIY', map: { image_banner_HeJkDJ: 16, text_comparison_KknYdp: 30, multirow_KDHCBy: 21, rich_text_QTiMjr: 18, steps_process_section_Ygi4pa: 31, rich_text_J6iGry: 18, old_comparison_table_XkFyyw: 29, video_carousel_Fe9ewP: 23, real_life_gallery_cBDXVt: 24, verified_reviews_wall_new_A44Cdr: 25, material_selection_BdHRbe: 28 } },
  Reviews: { d: 'Reviews', m: 'MReviews', map: { verified_reviews_wall_new_A44Cdr: 25 } },
  Consultation: { d: 'Consultation', m: 'MConsultation', map: { image_banner_HeJkDJ: 16, image_with_text_WPrWpk: 21, multicolumn_y7P8hn: 30, custom_contact_section_BLBbkP: 43, video_carousel_Fe9ewP: 23, multicolumn_cReQwD: 30, old_comparison_table_mLp7K4: 29, real_life_gallery_cBDXVt: 24, verified_reviews_wall_new_A44Cdr: 25, rich_text_bJ8wL8: 18, tabbed_faq_accordion_wXDX99: 26 } },
  ThankYou: { d: 'ThankYou', m: 'MThankYou', map: { image_banner_HeJkDJ: 16, comparison_cards_i9fVnQ: 28 } },
  Contact: { d: 'Contact', m: 'MContact', states: { CoEmpty: 'submitted with fields missing', CoSent: 'sent' }, map: { rich_text_C9Eb3B: 18, contact_cards_pEMcBK: 30, contact_form_simple_6gbHac: 12, rich_text_bJ8wL8: 18 } },
  FAQ: { d: 'FAQ', m: 'MFAQ', states: { FaqOpen: 'answer open (Home board, same section)' }, map: { rich_text_C9Eb3B: 18, contact_cards_pEMcBK: 30, tabbed_faq_accordion_wXDX99: 26, rich_text_bJ8wL8: 18, comparison_cards_i9fVnQ: 28 } },
  About: { d: 'About', m: 'MAbout', map: { image_banner_HeJkDJ: 16, image_with_text_2_LU9JJA: 21, material_selection_BdHRbe: 28 } },
  Financing: { d: 'Financing', m: 'MFinancing', map: { hero: 17, ways: 30, compare: 29, steps: 31, faq: 27 } },
  Partners: { d: 'Partners', m: 'MPartners', map: { partners: 99 }, note: 'One `data-sec="partners"` wrapper holds the whole page: hero (→ hero-split), tracks/promises (→ multicolumn), tiers (→ comparison-table), how-it-works (→ steps), FAQ (→ faq-accordion), final CTA (→ cta-banner).' },
  DataSharing: { d: 'DataSharing', m: 'MDataSharing', map: { main: 10 } },
  Warranty: { d: 'PolicyWarranty', m: 'MPolicyWarranty', map: { main: 10 } },
  HowTo: { d: 'HowTo', m: 'MHowTo', map: { how_to_build_deck_UgzKMb: 99 }, note: 'Landing page (no header/footer). One wrapper section; blocks map to hero-split, icon-strip, steps, stat-band, photo-gallery, reviews-wall, faq-accordion, cta-banner (landing style).' },
  WhyCustomers: { d: 'WhyCustomers', m: 'MWhyCustomers', map: { why_customers_choose_adiy: 99 }, note: 'Landing page (no header/footer). One wrapper section.' },
  Type: { d: 'TypeBackyard', m: 'MTypeBackyard', vars: ['TypeDIY', 'TypeMobile', 'TypePatio', 'TypePlatform', 'TypePrefab', 'Floating'], mvars: { TypeDIY: 'MTypeDIY', TypeMobile: 'MTypeMobile', TypePatio: 'MTypePatio', TypePlatform: 'MTypePlatform', TypePrefab: 'MTypePrefab', Floating: 'MFloating' }, map: { intro: 18, proof: 19, kit: 30, detail: 18, ways: 30, buying: 30, cta: 18 } },
  RV: { d: 'RV', m: 'MRV', map: { hero: 17, story: 21, layers: 33, materials: 28, video_carousel: 23, steps: 21, delivery: 21, best: 30, gallery: 24, reviews: 25, faq: 27 } },
  DeckVsPatio: { d: 'DeckVsPatio', m: 'MDeckVsPatio', map: { hero: 16, story: 21, answer: 18, compare: 29, video_carousel: 23, reasons: 30, long_view: 37, ground_level: 21, foundation: 21, kit: 31, deck_cards: 28, gallery: 24, reviews: 25, faq: 27 } },
  BuildRight: { d: 'BuildRight', m: 'MBuildRight', map: { main: 10 } },
  CompositeVsWood: { d: 'CompositeVsWood', m: 'MCompositeVsWood', map: { main: 10 } },
  Blog: { d: 'Blog', m: 'MBlog', vars: ['Blog2', 'Blog3'], map: { main: 8 } },
  Article: { d: 'Article', m: 'MArticle', vars: ['Article01', 'Article03', 'Article04', 'Article05', 'Article06', 'Article07', 'Article08', 'Article09', 'Article10', 'Article11', 'Article12', 'Article13', 'Article14', 'Article15', 'Article16', 'Article17'], map: { main: 9 } },
  Policy: { d: 'Policy', m: 'MPolicy', vars: ['PolicyAccess', 'PolicyPrivacy', 'PolicyRefund', 'PolicyReserve', 'PolicyTerms'], mvars: { PolicyAccess: 'MPolicyAccess', PolicyPrivacy: 'MPolicyPrivacy', PolicyRefund: 'MPolicyRefund', PolicyReserve: 'MPolicyReserve', PolicyTerms: 'MPolicyTerms' }, map: { main: 10 } },
};

// ---------- row formatting ----------
const ORDER = ['display', 'font', 'color', 'align', 'deco', 'ws', 'textWrap', 'clamp', 'textOverflow', 'bg', 'bgImg', 'pad', 'mar', 'layout', 'gap', 'flex', 'maxW', 'minH', 'maxH', 'pos', 'border', 'radius', 'shadow', 'outline', 'overflow', 'opacity', 'transform', 'filter', 'backdrop', 'fit', 'ar', 'trans', 'anim', 'cursor', 'list', 'accent', 'placeholder', 'content', 'w', 'h', 'size', 'fill', 'stroke'];
const fmtP = p => {
  const k = Object.keys(p).filter(x => p[x] != null && p[x] !== '').sort((a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99));
  return k.map(x => {
    let v = p[x];
    if (x === 'overflow' && v === 'clip' ) return null; // img default clip
    if (x === 'fit' && v === 'fill') return null;
    if (x === 'size' && v === 'null×null') return null;
    if (x === 'textWrap' && p.ws === 'nowrap' && v === 'nowrap') return null;
    if (x === 'align' && v === 'start') return null;
    return `${x} ${v}`;
  }).filter(Boolean).join(' · ');
};
const normP = p => { const q = Object.assign({}, p); if (q.pos && /^absolute|^fixed/.test(q.pos) && !/t0px r0px b0px l0px/.test(q.pos)) q.pos = q.pos.replace(/ t\S+ r\S+ b\S+ l\S+/, ' (offsets vary)'); if (q.transform && /matrix\(1, 0, 0, 1,/.test(q.transform)) q.transform = 'translate(varies)'; if (q.size === 'null×null') delete q.size; return q; };
const rowSig = r => r.tag + '|' + fmtP(normP(r.p)) + '|' + (r.pe ? JSON.stringify(r.pe) : '');
function collapse(rows) {
  // key: ancestor chain sigs + own sig
  const out = []; const map = new Map(); const stack = [];
  for (const r of rows) {
    stack.length = r.d; const chain = stack.join('>');
    const sig = rowSig(r);
    const key = chain + '#' + sig;
    if (map.has(key)) { const o = map.get(key); stack[r.d] = o.short; o.n++; if (o.szs.size < 6) o.szs.add(r.sz); o.ids.push(r.id); continue; }
    const o = { key, short: 'k' + map.size, r, n: 1, szs: new Set([r.sz]), ids: [r.id] }; map.set(key, o); out.push(o);
    stack[r.d] = o.short;
  }
  return out;
}
const isImgTag = t => ['img', 'video', 'picture', 'iframe'].includes(t);
function lines(rows, opts = {}) {
  const col = collapse(rows);
  const res = [];
  const base = col.length ? col[0].r.d : 0;
  for (const o of col) {
    const r = o.r; if (r === rows[0] && !fmtP(r.p)) continue;
    let s = '  '.repeat(Math.max(0, r.d - base)) + (r.h ? r.h.toUpperCase() + ' ' : '') + r.label.replace(/^h[1-6] /, '') + (o.n > 1 ? ` ×${o.n}` : '');
    const sz = [...o.szs];
    s += ` [${sz[0]}${sz.length > 1 ? (isImgTag(r.tag) || !/"/.test(r.label) ? ' | ' + sz.slice(1).join(' | ') : ' …') : ''}]`;
    if (r.nat && isImgTag(r.tag)) { const [w, h] = r.sz.split('×').map(Number); if (w && h) s += ` ratio ${(w / h).toFixed(3)}`; }
    const f = fmtP(r.p); if (f) s += ' · ' + f;
    if (r.pe) for (const k in r.pe) s += `\n${'  '.repeat(Math.max(0, r.d - base) + 1)}${k} · ${fmtP(r.pe[k])}`;
    res.push({ s, sig: rowSig(r), o });
  }
  return res;
}
// states
function stateLines(data, rows) {
  const ids = new Set(rows.map(r => r.id));
  const byId = new Map(rows.map(r => [r.id, r]));
  const out = new Map();
  for (const tid in data.states) {
    if (!ids.has(+tid)) continue;
    const trig = byId.get(+tid);
    for (const st in data.states[tid]) {
      const parts = data.states[tid][st].map(x => {
        const t = byId.get(x.id); const d = Object.assign({}, x.d);
        // merge border colors
        const bc = ['border-top-color', 'border-bottom-color', 'border-left-color'];
        if (bc.every(k => d[k]) && bc.every(k => d[k] === d[bc[0]])) { d['border-color'] = d[bc[0]]; bc.forEach(k => delete d[k]); }
        if (d['outline-color'] && !d['outline-style']) delete d['outline-color'];
        if (d.width || d.height) { delete d.width; delete d.height; }
        const txt = Object.keys(d).map(k => `${k} ${hex(d[k])}`).join('; ');
        if (!txt) return null;
        return (x.id === +tid ? 'self' : (t ? t.label : 'child')) + ': ' + txt;
      }).filter(Boolean);
      if (!parts.length) continue;
      const k = `:${st} on ${trig.label}` ;
      const v = parts.join(' | ');
      const key = st + '|' + trig.tag + '|' + v.replace(/"[^"]*"/g, '');
      if (out.has(key)) out.get(key).n++; else out.set(key, { k, v, n: 1 });
    }
  }
  return [...out.values()].map(x => `- \`${x.k}\`${x.n > 1 ? ' (×' + x.n + ')' : ''} → ${x.v}`);
}
function rawPseudo(data, secName, rows) {
  const ids = new Set(rows.map(r => r.id));
  const seen = new Set(); const out = [];
  for (const p of data.pseudo) {
    if (/:(hover|focus|active)/.test(p.sel) && !/placeholder|disabled|checked/.test(p.sel)) continue;
    if (!p.ids.some(i => ids.has(i))) continue;
    const k = p.sel.replace(/\.c[h\d_]+/g, '.cX') + p.css;
    const shortSel = p.sel.replace(/^\.q /, '');
    const key = shortSel.replace(/\d+/g, '') + p.css;
    if (seen.has(key)) continue; seen.add(key);
    out.push(`- \`${shortSel}\` (${p.tlabels[0] || ''}) { ${p.css} }`);
  }
  return out;
}
// split composite sections by block
function splitBlocks(rows) {
  // descend single-child chain
  let cur = 0; const kids = i => { const d = rows[i].d; const res = []; for (let j = i + 1; j < rows.length && rows[j].d > d; j++) if (rows[j].d === d + 1) res.push(j); return res; };
  let k = kids(cur);
  while (k.length === 1) { cur = k[0]; k = kids(cur); }
  if (k.length < 2) return [{ title: 'all', rows }];
  const head = rows.slice(0, k[0]);
  return k.map((st, idx) => {
    const end = idx + 1 < k.length ? k[idx + 1] : rows.findIndex((r, j) => j > st && r.d <= rows[st].d - 1);
    const seg = rows.slice(st, end < 0 ? rows.length : end);
    const h = seg.find(r => r.h) || seg.find(r => /"/.test(r.label));
    return { title: (h ? h.label : seg[0].label).slice(0, 70), rows: seg, head: idx === 0 ? head : null };
  });
}

// ---------- assemble ----------
const md = [];
const P = s => md.push(s);
const printed = new Map(); // style signature -> where
const notFound = [];
const instances = []; // {num, fam, sec}
for (const fam in FAM) for (const sec in FAM[fam].map) instances.push({ num: FAM[fam].map[sec], fam, sec });
instances.sort((a, b) => a.num - b.num);

const cache = {};
const get = b => (b in cache ? cache[b] : (cache[b] = load(b)));
const secRows = (b, sec) => { const d = get(b); if (!d) return null; const s = d.res.find(x => x.sec === sec); return s ? { d, rows: s.rows } : null; };

function block(board, sec, width, opts = {}) {
  const x = secRows(board, sec);
  if (!x) { notFound.push(`${board} · ${sec}`); P(`_(${board}: section not present)_\n`); return null; }
  const L = lines(x.rows);
  const sig = L.map(l => l.sig).join('\n');
  const where = `${board.replace(/_390$/, "")}.dc.html${/_390$/.test(board) ? " @390px" : ""} \`${sec}\``;
  if (opts.dedupe !== false && printed.has(sig)) { P(`**${width}** — ${where}: computed CSS identical to ${printed.get(sig)} (copy may differ).\n`); return { L, x, sig }; }
  printed.set(sig, where);
  const parts = opts.split ? splitBlocks(x.rows) : [{ title: null, rows: x.rows }];
  P(`**${width}** — source ${where}`);
  for (const part of parts) {
    if (part.title) P(`\n_Block: ${part.title}_`);
    const LL = part.title ? lines((part.head || []).concat(part.rows)) : L;
    P('```');
    LL.forEach(l => P(l.s));
    P('```');
  }
  const st = stateLines(x.d, x.rows); const raw = rawPseudo(x.d, sec, x.rows);
  if (st.length) { P(`States (${width}, forced via DevTools pseudo-state; values are before → after, transitions disabled to read end state):`); st.forEach(s => P(s)); }
  if (raw.length) { P(`Other pseudo rules (${width}):`); raw.forEach(s => P(s)); }
  P('');
  return { L, x, sig };
}
const CONTENT = new Set(['main']);
function diffBlock(refBoard, board, sec, width, label) {
  const a = secRows(refBoard, sec), b = secRows(board, sec);
  if (!b) { P(`- ${label} ${board}: section not present`); return; }
  if (!a) { block(board, sec, width); return; }
  const LA = lines(a.rows), LB = lines(b.rows);
  const SA = new Set(LA.map(l => l.sig)), SB = new Set(LB.map(l => l.sig));
  const add = LB.filter(l => !SA.has(l.sig)), rem = LA.filter(l => !SB.has(l.sig));
  if (!add.length && !rem.length) { P(`- ${label} **${board}** (${width}): computed CSS identical to ${refBoard} (only copy/counts differ).`); return; }
  P(`- ${label} **${board}** (${width}): ${add.length} row style(s) not in ${refBoard}, ${rem.length} ${refBoard} row style(s) absent.`);
  if (add.length + rem.length > 0) {
    P('```diff');
    if (!CONTENT.has(sec)) { rem.slice(0, 40).forEach(l => P('- ' + l.s.trim().replace(/\n/g, ' ')));
    if (rem.length > 40) P(`- … ${rem.length - 40} more`); }
    add.slice(0, 60).forEach(l => P('+ ' + l.s.trim().replace(/\n/g, ' ')));
    if (add.length > 60) P(`+ … ${add.length - 60} more`);
    P('```');
  }
  const st = stateLines(b.d, b.rows), sa = new Set(stateLines(a.d, a.rows).map(s => s.replace(/"[^"]*"/g, '')));
  const nst = st.filter(s => !sa.has(s.replace(/"[^"]*"/g, '')));
  if (nst.length) { P('  New/changed states:'); nst.forEach(s => P('  ' + s)); }
}


function summary(board, sec) {
  const x = secRows(board, sec); if (!x) return null;
  const R = x.rows; const o = {};
  const bgR = R.find(r => r.d <= 3 && r.p.bg && r.p.bg !== 'transparent'); o.bg = bgR ? bgR.p.bg : '–';
  const padR = R.find(r => r.d <= 3 && r.p.pad && /^\S+px/.test(r.p.pad) && parseFloat(r.p.pad) > 0); o.pad = padR ? padR.p.pad : '–';
  const W = R[0] ? +R[0].sz.split('×')[0] : 0;
  const cR = R.find(r => r.d <= 4 && +r.sz.split('×')[0] < W - 1 && +r.sz.split('×')[1] > 100); o.cont = cR ? cR.sz.split('×')[0] + 'px' + (cR.p.maxW && cR.p.maxW !== '100%' ? ' (max ' + cR.p.maxW + ')' : '') : '–';
  for (const h of ['H1', 'H2', 'H3']) { const hr = R.find(r => r.h === h); o[h] = hr ? hr.p.font + ' ' + hr.p.color : '–'; }
  const cnt = {}; R.filter(r => r.tag === 'p' && r.p.font).forEach(r => { const k = r.p.font + ' ' + r.p.color; cnt[k] = (cnt[k] || 0) + 1; });
  o.p = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0] || '–';
  const b = R.find(r => (r.tag === 'a' || r.tag === 'button') && r.p.bg && r.p.pad);
  o.btn = b ? `${b.p.font} ${b.p.color} on ${b.p.bg}, pad ${b.p.pad}, r ${b.p.radius || 0}` : '–';
  return o;
}
function summaryTable(num) {
  const list = instances.filter(i => i.num === num);
  P('Key values per instance (auto-derived from the rows below; `font` = size/line-height weight letter-spacing):\n');
  P('| Instance | Width | Section bg | Section padding | Content width | H1 | H2 | H3 | Body p (most common) | First filled button |');
  P('|---|---|---|---|---|---|---|---|---|---|');
  for (const i of list) { const F = FAM[i.fam];
    for (const [b, w] of [[F.d, 1440], [F.m, 390]]) { if (!b) continue; const o = summary(b, i.sec); if (!o) continue;
      P(`| ${i.fam} \`${i.sec}\` | ${w} | ${o.bg} | ${o.pad} | ${o.cont} | ${o.H1} | ${o.H2} | ${o.H3} | ${o.p} | ${o.btn} |`); } }
  P('');
}

P(fs.readFileSync(path.join(__dirname, 'css-content.head.md'), 'utf8'));
let lastNum = null;
for (const ins of instances) {
  const F = FAM[ins.fam];
  if (ins.num !== lastNum) { P(`\n---\n\n## #${ins.num === 99 ? '—' : ins.num} ${C[ins.num]}\n`); lastNum = ins.num; if (ins.num !== 99) summaryTable(ins.num); }
  P(`### ${ins.fam} · \`${ins.sec}\`${ins.num === 99 ? '' : ''}\n`);
  if (F.note && (ins.num === 99 || ins.fam === 'Hub')) P(F.note + '\n');
  const split = ins.num === 99;
  block(F.d, ins.sec, '1440', { split });
  if (F.m) block(F.m, ins.sec, '390', { split });
  else P('**390** — no phone board exists for this view.\n');
  for (const fv of (F.full || [])) { P(`#### View ${fv}`); block(fv, ins.sec, '1440'); block(fv + '_390', ins.sec, '390 (same board in a 390px viewport; wf.css container query active)'); }
  const vlist = (F.vars || []);
  if (vlist.length) {
    P('Same-section variants:');
    for (const v of vlist) {
      diffBlock(F.d, v, ins.sec, '1440', 'variant');
      if (F.mvars && F.mvars[v]) diffBlock(F.m, F.mvars[v], ins.sec, '390', 'variant');
    }
    P('');
  }
  if (F.states) {
    P('Interaction states (state boards):');
    for (const sb in F.states) diffBlock(F.d, sb, ins.sec, '1440', `state "${F.states[sb]}"`);
    P('');
  }
}
P(fs.readFileSync(path.join(__dirname, 'css-content.tail.md'), 'utf8'));
fs.writeFileSync(process.argv[2] || path.join(__dirname, 'css-content.md'), md.join('\n'));
console.log('lines', md.length, 'missing', notFound.join(', '));
