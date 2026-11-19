/* Append adjudicated weak sourcebook records to data/source-weak.json.

   The sourcebook counterpart of weak-add.js. A record here was not refuted,
   but some claim in it could not be confirmed, or two sources disagree. It is
   NOT a defect list and must not be read as one.

   Usage: node scripts/source-weak-add.js . <weak.json> <batch-label> */
const fs=require('fs'),path=require('path');
const root=process.argv[2]||'.';
const f=path.join(root,'data/source-weak.json');
const load=()=>{const w={};new Function('window',fs.readFileSync(path.join(root,'sources.js'),'utf8'))(w);return w.SWSOURCES;};
const titles=new Set(load().books.map(b=>b.t));
const J=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{
  what:'Sourcebook records that nothing refuted but whose footing is thin: a claim no reachable source carried, or two sources that disagree (most often a release date). WEAK is NOT a defect. Audit-26 (2026-11-18) gave all 229 books one adversarial pass; books added after audit-26 are NOT yet covered.',
  weak:[]};
const add=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const batch=process.argv[4]||'';
const bad=add.filter(w=>!titles.has(w.t)||!w.why||w.why.length<40||!/^https?:\/\//.test(w.source||''));
if(bad.length){console.log('REFUSED (unknown title, thin why, or no URL): '+bad.map(w=>w.t).join(' | '));process.exit(1);}
add.forEach(w=>{w.batch=batch;});
J.weak=J.weak.filter(w=>!add.some(a=>a.t===w.t)).concat(add);
fs.writeFileSync(f,JSON.stringify(J,null,1)+'\n');
console.log(J.weak.length+' weak sourcebook records');
