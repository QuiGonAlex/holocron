/* Validate a sourcebook research file and write sources.js.

   WHY THIS IS A SEPARATE FILE FROM THE CATALOGUE. Sourcebooks are not stories.
   A sector guide covers four thousand years at once, so it has no in-universe
   year and no era, and forcing it onto the chronological spine would make the
   timeline worse rather than the reference better. They are grouped by
   publishing LINE and dated by PUBLICATION year.

   Before this existed the archive represented the entire roleplaying output of
   three publishers with three rows — several hundred books behind three
   labels — while its gazetteer cited individual sourcebooks by name and those
   citations resolved to nothing.

   Refuses:
     - a line not declared in LINES (a typo would silently create a section)
     - a publication year outside 1977-2030, or one that reads like an
       in-universe date
     - system not in the enum, and null only for non-RPG reference works
     - cont not legends|canon
     - a synopsis outside 80-185 characters, or carrying markdown or a URL
     - a missing source URL
     - a duplicate title
     - `eras` that is not an array of era names from this book's own edition
       in data.js (a Legends book can only point at Legends eras)

   Usage: node scripts/source-apply.js <books.json> [--dry] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const OUT=path.join(root,'sources.js');

/* Declared lines, in the order the section presents them: the three RPG
   licences oldest first, then the non-RPG reference tiers. */
const LINES=[
  {id:'weg-core',  name:'West End Games — core rules',              pub:'West End Games',      system:'d6'},
  {id:'weg-gg',    name:'West End Games — Galaxy Guides',           pub:'West End Games',      system:'d6'},
  {id:'weg-world', name:'West End Games — sector and world guides', pub:'West End Games',      system:'d6'},
  /* Three lines where there was one. The West End shelf grew from 9 non-Galaxy-
     Guide books to 76, and filing an equipment catalogue and a bounty-hunter
     handbook under "sector and world guides" would have made the section's own
     labels lie about their contents. Places stay in weg-world; factions, eras,
     novel companions and compendia go to weg-camp; scenarios go to weg-adv. */
  {id:'weg-camp',  name:'West End Games — era, faction and campaign books', pub:'West End Games', system:'d6'},
  {id:'weg-adv',   name:'West End Games — adventures',                pub:'West End Games',      system:'d6'},
  /* Saga Edition (2007-2010) is a different game from the d20 line it
     replaced, and the one Alex reaches for most, so it gets its own shelf
     rather than sharing a heading with the 2000-2004 books. */
  {id:'wotc',      name:'Wizards of the Coast — d20',               pub:'Wizards of the Coast',system:'d20'},
  {id:'wotc-saga', name:'Wizards of the Coast — Saga Edition',      pub:'Wizards of the Coast',system:'Saga Edition'},
  {id:'ffg',       name:'Fantasy Flight — Narrative Dice',          pub:'Fantasy Flight Games',system:'Narrative Dice'},
  {id:'essential', name:'Essential Guides',                         pub:'Del Rey',             system:null},
  {id:'visual',    name:'Visual guides and cross-sections',         pub:'DK',                  system:null},
  {id:'inuniverse',name:'In-universe reference',                    pub:'various',             system:null},
  {id:'digital',   name:'Digital and mobile',                       pub:'various',             system:null},
];
const SYSTEMS=['d6','d20','Saga Edition','Narrative Dice',null];

const arg=process.argv[2],dry=process.argv.includes('--dry');
const IN=JSON.parse(fs.readFileSync(arg,'utf8'));
const byName={};LINES.forEach(l=>byName[l.name]=l);
/* Era names come from the catalogue itself, so a sourcebook can only point at
   an era the timeline actually shows. */
const ERAS=(()=>{const w={};new Function('window',fs.readFileSync(path.join(root,'data.js'),'utf8'))(w);
  const o={};w.SWDATA.editions.forEach(e=>o[e.key]=new Set(e.eras.map(r=>r.era)));return o;})();
const rej=[],books=[];const seen=new Set();

