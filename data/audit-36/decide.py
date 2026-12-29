"""Audit 36: hand decisions on the researched versions, added to decisions.json.
   python3 data/audit-36/decide.py   (from the repo root; safe to repeat)"""
import json,re
R='data/audit-36/research/'
L=lambda n:json.load(open(R+n+'.json'))
p='data/audit-36/decisions.json';d=json.load(open(p))
def s(key,**k):d.setdefault(key,{}).update({a:b for a,b in k.items() if b is not None or a=='volumes'})
DL='Disney–Lucasfilm Press';WIKI='https://en.wikipedia.org/wiki/List_of_Star_Wars_books'
# --- Legends books
for x in L('legends-books'):
    n=x['t']
    if 'young reader' in n or n=='Return of the Jedi (junior novel)':s(n,form="Young readers' edition")
    if x['form']=='Episode junior novel':s(n,form='Junior novelization')
    if 'Journal:' in n:s(n,series='Episode I Journals' if n.startswith('Episode I') else 'Star Wars Journals')
s("The Mandalorian: The Manga (season one adaptation)",n="Art by Yusuke Osawa. Square Enix in Japan (2022–2024, 4 volumes); in English from VIZ Media, then Random House Worlds, volume 4 due February 2027")
s("Star Wars (special young readers edition)",n="Sphere in the UK, also Scholastic (1978), shortened by an uncredited writer from George Lucas's novelization")
s("The Empire Strikes Back (special young reader's edition)",n="Sphere (1980), shortened by an uncredited writer from Donald F. Glut's novelization")
s("Return of the Jedi (junior novel)",n="Futura (1983), shortened by an uncredited writer from James Kahn's novelization")
for f in('Star Wars','The Empire Strikes Back','Return of the Jedi'):s(f+" (Step-Up Movie Adventures)",form="Young readers' edition",series="Step-Up Movie Adventures")
s("The Clone Wars (junior novelization)",era="Rise of the Empire")
for n in("Grievous Attacks!","Bounty Hunter: Boba Fett","Defenders of the Republic","Warriors of the Deep","Darth Maul: Shadow Conspiracy"):s("The Clone Wars: "+n,era="Rise of the Empire",series="The Clone Wars junior novels")
# --- canon books
for x in L('canon-books'):
    n=x['t']
    if n.startswith('Star Wars Rebels:') and 'Begins' not in n:s(n,series='Star Wars Rebels chapter books')
    if n.startswith('Forces of Destiny:'):s(n,series='Forces of Destiny chapter books')
s("The Force Awakens (junior novelization)",publisher=DL)
s("The Mandalorian Season 3 (French junior novelization)",skip="no page read says what is in it; French only")
s("The Bad Batch (junior novelization)",n="Hachette Jeunesse (2023), by S.T. Bende; published in French only")
s("Galaxy of Adventures Chapter Book",of=["c-anh","c-rotj"],n=DL+" (2019); the publisher names scenes from these two films, and the full contents were not seen")
s("Forces of Destiny: The Leia Chronicles",syn="Chapter book based on the Forces of Destiny animated shorts, with three stories about Princess Leia, one of them among the Ewoks. For readers of about 6 to 8.",
  sources=["https://www.penguinrandomhouse.com/books/730140/star-wars-forces-of-destiny-the-leia-chronicles-by-emma-carlson-berne","https://openlibrary.org/works/OL19739358W"])
s("Forces of Destiny: The Rey Chronicles",syn="Chapter book based on the Forces of Destiny animated shorts, the companion to The Leia Chronicles, with its stories given over to Rey, the scavenger who joins the Resistance.")
s("The Force Awakens: Rey's Story",syn="The Force Awakens as Rey lives it, for young readers: it follows her from scavenging on Jakku and leaves out what she does not take part in.",
  sources=["https://www.starwarsnewsnet.com/?p=33086","https://catalog.jcls.org/Record/140697"],publisher=DL,artist="Brian Rood")
