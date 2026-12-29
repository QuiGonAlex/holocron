"""Audit 37: worlds promoted from the official index because a story in the catalogue is set there.
name -> (kind, note). Square, region and sector come from the index; the note comes from the findings in worlds-*.json."""
import json,re,sys,os
D=os.path.dirname(os.path.abspath(__file__));R=os.path.join(D,'..','..')
N={
"Angcord":("planet","Where a Jedi and his Padawan look for the Echo Stone in The High Republic Adventures: The Quest of the Jedi."),
"Arnot Station":("station","A station the crew flees to in Razor's Edge."),
"Atoa":("system","The system Vader and Captain Shale search in Darth Vader and the Lost Command."),
"Aubadas":("planet","Home of the Katikoot and twin of Gloam, visited by Silandra Sho and Rooper Nitani in Quest for the Hidden City."),
"Banas":("planet","Luke and Leia slip past Imperial forces here in the second issue of Hyperspace Stories."),
"Banchii":("planet","A settlers' world where Lily Tora-Asi serves at the Jedi temple in The Edge of Balance."),
"Basteel":("planet","The first stop on Leia's decoy mission in Moving Target."),
"Batuv":("planet","Where Kristiss first brings her offer to Lando in Double or Nothing."),
"Brink Station":("station","A Wild Space station with a cantina, the Red Ronto, in Crucible."),
"Bursant":("planet","Yoda and Mace Windu face Count Dooku here in Hyperspace Stories."),
"Cerosha":("planet","The setting of the Qui-Gon Jinn volume of Hyperspace Stories."),
"Cioran":("planet","Han Solo comes here to extract the spy Scarlet Hark in Honor Among Thieves."),
"Corvus":("planet","The world Morgan Elsbeth governs as magistrate, seen in Tales of the Empire."),
"Dargulli":("planet","Darth Vader is sent on a mission here in Empire: Betrayal."),
"Dorvalla":("planet","A mining world whose rival ore companies draw in the Sith and the Trade Federation, in Darth Maul: Saboteur and Cloak of Deception."),
"Durkteel":("planet","Where young Mattis Banz is recruited in Join the Resistance."),
"Excarga":("planet","The scene of a Separatist takeover in Crossfire."),
"Fhost":("planet","A frontier world where Jaden Korr hires the salvagers Khedryn and Marr in Crosscurrent."),
"Fikari":("planet","Darth Vader confronts figures of the underworld here at the start of Target Vader."),
"Gansevor":("planet","Porter Engle and Barash Silvain answer a plea from its city of Firevale in The Blade."),
"Gerrigon":("planet","The Fifth Brother hunts the Jedi Tensu Run here in Inquisitors."),
"Ghost Moon":("moon","A Rebel crash-landing starts a hunt here at the opening of The Last Flight of the Harbinger."),
"Gorse":("planet","A mining world that always keeps one face from its sun's day of work: Gorse City and Shaketown are the setting of A New Dawn."),
"Guat'a":("planet","Han helps Valance here in exchange for information in Star Wars (2025)."),
"Haileap":("system","Syl Lisbon leaves her copilot at an outpost here in Out of the Shadows."),
"Hissrich":("planet","Mace Windu's team fights a mercenary droid here in Jedi of the Republic: Mace Windu."),
"Jaloria":("planet","A sculpture is stolen during a peace ceremony here in Jango Fett: Trail of Lost Hope."),
"Jaresh":("planet","Leia's team stops to defend the local people here in Moving Target."),
"Kariek":("planet","The 501st assaults a warlord's stronghold here in Fool's Bargain."),
"Kattada":("planet","Princess Leia looks for smugglers to carry aid at its spaceport in Empire: Princess... Warrior."),
"Kesh":("planet","The isolated world where a crashed Sith ship founded the Lost Tribe of the Sith."),
"Kestavel":("planet","The crew seeks out Hudorra at a casino here in Dark Times: A Spark Remains."),
"Kiamurr":("planet","Rebel sympathizers gather here in Honor Among Thieves."),
"Ktath'atn":("planet","Seat of the Queen whose citadel receives Aphra, Luke and others in The Screaming Citadel."),
"Kullgroon":("planet","A world under Imperial occupation, with a revolt brewing, in Lando: Double or Nothing."),
"Lanteeb":("planet","A Separatist-held world where Anakin and Obi-Wan go undercover after a bioweapon in the Gambit novels."),
"Lanz Carpo":("planet","Han and Leia deal with a crime syndicate here in Rebels and Rogues."),
"Lenahra":("planet","The setting of Obi-Wan's solo journey in Padawan."),
"Loreth":("planet","A monster attacks a village here in The Monster of Temple Peak, and Ty Yorrick is hired."),
"Luprora":("planet","Where Captain Phasma's pursuit leads her in her own miniseries."),
"Mako-Ta":("system","The Rebel fleet gathers here in Hope Dies."),
"Maryx Minor":("planet","Site of a hermitage where the hunt ends up in Boba Fett: Enemy of the Empire."),
"Megalox Beta":("planet","Aurra Sing is let out of prison here in Jango Fett: Trail of Lost Hope."),
"Metagos":("planet","Mace Windu comes here to carry out Qui-Gon's last request in The Glass Abyss."),
"Mina-Rau":("planet","The Jedi look into the death of Fondar Etzis here in Jedi Knights."),
"Moorjhone":("planet","The mining world where Darth Maul meets a Jedi party in Death Sentence."),
"Munt Ontdal":("station","A space station where the Cloud-Riders lie in wait in Beckett."),
"Ontotho":("planet","A Jedi temple is being excavated here amid a local conflict in Jedi: Fallen Order – Dark Temple."),
"Oosalon":("planet","Jango Fett tears through a gambling den here in Trail of Lost Hope."),
"Pasaana":("planet","A desert world searched for a wayfinder in The Rise of Skywalker, and watched by Lando in Shadow of the Sith."),
"Phaeda":("planet","A landing here comes early in Crimson Empire."),
"Prine":("planet","Dass Jennir and Ember crash here in Dark Times: Out of the Wilderness."),
"Sergia":("planet","Luke and R2-D2 guard a refuelling post here in Rebels and Rogues."),
"Sesid":("planet","Leia's team plants a beacon on a volcano here in Moving Target."),
"Shedu Maad":("planet","Home of the Jedi Temple in Crucible."),
"Solem":("planet","Boba Fett hunts Yolan Bren in its city of G'ai Solem in Empire: Sacrifice."),
"Starstation 12":("station","A station visited by Boba Fett in Enemy of the Empire."),
"Stoga":("planet","A desert world where BoShek escorts Rasha Bex in The Bravery of Being Out of Range."),
"Strokill Prime":("planet","Site of the Imperial prison that holds King Lee-Char in Mutiny at Mon Cala."),
"Ta'Klah":("planet","The Jedi help evacuate it in The Edge of Balance."),
"Targyon":("planet","The Grand Inquisitor attacks the Diagu people here in Inquisitors."),
"Telerath":("planet","Dass Jennir goes up against a gang of slavers in a town here in Dark Times: Blue Harvest."),
"Thune":("planet","The Graf children head here for help in Adventures in Wild Space: The Snare."),
"Tiss'sharl":("planet","Darth Vader pays its ruling League a visit in Empire: The Price of Power."),
"Toshara":("planet","A moon-side world of syndicates and Imperials where Kay Vess crash-lands in Star Wars Outlaws."),
"Vaal":("planet","Darth Vader comes down here after the Battle of Yavin in Empire: The Savage Heart."),
"Vespaara":("planet","Home of the Arena where hunter teams compete, in Hunters: Battle for the Arena."),
"Vestar":("planet","The hunt for Karda begins here in Boba Fett: Enemy of the Empire."),
"Vodran":("planet","A swamp world: the trainees' first mission in Join the Resistance, and the prison they must leave in Escape from Vodran."),
"Void Station":("station","An asteroid city where Darth Vader looks for Jib Kopatha in Empire: Target: Vader."),
"Wecacoe":("planet","Cassian Andor slips into an Imperial hangar here and meets K-2SO in their one-shot."),
"Woteba":("planet","Luke and Han look into the Fizz here, among the Killiks, in The Unseen Queen."),
"Zayron":("planet","Tensu Run visits his old master here in Inquisitors."),
}
N["Gorse"]=("planet","A mining world: Gorse City and its Shaketown district are the setting of A New Dawn.")
N["Toshara"]=("moon","A moon of syndicates and Imperials where Kay Vess crash-lands in Star Wars Outlaws.")
SYS={}
if os.path.exists(os.path.join(D,'places2.py')):exec(open(os.path.join(D,'places2.py')).read())
G=json.loads(re.search(r'window\.SWPLACES = (.*);\s*$',open(os.path.join(R,'planets.js')).read(),re.S).group(1))
S=json.load(open(os.path.join(R,'data/gazetteer-pdf/systems.json')));at={}
for a in S: at.setdefault(a['n'].lower(),[]).append(a)
ed={}
src=open(os.path.join(R,'data.js')).read();DD=json.loads(src[src.index('window.SWDATA = ')+16:].rstrip().rstrip(';'))
for e in DD['editions']:
    for r in e['eras']:
        for i in r['items']: ed[i['id']]=e['key']
