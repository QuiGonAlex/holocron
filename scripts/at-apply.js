/* Place stories on the map: fill `at` on gazetteer places from sourced findings.

   Findings: files holding arrays of {id, worlds:[{n, detail, src}]}, where `id`
   is a catalogue entry and `n` the world a page puts it on.
   Hand decisions sit beside them in names.json: {"<name as found>": "<place id>"},
   or null for a name that is not a world the gazetteer can hold, or
   {"<entry id>|<name>": null} to drop one finding.

   Refuses, and lists for a decision by hand:
     - an entry id the catalogue lacks, or a finding with no source URL
     - a world the gazetteer does not hold (with the index's square, if it has one)
     - a story whose edition the place does not show in: a Legends-only world
       with a canon story needs its record checked, not a silent change

   Usage: node scripts/at-apply.js <dir> [--dry] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const PF=path.join(root,'planets.js'),MARK='window.SWPLACES = ',HEADER=require('./planets-header.js');
const load=(f,k)=>{const w={};new Function('window',fs.readFileSync(path.join(root,f),'utf8'))(w);return w[k];};
const G=load('planets.js','SWPLACES'),D=load('data.js','SWDATA'),ent={};
D.editions.forEach(e=>{let o=0;e.eras.forEach(r=>r.items.forEach(i=>{ent[i.id]={ed:e.key,o:o++,lay:i.lay};}));});
const dir=process.argv[2],dry=process.argv.includes('--dry');
if(!dir){console.error('usage: at-apply.js <dir> [--dry]');process.exit(2);}
const nf=path.join(dir,'names.json'),NAMES=fs.existsSync(nf)?JSON.parse(fs.readFileSync(nf,'utf8')):{};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const byN={},byId={};G.places.forEach(p=>{byId[p.id]=p;(byN[norm(p.n)]=byN[norm(p.n)]||[]).push(p);if(p.map)(byN[norm(p.map)]=byN[norm(p.map)]||[]).push(p);});
const atlas={};(G.atlas||[]).forEach(a=>{atlas[norm(a.n)]=a;});
const files=fs.readdirSync(dir).filter(f=>/^worlds-.*\.json$/.test(f)).sort();
let n=0,same=0;const rej=[],unknown={},side={};
files.forEach(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')).forEach(r=>{
  const e=ent[r.id];if(!e){rej.push(f+': no entry '+r.id);return;}
  (r.worlds||[]).forEach(w=>{
    const k=r.id+'|'+w.n;
    if(NAMES[k]===null||(NAMES[k]===undefined&&NAMES[w.n]===null))return;
    if(!/^https?:\/\//.test(w.src||'')){rej.push(k+': no source URL');return;}
    const to=NAMES[k]||NAMES[w.n];
    const c=to?[byId[to]].filter(Boolean):(byN[norm(w.n)]||[]);
    if(to&&!c.length){rej.push(k+': names.json points at no place "'+to+'"');return;}
    if(!c.length){(unknown[w.n]=unknown[w.n]||[]).push(r.id);return;}
    const p=c.find(x=>x.cont===e.ed||x.cont==='both');
    if(!p){(side[c[0].n+' ('+c[0].cont+')']=side[c[0].n+' ('+c[0].cont+')']||[]).push(r.id);return;}
    p.at=p.at||[];if(p.at.includes(r.id)){same++;return;}
    p.at.push(r.id);n++;});}));
G.places.forEach(p=>{if(p.at)p.at.sort((a,b)=>(ent[a].ed===ent[b].ed?ent[a].o-ent[b].o:ent[a].ed<ent[b].ed?1:-1));});
console.log(n+' placed, '+same+' already there, '+rej.length+' rejected');rej.forEach(x=>console.log('  REJECT '+x));
const list=(t,o)=>{const ks=Object.keys(o).sort((a,b)=>o[b].length-o[a].length||a.localeCompare(b));if(!ks.length)return;console.log(t+': '+ks.length);
  ks.forEach(k=>{const a=atlas[norm(k)];console.log('  '+k+(a?' [index: '+a.g+' '+a.r+(a.sec?', '+a.sec:'')+']':'')+' <- '+o[k].join(', '));});};
list('worlds the gazetteer lacks',unknown);list('worlds shown only in the other edition',side);
if(!dry&&n)fs.writeFileSync(PF,HEADER+MARK+JSON.stringify(G,null,1)+';\n');
