/* Audit-34: take catalogue housekeeping out of the notes readers see.
   Reads the flags (notes-flags.json), applies the reviewer's overrides, and
   writes notes-findings.json for source-patch. The full originals stay in git
   and in data/source-verify.log. */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'../..');
const w={};new Function('window',fs.readFileSync(path.join(root,'sources.js'),'utf8'))(w);
const by={};w.SWSOURCES.books.forEach(b=>by[b.t]=b);
const flags=JSON.parse(fs.readFileSync(path.join(__dirname,'notes-flags.json'),'utf8'));
/* sentence prefix -> what to say instead ('' drops it, null leaves it alone) */
const O=[
['Dating is unsettled: the published product list','The year is unsettled: product lists give 1997, AbeBooks sellers 1999 and Open Library 2001. 1997 is used here.'],
['Year settled at 1989','First printing October 1989, softcover November 1991, second edition June 1994; one Wikipedia list says 1988.'],
['Publication data (West End Games, 1989)','The 1989 date rests on Wikipedia\'s product list alone.'],
['It does corroborate the plot','The Riders hijacked the Kuari Princess, disabled its navigation and set it to collide with Oasis, base of rival pirate Rodin Higron.'],
['Title, publisher and 1990 date',''],
['Year confirmed from Wikipedia\'s West End product list; youtini gives June 1991','By Jim Bambra; youtini dates it June 1991.'],
['Year confirmed from Wikipedia\'s West End product list; youtini gives January 1992','By Nigel D. Findley; youtini dates it January 1992.'],
['Title attested both ways','Wikipedia and retail listings (product 40053) use the full title; Wookieepedia files it as The Abduction.'],
['Year from Wikipedia\'s West End product list; the reprint','Youtini dates it September 1992. Reprinted in Classic Adventures.'],
['Year conflict: Wikipedia\'s article says 1997','Wikipedia\'s article says 1997 and its product list 1996; 1997 is used here.'],
['1995 used here as','1995 is used here.'],
['Included here because it is a published product',''],
['The year is appended to the title here','The cover title is simply Starships of the Galaxy; the year is added here to tell the two books apart.'],
['Wookieepedia was unreachable to cross-check','The exact day rests on one source.'],
['Released December 2016: FFG','Released December 2016; Wookieepedia, Wikipedia and Jedi-Bibliothek all give the 8th.'],
['Force and Destiny Consular sourcebook, confirmed',''],
['Date conflict unresolved: the FFG','The publisher\'s page shows 6 November 2019 (the announcement); Wikipedia gives 28 February 2020, used here. ISBN 9781633443679.'],
['The gazetteer cites it as',''],
['The one-word title difference',''],
['The US replica-journal edition','A US replica-journal edition came from Studio Fun International in December 2015; its credit to Jason Fry is unconfirmed.'],
['The wiki describes coverage','Covers all seven films then released, including The Force Awakens.'],
['The publisher calls it an in-world',null],
['Title collision: the archive already holds a row called simply Scum','Not the Saga Edition roleplaying book Scum and Villainy.'],
['Title collision: the archive\'s existing Secrets','Not Jude Watson\'s 2005 Legends novel Secrets of the Jedi.'],
['Title collision: the archive\'s existing Star Wars: TIE','Not the 1994 LucasArts game Star Wars: TIE Fighter.'],
['Continuity assigned by publication date','Filed as canon by its publication date.'],
['Disambiguated on apply','West End Games also published a d6 adventure book under this title, in 1997.'],
['Second iteration of the 1998','Second iteration of the 1998 Star Wars Encyclopedia, not a reprint: a boxed set of three volumes (A-G, H-O, P-Z) adding a decade of new material. By Stephen J. Sansweet and Pablo Hidalgo with Bob Vitas, Daniel Wallace and others. Published December 2008; sources disagree on extent (1,224 vs 1,408 pages).'],
['Catalogued here is','The '],['The count of eight planets',null]];
const TYPE=/(?:, not a place book|rather than a place book)\.$|^Compendium, not a place book/;
/* leftovers the flags did not cover, on every note */
const T=[
['; this record is the first edition.','; this is the first edition.'],
['Adventure book of five bounty-hunting adventures, not a place book. Title collision: Fantasy Flight published an unrelated','Five bounty-hunting adventures, 95 pages, ISBN 0874312965, product code 40151. Fantasy Flight published an unrelated'],
[' (product code SWE16, 96 pages, ISBN 9781633443112), not 2015; this record is the 1997 d6 book, ISBN 0874312965, 95 pages, product code 40151, cover line Adventures for Bounty Hunters. Neither book holds the bare title: on Wookieepedia No Disintegrations is a disambiguation page.','.'],
[' Title collision: on Wookieepedia the bare title Operation: Elrood serves an in-universe Imperial military action, with only a hatnote pointing to the roleplaying book.',' The title is also the name of an in-universe Imperial military action.'],
['Title collision: the bare title also names an in-universe document','The title is also that of an in-universe document'],
['Retailers catalogue it as DarkStryder Endgame; the bare title Endgame collides with unrelated works, so this record is specifically the West End Games supplement.','Retailers list it as DarkStryder Endgame.'],
['Title collision: the bare title serves the in-universe realm on both wikis. Wookieepedia files the book as Otherspace (adventure); 1989, by Bill Slavicsek.','1989, by Bill Slavicsek. Named for the in-universe realm.'],
['Title collision: the Graveyard of Alderaan is also the in-universe name for the shattered system, but both wikis serve the book at the bare title.','The Graveyard of Alderaan is also the in-universe name for the shattered system.'],
['Title collision: the bare title serves the astronomical phenomenon on both wikis, and Wookieepedia files the book as Supernova (sourcebook). 1993;','1993;'],
['Title collision: on Wookieepedia the bare title serves the in-universe binary system and the book sits at Twin Stars of Kira (sourcebook). 96 pages, 1993.','96 pages, 1993. Named for the in-universe binary system.'],
["Title collision: Wookieepedia's bare 'Stay on Target' is an in-universe Rebel propaganda poster. Catalogued here is the FFG sourcebook, SKU SWA25,","'Stay on Target' is also an in-universe Rebel propaganda poster. SKU SWA25,"],['It is a real 64-page book (','A 64-page book ('],
['Star Wars Gamemaster Handbook is for Second Edition, by','For the second edition; by'],
["matching the cover; Some ISBN listings spell out 'and' in the title.","matching the cover; some ISBN listings spell out 'and'."],
[' on both wikis, which is what the plain article serves; this record is the 80-page 1991 West End Games supplement.','; this is the 80-page 1991 West End Games supplement.'],
[' on both wikis; this record is the West End Games book.','; this is the West End Games book.'],
['development project. The 32-page','development project. This is the 32-page'],
['Title collision, the known one: Starfall is also a canon corvette, and both Wookieepedia and its Archivum mirror serve the ship for the bare title. The 40-page','Starfall is also a canon corvette. This is the 40-page'],
[' Either way the year is 2013 and the record is Legends.',''],
["Title collision: the bare title is a Wookieepedia disambiguation page pointing at the Legends short story 'No Disintegrations, Please'; this record is the FFG sourcebook. ",''],
[' in 1997. Neither holds the bare title.',' in 1997.'],
[" Correction: the bare title Rey's Survival Guide is the wiki's in-universe article about the notebook Rey compiled on Jakku, not the real-world book - a title collision, not a short-title filing.",''],
[' (a separate article)',''],['Distinct from the 2016 Updated and Expanded listed above:','Distinct from the 2016 Updated and Expanded:'],
['Year conflict: the Wookieepedia mirror gives 1995','The year is unsettled: the Wookieepedia mirror gives 1995']];
const tidy=n=>{T.forEach(([a,b])=>{n=n.replace(a,()=>b);});return n.replace(/\s{2,}/g,' ').trim();};
const out=[],miss=[];const g={};flags.forEach(f=>(g[f.t]=g[f.t]||[]).push(f));
for(const t of Object.keys(g)){let n=by[t].note;const was=n;
  for(const f of g[t]){
    const o=O.find(([p])=>f.sentence.startsWith(p));let r;
    if(o&&o[0]==='Catalogued here is')r=f.fact_to_keep;
    else if(o)r=o[1];
    else if(TYPE.test(f.sentence))r='';               /* the scope line above already says what kind of book it is */
    else r=f.kind==='process'?'':f.fact_to_keep;
    if(r===null)continue;
    if(!n.includes(f.sentence)){miss.push(t+': '+f.sentence.slice(0,50));continue;}
    n=n.replace(f.sentence,()=>r);}
  n=tidy(n);
  if(n!==was)out.push({t,set:{note:n},finding:'Audit-34: housekeeping about the catalogue removed from a note readers see; facts and uncertainties kept.',source:by[t].src});}
w.SWSOURCES.books.filter(b=>b.note&&!g[b.t]&&tidy(b.note)!==b.note).forEach(b=>out.push({t:b.t,set:{note:tidy(b.note)},finding:'Audit-34: housekeeping about the catalogue removed from a note readers see.',source:b.src}));
fs.writeFileSync(path.join(__dirname,'notes-findings.json'),JSON.stringify(out,null,1)+'\n');
console.log(out.length,'notes; missing',miss);
if(process.argv[2])out.forEach(x=>console.log('# '+x.t+'\n  '+x.set.note));
