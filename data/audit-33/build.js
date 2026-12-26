/* Audit-33: era mappings for the West End and Fantasy Flight shelves.
   Writes findings.json (for source-patch) and unmapped.json (what was left out, and why). */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'../..');
const w={};new Function('window',fs.readFileSync(path.join(root,'sources.js'),'utf8'))(w);
const B=w.SWSOURCES.books.filter(b=>/^(weg|ffg)/.test(b.line)),by={};B.forEach(b=>by[b.t]=b);
const TR='https://www.starwarstimeline.net/EraofRebellion.htm',TN='https://www.starwarstimeline.net/Newrepublic.htm';
const EDGE='https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/';
const FAD='https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/';
const DAWN='https://www.fantasyflightgames.com/en/news/2017/7/11/dawn-of-rebellion/';
const R='Rebellion',N='New Republic',O='The Old Republic',out=[];
const m=(t,eras,conf,basis,src)=>{const b=by[t];if(!b)throw Error('no book '+t);if(b.eras)throw Error('already mapped '+t);
  if(out.some(x=>x.t===t))throw Error('twice '+t);
  out.push({t,set:{eras:[].concat(eras),erasrc:src||b.src},confidence:conf,finding:'Audit-33: '+basis,source:src||b.src});};
// West End: Rebellion
m('The Star Wars Sourcebook',R,'high','covers the ships, droids and gear of the original trilogy; the dated timeline places its in-universe extracts at 0 to about 2 ABY.',TR);
m('Galaxy Guide 1: A New Hope',R,'high','film sourcebook for A New Hope; the timeline places its stories from Yavin to a year after.',TR);
m('Galaxy Guide 2: Yavin and Bespin',R,'high','listed under the Era of Rebellion supplements; the Yavin half is the Rebel-held moon.',TR);
m('Galaxy Guide 3: The Empire Strikes Back',R,'high','film sourcebook; the timeline lists it at 3 ABY.',TR);
m('Galaxy Guide 5: Return of the Jedi',R,'high','film sourcebook for Return of the Jedi (4 ABY in this archive).');
m('Galaxy Guide 6: Tramp Freighters',R,'medium','the timeline places it at circa 0-2 ABY, under a heading marked as not in strict order.',TR);
m('Galaxy Guide 9: Fragments from the Rim',R,'high','its own framing is between Yavin and Endor; the timeline says circa 3 ABY.',TR);
m('Death Star Technical Companion',R,'high','the first Death Star; the timeline lists it with the Era of Rebellion supplements and dates a chapter to 7-12 months after Yavin.',TR);
m('Flashpoint! Brak Sector',R,'high','the timeline lists it at 2 ABY.',TR);
m('The Black Sands of Socorro',R,'high','the timeline lists it at 2 ABY.',TR);
m("Platt's Starport Guide",R,'medium','the timeline places it at circa 0-2 ABY, under a heading marked as not in strict order.',TR);
m('Wretched Hives of Scum & Villainy',R,'medium','the timeline places it at circa 3 ABY.',TR);
m('Shadows of the Empire Sourcebook',R,'high','companion to Shadows of the Empire; the timeline lists it at 3 ABY.',TR);
m('Shadows of the Empire Planets Guide',R,'high','covers the worlds of the Shadows of the Empire story, 3.5 ABY in this archive.');
m('The Truce at Bakura Sourcebook',R,'high','companion to The Truce at Bakura; the timeline dates its material to 4 ABY, inside this archive\'s Rebellion era.',TR);
m('Lords of the Expanse',R,'high','Wookieepedia tags it Rebellion era and says the set takes place in 3 ABY.','https://starwars.fandom.com/wiki/Lords_of_the_Expanse');
m("The Player's Guide to Tapani",R,'medium','companion volume to Lords of the Expanse, which is set in 3 ABY.','https://starwars.fandom.com/wiki/Lords_of_the_Expanse');
m('Imperial Sourcebook',R,'high','listed with the Era of Rebellion supplements; its Chapter 4 extracts are placed around the Battle of Yavin.',TR);
m('The Rebel Alliance Sourcebook',R,'high','listed with the Era of Rebellion supplements.',TR);
m('The Movie Trilogy Sourcebook',R,'high','covers the three original films; its chapters are placed at 3 and 4 ABY. The timeline also lists the book at 9 ABY in its New Republic page, which is its framing, not its subject.',TR);
m('The Star Wars Trilogy Sourcebook, Special Edition',R,'high','covers the three original films in their Special Edition form.');
m("Cracken's Rebel Operatives",R,'medium','profiles of Alliance agents; the timeline places it at circa 0-2 ABY.',TR);
m('Alliance Intelligence Reports',R,'high','its own framing is two years after Yavin.');
m('Rules of Engagement: The Rebel SpecForce Handbook',R,'medium','Rebel special forces handbook; the timeline places its story Whiskers at circa 0-2 ABY.',TR);
m('Graveyard of Alderaan',R,'high','the timeline lists it at 0-6 months after A New Hope.',TR);
m('Tatooine Manhunt',R,'high','the timeline lists it at 2 ABY.',TR);
m('Death in the Undercity',R,'medium','the timeline draws a 2 ABY entry (The History of the Quarren) from it.',TR);
m('Scavenger Hunt',R,'high','Wookieepedia tags it Rebellion era; the hunt runs through Death Star wreckage.','https://starwars.fandom.com/wiki/Scavenger_Hunt');
m('Otherspace',R,'high','Wookieepedia tags it Rebellion era.','https://starwars.fandom.com/wiki/Otherspace_(adventure)');
m('Otherspace II: Invasion',R,'medium','direct sequel to Otherspace, which Wookieepedia tags Rebellion era.','https://starwars.fandom.com/wiki/Otherspace_(adventure)');
m('Classic Adventures: Volume Two',R,'medium','reprints Graveyard of Alderaan (0-6 months after A New Hope); Domain of Evil, its other half, is undated.',TR);
m('Classic Adventures: Volume Three',R,'medium','reprints Tatooine Manhunt (2 ABY) and Death in the Undercity; Riders of the Maelstrom is undated.',TR);
// West End: New Republic
m('Galaxy Guide 8: Scouts',N,'high','set in the New Republic era; the timeline lists it at 8 ABY.',TN);
m('Galaxy Guide 11: Criminal Organizations',N,'high','sold under the New Republic banner and set about six years after Return of the Jedi.');
m('Planets of the Galaxy, Volume Two',N,'high','set two years after Endor, so about 6 ABY.');
m('Heir to the Empire Sourcebook',N,'high','companion to Heir to the Empire, 9 ABY in this archive.');
m('Dark Force Rising Sourcebook',N,'high','companion to Dark Force Rising, 9 ABY in this archive.');
m('The Last Command Sourcebook',N,'high','companion to The Last Command, 9 ABY in this archive.');
m('The Thrawn Trilogy Sourcebook',N,'high','covers the three Thrawn novels, 9 ABY in this archive.');
m('Dark Empire Sourcebook',N,'high','companion to Dark Empire; the timeline lists it at 10 ABY.',TN);
m('The Jedi Academy Sourcebook',N,'high','companion to the Jedi Academy trilogy; the timeline lists it at 11 ABY.',TN);
m("Cracken's Threat Dossier",N,'high','the timeline places its chapters at 8, 16 and 18 ABY.',TN);
m('Wanted by Cracken',N,'high','criminals wanted by the New Republic; the timeline lists it at 7 ABY.',TN);
for(const t of ['The DarkStryder Campaign','The Kathol Outback','The Kathol Rift','Endgame'])m(t,N,'high','DarkStryder campaign; the timeline lists all four parts at 8 ABY.',TN);
m('The Politics of Contraband',N,'high','youtini places it in the New Republic era, 5-9 ABY.','https://youtini.com/book/the-politics-of-contraband');
m('Twin Stars of Kira',N,'medium','its own description sets it after the Empire has fallen; no year is given.');
m('Classic Adventures',N,'medium','reprints The Politics of Contraband (5-9 ABY); The Abduction of Crying Dawn Singer, its other half, is undated.','https://youtini.com/book/the-politics-of-contraband');
m('Tales of the Jedi Companion',O,'high','covers the first three Tales of the Jedi arcs, which this archive files under The Old Republic.');
// Fantasy Flight
const AoR='Age of Rebellion',F='Fall of the Jedi';
m('Dawn of Rebellion',AoR,'high','the publisher says it focuses mainly on the years before Yavin and draws on Rebels and Rogue One, both filed here under Age of Rebellion.',DAWN);
m('Rise of the Separatists',F,'high','era sourcebook for the opening of the Clone Wars.');
m('Collapse of the Republic',F,'high','era sourcebook for the end of the Clone Wars, through Order 66.');
const neutral=new Set(['Allies and Adversaries','Gadgets and Gear','Starships and Speeders']);
const edgeLeg='the publisher sets Edge of the Empire just after the first Death Star is destroyed, and the dated timeline lists the line at 0-4 ABY.';
B.filter(b=>b.line==='ffg'&&!neutral.has(b.t)&&!out.some(x=>x.t===b.t)).forEach(b=>{
  if(b.cont==='legends')m(b.t,R,'high','Edge of the Empire line: '+edgeLeg,EDGE);
  else m(b.t,AoR,'medium','published for one of the three core lines, which the publisher says share one time period, just after the first Death Star is destroyed. This is the line\'s setting, not a date for the book itself.',FAD);});
