#!/usr/bin/env node
/* Extract computed styles per [data-sec] section for given boards.
 * usage: node extract.js OUTDIR Board[:seed] ...   -> OUTDIR/<Board>.json
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const ROOT = '/home/user/wireframe';
const TOOLS = path.join(ROOT, 'tools');
const OUT = process.argv[2];
const boards = process.argv.slice(3);
const canvas = JSON.parse(fs.readFileSync(path.join(ROOT, 'canvas.json'), 'utf8')).boards;
const expectH = {};
for (const k in canvas) { const m = k.match(/^(.*?)(_\d+)?\.dc\.html$/); expectH[m[1]] = (expectH[m[1]] || 0) + canvas[k].h; }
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
  `@font-face{font-family:'Outfit';font-style:normal;font-display:block;font-weight:${w};src:url(http://dc.local/__fonts/outfit-latin-${w}-normal.woff2) format('woff2')}`).join('\n');
const shell = (name, seed) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${name}</title>
<script src="/__tools/dc-runtime.js"></script>
<script>(function(){const fix=i=>{const s=i.getAttribute('src')||'';if(s.indexOf('/_blob/')<0||s.indexOf('?')>=0)return;
const w=parseFloat(i.style.maxWidth)||0,h=parseFloat(i.style.maxHeight)||0;if(!w&&!h)return;i.setAttribute('src',s+'?w='+(w||h)+'&h='+(h||w))};
new MutationObserver(L=>L.forEach(m=>{if(m.type==='attributes')fix(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.tagName==='IMG')fix(n);n.querySelectorAll&&n.querySelectorAll('img').forEach(fix)})}))
.observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['src']})})();</script></head><body>
<script>window.__done=DC.renderBoard(${JSON.stringify(name)},${JSON.stringify(seed)}).then(()=>document.fonts.ready).then(()=>'ok',e=>'ERR '+(e&&e.stack||e));</script>
</body></html>`;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };

// ---------- in-page collector ----------
function collect() {
  const hex = v => {
    if (!v) return v;
    return v.replace(/rgba?\(([^)]+)\)/g, (m, a) => {
      const p = a.split(/[,\s/]+/).filter(Boolean).map(Number);
      const h = '#' + p.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
      if (p.length > 3 && p[3] < 1) return p[3] === 0 ? 'transparent' : h + '@' + (+p[3].toFixed(3));
      return h;
    });
  };
  const px = v => v.replace(/(\d+\.\d{3,})px/g, (m, n) => (+(+n).toFixed(2)) + 'px');
  const box = (cs, p) => {
    const t = cs[p + 'Top'], r = cs[p + 'Right'], b = cs[p + 'Bottom'], l = cs[p + 'Left'];
    if ([t, r, b, l].every(x => x === '0px' || x === 'auto' && p === 'margin' && false)) return null;
    if ([t, r, b, l].every(x => x === '0px')) return null;
    if (t === b && r === l) return t === r ? px(t) : px(t + ' ' + r);
    return px([t, r, b, l].join(' '));
  };
  const SKIPTAG = new Set(['SCRIPT', 'STYLE', 'TEMPLATE', 'BR', 'WBR']);
  const MEDIA = new Set(['IMG', 'VIDEO', 'SVG', 'INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A', 'HR', 'IFRAME', 'PICTURE', 'LABEL', 'SUMMARY', 'DETAILS', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'LI', 'UL', 'OL', 'TABLE', 'TR', 'TD', 'TH', 'FORM', 'BLOCKQUOTE', 'FIGURE', 'NAV']);
  const ownText = el => { let t = ''; for (const n of el.childNodes) if (n.nodeType === 3) t += n.textContent; return t.replace(/\s+/g, ' ').trim(); };
  function props(el, cs, pcs) {
    const o = {};
    const tag = el.tagName;
    const text = ownText(el);
    const isText = !!text || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(tag);
    if (cs.display === 'none') o.display = 'none';
    // typography
    const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '');
    const typo = [cs.fontSize, cs.fontWeight, cs.lineHeight, cs.letterSpacing, fam, cs.color, cs.textTransform, cs.textAlign, cs.fontStyle].join('|');
    const ptypo = pcs ? [pcs.fontSize, pcs.fontWeight, pcs.lineHeight, pcs.letterSpacing, pcs.fontFamily.split(',')[0].replace(/["']/g, ''), pcs.color, pcs.textTransform, pcs.textAlign, pcs.fontStyle].join('|') : '';
    if (isText || typo !== ptypo) {
      let f = `${px(cs.fontSize)}/${cs.lineHeight === 'normal' ? 'normal' : px(cs.lineHeight)} ${cs.fontWeight}`;
      if (cs.letterSpacing !== 'normal' && cs.letterSpacing !== '0px') f += ' ls ' + px(cs.letterSpacing);
      if (fam !== 'Outfit') f += ' "' + fam + '"';
      if (cs.textTransform !== 'none') f += ' ' + cs.textTransform;
      if (cs.fontStyle !== 'normal') f += ' ' + cs.fontStyle;
      o.font = f; o.color = hex(cs.color);
      if (cs.textAlign !== 'start' && cs.textAlign !== 'left' || (pcs && cs.textAlign !== pcs.textAlign)) o.align = cs.textAlign;
    }
    if (cs.textDecorationLine !== 'none' && (!pcs || pcs.textDecorationLine === 'none' || isText)) o.deco = cs.textDecorationLine + (cs.textDecorationThickness !== 'auto' ? ' ' + cs.textDecorationThickness : '') + (cs.textUnderlineOffset !== 'auto' ? ' off ' + cs.textUnderlineOffset : '') + (cs.textDecorationColor !== cs.color ? ' ' + hex(cs.textDecorationColor) : '');
    if (cs.whiteSpace !== 'normal' && (!pcs || pcs.whiteSpace !== cs.whiteSpace)) o.ws = cs.whiteSpace;
    if (cs.webkitLineClamp && cs.webkitLineClamp !== 'none') o.clamp = cs.webkitLineClamp;
    if (cs.textOverflow !== 'clip') o.textOverflow = cs.textOverflow;
    if (cs.textWrap && cs.textWrap !== 'wrap' && (!pcs || pcs.textWrap !== cs.textWrap)) o.textWrap = cs.textWrap;
    // background
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') o.bg = hex(cs.backgroundColor);
    if (cs.backgroundImage !== 'none') o.bgImg = hex(cs.backgroundImage.replace(/url\("?http:\/\/dc\.local\/_blob\/[^)"]*"?\)/g, 'url(blob)').replace(/url\("?data:[^)]{0,30}[^)]*\)/g, 'url(data:…)')) + (cs.backgroundSize !== 'auto' ? ' / ' + cs.backgroundSize : '') + (cs.backgroundPosition !== '0% 0%' ? ' @ ' + cs.backgroundPosition : '');
    // spacing
    const pd = box(cs, 'padding'); if (pd) o.pad = pd;
    const mg = box(cs, 'margin'); if (mg) o.mar = mg;
    // layout
    const d = cs.display;
    if (d.includes('flex')) {
      o.layout = d + (cs.flexDirection !== 'row' ? ' ' + cs.flexDirection : '') + (cs.flexWrap !== 'nowrap' ? ' ' + cs.flexWrap : '') + (cs.justifyContent !== 'normal' ? ' jc:' + cs.justifyContent : '') + (cs.alignItems !== 'normal' ? ' ai:' + cs.alignItems : '');
    } else if (d.includes('grid')) {
      o.layout = d + ' cols:' + px(cs.gridTemplateColumns) + (cs.gridTemplateRows !== 'none' ? ' rows:' + px(cs.gridTemplateRows) : '') + (cs.gridTemplateAreas !== 'none' ? ' areas:' + cs.gridTemplateAreas : '') + (cs.justifyContent !== 'normal' ? ' jc:' + cs.justifyContent : '') + (cs.alignItems !== 'normal' ? ' ai:' + cs.alignItems : '') + (cs.gridAutoFlow !== 'row' ? ' flow:' + cs.gridAutoFlow : '');
    } else if (d !== 'block' && d !== 'none' && d !== 'inline' && !(d === 'list-item' && tag === 'LI') && !(tag.match(/^T[RDH]$|TABLE|TBODY|THEAD/) )) o.layout = d;
    if (d.includes('flex') || d.includes('grid')) {
      const g = cs.rowGap === cs.columnGap ? cs.rowGap : cs.rowGap + ' ' + cs.columnGap;
      if (g !== 'normal' && g !== '0px' && g !== 'normal normal') o.gap = px(g);
    }
    if (pcs && (pcs.display.includes('flex') || pcs.display.includes('grid'))) {
      const fl = [cs.flexGrow !== '0' ? 'grow ' + cs.flexGrow : '', cs.flexShrink !== '1' ? 'shrink ' + cs.flexShrink : '', cs.flexBasis !== 'auto' ? 'basis ' + cs.flexBasis : '', cs.gridColumnStart !== 'auto' || cs.gridColumnEnd !== 'auto' ? 'gcol ' + cs.gridColumnStart + '/' + cs.gridColumnEnd : '', cs.gridRowStart !== 'auto' || cs.gridRowEnd !== 'auto' ? 'grow ' + cs.gridRowStart + '/' + cs.gridRowEnd : '', cs.gridArea && cs.gridArea !== 'auto' && cs.gridArea !== 'auto / auto / auto / auto' && !/^\d/.test(cs.gridArea) ? 'area ' + cs.gridArea : '', cs.alignSelf !== 'auto' ? 'as:' + cs.alignSelf : '', cs.order !== '0' ? 'order ' + cs.order : ''].filter(Boolean).join(' ');
      if (fl) o.flex = fl;
    }
    if (cs.maxWidth !== 'none') o.maxW = px(cs.maxWidth);
    if (cs.minHeight !== 'auto' && cs.minHeight !== '0px' && !/c\d/.test(el.className + '') ) o.minH = px(cs.minHeight);
    if (cs.maxHeight !== 'none') o.maxH = px(cs.maxHeight);
    if (cs.position !== 'static') o.pos = cs.position + (cs.position !== 'relative' && cs.position !== 'sticky' ? ` t${px(cs.top)} r${px(cs.right)} b${px(cs.bottom)} l${px(cs.left)}` : cs.position === 'sticky' ? ' top ' + cs.top : '') + (cs.zIndex !== 'auto' ? ' z' + cs.zIndex : '');
    // border
    const sides = ['Top', 'Right', 'Bottom', 'Left'].map(s => cs['border' + s + 'Width'] === '0px' || cs['border' + s + 'Style'] === 'none' ? '' : `${px(cs['border' + s + 'Width'])} ${cs['border' + s + 'Style']} ${hex(cs['border' + s + 'Color'])}`);
    if (sides.some(Boolean)) o.border = sides.every(s => s === sides[0]) ? sides[0] : 'T:' + (sides[0] || '0') + ' R:' + (sides[1] || '0') + ' B:' + (sides[2] || '0') + ' L:' + (sides[3] || '0');
    const rad = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius];
    if (rad.some(r => r !== '0px')) o.radius = rad.every(r => r === rad[0]) ? px(rad[0]) : px(rad.join(' '));
    if (cs.boxShadow !== 'none') o.shadow = hex(cs.boxShadow);
    if (cs.outlineStyle !== 'none' && cs.outlineWidth !== '0px') o.outline = `${cs.outlineWidth} ${cs.outlineStyle} ${hex(cs.outlineColor)} off ${cs.outlineOffset}`;
    if (cs.opacity !== '1') o.opacity = cs.opacity;
    if (cs.transform !== 'none') o.transform = cs.transform;
    if (cs.filter !== 'none') o.filter = cs.filter;
    if (cs.backdropFilter && cs.backdropFilter !== 'none') o.backdrop = cs.backdropFilter;
    if (cs.overflow !== 'visible') o.overflow = cs.overflow;
    if (cs.objectFit !== 'fill' || tag === 'IMG' || tag === 'VIDEO') o.fit = cs.objectFit + (cs.objectPosition !== '50% 50%' ? ' ' + cs.objectPosition : '');
    if (cs.aspectRatio !== 'auto') o.ar = cs.aspectRatio;
    if (cs.transitionDuration && cs.transitionDuration.split(',').some(x => parseFloat(x) > 0)) {
      const P = cs.transitionProperty.split(','), D = cs.transitionDuration.split(','), T = cs.transitionTimingFunction.split(/,(?![^(]*\))/), De = cs.transitionDelay.split(',');
      o.trans = P.map((p, i) => `${p.trim()} ${D[i % D.length].trim()} ${T[i % T.length].trim()}${parseFloat(De[i % De.length]) ? ' ' + De[i % De.length].trim() : ''}`).join(', ');
    }
    if (cs.animationName !== 'none') o.anim = cs.animationName + ' ' + cs.animationDuration + ' ' + cs.animationTimingFunction + ' ' + cs.animationIterationCount;
    if (cs.cursor === 'pointer' && !['A', 'BUTTON', 'SUMMARY'].includes(tag)) o.cursor = 'pointer';
    if (cs.listStyleType !== 'none' && (tag === 'UL' || tag === 'OL')) o.list = cs.listStyleType + ' ' + cs.listStylePosition;
    if (tag === 'INPUT' || tag === 'TEXTAREA') { o.placeholder = el.placeholder || undefined; }
    if (cs.accentColor !== 'auto' && (tag === 'INPUT')) o.accent = hex(cs.accentColor);
    return o;
  }
  function label(el) {
    const tag = el.tagName.toLowerCase();
    let t = ownText(el);
    if (!t && (tag === 'img')) t = 'alt=' + (el.alt || '').slice(0, 30);
    if (!t && (tag === 'input' || tag === 'textarea')) t = el.type + ' ' + (el.placeholder || el.value || '');
    if (!t && tag === 'a') t = el.textContent.replace(/\s+/g, ' ').trim();
    if (!t && tag === 'button') t = el.getAttribute('aria-label') || el.textContent.replace(/\s+/g, ' ').trim();
    t = t.slice(0, 40);
    return tag + (t ? ' "' + t + '"' : '');
  }
  const res = [];
  const secs = [...document.querySelectorAll('[data-sec]')].filter(s => s.getAttribute('data-sec') !== 'consultant_cta_banner_qfpJDQ' && !s.parentElement.closest('[data-sec]'));
  let uid = 0;
  if (!secs.length) {
    const pg = document.querySelector('.pg');
    const pick = el => [...el.children].flatMap(c => {
      if (c.matches('.hdw,.hsp,[class*=ftw],dc-import[name^=Header],dc-import[name^=Footer]') || c.querySelector('dc-import[name^=Header],dc-import[name^=Footer]') && c.children.length <= 1 && c.tagName.indexOf('-') < 0) return [];
      if (c.tagName.indexOf('-') > 0 && !c.matches('dc-import')) return pick(c);
      if (c.querySelector(':scope > dc-import[name^=Footer]')) return [];
      return [c];
    });
    if (pg) pick(pg).forEach((c, i) => { if (getComputedStyle(c).display !== 'none' || true) { c.setAttribute('data-sec', 'hub' + (i + 1)); secs.push(c); } });
  }
  for (const s of secs) {
    const rows = [];
    const walk = (el, depth, pcs) => {
      if (SKIPTAG.has(el.tagName)) return;
      const cs = getComputedStyle(el);
      const isSvg = el.tagName === 'svg' || el.tagName === 'SVG';
      const o = props(el, cs, pcs);
      const r = el.getBoundingClientRect();
      const tag = el.tagName.toUpperCase();
      const interesting = el === s || ownText(el) || MEDIA.has(tag) || isSvg || o.bg || o.bgImg || o.border || o.radius || o.shadow || o.pad || o.gap || o.maxW || (o.pos && o.pos !== 'relative') || o.transform || o.opacity || (o.layout && o.layout.includes('grid')) || o.trans || o.font && !ownText(el) && false;
      if (interesting) {
        el.setAttribute('data-zi', ++uid);
        const row = { id: uid, d: depth, tag: el.tagName.toLowerCase(), label: label(el), sz: Math.round(r.width) + '×' + Math.round(r.height), p: o };
        if (tag === 'IMG') { row.nat = el.naturalWidth + '×' + el.naturalHeight; }
        if (/^H[1-6]$/.test(tag)) row.h = tag;
        for (const pe of ['::before', '::after']) {
          const pc = getComputedStyle(el, pe);
          if (pc.content && pc.content !== 'none' && pc.content !== 'normal' && pc.display !== 'none') {
            const q = props(el, pc, cs); q.content = pc.content.slice(0, 30); if (pc.width !== 'auto') q.w = pc.width; if (pc.height !== 'auto') q.h = pc.height; delete q.fit;
            (row.pe = row.pe || {})[pe] = q;
          }
        }
        if (isSvg) { row.p = { size: el.getAttribute('width') + '×' + el.getAttribute('height'), color: o.color, fill: hex(cs.fill), stroke: hex(cs.stroke), display: o.display, mar: o.mar, transform: o.transform, trans: o.trans, flex: o.flex }; Object.keys(row.p).forEach(k => row.p[k] == null && delete row.p[k]); }
        rows.push(row);
      }
      if (isSvg) return;
      for (const c of el.children) walk(c, depth + (interesting ? 1 : 0), cs);
    };
    walk(s, 0, getComputedStyle(s.parentElement));
    res.push({ sec: s.getAttribute('data-sec'), rows });
  }
  // pseudo-class rules
  const pseudo = [];
  const re = /:(hover|focus-visible|focus-within|focus|active|checked|disabled|placeholder|invalid)/;
  const visit = (rules, media) => {
    for (const r of rules) {
      if (r.cssRules && !r.selectorText) { visit(r.cssRules, (r.conditionText || r.media && r.media.mediaText || '')); continue; }
      if (!r.selectorText) continue;
      const sels = r.selectorText.split(/,(?![^(]*\))/);
      for (const sel of sels) {
        if (!re.test(sel) && !/::(placeholder|before|after|marker|-webkit-scrollbar)/.test(sel)) continue;
        // target = part up to and including the compound with pseudo; strip pseudos
        const base = sel.replace(/::?[-a-z]+(\([^)]*\))?/g, '').trim();
        const m = sel.match(/^(.*?:(hover|focus-visible|focus-within|focus|active|checked|disabled|invalid))/);
        const trig = m ? m[1].replace(/::?[-a-z]+(\([^)]*\))?/g, '').trim() : null;
        let targets = [], triggers = [];
        try { targets = [...document.querySelectorAll(base || '*')].slice(0, 50); } catch (e) { }
        try { if (trig) triggers = [...document.querySelectorAll(trig)].slice(0, 50); } catch (e) { }
        const ids = targets.map(t => { if (!t.getAttribute('data-zi')) t.setAttribute('data-zi', ++uid); return +t.getAttribute('data-zi'); });
        const tids = triggers.map(t => { if (!t.getAttribute('data-zi')) t.setAttribute('data-zi', ++uid); return +t.getAttribute('data-zi'); });
        const secOf = targets.map(t => { const x = t.closest('[data-sec]'); return x ? x.getAttribute('data-sec') : null; });
        if (!ids.length) continue;
        pseudo.push({ sel: sel.trim(), media, css: hex(r.style.cssText), ids, tids, secs: [...new Set(secOf)], tlabels: targets.slice(0, 1).map(label) });
      }
    }
  };
  for (const ss of document.styleSheets) { try { visit(ss.cssRules, ''); } catch (e) { } }
  return { res, pseudo };
}

async function main() {
  const browser = await chromium.launch();
  const queue = boards.slice();
  const worker = async () => { while (queue.length) await one(queue.shift()); };
  async function one(spec) {
    const [nm, seed] = spec.split('@'); const [name, forceW] = nm.split('#');
    const b = canvas[name + '.dc.html'] || {};
    const w = +forceW || b.w || 1440;
    const H = expectH[name] || b.h || 900;
    const ctx = await browser.newContext({ viewport: { width: w, height: Math.min(H, 4000) }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.route('**/*', async route => {
      const u = new URL(route.request().url());
      if (u.pathname.startsWith('/_blob/')) return route.fulfill({ status: 200, contentType: 'image/png', body: greyPng(+u.searchParams.get('w') || 8, +u.searchParams.get('h') || 8) });
      if (u.hostname === 'fonts.googleapis.com') return route.fulfill({ status: 200, contentType: 'text/css', body: FONT_CSS });
      if (u.hostname !== 'dc.local') return route.abort();
      if (u.pathname === '/__shell') return route.fulfill({ status: 200, contentType: 'text/html', body: shell(name, seed || null) });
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
      await page.waitForTimeout(1000);
      await page.evaluate(() => window.scrollTo(0, 0));
      const data = await page.evaluate(collect);
      // forced pseudo states via CDP
      const client = await ctx.newCDPSession(page);
      await client.send('DOM.enable'); await client.send('CSS.enable');
      const { root } = await client.send('DOM.getDocument', { depth: -1 });
      const states = {};
      const want = new Map(); // trigger id -> set of states
      for (const p of data.pseudo) {
        const st = (p.sel.match(/:(hover|focus-visible|focus-within|focus|active|checked)/g) || []).map(s => s.slice(1));
        if (!st.length) continue;
        for (const t of p.tids.slice(0, 6)) { if (!want.has(t)) want.set(t, new Set()); st.forEach(s => want.get(t).add(s === 'focus-within' ? 'focus-within' : s)); }
      }
      for (const [tid, set] of want) {
        for (const stName of set) {
          if (stName === 'checked') continue;
          const q = await client.send('DOM.querySelector', { nodeId: root.nodeId, selector: `[data-zi="${tid}"]` }).catch(() => null);
          if (!q || !q.nodeId) continue;
          const snap = () => page.evaluate(id => { const el = document.querySelector(`[data-zi="${id}"]`); const all = [el, ...el.querySelectorAll('[data-zi]')].slice(0, 80); const K = ['color', 'background-color', 'background-image', 'border-top-color', 'border-bottom-color', 'border-left-color', 'border-top-width', 'border-bottom-width', 'box-shadow', 'transform', 'opacity', 'text-decoration-line', 'outline-style', 'outline-color', 'outline-width', 'outline-offset', 'filter', 'scale', 'width', 'height', 'font-weight', 'letter-spacing', 'visibility', 'display', 'max-height', 'padding-left', 'gap']; return all.map(e => { const c = getComputedStyle(e); return [e.getAttribute('data-zi'), K.map(k => c.getPropertyValue(k))]; }); }, tid);
          const before = await snap();
          const forced = stName === 'focus-within' ? ['focus-within'] : [stName];
          await client.send('CSS.forcePseudoState', { nodeId: q.nodeId, forcedPseudoClasses: forced });
          // also force on an ancestor? no.
          await page.waitForTimeout(20);
          // transitions: read final value by disabling transitions
          await page.evaluate(() => { const s = document.createElement('style'); s.id = '__nt'; s.textContent = '*,*::before,*::after{transition:none!important}'; document.head.appendChild(s); });
          const after = await snap();
          await page.evaluate(() => document.getElementById('__nt').remove());
          await client.send('CSS.forcePseudoState', { nodeId: q.nodeId, forcedPseudoClasses: [] });
          const K = ['color', 'background-color', 'background-image', 'border-top-color', 'border-bottom-color', 'border-left-color', 'border-top-width', 'border-bottom-width', 'box-shadow', 'transform', 'opacity', 'text-decoration-line', 'outline-style', 'outline-color', 'outline-width', 'outline-offset', 'filter', 'scale', 'width', 'height', 'font-weight', 'letter-spacing', 'visibility', 'display', 'max-height', 'padding-left', 'gap'];
          const diffs = [];
          for (let i = 0; i < before.length; i++) {
            const [id, a] = before[i], bb = after[i] && after[i][1]; if (!bb) continue;
            const d = {}; K.forEach((k, j) => { if (a[j] !== bb[j]) d[k] = a[j] + ' → ' + bb[j]; });
            if (Object.keys(d).length) diffs.push({ id: +id, d });
          }
          if (diffs.length) { states[tid] = states[tid] || {}; states[tid][stName] = diffs; }
        }
      }
      data.states = states;
      data.board = name; data.seed = seed || null; data.width = w; data.err = r;
      fs.writeFileSync(path.join(OUT, spec.replace(/[^A-Za-z0-9_]/g, '_') + '.json'), JSON.stringify(data));
      console.log(spec, w, data.res.length, 'secs', data.res.reduce((a, s) => a + s.rows.length, 0), 'rows', data.pseudo.length, 'pseudo', Object.keys(states).length, 'states', r);
    } catch (e) { console.log(spec, 'FAILED', e.message.split('\n')[0]); }
    await ctx.close();
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  await browser.close();
}
main();
