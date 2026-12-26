/* Audit-34: bring forthcoming.json up to date from releases.json (one-off). */
const fs=require('fs'),path=require('path'),F=path.join(__dirname,'../forthcoming.json'),J=JSON.parse(fs.readFileSync(F,'utf8'));
const R=require('./releases.json'),src=t=>R.staged.concat(R.new).find(x=>x.t===t).sources;
const up=(t,set,note)=>{const r=J.find(x=>x.t===t);if(!r)throw Error(t);Object.assign(r,set);r.note+=' AUDIT-34 (2026-12-26): '+note;r.srcs=[...new Set(r.srcs.concat(src(t)))];};
up('Twin Crossroads',{},'Date unchanged (youtini, vulkk).');
up('Star Wars: Smugglers & Scoundrels',{published:'2026-11-17',author:'Cavan Scott',status:'PUBLISHED 2026-11-17 (Papercutz, youtini; reviewed as available 4 Dec); in-universe year NOT established'},
 'Full title Smugglers and Scoundrels Vol. 1: Race for Jabba\'s Bounty, art by Christian Colbert. The 15 September date came from a June solicitation. The only year found is a fan timeline blog\'s provisional 9 BBY (flashback) and 1 BBY (present), which it calls its own dating. If 1 BBY holds, this archive files it under Age of Rebellion (5 BBY-4 ABY), not youtini\'s Reign of the Empire.');
up('Star Wars: Galactic Racer',{},'Still no year, only ranges: 5-10 ABY (chronologeek, no source cited) and 5-34 ABY (Screen Rant).');
up('Ahsoka: Escape From Thrawn',{author:'Rodney Barnes'},'Date unchanged. Five-issue miniseries, art by Andrea Di Vito, set during Ahsoka season 1 as Ezra escapes the Chimaera. No year stated.');
up('Princess of the Rebellion',{},'Date unchanged. Young adult, set between A New Hope and The Empire Strikes Back (Geek Twins). No year stated.');
up('From the Ashes',{author:'Fran Wilde',status:'forthcoming; release date CONFLICTS (8 Jun 2027 sweetyhigh / 10 Aug 2027 earlier sweep / February 2028 vulkk, 22 Dec 2026)'},'Reign of the Empire series, Random House Worlds. No publisher page confirms any of the three dates.');
const add=(t,o)=>{if(J.some(x=>x.t===t))throw Error('dup '+t);J.push({t,...o,cont:'canon',srcs:o.srcs});};
add('Ahsoka (Season 2)',{due:'2027-01-20',status:'forthcoming',k:'tv',note:'Audit-34. Season 1 is catalogued as "Ahsoka"; on release, extend that entry instead of adding a second row. No year stated.',srcs:src('Ahsoka (Season 2)')});
add('Star Wars: Starfighter',{due:'2027-05-28',status:'forthcoming',k:'film',note:'Audit-34. Film directed by Shawn Levy. Wikipedia\'s book list gives c. 40 ABY, after this archive\'s last canon era (Rise of the First Order, 28-35 ABY), so it needs a new era: a decision for Alex.',srcs:src('Star Wars: Starfighter')});
add('Starfighter (novelization)',{author:'Delilah S. Dawson',due:'2027-06-22',status:'forthcoming',k:'novel',note:'Audit-34. Same era question as the film.',srcs:src('Starfighter (expanded novelization)')});
add("Tales from the Outer Rim: The Legend of Beggar's Canyon",{author:'Greg Pak',due:'2027-03-09',status:'forthcoming',k:'comic',note:'Audit-34. Graphic novel, seen only on youtini\'s schedule; publisher and canon status unconfirmed.',srcs:src("Tales from the Outer Rim: The Legend of Beggar's Canyon")});
fs.writeFileSync(F,JSON.stringify(J,null,1)+'\n');console.log(J.length);
