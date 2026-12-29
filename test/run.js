/* The suite — RECONSTRUCTED after reclaim #9.
   The original 66-check test/run.js was lost with the container (it was never
   in the Project mirror; only script-bundle.txt survived, and it held 19 of 28
   scripts). This file re-asserts every invariant the surviving state docs and
   scripts document, but it is NOT the original: checks the old suite carried
   that no doc mentions are simply gone. Treat a pass here as necessary, not
   sufficient, until the suite has grown back.

   Format contract: scripts/package.js greps this output for
   "N passed, M failed" — keep that line.

   Run: node test/run.js */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
let pass=0,fail=0;
const ok=(n,c,d)=>{console.log((c?'  ok  ':'  FAIL')+'  '+n+(d?'  — '+d:''));c?pass++:fail++;};
const load=f=>{const w={};new Function('window',fs.readFileSync(path.join(root,f),'utf8'))(w);return w;};

/* 1. Every data file loads and defines exactly its own global. */
const OWNS={'data.js':'SWDATA','quizzes.js':'SWQUIZ','paths.js':'SWPATHS',
  'flow.js':'SWFLOW','planets.js':'SWPLACES','sources.js':'SWSOURCES','user-data.js':'SWUSER'};
const W={};
for(const [f,g] of Object.entries(OWNS)){
  let w={};try{w=load(f);}catch(e){ok(f+' parses and runs',false,e.message);continue;}
  ok(f+' defines exactly '+g,Object.keys(w).length===1&&w[g]!==undefined,
     'defines '+Object.keys(w).join(','));
  Object.assign(W,w);
}
const D=W.SWDATA,Q=W.SWQUIZ,P=W.SWPATHS,F=W.SWFLOW,G=W.SWPLACES,S=W.SWSOURCES;

/* 2. Catalogue chronology — the suite's own semantics, mirrored by
   entry-apply.js and reorder.js: only SINGLE-YEAR entries order an era;
   spans and undated entries are exempt. */
const num=y=>{const m=/([\d,\.]+)\s*(BBY|ABY)/.exec(y||'');if(!m)return null;
  const v=parseFloat(m[1].replace(/,/g,''));return m[2]==='BBY'?-v:v;};
const solo=v=>{const t=String(v||'');if(t==='—'||/[–—]/.test(t))return null;
  if(t==='0')return 0;return num(t);};
{
  const bad=[];
  D.editions.forEach(e=>e.eras.forEach(r=>{
    let prev=null,prevT=null;
    r.items.forEach(it=>{const v=solo(it.y);if(v===null)return;
      if(prev!==null&&v<prev-0.001)bad.push(e.key+'/'+r.era+': '+it.t+' ('+it.y+') after '+prevT);
      prev=v;prevT=it.t+' ('+it.y+')';});
  }));
  ok('dated entries never run backwards inside an era',bad.length===0,bad.slice(0,3).join('; '));
}

/* 3. Year vocabulary — every entry, not just new ones. */
{
  const PT='(?:c\\.\\s*)?[\\d,]+(?:\\.\\d+)?';
  const YEAR=new RegExp('^(?:—|0|'+PT+'\\s*(?:BBY|ABY)'
    +'|'+PT+'\\s*(?:BBY|ABY)?\\s*[–-]\\s*'+PT+'\\s*(?:BBY|ABY))$');
  const bad=[];D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{
    if(!YEAR.test(String(i.y)))bad.push(i.id+': "'+i.y+'"');})));
  ok('every year is in the catalogue vocabulary',bad.length===0,bad.slice(0,3).join('; '));
}

/* 4. Entry kinds and audio values in their enums. */
{
  const K=['novel','comic','film','tv','game','ref'],A=['orig','none','unverified','na','elc','abridged'];
  const bad=[];D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{
    if(!K.includes(i.k))bad.push(i.id+' k='+i.k);
    if(!A.includes(i.audio))bad.push(i.id+' audio='+i.audio);})));
  ok('entry kind and audio vocabulary',bad.length===0,bad.slice(0,3).join('; '));
}

/* 5. Canon id prefix discipline. */
{
  const bad=[];D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{
    if(e.key==='canon'&&!/^c-/.test(i.id))bad.push(i.id);
    if(e.key==='legends'&&/^c-/.test(i.id))bad.push(i.id);})));
  ok('canon ids carry c-, legends ids never do',bad.length===0,bad.slice(0,3).join(', '));
}

