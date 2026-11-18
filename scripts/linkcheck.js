/* Measure how many gazetteer work citations resolve to catalogue entries.

   The gazetteer cites a work the way its source wrote it; the catalogue titles
   it in house style. "Star Wars: The Bad Batch" is "The Bad Batch";
   "The Empire Strikes Back" is "Episode V — The Empire Strikes Back".

   MATCHING IS RULE-BASED AND EXACT, NEVER FUZZY. Token-overlap scoring was
   tried as a way of finding candidates and it proposed, confidently:
     The High Republic: A Test of Courage  ->  The High Republic: Convergence
     Tales of the Jedi: Redemption         ->  Tales of the Jedi
     Star Wars: Republic - Darkness        ->  The High Republic: Eye of Darkness
     The New Essential Guide to Alien Species -> The Essential Guide to Alien Species
   Every one of those is a different work. So nothing here guesses: a title
   either matches a catalogue entry exactly after a named, reasoned
   transformation, or it does not match.

   RULE ORDER IS LOGIC. The episode-code rule runs before the quoted-title rule
   because a code trails the quote — strip it last and the quoted-title rule
   has already failed against a string still ending in ")".

   Candidates are generated most-specific first, so an exact title always wins
   over a stripped one.

   Also exported, so test/run.js asserts against THIS implementation rather
   than a second, cruder copy of the rules. The suite used to score citations
   with a bare exact-title match that knew nothing of aliases, the naming
   transformations or the sourcebook tier; it reported hundreds of misses that
   were not misses, so it could only be a loose floor. One implementation, one
   number, and the suite can demand zero.

   Run: node scripts/linkcheck.js [--misses] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
function measure(){
const W={};['data.js','planets.js','sources.js'].forEach(f=>{const w={};new Function('window',fs.readFileSync(path.join(root,f),'utf8'))(w);Object.assign(W,w);});

const base=t=>String(t).toLowerCase().replace(/[‐-―]/g,'-')
  .replace(/[^a-z0-9]+/g,' ').replace(/^(the|a|an) /,'').trim();

function variants(t){
  const v=[String(t)], push=s=>{if(s&&!v.includes(s))v.push(s);};
  const last=()=>v[v.length-1];
  push(last().replace(/^Star Wars:?\s+/i,''));                        /* franchise prefix */
  push(last().replace(/\s+\(S\d+E\d+\)$/i,''));                       /* (S1E18) — before the quote rule */
  push(last().replace(/\s+[—–-]\s+["“][^"”]+["”](\s+story arc)?$/,''));/* — "Episode Name" */
  push(last().replace(/\s+\(["“][^"”]+["”]\)$/,''));                  /* ("Episode Name") */
  push(last().replace(/\s+\((?:TV series|Season \d+|\d{4} film|\d{4} video game|video game|novel|novelization|comics|comic|comics series|Legends comics|mentioned|reference|background|[^)]*Marvel[^)]*)\)$/i,''));
  push(last().replace(/:\s+(?:A|An)\s+[^:]*\b(?:Novel|Adventure|Story|Novella)$/i,''));
  push(last().replace(/^(?:Jedi Apprentice|Jedi Quest|Republic Commando|X-wing|The New Jedi Order|Star Wars Legends):\s+/i,''));
  push(last().replace(/\s+#[\d–\-]+$/,''));                           /* issue ranges */
  return v;
}
const keys=t=>[...new Set(variants(t).map(base))].filter(Boolean);

const byEd={};
W.SWDATA.editions.forEach(e=>{const m={};
  e.eras.forEach(er=>er.items.forEach(it=>keys(it.t).forEach(k=>{(m[k]=m[k]||[]).push(it);})));
  byEd[e.key]=m;});

const ALIAS=(W.SWPLACES.aliases)||{};
const P=W.SWPLACES.places;
/* Second tier. A gazetteer cites what documents a coordinate, and for a sector
   guide that is a rulebook, not a story — Geonosis and the Outer Rim Worlds
   will never be a catalogue entry, and counting it as a miss overstated the
   real gap. Sourcebooks are tried only after the catalogue, so a title that is
   both (Dark Empire, Shadows of the Empire) still resolves to the story. */
const SB={};(W.SWSOURCES?W.SWSOURCES.books:[]).forEach(b=>keys(b.t).forEach(k=>{if(!SB[k])SB[k]=b;}));
/* Continuity is a constraint, not decoration. Searching both editions at once
   let a Legends world resolve against a Canon-only title — "Star Wars: The
   Clone Wars (2002 video game)", cited by Rhen Var, matched the CANON film
   because the Legends catalogue had no such entry. That inflated the score
   with a link the app itself would never draw: mapLinkTable only ever looks at
   the active edition. A place declares its own continuity, so honour it. */
const edsFor=p=>p.cont==='both'?Object.keys(byEd):[p.cont].filter(k=>byEd[k]);
let tot=0,hit=0,viaAlias=0,amb=0,sbhit=0;const miss={};
for(const p of P){
 const EDS=edsFor(p);
 for(const t of (p.works||[])){
  tot++;
  let found=false;
  if(ALIAS[t]){
    for(const c of [].concat(ALIAS[t])){
      for(const ed of EDS) if(byEd[ed][base(c)]){found=true;break;}
      /* An alias may legitimately point at a sourcebook — HoloNet News is not
         a catalogue entry and never will be. Checking only the catalogue here
         reported a working alias as a dead one. */
      if(!found&&SB[base(c)])found=true;
      if(found)break;
    }
    if(found)viaAlias++;
  }
  if(!found){
    outer: for(const k of keys(t)) for(const ed of EDS){
      const c=byEd[ed][k];
      if(c){found=true;if(c.length>1)amb++;break outer;}
    }
  }
  if(!found){for(const k of keys(t))if(SB[k]){found=true;sbhit++;break;}}
  if(found)hit++; else (miss[t]=miss[t]||[]).push(p.n);
 }
}
return {tot,hit,viaAlias,amb,sbhit,miss};
}
module.exports={measure};

if(require.main===module){
  const {tot,hit,viaAlias,amb,sbhit,miss}=measure();
  console.log(`citations ${tot}; resolved ${hit} (${(hit/tot*100).toFixed(1)}%)`);
  console.log(`  via the alias table: ${viaAlias}`);
  console.log(`  matched a title held by more than one entry: ${amb}`);
  console.log(`  resolved to a sourcebook rather than a catalogue entry: ${sbhit}`);
  console.log(`  unresolved: ${tot-hit} across ${Object.keys(miss).length} distinct titles`);
  if(process.argv.includes('--misses')){
    const r=Object.entries(miss).sort((a,b)=>b[1].length-a[1].length);
    r.forEach(([t,ps])=>console.log('  '+String(ps.length).padStart(3)+'  '+t));
    fs.writeFileSync('/tmp/miss3.json',JSON.stringify(r,null,1));
  }
}
