#!/usr/bin/env node
// Compare a theme worktree against the preview theme's file checksums.
//
//   node compare-remote.mjs --repo /path/to/worktree --remote remote-md5.json [--leftover out.txt]
//
// remote-md5.json is {"path": "md5", ...} built from the Admin API
// `theme(id:) { files(first: 100, after:) { nodes { filename checksumMd5 } } }` (all pages).
//
// Shopify rewrites some JSON files it accepts (templates, settings_data): it adds a header comment,
// adds `"settings": {}` to blocks and re-orders settings, and reports checksumMd5 as the md5 of the
// minified JSON with "/" escaped as "\/". Such a file counts as matching when either the raw bytes
// or that minified form match. A JSON file whose local content differs from Shopify's canonical
// form (missing `"settings": {}`, different key order) still shows as a mismatch: copy the
// canonical body from the theme into the repo (it is semantically identical).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith('--') ? [...a, [v.slice(2), arr[i + 1]]] : a), []));
if (!args.repo || !args.remote) {
  console.error('usage: node compare-remote.mjs --repo DIR --remote remote-md5.json [--leftover out.txt]');
  process.exit(2);
}
const md5 = (b) => crypto.createHash('md5').update(b).digest('hex');
const remote = JSON.parse(fs.readFileSync(args.remote, 'utf8'));
const dirs = ['assets', 'config', 'layout', 'locales', 'sections', 'snippets', 'templates', 'blocks'];
const local = execFileSync('git', ['-C', args.repo, 'ls-files', ...dirs], { encoding: 'utf8' }).trim().split('\n').filter(Boolean);

function normalizedJsonMd5(buf) {
  try {
    const text = buf.toString('utf8').replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '');
    return md5(JSON.stringify(JSON.parse(text)).replace(/\//g, '\\/'));
  } catch {
    return null;
  }
}

let raw = 0, normalized = 0;
const mismatch = [], missing = [];
for (const f of local) {
  const buf = fs.readFileSync(path.join(args.repo, f));
  if (!(f in remote)) { missing.push(f); continue; }
  if (remote[f] === md5(buf)) { raw++; continue; }
  if (f.endsWith('.json') && remote[f] === normalizedJsonMd5(buf)) { normalized++; continue; }
  mismatch.push(f);
}
const localSet = new Set(local);
const leftover = Object.keys(remote).filter((f) => !localSet.has(f)).sort();
if (args.leftover) fs.writeFileSync(args.leftover, leftover.join('\n') + '\n');

const matched = raw + normalized;
console.log(`local theme files: ${local.length}`);
console.log(`matched: ${matched}/${local.length} (raw md5 ${raw}, normalized JSON ${normalized})`);
console.log(`mismatched: ${mismatch.length}${mismatch.length ? '\n  ' + mismatch.join('\n  ') : ''}`);
console.log(`missing on theme: ${missing.length}${missing.length ? '\n  ' + missing.join('\n  ') : ''}`);
console.log(`on theme but not in repo (leftover): ${leftover.length}${args.leftover ? ` -> ${args.leftover}` : ''}`);
process.exit(matched === local.length ? 0 : 1);
