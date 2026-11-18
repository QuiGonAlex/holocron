/* Does each record's `kind` agree with what its own note says it is?

   Nobody asked this question for the first 620 records. A reviewer noticed it
   in passing — six records flagged for other reasons all had a note that
   already contradicted the kind field, and every one of the six was wrong:
   Stennaros filed as a station and described as a planet, Kadavo as a moon and
   described as a planet, Devshi as a planet and described as an ocean moon,
   Oetchi, Keitum and Naos as planets where only a system is documented.

   Swept across all 620, the same question raised 25 more candidates and a
   reviewer settled them: 6 real defects, 18 false positives, 1 unproven. So a
   naive version of this check would fail on three-quarters noise and be turned
   off within a week.

   What makes it worth keeping is the allowlist. A note may legitimately name
   something the record is NOT — a planet's own moon, the cluster it sits in,
   the station in orbit above it — and each of those was adjudicated once, by
   hand, against a source. Anything that disagrees and is NOT on that list is
   new drift, and fails.

   Run: node scripts/kindcheck.js [--all] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');

/* Type words in subject position. "world" is deliberately absent: a moon can
   be a world and an asteroid field can be called one, so it identifies
   nothing. */
/* Each cue lists EVERY kind it would license, because the vocabulary overlaps:
   an asteroid field is filed as `cluster` here (Polis Massa, Vergesso) and
   `region` would be equally right, so naming one and not the other would flag
   a correct record. A cue preceded by "near the" or "orbited by" is describing
   a neighbour, not the subject, and is not a cue at all. */
const NEIGHBOUR=/(?:near|beside|orbited by|circled by|whose|its|alongside|between)\s+(?:the\s+|a\s+|an\s+)?(?:[A-Z][\w']*\s+){0,3}$/;
const CUE=[
 [/\bmoon\b|\blunar body\b/i,['moon']],
 [/\bspace station\b|\borbital station\b|\bstation\b/i,['station','construct']],
 [/\bnebula\b/i,['nebula','region']],
 [/\bstar cluster\b|\bcluster\b/i,['cluster','region']],
 [/\basteroid (?:field|belt)\b|\bregion of space\b/i,['region','cluster']],
 [/\b(?:is|was) an? (?:[a-z-]+ )*?planet\b|\bplanet (?:in|of|located)\b/i,['planet']],
 [/\bstar system\b|\b(?:system) (?:in|of)\b/i,['system']],
];

/* Adjudicated 2026-08-20 against archivum / jedipedia / Wookieepedia. Each of
   these has a note that names another body type for a real reason. Removing a
   name from this list is a claim that the record changed — check it. */
const OK=new Set(['Aakaash','Concord Dawn','Cymoon','Dragon Void','Karideph','Kelada',
 'Kothlis','Kwenn','Naos','Parnassos','Rydonni Prime','Shaum Hii','Shuxl','Tirahnn',
 'Virgillia']);

/* Real disagreements that are NOT settled. Listing one here is not a pass — it
   is a promise to come back. They print as a warning and do not fail the run,
   because a gate nobody can ever make green is a gate somebody turns off.
   Removing a name from here means it was resolved, one way or the other. */
/* Dalchon resolved 2026-09-01: archivum's Dalchon_system article (mirroring
   Wookieepedia) opens "The Dalchon system … was an Outer Rim star system not
   far from Tatooine" and documents NO planet of that name; a Wookieepedia
   search surfaces only "Dalchon system" and "Battle of the Dalchon system".
   Kind moved planet -> system, same repair as Oetchi, Keitum and Naos. */
const UNRESOLVED=new Map([]);

function sweep(){
  const w={};new Function('window',fs.readFileSync(path.join(root,'planets.js'),'utf8'))(w);
  const hits=[];
  (w.SWPLACES.places||[]).forEach(p=>{
    const n=p.note||'';if(!n)return;
    /* Only the first clause. That is where a note says what the thing IS;
       later clauses routinely describe its neighbours. */
    const lead=n.split(/[;.]/)[0];
    /* Collect every cue the lead fires, then pass if ANY of them licenses the
       stored kind. Taking the first match instead reported Pressylla — a
       `system` whose note opens "Outer Rim system ... holding an artificial
       asteroid" — as an asteroid field, because the asteroid cue happened to
       sit earlier in the list. */
    const fired=[];
    for(const [re,kinds] of CUE){
      const m=re.exec(lead); if(!m)continue;
      if(NEIGHBOUR.test(lead.slice(0,m.index)))continue;
      fired.push(kinds);
    }
    if(!fired.length)return;
    if(fired.some(ks=>ks.includes(p.k)))return;
    hits.push({n:p.n,kind:p.k,cue:fired.map(k=>k[0]).join('/'),lead:lead.trim()});
  });
  return hits;
}
module.exports={sweep,OK,UNRESOLVED};

if(require.main===module){
  const all=process.argv.includes('--all');
  const hits=sweep(), fresh=hits.filter(h=>!OK.has(h.n)&&!UNRESOLVED.has(h.n));
  (all?hits:fresh).forEach(h=>console.log(
    `  ${OK.has(h.n)?'ok  ':UNRESOLVED.has(h.n)?'open':'NEW '} ${h.n.padEnd(20)} kind=${h.kind.padEnd(9)} note says ${h.cue.padEnd(8)} | ${h.lead.slice(0,90)}`));
  [...UNRESOLVED].forEach(([n,why])=>{ if(hits.some(h=>h.n===n))console.log(`  open  ${n}: ${why}`); });
  console.log(`\n${hits.length} notes name a type other than their kind; ${OK.size} adjudicated as legitimate, `+
    `${[...UNRESOLVED].filter(([n])=>hits.some(h=>h.n===n)).length} open, ${fresh.length} unreviewed`);
  /* An allowlist entry for a record that no longer disagrees is dead weight
     that will quietly stop protecting anything. */
  const stale=[...OK,...UNRESOLVED.keys()].filter(n=>!hits.some(h=>h.n===n));
  if(stale.length)console.log(`stale allowlist entries (no longer disagree): ${stale.join(', ')}`);
  process.exit(fresh.length?1:0);
}
