// runs in page: window.__extract(regionSpec) -> data
window.__extract = function () {
  const hex = c => {
    if (!c) return c;
    if (c === 'rgba(0, 0, 0, 0)' || c === 'transparent') return null;
    return c.replace(/rgba?\(([^)]+)\)/g, (m, s) => {
      const p = s.split(',').map(x => x.trim());
      const h = '#' + p.slice(0, 3).map(n => (+n).toString(16).padStart(2, '0')).join('');
      if (p.length === 4 && +p[3] !== 1) return h + '@' + (+p[3]).toString().replace(/^0\./, '.');
      return h;
    });
  };
  const px = v => v === '0px' ? '0' : v.replace(/(\d+\.\d{2,})px/g, (m, n) => (+(+n).toFixed(2)) + 'px');
  const box4 = (cs, p) => {
    const v = ['Top', 'Right', 'Bottom', 'Left'].map(s => px(cs[p + s]));
    if (v.every(x => x === '0')) return null;
    if (v[0] === v[2] && v[1] === v[3]) return v[0] === v[1] ? v[0] : v[0] + ' ' + v[1];
    if (v[1] === v[3]) return v[0] + ' ' + v[1] + ' ' + v[2];
    return v.join(' ');
  };
  const border = cs => {
    const s = ['Top', 'Right', 'Bottom', 'Left'].map(k => {
      const w = cs['border' + k + 'Width'], st = cs['border' + k + 'Style'];
      if (st === 'none' || w === '0px') return null;
      return px(w) + ' ' + st + ' ' + (hex(cs['border' + k + 'Color']) || 'transparent');
    });
    if (s.every(x => !x)) return null;
    if (s.every(x => x === s[0])) return s[0];
    return ['t', 'r', 'b', 'l'].map((k, i) => s[i] ? k + ':' + s[i] : null).filter(Boolean).join(' ');
  };
  const radius = cs => {
    const v = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(px);
    if (v.every(x => x === '0')) return null;
    return v.every(x => x === v[0]) ? v[0] : v.join(' ');
  };
  const MEDIA = new Set(['IMG', 'VIDEO', 'SVG', 'PICTURE', 'IFRAME', 'CANVAS']);
  const CTRL = new Set(['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'SUMMARY', 'LABEL']);
  function ownText(el) {
    let t = '';
    for (const n of el.childNodes) if (n.nodeType === 3) t += n.textContent;
    return t.replace(/\s+/g, ' ').trim();
  }
  function rec(el, depth) {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const tag = el.tagName === 'svg' ? 'SVG' : el.tagName;
    const t = ownText(el);
    const o = { tag: tag.toLowerCase() + (el.hasAttribute('data-ps') ? '[ps]' : ''), d: depth };
    const cls = [...el.classList];
    o.sel = [cls.find(c => /^[a-z]{1,3}\d+$/.test(c)), cls.find(c => /^[a-z]{1,3}h\d+_\d+$/.test(c))].filter(Boolean).join('.');
    o.c0 = cls.filter(c => !/^(k-|nw$|mc$|iso$|ce$)/.test(c)).slice(0, 2).join('.');
    o.k = cls.filter(c => /^k-/.test(c)).slice(0, 2).join('.');
    if (t) o.txt = t.slice(0, 48);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') o.txt = '[' + (el.type || 'text') + '] ' + (el.placeholder || el.value || '');
    const s = {};
    const isText = !!t || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.tagName === 'BUTTON';
    if (isText) {
      s.font = px(cs.fontSize) + '/' + px(cs.lineHeight) + ' ' + cs.fontWeight;
      if (cs.letterSpacing !== 'normal' && cs.letterSpacing !== '0px') s.ls = px(cs.letterSpacing);
      s.color = hex(cs.color);
      if (cs.textTransform !== 'none') s.tt = cs.textTransform;
      if (!/^(start|left)$/.test(cs.textAlign)) s.ta = cs.textAlign;
      if (!/Outfit/i.test(cs.fontFamily)) s.ff = cs.fontFamily.slice(0, 40);
      if (cs.textDecorationLine !== 'none') s.td = cs.textDecorationLine + ' ' + px(cs.textDecorationThickness || '') + ' ' + hex(cs.textDecorationColor);
      if (cs.fontStyle !== 'normal') s.fs = cs.fontStyle;
      if (cs.whiteSpace === 'nowrap') s.ws = 'nowrap';
      if (cs.webkitLineClamp && cs.webkitLineClamp !== 'none') s.clamp = cs.webkitLineClamp;
    }
    if (tag === 'SVG') { s.stroke = hex(cs.stroke); s.fill = hex(cs.fill); const p = el.querySelector('path,line,polyline,circle,rect'); if (p) { const pc = getComputedStyle(p); s.stroke = hex(pc.stroke) || s.stroke; s.fill = hex(pc.fill) || s.fill; s.sw = pc.strokeWidth; } }
    const bg = hex(cs.backgroundColor); if (bg) s.bg = bg;
    if (cs.backgroundImage !== 'none') s.bgi = cs.backgroundImage.replace(/url\("?[^)]*_blob[^)]*\)/g, 'url(img)').replace(/url\("?http:\/\/dc\.local[^)]*\)/g, 'url(img)').slice(0, 160) + (cs.backgroundSize !== 'auto' ? ' / ' + cs.backgroundSize : '') + (cs.backgroundPosition !== '0% 0%' ? ' @' + cs.backgroundPosition : '');
    const pad = box4(cs, 'padding'); if (pad) s.pad = pad;
    const mar = box4(cs, 'margin'); if (mar) s.mar = mar;
    const b = border(cs); if (b) s.bd = b;
    const rad = radius(cs); if (rad) s.rad = rad;
    if (cs.boxShadow !== 'none') s.sh = hex(cs.boxShadow);
    if (cs.outlineStyle !== 'none' && cs.outlineWidth !== '0px') s.ol = px(cs.outlineWidth) + ' ' + cs.outlineStyle + ' ' + hex(cs.outlineColor) + ' off ' + cs.outlineOffset;
    const disp = cs.display;
    if (disp === 'grid' || disp === 'inline-grid') {
      s.disp = disp; { const tr = cs.gridTemplateColumns.split(' '); const eq = tr.length > 1 && tr.every(t => /px$/.test(t) && Math.abs(parseFloat(t) - parseFloat(tr[0])) < 0.6); s.cols = eq ? 'repeat(' + tr.length + ', ' + (+parseFloat(tr[0]).toFixed(2)) + 'px)' : (cs.gridTemplateColumns.length > 90 ? tr.length + ' tracks: ' + cs.gridTemplateColumns.slice(0, 80) + '…' : cs.gridTemplateColumns.replace(/(\d+\.\d{2,})px/g, (m, n) => (+(+n).toFixed(2)) + 'px')); }
      if (cs.gridTemplateRows !== 'none' && cs.gridTemplateRows.split(' ').length < 6) s.rows = cs.gridTemplateRows;
      if (cs.gridAutoFlow !== 'row') s.flow = cs.gridAutoFlow;
    } else if (disp === 'flex' || disp === 'inline-flex') {
      s.disp = disp + (cs.flexDirection !== 'row' ? ' ' + cs.flexDirection : '') + (cs.flexWrap !== 'nowrap' ? ' ' + cs.flexWrap : '');
      if (cs.justifyContent !== 'normal' && cs.justifyContent !== 'flex-start') s.jc = cs.justifyContent;
      if (cs.alignItems !== 'normal' && cs.alignItems !== 'stretch') s.ai = cs.alignItems;
    } else if (disp !== 'block' && disp !== 'inline') s.disp = disp;
    if (disp.includes('grid') || disp.includes('flex')) {
      const g = cs.rowGap === cs.columnGap ? px(cs.rowGap) : px(cs.rowGap) + ' ' + px(cs.columnGap);
      if (g !== 'normal' && g !== '0' && g !== 'normal normal') s.gap = g;
    }
    if (cs.maxWidth !== 'none') s.maxw = px(cs.maxWidth);
    if (cs.position !== 'static') s.pos = cs.position + (cs.position !== 'relative' ? ' t' + px(cs.top) + ' r' + px(cs.right) + ' b' + px(cs.bottom) + ' l' + px(cs.left) : '');
    if (cs.zIndex !== 'auto' && cs.position !== 'static') s.z = cs.zIndex;
    if (+cs.opacity !== 1) s.op = cs.opacity;
    if (MEDIA.has(tag)) {
      if (tag === 'IMG' || tag === 'VIDEO') { s.fit = cs.objectFit; if (cs.objectPosition !== '50% 50%') s.opos = cs.objectPosition; }
      if (cs.aspectRatio !== 'auto') s.ar = cs.aspectRatio;
    } else if (cs.aspectRatio !== 'auto') s.ar = cs.aspectRatio;
    if (cs.overflow !== 'visible' && (s.rad || MEDIA.has(tag) || cs.overflow !== 'clip')) s.ovf = cs.overflow;
    if (cs.transition && !/^all 0s ease 0s$/.test(cs.transition) && cs.transitionDuration !== '0s') s.tr = cs.transition.replace(/cubic-bezier\(([^)]*)\)/g, 'cb($1)');
    if (cs.transform !== 'none') s.tf = cs.transform;
    if (cs.animationName !== 'none') s.anim = cs.animationName + ' ' + cs.animationDuration + ' ' + cs.animationTimingFunction + ' ' + cs.animationIterationCount;
    if (cs.cursor === 'pointer' && !CTRL.has(tag)) s.cur = 'pointer';
    if (cs.backdropFilter && cs.backdropFilter !== 'none') s.bdf = cs.backdropFilter;
    if (cs.filter !== 'none') s.flt = cs.filter;
    o.s = s;
    o.w = Math.round(r.width * 10) / 10; o.h = Math.round(r.height * 10) / 10;
    // decide inclusion
    const visual = s.bg || s.bgi || s.bd || s.rad || s.sh || s.cols || s.gap || s.maxw || s.pad || s.ol || s.anim || s.tf || s.op;
    o.keep = isText || MEDIA.has(tag) || CTRL.has(tag) || !!visual || el.hasAttribute('data-ps');
    o.isText = isText;
    return o;
  }
  function visible(el) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none') return false;
    if (cs.visibility === 'hidden') return 'vh';
    return true;
  }
  function walk(root, out, depth, opts) {
    const v = visible(root);
    if (!v) return;
    if (v === 'vh' && !opts.includeHidden) return;
    const o = rec(root, depth);
    const r = root.getBoundingClientRect();
    if ((r.width === 0 || r.height === 0) && !o.isText && o.tag !== 'i[ps]') { /* still descend */ }
    else if (o.keep) out.push(o);
    if (o.tag === 'svg') return;
    for (const c of root.children) {
      if (opts.stop && c.matches(opts.stop)) continue;
      walk(c, out, depth + 1, opts);
    }
  }
  function hoverRules(region) {
    const res = [];
    for (const sh of document.styleSheets) {
      let rules; try { rules = sh.cssRules; } catch (e) { continue; }
      const scan = (list, media) => {
        for (const ru of list) {
          if (ru.cssRules && !ru.selectorText) { scan(ru.cssRules, (ru.conditionText || ru.media && ru.media.mediaText || '')); continue; }
          if (!ru.selectorText) continue;
          if (!/:hover|:focus|:active|\[open\]|:checked|:disabled|\.zz-hov|::placeholder|:focus-visible|\[aria-|\.is-|\.active|--active|selected/.test(ru.selectorText)) continue;
          const parts = ru.selectorText.split(/,(?![^(]*\))/).map(x => x.trim()).filter(p => !/\.zz-hov/.test(p));
          for (const p of parts) {
            const base = p.replace(/::?(hover|focus-visible|focus-within|focus|active|checked|disabled|placeholder|before|after)/g, '').replace(/\[open\]/g, '').replace(/\s*>\s*$/, '').trim();
            let hit = false;
            try { hit = !!(region.querySelector(base) || region.matches(base)); } catch (e) {}
            if (!hit) { try { const b2 = base.replace(/\.(?:is-[\w-]+|active|[\w-]+--active|selected)/g, ''); hit = b2 && !!region.querySelector(b2); } catch (e) {} }
            if (hit) { res.push({ sel: p, css: hex(ru.style.cssText), media }); break; }
          }
        }
      };
      scan(rules, '');
    }
    return res;
  }
  window.__walk = (sel, opts) => {
    opts = opts || {};
    const els = typeof sel === 'string' ? [...document.querySelectorAll(sel)] : sel;
    return els.map(el => { const out = []; walk(el, out, 0, opts); const r = el.getBoundingClientRect(); return { w: r.width, h: r.height, items: out, hover: hoverRules(el) }; });
  };
};
