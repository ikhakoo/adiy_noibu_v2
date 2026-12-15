#!/usr/bin/env node
/* Render one template of a theme to a static HTML file (no Shopify store needed).
 *   node preview/render.mjs --theme <dir> --template index [--handle h] [--url /products/x?view=y]
 *        [--fixture cart=one] [--query k=v] [--base http://127.0.0.1:9292] [--out file.html] [--quiet]
 * --template: index | product | product.reserve | collection | page.contact | cart | search | 404 | blog | article ...
 * --url: route a storefront URL instead (same router as serve.mjs).
 * Asset/placeholder/font URLs are root-relative (/assets/..., /__ph/..., /__fonts/...): open the file through
 * serve.mjs or pass --base to make them absolute against a running serve.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PreviewEngine } from './lib/engine.mjs';
import { resolveRoute, optionsFromTemplate } from './lib/routes.mjs';

const argv = process.argv.slice(2); const a = { fixture: [], query: [] };
for (let i = 0; i < argv.length; i++) {
  const k = argv[i]; if (!k.startsWith('--')) continue;
  const key = k.slice(2); const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
  if (Array.isArray(a[key])) a[key].push(v); else a[key] = v;
}
if (!a.theme || (!a.template && !a.url)) { console.error('usage: node render.mjs --theme <dir> --template <name> [--handle h] [--fixture cart=one] [--out file.html]'); process.exit(64); }
const fixtures = Object.fromEntries(a.fixture.map(s => s.split('=')));
const query = Object.fromEntries(a.query.map(s => s.split('=')));
const engine = new PreviewEngine({ themeDir: a.theme, quiet: !!a.quiet });
const opts = a.url ? resolveRoute(engine, a.url, { cart: fixtures.cart }) : optionsFromTemplate(engine, a.template, { handle: a.handle, cart: fixtures.cart, query });
if (fixtures.cart) opts.cart = fixtures.cart;
const t0 = Date.now();
let { html, status, template } = await engine.render(opts);
if (a.base) html = html.replace(/(["'(\s])\/(assets|__ph|__fonts|__shopify|compiled_assets|files)\//g, `$1${String(a.base).replace(/\/$/, '')}/$2/`);
if (a.out && a.out !== true) { fs.mkdirSync(path.dirname(path.resolve(a.out)), { recursive: true }); fs.writeFileSync(a.out, html); }
else process.stdout.write(html);
console.error(`[preview] ${opts.type}${opts.suffix ? '.' + opts.suffix : ''} -> ${template ? path.relative(engine.theme.dir, template) : '(none)'} status ${status}, ${html.length} bytes, ${Date.now() - t0} ms${a.out ? ' -> ' + a.out : ''}; ${engine.warned.size} warning(s)`);
