#!/usr/bin/env node
// One single page load of <base>/?preview_theme_id=<id> in headless Chromium; prints HTTP status and Shopify.theme.
// Read-only probe used before live-shot.mjs to check the storefront is not rate-limiting (429).
import { loadPlaywright } from './lib/common.mjs';
const BASE = process.argv[2] || 'https://a-diy.com', ID = +(process.argv[3] || 324555735062);
const { chromium } = loadPlaywright();
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
let status = null, theme = null, err = null;
try { const r = await p.goto(`${BASE}/?preview_theme_id=${ID}`, { waitUntil: 'domcontentloaded', timeout: 60000 }); status = r && r.status();
  theme = await p.evaluate(() => window.Shopify && Shopify.theme ? { id: Shopify.theme.id, role: Shopify.theme.role, name: Shopify.theme.name } : null); }
catch (e) { err = String(e.message).split('\n')[0]; }
await b.close();
console.log(JSON.stringify({ at: new Date().toISOString(), status, theme, ok: !!theme && theme.id === ID && theme.role === 'unpublished', err }));
