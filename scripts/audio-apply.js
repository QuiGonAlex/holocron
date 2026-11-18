/* Validate and apply audiobook findings to data.js, keeping the evidence.

   WHY THE EVIDENCE FILE EXISTS. 126 of 506 entries carried audio:"unverified",
   which is an honest flag: it says nobody has checked. The temptation when
   clearing a flag like that is to reason from the shape of the thing — a 1999
   young-reader paperback "probably" had no audiobook — and reasoning is not
   evidence. So no flag moves off "unverified" without a URL that was actually
   fetched, and the URL is kept in data/audio-evidence.json rather than thrown
   away, so a later pass can re-check the claim instead of re-researching it.

   A NEGATIVE CLAIM NEEDS MORE, NOT LESS. "There is no audiobook" cannot be
   proved by a page that fails to mention one; it needs a source that WOULD have
   listed one. So `none` additionally requires a note saying why the absence is
   informative — which catalogue was checked, and what it lists for the
   siblings. Anything that cannot meet that stays unverified, which is the
   correct answer and not a failure.

   The vocabulary, as the app's own legend uses it:
     orig      unabridged audiobook at original release
     elc       re-recorded unabridged for the Essential Legends Collection
     abridged  an abridged reading only
     none      no audiobook edition
     na        not a print work — set by hand, never by this script
     unverified nobody has checked

   Patch shape — an array, or the evidence file itself:
     [ {"id":"the-rising-force","audio":"none","src":"https://…",
        "note":"why the absence is informative"}, … ]

   Usage: node scripts/audio-apply.js <patch.json|dir> [--dry] [--override] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const DF=path.join(root,'data.js'), MARK='window.SWDATA = ';
const EV=path.join(root,'data/audio-evidence.json');
const raw=fs.readFileSync(DF,'utf8');
const head=raw.slice(0,raw.indexOf(MARK)+MARK.length);
const D=(()=>{const w={};new Function('window',raw)(w);return w.SWDATA;})();

const SET=['orig','elc','abridged','none'];
/* "unverified" is accepted as a RECORD but never as a CHANGE. A pass that
   tried and failed knows something worth keeping — which catalogue does not
   cover the line, which page 402s every time — and without somewhere to put it
   the next session pays for that discovery again. So the evidence file holds
   the dead ends too, and the flag stays where it was. */
const KEEP=SET.concat('unverified');
const byId={};D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{byId[i.id]=i;})));

const arg=process.argv[2],dry=process.argv.includes('--dry'),over=process.argv.includes('--override');
const files=fs.statSync(arg).isDirectory()
  ? fs.readdirSync(arg).filter(f=>f.endsWith('.json')).sort().map(f=>path.join(arg,f))
  : [arg];

let evidence=[];
if(fs.existsSync(EV))evidence=JSON.parse(fs.readFileSync(EV,'utf8'));
const evById={};evidence.forEach(e=>{evById[e.id]=e;});

