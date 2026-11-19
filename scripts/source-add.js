/* Add new books to the sourcebook shelf, through source-apply.js.

   WHY. source-apply.js rebuilds sources.js from a complete research file, and
   source-patch.js only corrects books that already exist. Adding a newly
   published book by hand-editing sources.js would bypass every rule
   source-apply enforces, so this exports the current shelf in source-apply's
   input shape, appends the new books, and hands the result back to
   source-apply. After it runs, every old book id must survive and exactly the
   new books must appear; otherwise sources.js is restored.

   Input: an array of books in source-apply's own input shape, each with a
   "finding" (what was checked, >= 20 chars) that is logged and not stored:
     { "t":"…", "line":"<line id or name>", "pub":"DK", "year":2026,
       "scope":"…", "syn":"…", "cont":"canon", "src":"https://…",
       "note":"…", "finding":"…" }

   Usage: node scripts/source-add.js <books.json> [--dry] */
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const root=path.join(__dirname,'..');
const load=()=>{const w={};new Function('window',fs.readFileSync(path.join(root,'sources.js'),'utf8'))(w);return w.SWSOURCES;};
const S=load();
const lineName={};S.lines.forEach(l=>{lineName[l.id]=l.name;});
const names=new Set(Object.values(lineName));
const books=S.books.map(b=>({...b,line:lineName[b.line]}));
const titles=new Set(books.map(b=>b.t));

const IN=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const dry=process.argv.includes('--dry');
const rej=[],log=[];
for(const f of IN){
  const tag=f.t||'(no title)';
  if(!f.t){rej.push(tag+': no title');continue;}
  if(titles.has(f.t)){rej.push(tag+': already on the shelf (use source-patch to correct it)');continue;}
  if(!f.finding||String(f.finding).trim().length<20){rej.push(tag+': no usable finding');continue;}
  const line=lineName[f.line]||f.line;
  if(!names.has(line)){rej.push(tag+': unknown line '+f.line);continue;}
  const b={...f,line};delete b.finding;
  books.push(b);titles.add(f.t);
  log.push('ADD '+f.t+' ('+line+', '+f.year+')\n    '+String(f.finding).trim()+'\n    '+f.src);
}
console.log(log.join('\n'));
rej.forEach(r=>console.log('  REJECT '+r));
if(rej.length){console.log('\nnothing written: fix the rejects first');process.exit(1);}
if(!log.length){console.log('nothing to do');process.exit(0);}

const tmp=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'srcadd-')),'books.json');
fs.writeFileSync(tmp,JSON.stringify(books.map(b=>{const o={...b};delete o.id;return o;}),null,1));
const before=new Set(S.books.map(b=>b.id));
const backup=fs.readFileSync(path.join(root,'sources.js'),'utf8');
let out;
try{out=cp.execSync('node '+JSON.stringify(path.join(root,'scripts/source-apply.js'))+' '+JSON.stringify(tmp)+(dry?' --dry':''),{encoding:'utf8'});}
catch(e){console.log(String(e.stdout||e.message));console.log('source-apply refused; nothing written');process.exit(1);}
console.log(out.split('\n').filter(l=>/accepted|REJECT/.test(l)).join('\n'));
if(/rejected [1-9]/.test(out)){
  fs.writeFileSync(path.join(root,'sources.js'),backup);
  console.log('source-apply rejected a record; sources.js restored');process.exit(1);}
if(dry){console.log('(dry run — nothing written)');process.exit(0);}
const after=load().books;
const lost=[...before].filter(id=>!after.some(b=>b.id===id));
const added=after.filter(b=>!before.has(b.id));
if(lost.length||added.length!==log.length){
  fs.writeFileSync(path.join(root,'sources.js'),backup);
  console.log('book ids changed unexpectedly ('+lost.length+' lost, '+added.length+' added); sources.js restored');process.exit(1);}
fs.appendFileSync(path.join(root,'data/source-verify.log'),log.join('\n')+'\n');
console.log(added.length+' book(s) added: '+added.map(b=>b.id).join(', '));
