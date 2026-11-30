# Gazetteer weak-record second pass (audit-30)

You are adversarially fact-checking records from a Star Wars gazetteer (Legends and Canon). Your job is to try to REFUTE each record's prose and citations against real, fetched sources, and report what you find. You do NOT edit any repository file. You only write your two output files.

## This is a SECOND pass
Every record here was already checked once and left WEAK: nothing was
refuted, but a claim or citation could not be confirmed (often because
Wookieepedia was unreachable). Each record carries `earlier_doubt` and
`earlier_source`: what the first reviewer could not confirm, and where
it looked. Go straight to that gap. Your aim is to CONFIRM (verdict
TRUE/OK, and leave it off weak.json) or REFUTE (fix it) the specific
doubt. A record whose only gap is that the world exists only as an
index line with no article anywhere is fine as it is: say so in a
weak.json entry and move on quickly.

WebFetch has an hourly rate limit. If you hit it, wait for the reset
(`sleep 600` in the shell, then retry) rather than marking records
UNVERIFIED for lack of fetches.

## Input
`records.json` in your folder: an array of records. Fields:
- `n` name, `cont` continuity (legends | canon | both), `g` grid square, `r` region, `k` kind, `sec` sector, `src` the page the record was built from
- `note`: the prose claim to check
- `works`: citations. `works` means "this world is DOCUMENTED IN this work": shown on screen, visited, or described in a reference book. A work that only MENTIONS the place, shows it only on a map/screen/poster/Aurebesh, or only in a picture does NOT qualify. A citation already ending "(mentioned)" or "(background)" is already annotated and fine.
- Coordinates (`g`, `r`, `sec`) come from the official index and are NOT your job. Do not report on them.

## Sources, in order of preference
- Canon: `https://starwars.archivum.wiki/article/<Name>` (a Wookieepedia mirror; its Appearances list carries annotations like "(Mentioned only)", "(First appearance)", "(Picture only)", "(In flashback(s))"). Some pages are placeholders saying "We're preparing this article"; then try other sources.
- Legends: `https://starwars.fandom.com/wiki/<Name>/Legends` or `https://starwars.fandom.com/wiki/<Name>` (often fails with 402/client errors), and `https://www.jedipedia.net/wiki/<Name>` (German; "Äußerer Rand" = Outer Rim, "Mittlerer Rand" = Mid Rim, "nur erwähnt" = mentioned only; its "Quellen" list is its source list). Jedipedia rate-limits: never fetch two jedipedia pages at once, and if it fails, move on.
- Web search (WebSearch) is a good fallback: archivum snippets for the subject often answer the question.
- Fetch at most ~3 pages per record. If you cannot reach a source, say so; do not guess.

## Rules
- Never invent. Every claim in a finding must come from a page you actually fetched or a search snippet you actually saw, and you must name that URL.
- An ABSENCE on one wiki is NOT proof a claim is false. If a claim simply isn't on the page you could reach, the verdict is UNVERIFIED (weak), not FALSE.
- A claim is FALSE only when a source positively says something different.
- On a `cont:"both"` record, a fact that only Legends states should be labelled "in Legends" in the note, and vice versa for canon-only facts.
- A mention-only citation is ANNOTATED, never deleted: rewrite `"Title"` as `"Title (mentioned)"`. A citation to a work that shows only the place's senator/resident but never the place: `"Title (background)"`. Delete a citation only if the work has nothing to do with the place at all, and say why.
- Keep the citation's TITLE TEXT exactly as it is when annotating (the archive resolves titles by exact rules). Only append " (mentioned)" or " (background)". If you think a citation should be replaced by a different work, give the new title exactly as the work is commonly titled and say why.
- A rewritten note: plain text, no markdown or URLs, 15+ chars, ideally the same length as before, saying only what sources support. Prefer correcting the wrong part over rewriting everything.

## Output: two files in your folder

`findings.json` — an array with ONE object per input record, in input order:
```
{"n":"<exact name from input>","cont":"<cont from input>",
 "noteVerdict":"TRUE|PARTLY|FALSE|UNVERIFIED",
 "worksVerdict":"OK|PARTLY|WRONG|UNVERIFIED",
 "newNote": "<string>"            // ONLY if the note must change
 "newWorks": ["..."]              // ONLY if works must change; the FULL new array
 "finding": "<what was wrong and what the source says; quote short phrases; >20 chars>",  // required whenever newNote/newWorks present
 "source": "<the URL that settles it>"}   // ALWAYS present
```
Omit newNote/newWorks entirely when nothing changes. Begin every `finding` with "Audit-30: ".

`weak.json` — an array of records where nothing was refuted but some claim or citation could not be confirmed:
```
{"n":"...","cont":"...","why":"<what was confirmed, what could not be, and why; >40 chars>","source":"<url>"}
```

Write valid JSON (check it parses with `node -e "JSON.parse(require('fs').readFileSync('findings.json','utf8'))"`). When finished, reply with a short summary: counts of TRUE/PARTLY/FALSE/UNVERIFIED, how many records changed, and any record you are unsure about and why.
