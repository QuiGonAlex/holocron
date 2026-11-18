/* Append adjudicated weak records to data/weak-claims.json.
   Usage: node scripts/weak-add.js . <weak-batch.json> */
const fs=require('fs'),path=require('path');
const f=path.join(process.argv[2],'data/weak-claims.json');
const J=JSON.parse(fs.readFileSync(f,'utf8'));
const add=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
J.weak=J.weak.filter(w=>!add.some(a=>a.n===w.n)).concat(add);
J.generated='2026-09-08 (audit-24, wave 1); extended 2026-11-18 onward (audit-25, wave 2)';
J.what=J.what.replace(/Records after Kiros are NOT yet covered - batches 07-12 were not run\./,
  'Audit-25 wave 2 extends coverage from Kiros onward batch by batch; records not yet reached by wave 2 are NOT yet covered.');
if(!/NOT yet covered/.test(J.what))throw new Error('coverage caveat lost');
fs.writeFileSync(f,JSON.stringify(J,null,1)+'\n');
console.log(J.weak.length+' weak records');
