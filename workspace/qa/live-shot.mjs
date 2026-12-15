#!/usr/bin/env node
/* Real storefront screenshots of the UNPUBLISHED Shopify preview theme, next to the wireframe boards.
 *
 *   node live-shot.mjs [--label <sha-or-name>] [--only home,state,...] [--widths 1440,390]
 *                      [--pages live-pages.json] [--out-dir shopify-shots] [--concurrency 2]
 *                      [--base https://a-diy.com] [--theme-id 324555735062] [--threshold 0.1]
 *                      [--no-diff] [--sbs-scale 1440=0.5,390=1] [--timeout 60000]
 *                      [--delay 4000] [--stop-on-429] [--merge]
 *
 * Pacing / resume: --delay waits N ms between page loads (per worker). --stop-on-429 stops the whole run at the
 * first HTTP 429 (remaining pages are not attempted and are listed in <out>/remaining.json). --merge keeps the
 * earlier results.json entries in <out> and replaces only those captured again (same name + width).
 *
 * How the preview is reached: the first request in a fresh browser context goes to
 *   <base>/?preview_theme_id=<id>
 * which sets Shopify's preview cookie and redirects; every later request in that context renders the
 * preview theme. Every captured page is checked with `Shopify.theme.id === <id> && Shopify.theme.role ===
 * 'unpublished'`; a page that fails the check is NOT screenshotted (so the live theme is never mistaken for
 * the preview). Read-only: only GET navigations, nothing is written to Shopify.
 *
 * Per page and width: full-page screenshot (deviceScaleFactor 1, prefers-reduced-motion, animations off,
 * fonts + network idle awaited, page scrolled through so lazy images load, third-party popups hidden via
 * CSS injected only into this browser context), a side-by-side PNG (wireframe board | live preview), and a
 * pixel diff from ./pixel-diff.mjs (pad % and crop %).
 * Output: <out-dir>/<label>/  <name>-<w>.live.png, <name>-<w>.sbs.png, <name>-<w>.diff.png, results.json,
 *         summary.md, index.html (contact sheet).
 * Exit 1 if any page failed the theme check, had an unexpected HTTP status, or errored.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { loadPlaywright, parseArgs } from './lib/common.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SHOTS = path.resolve(HERE, '../shots');
const a = parseArgs(process.argv.slice(2), { 'no-diff': false, help: false, 'stop-on-429': false, merge: false });
if (a.help) { console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0]); process.exit(0); }

const BASE = (a.base || 'https://a-diy.com').replace(/\/$/, '');
const THEME_ID = +(a['theme-id'] || 324555735062);
const WIDTHS = String(a.widths || '1440,390').split(',').map(Number).filter(Boolean);
const CONC = Math.max(1, +(a.concurrency || 2));
const TIMEOUT = +(a.timeout || 60000);
const DELAY = +(a.delay || 0);
const STOP429 = !!a['stop-on-429'];
let stopped = null; const remaining = [];
const THRESHOLD = a.threshold !== undefined ? +a.threshold : 0.1;
const SBS_SCALE = Object.fromEntries(String(a['sbs-scale'] || '1440=0.5,390=1').split(',').map(s => s.split('=')).map(([w, f]) => [+w, +f]));
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 13);
const LABEL = String(a.label || `preview-${stamp}`).replace(/[^\w.-]/g, '_');
const OUT = path.resolve(HERE, a['out-dir'] || 'shopify-shots', LABEL);
const pageList = JSON.parse(fs.readFileSync(path.resolve(HERE, a.pages || 'live-pages.json'), 'utf8')).pages;
const only = a.only ? String(a.only).split(',').map(s => s.trim()).filter(Boolean) : null;
const pages = only ? pageList.filter(p => only.includes(p.name)) : pageList;
if (only) { const miss = only.filter(n => !pageList.some(p => p.name === n)); if (miss.length) { console.error('unknown page(s):', miss.join(', ')); process.exit(1); } }
fs.mkdirSync(OUT, { recursive: true });

// Hide third-party overlays (screenshot context only). Shopify's own preview bar is hidden too.
const HIDE_CSS = `
[class*="klaviyo-form"], .needsclick[class*="kl-private"], div[aria-label="POPUP Form"], div[aria-label*="Klaviyo" i],
[id^="attentive"], iframe[id^="attentive"], #shopify-chat, shopify-chat, #ShopifyChat, inbox-online-store-chat, #chat-button,
iframe[title*="chat" i], #tidio-chat, #tidio-chat-iframe, #gorgias-chat-container, #launcher, .intercom-lightweight-app, #intercom-container,
#hubspot-messages-iframe-container, .zopim, #ze-snippet, iframe#launcher, #richpanel-messenger, .tawk-min-container,
#shopify-pc__banner, .shopify-pc__banner__dialog, #shopify-pc__prefs, #onetrust-banner-sdk, #onetrust-consent-sdk, #CybotCookiebotDialog,
.cc-window, #cookie-banner, [id*="cookie-consent" i], [class*="cookie-banner" i], #preview-bar-iframe, #PBarNextFrameWrapper,
iframe[src*="preview_bar"], #web-pixels-manager-sandbox-container, .noibu-feedback, #noibu-feedback, [id^="judgeme_"] .jdgm-popup,
#smile-ui-container, #smile-ui-lite-container, .grecaptcha-badge { display: none !important; visibility: hidden !important; }
html.klaviyo-prevent-body-scrolling, body.klaviyo-prevent-body-scrolling, body.overflow-hidden { overflow: visible !important; }
*, *::before, *::after { animation-duration: 0s !important; animation-delay: 0s !important; transition: none !important; caret-color: transparent !important; scroll-behavior: auto !important; }
`;
const INIT = `(() => { const add = () => { if (document.getElementById('__live_shot_css')) return; const s = document.createElement('style');
  s.id = '__live_shot_css'; s.textContent = ${JSON.stringify(HIDE_CSS)}; (document.head || document.documentElement).appendChild(s); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add(); })();`;

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const results = [];

async function newPreviewContext(width) {
  const mobile = width < 768;
  const ctx = await browser.newContext({ viewport: { width, height: mobile ? 844 : 900 }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile,
    reducedMotion: 'reduce', ...(mobile ? { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' } : {}) });
  await ctx.addInitScript(INIT);
  const p = await ctx.newPage();
  const r = await p.goto(`${BASE}/?preview_theme_id=${THEME_ID}`, { waitUntil: 'domcontentloaded', timeout: TIMEOUT });
  const theme = await p.evaluate(() => window.Shopify && window.Shopify.theme ? { id: Shopify.theme.id, role: Shopify.theme.role, name: Shopify.theme.name } : null);
  await p.close();
  if (!theme || theme.id !== THEME_ID || theme.role !== 'unpublished') throw new Error(`preview cookie did not take (status ${r && r.status()}, theme ${JSON.stringify(theme)})`);
  console.log(`[${width}] preview context ready: theme ${theme.id} "${theme.name}" (${theme.role})`);
  return ctx;
}

async function capture(ctx, pg, width) {
  const url = BASE + pg.path;
  const res = { name: pg.name, path: pg.path, width, url, board: (pg.boards || {})[width] || null, template: pg.template || null };
  const page = await ctx.newPage();
  const consoleErrors = [], badResponses = [];
  page.on('console', m => { if (m.type() === 'error') { const loc = (m.location() || {}).url || ''; consoleErrors.push((m.text() + (loc ? `  @ ${loc}` : '')).slice(0, 300)); } });
  page.on('pageerror', e => consoleErrors.push('pageerror: ' + String(e.message || e).slice(0, 300) + (e.stack ? '  @ ' + ((String(e.stack).match(/https?:\/\/[^\s)]+/) || [''])[0]) : '')));
  page.on('response', r => { const u = r.url(); if (r.status() >= 400 && u.startsWith(BASE) && u !== url) badResponses.push(`${r.status()} ${u.replace(BASE, '')}`.slice(0, 200)); });
  try {
    const resp = await page.goto(url, { waitUntil: 'load', timeout: TIMEOUT });
    res.status = resp ? resp.status() : null;
    res.finalUrl = page.url();
    res.expectStatus = pg.expectStatus || 200;
    res.statusOk = res.status === res.expectStatus;
    res.theme = await page.evaluate(() => window.Shopify && window.Shopify.theme ? { id: Shopify.theme.id, role: Shopify.theme.role, name: Shopify.theme.name } : null);
    res.themeOk = !!res.theme && res.theme.id === THEME_ID && res.theme.role === 'unpublished';
    if (!res.themeOk) { res.error = `theme check failed: ${JSON.stringify(res.theme)} — page aborted, no screenshot`; return res; }

    try { await page.waitForLoadState('networkidle', { timeout: 10000 }); } catch {}
    await page.evaluate(() => document.fonts && document.fonts.ready);
    // scroll through to trigger lazy images / reveal-on-scroll, then back to top
    await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; }));
    await page.evaluate(async () => {
      const step = Math.max(200, Math.floor(innerHeight * 0.8)); let y = 0, guard = 0;
      while (y < document.documentElement.scrollHeight && guard++ < 400) { y += step; scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
      scrollTo(0, document.documentElement.scrollHeight);
    });
    try { await page.waitForLoadState('networkidle', { timeout: 8000 }); } catch {}
    await page.evaluate(() => Promise.race([
      Promise.all([...document.images].filter(i => !i.complete).map(i => new Promise(r => { i.onload = i.onerror = r; }))),
      new Promise(r => setTimeout(r, 8000))]));
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(600);

    Object.assign(res, await page.evaluate(() => {
      const html = document.documentElement.outerHTML;
      const liquid = [...new Set((html.match(/Liquid (?:syntax )?error[^<"]{0,180}/gi) || []).map(s => s.trim()))];
      const missing = [...new Set((html.match(/translation missing:[^<"]{0,120}/gi) || []).map(s => s.trim()))];
      const h1s = [...document.querySelectorAll('h1')];
      const vis = h1s.filter(h => { const r = h.getBoundingClientRect(), cs = getComputedStyle(h); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; });
      const meta = window.ShopifyAnalytics && ShopifyAnalytics.meta && ShopifyAnalytics.meta.page || {};
      return { title: document.title, h1Count: h1s.length, h1Visible: vis.length, h1Text: h1s.map(h => h.textContent.trim().replace(/\s+/g, ' ').slice(0, 80)),
        liquidErrors: liquid, translationMissing: missing, pageType: meta.pageType || null,
        sections: [...document.querySelectorAll('.shopify-section')].map(s => s.id.replace(/^shopify-section-(template--\d+__|sections--\d+__)?/, '')).slice(0, 60),
        pageHeight: document.documentElement.scrollHeight };
    }));
    const live = path.join(OUT, `${pg.name}-${width}.live.png`);
    await page.screenshot({ path: live, fullPage: true, animations: 'disabled' });
    res.live = path.basename(live);
  } catch (e) {
    res.error = String(e.message || e).split('\n')[0];
  } finally {
    res.consoleErrors = consoleErrors;
    // "noise" = failures caused by this sandbox's network policy or third-party pixels/apps, not by the theme
    res.consoleNoise = consoleErrors.filter(isNoise); res.consoleTheme = consoleErrors.filter(m => !isNoise(m));
    res.badResponses = [...new Set(badResponses)].slice(0, 30);
    await page.close();
  }
  return res;
}

const NOISE = /ERR_TUNNEL_CONNECTION_FAILED|ERR_BLOCKED|ERR_NAME_NOT_RESOLVED|ERR_CONNECTION|Failed to fetch|web-pixels?[@/]|sandbox\/worker|shopifycloud\/shop-js|\[(aimerce|Reach Pixel)\]|klaviyo|googletagmanager|facebook|bing|tiktok|status of 403/i;
function isNoise(m) { return NOISE.test(m); }

// ---- image helpers (pngjs) ----
function scalePng(src, f) {
  if (f === 1) return src;
  const k = Math.round(1 / f); // integer box downsample
  const w = Math.floor(src.width / k), h = Math.floor(src.height / k), out = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let r = 0, g = 0, b = 0, al = 0;
    for (let dy = 0; dy < k; dy++) for (let dx = 0; dx < k; dx++) { const i = ((y * k + dy) * src.width + (x * k + dx)) * 4; r += src.data[i]; g += src.data[i + 1]; b += src.data[i + 2]; al += src.data[i + 3]; }
    const o = (y * w + x) * 4, n = k * k; out.data[o] = r / n; out.data[o + 1] = g / n; out.data[o + 2] = b / n; out.data[o + 3] = al / n;
  }
  return out;
}
function sideBySide(files, outFile, f) {
  const imgs = files.map(fp => scalePng(PNG.sync.read(fs.readFileSync(fp)), f));
  const GAP = 24, BAR = 8;
  const W = imgs.reduce((s, i) => s + i.width, 0) + GAP * (imgs.length - 1), H = Math.max(...imgs.map(i => i.height)) + BAR;
  const out = new PNG({ width: W, height: H });
  out.data.fill(255);
  // gap columns grey
  let x0 = 0;
  imgs.forEach((im, n) => {
    // colour bar on top: wireframe = grey, live = green, diff = red
    const col = [[120, 120, 120], [0, 140, 70], [200, 40, 40]][n] || [0, 0, 0];
    for (let y = 0; y < BAR; y++) for (let x = 0; x < im.width; x++) { const o = (y * W + x0 + x) * 4; out.data[o] = col[0]; out.data[o + 1] = col[1]; out.data[o + 2] = col[2]; out.data[o + 3] = 255; }
    for (let y = 0; y < im.height; y++) im.data.copy(out.data, ((y + BAR) * W + x0) * 4, y * im.width * 4, (y + 1) * im.width * 4);
    if (n < imgs.length - 1) for (let y = 0; y < H; y++) for (let x = im.width; x < im.width + GAP; x++) { const o = (y * W + x0 + x) * 4; out.data[o] = out.data[o + 1] = out.data[o + 2] = 210; out.data[o + 3] = 255; }
    x0 += im.width + GAP;
  });
  fs.writeFileSync(outFile, PNG.sync.write(out));
}
function pixelDiff(wf, live, out, mode) {
  const json = out.replace(/\.png$/, '.json');
  try { execFileSync(process.execPath, [path.join(HERE, 'pixel-diff.mjs'), wf, live, '--out', out, '--json', json, '--threshold', String(THRESHOLD), '--size', mode], { stdio: 'pipe' }); }
  catch (e) { return { error: String(e.stderr || e.message).slice(0, 200) }; }
  const j = JSON.parse(fs.readFileSync(json, 'utf8')); fs.unlinkSync(json); return j;
}
function postprocess(res) {
  if (!res.live) return;
  const live = path.join(OUT, res.live);
  const L = PNG.sync.read(fs.readFileSync(live)); res.liveSize = `${L.width}x${L.height}`;
  const wf = res.board && path.join(SHOTS, res.board + '.png');
  if (!wf || !fs.existsSync(wf)) { res.note = 'no wireframe board for this width'; return; }
  res.wfSize = (() => { const b = fs.readFileSync(wf).subarray(16, 24); return `${b.readUInt32BE(0)}x${b.readUInt32BE(4)}`; })();
  const f = SBS_SCALE[res.width] || 1;
  const sbs = path.join(OUT, `${res.name}-${res.width}.sbs.png`);
  sideBySide([wf, live], sbs, f); res.sbs = path.basename(sbs);
  if (a['no-diff']) return;
  const diff = path.join(OUT, `${res.name}-${res.width}.diff.png`);
  const pad = pixelDiff(wf, live, diff, 'pad');
  const tmp = path.join(OUT, `.${res.name}-${res.width}.crop.png`);
  const crop = pixelDiff(wf, live, tmp, 'crop'); try { fs.unlinkSync(tmp); } catch {}
  res.diff = pad.error ? null : path.basename(diff); res.diffPad = pad.mismatchPct ?? null; res.diffCrop = crop.mismatchPct ?? null;
  if (pad.error) res.diffError = pad.error;
}

// ---- run ----
for (const width of WIDTHS) {
  const todo = pages; // pages without a board at this width are still captured (live only, no diff)
  let ctx;
  if (stopped) { for (const p of todo) remaining.push({ name: p.name, width }); continue; }
  try { ctx = await newPreviewContext(width); }
  catch (e) {
    console.error(`[${width}] ${e.message}`);
    if (STOP429 && /status 429/.test(e.message)) { stopped = `429 on preview context at ${width}`; for (const p of todo) remaining.push({ name: p.name, width }); continue; }
    for (const p of todo) results.push({ name: p.name, path: p.path, width, error: e.message, themeOk: false }); continue; }
  let i = 0;
  const worker = async () => {
    while (i < todo.length) {
      if (stopped) { while (i < todo.length) remaining.push({ name: todo[i++].name, width }); break; }
      const pg = todo[i++];
      if (DELAY) await new Promise(r => setTimeout(r, DELAY));
      const t0 = Date.now();
      const res = await capture(ctx, pg, width);
      if (STOP429 && res.status === 429) { stopped = `429 on ${pg.name} at ${width}`; remaining.push({ name: pg.name, width }); console.log(`[${width}] ${pg.name}: HTTP 429 -> stopping run (--stop-on-429)`); continue; }
      try { postprocess(res); } catch (e) { res.error = (res.error ? res.error + '; ' : '') + 'postprocess: ' + e.message; }
      res.seconds = +((Date.now() - t0) / 1000).toFixed(1);
      results.push(res);
      console.log(`[${width}] ${pg.name}: ${res.status ?? '-'} theme=${res.themeOk ? 'ok' : 'FAIL'} h1=${res.h1Count ?? '-'} console=${(res.consoleTheme || []).length}+${(res.consoleNoise || []).length}noise liquid=${(res.liquidErrors || []).length} diff=${res.diffPad ?? '-'}%/${res.diffCrop ?? '-'}%${res.error ? ' ERROR ' + res.error : ''} (${res.seconds}s)`);
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONC, todo.length) }, worker));
  await ctx.close();
}
await browser.close();

// ---- reports ----
if (stopped) console.log(`STOPPED: ${stopped}; ${remaining.length} capture(s) not attempted -> remaining.json`);
fs.writeFileSync(path.join(OUT, 'remaining.json'), JSON.stringify({ stopped, remaining }, null, 1));
if (a.merge && fs.existsSync(path.join(OUT, 'results.json'))) {
  const prev = JSON.parse(fs.readFileSync(path.join(OUT, 'results.json'), 'utf8')).results || [];
  const key = r => r.name + '@' + r.width; const fresh = new Set(results.map(key));
  for (const r of prev) if (!fresh.has(key(r))) results.push(r);
  for (const p of pageList) if (!pages.includes(p) && results.some(r => r.name === p.name)) pages.push(p);
}
const order = new Map(pageList.map((p, n) => [p.name, n]));
results.sort((x, y) => order.get(x.name) - order.get(y.name) || y.width - x.width);
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify({ label: LABEL, base: BASE, themeId: THEME_ID, widths: WIDTHS, threshold: THRESHOLD, generated: new Date().toISOString(), results }, null, 1));

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cell = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const failed = results.filter(r => !r.themeOk || r.error || r.statusOk === false);
let md = `# Live preview screenshots — ${LABEL}\n\n`;
md += `Base ${BASE}, preview theme ${THEME_ID} (checked on every page: \`Shopify.theme.id\` + role \`unpublished\`). Widths ${WIDTHS.join(', ')}. Generated ${new Date().toISOString()} by \`qa/live-shot.mjs\`.\n`;
md += `Side-by-side = wireframe board (grey bar) | live preview (green bar)${Object.values(SBS_SCALE).some(f => f !== 1) ? `, scaled ${JSON.stringify(SBS_SCALE)}` : ''}. Diff = \`pixel-diff.mjs --threshold ${THRESHOLD}\`: pad % (height difference counts as mismatch) / crop % (overlap only). Wireframe photos are flat grey, so 20–30% is the floor even for a matching layout.\n\n`;
md += `Pages: ${pages.length}, captures: ${results.length}, failed/aborted: ${failed.length}.\n\n`;
md += `| page | w | HTTP | theme | H1 (visible) | console errors theme / 3p+network | Liquid errors | diff pad % | diff crop % | height live / wf | files |\n|---|---|---|---|---|---|---|---|---|---|---|\n`;
for (const r of results) {
  const files = [r.sbs && `[sbs](${r.sbs})`, r.live && `[live](${r.live})`, r.diff && `[diff](${r.diff})`].filter(Boolean).join(' ');
  md += `| ${r.name} \`${cell(r.path)}\` | ${r.width} | ${r.status ?? '–'}${r.statusOk === false ? ' ⚠' : ''} | ${r.themeOk ? 'ok' : '**FAIL**'} | ${r.h1Count ?? '–'} (${r.h1Visible ?? '–'}) | ${(r.consoleTheme || []).length} / ${(r.consoleNoise || []).length} | ${(r.liquidErrors || []).length} | ${r.diffPad ?? '–'} | ${r.diffCrop ?? '–'} | ${r.liveSize ? r.liveSize.split('x')[1] : '–'} / ${r.wfSize ? r.wfSize.split('x')[1] : '–'} | ${files}${r.error ? ' ERROR: ' + cell(r.error) : ''} |\n`;
}
md += `\n## Details\n`;
for (const r of results) {
  const bits = [];
  if (r.title) bits.push(`title: ${r.title}`);
  if (r.pageType) bits.push(`pageType: ${r.pageType}`);
  if (r.h1Text && r.h1Text.length) bits.push(`H1: ${r.h1Text.map(t => `“${t}”`).join(', ')}`);
  if (r.liquidErrors && r.liquidErrors.length) bits.push(`Liquid errors:\n${r.liquidErrors.map(s => `    - \`${s}\``).join('\n')}`);
  if (r.translationMissing && r.translationMissing.length) bits.push(`translation missing: ${r.translationMissing.map(s => `\`${s}\``).join(', ')}`);
  if (r.consoleNoise && r.consoleNoise.length) bits.push(`console errors from blocked hosts / third-party pixels (ignored): ${r.consoleNoise.length}`);
  if (r.consoleTheme && r.consoleTheme.length) bits.push(`console errors:\n${[...new Set(r.consoleTheme)].slice(0, 12).map(s => `    - \`${cell(s).replace(/`/g, "'")}\``).join('\n')}`);
  if (r.badResponses && r.badResponses.length) bits.push(`same-origin 4xx/5xx subresources: ${r.badResponses.slice(0, 10).map(s => `\`${s}\``).join(', ')}`);
  if (r.sections && r.sections.length) bits.push(`sections: ${r.sections.join(', ')}`);
  if (r.note) bits.push(r.note);
  if (r.error) bits.push(`**error:** ${r.error}`);
  md += `\n### ${r.name} @ ${r.width}\n${bits.map(b => `- ${b}`).join('\n')}\n`;
}
fs.writeFileSync(path.join(OUT, 'summary.md'), md);

let html = `<!doctype html><meta charset="utf-8"><title>live-shot ${esc(LABEL)}</title><style>
body{font:14px/1.4 system-ui,sans-serif;margin:24px;color:#222}h1{font-size:20px}table{border-collapse:collapse}
.card{display:inline-block;vertical-align:top;margin:0 16px 24px 0;border:1px solid #ddd;padding:8px;width:380px}
.card .th{height:520px;overflow:auto;border:1px solid #eee;background:#fafafa}.card img{width:100%;display:block}
.bad{color:#b00;font-weight:600}.ok{color:#080}.m{color:#666;font-size:12px}a{color:#05c}</style>
<h1>Live preview vs wireframe — ${esc(LABEL)}</h1><p class="m">${esc(BASE)} · theme ${THEME_ID} · ${esc(new Date().toISOString())} · <a href="summary.md">summary.md</a> · <a href="results.json">results.json</a>. Each card: wireframe (left, grey bar) | live preview (right, green bar). Scroll inside a card.</p>`;
for (const p of pages) {
  html += `<h2>${esc(p.name)} <span class="m">${esc(p.path)} · ${esc(p.template || '')}</span></h2>`;
  for (const r of results.filter(r => r.name === p.name)) {
    const img = r.sbs || r.live;
    html += `<div class="card"><b>${r.width}</b> · HTTP ${esc(r.status ?? '–')} · theme <span class="${r.themeOk ? 'ok' : 'bad'}">${r.themeOk ? 'ok' : 'FAIL'}</span> · H1 ${esc(r.h1Count ?? '–')} · console ${(r.consoleTheme || []).length} (+${(r.consoleNoise || []).length} 3p) · <span class="${(r.liquidErrors || []).length ? 'bad' : ''}">Liquid ${(r.liquidErrors || []).length}</span> · diff ${esc(r.diffPad ?? '–')}% / ${esc(r.diffCrop ?? '–')}%`;
    html += `<div class="m">${[r.sbs && `<a href="${r.sbs}">side-by-side</a>`, r.live && `<a href="${r.live}">live</a>`, r.diff && `<a href="${r.diff}">diff</a>`].filter(Boolean).join(' · ')}${r.error ? ` <span class="bad">${esc(r.error)}</span>` : ''}</div>`;
    html += img ? `<div class="th"><a href="${img}"><img loading="lazy" src="${img}"></a></div></div>` : `</div>`;
  }
}
fs.writeFileSync(path.join(OUT, 'index.html'), html);
console.log(`\n${results.length} captures, ${failed.length} failed -> ${OUT}/index.html , summary.md`);
process.exit(failed.length ? 1 : 0);
