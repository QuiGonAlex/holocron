# Sourcebook fact-check brief (audit-26)

You are adversarially fact-checking records from a Star Wars archive's shelf of sourcebooks and reference works (roleplaying rulebooks, Essential Guides, DK visual guides, in-universe books). Try to REFUTE each record against real, fetched sources and report what you find. You do NOT edit any repository file. You only write your two output files.

## Input
`records.json` in your folder: an array of records. Fields:
- `t` title. Do NOT propose title changes; other data files cite books by exact title. If a title is actually wrong, say so in the finding and in weak.json, but do not change it.
- `line` publishing line (context only), `pub` publisher, `year` PUBLICATION year (first edition, original release), `system` game system if an RPG book
- `scope`: a short label of what the book covers
- `syn`: a synopsis, 80-185 characters, plain text
- `cont`: legends | canon (canon = published under Lucasfilm's post-April-2014 canon; legends = everything before, plus the Legends-branded line)
- `src`: the page the record was built from
- `note`: optional extra facts (authors, page counts, ISBNs, release month)

## What to check, per record
1. `year`: the first publication year. Sourcebooks are often dated wrong by a year (announcement vs release, a reprint, a second edition). This is the most important field.
2. `pub`: the publisher of that first edition.
3. `syn` and `scope`: every factual claim (what the book covers, which era, which planets/factions, page counts, adventures included).
4. `note`: every factual claim (authors, page count, ISBN, month).
5. `cont`: legends or canon, per the rule above.

## Sources
- Wookieepedia (`https://starwars.fandom.com/wiki/<Title>`; underscores for spaces) is the primary source and often fails with 402/client errors. Its mirror `https://starwars.archivum.wiki/article/<Title>` sometimes works for canon titles.
- Publisher pages (Penguin Random House, DK, Fantasy Flight Games, Wizards of the Coast), Wikipedia, RPGGeek/BoardGameGeek (`rpggeek.com`), isfdb.org, Amazon or bookseller listings for release dates.
- Web search (WebSearch) is a good fallback; search the exact title plus "West End Games" or the publisher and the year.
- Fetch at most ~3 pages per record. If you cannot reach a source, say so; do not guess.

## Rules
- Never invent. Every claim in a finding must come from a page you actually fetched or a search snippet you actually saw, and you must name that URL.
- An ABSENCE on one page is NOT proof a claim is false. If a claim simply isn't on the page you reached, it is UNVERIFIED (weak), not FALSE.
- A claim is FALSE only when a source positively says something different. If two sources disagree, report both and do not pick one: put it in weak.json.
- A rewritten `syn` must be plain text, no markdown or URLs, 80 to 185 characters (count them), and should correct only what is wrong, keeping the rest. A rewritten `scope` is a short label. A rewritten `note` is plain text.

## Output: two files in your folder

`findings.json` — an array with ONE object per input record, in input order:
```
{"t":"<exact title from input>",
 "verdict":"TRUE|PARTLY|FALSE|UNVERIFIED",
 "set": {"year":1994, "pub":"...", "syn":"...", "scope":"...", "note":"...", "cont":"..."},   // ONLY fields that must change; omit "set" entirely if nothing changes
 "finding": "<what was wrong and what the source says; quote short phrases; >20 chars>",  // required whenever "set" is present
 "source": "<the URL that settles it>"}   // ALWAYS present
```
Begin every `finding` with "Audit-26: ".

`weak.json` — an array of records where nothing was refuted but some claim could not be confirmed, or sources disagree:
```
{"t":"...","why":"<what was confirmed, what could not be, and why; >40 chars>","source":"<url>"}
```

Write valid JSON (check it parses with `node -e "JSON.parse(require('fs').readFileSync('findings.json','utf8'))"`), and check every rewritten syn is 80-185 characters. When finished, reply with a short summary: verdict counts, how many records changed (and which fields), and any record you are unsure about and why.
