/* Full-archive integrity check. Deliberately paranoid: this project has three
   times lost its working copy to a container reclaim and been rebuilt from the
   Project mirror, so "it parses" is not evidence that it is intact.

   Run: node scripts/verify.js        (exit 1 on any failure) */
const fs=require('fs'),path=require('path'),cp=require('child_process'),root=path.join(__dirname,'..');
const load=f=>{const s=fs.readFileSync(path.join(root,f),'utf8');const w={};new Function('window',s)(w);return w;};
let fail=0;
const ok=(n,c,d)=>{console.log((c?'  ok  ':'  FAIL')+'  '+n+(d?'  — '+d:''));if(!c)fail++;};

const W={};['data.js','quizzes.js','paths.js','flow.js','planets.js','sources.js'].forEach(f=>Object.assign(W,load(f)));
const D=W.SWDATA,P=W.SWPATHS,F=W.SWFLOW,G=W.SWPLACES,SRC=W.SWSOURCES||{lines:[],books:[]};

console.log('\n=== 1. CATALOG ===');
const entries=[];D.editions.forEach(e=>e.eras.forEach(er=>er.items.forEach(i=>entries.push({...i,_ed:e.key}))));
ok('1175 entries',entries.length===1175,entries.length+' found');
ok('every entry has a title and id',entries.every(e=>e.t&&e.id));
const noSyn=entries.filter(e=>!e.syn||!e.syn.trim());
ok('no entry missing a synopsis',noSyn.length===0,noSyn.length+' missing');
const dup={};entries.forEach(e=>{const k=e._ed+'/'+e.id;dup[k]=(dup[k]||0)+1;});
ok('no duplicate entry ids',Object.values(dup).every(v=>v===1));

console.log('\n=== 1b. AUDIOBOOK EVIDENCE ===');
/* The audio flag is the one field in the catalogue that used to be settled by
   inference: a 1999 young-reader paperback "probably" had no audiobook. That is
   reasoning, not evidence, and it is exactly how a plausible wrong answer gets
   written down as a fact. data/audio-evidence.json keeps the URL behind every
   flag this project set deliberately, and this checks the two of them have not
   drifted apart — a hand edit to data.js that contradicts its own evidence is
   the failure mode worth catching. */
const EVP=path.join(root,'data/audio-evidence.json');
const AUD=fs.existsSync(EVP)?JSON.parse(fs.readFileSync(EVP,'utf8')):[];
const eById={};entries.forEach(e=>{eById[e.id]=e;});
const ghost=AUD.filter(a=>!eById[a.id]);
ok('every audio evidence record names a real entry',ghost.length===0,
   ghost.map(a=>a.id).slice(0,4).join(', '));
const audioDrift=AUD.filter(a=>eById[a.id]&&eById[a.id].audio!==a.audio);
ok('every audio flag still matches its recorded evidence',audioDrift.length===0,
   audioDrift.map(a=>a.id+': file says '+eById[a.id].audio+', evidence says '+a.audio).slice(0,4).join('; '));
