#!/usr/bin/env node
/* Screenshot wireframe artboards.
 *   node tools/render.js Main            -> shots/Main.png
 *   node tools/render.js Main MMain Cart -> several
 *   node tools/render.js --all           -> every non-crop board in canvas.json
 * Options: --jobs N (parallel pages, default 4), --out DIR (default ../shots), --seed "k=v;k=v" (state seed for a single board),
 *          --wait MS (settle time after render, default 1200)
 * Everything is served offline through Playwright request routing:
 *   http://dc.local/<file>        -> files from the wireframe folder
 *   /_blob/<id>                   -> flat grey placeholder (#d9d9d9)
 *   fonts.googleapis.com/css2     -> local @fontsource/outfit files
 *   any other network request     -> aborted
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const OUT = path.resolve(opt('--out', path.join(ROOT, 'shots')));
const SEED = opt('--seed', null);
const WAIT = +opt('--wait', 1200);
const JOBS = +opt('--jobs', 4);
const ALL = args.includes('--all');
const canvas = JSON.parse(fs.readFileSync(path.join(ROOT, 'canvas.json'), 'utf8')).boards;
// expected full height = base board + its scroll crops (Name_2, Name_3 ...)
const expectH = {};
for (const k in canvas) { const m = k.match(/^(.*?)(_\d+)?\.dc\.html$/); expectH[m[1]] = (expectH[m[1]] || 0) + canvas[k].h; }

let names = args.filter(a => !a.startsWith('--')).map(a => a.replace(/\.dc\.html$/, ''));
if (ALL) names = Object.keys(canvas).filter(k => !/_\d+\.dc\.html$/.test(k)).map(k => k.replace(/\.dc\.html$/, ''));
if (!names.length) { console.error('usage: node tools/render.js <Board> [...] | --all'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

// flat grey PNG of any size (#d9d9d9), cached
const zlib = require('zlib');
const [DEF_W, DEF_H] = (process.env.PLACEHOLDER || '8x8').split('x').map(Number);
const pngCache = new Map();
function greyPng(w, h) {
  w = Math.max(1, Math.min(4000, Math.round(w))); h = Math.max(1, Math.min(4000, Math.round(h)));
  const k = w + 'x' + h; if (pngCache.has(k)) return pngCache.get(k);
  const crcT = []; for (let n = 0; n < 256; n++) { let c = n; for (let i = 0; i < 8; i++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
  const crc = b => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 0; // 8-bit greyscale
  const row = Buffer.alloc(w + 1, 0xd9); row[0] = 0;
  const raw = Buffer.alloc((w + 1) * h); for (let y = 0; y < h; y++) row.copy(raw, y * (w + 1));
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
  pngCache.set(k, png); return png;
}
const FONT_DIR = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
const FONT_CSS = [100, 200, 300, 400, 500, 600, 700, 800, 900].map(w =>
  `@font-face{font-family:'Outfit';font-style:normal;font-display:block;font-weight:${w};src:url(http://dc.local/__fonts/outfit-latin-${w}-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n` +
  `@font-face{font-family:'Outfit';font-style:normal;font-display:block;font-weight:${w};src:url(http://dc.local/__fonts/outfit-latin-ext-${w}-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}`
).join('\n');
const PLACEHOLDER_CSS = `img[src*="/_blob/"],video[poster*="/_blob/"]{background:#d9d9d9}`;

const shell = (name, seed) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${name}</title>
<style>${PLACEHOLDER_CSS}</style>
<script src="/__tools/dc-runtime.js"></script>
<script>
/* give /_blob/ images a placeholder with the size hinted by their inline max-width/max-height */
(function(){const fix=i=>{const s=i.getAttribute('src')||'';if(s.indexOf('/_blob/')<0||s.indexOf('?')>=0)return;
const w=parseFloat(i.style.maxWidth)||0,h=parseFloat(i.style.maxHeight)||0;if(!w&&!h)return;
i.setAttribute('src',s+'?w='+(w||h)+'&h='+(h||w))};
new MutationObserver(L=>L.forEach(m=>{if(m.type==='attributes')fix(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.tagName==='IMG')fix(n);n.querySelectorAll&&n.querySelectorAll('img').forEach(fix)})}))
.observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['src']})})();
</script></head><body>
<script>window.__done=DC.renderBoard(${JSON.stringify(name)},${JSON.stringify(seed)}).then(()=>document.fonts.ready).then(()=>'ok',e=>'ERR '+(e&&e.stack||e));</script>
</body></html>`;

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };

async function main() {
  const browser = await chromium.launch();
  const bad = [];
  const queue = names.slice();
  const worker = async () => { while (queue.length) await one(queue.shift()); };
  async function one(name) {
    const b = canvas[name + '.dc.html'] || {};
    const w = b.w || 1440;
    // the viewport is the whole board (base + scroll crops), as on the canvas: fixed
    // elements such as the chat pill end up at the bottom, as in the last crop
    const H = expectH[name] || b.h || 900;
    const ctx = await browser.newContext({ viewport: { width: w, height: H }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    await page.route('**/*', async route => {
      const u = new URL(route.request().url());
      if (u.pathname.startsWith('/_blob/')) return route.fulfill({ status: 200, contentType: 'image/png', body: greyPng(+u.searchParams.get('w') || DEF_W, +u.searchParams.get('h') || DEF_H) });
      if (u.hostname === 'fonts.googleapis.com') return route.fulfill({ status: 200, contentType: 'text/css', body: FONT_CSS });
      if (u.hostname !== 'dc.local') return route.abort();
      if (u.pathname === '/__shell') return route.fulfill({ status: 200, contentType: 'text/html', body: shell(name, SEED) });
      let f;
      if (u.pathname.startsWith('/__tools/')) f = path.join(__dirname, u.pathname.slice(9));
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
      // scroll back to the top: some boards click/scrollIntoView while wiring
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(100);
      const file = path.join(OUT, name + '.png');
      await page.screenshot({ path: file, fullPage: false });
      // content height of the rendered board, to compare with the canvas frame
      const h = await page.evaluate(() => { const d = document.documentElement, x = document.querySelector('x-dc'); return Math.round(d.scrollHeight > innerHeight ? d.scrollHeight : x.getBoundingClientRect().height); });
      console.log(`${name}\t${w}x${h}${expectH[name] ? '\texpected ' + expectH[name] + (h - expectH[name] > 4 ? ' CONTENT-TALLER(clipped)' : expectH[name] - h > 4 ? ' content-shorter' : '') : ''}${errors.length ? '\t' + errors.length + ' error(s): ' + errors[0] : ''}`);
      if (errors.length) bad.push(name);
    } catch (e) {
      console.log(`${name}\tFAILED ${e.message.split('\n')[0]}`);
      bad.push(name);
    }
    await ctx.close();
  }
  await Promise.all(Array.from({ length: Math.min(JOBS, names.length) }, worker));
  await browser.close();
  if (bad.length) console.log('\nboards with errors: ' + bad.join(' '));
}
main();