// everything else: say why
const why={'Galaxy Guide 4: Alien Races':'species catalogue; the timeline\'s circa 0-2 ABY is its in-universe framing',
'Galaxy Guide 12: Aliens - Enemies and Allies':'species catalogue; the timeline\'s circa 0-2 ABY is its in-universe framing',
"Galladinium's Fantastic Technology":'equipment catalogue; the timeline\'s circa 0-2 ABY is its in-universe framing',
'Heroes & Rogues':'character templates; the timeline\'s circa 0-2 and 4 ABY are its in-universe framing',
'Han Solo and the Corporate Sector Sourcebook':'evidence points two ways: drawn from novels this archive dates 2 BBY, but the timeline lists the book at 10 ABY',
'The Star Wars Planets Collection':'reprints Volumes One, Two and Three; only Volume Two is dated',
'Planets of the Galaxy, Volume Three':'described as during the Civil War, which spans two archive eras',
'Tapani Sector Instant Adventures':'shares a setting with Lords of the Expanse (3 ABY) but no source dates the scenarios'};
const un=B.filter(b=>!out.some(x=>x.t===b.t)).map(b=>({t:b.t,line:b.line,why:why[b.t]||(neutral.has(b.t)?'compendium across all three lines, not tied to a period':b.line==='weg-core'?'rules, not a period':'no fetched source dates it')}));
fs.writeFileSync(path.join(__dirname,'findings.json'),JSON.stringify(out,null,1)+'\n');
fs.writeFileSync(path.join(__dirname,'unmapped.json'),JSON.stringify(un,null,1)+'\n');
const c={};out.forEach(x=>{const k=by[x.t].cont+' '+x.set.eras;c[k]=(c[k]||0)+1});
console.log(out.length,'mapped',un.length,'left out of',B.length,c,'medium',out.filter(x=>x.confidence==='medium').length);
un.forEach(u=>console.log(' -',u.t,'|',u.why));
