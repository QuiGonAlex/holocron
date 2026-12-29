/* Audit 36, second reading: audiobook statuses that a page settled. "none" only where two sites agree. */
const fs=require('fs'),path=require('path'),all=[1,2,3].flatMap(k=>JSON.parse(fs.readFileSync(path.join(__dirname,'check/audio-'+k+'.json'))));
const LATE=/^c-(forces-of-destiny-(daring|the-)|before-the-awakening)/; /* first recorded in 2025, years after the book */
const ALT={'c-the-mandalorian-junior-novelization':'https://www.penguinrandomhouse.com/books/728107/star-wars-the-mandalorian-junior-novel-by-joe-schreiber',
 'c-william-shakespeare-s-the-phantom-of-men':'https://www.audible.com/series/William-Shakespeares-Star-Wars-Audiobooks/B00IYUI51E',
 'c-william-shakespeare-s-the-merry-rise-of-':'https://www.change.org/p/complete-the-william-shakespeare-s-star-wars-audiobook-series'};
const out=[];all.forEach(x=>{
  if(x.status==='orig')out.push({id:x.id,audio:LATE.test(x.id)?'elc':'orig',src:x.url,note:'Audit-36, second reading: '+x.evidence+(x.narrator?' Read by '+x.narrator+'.':'')+(LATE.test(x.id)?' Listening Library, 2025: recorded years after the book.':'')});
  else if(x.status==='none'&&ALT[x.id])out.push({id:x.id,audio:'none',src:x.url,alt:ALT[x.id],note:'Audit-36, second reading: '+x.evidence});});
fs.writeFileSync(path.join(__dirname,'audio-2.json'),JSON.stringify(out,null,1)+'\n');console.log(out.length);