/* 6. Synopses carry no markdown or URLs. */
{
  const bad=[];D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{
    if(/[*_`#\[\]]|https?:\/\//.test(i.syn||''))bad.push(i.id);})));
  ok('no synopsis carries markdown or a URL',bad.length===0,bad.slice(0,3).join(', '));
}

/* 7. Quiz shape: 4 unique choices, answer index in range. */
{
  const bad=[];Object.keys(Q).forEach(qid=>Q[qid].forEach((q,i)=>{
    if(!Array.isArray(q.c)||q.c.length!==4)bad.push(qid+'['+i+'] choices');
    else if(new Set(q.c).size!==4)bad.push(qid+'['+i+'] dup choices');
    if(!(q.a>=0&&q.a<=3))bad.push(qid+'['+i+'] a='+q.a);}));
  ok('every trial question has 4 unique choices and a valid answer',bad.length===0,bad.slice(0,3).join('; '));
}

/* 8. Every qid on an entry resolves to a bank. */
{
  const bad=[];D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{
    if(i.qid&&!Q[i.qid])bad.push(i.id+' -> '+i.qid);})));
  ok('every entry qid resolves to a trial bank',bad.length===0,bad.slice(0,3).join('; '));
}

/* 9. No orphan bank — a bank no entry references is dead weight. */
{
  const used=new Set();D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{if(i.qid)used.add(i.qid);})));
  const orphan=Object.keys(Q).filter(k=>!used.has(k));
  ok('no trial bank is orphaned',orphan.length===0,orphan.slice(0,3).join(', '));
}

/* 10. Answer-length bias stays fixed. Audit-22 measured the longest-choice
   strategy at 24.1% (chance 25%); the pre-audit figure was 43.2%. The cap
   leaves headroom for honest drift while making the old failure impossible. */
{
  const {measure}=require(path.join(root,'scripts/quizcheck.js'));
  const m=measure();
  ok('longest-choice strategy scores no better than 27%',m.score<=0.27,
     (m.score*100).toFixed(1)+'%');
}

/* 11. Stems stand alone (Gauntlet serves at random). */
{
  const {sweep,OK}=require(path.join(root,'scripts/stemcheck.js'));
  const fresh=sweep().filter(h=>!OK.has(h.qid+'['+h.i+']'));
  ok('every stem stands alone or is adjudicated',fresh.length===0,fresh.slice(0,2).map(h=>h.qid+'['+h.i+']').join('; '));
}

/* 12. Kind/note agreement (kindcheck's own allowlists govern). */
{
  const {sweep,OK,UNRESOLVED}=require(path.join(root,'scripts/kindcheck.js'));
  const fresh=sweep().filter(h=>!OK.has(h.n)&&!UNRESOLVED.has(h.n));
  ok('no fresh kind/note disagreement',fresh.length===0,fresh.slice(0,3).map(h=>h.n).join(', '));
}

/* 13. Citation linkage is TOTAL, via the one real implementation. */
{
  const {measure}=require(path.join(root,'scripts/linkcheck.js'));
  const m=measure();
  ok('every gazetteer citation resolves ('+m.hit+'/'+m.tot+')',m.tot-m.hit===0,
     Object.keys(m.miss).slice(0,3).join('; '));
}

/* 14. Paths reference real catalogue entries. */
{
  const ids=new Set();D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>ids.add(i.id))));
  const bad=[];let np=0,ns=0;
  Object.keys(P).forEach(ed=>P[ed].forEach(p=>{np++;p.stops.forEach(s=>{ns++;
    const id=typeof s==='string'?s:(s&&(s.id||s.ref));
    if(id&&!ids.has(id))bad.push(p.id+' -> '+id);});}));
  ok('every path stop references a real entry ('+np+' paths, '+ns+' stops)',bad.length===0,bad.slice(0,3).join('; '));
}

/* 15. The standalone build is byte-current and never hand-edited. */
{
  let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  for(const f of ['data.js','quizzes.js','paths.js','flow.js','planets.js','sources.js','user-data.js'])
    html=html.replace('<script src="'+f+'"></script>','<script>\n'+fs.readFileSync(path.join(root,f),'utf8')+'\n</script>');
  ok('sw-legends.html is byte-identical to a fresh build',
     fs.readFileSync(path.join(root,'sw-legends.html'),'utf8')===html);
}

/* 16. The atlas layer is present and reproducible input files exist. */
ok('official index present (data/gazetteer-pdf/systems.json)',
   fs.existsSync(path.join(root,'data/gazetteer-pdf/systems.json')));
ok('poster transcription present (data/map-transcription.json)',
   fs.existsSync(path.join(root,'data/map-transcription.json')));
ok('atlas layer populated',(G.atlas||[]).length+G.places.length>6750,(G.atlas||[]).length+' systems');


/* 17. Every entry sits inside the era it is filed under. entry-apply enforces
   this at insertion; nothing enforced it for the 533 already in the file, and
   audit-24 re-dated four of them. Spans are keyed on their FIRST year, exactly
   as entry-apply does, so the two never disagree about the same entry. */
{
  const bad=[];
  D.editions.forEach(e=>e.eras.forEach(r=>{
    const rg=/([\d,\.]+)\s*(BBY|ABY)?\s*[–-]\s*([\d,\.]+)\s*(BBY|ABY)/.exec(r.range);
    if(!rg)return;
    const a=parseFloat(rg[1].replace(/,/g,''))*((rg[2]||rg[4])==='BBY'?-1:1);
    const b=parseFloat(rg[3].replace(/,/g,''))*(rg[4]==='BBY'?-1:1);
    const lo=Math.min(a,b),hi=Math.max(a,b);
    /* A SPAN may straddle an era boundary and legitimately does: Thrawn runs
       14-2 BBY across the end of Reign of the Empire, Lost Stars 11 BBY-5 ABY
       across the whole Rebellion. A span is required to OVERLAP its era; only
       a single-year entry must sit inside it. Demanding containment for spans
       was this check's first, wrong form. */
    r.items.forEach(i=>{
      const t=String(i.y||'');
      if(t==='—')return;
      const sp=/([\d,\.]+)\s*(BBY|ABY)?\s*[–—-]\s*([\d,\.]+)\s*(BBY|ABY)/.exec(t);
      if(sp){
        const x=parseFloat(sp[1].replace(/,/g,''))*((sp[2]||sp[4])==='BBY'?-1:1);
        const y2=parseFloat(sp[3].replace(/,/g,''))*(sp[4]==='BBY'?-1:1);
        const a2=Math.min(x,y2),b2=Math.max(x,y2);
        if(b2<lo-0.5||a2>hi+0.5)bad.push(e.key+'/'+r.era+': '+i.id+' ('+i.y+') does not overlap '+r.range);
        return;
      }
      const v=num(t);if(v===null)return;
      if(v<lo-0.5||v>hi+0.5)bad.push(e.key+'/'+r.era+': '+i.id+' ('+i.y+') outside '+r.range);});
  }));
  /* Adjudicated exceptions, kindcheck's pattern: a real, open disagreement
     PRINTS rather than fails, because a gate nobody can make green is a gate
     somebody turns off. Removing a line here is a claim it was resolved. */
  const ERA_OPEN={
   /* Darth Bane: Dynasty of Evil was the only entry ever listed here. Alex
      settled it 2026-09-08: moved to Rise of the Empire, where its 980 BBY
      date belongs. The Series view keeps the Bane trilogy together. */
  };
  const fresh=bad.filter(b=>!Object.keys(ERA_OPEN).some(k=>b.includes(k)));
  const open=bad.filter(b=>Object.keys(ERA_OPEN).some(k=>b.includes(k)));
  ok('every entry sits inside its declared era (or is adjudicated)',fresh.length===0,fresh.slice(0,3).join('; '));
  open.forEach(b=>console.log('  open  '+b));
  const stale=Object.keys(ERA_OPEN).filter(k=>!bad.some(b=>b.includes(k)));
  ok('no stale entry in the era allowlist',stale.length===0,stale.join(', '));
}

/* 18. Stem leaks may not regress. leakcheck is a measurement, not a gate, but
   a ceiling stops it silently getting worse; audit-24 measured 296. */
{
  const {measure}=require(path.join(root,'scripts/leakcheck.js'));
  const m=measure();
  ok('sibling-answer stem leaks do not exceed 300',m.hits.length<=300,m.hits.length+' leaks');
}

/* 19. forthcoming.json stays machine-valid — it is the handover file for the
   next session and a typo in it is a lost catalogue entry. */
{
  const f=path.join(root,'data/forthcoming.json');
  let okj=true,why='';
  try{
    const J=JSON.parse(fs.readFileSync(f,'utf8'));
    if(!Array.isArray(J)||!J.length){okj=false;why='not a non-empty array';}
    else J.forEach(r=>{
      if(!r.t||!r.note||!Array.isArray(r.srcs)||!r.srcs.length){okj=false;why='record missing t/note/srcs: '+(r.t||'?');}
      if(r.due&&!/^\d{4}-\d{2}-\d{2}$/.test(r.due)){okj=false;why='bad due date on '+r.t;}
      if(r.published&&!/^\d{4}-\d{2}-\d{2}$/.test(r.published)){okj=false;why='bad published date on '+r.t;}
    });
  }catch(e){okj=false;why=e.message;}
  ok('forthcoming.json is valid and every record is sourced',okj,why);
}

/* 20. weak-claims.json is the regenerated audit ledger; losing it once was
   enough. Assert it exists, parses, and still carries its coverage caveat. */
{
  const f=path.join(root,'data/weak-claims.json');
  let okj=true,why='';
  try{
    const J=JSON.parse(fs.readFileSync(f,'utf8'));
    if(!Array.isArray(J.weak)||!J.weak.length){okj=false;why='no weak array';}
    if(!J.what||!/NOT yet covered/i.test(J.what)){okj=false;why='coverage caveat missing from the what field';}
    (J.weak||[]).forEach(r=>{if(!r.n||!r.why){okj=false;why='weak record missing n/why';}});
  }catch(e){okj=false;why=e.message;}
  ok('weak-claims.json parses and states its own coverage limit',okj,why);
}

/* 21. No gazetteer record claims documentation it does not have: an EMPTY
   works array is a positive claim ("checked, nothing documents this"), which
   is not what any record here means. Records simply carry no works field. */
{
  const empty=(G.places||[]).filter(p=>Array.isArray(p.works)&&p.works.length===0);
  ok('no place carries an empty works array',empty.length===0,empty.map(p=>p.n).join(', '));
}

/* 22. Flow edges reference real nodes in their own edition. */
{
  const bad=[];
  Object.keys(F).forEach(ed=>{
    const ids=new Set((F[ed].nodes||[]).map(n=>n.id));
    (F[ed].edges||[]).forEach(e=>{const a=e.from||e[0],b=e.to||e[1];
      if(!ids.has(a))bad.push(ed+': edge from '+a);
      if(!ids.has(b))bad.push(ed+': edge to '+b);});
  });
  ok('every flow edge joins two real nodes',bad.length===0,bad.slice(0,3).join('; '));
}

/* 23. source-weak.json is the sourcebook audit ledger (audit-26). Every
   record must name a book that exists, say why, and cite a URL; the file
   must keep stating its own coverage limit. */
{
  const f=path.join(root,'data/source-weak.json');
  let okj=true,why='';
  try{
    const J=JSON.parse(fs.readFileSync(f,'utf8'));
    const titles=new Set((S.books||[]).map(b=>b.t));
    if(!Array.isArray(J.weak)||!J.weak.length){okj=false;why='no weak array';}
    if(!J.what||!/NOT yet covered/i.test(J.what)){okj=false;why='coverage caveat missing';}
    (J.weak||[]).forEach(r=>{
      if(!titles.has(r.t)){okj=false;why='names no sourcebook: '+r.t;}
      else if(!r.why||r.why.length<40||!/^https?:\/\//.test(r.source||'')){okj=false;why='thin record: '+r.t;}});
  }catch(e){okj=false;why=e.message;}
  ok('source-weak.json names real books and states its own coverage limit',okj,why);
}

/* 24. Every catalogue entry lands in exactly ONE flow node of its edition,
   so the node meters neither drop nor double-count a work. Runs the app's own
   flowResolve, extracted from index.html, rather than a copy of its rules.
   Side lanes (Republic Commando, Dark Times, the canon Thrawn thread) must be
   excluded from their era node with notSeries / notIds (audit-28 found
   Dynasty of Evil and the four canon Thrawn novels counted twice). */
{
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const m=html.match(/function flowResolve\(n\)\{[\s\S]*?return out;\s*\}/);
  const bad=[];
  if(!m)bad.push('flowResolve not found in index.html');
  else (D.editions||[]).forEach(ed=>{
    const resolve=new Function('DATA','return '+m[0])(ed.eras);
    const count=new Map();
    (F[ed.key].nodes||[]).filter(n=>!n.note).forEach(n=>
      resolve(n).forEach(it=>count.set(it,(count.get(it)||[]).concat(n.id))));
    ed.eras.forEach(era=>era.items.forEach(it=>{
      const c=count.get(it)||[];
      if(it.lay){if(c.length)bad.push(ed.key+': '+it.t+' is outside the main story but in '+c.join('+'));return;}
      if(c.length!==1)bad.push(ed.key+': '+it.t+' in '+(c.length?c.join('+'):'no node'));}));
  });
  ok('every catalogue entry sits in exactly one flow node',bad.length===0,bad.slice(0,4).join('; '));
}

/* 25. Nothing waits in forthcoming.json once it is catalogued. The handover
   file is how a new release gets added; a record left behind after its entry
   or sourcebook lands invites a second, duplicate entry next session. */
{
  const J=JSON.parse(fs.readFileSync(path.join(root,'data/forthcoming.json'),'utf8'));
  const norm=s=>String(s).toLowerCase().replace(/^star wars:\s*/,'').replace(/^reign of the empire:\s*/,'').replace(/[’']/g,"'").trim();
  const have=new Set();
  (D.editions||[]).forEach(ed=>ed.eras.forEach(era=>era.items.forEach(it=>have.add(norm(it.t)))));
  (S.books||[]).forEach(b=>have.add(norm(b.t)));
  const dup=J.filter(r=>have.has(norm(r.t))).map(r=>r.t);
  ok('no forthcoming record is already catalogued',dup.length===0,dup.join(', '));
}

/* 26. The site is served from a subpath (GitHub Pages: /holocron/). A root-
   absolute URL ("/data.js") works on a local server and 404s there, so every
   path the shell loads must be relative, and every file the service worker
   precaches must exist, or its install silently caches a 404. */
{
  const bad=[];
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  (html.match(/\b(?:src|href)="\/(?!\/)[^"]*"/g)||[]).forEach(m=>bad.push('index.html '+m));
  const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
  const shell=(/var SHELL\s*=\s*\[([\s\S]*?)\]/.exec(sw)||[])[1];
  if(!shell)bad.push('sw.js: SHELL list not found');
  else (shell.match(/["']([^"']+)["']/g)||[]).map(s=>s.slice(1,-1)).forEach(u=>{
    if(/^\//.test(u)&&!/^\/\//.test(u))bad.push('sw.js root-absolute '+u);
    const f=u.replace(/^\.\//,'');
    if(f&&!/^https?:/.test(f)&&!fs.existsSync(path.join(root,f)))bad.push('sw.js precaches missing '+u);});
  const man=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
  [man.start_url,man.scope].concat((man.icons||[]).map(i=>i.src)).forEach(u=>{
    if(/^\//.test(String(u)))bad.push('manifest root-absolute '+u);});
  (man.icons||[]).forEach(i=>{if(!fs.existsSync(path.join(root,i.src)))bad.push('manifest icon missing '+i.src);});
  ok('every shell path is relative and every precached file exists',bad.length===0,bad.slice(0,4).join('; '));
}

/* 27. Every audio status the archive asserts has its evidence record, and every
   evidence record belongs to a catalogue entry. A flag without evidence is an
   unsourced claim; evidence without an entry is a record nobody will see. */
{
  const ev=JSON.parse(fs.readFileSync(path.join(root,'data/audio-evidence.json'),'utf8'));
  const evIds=new Set(ev.map(e=>e.id));
  const items=[];(D.editions||[]).forEach(ed=>ed.eras.forEach(e=>e.items.forEach(it=>items.push(it))));
  const ids=new Set(items.map(i=>i.id));
  const noEv=items.filter(i=>i.audio&&i.audio!=='na'&&i.audio!=='unverified'&&!evIds.has(i.id)).map(i=>i.id);
  const orphan=[...evIds].filter(id=>!ids.has(id));
  ok('every audio status has evidence, and all evidence is attached',noEv.length===0&&orphan.length===0,
    (noEv.length?'no evidence: '+noEv.slice(0,3).join(', '):'')+(orphan.length?' orphan evidence: '+orphan.slice(0,3).join(', '):''));
}

/* 28. A reading path never lists the same stop twice. */
{
  const bad=[];
  Object.values(P).forEach(list=>(list||[]).forEach(p=>{
    const seen=new Set();p.stops.forEach(st=>{if(seen.has(st.id))bad.push(p.id+': '+st.id);seen.add(st.id);});}));
  ok('no reading path repeats a stop',bad.length===0,bad.slice(0,4).join('; '));
}

/* 29. The shelf's per-line counts and spans are derived; if a book is added by
   hand rather than through source-apply they go stale and the Sourcebooks
   chips lie. */
{
  const bad=[];
  (S.lines||[]).forEach(l=>{
    const books=(S.books||[]).filter(b=>b.line===l.id);
    if(books.length!==l.count)bad.push(l.id+' says '+l.count+', holds '+books.length);
    if(books.length){const ys=books.map(b=>b.year),lo=Math.min(...ys),hi=Math.max(...ys);
      const want=lo===hi?String(lo):lo+'–'+hi;if(l.span!==want)bad.push(l.id+' span '+l.span+' vs '+want);}});
  const orphan=(S.books||[]).filter(b=>!(S.lines||[]).some(l=>l.id===b.line)).map(b=>b.id);
  if(orphan.length)bad.push('books on no line: '+orphan.slice(0,3).join(', '));
  ok('sourcebook line counts and spans match the shelf',bad.length===0,bad.slice(0,4).join('; '));
}

/* 30. Ids are unique where they are keys: catalogue entries, sourcebooks, and
   gazetteer places. A duplicate id makes two rows share one checkbox. */
{
  const dup=(arr,label)=>{const s=new Set(),d=[];arr.forEach(x=>{if(s.has(x))d.push(label+' '+x);s.add(x);});return d;};
  const items=[];(D.editions||[]).forEach(ed=>ed.eras.forEach(e=>e.items.forEach(it=>items.push(it.id))));
  const bad=[].concat(dup(items,'entry'),dup((S.books||[]).map(b=>b.id),'book'),dup((G.places||[]).map(p=>p.id),'place'));
  ok('catalogue, shelf and gazetteer ids are unique',bad.length===0,bad.slice(0,4).join('; '));
}

/* 31. A reading path belongs to one edition, and every stop must be an entry in
   THAT edition. Test 20 only checks that the id exists somewhere; a canon path
   that pointed at a Legends id would render nothing for that stop. */
{
  const ids={};(D.editions||[]).forEach(ed=>{ids[ed.key]=new Set();ed.eras.forEach(e=>e.items.forEach(it=>ids[ed.key].add(it.id)));});
  const bad=[];
  Object.entries(P).forEach(([k,list])=>(list||[]).forEach(p=>p.stops.forEach(st=>{
    if(!ids[k]||!ids[k].has(st.id))bad.push(k+'/'+p.id+': '+st.id);})));
  ok('every path stop is an entry of the path\'s own edition',bad.length===0,bad.slice(0,4).join('; '));
}

/* 32. Synopses are written to 90-210 characters. 53 older ones run long; that
   is a known backlog, not a licence. This is a ratchet: the count may fall,
   never rise. Lower the ceiling whenever the backlog shrinks. */
{
  const CEILING=0;let over=0;
  (D.editions||[]).forEach(ed=>ed.eras.forEach(e=>e.items.forEach(it=>{if((it.syn||'').length>210)over++;})));
  ok('over-long synopses do not exceed '+CEILING,over<=CEILING,over+' over 210 characters');
}
/* 33. A sourcebook's `eras` link it to timeline eras. Each name must be an era
   of the book's own edition (a Legends book cannot point at a canon era, or the
   chip would never render) and the mapping must carry the URL it came from. */
{
  const eras={};(D.editions||[]).forEach(ed=>{eras[ed.key]=new Set(ed.eras.map(e=>e.era));});
  const bad=[];
  (S.books||[]).forEach(b=>{if(b.eras===undefined)return;
    if(!Array.isArray(b.eras)||!b.eras.length)bad.push(b.t+': empty eras');
    else b.eras.forEach(e=>{if(!eras[b.cont]||!eras[b.cont].has(e))bad.push(b.t+': '+e);});
    if(!/^https?:\/\//.test(b.erasrc||''))bad.push(b.t+': no erasrc');});
  ok('every sourcebook era link names a real era of its own edition, with a source',bad.length===0,bad.slice(0,4).join('; '));
}

/* 34. Every West End and Fantasy Flight book is either mapped to an era or named
   in the audit-33 ledger with the reason it is not. A new book on either shelf
   must be decided, not forgotten; and a book mapped later must leave the ledger. */
{
  const un=JSON.parse(fs.readFileSync(path.join(root,'data/audit-33/unmapped.json'),'utf8'));
  const left=new Map(un.map(u=>[u.t,u.why])),bad=[];
  const shelf=(S.books||[]).filter(b=>/^(weg|ffg)/.test(b.line));
  shelf.forEach(b=>{if(!!b.eras===left.has(b.t))bad.push(b.t+(b.eras?': mapped but still in the ledger':': no era and no reason'));});
  un.forEach(u=>{if(!u.why)bad.push(u.t+': no reason');if(!shelf.some(b=>b.t===u.t))bad.push(u.t+': not on the shelf');});
  ok('every West End and Fantasy Flight book has an era or a stated reason for none',bad.length===0,bad.slice(0,4).join('; '));
}

const bootApp=require('./dom-stub.js');
/* 35. Every file the suite or verify.js reads survives a restore. The bundle
   omitted data/audit-33, which test 34 reads, while `mirror-bundle check`
   reported a match: it only compares what the manifest lists. A file is safe if
   the bundle packs it, RECOVERY.md lists it as its own backup, or it is the
   build output. */
{
  const cp=require('child_process'),os=require('os');
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'swman-')),out=path.join(tmp,'b.txt');
  const bad=[];
  try{
    cp.execFileSync(process.execPath,[path.join(root,'scripts/mirror-bundle.js'),'pack',out],{stdio:'ignore'});
    const packed=new Set((fs.readFileSync(out,'utf8').match(/^===== .+? =====$/gm)||[]).map(l=>l.slice(6,-6)));
    const rec=fs.readFileSync(path.join(root,'RECOVERY.md'),'utf8');
    const backed=new Set();(rec.match(/^\|.*$/gm)||[]).forEach(row=>{
      (row.split('|')[1].match(/[\w.-]+\.(?:json|js|html)/g)||[]).forEach(f=>backed.add(f==='planets-noatlas.js'?'planets.js':f));});
    const read=new Set();
    ['test/run.js','scripts/verify.js'].forEach(src=>{
      const t=fs.readFileSync(path.join(root,src),'utf8');
      (t.match(/['"](?:\.\/)?[\w.\/-]+\.(?:js|json|log|html|webmanifest|md)['"]/g)||[]).forEach(m=>{
        const f=m.slice(1,-1).replace(/^\.\//,'');
        [f,'scripts/'+f].forEach(c=>{if(fs.existsSync(path.join(root,c))&&fs.statSync(path.join(root,c)).isFile())read.add(c);});});});
    read.forEach(f=>{
      if(f!=='sw-legends.html'&&!packed.has(f)&&!backed.has(path.basename(f)))bad.push(f);});
  }catch(e){bad.push(e.message);}
  finally{fs.rmSync(tmp,{recursive:true,force:true});}
  ok('every file the suite and verify.js read is in the bundle or a listed backup',bad.length===0,bad.slice(0,4).join(', '));
}

/* 36. RECOVERY.md's counts are how a restorer tells a current backup from a
   stale or truncated one. A count that has drifted makes a good restore look
   broken, or a rolled-back one look fine (STATE.json's stale script count once
   cried reclaim on an intact repo). */
{
  const rec=fs.readFileSync(path.join(root,'RECOVERY.md'),'utf8');
  const items=D.editions.flatMap(e=>e.eras.flatMap(r=>r.items));
  const n=k=>D.editions.find(e=>e.key===k).eras.reduce((a,r)=>a+r.items.length,0);
  const allPaths=Object.values(P).flat();
  const want=[[/([\d,]+) entries \(/,items.length],[/([\d,]+) Legends,/,n('legends')],[/([\d,]+) Canon\)/,n('canon')],
    [/([\d,]+) places,/,G.places.length],[/([\d,]+) aliases/,Object.keys(G.aliases).length],
    [/([\d,]+) hyperlanes/,G.lanes.length],[/([\d,]+) trial banks/,Object.keys(Q).length],
    [/([\d,]+) questions/,Object.values(Q).reduce((a,b)=>a+b.length,0)],
    [/([\d,]+) sourcebooks across/,S.books.length],[/across ([\d,]+) lines/,S.lines.length],
    [/([\d,]+) reading paths/,allPaths.length],[/\(([\d,]+) stops\)/,allPaths.reduce((a,p)=>a+p.stops.length,0)],
    [/([\d,]+) Flow nodes/,Object.values(F).reduce((a,f)=>a+f.nodes.filter(x=>!x.note).length,0)]];
  const bad=[];
  want.forEach(([re,v])=>{const m=re.exec(rec);
    if(!m)bad.push('not found: '+re.source);
    else if(+m[1].replace(/,/g,'')!==v)bad.push(m[0]+' but the data holds '+v);});
  ok('the counts in RECOVERY.md match the data',bad.length===0,bad.slice(0,4).join('; '));
}

/* 37. Data files are written by the appliers: a header, then
   JSON.stringify(obj,null,1). A hand edit breaks that shape, and can hide a
   duplicated key that silently overrides the first one. */
{
  const bad=[];
  [['data.js','SWDATA'],['quizzes.js','SWQUIZ'],['paths.js','SWPATHS'],['flow.js','SWFLOW'],['sources.js','SWSOURCES']].forEach(([f,g])=>{
    const s=fs.readFileSync(path.join(root,f),'utf8'),mark='window.'+g+' = ',at=s.indexOf(mark);
    if(at<0||s!==s.slice(0,at+mark.length)+JSON.stringify(W[g],null,1)+';\n')bad.push(f);});
  ok('data files are in the appliers\' serialized form (no hand edits)',bad.length===0,bad.join(', '));
}

/* 38. The shelf must still pass its own gate. source-patch and source-add send
   the WHOLE shelf back through source-apply, so one hand-edited record that the
   gate refuses blocks every later correction. */
{
  const cp=require('child_process'),os=require('os');
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'swsrc-')),f=path.join(tmp,'books.json');
  const lineName={};S.lines.forEach(l=>{lineName[l.id]=l.name;});
  fs.writeFileSync(f,JSON.stringify(S.books.map(b=>{const o=Object.assign({},b,{line:lineName[b.line]});delete o.id;return o;})));
  let out='';
  try{out=cp.execFileSync(process.execPath,[path.join(root,'scripts/source-apply.js'),f,'--dry'],{encoding:'utf8'});}
  catch(e){out=String(e.stdout||e.message);}
  finally{fs.rmSync(tmp,{recursive:true,force:true});}
  const m=/accepted (\d+); rejected (\d+)/.exec(out);
  ok('every shipped sourcebook still passes source-apply',!!m&&+m[1]===S.books.length&&m[2]==='0',
     m?(out.split('\n').filter(l=>/REJECT/.test(l)).slice(0,3).join('; ')||m[0]):out.slice(0,200));
}

/* 39. The other half of test 33: an era source with no era link is a mapping
   that was half removed, and renders nothing. */
{
  const bad=(S.books||[]).filter(b=>b.erasrc!==undefined&&b.eras===undefined).map(b=>b.t);
  ok('no sourcebook carries erasrc without eras',bad.length===0,bad.slice(0,4).join('; '));
}

/* 40. Series numbering. The Series view sorts on sn and prints "N of st
   volumes here", so a repeated number, a total that differs between volumes or
   a total smaller than the shelf holds all show on screen. Numbers need not
   follow in-universe order, and do not. */
{
  const bad=[];
  D.editions.forEach(e=>{const g={};
    e.eras.forEach(r=>r.items.forEach(i=>{
      if(i.series)(g[i.series]=g[i.series]||[]).push(i);
      else if(i.sn!==undefined||i.st!==undefined)bad.push(i.id+': numbered but in no series');}));
    Object.entries(g).forEach(([name,a])=>{
      const tot=[...new Set(a.filter(i=>i.st!==undefined).map(i=>i.st))],tag=e.key+'/'+name;
      if(tot.length>1)bad.push(tag+': totals '+tot.join(' and '));
      const sn=a.filter(i=>i.sn!==undefined).map(i=>i.sn);
      if(sn.some(s=>!Number.isInteger(s)||s<1))bad.push(tag+': bad number');
      if(new Set(sn).size!==sn.length)bad.push(tag+': repeated number');
      if(tot.length&&(a.length>tot[0]||sn.some(s=>s>tot[0])))bad.push(tag+': holds '+a.length+', highest #'+Math.max(0,...sn)+', total '+tot[0]);});});
  ok('series numbers are unique and fit one series total',bad.length===0,bad.slice(0,4).join('; '));
}

/* 41. One work, one row. Audit-31 nearly catalogued Roux's Legacy a second
   time, and test 30 only catches a repeated id, which a second row would not
   have. Same title in the same medium and edition needs a named reason. */
{
  const DISTINCT={
    'legends|comic|knights of the old republic':'the Tales of the Jedi arc (4,000 BBY) and the KOTOR comic (3,964 BBY) are different works'};
  const seen={};
  D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{
    const k=e.key+'|'+i.k+'|'+i.t.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
    (seen[k]=seen[k]||[]).push(i.id);})));
  const bad=Object.keys(seen).filter(k=>seen[k].length>(DISTINCT[k]?2:1)).map(k=>seen[k].join(' = '));
  const stale=Object.keys(DISTINCT).filter(k=>(seen[k]||[]).length<2);
  ok('no edition lists one title twice in one medium',bad.length===0&&stale.length===0,
     bad.concat(stale.map(k=>'stale allowlist '+k)).slice(0,4).join('; '));
}

/* 42. `shared` links one work across both editions so a tick in one mirrors to
   the other. A missing or mistyped key fails silently, and the two rows must
   agree on what the work is. */
{
  const by={},titles={};
  D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{
    if(i.shared)(by[i.shared]=by[i.shared]||[]).push(Object.assign({ed:e.key},i));
    const k=i.k+'|'+i.t;(titles[k]=titles[k]||[]).push({ed:e.key,id:i.id,shared:i.shared});})));
  const bad=[];
  Object.entries(by).forEach(([k,a])=>{
    if(a.length!==D.editions.length||new Set(a.map(i=>i.ed)).size!==a.length)bad.push(k+': held by '+a.map(i=>i.id).join(', '));
    else ['t','k','y','audio','qid'].forEach(f=>{if(new Set(a.map(i=>i[f])).size>1)bad.push(k+': '+f+' differs');});});
  Object.values(titles).forEach(a=>{
    if(new Set(a.map(i=>i.ed)).size>1&&(a.some(i=>!i.shared)||new Set(a.map(i=>i.shared)).size>1))
      bad.push('not linked: '+a.map(i=>i.id).join(', '));});
  ok('shared titles exist once in each edition, linked and in agreement',bad.length===0,bad.slice(0,4).join('; '));
}

/* 43. Spans run earliest to latest. Tests 3 and 17 both accept "19–22 BBY":
   one checks the spelling, the other takes min and max. A bare first year
   borrows the era marker of the second. */
{
  const bad=[];
  D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{
    const m=/([\d,.]+)\s*(BBY|ABY)?\s*[–-]\s*(?:c\.\s*)?([\d,.]+)\s*(BBY|ABY)/.exec(String(i.y));
    if(!m)return;
    const v=(n,u)=>parseFloat(n.replace(/,/g,''))*(u==='BBY'?-1:1);
    if(v(m[1],m[2]||m[4])>v(m[3],m[4]))bad.push(i.id+': '+i.y);})));
  ok('every year span runs forward in time',bad.length===0,bad.slice(0,4).join('; '));
}

/* 44. Flow nodes select entries by series name, id and era. A renamed series or
   id leaves a selector that matches nothing; in a `not` list that is silent
   until something is counted twice. */
{
  const bad=[];
  D.editions.forEach(e=>{
    const items=e.eras.flatMap(r=>r.items);
    const have={series:new Set(items.map(i=>i.series)),notSeries:new Set(items.map(i=>i.series)),
      ids:new Set(items.map(i=>i.id)),notIds:new Set(items.map(i=>i.id)),eras:new Set(e.eras.map(r=>r.era))};
    ((F[e.key]||{}).nodes||[]).forEach(n=>Object.entries(n.match||{}).forEach(([k,v])=>{
      if(!have[k])bad.push(n.id+': unknown selector '+k);
      else v.forEach(x=>{if(!have[k].has(x))bad.push(e.key+'/'+n.id+' '+k+': '+x);});}));});
  ok('every flow selector names something in its own edition',bad.length===0,bad.slice(0,4).join('; '));
}

/* 45. Stars are earned tier by tier ("fill all five tiers"). A bank with an
   empty or out-of-range tier can never be mastered. */
{
  const bad=[];
  Object.entries(Q).forEach(([id,qs])=>{
    const d=new Set(qs.map(q=>q.d));
    if([1,2,3,4,5].some(t=>!d.has(t))||d.size!==5)bad.push(id+': tiers '+[...d].sort().join(','));});
  ok('every trial bank has questions in all five tiers and no other',bad.length===0,bad.slice(0,4).join('; '));
}

/* 46. Test 7 compares choices byte for byte, so "The Jedi" and "the Jedi."
   pass as two answers. It also lets a string or fractional answer index
   through, which the app grades as never correct. And no bank asks one
   question twice. */
{
  const norm=s=>String(s).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9%+]+/g,' ').trim().replace(/^(?:the|a|an) /,'');
  const bad=[];
  Object.entries(Q).forEach(([id,qs])=>{
    const stems=new Set();
    qs.forEach((q,i)=>{
      const c=(q.c||[]).map(norm);
      if(c.some(x=>!x)||new Set(c).size!==c.length)bad.push(id+'['+i+'] blank or repeated choice');
      if(!Number.isInteger(q.a))bad.push(id+'['+i+'] answer index '+JSON.stringify(q.a));
      const s=norm(q.q);if(!s||stems.has(s))bad.push(id+'['+i+'] blank or repeated question');stems.add(s);});});
  ok('trial choices differ after normalisation and no bank repeats a question',bad.length===0,bad.slice(0,4).join('; '));
}

/* 47. The lower half of test 32: entry-apply and syn-apply require at least 90
   characters, and a truncated restore or hand edit leaves a stub. */
{
  const bad=D.editions.flatMap(e=>e.eras.flatMap(r=>r.items)).filter(i=>(i.syn||'').trim().length<90).map(i=>i.id);
  ok('no synopsis is shorter than 90 characters',bad.length===0,bad.slice(0,4).join(', '));
}

/* 48. The converse of test 26: a script or icon the page loads but sw.js does
   not precache is missing offline, and only offline. */
{
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
  const shell=new Set((((/var SHELL\s*=\s*\[([\s\S]*?)\]/.exec(sw)||[])[1]||'').match(/["'][^"']+["']/g)||[]).map(s=>s.slice(1,-1)));
  const used=(html.match(/<(?:script src|link rel="(?:manifest|icon|apple-touch-icon)"[^>]*? href)="(?!https?:)[^"]+"/g)||[])
    .map(m=>/="([^"]+)"$/.exec(m)[1]);
  const bad=used.filter(f=>!shell.has(f));
  ok('the service worker precaches everything index.html loads',used.length>0&&bad.length===0,bad.join(', ')||used.length+' files');
}

/* 49. The standalone is opened from a double-click, so nothing may be left to
   load from disk. Test 15 rebuilds from its own list of seven files: a new
   script tag missing from that list and from build.js passes it. */
{
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const one=fs.readFileSync(path.join(root,'sw-legends.html'),'utf8');
  const bad=[];
  const tags=html.match(/<script src="[^"]+"><\/script>/g)||[];
  tags.forEach(tag=>{const f=/"([^"]+)"/.exec(tag)[1];
    if(!/^https?:/.test(f)&&(one.includes(tag)||!one.includes(fs.readFileSync(path.join(root,f),'utf8'))))bad.push(f);});
  ok('the standalone build inlines every script index.html loads',tags.length>0&&bad.length===0,bad.join(', '));
}

/* 50. Icons are regenerated by make-icons.py, not backed up. A wrong size still
   exists as a file (test 26) but makes the app uninstallable. */
{
  const man=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
  const want=(man.icons||[]).map(i=>[i.src,i.sizes]).concat([['icon-180.png','180x180']]);
  const bad=[];
  want.forEach(([f,size])=>{try{
    const b=fs.readFileSync(path.join(root,f));
    const got=b.slice(1,4).toString()==='PNG'?b.readUInt32BE(16)+'x'+b.readUInt32BE(20):'not a PNG';
    if(got!==size)bad.push(f+' is '+got+', declared '+size);
  }catch(e){bad.push(f+' unreadable');}});
  ok('every icon is a PNG of its declared size',(man.icons||[]).length>0&&bad.length===0,bad.join('; '));
}

/* 50b. Layers: a version names real entries and its form, never itself, and the
   app shows only the main story until another tab is picked. */
{
  const bad=[],all=D.editions.flatMap(e=>e.eras.flatMap(r=>r.items.map(i=>({ed:e.key,i})))),by=new Map(all.map(x=>[x.i.id,x.i]));
  all.forEach(({i})=>{
    if(i.lay!==undefined&&i.lay!=='retelling'&&i.lay!=='other')bad.push(i.id+' lay '+i.lay);
    if(i.of!==undefined&&(!Array.isArray(i.of)||!i.of.length||new Set(i.of).size!==i.of.length))bad.push(i.id+' of');
    (i.of||[]).forEach(o=>{const t=by.get(o);if(!t||o===i.id)bad.push(i.id+' retells '+o);
      else if(t.of&&t.of.includes(i.id))bad.push(i.id+' and '+o+' retell each other');});
    if(i.lay==='retelling'&&!i.of)bad.push(i.id+' retells nothing');
    if((i.lay||i.of)&&!i.form)bad.push(i.id+' has no form');});
  Object.values(P).flat().forEach(p=>p.stops.forEach(s=>{if((by.get(s.id)||{}).lay)bad.push('path '+p.id+' stops at '+s.id);}));
  D.editions.forEach(e=>e.eras.forEach(r=>(r.soon||[]).forEach(x=>{
    if(!x.t||!x.k||!/^\d{4}-\d{2}-\d{2}$/.test(x.due||'')||!(x.src||[]).every(u=>/^https?:/.test(u))||!(x.src||[]).length)bad.push('announced '+x.t);
    if(all.some(a=>a.i.t.toLowerCase()===x.t.toLowerCase()))bad.push(x.t+' is announced and catalogued');})));
  ok('every version names what it retells and its form',bad.length===0,bad.slice(0,4).join('; '));
}
{
  const bad=[];
  try{
    const app=bootApp();
    D.editions.forEach(e=>{
      app.$$('#tabbar .tab').find(t=>t.getAttribute('data-ed')===e.key).click();
      const n={main:0,retelling:0,other:0};e.eras.forEach(r=>r.items.forEach(i=>n[i.lay||'main']++));n.all=n.main+n.retelling+n.other;
      ['retelling','other','all','main'].forEach(l=>{const tab=app.$$('#layerbar .tab').find(t=>t.getAttribute('data-l')===l);
        if(!tab){if(n[l])bad.push(e.key+' has no '+l+' tab');return;}
        tab.click();const got=app.$$('#eras .row').length;if(got!==n[l])bad.push(e.key+'/'+l+' draws '+got+' of '+n[l]);
        if(!app.$('#meterCount').textContent.includes(' of '+n[l]+' '))bad.push(e.key+'/'+l+' meter: '+app.$('#meterCount').textContent);});});
  }catch(x){bad.push(x.message);}
  ok('each layer tab draws and counts its own entries',bad.length===0,bad.slice(0,4).join('; '));
}

/* 51. Data checks cannot see the app. Run it, open all nine views in both
   editions and require each to draw something without throwing. */
{
  const bad=[];let at='boot';
  try{
    const app=bootApp();
    const tabs=app.$$('#tabbar .tab'),views=app.$$('.vtab');
    if(tabs.length!==D.editions.length||views.length!==9)bad.push(tabs.length+' editions, '+views.length+' views');
    tabs.forEach(tab=>{tab.click();views.forEach(v=>{
      at=tab.getAttribute('data-ed')+'/'+v.getAttribute('data-v');v.click();
      const out=app.$('#eras');
      if(!out.all().length||out.querySelector('.empty'))bad.push(at+' drew nothing');});});
  }catch(e){bad.push(at+': '+e.message);}
  ok('every view of the app renders in both editions',bad.length===0,bad.slice(0,4).join('; '));
}

/* 52. Controls must be wired: search narrows the timeline to what was typed,
   and ticking a shared film ticks it in the other edition's saved progress. */
{
  const bad=[];
  try{
    const app=bootApp();
    const rows=()=>app.$$('#eras .era-body').reduce((a,b)=>a+b.children.filter(c=>!c.classList.contains('era-books')).length,0);
    const all=rows(),box=app.$('#search');
    box.value='phantom menace';box.fire('input');
    const some=rows(),text=app.$('#eras').textContent;
    if(!(some>0&&some<all))bad.push('search left '+some+' of '+all+' rows');
    if(!/Phantom Menace/.test(text))bad.push('search result lacks the title searched');
    const film=D.editions[0].eras.flatMap(r=>r.items).find(i=>i.shared==='film-ep1');
    const row=app.$$('#eras .era-body').flatMap(b=>b.children).find(c=>c.textContent.includes(film.t));
    const tick=row&&(row.querySelector('input')||row.querySelector('.check'));
    if(!tick)bad.push('no checkbox found on the film row');
    else{
      if(tick.tagName==='INPUT'){tick.checked=true;tick.fire('change');}else tick.click();
      const saved=JSON.parse(app.store['sw-legends-userdata-v1']||'{}');
      D.editions.forEach(e=>{
        const id=e.eras.flatMap(r=>r.items).find(i=>i.shared==='film-ep1').id;
        if(!(((saved.editions||{})[e.key]||{}).progress||{checks:{}}).checks[id])bad.push(e.key+' not ticked');});
    }
  }catch(e){bad.push(e.message);}
  ok('search filters the timeline and a shared tick mirrors across editions',bad.length===0,bad.slice(0,4).join('; '));
}

/* 53. Sourcebook notes are for the reader. They had filled with how the record
   was made (failed page loads, audit numbers, what the archive already holds);
   audit-34 took that out. The reasoning belongs in source-verify.log. */
{
  const re=/\b40[24]'?d?\b (?:on|repeatedly)|\breturned 40\d|could not be (?:fetched|reached)|pages? fetched|sources fetched|the archive (?:already )?holds|already held|\baudit-\d|catalogued here is|this record is/i;
  const bad=(S.books||[]).filter(b=>re.test(b.note||'')).map(b=>b.t);
  ok('sourcebook notes carry no catalogue housekeeping',bad.length===0,bad.slice(0,4).join('; '));
}

/* 54-57. The audit-34 review reproduced seven ways to lose reading progress in
   the app. These four are the ones the stand-in DOM can hold on to; the rest
   (sync, covers, the map) are in test/browser/verify.py. */
const UK='sw-legends-userdata-v1';
const firstId=k=>D.editions.find(e=>e.key===k).eras[0].items[0].id;
const layer=()=>{const o={profile:{label:''},editions:{}};D.editions.forEach(e=>{o.editions[e.key]=
  {progress:{checks:{[firstId(e.key)]:true},levels:{}},overrides:{},additions:[]};});return o;};
const ticked=(app,k)=>{try{return !!JSON.parse(app.store[UK]).editions[k].progress.checks[firstId(k)];}catch(e){return false;}};
const attempt=(name,fn)=>{let bad;try{bad=fn();}catch(e){bad=[e.message];}ok(name,bad.length===0,bad.join('; '));};
attempt('loading a file that is not a save leaves both editions alone',()=>{
  const bad=[];
  ['{"name":"some-package","version":"1.0.0"}','[]','window.SWUSER = {};','{"editions":{"other":{}}}'].forEach(f=>{
    const app=bootApp({[UK]:JSON.stringify(layer())});app.drop(f);
    D.editions.forEach(e=>{if(!ticked(app,e.key))bad.push(f.slice(0,24)+' wiped '+e.key);});});
  return bad;});
attempt('an old single-edition file replaces Legends and keeps Canon',()=>{
  const bad=[],app=bootApp({[UK]:JSON.stringify(layer())});
  const id=D.editions.find(e=>e.key==='legends').eras[1].items[0].id;
  app.drop(JSON.stringify({progress:{checks:{[id]:true},levels:{}}}));
  if(!JSON.parse(app.store[UK]).editions.legends.progress.checks[id])bad.push('the old file did not load');
  if(!ticked(app,'canon'))bad.push('Canon progress was wiped');
  return bad;});
attempt('a tick made in another tab survives a tick in this one',()=>{
  const bad=[],mine=layer(),app=bootApp({[UK]:JSON.stringify(mine)});
  const other=D.editions.find(e=>e.key==='legends').eras[1].items[0].id;
  mine.editions.legends.progress.checks[other]=true;
  app.fireWindow('storage',{key:UK,newValue:JSON.stringify(mine)});
  const box=app.$('#eras .era-body .row').parentNode.children.filter(c=>c.classList.contains('row'))[1].querySelector('input');
  box.checked=true;box.fire('change');
  if(!JSON.parse(app.store[UK]).editions.legends.progress.checks[other])bad.push('the other tab\'s tick was overwritten');
  return bad;});
attempt('a malformed layer cannot stop the app from starting',()=>{
  const bad=[],L=layer();L.editions.legends.additions=[null,{t:5,k:'novel'}];L.editions.legends.progress.levels={x:'<b>'};
  const app=bootApp({[UK]:JSON.stringify(L)});
  if(!app.$('#eras .row'))bad.push('blank page');if(!ticked(app,'legends'))bad.push('progress lost');
  return bad;});

/* 58. The service worker must never cache the reader's progress: an offline
   reload served the old copy as if the host had just confirmed it. */
{
  const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
  const guard=sw.indexOf('x-progress-token'),respond=sw.indexOf('respondWith');
  ok('the service worker leaves sync requests alone',guard>0&&guard<respond);
}

console.log('\n'+pass+' passed, '+fail+' failed');
process.exit(fail?1:0);
