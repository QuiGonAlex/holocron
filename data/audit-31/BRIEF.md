# New-release cataloguing brief (audit-31)

You research recently released canon Star Wars works so they can be added to
a personal catalogue. You do NOT edit any repository file. You write only
`proposals.json` and `notes.md` in your folder.

## Accuracy rules
- Never answer from memory. Every field must come from a page you fetched.
- If WebFetch refuses a URL you typed with PROVENANCE_REQUIRED, run WebSearch
  for the subject first and fetch a URL from its results. If it hits the hourly
  limit, `sleep 600` in the shell and retry.
- Good sources: starwars.archivum.wiki/article/<Title> (a Wookieepedia mirror;
  pages saying "We're preparing this article" are placeholders), publisher
  pages (penguinrandomhouse.com, marvel.com, darkhorse.com), Wikipedia,
  youtini.com, starwarsbooks.info, jedi-bibliothek.de, reviews, Audible.
- If two sources disagree, say so; do not pick silently.

## How the catalogue works
Read `/home/claude/sw-legends/data.js` (read-only) to see the house style:
`window.SWDATA = {editions:[{key:"canon", eras:[{era, range, items:[...]}]}]}`.
Canon eras: The High Republic (382–132 BBY), Fall of the Jedi (48–19 BBY),
Reign of the Empire (19–5 BBY), Age of Rebellion (5 BBY–4 ABY), The New
Republic (4–28 ABY), Rise of the First Order (28–35 ABY).

Each proposal, in `proposals.json` (an array):
```
{"id":"c-<slug>","cont":"canon","era":"<one of the six>","y":"<year, e.g. '6 BBY', 'c. 1 ABY', '0–1 ABY', or '—' only for an anthology whose stories are dated one by one>",
 "t":"<title in house style: drop a leading 'Star Wars:'>","k":"novel|comic|game|tv|film",
 "audio":"orig|none|na","syn":"<90-210 characters, your own words, no spoilers of the ending>",
 "n":"<optional short note: format, publisher, issues, author>",
 "series":"<optional>","sn":<optional book number>,"st":<optional series total>,
 "sources":["<urls>"],
 "evidence":"<for each field, which source says it>",
 "audio_evidence":"<for a novel: the Audible/publisher page showing an unabridged audiobook at release (orig) or showing none (none); 'na' for comics and games>",
 "confidence":"high|medium|low"}
```
- `y` must be an in-universe year from a timeline source, not the publication year.
- `k:"novel"` needs `audio` of `orig` (unabridged audiobook released with the book) or `none`, with a source.
- Comics and games use `audio:"na"`.
- A comic ADAPTATION of a film or TV series is not catalogued separately (the
  catalogue holds the original). If an item is an adaptation, propose nothing
  and explain in notes.md.
- If a work is not actually released yet, or is reference/nonfiction, propose
  nothing and say so in notes.md.

`notes.md`: one short paragraph per item covering anything uncertain, any source
conflict, and any item you declined to propose.

When done, reply with one line per item: proposed or not, the era and year, and
your confidence. Confirm proposals.json parses.
