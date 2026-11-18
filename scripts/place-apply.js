/* Validate and apply a sourced gazetteer patch to planets.js.

   Patch shape — an array of place records:
   [ { "id":"coruscant", "n":"Coruscant", "g":"L-9", "r":"Core Worlds",
       "sec":"Coruscant sector", "k":"planet", "cont":"both",
       "note":"…", "works":["Episode IV — A New Hope", …], "src":"https://…" }, … ]

   Refuses anything unusable, because a map is only worth having if the
   coordinates are real:
     - `g` must be a Standard Galactic Grid square, column A-Z, row 1-26
     - id unique, lowercase-hyphen, and stable
     - region must be one of the published astrographic regions
     - `k` (kind) must be a known type
     - `cont` must be legends | canon | both
     - a source URL is mandatory — no coordinate enters without one

   Usage: node scripts/place-apply.js <patch.json|dir> [--dry]
*/
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const PF=path.join(root,'planets.js');
const MARK='window.SWPLACES = ';
const HEADER=require('./planets-header.js');

const REGIONS=["Deep Core","Core Worlds","Colonies","Inner Rim","Expansion Region",
  "Mid Rim","Outer Rim","Wild Space","Unknown Regions","Hutt Space","Extragalactic"];
const KINDS=["planet","moon","star","system","station","construct","region","cluster","nebula"];
const CONT=["legends","canon","both"];

let DB={places:[],lanes:[],zones:[],links:{}};
if(fs.existsSync(PF)){
  const src=fs.readFileSync(PF,'utf8');const w={};new Function('window',src)(w);
  if(w.SWPLACES)DB=w.SWPLACES;
}

const arg=process.argv[2],dry=process.argv.includes('--dry');
const files=fs.statSync(arg).isDirectory()
  ? fs.readdirSync(arg).filter(f=>f.endsWith('.json')).map(f=>path.join(arg,f))
  : [arg];

const byId={};DB.places.forEach(p=>{byId[p.id]=p;});
const byName={};DB.places.forEach(p=>{byName[p.n.toLowerCase()]=p.id;});
let added=0,updated=0;const rej=[];

