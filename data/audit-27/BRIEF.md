# Quiz fact-check brief (audit-27)

You are adversarially fact-checking multiple-choice trivia questions about Star Wars works (films, TV series, novels, comics, games, reference books), in both continuities: Legends and Canon. Try to REFUTE each question and report what you find. You do NOT edit any repository file. You only write your two output files.

## Input
`banks.json` in your folder: an array of banks. Each bank:
- `qid`: bank id
- `works`: the catalogue entries the bank is attached to, as `"<edition>: <title> (<year in-universe>, <kind>)"`. A bank attached to BOTH a legends and a canon entry (for example the films) must be true in both continuities, or be about the work itself.
- `questions`: an array of `{i, d, q, c, a}`: index in the bank, difficulty tier 1-5, the question, four choices, and `a` the index (0-3) of the choice scored as correct.

## What to check, per question
1. Is `c[a]` actually the correct answer, according to the work named?
2. Is exactly one choice correct? A distractor that is ALSO true makes the question broken (verdict AMBIGUOUS).
3. Does the question state anything false in its own wording?
4. Can the question be answered on its own? The app shows the work's title above the question, so "this novel" or "the film" is fine. But a question that leans on a previous question ("Who is that captain?") is broken, because the Gauntlet mode serves questions at random.

## How to research efficiently
- Fetch ONE good plot summary per work and check all of that bank's questions against it. Then search only for the questions it does not settle.
- Sources: Wookieepedia (`https://starwars.fandom.com/wiki/<Title>`, Legends versions often at `<Title>/Legends`; often fails with 402/client errors), its mirror `https://starwars.archivum.wiki/article/<Title>` (canon; some pages are placeholders), Wikipedia (very reliable for films, TV and major novels), jedipedia.net (German), youtini.com, and WebSearch.
- Budget about 2-4 fetches per bank. If you cannot settle a question, mark it UNVERIFIED; do not guess.

## Rules
- Never invent. Every correction must come from a page you actually fetched or a search snippet you actually saw, and you must name that URL.
- An ABSENCE on one page is NOT proof a question is wrong. If the summary simply does not cover a detail, it is UNVERIFIED, not WRONG.
- WRONG means a source positively says the keyed answer is incorrect. AMBIGUOUS means a source shows a second choice is also correct.
- Be especially careful with continuity: a Legends novel's facts can differ from canon.

## How to propose a fix (only for WRONG, AMBIGUOUS, or a false or non-standalone stem)
The archive's tooling CANNOT change `a` (which slot is correct) or `d` (the tier). So:
- If the keyed answer is wrong, rewrite `c` so the TRUE answer sits at index `a`, and the other three are plausible but definitely false.
- If a distractor is also true, replace that distractor with a definitely false one.
- If the stem is false or leans on another question, rewrite `q`.
- `c` must be four distinct strings. Keep all four choices of SIMILAR LENGTH: the correct answer must not be visibly the longest (no more than ~5 characters longer than the next-longest choice), because a length tell lets players guess without reading.
- Keep the difficulty roughly the same as the tier `d`.
- Prefer the smallest fix: change one choice rather than rewriting the question.

## Output: two files in your folder

`findings.json`: an array with ONE object per QUESTION, every question of every bank, in input order:
```
{"qid":"<qid>","i":<index>,
 "verdict":"OK|WRONG|AMBIGUOUS|FALSE_STEM|NOT_STANDALONE|UNVERIFIED",
 "set": {"q":"...", "c":["...","...","...","..."]},   // ONLY when a fix is proposed; include only the fields that change
 "finding": "<what is wrong and what the source says; >20 chars>",  // required when "set" is present, or when verdict is not OK/UNVERIFIED
 "source": "<URL that settles it>"}                    // required when "set" is present
```
For OK and UNVERIFIED questions, `finding` and `source` are optional (give the source if you used one).

`weak.json`: an array for questions you could not settle but have a specific doubt about:
```
{"qid":"...","i":<index>,"why":"<the doubt, >40 chars>","source":"<url>"}
```

Write valid JSON and check it parses (`node -e "JSON.parse(require('fs').readFileSync('findings.json','utf8'))"`). Check every proposed `c` has 4 distinct strings and keeps `c[a]` within 5 characters of the longest other choice. When finished, reply with a short summary: verdict counts, how many fixes, and any you are unsure about and why.
