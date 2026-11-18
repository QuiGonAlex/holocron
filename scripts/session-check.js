/* Reclaim detector. Run this FIRST THING every session, before any work.

   This container has now been reclaimed FIVE times. Each time the repo
   silently rolls back to an earlier snapshot — no error, no message, nothing
   visible to the user.

   WHAT GIT DOES FOR YOU: nothing. The reflog rolls back with the tree, there
   are no dangling objects, and `git fsck --lost-found` returns empty. Every
   commit since the snapshot is simply gone.

   WHAT SAVES THE WORK: the Project mirror, and ONLY what is actually in it.
   The fifth reclaim cost a full rebuild of index.html because the mirror held
   planets.js and verify.js but not the app. Mirror every file whose loss you
   could not reconstruct — that now means planets.js, verify.js, index.html and
   data/gazetteer-pdf/systems.json — after EVERY coherent unit of work.

   Note also that uploads roll back too: a PDF attached mid-session was gone
   from the uploads directory after the reclaim. Anything derived from an
   upload must be mirrored, not re-derived.

   Usage:
     node scripts/session-check.js                 # print current fingerprint
     node scripts/session-check.js <expected.json> # compare against a manifest

   The manifest MUST come from outside the repo — claude/STATE.json in the
   Project. A copy kept inside the repo rolls back with everything else and
   would cheerfully report that the rolled-back state is correct. */
const fs=require('fs'),path=require('path'),cp=require('child_process'),root=path.join(__dirname,'..');
const load=f=>{try{const s=fs.readFileSync(path.join(root,f),'utf8');const w={};new Function('window',s)(w);return w;}catch(e){return {};}};
const W={};['data.js','paths.js','flow.js','planets.js','sources.js'].forEach(f=>Object.assign(W,load(f)));

let entries=0;(W.SWDATA?.editions||[]).forEach(e=>e.eras.forEach(er=>entries+=er.items.length));
let paths=0,stops=0;Object.values(W.SWPATHS||{}).forEach(a=>a.forEach(p=>{paths++;stops+=p.stops.length;}));
const sha=(()=>{try{return cp.execSync('git rev-parse --short HEAD',{cwd:root}).toString().trim();}catch(e){return '(no git)';}})();
const scripts=fs.readdirSync(path.join(root,'scripts')).sort();
const has=f=>fs.existsSync(path.join(root,f));

const now={
  head: sha,
  entries,
  places: (W.SWPLACES?.places||[]).length,
  /* The atlas is a second array on SWPLACES and would not be missed by a
     places-only fingerprint — a reclaim could drop 6,282 systems and this
     check would still say INTACT. */
  atlas: (W.SWPLACES?.atlas||[]).length,
  aliases: Object.keys(W.SWPLACES?.aliases||{}).length,
  /* sources.js is a third data file and could vanish the same way the atlas
     could — 61 researched books behind one `<script>` tag. */
  sources: (W.SWSOURCES?.books||[]).length,
  paths, stops,
  scripts: scripts.length,
  hasVerify: scripts.includes('verify.js'),
  /* The app is not in the fingerprint by size — it changes constantly — but
     its two newest subsystems are, because the fifth reclaim removed both and
     every data check still passed. */
  appAtlas: has('index.html') && /function matlas\(/.test(fs.readFileSync(path.join(root,'index.html'),'utf8')),
  appMatcher: has('index.html') && /function mtkeys\(/.test(fs.readFileSync(path.join(root,'index.html'),'utf8')),
  hasIndexJson: has('data/gazetteer-pdf/systems.json'),
};

const expectedPath=process.argv[2];
if(!expectedPath){console.log(JSON.stringify(now,null,1));process.exit(0);}
const want=JSON.parse(fs.readFileSync(expectedPath,'utf8'));
const drift=[];
for(const k of Object.keys(want)){
  if(k==='note'||k==='head') continue;   /* head moves legitimately */
  if(String(now[k])!==String(want[k])) drift.push(`${k}: found ${now[k]}, expected ${want[k]}`);
}
if(!drift.length){
  console.log('INTACT — '+now.places+' places, '+now.atlas+' atlas, '+now.entries+' entries, HEAD '+now.head);
  process.exit(0);
}
console.log('*** RECLAIM DETECTED — DO NOT START NEW WORK ***');
drift.forEach(d=>console.log('   '+d));
console.log('\nRestore before doing anything else:');
console.log('  - claude/backup/* in the Project is authoritative. project_read');
console.log('    returns a large doc as a file on disk, so a subagent can cp it');
console.log('    byte-exact rather than retyping it.');
console.log('  - git will NOT help: the reflog rolls back with the tree.');
process.exit(1);
