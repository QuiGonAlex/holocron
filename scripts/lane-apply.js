/* Validate and apply hyperlanes to planets.js.

   THE IDEA THAT MAKES THIS HONEST. This archive will not invent a coordinate,
   which is exactly why it had no hyperlanes for sixteen audits: a trade route
   drawn on a picture is a line somebody guessed. So a lane here is NOT a list
   of points. It is an ORDERED LIST OF CHARTED WORLDS the route is documented
   as passing through, and the map draws through the positions those worlds
   already have. Every vertex on the line is a fact the archive already held.

   The cost of that rule is real and is recorded rather than hidden: a route's
   documented waypoint that the archive has not charted is dropped from the
   sequence and listed in `omit`, which doubles as the to-chart list.

   WHAT THIS REFUSES:
     - a stop that is not a charted place (never a near-match, never a guess)
     - fewer than three stops — two points is a claim, not a route
     - a missing or non-http source
     - a bad continuity value
     - A ZIG-ZAG. Wookieepedia route articles often list worlds in the order
       various novels mentioned them, which is not the order you travel them.
       Drawn straight, that produces a line that crosses the galaxy and comes
       back. So the path length through the grid is compared against the
       straight-line distance between its endpoints, and a route that wanders
       more than DETOUR times as far as it needs to is rejected as mis-ordered.
       One giant hop among small ones is caught the same way.

   Patch shape:
     [ {"id":"perlemian","name":"The Perlemian Trade Route",
        "stops":["Coruscant","Alsakan",…], "dir":"Core end first",
        "cont":"legends|canon|both", "desc":"…", "omit":[…], "src":"https://…"} ]

   Usage: node scripts/lane-apply.js <patch.json> [--dry] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const PF=path.join(root,'planets.js'), MARK='window.SWPLACES = ';
const raw=fs.readFileSync(PF,'utf8');
const head=raw.slice(0,raw.indexOf(MARK));
const G=(()=>{const w={};new Function('window',raw)(w);return w.SWPLACES;})();

const DETOUR=2.0;      /* how far a real route may wander vs. its endpoints */
const HOP=0.55;        /* no single leg may be this much of the whole path */
const CONT=['legends','canon','both'];

const byName={};G.places.forEach(p=>{byName[p.n.toLowerCase()]=p;});
const cell=g=>{const m=/^([A-Z])-(\d+)$/.exec(g||'');return m?{x:m[1].charCodeAt(0)-65,y:+m[2]-1}:null;};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

const patch=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const dry=process.argv.includes('--dry');
G.lanes=G.lanes||[];
const byId={};G.lanes.forEach(l=>{byId[l.id]=l;});
const rej=[],log=[];let added=0,updated=0;

for(const L of patch){
  const tag=L.id||L.name||'(unnamed)';
  if(!L.id||!/^[a-z0-9][a-z0-9-]*$/.test(L.id)){rej.push(`${tag}: bad id`);continue;}
  if(!L.name||!L.desc){rej.push(`${tag}: needs a name and a description`);continue;}
  if(!CONT.includes(L.cont)){rej.push(`${tag}: cont must be ${CONT.join('|')}`);continue;}
  if(!L.src||!/^https?:\/\//.test(L.src)){rej.push(`${tag}: needs a source URL`);continue;}
  if(!Array.isArray(L.stops)||L.stops.length<3){rej.push(`${tag}: a route needs at least three charted stops`);continue;}

  const ids=[],missing=[];
  for(const n of L.stops){
    const p=byName[String(n).toLowerCase()];
    if(!p){missing.push(n);continue;}
    ids.push(p.id);
  }
  if(missing.length){
    rej.push(`${tag}: not charted — ${missing.join(', ')}. Chart them first, or move them to "omit"`);continue;}
  if(new Set(ids).size!==ids.length){rej.push(`${tag}: a world appears twice in the sequence`);continue;}

  /* Geometry: is this an ordering or a shuffle? */
  const pts=ids.map(id=>cell(G.places.find(p=>p.id===id).g));
  if(pts.some(p=>!p)){rej.push(`${tag}: a stop has an unreadable grid square`);continue;}
  let total=0,longest=0;
  for(let i=1;i<pts.length;i++){const d=dist(pts[i-1],pts[i]);total+=d;if(d>longest)longest=d;}
  const span=dist(pts[0],pts[pts.length-1]);
  const detour=span>0.5?total/span:Infinity;
  if(detour>DETOUR){
    rej.push(`${tag}: the sequence wanders ${detour.toFixed(1)}x further than its endpoints are apart — `+
      `that is a list in mention-order, not travel-order`);continue;}
  if(longest/total>HOP){
    rej.push(`${tag}: one leg is ${Math.round(longest/total*100)}% of the whole route — a stop is out of place`);continue;}

  const rec={id:L.id,name:String(L.name).trim(),stops:ids,cont:L.cont,
             desc:String(L.desc).trim(),src:L.src};
  if(L.dir)rec.dir=String(L.dir).trim();
  if(L.era)rec.era=String(L.era).trim();
  if(Array.isArray(L.omit)&&L.omit.length)rec.omit=L.omit.map(String);
  if(byId[L.id]){Object.assign(byId[L.id],rec);updated++;}
  else{G.lanes.push(rec);byId[L.id]=rec;added++;}
  log.push(`  ${L.id.padEnd(22)} ${ids.length} stops · detour ${detour.toFixed(2)}x · `+
           `${(L.omit||[]).length} documented stops not yet charted`);
}

log.forEach(l=>console.log(l));
console.log(`\nadded ${added}, updated ${updated}, rejected ${rej.length}  (${G.lanes.length} lanes)`);
rej.forEach(r=>console.log('  REJECT '+r));
if(dry){console.log('\n(dry run — nothing written)');process.exit(0);}
if(added||updated)fs.writeFileSync(PF,head+MARK+JSON.stringify(G,null,1)+';\n');
