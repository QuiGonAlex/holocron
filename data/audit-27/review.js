/* Review one agent's quiz findings, and build a patch-quiz.js patch.
   Prints every proposed change with mechanical checks; with --patch <out>
   writes {qid:{i:{q?,c?,keepAnswerText?}}} for the findings not rejected in
   <agent-dir>/reject.json (an array of "qid[i]").
   Usage: node review.js <agent-dir> [--patch out.json] */
const fs=require('fs'),path=require('path');
const dir=process.argv[2];
const banks=JSON.parse(fs.readFileSync(path.join(dir,'banks.json'),'utf8'));
let F,W=[];
try{F=JSON.parse(fs.readFileSync(path.join(dir,'findings.json'),'utf8'));}catch(e){console.log('FINDINGS UNREADABLE: '+e.message);process.exit(1);}
try{W=JSON.parse(fs.readFileSync(path.join(dir,'weak.json'),'utf8'));}catch(e){}
const rejP=path.join(dir,'reject.json');
const REJ=new Set(fs.existsSync(rejP)?JSON.parse(fs.readFileSync(rejP,'utf8')):[]);
const Q={};banks.forEach(b=>b.questions.forEach(q=>{Q[b.qid+'['+q.i+']']={...q,qid:b.qid,works:b.works};}));
const seen=new Set(F.map(f=>f.qid+'['+f.i+']'));
const missing=Object.keys(Q).filter(k=>!seen.has(k));
const tally={};F.forEach(f=>{tally[f.verdict]=(tally[f.verdict]||0)+1;});
console.log(path.basename(dir)+': '+F.length+' findings for '+Object.keys(Q).length+' questions; weak '+W.length);
console.log('  verdicts: '+JSON.stringify(tally));
if(missing.length)console.log('  MISSING '+missing.length+': '+missing.slice(0,12).join(' ')+(missing.length>12?' ...':''));
const patch={};let n=0,bad=0;
const quiet=process.argv.includes('--quiet');
F.forEach(f=>{
  if(!f.set)return;
  const key=f.qid+'['+f.i+']',o=Q[key];
  if(!o){console.log('\n!! UNKNOWN '+key);bad++;return;}
  const probs=[];
  const c=f.set.c||o.c;
  if(f.set.c){
    if(!Array.isArray(c)||c.length!==4)probs.push('c is not 4 choices');
    else{
      if(new Set(c).size!==4)probs.push('duplicate choices');
      const others=c.filter((_,j)=>j!==o.a).map(s=>s.length);
      if(c[o.a].length-Math.max(...others)>=8)probs.push('correct answer visibly longest (+'+(c[o.a].length-Math.max(...others))+')');
    }
  }
  if(!/^https?:\/\//.test(f.source||''))probs.push('no URL');
  if(!f.finding||f.finding.length<20)probs.push('no finding');
  const rej=REJ.has(key);
  if(!quiet||probs.length){
    console.log('\n## '+key+'  ['+f.verdict+'] d'+o.d+(rej?'  REJECTED':'')+'   '+o.works.join(' | '));
    if(f.set.q){console.log('  Q  '+o.q);console.log('  -> '+f.set.q);}else console.log('  Q  '+o.q);
    if(f.set.c){console.log('  C  '+o.c.map((s,j)=>(j===o.a?'*':'')+s).join(' | '));console.log('  -> '+c.map((s,j)=>(j===o.a?'*':'')+s).join(' | '));}
    console.log('  WHY '+f.finding);console.log('  SRC '+f.source);
    if(probs.length)console.log('  !! '+probs.join('; '));
  }
  if(probs.length){bad++;return;}
  if(rej)return;
  const p={};
  if(f.set.q)p.q=f.set.q;
  if(f.set.c){p.c=c;if(c[o.a]!==o.c[o.a])p.keepAnswerText=true;}
  (patch[f.qid]=patch[f.qid]||{})[f.i]=p;n++;
});
console.log('\n'+n+' fixes patchable, '+bad+' with mechanical problems, '+REJ.size+' rejected by hand');
const pi=process.argv.indexOf('--patch');
if(pi>0){fs.writeFileSync(process.argv[pi+1],JSON.stringify(patch,null,1));console.log('wrote '+process.argv[pi+1]);}
