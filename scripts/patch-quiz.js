/* Apply a JSON patch to quizzes.js, honoring the iron workflow:
   slice at the `window.SWQUIZ = ` assignment and re-serialize with
   JSON.stringify(obj, null, 1). Never reorders banks or changes `a`
   unless the patch explicitly restates it identically.

   Patch shape:  { "<qid>": { "<index>": { "q": "...", "c": [...] } } }
   Only the keys present are replaced. `a` may be restated but must match.

   Usage: node scripts/patch-quiz.js <patch.json> [--dry]
*/
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const QF=path.join(root,'quizzes.js');
const src=fs.readFileSync(QF,'utf8');
const MARK='window.SWQUIZ = ';
const at=src.indexOf(MARK); if(at<0){console.error('assignment marker not found');process.exit(1);}
const header=src.slice(0,at+MARK.length);
const w={}; new Function('window',src)(w); const Q=w.SWQUIZ;

const patch=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const dry=process.argv.includes('--dry');
let touched=0; const errs=[];
for(const qid of Object.keys(patch)){
  const bank=Q[qid];
  if(!bank){errs.push(`no such bank: ${qid}`);continue;}
  for(const k of Object.keys(patch[qid])){
    const i=Number(k), p=patch[qid][k], q=bank[i];
    if(!q){errs.push(`${qid}[${k}]: no such question`);continue;}
    if('a' in p && p.a!==q.a){errs.push(`${qid}[${k}]: patch would change the correct index`);continue;}
    if(p.c){
      if(!Array.isArray(p.c)||p.c.length!==4){errs.push(`${qid}[${k}]: c must be 4 choices`);continue;}
      if(new Set(p.c).size!==4){errs.push(`${qid}[${k}]: duplicate choices`);continue;}
      if(p.c[q.a]!==q.c[q.a] && !p.keepAnswerText){
        errs.push(`${qid}[${k}]: correct answer text changed ("${q.c[q.a]}" -> "${p.c[q.a]}"); pass keepAnswerText to allow`);continue;}
      q.c=p.c; touched++;
    }
    if(p.q){ q.q=p.q; touched++; }
    if(p.d!==undefined && p.d!==q.d){errs.push(`${qid}[${k}]: patch would change the tier`);continue;}
  }
}
if(errs.length){console.error('REFUSED:\n  '+errs.join('\n  '));process.exit(1);}
const outText=header+JSON.stringify(Q,null,1)+';\n';
if(dry){console.log(`dry run OK — ${touched} field(s) would change`);process.exit(0);}
fs.writeFileSync(QF,outText);
console.log(`patched ${touched} field(s) across ${Object.keys(patch).length} bank(s)`);
