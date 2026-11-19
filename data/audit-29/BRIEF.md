# Quiz second-pass brief (audit-29)

An earlier pass fact-checked 3,540 Star Wars trivia questions and could
not verify about 600 of them: the plot summary it fetched did not cover
the detail. Your job is a second, narrower pass on those: for each
question, find a page that covers THAT detail, and either confirm the
question as written or fix it. You do NOT edit any repository file. You only write your
two output files.

## Input
`banks.json` in your folder: an array of banks. Each bank:
- `qid`: bank id
- `works`: the catalogue entries the bank belongs to, as
  `"<edition>: <title> (<in-universe year>, <kind>)"`. `legends:` means the
  Star Wars Legends continuity (pre-2014 Expanded Universe); `canon:` means
  the current Disney/Lucasfilm canon. They often disagree. Judge each
  question against the work(s) its bank belongs to.
- `questions`: ONLY the doubted questions. Each has `i` (index in the bank),
  `d` (difficulty 1-5), `q` (stem), `c` (4 choices), `a` (index of the keyed
  correct answer), and `doubts` (why the earlier checker could not verify
  it, with the page it used, which you should assume does NOT cover it).

## How to work
- Read the doubt, then go to the best source for that exact detail:
  starwars.archivum.wiki (a Wookieepedia mirror; Legends articles there are
  rare), starwars.fandom.com (often fails with errors; try `/Legends`
  suffixed URLs for Legends topics), Wikipedia, TV Tropes, publisher pages,
  reputable reviews. curl from the shell is blocked: use WebFetch and
  WebSearch.
- Search for the specific detail (a character page, a battle page, a
  planet page), not only the book summary. Character and event pages
  usually carry the details plot summaries skip.
- An ABSENCE from one summary is not proof something is false. Only call a
  question WRONG or FALSE_STEM when a fetched page positively says
  otherwise.
- **Watch for a fact borrowed from another book in the same series.** The
  last pass found this was the commonest defect: a question about book 2
  that is really true of book 3. Check that the detail happens in THIS
  bank's work.
- **Interpretive questions** ("what does the novel argue", "what theme")
  can be OK if a review or analysis you fetched makes that reading. If
  the keyed reading is defensible but no source states it, say
  UNVERIFIED and note "interpretive". If a distractor is an equally
  defensible reading, that is AMBIGUOUS: fix it.
- Never answer from memory. If you cannot find a page that settles it,
  say UNVERIFIED and explain what you searched.

## Output 1: `findings.json`
An array with exactly one object per input question, in input order:
```
{"qid":"...","i":N,"verdict":"OK|WRONG|AMBIGUOUS|FALSE_STEM|NOT_STANDALONE|UNVERIFIED",
 "set":{"q":"...","c":["...","...","...","..."]},
 "finding":"what the page says, and why that settles (or fails to settle) the doubt",
 "source":"https://the page that settles it"}
```
- `OK`: a fetched page confirms the keyed answer AND the stem's premise;
  the doubt is resolved in the question's favour.
- `WRONG`: the keyed answer is false. `FALSE_STEM`: the stem asserts
  something false. `AMBIGUOUS`: a distractor is also true.
  `NOT_STANDALONE`: the stem only makes sense after another question.
- `UNVERIFIED`: you could not settle it. No `set`.
- `set` is only for WRONG / FALSE_STEM / AMBIGUOUS / NOT_STANDALONE, and
  holds only the fields you change.

## Rules for a fix (`set`)
- The keyed correct answer MUST stay at index `a`. Change its text if it is
  wrong; never move it.
- 4 distinct choices. Wrong choices must be clearly false but plausible.
- The correct answer must not be more than 5 characters longer than the
  longest other choice (players learn to click the longest).
- Keep the difficulty tier: a d5 question stays hard.
- The stem must stand alone and must not name the answer.
- Prefer the smallest fix: reword one choice or one clause before
  rewriting a whole question.
- If the doubt is about a different book in the same series (a detail
  that happens in the sequel), fix the question so it is true of THIS
  bank's work(s).

## Output 2: `weak.json`
An array of `{"qid","i","why","source"}` for anything still uncertain after
your work, including every UNVERIFIED. `why` must say what remains open.

Validate both files parse (`node -e "JSON.parse(require('fs').readFileSync('findings.json'))"`)
before you finish. Report: verdict counts, each fix with a one-line reason,
and what stays open.
