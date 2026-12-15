// Shared helpers for the QA scripts: Playwright loading, local static serving, target resolution.
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);

// Playwright is installed globally (/opt/node-tools); ESM `import` ignores NODE_PATH, so resolve via require.
export function loadPlaywright() {
  const tries = ['playwright', '/opt/node22/lib/node_modules/playwright', '/opt/node-tools/node_modules/playwright'];
  for (const t of tries) { try { return require(t); } catch {} }
  throw new Error('playwright not found (expected a global install). Do NOT run `playwright install`.');
}

// Real Chromium binary for Lighthouse. The wrapper script in chromium-*/chrome-linux64/chrome
// is the supported entry point (it starts .../real/chrome-linux64/chrome with sandbox-safe switches).
export function findChrome() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const base = '/opt/pw-browsers';
  const cands = [];
  for (const d of fs.existsSync(base) ? fs.readdirSync(base) : []) {
    if (!/^chromium(-\d+)?$/.test(d)) continue;
    cands.push(path.join(base, d, 'chrome-linux64', 'chrome'), path.join(base, d, 'real', 'chrome-linux64', 'chrome'));
  }
  const hit = cands.find(f => { try { return fs.statSync(f).isFile(); } catch { return false; } });
  if (!hit) throw new Error('No Chromium binary under /opt/pw-browsers; set CHROME_PATH');
  return hit;
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript',
  '.mjs': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon' };

// Serve a directory over http://127.0.0.1:<random port>. Returns { origin, close }.
export function serveDir(root) {
  root = path.resolve(root);
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = path.join(root, p);
    if (!f.startsWith(root)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise(ok => server.listen(0, '127.0.0.1', () => {
    const { port } = server.address();
    ok({ origin: `http://127.0.0.1:${port}`, close: () => new Promise(r => server.close(r)) });
  }));
}

// Accept an http(s) URL, a file:// URL or a local path. Local files are served over HTTP
// (Lighthouse and lazy-loading behave better than with file://). Returns { url, isLocal, close }.
export async function resolveTarget(target) {
  if (/^https?:\/\//i.test(target)) return { url: target, isLocal: false, close: async () => {} };
  const file = target.startsWith('file://') ? new URL(target).pathname : path.resolve(target);
  if (!fs.existsSync(file)) throw new Error(`No such file: ${file}`);
  const srv = await serveDir(path.dirname(file));
  return { url: `${srv.origin}/${encodeURIComponent(path.basename(file))}`, isLocal: true, file, close: srv.close };
}

// Open a target in headless Chromium and return { browser, page, url, close }.
// For local files, requests to other hosts are aborted (offline, deterministic) unless allowExternal.
export async function openPage(target, { width = 1440, height = 900, js = true, allowExternal = false, waitMs = 500, timeout = 45000 } = {}) {
  const { chromium } = loadPlaywright();
  const t = await resolveTarget(target);
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width, height }, javaScriptEnabled: js, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  if (t.isLocal && !allowExternal) {
    const origin = new URL(t.url).origin;
    await page.route('**/*', r => (r.request().url().startsWith(origin) || r.request().url().startsWith('data:')) ? r.continue() : r.abort());
  }
  const resp = await page.goto(t.url, { waitUntil: 'load', timeout });
  try { await page.waitForLoadState('networkidle', { timeout: 5000 }); } catch {}
  if (waitMs) await page.waitForTimeout(waitMs);
  return { browser, page, url: t.url, status: resp ? resp.status() : null, close: async () => { await browser.close(); await t.close(); } };
}

export function parseArgs(argv, defaults = {}) {
  const out = { _: [], ...defaults };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const [k, v] = a.slice(2).split('=');
      if (v !== undefined) out[k] = v;
      else if (i + 1 < argv.length && !argv[i + 1].startsWith('--') && typeof defaults[k] !== 'boolean') out[k] = argv[++i];
      else out[k] = true;
    } else out._.push(a);
  }
  return out;
}

export function writeJson(file, obj) {
  fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(obj, null, 2));
}
