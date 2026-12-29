/* Audit 37: three years corrected. Two sources against ours, or a range where they differ. */
const fs=require('fs'),path=require('path'),DF=path.join(__dirname,'../../data.js'),M='window.SWDATA = ',raw=fs.readFileSync(DF,'utf8'),w={};
new Function('window',raw)(w);const D=w.SWDATA,find=id=>{for(const e of D.editions)for(const r of e.eras){const i=r.items.findIndex(x=>x.id===id);if(i>=0)return {e,r,i,it:r.items[i]};}};
let a=find('empire-the-savage-heart');                       /* youtini, comiccollectorlive, Wikipedia: straight after the Battle of Yavin */
if(a.r.era!=='Rebellion'){a.r.items.splice(a.i,1);a.it.y='0 ABY';a.it.n='Dark Horse, Empire #14 (2003). Directly after the Battle of Yavin';
  const t=a.e.eras.find(r=>r.era==='Rebellion');t.items.splice(t.items.findIndex(x=>x.id==='empire-sacrifice'),0,a.it);}
a=find('c-target-vader');a.it.y='1 BBY–3 ABY';if(!/youtini/.test(a.it.n))a.it.n+='. Sources disagree on the year: youtini 1 BBY, Wikipedia before 3 ABY';
a=find('tales-from-the-empire');a.it.y='11 BBY–11 ABY';        /* Wikipedia dates the ten stories */
fs.writeFileSync(DF,raw.slice(0,raw.indexOf(M)+M.length)+JSON.stringify(D,null,1)+';\n');console.log('three years set');
