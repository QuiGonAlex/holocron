/* Move entries back into chronological position after a re-dating.

   Repurposing a bundle row changes its year, and the catalogue's order is
   load-bearing: the suite asserts that dated entries do not run backwards and
   that a span overlaps the gap it sits in. An entry whose date changed in place
   stays where the OLD date put it, which is how re-dating Star Wars: Rebellion
   and TIE Fighter broke chronology two commits in a row.

   The placement rule is the suite's own, not a similar-looking one of my own:
   only SINGLE-YEAR entries order the list; a span is placed by where it ends.

   Usage: node scripts/reorder.js <id> [<id> …]
*/
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const DF=path.join(root,'data.js'), MARK='window.SWDATA = ';
const raw=fs.readFileSync(DF,'utf8');
const head=raw.slice(0,raw.indexOf(MARK)+MARK.length);
const D=(()=>{const w={};new Function('window',raw)(w);return w.SWDATA;})();

const num=y=>{const m=/([\d,\.]+)\s*(BBY|ABY)/.exec(y||'');if(!m)return null;
  const v=parseFloat(m[1].replace(/,/g,''));return m[2]==='BBY'?-v:v;};
const solo=v=>{const t=String(v||'');if(t==='—'||/[–—]/.test(t))return null;return num(t);};
/* Where an EXISTING item sits when scanning past it: a span is placed by where
   it STARTS. See the note in entry-apply.js — treating spans as unordered here
   buried a 980 BBY entry behind twenty 44-40 BBY ones. */
const startOf=v=>{const t=String(v||'');if(t==='—')return null;
  const m=t.match(/([\d,\.]+)\s*(BBY|ABY)?\s*[–—-]\s*([\d,\.]+)\s*(BBY|ABY)/i);
  if(m)return parseFloat(m[1].replace(/,/g,''))*(/BBY/i.test(m[2]||m[4])?-1:1);
  return num(t);};
const spanEnd=v=>{const m=String(v||'').match(/([\d,\.]+)\s*(BBY|ABY)?\s*[–—]\s*([\d,\.]+)\s*(BBY|ABY)/i);
  if(!m)return null;return parseFloat(m[3].replace(/,/g,''))*(/BBY/i.test(m[4])?-1:1);};

/* --before <target>: place an entry immediately ahead of a named one. Needed
   because chronological placement puts an entry AFTER everything sharing its
   year, which is right in general and wrong for the first volume of a series
   whose other volumes share that year — Skywalker Strikes landed after the
   seven arcs that follow it. */
const bi=process.argv.indexOf('--before');
const before=bi>=0?process.argv[bi+1]:null;
const argIds=process.argv.slice(2).filter((a,i)=>a!=='--before'&&process.argv[i+1]!=='--before'||a.charAt(0)!=='-');
let moved=0;
for(const id of (before?[process.argv[2]]:process.argv.slice(2))){
  if(id==='--before'||id===before)continue;
  let era=null,idx=-1;
  D.editions.forEach(e=>e.eras.forEach(r=>{const i=r.items.findIndex(x=>x.id===id);if(i>=0){era=r;idx=i;}}));
  if(!era){console.error(`no entry with id "${id}"`);process.exit(1);}
  const [it]=era.items.splice(idx,1);
  if(before){
    const t=era.items.findIndex(x=>x.id===before);
    if(t<0){console.error(`no entry with id "${before}" in the same era`);process.exit(1);}
    era.items.splice(t,0,it);
    console.log(`  ${id.padEnd(28)} ${String(it.y).padEnd(14)} ${idx} -> ${t} (before ${before})`);
    moved++;continue;
  }
  const key=solo(it.y)!==null?solo(it.y):spanEnd(it.y);
  let at=-1;
  if(key!==null)for(let i=0;i<era.items.length;i++){
    const xv=startOf(era.items[i].y);if(xv===null)continue;
    if(xv>key){at=i;break;}}
  if(at<0)era.items.push(it);else era.items.splice(at,0,it);
  console.log(`  ${id.padEnd(28)} ${String(it.y).padEnd(14)} ${idx} -> ${at<0?era.items.length-1:at}`);
  moved++;
}
if(moved)fs.writeFileSync(DF,head+JSON.stringify(D,null,1)+';\n');
console.log(`repositioned ${moved}`);
