/* Validate and add catalogue entries to data.js.

   The catalogue is the spine of this project, so this refuses far more than it
   accepts. Every field is checked against the vocabulary the existing 469
   entries actually use, not against what a source thought reasonable:

     y      in-universe year, in the catalogue's own formats — "382 BBY",
            "3.5 ABY", "0", "22-19 BBY", "c. 41 BBY", or the literal em dash
            for material that sits outside the timeline
     era    must name a real era IN THE RIGHT EDITION, and its year must fall
            inside that era's declared range (or the range must be widened
            deliberately, which is a separate edit)
     k      novel | comic | film | tv | game | ref
     audio  orig | none | unverified | na | elc | abridged
     syn    90-210 characters, no markdown, no URL
     id     unique; canon ids are prefixed "c-", Legends ids never are
     lay    retelling | other, or absent for the main story. The list views show
            the main story until the reader picks another tab
     of     ids of the entries a version retells, in either edition. A
            retelling must have one; its form ("Manga adaptation") must be named
     qid    a trial bank id; may be shared by volumes of one series

   Entries are inserted into their era and the era is left in the order the
   file already uses — the app sorts for display, so insertion order is not
   load-bearing, but keeping it tidy makes diffs readable.

   Usage: node scripts/entry-apply.js <entries.json> [--dry] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const DF=path.join(root,'data.js'), MARK='window.SWDATA = ';
const raw=fs.readFileSync(DF,'utf8');
const head=raw.slice(0,raw.indexOf(MARK)+MARK.length);
const D=(()=>{const w={};new Function('window',raw)(w);return w.SWDATA;})();

const K=['novel','comic','film','tv','game','ref'];
const AUDIO=['orig','none','unverified','na','elc','abridged'];
/* The catalogue's real year vocabulary, taken from the 469 entries already in
   the file rather than guessed: "382 BBY", "0", "3.5 ABY", "c. 41 BBY",
   "22-19 BBY", "0 BBY-4 ABY", "37,000-25,000 BBY", and the em dash for
   material that sits outside the timeline entirely. A first attempt at this
   pattern rejected four perfectly valid range formats — the fault was the
   check, not the data. */
/* A bare number is only ever "0" (the Battle of Yavin). Everything else must
   carry BBY or ABY — otherwise "2019" passes as an in-universe year, which is
   how a publication date gets into a timeline. Only the FIRST half of a range
   may omit the suffix, as in "22-19 BBY". */
const PT='(?:c\\.\\s*)?[\\d,]+(?:\\.\\d+)?';
const YEAR=new RegExp('^(?:—|0|'+PT+'\\s*(?:BBY|ABY)'
  +'|'+PT+'\\s*(?:BBY|ABY)?\\s*[–-]\\s*'+PT+'\\s*(?:BBY|ABY))$');
const num=y=>{const m=/([\d,\.]+)\s*(BBY|ABY)/.exec(y||'');if(!m)return null;
  const v=parseFloat(m[1].replace(/,/g,''));return m[2]==='BBY'?-v:v;};

const eraOf={};D.editions.forEach(e=>{e.eras.forEach(r=>{eraOf[e.key+'|'+r.era]={ed:e.key,r};});});
const ids=new Set(),titles=new Set();
D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{ids.add(i.id);titles.add(e.key+'|'+i.t.toLowerCase());})));

const arg=process.argv[2],dry=process.argv.includes('--dry');
const IN=JSON.parse(fs.readFileSync(arg,'utf8'));
const rej=[],log=[];let added=0;