HOOPLA="https://www.hoopladigital.com/series/star-wars-forces-of-destiny/2514951546"
s("Forces of Destiny: Daring Adventures, Volume 1",syn="Prose chapter book based on the Forces of Destiny animated shorts, with stories about Rey, Padmé and Sabine and introductions by Maz Kanata.",sources=[HOOPLA,WIKI])
s("Forces of Destiny: Daring Adventures, Volume 2",syn="Second prose chapter book based on the Forces of Destiny animated shorts, with adventures for Leia, Jyn Erso and Ahsoka and introductions by Maz Kanata.",sources=[HOOPLA,WIKI])
WS="William Shakespeare's Star Wars"
for x in L('what-ifs'):
    if 'Shakespeare' in x['t']:s(x['t'],form='Shakespearean play',series=WS,publisher='Quirk Books',volumes=None)
for n in(WS+": The Mandalorian of Nevarro",WS+": Ahsoka's Tale"):s(n,form='Shakespearean play',series=WS)
# --- comics
s("A New Hope - The Special Edition (comic adaptation)",t="A New Hope – The Special Edition (comic adaptation)")
for f in('The Phantom Menace','Attack of the Clones','Revenge of the Sith','A New Hope','The Empire Strikes Back','Return of the Jedi'):
    s(f+" (photo comic)",series="Film photo comics",n="Tokyopop in Europe (2005); reissued by Dark Horse in "+("2007" if f in('The Phantom Menace','Attack of the Clones','Revenge of the Sith') else "2008"))
s("Clone Wars (photo comic)",n="Tokyopop (2005), later Dark Horse, from the shorts by Genndy Tartakovsky and others")
s("Shadows of the Empire (comic)",form="Companion comic")
s("Han Solo at Stars' End (newspaper strip)",form="Newspaper strip",n="Newspaper strip (1980–1981), by Archie Goodwin, art by Alfredo Alcala; recut by Dark Horse as three issues in 1997")
s("A New Hope (Marvel comic adaptation)",n="Marvel (1977), Star Wars #1–6, by Roy Thomas, art by Howard Chaykin; also part of the 1977–86 series row")
s("The Empire Strikes Back (Marvel comic adaptation)",n="Marvel (1980–1981), Star Wars #39–44, by Archie Goodwin, art by Al Williamson and Carlos Garzon; also part of the 1977–86 series row")
for x in L('canon-comics'):
    n=x['t'];s(n,series='IDW film graphic novels' if '(IDW ' in n else 'Screen Comix' if 'Screen Comix' in n else 'Cinestory comics' if 'Cinestory' in n else None)
for x in L('manga'):
    if x['t'].startswith(('Star Wars: Visions','Ronin')):s(x['t'],series='Star Wars: Visions')
# --- audio
for x in L('audio'):
    n=x['t']
    if 'Buena Vista Records (Rainbow' in (x['publisher'] or ''):s(n,publisher='Buena Vista Records',series='Buena Vista read-alongs')
    if n.endswith('Read-Along Storybook and CD'):s(n,series='Read-Along Storybooks with CD',form='Read-along book and CD')
    if x['form']=='Audio drama' and 'John Whitman' in (x['author'] or ''):s(n,author='John Whitman')
    if 'Radio Drama' in n:s(n,publisher='NPR and HighBridge',series='Star Wars radio dramas')