for(const f of files){
  let patch;try{patch=JSON.parse(fs.readFileSync(f,'utf8'));}
  catch(e){rej.push(`${path.basename(f)}: unparseable JSON (${e.message})`);continue;}
  if(!Array.isArray(patch)){rej.push(`${path.basename(f)}: expected an array`);continue;}
  for(const p of patch){
    const tag=p&&(p.id||p.n)||'(unnamed)';
    if(!p||typeof p!=='object'){rej.push(`${tag}: not an object`);continue;}
    if(!p.id||!/^[a-z0-9][a-z0-9-]*$/.test(p.id)){rej.push(`${tag}: bad id`);continue;}
    if(!p.n||!String(p.n).trim()){rej.push(`${tag}: missing name`);continue;}
    if(!p.g||!/^[A-Z]-([1-9]|1[0-9]|2[0-6])$/.test(p.g)){
      rej.push(`${tag}: grid square "${p.g}" is not a valid A-Z / 1-26 square`);continue;}
    if(!REGIONS.includes(p.r)){rej.push(`${tag}: region "${p.r}" not recognised`);continue;}
    if(!KINDS.includes(p.k)){rej.push(`${tag}: kind "${p.k}" not recognised`);continue;}
    if(!CONT.includes(p.cont)){rej.push(`${tag}: cont "${p.cont}" must be legends|canon|both`);continue;}
    if(!p.src||!/^https?:\/\//.test(p.src)){rej.push(`${tag}: needs a source URL for its coordinate`);continue;}
    /* A name collision is a collision only when the two records would appear
       in the same continuity VIEW. One legends and one canon record may share
       a name as a deliberate continuity split (Anaxes, decided 2026-09-01);
       a "both" record shows in every view and collides with everything. */
    const other=byName[String(p.n).toLowerCase()];
    if(other&&other!==p.id){
      const oc=(byId[other]||{}).cont;
      const disjoint=(oc==='legends'&&p.cont==='canon')||(oc==='canon'&&p.cont==='legends');
      if(!disjoint){rej.push(`${tag}: name collides with existing id "${other}" (cont ${oc} vs ${p.cont})`);continue;}
    }
    /* Near-duplicate guard. Exact-name matching let nine duplicate worlds in:
       the poster abbreviates and truncates, so "Hosnian Pr." and "Hosnian
       Prime", or "Brentaal" and "Brentaal IV", land in the same square as two
       records and no equality test notices. Anything within one edit, or a
       prefix of a neighbour in the same square, has to be resolved by hand —
       either it is the same world (merge) or it needs `map` set to say the
       short form is the poster's label. */
    const near=DB.places.filter(q=>{
      if(q.id===p.id||q.g!==p.g)return false;
      const a=String(p.n).toLowerCase().replace(/[^a-z0-9]/g,''),b=q.n.toLowerCase().replace(/[^a-z0-9]/g,'');
      if(a===b)return true;
      if((b.startsWith(a)&&a.length>=4)||(a.startsWith(b)&&b.length>=4))return true;
      const m=[];for(let i=0;i<=b.length;i++)m[i]=[i];for(let j=0;j<=a.length;j++)m[0][j]=j;
      for(let i=1;i<=b.length;i++)for(let j=1;j<=a.length;j++)
        m[i][j]=b[i-1]===a[j-1]?m[i-1][j-1]:Math.min(m[i-1][j-1]+1,m[i][j-1]+1,m[i-1][j]+1);
      return m[b.length][a.length]<=1;});
    if(near.length&&!p.allowNear){
      rej.push(`${tag}: near-duplicate of ${near.map(q=>`"${q.n}" (${q.id})`).join(', ')} in ${p.g} — merge it, or set "allowNear":true with a note saying why they are distinct`);continue;}
    const rec={id:p.id,n:String(p.n).trim(),g:p.g,r:p.r,k:p.k,cont:p.cont,src:p.src};
    if(p.sec)rec.sec=String(p.sec).trim();
    if(p.note)rec.note=String(p.note).trim();
    /* `map`: the label as printed on the poster, when it differs from the
       name. `mapg`: the poster's square, when we deliberately store another —
       must come with a note explaining the override. */
    if(p.map)rec.map=String(p.map).trim();
    if(p.mapg){
      if(!/^[A-Z]-([1-9]|1[0-9]|2[0-6])$/.test(p.mapg)){rej.push(`${tag}: mapg "${p.mapg}" is not a valid square`);continue;}
      if(!p.note){rej.push(`${tag}: mapg overrides the poster and needs a note saying why`);continue;}
      rec.mapg=p.mapg;
    }
    if(Array.isArray(p.works)&&p.works.length)rec.works=p.works.map(String);
    if(byId[p.id]){Object.assign(byId[p.id],rec);updated++;}
    else{DB.places.push(rec);byId[p.id]=rec;byName[rec.n.toLowerCase()]=rec.id;added++;}
  }
}
/* Promoting a system out of the base layer. The atlas holds every system in the
   official index the archive does NOT cover; the moment a world gets a curated
   record it stops belonging there, and leaving it in both tiers paints two dots
   in one square and trips verify's shadow check. Adding Thustra by hand did
   exactly that, so the applier now does the removal instead of the next person
   remembering to. */
if(Array.isArray(DB.atlas)){
  /* Match on (NAME, GRID), not name. The official index holds two Junctions and
     two Ossiathoras in different squares, and charting the Junction on the
     Hydian Way at O-5 removed BOTH — silently deleting a real index row for a
     different system that nobody had researched. A name is not an identity
     here; that is written down in three other places in this project and it
     caught this one out anyway. */
  const arc=new Set();DB.places.forEach(p=>{
    arc.add(p.n.toLowerCase()+'|'+p.g);
    if(p.map)arc.add(p.map.toLowerCase()+'|'+(p.mapg||p.g));});
  const before=DB.atlas.length;
  DB.atlas=DB.atlas.filter(a=>!arc.has(String(a.n).toLowerCase()+'|'+a.g));
  const gone=before-DB.atlas.length;
  if(gone)console.log(`promoted ${gone} system${gone===1?'':'s'} out of the atlas base layer into the archive`);
}
DB.places.sort((a,b)=>a.n.localeCompare(b.n));
console.log(`added ${added}, updated ${updated}; rejected ${rej.length}  (gazetteer now ${DB.places.length} places)`);
rej.slice(0,50).forEach(r=>console.log('  REJECT '+r));
if(rej.length>50)console.log(`  … and ${rej.length-50} more`);
if(!dry&&(added||updated))fs.writeFileSync(PF,HEADER+MARK+JSON.stringify(DB,null,1)+';\n');