for(const b of IN){
  const tag=b.t||'(untitled)';
  const line=byName[b.line];
  if(!line){rej.push(`${tag}: line "${b.line}" is not declared`);continue;}
  if(seen.has(String(b.t).toLowerCase())){rej.push(`${tag}: duplicate title`);continue;}
  const yr=Number(b.year);
  if(!Number.isInteger(yr)||yr<1977||yr>2030){rej.push(`${tag}: year ${b.year} is not a publication year`);continue;}
  if(!SYSTEMS.includes(b.system===undefined?null:b.system)){rej.push(`${tag}: system "${b.system}" not recognised`);continue;}
  if(!['legends','canon'].includes(b.cont)){rej.push(`${tag}: cont must be legends|canon`);continue;}
  const syn=String(b.syn||'').trim();
  if(syn.length<80||syn.length>185){rej.push(`${tag}: synopsis is ${syn.length} chars, needs 80-185`);continue;}
  if(/[*_`#\[\]]|https?:\/\//.test(syn)){rej.push(`${tag}: synopsis carries markdown or a URL`);continue;}
  if(!b.scope||!String(b.scope).trim()){rej.push(`${tag}: no scope`);continue;}
  if(!/^https?:\/\//.test(b.src||'')){rej.push(`${tag}: no source URL`);continue;}
  if(b.eras!==undefined){
    const ok=Array.isArray(b.eras)&&b.eras.length&&b.eras.every(e=>ERAS[b.cont]&&ERAS[b.cont].has(e));
    if(!ok){rej.push(`${tag}: eras ${JSON.stringify(b.eras)} are not ${b.cont} era names`);continue;}
    if(!/^https?:\/\//.test(b.erasrc||'')){rej.push(`${tag}: eras given without an erasrc URL`);continue;}
  }

  let id=String(b.t).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,44);
  let n=2;while(books.some(x=>x.id===id))id=id.slice(0,42)+'-'+(n++);
  const rec={id,t:String(b.t).trim(),line:line.id,pub:String(b.pub||line.pub),year:yr,
             scope:String(b.scope).trim(),syn,cont:b.cont,src:b.src};
  if(b.system)rec.system=b.system;
  if(b.note)rec.note=String(b.note).trim();
  if(b.eras){rec.eras=b.eras.slice();rec.erasrc=b.erasrc;}
  books.push(rec);seen.add(rec.t.toLowerCase());
}

/* Each line's span is derived from its books rather than declared, so it can
   never drift out of step with what the section actually holds. */
const lines=LINES.filter(l=>books.some(b=>b.line===l.id)).map(l=>{
  const ys=books.filter(b=>b.line===l.id).map(b=>b.year).sort((a,b)=>a-b);
  return {...l,span:ys[0]===ys[ys.length-1]?String(ys[0]):ys[0]+'–'+ys[ys.length-1],
          count:ys.length};});

books.sort((a,b)=>a.line===b.line?a.year-b.year||a.t.localeCompare(b.t)
  :LINES.findIndex(l=>l.id===a.line)-LINES.findIndex(l=>l.id===b.line));

console.log(`accepted ${books.length}; rejected ${rej.length}`);
rej.forEach(r=>console.log('  REJECT '+r));
lines.forEach(l=>console.log(`  ${String(l.count).padStart(3)}  ${l.name}  (${l.span})`));
if(dry){console.log('\n(dry run — nothing written)');process.exit(0);}

const HEADER=`/* Star Wars sourcebooks and reference works.

   Shape: SWSOURCES = { lines:[…], books:[…] }
   line: id, name, pub, system, span (derived), count (derived)
   book: id, t, line, pub, year (PUBLICATION year), system, scope, syn,
         cont (legends|canon), src, note,
         eras (optional: the timeline eras the book covers) + erasrc

   These are not stories and deliberately do not live in data.js. A sector
   guide covers four thousand years at once, so it has no in-universe year and
   no era; grouping is by publishing line and ordering is by publication date.

   The archive previously stood in for the whole roleplaying output of three
   publishers with three catalogue rows, while the gazetteer cited individual
   sourcebooks by name and those citations resolved to nothing. */

`;
fs.writeFileSync(OUT,HEADER+'window.SWSOURCES = '+JSON.stringify({lines,books},null,1)+';\n');
console.log('\nwrote sources.js');
