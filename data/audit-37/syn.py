"""Audit 37: synopses to change, from the findings, after a hand review."""
import json,os,re
D=os.path.dirname(os.path.abspath(__file__));out={}
KEEP={'empire-princess-warrior'}   # marvel.com supports the old text: undercover, three weeks before Yavin, a local Rebel band
for f in sorted(os.listdir(D)):
    if re.match(r'worlds-\d+\.json$',f):
        for x in json.load(open(os.path.join(D,f))):
            if x['syn'] in('wrong','ending') and x['newSyn'] and x['id'] not in KEEP:
                out[x['id']]={"id":x['id'],"newSyn":x['newSyn'],"source":x['src'],"basis":"Audit-37 ("+x['syn']+"): "+(x['why'] or '')}
def s(i,t,src,b): out[i]={"id":i,"newSyn":t,"source":src,"basis":"Audit-37, by hand: "+b}
s('boba-fett-death-lies-treachery',"Three jobs for the lovesick Gorga the Hutt: Boba Fett must bring in a space pirate with a stage magician's help, win back a kidnapped bride, and take a contract on his client's father-in-law.",'https://www.howtolovecomics.com/2019/11/26/boba-fett-comics/','the client is Gorga, not Jabba (howtolovecomics, TV Tropes, countzeroor); the old text followed a wrong blurb')
s('c-rebel-jail',"Leia and Sana Starros deliver Doctor Aphra to the Alliance's secret Sunspot Prison, where an intruder takes over and puts Leia's principles to the test.",'https://www.marvel.com/articles/comics/star-wars-spotlight-rebel-jail','marvel.com: the intruder frees criminals to see whether Leia will kill them')
s('c-jedi-battle-scars',"An Imperial deserter buys the Mantis crew’s help with word of a powerful Imperial technology, and the chase drags Cal, Cere, Merrin, Greez, and BD-1 across the Fifth Brother’s path.",'https://en.wikipedia.org/wiki/Star_Wars_Jedi:_Battle_Scars','the Shroud is an Imperial cloaking technology, not a weapon against the Empire')
s('c-tales-from-the-rancor-pit',"A prisoner dangling over Jabba's rancor pit tries to buy his life with scary stories: clanking ghost droids, a monster in the wampa caves of Hoth, and a monster hunter on the trail of the supernatural.",'https://www.laughingplace.com/w/articles/2022/11/28/comic-review-star-wars-tales-from-the-rancor-pit-delivers-more-spooky-stories-from-a-galaxy-far-far-away/','the review calls Ty Yorrick a monster hunter')
s('c-the-high-republic-tales-of-light-and-lif',"Nine short stories, ten in one bookseller's edition, reach across the era from the early Jedi to their darkest year behind the Stormwall. The anthology that bridges the phases.",'https://spacewizardbooks.substack.com/p/swbc-tales-of-light-and-life-review','the standard edition holds nine stories, the Barnes & Noble one ten')
s('death-star',"An ensemble of officers, gunners, doctors, and prisoners aboard the first Death Star live ordinary lives in the shadow of a planet-killer, from its building to the Battle of Yavin.",'https://starwars.archivum.wiki/article/death_star_(novel)','the blurb runs the book to the Battle of Yavin')
if os.path.exists(os.path.join(D,'syn-hand.py')):exec(open(os.path.join(D,'syn-hand.py')).read())
json.dump(list(out.values()),open(os.path.join(D,'syn-1.json'),'w'),ensure_ascii=False,indent=1);print(len(out),'synopses')
