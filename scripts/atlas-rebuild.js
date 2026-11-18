/* Rebuild the atlas base layer from the official index, and verify it matches.

   WHY. planets.js is 1.6 MB and 96% of that is the atlas: 6,281 systems copied
   out of the official Star Systems index. Mirroring it into the Project costs
   ~430k tokens against a 2M cap, which is most of the budget spent on data that
   is DERIVED — every field comes from data/gazetteer-pdf/systems.json plus the
   poster transcription, both of which are already mirrored.

   So the atlas does not need to be backed up. It needs to be reproducible.

   `node scripts/atlas-rebuild.js --check` rebuilds it and compares, and is the
   proof that claim is still true. `--write` regenerates it after a restore.

   The rule the layer encodes: the atlas holds every system in the index that
   the archive has NOT curated, keyed on (name, grid) because a NAME IS NOT
   UNIQUE — the index holds two Junctions and two Ossiathoras, and matching on
   name alone silently drops the second one.
*/
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const PF=path.join(root,'planets.js'), MARK='window.SWPLACES = ';
const raw=fs.readFileSync(PF,'utf8');
/* Always write the CANONICAL header, never whatever header the file currently
   carries. Restoring the stripped mirror copy and rebuilding would otherwise
   leave the "ATLAS STRIPPED" warning on a file that is whole again — the
   rehearsal caught exactly that. */
const HEADER=require('./planets-header.js');
const G=(()=>{const w={};new Function('window',raw)(w);return w.SWPLACES;})();

const IDX=path.join(root,'data/gazetteer-pdf/systems.json');
if(!fs.existsSync(IDX)){
  console.error('MISSING data/gazetteer-pdf/systems.json — the atlas cannot be rebuilt without the\n'+
    'parsed official index. Restore it from claude/backup/systems.json first.');
  process.exit(1);
}
const rows=JSON.parse(fs.readFileSync(IDX,'utf8'));
const SRC='https://cdnvideo.dolimg.com/cdn_assets/02834527f17e4165d39a069a88161e5e330cd883.pdf';
const REGION={'Outer Rim Territories':'Outer Rim','Core Worlds':'Core Worlds','Colonies':'Colonies',
  'Inner Rim':'Inner Rim','Expansion Region':'Expansion Region','Mid Rim':'Mid Rim','Deep Core':'Deep Core',
  'Wild Space':'Wild Space','Unknown Regions':'Unknown Regions','Hutt Space':'Hutt Space','Extragalactic':'Extragalactic'};

/* Curated worlds are excluded by NAME — a world the archive has researched
   should never also appear as an anonymous index dot.

   And by SYSTEM-OF, which is the subtler half. The index lists the SYSTEM;
   the archive charts the PLANET. "Aduba" in U-11 is the system whose third
   world is Aduba-3, already curated in U-11; "Telos" in Q-4 is Telos IV's
   system; "Yavin" in P-6 covers both Yavin 4 and Yavin Prime. Fourteen systems
   are excluded on this rule, and without it the map paints a second anonymous
   dot on top of a world it has already researched.

   The guard is deliberately narrow — the curated name must begin with the
   index name, sit in the SAME GRID SQUARE, and continue with a PLANET
   DESIGNATOR: a Roman numeral, a number, Prime, Major, Minor, or a
   parenthetical alias. An earlier version of this idea elsewhere in the
   project used edit distance and wrongly merged Genon with Denon, Kant with
   Krant and Reyna with Reena. Prefix-plus-square-plus-designator does not have
   that failure mode.

   The designator list is the whole point, and "Moon" and "Nebula" are
   deliberately NOT on it. Rishi Moon is not the Rishi system and the Dreighton
   Nebula is not the Dreighton system — those name different objects that
   happen to share a square, and both index rows are real systems the archive
   has not charted. Dropping them would delete two true rows. */
