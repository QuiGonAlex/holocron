/* Validate and apply edits to the curated reading paths.

   WHY THIS EXISTS. Every other data file in this archive has an applier that
   refuses bad input — coordinates, prose, entries, synopses, sourcebooks,
   aliases, audio flags, hyperlanes, quiz banks. paths.js had none, and it is
   the file the project calls its heart: 20 journeys, 195 stops, and a line of
   editorial prose on every one of them making factual claims about a work.
   Audit-24 put all 195 to adversarial review and found 17 defects in prose
   nothing had ever gated. This is that gate.

   A path's "why" is EDITORIAL. It is allowed opinion, voice and framing; what
   it is not allowed is a false fact. So this script does not judge tone — it
   demands that whoever changes a line says why, and cites where they checked.

   Patch shape:
     [ { "path": "<path id>",
         "newBlurb": "<string>",                    // optional
         "stops": [ {"id":"<entry id>","newWhy":"<string>"} ],   // optional
         "finding": "<why this changed, >20 chars>",
         "source": "<url actually fetched>" } ]

   Refuses:
     - a path id that does not exist
     - a stop id that is not on that path
     - a blurb or why that is empty, absurdly short, or carries markdown/a URL
     - text identical to what is already there
     - any change with no finding, or no fetched source URL

   Usage: node scripts/path-apply.js <patch.json> [--dry] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const PF=path.join(root,'paths.js'), MARK='window.SWPATHS =';
const raw=fs.readFileSync(PF,'utf8');
const head=raw.slice(0,raw.indexOf(MARK)+MARK.length);
const P=(()=>{const w={};new Function('window',raw)(w);return w.SWPATHS;})();

const byId={};Object.keys(P).forEach(ed=>P[ed].forEach(p=>{byId[p.id]=p;}));

const arg=process.argv[2],dry=process.argv.includes('--dry');
if(!arg){console.error('usage: path-apply.js <patch.json> [--dry]');process.exit(2);}
const IN=JSON.parse(fs.readFileSync(arg,'utf8'));
if(!Array.isArray(IN)){console.error('expected an array');process.exit(2);}

const bad=t=>/[*_`#\[\]]|https?:\/\//.test(String(t));
let blurbs=0,whys=0;const rej=[],log=[];

for(const r of IN){
  const tag=(r&&r.path)||'(no path)';
  const p=byId[r&&r.path];
  if(!p){rej.push(tag+': no path with that id');continue;}
  if(!r.finding||String(r.finding).trim().length<20){rej.push(tag+': changes a curated path but gives no usable finding');continue;}
  if(!/^https?:\/\//.test(String(r.source||''))){rej.push(tag+': changes a curated path but names no fetched source URL');continue;}

  if(r.newBlurb!=null){
    const b=String(r.newBlurb).trim();
    if(b.length<40){rej.push(tag+': newBlurb is too short to be a blurb');continue;}
    if(bad(b)){rej.push(tag+': newBlurb carries markdown or a URL');continue;}
    if(b===p.blurb){rej.push(tag+': newBlurb is identical to the current blurb');continue;}
    p.blurb=b;blurbs++;log.push(tag+'  BLURB\n    '+String(r.finding).trim()+'\n    '+r.source);
  }
  for(const s of (r.stops||[])){
    const st=p.stops.find(x=>x.id===s.id);
    if(!st){rej.push(tag+'/'+s.id+': that stop is not on this path');continue;}
    const y=String(s.newWhy||'').trim();
    if(y.length<20){rej.push(tag+'/'+s.id+': newWhy is too short');continue;}
    if(bad(y)){rej.push(tag+'/'+s.id+': newWhy carries markdown or a URL');continue;}
    if(y===st.why){rej.push(tag+'/'+s.id+': newWhy is identical to the current why');continue;}
    st.why=y;whys++;log.push(tag+'/'+s.id+'\n    '+String(r.finding).trim()+'\n    '+r.source);
  }
}

console.log(log.join('\n'));
console.log('\nblurbs rewritten '+blurbs+', stop notes rewritten '+whys+'; rejected '+rej.length);
rej.slice(0,40).forEach(r=>console.log('  REJECT '+r));
if(rej.length>40)console.log('  … and '+(rej.length-40)+' more');
if(dry){console.log('\n(dry run — nothing written)');process.exit(0);}
if(blurbs||whys){
  fs.writeFileSync(PF,head+' '+JSON.stringify(P,null,1)+';\n');
  fs.appendFileSync(path.join(root,'data/path-verify.log'),log.join('\n')+'\n');
}
