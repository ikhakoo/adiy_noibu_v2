const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = '/home/user/wireframe', TOOLS = ROOT + '/tools';
const canvas = JSON.parse(fs.readFileSync(ROOT + '/canvas.json', 'utf8')).boards;
const expectH = {}; for (const k in canvas) { const m = k.match(/^(.*?)(_\d+)?\.dc\.html$/); expectH[m[1]] = (expectH[m[1]] || 0) + canvas[k].h; }
const FONT_DIR = TOOLS + '/node_modules/@fontsource/outfit/files';
const FONT_CSS = [100,200,300,400,500,600,700,800,900].map(w => `@font-face{font-family:'Outfit';font-style:normal;font-display:block;font-weight:${w};src:url(http://dc.local/__fonts/outfit-latin-${w}-normal.woff2) format('woff2')}`).join('\n');
const zlib=require('zlib');const pngCache=new Map();
function greyPng(w,h){w=Math.max(1,Math.min(4000,Math.round(w)));h=Math.max(1,Math.min(4000,Math.round(h)));const k=w+'x'+h;if(pngCache.has(k))return pngCache.get(k);
const crcT=[];for(let n=0;n<256;n++){let c=n;for(let i=0;i<8;i++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcT[n]=c>>>0}
const crc=b=>{let c=0xffffffff;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return(c^0xffffffff)>>>0};
const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])};
const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=0;const row=Buffer.alloc(w+1,0xd9);row[0]=0;const raw=Buffer.alloc((w+1)*h);for(let y=0;y<h;y++)row.copy(raw,y*(w+1));
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);pngCache.set(k,png);return png}
const EXTRACT = fs.readFileSync(__dirname + '/extract-page.js', 'utf8');
const shell = (name, seed) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><script src="/__tools/dc-runtime.js"></script><script>(function(){const fix=i=>{const s=i.getAttribute('src')||'';if(s.indexOf('/_blob/')<0||s.indexOf('?')>=0)return;const w=parseFloat(i.style.maxWidth)||0,h=parseFloat(i.style.maxHeight)||0;if(!w&&!h)return;i.setAttribute('src',s+'?w='+(w||h)+'&h='+(h||w))};new MutationObserver(L=>L.forEach(m=>{if(m.type==='attributes')fix(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.tagName==='IMG')fix(n);n.querySelectorAll&&n.querySelectorAll('img').forEach(fix)})})).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['src']})})();</script></head><body><script>window.__done=DC.renderBoard(${JSON.stringify(name)},${JSON.stringify(seed)}).then(()=>document.fonts.ready).then(()=>'ok',e=>'ERR '+(e&&e.stack||e));</script></body></html>`;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.woff2': 'font/woff2' };
const jobs = process.argv.slice(2).map(a => { const [name, seed, label] = a.split('|'); return { name, seed: seed || null, label: label || name }; });
(async () => {
  const browser = await chromium.launch();
  const q = jobs.slice();
  const worker = async () => { while (q.length) { const j = q.shift(); try { await one(j); } catch (e) { console.log('FAIL', j.label, e.message.split('\n')[0]); } } };
  async function one(j) {
    const b = canvas[j.name + '.dc.html'] || {}; const w = b.w || 1440; const H = Math.min(expectH[j.name] || b.h || 900, 20000);
    const ctx = await browser.newContext({ viewport: { width: w, height: H }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.route('**/*', async route => {
      const u = new URL(route.request().url());
      if (u.pathname.startsWith('/_blob/')) return route.fulfill({ status: 200, contentType: 'image/png', body: greyPng(+u.searchParams.get('w') || 8, +u.searchParams.get('h') || 8) });
      if (u.hostname === 'fonts.googleapis.com') return route.fulfill({ status: 200, contentType: 'text/css', body: FONT_CSS });
      if (u.hostname !== 'dc.local') return route.abort();
      if (u.pathname === '/__shell') return route.fulfill({ status: 200, contentType: 'text/html', body: shell(j.name, j.seed) });
      let f;
      if (u.pathname.startsWith('/__tools/')) f = path.join(TOOLS, u.pathname.slice(9));
      else if (u.pathname.startsWith('/__fonts/')) f = path.join(FONT_DIR, u.pathname.slice(9));
      else f = path.join(ROOT, decodeURIComponent(u.pathname));
      if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: '' });
      route.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
    });
    await page.goto('http://dc.local/__shell', { waitUntil: 'load' });
    const r = await page.evaluate(() => window.__done);
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.addScriptTag({ content: EXTRACT }); await page.evaluate(n => window.__board = n, j.name);
    const data = await page.evaluate(() => {
      window.__extract();
      const R = {};
      const add = (k, el, opts) => { if (!el) return; const v = window.__walk([el], opts)[0]; if (v.items.length) R[k] = v; };
      const hdr = document.querySelector('dc-import[name="Header"],dc-import[name="HeaderM"]');
      if (hdr) {
        add('announcement-bar', [...hdr.querySelectorAll('.k-announcement-bar-section')].find(e => e.offsetParent || e.getClientRects().length), {});
        add('header', [...hdr.querySelectorAll('.k-section-header')].find(e => e.getClientRects().length), { stop: '.k-hanso-header-megamenu-container,.k-menu-drawer' });
        const mm = [...hdr.querySelectorAll('.k-hanso-header-megamenu-container')].find(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).opacity !== '0');
        add('mega-menu', mm, {});
        const md = hdr.querySelector('.k-menu-drawer-container[open] .k-menu-drawer'); add('mobile-menu', md, {});
        add('cart-drawer', hdr.querySelector('.ct'), {});
        const chat = [...hdr.querySelectorAll('a,button')].find(a => /Chat with us/.test(a.textContent) && getComputedStyle(a).position === 'fixed' || /Chat with us/.test(a.textContent) && getComputedStyle(a.parentElement).position === 'fixed');
        add('chat-pill', chat, {});
      }
      const ftr = document.querySelector('dc-import[name="Footer"],dc-import[name="FooterM"]');
      if (ftr) add('footer', ftr.querySelector('.k-footer-centered') || ftr, {});
      // data-sec regions
      const seen = {};
      document.querySelectorAll('[data-sec]').forEach(el => {
        let n = el.getAttribute('data-sec'); if (seen[n]) n += '#' + (++seen[n]); else seen[n] = 1;
        const secs = [...el.querySelectorAll('section')];
        if (el.getAttribute('data-sec') === 'main' && secs.length > 1 && /ByMaterial/.test(location.href + document.title + (window.__board||''))) secs.forEach((s, i) => { const h = s.querySelector('h1,h2'); add(n + '/' + (i + 1) + ' ' + (h ? h.textContent.trim().slice(0, 40) : ''), s, { stop: 'section' }); });
        else add(n, el, {});
      });
      if (/StyleButtons/.test(window.__board||'')) { const pg=document.querySelector('.pg'); [...pg.querySelectorAll('a,button')].forEach((b,i)=>{}); add('buttons', pg, {}); }
      return R;
    });
    fs.writeFileSync(path.join(__dirname, 'out', j.label + '.json'), JSON.stringify({ board: j.name, seed: j.seed, width: w, render: r, regions: data }));
    console.log(j.label, w, r, Object.keys(data).length, Object.entries(data).map(([k, v]) => k + ':' + v.items.length).join(' '));
    await ctx.close();
  }
  await Promise.all(Array.from({ length: Math.min(4, jobs.length) }, worker));
  await browser.close();
})();
