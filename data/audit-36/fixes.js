/* Audit 36, second reading: corrections to the new entries. Findings with their sources are in check/.
   Each line: id prefix -> fields to set; "-lay"/"-of"/"-form" removes one; "a=>b" replaces text inside a field. */
const fs=require('fs'),path=require('path'),p=path.join(__dirname,'../../data.js'),raw=fs.readFileSync(p,'utf8'),M='window.SWDATA = ',w={};
new Function('window',raw)(w);const B={};w.SWDATA.editions.forEach(e=>e.eras.forEach(r=>r.items.forEach(i=>B[i.id]=i)));
const one=q=>{if(B[q])return B[q];const m=Object.keys(B).filter(k=>k.startsWith(q));if(m.length!==1)throw new Error(q+': '+m.length+' matches');return B[m[0]];};
const F={
 'c-solo-comic-adaptation':{n:'Leonard Kirk=>Will Sliney'},
 'family-guy-blue-harvest':{n:'Kirker Butler=>Alec Sulkin'},
 'c-star-wars-rebels-manga-adaptation':{n:'Akira Aoki=>Mitsuru Aoki (misprinted as Akira in the first English volume)'},
 'jedi-academy-at-last-jedi':{n:'by Amy Ignatow=>by Amy Ignatow and Jarrett J. Krosoczka'},
 'a-new-hope-the-special-edition-comic-ada':{n:'Eduardo Barreto, Al Williamson=>Eduardo Barreto, Al Williamson, Carlos Garzon'},
 'star-wars-read-along-book-and-record':{n:'by Jymn Magon=>produced by Jymn Magon'},
 'the-empire-strikes-back-read-along-book':{n:', by Jymn Magon=>'},
 'return-of-the-jedi-read-along-book':{n:'by Jymn Magon=>produced by Jymn Magon'},
 'the-ewok-adventure-read-along':{n:'by Ted Kryczko=>produced by Ted Kryczko'},
 'ewoks-the-battle-for-endor-read-along':{n:'by Ted Kryczko=>produced by Ted Kryczko'},
 'star-wars-manga-black':{n:'Tokyopop (2005)=>Tokyopop (Japan 2005, UK 2006)'},
 'c-path-of-the-jedi-a-star-wars-rebels':{n:', by Dave Filoni=>; sources disagree on the writers'},
 'c-spark-of-rebellion-a':{n:'by Dave Filoni=>by Dave Filoni and the episodes\' other writers'},
 'c-maul-a-star-wars':{n:'by Dave Filoni=>by Dave Filoni and the episodes\' other writers'},
 'shadows-of-the-empire-comic':{'-lay':1,'-of':1,'-form':1,n:'art by Kilian Plunkett=>art by Kilian Plunkett; companion to the novel and game'},
 'c-the-force-awakens-comic':{syn:"Marvel's six-issue version of the film, with angles the camera did not show, some new bits and lightly reworked dialogue."},
 'c-the-rise-of-skywalker-idw':{syn:'Streamlined single-volume comic version of Episode IX, The Rise of Skywalker, that trims most of the comedy.'},
 'c-the-clone-wars-ahsoka-vs-maul-s':{syn:'Screen Comix paperback for young readers retelling episodes 9 and 10 of the final season, as Ahsoka Tano and Bo-Katan Kryze set out to capture Maul.'},
 'c-disney-infinity-3-0-rise':{syn:'A toy-figure play set that condenses the original trilogy into missions around Tatooine, Hoth and Endor.'},
 'tag-bink-ii-the-return':{syn:' help Lando and a Rebel spy try to free=> help Lando try to free'},
 'episode-i-adventures-obi-wan':{syn:'A one-shot that goes back over much of Episode I from Obi-Wan Kenobi's side, as he describes it to Yoda.'},
 'episode-i-anakin-skywalker':{syn:'Just before The Phantom Menace introduces him, young Anakin runs errands through Mos Espa for his mother and for Watto, and crosses paths with his podracing rival Sebulba.'},
 'the-force-unleashed-tatooine':{syn:'to hunt Obi-Wan Kenobi=>to recover the stolen Death Star plans'},
 'dark-empire-ii-audio':{syn:'trims the Duros sequence=>leaves out the Duros sequence'},
 'c-star-wars-die-skywalker':{syn:'of about ten hours=>of more than ten and a half hours'},
 'lil-maul-in-hate':{syn:"Cartoon gag strip: Lil' Maul escapes a home for rowdy boys and goes off in search of a lollipop."},
 'skippy-the-jedi':{syn:"A Force-sensitive astromech on Tatooine learns that Luke's destiny depends on R2-D2 being the droid that gets bought."},
 'luke-skywalker-detective':{syn:'Teenage Luke accepts a speeder race challenge, but when his boastful rival turns up dead on race morning, Luke is accused and turns to Ben Kenobi.'},
 'c-star-wars-visions-1':{syn:'A one-shot prequel to the Visions short The Duel, following the Ronin shortly before it and mixing Star Wars lore with the look and feel of feudal Japan.'},
 'c-forces-of-destiny-the-leia':{syn:'Chapter book based on the Forces of Destiny animated shorts, with three stories about Princess Leia, leader in the Rebellion.'},
 'c-forces-of-destiny-the-rey':{syn:'Chapter book based on the Forces of Destiny animated shorts, the companion to The Leia Chronicles, with three stories about Rey, the scavenger who joins the Resistance.'},
 'c-forces-of-destiny-daring-adventures-volu':{syn:' and introductions by Maz Kanata=>'},
 'c-the-force-awakens-rey-s':{syn:'The Force Awakens as Rey lives it, for young readers, starting from her scavenging on Jakku and adding a prologue of her own.'},
 'revenge-of-the-sith-scholastic':{syn:"Wrede's abridged retelling of Episode III for young readers, covering Anakin's fall to the dark side and leaving out the darkest scenes. Published ahead of the film."},
 'angry-birds-star-wars':{of:['episode-iv-a-new-hope','episode-v-the-empire-strikes-back','episode-vi-return-of-the-jedi']},
};
const N={'c-william-shakespeare-s-the-phantom':'I','c-william-shakespeare-s-the-clone':'II','c-william-shakespeare-s-tragedy':'III','william-shakespeare-s-star-wars':'IV','william-shakespeare-s-the-empire':'V','c-william-shakespeare-s-the-jedi':'VI','c-william-shakespeare-s-the-force':'VII','c-william-shakespeare-s-jedi':'VIII','c-william-shakespeare-s-the-merry':'IX'};
for(const k in N)F[k]={syn:'Episode '+N[k]+' retold as an Elizabethan stage play, mostly in blank verse and Early Modern English'+(/^(IV|VII)$/.test(N[k])?', with a Chorus to narrate what a stage cannot show.':'.')};
let n=0;for(const q in F){const it=one(q),was=JSON.stringify(it);
  for(const k in F[q]){const v=F[q][k];
    if(k[0]==='-')delete it[k.slice(1)];
    else if(typeof v==='string'&&v.includes('=>')){const [a,b]=v.split('=>');if(it[k].includes(b)&&b)continue;if(!it[k].includes(a)){if(!b)continue;throw new Error(q+': no "'+a+'" in '+it[k]);}it[k]=it[k].replace(a,b);}
    else it[k]=v;}
  if(JSON.stringify(it)!==was)n++;}
/* Films a parody or a set of shorts also draws on; ids looked up by title so both editions' rows stay right. */
const add=(id,list)=>{const it=B[id];it.of=[...new Set([...(it.of||[]),...list.map(x=>{if(!B[x])throw new Error('no '+x);return x;})])];};
const ep3=B['robot-chicken-star-wars-episode-iii'].of,I=ep3.find(x=>/phantom|-i-|tpm/.test(x)),II=ep3.find(x=>/clones|aotc/.test(x)),III=ep3.find(x=>/sith|rots/.test(x));
console.log('prequel ids',I,II,III);
add('robot-chicken-star-wars',[I,III]);add('robot-chicken-star-wars-episode-ii',[II,III]);
add('c-star-wars-galaxy-of-adventures',['c-rotj','c-tfa']);B['c-star-wars-galaxy-of-adventures'].y='0 BBY–34 ABY';
fs.writeFileSync(p,raw.slice(0,raw.indexOf(M)+M.length)+JSON.stringify(w.SWDATA,null,1)+';\n');console.log(n+' entries changed');
