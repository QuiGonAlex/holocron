/* Validate and apply gazetteer citation fixes: aliases, and rewrites of the
   citations themselves.

   TWO DIFFERENT REPAIRS, AND THE DIFFERENCE MATTERS.

   An ALIAS says "the gazetteer's citation is correct, and the catalogue simply
   files that work under another name" — Star Wars: X-Wing Alliance is a real
   game, and this archive catalogues its line as "X-Wing / TIE Fighter". The
   citation stays as its source wrote it; the alias table carries the mapping.

   A REWRITE says "the citation itself was wrong or too coarse" — Ando cited
   "The New Jedi Order", a nineteen-volume series, when the world appears in
   the prologue of one book. That is a data correction and it changes
   planets.js, so it demands a reason on the record and refuses to fire unless
   the exact old string is present on the exact place named.

   Refuses:
     - an alias target that is not a real catalogue title or sourcebook title
     - an alias for a citation no place actually makes (dead weight that rots)
     - an alias that collides with an existing one pointing somewhere else
     - a rewrite whose place id does not exist
     - a rewrite whose "from" string is not in that place's works
     - a rewrite with no reason

   Patch shape:
     { "aliases": { "<citation>": "<title>" | ["<title>", …] },
       "rewrites": [ {"place":"<id>","from":"…","to":"…"|["…"],"why":"…"} ] }

   Usage: node scripts/alias-apply.js <patch.json> [--dry] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const PF=path.join(root,'planets.js'), MARK='window.SWPLACES = ';
const raw=fs.readFileSync(PF,'utf8');
const head=raw.slice(0,raw.indexOf(MARK));
const load=f=>{const w={};new Function('window',fs.readFileSync(path.join(root,f),'utf8'))(w);return w;};
const G=load('planets.js').SWPLACES, D=load('data.js').SWDATA, S=(load('sources.js').SWSOURCES)||{books:[]};

const TITLES=new Set();
D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>TITLES.add(i.t.toLowerCase()))));
(S.books||[]).forEach(b=>TITLES.add(b.t.toLowerCase()));
const byId={};G.places.forEach(p=>{byId[p.id]=p;});

const patch=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const dry=process.argv.includes('--dry');
const rej=[],log=[];
G.aliases=G.aliases||{};

for(const r of (patch.rewrites||[])){
  const tag=(r.place||'?')+': '+(r.from||'?');
  const p=byId[r.place];
  if(!p){rej.push(`${tag}: no such place`);continue;}
  if(!r.why||String(r.why).trim().length<20){rej.push(`${tag}: a citation rewrite needs a reason on the record`);continue;}
  const at=(p.works||[]).indexOf(r.from);
  if(at<0){rej.push(`${tag}: that citation is not on this place — works are ${JSON.stringify(p.works||[])}`);continue;}
  const to=[].concat(r.to).map(String);
  if(!to.length||to.some(t=>!t.trim())){rej.push(`${tag}: empty replacement`);continue;}
  p.works.splice(at,1,...to);
  /* A rewrite can produce a duplicate if the place already cited the volume. */
  p.works=p.works.filter((t,i)=>p.works.indexOf(t)===i);
  log.push(`rewrite ${p.n}: "${r.from}" -> ${to.map(t=>'"'+t+'"').join(', ')}`);
}

const cited=new Set();G.places.forEach(p=>(p.works||[]).forEach(t=>cited.add(t)));
for(const [from,to] of Object.entries(patch.aliases||{})){
  const list=[].concat(to).map(String);
  const bad=list.filter(t=>!TITLES.has(t.toLowerCase()));
  if(bad.length){rej.push(`alias "${from}" -> ${bad.join(', ')}: no such catalogue entry or sourcebook`);continue;}
  if(!cited.has(from)){rej.push(`alias "${from}": no place cites this, so the alias would be dead weight`);continue;}
  const cur=G.aliases[from];
  if(cur&&JSON.stringify([].concat(cur))!==JSON.stringify(list)){
    rej.push(`alias "${from}": already points at ${JSON.stringify(cur)} — change it deliberately, not by patch`);continue;}
  G.aliases[from]=list.length===1?list[0]:list;
  log.push(`alias  "${from}" -> ${list.join(' | ')}`);
}

log.forEach(l=>console.log('  '+l));
console.log(`${log.length} applied, ${rej.length} rejected  (${Object.keys(G.aliases).length} aliases total)`);
rej.forEach(r=>console.log('  REJECT '+r));
if(!dry&&log.length){
  G.places.sort((a,b)=>a.n.localeCompare(b.n));
  fs.writeFileSync(PF,head+MARK+JSON.stringify(G,null,1)+';\n');
}else if(dry)console.log('\n(dry run — nothing written)');
