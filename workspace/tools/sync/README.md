# Preview theme sync planner

`plan-sync.mjs` turns a git range into ready-to-send `variables` objects for the Admin
GraphQL mutations `themeFilesUpsert` and `themeFilesDelete` on the unpublished preview
theme (see `../../PREVIEW.md`). It only reads git and writes JSON. It never calls Shopify,
and it never changes any branch.

## Usage

```sh
cd /home/user/wireframe/tools/sync
node plan-sync.mjs --target build/content            # base = state.json lastSyncedSha
node plan-sync.mjs --base 69c3962 --target <ref>     # explicit base
node plan-sync.mjs --target <ref> --inline           # TEXT/BASE64 bodies instead of URLs
node plan-sync.mjs --target <ref> --with-settings-data
node plan-sync.mjs --mark-synced <ref>               # after every call succeeded
node plan-sync.mjs --show-state
```

| Option | Default | Meaning |
|---|---|---|
| `--repo PATH` | `/home/user/adiy_noibu_v2` | git repository |
| `--base REF` | `state.json` `lastSyncedSha` | what the preview theme has now |
| `--target REF` | `HEAD` | what it should have |
| `--theme-id GID` | preview theme from PREVIEW.md | `themeId` written into every file |
| `--inline` | off | `TEXT` for text files, `BASE64` for binary, instead of `URL` |
| `--with-settings-data` | off | include `config/settings_data.json` (skipped otherwise) |
| `--max-files N` | 50 (also the cap) | files per batch |
| `--max-bytes N` | 61440 | JSON bytes per batch |

## What it writes (`out/`, cleared on every run)

- `batch-NN.json`: the exact `variables` for one `themeFilesUpsert` call:
  `{"themeId": "...", "files": [{"filename": "...", "body": {"type": "URL", "value": "..."}}]}`.
  Each has at most 50 files and about 60 KB of JSON.
- `delete.json`: `{"themeId": "...", "files": ["sections/old.liquid", ...]}` for
  `themeFilesDelete`, written only when files were deleted (`delete-NN.json` if there are more than 50).
- `manifest.json`: SHAs, file lists, skipped files, batch sizes, warnings and the next steps in order.

## Rules

- Only paths under `assets/ config/ layout/ locales/ sections/ snippets/ templates/ blocks/` count.
- Renames are a delete plus an add (`--no-renames`).
- Upload order is assets, snippets, blocks, locales, config, then sections, then templates and layout.
  A batch never mixes those three phases, so a template never goes up in the same call as a
  section it uses.
- Run `delete.json` after every upsert batch. Deletions are listed templates first, then sections,
  then snippets, so anything that pointed at a deleted file has already been replaced.
- URL mode uses `https://raw.githubusercontent.com/ikhakoo/adiy_noibu_v2/<target commit SHA>/<path>`.
  It uses the SHA, not the branch, so the content cannot change between planning and uploading,
  and raw.githubusercontent's branch cache cannot serve stale files.
  **The commit must be pushed** or the URLs return 404. The script warns when the target SHA
  is not on any local `origin/*` ref. If you cannot push, use `--inline`.
- Binary files are detected with git numstat, plus a list of extensions (png, jpg, woff2 and others).

## Workflow

1. Push the target branch (`git push origin build/content`).
2. `node plan-sync.mjs --target build/content`, then read the summary and warnings.
3. Send `themeFilesUpsert` once for each `out/batch-NN.json`, in order. Check `userErrors` after each one.
4. Send `themeFilesDelete` with `out/delete.json` if it exists.
5. `node plan-sync.mjs --mark-synced build/content` records the SHA in `state.json`.
   The planner never updates the state on its own, because it cannot know whether the calls succeeded.

`state.json` starts at `69c3962`, the `restructure` commit the preview theme was created from.
