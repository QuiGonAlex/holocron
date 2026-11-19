/* Review one agent's sourcebook findings before anything is applied.
   Usage: node review.js <agent-dir> */
const fs=require('fs'),path=require('path');
const dir=process.argv[2];
const recs=JSON.parse(fs.readFileSync(path.join(dir,'records.json'),'utf8'));
let F,W=[];
try{F=JSON.parse(fs.readFileSync(path.join(dir,'findings.json'),'utf8'));}catch(e){console.log('FINDINGS UNREADABLE: '+e.message);process.exit(1);}
try{W=JSON.parse(fs.readFileSync(path.join(dir,'weak.json'),'utf8'));}catch(e){console.log('weak.json unreadable: '+e.message);}
const byT={};recs.forEach(r=>byT[r.t]=r);
const seen=new Set(F.map(f=>f.t));
const missing=recs.filter(r=>!seen.has(r.t)).map(r=>r.t);
const extra=F.filter(f=>!byT[f.t]).map(f=>f.t);
console.log(path.basename(dir)+': '+F.length+' findings for '+recs.length+' records; weak '+W.length);
if(missing.length)console.log('  MISSING: '+missing.join(' | '));
if(extra.length)console.log('  UNKNOWN TITLES: '+extra.join(' | '));
const tally={};F.forEach(f=>{tally[f.verdict]=(tally[f.verdict]||0)+1;});
console.log('  verdicts: '+JSON.stringify(tally)+'; changes: '+F.filter(f=>f.set).length);
F.forEach(f=>{
  if(!f.set)return;const r=byT[f.t];if(!r)return;
  console.log('\n## '+f.t+'  ['+f.verdict+']');
  for(const [k,v] of Object.entries(f.set)){
    console.log('  '+k.toUpperCase()+': '+JSON.stringify(r[k]));
    console.log('  '+' '.repeat(k.length)+'  -> '+JSON.stringify(v)+(k==='syn'?'  ('+String(v).length+' chars)':''));
    if(k==='syn'&&(String(v).length<80||String(v).length>185))console.log('  !! SYN LENGTH');
  }
  console.log('  WHY: '+f.finding);
  console.log('  SRC: '+f.source);
});