for(const e of IN){
  const tag=e.t||'(untitled)';
  if(!e.t||!String(e.t).trim()){rej.push(`${tag}: no title`);continue;}
  if(!['canon','legends'].includes(e.cont)){rej.push(`${tag}: cont must be canon|legends`);continue;}
  if(titles.has(e.cont+'|'+String(e.t).toLowerCase())){rej.push(`${tag}: the ${e.cont} catalogue already has this title`);continue;}
  if(!K.includes(e.k)){rej.push(`${tag}: k "${e.k}" not in ${K}`);continue;}
  if(!AUDIO.includes(e.audio)){rej.push(`${tag}: audio "${e.audio}" not in ${AUDIO}`);continue;}
  const y=String(e.y||'—').trim();
  if(!YEAR.test(y)){rej.push(`${tag}: year "${y}" is not a catalogue year format`);continue;}
  const syn=String(e.syn||'').trim();
  if(syn.length<90||syn.length>210){rej.push(`${tag}: synopsis is ${syn.length} chars, needs 90-210`);continue;}
  if(/[*_`#\[\]]|https?:\/\//.test(syn)){rej.push(`${tag}: synopsis carries markdown or a URL`);continue;}

  if(e.lay!==undefined&&!['retelling','other'].includes(e.lay)){rej.push(`${tag}: lay "${e.lay}" is not retelling|other`);continue;}
  const of=e.of||[];
  if(!Array.isArray(of)||of.some(o=>!ids.has(o))){rej.push(`${tag}: of names an entry that does not exist: ${[].concat(of).filter(o=>!ids.has(o)).join(', ')}`);continue;}
  if(e.lay==='retelling'&&!of.length){rej.push(`${tag}: a retelling must say what it retells`);continue;}
  if((e.lay||of.length)&&!(e.form&&e.form.length<=28)){rej.push(`${tag}: a version needs a form of at most 28 characters`);continue;}

  const slot=eraOf[e.cont+'|'+e.era];
  if(!slot){rej.push(`${tag}: era "${e.era}" does not exist in the ${e.cont} edition`);continue;}
  /* The year must sit inside the era it is filed under. This is the check that
     caught a comic dated 48 BBY with nowhere to go — the canon scheme had a
     92-year hole between its High Republic and Fall of the Jedi bands. */
  const n=num(y), rg=/([\d,\.]+)\s*(BBY|ABY)?\s*[–-]\s*([\d,\.]+)\s*(BBY|ABY)/.exec(slot.r.range);
  /* a retelling filed with its original was already placed once; the suite checks spans by overlap */
  const asOriginal=of.some(o=>slot.r.items.some(i=>i.id===o&&i.y===y));
  if(n!==null&&rg&&!asOriginal){
    const a=parseFloat(rg[1].replace(/,/g,''))*((rg[2]||rg[4])==='BBY'?-1:1);
    const b=parseFloat(rg[3].replace(/,/g,''))*(rg[4]==='BBY'?-1:1);
    const lo=Math.min(a,b),hi=Math.max(a,b);
    if(n<lo-0.5||n>hi+0.5){rej.push(`${tag}: ${y} is outside "${e.era}" (${slot.r.range}) — widen the era deliberately or file it elsewhere`);continue;}
  }

  let id=(e.cont==='canon'?'c-':'')+String(e.t).toLowerCase()
    .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);
  let n2=2;while(ids.has(id))id=(e.cont==='canon'?'c-':'')+String(e.t).toLowerCase()
    .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,38)+'-'+(n2++);
  ids.add(id);

  /* qid names a knowledge-trial bank in quizzes.js. A new entry has no bank,
     and inventing an id that resolves to nothing would break the trials wiring
     — the app's own hasQuiz() already guards on `it.qid && QUIZ[it.qid]`, so
     omitting it is handled gracefully. Trials are a side feature; the timeline
     is the point. An entry gets a qid when someone writes it a bank. */
  const rec={id,y,t:String(e.t).trim(),k:e.k,audio:e.audio,syn};
  if(e.qid)rec.qid=String(e.qid);
  if(e.series)rec.series=String(e.series);
  if(e.sn)rec.sn=e.sn;
  if(e.st)rec.st=e.st;
  if(e.n)rec.n=String(e.n);
  if(e.lay)rec.lay=e.lay;
  if(of.length)rec.of=of;
  if(e.form)rec.form=String(e.form);
  /* Insert in chronological position. Appending instead put Jango Fett: Open
     Seasons (32 BBY) after Death Troopers (1 ABY) and tripped two separate
     chronology checks — the era arrays are read in order. Undated material
     ("—") sorts to the end of its era, which is where the catalogue already
     keeps The Jedi Path and Star Wars: Timelines. */
  /* Insertion has to obey the suite's chronology invariant exactly, so it uses
     the suite's own semantics rather than a similar-looking rule of my own.

     Two earlier attempts failed for instructive reasons. The first stopped at
     the first undated entry it met, which put a 32 BBY comic ahead of a
     32.5 BBY novel because Forces of Destiny sits mid-era with no date. The
     second compared spans by their FIRST number, but the catalogue files a
     span like "88-22 BBY" by where it ends, and the suite exempts spans from
     strict ordering altogether.

     So: only SINGLE-YEAR entries order the list. A new single-year entry goes
     before the first single-year entry later than it. A new SPAN goes where it
     overlaps — before the first single-year entry later than the span's end. */
  const solo=v=>{const t=String(v||'');
    if(t==='—'||/[–—]/.test(t))return null;   /* spans and undated do not order */
    return num(t);};
  /* Where an EXISTING item sits, for the purpose of scanning past it. A span
     is placed by where it STARTS. Using solo() here — which returns null for a
     span — meant an era that opens with a run of spans swallowed any early
     single-year entry: moving Darth Bane: Dynasty of Evil (980 BBY) into Rise
     of the Empire landed it at index 22, after twenty books dated 44-40 BBY,
     because the first single-year entry in that era is 33 BBY. The suite could
     not see it, since spans are exempt from the ordering invariant. */
  const startOf=v=>{const t=String(v||'');
    if(t==='—')return null;
    const m=t.match(/([\d,\.]+)\s*(BBY|ABY)?\s*[–—-]\s*([\d,\.]+)\s*(BBY|ABY)/i);
    if(m)return parseFloat(m[1].replace(/,/g,''))*(/BBY/i.test(m[2]||m[4])?-1:1);
    return num(t);};
  const spanEnd=v=>{const t=String(v||'');
    const m=t.match(/([\d,\.]+)\s*(BBY|ABY)?\s*[–—]\s*([\d,\.]+)\s*(BBY|ABY)/i);
    if(!m)return null;
    return parseFloat(m[3].replace(/,/g,''))*(/BBY/i.test(m[4])?-1:1);};
  const key=solo(y)!==null?solo(y):spanEnd(y);
  let at=-1;
  if(key!==null){
    for(let i=0;i<slot.r.items.length;i++){
      const xv=startOf(slot.r.items[i].y);
      if(xv===null)continue;
      if(xv>key){at=i;break;}
    }
  }
  if(at<0)slot.r.items.push(rec); else slot.r.items.splice(at,0,rec);
  titles.add(e.cont+'|'+rec.t.toLowerCase());
  added++;
  log.push(`  + [${e.cont[0]}/${e.era}] ${y.padEnd(16)}${rec.t}`);
}

console.log(log.join('\n'));
console.log(`\nadded ${added}; rejected ${rej.length}`);
rej.forEach(r=>console.log('  REJECT '+r));
let tot=0;D.editions.forEach(e=>e.eras.forEach(r=>tot+=r.items.length));
console.log(`catalogue now ${tot} entries`);
if(dry){console.log('\n(dry run — nothing written)');process.exit(0);}
if(added)fs.writeFileSync(DF,head+JSON.stringify(D,null,1)+';\n');
