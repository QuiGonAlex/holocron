/* Star Wars sourcebooks and reference works.

   Shape: SWSOURCES = { lines:[…], books:[…] }
   line: id, name, pub, system, span (derived), count (derived)
   book: id, t, line, pub, year (PUBLICATION year), system, scope, syn,
         cont (legends|canon), src, note,
         eras (optional: the timeline eras the book covers) + erasrc

   These are not stories and deliberately do not live in data.js. A sector
   guide covers four thousand years at once, so it has no in-universe year and
   no era; grouping is by publishing line and ordering is by publication date.

   The archive previously stood in for the whole roleplaying output of three
   publishers with three catalogue rows, while the gazetteer cited individual
   sourcebooks by name and those citations resolved to nothing. */

window.SWSOURCES = {
 "lines": [
  {
   "id": "weg-core",
   "name": "West End Games — core rules",
   "pub": "West End Games",
   "system": "d6",
   "span": "1987–1997",
   "count": 9
  },
  {
   "id": "weg-gg",
   "name": "West End Games — Galaxy Guides",
   "pub": "West End Games",
   "system": "d6",
   "span": "1989–1995",
   "count": 12
  },
  {
   "id": "weg-world",
   "name": "West End Games — sector and world guides",
   "pub": "West End Games",
   "system": "d6",
   "span": "1991–1998",
   "count": 27
  },
  {
   "id": "weg-camp",
   "name": "West End Games — era, faction and campaign books",
   "pub": "West End Games",
   "system": "d6",
   "span": "1989–1998",
   "count": 24
  },
  {
   "id": "weg-adv",
   "name": "West End Games — adventures",
   "pub": "West End Games",
   "system": "d6",
   "span": "1988–1998",
   "count": 35
  },
  {
   "id": "wotc",
   "name": "Wizards of the Coast — d20",
   "pub": "Wizards of the Coast",
   "system": "d20",
   "span": "2000–2004",
   "count": 21
  },
  {
   "id": "wotc-saga",
   "name": "Wizards of the Coast — Saga Edition",
   "pub": "Wizards of the Coast",
   "system": "Saga Edition",
   "span": "2007–2010",
   "count": 15
  },
  {
   "id": "ffg",
   "name": "Fantasy Flight — Narrative Dice",
   "pub": "Fantasy Flight Games",
   "system": "Narrative Dice",
   "span": "2012–2020",
   "count": 51
  },
  {
   "id": "essential",
   "name": "Essential Guides",
   "pub": "Del Rey",
   "system": null,
   "span": "2000–2008",
   "count": 9
  },
  {
   "id": "visual",
   "name": "Visual guides and cross-sections",
   "pub": "DK",
   "system": null,
   "span": "1998–2026",
   "count": 53
  },
  {
   "id": "inuniverse",
   "name": "In-universe reference",
   "pub": "various",
   "system": null,
   "span": "2001–2026",
   "count": 22
  },
  {
   "id": "digital",
   "name": "Digital and mobile",
   "pub": "various",
   "system": null,
   "span": "2014–2019",
   "count": 2
  }
 ],
 "books": [
  {
   "id": "star-wars-the-roleplaying-game",
   "t": "Star Wars: The Roleplaying Game",
   "line": "weg-core",
   "pub": "West End Games",
   "year": 1987,
   "scope": "Core rulebook — first edition",
   "syn": "The first licensed Star Wars roleplaying game, built on West End's D6 System, with 24 character templates and the starter adventure Rebel Breakout.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Star_Wars:_The_Roleplaying_Game_(first_edition)",
   "system": "d6",
   "note": "Published October 1987; designed by Greg Costikyan, 142 pages, ISBN 0-87431-065-2 (per Wikipedia). Fantasy Flight Games later reissued it as a 30th Anniversary Edition replica."
  },
  {
   "id": "the-star-wars-sourcebook",
   "t": "The Star Wars Sourcebook",
   "line": "weg-core",
   "pub": "West End Games",
   "year": 1987,
   "scope": "Companion reference — ships, droids, equipment",
   "syn": "The first Star Wars roleplaying sourcebook: fifteen chapters of statistics for the starships, droids, vehicles, creatures and gear of the original trilogy.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/The_Star_Wars_Sourcebook",
   "system": "d6",
   "note": "October 1987, 144 pages, by Bill Slavicsek and Curtis Smith; won the 1988 Origins Award. A second edition by Bill Smith and Peter Schweighofer followed in June 1994.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "the-star-wars-rules-companion",
   "t": "The Star Wars Rules Companion",
   "line": "weg-core",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Rules expansion",
   "syn": "Rules expansion for the first-edition game, folding in the Rules Upgrade and adding material on skills, combat, starships, droids and the Force.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/The_Star_Wars_Rules_Companion",
   "system": "d6",
   "note": "Published January 1989. Extends the core rules rather than covering a place, faction or era."
  },
  {
   "id": "star-wars-the-roleplaying-game-second-editio",
   "t": "Star Wars: The Roleplaying Game, Second Edition",
   "line": "weg-core",
   "pub": "West End Games",
   "year": 1992,
   "scope": "Core rulebook — second edition",
   "syn": "Bill Smith's rebuild of the d6 rules, reorganised around character templates with expanded combat, vehicle and starship systems and a starter adventure.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_The_Roleplaying_Game,_Second_Edition",
   "system": "d6",
   "note": "October 1992, 176 pages, ISBN 0-87431-181-0. Includes an appendix for converting first edition characters."
  },
  {
   "id": "star-wars-gamemaster-handbook",
   "t": "Star Wars Gamemaster Handbook",
   "line": "weg-core",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Gamemastering guide",
   "syn": "West End's gamemastering guide for the second-edition rules, on preparing, structuring and running a Star Wars campaign at the table.",
   "cont": "legends",
   "src": "https://www.abebooks.com/book-search/title/star-wars-gamemaster-handbook/",
   "system": "d6",
   "note": "For the second edition; by Bill Smith and Ed Stark, ISBN 0874311853."
  },
  {
   "id": "star-wars-adventure-journal",
   "t": "Star Wars Adventure Journal",
   "line": "weg-core",
   "pub": "West End Games",
   "year": 1994,
   "scope": "Periodical — fiction, adventures, source material",
   "syn": "West End's journal of 1994 to 1997, carrying short stories, roleplaying adventures and source material, and in-universe news.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars_Adventure_Journal",
   "note": "One row for the whole run, 1994 to 1997: fifteen printed issues, by many authors."
  },
  {
   "id": "star-wars-live-action-adventures",
   "t": "Star Wars Live-Action Adventures",
   "line": "weg-core",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Live-action roleplaying rules",
   "syn": "Rules for playing Star Wars as live-action roleplay, using a deliberately light system meant to keep players in costume rather than in the book.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/star-wars-live-action-adventures",
   "note": "It is a rulebook that uses its own simplified live-action rules rather than the d6 system. Published August 1996; a separate Live-Action Adventures Gamemaster Toolkit accessory also exists."
  },
  {
   "id": "star-wars-the-roleplaying-game-second-edit-2",
   "t": "Star Wars: The Roleplaying Game, Second Edition, Revised and Expanded",
   "line": "weg-core",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Core rulebook — revised second edition",
   "syn": "The last and fullest West End rulebook: 21 chapters of rules, gamemastering advice and galaxy reference, plus the complete adventure The Pirates of Prexiar.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_The_Roleplaying_Game,_Second_Edition,_Revised_and_Expanded",
   "system": "d6",
   "note": "August 1996, 288 pages, ISBN 0-87431-268-X. Often abbreviated 2R&E; it is a revision of the second edition, not a third edition."
  },
  {
   "id": "star-wars-introductory-adventure-game",
   "t": "Star Wars Introductory Adventure Game",
   "line": "weg-core",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Introductory boxed game",
   "syn": "Boxed entry point to the d6 game, packaging a simplified version of the rules with a starting adventure for players new to the system.",
   "cont": "legends",
   "src": "https://www.abebooks.com/book-search/title/star-wars-introductory-adventure-game/",
   "system": "d6",
   "note": "By Peter Schweighofer and Stephen Luminati, ISBN 0874312981. It is a simplified boxed starter rather than an extension of the main rules. The year is unsettled: product lists give 1997, AbeBooks sellers 1999 and Open Library 2001. 1997 is used here."
  },
  {
   "id": "galaxy-guide-1-a-new-hope",
   "t": "Galaxy Guide 1: A New Hope",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Film sourcebook — A New Hope",
   "syn": "Write-ups and statistics for the people, aliens and places of A New Hope, presented as the work of a Rebel historian and grouped by Tatooine, the Death Star and Yavin.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_Guide_1:_A_New_Hope",
   "system": "d6",
   "note": "January 1989, by Grant S. Boucher, ISBN 087431125X. A second edition in 1995 added vehicles, starships and equipment.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "galaxy-guide-2-yavin-and-bespin",
   "t": "Galaxy Guide 2: Yavin and Bespin",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1989,
   "scope": "World guide — Yavin and Bespin systems",
   "syn": "Two systems in detail: the Yavin system and its Rebel-held moon, and Bespin with Cloud City, its gas mining, government and native lifeforms.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_Guide_2:_Yavin_and_Bespin",
   "system": "d6",
   "note": "1989 (c. April-July), ISBN 0874311268; Wookieepedia credits Jonatha Caspian, Bill Slavicsek and C.J. Tramontana (Yavin) and Christopher Kubasik (Bespin). Second edition 1995, updated for the Second Edition rules.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "galaxy-guide-3-the-empire-strikes-back",
   "t": "Galaxy Guide 3: The Empire Strikes Back",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Film sourcebook — The Empire Strikes Back",
   "syn": "Profiles and game statistics for the cast of The Empire Strikes Back, from the Hoth garrison and Imperial fleet officers to the bounty hunters, Yoda and Cloud City.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Galaxy_Guide_3:_The_Empire_Strikes_Back",
   "system": "d6",
   "note": "1989, by Michael Stern, 80 pages, product code 40039. A second edition (ISBN 0874312663, with Pablo Hidalgo) added chapters on Echo Base, the Battle of Hoth and the Hoth wastes; Wookieepedia dates it 1996, Wikipedia 1997.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "galaxy-guide-4-alien-races",
   "t": "Galaxy Guide 4: Alien Races",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Species compendium",
   "syn": "Over thirty alien species with homeworlds, cultures and statistics, framed as extracts from an in-universe Catalog of Intelligent Life in the Galaxy.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_Guide_4:_Alien_Races",
   "system": "d6",
   "note": "By Troy Denning (with Andria Hayday and Stephen D. Sullivan), ISBN 0874311373; second edition 1994. Year uncertain: Wookieepedia gives 1989, Wikipedia 1990."
  },
  {
   "id": "galaxy-guide-5-return-of-the-jedi",
   "t": "Galaxy Guide 5: Return of the Jedi",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1990,
   "scope": "Film sourcebook — Return of the Jedi",
   "syn": "Statistics and background for the characters of Return of the Jedi, sorted by Tatooine, Endor, Rebel and Imperial, with adventure material set on Endor.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_Guide_5:_Return_of_the_Jedi",
   "system": "d6",
   "note": "January 1990, by Michael Stern, ISBN 0874311403. A second edition followed in 1995.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Galaxy_Guide_5:_Return_of_the_Jedi"
  },
  {
   "id": "galaxy-guide-6-tramp-freighters",
   "t": "Galaxy Guide 6: Tramp Freighters",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1990,
   "scope": "Campaign guide — independent freighter crews",
   "syn": "Rules for smuggler and free-trader campaigns: modifying freighters, loan sharks and legal and illegal cargo, set in the Minos Cluster with a five-part campaign.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Galaxy_Guide_6:_Tramp_Freighters",
   "system": "d6",
   "note": "1990, by Mark Rein-Hagen and Stewart Wieck. A second edition revised by Eric S. Trautmann appeared in 1994.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "galaxy-guide-10-bounty-hunters",
   "t": "Galaxy Guide 10: Bounty Hunters",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Profession guide — bounty hunters",
   "syn": "How bounty hunting works and who does it, with profiles of Boba Fett, Bossk and IG-88, hunter guilds and gear, and the mini-adventure Two for the Price of One.",
   "cont": "legends",
   "src": "https://www.jedipedia.net/wiki/Galaxy_Guide_10:_Bounty_Hunters",
   "system": "d6",
   "note": "By Rick D. Stuart, ISBN 0-87431-207-8. Year disputed: Jedipedia gives June 1993 and Goodreads September 1993, but youtini gives March 1994 and the Wikipedia line list 1994.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.jedipedia.net/wiki/Galaxy_Guide_10:_Bounty_Hunters"
  },
  {
   "id": "galaxy-guide-7-mos-eisley",
   "t": "Galaxy Guide 7: Mos Eisley",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1993,
   "scope": "City guide — Mos Eisley",
   "syn": "The Tatooine spaceport in detail, with maps, local history, resident characters, droids and vehicles, and five adventures set in and around the town.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_Guide_7:_Mos_Eisley",
   "system": "d6",
   "note": "1993, by Martin Wixted, 94 pages, ISBN 087431187X. No second edition traced.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Galaxy_Guide_7:_Mos_Eisley"
  },
  {
   "id": "galaxy-guide-8-scouts",
   "t": "Galaxy Guide 8: Scouts",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Profession guide — scouts and exploration",
   "syn": "The scout profession end to end: exploration rules, scout vessels and gear, frontier bases, and random systems for generating planets and lifeforms.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_Guide_8:_Scouts",
   "system": "d6",
   "note": "March 1993, by Bill Smith and Bill (William) Olmesdahl, ISBN 0874311888. Set in the New Republic era, covering Wild Space and the Unknown Regions.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://www.starwarstimeline.net/Newrepublic.htm"
  },
  {
   "id": "galaxy-guide-9-fragments-from-the-rim",
   "t": "Galaxy Guide 9: Fragments from the Rim",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Miscellany — Outer Rim rumours and organisations",
   "syn": "A collection of Outer Rim rumour, news and colour set between Yavin and Endor: syndicates, guilds, swoop gangs, military units, Force lore and holozines.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Galaxy_Guide_9:_Fragments_from_the_Rim",
   "system": "d6",
   "note": "May 1993, by Simon Smith and Eric S. Trautmann, ISBN 0874311926. Deliberately fragmentary: short entries rather than a single subject.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "galaxy-guide-11-criminal-organizations",
   "t": "Galaxy Guide 11: Criminal Organizations",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1994,
   "scope": "Setting guide — organised crime",
   "syn": "The galactic underworld after Endor: gangs, guilds, cartels and the Hutt crime empire, with black market rules, criminal havens and specialist equipment.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_Guide_11%3A_Criminal_Organizations",
   "system": "d6",
   "note": "September 1994, by Rick D. Stuart, ISBN 0874312191. Sold under West End's New Republic era banner; set about six years after Return of the Jedi.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Galaxy_Guide_11%3A_Criminal_Organizations"
  },
  {
   "id": "galaxy-guide-12-aliens-enemies-and-allies",
   "t": "Galaxy Guide 12: Aliens - Enemies and Allies",
   "line": "weg-gg",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Species compendium",
   "syn": "Over thirty more sentient species with biology, culture and statistics, written by eight contributors, mixing film aliens with new creations.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_Guide_12:_Aliens_%E2%80%94_Enemies_and_Allies",
   "system": "d6",
   "note": "The last Galaxy Guide. 94 pages, ISBN 0874312639. Year: Wookieepedia gives September 1995 and Open Library December 1995; Wikipedia's 1993 appears to be an error."
  },
  {
   "id": "death-star-technical-companion",
   "t": "Death Star Technical Companion",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1991,
   "scope": "Location guide — Death Star",
   "syn": "Deck-by-deck treatment of the first Death Star, with crew, weaponry, hangar and trench maps, and extracts from Tarkin's construction reports.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Death_Star_Technical_Companion",
   "system": "d6",
   "note": "96 pages, October 1991. A second edition was also published; this is the first edition.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "planets-of-the-galaxy-volume-one",
   "t": "Planets of the Galaxy, Volume One",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1991,
   "scope": "World guide — ten planets",
   "syn": "Ten unmapped worlds detailed for play - Baralou, Celanon, Essowyn, Garnib, Gorsh, Isen IV, Joralla, Mutanda, Rordak and Veron - plus a planet generation system.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Planets_of_the_Galaxy,_Volume_One",
   "system": "d6",
   "note": "June 1991, by Grant S. Boucher, Julie Boucher and Bill Smith, 80 pages, ISBN 0874311217."
  },
  {
   "id": "heir-to-the-empire-sourcebook",
   "t": "Heir to the Empire Sourcebook",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1992,
   "scope": "Novel companion — Heir to the Empire",
   "syn": "Game material for Timothy Zahn's first Thrawn novel: New Republic and Imperial forces, Thrawn's fleet, plus the aliens, worlds, droids and starships it introduced.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Heir_to_the_Empire_Sourcebook",
   "system": "d6",
   "note": "July 1992, by Bill Slavicsek, ISBN 0874311799. Later superseded by The Thrawn Trilogy Sourcebook, which folds it into a single Second Edition volume.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Heir_to_the_Empire_Sourcebook"
  },
  {
   "id": "planets-of-the-galaxy-volume-two",
   "t": "Planets of the Galaxy, Volume Two",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1992,
   "scope": "World guide — eight planets",
   "syn": "A second set of eight worlds for the Roleplaying Game, written for campaigns set roughly two years after the Battle of Endor.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Planets_of_the_Galaxy,_Volume_Two",
   "system": "d6",
   "note": "June 1992, by John Terra, ISBN 0874311802. The count of eight planets comes from the Wikipedia article on the volume; Wookieepedia does not list them.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Planets_of_the_Galaxy,_Volume_Two"
  },
  {
   "id": "dark-empire-sourcebook",
   "t": "Dark Empire Sourcebook",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Comics companion — Dark Empire era",
   "syn": "A guide to the Dark Empire comics: the reborn Emperor's campaign, New Republic history, an essay on the Force, and statistics for its people, ships and worlds.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Dark_Empire_Sourcebook",
   "system": "d6",
   "note": "June 1993, by Michael Allen Horne (with Carol Hutchings), 126-133 pages depending on source, ISBN 0874311942. Covers the Veitch and Kennedy comic series, not a planet or sector.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://www.starwarstimeline.net/Newrepublic.htm"
  },
  {
   "id": "han-solo-and-the-corporate-sector-sourcebook",
   "t": "Han Solo and the Corporate Sector Sourcebook",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Sector guide — Corporate Sector",
   "syn": "Sector guide to the Corporate Sector Authority drawn from Brian Daley's Han Solo novels, with its worlds, security forces and company law.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Han_Solo_and_the_Corporate_Sector_Sourcebook",
   "system": "d6",
   "note": "Published November 1993, by Michael Allen Horne.",
   "eras": [
    "Rise of the Empire"
   ],
   "erasrc": "https://youtini.com/media/han-solo-and-the-corporate-sector-sourcebook"
  },
  {
   "id": "planets-of-the-galaxy-volume-three",
   "t": "Planets of the Galaxy, Volume Three",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Sector guide — Elrood sector",
   "syn": "The Elrood sector, a backwater away from the main fighting of the Civil War but not from the Empire, with worlds including Kidron, Merisee and Derilyn.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Planets_of_the_Galaxy,_Volume_Three",
   "system": "d6",
   "note": "1993, by John Terra, ISBN 0874311969. The series ran to exactly three volumes; all three were revised and collected as The Star Wars Planets Collection (West End Games, late 1994) for the Second Edition rules."
  },
  {
   "id": "the-star-wars-planets-collection",
   "t": "The Star Wars Planets Collection",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1994,
   "scope": "World compendium",
   "syn": "Two dozen campaign worlds in one 256-page volume, from the trading hub of Celanon to the mining centre on Gacerian.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Star_Wars_Planets_Collection",
   "system": "d6",
   "note": "Compilation: reprints Planets of the Galaxy Volumes One, Two and Three. Published October/November 1994."
  },
  {
   "id": "flashpoint-brak-sector",
   "t": "Flashpoint! Brak Sector",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Sector guide — Brak sector",
   "syn": "Sector guide to Brak, a former mining sector used as an Imperial Navy staging area for Outer Rim operations, where Rebel forces have begun making real gains.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/flashpoint-brak-sector",
   "system": "d6",
   "note": "ISBN 0874312531; some bookseller listings misdate it to 1999.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "goroth-slave-of-the-empire",
   "t": "Goroth: Slave of the Empire",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1995,
   "scope": "World guide — Goroth",
   "syn": "World book for Goroth, a trade world ruined four thousand years ago by the Scouring and fought over again for its hyperbaride deposits.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/goroth-slave-to-the-empire",
   "system": "d6",
   "note": "By Nigel D. Findley, ISBN 0874312507. Some retailers list it as Goroth: Slave to the Empire; Open Library and AbeBooks both give Slave of the Empire."
  },
  {
   "id": "platt-s-starport-guide",
   "t": "Platt's Starport Guide",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Location guide — starports",
   "syn": "Seven starports as described by the smuggler Platt Okeefe, each with maps, port procedures, local characters and hooks, plus Imperial regulations.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/platts-starport-guide",
   "system": "d6",
   "note": "160 pages, February 1995, by Peter Schweighofer.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "the-darkstryder-campaign",
   "t": "The DarkStryder Campaign",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Campaign boxed set — Kathol sector",
   "syn": "Boxed campaign sending the corvette FarStar into the Kathol sector after Moff Sarne, with a 96-page campaign book and six linked adventures.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/darkstryder-campaign",
   "system": "d6",
   "note": "Boxed set, not a single book; the campaign book includes a story by Timothy Zahn. First of four DarkStryder releases.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://www.starwarstimeline.net/Newrepublic.htm"
  },
  {
   "id": "shadows-of-the-empire-planets-guide",
   "t": "Shadows of the Empire Planets Guide",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1996,
   "scope": "World compendium — Shadows of the Empire",
   "syn": "The worlds of the Shadows of the Empire story — Rodia, Bothawui, Kothlis, the Vergesso Asteroids — with geography, politics and adventures.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Shadows_of_the_Empire_Planets_Guide",
   "system": "d6",
   "note": "96 pages; sometimes catalogued as Shadows of the Empire Planets Collection. Distinct from the Shadows of the Empire Sourcebook.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Shadows_of_the_Empire_Planets_Guide"
  },
  {
   "id": "shadows-of-the-empire-sourcebook",
   "t": "Shadows of the Empire Sourcebook",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Novel companion — Black Sun and the Shadows story",
   "syn": "Companion to the Shadows of the Empire novel, with ten chapters on the Alliance, the Empire, Prince Xizor's Black Sun, and the story's worlds, species and ships.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Shadows_of_the_Empire_Sourcebook",
   "system": "d6",
   "note": "June 1996, by Peter M. Schweighofer, 127 pages, ISBN 0874312817. Title collision risk: West End Games also published a separate Shadows of the Empire Planets Guide in 1996, a short four-world guide; this entry is the full sourcebook.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "the-kathol-outback",
   "t": "The Kathol Outback",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Campaign supplement — Kathol Outback",
   "syn": "Second DarkStryder release: background on the Kathol Outback plus five adventures continuing the FarStar's pursuit of Moff Sarne.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/the-kathol-outback",
   "system": "d6",
   "note": "Product code 40118. Carries The DarkStryder Campaign as a line prefix on the cover.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://www.starwarstimeline.net/Newrepublic.htm"
  },
  {
   "id": "the-kathol-rift",
   "t": "The Kathol Rift",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Campaign supplement — Kathol Rift",
   "syn": "Third DarkStryder release, describing the particle storms and grim history of the Kathol Rift and adding five adventures closing on Sarne.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/the-kathol-rift",
   "system": "d6",
   "note": "96 pages, product code 40121. Carries The DarkStryder Campaign as a line prefix on the cover.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://www.starwarstimeline.net/Newrepublic.htm"
  },
  {
   "id": "the-thrawn-trilogy-sourcebook",
   "t": "The Thrawn Trilogy Sourcebook",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Novel companion — the Thrawn trilogy, collected",
   "syn": "The three Zahn novels in one Second Edition volume: characters, aliens, creatures, worlds, vehicles and starships from Heir, Dark Force Rising and The Last Command.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Thrawn_Trilogy_Sourcebook",
   "system": "d6",
   "note": "April 1996, by Bill Slavicsek and Eric S. Trautmann, ISBN 0874312809. Consolidates and updates the Heir to the Empire, Dark Force Rising and The Last Command Sourcebooks, so it overlaps the 1992 Heir volume.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/The_Thrawn_Trilogy_Sourcebook"
  },
  {
   "id": "the-truce-at-bakura-sourcebook",
   "t": "The Truce at Bakura Sourcebook",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Novel companion — Bakura and the Ssi-ruuvi invasion",
   "syn": "Companion to Kathy Tyers' novel, covering Bakura and the Ssi-ruuvi threat with new detail on the aftermath of Endor, plus creatures, ships, droids and gear.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Truce_at_Bakura_Sourcebook",
   "system": "d6",
   "note": "February 1996, by Kathy Tyers and Eric S. Trautmann, 152 pages, ISBN 0874312566. Includes original short fiction alongside the game material.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "lords-of-the-expanse",
   "t": "Lords of the Expanse",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Sector boxed set — Tapani sector",
   "syn": "Boxed guide to the Tapani sector and its noble houses, with sector, gamemaster and campaign books, templates, a poster map and character cards.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Lords_of_the_Expanse",
   "system": "d6",
   "note": "Boxed set rather than a single book.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/Lords_of_the_Expanse"
  },
  {
   "id": "no-disintegrations-west-end-games",
   "t": "No Disintegrations (West End Games)",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Bounty hunter sourcebook",
   "syn": "West End's 95-page bounty hunter supplement, published under the cover line Adventures for Bounty Hunters, with five bounty-hunting adventures for hunter-led campaigns.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/no-disintegrations",
   "system": "d6",
   "note": "Five bounty-hunting adventures, 95 pages, ISBN 0874312965, product code 40151. Fantasy Flight published an unrelated Edge of the Empire bounty hunter career sourcebook called No Disintegrations on 2 February 2017."
  },
  {
   "id": "operation-elrood",
   "t": "Operation: Elrood",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Sector guide — Elrood sector",
   "syn": "Elrood sector campaign book: pirate raids, corporate rivalry, a missing Rebel agent and an Imperial fortress world at the end of the trail.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/operation-elrood",
   "system": "d6",
   "note": "By John Beyer, ISBN 0874312914, product code 40132. Year disputed: Open Library and the AbeBooks main listing give 1997; youtini gives December 1996, an AbeBooks seller notes copyright 1996, and the Wikipedia line list 1996. The title is also the name of an in-universe Imperial military action."
  },
  {
   "id": "secrets-of-the-sisar-run",
   "t": "Secrets of the Sisar Run",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Region guide — the Sisar Run",
   "syn": "Smuggler campaign along the Sisar Run, where a cargo route too profitable to refuse runs straight through the region's criminal syndicate.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/secrets-of-the-sisar-run",
   "system": "d6",
   "note": "96 pages, ISBN 0874312906. Part of West End's Shadows of the Empire material."
  },
  {
   "id": "the-black-sands-of-socorro",
   "t": "The Black Sands of Socorro",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1997,
   "scope": "World guide — Socorro",
   "syn": "World book for Socorro, its Doaba Badlands and the Black Bha'lir smuggling coalition, with local creatures, economy, gear and swoop sports.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/black-sands-of-socorro",
   "system": "d6",
   "note": "ISBN 0874315034.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "the-player-s-guide-to-tapani",
   "t": "The Player's Guide to Tapani",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Sector player's guide — Tapani sector",
   "syn": "Player-facing companion to the Tapani sector: a gazetteer of its homeworlds, essays on its alien species, and over thirty local templates.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/players-guide-to-tapani",
   "system": "d6",
   "note": "Companion volume to the Lords of the Expanse boxed set. Product code 40155, ISBN 0874315057.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/Lords_of_the_Expanse"
  },
  {
   "id": "wretched-hives-of-scum-villainy",
   "t": "Wretched Hives of Scum & Villainy",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Location guide — fringe establishments",
   "syn": "Eight fringe establishments described by Cohden K'Reye, from the Ace of Sabres casino resort to Exovar's Emporium and the Falling Star Saloon.",
   "cont": "legends",
   "src": "https://www.abebooks.com/9780874315004/Wretched-Hives-Scum-Villainy-087431500X/plp",
   "system": "d6",
   "note": "116 pages, by Paul Danner, ISBN 087431500X. The wiki article title uses an ampersand, matching the cover; some ISBN listings spell out 'and'.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "alien-encounters",
   "t": "Alien Encounters",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1998,
   "scope": "Species compendium",
   "syn": "A compendium of 135 species previously detailed across West End's own books, with statistics, indices and rules for building new ones.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Alien_Encounters",
   "system": "d6",
   "note": "Not a Wizards of the Coast book: West End Games, June 1998, d6, 184 pages, ISBN 087431514X, by Paul Sudlow. Its species were first written up in other West End titles, which drew in turn on the novels, comics, adventures and the Official Star Wars Adventure Journal. No WotC or Fantasy Flight book of this title exists; the nearest WotC equivalents are Alien Anthology (2001) and Ultimate Alien Anthology (2003). West End also ran an Alien Encounters article series in the Adventure Journal, which is a separate thing."
  },
  {
   "id": "hideouts-strongholds",
   "t": "Hideouts & Strongholds",
   "line": "weg-world",
   "pub": "West End Games",
   "year": 1998,
   "scope": "Location compendium — bases",
   "syn": "Over twenty bases from jungle hideouts to orbital battlestations, each with maps, floor plans, history, defences and resident characters.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/hideouts-strongholds",
   "system": "d6",
   "note": "144 pages, ISBN 0874315131; includes rules for modifying an existing base or building a new one."
  },
  {
   "id": "imperial-sourcebook",
   "t": "Imperial Sourcebook",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Faction sourcebook — Galactic Empire",
   "syn": "The Empire from the inside: COMPNOR, Imperial Intelligence, fleet and army organisation, and the ships, vehicles and units that enforce its rule.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Imperial_Sourcebook",
   "system": "d6",
   "note": "144 pages. First printing October 1989, softcover November 1991, second edition June 1994; one Wikipedia list says 1988.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "the-rebel-alliance-sourcebook",
   "t": "The Rebel Alliance Sourcebook",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1990,
   "scope": "Faction sourcebook — Rebel Alliance",
   "syn": "The Alliance from the inside: its history, command structure, intelligence arm, starfighter and ground forces, and how a working cell is run.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Rebel_Alliance_Sourcebook",
   "system": "d6",
   "note": "144 pages; hardcover first edition June 1990, revised printing October 1990, second edition revised by Peter M. Schweighofer in early 1994. Eleven chapters covering Alliance history, organisation, intelligence, starships and starfighters, ground combat, droids, bases, support services and recruitment.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "cracken-s-rebel-field-guide",
   "t": "Cracken's Rebel Field Guide",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1991,
   "scope": "Equipment catalogue — Rebel Alliance",
   "syn": "Alliance equipment catalogued as General Airen Cracken's field notes: weapons, computers, prosthetics, vehicles and the art of jury-rigging.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Cracken%27s_Rebel_Field_Guide_(sourcebook)",
   "system": "d6",
   "note": "The title is also that of an in-universe document; this is the 80-page 1991 West End Games supplement."
  },
  {
   "id": "dark-force-rising-sourcebook",
   "t": "Dark Force Rising Sourcebook",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1992,
   "scope": "Novel companion — Dark Force Rising",
   "syn": "Game treatment of Zahn's second Thrawn novel, with statistics for its characters, aliens, worlds and starships and notes on the Katana fleet.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Dark_Force_Rising_Sourcebook",
   "system": "d6",
   "note": "Distinct from the novel Dark Force Rising; later collected into The Thrawn Trilogy Sourcebook.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/Dark_Force_Rising_Sourcebook"
  },
  {
   "id": "the-movie-trilogy-sourcebook",
   "t": "The Movie Trilogy Sourcebook",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Era sourcebook — original trilogy",
   "syn": "The three original films in one second-edition volume, consolidating and updating the material from the trilogy Galaxy Guides.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/The_Movie_Trilogy_Sourcebook",
   "system": "d6",
   "note": "Consolidates Galaxy Guides 1, 3 and 5; superseded in 1997 by the Special Edition version. Published September 1993.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "wanted-by-cracken",
   "t": "Wanted by Cracken",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1993,
   "scope": "NPC compendium — wanted criminals",
   "syn": "Over fifty criminals wanted by the New Republic — Imperial officers, bounty hunters, smugglers and rogue droids — with statistics and bounties.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Wanted_by_Cracken_(sourcebook)",
   "system": "d6",
   "note": "96 pages. The title is also that of an in-universe document; this is the West End Games book.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://www.starwarstimeline.net/Newrepublic.htm"
  },
  {
   "id": "cracken-s-rebel-operatives",
   "t": "Cracken's Rebel Operatives",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1994,
   "scope": "NPC compendium — Rebel agents",
   "syn": "Profiles of Alliance saboteurs, spies, contacts and informants, each with a biography and game statistics, presented as Cracken's own files.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Cracken%27s_Rebel_Operatives",
   "system": "d6",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "creatures-of-the-galaxy",
   "t": "Creatures of the Galaxy",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1994,
   "scope": "Bestiary",
   "syn": "More than sixty new creatures with illustrations, habitats and behaviour notes, plus the short story A Necessary Evil by Chuck Truett.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Creatures_of_the_Galaxy",
   "system": "d6",
   "note": "94 pages, June 1994."
  },
  {
   "id": "the-last-command-sourcebook",
   "t": "The Last Command Sourcebook",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1994,
   "scope": "Novel companion — The Last Command",
   "syn": "Game treatment of the last Thrawn novel, covering Mount Tantiss, the clone crisis and the characters and ships of the closing campaign.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/The_Last_Command_Sourcebook",
   "system": "d6",
   "note": "Published March 1994. Distinct from the novel The Last Command; later collected into The Thrawn Trilogy Sourcebook.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/The_Last_Command_Sourcebook"
  },
  {
   "id": "alliance-intelligence-reports",
   "t": "Alliance Intelligence Reports",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Threat compendium",
   "syn": "Alliance datafiles on non-Imperial threats two years after Yavin: bounty hunter teams, corporations, pirates and independent operators.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Alliance_Intelligence_Reports",
   "system": "d6",
   "note": "95 pages. Some product lists render the title in the singular, Alliance Intelligence Report.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/Alliance_Intelligence_Reports"
  },
  {
   "id": "galladinium-s-fantastic-technology",
   "t": "Galladinium's Fantastic Technology",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Equipment catalogue",
   "syn": "Adventuring gear from Abyssin grafting patches to Verpine shatter guns, with weapons, micro-electronics, survival kit, droids and medical supplies.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/galladinium-s-fantastic-technology",
   "system": "d6",
   "note": "96 pages. Also catalogued as Galladinium's Fantastic Technology: Guns and Gear."
  },
  {
   "id": "heroes-rogues",
   "t": "Heroes & Rogues",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Character templates and NPCs",
   "syn": "Over sixty player templates and forty-three gamemaster characters, with background-building guidance and the line's first rules for Imperial characters.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Heroes_%26_Rogues",
   "system": "d6",
   "note": "128 pages."
  },
  {
   "id": "endgame",
   "t": "Endgame",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Campaign supplement — DarkStryder finale",
   "syn": "The DarkStryder campaign's conclusion: Moff Sarne's hidden base, the origin of the Kathol Rift and the truth about the DarkStryder technology.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/darkstryder-endgame",
   "system": "d6",
   "note": "Fourth and final DarkStryder release, by Timothy O'Brien, George R. Strayton and Eric S. Trautmann, 128 pages, ISBN 0874312876. Retailers list it as DarkStryder Endgame.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://www.starwarstimeline.net/Newrepublic.htm"
  },
  {
   "id": "tales-of-the-jedi-companion",
   "t": "Tales of the Jedi Companion",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Era sourcebook — Old Republic",
   "syn": "The Tales of the Jedi era in game terms: Sith lore, an expanded Force power list, campaign guidance and an adventure set in the ancient wars.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Tales_of_the_Jedi_Companion",
   "system": "d6",
   "note": "Published November 1996; covers the first three Tales of the Jedi comic arcs.",
   "eras": [
    "The Old Republic"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/Tales_of_the_Jedi_Companion"
  },
  {
   "id": "the-jedi-academy-sourcebook",
   "t": "The Jedi Academy Sourcebook",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Novel companion — Jedi Academy trilogy",
   "syn": "Kevin J. Anderson's Jedi Academy trilogy in game terms, covering the praxeum on Yavin 4, the Maw Installation and the Sun Crusher.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/The_Jedi_Academy_Sourcebook",
   "system": "d6",
   "note": "Unrelated to Wizards of the Coast's Jedi Academy Training Manual.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://www.starwarstimeline.net/Newrepublic.htm"
  },
  {
   "id": "cracken-s-threat-dossier",
   "t": "Cracken's Threat Dossier",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Novel companion compendium",
   "syn": "A New Republic Intelligence dossier summarising seven novels of the era and the characters, groups and situations each one introduced.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Cracken%27s_Threat_Dossier",
   "system": "d6",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://www.starwarstimeline.net/Newrepublic.htm"
  },
  {
   "id": "cynabar-s-fantastic-technology-droids",
   "t": "Cynabar's Fantastic Technology: Droids",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Droid compendium",
   "syn": "Droids from astromechs to combat units, with a construction system, guidance on playing droid characters and a datalog of existing models.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/cynabar-s-fantastic-technology-droids-14396",
   "system": "d6",
   "note": "Published April 1997."
  },
  {
   "id": "gundark-s-fantastic-technology-personal-gear",
   "t": "Gundark's Fantastic Technology: Personal Gear",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Equipment catalogue",
   "syn": "An arms dealer's catalogue of personal gear: weapons, armour, explosives, security devices, communications kit and assorted specialty items.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/gundarks-fantastic-technology",
   "system": "d6",
   "note": "Dated September 1997 (ISBN 0874315050, WEG 40158). Credited to Jen Seiden and others, not Jon Seiden."
  },
  {
   "id": "pirates-privateers",
   "t": "Pirates & Privateers",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Faction sourcebook — pirates and privateers",
   "syn": "128 pages on pirates and privateers, with templates, ship modification rules, raiding guidance and three ports of call including StarForge Station.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/pirates-and-privateers",
   "system": "d6",
   "note": "Published January 1997; catalogued by some sellers as Pirates and Privateers."
  },
  {
   "id": "platt-s-smugglers-guide",
   "t": "Platt's Smugglers Guide",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Smuggler sourcebook",
   "syn": "Platt Okeefe on the smuggling trade: eighteen templates, employers and rivals, two freighter deck plans and thirty-two die-cut gear and character cards.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/platt-s-smugglers-guide",
   "system": "d6",
   "note": "Dated 1997; product code 40141, ISBN 0874315085. Some sellers render the title Platt's Smuggler's Guide."
  },
  {
   "id": "rules-of-engagement-the-rebel-specforce-hand",
   "t": "Rules of Engagement: The Rebel SpecForce Handbook",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Faction sourcebook — Rebel SpecForce",
   "syn": "West End's handbook for the Rebel Alliance's SpecForce special operations branch, sold under the short cover title Rules of Engagement.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/rules-of-engagement",
   "system": "d6",
   "note": "Product code 40113, ISBN 0874315018.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "stock-ships",
   "t": "Stock Ships",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Starship compendium",
   "syn": "Fourteen stock vessels from light freighters to luxury yachts, each with an essay, statistics, deck plans, sample modifications and ship cards.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/stock-ships",
   "system": "d6",
   "note": "72 pages, ISBN 0874315093. Distinct from West End's Shatterzone book of the same name."
  },
  {
   "id": "the-star-wars-trilogy-sourcebook-special-edi",
   "t": "The Star Wars Trilogy Sourcebook, Special Edition",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Era sourcebook — original trilogy",
   "syn": "Revises and expands The Star Wars Sourcebook and The Movie Trilogy Sourcebook for the 1997 Special Editions, with statistics for its locations, characters, weapons and vehicles.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Star_Wars_Trilogy_Sourcebook,_Special_Edition",
   "system": "d6",
   "note": "Reprints and updates material from The Star Wars Sourcebook and The Movie Trilogy Sourcebook; some lists punctuate the title with a dash.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/Star_Wars_Trilogy_Sourcebook,_Special_Edition"
  },
  {
   "id": "the-far-orbit-project",
   "t": "The Far Orbit Project",
   "line": "weg-camp",
   "pub": "West End Games",
   "year": 1998,
   "scope": "Campaign supplement — Rebel privateers",
   "syn": "Campaign following the Rebel privateer Far Orbit on raids into the Empire's Core Worlds, built as the first supplement to Pirates & Privateers.",
   "cont": "legends",
   "src": "https://www.dragonstrove.com/products/far-orbit-project",
   "system": "d6",
   "note": "Full title given by Open Library as The Far Orbit Project: A Star Wars Pirates & Privateers Supplement, ISBN 0874315158.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/The_Far_Orbit_Project"
  },
  {
   "id": "battle-for-the-golden-sun",
   "t": "Battle for the Golden Sun",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1988,
   "scope": "Adventure module",
   "syn": "Six episodes on the water world Sedri, tracing a missing dignitary and the mystery of the Golden Sun in the caves beneath the planet's seas.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Battle_for_the_Golden_Sun",
   "system": "d6",
   "note": "November 1988, 40 pages, by Douglas Kaufman. The title names an in-universe phenomenon on Sedri, not a ship or a person, so there is no competing article."
  },
  {
   "id": "strike-force-shantipole",
   "t": "Strike Force: Shantipole",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1988,
   "scope": "Adventure module",
   "syn": "The characters carry a message to Commander Ackbar's hidden asteroid research base and must get the B-wing prototypes out before the Empire takes them.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Strike_Force:_Shantipole",
   "system": "d6",
   "note": "Title collision: Shantipole is also the in-universe name of the asteroid and of the B-wing development project. This is the 32-page 1988 West End adventure by Ken Rolston and Steve Gilbert."
  },
  {
   "id": "tatooine-manhunt",
   "t": "Tatooine Manhunt",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1988,
   "scope": "Adventure module",
   "syn": "Rebel operatives race rival bounty hunters across Tatooine to reach the retired war hero Adar Tallon before the Empire does.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Tatooine_Manhunt",
   "system": "d6",
   "note": "32 pages, by Bill Slavicsek and Daniel Greenberg. Reprinted, updated for second edition, in Classic Adventures: Volume Three.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "the-star-wars-campaign-pack",
   "t": "The Star Wars Campaign Pack",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1988,
   "scope": "Adventure anthology",
   "syn": "Gamemaster accessory built around the Rebel starship Long Shot: five playable scenarios, floor plans, a Star Warriors combat scenario and a gamemaster screen.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Star_Wars_Campaign_Pack",
   "system": "d6",
   "note": "Sold as a gamemaster accessory rather than a numbered adventure, but the bulk of it is playable scenarios. The Long Shot material was later revised for second edition in Classic Campaigns."
  },
  {
   "id": "crisis-on-cloud-city",
   "t": "Crisis on Cloud City",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Adventure module",
   "syn": "A murder investigation on Cloud City that picks up the threads of Starfall, packaged with a sabacc card deck and rules for playing it.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Crisis_on_Cloud_City",
   "system": "d6",
   "note": "Boxed set; adventure by Christopher Kubasik, sabacc game by Michael Stern, Douglas Kaufman and Greg Gorden. Distinct from Trouble on Cloud City, which is a different work."
  },
  {
   "id": "otherspace",
   "t": "Otherspace",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Adventure module",
   "syn": "A hyperdrive failure strands the characters in otherspace, home of the alien Charon, and they must board the flagship Desolate to find a way back.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Otherspace_(adventure)",
   "system": "d6",
   "note": "1989, by Bill Slavicsek. Named for the in-universe realm.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/Otherspace_(adventure)"
  },
  {
   "id": "otherspace-ii-invasion",
   "t": "Otherspace II: Invasion",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Adventure module",
   "syn": "Sequel to Otherspace: the Charon have crash-landed on the Rebel safe world Stronghold, and the characters must organise the planet's defence.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Otherspace_II:_Invasion",
   "system": "d6",
   "note": "Six episodes, by Douglas Kaufman. Wookieepedia and Wikipedia's product list both date it 1989.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/Otherspace_(adventure)"
  },
  {
   "id": "riders-of-the-maelstrom",
   "t": "Riders of the Maelstrom",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Adventure module",
   "syn": "Pirates in the Maelstrom nebula hijack the cruise liner Kuari Princess to crash it into a rival gang's base, and a Rebel team has to stop them.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars:_The_Roleplaying_Game",
   "system": "d6",
   "note": "The 1989 date rests on Wikipedia's product list alone. The Riders hijacked the Kuari Princess, disabled its navigation and set it to collide with Oasis, base of rival pirate Rodin Higron."
  },
  {
   "id": "scavenger-hunt",
   "t": "Scavenger Hunt",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Adventure module",
   "syn": "Rebel agents chase datapacks the Empire seized from the destroyed base on Dankayo, bargaining with Squibs and fighting Ugors amid Death Star wreckage.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Scavenger_Hunt",
   "system": "d6",
   "note": "1989, 40 pages, by Brad Freeman. Release month uncertain: the Archivum mirror's infobox gives June 1989 while its article text says January 1989. The datapacks were taken by the Empire from the wrecked Rebel base on Dankayo; the hunt runs through Squib traders, hostile Ugors and Death Star debris to an Imperial transport, the Elusive, bound for Coronar.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.fandom.com/wiki/Scavenger_Hunt"
  },
  {
   "id": "starfall",
   "t": "Starfall",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1989,
   "scope": "Adventure module",
   "syn": "The characters start as Rebel prisoners aboard an Imperial Star Destroyer and must escape with an Alliance engineer when the ship comes under attack.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Starfall_(Star_Wars:_The_Roleplaying_Game)",
   "system": "d6",
   "note": "Starfall is also a canon corvette. This is the 40-page 1989 West End adventure by Rob Jenkins and Michael Stern. Its plot is continued by Crisis on Cloud City."
  },
  {
   "id": "black-ice",
   "t": "Black Ice",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1990,
   "scope": "Adventure module",
   "syn": "Rebels try to take the Black Ice, a 7,800-metre Imperial fuel hauler, in six episodes with deck plans and a Star Warriors mini-campaign.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Black_Ice_(adventure)",
   "system": "d6",
   "note": "Title collision: Black Ice is the in-universe vessel the module is named for, and Wookieepedia disambiguates the book as Black Ice (adventure). 1990, by Paul Murphy and Bill Slavicsek.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Black_Ice_(adventure)"
  },
  {
   "id": "death-in-the-undercity",
   "t": "Death in the Undercity",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1990,
   "scope": "Adventure module",
   "syn": "Rebel agents investigate sabotage in a Quarren settlement on Mon Calamari and try to keep two species from going to war over it.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Death_in_the_Undercity",
   "system": "d6",
   "note": "June 1990, by Michael Nystul; includes pre-generated characters and Quarren background. Reprinted in Classic Adventures: Volume Three.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "jedi-s-honor",
   "t": "Jedi's Honor",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1990,
   "scope": "Solitaire gamebook",
   "syn": "Troy Denning's solitaire gamebook: Luke, scouting an asteroid belt for a new Rebel base, meets a Jedi's son who favours passive resistance.",
   "cont": "legends",
   "src": "https://gamebooks.org/swsolo.htm",
   "system": "d6",
   "note": "Troy Denning, illustrated by Francis Mao; ISBN 0-87431-111-X.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://gamebooks.org/swsolo.htm"
  },
  {
   "id": "scoundrel-s-luck",
   "t": "Scoundrel's Luck",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1990,
   "scope": "Solitaire gamebook",
   "syn": "A dice-free solitaire gamebook by Troy Denning: Han Solo's trip to a casino is cut short when Princess Leia is abducted.",
   "cont": "legends",
   "src": "https://gamebooks.org/swsolo.htm",
   "system": "d6",
   "note": "Troy Denning, illustrated by Francis Mao; ISBN 0-87431-112-9.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://gamebooks.org/swsolo.htm"
  },
  {
   "id": "the-game-chambers-of-questal",
   "t": "The Game Chambers of Questal",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1990,
   "scope": "Adventure module",
   "syn": "Rebel heroes trace a missing agent, Tiree, to Questal, where he sought a rumoured superweapon, and must escape a deadly amusement park run by an Imperial Moff.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars:_The_Roleplaying_Game",
   "system": "d6",
   "note": "Youtini gives June 1990 and credits Robert Kern. Reprinted in Classic Adventures: Volume Five (1998) per youtini and Wikipedia's Starfall article."
  },
  {
   "id": "the-isis-coordinates",
   "t": "The Isis Coordinates",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1990,
   "scope": "Adventure module",
   "syn": "An Imperial Survey Corps ship finds a hidden Rebel factory world, and in six episodes the characters must stop its crew reporting the planet's coordinates.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/The_Isis_Coordinates",
   "system": "d6",
   "note": "1990, by Christopher Kubasik. Isis is the in-universe system whose coordinates are at stake."
  },
  {
   "id": "domain-of-evil",
   "t": "Domain of Evil",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1991,
   "scope": "Adventure module",
   "syn": "Rebels stranded on the swamp world Trinta and hunted by bounty hunters face horrors drawn from their own minds and an insane Jedi in the Dark Nexus.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars:_The_Roleplaying_Game",
   "system": "d6",
   "note": "By Jim Bambra; youtini dates it June 1991."
  },
  {
   "id": "graveyard-of-alderaan",
   "t": "Graveyard of Alderaan",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1991,
   "scope": "Adventure module",
   "syn": "Four episodes in the debris of the Alderaan system, hunting the lost vessel Another Chance and the wreck of the royal palace against Imperial interference.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Graveyard_of_Alderaan",
   "system": "d6",
   "note": "The Graveyard of Alderaan is also the in-universe name for the shattered system. 64 pages, by Bill Slavicsek.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "star-wars-gamemaster-kit",
   "t": "Star Wars Gamemaster Kit",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1991,
   "scope": "Gamemaster screen with campaign adventure",
   "syn": "A gamemaster's screen for the West End roleplaying game, packaged with a campaign adventure.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars_Gamemaster_Kit",
   "system": "d6",
   "note": "Product code 40048."
  },
  {
   "id": "mission-to-lianna",
   "t": "Mission to Lianna",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1992,
   "scope": "Adventure module",
   "syn": "A courier run to a resistance cell on Lianna uncovers an Imperial cloaking-shield programme at Sienar Fleet Systems that the characters must sabotage.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Mission_to_Lianna",
   "system": "d6",
   "note": "April 1992, by Joanne E. Wyrick."
  },
  {
   "id": "planet-of-the-mists",
   "t": "Planet of the Mists",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1992,
   "scope": "Adventure module",
   "syn": "Rebel agents find an Imperial factory run by the Dark Jedi Vost Tyne and must arm the natives to drive it off before it poisons the planet for good.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars:_The_Roleplaying_Game",
   "system": "d6",
   "note": "By Nigel D. Findley; youtini dates it January 1992."
  },
  {
   "id": "the-abduction-of-crying-dawn-singer",
   "t": "The Abduction of Crying Dawn Singer",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1992,
   "scope": "Adventure module",
   "syn": "Rebel operatives have to recover the kidnapped Shashay singer Crying Dawn Singer to keep the Alliance's standing in her sector.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Abduction",
   "system": "d6",
   "note": "Retail listings (product 40053) use the full title; Wookieepedia files it as The Abduction. June 1992, by Chuck Truett; reprinted in Classic Adventures."
  },
  {
   "id": "the-politics-of-contraband",
   "t": "The Politics of Contraband",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1992,
   "scope": "Adventure anthology",
   "syn": "A set of smuggling adventures set in the early New Republic era, published in 1992 and later reprinted in the first Classic Adventures anthology.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars:_The_Roleplaying_Game",
   "system": "d6",
   "note": "Youtini dates it September 1992. Reprinted in Classic Adventures.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://youtini.com/book/the-politics-of-contraband"
  },
  {
   "id": "supernova",
   "t": "Supernova",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Adventure anthology",
   "syn": "Five linked adventures in the dying Demophon system, where the characters try to evacuate populations the Empire has written off before the star goes.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Supernova_(sourcebook)",
   "system": "d6",
   "note": "1993; includes system background alongside the adventures."
  },
  {
   "id": "twin-stars-of-kira",
   "t": "Twin Stars of Kira",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1993,
   "scope": "Adventure anthology",
   "syn": "Nine adventures along the Kira Run hyperspace route after the Empire's fall, with an astrogation chart, hidden Imperial installations, pirates and the alien Iskallons.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Twin_Stars_of_Kira_(sourcebook)",
   "system": "d6",
   "note": "96 pages, 1993. Named for the in-universe binary system.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Twin_Stars_of_Kira_(sourcebook)"
  },
  {
   "id": "classic-adventures",
   "t": "Classic Adventures",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Adventure anthology",
   "syn": "The first Classic Adventures reprint anthology: The Politics of Contraband and The Abduction of Crying Dawn Singer collected in one 120-page volume.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Classic_Adventures",
   "system": "d6",
   "note": "July 1995. Volume one carries no volume number on the title; the later books are numbered Volume Two through Volume Five.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://youtini.com/book/the-politics-of-contraband"
  },
  {
   "id": "classic-adventures-volume-two",
   "t": "Classic Adventures: Volume Two",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Adventure anthology",
   "syn": "The second Classic Adventures anthology, reprinting the earlier West End d6 adventures Graveyard of Alderaan and Domain of Evil, updated for the second edition rules.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars:_The_Roleplaying_Game",
   "system": "d6",
   "note": "Youtini gives 1 July 1995. Contents: Graveyard of Alderaan and Domain of Evil; authors Bill Slavicsek and Jim Bambra.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "classic-campaigns",
   "t": "Classic Campaigns",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1995,
   "scope": "Campaign collection",
   "syn": "Two first-edition campaigns rebuilt for second edition: the Long Shot, a Rebel space yacht, and the Bissillirus campaign against an Imperial resupply base.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Classic_Campaigns",
   "system": "d6",
   "note": "The year is unsettled: the Wookieepedia mirror gives 1995, Wikipedia's West End product list gives 1994. 1995 is used here."
  },
  {
   "id": "classic-adventures-volume-three",
   "t": "Classic Adventures: Volume Three",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1996,
   "scope": "Adventure anthology",
   "syn": "Tatooine Manhunt, Riders of the Maelstrom and Death in the Undercity, reprinted in one volume and updated for the second edition rules.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars_Classic_Adventures_Volume_Three",
   "system": "d6",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.starwarstimeline.net/EraofRebellion.htm"
  },
  {
   "id": "classic-adventures-volume-four",
   "t": "Classic Adventures: Volume Four",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Adventure anthology",
   "syn": "The fourth Classic Adventures anthology, collecting material first printed in the Star Wars Adventure Journal, including The Gree Enclave, Relic and The Kaal Connection.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars:_The_Roleplaying_Game",
   "system": "d6",
   "note": "Youtini gives 1 January 1997. Contents: eleven Adventure Journal pieces, among them Stranded, The Gree Enclave, The Kaal Connection, Relic, Counterstrike and The Pentastar Alignment."
  },
  {
   "id": "imperial-double-cross",
   "t": "Imperial Double-Cross",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Introductory solitaire adventure",
   "syn": "Introduces roleplaying through a short story, brief rules and a solitaire adventure about a restless 14-year-old on a trading world.",
   "cont": "legends",
   "src": "https://gamebooks.org/swsolo.htm",
   "system": "d6",
   "note": "Peter Schweighofer; ISBN 0-87431-502-6."
  },
  {
   "id": "instant-adventures",
   "t": "Instant Adventures",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Adventure anthology",
   "syn": "Nine short scenarios, each playable in an afternoon, with 32 full-colour cards for the ships, vehicles and characters the scenarios use.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars_Instant_Adventures",
   "system": "d6",
   "note": "Wikipedia's article says 1997 and its product list 1996; 1997 is used here. 64 pages, six credited authors."
  },
  {
   "id": "mos-eisley-adventure-set",
   "t": "Mos Eisley Adventure Set",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Boxed adventure set",
   "syn": "Covers the hazards and opportunities of Mos Eisley, with adventures, characters and locations, plus a colour map and miniatures.",
   "cont": "legends",
   "src": "https://youtini.com/book/mos-eisley-adventure-set",
   "system": "d6",
   "note": "Released 1 April 1997, 32 pages."
  },
  {
   "id": "tapani-sector-instant-adventures",
   "t": "Tapani Sector Instant Adventures",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1997,
   "scope": "Adventure anthology",
   "syn": "Five short Instant Adventures-format scenarios set in the Tapani sector, among them The Mecetti File, The Bacta Heist and The Event of the Season.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars:_The_Roleplaying_Game",
   "system": "d6",
   "note": "Youtini gives 1 June 1997. Scenarios: The Mecetti File, The Bacta Heist, Lost Destiny, Blood Inheritance, The Event of the Season; authors David Ackerman-Gray, James L. Cambias, Chris Doyle, Anthony P. Russo, Lester Smith."
  },
  {
   "id": "classic-adventures-volume-five",
   "t": "Classic Adventures: Volume Five",
   "line": "weg-adv",
   "pub": "West End Games",
   "year": 1998,
   "scope": "Adventure anthology",
   "syn": "The fifth Classic Adventures anthology, reprinting the earlier West End d6 adventures Starfall, Strike Force: Shantipole and The Game Chambers of Questal.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars:_The_Roleplaying_Game",
   "system": "d6",
   "note": "Youtini gives 1 January 1998. Contents: Starfall, Strike Force: Shantipole, The Game Chambers of Questal. Wikipedia's list shows no later Classic Adventures volume."
  },
  {
   "id": "star-wars-roleplaying-game-core-rulebook",
   "t": "Star Wars Roleplaying Game Core Rulebook",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2000,
   "scope": "Core rulebook",
   "syn": "The first d20 Star Wars core rules, covering character creation, skills, combat and the Force, plus the introductory adventure Shadows of Coruscant.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Star_Wars_Roleplaying_Game_Core_Rulebook",
   "system": "d20",
   "note": "Published 22 November 2000, 288 pages, ISBN 9780786917938. Superseded by the 2002 Revised Core Rulebook."
  },
  {
   "id": "star-wars-invasion-of-theed-adventure-game",
   "t": "Star Wars: Invasion of Theed Adventure Game",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2000,
   "scope": "Boxed introductory game — Naboo",
   "syn": "A boxed entry point to the d20 game: cut-down rules and an adventure set during the Trade Federation occupation of Theed on Naboo.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Invasion_of_Theed_Adventure_Game",
   "system": "d20",
   "note": "A boxed set rather than a book: a rulebook, an adventure, character record sheets, character markers and a Hasbro Rorworr figure. Released 22 November 2000, by Bill Slavicsek.",
   "eras": [
    "Rise of the Empire"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Star_Wars:_Invasion_of_Theed_Adventure_Game"
  },
  {
   "id": "alien-anthology",
   "t": "Alien Anthology",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2001,
   "scope": "Species compendium",
   "syn": "Around 80 alien species and 40 creatures with statistics, homeworlds and culture notes, plus species feats and prestige classes for playing them.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Alien_Anthology",
   "system": "d20",
   "note": "October 2001, 128 pages, ISBN 0786926635, by Steve Miller and Owen K.C. Stephens. A separate book from the 2003 Ultimate Alien Anthology, which supersedes it. Also distinct from West End Games' Alien Encounters (1998)."
  },
  {
   "id": "living-force-campaign-guide",
   "t": "Living Force Campaign Guide",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2001,
   "scope": "Campaign setting — the Cularin system",
   "syn": "Guide to the Cularin system for the RPGA Living Force organised-play campaign: its worlds, native species, power groups and the Almas Academy.",
   "cont": "legends",
   "src": "https://www.jedipedia.net/wiki/Living_Force_Campaign_Guide",
   "system": "d20",
   "note": "A 64-page book (Wizards of the Coast, 2001, ISBN 0786919639, by Robert Wiese and Andy Collins), distinct from Living Force itself, the RPGA organised-play campaign that ran 2001-2007 and that this book supports.",
   "eras": [
    "Rise of the Empire"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Living_Force_(roleplaying_campaign)"
  },
  {
   "id": "rebellion-era-sourcebook",
   "t": "Rebellion Era Sourcebook",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2001,
   "scope": "Era guide — the Galactic Civil War",
   "syn": "The original trilogy era in five chapters, one per film plus the gaps between them, with statistics for the main cast and adventure seeds rather than a module.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Rebellion_Era_Sourcebook",
   "system": "d20",
   "note": "Not the same book as the Rebellion Era Campaign Guide, the 2009 Saga Edition treatment of the same period. This is the 2001 d20 one - September 2001, 159 pages, ISBN 0786918373, by Bill Slavicsek, Steve Miller and Owen K.C. Stephens.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Rebellion_Era_Sourcebook"
  },
  {
   "id": "secrets-of-naboo",
   "t": "Secrets of Naboo",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2001,
   "scope": "World guide — Naboo",
   "syn": "Naboo in detail: its government and forces, Gungan society, native flora and fauna, and the Trade Federation, plus the adventure Peril on Naboo.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Secrets_of_Naboo",
   "system": "d20",
   "note": "Published 8 February 2001, 96 pages, ISBN 0786917946. Written for the original 2000 core rules, before the 2002 revision.",
   "eras": [
    "Rise of the Empire"
   ],
   "erasrc": "https://www.enworld.org/threads/the-secrets-of-naboo-campaign-pack.117778"
  },
  {
   "id": "secrets-of-tatooine",
   "t": "Secrets of Tatooine",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2001,
   "scope": "World guide — Tatooine",
   "syn": "Tatooine across several eras, from Mos Eisley and Mos Espa to Jawas and Tusken Raiders, with podracing rules and the adventure Between Sand and Sky.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Secrets_of_Tatooine",
   "system": "d20",
   "note": "May 2001, ISBN 078691839X.",
   "eras": [
    "Rise of the Empire",
    "Rebellion",
    "The New Jedi Order"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Secrets_of_Tatooine"
  },
  {
   "id": "starships-of-the-galaxy-2001",
   "t": "Starships of the Galaxy (2001)",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2001,
   "scope": "Starship sourcebook",
   "syn": "Statistics and rules for starfighters, transports, capital ships and space stations, with a design system for building new vessels, stations and shipyards.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Starships_of_the_Galaxy",
   "system": "d20",
   "note": "Two different books carry this title. This is the d20 one: 30 November 2001, 96 pages, ISBN 0786918594, by Owen K.C. Stephens. The other is a Saga Edition book of 18 December 2007, 160 pages, ISBN 078694823X. The cover title is simply Starships of the Galaxy; the year is added here to tell the two books apart. Wookieepedia notes this 2001 edition was never updated to the 2002 revised rules."
  },
  {
   "id": "the-dark-side-sourcebook",
   "t": "The Dark Side Sourcebook",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2001,
   "scope": "Rules supplement — the dark side and its villains",
   "syn": "Seven chapters on the dark side: corruption rules, dark side prestige classes, Sith history, artefacts, and villains and campaigns for gamemasters.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Dark_Side_Sourcebook",
   "system": "d20",
   "note": "2 August 2001, ISBN 0786918497, by Bill Slavicsek and J.D. Wiker; Wikipedia also credits Cory Herndon. Page count differs by source: Wookieepedia gives 160, Wikipedia 158.",
   "eras": [
    "The Old Republic",
    "Rise of the Empire",
    "Rebellion",
    "The New Jedi Order"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/The_Dark_Side_Sourcebook"
  },
  {
   "id": "arms-equipment-guide",
   "t": "Arms & Equipment Guide",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2002,
   "scope": "Equipment compendium",
   "syn": "A catalogue of weapons, protective gear, droids, vehicles and general equipment for use in any era, illustrated by Ralph McQuarrie and Chris Trevas.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Arms_%26_Equipment_Guide",
   "system": "d20",
   "note": "October 2002, ISBN 0786927828, by Jeff Grubb and Owen K.C. Stephens, co-published with LucasBooks. Title collision: Wizards also published an unrelated Dungeons and Dragons Arms and Equipment Guide (d20, 2003; the name goes back to a 1991 TSR AD&D book). This is the Star Wars one."
  },
  {
   "id": "power-of-the-jedi-sourcebook",
   "t": "Power of the Jedi Sourcebook",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2002,
   "scope": "Rules supplement — the Jedi",
   "syn": "Jedi history, structure and belief from the Old Republic to the New Jedi Order, with Force prestige classes, lightsaber construction, gear and notable Jedi.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Power_of_the_Jedi_Sourcebook",
   "system": "d20",
   "note": "160 pages, ISBN 078692781X, by J.D. Wiker, Michael Mikaelian, Jeff Grubb, Owen K.C. Stephens and James Maliszewski. Day uncertain: Wookieepedia gives 7 August 2002, bookseller databases 1 August 2002; the year is agreed.",
   "eras": [
    "The Old Republic",
    "Rise of the Empire",
    "The New Jedi Order"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Power_of_the_Jedi_Sourcebook"
  },
  {
   "id": "star-wars-roleplaying-game-revised-core-rule",
   "t": "Star Wars Roleplaying Game Revised Core Rulebook",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2002,
   "scope": "Core rulebook — revised edition",
   "syn": "Revised d20 core rules issued after Attack of the Clones, tightening the mechanics and adding Episode II material across three playable eras.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Star_Wars_Roleplaying_Game_Revised_Core_Rulebook",
   "system": "d20",
   "note": "Published May 2002, ISBN 078692876X. A revision of the 2000 core rulebook rather than a new edition of the game.",
   "eras": [
    "Rise of the Empire",
    "Rebellion",
    "The New Jedi Order"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Star_Wars_Roleplaying_Game_Revised_Core_Rulebook"
  },
  {
   "id": "tempest-feud",
   "t": "Tempest Feud",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2002,
   "scope": "Adventure module — Hutt space",
   "syn": "A Hutt space adventure: run medicinal spice past a Corporate Sector blockade to a plague world, then find a crime lord's missing child on Nar Shaddaa.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Tempest_Feud",
   "system": "d20",
   "note": "March 2002, 128 pages, by Jeff Grubb and Owen K.C. Stephens; set in 19 ABY. The only standalone published adventure of the d20 line - the rest of its adventure output was RPGA Living Force material for members only. Unrelated to the 2008 novel Tempest.",
   "eras": [
    "New Republic"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Tempest_Feud"
  },
  {
   "id": "the-new-jedi-order-sourcebook",
   "t": "The New Jedi Order Sourcebook",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2002,
   "scope": "Campaign setting — Yuuzhan Vong invasion",
   "syn": "Sourcebook for the Yuuzhan Vong invasion, covering Vector Prime through Star by Star with the invaders, New Republic forces and campaign material.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_New_Jedi_Order_Sourcebook",
   "system": "d20",
   "note": "Published February 2002, 160 pages, ISBN 0786927771, by J.D. Wiker and Steve Miller. It predates the May 2002 Revised Core Rulebook, so it is written for the original d20 rules.",
   "eras": [
    "The New Jedi Order"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/The_New_Jedi_Order_Sourcebook"
  },
  {
   "id": "coruscant-and-the-core-worlds",
   "t": "Coruscant and the Core Worlds",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2003,
   "scope": "Sector guide — the Core Worlds",
   "syn": "Sector guide to the Core Worlds, detailing 28 planets and a space station from Coruscant outward, with histories and notable figures for each.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Coruscant_and_the_Core_Worlds",
   "system": "d20",
   "note": "Wizards of the Coast d20 title, not West End Games. Published 3 January 2003, ISBN 0786928794. A companion web supplement, J't'p'tan: Temples and Tybis, was released separately."
  },
  {
   "id": "galactic-campaign-guide",
   "t": "Galactic Campaign Guide",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2003,
   "scope": "Gamemaster guide — running campaigns",
   "syn": "A gamemaster toolkit: 100 adventure ideas, over a dozen mini-campaign outlines, 48 mapped encounter locations, name generators and ten ready-made supporting characters.",
   "cont": "legends",
   "src": "https://www.jedipedia.net/wiki/Galactic_Campaign_Guide",
   "system": "d20",
   "note": "1 August 2003, 160 pages, ISBN 0786928921, by Peter Schweighofer and J.D. Wiker. Not the same as any of the Saga Edition campaign guides, which are era books."
  },
  {
   "id": "hero-s-guide",
   "t": "Hero's Guide",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2003,
   "scope": "Rules supplement — character options",
   "syn": "Over 90 new feats and more than 30 prestige classes for every era, plus affiliations such as the Rebel Alliance and new weapons, hardware and cybernetics.",
   "cont": "legends",
   "src": "https://www.allbookstores.com/book/9780786928835",
   "system": "d20",
   "note": "1 June 2003, 160 pages, ISBN 0786928832, by J.D. Wiker and Rodney Thompson. Requires the Revised Core Rulebook."
  },
  {
   "id": "ultimate-alien-anthology",
   "t": "Ultimate Alien Anthology",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2003,
   "scope": "Species compendium",
   "syn": "Species compendium detailing 180 aliens for the revised d20 rules, with statistics, homeworlds and cultural background for players and gamemasters.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Ultimate_Alien_Anthology",
   "system": "d20",
   "note": "Published 19 April 2003, 224 pages, ISBN 0786928883. Distinct from the earlier Alien Anthology (2001); two further species appeared in a web supplement."
  },
  {
   "id": "galactic-gazetteer-hoth-and-the-greater-javi",
   "t": "Galactic Gazetteer: Hoth and the Greater Javin",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2004,
   "scope": "Sector guide — Greater Javin (web enhancement)",
   "syn": "Free web enhancement mapping the Yarith, Anoat and Javin sectors, covering Hoth, Bespin and the wider Greater Javin for the revised d20 rules.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galactic_Gazetteer:_Hoth_and_the_Greater_Javin",
   "system": "d20",
   "note": "Wizards of the Coast, 25 March 2004, by Craig Robert Carey, Jason Fry and Daniel Wallace. It is a free downloadable web enhancement for the Revised Core Rulebook, not a print book, so it has no ISBN or page count. RPGGeek classes it as a Web Enhancement for the WotC Revised Edition. Note that 'Galactic Gazetteer' is also the name of a chapter inside The Clone Wars Campaign Guide."
  },
  {
   "id": "geonosis-and-the-outer-rim-worlds",
   "t": "Geonosis and the Outer Rim Worlds",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2004,
   "scope": "Sector guide — the Outer Rim Territories",
   "syn": "Sector guide to the Outer Rim Territories, covering 26 worlds including Geonosis, Kamino, Ryloth and Kessel with history and local personalities.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Geonosis_and_the_Outer_Rim_Worlds",
   "system": "d20",
   "note": "Wizards of the Coast d20 title, not West End Games. Published 24 March 2004, ISBN 0786931337."
  },
  {
   "id": "ultimate-adversaries",
   "t": "Ultimate Adversaries",
   "line": "wotc",
   "pub": "Wizards of the Coast",
   "year": 2004,
   "scope": "Villain, creature and droid compendium",
   "syn": "The gamemaster's opposition in one volume: around 30 named villains, more than 75 creatures, new droids, and templates for Yuuzhan Vong and Sithspawn.",
   "cont": "legends",
   "src": "https://youtini.com/media/star-wars-roleplaying-game-ultimate-adversaries",
   "system": "d20",
   "note": "June 2004, ISBN 0786930543, by Eric Cagle, Michelle Lyons, Michael Mikaelian, Steve Miller, Owen K.C. Stephens and Wil Upchurch. The last d20 supplement Wizards published; nothing further appeared until Saga Edition in June 2007. Day uncertain: sources give 1 June and 16 June 2004."
  },
  {
   "id": "dawn-of-defiance",
   "t": "Dawn of Defiance",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2007,
   "scope": "Campaign — ten-part downloadable adventure series",
   "syn": "A free ten-part campaign taking characters from 1st to 20th level against the Empire's secret Sarlacc Project, set just after the Clone Wars.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Dawn_of_Defiance",
   "system": "Saga Edition",
   "note": "Not a print book: ten adventures released free on the Wizards website, The Traitor's Gambit (November 2007) through Jaws of the Sarlacc (October 2009). Year given is the first installment. Wookieepedia's Wizards of the Coast page lists it among the Saga Edition products.",
   "eras": [
    "Rise of the Empire"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Dawn_of_Defiance"
  },
  {
   "id": "star-wars-roleplaying-game-saga-edition-core",
   "t": "Star Wars Roleplaying Game Saga Edition Core Rulebook",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2007,
   "scope": "Core rulebook",
   "syn": "The final Wizards core rulebook, rebuilding the d20 game around five base classes, a single Use the Force skill and the condition track.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars_Roleplaying_Game_(Wizards_of_the_Coast)",
   "system": "Saga Edition",
   "note": "Released 5 June 2007. The last core rulebook Wizards produced; its Star Wars licence ended in May 2010."
  },
  {
   "id": "starships-of-the-galaxy",
   "t": "Starships of the Galaxy",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2007,
   "scope": "Starship sourcebook",
   "syn": "Starship sourcebook with roughly a hundred vessels from every era, plus rules for upgrading, customising and fighting with them.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Starships_of_the_Galaxy_(Saga_Edition)",
   "system": "Saga Edition",
   "note": "Title collision: a d20 Starships of the Galaxy was published 30 November 2001. This is the Saga Edition book of the same name, 18 December 2007, 160 pages, ISBN 078694823X."
  },
  {
   "id": "knights-of-the-old-republic-campaign-guide",
   "t": "Knights of the Old Republic Campaign Guide",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2008,
   "scope": "Campaign setting — Old Republic era",
   "syn": "Campaign setting for the Old Republic four millennia before the films, covering the Mandalorian Wars and Jedi Civil War in Saga Edition rules.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Knights_of_the_Old_Republic_Campaign_Guide",
   "system": "Saga Edition",
   "note": "Published 19 August 2008, 224 pages, ISBN 9780786949236. Draws on the KOTOR video games and the Knights of the Old Republic comics.",
   "eras": [
    "The Old Republic"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Knights_of_the_Old_Republic_Campaign_Guide"
  },
  {
   "id": "scum-and-villainy",
   "t": "Scum and Villainy",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2008,
   "scope": "Fringe and criminal sourcebook",
   "syn": "Fringe sourcebook for bounty hunters, smugglers and criminals, with a gear modification system, a campaign locale and a full-length adventure.",
   "cont": "legends",
   "src": "https://www.jedipedia.net/wiki/Scum_and_Villainy",
   "system": "Saga Edition",
   "note": "Jedipedia gives 18 November 2008; AbeBooks and Noble Knight both list 2008. 224 pages, ISBN 0786950358. Not to be confused with Wretched Hives of Scum and Villainy, a West End Games d6 book from 1997 (ISBN 087431500X)."
  },
  {
   "id": "the-force-unleashed-campaign-guide",
   "t": "The Force Unleashed Campaign Guide",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2008,
   "scope": "Campaign setting — rise of the Empire",
   "syn": "Campaign setting for the years between Revenge of the Sith and A New Hope, built around the video game, with Force options and Imperial forces.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Force_Unleashed_Campaign_Guide",
   "system": "Saga Edition",
   "note": "Published 16 September 2008, 224 pages, ISBN 0786947438. The published title carries a leading 'The'.",
   "eras": [
    "Rise of the Empire"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/The_Force_Unleashed_Campaign_Guide"
  },
  {
   "id": "threats-of-the-galaxy",
   "t": "Threats of the Galaxy",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2008,
   "scope": "Adversary and NPC compendium",
   "syn": "Adversary collection with statistics for more than 150 characters, droids, creatures and vehicles drawn from across the films and Expanded Universe.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Threats_of_the_Galaxy",
   "system": "Saga Edition",
   "note": "Published 20 May 2008, 160 pages, ISBN 0786947810."
  },
  {
   "id": "galaxy-at-war",
   "t": "Galaxy at War",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2009,
   "scope": "Military sourcebook",
   "syn": "Military sourcebook for Saga Edition, with soldier options, unit rules, weapons, vehicles and campaign guidance for warfare across every era.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_at_War",
   "system": "Saga Edition",
   "note": "Published 15 September 2009, 224 pages, ISBN 9780786952212. Includes a standalone adventure."
  },
  {
   "id": "jedi-academy-training-manual",
   "t": "Jedi Academy Training Manual",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2009,
   "scope": "Force-user sourcebook",
   "syn": "Force-user sourcebook covering lightsaber construction, Force traditions and notable Jedi, framed partly as Ossus Jedi Academy teaching material.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Jedi_Academy_Training_Manual",
   "system": "Saga Edition",
   "note": "Published 19 May 2009, 160 pages, ISBN 9780786951833."
  },
  {
   "id": "legacy-era-campaign-guide",
   "t": "Legacy Era Campaign Guide",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2009,
   "scope": "Campaign setting — Legacy era",
   "syn": "Campaign setting for the Legacy era, over a century after Return of the Jedi, drawing characters, ships and technology from the Legacy comics.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Legacy_Era_Campaign_Guide",
   "system": "Saga Edition",
   "note": "Published 17 March 2009, 224 pages, ISBN 078695051X.",
   "eras": [
    "Legacy"
   ],
   "erasrc": "https://jedipedia.net/wiki/Legacy_Era_Campaign_Guide"
  },
  {
   "id": "rebellion-era-campaign-guide",
   "t": "Rebellion Era Campaign Guide",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2009,
   "scope": "Campaign setting — Rebellion era",
   "syn": "Campaign setting for the classic trilogy era, with Rebel and fringe character options, a new background system, villains, droids and vehicles.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Rebellion_Era_Campaign_Guide",
   "system": "Saga Edition",
   "note": "Published 21 July 2009, 160 pages, ISBN 9780786949830. Distinct from the d20 Rebellion Era Sourcebook (2001).",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://starwars.archivum.wiki/article/Rebellion_Era_Campaign_Guide"
  },
  {
   "id": "scavenger-s-guide-to-droids",
   "t": "Scavenger's Guide to Droids",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2009,
   "scope": "Droid sourcebook",
   "syn": "Droid sourcebook with rules for droid player characters, manufacturer-based templates, quirks and more than forty droid models across every era.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Scavenger%27s_Guide_to_Droids",
   "system": "Saga Edition",
   "note": "Published 17 November 2009, 160 pages, ISBN 9780786952304, by Rodney Thompson, Sterling Hershey, Patrick Stutzman and Robert Wieland. Frequently omitted from casual lists of the Saga line; it is a full print supplement. Title carries a possessive apostrophe."
  },
  {
   "id": "the-clone-wars-campaign-guide",
   "t": "The Clone Wars Campaign Guide",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2009,
   "scope": "Campaign setting — Clone Wars",
   "syn": "Campaign setting for the Clone Wars, adding talents, prestige classes, follower rules and a mass-combat system for large-scale battles.",
   "cont": "legends",
   "src": "https://www.jedipedia.net/wiki/The_Clone_Wars_Campaign_Guide",
   "system": "Saga Edition",
   "note": "Jedipedia gives 20 January 2009; AbeBooks and Noble Knight both list 2009. 224 pages, ISBN 0786949996. The exact day rests on one source.",
   "eras": [
    "Rise of the Empire"
   ],
   "erasrc": "https://www.nuketown.com/star-wars-the-clone-wars-campaign-guide/"
  },
  {
   "id": "galaxy-of-intrigue",
   "t": "Galaxy of Intrigue",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2010,
   "scope": "Espionage and intrigue sourcebook",
   "syn": "Espionage sourcebook with a skill challenge system, options for spies, nobles and saboteurs, a new world and a full-length adventure.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Galaxy_of_Intrigue",
   "system": "Saga Edition",
   "note": "Published 19 January 2010, 224 pages, ISBN 0786954000, by Gary Astleford, Eric Cagle, Rodney Thompson and T. Rob Brown."
  },
  {
   "id": "the-unknown-regions",
   "t": "The Unknown Regions",
   "line": "wotc-saga",
   "pub": "Wizards of the Coast",
   "year": 2010,
   "scope": "Exploration sourcebook — the Unknown Regions",
   "syn": "Exploration sourcebook for the space beyond the Outer Rim, with scout options, environmental hazard rules and eight newly detailed worlds.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Unknown_Regions",
   "system": "Saga Edition",
   "note": "Published 20 April 2010, 224 pages, ISBN 0786953995, by Sterling Hershey, Rodney Thompson and Daniel Wallace. The last Star Wars book Wizards released before its licence ended in May 2010. The published title carries a leading 'The'."
  },
  {
   "id": "star-wars-edge-of-the-empire-beginner-game",
   "t": "Star Wars: Edge of the Empire Beginner Game",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2012,
   "scope": "Boxed introductory set",
   "syn": "Boxed introduction to the Narrative Dice system, with abridged rules, dice, tokens, a map and the adventure Escape from Mos Shuuta for pregenerated characters.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Edge_of_the_Empire_Beginner_Game",
   "system": "Narrative Dice",
   "note": "Released 17 December 2012, ahead of the 2013 Core Rulebook.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "the-long-arm-of-the-hutt",
   "t": "The Long Arm of the Hutt",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2012,
   "scope": "Adventure module",
   "syn": "Free follow-up adventure to the Beginner Game's Escape from Mos Shuuta, carrying the pregenerated crew from Ryloth's ryll mines to Geonosis.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Long_Arm_of_the_Hutt",
   "system": "Narrative Dice",
   "note": "Released 14 December 2012 as a free PDF download rather than a retail book; 46 pages.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "beyond-the-rim",
   "t": "Beyond the Rim",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2013,
   "scope": "Adventure module",
   "syn": "The line's first full-length adventure, sending the party from the Wheel to Cholganna and Raxus Prime after the lost Separatist treasure ship Sa Nalaor.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Beyond_the_Rim",
   "system": "Narrative Dice",
   "note": "Released 6 September 2013, before the April 2014 reset, so filed as Legends.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "enter-the-unknown",
   "t": "Enter the Unknown",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2013,
   "scope": "Career sourcebook — Explorer",
   "syn": "The Explorer career book for Edge of the Empire: three new specializations, frontier gear, and guidance on running exploration-driven campaigns.",
   "cont": "legends",
   "src": "https://en.wikipedia.org/wiki/Star_Wars_Roleplaying_Game_(Fantasy_Flight_Games)",
   "system": "Narrative Dice",
   "note": "Released 6 December 2013, before the April 2014 continuity reset, so filed as Legends.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "star-wars-edge-of-the-empire-core-rulebook",
   "t": "Star Wars: Edge of the Empire Core Rulebook",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2013,
   "scope": "Core rulebook",
   "syn": "Core rules for the Narrative Dice system, aimed at smugglers and bounty hunters working the Outer Rim, with the adventure Trouble Brewing.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Edge_of_the_Empire_Core_Rulebook",
   "system": "Narrative Dice",
   "note": "Published 5 July 2013, 448 pages, ISBN 9781616616571. Filed Legends because it predates the April 2014 continuity reset; Wookieepedia notes Fantasy Flight supplements do not strictly adhere to either canon or Legends.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "star-wars-edge-of-the-empire-game-master-s-k",
   "t": "Star Wars: Edge of the Empire Game Master's Kit",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2013,
   "scope": "Game master screen and adventure",
   "syn": "A four-panel game master screen packaged with a 30-page booklet containing the adventure Debts to Pay, released alongside the core rulebook.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Edge_of_the_Empire_Game_Master%27s_Kit",
   "system": "Narrative Dice",
   "note": "Released 5 July 2013. An accessory rather than a sourcebook.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "under-a-black-sun",
   "t": "Under a Black Sun",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2013,
   "scope": "Adventure module",
   "syn": "Short free adventure sending the party into a Black Sun installation on Coruscant after information on a treacherous bounty hunter.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Shadows_of_a_Black_Sun",
   "system": "Narrative Dice",
   "note": "One product under two names. Released 15 June 2013 for Free RPG Day as 'Shadows of a Black Sun', reissued as a free download on 5 September 2013. 42 pages, Edge of the Empire.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "dangerous-covenants",
   "t": "Dangerous Covenants",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Career sourcebook — Hired Gun",
   "syn": "The Hired Gun career book, adding the Demolitionist, Enforcer and Heavy specializations along with combat gear and tools for building firefights.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/Dangerous_Covenants",
   "system": "Narrative Dice",
   "note": "Published 28 February 2014, two months before the April 2014 reset, so filed as Legends on publication date.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "far-horizons",
   "t": "Far Horizons",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Career sourcebook — Colonist",
   "syn": "The Colonist career book, adding the Entrepreneur, Marshal and Performer specializations plus talents, ships and gear for settled-world play.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Far_Horizons",
   "system": "Narrative Dice",
   "note": "Published 14 August 2014, after the April 2014 reset, so filed as canon despite the 2014 year; FFG supplements do not strictly adhere to either continuity.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "onslaught-at-arda-i",
   "t": "Onslaught at Arda I",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Adventure module",
   "syn": "A 96-page adventure: defend a Rebel base from Imperial assault, then hunt the traitor feeding Imperial Intelligence across Jagomir and Ord Radama.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Onslaught_at_Arda_I",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. Published 14 August 2014.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "operation-shadowpoint",
   "t": "Operation: Shadowpoint",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Free adventure — Age of Rebellion Beginner Game follow-up",
   "syn": "Having captured the Imperial listening post Whisper Base on Onderon, the heroes must gather allies and gear to hold it against the Empire.",
   "cont": "canon",
   "src": "https://gamewire.belloflostsouls.net/?p=15244",
   "system": "Narrative Dice",
   "note": "Free PDF, 2014."
  },
  {
   "id": "rescue-at-glare-peak",
   "t": "Rescue at Glare Peak",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Adventure module — event exclusive",
   "syn": "Forty-eight-page introductory adventure built around a rescue operation in 0 ABY, with four ready-to-play characters for two to five players.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Rescue_at_Glare_Peak",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. Not a retail product: printed for Fantasy Flight's Rebellion Day in-store event, 13 September 2014, so it is scarcer than the rest of the line.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "star-wars-age-of-rebellion-beginner-game",
   "t": "Star Wars: Age of Rebellion Beginner Game",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Boxed starter set",
   "syn": "Boxed introduction to the Age of Rebellion system: a 48-page rulebook, a 32-page adventure, four pregenerated Rebels, custom dice and a foldout map.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Age_of_Rebellion_Beginner_Game",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon; the line's supplements do not strictly adhere to either continuity. Dated 25 April 2014, the reset day itself, so it sits on the boundary but not before it.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "star-wars-age-of-rebellion-core-rulebook",
   "t": "Star Wars: Age of Rebellion Core Rulebook",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Core rulebook",
   "syn": "Core rules for playing Rebel Alliance personnel, covering duty, military careers and the war with the Empire, with the adventure Perlemian Haul.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Age_of_Rebellion_Core_Rulebook",
   "system": "Narrative Dice",
   "note": "Published 3 July 2014, 464 pages, ISBN 9781616617806. Filed canon as a post-April-2014 release; Wookieepedia notes Fantasy Flight supplements do not strictly adhere to either canon or Legends.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "star-wars-age-of-rebellion-game-master-s-kit",
   "t": "Star Wars: Age of Rebellion Game Master's Kit",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Game Master's screen and adventure",
   "syn": "Screen and reference kit for Age of Rebellion, adding rules for squads and squadrons plus the standalone adventure Dead in the Water.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Age_of_Rebellion_Game_Master%27s_Kit",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. A screen-and-booklet kit rather than a bound book; released 3 July 2014, the same day as the core rulebook.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "stay-on-target",
   "t": "Stay on Target",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Career sourcebook — Ace",
   "syn": "Career sourcebook for the Ace, adding three specializations, signature abilities, species, starfighters and modifications for pilots of the Alliance.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Stay_on_Target_(sourcebook)",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. 'Stay on Target' is also an in-universe Rebel propaganda poster. SKU SWA25, 96 pages, 23 December 2014.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "suns-of-fortune",
   "t": "Suns of Fortune",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Regional sourcebook — Corellian sector",
   "syn": "Regional sourcebook for the Corellian sector, covering Corellia and its neighbours with new species, ships, gear and modular encounters.",
   "cont": "legends",
   "src": "https://www.jedipedia.net/wiki/Suns_of_Fortune",
   "system": "Narrative Dice",
   "note": "An Edge of the Empire supplement published 24 January 2014, 144 pages, ISBN 9781616616854. Filed Legends because it predates the April 2014 reset by three months, despite the 2014 date; Wookieepedia notes Fantasy Flight supplements do not strictly adhere to either continuity.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "the-jewel-of-yavin",
   "t": "The Jewel of Yavin",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2014,
   "scope": "Adventure module",
   "syn": "A heist adventure set in Cloud City under Lando Calrissian, built around stealing a corusca gem, with a gazetteer of Bespin's districts and residents.",
   "cont": "legends",
   "src": "https://starwars.fandom.com/wiki/The_Jewel_of_Yavin",
   "system": "Narrative Dice",
   "note": "Published 31 March 2014, before the April 2014 reset, so filed as Legends on publication date. Published title carries the definite article; often listed as 'Jewel of Yavin'.",
   "eras": [
    "Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2013/2/25/ten-questions-about-edge-of-the-empire/"
  },
  {
   "id": "chronicles-of-the-gatekeeper",
   "t": "Chronicles of the Gatekeeper",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Adventure module",
   "syn": "Campaign adventure in which a Jedi holocron trades Force training for errands across the galaxy, with new worlds, a species and assorted adversaries.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Chronicles_of_the_Gatekeeper",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. A 96-page adventure book, not a boxed set. Published 5 November 2015.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "desperate-allies",
   "t": "Desperate Allies",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Career sourcebook — Diplomat",
   "syn": "Career sourcebook for the Diplomat, with three new specializations, Neimoidian, Caamasi and Gossam player species, and rules for Rebel embassies and safehouses.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/news/2015/2/6/desperate-allies/",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. Announced February 2015 for Q2; released 18 June 2015 per Youtini and Wikipedia's line listing.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "fly-casual",
   "t": "Fly Casual",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Career sourcebook — Smuggler",
   "syn": "The Smuggler career book, expanding the career with new specializations, signature abilities, ships and gear for crews working outside the law.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/products/star-wars-edge-of-the-empire/products/fly-casual/",
   "system": "Narrative Dice",
   "note": "Published 23 February 2015, after the April 2014 reset, so filed as canon; Wookieepedia notes FFG supplements do not strictly adhere to either continuity.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "force-and-destiny-lure-of-the-lost",
   "t": "Force and Destiny: Lure of the Lost",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Free adventure — Force and Destiny Beginner Game follow-up",
   "syn": "Following on from Mountaintop Rescue, players cross the planet Spintir to the city of Reles, facing hostile villagers and Imperial troops.",
   "cont": "canon",
   "src": "https://jedi-bibliothek.de/datenbank/werk/lure-of-the-lost",
   "system": "Narrative Dice",
   "note": "Released 18 June 2015, 41 pages, free e-book."
  },
  {
   "id": "keeping-the-peace",
   "t": "Keeping the Peace",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Career sourcebook — Guardian",
   "syn": "Guardian career sourcebook, adding the Armorer, Warden and Warleader specializations, three species, and gear built around defending others.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Keeping_the_Peace",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. Cover subtitle: A Guardian Sourcebook. Published 17 December 2015.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "lords-of-nal-hutta",
   "t": "Lords of Nal Hutta",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Regional sourcebook — Hutt Space",
   "syn": "Regional sourcebook for Hutt Space, covering more than a dozen worlds, the Hutt clans and the criminal networks that run them.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/news/2015/2/5/journey-into-hutt-space/",
   "system": "Narrative Dice",
   "note": "Announced September 2014 but released 5 February 2015. An Edge of the Empire supplement, 144 pages, ISBN 9781616616939. Filed canon as a post-April-2014 release; Wookieepedia notes Fantasy Flight supplements do not strictly adhere to either canon or Legends.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "mask-of-the-pirate-queen",
   "t": "Mask of the Pirate Queen",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Adventure module",
   "syn": "A bounty-hunting adventure tracking the Pirate Queen from the shadowport of Ord Mantell to Saleucami, with gazetteers for both worlds and new adversaries.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/products/star-wars-edge-of-the-empire/products/mask-pirate-queen/",
   "system": "Narrative Dice",
   "note": "Published 19 November 2015, after the April 2014 reset, so filed as canon; Wookieepedia notes FFG supplements do not strictly adhere to either continuity.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "star-wars-force-and-destiny-beginner-game",
   "t": "Star Wars: Force and Destiny Beginner Game",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Boxed starter set",
   "syn": "Boxed starter set with a 48-page rulebook, a 32-page learn-as-you-go adventure, four character folios, custom dice, tokens and a foldout map.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/products/star-wars-force-and-destiny/products/star-wars-force-and-destiny-beginner-game/",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. Published 18 June 2015, a month before the core rulebook. Its follow-up adventure Lure of the Lost was a free PDF download, not a published book.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "star-wars-force-and-destiny-core-rulebook",
   "t": "Star Wars: Force and Destiny Core Rulebook",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Core rulebook",
   "syn": "Core rules for Force-sensitive characters, covering the Force, lightsabers and Jedi lore, with six careers and the adventure Lessons from the Past.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Force_and_Destiny_Core_Rulebook",
   "system": "Narrative Dice",
   "note": "Published 30 July 2015, 448 pages, ISBN 9781633441224. Filed canon as a post-April-2014 release; Wookieepedia notes Fantasy Flight supplements do not strictly adhere to either canon or Legends.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "star-wars-force-and-destiny-game-master-s-ki",
   "t": "Star Wars: Force and Destiny Game Master's Kit",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Game master screen and adventure",
   "syn": "Game master screen with reference tables for weapons, critical injuries and combat, packaged with the adventure Hidden Depths plus expanded rules for Knight-level play.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Star_Wars:_Force_and_Destiny_Game_Master%27s_Kit",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. An accessory rather than a sourcebook, but it carries an original adventure, Hidden Depths, and expanded Knight-level play rules. Published 30 July 2015.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "strongholds-of-resistance",
   "t": "Strongholds of Resistance",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2015,
   "scope": "Regional sourcebook — Alliance worlds and bases",
   "syn": "Regional sourcebook for Alliance worlds and hidden Rebel bases, from Mon Cala and Chandrila to Echo Base on Hoth, with three new species.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/products/star-wars-age-of-rebellion/products/strongholds-resistance/",
   "system": "Narrative Dice",
   "note": "An Age of Rebellion supplement published 12 November 2015, 144 pages, ISBN 9781633441385, product code SWA30. Filed canon as a post-April-2014 release; Wookieepedia notes Fantasy Flight supplements do not strictly adhere to either canon or Legends.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "a-call-for-heroes",
   "t": "A Call for Heroes",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2016,
   "scope": "Free adventure — The Force Awakens Beginner Game follow-up",
   "syn": "Now with the Resistance, the heroes follow up recovered Imperial data: an old research facility, a First Order relay, and Jakku again.",
   "cont": "canon",
   "src": "https://ossus.pl/biblioteka/A_Call_for_Heroes",
   "system": "Narrative Dice",
   "note": "Free PDF, 18 August 2016, 30 pages.",
   "eras": [
    "Rise of the First Order"
   ],
   "erasrc": "https://ossus.pl/biblioteka/A_Call_for_Heroes"
  },
  {
   "id": "endless-vigil",
   "t": "Endless Vigil",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2016,
   "scope": "Career sourcebook — Sentinel",
   "syn": "Sentinel career sourcebook for urban and investigative play, with new specializations, species, gear, droid adversaries and podracing rules.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Endless_Vigil",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. Cover subtitle: A Sentinel Sourcebook. Published 31 October 2016.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "forged-in-battle",
   "t": "Forged in Battle",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2016,
   "scope": "Career sourcebook — Soldier",
   "syn": "Career sourcebook for the Soldier, with three species, three specializations, two signature abilities, and guidance on running combat-heavy campaigns.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/news/2016/5/10/forged-in-battle/",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. Announced May 2016 for Q3; released 18 August 2016.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "friends-like-these",
   "t": "Friends Like These",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2016,
   "scope": "Adventure module",
   "syn": "Adventure in which the players must raise allies for the defense of Xorrn before the Empire arrives, with gazetteers for three planets and Mandalorian humans.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Friends_Like_These",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. 96 pages. Written for Age of Rebellion but sold as compatible with Edge of the Empire and Force and Destiny. Released December 2016; Wookieepedia, Wikipedia and Jedi-Bibliothek all give the 8th.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "lead-by-example",
   "t": "Lead by Example",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2016,
   "scope": "Career sourcebook — Commander",
   "syn": "Career sourcebook for the Commander, adding the Figurehead, Instructor and Strategist specializations and rules for mass combat and military campaigns.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Lead_by_Example",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. 96 pages, 4 February 2016 - later than the surrounding career books' announcement order suggests.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "nexus-of-power",
   "t": "Nexus of Power",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2016,
   "scope": "Location sourcebook — worlds strong in the Force",
   "syn": "Twelve worlds strong in the Force, from Dagobah and Ilum to Bardotta and Lothal, with eight modular encounters and four new playable species.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/news/2015/11/2/nexus-of-power/",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. Announced November 2015, published March 2016.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "savage-spirits",
   "t": "Savage Spirits",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2016,
   "scope": "Career sourcebook — Seeker",
   "syn": "Seeker career sourcebook covering wilderness survival, beast lore and the Farsight power, with creatures and frameworks for exploration campaigns.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Savage_Spirits",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. Cover subtitle: A Seeker Sourcebook. Published 2 June 2016.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "special-modifications",
   "t": "Special Modifications",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2016,
   "scope": "Career sourcebook — Technician",
   "syn": "Technician career book: new specializations, species, cybernetics and slicing tools, plus rules for crafting devices, weapons and droids.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Special_Modifications",
   "system": "Narrative Dice",
   "note": "Published 24 March 2016, after the April 2014 reset, so filed as canon; Wookieepedia notes FFG supplements do not strictly adhere to either continuity.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "star-wars-the-force-awakens-beginner-game",
   "t": "Star Wars: The Force Awakens Beginner Game",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2016,
   "scope": "Introductory boxed set",
   "syn": "Introductory roleplaying boxed set starting on Jakku just before The Force Awakens, with pre-generated characters and custom dice for three to five players.",
   "cont": "canon",
   "src": "https://www.asmodee.co.uk/products/esswr01en_star-wars-the-force-awakens-rpg-beginner-game",
   "system": "Narrative Dice",
   "note": "Boxed set, 2016.",
   "eras": [
    "Rise of the First Order"
   ],
   "erasrc": "https://www.asmodee.co.uk/products/esswr01en_star-wars-the-force-awakens-rpg-beginner-game"
  },
  {
   "id": "disciples-of-harmony",
   "t": "Disciples of Harmony",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2017,
   "scope": "Career sourcebook — Force and Destiny Consular",
   "syn": "Career sourcebook for Consulars, adding the Arbiter, Ascetic and Teacher specialisations, three species, Force powers and diplomatic adventure hooks.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/news/2017/1/13/disciples-of-harmony/",
   "system": "Narrative Dice",
   "note": "Announced 13 January 2017 and released 1 June 2017; sold at retail as 'Disciples of Harmony: A Sourcebook for Consulars', product code SWF35. Filed canon as a post-April-2014 release; Wookieepedia notes Fantasy Flight supplements do not strictly adhere to either canon or Legends.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "ghosts-of-dathomir",
   "t": "Ghosts of Dathomir",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2017,
   "scope": "Adventure module",
   "syn": "Adventure sending the party after a Force-touched statue auctioned on Toydaria, and from there to Dathomir and the Nightsisters who haunt it.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/news/2017/10/19/begin-your-search-1/",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. Published 19 October 2017. Unrelated to the comic Darth Maul: Son of Dathomir.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "no-disintegrations-fantasy-flight",
   "t": "No Disintegrations (Fantasy Flight)",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2017,
   "scope": "Career sourcebook — Bounty Hunter",
   "syn": "The Bounty Hunter career book, with three specializations, two signature abilities, hunting gear and ships, and advice on running bounty campaigns.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/products/star-wars-edge-of-the-empire/products/no-disintegrations/",
   "system": "Narrative Dice",
   "note": "Published 2 February 2017, so filed as canon. West End Games also published a d6 adventure book under this title, in 1997.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "cyphers-and-masks",
   "t": "Cyphers and Masks",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2018,
   "scope": "Career sourcebook — Spy",
   "syn": "Career sourcebook for the Spy, covering tradecraft, intelligence and counterintelligence, with new specializations, species, droids and clandestine gear.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/products/star-wars-age-of-rebellion/products/cyphers-and-masks/",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. SKU SWA53, 96 pages, 16 August 2018 - the last book in the line, released after Fully Operational despite being announced earlier.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "dawn-of-rebellion",
   "t": "Dawn of Rebellion",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2018,
   "scope": "Era sourcebook — Dark Times and the early Rebellion",
   "syn": "Era sourcebook for the years before A New Hope, drawing on Rebels and Rogue One for species, specializations, ships and modular scenarios.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Dawn_of_Rebellion",
   "system": "Narrative Dice",
   "note": "Branded to no single line and usable with Edge of the Empire, Age of Rebellion and Force and Destiny alike. Post-2014 Fantasy Flight release, catalogued as canon. Published 22 February 2018; 144 pages, with a foreword by Dave Filoni. Distinct from the novel A New Dawn.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2017/7/11/dawn-of-rebellion/"
  },
  {
   "id": "fully-operational",
   "t": "Fully Operational",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2018,
   "scope": "Career sourcebook — Engineer",
   "syn": "Career sourcebook for the Engineer, with three specializations, new species, and detailed rules for designing and building vehicles and starships.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Fully_Operational",
   "system": "Narrative Dice",
   "note": "Post-2014 FFG, filed canon. 96 pages, 29 March 2018.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "knights-of-fate",
   "t": "Knights of Fate",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2018,
   "scope": "Career sourcebook — Warrior",
   "syn": "Warrior career sourcebook with three species and three specializations built on distinct fighting styles, plus vehicles, droids, weapons and gear.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Knights_of_Fate",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. Cover subtitle: A Warrior Sourcebook. Published 21 June 2018; last of the six career books.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "unlimited-power",
   "t": "Unlimited Power",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2018,
   "scope": "Career sourcebook — Mystic",
   "syn": "Mystic career sourcebook adding the Magus, Prophet and Alchemist specializations and signature abilities for Force users outside Jedi tradition.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/products/star-wars-force-and-destiny/products/unlimited-power/",
   "system": "Narrative Dice",
   "note": "Post-2014 Fantasy Flight release, catalogued as canon. Title collides with the Star Wars: Unlimited card game; this is the Mystic sourcebook, published 31 May 2018.",
   "eras": [
    "Age of Rebellion"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2015/2/9/use-the-force-rpg/"
  },
  {
   "id": "allies-and-adversaries",
   "t": "Allies and Adversaries",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2019,
   "scope": "NPC compendium",
   "syn": "Over 130 fully statted non-player characters drawn from all three roleplaying lines, each with notes on where they turn up and how to use them.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Allies_and_Adversaries",
   "system": "Narrative Dice",
   "note": "An Essential Collection volume compatible with all three lines. Post-2014 Fantasy Flight release, catalogued as canon. Published 18 April 2019. Not the Fate of the Jedi novel Allies."
  },
  {
   "id": "collapse-of-the-republic",
   "t": "Collapse of the Republic",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2019,
   "scope": "Era sourcebook — late Clone Wars",
   "syn": "Era sourcebook for the war's final years through Order 66, with clone trooper specializations, Nightsisters, Death Watch and planet gazetteers.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/news/2019/3/8/collapse-of-the-republic/",
   "system": "Narrative Dice",
   "note": "An era sourcebook compatible with all three lines, and the direct sequel to Rise of the Separatists. Post-2014 Fantasy Flight release, catalogued as canon. Published 28 June 2019.",
   "eras": [
    "Fall of the Jedi"
   ],
   "erasrc": "https://www.fantasyflightgames.com/en/news/2019/3/8/collapse-of-the-republic/"
  },
  {
   "id": "gadgets-and-gear",
   "t": "Gadgets and Gear",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2019,
   "scope": "Equipment compendium",
   "syn": "Weapons, armor, modifications and equipment gathered from all three roleplaying lines into one 142-page reference, with new items added.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Gadgets_and_Gear",
   "system": "Narrative Dice",
   "note": "An Essential Collection volume compatible with all three lines. Post-2014 Fantasy Flight release, catalogued as canon. Published 13 September 2019."
  },
  {
   "id": "rise-of-the-separatists",
   "t": "Rise of the Separatists",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2019,
   "scope": "Era sourcebook — early Clone Wars",
   "syn": "Era sourcebook for the opening of the Clone Wars, adding Clone Soldier and Jedi careers plus new species and universal specializations, with era gazetteers.",
   "cont": "canon",
   "src": "https://jedipedia.net/wiki/Rise_of_the_Separatists",
   "system": "Narrative Dice",
   "note": "An era sourcebook compatible with all three lines. Post-2014 Fantasy Flight release, catalogued as canon. Announced August 2018 but published 9 May 2019; 144 pages.",
   "eras": [
    "Fall of the Jedi"
   ],
   "erasrc": "https://jedipedia.net/wiki/Rise_of_the_Separatists"
  },
  {
   "id": "starships-and-speeders",
   "t": "Starships and Speeders",
   "line": "ffg",
   "pub": "Fantasy Flight Games",
   "year": 2020,
   "scope": "Vehicle compendium",
   "syn": "Compiles more than 130 vehicles from all three roleplaying lines, from civilian speeders to battleships, with new profiles plus advice and adventure seeds for using each in play.",
   "cont": "canon",
   "src": "https://www.fantasyflightgames.com/en/products/star-wars-roleplaying-game/products/starships-and-speeders/",
   "system": "Narrative Dice",
   "note": "Publisher page gives 144 pages and 'more than 130 vehicles ... from civilian speeders to mighty battleships', compiled from all three lines plus never-before-profiled craft; not standalone, a core rulebook is required. The publisher's page shows 6 November 2019 (the announcement); Wikipedia gives 28 February 2020, used here. ISBN 9781633443679."
  },
  {
   "id": "the-essential-chronology",
   "t": "The Essential Chronology",
   "line": "essential",
   "pub": "Del Rey",
   "year": 2000,
   "scope": "Essential Guide",
   "syn": "In-universe history of the Star Wars saga from before the Republic to just before the Yuuzhan Vong invasion, reconciling Expanded Universe sources.",
   "cont": "legends",
   "src": "https://youtini.com/media/the-essential-chronology",
   "note": "Kevin J. Anderson and Daniel Wallace; illustrated by Bill Hughes; 4 April 2000."
  },
  {
   "id": "the-new-essential-guide-to-characters",
   "t": "The New Essential Guide to Characters",
   "line": "essential",
   "pub": "Del Rey",
   "year": 2002,
   "scope": "Essential Guide",
   "syn": "Illustrated biographies of more than 130 characters from across the Star Wars saga, with vital statistics, homeworlds and political affiliations.",
   "cont": "legends",
   "src": "https://youtini.com/media/the-new-essential-guide-to-characters",
   "note": "Daniel Wallace; illustrated by Michael Sutfin; 23 April 2002."
  },
  {
   "id": "the-new-essential-guide-to-vehicles-and-vess",
   "t": "The New Essential Guide to Vehicles and Vessels",
   "line": "essential",
   "pub": "Del Rey",
   "year": 2003,
   "scope": "Essential Guide",
   "syn": "Spreads and schematics on 100 ships, fighters and flying machines from the original trilogy, the first two prequels and the Expanded Universe, including The New Jedi Order.",
   "cont": "legends",
   "src": "https://youtini.com/media/the-new-essential-guide-to-vehicles-and-vessels",
   "note": "W. Haden Blackman; 30 September 2003."
  },
  {
   "id": "the-new-essential-guide-to-weapons-and-techn",
   "t": "The New Essential Guide to Weapons and Technology",
   "line": "essential",
   "pub": "Del Rey",
   "year": 2004,
   "scope": "Essential Guide",
   "syn": "Updated guide to Star Wars weapons and devices: their history, the makers behind them, and entries on more than 100 weapons and over 100 other pieces of technology.",
   "cont": "legends",
   "src": "https://penguinrandomhouse.com/books/14273/the-new-essential-guide-to-weapons-and-technology-revised-edition-star-wars-by-w-haden-blackman",
   "note": "W. Haden Blackman; 26 October 2004; 224 pages; ISBN 9780345449030."
  },
  {
   "id": "the-new-essential-chronology",
   "t": "The New Essential Chronology",
   "line": "essential",
   "pub": "Del Rey",
   "year": 2005,
   "scope": "Essential Guide",
   "syn": "Illustrated history of the galaxy from the Knights of the Old Republic era through The New Jedi Order, including the Clone Wars, key battles and major characters.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/?p=105381",
   "note": "Daniel Wallace and Kevin J. Anderson; art by John Van Fleet, Mark Chiarello, Tommy Lee Edwards; 256 pages paperback; ISBN 9780345449016; Del Rey, 2005-10-25."
  },
  {
   "id": "the-new-essential-guide-to-alien-species",
   "t": "The New Essential Guide to Alien Species",
   "line": "essential",
   "pub": "Del Rey",
   "year": 2006,
   "scope": "Species compendium",
   "syn": "Alphabetical guide to more than one hundred species, giving homeworlds, pronunciations and a new full-color illustration for each entry.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_New_Essential_Guide_to_Alien_Species",
   "note": "Successor to Ann Margaret Lewis's The Essential Guide to Alien Species (Del Rey, 2001). It is a revised and expanded replacement rather than a reprint: Lewis co-wrote it with Helen Keier, and it is the first edition of the guide printed in full color, with new illustrations by Chris Trevas and William O'Connor for each of 100+ species and coverage extended to prequel-era material. Published October 31, 2006; a Del Rey eBook followed in April 2013. Cover title carries the Star Wars prefix."
  },
  {
   "id": "the-new-essential-guide-to-droids",
   "t": "The New Essential Guide to Droids",
   "line": "essential",
   "pub": "Del Rey",
   "year": 2006,
   "scope": "Droid compendium",
   "syn": "Ninety droids sorted across the five droid classes, plus four cyborgs, with histories, capabilities, schematics and manufacturer notes.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_New_Essential_Guide_to_Droids",
   "note": "Updated edition of Daniel Wallace's The Essential Guide to Droids (Del Rey, February 1999). Same author; the 1999 book gave each of 100 droids a two-page spread, while the 2006 edition reorganizes around the five droid classes, covers 90 droids plus four cyborgs, and adds prequel and Clone Wars models. Illustrated by Ian Fullwood. Published June 27, 2006."
  },
  {
   "id": "jedi-vs-sith-the-essential-guide-to-the-forc",
   "t": "Jedi vs. Sith: The Essential Guide to the Force",
   "line": "essential",
   "pub": "Del Rey",
   "year": 2007,
   "scope": "Essential Guide",
   "syn": "A guide to the Force and its history: Jedi and Sith teachings, key battles, holocrons, Force powers, lightsabers and the seven forms of lightsaber combat.",
   "cont": "legends",
   "src": "https://www.penguinrandomhouse.com/books/192144/jedi-vs-sith-star-wars-the-essential-guide-to-the-force-by-ryder-windham/9780345493347",
   "note": "Ryder Windham; 27 November 2007; 256 pages; ISBN 9780345493347."
  },
  {
   "id": "the-complete-star-wars-encyclopedia",
   "t": "The Complete Star Wars Encyclopedia",
   "line": "essential",
   "pub": "Del Rey",
   "year": 2008,
   "scope": "Encyclopedia",
   "syn": "Three-volume A-to-Z reference drawing on three decades of films, novels, comics, radio dramas and games.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/The_Complete_Star_Wars_Encyclopedia",
   "note": "Second iteration of the 1998 Star Wars Encyclopedia, not a reprint: a boxed set of three volumes (A-G, H-O, P-Z) adding a decade of new material. By Stephen J. Sansweet and Pablo Hidalgo with Bob Vitas, Daniel Wallace and others. Published December 2008; sources disagree on extent (1,224 vs 1,408 pages)."
  },
  {
   "id": "star-wars-incredible-cross-sections",
   "t": "Star Wars: Incredible Cross-Sections",
   "line": "visual",
   "pub": "DK",
   "year": 1998,
   "scope": "Incredible cross-sections",
   "syn": "Cutaway artwork of the main Star Wars vehicles, including the Millennium Falcon and Darth Vader's TIE fighter, showing weapons, propulsion, armor and control systems.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/?p=103135",
   "note": "David West Reynolds; art by Hans Jenssen and Richard Chasemore; 32 pages hardcover; ISBN 9780789434807; DK, 1998-10-05."
  },
  {
   "id": "star-wars-the-visual-dictionary",
   "t": "Star Wars: The Visual Dictionary",
   "line": "visual",
   "pub": "DK",
   "year": 1998,
   "scope": "Visual dictionary",
   "syn": "Photo-led reference to the main and supporting characters of the original trilogy, with character backstories and sections on their clothing, weapons and equipment.",
   "cont": "legends",
   "src": "https://www.publishersweekly.com/9780789434814",
   "note": "David West Reynolds; 64 pages; ISBN 9780789434814."
  },
  {
   "id": "star-wars-episode-i-incredible-cross-section",
   "t": "Star Wars: Episode I Incredible Cross-Sections",
   "line": "visual",
   "pub": "DK",
   "year": 1999,
   "scope": "Incredible cross-sections",
   "syn": "Large cutaway artworks of the key vehicles and spacecraft of The Phantom Menace, with data files and annotations on each craft.",
   "cont": "legends",
   "src": "https://blackwells.co.uk/bookshop/product/Star-Wars-Episode-1-by-David-West-Reynolds-Hans-Jenssen-Richard-Chasemore/9780751370584",
   "note": "David West Reynolds; art by Hans Jenssen and Richard Chasemore; 32 pages hardback; ISBN 9780751370584."
  },
  {
   "id": "star-wars-episode-i-the-visual-dictionary",
   "t": "Star Wars: Episode I The Visual Dictionary",
   "line": "visual",
   "pub": "DK Publishing",
   "year": 1999,
   "scope": "Visual dictionary - The Phantom Menace",
   "syn": "Annotated photography of the props, costumes, droids and equipment of The Phantom Menace, with cut-away drawings from ILM specialists.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Episode_I_The_Visual_Dictionary",
   "note": "By David West Reynolds, 64 pages, published May 1999. Second book in DK's Visual Dictionary line after Star Wars: The Visual Dictionary (1998). Its contents were folded into Star Wars: The Complete Visual Dictionary (2006) and later superseded by Star Wars: The Phantom Menace: The Expanded Visual Dictionary (2012)."
  },
  {
   "id": "inside-the-worlds-of-star-wars-episode-i",
   "t": "Inside the Worlds of Star Wars: Episode I",
   "line": "visual",
   "pub": "DK Publishing",
   "year": 2000,
   "scope": "Cross-section art book - Episode I locations",
   "syn": "Cross-section artwork, maps and scale drawings of the places of The Phantom Menace, from Otoh Gunga and Mos Espa to the Theed palace.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/Inside_the_Worlds_of_Star_Wars:_Episode_I",
   "note": "US edition subtitled The Complete Guide to the Incredible Locations. 48 pages, October 2000; text by Kristin Lund, edited by Cynthia O'Neill, cross-section art by Hans Jenssen and Richard Chasemore. This volume covers locations, not vehicles. Two collision risks: Inside the Worlds of Star Wars Trilogy (James Luceno, DK, 2004) is a different book, and DK's Incredible Cross-Sections line is a separate series covering craft."
  },
  {
   "id": "star-wars-attack-of-the-clones-incredible-cr",
   "t": "Star Wars: Attack of the Clones Incredible Cross-Sections",
   "line": "visual",
   "pub": "DK",
   "year": 2002,
   "scope": "Incredible cross-sections",
   "syn": "Cross-section drawings of Episode II's new ships and vehicles, among them Obi-Wan's starfighter, Anakin's speeder, Padmé's starship and bounty hunter craft.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/datenbank/ausgabe/attack-of-the-clones-incredible-cross-sections-9780789485748",
   "note": "Curtis Saxton; drawings by Hans Jenssen and Richard Chasemore; 32 pages hardcover; ISBN 9780789485748; DK, 2002-04-23."
  },
  {
   "id": "star-wars-attack-of-the-clones-visual-dictio",
   "t": "Star Wars: Attack of the Clones Visual Dictionary",
   "line": "visual",
   "pub": "DK",
   "year": 2002,
   "scope": "Visual dictionary",
   "syn": "Visual guide to Episode II's people and forces, including Anakin, Obi-Wan, Padmé, Mace Windu, Count Dooku, young Boba Fett, bounty hunters, battle droids and clone troopers.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/datenbank/ausgabe/attack-of-the-clones-visual-dictionary-9780789485885",
   "note": "David West Reynolds; 64 pages; ISBN 9780789485885."
  },
  {
   "id": "inside-the-worlds-of-star-wars-attack-of-the",
   "t": "Inside the Worlds of Star Wars: Attack of the Clones",
   "line": "visual",
   "pub": "DK",
   "year": 2003,
   "scope": "Inside the Worlds guide",
   "syn": "Guide to Episode II's locations, including Coruscant, Kamino, Naboo and Tatooine, using maps and cross-sections to show their cities, cultures, people and politics.",
   "cont": "legends",
   "src": "https://youtini.com/media/inside-the-worlds-of-star-wars-attack-of-the-clones",
   "note": "Simon Beecroft and Curtis Saxton; illustrated by Richard Chasemore and Hans Jenssen; 40 pages; ISBN 9780789492272."
  },
  {
   "id": "inside-the-worlds-of-star-wars-trilogy",
   "t": "Inside the Worlds of Star Wars Trilogy",
   "line": "visual",
   "pub": "DK",
   "year": 2004,
   "scope": "Inside the Worlds guide",
   "syn": "Guide to the planets and dwellings of the original trilogy, from the Hoth battlefield to Jabba's palace on Tatooine, with detailed cutaway illustrations.",
   "cont": "legends",
   "src": "https://publishersweekly.com/9780756603076",
   "note": "James Luceno; illustrated by Richard Chasemore and Hans Jenssen; 47 pages; ISBN 9780756603076."
  },
  {
   "id": "star-wars-complete-locations-2005",
   "t": "Star Wars: Complete Locations (2005)",
   "line": "visual",
   "pub": "DK",
   "year": 2005,
   "scope": "Locations atlas",
   "syn": "Compiles the Inside the Worlds books and adds Episode III, with more than 50 cross-section artworks and 3-D maps of locations across the six films.",
   "cont": "legends",
   "src": "https://youtini.com/media/complete-locations-2005",
   "note": "Kristin Lund, Simon Beecroft, Kerrie Dougherty and James Luceno; 176 pages; 17 October 2005."
  },
  {
   "id": "star-wars-revenge-of-the-sith-incredible-cro",
   "t": "Star Wars: Revenge of the Sith Incredible Cross-Sections",
   "line": "visual",
   "pub": "DK",
   "year": 2005,
   "scope": "Incredible cross-sections",
   "syn": "Cutaway drawings of more than eighteen vehicles from Revenge of the Sith, showing cockpits, engines, hyperdrives and construction details.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/datenbank/ausgabe/revenge-of-the-sith-incredible-cross-sections-9780756611293",
   "note": "Curtis Saxton; drawings by Hans Jenssen and Richard Chasemore; 32 pages hardcover; ISBN 9780756611293; DK, 2005-04-02."
  },
  {
   "id": "star-wars-revenge-of-the-sith-visual-diction",
   "t": "Star Wars: Revenge of the Sith Visual Dictionary",
   "line": "visual",
   "pub": "DK",
   "year": 2005,
   "scope": "Visual dictionary",
   "syn": "Annotated photographs and film stills of Episode III's characters, creatures, costumes, droids and equipment, with a first look beneath General Grievous's head armor.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/datenbank/ausgabe/revenge-of-the-sith-visual-dictionary-9780756611286",
   "note": "James Luceno; 64 pages hardcover; ISBN 9780756611286; DK, 2005-04-02."
  },
  {
   "id": "star-wars-the-ultimate-visual-guide",
   "t": "Star Wars: The Ultimate Visual Guide",
   "line": "visual",
   "pub": "DK",
   "year": 2005,
   "scope": "Visual guide",
   "syn": "Illustrated reference with over 1,000 images covering the films, the Expanded Universe, behind-the-scenes production, collectibles and fandom; foreword by Ian McDiarmid.",
   "cont": "legends",
   "src": "https://youtini.com/media/star-wars-the-ultimate-visual-guide",
   "note": "Ryder Windham; 19 September 2005."
  },
  {
   "id": "star-wars-the-complete-visual-dictionary",
   "t": "Star Wars: The Complete Visual Dictionary",
   "line": "visual",
   "pub": "DK",
   "year": 2006,
   "scope": "Visual dictionary",
   "syn": "Gathers the four earlier film Visual Dictionaries on characters, weapons, droids and creatures, with new pages on Mustafar, Utapau, Order 66 and the sarlacc.",
   "cont": "legends",
   "src": "https://youtini.com/media/star-wars-the-complete-visual-dictionary",
   "note": "David West Reynolds, James Luceno and Ryder Windham; 25 September 2006; reissued in 2012."
  },
  {
   "id": "star-wars-complete-cross-sections",
   "t": "Star Wars: Complete Cross-Sections",
   "line": "visual",
   "pub": "DK",
   "year": 2007,
   "scope": "Incredible cross-sections",
   "syn": "Collects the four Incredible Cross-Sections books in one volume, with cutaways of the saga's ships and vehicles and notes on their weapons, defenses and propulsion.",
   "cont": "legends",
   "src": "https://www.biblio.com/star-wars-complete-cross-by-saxton-curtis-dougherty/work/405337",
   "note": "Curtis Saxton, Kerrie Dougherty and others; 19 March 2007; ISBN 9780756627041."
  },
  {
   "id": "star-wars-the-clone-wars-the-visual-guide",
   "t": "Star Wars: The Clone Wars: The Visual Guide",
   "line": "visual",
   "pub": "DK",
   "year": 2008,
   "scope": "Visual guide",
   "syn": "A guide to the characters, locations, battles and vehicles of The Clone Wars, covering both the 2008 cinema film and the animated television series.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/?p=106551",
   "note": "Heather Scott and Jason Fry; 144 pages, hardcover; ISBN 978-0-7566-4121-4; 26 July 2008."
  },
  {
   "id": "star-wars-the-clone-wars-the-visual-guide-ul",
   "t": "Star Wars: The Clone Wars: The Visual Guide: Ultimate Battles",
   "line": "visual",
   "pub": "DK",
   "year": 2009,
   "scope": "Visual guide",
   "syn": "Uses images, illustrations and diagrams to cover the battles of The Clone Wars television series, along with its weapons, starships, strategies and spies.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/?p=106577",
   "note": "Jason Fry; 144 pages; ISBN 978-0-7566-5202-9; August 2009."
  },
  {
   "id": "star-wars-the-clone-wars-the-visual-guide-ne",
   "t": "Star Wars: The Clone Wars: The Visual Guide: New Battlefronts",
   "line": "visual",
   "pub": "DK",
   "year": 2010,
   "scope": "Visual guide",
   "syn": "Follows the first two seasons of The Clone Wars to new battlefronts, covering bounty hunters, other characters, vehicles, weapons, equipment and exotic worlds.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/?p=106682",
   "note": "Jason Fry; 128 pages, hardcover; ISBN 978-0-7566-6532-6; 30 August 2010."
  },
  {
   "id": "star-wars-the-clone-wars-incredible-vehicles",
   "t": "Star Wars: The Clone Wars: Incredible Vehicles",
   "line": "visual",
   "pub": "DK",
   "year": 2011,
   "scope": "Incredible cross-sections",
   "syn": "Cross-sections of Republic and Separatist spacecraft, aircraft and land vehicles from The Clone Wars series, with ten annotated cutaways by Richard Chasemore.",
   "cont": "legends",
   "src": "https://jedi-bibliothek.de/datenbank/ausgabe/the-clone-wars-incredible-vehicles-9780756686918",
   "note": "Jason Fry; art by Richard Chasemore; August 2011; ISBN 978-0-7566-8691-8."
  },
  {
   "id": "star-wars-rebels-the-visual-guide",
   "t": "Star Wars Rebels: The Visual Guide",
   "line": "visual",
   "pub": "DK",
   "year": 2014,
   "scope": "Visual guide",
   "syn": "A companion to the Star Wars Rebels animated series, covering its episodes, characters, weapons, vehicles and locations, with annotated vehicle art.",
   "cont": "canon",
   "src": "https://blackwells.co.uk/bookshop/product/Star-Wars-Rebels-by-Adam-Bray-author-David-Fentiman-editor-Lucasfilm-Ltd/9781409353300",
   "note": "Adam Bray; August 2014; UK ISBN 9781409353300."
  },
  {
   "id": "star-wars-rebels-epic-battles",
   "t": "Star Wars Rebels: Epic Battles",
   "line": "visual",
   "pub": "DK",
   "year": 2015,
   "scope": "Visual guide",
   "syn": "A fact-filled companion to the first two series of Star Wars Rebels, covering key scenes, characters, weapons, vehicles and locations from the show.",
   "cont": "canon",
   "src": "https://blackwells.co.uk/bookshop/product/Epic-Battles-by-Adam-Bray-author-Walt-Disney-Pictures-associated-with-work/9780241198247",
   "note": "Adam Bray; 141 pages; October 2015; UK ISBN 9780241198247."
  },
  {
   "id": "star-wars-absolutely-everything-you-need-to-",
   "t": "Star Wars: Absolutely Everything You Need to Know",
   "line": "visual",
   "pub": "DK",
   "year": 2015,
   "scope": "General reference - canon fact compendium",
   "syn": "DK's canon fact compendium of lists, facts and questions and answers across the characters, worlds and technology of the films and series.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Absolutely_Everything_You_Need_to_Know",
   "note": "An Updated and Expanded edition followed on 3 October 2017. Wookieepedia records that the book carries a disclaimer and that a few details were later declared non-canon."
  },
  {
   "id": "star-wars-the-force-awakens-incredible-cross",
   "t": "Star Wars: The Force Awakens: Incredible Cross-Sections",
   "line": "visual",
   "pub": "DK",
   "year": 2015,
   "scope": "Incredible cross-sections",
   "syn": "Labeled cutaway art of craft from The Force Awakens, including Poe's X-wing, TIE fighters, the Millennium Falcon and the Finalizer, with notes on how they work.",
   "cont": "canon",
   "src": "https://www.parkablogs.com/content/book-review-star-wars-force-awakens-incredible-cross-sections",
   "note": "Jason Fry; illustrated by Kemp Remillard; 48 pages; 18 December 2015."
  },
  {
   "id": "star-wars-the-force-awakens-the-visual-dicti",
   "t": "Star Wars: The Force Awakens: The Visual Dictionary",
   "line": "visual",
   "pub": "DK",
   "year": 2015,
   "scope": "Visual dictionary",
   "syn": "Guide to the film's characters, droids, aliens and creatures, with their costumes, weapons and accessories, plus three cutaway models made by an ILM model maker.",
   "cont": "canon",
   "src": "https://penguinrandomhouse.com/books/533307/star-wars-the-force-awakens-the-visual-dictionary-by-pablo-hidalgo",
   "note": "Pablo Hidalgo; 80 pages; 18 December 2015; ISBN 9781465438164."
  },
  {
   "id": "star-wars-character-encyclopedia-updated-and",
   "t": "Star Wars Character Encyclopedia: Updated and Expanded",
   "line": "visual",
   "pub": "DK",
   "year": 2016,
   "scope": "Character reference - 200+ entries",
   "syn": "Alphabetical character reference covering more than 200 figures, rebuilt for canon and extended to take in The Force Awakens.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-character-encyclopedia-updated-and-expanded/dk/9780241232217",
   "note": "Revision of DK's 2011 Star Wars Character Encyclopedia (Legends-era). Near-collision with the 2021 Updated and Expanded Edition listed separately below; the two are different books."
  },
  {
   "id": "star-wars-aliens-and-ships-of-the-galaxy",
   "t": "Star Wars: Aliens and Ships of the Galaxy",
   "line": "visual",
   "pub": "Studio Fun International",
   "year": 2016,
   "scope": "Reference guide",
   "syn": "Combines Aliens of the Galaxy and Ships of the Galaxy, covering creatures and then craft such as Jedi starfighters and the Millennium Falcon, with two posters.",
   "cont": "canon",
   "src": "https://youtini.com/media/aliens-and-ships-of-the-galaxy",
   "note": "Jason Fry and Benjamin Harper; 1 November 2016."
  },
  {
   "id": "star-wars-complete-locations",
   "t": "Star Wars: Complete Locations",
   "line": "visual",
   "pub": "DK",
   "year": 2016,
   "scope": "Locations reference - cutaways and 3D maps",
   "syn": "Cutaway artwork and three-dimensional maps of the saga's key locations, from Coruscant and the Death Star to Maz Kanata's castle.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Complete_Locations_(2016)",
   "note": "Title collision: a 2005 Legends volume carries the same name. This is the 2016 canon-updated edition (UK printing subtitled Updated Edition), with four new cross-sections and The Force Awakens material."
  },
  {
   "id": "star-wars-galactic-atlas",
   "t": "Star Wars: Galactic Atlas",
   "line": "visual",
   "pub": "Egmont UK",
   "year": 2016,
   "scope": "Illustrated galactic atlas",
   "syn": "Illustrated atlas of the canon galaxy, mapping the worlds of the films and series across large hand-drawn regional plates.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Galactic_Atlas",
   "note": "Written by Emil Fortune, illustrated by Tim McDonagh. Published in the US by Disney-Lucasfilm Press in December 2016 under the title Star Wars Galactic Maps: An Illustrated Atlas of the Star Wars Universe. An updated edition adding seven locations was issued 6 November 2025 under the same title."
  },
  {
   "id": "star-wars-rogue-one-the-ultimate-visual-guid",
   "t": "Star Wars: Rogue One: The Ultimate Visual Guide",
   "line": "visual",
   "pub": "DK Publishing",
   "year": 2016,
   "scope": "Visual guide - Rogue One",
   "syn": "Character and hardware profiles for Rogue One, with newly commissioned annotated cross-sections of its vehicles and mapped-out locations.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Rogue_One:_The_Ultimate_Visual_Guide",
   "note": "By Pablo Hidalgo, 200 pages, published December 16, 2016 alongside the film. Post-2014 DK title, so canon. Known to contain several errors (misspelled names, shoretroopers captioned as sandtroopers)."
  },
  {
   "id": "star-wars-made-easy-a-beginner-s-guide-to-a-",
   "t": "Star Wars Made Easy: A Beginner's Guide to a Galaxy Far, Far Away",
   "line": "visual",
   "pub": "DK",
   "year": 2017,
   "scope": "Beginner's guide to the saga",
   "syn": "Short question-and-answer primer aimed at newcomers, explaining the saga's people, factions and terminology at a glance.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-made-easy/christian-blauvelt/9780241305751",
   "note": "By Christian Blauvelt. An out-of-universe primer to the saga rather than a gazetteer of the galaxy."
  },
  {
   "id": "star-wars-the-last-jedi-incredible-cross-sec",
   "t": "Star Wars: The Last Jedi: Incredible Cross-Sections",
   "line": "visual",
   "pub": "DK",
   "year": 2017,
   "scope": "Incredible cross-sections",
   "syn": "Shows the inner workings of 13 vehicles from The Last Jedi through full-color cutaway illustrations with labeled callouts and explanatory text.",
   "cont": "canon",
   "src": "https://cbcbooks.org/cbc_book/star-wars-the-last-jedi-incredible-cross-sections/",
   "note": "Jason Fry; illustrated by Kemp Remillard; 15 December 2017; ISBN 9781465455529."
  },
  {
   "id": "star-wars-the-last-jedi-the-visual-dictionar",
   "t": "Star Wars: The Last Jedi: The Visual Dictionary",
   "line": "visual",
   "pub": "DK",
   "year": 2017,
   "scope": "Visual dictionary",
   "syn": "Explores the characters, creatures, droids, locations and technology of The Last Jedi with more than 100 images and text by Pablo Hidalgo.",
   "cont": "canon",
   "src": "https://www.penguinrandomhouse.com/books/558520/star-wars-the-last-jedi-the-visual-dictionary-by-pablo-hidalgo/9781465495785",
   "note": "Pablo Hidalgo; 80 pages; 15 December 2017; ISBN 9781465455512."
  },
  {
   "id": "star-wars-the-visual-encyclopedia",
   "t": "Star Wars: The Visual Encyclopedia",
   "line": "visual",
   "pub": "DK",
   "year": 2017,
   "scope": "General encyclopedia - 3,000 entries",
   "syn": "Thematic encyclopedia of roughly 3,000 characters, worlds, ships and technologies, grouped by subject rather than alphabetically.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_The_Visual_Encyclopedia",
   "note": "Not a DK Visual Dictionary despite the name; it is a standalone thematic encyclopedia by Adam Bray, Cole Horton and Tricia Barr."
  },
  {
   "id": "solo-a-star-wars-story-the-official-guide",
   "t": "Solo: A Star Wars Story: The Official Guide",
   "line": "visual",
   "pub": "DK",
   "year": 2018,
   "scope": "Visual guide",
   "syn": "Visual guide to the young Han Solo film: the planets, vehicles, aliens, characters and props, plus a Millennium Falcon cross-section by Richard Chasemore.",
   "cont": "canon",
   "src": "https://cbcbooks.org/cbc_book/solo-a-star-wars-story-the-official-guide/",
   "note": "Pablo Hidalgo; ISBN 9781465466907."
  },
  {
   "id": "star-wars-encyclopedia-of-starfighters-and-o",
   "t": "Star Wars Encyclopedia of Starfighters and Other Vehicles",
   "line": "visual",
   "pub": "DK",
   "year": 2018,
   "scope": "Vehicle compendium - 200+ craft",
   "syn": "Compendium of more than 200 canon vehicles, from starfighters and freighters to ground transports, with origins and operators.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-encyclopedia-of-starfighters-and-other-vehicles/landry-q-walker/9780241310113",
   "note": "By Landry Q. Walker. A second edition under the identical title, rewritten by Brandon Wainerdi with 70+ new vehicles and the first canon MGLT figures, was published by DK in September 2025."
  },
  {
   "id": "star-wars-alien-archive",
   "t": "Star Wars: Alien Archive",
   "line": "visual",
   "pub": "Egmont UK",
   "year": 2018,
   "scope": "Species compendium - 200+ aliens",
   "syn": "Illustrated guide to over 200 species, framed as a traveller's journal recovered from the Graf Archive and annotated by an archivist with facts, legends and famous members.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-alien-archive/egmont-publishing-uk/9781405288477",
   "note": "UK subtitle: An Illustrated Guide to the Species of the Galaxy. Egmont UK, 4 October 2018, 160 pages, ISBN 9781405288477, illustrated by Tim McDonagh; US edition from Disney-Lucasfilm Press 29 April 2019. In-universe conceit is an unknown traveller's journal found in the Graf Archive and restored by an archivist, covering locations such as the Mos Eisley cantina, Maz's castle and Jedha. Half in-universe in voice."
  },
  {
   "id": "star-wars-the-complete-visual-dictionary-new",
   "t": "Star Wars: The Complete Visual Dictionary, New Edition",
   "line": "visual",
   "pub": "DK",
   "year": 2018,
   "scope": "Visual dictionary",
   "syn": "Reference to characters, creatures, vehicles, weapons and props with more than 1,500 images, updated to include The Force Awakens and The Last Jedi.",
   "cont": "canon",
   "src": "https://penguinrandomhouse.com/books/586309/star-wars-the-complete-visual-dictionary-new-edition-by-pablo-hidalgo",
   "note": "Pablo Hidalgo, David Reynolds, James Luceno, Ryder Windham, Jason Fry; 352 pages; ISBN 9781465475473; on sale 18 September 2018."
  },
  {
   "id": "star-wars-women-of-the-galaxy",
   "t": "Star Wars: Women of the Galaxy",
   "line": "visual",
   "pub": "Chronicle Books",
   "year": 2018,
   "scope": "Character reference - 75 women",
   "syn": "Profiles of seventy-five women from across the saga, each newly illustrated, with story context and production background.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-women-of-the-galaxy/amy-ratcliffe/9781452166315",
   "note": "By Amy Ratcliffe. Out-of-universe in voice, and a handful of profiles reach into Legends and Infinities material. An Updated and Expanded edition of 288 pages followed on 24 April 2025."
  },
  {
   "id": "star-wars-the-rise-of-skywalker-the-visual-d",
   "t": "Star Wars: The Rise of Skywalker: The Visual Dictionary",
   "line": "visual",
   "pub": "DK",
   "year": 2019,
   "scope": "Visual dictionary",
   "syn": "A companion to the final chapter of the Skywalker saga, with more than 600 images and five cross-section artworks.",
   "cont": "canon",
   "src": "https://penguinrandomhouse.com/books/607902/star-wars-the-rise-of-skywalker-the-visual-dictionary-by-pablo-hidalgo",
   "note": "Pablo Hidalgo; foreword by Chris Terrio; 200 pages; ISBN 9781465479037; hardcover 20 December 2019, ebook 23 December 2019."
  },
  {
   "id": "ultimate-star-wars-new-edition",
   "t": "Ultimate Star Wars, New Edition",
   "line": "visual",
   "pub": "DK",
   "year": 2019,
   "scope": "Encyclopedic guide",
   "syn": "Encyclopedia of major characters, creatures, locations, battles, droids and vehicles, updated to take in The Last Jedi, Solo, Resistance and part of The Rise of Skywalker.",
   "cont": "canon",
   "src": "https://penguinrandomhouse.com/books/608236/ultimate-star-wars-new-edition-by-dk/",
   "note": "Adam Bray, Cole Horton, Tricia Barr, Ryder Windham, Daniel Wallace; foreword by Anthony Daniels; 352 pages; ISBN 9781465495648; on sale 12 November 2019."
  },
  {
   "id": "star-wars-the-lightsaber-collection",
   "t": "Star Wars: The Lightsaber Collection",
   "line": "visual",
   "pub": "Insight Editions",
   "year": 2020,
   "scope": "Weapon reference - lightsabers",
   "syn": "Catalogue of lightsabers across the saga, each hilt newly rendered, with the history of its builder and the hands it passed through.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_The_Lightsaber_Collection",
   "note": "By Daniel Wallace. Out-of-universe in voice, and a weapon catalogue rather than galactic reference."
  },
  {
   "id": "the-star-wars-book",
   "t": "The Star Wars Book",
   "line": "visual",
   "pub": "DK",
   "year": 2020,
   "scope": "Thematic reference - galaxy, Force, factions",
   "syn": "Essay-led reference organised by theme: the galaxy itself, its technology, the Force, the Skywalkers, and the powers that ruled.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/The_Star_Wars_Book",
   "note": "Full cover subtitle: Expand Your Knowledge of a Galaxy Far, Far Away. By Pablo Hidalgo, Cole Horton and Dan Zehr; a few sidebars reference Legends material."
  },
  {
   "id": "star-wars-character-encyclopedia-updated-a-2",
   "t": "Star Wars Character Encyclopedia: Updated and Expanded Edition",
   "line": "visual",
   "pub": "DK",
   "year": 2021,
   "scope": "Character reference - 275+ entries",
   "syn": "Expanded character reference of more than 275 entries, taking the encyclopedia through The Rise of Skywalker and The Mandalorian.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-character-encyclopedia-updated-and-expanded-edition/simon-beecroft/pablo-hidalgo/9780241531624",
   "note": "Distinct from the 2016 Updated and Expanded: 288 pages, credited to Simon Beecroft, Pablo Hidalgo, Elizabeth Dowsett, Amy Richau and Dan Zehr."
  },
  {
   "id": "star-wars-skywalker-a-family-at-war",
   "t": "Star Wars Skywalker: A Family at War",
   "line": "visual",
   "pub": "DK",
   "year": 2021,
   "scope": "Family history - the Skywalker line",
   "syn": "Narrative history of the Skywalker line from Anakin to Ben Solo, tracing the family's falls and returns across the whole saga.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-skywalker-a-family-at-war/kristin-baver/9780241467763",
   "note": "By Kristin Baver. Styled on UK printings as Star Wars Skywalker - A Family At War. Narrative biography rather than illustrated gazetteer."
  },
  {
   "id": "star-wars-the-clone-wars-character-encyclope",
   "t": "Star Wars: The Clone Wars Character Encyclopedia: Join the Battle!",
   "line": "visual",
   "pub": "DK",
   "year": 2021,
   "scope": "Character reference - The Clone Wars",
   "syn": "Character reference for The Clone Wars, covering more than 350 clones, Jedi, droids and bounty hunters from across the series.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-the-clone-wars-character-encyclopedia/jason-fry/9780241492833",
   "note": "By Jason Fry. Rebuilt from his 2010 DK book of the same base title, which is Legends-era; this 2021 edition carries the Join the Battle! subtitle and covers Clone Force 99."
  },
  {
   "id": "star-wars-dawn-of-rebellion-the-visual-guide",
   "t": "Star Wars: Dawn of Rebellion: The Visual Guide",
   "line": "visual",
   "pub": "DK",
   "year": 2023,
   "scope": "Visual guide",
   "syn": "Covers the years between Revenge of the Sith and A New Hope, with the characters, places, vehicles and weapons of the early Rebellion.",
   "cont": "canon",
   "src": "https://www.penguinrandomhouse.com/books/730975/star-wars-dawn-of-rebellion-the-visual-guide-by-dk/9780744087345/",
   "note": "5 December 2023, 144 pages, ISBN 9780744087345."
  },
  {
   "id": "star-wars-the-high-republic-character-encycl",
   "t": "Star Wars: The High Republic Character Encyclopedia",
   "line": "visual",
   "pub": "DK",
   "year": 2023,
   "scope": "Character reference - High Republic era",
   "syn": "Character reference for the High Republic era, with over 250 Jedi, Nihil, mercenaries and creatures from the publishing initiative.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-the-high-republic-character-encyclopedia/amy-richau/megan-crouse/9780241605875",
   "note": "By Amy Richau and Megan Crouse."
  },
  {
   "id": "star-wars-the-high-republic-chronicles-of-th",
   "t": "Star Wars: The High Republic: Chronicles of the Jedi",
   "line": "visual",
   "pub": "Insight Editions",
   "year": 2023,
   "scope": "Era guide - High Republic",
   "syn": "Illustrated guide to the High Republic: its Jedi, starships, lightsaber designs and the frontier the Order was pushing into.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-the-high-republic-chronicles-of-the-jedi-an-illustrated-guide-to-the-galaxys-golden-age/cole-horton/9781803363455",
   "note": "Insight Editions is the publisher of record: US edition 21 March 2023, ISBN 9781647226442, 160 pages, by Cole Horton with illustrator Yihyoung Li. Titan Books issued only the UK edition (28 February 2023, ISBN 9781803363455). The publisher blurb calls it an in-universe guide to the Jedi Knights."
  },
  {
   "id": "star-wars-encyclopedia-the-comprehensive-gui",
   "t": "Star Wars Encyclopedia: The Comprehensive Guide to the Star Wars Galaxy",
   "line": "visual",
   "pub": "DK",
   "year": 2024,
   "scope": "General encyclopedia - 2,200 entries",
   "syn": "DK's single-volume canon encyclopedia, some 2,200 entries on characters, worlds, vehicles and tech; an updated rebuild of Ultimate Star Wars and its 2019 New Edition.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-encyclopedia/dan-brooks/megan-crouse/9780241661628",
   "note": "448 pages, by Dan Brooks, Megan Crouse and others; UK release 7 November 2024, US 19 November 2024. Wookieepedia states it is an updated version of Ultimate Star Wars (2015) and Ultimate Star Wars, New Edition (2019), so it recycles earlier DK material rather than being a fresh compilation. Distinct from The Complete Star Wars Encyclopedia (2008, Legends)."
  },
  {
   "id": "star-wars-the-high-republic-the-lightsaber-c",
   "t": "Star Wars: The High Republic: The Lightsaber Collection",
   "line": "visual",
   "pub": "Insight Editions",
   "year": 2024,
   "scope": "Weapon reference - High Republic sabers",
   "syn": "Fifty-plus lightsabers of the High Republic era rendered in detail, with the histories of the Jedi who carried them.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-the-high-republic-the-lightsaber-collection/daniel-wallace/lukasz-liszko/9781835410165",
   "note": "Wookieepedia gives Insight Editions, 29 October 2024, more than 50 High Republic hilts including Vernestra Rwoh's lightwhip and Stellan Gios' crossguard, drawn from publishing, animation and VR. By Daniel Wallace with Lukasz Liszko and Ryan Valle. Titan Books issued only the UK edition (ISBN 9781835410165, 156 pages)."
  },
  {
   "id": "star-wars-complete-locations-new-edition",
   "t": "Star Wars: Complete Locations, New Edition",
   "line": "visual",
   "pub": "DK",
   "year": 2025,
   "scope": "Locations reference - cutaways and 3D maps",
   "syn": "Rebuilt edition of the locations cutaway book, adding sites from The Mandalorian and Andor and an official galaxy map.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-complete-locations-new-edition/jason-fry/emily-shkoukani/9780241658055",
   "note": "224 pages, credited to Jason Fry and Emily Shkoukani with the original authors. The most recent printed carrier of the official canon galaxy map."
  },
  {
   "id": "star-wars-the-acolyte-visual-guide",
   "t": "Star Wars: The Acolyte Visual Guide",
   "line": "visual",
   "pub": "DK",
   "year": 2025,
   "scope": "Visual guide",
   "syn": "A guide to the High Republic series The Acolyte, covering its characters, locations, vehicles and technology, with production details.",
   "cont": "canon",
   "src": "https://www.penguinrandomhouse.com/books/767822/star-wars-the-acolyte-visual-guide-by-pablo-hidalgo/9780593968024",
   "note": "Pablo Hidalgo; 17 June 2025, 128 pages, ISBN 9780593958605 (hardcover)."
  },
  {
   "id": "star-wars-the-mandalorian-visual-guide",
   "t": "Star Wars: The Mandalorian Visual Guide",
   "line": "visual",
   "pub": "DK",
   "year": 2026,
   "scope": "Visual guide",
   "syn": "A guide to three seasons of The Mandalorian: Din Djarin's armour and gadgets, Grogu, the Way, and the workings of the Razor Crest.",
   "cont": "canon",
   "src": "https://www.penguinrandomhouse.com/books/807011/star-wars-the-mandalorian-visual-guide-by-pablo-hidalgo",
   "note": "Pablo Hidalgo; 26 May 2026, 232 pages, ISBN 9798217136667."
  },
  {
   "id": "star-wars-galactic-phrase-book-travel-guide",
   "t": "Star Wars: Galactic Phrase Book & Travel Guide",
   "line": "inuniverse",
   "pub": "Del Rey",
   "year": 2001,
   "scope": "In-universe travel and language guide",
   "syn": "A travel guide and phrase book covering greetings, directions, dining and bargaining in Huttese, Bocce, Ewokese, Gungan and Wookiee-speak.",
   "cont": "legends",
   "src": "https://penguinrandomhouse.com/books/21926/star-wars-galactic-phrase-book-and-travel-guide-by-ben-burtt/9780345440747",
   "note": "Ben Burtt, illustrated by Sergio Aragonés; 7 August 2001, 192 pages, ISBN 9780345440747."
  },
  {
   "id": "the-wildlife-of-star-wars-a-field-guide",
   "t": "The Wildlife of Star Wars: A Field Guide",
   "line": "inuniverse",
   "pub": "Chronicle Books",
   "year": 2001,
   "scope": "In-universe field guide",
   "syn": "A field guide to Star Wars creatures from the films and beyond, written as the journal of a fictional zoologist, Lyrre T'enna.",
   "cont": "legends",
   "src": "https://www.jedipedia.net/wiki/The_Wildlife_of_Star_Wars",
   "note": "Terryl Whitlatch and Bob Carrau, 176 pages, ISBN 0811847365."
  },
  {
   "id": "holonet-news",
   "t": "HoloNet News",
   "line": "inuniverse",
   "pub": "Lucasfilm",
   "year": 2002,
   "scope": "In-universe news website (not a book)",
   "syn": "Lucasfilm's in-universe news service, run as twelve weekly issues online in the months before Attack of the Clones. A website, not a print volume.",
   "cont": "legends",
   "src": "https://starwars.archivum.wiki/article/HoloNet_News_(original_website)",
   "note": "Not a book. HoloNet News was a promotional website at holonetnews.com, written by Pablo Hidalgo and Paul Ens with illustrations by Joe Corroney, publishing twelve weekly issues from February 28 to May 16, 2002, the film's release day. The twelve issues were numbered 45-56 inside in-universe volume 531. Lucasfilm retired the site in October 2013 and redirected it to StarWars.com. Distinct from the in-universe HoloNet News service and from the Republic HoloNet News columns later carried in Star Wars Insider."
  },
  {
   "id": "star-wars-the-force-awakens-rey-s-survival-g",
   "t": "Star Wars: The Force Awakens: Rey's Survival Guide",
   "line": "inuniverse",
   "pub": "Egmont UK",
   "year": 2015,
   "scope": "In-universe field journal - Jakku",
   "syn": "Rey's own annotated notebook on surviving Jakku: salvage runs, ship wrecks, local hazards and the leavings of the battle there.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-the-force-awakens-reys-survival-guide/lucasfilm/9781405280501",
   "note": "Egmont UK edition: 18 December 2015, 96 pages, hardback, ISBN 9781405280501, carrying Journey to Star Wars: The Force Awakens branding. A US replica-journal edition came from Studio Fun International in December 2015; its credit to Jason Fry is unconfirmed."
  },
  {
   "id": "star-wars-propaganda-a-history-of-persuasive",
   "t": "Star Wars Propaganda: A History of Persuasive Art in the Galaxy",
   "line": "inuniverse",
   "pub": "Harper Design",
   "year": 2016,
   "scope": "In-universe art history - persuasive art",
   "syn": "In-universe history of persuasive art spanning the seven saga films through The Force Awakens, with fifty artworks made for the volume and credited to invented artists.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars_Propaganda:_A_History_of_Persuasive_Art_in_the_Galaxy",
   "note": "By Pablo Hidalgo; Harper Design with becker&mayer!, 25 October 2016, 112 pages, fifty artworks created specifically for the volume plus ten detachable prints. Covers all seven films then released, including The Force Awakens."
  },
  {
   "id": "star-wars-poe-dameron-flight-log",
   "t": "Star Wars: Poe Dameron: Flight Log",
   "line": "inuniverse",
   "pub": "Studio Fun International",
   "year": 2016,
   "scope": "In-universe pilot's log",
   "syn": "An in-universe flight log about the life of Poe Dameron, the best pilot in the galaxy, before he joined the Resistance.",
   "cont": "canon",
   "src": "https://mitpressbookstore.mit.edu/book/9780794437183",
   "note": "Michael Kogge; Studio Fun International; 96 pages; ISBN 9780794437183; 1 November 2016."
  },
  {
   "id": "star-wars-the-rebel-files-collected-intellig",
   "t": "Star Wars: The Rebel Files: Collected Intelligence of the Alliance",
   "line": "inuniverse",
   "pub": "becker&mayer!",
   "year": 2017,
   "scope": "In-universe dossier - Rebel Alliance",
   "syn": "The Alliance's own working file, recovered and annotated by the Resistance: charters, intelligence reports and operational records.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_The_Rebel_Files",
   "note": "By Daniel Wallace, 176 pages. The wiki gives the full published title as The Rebel Files: Collected Intelligence of the Alliance. becker&mayer! boxed set with removable inserts, 21 November 2017 (1 December 2017 Australia); Chronicle Books book-only hardcover 3 July 2018. In-universe annotators include Leia Organa, Mon Mothma, Poe Dameron and Admiral Ackbar."
  },
  {
   "id": "star-wars-millennium-falcon-owners-workshop-",
   "t": "Star Wars: Millennium Falcon: Owners' Workshop Manual",
   "line": "inuniverse",
   "pub": "Insight Editions",
   "year": 2018,
   "scope": "In-universe technical manual - Millennium Falcon",
   "syn": "Haynes-format technical manual for the YT-1300 freighter, cutaways and systems of Han Solo's Falcon; Insight's 2018 US issue of the Haynes Falcon manual.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-millennium-falcon/chris-reiff/chris-trevas/9781683835288",
   "note": "Insight Editions US edition, November 2018, ISBN 9781683835288, by Ryder Windham with artists Chris Reiff and Chris Trevas. Haynes Publishing issued the UK edition (ISBN 9781785212222) as YT-1300 Millennium Falcon Owners' Workshop Manual. Wookieepedia's mirror calls it a canonical re-release of the 2011 Millennium Falcon Owner's Workshop Manual (Haynes UK, Del Rey US), a Legends book, updated to align with the new canon."
  },
  {
   "id": "star-wars-scum-and-villainy-case-files-on-th",
   "t": "Star Wars: Scum and Villainy: Case Files on the Galaxy's Most Notorious",
   "line": "inuniverse",
   "pub": "Epic Ink",
   "year": 2018,
   "scope": "In-universe dossier - criminals and bounties",
   "syn": "Case records kept by galactic lawkeepers on the underworld's most wanted, from Hutt cartels to bounty hunters and pirates.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Scum_and_Villainy:_Case_Files_on_the_Galaxy%27s_Most_Notorious",
   "note": "By Pablo Hidalgo. Not the Saga Edition roleplaying book Scum and Villainy."
  },
  {
   "id": "star-wars-smuggler-s-guide",
   "t": "Star Wars: Smuggler's Guide",
   "line": "inuniverse",
   "pub": "Epic Ink",
   "year": 2018,
   "scope": "In-universe replica journal",
   "syn": "A logbook recovered from the Millennium Falcon, annotated in turn by Maz Kanata, Hondo Ohnaka, Dryden Vos, Lando Calrissian and Han Solo.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Star_Wars:_Smuggler%27s_Guide",
   "note": "By Daniel Wallace, 160 pages, part of the deluxe Secrets of the Galaxy line that began with The Jedi Path. First published November 13, 2018 as an Amazon-exclusive deluxe edition from Epic Ink / becker&mayer! (delayed from October 30, 2018); Titan Books' UK edition July 1, 2019 as Star Wars - The Smuggler's Guide; Chronicle Books' standard US edition September 17, 2019."
  },
  {
   "id": "star-wars-rebel-starfighters-owners-workshop",
   "t": "Star Wars: Rebel Starfighters: Owners' Workshop Manual",
   "line": "inuniverse",
   "pub": "Insight Editions",
   "year": 2019,
   "scope": "In-universe technical manual - Rebel fighters",
   "syn": "Technical manual for Alliance and Resistance starfighters, tracing the X-wing, Y-wing, A-wing, B-wing and U-wing designs.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-rebel-starfighters/ryder-windham/9781683839361",
   "note": "By Ryder Windham with Chris Reiff and Chris Trevas."
  },
  {
   "id": "star-wars-the-galactic-explorer-s-guide",
   "t": "Star Wars: The Galactic Explorer's Guide",
   "line": "inuniverse",
   "pub": "Carlton Books",
   "year": 2019,
   "scope": "In-universe travel guide - key worlds",
   "syn": "In-universe traveller's guide to the galaxy's key planets, with diagrams, local detail and an augmented-reality companion app.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Star_Wars:_The_Galactic_Explorer%27s_Guide",
   "note": "By Jason Fry. UK release 14 November 2019, US release 20 December 2019; some listings give the publisher as Welbeck, Carlton's successor imprint."
  },
  {
   "id": "star-wars-the-secrets-of-the-jedi",
   "t": "Star Wars: The Secrets of the Jedi",
   "line": "inuniverse",
   "pub": "Insight Kids",
   "year": 2019,
   "scope": "In-universe guide - the Jedi Order",
   "syn": "A guide to the Jedi Order in Luke Skywalker's voice, with lift-the-flaps and textures, covering the Force, the Order and its history.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_The_Secrets_of_the_Jedi",
   "note": "By Marc Sumerak, illustrated by Sergio Gomez Silvan; first of the Star Wars Secrets series. Not Jude Watson's 2005 Legends novel Secrets of the Jedi. A redesigned edition, Star Wars: The Secrets of the Jedi: The Chronicles of Luke Skywalker, was published by Titan Books on 12 May 2026."
  },
  {
   "id": "star-wars-tie-fighter-owners-workshop-manual",
   "t": "Star Wars: TIE Fighter: Owners' Workshop Manual",
   "line": "inuniverse",
   "pub": "Insight Editions",
   "year": 2019,
   "scope": "In-universe technical manual - TIE series",
   "syn": "Technical manual for the Sienar TIE line, from Imperial fighters to First Order variants, with schematics and pilot equipment.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-tie-fighter/ryder-windham/chris-trevas/9781683835271",
   "note": "By Ryder Windham with Chris Reiff and Chris Trevas. Not the 1994 LucasArts game Star Wars: TIE Fighter."
  },
  {
   "id": "star-wars-galaxy-s-edge-traveler-s-guide-to-",
   "t": "Star Wars: Galaxy's Edge: Traveler's Guide to Batuu",
   "line": "inuniverse",
   "pub": "becker&mayer!",
   "year": 2020,
   "scope": "In-universe travel guide - Batuu",
   "syn": "A visitor's handbook to Batuu and Black Spire Outpost, written for travellers arriving on the old trade-route world.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Galaxy%27s_Edge:_Traveler%27s_Guide_to_Batuu",
   "note": "By Cole Horton. Digital release 23 June 2020, hardcover 21 July 2020. Distinct from the novel Galaxy's Edge: Black Spire."
  },
  {
   "id": "star-wars-battles-that-changed-the-galaxy",
   "t": "Star Wars: Battles that Changed the Galaxy",
   "line": "inuniverse",
   "pub": "DK",
   "year": 2021,
   "scope": "Military history - decisive battles",
   "syn": "In-universe military history of the galaxy's decisive engagements, with new maps, orders of battle and commander profiles.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Battles_That_Changed_the_Galaxy",
   "note": "By Jason Fry, Cole Horton, Chris Kempshall and Amy Ratcliffe. Some listings capitalise the title as Battles That Changed the Galaxy."
  },
  {
   "id": "star-wars-the-secrets-of-the-sith",
   "t": "Star Wars: The Secrets of the Sith",
   "line": "inuniverse",
   "pub": "Insight Kids",
   "year": 2021,
   "scope": "In-universe guide - the Sith",
   "syn": "Companion to Secrets of the Jedi narrated by Palpatine, running through Sith history, doctrine and the uses of the dark side.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_The_Secrets_of_the_Sith",
   "note": "By Marc Sumerak, illustrated by Sergio Gomez Silvan. A redesigned edition, Star Wars: The Secrets of the Sith: The Chronicles of Emperor Palpatine, was published by Titan Books in 2026."
  },
  {
   "id": "star-wars-the-secrets-of-the-bounty-hunters",
   "t": "Star Wars: The Secrets of the Bounty Hunters",
   "line": "inuniverse",
   "pub": "Insight Kids",
   "year": 2022,
   "scope": "In-universe guide - bounty hunters",
   "syn": "Hondo Ohnaka's account of the galaxy's most famous bounty hunters, from Boba Fett and Fennec Shand to Din Djarin.",
   "cont": "canon",
   "src": "https://www.simonandschuster.com/books/Star-Wars-The-Secrets-of-the-Bounty-Hunters/Marc-Sumerak/Star-Wars-Secrets/9781647226220",
   "note": "By Marc Sumerak, illustrated by Sergio Gomez Silvan; third in the Star Wars Secrets series."
  },
  {
   "id": "star-wars-the-secrets-of-the-wookiees",
   "t": "Star Wars: The Secrets of the Wookiees",
   "line": "inuniverse",
   "pub": "Insight Editions",
   "year": 2023,
   "scope": "In-universe guide - Wookiees and Kashyyyk",
   "syn": "Guide to Wookiee history, culture and Kashyyyk, continuing the illustrated in-universe series with pop-ups, booklets and flaps.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Star_Wars:_The_Secrets_of_the_Wookiees",
   "note": "By Marc Sumerak, illustrated by Alberto Buscicchio; fourth in the Star Wars Secrets series. Wookieepedia disambiguates it from an in-universe book of the same name attributed to C-3PO."
  },
  {
   "id": "star-wars-the-rise-and-fall-of-the-galactic-",
   "t": "Star Wars: The Rise and Fall of the Galactic Empire",
   "line": "inuniverse",
   "pub": "DK",
   "year": 2024,
   "scope": "Political history - the Galactic Empire",
   "syn": "A full political history of Palpatine's Empire across its twenty-four years, from the Republic's collapse to Endor and after.",
   "cont": "canon",
   "src": "https://www.waterstones.com/book/star-wars-the-rise-and-fall-of-the-galactic-empire/chris-kempshall/9780241655047",
   "note": "By Chris Kempshall, 432 pages. The publisher calls it an in-world political history of the Galactic Empire; whether that means it is narrated from inside the galaxy or is an outside history of an in-world subject is not settled by the listing. Text-led rather than an illustrated guide."
  },
  {
   "id": "star-wars-the-secrets-of-the-clone-troopers",
   "t": "Star Wars: The Secrets of the Clone Troopers",
   "line": "inuniverse",
   "pub": "Insight Editions",
   "year": 2024,
   "scope": "In-universe guide - the clone army",
   "syn": "Guide to the Republic's clone army, its training on Kamino, its units and its equipment, in the illustrated in-universe format.",
   "cont": "canon",
   "src": "https://starwars.fandom.com/wiki/Star_Wars:_The_Secrets_of_the_Clone_Troopers",
   "note": "By Marc Sumerak, illustrated by Alberto Buscicchio; fifth and most recent in the Star Wars Secrets series, released 8 October 2024."
  },
  {
   "id": "star-wars-star-pilots",
   "t": "Star Wars: Star Pilots",
   "line": "inuniverse",
   "pub": "DK",
   "year": 2026,
   "scope": "Military history - starfighter pilots of the Galactic Civil War",
   "syn": "Wedge Antilles narrates an in-universe history of starfighter combat in the Galactic Civil War: the ships, tactics and pilots on both sides, and what flying cost them.",
   "cont": "canon",
   "src": "https://www.penguin.com.au/books/star-wars-star-pilots-9780241785164",
   "note": "By Chris Kempshall, 416 pages. Released 6 October 2026 in the US; the Australian edition is dated 5 January 2027."
  },
  {
   "id": "star-wars-journeys-beginnings",
   "t": "Star Wars Journeys: Beginnings",
   "line": "digital",
   "pub": "Disney Publishing Worldwide",
   "year": 2014,
   "scope": "Mobile app - interactive storybook and game (not a reference work)",
   "syn": "An iOS app retelling the prequel trilogy as narrated interactive scenes wrapped around podracing and arena levels. A children's game, not a guide.",
   "cont": "canon",
   "src": "https://en.wikipedia.org/wiki/List_of_Star_Wars_video_games",
   "note": "Not a reference work. A free-to-try iOS app with in-app purchases from Disney Publishing Worldwide, listed on Wikipedia's list of Star Wars video games as a 2014 mobile title. It succeeded and absorbed Star Wars Journeys: The Phantom Menace (Disney Mobile / LucasArts, April 22, 2014). It does carry unlockable character, ship and location profiles alongside the games, but the profiles are card-sized trivia inside a game, not a catalogued text. Common Sense Media's June 10, 2015 date is app version 1.8, not the launch. Filed as canon by its publication date."
  },
  {
   "id": "star-wars-datapad",
   "t": "Star Wars: Datapad",
   "line": "digital",
   "pub": "Disney",
   "year": 2019,
   "scope": "Theme-park mobile app mode (not a book)",
   "syn": "A mode inside the Play Disney Parks app that turns a phone into a datapad at Black Spire Outpost. An attraction interface, not a reference work.",
   "cont": "canon",
   "src": "https://starwars.archivum.wiki/article/Star_Wars:_Datapad",
   "note": "Not a book. Star Wars: Datapad is a mode within Disney's Play Disney Parks mobile app rather than a standalone app, and most of it only functions inside Star Wars: Galaxy's Edge. It offers hack, scan, translate and tune tools plus the land-wide Outpost Control game, and tracks allegiance, equipment and collected star maps between visits. Launched May 24, 2019, a week before Galaxy's Edge opened at Disneyland on May 31, 2019. A separate Datapad variant was later built for the Galactic Starcruiser hotel."
  }
 ]
};
