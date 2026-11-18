/* Apply an adversarial-verification findings file to the gazetteer's prose.

   Companion to place-apply.js, which gates coordinates. This gates `note` and
   `works` — the fields that were never gated, and which a full 343-record pass
   found to be about 50% defective.

   Findings shape (one object per record, written by a reviewer):
     { "n": "<exact place name>", "noteVerdict": "TRUE|PARTLY|FALSE|UNVERIFIED",
       "worksVerdict": "OK|PARTLY|WRONG|UNVERIFIED",
       "newNote": "<string|null>", "newWorks": ["…"]|null,
       "finding": "<why, required whenever anything changed>",
       "source": "<url actually fetched>" }

   Refuses, because a verification pass that accepts garbage is worse than no
   pass at all:
     - a name that matches no record
     - a verdict outside the enum
     - a change with no `finding` explaining it
     - a `newNote` that is empty, absurdly short, or carries markdown
     - a `newWorks` that is not an array of non-empty strings
     - a record already marked verified (v:1) — re-verification must be
       deliberate, via --revisit, so a stale findings file cannot silently
       overwrite a better later pass

   Every record named in an accepted findings file gets `v:1`, including the
   ones that needed no change: "checked and correct" and "never looked at"
   must not be indistinguishable.

   Usage: node scripts/prose-apply.js <findings.json|dir> [--dry] [--revisit] */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const PF = path.join(root, 'planets.js');
const MARK = 'window.SWPLACES = ';
const NOTEV = ['TRUE', 'PARTLY', 'FALSE', 'UNVERIFIED'];
const WORKV = ['OK', 'PARTLY', 'WRONG', 'UNVERIFIED'];

const arg = process.argv[2], dry = process.argv.includes('--dry'), revisit = process.argv.includes('--revisit');
if (!arg) { console.error('usage: prose-apply.js <findings.json|dir> [--dry] [--revisit]'); process.exit(2); }

const raw = fs.readFileSync(PF, 'utf8');
const head = raw.slice(0, raw.indexOf(MARK) + MARK.length);
const G = (() => { const w = {}; new Function('window', raw)(w); return w.SWPLACES; })();

/* A name may legitimately be carried by one record per continuity — the
   deliberate splits (Anaxes, decided 2026-09-01). A finding for a split name
   must say which side it verified, via a "cont" field. */
const byName = {};
for (const p of G.places) {
  const k = p.n.toLowerCase();
  (byName[k] = byName[k] || []).push(p);
}
const resolve = (r) => {
  const list = byName[String(r.n || '').toLowerCase()] || [];
  if (list.length === 1) return list[0];
  if (list.length > 1) {
    const m = list.filter(p => p.cont === r.cont);
    if (m.length === 1) return m[0];
  }
  return null;
};

const files = fs.statSync(arg).isDirectory()
  ? fs.readdirSync(arg).filter(f => /^findings-.*\.json$/.test(f)).sort().map(f => path.join(arg, f))
  : [arg];

let noted = 0, worked = 0, clean = 0;
const rej = [], log = [];

for (const f of files) {
  const bn = path.basename(f);
  let J;
  try { J = JSON.parse(fs.readFileSync(f, 'utf8')); }
  catch (e) { rej.push(`${bn}: unparseable JSON (${e.message})`); continue; }
  if (!Array.isArray(J)) { rej.push(`${bn}: expected an array`); continue; }

  for (const r of J) {
    const tag = `${bn}/${r && r.n || '(unnamed)'}`;
    if (!r || typeof r !== 'object') { rej.push(`${tag}: not an object`); continue; }
    const p = resolve(r);
    if (!p) { rej.push(`${tag}: no record with this name` +
      ((byName[String(r.n || '').toLowerCase()] || []).length > 1
        ? ' — the name is continuity-split, add "cont" to the finding' : '')); continue; }
    if (p.v && !revisit) { rej.push(`${tag}: already verified — pass --revisit to overwrite`); continue; }
    if (!NOTEV.includes(r.noteVerdict)) { rej.push(`${tag}: noteVerdict "${r.noteVerdict}" not in ${NOTEV}`); continue; }
    if (!WORKV.includes(r.worksVerdict)) { rej.push(`${tag}: worksVerdict "${r.worksVerdict}" not in ${WORKV}`); continue; }

    const changing = r.newNote != null || r.newWorks != null;
    if (changing && !(r.finding && String(r.finding).trim().length > 20)) {
      rej.push(`${tag}: changes the record but gives no usable finding`); continue; }
    /* A `source` field was in the findings shape from the start and was never
       actually checked, so a reviewer could rewrite a note having read nothing
       and the gate would take it. The prose pass that came back ~50% defective
       is exactly what an unchecked source field produces. A change now has to
       name a page somebody fetched. */
    if (changing && !/^https?:\/\//.test(String(r.source || ''))) {
      rej.push(`${tag}: changes the record but names no fetched source URL`); continue; }

    if (r.newNote != null) {
      const n = String(r.newNote).trim();
      if (n.length < 15) { rej.push(`${tag}: newNote too short to be a real note`); continue; }
      if (/[*_`#\[\]]|\bhttps?:\/\//.test(n)) { rej.push(`${tag}: newNote carries markdown or a URL`); continue; }
      if (n === p.note) { rej.push(`${tag}: newNote is identical to the existing note`); continue; }
    }
    if (r.newWorks != null) {
      if (!Array.isArray(r.newWorks)) { rej.push(`${tag}: newWorks is not an array`); continue; }
      if (!r.newWorks.every(w => typeof w === 'string' && w.trim())) {
        rej.push(`${tag}: newWorks contains a non-string or empty title`); continue; }
    }

    if (r.newNote != null) { p.note = String(r.newNote).trim(); noted++; }
    if (r.newWorks != null) {
      const w = r.newWorks.map(s => String(s).trim());
      if (w.length) p.works = w; else delete p.works;
      worked++;
    }
    if (!changing) clean++;
    p.v = 1;
    if (changing) log.push(`${p.n}\n    ${String(r.finding).trim()}`);
  }
}

console.log(log.join('\n'));
console.log(`\nnotes rewritten ${noted}, works corrected ${worked}, confirmed clean ${clean}; rejected ${rej.length}`);
rej.slice(0, 40).forEach(r => console.log('  REJECT ' + r));
if (rej.length > 40) console.log(`  … and ${rej.length - 40} more`);

const v = G.places.filter(p => p.v).length;
const out = G.places.filter(p => !p.v && p.note && p.note.length > 40 && p.works && p.works.length).length;
console.log(`\nprose verified: ${v}/${G.places.length}; unverified claims outstanding: ${out}`);

if (dry) { console.log('\n(dry run — nothing written)'); process.exit(0); }
if (noted || worked || clean) {
  fs.writeFileSync(PF, head + JSON.stringify(G, null, 1) + ';\n');
  fs.appendFileSync(path.join(root, 'data/prose-verify.log'), log.join('\n') + '\n');
}
