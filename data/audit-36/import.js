/* Audit 36: turn the researched lists of versions into entry-apply input.
   A retelling takes its year and era from the works it retells, never from its
   own source, so a version can never disagree with its original.
   node data/audit-36/import.js <decisions.json> <out.json> <list.json...>
   decisions: { "<title>": {skip:"why"} | {field overrides} } */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..');
const w={};new Function('window',fs.readFileSync(path.join(R,'data.js'),'utf8'))(w);
const [,,DEC,OUT,...LISTS]=process.argv,dec=JSON.parse(fs.readFileSync(DEC,'utf8'));
const E={},SH={};w.SWDATA.editions.forEach(e=>e.eras.forEach((r,ei)=>r.items.forEach((i,ii)=>{E[i.id]={i,ed:e.key,era:r.era,at:ei*1e4+ii};
  if(i.shared)(SH[i.shared]=SH[i.shared]||{})[e.key]=i.id;})));
const pt=v=>{const m=/([\d,.]+)\s*(BBY|ABY)/.exec(v);return m?parseFloat(m[1].replace(/,/g,''))*(m[2]==='BBY'?-1:1):0;};
const ends=y=>{const m=/^(?:c\.\s*)?([\d,.]+)\s*(BBY|ABY)?\s*[–-]\s*([\d,.]+)\s*(BBY|ABY)$/.exec(y);
  return m?[pt(m[1]+' '+(m[2]||m[4])),pt(m[3]+' '+m[4])]:[pt(y),pt(y)];};
const fmt=n=>n<0?-n+' BBY':n===0?'0 BBY':n+' ABY';
const span=ys=>{ys=ys.filter(y=>y&&y!=='—');if(!ys.length)return '—';if(new Set(ys).size===1)return ys[0];
  const a=Math.min(...ys.map(y=>ends(y)[0])),b=Math.max(...ys.map(y=>ends(y)[1]));
  return a===b?fmt(a):(a<0)===(b<0)&&a!==0&&b!==0?(a<0?-a:a)+'–'+fmt(b<0?b:b):fmt(a)+'–'+fmt(b);};
const seen=new Set(),out=[],aud=[],bad=[];
LISTS.forEach(f=>JSON.parse(fs.readFileSync(f,'utf8')).forEach(x=>{
  const d=dec[x.t]||{};if(d.skip)return;x=Object.assign({},x,d);
  const cont=x.cont,of=[...new Set((x.of||[]).map(o=>{const e=E[o];if(!e){bad.push(x.t+': no entry '+o);return null;}
    return e.i.shared&&SH[e.i.shared][cont]||o;}).filter(Boolean))].sort((a,b)=>E[a].at-E[b].at);
  const key=cont+'|'+x.t.toLowerCase();if(seen.has(key)){bad.push('twice: '+x.t);return;}seen.add(key);
  const here=of.filter(o=>E[o].ed===cont);
  const y=x.y||(x.lay==='other'&&!d.dated?'—':span(of.map(o=>E[o].i.y)));
  const era=x.era||(here[0]&&E[here[0]].era);
  if(!era){bad.push(x.t+': no era');return;}
  if(!x.syn||x.syn.length<90||x.syn.length>210){bad.push(x.t+': synopsis '+(x.syn||'').length);return;}
  if(!(x.sources||[]).length||!x.published){bad.push(x.t+': unsourced');return;}
  const pub=String(x.publisher||'').trim().replace('Random House/Star Wars','Random House'),yrs=String(x.published).replace(/(\d)\s*-\s*(\d)/g,'$1–$2');
  let au=String(x.author||'').trim(),ar=String(x.artist||'').trim();
  if(/house credit|original (?:novel|book)|^various$/i.test(au))au='';if(/^various$/i.test(ar))ar='';
  au=au.replace(/ \(credited writer\)/,'');
  const dv=/\s*\(developer ([^)]+)\)/.exec(pub),P=pub.replace(/\s*\(developer [^)]+\)/,'').replace(/ \(broadcaster\)/,'').replace(/ \(producer /,', made by ').replace(/M2Film\)/,'M2Film')
    .split(/;\s*/).map(q=>q.replace(/ \((Japan|Korea|English|Europe|Germany)\)$/,(m,c)=>c==='English'?' in English':' in '+c)).join('; ');
  if(au&&P&&au.toLowerCase().startsWith(P.toLowerCase()))au='';
  const vol=x.volumes==null||/^1$/.test(x.volumes)?'':/^\d+$/.test(x.volumes)?x.volumes+(/Marvel|Dark Horse$/.test(pub)?' issues':x.k==='comic'?' volumes':''):String(x.volumes);
  const dir=/\(directors?\)/.test(ar);
  const n=x.n||[P+(/ in (?:Japan|Korea|English|Europe)/.test(P)?', '+yrs:(P?' ('+yrs+')':'Published '+yrs)),vol,au&&(x.k==='game'?'developed by ':'by ')+au,dv&&'developed by '+dv[1],
    ar&&ar!==au&&(dir?'directed by '+ar.replace(/ \(directors?\)/,''):'art by '+ar)].filter(Boolean).join(', ');
  out.push({t:x.t,k:x.k,cont,era,y,syn:x.syn,n,lay:x.lay,of,form:x.form,series:x.series||undefined,sn:x.sn,st:x.st,
    audio:x.k==='novel'?'unverified':'na',sources:x.sources,evidence:x.evidence,doubt:x.doubt,pub:parseInt(x.published)||9999,at:of.length?E[of[0]].at:1e9});
  if(x.k==='novel')aud.push({cont,t:x.t,audiobook:x.audiobook||'not checked',src:x.sources[0]});
}));
out.sort((a,b)=>a.at-b.at||a.pub-b.pub);out.forEach(o=>{delete o.at;delete o.pub;});
fs.writeFileSync(OUT,JSON.stringify(out,null,1)+'\n');fs.writeFileSync(OUT.replace(/\.json$/,'-audio.json'),JSON.stringify(aud,null,1)+'\n');
console.log(out.length+' ready; '+bad.length+' held');bad.forEach(b=>console.log('  '+b));