const rej=[],log=[];let changed=0,same=0,blocked=0;
for(const f of files){
  let patch;
  try{patch=JSON.parse(fs.readFileSync(f,'utf8'));}
  catch(e){rej.push(`${path.basename(f)}: unparseable JSON (${e.message})`);continue;}
  if(!Array.isArray(patch)){rej.push(`${path.basename(f)}: expected an array`);continue;}
  for(const p of patch){
    const tag=(p&&p.id)||'(no id)';
    const it=byId[p&&p.id];
    if(!it){rej.push(`${tag}: no catalogue entry with that id`);continue;}
    if(!KEEP.includes(p.audio)){rej.push(`${tag}: audio "${p.audio}" must be one of ${KEEP.join('|')}`);continue;}
    if(p.audio==='unverified'){
      if(!p.note||String(p.note).trim().length<40){
        rej.push(`${tag}: recording a dead end is useful, but only with a note saying what was tried and what blocked it`);continue;}
      if(!p.src||!/^https?:\/\//.test(p.src)){rej.push(`${tag}: give the URL you tried`);continue;}
      /* Going BACK to unverified is a legitimate correction, and the one this
         project is most likely to need: an audit that cannot reproduce the
         evidence behind a flag has not refuted the flag, but it has removed
         its support, and an unsupported flag should not keep passing as an
         established one. It needs --override, like any other change to a flag
         someone else set. */
      if(it.audio!=='unverified'){
        if(!over){rej.push(`${tag}: reverting an established "${it.audio}" to unverified needs --override`);continue;}
        it.audio='unverified';delete it.asrc;changed++;
        log.push(`  ${p.id.padEnd(30)} -> unverified (evidence withdrawn)`);
      }
      evById[p.id]={id:p.id,t:it.t,audio:'unverified',src:p.src,note:String(p.note).trim()};
      blocked++;continue;
    }
    if(!p.src||!/^https?:\/\//.test(p.src)){rej.push(`${tag}: needs a fetched source URL`);continue;}
    /* An absence is only evidence if the source would have shown a presence. */
    if(p.audio==='none'&&(!p.note||String(p.note).trim().length<40)){
      rej.push(`${tag}: "none" is a negative claim — say in a note which catalogue was checked and what it lists for the siblings`);continue;}
    /* TWO INDEPENDENT CATALOGUES, and this rule was bought at full price. Forty
       three titles were flagged `none` on Open Library's per-work editions
       record, which control-tested clean on thirteen works across every era —
       and then turned out to fragment works: Death Troopers' own work record
       returns five print editions and no audio while the Random House Audio CD
       sits under a separate orphan key. A single catalogue can be right about
       every case you test and still be wrong about roughly one in eight.
       A positive needs one source, because a recording that exists is a fact
       you can hold. A negative needs two that do not share a database. */
    if(p.audio==='none'){
      if(!p.alt||!/^https?:\/\//.test(p.alt)){
        rej.push(`${tag}: "none" needs a SECOND, independent catalogue in "alt" — one source can be right about every case you test and still miss one in eight`);continue;}
      const host=u=>{const m=/^https?:\/\/([^\/]+)/.exec(u);return m?m[1].replace(/^www\./,''):'';};
      if(host(p.alt)===host(p.src)){
        rej.push(`${tag}: "alt" is the same site as "src" (${host(p.src)}) — a second page on one database is not a second catalogue`);continue;}
    }
    if(it.audio!=='unverified'&&it.audio!==p.audio&&!over){
      rej.push(`${tag}: already set to "${it.audio}" — pass --override to change a flag someone else established`);continue;}
    if(it.audio===p.audio){same++;}
    else{it.audio=p.audio;changed++;log.push(`  ${p.id.padEnd(30)} -> ${p.audio}`);}
    /* `aeta` — the date this status is known to expire. Alex's point, and a
       real gap: "abridged only" reads as permanent, but three of them have an
       unabridged edition announced for a fixed date, and one `none` does too.
       An expiry date turns a claim that will quietly rot into one the suite can
       nag about. Only released editions count toward the flag itself; the
       announcement lives here. */
    if(p.aeta!==undefined&&p.aeta!==null){
      if(!/^\d{4}-\d{2}-\d{2}$/.test(String(p.aeta))){
        rej.push(`${tag}: aeta "${p.aeta}" must be an ISO date, YYYY-MM-DD`);continue;}
      if(!p.note||!/announc|preorder|pre-order|forthcoming|on-sale|on sale|scheduled|release_date/i.test(p.note)){
        rej.push(`${tag}: an aeta claims a specific edition is coming — the note has to say which one and where that date came from`);continue;}
      it.aeta=String(p.aeta);
    } else if(p.aeta===null) delete it.aeta;

    /* The URL goes on the ENTRY as well as into the evidence file. The evidence
       file is the working record — long notes, what was tried, what blocked it —
       and belongs to whoever maintains the data. `asrc` is the one line of it a
       reader wants: where this claim came from, one click away, in the app. */
    it.asrc=p.src;
    evById[p.id]={id:p.id,t:it.t,audio:p.audio,src:p.src,...(p.alt?{alt:p.alt}:{}),
                  ...(it.aeta?{aeta:it.aeta}:{}),
                  ...(p.note?{note:String(p.note).trim()}:{})};
  }
}

log.forEach(l=>console.log(l));
let un=0,tot=0;D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{tot++;if(i.audio==='unverified')un++;})));
console.log(`\n${changed} changed, ${same} already correct, ${blocked} dead ends recorded, ${rej.length} rejected`);
console.log(`unverified now ${un} of ${tot} (${(un/tot*100).toFixed(1)}%)`);
rej.slice(0,60).forEach(r=>console.log('  REJECT '+r));
if(rej.length>60)console.log(`  … and ${rej.length-60} more`);
if(dry){console.log('\n(dry run — nothing written)');process.exit(0);}
/* Write whenever ANY record was touched, not only when a flag moved. Adding a
   second catalogue to forty-three records changed no flag at all, so an
   earlier version of this line reported "43 already correct" and wrote
   nothing — the strengthened evidence was computed and thrown away. */
if(changed||blocked||same||Object.keys(evById).length!==evidence.length){
  const out=Object.values(evById).sort((a,b)=>a.id.localeCompare(b.id));
  fs.mkdirSync(path.dirname(EV),{recursive:true});
  fs.writeFileSync(EV,JSON.stringify(out,null,1)+'\n');
  fs.writeFileSync(DF,head+JSON.stringify(D,null,1)+';\n');
}
