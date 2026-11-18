/* Merge hand adjudications into an agent's findings.
   overrides.json: { "<name>": {<fields to replace>} | "REJECT" }
   REJECT drops the proposed change and keeps the record as a confirmed-clean
   pass only if the reviewer's verdict allows; here it simply removes newNote /
   newWorks so nothing changes, and records the overrule in `finding`.
   Usage: node adjudicate.js <agent-dir> [overrides.json] */
const fs=require('fs'),path=require('path');
const dir=process.argv[2];
const F=JSON.parse(fs.readFileSync(path.join(dir,'findings.json'),'utf8'));
const O=process.argv[3]?JSON.parse(fs.readFileSync(process.argv[3],'utf8')):{};
for(const [n,o] of Object.entries(O)){
  const f=F.find(x=>x.n===n);
  if(!f)throw new Error('no finding for '+n);
  if(o==='REJECT'){delete f.newNote;delete f.newWorks;continue;}
  Object.assign(f,o);
}
fs.writeFileSync(path.join(dir,'findings.adjudicated.json'),JSON.stringify(F,null,1));
const W=fs.existsSync(path.join(dir,'weak.json'))?JSON.parse(fs.readFileSync(path.join(dir,'weak.json'),'utf8')):[];
const batch=8+Number(path.basename(dir).replace(/\D/g,''));
W.forEach(w=>{w.batch=batch;});
fs.writeFileSync(path.join(dir,'weak.batch.json'),JSON.stringify(W,null,1));
console.log('adjudicated '+F.length+' findings ('+Object.keys(O).length+' overrides), '+W.length+' weak, batch '+batch);
