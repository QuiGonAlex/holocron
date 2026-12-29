/* Audit 36: audiobook status of the prose and audio versions, from what the agents read. */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),w={};new Function('window',fs.readFileSync(path.join(R,'data.js'),'utf8'))(w);
const by={};w.SWDATA.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{if(i.k==='novel')by[e.key+'|'+i.t]=i.id;})));
const out=[{id:'c-the-last-order',audio:'orig',src:'https://www.audible.com/pd/B0FDXD6FV2',note:'Audit-36: Audible lists it, read by Torian Brackett; released with the novel on 21 October 2025.'}];
JSON.parse(fs.readFileSync(path.join(__dirname,'add-1-audio.json'))).forEach(a=>{const id=by[a.cont+'|'+a.t];if(!id)throw new Error('no entry '+a.t);
  const url=(/https?:\/\/[^\s)]+/.exec(a.audiobook)||[])[0],yes=/^unabridged/.test(a.audiobook)&&url;
  out.push(yes?{id,audio:'orig',src:url,note:'Audit-36: '+a.audiobook.replace(url,'').replace(/[\s,()]+$/,'').trim()+(/record|CD|drama/i.test(a.t)||/record|radio|discogs|read-along/i.test(url)?'; the work is itself a recording.':'.')}
    :{id,audio:'unverified',src:url||a.src,note:'Audit-36, not settled: '+'the pages read for the title and year do not say whether an unabridged audiobook exists ('+(a.audiobook.replace(/https?:\S+/g,'').trim()||'not checked')+').'});});
fs.writeFileSync(path.join(__dirname,'audio-1.json'),JSON.stringify(out,null,1)+'\n');console.log(out.length+' statuses');