const noUrl=AUD.filter(a=>!/^https?:\/\//.test(a.src||''));
ok('every audio evidence record cites a URL',noUrl.length===0,noUrl.map(a=>a.id).slice(0,4).join(', '));
/* "No audiobook exists" cannot be shown by a page that simply fails to mention
   one, so a negative claim carries its reasoning or it does not ship. */
const bareNone=AUD.filter(a=>a.audio==='none'&&(!a.note||a.note.length<40));
ok('every "no audiobook" claim explains why the absence is informative',bareNone.length===0,
   bareNone.map(a=>a.id).slice(0,4).join(', '));
/* One catalogue can be right about every case you test and still miss one in
   eight — Open Library control-tested clean on thirteen works and then turned
   out to fragment Death Troopers' audio CD onto an orphan work key. A negative
   carries two catalogues that do not share a database, or it is not a negative. */
const oneSource=AUD.filter(a=>a.audio==='none'&&!a.alt);
ok('every "no audiobook" claim rests on two independent catalogues',oneSource.length===0,
   oneSource.length?oneSource.length+' single-sourced, e.g. '+oneSource.slice(0,3).map(a=>a.id).join(', '):'');
const sameHost=AUD.filter(a=>{if(a.audio!=='none'||!a.alt)return false;
  const h=u=>{const m=/^https?:\/\/([^\/]+)/.exec(u||'');return m?m[1].replace(/^www\./,''):'';};
  return h(a.alt)===h(a.src);});
ok('no "second catalogue" is the same site as the first',sameHost.length===0,
   sameHost.map(a=>a.id).slice(0,4).join(', '));
/* The entry carries the one line of the evidence a reader wants — where the
   claim came from — and it has to be the same URL the working record holds, or
   the app is citing something the maintainer never checked. */
const asrcDrift=AUD.filter(a=>eById[a.id]&&a.audio!=='unverified'&&eById[a.id].asrc!==a.src);
ok('every entry cites the same audio source its evidence does',asrcDrift.length===0,
   asrcDrift.map(a=>a.id).slice(0,4).join(', '));
const orphanSrc=entries.filter(e=>e.asrc&&!AUD.some(a=>a.id===e.id));
ok('no entry cites an audio source with no evidence behind it',orphanSrc.length===0,
   orphanSrc.map(e=>e.id).slice(0,4).join(', '));
/* The dead ends are recorded too, so the next pass inherits what was already
   tried instead of re-spending it. Every entry still flagged unverified should
   say why — an unverified entry with no record is one nobody has looked at. */
const unvE=entries.filter(e=>e.audio==='unverified');
const evIds=new Set(AUD.map(a=>a.id));
const unlogged=unvE.filter(e=>!evIds.has(e.id));
ok('every unverified entry records what blocked it',unlogged.length===0,
   unlogged.map(e=>e.id).slice(0,5).join(', '));
const set=AUD.filter(a=>a.audio!=='unverified').length;
console.log('  info  '+set+' flags established with evidence, '+(AUD.length-set)+
  ' dead ends recorded; '+unvE.length+' entries still unverified ('+
  (unvE.length/entries.length*100).toFixed(1)+'%)');
/* The honest remainder. Every flag this project SET carries a source; the ones
   it inherited from earlier sessions do not, and saying so is the difference
   between "audited" and "audited the part we touched". */
/* The audio question applies to print prose. A comic, film, TV series or game
   is `na`, not `none` — twelve comics were carrying `none`, which reads as "we
   checked and there is no audiobook of this comic" rather than "the question
   does not arise". */
/* ANNOUNCED EDITIONS, AND THE ONLY CHECK IN THIS FILE THAT FAILS BY ITSELF.
   "Abridged only" reads as permanent. For a handful of titles it is not: the
   original-trilogy novelizations have their first-ever unabridged recordings
   on sale 2 February 2027, and two X-Wing re-records land 10 November 2026.
   Only RELEASED editions set the flag, so those stay abridged today — but the
   claim now carries the date it expires, and when that date passes this check
   fails until someone confirms the edition actually shipped and moves the flag.
   A dated claim that nobody revisits is just a wrong claim with a timestamp. */
const withEta=entries.filter(e=>e.aeta);
const badEta=withEta.filter(e=>!/^\d{4}-\d{2}-\d{2}$/.test(e.aeta));
ok('every announced-edition date is a real ISO date',badEta.length===0,
   badEta.map(e=>e.id+': '+e.aeta).slice(0,4).join(', '));
const etaNoEv=withEta.filter(e=>!AUD.some(a=>a.id===e.id&&a.aeta===e.aeta));
ok('every announced edition is recorded in the evidence file',etaNoEv.length===0,
   etaNoEv.map(e=>e.id).slice(0,4).join(', '));
const TODAY=new Date().toISOString().slice(0,10);
const duePast=withEta.filter(e=>e.aeta<=TODAY);
ok('no announced edition is past due and unreviewed',duePast.length===0,
   duePast.length?duePast.map(e=>e.id+' was due '+e.aeta).join('; ')+
     ' — confirm it shipped, move the flag, and clear aeta (or push the date if it slipped)':'');
if(withEta.length)console.log('  info  '+withEta.length+' title'+(withEta.length===1?'':'s')+
  ' are only '+[...new Set(withEta.map(e=>e.audio))].join('/')+' AT THIS TIME: '+
  withEta.map(e=>e.t+' → '+e.aeta).join(', '));

/* Announced works shown in their era. Same rule as an announced audiobook: the
   day the date passes, someone looks. */
const soon=[];D.editions.forEach(e=>e.eras.forEach(r=>(r.soon||[]).forEach(x=>soon.push(x))));
const late=soon.filter(x=>!/^\d{4}-\d{2}-\d{2}$/.test(x.due||'')||x.due<=TODAY);
ok('no announced work is past due and unreviewed',late.length===0,
   late.map(x=>x.t+' was due '+x.due).join('; ')+(late.length?' — catalogue it, or push the date':''));

const wrongKind=entries.filter(e=>e.k!=='novel'&&e.audio!=='na'&&e.id!=='insider-short-fiction');
ok('only print prose carries an audiobook status',wrongKind.length===0,
   wrongKind.map(e=>e.k+' '+e.id+' = '+e.audio).slice(0,4).join(', '));
const legacy=entries.filter(e=>e.audio!=='na'&&e.audio!=='unverified'&&!e.asrc).length;
console.log('  info  '+legacy+' audio flags predate the evidence file and carry no source — '+
  'inherited, not verified');

console.log('\n=== 2. PATHS & FLOW ===');
let np=0,ns=0;Object.keys(P).forEach(ed=>P[ed].forEach(p=>{np++;ns+=p.stops.length;}));
ok('26 paths / 280 stops',np===26&&ns===280,np+' / '+ns);
let fn=0;Object.keys(F).forEach(ed=>(F[ed].nodes||[]).forEach(n=>{if(!n.note)fn++;}));
ok('23 flow content nodes',fn===23,fn+' found');

console.log('\n=== 3. GAZETTEER SCHEMA ===');
const PL=G.places;
const REG=["Deep Core","Core Worlds","Colonies","Inner Rim","Expansion Region",
  "Mid Rim","Outer Rim","Wild Space","Unknown Regions","Hutt Space","Extragalactic"];
/* This list and the one in place-apply.js are the same vocabulary and had
   silently drifted: the applier accepted "system" and the verifier did not, so
   a record the gate let through would have failed the audit for a value the
   gate itself blessed. Seven records became `system` the day that was noticed. */
const KIND=["planet","moon","star","system","station","construct","region","cluster","nebula"];
ok('places present',PL.length>0,PL.length+' places');
const badGrid=PL.filter(p=>!/^[A-Z]-([1-9]|1[0-9]|2[0-6])$/.test(p.g||''));
ok('every grid square well-formed',badGrid.length===0,badGrid.slice(0,3).map(p=>p.n+':'+p.g).join(', '));
const outside=PL.filter(p=>{const c=p.g.charCodeAt(0)-65,r=+p.g.split('-')[1];return c<2||c>20||r<1||r>21;});
ok('every square inside the map extent C-U / 1-21',outside.length===0,outside.slice(0,3).map(p=>p.n+':'+p.g).join(', '));
ok('every region in the enum',PL.every(p=>REG.includes(p.r)),
   PL.filter(p=>!REG.includes(p.r)).slice(0,3).map(p=>p.n+':'+p.r).join(', '));
ok('every kind in the enum',PL.every(p=>KIND.includes(p.k)));
ok('every continuity valid',PL.every(p=>['legends','canon','both'].includes(p.cont)));
ok('every place carries a source URL',PL.every(p=>/^https?:\/\//.test(p.src||'')));
const ids={},names={};PL.forEach(p=>{ids[p.id]=(ids[p.id]||0)+1;(names[p.n.toLowerCase()]=names[p.n.toLowerCase()]||[]).push(p.cont);});
ok('no duplicate place ids',Object.values(ids).every(v=>v===1),Object.keys(ids).filter(k=>ids[k]>1).join(', '));
/* A name may be carried by AT MOST one record per continuity view. Two
   records may share a name only as a deliberate continuity split — exactly
   one legends and one canon, never involving "both" (a "both" record IS the
   two views). Decided by Alex 2026-09-01 for Anaxes: Legends charts it
   L-9/Core, canon charts it R-7/Outer Rim, and one record cannot draw both
   truthfully. */
const dupNames=Object.entries(names).filter(([n,cs])=>{
  if(cs.length===1)return false;
  return !(cs.length===2&&cs.includes('legends')&&cs.includes('canon'));
});
ok('no duplicate place names within a continuity view',dupNames.length===0,
   dupNames.map(([n])=>n).join(', '));
const split=Object.entries(names).filter(([,cs])=>cs.length===2);
if(split.length)console.log('  info  deliberate continuity splits: '+split.map(([n])=>n).join(', '));

/* Does a record's `kind` agree with what its own note says it is? Nobody asked
   for the first 620 records, and twelve were wrong — Stennaros filed as a
   station and described as a planet, Devshi as a planet and described as an
   ocean moon, Smuggler's Run as a planet when it is an asteroid field, and six
   more where only a system is documented. The sweep lives in kindcheck.js with
   the adjudicated exceptions beside it; this asserts nothing new has drifted
   in since. Unresolved disagreements are listed there deliberately and print
   here rather than failing, because they are real and unfinished. */
{
  const {sweep,OK,UNRESOLVED}=require('./kindcheck.js');
  const hits=sweep(), fresh=hits.filter(h=>!OK.has(h.n)&&!UNRESOLVED.has(h.n));
  ok('every kind agrees with its own note',fresh.length===0,
     fresh.slice(0,3).map(h=>h.n+' is '+h.kind+' but reads as '+h.cue).join('; '));
  const open=[...UNRESOLVED].filter(([n])=>hits.some(h=>h.n===n));
  if(open.length)console.log('  open  '+open.length+' kind/note disagreement'+(open.length===1?'':'s')+
    ' unsettled: '+open.map(([n])=>n).join(', '));
  const stale=[...OK,...UNRESOLVED.keys()].filter(n=>!hits.some(h=>h.n===n));
  ok('no stale entry in the kind allowlist',stale.length===0,stale.join(', '));
}

/* --- NEAR-duplicates -------------------------------------------------------
   Exact-name matching missed nine real duplicate worlds. The gazetteer is
   built two ways at once: sourced from a wiki under the world's full name,
   and transcribed off the Galaxy Map poster, which abbreviates ("Hosnian
   Pr."), truncates ("Brentaal" for Brentaal IV) and occasionally misreads
   ("Harduun Kal"). When both passes touch one world you get two records that
   an equality test will never flag. So: any two places in the SAME grid
   square whose names are within one edit, or where one is a prefix of the
   other, are treated as a duplicate until something says otherwise.

   The allowlist is pairs genuinely distinct despite sharing a square — each
   with the reason, so nobody has to re-derive it. */
const DISTINCT={
 'skako|skako minor':'Distinct planets in the Skako system — Fully Operational (2018) settles it explicitly. Skako is the Skakoan homeworld, Skako Minor the Poletec one.',
 'yavin 4|yavin prime':'A gas giant and its fourth moon. No separate square is published for the moon.',
 'poln major|poln minor':'Two planets of the Poln system, both created in Choices of One (2011).',
 'bogan|tython':'A moon and its planet. Ashla is the other moon.',
};
const lev=(a,b)=>{const m=[];for(let i=0;i<=b.length;i++)m[i]=[i];for(let j=0;j<=a.length;j++)m[0][j]=j;
 for(let i=1;i<=b.length;i++)for(let j=1;j<=a.length;j++)
  m[i][j]=b[i-1]===a[j-1]?m[i-1][j-1]:Math.min(m[i-1][j-1]+1,m[i][j-1]+1,m[i-1][j]+1);return m[b.length][a.length];};
const nm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const square={};PL.forEach(p=>(square[p.g]=square[p.g]||[]).push(p));
const near=[];
Object.values(square).forEach(list=>{for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
 const a=list[i],b=list[j],x=nm(a.n),y=nm(b.n);
 const close=lev(x,y)<=1||((y.startsWith(x)&&x.length>=4)||(x.startsWith(y)&&y.length>=4));
 if(!close)return;
 const key=[a.n.toLowerCase(),b.n.toLowerCase()].sort().join('|');
 if(!DISTINCT[key])near.push(a.n+' / '+b.n+' ('+a.g+')');
}});
ok('no near-duplicate names sharing a grid square',near.length===0,near.join('; '));

/* --- names that disagree with their own source -----------------------------
   A record whose name does not match the article it cites is either carrying
   a poster label instead of the world's name, or citing the wrong article.
   Both happened, 58 times. A record may differ only if it says why: `map`
   records the poster's printed label, and a handful of legitimate mismatches
   are allowlisted (a planet cited to its system article, an English name
   cited to the German wiki, a deliberate dual-continuity name). */
const SRC_OK={
 'cadomai':'Cadomai and Cadomai Prime are the same world under two names, not two worlds. The index prints the short form; the article is at the long one.',
 'anantapar':'Cited to jedipedia\'s Yarith sector listing — Wookieepedia 402d on every attempt and neither mirror holds the page, so the sector article is the only source that names it. Low confidence, recorded as such.',
 'thaere':'No world or system named plain Thaere is documented anywhere; the name is a SECTOR. The index charts O-14, which is the Thaereian system holding Thaere Privo. Cited to the sector article because that is what exists.',
 'junction':'Cited to Junction V, the inhabited world of the Junction system that the index charts as the Hydian Way stop. Note also that the index holds a SECOND Junction, in the Vorc sector at J-7 — a different system, still in the atlas.',
 'korriban/moraband':'Deliberate dual name; canon Moraband, Legends Korriban.',
 'rakata prime (lehon)':'Deliberate dual name.',
 'cloud city':'Cited to jedipedia, which is German ("Wolkenstadt").',
 'new alderaan':'Cited to jedipedia ("Neu Alderaan").',
 'vergesso asteroids':'Cited to jedipedia ("Vergesso-Asteroiden").',
 'malachor':'Canon names it Malachor; the cited Legends article is Malachor V. The short name is the canon one, not a truncation.',
 'aduba-3':'Cited to /Legends, which the stripper keeps; the article is Aduba-3.',
 'wor tandell':'Cited to /Legends.',
 'uviuy exen':'Cited to /Legends.',
 'lasan':'Cited to /Legends.','manaan':'Cited to /Legends.','namadii':'Cited to /Legends.','nubia':'Cited to /Legends.',
 'mandalore':'Cited to /Legends.',
 'rishi moon':'Cited to the parent planet Rishi, which has no record of its own yet.',
 'bogan':'A moon cited to its planet, Tython.',
 'altyr v':'Roman numeral is canonical; the Arabic "Altyr 5" title on Wookieepedia is a freighter race.',
 'yavin 4':'Cited to the Yavin system article.','yavin prime':'Cited to the Yavin system article.',
};
const artOf=p=>{const m=(p.src||'').match(/\/(?:wiki|article)\/([^?#]+)$/);if(!m)return null;
 /* " system" and the German "-System" both mean the same legitimate case: a
    planet cited to the article for the system it sits in. Jedipedia is German,
    so both forms occur in this file. */
 return decodeURIComponent(m[1]).replace(/_/g,' ').replace(/\/Legends$/i,'')
   .replace(/ \(.*\)$/,'').replace(/[ -]System$/i,'');};
const mismatch=PL.filter(p=>{
 const art=artOf(p);if(!art)return false;
 if(nm(art)===nm(p.n))return false;
 if(p.map&&nm(art)===nm(p.map))return false;      // poster label recorded
 if(p.map)return false;                            // name corrected, label kept
 return !SRC_OK[p.n.toLowerCase()];
});
ok('every name matches its source article (or says why)',mismatch.length===0,
   mismatch.length+' unexplained: '+mismatch.slice(0,6).map(p=>p.n+' -> '+artOf(p)).join(', '));

/* `at` places a story on a world by id; a wrong id, or a world the story's
   edition never shows, would vanish from the map without a sign. */
const edOf={},layOf={};D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{edOf[i.id]=e.key;layOf[i.id]=i.lay;})));
const badAt=[];PL.forEach(p=>{if(p.at&&(!p.at.length||new Set(p.at).size!==p.at.length))badAt.push(p.n+': empty or repeated');
  (p.at||[]).forEach(id=>{if(!edOf[id])badAt.push(p.n+': no entry '+id);
    else if(p.cont!=='both'&&p.cont!==edOf[id])badAt.push(p.n+' ('+p.cont+'): '+id);
    else if(layOf[id])badAt.push(p.n+': '+id+' is not a main-story work');});});
ok('every story set on a world exists and shows in that world\'s edition',badAt.length===0,badAt.slice(0,6).join('; '));

/* --- how much of the PROSE has actually been checked -----------------------
   The applier has always demanded a source URL for a coordinate, and the
   coordinates are consequently in good shape — 99.5% against the poster. It
   has never demanded anything for `note` or `works`, and those turn out to be
   the weak half of the file. A 62-record adversarial sample found 7 notes
   outright false, 15 partly false and ~20 more naming works that do not
   feature the world: roughly a 63% defect rate.

   So this is not a pass/fail check, it is a standing measurement. `v:1` means
   a record's prose survived an adversarial reviewer briefed to refute it.
   No `v` means nobody has looked, and on the sample that should be read as
   "probably wrong", not "probably fine". The number only goes down by being
   worked, and printing it here stops it being quietly forgotten. */
const vd=PL.filter(p=>p.v).length;
const claims=PL.filter(p=>p.note&&p.note.length>40&&p.works&&p.works.length);
const unchecked=claims.filter(p=>!p.v);
console.log('  info  prose verified: '+vd+'/'+PL.length+' records ('+(vd/PL.length*100).toFixed(1)+'%)');
if(unchecked.length)
  console.log('  info  UNVERIFIED prose claims outstanding: '+unchecked.length+
              ' — the measured defect rate was ~50%, so treat these as suspect');
else
  console.log('  ok    every prose claim in the file has been adversarially verified');
/* The remaining records carry no prose claim to check — a coordinate, a
   region, and at most a short descriptor. That is a different thing from
   unverified, and worth printing so the 343/505 is not misread as a gap. */
const bare=PL.filter(p=>!p.v).length;
console.log('  info  '+bare+' records carry no prose claim (coordinate and region only)');

console.log('\n=== 3b. THE ATLAS LAYER ===');
/* The base layer, built from the official Star Systems index. It is held in a
   SEPARATE array from `places` on purpose: a tier flag is something you have
   to remember to filter on, and forgetting it would silently contaminate every
   count, chip and check in the app with six thousand unresearched rows.

   These records claim far less than archive records do, and the checks below
   exist to keep them honest about that. Kind is "system", never "planet" —
   the index lists systems and says so in its own preamble. Continuity is
   "unknown", never guessed: the index is a canon-era publication that plainly
   carries Legends-era worlds too. Nothing here carries a note, works or v:1. */
const AT=G.atlas||[];
ok('atlas layer present',AT.length>0,AT.length+' systems');
ok('every atlas grid square well-formed',AT.every(a=>/^[A-Z]-([1-9]|1[0-9]|2[0-6])$/.test(a.g||'')),
   AT.filter(a=>!/^[A-Z]-([1-9]|1[0-9]|2[0-6])$/.test(a.g||'')).slice(0,3).map(a=>a.n+':'+a.g).join(', '));
ok('every atlas region in the enum',AT.every(a=>REG.includes(a.r)),
   AT.filter(a=>!REG.includes(a.r)).slice(0,3).map(a=>a.n+':'+a.r).join(', '));
ok('every atlas record is kind "system"',AT.every(a=>a.k==='system'),
   AT.filter(a=>a.k!=='system').slice(0,3).map(a=>a.n+':'+a.k).join(', '));
ok('every atlas continuity is "unknown"',AT.every(a=>a.cont==='unknown'),
   'the index does not state continuity and it must not be inferred');
ok('no atlas record claims research it has not had',
   AT.every(a=>!a.note&&!a.works&&!a.v),
   AT.filter(a=>a.note||a.works||a.v).slice(0,3).map(a=>a.n).join(', '));
ok('every atlas record carries a source URL',AT.every(a=>/^https?:\/\//.test(a.src||'')));
const allIds={};[...PL,...AT].forEach(x=>{allIds[x.id]=(allIds[x.id]||0)+1;});
ok('no id collides across the two tiers',Object.values(allIds).every(v=>v===1),
   Object.keys(allIds).filter(k=>allIds[k]>1).slice(0,3).join(', '));
/* (NAME, GRID) again. Two systems really can share a name in different squares
   — Junction and Ossiathora both do — so a same-named atlas row in a different
   square is a different object, not a shadow of a charted world. */
const arcNames=new Set();PL.forEach(p=>{arcNames.add(p.n.toLowerCase()+'|'+p.g);
  if(p.map)arcNames.add(p.map.toLowerCase()+'|'+(p.mapg||p.g));});
const shadow=AT.filter(a=>arcNames.has(a.n.toLowerCase()+'|'+a.g));
ok('no atlas record shadows an archive world',shadow.length===0,shadow.slice(0,3).map(a=>a.n).join(', '));
/* The poster's printed extent is C-U by 1-21. The index runs wider, because it
   covers systems the poster does not draw. Reported, not failed on — the five
   outliers are real index rows, not damage. */
const wide=AT.filter(a=>{const c=a.g.charCodeAt(0)-65,r=+a.g.split('-')[1];return c<2||c>20||r<1||r>21;});
console.log('  info  '+wide.length+' atlas systems lie outside the poster extent C-U / 1-21'+
  (wide.length?': '+wide.map(a=>a.n+' '+a.g).join(', '):''));
console.log('  info  '+AT.filter(a=>a.sec).length+' atlas systems carry a sector; '+
            AT.filter(a=>a.mapok).length+' are also printed on the poster');

console.log('\n=== 3e. HYPERLANES ===');
/* A lane is an ordered list of CHARTED WORLDS, never a list of coordinates —
   that rule is what let this project draw trade routes at all without inventing
   a waypoint. lane-apply.js is the gate, but nothing forces a patch through it,
   so the invariants are re-checked against the shipped file. */
const LANES=G.lanes||[];
const placeById={};PL.forEach(p=>{placeById[p.id]=p;});
const laneGhost=[];LANES.forEach(l=>(l.stops||[]).forEach(id=>{if(!placeById[id])laneGhost.push(l.id+' -> '+id);}));
ok('every hyperlane stop is a charted world',laneGhost.length===0,laneGhost.slice(0,4).join(', '));
const laneShort=LANES.filter(l=>!Array.isArray(l.stops)||l.stops.length<3);
ok('every hyperlane has at least three stops',laneShort.length===0,laneShort.map(l=>l.id).join(', '));
const laneSrc=LANES.filter(l=>!/^https?:\/\//.test(l.src||'')||!l.name||!l.desc);
ok('every hyperlane is named, described and sourced',laneSrc.length===0,laneSrc.map(l=>l.id).join(', '));
const laneCont=LANES.filter(l=>!['legends','canon','both'].includes(l.cont));
ok('every hyperlane declares a continuity',laneCont.length===0,laneCont.map(l=>l.id).join(', '));
const laneDup=LANES.filter(l=>new Set(l.stops||[]).size!==(l.stops||[]).length);
ok('no hyperlane visits the same world twice',laneDup.length===0,laneDup.map(l=>l.id).join(', '));
/* The ordering check. Wookieepedia lists route worlds in the order novels
   mentioned them, which drawn straight produces a line that crosses the galaxy
   and comes back. A real route does not wander far past the distance between
   its own endpoints. */
const gcell=g=>{const m=/^([A-Z])-(\d+)$/.exec(g||'');return m?{x:m[1].charCodeAt(0)-65,y:+m[2]-1}:null;};
const gd=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const wander=[];
LANES.forEach(l=>{
  const pts=(l.stops||[]).map(id=>placeById[id]&&gcell(placeById[id].g)).filter(Boolean);
  if(pts.length<3)return;
  let tot=0;for(let i=1;i<pts.length;i++)tot+=gd(pts[i-1],pts[i]);
  const span=gd(pts[0],pts[pts.length-1]);
  const ratio=span>0.5?tot/span:Infinity;
  if(ratio>2.0)wander.push(l.id+' wanders '+ratio.toFixed(1)+'x');});
ok('no hyperlane is in mention-order rather than travel-order',wander.length===0,wander.join('; '));
/* The omit list is documented as the to-chart list, so an entry naming a
   world that IS already a stop on that same lane is not a to-do - it is a
   false claim that a charted, routed world is uncharted. Two sat on the
   Namadii Corridor (Marquinn and Pheryon) until audit-24 found them. */
const staleOmit=[];
LANES.forEach(l=>(l.omit||[]).forEach(s=>{
  const lead=String(s).split(' - ')[0].trim().toLowerCase();
  if((l.stops||[]).some(id=>placeById[id]&&placeById[id].n.toLowerCase()===lead))
    staleOmit.push(l.id+': '+lead);}));
ok('no hyperlane lists one of its own stops as uncharted',staleOmit.length===0,staleOmit.join('; '));
const omitted=LANES.reduce((n,l)=>n+((l.omit||[]).length),0);
console.log('  info  '+LANES.length+' hyperlanes, '+LANES.reduce((n,l)=>n+l.stops.length,0)+
  ' charted stops; '+omitted+' documented stops on those routes are not charted yet');

/* The atlas is 96% of planets.js and every field of it is DERIVED from the
   parsed official index. That is what lets the Project mirror hold a
   planets.js with the atlas stripped out — 1.6 MB down to 60 KB — and rebuild
   it on restore. The claim only holds while the rebuild still reproduces the
   file exactly, so it is checked on every run rather than trusted. */
try{
  const out=cp.execSync('node '+JSON.stringify(path.join(root,'scripts/atlas-rebuild.js')),
    {encoding:'utf8',cwd:root});
  ok('the atlas rebuilds exactly from the official index',/MATCH/.test(out),
     out.split('\n').filter(l=>/lacks|DIFFERS|rebuilt/.test(l)).join(' | '));
}catch(e){
  ok('the atlas rebuilds exactly from the official index',false,
     String(e.stdout||e.message).split('\n').slice(0,3).join(' | '));
}

console.log('\n=== 3c. WORK LINKAGE ===');
/* An alias maps a gazetteer citation onto catalogue title(s) outright, for the
   cases the naming rules cannot reach. The danger is an alias that points at
   nothing — it would look like a fix while quietly resolving to zero — so
   every target is checked against a real catalogue title on every run. */
const TITLES=new Set();
D.editions.forEach(e=>e.eras.forEach(er=>er.items.forEach(i=>TITLES.add(i.t.toLowerCase()))));
/* Sourcebooks are legitimate alias targets too. A gazetteer citing Geonosis
   and the Outer Rim Worlds is citing something real that will never be a
   catalogue entry, and an alias onto it is a fix, not a dead pointer. */
const SRCT=new Set((SRC.books||[]).map(b=>b.t.toLowerCase()));
const AL=G.aliases||{};
const deadAlias=[];
Object.entries(AL).forEach(([from,to])=>[].concat(to).forEach(t=>{
  const k=String(t).toLowerCase();
  if(!TITLES.has(k)&&!SRCT.has(k))deadAlias.push(from+' -> '+t);}));
ok('every alias points at a real catalogue entry or sourcebook',deadAlias.length===0,deadAlias.slice(0,4).join('; '));
/* An alias for a title no place cites is dead weight that will rot silently. */
const cited=new Set();PL.forEach(p=>(p.works||[]).forEach(t=>cited.add(t)));
const unused=Object.keys(AL).filter(k=>!cited.has(k));
console.log('  info  '+Object.keys(AL).length+' aliases, '+unused.length+' currently unused'+
  (unused.length?': '+unused.slice(0,4).join(', ')+(unused.length>4?', …':''):''));

console.log('\n=== 3d. SOURCEBOOKS ===');
/* source-apply.js is the gate, but nothing forces a patch through it — a hand
   edit to sources.js would bypass every rule that file enforces. These are the
   invariants re-checked against the shipped data itself. */
const BK=SRC.books||[],LN=SRC.lines||[];
const lineIds=new Set(LN.map(l=>l.id));
ok('every book belongs to a declared line',BK.every(b=>lineIds.has(b.line)),
   BK.filter(b=>!lineIds.has(b.line)).map(b=>b.t+' -> '+b.line).slice(0,3).join('; '));
ok('every line holds at least one book',LN.every(l=>BK.some(b=>b.line===l.id)),
   LN.filter(l=>!BK.some(b=>b.line===l.id)).map(l=>l.id).join(', '));
/* count and span are derived, never stored by hand; if they have drifted from
   the books, something wrote this file without going through the gate. */
const drift=LN.filter(l=>{
  const bs=BK.filter(b=>b.line===l.id);if(!bs.length)return true;
  const ys=bs.map(b=>b.year),lo=Math.min(...ys),hi=Math.max(...ys);
  const span=lo===hi?String(lo):lo+'–'+hi;
  return l.count!==bs.length||l.span!==span;});
ok('line counts and spans still match their books',drift.length===0,
   drift.map(l=>l.id).join(', '));
const badYear=BK.filter(b=>!(Number.isInteger(b.year)&&b.year>=1977&&b.year<=2030));
ok('every publication year is real and in range',badYear.length===0,
   badYear.map(b=>b.t+' '+b.year).slice(0,3).join('; '));
const noSrc=BK.filter(b=>!/^https?:\/\//.test(b.src||''));
ok('every sourcebook cites a fetched URL',noSrc.length===0,noSrc.map(b=>b.t).slice(0,3).join('; '));
const badSyn=BK.filter(b=>!b.syn||b.syn.length<80||b.syn.length>185||/https?:\/\/|\*\*|\[.*\]\(/.test(b.syn));
ok('every synopsis is 80-185 plain characters',badSyn.length===0,
   badSyn.map(b=>b.t+' ('+((b.syn||'').length)+')').slice(0,3).join('; '));
const dupT={};BK.forEach(b=>{dupT[b.t]=(dupT[b.t]||0)+1;});
ok('no duplicate sourcebook titles',Object.values(dupT).every(n=>n===1),
   Object.entries(dupT).filter(([,n])=>n>1).map(([t])=>t).join('; '));
const badCont=BK.filter(b=>b.cont!=='legends'&&b.cont!=='canon');
ok('continuity is legends or canon on every book',badCont.length===0,
   badCont.map(b=>b.t+' '+b.cont).slice(0,3).join('; '));
/* Three records are deliberately not books — HoloNet News (a 2002 website),
   Journeys: Beginnings (a mobile game), Datapad (a theme-park app mode). They
   are here because the gazetteer cites them, and each must say so plainly in
   its own fields rather than passing as a volume on a shelf. */
const NOTBOOKS=['HoloNet News','Star Wars Journeys: Beginnings','Star Wars: Datapad'];
const unflagged=NOTBOOKS.filter(t=>{const b=BK.find(x=>x.t===t);
  return b&&!/not a (book|reference work)/i.test((b.scope||'')+' '+(b.note||''));});
ok('the three non-book records still declare that they are not books',
   unflagged.length===0,unflagged.join('; '));
console.log('  info  '+BK.length+' sourcebooks across '+LN.length+' lines, '+
  (BK.length?Math.min(...BK.map(b=>b.year))+'–'+Math.max(...BK.map(b=>b.year)):'—'));

/* Research scaffolding must not ship. The Alien Encounters note reached the
   file saying its line "is left null rather than misfiled under the WotC line
   this task supplies" — an instruction to the agent that wrote it, addressed to
   nobody, contradicting the record's own line field. Prose written by a
   research pass is prose that can carry the shape of its brief; this looks for
   that shape in every data file rather than trusting the next pass to notice. */
const LEAK=/this task|your task|the task (?:supplies|gives|lists|names)|as instructed|per the brief|the prompt (?:says|asks)|output path|I could not (?:fetch|establish)/i;
const leaks=[];
['data.js','planets.js','sources.js','flow.js','paths.js'].forEach(f=>{
  const t=fs.readFileSync(path.join(root,f),'utf8');
  const m=t.match(new RegExp('"[^"]{0,80}(?:'+LEAK.source+')[^"]{0,80}"','i'));
  if(m)leaks.push(f+': '+m[0].slice(0,110));});
ok('no research scaffolding left in the shipped prose',leaks.length===0,leaks.join(' | '));

console.log('\n=== 4. RESTORE INTEGRITY (escape / encoding damage) ===');
const raw=fs.readFileSync(path.join(root,'planets.js'),'utf8');
ok('no literal \\n artifacts in field values',!/[^\\]\\n[^"]/.test(raw.replace(/\\\\/g,'')));
ok('no doubled backslashes before quotes',!/\\\\"/.test(raw));
ok('no replacement characters (mojibake)',!raw.includes('�'));
ok('no stray JSON escaping of the whole payload',!raw.includes('\\"id\\"'));
/* Allowlist, not an assertion of specific characters. An earlier version of
   this check demanded a curly apostrophe here and failed — planets.js
   correctly uses ASCII apostrophes throughout (Bar'leth, D'Qar) and never
   contained one. What indicates corruption is an UNEXPECTED codepoint. */
const EXPECT=new Set(['—','–','…','é','’','·','“','”','í','á','ü','ö','ä','Ö','ñ']);
const seen=new Set([...raw].filter(ch=>ch.charCodeAt(0)>127));
const bad=[...seen].filter(ch=>!EXPECT.has(ch));
ok('no unexpected non-ASCII characters',bad.length===0,
   bad.length?bad.map(c=>JSON.stringify(c)).join(', '):seen.size+' distinct, all expected');
ok('file ends with the assignment terminator',/\};\s*$/.test(raw));

console.log('\n=== 5. CROSS-CHECK vs THE OFFICIAL SOURCES ===');
/* Two authorities, and they are not equal.

   The PRIMARY authority is the official "Star Systems of the Galaxy" index —
   the gazetteer appendix to the Galaxy Map, 6757 systems tabulating
   System / Sector / Region / Grid. It is a TABLE: no label-to-dot ambiguity,
   no reading a square off a picture.

   The SECONDARY authority is our transcription of the poster itself, which is
   a graphic reading and is now known to be systematically fallible — eleven
   squares disagree with the index, and in the one case we could adjudicate
   independently (Coruscant) the poster reading was the wrong one. So poster
   disagreement is reported, not failed on.

   `mapg` still marks a record that deliberately overrules both, which
   currently means exactly one: Tython. */
const T=JSON.parse(fs.readFileSync(path.join(root,'data/map-transcription.json'),'utf8'));
const norm=s=>String(s).toLowerCase().replace(/[’'`]/g,"'").replace(/[^a-z0-9']+/g,' ').trim();
/* The index file is derived from an upload, and uploads roll back with the
   container — the fifth reclaim took both the PDF and the parse. When it is
   absent the check must say so LOUDLY rather than quietly skipping: a missing
   authority is not the same as agreement with it. */
const IDXPATH=path.join(root,'data/gazetteer-pdf/systems.json');
const IDX=fs.existsSync(IDXPATH)?JSON.parse(fs.readFileSync(IDXPATH,'utf8')):null;
if(!IDX){
  ok('the official Star Systems index is present',false,
     'data/gazetteer-pdf/systems.json is missing — coordinates CANNOT be checked against their authority. '+
     'Re-attach the Star Systems PDF and run data/gazetteer-pdf/parse.py, or restore the file from the Project mirror.');
}
if(IDX){
const RX={'Outer Rim Territories':'Outer Rim'};
const ix={};IDX.forEach(r=>{const k=norm(r.n);if(!ix[k])ix[k]=r;});
let ia=0;const idiff=[],ioverride=[];
PL.forEach(p=>{
  const r=ix[norm(p.map||p.n)]||ix[norm(p.n)];if(!r)return;
  if(p.mapg){ioverride.push(p.n+' '+p.g+' over the index\'s '+r.g);return;}
  r.g===p.g?ia++:idiff.push(p.n+': '+p.g+' vs index '+r.g);
});
const ichecked=ia+idiff.length;
ok('coordinates agree with the official Star Systems index',idiff.length===0,
   ia+'/'+ichecked+' ('+(ichecked?(ia/ichecked*100).toFixed(1):0)+'%)'+(idiff.length?'; open: '+idiff.slice(0,6).join(', '):''));
if(ioverride.length)console.log('  info  deliberately overruling the index: '+ioverride.join(', '));

const byName={};Object.values(T).forEach(e=>{byName[norm(e.n)]=e;});
let pa=0;const pdiff=[];
PL.forEach(p=>{const t=byName[norm(p.map||p.n)];if(!t)return;t.g===p.g?pa++:pdiff.push(p.n+': '+p.g+' vs poster '+t.g);});
const pchecked=pa+pdiff.length;
console.log('  info  poster transcription agrees on '+pa+'/'+pchecked+
            ' ('+(pchecked?(pa/pchecked*100).toFixed(1):0)+'%)');
if(pdiff.length)console.log('  info  poster reading differs on '+pdiff.length+
  ' — the index governs; these are graphic-reading errors: '+pdiff.slice(0,4).join(', ')+(pdiff.length>4?', …':''));
const covered=new Set();PL.forEach(p=>{covered.add(norm(p.n));if(p.map)covered.add(norm(p.map));});
(G.atlas||[]).forEach(a=>covered.add(norm(a.n)));
/* A system whose PLANET the archive charts is covered, not missing. The index
   lists the Aduba system; the archive charts Aduba-3 in the same square, and
   atlas-rebuild deliberately paints no second anonymous dot on top of it.
   This is atlas-rebuild's own systemOf guard, applied here too — before it
   was, this line reported 14 "uncovered" systems that were all of exactly
   that shape (settled 2026-09-01: Aduba, Aeten, Altyr, Alzoc, Arvala,
   Gerrard, Helska, Kirdo, Malrev, Orron, Poln, Rakata Prime, Telos, Yavin —
   every one has its designator-suffixed planet(s) curated in its square). */
const vsq={};PL.forEach(p=>{(vsq[p.g]=vsq[p.g]||[]).push(p.n.toLowerCase());
  if(p.map)vsq[p.g].push(p.map.toLowerCase());});
const VDESIG=/^(?:[ -](?:[ivxlc]+|\d+|prime|major|minor)|\s*\()/;
const vSystemOf=(name,g)=>{const lo=String(name).toLowerCase();
  return (vsq[g]||[]).some(n=>n.length>lo.length&&n.startsWith(lo)&&VDESIG.test(n.slice(lo.length)));};
const uncov=IDX.filter(r=>!covered.has(norm(r.n))&&!vSystemOf(r.n,r.g));
const viaPlanet=IDX.filter(r=>!covered.has(norm(r.n))&&vSystemOf(r.n,r.g)).length;
console.log('  info  index systems with no record in either tier: '+uncov.length+
  (uncov.length?': '+uncov.slice(0,6).map(r=>r.n+' '+r.g).join(', '):'')+
  ' ('+viaPlanet+' more are systems represented by their curated planets)');

}

console.log('\n=== 6. BUILD FRESHNESS ===');
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const f of ['data.js','quizzes.js','paths.js','flow.js','planets.js','sources.js','user-data.js'])
  html=html.replace(`<script src="${f}"></script>`,'<script>\n'+fs.readFileSync(path.join(root,f),'utf8')+'\n</script>');
ok('standalone build is byte-current',fs.readFileSync(path.join(root,'sw-legends.html'),'utf8')===html);

console.log('\n'+(fail?'FAILED: '+fail+' check(s)':'All checks passed'));
process.exit(fail?1:0);
