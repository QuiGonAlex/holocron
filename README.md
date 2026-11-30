# Holocron

A personal archive of Star Wars stories across both continuities, Legends and
Canon: a reading timeline and checklist, curated reading paths, a saga flow
map, a galactic map, audiobook status, a sourcebook shelf, and knowledge trials.

The app is a single page with no build step for hosting and no server:
`index.html` loads seven data files. Progress is kept in the reader's own
browser; nothing personal is stored in this repository.

## Run it

- **Hosted:** GitHub Pages serves `index.html` from the repository root.
- **Locally:** open `sw-legends.html`, the standalone build with every data file
  inlined. It works from a double-click, with no server.

## What is where

| File | What it holds |
|---|---|
| `data.js` | The catalogue: every work, with its in-universe year, synopsis and audiobook status. |
| `paths.js` | Curated reading journeys and the note behind each stop. |
| `flow.js` | The saga flow map: which catalogue entries each node covers. |
| `planets.js` | The gazetteer: researched worlds, the official star-system index as an atlas layer, hyperlanes. |
| `sources.js` | Sourcebooks and reference works, shelved by publishing line. |
| `quizzes.js` | The knowledge trials. |
| `data/` | Evidence and audit records: where each audio status came from, weak claims, verification logs, and each audit's findings. |
| `scripts/` | The gated appliers every data change goes through, and the checks. |
| `ARCHIVE-STATE.md` | Where the project stands, what each audit found, and what is next. Start here. |
| `RECOVERY.md` | How to rebuild if a working copy is lost. |

## Rules the data follows

Accuracy comes first: a date, plot detail or coordinate is either verified
against a source or left out, and the verification is logged. Data files are
never hand-edited; every change goes through a script in `scripts/` that
refuses bad input.

```bash
npm run build                 # rebuild sw-legends.html from the sources
npm test                      # the test suite
node scripts/verify.js        # data integrity
node scripts/linkcheck.js     # every gazetteer citation resolves
```
