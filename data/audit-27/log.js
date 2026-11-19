/* Append an applied batch's quiz fixes to data/quiz-verify.log.
   Usage: node log.js <agent-dir> <repo> */
const fs=require('fs'),path=require('path');
const dir=process.argv[2],repo=process.argv[3];
const banks=JSON.parse(fs.readFileSync(path.join(dir,'banks.json'),'utf8'));
const F=JSON.parse(fs.readFileSync(path.join(dir,'findings.json'),'utf8'));
const rejP=path.join(dir,'reject.json');
const REJ=new Set(fs.existsSync(rejP)?JSON.parse(fs.readFileSync(rejP,'utf8')):[]);
const Q={};banks.forEach(b=>b.questions.forEach(q=>{Q[b.qid+'['+q.i+']']=q;}));
const out=[];
F.forEach(f=>{
  if(!f.set)return;const k=f.qid+'['+f.i+']';if(REJ.has(k))return;const o=Q[k];
  out.push(k+'  '+f.verdict);
  if(f.set.q)out.push('    q: '+o.q+'\n    -> '+f.set.q);
  if(f.set.c)out.push('    c: '+o.c.join(' | ')+'\n    -> '+f.set.c.join(' | ')+'   (answer slot '+o.a+')');
  out.push('    '+f.finding+'\n    '+f.source);
});
fs.appendFileSync(path.join(repo,'data/quiz-verify.log'),out.join('\n')+'\n');
console.log('logged '+out.filter(l=>/^\S/.test(l)).length+' fixes');