/* Keyed on (NAME, GRID). The index holds two Junctions and two Ossiathoras in
   different squares; the archive charts one Junction, and excluding by name
   alone deleted the other — a real index row for a different system nobody has
   researched. */
const curated=new Set();
G.places.forEach(p=>{curated.add(p.n.toLowerCase()+'|'+p.g);
  if(p.map)curated.add(p.map.toLowerCase()+'|'+(p.mapg||p.g));});
const bySquare={};
G.places.forEach(p=>{(bySquare[p.g]=bySquare[p.g]||[]).push(p.n.toLowerCase());
  if(p.map)bySquare[p.g].push(p.map.toLowerCase());});
const DESIG=/^(?:[ -](?:[ivxlc]+|\d+|prime|major|minor)|\s*\()/;
const systemOf=(name,g)=>{
  const lo=String(name).toLowerCase(), here=bySquare[g]||[];
  return here.some(n=>n.length>lo.length&&n.startsWith(lo)&&DESIG.test(n.slice(lo.length)));
};

/* `mapok` marks an index system that is also PRINTED on the DK Galaxy Map
   poster. The transcription is an object keyed by lowercased label, each value
   {n, g, k} — an earlier version of this loader guessed it was an array and
   silently produced a poster set of size zero, which cost 268 mapok flags and
   was invisible until the rebuild was diffed byte-for-byte against the real
   file. Keyed on NAME ALONE, deliberately: the poster and the index disagree
   about squares roughly 3% of the time — that is the documented reason the
   index outranks the poster — so requiring the squares to agree would drop the
   flag from exactly the systems where the disagreement is the interesting
   fact. mapok means "this name is printed on the poster", nothing more. */
const poster=(()=>{
  const f=path.join(root,'data/map-transcription.json');
  if(!fs.existsSync(f)){
    console.error('MISSING data/map-transcription.json — rebuilding without it would drop every\n'+
      'mapok flag. Restore it from claude/backup/map-transcription.json first.');
    process.exit(1);
  }
  const t=JSON.parse(fs.readFileSync(f,'utf8'));
  /* The poster ABBREVIATES, and the index does not: "Golatha Neb." against
     "Golatha Nebula", "Killun Sta." against "Killun Station", "Dinwa Pr."
     against "Dinwa Prime". Nine atlas records keep the poster's printed label
     in `map` for exactly this reason, so the expansion has to be applied here
     or those nine come back without it. */
  const EXPAND={'neb.':'nebula','sta.':'station','pr.':'prime','cl.':'cluster',
                'min.':'minor','pts.':'points','div.':'divide','tri.':'triangle'};
  const m=new Map();          /* expanded lowercase name -> the poster's own label */
  Object.keys(t).forEach(k=>{
    const v=t[k];if(!v||!v.n)return;
    const label=String(v.n);
    const lo=label.toLowerCase();
    if(!m.has(lo))m.set(lo,null);            /* printed exactly as the index has it */
    const parts=lo.split(' ');
    const last=parts[parts.length-1];
    if(EXPAND[last]){
      const full=parts.slice(0,-1).concat(EXPAND[last]).join(' ');
      if(!m.has(full)||m.get(full)===null)m.set(full,label);
    }
  });
  return m;
})();

const seen={},out=[];
for(const r of rows){
  if(!r.n||!r.g)continue;
  if(curated.has(String(r.n).toLowerCase()+'|'+r.g))continue;
  if(systemOf(r.n,r.g))continue;
  const region=REGION[r.r]||r.r;
  /* (name, grid) — two systems really can share a name. */
  const key=(r.n+'|'+r.g).toLowerCase();
  if(seen[key])continue; seen[key]=1;
  /* Apostrophes are DELETED, not turned into separators: Ab'Bshingh is
     a-abbshingh, not a-ab-bshingh. Getting this wrong renamed 300-odd ids and
     was the last difference between the rebuild and the real file. */
  const slug=String(r.n).toLowerCase().replace(/['’]/g,'')
    .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  let id='a-'+slug, n=2;
  while(out.some(x=>x.id===id))id='a-'+slug+'-'+(n++);
  const rec={id,n:String(r.n),g:r.g,r:region,k:'system',cont:'unknown',src:SRC};
  if(r.sec)rec.sec=r.sec;
  const plo=String(r.n).toLowerCase();
  if(poster.has(plo)){const lab=poster.get(plo);if(lab)rec.map=lab;rec.mapok=1;}
  out.push(rec);
}
/* The file keeps the atlas sorted by name, so the rebuild must too or the
   comparison below is meaningless and every restore churns the whole file. */
out.sort((a,b)=>a.n.localeCompare(b.n));

const cur=G.atlas||[];
/* Compare EVERY field, in order, not a chosen subset. The first version of
   this check keyed on name|grid|region|sector and cheerfully reported MATCH
   while the rebuild was missing all 268 mapok flags and had the whole array in
   a different order. A verification that only looks where you expect trouble
   is not a verification. */
const norm=a=>a.map(x=>JSON.stringify(x));
const A=norm(out),B=norm(cur);
const same=A.length===B.length&&A.every((v,i)=>v===B[i]);

/* --strip writes the mirror copy: everything except the 6,281 derived rows.
   The header shouts the missing step, because a planets.js restored without
   its atlas looks complete and paints a map with 506 dots instead of 6,787. */
if(process.argv.includes('--strip')){
  const dest=process.argv[process.argv.indexOf('--strip')+1]||path.join(root,'dist/planets-noatlas.js');
  const lite={...G,atlas:[]};
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.writeFileSync(dest,
    '/* MIRROR COPY — THE ATLAS HAS BEEN STRIPPED OUT.\n\n'+
    '   This is planets.js with its 6,281-system atlas layer removed, because\n'+
    '   every field of that layer is derived from data/gazetteer-pdf/systems.json\n'+
    '   and copying it into the Project costs ~430k tokens against a 2M cap.\n\n'+
    '   AFTER RESTORING THIS FILE OVER planets.js, RUN:\n'+
    '       node scripts/atlas-rebuild.js --write\n\n'+
    '   It needs data/gazetteer-pdf/systems.json (mirrored as\n'+
    '   claude/backup/systems.json) and data/map-transcription.json. Without\n'+
    '   that step the map paints '+G.places.length+' worlds instead of '+
    (G.places.length+G.atlas.length)+', and looks fine while doing it.\n'+
    '   scripts/verify.js checks on every run that the rebuild still reproduces\n'+
    '   the file exactly. */\n\n'+
    MARK+JSON.stringify(lite,null,1)+';\n');
  const kb=n=>(fs.statSync(n).size/1024).toFixed(0)+' KB';
  console.log(`wrote ${dest}\n  ${kb(dest)} against ${kb(PF)} for the full file`);
  process.exit(0);
}
if(process.argv.includes('--write')){
  G.atlas=out;
  fs.writeFileSync(PF,HEADER+MARK+JSON.stringify(G,null,1)+';\n');
  console.log(`wrote ${out.length} atlas systems into planets.js`);
  process.exit(0);
}
console.log(`rebuilt ${out.length} from the index; file holds ${cur.length}`);
if(same)console.log('MATCH — the atlas is fully reproducible from data/gazetteer-pdf/systems.json,\n'+
  'so it does not need to be mirrored; mirror the index instead.');
else{
  const onlyA=A.filter(x=>!B.includes(x)).slice(0,5), onlyB=B.filter(x=>!A.includes(x)).slice(0,5);
  console.log('DIFFERS — do not drop the atlas from the mirror until this is understood.');
  if(onlyA.length)console.log('  rebuild has, file lacks:  '+onlyA.join(' / '));
  if(onlyB.length)console.log('  file has, rebuild lacks:  '+onlyB.join(' / '));
  process.exit(1);
}
