/* Audit 36: Lucasfilm's ninth era, after Rise of the First Order, with its first announced work. */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..');
const put=(f,MARK,g,fn)=>{const p=path.join(R,f),raw=fs.readFileSync(p,'utf8'),w={};new Function('window',raw)(w);fn(w[g]);
  fs.writeFileSync(p,raw.slice(0,raw.indexOf(MARK)+MARK.length)+JSON.stringify(w[g],null,1)+';\n');};
put('data.js','window.SWDATA = ','SWDATA',D=>{const e=D.editions.find(x=>x.key==='canon').eras;
  if(e.some(r=>r.era==='New Jedi Order'))return;
  e.push({era:'New Jedi Order',range:'35+ ABY',items:[],soon:[{t:'Star Wars: Starfighter',k:'film',y:'c. 40 ABY',due:'2027-05-28',
    n:'Film directed by Shawn Levy, with Ryan Gosling. Lucasfilm sets it about five years after The Rise of Skywalker',
    src:['https://thedirect.com/article/star-wars-starfighter-historic-timeline-placement','https://en.wikipedia.org/wiki/List_of_Star_Wars_books']},
    {t:'Star Wars: Starfighter – Expanded Edition',k:'novel',y:'c. 40 ABY',due:'2027-06-22',
    n:'Novel of the film with added scenes, by Delilah S. Dawson. The year is the film\'s; none is stated for the book',
    src:['https://theholofiles.com/2026/10/09/star-wars-starfighter-nycc-books/','https://vulkk.com/2026/10/10/nycc-2026-all-new-star-wars-books-and-comics-announcements/']}]});});
put('flow.js','window.SWFLOW = ','SWFLOW',F=>{const c=F.canon;if(c.nodes.some(n=>n.id==='newjedi'))return;
  c.nodes.push({id:'newjedi',label:'New Jedi Order',col:8,lane:1,match:{eras:['New Jedi Order']}});c.edges.push({from:'firstorder',to:'newjedi'});});
