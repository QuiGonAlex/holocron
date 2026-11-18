/* Apply researched synopsis expansions to data.js.
   RECONSTRUCTED after reclaim #9 — the original syn-apply.js was not in the
   surviving mirror. Gates rebuilt by analogy with prose-apply.js, which is the
   sibling that survived: nothing lands without a fetched source, and every
   change keeps its reasoning in a log the next session inherits.

   Findings shape (array):
     { "id": "<entry id>", "newSyn": "<90-210 chars, plain text>",
       "source": "<url actually fetched>", "basis": "<what was checked>" }
   A researcher who could not verify enough writes instead:
     { "id": "<entry id>", "verdict": "UNVERIFIED", "why": "…" }
   — that is recorded to the log and changes nothing, which is the correct
   outcome, not a failure.

   Refuses:
     - an id that matches no entry
     - a newSyn outside 90-210 chars, or carrying markdown or a URL
     - a newSyn identical to the current one
     - a change with no fetched http(s) source
     - a change with no usable basis (>20 chars)

   Usage: node scripts/syn-apply.js <findings.json|dir> [--dry] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const DF=path.join(root,'data.js'), MARK='window.SWDATA = ';
const raw=fs.readFileSync(DF,'utf8');
const head=raw.slice(0,raw.indexOf(MARK)+MARK.length);
const D=(()=>{const w={};new Function('window',raw)(w);return w.SWDATA;})();
const byId={};D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{byId[i.id]=i;})));

const arg=process.argv[2],dry=process.argv.includes('--dry');
const files=fs.statSync(arg).isDirectory()
  ? fs.readdirSync(arg).filter(f=>f.endsWith('.json')).sort().map(f=>path.join(arg,f))
  : [arg];

let changed=0,blocked=0;const rej=[],log=[];
for(const f of files){
  let J;try{J=JSON.parse(fs.readFileSync(f,'utf8'));}
  catch(e){rej.push(path.basename(f)+': unparseable JSON ('+e.message+')');continue;}
  if(!Array.isArray(J)){rej.push(path.basename(f)+': expected an array');continue;}
  for(const r of J){
    const tag=path.basename(f)+'/'+((r&&r.id)||'(no id)');
    const it=byId[r&&r.id];
    if(!it){rej.push(tag+': no entry with that id');continue;}
    if(r.verdict==='UNVERIFIED'){
      if(!r.why||String(r.why).trim().length<20){rej.push(tag+': a dead end needs a note saying what blocked it');continue;}
      blocked++;log.push(it.id+'  UNVERIFIED — '+String(r.why).trim());continue;
    }
    const syn=String(r.newSyn||'').trim();
    if(syn.length<90||syn.length>210){rej.push(tag+': newSyn is '+syn.length+' chars, needs 90-210');continue;}
    if(/[*_`#\[\]]|https?:\/\//.test(syn)){rej.push(tag+': newSyn carries markdown or a URL');continue;}
    if(syn===it.syn){rej.push(tag+': newSyn is identical to the current synopsis');continue;}
    if(!/^https?:\/\//.test(String(r.source||''))){rej.push(tag+': changes the entry but names no fetched source URL');continue;}
    if(!r.basis||String(r.basis).trim().length<20){rej.push(tag+': changes the entry but gives no usable basis');continue;}
    log.push(it.id+'  '+it.syn.length+' -> '+syn.length+' chars\n    '+String(r.basis).trim()+'\n    '+r.source);
    it.syn=syn;changed++;
  }
}
console.log(log.join('\n'));
console.log('\nexpanded '+changed+', dead ends '+blocked+', rejected '+rej.length);
rej.slice(0,40).forEach(r=>console.log('  REJECT '+r));
if(rej.length>40)console.log('  … and '+(rej.length-40)+' more');
if(dry){console.log('\n(dry run — nothing written)');process.exit(0);}
if(changed||blocked){
  fs.writeFileSync(DF,head+JSON.stringify(D,null,1)+';\n');
  fs.appendFileSync(path.join(root,'data/syn-verify.log'),log.join('\n')+'\n');
}
