# Star Wars dual-continuity media archive — state as of audit-24 (2026-09-08)

Single-page web app. **The point is seeing, organising and connecting the whole
timeline** across Legends and Canon. The catalogue, the reading paths, the Flow
map and the galactic Map are the project. The knowledge trials are a fun
addition, not the highlight.

**Accuracy above all — never invent a plot detail, a date, or a coordinate.
Verify by search or leave it out and say so.** Alex's standing direction: be
thorough and complete without regard to how long it takes. If a past decision
recorded in commit messages or state docs was deliberate, do not undo it
without flagging it.

**Remote: `QuiGonAlex/holocron` (public) on GitHub**, pushed 2026-11-30
with the full history, and the site is served by GitHub Pages from `main`.
Push after every commit: the remote is now the best copy. A clone-tested
bundle from `npm run package` and the `claude/backup/*` mirrors in this
Project are the fallbacks; the mirrors stay at `53b7557` (691 entries), for the
reason `claude/RECOVERY.md` gives (a bundle that only ever existed in one chat
session dies with that chat, which is how the audit-22 history was lost);
`claude/RECOVERY.md` is the procedure. **History before
2026-09-01 is gone** — the tree was rebuilt from mirrors and re-rooted; the
reasoning from audits 1–22 survives only in the state docs' distilled rules.

## Shape

- `index.html` — the engine (vanilla JS), loads seven data files. Nine views:
  Timeline, Series, A–Z, Paths, Gauntlet, Flow, Map, Audiobooks, Sourcebooks.
- `data.js` — the catalogue, **1175 entries** (781 Legends / 394 Canon).
- `paths.js` — 26 curated journeys, 280 annotated stops. **The heart**, and
  as of audit-24 fully audited (17 defects) and gated by `path-apply.js`.
- `flow.js` — 23 saga nodes, the continuity map; every entry sits in exactly one node (test 24).
- `planets.js` — the gazetteer: **819 curated places**, a **5,970-system atlas
  base layer**, **91 citation aliases**, 7 hyperlanes. The 621 records from
  before audit 37 are all marked verified, but audit-24 re-audited 306 of those records adversarially and
  found 33 defects — read `v:1` as "a reviewer signed it off", not "true". Anaxes is a deliberate continuity split: canon at
  R-7/Outer Rim, legends at L-9/Core (`mapg` marks the override).
- `sources.js` — **280 sourcebooks across 12 lines**, outside the timeline by
  design.
- `quizzes.js` — 354 banks, 3,540 questions. Longest-choice exploit scores
  24.0% (chance 25); 256 sibling-answer stem leaks measured, not gated.
- `data/audio-evidence.json` — the URL behind every audio flag; 63 entries of
  1175 still unverified, each with the reason. Three `aeta` expiries remain (the
  original-trilogy novelizations, 2027-02-02); verify fails on purpose when one
  passes unreviewed.
- `data/forthcoming.json` — 67 staged records: announced releases, and published
  works no source dates in-universe. Next release: Twin Crossroads 2027-04-06.
  Test 25 fails if a record stays here after its title is catalogued.
- `sw-legends.html` — standalone build. **Never hand-edit** (suite-enforced).

## Iron workflow

Edit sources only · rewrite data files by slicing at `window.SWXXX = ` and
re-serializing with `JSON.stringify(obj, null, 1)` · `npm test` green ·
`node scripts/verify.js` green · commit each coherent unit (`git commit -F
file`, never backticks in heredocs) · **push after
every commit** · `npm run package` and hand Alex the bundle · update the state
doc, `RECOVERY.md` and `STATE.json` in the Project last.

## Start every session

```bash
node scripts/session-check.js <STATE.json from the Project>   # reclaim detector
node scripts/verify.js && npm test && node scripts/linkcheck.js
```

**And render the app in a real browser** (Playwright is available; sw.js 404
in console is expected — the service worker was never mirrored). Data checks
cannot see clipping, dead controls, or a search box wired to nothing.

## The appliers — all refuse bad input

place-apply (coordinates; near-duplicate guard; legends/canon name collisions
allowed only for deliberate splits) · prose-apply (notes+works; findings for a
split name carry `cont`) · entry-apply (chronological insertion; era/year
gates) · syn-apply (synopses 90–210, fetched source + basis, logs to
data/syn-verify.log — RECONSTRUCTED at audit-23) · source-apply (sourcebooks) ·
alias-apply (aliases AND citation rewrites) · audio-apply (evidence discipline;
negatives need two independent catalogues) · lane-apply (hyperlanes are
ordered charted worlds, never coordinates) · path-apply (blurbs and stop
notes; a why may keep its voice but not a false fact — NEW at audit-24) ·
patch-quiz · reorder (re-dating in place breaks chronology; both it and
entry-apply place an existing item by its span START) · mirror-bundle (manifest-driven pack/unpack/check
— RECONSTRUCTED; the old one silently packed 19 of 28 scripts, which is how
the 66-check suite died) · atlas-rebuild (--write after restore; --strip for
the mirror) · kindcheck / quizcheck / stemcheck / leakcheck (measurements and
adjudicated allowlists).

## Lessons that survived nine reclaims — do not relearn

