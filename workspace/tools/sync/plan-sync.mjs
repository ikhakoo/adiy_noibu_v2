#!/usr/bin/env node
// Plan a sync of git changes to the unpublished Shopify preview theme.
// Pure tooling: reads git, writes JSON files. Never calls any Shopify API.
//
// Usage:
//   node plan-sync.mjs [--repo PATH] [--base REF] [--target REF] [--theme-id GID]
//                      [--inline] [--with-settings-data] [--max-files N] [--max-bytes N]
//   node plan-sync.mjs --mark-synced SHA_OR_REF [--repo PATH]
//   node plan-sync.mjs --show-state
//
// Output (in ./out next to this script, cleared each run):
//   batch-01.json ...  exact `variables` for themeFilesUpsert, in upload order
//   delete.json        exact `variables` for themeFilesDelete (only if there are deletions)
//   manifest.json      summary: base/target SHAs, file lists, batch sizes

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(HERE, 'out');
const STATE_FILE = path.join(HERE, 'state.json');

const DEFAULTS = {
  repo: '/home/user/adiy_noibu_v2',
  target: 'HEAD',
  themeId: 'gid://shopify/OnlineStoreTheme/324555735062',
  rawBase: 'https://raw.githubusercontent.com/ikhakoo/adiy_noibu_v2',
  initialBase: '69c3962',
  maxFiles: 50,
  maxBytes: 60 * 1024,
};

// Upload order: dependencies first. Lower phase = uploaded earlier.
// A batch never mixes phases, so a call never contains a file whose dependency
// is in the same call.
const GROUP_ORDER = ['assets', 'snippets', 'blocks', 'locales', 'config', 'sections', 'templates', 'layout'];
const PHASE = { assets: 0, snippets: 0, blocks: 0, locales: 0, config: 0, sections: 1, templates: 2, layout: 2 };

const BINARY_EXT = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.ico', '.bmp', '.tif', '.tiff',
  '.woff', '.woff2', '.ttf', '.otf', '.eot', '.mp4', '.webm', '.mov', '.mp3', '.wav',
  '.pdf', '.zip', '.gz',
]);

// ---------- args ----------
function parseArgs(argv) {
  const a = { inline: false, withSettingsData: false };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const next = () => {
      const v = argv[++i];
      if (v === undefined) die(`missing value for ${k}`);
      return v;
    };
    switch (k) {
      case '--repo': a.repo = next(); break;
      case '--base': a.base = next(); break;
      case '--target': a.target = next(); break;
      case '--theme-id': a.themeId = next(); break;
      case '--inline': a.inline = true; break;
      case '--with-settings-data': a.withSettingsData = true; break;
      case '--max-files': a.maxFiles = Number(next()); break;
      case '--max-bytes': a.maxBytes = Number(next()); break;
      case '--mark-synced': a.markSynced = next(); break;
      case '--show-state': a.showState = true; break;
      case '-h': case '--help': a.help = true; break;
      default: die(`unknown argument: ${k}`);
    }
  }
  return a;
}

function die(msg) {
  console.error(`plan-sync: ${msg}`);
  process.exit(1);
}

// ---------- git ----------
function git(repo, args, opts = {}) {
  return execFileSync('git', ['-C', repo, ...args], {
    maxBuffer: 256 * 1024 * 1024,
    encoding: opts.buffer ? 'buffer' : 'utf8',
  });
}
const revParse = (repo, ref) => {
  try { return git(repo, ['rev-parse', '--verify', `${ref}^{commit}`]).trim(); }
  catch { die(`cannot resolve ref "${ref}" in ${repo}`); }
};

function isThemePath(p) {
  const top = p.split('/')[0];
  return GROUP_ORDER.includes(top) && p.includes('/');
}

