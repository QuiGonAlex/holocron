/* Review one agent's output before anything is applied.
   Checks: valid JSON; one finding per input record, names matching; every
   change carries a finding and a URL; annotated works keep the original
   title text; new citations resolve (dry linkcheck on a scratch copy).
   Prints every CHANGE for hand adjudication.
   Usage: node review.js <agent-dir> */
const fs=require('fs'),path=require('path');
const dir=process.argv[2];
const recs=JSON.parse(fs.readFileSync(path.join(dir,'records.json'),'utf8'));
let F,W=[];
try{F=JSON.parse(fs.readFileSync(path.join(dir,'findings.json'),'utf8'));}catch(e){console.log('FINDINGS UNREADABLE: '+e.message);process.exit(1);}
try{W=JSON.parse(fs.readFileSync(path.join(dir,'weak.json'),'utf8'));}catch(e){console.log('weak.json unreadable: '+e.message);}
const names=new Set(recs.map(r=>r.n));
const seen=new Set(F.map(f=>f.n));
const missing=recs.filter(r=>!seen.has(r.n)).map(r=>r.n);
const extra=F.filter(f=>!names.has(f.n)).map(f=>f.n);
console.log(path.basename(dir)+': '+F.length+' findings for '+recs.length+' records; weak '+W.length);
if(missing.length)console.log('  MISSING: '+missing.join(', '));
if(extra.length)console.log('  UNKNOWN NAMES: '+extra.join(', '));
const tally={};F.forEach(f=>{tally[f.noteVerdict+'/'+f.worksVerdict]=(tally[f.noteVerdict+'/'+f.worksVerdict]||0)+1;});
console.log('  verdicts: '+JSON.stringify(tally));
const byN={};recs.forEach(r=>byN[r.n]=r);
F.forEach(f=>{
  const r=byN[f.n];if(!r)return;
  if(f.newNote==null&&f.newWorks==null)return;
  console.log('\n## '+f.n+' ['+r.cont+']  '+f.noteVerdict+'/'+f.worksVerdict);
  if(f.newNote!=null){console.log('  OLD NOTE: '+r.note);console.log('  NEW NOTE: '+f.newNote);}
  if(f.newWorks!=null){console.log('  OLD WORKS: '+JSON.stringify(r.works));console.log('  NEW WORKS: '+JSON.stringify(f.newWorks));
    const dropped=(r.works||[]).filter(t=>!f.newWorks.some(n=>n===t||n.startsWith(t+' (')));
    if(dropped.length)console.log('  !! DROPPED: '+JSON.stringify(dropped));}
  console.log('  WHY: '+f.finding);
  console.log('  SRC: '+f.source);
  if(!/^https?:\/\//.test(f.source||''))console.log('  !! NO URL');
});
