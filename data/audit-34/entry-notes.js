/* Audit-34: nine entry notes told the reader how a row was split. One-off. */
const fs=require('fs'),path=require('path'),F=path.join(__dirname,'../../data.js'),M='window.SWDATA = ';
const raw=fs.readFileSync(F,'utf8'),w={};new Function('window',raw)(w);
const N={
'star-wars-x-wing':'Game (1993). The span is the base game; its two expansions, Imperial Pursuit and B-Wing, run 0.5–2 ABY',
'star-wars-battlefront':'Game (2004). The span comes from its campaign headings, which begin at the Battle of Naboo; no timeline is stated',
'battlefront-legends':'Game (2005). The span comes from its dated campaign headings, 22–19 BBY and 18 BBY–3 ABY; no timeline is stated',
'xwing-tie-fighter-games':'Game (1994)','star-wars-x-wing-alliance':'Game (1999)','rogue-squadron-games':'Game (2001)',
'rogue-squadron-iii-rebel-strike':'Game (2003). The span comes from the events its two campaigns depict, Yavin through Endor; no timeline is stated',
'star-wars-rogue-squadron':'Game (1998). The last mission is the Battle of Calamari from the Dark Empire era, six years after Endor, which is why the span runs to 10 ABY',
'c-star-wars-comic':'Marvel #1-6, Jason Aaron and John Cassaday — the first arc of the 2015 run'};
let n=0;w.SWDATA.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>{if(N[i.id]&&i.n!==N[i.id]){i.n=N[i.id];n++;}})));
fs.writeFileSync(F,raw.slice(0,raw.indexOf(M)+M.length)+JSON.stringify(w.SWDATA,null,1)+';\n');console.log(n);