use={}
for f in sorted(os.listdir(D)):
    if re.match(r'worlds-\d+\.json$',f):
        for x in json.load(open(os.path.join(D,f))):
            for w in x['worlds']: use.setdefault(w['n'].lower(),set()).add(ed[x['id']])
REG={'Outer Rim Territories':'Outer Rim'}
have={p['n'].lower() for p in G['places']};out=[]
for n,(k,note) in N.items():
    a=at.get(n.lower())
    if not a or len(a)>1: print('INDEX?',n,a);continue
    u=use.get(n.lower())
    if not u: print('UNUSED',n);continue
    a=a[0]
    out.append({"id":re.sub(r'[^a-z0-9]+','-',n.lower().replace("'",'')).strip('-'),"n":n,"g":a['g'],"r":REG.get(a['r'],a['r']),"sec":a['sec'],"k":k,"cont":'both' if len(u)>1 else u.pop(),
      "note":note,"src":"https://cdnvideo.dolimg.com/cdn_assets/02834527f17e4165d39a069a88161e5e330cd883.pdf"})
ALIAS=json.load(open(os.path.join(D,'names.json'))) if os.path.exists(os.path.join(D,'names.json')) else {}
for n,(ix,k,note) in SYS.items():
    a=at.get(ix.lower())
    if not a or len(a)>1: print('INDEX?',n,a);continue
    pid=re.sub(r'[^a-z0-9]+','-',n.lower().replace("'",'')).strip('-');u=set(use.get(n.lower(),set()))
    for f,to in ALIAS.items():
        if to==pid: u|=use.get(f.lower(),set())
    if not u: print('UNUSED',n);continue
    a=a[0];r={"id":pid,"n":n,"g":a['g'],"r":REG.get(a['r'],a['r']),"sec":a['sec'],"k":k,"cont":'both' if len(u)>1 else u.pop(),"note":note,
      "src":"https://cdnvideo.dolimg.com/cdn_assets/02834527f17e4165d39a069a88161e5e330cd883.pdf"}
    if ix!=n and ix!='Yavin': r["map"]=ix
    if n=='Yavin 8': r["allowNear"]=True
    out.append(r)
for r in out:
    if r['n']=='Rishi': r['allowNear']=True   # the planet; the archive also has its moon
json.dump(out,open(os.path.join(D,'places.json'),'w'),ensure_ascii=False,indent=1);print(len(out),'places')