- **A mirror that packs a subset while looking complete is how tools die.**
  mirror-bundle now packs from a manifest and its `check` fails on a missing
  tracked file. The 66-check suite, package.json, syn-apply and the
  weak-claims lists were lost this way; test/run.js is a 31-check
  reconstruction of a 66-check original — grow it back.
- **A deliverable that lives only in one chat is not delivered.** Bundles go
  to Alex as files, every substantial run.
- **Wookieepedia 402s can last a whole session.** starwarsbooks.info and
  tlbranson.com mirror infobox timeline years; jedipedia Quellen (German —
  translate region names BY HAND: Mittlerer Rand = Mid Rim) carries printed
  page numbers that defeat the Essential Atlas trap; archivum has NO Legends
  pages; PRH/FFG/publisher pages date releases.
- **Announcements are not publications** (Friends Like These was announced
  2016, shipped 2017) and **digital reissue dates are not recording dates**
  (Random House's 2007-02-2x bulk reissues; Way of the Apprentice's 2010
  digital is the 2002 same-day cassette recording — orig stands).
- **works means DOCUMENTED IN.** Mentioned only / Picture only / Indirect
  mention do not qualify — that bar caught Kiffu citing a sister-world story.
- **A name is not an identity**: key on (name, grid) — two Junctions, two
  Ossiathoras — and now on (name, continuity view) for splits like Anaxes.
- **An adversarial pass must be adjudicated, not accepted** — audit-23's
  reviewers were right seven times and wrong once; audit-24's were wrong five
  times out of fifty, twice by reporting an *absence* on one wiki as proof.
- **A mention is annotated, never deleted.** `<Title> (mentioned)` is the
  house style; emptying a `works` array turns a useful trail into a bare
  positive claim.
- **A check that produces output is not a check that works. A gate nobody can
  make green is a gate somebody turns off** — leakcheck (296 stem leaks) is a
  measurement for exactly that reason.
- **Never fuzzy-match titles.** Aliases and rule-based transforms only; the
  suite asserts 916/916 citation resolution and zero is the only acceptable
  miss count.

## Where things stand after audit-24 (2026-09-08)

Everything green: `verify.js` clean, **31/31** suite, linkcheck **916/916**,
coordinates 575/575 with two deliberate index overrides (Tython,
Anaxes-legends), kindcheck 0 open, index coverage 0 uncovered, browser pass
clean in both editions.

Audit-24 was a *population* pass where audit-23 sampled:

- **306 of 621 gazetteer records** (Aakaash..Kirdo III) adversarially
  reviewed — 229 confirmed, **33 defects repaired**, 44 weak recorded, **2
  reviewers overruled**. Records after Kiros are *not yet audited*.
- **All 195 path stops and 20 blurbs**, never checked before — **17 defects**,
  14 repaired, 3 reviewers overruled.
- `data/weak-claims.json` **regenerated** (44 records) after the audit-22 list
  died in reclaim #9. It states its own coverage limit, and the suite asserts
  that it still does.

Two new gates: **`path-apply.js`** (paths were the only data file without one)
and **`leakcheck.js`** (296 sibling-answer stem leaks — a measurement, not a
gate). The suite grew 24 → 31.

Two bugs found by doing the work rather than by checking for them: the
**Namadii Corridor** listed two of its own stops as uncharted, and the
**insertion rule** shared by `entry-apply` and `reorder` buried a 980 BBY
entry behind twenty-two spans because it only ever compared single-year
entries. Both fixed, both now gated.

## 2026-11-18: rebuilt from the Project

The local copy was lost, and the Project backups turned out to stop at
audit-24 (2026-09-08). Any work after that date that was not backed up is gone.
The repo was rebuilt from the backups and re-rooted at one new commit. Since
then:

- **Browser pass, both editions, all nine views:** clean. The only console
  errors were Google Fonts (no network in the sandbox) and the missing PWA
  files.
- **PWA files recreated** (they had never been backed up): `sw.js`
  (network-first, so an online reader never gets a stale catalogue),
  `manifest.webmanifest`, and `scripts/make-icons.py`, which regenerates the
  icons so binary files never need backing up. Tested: the worker installs,
  caches the shell, and the app reloads fully offline. `sw.js` and the
  manifest are now in the script bundle.
- **Audio expiries resolved:** the Isard's Revenge and Starfighters of Adumar
  re-records shipped on 2026-11-10 as announced (Audible ASINs B0GN75YCQG,
  B0GN6SNLCM), so both are `elc` now and `aeta` is cleared. `verify.js` is
  fully green again. Choices of One (2026-11-24) is next.
- **`RECOVERY.md` rewritten** with current counts and the new first rule:
  every session ends by updating the Project backups.

## Audit-25: the gazetteer's second half (2026-11-18)

Every record from Kiros to Zygerria (305) had one adversarial pass, so all
621 records have now been checked once. Batches 07-08 were done by hand;
09-13 were fanned out to five research agents working from
`data/audit-25/BRIEF.md`, and every finding was reviewed by hand
(`review.js`) and merged with overrules (`adjudicate.js`) before
`prose-apply --revisit`. Everything is in `data/audit-25/`.

