# Recovery procedure — read this first if the repo looks wrong

**The best copy is not here.** A verified `git bundle` — the whole repository,
every commit and message and tag, in one file — is delivered to Alex after each
substantial run and rebuilt any time with `npm run package`. If he has one to
hand, use it:

    git clone sw-archive-<date>-<sha>.bundle sw-legends
    cd sw-legends && npm install && npm run build && npm test

That restores history as well as files, and this project's reasoning lives in
its commit messages. Everything below is the fallback for when no bundle is
available.

This container has been reclaimed **eight times**. Each time the repo silently
rolls back to an earlier snapshot: no error, no message, nothing the user sees.

**Run this first thing, every session, before any new work:**

    node scripts/session-check.js <(a copy of claude/STATE.json)

It prints `INTACT` or names exactly what shrank. The manifest must come from
**outside the repo** — a copy kept inside rolls back with everything else and
would certify the rolled-back state as correct.

## Symptoms

- `git log` tops out at an old commit
- `scripts/verify.js` is missing (`MODULE_NOT_FOUND`)
- the gazetteer reports fewer than 506 places, or the atlas is not 6,281
- the catalogue reports fewer than 511 entries, or `sources.js` is absent

**Git does nothing for you.** The reflog rolls back with the tree, there are no
dangling objects, `git fsck --lost-found` is empty. **Uploads roll back too** —
a PDF attached mid-session was gone afterwards, so anything derived from an
upload must be mirrored, not re-derived.

## What is mirrored, and what it is for

| Project doc | What it is |
|---|---|
| `claude/backup/planets-noatlas.js` | **The gazetteer, atlas stripped.** 506 places, 89 aliases, 7 hyperlanes. 199 KB. **Rebuild the atlas after restoring it** — see below. |
| `claude/backup/data.js` | **The catalogue.** 511 entries with synopses and audio flags. |
| `claude/backup/sources.js` | **The sourcebooks.** 61 books across 9 lines. |
| `claude/backup/audio-evidence.json` | The source behind every audio flag, and the dead ends. |
| `claude/backup/index.html` | **The app.** |
| `claude/backup/verify.js` | The integrity check. Also in the bundle; kept separate so it can be read alone. |
| `claude/backup/script-bundle.txt` | **Every script and doc**, packed to text. `node scripts/mirror-bundle.js unpack`. |
| `claude/backup/systems.json` | The parsed official index, 6,757 rows. **Required to rebuild the atlas.** |
| `claude/backup/map-transcription.json` | 690 names read off the DK poster. **Also required** — without it every `mapok` flag is lost. |
| `claude/backup/flow.js`, `paths.js` | Flow nodes and curated paths. |
| `claude/STATE.json` | The fingerprint `session-check.js` compares against. |

## Restore

1. `project_read` each doc. A large doc may come back as a **path on disk** (then
   `cp` it) **or inline** (then write it in chunks). Do **not** hand-decode JSON
   escapes, and do **not** decode the literal `—` / `·` sequences that
   sit *inside* JavaScript string literals in `index.html`, `verify.js` and
   `test/run.js` — a helpful transcription corrupts them. Diff your
   reconstruction against the git-HEAD copies.
2. `cp` `planets-noatlas.js` over `planets.js`, then **`node scripts/atlas-rebuild.js --write`**.
   Without it the map paints 506 worlds instead of 6,787 and looks fine doing it.
3. `node scripts/mirror-bundle.js unpack` rebuilds every script and doc.
4. `npm run build && npm test && node scripts/verify.js`. All three clean before
   any new work. A restored tree that merely *parses* is not restored.

## Do not repeat these

- **A partial restore looks like a present file.** One attempt died mid-write and
  left `index.html` a 57 KB fragment cut off inside `visible()`. Check length.
- **Do not take a mirror one commit early.** It has happened twice, and each time
  that commit's content was lost while the mirror looked current. Pack and mirror
  *after* the commit.
- **Do not trust `/tmp`.** Agent output belongs in the repo, where it is mirrored.
- **Do not treat "it parses" as verified.** `verify.js` exists because a
  hand-rebuilt file can parse perfectly and still be subtly wrong.
- **A check that produces output is not a check that works.** The first gazetteer
  cross-check split lines at a fixed 300-character offset and produced 3,399 rows
  of confident nonsense without erroring once. The first atlas-rebuild comparison
  reported MATCH while missing 268 flags, because it only compared four fields.
