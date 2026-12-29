/* Audit 37: worlds one edition held alone, now used by a story in the other. Notes say which facts belong where. */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),PF=path.join(R,'planets.js'),M='window.SWPLACES = ',w={};
new Function('window',fs.readFileSync(PF,'utf8'))(w);const G=w.SWPLACES,H=require(path.join(R,'scripts/planets-header.js'));
const F={
 socorro:"In canon, Lando Calrissian's homeworld: an Outer Rim world in the Gold system near asteroid belts rich in doonium ore, and a shadowport on Maz Kanata's smuggling map. In Legends, Cade Skywalker's crew does business here in Legacy.",
 aargonar:"In canon, a Separatist-aligned world known only from Mina Bonteri's account of her husband's death there. In Legends, Anakin Skywalker is stranded here behind enemy lines in the Republic comics.",
 christophsis:null,kadavo:null,kiros:null,
 kwenn:"Mid Rim world in the Kastolar sector. In Legends, Kwenn Space Station sat here on the Ootmian Pabol at the Coreward edge of Hutt Space, the last major resupply depot for ships bound for the Outer Rim. In canon, the Jedi Council visits in The Living Force.",
 maridun:"In canon, a grassland world sheltering Lurmen refugees, where Anakin, Ahsoka, Aayla Secura and Captain Rex crash-landed and General Lok Durd tested his defoliator. In Legends, a jungle world where the Amani attack an Imperial company in Empire: To the Last Man.",
};
/* Lehon and Rakata Prime were two records of one world */
const li=G.places.findIndex(x=>x.id==='lehon');if(li>=0){G.places.splice(li,1);const rp=G.places.find(x=>x.id==='rakata-prime');
  rp.note='Hidden Unknown Regions homeworld of the ancient Rakata, also called Lehon; site of the Temple of the Ancients and the Star Forge.';
  if(JSON.stringify(G.lanes).includes('"lehon"')||JSON.stringify(G.zones||[]).includes('"lehon"'))throw new Error('lehon is still used');}
let n=0;for(const id in F){const p=G.places.find(x=>x.id===id);if(!p)throw new Error(id);if(p.cont!=='both'){p.cont='both';n++;}if(F[id])p.note=F[id];}
fs.writeFileSync(PF,H+M+JSON.stringify(G,null,1)+';\n');console.log(n+' worlds now show in both editions');