- **About 90 records repaired.** The commonest defect by far: Legends-only
  facts sitting unlabelled on `cont:"both"` records (about 40). Then
  mention-only citations (now annotated), and outright errors (Otor's Hub
  is a station, Ord Mantell's line is not in the medbay, Uba, Thustra,
  Teth, Wayland's storehouse, Virgillia's canon-only civil war...).
- **Five reviewers overruled** (Nacon, Rendili, Virgillia, Ukio, Tibrin).
  Agents were right far more often than not,
  but they still need adjudicating: one called a catalogue row "not a
  real title", one trusted a single source that cites its own rebuttal.
- `data/weak-claims.json` now holds **132** weak records and says the
  whole file has been covered once.
- **Catalogue gap found:** no row for IDW *Star Wars Adventures* (2017),
  so Tibrin and Marquinn cannot cite their only canon appearances.
- **New lesson:** annotating a citation that resolves through an alias
  breaks it, because aliases match exact text. Add an alias for the
  annotated form (aliases 91 -> 94).
- **Not done:** the 132 weak records are unconfirmed, not refuted. A
  second pass when Wookieepedia answers reliably would settle many.

## Audit-26: the sourcebook shelf (2026-11-18)

All 229 sourcebooks had one adversarial pass, fanned out to five agents
under `data/audit-26/BRIEF.md` and hand-adjudicated. **No publication year
or publisher was shown wrong**; the earlier sample's date defect had
already been fixed. 186 confirmed, 24 changed (synopses, notes, one
continuity), 111 weak in the new `data/source-weak.json`.

- **New tools:** `scripts/source-patch.js` (field-level corrections that
  go back through source-apply, refuse title changes and restore the
  file if an id moves; an unchanged round trip is byte-identical) and
  `scripts/source-weak-add.js`. Corrections log to
  `data/source-verify.log`.
- **Real corrections:** the Millennium Falcon Owners' Workshop Manual
  (2018) is canon, not Legends; Crisis on Cloud City's deck is 84 cards;
  Classic Adventures Vol. 4 reprints Adventure Journal material; three
  authorless or plotless West End adventures now carry plot and author.
- **Year disputes logged, years NOT changed:** Friends Like These (2017
  by audit-23's choice vs 8 Dec 2016 on Wookieepedia and Wikipedia,
  FLAGGED FOR ALEX), Galaxy Guide 10 (1993/1994), Operation: Elrood
  (1996/1997), Classic Campaigns (1994/1995), Instant Adventures,
  Galaxy Guides 3, 4 and 12.
- **Overruled:** Rise and Fall of the Galactic Empire ("in-world" is
  ambiguous, so neither reading is asserted).
- **Open:** Star Wars Live-Action Adventures carries system d6 while its
  note says null; source-patch cannot change `system` by design.
- **Test 23** guards the new ledger (suite 31 -> 32). A second test
  (does a note silently contradict its year?) was written and REMOVED:
  its word-list exemptions missed the very case it was for and flagged
  two legitimate edition notes. Do not bring it back as a regex.
- FFG's site now redirects every product page to its homepage;
  penguin.com.au, insighteditions.com and youtini.com load reliably.

## Audit-27: the quiz factual pass (2026-11-18)

All 3,540 questions had one adversarial pass, fanned out to eight agents
under `data/audit-27/BRIEF.md` (copied from `/home/claude/audit27`), each
batch hand-reviewed with `review.js` before `patch-quiz` applied it.
**78 questions fixed** (wrong keys, false stems, near-true distractors,
one truncated key, one stem that leaned on its neighbour); every fix is
in `data/quiz-verify.log` with its source. 2,757 confirmed against a
fetched page, 716 unverified (the pages did not cover the detail; mostly
"what does the work argue" questions and small facts), 117 doubts in
`data/audit-27/part-N/weak.json`. There is no quiz weak ledger yet: the
doubts live only there.

- **Part 1's first pass rated OKs from memory** (26 fetches for 450
  questions). Its 8 fixes stand, but the bank set was re-run under the
  stricter standard as `part-1b` (Sonnet): 429 OK, 21 unverified, no new
  fixes. Part 6 admits nine OKs lean partly on memory; they are named in
  its commit message.
- **Thinnest fixes:** princessscoundrel[3] (C-3PO officiates; TV Tropes
  only), talesgalaxysedge[7] (Yoda; one cited article title),
  trialsjedi[5] (a truncated key completed as "offensive").
- **Overruled:** agentschaos1[1] (part 5): an absence from a plot summary
  is not proof the keyed answer is wrong.
- **Catalogue error found by the quiz pass:** Riptide was dated 44 ABY;
  two sources give 41 ABY. Re-dated and reordered after Crosscurrent.
- **Leaks:** four fixes named a sibling question's answer; three were
  reworded back ("the castaways", "his mentor", "his attack"), and
  hrquesthidden[3] was kept because the stand-alone rule outranks the
  leak measure. leakcheck sits at 298 against a ceiling of 300: the next
  stem rewrite that names a sibling answer will need the same care.
- **Doubts worth a human look first:** ultimatesw[1] (archivum says the
  book is chronological, which would make the key wrong), battlescars[8],
  booksith[8], unioncomic[4] (Luke's best man), scourge[3-4] (Tempest vs
  Scourge spice), eov2[7] ("occupied" Coruscant), twilightcompany[4]
  (logistics vs economics).
