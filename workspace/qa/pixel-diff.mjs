#!/usr/bin/env node
/* Pixel diff two PNGs (wireframe vs build, same viewport).
 *   node pixel-diff.mjs <wireframe.png> <build.png> [--out diff.png] [--threshold 0.1] [--size pad|crop]
 *                       [--fail-above PCT] [--json report.json] [--aa]
 * --threshold : pixelmatch per-pixel colour threshold 0..1 (default 0.1; higher = more tolerant)
 * --size      : when dimensions differ: "pad" (default) pads both to the larger size and counts the
 *               padded area as mismatched; "crop" compares only the common top-left area.
 * --aa        : count anti-aliased pixels as differences (pixelmatch includeAA)
 * --fail-above: exit 2 when mismatch % exceeds this value.
 * Prints a one-line summary and (with --json) writes { mismatchPct, mismatched, total, ... }.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import { parseArgs, writeJson } from './lib/common.mjs';

const a = parseArgs(process.argv.slice(2), { aa: false });
const [fa, fb] = a._;
if (!fa || !fb) { console.error('usage: node pixel-diff.mjs <a.png> <b.png> [--out diff.png] [--threshold 0.1] [--size pad|crop] [--fail-above PCT] [--json f]'); process.exit(1); }
const out = a.out || path.join(path.dirname(fb), path.basename(fb, '.png') + '.diff.png');
const threshold = a.threshold !== undefined ? +a.threshold : 0.1;
const mode = a.size || 'pad';

const A = PNG.sync.read(fs.readFileSync(fa));
const B = PNG.sync.read(fs.readFileSync(fb));
const sameSize = A.width === B.width && A.height === B.height;
const W = mode === 'crop' ? Math.min(A.width, B.width) : Math.max(A.width, B.width);
const H = mode === 'crop' ? Math.min(A.height, B.height) : Math.max(A.height, B.height);

// copy src into a W x H canvas; area outside src stays transparent (alpha 0)
function fit(src) {
  if (src.width === W && src.height === H) return src.data;
  const buf = Buffer.alloc(W * H * 4);
  const cw = Math.min(W, src.width), ch = Math.min(H, src.height);
  for (let y = 0; y < ch; y++) src.data.copy(buf, y * W * 4, y * src.width * 4, (y * src.width + cw) * 4);
  return buf;
}
const da = fit(A), db = fit(B);
const diff = new PNG({ width: W, height: H });
let mismatched = pixelmatch(da, db, diff.data, W, H, { threshold, includeAA: !!a.aa, alpha: 0.2, diffColor: [255, 0, 0], diffColorAlt: [0, 160, 255] });

// pad mode: pixels that exist in only one image always count as mismatched (pixelmatch may treat
// transparent vs white as equal after alpha blending), and are painted magenta in the diff.
let padded = 0;
if (!sameSize && mode === 'pad') {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const inA = x < A.width && y < A.height, inB = x < B.width && y < B.height;
    if (inA !== inB) {
      const i = (y * W + x) * 4;
      // undo pixelmatch's count for this pixel if it already flagged it
      if (diff.data[i] === 255 && diff.data[i + 1] === 0 && diff.data[i + 2] === 0) mismatched--;
      if (diff.data[i] === 0 && diff.data[i + 1] === 160 && diff.data[i + 2] === 255) mismatched--;
      diff.data[i] = 255; diff.data[i + 1] = 0; diff.data[i + 2] = 255; diff.data[i + 3] = 255;
      padded++;
    }
  }
}
const total = W * H;
const bad = mismatched + padded;
const pct = +(100 * bad / total).toFixed(3);
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
fs.writeFileSync(out, PNG.sync.write(diff));

const report = { a: fa, b: fb, diff: out, sizeA: `${A.width}x${A.height}`, sizeB: `${B.width}x${B.height}`, compared: `${W}x${H}`,
  sizeMode: sameSize ? 'same' : mode, threshold, mismatched: bad, paddedPixels: padded, total, mismatchPct: pct };
console.log(`pixel-diff: ${pct}% mismatch (${bad}/${total} px) ${report.sizeA} vs ${report.sizeB}${sameSize ? '' : ` [${mode} -> ${W}x${H}, ${padded} px only in one image]`} -> ${out}`);
if (a.json) writeJson(a.json, report);
if (a['fail-above'] !== undefined && pct > +a['fail-above']) process.exit(2);
