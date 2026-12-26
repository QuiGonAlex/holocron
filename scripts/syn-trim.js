/* Shorten synopses by CUTTING, never by rewriting.

   WHY. syn-apply.js demands a fetched source for every change, which is right
   when a synopsis gains a fact and wrong when it only loses words. Fifty-three
   entries sat over the 210-character limit for months because the only way in
   asked for research that a trim does not need. This script lets a trim
   through on a different proof: nothing new was said.

   It refuses:
     - an id that matches no entry, or one already within the limit
     - a result outside 90-210 characters, or carrying markdown or a URL
     - any word the original does not contain, apart from a short list of
       joining words; numbers and names are never on that list
     - words in a different order from the original, which is how a cut quietly
       turns into a new claim (allowed only with "reordered": "<why>")

   Input: [{ "id":"…", "newSyn":"…", "cut":"<what went>" }]
   Usage: node scripts/syn-trim.js <file.json> [--dry] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const DF=path.join(root,'data.js'),MARK='window.SWDATA = ',LIMIT=210;
const raw=fs.readFileSync(DF,'utf8'),head=raw.slice(0,raw.indexOf(MARK)+MARK.length);
const D=(()=>{const w={};new Function('window',raw)(w);return w.SWDATA;})();
const byId={};D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{byId[i.id]=i;})));
const JOIN=new Set('a an the and but or as who which that while when where with by of to in on is are it its his her he she they their then for from at into has'.split(' '));
const words=s=>String(s).toLowerCase().replace(/[\u2018\u2019]/g,"'").match(/[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*/gu)||[];
const IN=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),dry=process.argv.includes('--dry');
const rej=[],log=[];let n=0;
for(const r of IN){
  const it=byId[r.id];
  if(!it){rej.push(r.id+': no entry with that id');continue;}
  if((it.syn||'').length<=LIMIT){rej.push(r.id+': already within the limit');continue;}
  const s=String(r.newSyn||'').trim();
  if(s.length<90||s.length>LIMIT){rej.push(r.id+': '+s.length+' characters, needs 90-'+LIMIT);continue;}
  if(/[*_`#\[\]]|https?:\/\//.test(s)){rej.push(r.id+': markdown or a URL');continue;}
  const old=words(it.syn),bag=new Set(old),neu=words(s);
  const added=neu.filter(x=>!bag.has(x)&&!JOIN.has(x));
  if(added.length){rej.push(r.id+': words not in the original: '+added.join(', '));continue;}
  let p=0,moved=null;for(const x of neu){const q=old.indexOf(x,p);if(q<0){if(!JOIN.has(x)){moved=x;break;}}else p=q+1;}
  if(moved&&!r.reordered){rej.push(r.id+': "'+moved+'" is out of its original order');continue;}
  log.push(it.id+'  '+it.syn.length+' -> '+s.length+'  TRIM\n    was: '+it.syn+'\n    cut: '+(r.cut||''));
  it.syn=s;n++;
}
console.log('trimmed '+n+', rejected '+rej.length);rej.forEach(x=>console.log('  REJECT '+x));
if(dry||!n){console.log('(nothing written)');process.exit(rej.length?1:0);}
fs.writeFileSync(DF,head+JSON.stringify(D,null,1)+';\n');
fs.appendFileSync(path.join(root,'data/syn-verify.log'),log.join('\n')+'\n');
console.log('wrote data.js; originals kept in data/syn-verify.log');