- **Sources:** Wookieepedia often fails with client errors; the
  starwars.archivum.wiki mirror, Wikipedia and TV Tropes load reliably.

## Audit-28: settling the quiz doubts (2026-11-19)

The 119 distinct questions audit-27 had doubts about went to three
Sonnet agents under `data/audit-28/BRIEF.md`, told to go to the
specific character or event page rather than the book summary. Every
batch was hand-reviewed with audit-27's `review.js` before `patch-quiz`.
**54 fixed, 52 confirmed, 13 still unverified**; 38 residual doubts in
`data/audit-28/part-N/weak.json` (now in the script bundle, with
audit-27's).

- **The commonest defect was a fact borrowed from the next book in the
  series:** Jaina and Jag's wedding and Vestara's betrayal (Apocalypse,
  not Ascension), Ben's investigation of Mara's death (Inferno, not
  Fury), Lok and Xesh's alliance (Prisoner of Bogan, not Force Storm),
  Norra's husband (Life Debt, not Aftermath), the Vagabond reveal
  (Tyrant's Test), the Nal Hutta reprisal (after Jedi Eclipse). Worth
  checking for in any bank that belongs to a series.
- **Catalogue error found:** Force Storm, Prisoner of Bogan and Force War
  were dated 36,453 / 36,452 / 36,451 BBY. 36,453 BBY is only the Tho
  Yor arrival in the first issue's opening pages; the arcs are set in
  25,793 / 25,793 / 25,792 BBY. Re-dated and reordered.
- **Audit-27's one overrule was reversed:** agentschaos1[1] now keys
  Reck Desh. The first agent had only an absence; this pass had
  positive evidence. Rejecting a thin claim was right, and so is
  accepting a sourced one later.
- **Reviewer fixes on top of the agents':** battlescars[6] carried the
  same false Purge Trooper premise; fallsith[5] was rewritten a second
  time (to Ooroo's cyanogen gas at Kirrek) because the agent's version
  gave away two sibling answers. Six other rewrites named sibling
  answers and were reworded back. Leakcheck ends at 297.
- **Open, worth a human look:** hrquesthidden[2-3] (no source puts the
  Path of the Open Hand in Quest for the Hidden City), lastofthejedi[7]
  (Mon Mothma), unioncomic[4] (Luke's best man), visionfuture[4],
  crucible[9].
- The *Dawn of the Jedi* umbrella entry and its three arcs are both in
  the catalogue, so the series is listed twice. That predates this
  audit and was left alone.

## Audit-29: second pass on the unverified quiz questions (2026-11-19)

The 610 questions audit-27 left UNVERIFIED (minus those audit-28 had
settled) went to six Sonnet agents under `data/audit-29/BRIEF.md`, told
to find a page for the specific detail and to watch for facts borrowed
from another book in the series. Four agents hit WebFetch's hourly
limit; the 196 questions they never reached went to three rerun agents
told to wait out the limit (`rerun-N`). Every batch was hand-reviewed.
**388 confirmed, 32 fixed (28 by agents, 4 by the reviewer), 194 still
unverified.** The residue is mostly interpretive ("what does the novel
argue"); those are listed per batch in `data/audit-29/*/weak.json`.

- **Notable fixes:** the Imperial Handbook's foreword is Palpatine's
  (the old Palpatine distractor was the true answer); Vader's Quest
  credited the Emperor's "son of Skywalker" line to Vader; Life Debt's
  key "That she is the mask" was nonsense; Luminara's sand-swirl vs
  Barriss's acrobatics on Ansion; Oron Kira, not Galia, holds Onderon's
  throne; Nick Rostu was Mace's aide, not Luke's; Ro ends in isolation.
- **Reviewer overrides of agent fixes:** the Essential Atlas key (the
  agent swapped one incomplete region list for another; now "Concentric
  regions, from the Deep Core out to the Unknown Regions").
- **Leaks:** five agent rewrites named sibling answers and were reworded
  back. Leakcheck ends at 297 of 300.
- **Open side questions:** `imperialhandbook` is filed Legends but the
  book is the 2015 Becker & Mayer handbook (canon by the archive's own
  date rule? unchecked); `cloakdeception[8]` asks about Maul's ship but
  Maul does not appear in Cloak of Deception; possibly-wrong keys
  balancepoint[9], riptide[6], deathstar[2] (Lemelisk is "mentioned
  only" in the 2007 novel), darkempire[8], hrquesthidden[8].
- **Tooling note:** the `doubts` field for UNVERIFIED items was empty
  because audit-27's agents wrote no finding for them; harmless.

## Audit-30: GitHub, the open questions, half the weak gazetteer (2026-11-30)

The archive moved to `QuiGonAlex/holocron` (private, GitHub Pages from
`main`): `.nojekyll`, a README, a checks workflow, and tests 26-30 (suite
39). Four Sonnet agents; two were partly blocked because WebFetch
permission prompts went unanswered (see below).

- **Choices of One** shipped 2026-11-24 as announced: now `elc`.
- **IDW Star Wars Adventures** catalogued (535 entries); Tibrin and
  Marquinn cite its issues.
- **Gazetteer:** the second half of the weak list (gaz-2, Nirauan..
  Zeltros) re-checked: 14 corrected, 29 cleared, ledger 132 -> 103. The
  first half (gaz-1) did NOT run; its fetches were refused. Rerun it.
- **Quiz:** 9 more fixes on the questions audits 27-29 left open.
- **Friends Like These is now 2016** (overturns audit-23's 2017): FFG
  promised Q4 2016, Bell of Lost Souls had it "on shelves now" on 11 Dec
  2016, three references give 8 Dec 2016. 2017 came from a retailer
  catalogue and January reviews, which postdate release.
- **Settled without change:** The Imperial Handbook is Legends (the
  publisher applied the label); Twin Crossroads is 2027-04-06.
- **Still Alex's:** Hiding from the Dark (Wikipedia c. 1 ABY and youtini
  0 ABY now lean Age of Rebellion; evidence in forthcoming.json); Live-
  Action Adventures' `system` (the research says its own simplified
  rules, i.e. null; source-patch cannot set `system` by design).
- **forthcoming.json** gained 11 records from a release sweep, including
  two canon books from before the September backup that were never
  staged (Legacy by Madeleine Roux, The Fall of Kylo Ren). Each says its
  fields are unresearched.

**gaz-1 rerun (2026-11-30).** The blocked half (Alvadorjia..Nevarro, 66
records) ran with search-first fetching: notes 9 true, 9 partly, 48
unverified; 9 records corrected (Chazwa, Kothlis, Makem Te, Milvayne,
Mimban, Mokivj, Monsua Nebula, Nelvaan, Nevarro). The reviewer narrowed
one agent rewrite (Nelvaan's "ritual" was unsupported). 13 records come
off the weak ledger (103 -> 90). Kothlis left the kindcheck allowlist,
since its note no longer says "station". Makem Te's 10% is the least
certain change: archivum does not say which continuity it belongs to.

## Audit-31: catalogue the autumn releases (2026-11-30)

Two Sonnet agents researched the staged releases under
`data/audit-31/BRIEF.md`; every proposal hand-checked.

- **Catalogued (539 entries):** The Fall of Kylo Ren (Marvel, 5 issues,
  34–35 ABY), Rogue One: Chirrut & Baze and Rogue One: Darth Vader
  (Marvel one-shots, 1 BBY), The Bad Batch: Rogue Agents (Dark Horse,
  20 BBY). The agent filed the one-shots under Reign of the Empire,
  youtini's era scheme; at 1 BBY they belong in this archive's Age of
  Rebellion (5 BBY–4 ABY). Years for the one-shots and Rogue Agents rest
  on youtini (plus jedi-bibliothek for Chirrut & Baze).
- **Not catalogued, staged with findings:** Galactic Racer (no source
  gives a year; the developers avoid one), Smugglers & Scoundrels
  (Papercutz; three release dates in sources), Galactic Tales of Terror
  (a reprint omnibus of three Cavan Scott anthologies that are not
  themselves catalogued; decision for Alex). The Marvel Book of Boba
  Fett is an adaptation and was dropped.
- **Lesson: a staged record was already catalogued.** Roux's Legacy has
  been `c-legacy` all along. The audit-30 sweep listed it as missing;
  test 25 then flagged the clash, and renaming the record to dodge the
  Legends comics also dodged the canon entry. When test 25 fires, check
  BOTH editions before renaming.

## Audit-32: Alex's three calls (2026-11-30)

- **Hiding from the Dark catalogued** ("use the resources"): canon Age of
  Rebellion, c. 0-1 ABY (youtini 0, Wikipedia c. 1, HoloFiles 0-4 ABY);
  starwarsbooks.info's 19 BBY-4 ABY is an era placeholder and was not
  followed. Audio orig: PRH lists the unabridged Listening Library
  download released the same day as the book.
- **Galactic Tales of Terror** ("whichever is more commonly accepted"):
  guides list the originals, so the three Dark Horse anthologies were
  catalogued and the omnibus was not. My brief named the wrong books
  (Vader's Castle); the agent corrected it from the publisher. Rancor Pit
  3-4 ABY; Death Star 35 ABY (youtini only, low confidence); Nightlands
  carries its 26 BBY-35 ABY span. Entries 543.
- **Sourcebooks** ("Saga Edition readily available and referenced"):
  Saga Edition now has its own shelf (`wotc-saga`, 15 books) apart from
  d20 (21). Books may carry `eras` (with `erasrc`), gated by source-apply
  and test 33 (suite 42); the Timeline shows "Sourcebooks for this era"
  chips that open the book. 16 WotC books are mapped, high or medium
  confidence only; 13 low-confidence mappings were left out, including
  two that only say "all three major eras". Not added, by the same rule
  that left out the d20 Gamemaster Screen: the Saga Gamemaster Screen
  (2008), Galaxy Tiles, and the web columns (Jedi Counseling, Message to
  Spacers, Strategy Showcase). Live-Action Adventures' system is now
  empty.

## Audit-33: West End and Fantasy Flight books linked to eras (2026-12-26)

The 148 West End Games and Fantasy Flight books were judged one by one,
without agents; `data/audit-33/build.js` holds every decision with its basis.
**95 mapped, 53 left out**, each with a reason in `unmapped.json`. Test 34
(suite 43) requires every book on those shelves to have one or the other.

- **Rule:** map a book when its story, its tie-in or a dated timeline fixes
  the period. "Rebels against the Empire" is NOT enough: the archive's
  Legends Rebellion era starts at Yavin. Species, gear and character
  catalogues stay out even where a timeline dates their framing.
- **Best new source:** starwarstimeline.net (EraofRebellion.htm,
  Newrepublic.htm) dates West End books directly. WebFetch reads it in
  100,000-character parts, so use `offset`. Wookieepedia pages answer to
  WebSearch when WebFetch fails, and carry an explicit era tag.
- **Fantasy Flight:** the publisher sets Edge of the Empire just after the
  first Death Star falls and says the three core lines share one period.
  Books in those lines inherit it; for 31 canon books that is the line's
  setting and not a date for the book (confidence medium). The three
  cross-line compendia are left out.
- **Corporate Sector Sourcebook left out on purpose:** its source novels are
  2 BBY here, but the timeline lists the book at 10 ABY.
- **Not dated, not refuted:** 19 West End adventures (Starfall, Black Ice,
  Strike Force: Shantipole, Mission to Lianna, Supernova...). Their
  Wookieepedia era tags would settle most of them.
- `source-patch.js` can now set `eras` and `erasrc`, only together.
- **App:** an era with more than 8 books folds them, grouped by shelf line;
  Saga Edition stays outside the fold. Two older phone bugs fixed: titles fell
  into the checkbox column, and the view tabs pushed the page 369px too wide.
- `STATE.json` said 27 scripts while the repo had 28, so session-check cried
  reclaim on an intact repo. Corrected.
- **The script bundle omitted `data/audit-33`**, which test 34 reads, while
  `mirror-bundle check` reported a match: it only compares what the manifest
  lists. Found by rehearsing a restore from the mirrors alone. When a test
  starts reading a new data file, add the file to the manifest and rehearse.

## Audit-34: agents of three tiers (2026-12-26)

Alex asked for agents of different tiers. Haiku did mechanical text work,
Sonnet research and tests, Opus the app review; every result was reviewed
by hand. Evidence is in `data/audit-34/`.

- **The app could lose reading progress in seven ways**, all reproduced in a
  browser: loading any unrelated JSON file wiped both editions; two open tabs
  overwrote each other; editing from the Map discarded earlier edits; one
  malformed import left the app blank for good; sync dropped unconfirmed
  changes; the service worker cached the sync answer; cover search wrote into
  the wrong edition. Twenty more controls were wrong or dead (the Map could
  not be dragged at all). All 27 are fixed (the last, two devices on
  one sync host, in audit 35).
- **Choices made, Alex may reverse:** the toolbar is not pinned on phones;
  every view is remembered on reload.
- **`npm run test:browser`** runs the 38 browser checks. Run it after any
  change to index.html or sw.js. The node suite went 43 -> 67.
- **Synopses:** the 53 over-long ones were cut with `syn-trim.js`, which
  refuses any word the original lacked. That is not enough by itself: one cut
  moved "still in the shadows" from Sidious to Gunray using only original
  words. Read every trim against its original.
- **Notes readers see** no longer hold catalogue housekeeping (121 sourcebook
  notes, 9 entries; test 53). The reasoning is in `source-verify.log`.
- **West End adventures:** Black Ice is 0 ABY. The other 18 had two passes;
  Archivum's pages are mostly placeholders and Wookieepedia did not answer.
- **Catalogue gaps filled.** Two agents listed 58 canon and 109 Legends works
  the archive lacked; fourteen more researched them, each capped at 20 web calls
  a pass. 543 -> 691 entries. Evidence sits with each batch
  (`add-*.json`). Works with no sourced year wait in `forthcoming.json`; four
  with no sourced plot are in `gaps-open.json`.
- **Most new comic years rest on one source**, Wikipedia's comics list, read
  through a page summarizer. Second sources are named in the evidence where
  one was found. Disagreements are written into the entry's note.
- **Rules used for years:** a story told in flashback is filed on its frame if
  the frame is the setting of the book; a work a source places between two films
  gets the span between them; sources that disagree are shown as a range or
  named in the note.
- **Re-dated:** Defy the Storm, Temptation of the Force and Trials of the Jedi,
  229 -> 228 BBY (youtini and Wikipedia's list agree). Four year ranges typed
  with a hyphen were being read as single years; they now use an en dash.
- **Guidebooks:** five more West End books have an era. 48 stay unmapped, most
  of them rules or multi-era books. starwarstimeline.net's West End page lists
  all of them but dates none; do not try it again.
- **Held for Alex** (`gaps-held.json`): adaptations, manga, LEGO, parody and
  web comics, lighter games; canon Choose Your Destiny and the Krrsantan
  reprint. A new canon era is needed for the Starfighter film (c. 40 ABY).
- **Tools:** `entry-count.js` updates the asserted totals; new books go in as
  `unverified` and `audio-apply.js` sets the status from evidence.

## Next, in priority order

1. **Audit-34 leftovers:** give single-source comic years a second source;
   settle the audiobook status of the 22 new `unverified` books; date the staged
   works. The 18 undated West End adventures need the books themselves.
2. ~~Sourcebooks full pass~~ done at audit-26. The 111 weak records are
   the residue: unconfirmed details and month-level date splits.
3. ~~Quiz factual pass~~ done at audit-27, doubts settled at audit-28,
   unverified given a second pass at audit-29. What is left (194, mostly
   interpretive) wants a human reader or the books themselves, not more
   web fetches.
4. ~~Flow node prose~~ done (audit-28 side task): labels and edge
   labels checked against the catalogue's own spans. Fixed: the Lost
   Tribe edge came from KOTOR and called the Omen a "sleeper ship" (it
   now comes from Tales of the Jedi: "the Omen, stranded on Kesh");
   "a century of quiet" became "half a century" (the High Republic node
   ends 200 BBY, the Acolyte node starts c. 150 BBY); Dynasty of Evil and
   the four canon Thrawn novels were each counted in two nodes. The
   matcher gained `notIds`, test 24 asserts one node per entry (suite
   32 -> 33), and same-row edge labels are drawn above the row because
   the nodes were painting over them.
5. ~~*Hiding from the Dark*~~ done at audit-32. Next release: Twin
   Crossroads (2027-04-06). Done 2026-11-18: *Edge of the Abyss* (6 BBY,
   Reign of the Empire, `orig`, January LaVoy) and *Star Pilots*, which
   went on the sourcebook shelf beside Kempshall's other in-universe
   histories, not into the timeline as the old note guessed (new
   `scripts/source-add.js`, gated through source-apply). Done 2026-11-30:
   IDW *Star Wars Adventures* (canon, filed like *Forces of Destiny*: Age
   of Rebellion, year a dash, since each story is dated on its own); Tibrin
   and Marquinn now cite issues #4-5 and #14.
6. ~~Grow `test/run.js` toward the lost 66~~ done: 67, plus 38 browser checks.
7. **User progress** — `user-data.js` is still a stub; Alex can export his
   real one from the app if his browser still holds it.
8. **`aeta` expiries**: the X-Wing pair and Choices of One are done (Choices
   of One shipped 2026-11-24 as announced: Audible B0HC2PFGGK, Marc
   Thompson, 15 h 38 min, now `elc`). The three original-trilogy
   novelizations are due 2027-02-02.
9. Opportunistically: drive leakcheck's 298 down; the other Legends comic runs at arc level.

## Audit 35 (28 December 2026)

- **Sync now merges value by value.** `USER.at` in the layer holds when each
  tick, level and field last changed; the later change wins, on every device
  and in every tab. The first attempt (9ddd445, live for some hours) compared
  whole copies against a remembered base. An independent review reproduced 20
  faults in it and the older code: overlapping saves, lost answers, a full
  disk, two tabs, and unfamiliar host data could each lose ticks or notes.
  All are fixed. A level never falls when copies merge. Only an edit made by
  the old app version on another device, after this one, can lose out.
- **`npm run test:sync`** (about ten minutes) holds the review's checks and a
  fuzz test: three devices on a host that delays, drops, refuses and serves old
  copies must end up equal to what their readers last did. Run it after any
  change to sync. `test:browser` stays the quick one.
- **Older entries re-checked.** Twelve agents compared the 543 entries from
  before audit 34 with sources; two more rounds covered open synopses and
  everything added since. 97 entries got a new year and 96 a new synopsis: some
  told the wrong plot, more gave the ending away. The commonest year fault was a
  series span standing in for one book.
- **When a year changes:** two sources must agree against ours, or the entry
  shows the range they give. Differences resting on one source are left alone
  (Clone Wars novels: ours use halves, the lists whole years).
- **Synopses do not give the ending away.** Now a rule for old and new alike.
- **206 works added, 691 -> 897.** The arcs of nine long Dark Horse series have
  their own rows beside the series row; the rest are books, comics and audio
  originals. 50 books joined the shelf (230 -> 280); the Saga Edition line is
  complete against Wikipedia's product list.
- **Found but not added:** works with no sourced year or plot are in
  `data/forthcoming.json`. Retellings and LEGO films were left out until Alex
  decided; he said yes on 29 December (audit 36).
- **Still open:** ~~213 synopses with no plot page read~~ done at audit 37; 39
  audiobook statuses; places the gazetteer lacks (Aargonar in Legends, Vodran,
  Artorias, Corbos and others in the round-2 files); doubts to follow up: Mace
  Windu (2017), Legacy: Loyalties, Rebel Mission to Ord Mantell, Assault at
  Selonia, Vow of Justice's year.
- **Evidence:** `redated*.json`, `syn-fixes*.json`, `add-*.json`, `arcs.json`,
  `shelf-*.json`, and every agent's findings in `round-2/`. Agents read pages
  through a summarizer, so their quoted words are often paraphrase.
- **Agents:** 12 to 16 at once share one hourly fetch limit; 40 to 45 fetches
  each and one wait worked. Some sites ask Alex for permission and block the
  agent until he answers: tell agents to use another site.

## Audit 36 (29 December 2026): versions behind a tab, and a ninth era

Alex's answer: add retellings and other versions, with "a tab or something the
user selects", and add the era for *Starfighter*.

- **The tab** sits under Legends/Canon: Main story, Retellings, Other timelines,
  Everything. It applies to Timeline, Series, A–Z and Audiobooks. Reading paths,
  Flow and Map always use the main story. The choice is saved with the other
  view settings. Search says when another tab holds matches.
- **Fields on an entry:** `lay` is `retelling` or `other`; no `lay` means main
  story. `of` lists the ids it retells or plays on, in either edition. `form` is
  the label ("Junior novelization"). `entry-apply.js` checks all three.
- **Rules.** A retelling takes year and era from its original. A work outside
  the timelines has a dash for its year and is filed by the era it plays in.
  Adult film novelizations stay in the main story and only gain `of`. A series
  outside both timelines stays in the edition where it began.
- **278 works added, 897 -> 1175:** Legends 617 main, 98 retellings, 66 other;
  Canon 281 main, 92 retellings, 21 other. Three older entries moved out
  of the main story: *Infinities*, *Visions* and the film radio dramas. Beyond
  what Alex listed, the same agents found games of the films, parody specials,
  photo comics, Shakespeare plays and what-if game levels; these are in too.
- **New canon era "New Jedi Order"**, the name on StarWars.com/eras. No source
  gives it a start year; "35+ ABY" only means after the previous era. It has no
  entries yet, so `soon` on the era lists announced works without a tick box:
  *Starfighter* (28 May 2027) and its novel (22 June 2027). `verify.js` fails
  once one is past due: move it to an entry then.
- **Held:** the French junior novel of The Mandalorian season 3 and Fred Jawa
  (no plot read), *Star Wars Detours* (never released).
- **Rebuild:** `sh data/audit-36/run.sh`, then `entry-apply.js add-1.json`,
  `entry-count.js`, `audio.js`, `audio-apply.js audio-1.json --override`. Hand
  decisions are in `decide.py`; the agents' findings in `research/`.
- **Second reading.** Nine more agents compared every new entry with a page the
  first round had not used: 220 agreed, 31 were wrong and 27 could not be
  confirmed. `fixes.js` holds the corrections made from that, after a hand
  review: wrong credits (the Solo comic's artist, *Blue Harvest*'s writer),
  endings given away, claims no page supports. *Shadows of the Empire* (comic)
  moved to the main story, since it tells its own. Findings: `check/`.
- **Audiobooks:** `audio-2.json` settled 25 statuses, older ones included; 63 are
  still open. One publisher page without audio is not proof that none exists.
- **Rebuild, last steps:** `fixes.js`, `audio2.js`, `audio-apply.js audio-2.json
  --override`.
- **Fetch limit:** it resets on the full UTC hour. A round started late in an
  hour opened almost no pages; the same round at 07:00 read about 400.
- **Doubts left:** the gags from *Star Wars Tales* #16 and #20 have titles and
  plots from one wiki only; *Problem Solvers* may be set two years after Endor.

## Audit 37 (29 December 2026): the stories go on the map

486 of the 898 main-story works stood nowhere on the Map: only places cited
works, and nobody had gone the other way. 28 agent batches read plot pages for
571 entries and answered two questions at once: where does it happen, and is
our synopsis right?

- **`at` on a place** lists the ids of stories set there, from a page that
  describes the story. `works` still documents the place. Ids, not titles, so
  same-named works and the two editions cannot mix. 707 placements, 402 works;
  93 main-story works remain unplaced (13 of them reference books). Verify
  checks every id; `scripts/at-apply.js` applies findings, `names.json` holds
  the hand decisions on names.
- **198 worlds joined the gazetteer, 621 -> 819**, promoted from the atlas, so
  every square, region and sector is the official index's. Their notes say what
  happens there and come from the same findings; they are NOT adversarially
  reviewed (`v` is absent). Worlds the index lacks are not placed, whatever a
  story says: 77 names, printed by `at-apply.js --dry`.
- **App:** an open entry shows "On the map" with its worlds; each jumps to the
  Map. A world lists its stories in timeline order.
- **Fault fixed:** citations of *The Clone Wars* series also credited the 2008
  film and, in Legends, the film's novelization with some 40 worlds each. Lehon
  and Rakata Prime were one world twice.
- **Synopses:** the 213 open ones are done but for 6 with no plot page. 66
  entries changed: 27 gave away the ending, the rest had something wrong; a few
  were fixed by hand. Left alone on purpose: *Princess... Warrior* and *Boba
  Fett Is Dead*, where the publisher supports the old text.
- **Years:** The Savage Heart is 0 ABY, straight after Yavin, and moved to the
  Rebellion era. Target Vader and Tales from the Empire now show ranges.
- **Doubts left:** Purgatory (3,960 or about 3,860 BBY), Secrets of the Jedi
  (39–22 or 20 BBY), The Cavern of Screaming Skulls and its series (23 or 22
  BBY), Roons Sewell (0 or 1 BBY). One source each, so unchanged.
- **Rebuild order:** `places.py`, `place-apply.js places.json`, `sides.js`,
  `at-apply.js data/audit-37`, `syn.py`, `syn-apply.js syn-1.json`,
  `redate.js`, then `reorder.js` for the two ranges.
- **Agents:** three stopped on a site that asks for permission; stop such an
  agent, keep its `out.json`, and give the rest to a new one.
