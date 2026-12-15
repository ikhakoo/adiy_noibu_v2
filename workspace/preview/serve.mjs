#!/usr/bin/env node
/* Local storefront for visual QA of a theme directory (no Shopify store).
 *   node preview/serve.mjs --theme <dir> [--port 9292] [--host 127.0.0.1] [--fixture cart=one] [--quiet]
 * Routes: /  /products/<h>  /collections  /collections/<h>  /pages/<h>  /blogs/<b>  /blogs/<b>/<a>  /cart  /search?q=
 *         /404 (and any unknown path -> 404 template, status 404)  /account/login ...  /password
 * Query:  ?view=<suffix> (alternate template)  ?variant=<id>  ?cart=empty|one|two  ?page=N  ?section_id=<id>
 * Static: /assets/<file> (theme assets, *.liquid assets rendered)  /__ph/<W>x<H>.svg (grey placeholder)
 *         /__fonts/<family>/<file> (@fontsource)  /compiled_assets/{styles.css,scripts.js}  /cart.js  /cart/*.js
 * Theme files are re-read on every request (edit and reload).
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { PreviewEngine } from './lib/engine.mjs';
import { resolveRoute } from './lib/routes.mjs';
import { placeholderSvg } from './lib/drops.mjs';
import { buildGlobals } from './lib/data.mjs';
import { toJson } from './lib/filters.mjs';

const argv = process.argv.slice(2); const a = { fixture: [] };
for (let i = 0; i < argv.length; i++) { const k = argv[i]; if (!k.startsWith('--')) continue; const key = k.slice(2); const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true; if (Array.isArray(a[key])) a[key].push(v); else a[key] = v; }
if (!a.theme) { console.error('usage: node serve.mjs --theme <dir> [--port 9292] [--fixture cart=one]'); process.exit(64); }
const fixtures = Object.fromEntries(a.fixture.map(s => s.split('=')));
const port = +(a.port || 9292), host = a.host || '127.0.0.1';
const engine = new PreviewEngine({ themeDir: a.theme, quiet: !!a.quiet });
const TYPES = { '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon', '.html': 'text/html; charset=utf-8', '.mp4': 'video/mp4' };
const FONT_DIRS = ['/home/user/wireframe/tools/node_modules/@fontsource', path.resolve(path.dirname(new URL(import.meta.url).pathname), 'node_modules/@fontsource')];

const send = (res, code, body, type = 'text/plain; charset=utf-8', extra = {}) => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store', ...extra }); res.end(body); };
const sendFile = (res, f) => fs.existsSync(f) && fs.statSync(f).isFile() ? send(res, 200, fs.readFileSync(f), TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream') : send(res, 404, 'not found');
const cartJson = (variant) => { const G = buildGlobals(engine.fx, { cart: variant }); const c = G.cart; return JSON.stringify({ token: 'preview', note: c.note, attributes: {}, total_price: c.total_price, original_total_price: c.original_total_price, total_discount: 0, item_count: c.item_count, items_subtotal_price: c.items_subtotal_price, requires_shipping: c.requires_shipping, currency: 'USD', cart_level_discount_applications: [], items: c.items.map(i => ({ id: i.id, key: i.key, quantity: i.quantity, variant_id: i.variant_id, title: i.title, price: i.price, original_price: i.price, final_price: i.final_price, line_price: i.line_price, final_line_price: i.final_line_price, url: i.url, product_id: i.product_id, handle: i.product.handle, sku: i.sku, product_title: i.product_title, variant_title: i.variant_title, image: String(i.image || '') })) }); };

const server = http.createServer(async (req, res) => {
  const t0 = Date.now();
  const u = new URL(req.url, `http://${req.headers.host || 'x'}`);
  const p = decodeURIComponent(u.pathname);
  try {
    let m;
    if ((m = p.match(/^\/(?:cdn\/shop\/t\/\d+\/)?assets\/(.+)$/))) {
      const f = engine.theme.p('assets', m[1]);
      if (!f.startsWith(engine.theme.p('assets'))) return send(res, 403, 'no');
      if (!fs.existsSync(f) && fs.existsSync(f + '.liquid')) { // e.g. theme.css.liquid
        const { liquid, globals } = await renderCtx();
        const out = await liquid.parseAndRender(fs.readFileSync(f + '.liquid', 'utf8'), {}, { globals });
        return send(res, 200, out, TYPES[path.extname(f)] || 'text/plain');
      }
      return sendFile(res, f);
    }
    if ((m = p.match(/^\/__ph\/(\d+)x(\d+)\.svg$/))) return send(res, 200, placeholderSvg(+m[1], +m[2], u.searchParams.get('t') || '', u.searchParams.get('label') === '1' || undefined), TYPES['.svg'], { 'cache-control': 'max-age=3600' });
    if ((m = p.match(/^\/__fonts\/([\w-]+)\/([\w.-]+)$/))) { for (const d of FONT_DIRS) { const f = path.join(d, m[1], 'files', m[2]); if (fs.existsSync(f)) return sendFile(res, f); } return send(res, 404, 'no font'); }
    if (p === '/compiled_assets/styles.css') return send(res, 200, engine.theme.compiledAssets().css, TYPES['.css']);
    if (p === '/compiled_assets/scripts.js') return send(res, 200, engine.theme.compiledAssets().js, TYPES['.js']);
    if (p === '/cart.js' || p === '/cart.json') return send(res, 200, cartJson(u.searchParams.get('cart') || fixtures.cart), TYPES['.json']);
    if (/^\/cart\/(add|change|update|clear)(\.js)?$/.test(p)) { engine.warn(`cart API ${p} is a stub (cart fixtures do not change)`); return send(res, 200, cartJson(fixtures.cart), TYPES['.json']); }
    if (p === '/search/suggest' || p === '/search/suggest.json' || p.startsWith('/recommendations/')) return send(res, 200, '', 'text/html');
    if (p === '/favicon.ico' || p.startsWith('/__shopify/') || p.startsWith('/files/') || p.startsWith('/.well-known/')) return send(res, 404, '');
    if (p === '/__preview/warnings') return send(res, 200, JSON.stringify([...engine.warned], null, 2), TYPES['.json']);

    engine.reload(); // pick up theme edits
    const opts = resolveRoute(engine, req.url, { cart: fixtures.cart });
    const { html, status } = await engine.render(opts);
    send(res, opts.status || status || 200, html, TYPES['.html']);
    if (!a.quiet) console.log(`${opts.status || status || 200} ${req.url} -> ${opts.type}${opts.suffix ? '.' + opts.suffix : ''} (${Date.now() - t0} ms)`);
  } catch (e) {
    console.error(`500 ${req.url}: ${e.stack}`);
    send(res, 500, `preview error: ${e.message}`);
  }
});
async function renderCtx() {
  const G = buildGlobals(engine.fx, {});
  const state = { req: { path: '/', query: {} }, G };
  const liquid = engine.createLiquid(state);
  const ctx = { liquid, G, globals: { shop: G.shop } };
  ctx.globals.settings = await engine.globalSettings(ctx);
  return { liquid, globals: ctx.globals };
}
server.listen(port, host, () => console.log(`[preview] serving ${engine.theme.dir} on http://${host}:${port}/  (fixtures: ${JSON.stringify(fixtures)})`));
