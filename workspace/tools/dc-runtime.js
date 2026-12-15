/* Minimal stand-in for the design-canvas runtime (support.js is not available).
 * Renders a *.dc.html artboard into the current document:
 *  - <helmet> children go to <head> (deduplicated)
 *  - <script type="text/x-dc" data-dc-script> defines `class Component extends DCLogic`
 *  - {{ expr }} holes in text and attributes are evaluated against renderVals()
 *  - <sc-for list as>, <sc-if value>, <dc-import name s> are expanded recursively
 *  - ref="{{ fn }}" is called with the element; onX="{{ fn }}" become event listeners
 *  - setState() re-renders the component (child imports are kept by position)
 * Usage in a page: DC.renderBoard('Main').then(() => ...)
 */
(function () {
  const fileCache = new Map();
  const headSeen = new Set();

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(o) {
      if (typeof o === 'function') o = o(this.state, this.props);
      this.state = Object.assign({}, this.state, o || {});
      if (!this.__dirty) {
        this.__dirty = true;
        queueMicrotask(() => { this.__dirty = false; this.__rerender && this.__rerender(); });
      }
    }
    forceUpdate() { this.setState({}); }
    renderVals() { return {}; }
  }
  window.DCLogic = DCLogic;

  async function load(name) {
    if (!fileCache.has(name)) {
      fileCache.set(name, (async () => {
        const r = await fetch(name + '.dc.html');
        if (!r.ok) throw new Error('missing board ' + name);
        const txt = await r.text();
        const doc = new DOMParser().parseFromString(txt, 'text/html');
        const root = doc.querySelector('x-dc') || doc.body;
        const sc = doc.querySelector('script[data-dc-script]');
        let Cls = DCLogic, defaults = {};
        if (sc) {
          try { Cls = new Function('DCLogic', sc.textContent + '\n;return Component;')(DCLogic); }
          catch (e) { console.error('script error in ' + name, e); }
          try {
            const p = JSON.parse(sc.getAttribute('data-props') || '{}');
            for (const k in p) if (k[0] !== '$' && p[k] && 'default' in p[k]) defaults[k] = p[k].default;
          } catch (e) {}
          sc.remove();
        }
        // pre-load nested imports so rendering can stay synchronous
        const kids = [...root.querySelectorAll('dc-import')].map(e => e.getAttribute('name'));
        await Promise.all([...new Set(kids)].map(n => load(n).catch(e => console.error(e.message))));
        const head = [...doc.head.querySelectorAll('link[rel=stylesheet],style')];
        return { name, root, Cls, defaults, head };
      })());
    }
    return fileCache.get(name);
  }
  function loaded(name) { return fileCache.get(name) && fileCache.get(name).__v; }

  const HOLE = /\{\{\s*([\s\S]*?)\s*\}\}/g;
  const exprCache = new Map();
  function evaluate(expr, scope) {
    let f = exprCache.get(expr);
    if (!f) {
      try { f = new Function('__s', 'with(__s){return (' + expr + ');}'); }
      catch (e) { f = () => undefined; console.warn('bad hole', expr); }
      exprCache.set(expr, f);
    }
    try { return f(scope); } catch (e) { return undefined; }
  }
  function interp(str, scope) {
    return str.replace(HOLE, (_, ex) => {
      const v = evaluate(ex, scope);
      return v == null || v === false || typeof v === 'function' ? '' : String(v);
    });
  }
  function single(str) {
    const m = str.match(/^\s*\{\{\s*([\s\S]*?)\s*\}\}\s*$/);
    return m ? m[1] : null;
  }

  function addToHead(node) {
    const key = node.outerHTML;
    if (headSeen.has(key)) return;
    headSeen.add(key);
    document.head.appendChild(document.importNode(node, true));
  }

  // ---- component instances -------------------------------------------------
  function mount(def, props, host) {
    (def.head || []).forEach(addToHead);
    const inst = new def.Cls(Object.assign({}, def.defaults, props));
    if (!inst.state) inst.state = {};
    const ctx = { inst, def, host, children: new Map(), mounted: false };
    inst.__rerender = () => renderInto(ctx);
    renderInto(ctx);
    return ctx;
  }

  function renderInto(ctx) {
    const { inst, def, host } = ctx;
    let vals = {};
    try { vals = inst.renderVals() || {}; } catch (e) { console.error('renderVals ' + def.name, e); }
    const scope = Object.assign(Object.create(null), vals);
    const refs = [];
    const used = new Set();
    const frag = document.createDocumentFragment();
    const st = { ctx, refs, used, path: '' };
    for (const n of def.root.childNodes) build(n, scope, frag, st);
    host.replaceChildren(frag);
    for (const [k, c] of ctx.children) if (!used.has(k)) { try { c.inst.componentWillUnmount && c.inst.componentWillUnmount(); } catch (e) {} ctx.children.delete(k); }
    for (const [fn, el] of refs) { try { fn(el); } catch (e) { console.error('ref ' + def.name, e); } }
    const prev = ctx.prevProps;
    if (!ctx.mounted) { ctx.mounted = true; try { inst.componentDidMount && inst.componentDidMount(); } catch (e) { console.error(e); } }
    else { try { inst.componentDidUpdate && inst.componentDidUpdate(prev || inst.props, inst.state); } catch (e) { console.error(e); } }
    ctx.prevProps = inst.props;
  }

  let uid = 0;
  function build(node, scope, parent, st) {
    if (node.nodeType === 3) {
      const t = node.nodeValue;
      parent.appendChild(document.createTextNode(t.indexOf('{{') >= 0 ? interp(t, scope) : t));
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (!node.__id) node.__id = ++uid;
    if (tag === 'helmet') { for (const c of node.children) addToHead(c); return; }
    if (tag === 'script' && node.hasAttribute('data-dc-script')) return;
    if (tag === 'script' && /support\.js/.test(node.getAttribute('src') || '')) return;
    if (tag === 'sc-for') {
      const ex = single(node.getAttribute('list') || '');
      let list = ex ? evaluate(ex, scope) : [];
      if (!Array.isArray(list)) list = list && typeof list === 'object' ? Object.values(list) : [];
      const as = node.getAttribute('as') || 'item';
      const idx = node.getAttribute('index') || node.getAttribute('as-index');
      list.forEach((item, i) => {
        const s2 = Object.create(scope); s2[as] = item; if (idx) s2[idx] = i;
        const save = st.path; st.path = save + '/' + node.__id + ':' + i;
        for (const c of node.childNodes) build(c, s2, parent, st);
        st.path = save;
      });
      return;
    }
    if (tag === 'sc-if') {
      const ex = single(node.getAttribute('value') || '');
      const v = ex ? evaluate(ex, scope) : false;
      if (v) for (const c of node.childNodes) build(c, scope, parent, st);
      return;
    }
    if (tag === 'dc-import') {
      const name = node.getAttribute('name');
      const sRaw = node.getAttribute('s') || '';
      const s = single(sRaw) != null ? evaluate(single(sRaw), scope) : interp(sRaw, scope);
      const host = document.createElement('dc-import');
      host.setAttribute('name', name);
      host.style.display = 'block';
      const key = st.path + '/' + node.__id;
      st.used.add(key);
      const entry = fileCache.get(name);
      const def = entry && entry.__v;
      if (!def) { host.setAttribute('data-missing', '1'); parent.appendChild(host); return; }
      let child = st.ctx.children.get(key);
      if (child) {
        if (child.inst.props.s !== s) {
          child.prevProps = child.inst.props;
          child.inst.props = Object.assign({}, child.inst.props, { s });
          renderInto(child);
        }
        parent.appendChild(child.host);
      } else {
        parent.appendChild(host);
        child = mount(def, { s }, host);
        st.ctx.children.set(key, child);
      }
      return;
    }
    if (node.__static === undefined) node.__static = !/\{\{|<sc-|<dc-import|<helmet|<script/i.test(node.outerHTML);
    if (node.__static) { parent.appendChild(document.importNode(node, true)); return; }
    const el = document.createElementNS(node.namespaceURI, node.localName);
    for (const a of node.attributes) {
      const v = a.value;
      if (v.indexOf('{{') < 0) { if (a.namespaceURI) el.setAttributeNS(a.namespaceURI, a.name, v); else el.setAttribute(a.name, v); continue; }
      if (/^hint-/.test(a.name)) continue;
      const ex = single(v);
      if (ex == null) { el.setAttribute(a.name, interp(v, scope)); continue; }
      const val = evaluate(ex, scope);
      if (a.name === 'ref') { if (typeof val === 'function') st.refs.push([val, el]); continue; }
      if (/^on/.test(a.name)) {
        if (typeof val === 'function') {
          let ev = a.name.slice(2).toLowerCase();
          if (ev === 'change' && /input|textarea/i.test(node.tagName)) ev = 'input';
          el.addEventListener(ev, val);
        }
        continue;
      }
      if (/^(aria-|data-)/.test(a.name)) { if (val != null) el.setAttribute(a.name, String(val)); continue; }
      if (val == null || val === false) continue;
      if (val === true) { el.setAttribute(a.name, ''); continue; }
      if (a.name === 'value' && 'value' in el) el.value = String(val);
      el.setAttribute(a.name, String(val));
    }
    const kids = node.tagName === 'TEMPLATE' ? node.content.childNodes : node.childNodes;
    for (const c of kids) build(c, scope, el, st);
    parent.appendChild(el);
  }

  async function prepare(name) {
    const p = load(name);
    const def = await p;
    p.__v = def;
    // mark everything loaded so build() can find defs synchronously
    for (const [, v] of fileCache) { try { v.__v = await v; } catch (e) {} }
    return def;
  }

  window.DC = {
    async renderBoard(name, seed) {
      const def = await prepare(name);
      const host = document.createElement('x-dc');
      host.style.display = 'block';
      document.body.appendChild(host);
      const ctx = mount(def, seed ? { s: seed } : {}, host);
      return ctx;
    }
  };
})();