s("Return of the Jedi: The Original Radio Drama",publisher="HighBridge")
s("Episode I: The Phantom Menace Read-Along Book and CD",form='Read-along book and CD',n="Book with audio CD (1999); no page read credits a writer")
s("The Empire Strikes Back: The Adventures of Luke Skywalker",n="RSO Records (1980), read by Malachi Throne")
s("The Story of Star Wars",n="20th Century Fox Records (1977), read by Roscoe Lee Browne")
for n in("The Empire Strikes Back Read-Along Storybook and CD","Return of the Jedi Read-Along Storybook and CD","Solo: A Star Wars Story Read-Along Storybook and CD"):s(n,author='')
s("Crimson Empire (audio drama)",n="HighBridge Audio (1999), 2 cassettes, from the comic by Mike Richardson and Randy Stradley; the adapter is not credited on the pages read")
s("Tales of the Jedi: Dark Lords of the Sith (audio drama)",n="Time Warner AudioBooks (1995 or 1997; sources differ), by John Whitman")
s("Star Wars: Die Skywalker Saga (German film audio dramas)",n="Walt Disney Records, German (box set 2024, single discs earlier), by Oliver Döring and Gabriele Bingenheimer")
s("Droid World",t="Droid World (read-along)",n="Buena Vista Records (1983), from the comic by Archie Goodwin")
s("Planet of the Hoojibs",t="Planet of the Hoojibs (read-along)",n="Buena Vista Records (1983), from the comic by David Michelinie")
# --- outside both timelines. A series stays in the edition it began in.
RISE,REB='Rise of the Empire','Rebellion'
PRE=("Lil' Maul","George R. Binks","Failing Up","Nobody's Perfect","Resurrection","Kessel Run","Luke Skywalker: Detective","Young Lando","Fett Club","Tag & Bink II: Revenge")
for x in L('what-ifs'):
    n=x['t']
    if x['lay']!='other':continue
    era=RISE if n.startswith(PRE) else REB
    if '(Star Wars Tales)' in n:
        m=re.search(r'Tales #(\d+)',(x.get('doubt') or '')+' '+(x['syn'] or ''))
        by,ar=x['author'],x['artist'];tb='Tag' in n
        s(n,era=era,form='Comedy' if tb else 'Out-of-continuity short',series='Tag & Bink' if tb else 'Star Wars Tales, outside continuity',
          n=f"Star Wars Tales #{m.group(1)} (Dark Horse, {x['published']}), by {by}"+(f", art by {ar}" if ar and ar!=by and not tb else ''))
    elif n.startswith('Jedi Academy'):s(n,era=RISE,cont='legends',series='Jedi Academy (Jeffrey Brown and others)')
    elif n=='Rey and Pals':s(n,era='Rise of the First Order')
    elif 'Jeffrey Brown' in (x['author'] or ''):s(n,era=REB,cont='legends',series='Darth Vader and Son')
    elif n.startswith('Star Wars: Infinities'):s(n,era=REB,series='Star Wars: Infinities')
    elif n.startswith('Tag & Bink'):s(n,era=era,series='Tag & Bink')
    elif n.startswith(('Family Guy','Robot Chicken','Angry','Phineas')):s(n,form='Parody')
    elif x['form'].startswith('What-if game'):s(n,form='What-if game level')
s("The Revenge of Tag & Bink (Star Wars Tales)",syn="A short comic sequel that brings back the bumbling pair from Tag & Bink Are Dead for another gag story outside continuity.")
s("The Star Wars",era=REB,form="Rough-draft version")
s("Fred Jawa (Star Wars Tales)",skip="no page read tells the story")
s("Star Wars: Detours",skip="never released to viewers; only a museum selection announced")
for x in L('lego'):s(x['t'],series='LEGO Star Wars')
s("LEGO Star Wars: The New Yoda Chronicles",cont="legends",era=RISE,n="Disney XD (2014), 4 episodes, by Michael Price; kept with The Yoda Chronicles, though it aired after the 2014 reset")
for x in L('games'):s(x['t'],series='Super Star Wars' if x['t'].startswith('Super Star Wars') else 'Disney Infinity 3.0' if x['t'].startswith('Disney Infinity') else None)
s("Star Wars Galaxy of Adventures",of=["c-anh","c-esb","c-rogue-one"],n="Lucasfilm on YouTube (2018–2020), animated by Titmouse; the films linked are those the pages read mention")
json.dump(d,open(p,'w'),indent=1,ensure_ascii=False)
ws={x['t'] for x in L('what-ifs')};cb=[x for x in L('canon-books') if x['t'] not in ws]
json.dump(cb,open(R+'canon-books.json','w'),indent=1,ensure_ascii=False)
