/* Apply field-level corrections to sources.js, through source-apply.js.

   WHY. source-apply.js is the gate for the sourcebook shelf, but it rebuilds
   the whole file from a complete list, so a fact-check that corrects one year
   or one synopsis had no way in except hand-editing sources.js — which would
   bypass every rule source-apply enforces. This script exports the current
   shelf in source-apply's input shape, applies the patches, and hands the
   result back to source-apply. Nothing reaches the file that source-apply
   would refuse.

   It refuses on its own account:
     - a title that matches no book
     - a field outside year, pub, syn, scope, note, cont, src, eras, erasrc
     - eras without erasrc, or the reverse: a mapping travels with its evidence
     - a change with no finding (>20 chars) or no fetched source URL
     - a value identical to the current one
   and, after source-apply has run, it checks that every book id survived
   unchanged, because the gazetteer and the app key on those ids.

   Findings shape (array):
     { "t":"<exact title>", "set":{ "year":1994, "syn":"…" },
       "finding":"…", "source":"https://…" }
   Records without "set" are confirmations and are skipped.

   Usage: node scripts/source-patch.js <findings.json> [--dry] */
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const root=path.join(__dirname,'..');
const load=()=>{const w={};new Function('window',fs.readFileSync(path.join(root,'sources.js'),'utf8'))(w);return w.SWSOURCES;};
const S=load();
const lineName={};S.lines.forEach(l=>{lineName[l.id]=l.name;});
const books=S.books.map(b=>({...b,line:lineName[b.line]}));
const byT={};books.forEach(b=>{byT[b.t]=b;});

const FIELDS=['year','pub','syn','scope','note','cont','src','eras','erasrc'];
const IN=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const dry=process.argv.includes('--dry');
const rej=[],log=[];let changed=0;
for(const f of IN){
  if(!f.set)continue;
  const tag=f.t||'(no title)';
  const b=byT[f.t];
  if(!b){rej.push(tag+': no sourcebook with that exact title');continue;}
  if(!f.finding||String(f.finding).trim().length<20){rej.push(tag+': no usable finding');continue;}
  if(!/^https?:\/\//.test(String(f.source||''))){rej.push(tag+': no fetched source URL');continue;}
  const bad=Object.keys(f.set).filter(k=>!FIELDS.includes(k));
  if(bad.length){rej.push(tag+': cannot set '+bad.join(', '));continue;}
  if(('eras' in f.set)!==('erasrc' in f.set)){rej.push(tag+': eras and erasrc must be set together');continue;}
  const same=Object.keys(f.set).filter(k=>String(f.set[k])===String(b[k]));
  if(same.length){rej.push(tag+': '+same.join(', ')+' identical to the current value');continue;}
  const parts=[];
  for(const [k,v] of Object.entries(f.set)){parts.push(k+': '+JSON.stringify(b[k])+' -> '+JSON.stringify(v));b[k]=v;}
  changed++;
  log.push(f.t+'\n    '+parts.join('\n    ')+'\n    '+String(f.finding).trim()+'\n    '+f.source);
}
console.log(log.join('\n'));
console.log('\n'+changed+' books changed; rejected '+rej.length);
rej.forEach(r=>console.log('  REJECT '+r));
if(rej.length){console.log('\nnothing written: fix the rejects first');process.exit(1);}
if(!changed){console.log('nothing to do');process.exit(0);}

const tmp=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'srcpatch-')),'books.json');
fs.writeFileSync(tmp,JSON.stringify(books.map(b=>{const o={...b};delete o.id;return o;}),null,1));
const before=S.books.map(b=>b.id).sort().join('|');
const backup=fs.readFileSync(path.join(root,'sources.js'),'utf8');
let out;
try{out=cp.execSync('node '+JSON.stringify(path.join(root,'scripts/source-apply.js'))+' '+JSON.stringify(tmp)+(dry?' --dry':''),{encoding:'utf8'});}
catch(e){console.log(String(e.stdout||e.message));console.log('source-apply refused; nothing written');process.exit(1);}
console.log(out.split('\n').filter(l=>/accepted|REJECT/.test(l)).join('\n'));
if(/rejected [1-9]/.test(out)){
  fs.writeFileSync(path.join(root,'sources.js'),backup);
  console.log('source-apply rejected a record; sources.js restored');process.exit(1);}
if(dry){console.log('(dry run — nothing written)');process.exit(0);}
const after=load().books.map(b=>b.id).sort().join('|');
if(after!==before){
  fs.writeFileSync(path.join(root,'sources.js'),backup);
  console.log('book ids changed; sources.js restored');process.exit(1);}
fs.appendFileSync(path.join(root,'data/source-verify.log'),log.join('\n')+'\n');
console.log('wrote sources.js; ids unchanged; logged to data/source-verify.log');
