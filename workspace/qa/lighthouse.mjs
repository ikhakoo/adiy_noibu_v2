#!/usr/bin/env node
/* Run Lighthouse (local install) against a URL or local HTML file with the preinstalled Chromium.
 *   node lighthouse.mjs <url-or-file> [--name NAME] [--out-dir reports] [--preset mobile|desktop]
 *                       [--categories performance,accessibility,seo,best-practices] [--html] [--min 90]
 * Writes <out-dir>/<name>.lighthouse.json (full LHR), <name>.lighthouse.summary.json and, with --html,
 * <name>.lighthouse.html. Prints category scores plus the failing audits per category.
 * Chrome: CHROME_PATH or the binary found under /opt/pw-browsers, launched with --headless=new --no-sandbox.
 * Local files are served from their folder on 127.0.0.1 (Lighthouse needs http for most audits).
 * Note: local scores are lab numbers on an unthrottled sandbox; use them for regressions, not absolutes.
 * --min N : exit 2 if any category score is below N.
 */
import fs from 'node:fs';
import path from 'node:path';
import lighthouse, { desktopConfig } from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { findChrome, resolveTarget, parseArgs, writeJson } from './lib/common.mjs';

const a = parseArgs(process.argv.slice(2), { html: false });
const target = a._[0];
if (!target) { console.error('usage: node lighthouse.mjs <url-or-file> [--name NAME] [--out-dir DIR] [--preset mobile|desktop] [--html] [--min N]'); process.exit(1); }
const name = a.name || path.basename(target).replace(/\.[a-z]+$/i, '').replace(/[^\w.-]+/g, '_') || 'page';
const outDir = path.resolve(a['out-dir'] || path.join(path.dirname(new URL(import.meta.url).pathname), 'reports'));
const preset = a.preset || 'mobile';
const categories = (a.categories || 'performance,accessibility,seo,best-practices').split(',');

const t = await resolveTarget(target);
const chromePath = findChrome();
const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'] });
let lhr, report;
try {
  const flags = { port: chrome.port, output: a.html ? ['json', 'html'] : 'json', logLevel: 'error', onlyCategories: categories };
  const res = await lighthouse(t.url, flags, preset === 'desktop' ? desktopConfig : undefined);
  lhr = res.lhr; report = [].concat(res.report);
} finally {
  await chrome.kill();
  await t.close();
}

fs.mkdirSync(outDir, { recursive: true });
const base = path.join(outDir, `${name}.lighthouse`);
fs.writeFileSync(base + '.json', report[0]);
if (a.html) fs.writeFileSync(base + '.html', report[1]);

const scores = {}, failing = {};
for (const [id, cat] of Object.entries(lhr.categories)) {
  scores[id] = cat.score === null ? null : Math.round(cat.score * 100);
  failing[id] = cat.auditRefs.filter(r => r.weight > 0 || id !== 'performance')
    .map(r => lhr.audits[r.id]).filter(au => au && au.score !== null && au.score < 0.9 && au.scoreDisplayMode !== 'notApplicable' && au.scoreDisplayMode !== 'informative' && au.scoreDisplayMode !== 'manual')
    .map(au => ({ id: au.id, title: au.title, score: au.score, displayValue: au.displayValue || undefined }));
}
const m = id => lhr.audits[id]?.displayValue;
const metrics = { FCP: m('first-contentful-paint'), LCP: m('largest-contentful-paint'), TBT: m('total-blocking-time'), CLS: m('cumulative-layout-shift'), SI: m('speed-index') };
const summary = { target, url: lhr.finalDisplayedUrl, preset, lighthouseVersion: lhr.lighthouseVersion, chromePath, fetchTime: lhr.fetchTime,
  scores, metrics, failing, runtimeError: lhr.runtimeError?.message, warnings: lhr.runWarnings };
writeJson(base + '.summary.json', summary);

console.log(`Lighthouse ${lhr.lighthouseVersion} (${preset}): ${target}`);
if (summary.runtimeError) console.log('  RUNTIME ERROR: ' + summary.runtimeError);
console.log('  scores: ' + Object.entries(scores).map(([k, v]) => `${k} ${v ?? 'n/a'}`).join(' | '));
console.log('  metrics: ' + Object.entries(metrics).map(([k, v]) => `${k} ${v ?? '-'}`).join(', '));
for (const [id, list] of Object.entries(failing)) if (list.length) console.log(`  ${id} failing: ` + list.map(f => f.id + (f.displayValue ? ` (${f.displayValue})` : '')).join(', '));
console.log(`  -> ${base}.json, ${base}.summary.json${a.html ? `, ${base}.html` : ''}`);
if (a.min !== undefined && Object.values(scores).some(v => v !== null && v < +a.min)) process.exit(2);
