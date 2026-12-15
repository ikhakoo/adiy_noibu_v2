#!/usr/bin/env node
/* Screenshot a URL or local HTML file at a fixed viewport (for diffing against a wireframe PNG).
 *   node shot.mjs <url-or-file> <out.png> [--width 1440] [--height 900] [--full] [--match ref.png] [--wait 800] [--allow-external]
 * --match ref.png : take width/height from a reference PNG (e.g. ../shots/Main.png)
 * --full          : full-page screenshot instead of viewport only
 * Animations are disabled (reducedMotion) for stable diffs.
 */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { openPage, parseArgs } from './lib/common.mjs';

const a = parseArgs(process.argv.slice(2), { full: false, 'allow-external': false });
const [target, out] = a._;
if (!target || !out) { console.error('usage: node shot.mjs <url-or-file> <out.png> [--width W] [--height H] [--match ref.png] [--full]'); process.exit(1); }
let width = +(a.width || 1440), height = +(a.height || 900);
if (a.match) { const r = PNG.sync.read(fs.readFileSync(a.match)); width = r.width; height = r.height; }
const s = await openPage(target, { width, height, waitMs: +(a.wait || 800), allowExternal: !!a['allow-external'] });
await s.page.emulateMedia({ reducedMotion: 'reduce' });
await s.page.evaluate(() => window.scrollTo(0, 0));
await s.page.screenshot({ path: out, fullPage: !!a.full, animations: 'disabled' });
await s.close();
console.log(`shot: ${target} @ ${width}x${height}${a.full ? ' (full page)' : ''} -> ${out}`);
