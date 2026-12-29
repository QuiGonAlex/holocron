/* Audit 36: give existing entries their layer, and link the novelizations that
   stay in the main list to the film or game they retell. Run once; a second run
   changes nothing.   node data/audit-36/layers.js */
const fs=require('fs'),path=require('path'),F=path.join(__dirname,'../../data.js'),MARK='window.SWDATA = ';
const raw=fs.readFileSync(F,'utf8'),w={};new Function('window',raw)(w);const D=w.SWDATA;
const N='Novelization';
const SET={
  'infinities':{lay:'other',form:'What-if'},
  'c-visions':{lay:'other',form:'Anthology'},
  'radio-dramas':{lay:'retelling',of:['episode-iv-a-new-hope','episode-v-the-empire-strikes-back','episode-vi-return-of-the-jedi'],form:'Radio drama'},
  'tpm-novelization':{of:['episode-i-the-phantom-menace'],form:N},
  'aotc-novelization':{of:['episode-ii-attack-of-the-clones'],form:N},
  'rots-novelization':{of:['episode-iii-revenge-of-the-sith'],form:N},
  'anh-novelization':{of:['episode-iv-a-new-hope'],form:N},
  'esb-novelization':{of:['episode-v-the-empire-strikes-back'],form:N},
  'rotj-novelization':{of:['episode-vi-return-of-the-jedi'],form:N},
  'the-clone-wars-novelization':{of:['c-clone-wars-film'],form:N},
  'the-force-unleashed-novel':{of:['the-force-unleashed-game'],form:N},
  'the-force-unleashed-ii-novel':{of:['the-force-unleashed-ii-game'],form:N},
  'c-solo-novelization':{of:['c-solo'],form:N},'c-r1-novelization':{of:['c-rogue-one'],form:N},
  'c-tfa-novelization':{of:['c-tfa'],form:N},'c-tlj-novelization':{of:['c-tlj'],form:N},'c-tros-novelization':{of:['c-tros'],form:N}};
let n=0;D.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{if(SET[i.id]){n++;Object.assign(i,SET[i.id]);}})));
if(n!==Object.keys(SET).length)throw new Error('an id is missing: '+n);
fs.writeFileSync(F,raw.slice(0,raw.indexOf(MARK)+MARK.length)+JSON.stringify(D,null,1)+';\n');
console.log(n+' entries linked');
