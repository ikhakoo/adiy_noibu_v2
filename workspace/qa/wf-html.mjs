#!/usr/bin/env node
/* Render a wireframe board (<Board>.dc.html) with the existing runtime in ../tools (read-only reuse)
 * and save the rendered DOM as a static HTML file, so seo-check / jsonld-check / lighthouse can run
 * on the wireframe exactly like on a build page (e.g. compare heading outlines).
 *   node wf-html.mjs <Board> [out.html] [--width W]      (default out: reports/wf/<Board>.html)
 * Offline: /_blob/ images -> grey placeholder PNG, Google Fonts -> blocked, everything else aborted.
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadPlaywright, parseArgs } from './lib/common.mjs';

const QA = path.dirname(new URL(import.meta.url).pathname);
const ROOT = path.resolve(QA, '..');
const a = parseArgs(process.argv.slice(2));
const board = (a._[0] || '').replace(/\.dc\.html$/, '');
if (!board) { console.error('usage: node wf-html.mjs <Board> [out.html] [--width W]'); process.exit(1); }
const out = path.resolve(a._[1] || path.join(QA, 'reports', 'wf', board + '.html'));
const canvas = JSON.parse(fs.readFileSync(path.join(ROOT, 'canvas.json'), 'utf8')).boards;
const width = +(a.width || canvas[board + '.dc.html']?.w || 1440);
const GREY = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR4nGO4CQAA2gDZKDRgcQAAAABJRU5ErkJggg==', 'base64');

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width, height: 900 } })).newPage();
await page.route('**/*', r => {
  const u = new URL(r.request().url());
  if (u.pathname.startsWith('/_blob/')) return r.fulfill({ status: 200, contentType: 'image/png', body: GREY });
  if (u.hostname !== 'dc.local') return r.abort();
  if (u.pathname === '/__shell') return r.fulfill({ status: 200, contentType: 'text/html', body:
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${board}</title><script src="/__tools/dc-runtime.js"></script></head>` +
    `<body><script>window.__done=DC.renderBoard(${JSON.stringify(board)},null).then(()=>'ok',e=>'ERR '+e)</script></body></html>` });
  const f = u.pathname.startsWith('/__tools/') ? path.join(ROOT, 'tools', u.pathname.slice(9)) : path.join(ROOT, decodeURIComponent(u.pathname));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
  const ext = path.extname(f);
  r.fulfill({ status: 200, contentType: { '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' }[ext] || 'text/html', body: fs.readFileSync(f) });
});
await page.goto('http://dc.local/__shell');
const res = await page.evaluate(() => window.__done);
if (res !== 'ok') { console.error(`render failed: ${res}`); await browser.close(); process.exit(1); }
await page.waitForTimeout(500);
// drop runtime scripts so the dump is static; keep inline JSON-LD
const html = await page.evaluate(() => {
  document.querySelectorAll('script:not([type="application/ld+json" i])').forEach(s => s.remove());
  return '<!doctype html>\n' + document.documentElement.outerHTML;
});
await browser.close();
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`wf-html: ${board} (${width}px) -> ${out} (${html.length} bytes)`);
