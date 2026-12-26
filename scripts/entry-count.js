/* Write the catalogue's size into the three places that assert it.

   verify.js and RECOVERY.md state a count on purpose: a restore that lost
   entries must not look healthy. That makes every addition a four-number hand
   edit. This script does the edit, but only upward: a smaller catalogue than
   the last recorded one is the very thing the count exists to catch, so it
   refuses unless told the number that is meant to go.

   Usage: node scripts/entry-count.js [--removed <n>] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const w={};new Function('window',fs.readFileSync(path.join(root,'data.js'),'utf8'))(w);
const n=k=>w.SWDATA.editions.find(e=>e.key===k).eras.reduce((a,r)=>a+r.items.length,0);
const L=n('legends'),C=n('canon'),T=L+C;
const V=path.join(root,'scripts/verify.js'),v=fs.readFileSync(V,'utf8');
const old=+/ok\('(\d+) entries'/.exec(v)[1];
const at=process.argv.indexOf('--removed'),gone=at>0?+process.argv[at+1]:0;
if(T<old&&old-T!==gone){console.log(`refused: ${old} entries recorded, ${T} in data.js. If ${old-T} were removed on purpose, say --removed ${old-T}`);process.exit(1);}
const put=(f,pairs)=>{const p=path.join(root,f);let s=fs.readFileSync(p,'utf8');
  pairs.forEach(([re,to])=>{if(!re.test(s)){console.log(`${f}: cannot find ${re}`);process.exit(1);}s=s.replace(re,to);});fs.writeFileSync(p,s);};
put('scripts/verify.js',[[/ok\('\d+ entries',entries\.length===\d+/,`ok('${T} entries',entries.length===${T}`]]);
put('RECOVERY.md',[[/fewer than \d+ entries/,`fewer than ${T} entries`],[/The catalogue: \d+ entries \(\d+ Legends, \d+ Canon\)/,`The catalogue: ${T} entries (${L} Legends, ${C} Canon)`]]);
put('ARCHIVE-STATE.md',[[/\*\*\d+ entries\*\* \(\d+ Legends \/ \d+ Canon\)/,`**${T} entries** (${L} Legends / ${C} Canon)`]]);
console.log(`${old} -> ${T} entries (${L} Legends, ${C} Canon)`);
