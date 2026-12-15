#!/usr/bin/env node
/* Full-page screenshots of preview routes at 1440 and 390 (uses the preinstalled Playwright; never `playwright install`).
 *   node preview/shoot.mjs [--base http://127.0.0.1:9292] [--out preview/shots] [--widths 1440,390] [--prefix dawn-] name=/path ...
 * Default routes: index=/ product=/products/<first> collection=/collections/all cart=/cart?cart=two page=/pages/contact 404=/404
 * Files: <out>/<prefix><name>-<width>.png
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = (() => { for (const t of ['playwright', '/opt/node22/lib/node_modules/playwright', '/opt/node-tools/node_modules/playwright']) { try { return require(t); } catch {} } throw new Error('playwright not found'); })();

const argv = process.argv.slice(2); const a = {}; const routes = [];
for (let i = 0; i < argv.length; i++) { if (argv[i].startsWith('--')) a[argv[i].slice(2)] = argv[++i]; else { const [n, ...p] = argv[i].split('='); routes.push([n, p.join('=')]); } }
const base = (a.base || 'http://127.0.0.1:9292').replace(/\/$/, '');
const out = a.out || path.join(path.dirname(new URL(import.meta.url).pathname), 'shots');
const widths = (a.widths || '1440,390').split(',').map(Number);
if (!routes.length) routes.push(['index', '/'], ['product', '/products/a-diy-composite-deck-kit'], ['collection', '/collections/all'], ['cart', '/cart?cart=two'], ['page', '/pages/contact'], ['404', '/404']);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  // offline: only the preview origin
  await page.route('**/*', r => (r.request().url().startsWith(base) || r.request().url().startsWith('data:')) ? r.continue() : r.abort());
  for (const [name, p] of routes) {
    const resp = await page.goto(base + p, { waitUntil: 'load' });
    try { await page.waitForLoadState('networkidle', { timeout: 4000 }); } catch {}
    await page.waitForTimeout(300);
    const f = path.join(out, `${a.prefix ?? ''}${name}-${w}.png`);
    await page.screenshot({ path: f, fullPage: true, animations: 'disabled' });
    console.log(`${resp?.status()} ${p} @${w} -> ${f}`);
  }
  await ctx.close();
}
await browser.close();
