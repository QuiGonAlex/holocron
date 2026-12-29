# Recovery procedure: read this first if the repo looks wrong

## The most important rule

**The Project backups are only as current as the last session that updated
them.** In November 2026 the repo had to be rebuilt from the Project, and the
backups turned out to stop at audit-24 (2026-09-08). Any work done after that
date and not backed up was lost. So every working session ends the same way:

1. commit and **push to GitHub**, which has been the best copy since 2026-11-30,
2. hand Alex the bundle (`npm run package`),
3. update `claude/STATE.json`, `claude/RECOVERY.md` and the state doc in the
   Project (after the commit, never before).

**`claude/backup/*` is a snapshot of commit `53b7557` (2026-12-26, 691 entries),
not of the current archive.** Since 2026-12-28 the Project tool uploads a file
only after the session has read all of it, and the set is about 3.6 MB, more
than one session can read. The set was left whole on purpose: a newer
`paths.js` beside an older `data.js` would not pass the tests. Update all of
it or none of it, and change this paragraph when you do.

## Where the best copy is

0. **GitHub: `QuiGonAlex/holocron`** (public), with the full history since
   2026-11-30. Clone it; nothing below is needed if it is current:

       git clone https://github.com/QuiGonAlex/holocron sw-legends
       cd sw-legends && npm run build && npm test

1. A **git bundle or zip** Alex has saved locally (`npm run package` makes a
   clone-tested bundle). Restoring from it keeps history:

       git clone sw-archive-<date>-<sha>.bundle sw-legends
       cd sw-legends && npm run build && npm test

2. Otherwise, the **Project backups** below. These hold files, not history, and
   they are older: 691 entries against 1175 on GitHub.

The container has been reclaimed at least nine times. Each time the repo
silently rolls back to an earlier snapshot. **Run this first, every session,
before any new work:**

    node scripts/session-check.js <a copy of claude/STATE.json kept OUTSIDE the repo>

It prints `INTACT` or names what shrank. A copy of the manifest inside the repo
rolls back with everything else and would certify the rolled-back state.

## Symptoms of a rollback

- `git log` tops out at an old commit, or there is no `.git` at all
- `scripts/verify.js` is missing (`MODULE_NOT_FOUND`)
- fewer than 621 places, an atlas other than 6,168, fewer than 1175 entries,
  fewer than 280 sourcebooks

Git does not help: the reflog rolls back with the tree and `git fsck
--lost-found` is empty. Uploads roll back too, so anything derived from an
upload must be backed up, not re-derived.

## What is backed up, and what it is for

Counts are of the current archive (2026-12-28), as on GitHub. The snapshot is
older and holds less: a catalogue of 691 (454 + 237), a shelf of 230, and 20
paths with 195 stops.

| Project doc | What it is |
|---|---|
| `claude/backup/planets-noatlas.js` | The gazetteer with the atlas stripped: 621 places, 98 aliases, 7 hyperlanes. **Rebuild the atlas after restoring it** (below). |
| `claude/backup/data.js` | The catalogue: 1175 entries (781 Legends, 394 Canon) with synopses and audio flags. |
| `claude/backup/quizzes.js` | 354 trial banks, 3,540 questions. |
| `claude/backup/sources.js` | 280 sourcebooks across 12 lines. |
| `claude/backup/paths.js`, `flow.js` | 26 reading paths (280 stops); 23 Flow nodes. |
| `claude/backup/audio-evidence.json` | The source behind every audio flag, and the dead ends. |
| `claude/backup/index.html` | The app. |
| `claude/backup/verify.js` | The integrity check, kept separate so it can be read alone. |
| `claude/backup/script-bundle.txt` | Every script, test, doc, `package.json`, `sw.js` and `manifest.webmanifest`, packed as text. `node scripts/mirror-bundle.js unpack <file>`. |
| `claude/backup/systems.json` | The parsed official Star Systems index, 6,757 rows. Needed to rebuild the atlas. |
| `claude/backup/map-transcription.json` | 690 names read off the DK poster. Also needed, or every `mapok` flag is lost. |
| `claude/backup/forthcoming.json`, `weak-claims.json` | Upcoming releases to catalogue; the weak-claims list. |
| `claude/STATE.json` | The fingerprint `session-check.js` compares against. This one is current. |

**Not backed up, by design:** the icons (`icon-180/192/512.png`) are binary.
`python3 scripts/make-icons.py` regenerates them. `sw-legends.html` is a build
output: `npm run build`.

## Restore

1. `project_read` each doc. A large doc may come back as a path on disk (then
   `cp` it) or inline (then write it out). Do not hand-decode JSON escapes, and
   do not decode the literal `—` / `·` sequences inside JavaScript
   strings in `index.html`, `verify.js` and `test/run.js`: a "helpful"
   transcription corrupts them. Where you must transcribe, prefer regenerating
   a data file from parsed JSON with `JSON.stringify(obj, null, 1)` over
   retyping it.
2. `cp planets-noatlas.js planets.js`, put `systems.json` at
   `data/gazetteer-pdf/systems.json` and the transcription at
   `data/map-transcription.json`, then `node scripts/atlas-rebuild.js --write`.
   Without this the map paints 621 worlds instead of 6,789 and looks fine doing it.
3. `node scripts/mirror-bundle.js unpack <script-bundle.txt>` rebuilds every
   script, test and doc. `python3 scripts/make-icons.py` rebuilds the icons.
4. `npm run build && npm test && node scripts/verify.js && node scripts/linkcheck.js`.
   All clean before any new work.
5. **Open the app in a real browser** (Playwright with `/usr/bin/google-chrome`
   works here), in both editions and every view. The tests cannot see a hand-
   transcribed `index.html` that parses but renders wrong.

## Do not repeat these

- **A backup that is behind looks exactly like one that is current.** Nothing
  warned that two months of work were missing. Compare `claude/STATE.json`'s
  `head` and date with what you expect before trusting it.
- **A partial restore looks like a present file.** One attempt left `index.html`
  a 57 KB fragment cut off inside `visible()`. Check length.
- **Do not take a backup one commit early.** Pack and back up after the commit.
- **Do not trust `/tmp`.** Anything worth keeping goes in the repo, then the backup.
- **"It parses" is not "it is verified."**
- **A check that produces output is not a check that works.** The first
  gazetteer cross-check produced 3,399 rows of confident nonsense without
  erroring; the first atlas comparison reported MATCH while missing 268 flags.