function diff(repo, base, target) {
  // -z: NUL-separated, safe for any filename. --no-renames: a rename is D + A.
  const raw = git(repo, ['diff', '--name-status', '--no-renames', '-z', base, target]);
  const parts = raw.split('\0').filter(Boolean);
  const changes = [];
  for (let i = 0; i < parts.length; i += 2) {
    const status = parts[i][0];
    const file = parts[i + 1];
    changes.push({ status, file });
  }
  // numstat "-\t-" marks binaries per git's own detection
  const num = git(repo, ['diff', '--numstat', '--no-renames', '-z', base, target]).split('\0').filter(Boolean);
  const binary = new Set();
  for (const line of num) {
    const m = line.match(/^(-|\d+)\t(-|\d+)\t(.*)$/s);
    if (m && m[1] === '-' && m[2] === '-') binary.add(m[3]);
  }
  return { changes, binary };
}

// ---------- state ----------
function readState() {
  if (!fs.existsSync(STATE_FILE)) {
    return { lastSyncedSha: DEFAULTS.initialBase, note: 'initial base: restructure commit the preview theme was created from' };
  }
  return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
}
function writeState(s) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(s, null, 2) + '\n');
}

// ---------- main ----------
function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 17).map(l => l.replace(/^\/\/ ?/, '')).join('\n'));
    return;
  }
  const repo = path.resolve(args.repo || DEFAULTS.repo);
  const state = readState();

  if (args.showState) { console.log(JSON.stringify(state, null, 2)); return; }

  if (args.markSynced) {
    const sha = revParse(repo, args.markSynced);
    const prev = state.lastSyncedSha;
    writeState({ ...state, lastSyncedSha: sha, previousSha: prev, syncedAt: new Date().toISOString() });
    console.log(`state.json: lastSyncedSha ${prev} -> ${sha}`);
    return;
  }

  const baseRef = args.base || state.lastSyncedSha;
  const baseSha = revParse(repo, baseRef);
  const targetSha = revParse(repo, args.target || DEFAULTS.target);
  const themeId = args.themeId || DEFAULTS.themeId;
  const maxFiles = Math.min(args.maxFiles || DEFAULTS.maxFiles, 50);
  const maxBytes = args.maxBytes || DEFAULTS.maxBytes;

  const { changes, binary } = diff(repo, baseSha, targetSha);
  const skipped = [];
  const upserts = [];
  const deletes = [];
  for (const { status, file } of changes) {
    if (!isThemePath(file)) { skipped.push({ file, reason: 'not a theme path' }); continue; }
    if (file === 'config/settings_data.json' && !args.withSettingsData) {
      skipped.push({ file, reason: 'settings_data.json excluded (pass --with-settings-data)' });
      continue;
    }
    if (status === 'D') deletes.push(file);
    else if (status === 'A' || status === 'M' || status === 'T' || status === 'C') {
      upserts.push({ file, status, binary: binary.has(file) || BINARY_EXT.has(path.extname(file).toLowerCase()) });
    } else skipped.push({ file, reason: `unhandled status ${status}` });
  }

  const groupIdx = f => GROUP_ORDER.indexOf(f.split('/')[0]);
  upserts.sort((a, b) => groupIdx(a.file) - groupIdx(b.file) || a.file.localeCompare(b.file));
  deletes.sort((a, b) => groupIdx(b) - groupIdx(a) || a.localeCompare(b)); // reverse: templates before sections before snippets

  // Build file entries
  const entries = upserts.map(u => {
    let body;
    if (!args.inline) {
      const url = `${DEFAULTS.rawBase}/${targetSha}/${u.file.split('/').map(encodeURIComponent).join('/')}`;
      body = { type: 'URL', value: url };
    } else {
      const buf = git(repo, ['show', `${targetSha}:${u.file}`], { buffer: true });
      body = u.binary
        ? { type: 'BASE64', value: buf.toString('base64') }
        : { type: 'TEXT', value: buf.toString('utf8') };
    }
    return { u, entry: { filename: u.file, body } };
  });

  // Pack into batches: respect maxFiles, maxBytes, and never mix phases.
  const shell = n => Buffer.byteLength(JSON.stringify({ themeId, files: [] })) + n;
  const batches = [];
  let cur = null;
  const warnings = [];
  for (const { u, entry } of entries) {
    const phase = PHASE[u.file.split('/')[0]];
    const entryBytes = Buffer.byteLength(JSON.stringify(entry)) + 1; // +1 comma
    const fits = cur && cur.phase === phase && cur.files.length < maxFiles && shell(cur.bytes + entryBytes) <= maxBytes;
    if (!fits) {
      cur = { phase, files: [], bytes: 0 };
      batches.push(cur);
    }
    cur.files.push(entry);
    cur.bytes += entryBytes;
    if (shell(entryBytes) > maxBytes) warnings.push(`${u.file} alone is ${entryBytes} bytes (> ${maxBytes}); it gets its own batch`);
  }

  // Write output
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (/^(batch-\d+|delete|manifest)\.json$/.test(f)) fs.unlinkSync(path.join(OUT_DIR, f));
  }
  const pad = n => String(n).padStart(2, '0');
  const batchInfo = batches.map((b, i) => {
    const name = `batch-${pad(i + 1)}.json`;
    const json = JSON.stringify({ themeId, files: b.files });
    fs.writeFileSync(path.join(OUT_DIR, name), json + '\n');
    return { name, phase: ['deps', 'sections', 'templates+layout'][b.phase], files: b.files.length, bytes: Buffer.byteLength(json) };
  });
  if (deletes.length) {
    // themeFilesDelete has the same 50-file cap; split if needed.
    for (let i = 0; i < deletes.length; i += 50) {
      const name = deletes.length > 50 ? `delete-${pad(i / 50 + 1)}.json` : 'delete.json';
      fs.writeFileSync(path.join(OUT_DIR, name), JSON.stringify({ themeId, files: deletes.slice(i, i + 50) }) + '\n');
    }
  }

  // Is the target commit on any remote-tracking branch? (raw URLs 404 otherwise)
  let pushed = false;
  try { pushed = git(repo, ['branch', '-r', '--contains', targetSha]).trim().length > 0; } catch {}
  if (!args.inline && !pushed) {
    warnings.push(`target ${targetSha.slice(0, 7)} is not on any origin/* ref known locally: push it first, or the raw URLs will 404 (or use --inline)`);
  }

  const manifest = {
    repo, base: baseRef, baseSha, target: args.target || DEFAULTS.target, targetSha, themeId,
    mode: args.inline ? 'inline' : 'url',
    upserts: upserts.map(u => `${u.status} ${u.file}`),
    deletes, skipped, batches: batchInfo, warnings,
    next: [
      ...batchInfo.map(b => `themeFilesUpsert with out/${b.name}`),
      ...(deletes.length ? ['themeFilesDelete with out/delete.json (after all upserts)'] : []),
      `node plan-sync.mjs --mark-synced ${targetSha}`,
    ],
  };
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

  // Console summary
  console.log(`base   ${baseRef} = ${baseSha}`);
  console.log(`target ${manifest.target} = ${targetSha}`);
  console.log(`mode   ${manifest.mode}   theme ${themeId}`);
  console.log(`upsert ${upserts.length}  delete ${deletes.length}  skipped ${skipped.length}`);
  for (const u of upserts) console.log(`  ${u.status} ${u.file}${u.binary ? '  [binary]' : ''}`);
  for (const d of deletes) console.log(`  D ${d}`);
  for (const s of skipped) console.log(`  - ${s.file}  (${s.reason})`);
  console.log('batches:');
  for (const b of batchInfo) console.log(`  out/${b.name}  ${b.phase.padEnd(16)} ${String(b.files).padStart(2)} files  ${b.bytes} bytes`);
  if (deletes.length) console.log(`  out/delete.json  ${deletes.length} files (run after upserts)`);
  for (const w of warnings) console.log(`WARNING: ${w}`);
  if (!upserts.length && !deletes.length) console.log('nothing to sync');
}

main();
