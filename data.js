/* Star Wars catalog — TWO editions (Legends + Canon).
   Shape: SWDATA.editions[] each = { key, label, tagline, eras:[ {era,range,items:[...]} ] }.
   Entry fields: id (stable), y (in-universe date as display text; timeline-ordered,
   ranges by narrative span), t, series (true series membership only — format labels
   live in n), sn/st (book number / series total; totals count the real series, so a
   volume missing from the catalog leaves a visible gap), k (film|tv|novel|comic|game),
   audio (orig|elc|abridged|unverified|none|na), qid (optional quiz), shared (same key
   in both editions — completion syncs across tabs), n (note), syn (synopsis). */

window.SWDATA = {
 "editions": [
  {
   "key": "legends",
   "label": "Legends",
   "tagline": "The complete pre-2014 Expanded Universe, in in-universe order.",
   "eras": [
    {
     "era": "Dawn of the Jedi",
     "range": "37,000–25,000 BBY",
     "items": [
      {
       "id": "force-storm",
       "y": "25,793 BBY",
       "t": "Force Storm",
       "series": "Dawn of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "On Tython, the Je'daii Order keeps a balance between light and dark until the crash-landing of Xesh, a Force Hound of the Rakatan Infinite Empire wielding a dark-side Forcesaber, shatters that equilibrium.",
       "sn": 1,
       "st": 3,
       "qid": "forcestorm"
      },
      {
       "id": "prisoner-of-bogan",
       "y": "25,793 BBY",
       "t": "Prisoner of Bogan",
       "series": "Dawn of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "Exiled to the dark moon Bogan, the mad Je'daii Daegen Lok allies with Xesh to forge Forcesabers and pursue conquest, while Je'daii Rangers hunt the pair and Xesh's former Rakatan masters send a killer.",
       "sn": 2,
       "st": 3,
       "qid": "prisonerbogan"
      },
      {
       "id": "dawn-of-the-jedi",
       "y": "25,793–25,792 BBY",
       "t": "Dawn of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "Millennia before the Jedi, the Je'daii of Tython balance Ashla against Bogan until a Rakatan Force Hound crashes into their world. Ostrander and Duursema's excavation of the Order's prehistory."
      },
      {
       "id": "into-the-void",
       "y": "25,793 BBY",
       "t": "Into the Void",
       "k": "novel",
       "audio": "orig",
       "syn": "Je'daii Ranger Lanoree Brock is sent to stop a cult leader whose plan to open a cosmic gateway with dark matter could destroy the system. The target is the brother she believed dead.",
       "n": "Novel by Tim Lebbon (2013); editions include the short story 'Eruption'. Part of the Dawn of the Jedi line",
       "asrc": "https://www.penguinrandomhouse.com/books/222802/into-the-void-star-wars-legends-dawn-of-the-jedi-by-tim-lebbon/9780804148160"
      },
      {
       "id": "force-war",
       "y": "25,792 BBY",
       "t": "Force War",
       "series": "Dawn of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "A year into the Rakatan invasion of the Tython system, the Je'daii join the Settled Worlds and take up dark-side Forcesabers to fight the Infinite Empire.",
       "sn": 3,
       "st": 3,
       "qid": "forcewar"
      }
     ]
    },
    {
     "era": "The Old Republic",
     "range": "25,000–1,000 BBY",
     "items": [
      {
       "id": "precipice",
       "y": "5,000 BBY",
       "t": "Precipice",
       "series": "Lost Tribe of the Sith",
       "sn": 1,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lostribe",
       "syn": "Carrying Lignan crystals to a war zone, the Sith ship Omen is ambushed and crashes on an unknown world, where Captain Yaru Korsin must hold a sick and divided crew together.",
       "asrc": "https://www.goodreads.com/work/editions/6697592?per_page=100"
      },
      {
       "id": "skyborn",
       "y": "5,000 BBY",
       "t": "Skyborn",
       "series": "Lost Tribe of the Sith",
       "sn": 2,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lostribe",
       "syn": "On Kesh, geologist Adari Vaal is branded a heretic for denying the sacred account of how the land was made. Fleeing her town, she comes upon the survivors of a crashed Sith ship.",
       "asrc": "https://www.goodreads.com/work/editions/6826128?per_page=100"
      },
      {
       "id": "the-golden-age-of-the-sith",
       "y": "5,000 BBY",
       "t": "The Golden Age of the Sith",
       "series": "Tales of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "Hyperspace explorers Gav and Jori Daragon blunder into the long-hidden Sith Empire and become pawns between rival Sith lords — the spark of the Great Hyperspace War.",
       "qid": "goldenage"
      },
      {
       "id": "the-fall-of-the-sith-empire",
       "y": "5,000 BBY",
       "t": "The Fall of the Sith Empire",
       "series": "Tales of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "The Sith lord Naga Sadow turns his ambitions on the Republic, and Jori Daragon is caught at the centre of a war that pits the old Sith Empire against an unprepared galaxy.",
       "qid": "fallsith"
      },
      {
       "id": "paragon",
       "y": "4,985 BBY",
       "t": "Paragon",
       "series": "Lost Tribe of the Sith",
       "sn": 3,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lostribe",
       "syn": "Fifteen years after the crash, a sudden plague wipes out the Keshiri of Tetsubal and spreads, while Seelah Korsin's rivalry with the Red Sith leader Ravilan comes to a head.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=John+Jackson+Miller&num_results=50&response_groups=product_desc,contributors,media,product_attrs"
      },
      {
       "id": "savior",
       "y": "4,975 BBY",
       "t": "Savior",
       "series": "Lost Tribe of the Sith",
       "sn": 4,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lostribe",
       "syn": "Twenty-five years into Sith rule of Kesh, Grand Lord Yaru Korsin faces two secret enemies: Keshiri resistance leader Adari Vaal and his own wife Seelah, who still wants revenge.",
       "asrc": "https://www.goodreads.com/work/editions/12877560?per_page=100"
      },
      {
       "id": "tales-knights-of-the-old-republic",
       "y": "4,000 BBY",
       "t": "Knights of the Old Republic",
       "series": "Tales of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "Young novices Ulic Qel-Droma and Nomi Sunrider — she newly widowed and taking up her husband's blade — come of age as Jedi, from the Beast Wars of Onderon onward.",
       "qid": "totjkotor",
       "n": "Dark Horse, five issues (1993–94), by Tom Veitch; each arc has its own row"
      },
      {
       "id": "tales-of-the-jedi-ulic-qel-droma-and-the",
       "y": "4,000 BBY",
       "t": "Tales of the Jedi: Ulic Qel-Droma and the Beast Wars of Onderon",
       "k": "comic",
       "audio": "na",
       "syn": "Master Arca sends Ulic, Cay and Tott to Iziz on Onderon to end the 300-year Beast Wars, but Beast Riders soon seize Princess Galia and the Jedi must go after her.",
       "series": "Tales of the Jedi",
       "n": "Dark Horse, Tales of the Jedi #1–2 (1993), by Tom Veitch"
      },
      {
       "id": "tales-of-the-jedi-the-saga-of-nomi-sunri",
       "y": "3,999 BBY",
       "t": "Tales of the Jedi: The Saga of Nomi Sunrider",
       "k": "comic",
       "audio": "na",
       "syn": "Bogga the Hutt sends his gang after the Adegan crystals that Jedi apprentice Andur Sunrider is carrying to Master Thon, with his wife Nomi and their daughter Vima alongside.",
       "series": "Tales of the Jedi",
       "n": "Dark Horse, Tales of the Jedi #3–5 (1993), by Tom Veitch"
      },
      {
       "id": "the-freedon-nadd-uprising",
       "y": "3,998 BBY",
       "t": "The Freedon Nadd Uprising",
       "series": "Tales of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "On Onderon, the restless spirit of the long-dead Sith Freedon Nadd foments a dark-side rebellion. The Jedi who answer learn that a dead Sith's influence can be deadlier than any living foe.",
       "qid": "freedonnadd"
      },
      {
       "id": "tales-of-the-jedi-audio-drama",
       "y": "4000–3998 BBY",
       "t": "Tales of the Jedi (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "Full-cast adaptation of the Old Republic comics Knights of the Old Republic and The Freedon Nadd Uprising, both written by Tom Veitch.",
       "n": "Time Warner AudioBooks (1995), 2 cassettes, by John Whitman",
       "lay": "retelling",
       "of": [
        "tales-knights-of-the-old-republic",
        "the-freedon-nadd-uprising"
       ],
       "form": "Audio drama",
       "asrc": "https://starwars.archivum.wiki/article/tales_of_the_jedi_(audio"
      },
      {
       "id": "dark-lords-of-the-sith",
       "y": "3,997 BBY",
       "t": "Dark Lords of the Sith",
       "series": "Tales of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "The Krath cult ambushes a gathering of Jedi, killing Ulic Qel-Droma's master; bent on revenge, Ulic is seduced by the dark side, while Exar Kun falls under the sway of the dead Sith Freedon Nadd's spirit.",
       "qid": "darklords"
      },
      {
       "id": "tales-of-the-jedi-dark-lords-of-the-sith",
       "y": "3,997 BBY",
       "t": "Tales of the Jedi: Dark Lords of the Sith (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "The follow-up drama, with Ulic Qel-Droma, Nomi Sunrider and young Jedi fighting for the Old Republic as the Sith grow stronger. Nomi has a new actress.",
       "n": "Time Warner AudioBooks (1995 or 1997; sources differ), by John Whitman",
       "lay": "retelling",
       "of": [
        "dark-lords-of-the-sith"
       ],
       "form": "Audio drama",
       "asrc": "https://www.abebooks.com/9781570422980/Star-Wars-Tales-Jedi-Dark-1570422982/plp"
      },
      {
       "id": "the-sith-war",
       "y": "3,996 BBY",
       "t": "The Sith War",
       "series": "Tales of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "Now fallen Sith Lords, Exar Kun and Ulic Qel-Droma wage open war on the Republic and the Jedi — Kun cutting down his own master. A galaxy-scarring conflict whose wounds linger for thousands of years.",
       "qid": "sithwar"
      },
      {
       "id": "redemption",
       "y": "3,986 BBY",
       "t": "Redemption",
       "series": "Tales of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "Ten years on, a Force-stripped Ulic Qel-Droma hides in a far corner of the galaxy until Nomi's daughter Vima seeks him as a teacher — and a vengeful Jedi comes to collect a blood debt.",
       "qid": "redemption"
      },
      {
       "id": "kotor-comic",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic",
       "k": "comic",
       "audio": "na",
       "n": "Dark Horse series, #0–50 (2006–10), by John Jackson Miller; each arc has its own row",
       "syn": "Padawan Zayne Carrick is framed by his Masters — a secret Jedi cabal called the Covenant — for the massacre of his fellow students on Taris. He flees with the conman Gryph and a crew to clear his name.",
       "qid": "kotorcomic"
      },
      {
       "id": "knights-of-the-old-republic-crossroads",
       "y": "3,964 BBY",
       "t": "Knights of the Old Republic: Crossroads",
       "k": "comic",
       "audio": "na",
       "syn": "On Taris, a Jedi trainee whose ability is in doubt crosses paths with an older, more accomplished Jedi who is busy with a major mission of his own.",
       "series": "Knights of the Old Republic",
       "sn": 1,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #0 (2006), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-commencement",
       "y": "3,964 BBY",
       "t": "Knights of the Old Republic: Commencement",
       "k": "comic",
       "audio": "na",
       "syn": "Padawan Zayne Carrick is accused of murdering his fellow students and hunted by his own Masters. In the under-city of Taris he turns to criminals and a salvaged droid for help.",
       "series": "Knights of the Old Republic",
       "sn": 2,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #1–6 (2006), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-flashpoint",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Flashpoint",
       "k": "comic",
       "audio": "na",
       "syn": "Wanted for murder, Zayne Carrick travels with the crook Gryph, the droid Elbee and the crew of the Last Resort, and lands in the middle of the Mandalorian Wars.",
       "series": "Knights of the Old Republic",
       "sn": 3,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #7–8, #10, by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-flashpoint-i",
       "y": "3,963 BBY",
       "t": "Knights of the Old Republic: Flashpoint Interlude: Homecoming",
       "k": "comic",
       "audio": "na",
       "syn": "After the Sith War, a Jedi trains only the most gifted seers to head off a Sith return, but her single focus leaves room for dark influences inside the Order.",
       "series": "Knights of the Old Republic",
       "sn": 4,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #9 (2006), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-reunion",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Reunion",
       "k": "comic",
       "audio": "na",
       "syn": "Short of money and still on the run, Zayne Carrick and the crew of the Last Resort plan a heist, unaware that bounty hunters, the Moomo Brothers among them, are closing in.",
       "series": "Knights of the Old Republic",
       "sn": 5,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #11–12 (2006–2007), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-days-of-fear",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Days of Fear",
       "k": "comic",
       "audio": "na",
       "syn": "With the Last Resort’s crew split up and a mysterious figure hunting for Camper, fugitive Zayne is driven to his enemies as he tries to head off a catastrophe.",
       "series": "Knights of the Old Republic",
       "sn": 6,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #13–15 (2007), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-nights-of-an",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Nights of Anger",
       "k": "comic",
       "audio": "na",
       "syn": "To find a cure for Camper, Jarael ventures into hostile territory on Arkania, a world that scorns offshoots like the two of them and treats them as criminals.",
       "series": "Knights of the Old Republic",
       "sn": 7,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #16–18 (2007), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-daze-of-hate",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Daze of Hate",
       "k": "comic",
       "audio": "na",
       "syn": "Lord Adasca, a megalomaniac tycoon, gathers key players, Zayne and a cornered Jarael among them, to reveal a scheme that threatens both the Republic and the Mandalorians.",
       "series": "Knights of the Old Republic",
       "sn": 8,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #19–21 (2007), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-knights-of-s",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Knights of Suffering",
       "k": "comic",
       "audio": "na",
       "syn": "Zayne Carrick, still a fugitive, goes back to Taris, where the crime he is accused of took place, and finds the planet overrun by the Mandalorian army.",
       "series": "Knights of the Old Republic",
       "sn": 9,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #22–24 (2007), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-vector",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Vector",
       "k": "comic",
       "audio": "na",
       "syn": "A vision draws the Jedi Covenant’s eye to Taris, where its agent Celeste Morne is activated. She faces an ancient Sith artifact, a Mandalorian army and the fugitive Zayne Carrick.",
       "series": "Knights of the Old Republic",
       "sn": 10,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #25–28, by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-exalted",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Exalted",
       "k": "comic",
       "audio": "na",
       "syn": "Seeking to clear his name, Zayne is led to Odryn, a closed Feeorin world, and a hidden store of Sith artifacts gathered by the Jedi Masters who framed him.",
       "series": "Knights of the Old Republic",
       "sn": 11,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #29–30 (2008), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-turnabout",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Turnabout",
       "k": "comic",
       "audio": "na",
       "syn": "Fugitive Padawan Zayne heads to the authorities, hoping to clear himself of killing his fellow students and to expose the Jedi Masters and secret Covenant that framed him.",
       "series": "Knights of the Old Republic",
       "sn": 12,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #31 (2008), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-vindication",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Vindication",
       "k": "comic",
       "audio": "na",
       "syn": "Still a fugitive, Zayne Carrick makes his decisive bid to clear his name, which means going to Coruscant and confronting his own Master, Lucien Draay.",
       "series": "Knights of the Old Republic",
       "sn": 13,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #32–35, by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-prophet-moti",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Prophet Motive",
       "k": "comic",
       "audio": "na",
       "syn": "On Metellos 3, where promises are traded like financial instruments, a long-shot swindle goes wrong, drawing in Gryph, Jarael and the Mandalorian Rohlan.",
       "series": "Knights of the Old Republic",
       "sn": 14,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #36–37 (2008–2009), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-faithful-exe",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Faithful Execution",
       "k": "comic",
       "audio": "na",
       "syn": "Aboard the drifting luxury liner Chancellor Fillorean, Zayne, Jarael, Slyssk and Rohlan look into what seems to be a haunted-ship mystery.",
       "series": "Knights of the Old Republic",
       "sn": 15,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #38 (2009), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-dueling-ambi",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Dueling Ambitions",
       "k": "comic",
       "audio": "na",
       "syn": "Zayne, now settled on Taris and taking an interest in its sporting heroes, enters the Open, a contest mixing combat sports and racing in the arenas of Jervo’s World.",
       "series": "Knights of the Old Republic",
       "sn": 16,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #39–41 (2009), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-masks",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Masks",
       "k": "comic",
       "audio": "na",
       "syn": "A quarrel with Zayne leaves Jarael unsure of her place in his life, and as the Jedi Malak pushes her toward a choice, the Mandalorian Rohlan has his own interest in her.",
       "series": "Knights of the Old Republic",
       "sn": 17,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #42 (2009), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-the-reaping",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: The Reaping",
       "k": "comic",
       "audio": "na",
       "syn": "Zayne and his crew slip into a comet mine. Gryph expects a quick-cash con, but Zayne and Jarael mean to free the enslaved miners, and their cover may not hold.",
       "series": "Knights of the Old Republic",
       "sn": 18,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #43–44 (2009), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-destroyer",
       "y": "3,963 BBY",
       "t": "Knights of the Old Republic: Destroyer",
       "k": "comic",
       "audio": "na",
       "syn": "To break the slaving Crucible from inside, Zayne lets himself be captured and taken to its training facility, where an old enemy of Jarael’s turns up.",
       "series": "Knights of the Old Republic",
       "sn": 19,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #45–46 (2009), by John Jackson Miller"
      },
      {
       "id": "knights-of-the-old-republic-demon",
       "y": "3,964–3,963 BBY",
       "t": "Knights of the Old Republic: Demon",
       "k": "comic",
       "audio": "na",
       "syn": "Zayne and his con-artist partner Gryph uncover the truth about Jarael and the Mandalorian deserter Rohlan, as one companion’s past returns and puts them all in deadly danger.",
       "series": "Knights of the Old Republic",
       "sn": 20,
       "st": 21,
       "n": "Dark Horse, Knights of the Old Republic #47–50, by John Jackson Miller"
      },
      {
       "id": "war",
       "y": "3,962 BBY",
       "t": "War",
       "series": "Knights of the Old Republic",
       "k": "comic",
       "audio": "na",
       "syn": "No longer a Jedi and suddenly eligible for the draft, Zayne Carrick is forced onto the front lines of the Mandalorian Wars. The five-issue finale closes out his story amid galaxy-spanning conflict.",
       "sn": 21,
       "st": 21,
       "n": "Follow-up mini-series",
       "qid": "kotorwar"
      },
      {
       "id": "purgatory",
       "y": "3,960 BBY",
       "t": "Purgatory",
       "series": "Lost Tribe of the Sith",
       "sn": 5,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lostribe",
       "syn": "Blamed for a failed attempt on the Grand Lord, Ori Kitai is condemned to slavery on a farm, where she unearths a buried starship.",
       "asrc": "https://www.goodreads.com/work/editions/14538488?per_page=100"
      },
      {
       "id": "sentinel",
       "y": "3,960 BBY",
       "t": "Sentinel",
       "series": "Lost Tribe of the Sith",
       "sn": 6,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lostribe",
       "syn": "Ori Kitai finds a working starship on the farm of Jelph Marrian, an undercover Jedi who sheltered her. When word reaches the Grand Lord, Jelph must keep the Tribe from leaving Kesh.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=John+Jackson+Miller&num_results=50&response_groups=product_desc,contributors,media,product_attrs"
      },
      {
       "id": "knights-of-the-old-republic-kotor",
       "y": "3,956 BBY",
       "t": "Knights of the Old Republic (KOTOR)",
       "k": "game",
       "audio": "na",
       "qid": "kotor",
       "syn": "BioWare's RPG sends an amnesiac soldier across the galaxy to stop the Sith Lord Darth Malak, with a mid-game revelation about the protagonist's true identity."
      },
      {
       "id": "knights-of-the-old-republic-ii-the-sith-lords",
       "y": "3,951 BBY",
       "t": "Knights of the Old Republic II: The Sith Lords",
       "k": "game",
       "audio": "na",
       "syn": "Obsidian's darker sequel follows a Jedi exile cut off from the Force, hunted across a galaxy where the Order is nearly extinct.",
       "qid": "kotor2"
      },
      {
       "id": "the-old-republic-revan",
       "y": "3,954–3,950 BBY",
       "t": "The Old Republic: Revan",
       "k": "novel",
       "audio": "orig",
       "syn": "Picking up the threads of both KOTOR games, this novel follows Revan as fragmented memories pull him toward the Unknown Regions — and a hidden Sith Emperor quietly preparing to return.",
       "qid": "revan",
       "series": "The Old Republic",
       "sn": 3,
       "st": 4,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Drew%20Karpyshyn&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "the-old-republic-deceived",
       "y": "3,653 BBY",
       "t": "The Old Republic: Deceived",
       "k": "novel",
       "audio": "orig",
       "syn": "The Sith Lord Darth Malgus leads a devastating sack of the Jedi Temple on Coruscant, seen through the eyes of a Sith, a smuggler, and a vengeful Jedi. The novel behind the game's famous 'Deceived' cinematic.",
       "series": "The Old Republic",
       "sn": 2,
       "st": 4,
       "qid": "deceived",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Paul%20S.%20Kemp&title=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "threat-of-peace-blood-of-the-empire",
       "y": "3,678–3,653 BBY",
       "t": "Threat of Peace / Blood of the Empire",
       "series": "The Old Republic — comics",
       "k": "comic",
       "audio": "na",
       "syn": "Two web comics tied to the MMO: the uneasy treaty between Republic and Sith Empire, and, during the earlier war, disgraced apprentice Teneb Kel's hunt for the Emperor's runaway apprentice.",
       "qid": "threatofpeace",
       "sn": 1,
       "st": 2
      },
      {
       "id": "the-old-republic-red-harvest",
       "y": "3,645 BBY",
       "t": "Red Harvest",
       "k": "novel",
       "audio": "orig",
       "syn": "Horror in the Sith academy on Odacer-Faustin, where an experiment with the dark side raises the dead.",
       "qid": "redharvest",
       "n": "Old Republic era standalone",
       "asrc": "https://www.penguinrandomhouse.com/books/7865/red-harvest-star-wars-legends-by-joe-schreiber/"
      },
      {
       "id": "the-old-republic-fatal-alliance",
       "y": "3,643 BBY",
       "t": "The Old Republic: Fatal Alliance",
       "k": "novel",
       "audio": "orig",
       "syn": "A Hutt crime boss auctions wreckage that may point to a world’s riches, drawing spies, smugglers, Jedi and Sith into an uneasy collision. The first Old Republic novel, with a large cast.",
       "series": "The Old Republic",
       "sn": 1,
       "st": 4,
       "qid": "fatalalliance",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Sean%20Williams&title=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "star-wars-the-old-republic-swtor",
       "y": "3,643 BBY",
       "t": "Star Wars: The Old Republic (SWTOR)",
       "k": "game",
       "audio": "na",
       "n": "The MMO itself — the line’s centrepiece",
       "syn": "BioWare's massively multiplayer RPG lets players live out the Cold War between the Republic and a resurgent Sith Empire in eight class storylines.",
       "qid": "swtorgame"
      },
      {
       "id": "the-old-republic-lost-suns",
       "y": "3,643 BBY",
       "t": "The Lost Suns",
       "k": "comic",
       "audio": "na",
       "syn": "Republic spy Theron Shan, Jedi Master Ngani Zho, and the outlaw Teff’ith slip into Darth Mekhis’s Imperial space hunting a secret superweapon before the tense peace collapses back into war.",
       "series": "The Old Republic — comics",
       "qid": "lostsuns",
       "sn": 2,
       "st": 2
      },
      {
       "id": "the-old-republic-annihilation",
       "y": "3,640 BBY",
       "t": "The Old Republic: Annihilation",
       "k": "novel",
       "audio": "orig",
       "syn": "Republic agent Theron Shan races to stop a near-unstoppable Sith battlecruiser before it can shatter the Republic's fragile position. A fast-paced spy thriller closing out the Old Republic novels.",
       "series": "The Old Republic",
       "sn": 4,
       "st": 4,
       "qid": "annihilation",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Drew%20Karpyshyn&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "pantheon",
       "y": "3,000 BBY",
       "t": "Pantheon",
       "series": "Lost Tribe of the Sith",
       "sn": 7,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lostribe",
       "syn": "Aged archivist Varner Hilts is pressed by the Sisters of Seelah as Testament Day nears, and what he finds in the Lost Tribe's records threatens to upend everything on Kesh.",
       "asrc": "https://www.goodreads.com/work/editions/17044581?per_page=100"
      },
      {
       "id": "secrets",
       "y": "3,000 BBY",
       "t": "Secrets",
       "series": "Lost Tribe of the Sith",
       "sn": 8,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lostribe",
       "syn": "Archivist Varner Hilts braves a forbidden temple holding the wreck of Korsin’s ship, hoping a last secret left there can answer the turmoil gripping the Lost Tribe.",
       "asrc": "https://www.goodreads.com/work/editions/19067337?per_page=100"
      },
      {
       "id": "pandemonium",
       "y": "2,975 BBY",
       "t": "Pandemonium",
       "series": "Lost Tribe of the Sith",
       "sn": 9,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lostribe",
       "syn": "Chief Engineer Edell Vrai leads three airships to Alanciar, a Keshiri continent long armed against the Sith. Forced down, he strikes a wary bargain with his captor, Quarra Thayn.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=John+Jackson+Miller&num_results=50&response_groups=product_desc,contributors,media,product_attrs"
      },
      {
       "id": "lost-tribe-spiral",
       "y": "2,974 BBY",
       "t": "Lost Tribe of the Sith: Spiral",
       "k": "comic",
       "audio": "na",
       "syn": "Generations after the Omen crash, a Sith outcast turned gangster teams with a powerful Dark Lord’s princess to stop an ancient Dark Jedi who threatens Kesh.",
       "series": "Lost Tribe of the Sith",
       "qid": "spiral",
       "sn": 10,
       "st": 10
      },
      {
       "id": "knight-errant-novel",
       "y": "1,032 BBY",
       "t": "Knight Errant",
       "k": "novel",
       "audio": "none",
       "syn": "Alone behind Sith lines in 1032 BBY, Kerra Holt shields civilians from the warring Lords Daiman and Odion, then falls into Arkadia Calimondra’s chillingly regimented domain and refuses to kill for her.",
       "series": "Knight Errant",
       "sn": 1,
       "st": 2,
       "qid": "knighterrantnovel",
       "asrc": "https://www.penguinrandomhouse.com/books/203232/knight-errant-star-wars-legends-by-john-jackson-miller/"
      },
      {
       "id": "knight-errant-comic",
       "y": "1,032 BBY",
       "t": "Knight Errant",
       "k": "comic",
       "audio": "na",
       "syn": "Across the arcs Aflame, Deluge, and Escape, lone Jedi Kerra Holt battles the Sith princedoms of the Grumani sector in the Republic’s dark age, her campaign interlocking with Miller’s companion novel.",
       "series": "Knight Errant",
       "sn": 2,
       "st": 2,
       "qid": "knighterrantcomic",
       "n": "Dark Horse, three miniseries (2010–12), by John Jackson Miller; each arc has its own row"
      },
      {
       "id": "knight-errant-aflame",
       "y": "1,032 BBY",
       "t": "Knight Errant: Aflame",
       "k": "comic",
       "audio": "na",
       "syn": "Eighteen-year-old Jedi Kerra Holt is left alone in Sith space after a mission fails, and must protect a colony caught between two warring Sith brothers, Odion and Daiman.",
       "series": "Knight Errant — comics",
       "sn": 1,
       "st": 3,
       "n": "Dark Horse miniseries #0–5 (2010–2011), by John Jackson Miller"
      },
      {
       "id": "knight-errant-deluge",
       "y": "1,032 BBY",
       "t": "Knight Errant: Deluge",
       "k": "comic",
       "audio": "na",
       "syn": "Working alone behind enemy lines, Kerra Holt aims to free her homeworld from the Sith, but a Hutt mastermind’s ambush makes her rescue mission look like suicide.",
       "series": "Knight Errant — comics",
       "sn": 2,
       "st": 3,
       "n": "Dark Horse miniseries #1–5 (2011), by John Jackson Miller"
      },
      {
       "id": "knight-errant-escape",
       "y": "1,032 BBY",
       "t": "Knight Errant: Escape",
       "k": "comic",
       "audio": "na",
       "syn": "Kerra Holt joins a hunt for an evil relic in hopes of learning what became of her missing parents, a quest that could put a weapon of terrible destruction in Sith hands.",
       "series": "Knight Errant — comics",
       "sn": 3,
       "st": 3,
       "n": "Dark Horse miniseries #1–5, by John Jackson Miller"
      },
      {
       "id": "darth-bane-path-of-destruction",
       "y": "1,003–1,000 BBY",
       "t": "Darth Bane: Path of Destruction",
       "series": "Darth Bane",
       "k": "novel",
       "audio": "elc",
       "syn": "A miner turned soldier turned Sith acolyte concludes that the Brotherhood of Darkness is doomed by its own infighting. Bane's answer, the Rule of Two, reshapes the Sith for the next thousand years.",
       "qid": "banepath",
       "sn": 1,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Drew%20Karpyshyn&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "jedi-vs-sith",
       "y": "1,000 BBY",
       "t": "Jedi vs. Sith",
       "k": "comic",
       "audio": "na",
       "syn": "The Ruusan campaign that ends the Brotherhood of Darkness, seen through three children from a backwater world, one of whom becomes Darth Bane’s first apprentice.",
       "qid": "jedivssith"
      },
      {
       "id": "darth-bane-rule-of-two",
       "y": "1,000–990 BBY",
       "t": "Darth Bane: Rule of Two",
       "series": "Darth Bane",
       "k": "novel",
       "audio": "elc",
       "syn": "With the Brotherhood of Darkness destroyed, Bane takes the orphan Zannah as his lone apprentice. Master and student circle each other in a bond built on inevitable betrayal.",
       "sn": 2,
       "st": 3,
       "qid": "banerule",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Drew%20Karpyshyn&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      }
     ]
    },
    {
     "era": "Rise of the Empire",
     "range": "1,000 BBY – 0",
     "items": [
      {
       "id": "darth-bane-dynasty-of-evil",
       "y": "980 BBY",
       "t": "Darth Bane: Dynasty of Evil",
       "series": "Darth Bane",
       "k": "novel",
       "audio": "elc",
       "syn": "An aging Bane hunts for a way to cheat death even as Zannah weighs whether she is finally ready to destroy and replace him. The trilogy's close cements the Sith line that will one day produce Sidious.",
       "sn": 3,
       "st": 3,
       "qid": "banedynasty",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Drew%20Karpyshyn&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "darth-plagueis",
       "y": "67–32 BBY",
       "t": "Darth Plagueis",
       "k": "novel",
       "audio": "orig",
       "syn": "The scheming Muun Sith Lord Darth Plagueis takes Palpatine as his apprentice and pursues the secret of cheating death — while Palpatine engineers his ascent toward the Senate and, eventually, the galaxy.",
       "qid": "plagueis",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=James%20Luceno&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "republic-vow-of-justice",
       "y": "67 BBY",
       "t": "Republic: Vow of Justice",
       "k": "comic",
       "audio": "na",
       "syn": "Newly knighted Ki-Adi-Mundi returns to Cerea and, remembering the raiders who terrorized his village as a child, goes to their camp to confront their chief.",
       "series": "Republic",
       "sn": 2,
       "st": 34,
       "n": "Dark Horse, Republic #4–6, backup story (1999), by Jan Strnad"
      },
      {
       "id": "jedi-the-dark-side",
       "y": "53 BBY",
       "t": "Jedi: The Dark Side",
       "k": "comic",
       "audio": "na",
       "syn": "Qui-Gon Jinn is sent to stop a civil war on the homeworld of his Padawan Xanatos, whose father is its king. The mission draws him close to the dark side.",
       "n": "Dark Horse miniseries (2011–12), five issues, by Scott Allie and Mahmud Asrar"
      },
      {
       "id": "the-rising-force",
       "y": "44 BBY",
       "t": "The Rising Force",
       "series": "Jedi Apprentice",
       "sn": 1,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Passed over as a Padawan and bound for the AgriCorps, Obi-Wan is thrown together with Qui-Gon en route to Bandomeer, where Xanatos’s Offworld Mining Corporation turns rejection into a shared fight.",
       "asrc": "https://www.goodreads.com/work/editions/3156014?per_page=100"
      },
      {
       "id": "the-dark-rival",
       "y": "44 BBY",
       "t": "The Dark Rival",
       "series": "Jedi Apprentice",
       "sn": 2,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Xanatos, Qui-Gon’s former apprentice, comes back for revenge on Bandomeer, where a mining dispute turns dangerous and Obi-Wan is abducted to work on an offshore platform.",
       "asrc": "https://www.goodreads.com/work/editions/349933?per_page=100"
      },
      {
       "id": "the-hidden-past",
       "y": "44 BBY",
       "t": "The Hidden Past",
       "series": "Jedi Apprentice",
       "sn": 3,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "On Phindar, Obi-Wan resists the Syndicat’s mind-wiping machine with the Force and goes undercover.",
       "asrc": "https://www.goodreads.com/work/editions/255804?per_page=100"
      },
      {
       "id": "the-mark-of-the-crown",
       "y": "44 BBY",
       "t": "The Mark of the Crown",
       "series": "Jedi Apprentice",
       "sn": 4,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Qui-Gon and Obi-Wan go to Gala to watch over elections ordered by a dying queen, whose son opposes the change, and Obi-Wan uncovers signs of a plot against her.",
       "asrc": "https://www.goodreads.com/work/editions/21281?per_page=100"
      },
      {
       "id": "the-defenders-of-the-dead",
       "y": "44 BBY",
       "t": "The Defenders of the Dead",
       "series": "Jedi Apprentice",
       "sn": 5,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Sent to free the captive Jedi Tahl on war-torn Melida/Daan, Qui-Gon and Obi-Wan shelter with the Young, orphans of both sides, and Obi-Wan is drawn into their cause.",
       "asrc": "https://www.librarything.com/work/41490"
      },
      {
       "id": "the-uncertain-path",
       "y": "44 BBY",
       "t": "The Uncertain Path",
       "series": "Jedi Apprentice",
       "sn": 6,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Having left the Jedi to fight alongside the Young on Melida/Daan, Obi-Wan finds the peace hard to build, while Qui-Gon hunts a vandal and thief at the Temple on Coruscant.",
       "asrc": "https://www.librarything.com/work/49880"
      },
      {
       "id": "the-captive-temple",
       "y": "44 BBY",
       "t": "The Captive Temple",
       "series": "Jedi Apprentice",
       "sn": 7,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Sabotage and a bomb meant for Yoda shake the Jedi Temple. Qui-Gon returns to investigate with Obi-Wan, who must win back the trust he lost by leaving the Order.",
       "asrc": "https://www.librarything.com/work/109314"
      },
      {
       "id": "the-day-of-reckoning",
       "y": "44 BBY",
       "t": "The Day of Reckoning",
       "series": "Jedi Apprentice",
       "sn": 8,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "On Telos, Qui-Gon and Obi-Wan confront Xanatos, Qui-Gon's former apprentice, whose schemes are plundering the planet, including the land around its Sacred Pools.",
       "asrc": "https://www.librarything.com/work/49869"
      },
      {
       "id": "the-fight-for-truth",
       "y": "44 BBY",
       "t": "The Fight for Truth",
       "series": "Jedi Apprentice",
       "sn": 9,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "On isolated Kegan, Obi-Wan and Siri search for a Force-sensitive girl and are captured by the closed society sheltering her.",
       "asrc": "https://www.librarything.com/work/41494"
      },
      {
       "id": "the-shattered-peace",
       "y": "44 BBY",
       "t": "The Shattered Peace",
       "series": "Jedi Apprentice",
       "sn": 10,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "On Rutan and Senali, old enemies who exchange heirs to keep the peace, Prince Leed refuses to return home and his father threatens war, so Qui-Gon and Obi-Wan step in.",
       "asrc": "https://openlibrary.org/works/OL2915082W/editions.json?limit=100"
      },
      {
       "id": "the-deadly-hunter",
       "y": "43 BBY",
       "t": "The Deadly Hunter",
       "series": "Jedi Apprentice",
       "sn": 11,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "On Coruscant, Qui-Gon’s old friend Didi says a female bounty hunter is trying to kill him, and the trail leads the Jedi toward a Senator and the Trade Federation.",
       "asrc": "https://www.goodreads.com/work/editions/349927?per_page=100"
      },
      {
       "id": "the-evil-experiment",
       "y": "43 BBY",
       "t": "The Evil Experiment",
       "series": "Jedi Apprentice",
       "sn": 12,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "The Force-experimenting scientist Jenna Zan Arbor holds Qui-Gon captive as her test subject, bleeding him to bottle the Force, while a desperate Obi-Wan searches for his vanished Master.",
       "asrc": "https://www.goodreads.com/work/editions/2878217?per_page=100"
      },
      {
       "id": "the-dangerous-rescue",
       "y": "43 BBY",
       "t": "The Dangerous Rescue",
       "series": "Jedi Apprentice",
       "sn": 13,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Obi-Wan races to free Qui-Gon from Jenna Zan Arbor, who holds a whole planet hostage with a deadly virus.",
       "asrc": "https://www.goodreads.com/work/editions/349939?per_page=100"
      },
      {
       "id": "the-ties-that-bind",
       "y": "41–40 BBY",
       "t": "The Ties That Bind",
       "series": "Jedi Apprentice",
       "sn": 14,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Tahl returns in secret to strife-torn New Apsolon to protect twins she once guarded; when she is overdue, Qui-Gon rushes after her and faces what she means to him.",
       "asrc": "https://www.goodreads.com/work/editions/349946?per_page=100"
      },
      {
       "id": "the-death-of-hope",
       "y": "41–40 BBY",
       "t": "The Death of Hope",
       "series": "Jedi Apprentice",
       "sn": 15,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "On New Apsolon, the search for Tahl, the Jedi Qui-Gon has come to love, pits him and Obi-Wan against Balog and the Absolutes and tests Qui-Gon’s calm.",
       "asrc": "https://www.goodreads.com/work/editions/349940?per_page=100"
      },
      {
       "id": "the-call-to-vengeance",
       "y": "41–40 BBY",
       "t": "The Call to Vengeance",
       "series": "Jedi Apprentice",
       "sn": 16,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Raging over Tahl’s death, Qui-Gon hunts those responsible across New Apsolon, edging toward a line no Jedi dares cross, while Obi-Wan can only watch his Master court vengeance.",
       "asrc": "https://www.goodreads.com/work/editions/349944?per_page=100"
      },
      {
       "id": "the-only-witness",
       "y": "40 BBY",
       "t": "The Only Witness",
       "series": "Jedi Apprentice",
       "sn": 17,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "On Frego, Qui-Gon and Obi-Wan escort Lena Cobral, who must recover the evidence her murdered husband hid to convict his crime family.",
       "asrc": "https://www.librarything.com/work/49875"
      },
      {
       "id": "the-threat-within",
       "y": "40 BBY",
       "t": "The Threat Within",
       "series": "Jedi Apprentice",
       "sn": 18,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "In the series finale, Vorzyd 4 blames rival Vorzyd 5 for sabotage, but Obi-Wan traces pranks to a youth gang called the Freelies as tensions turn dangerous.",
       "asrc": "https://www.goodreads.com/work/editions/349925?per_page=100"
      },
      {
       "id": "qui-gon-and-obi-wan-the-aurorient-expres",
       "y": "38 BBY",
       "t": "Qui-Gon and Obi-Wan: The Aurorient Express",
       "k": "comic",
       "audio": "na",
       "syn": "A luxury cloud cruiser has gone out of control and is heading for a crash on Yorn Skot. Qui-Gon and Obi-Wan must board the runaway ship and take back control of it.",
       "series": "Qui-Gon and Obi-Wan",
       "sn": 2,
       "st": 2,
       "n": "Dark Horse miniseries (2002), two issues, by Mike Kennedy"
      },
      {
       "id": "qui-gon-and-obi-wan-last-stand-on-ord-ma",
       "y": "37 BBY",
       "t": "Qui-Gon and Obi-Wan: Last Stand on Ord Mantell",
       "k": "comic",
       "audio": "na",
       "syn": "Searching for a valuable freighter that never reached Coruscant, Qui-Gon and Obi-Wan come to Ord Mantell, where the native Savrips are being enslaved through mind-control devices.",
       "series": "Qui-Gon and Obi-Wan",
       "sn": 1,
       "st": 2,
       "n": "Dark Horse miniseries (2000–01), three issues, by Ryder Windham and Ramon F. Bachs"
      },
      {
       "id": "cloak-of-deception",
       "y": "33 BBY",
       "t": "Cloak of Deception",
       "k": "novel",
       "audio": "elc",
       "n": "New ELC audio: Aug 2026",
       "syn": "In the tense months before the Naboo blockade, an assassination attempt and a trade summit expose the hidden hand steering the Republic toward crisis, with Sidious still in the shadows.",
       "qid": "cloakdeception",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Cloak%20of%20Deception&response_groups=product_desc,product_attrs,contributors,media,product_extended_attrs&num_results=20"
      },
      {
       "id": "darth-maul-saboteur",
       "y": "33 BBY",
       "t": "Darth Maul: Saboteur",
       "k": "novel",
       "audio": "none",
       "n": "eBook novella",
       "syn": "A short eBook prequel in which Maul carries out a covert mission to sabotage a mining operation for his master. A brief, brutal glimpse of the apprentice at work.",
       "qid": "maulsaboteur",
       "asrc": "https://www.goodreads.com/work/editions/3132777?per_page=100"
      },
      {
       "id": "jedi-council-acts-of-war",
       "y": "33 BBY",
       "t": "Jedi Council: Acts of War",
       "k": "comic",
       "audio": "na",
       "syn": "The Force-resistant Yinchorri raid Republic worlds and storm the Jedi Temple itself, and the Council sends a task force into their system. Sidious pulls the strings."
      },
      {
       "id": "maul-lockdown",
       "y": "33 BBY",
       "t": "Maul: Lockdown",
       "k": "novel",
       "audio": "orig",
       "syn": "Darth Maul goes into a space prison where convicts fight to the death for an underworld gambling empire, on a mission from his Sith masters to seize a powerful object.",
       "n": "Novel by Joe Schreiber (2014)",
       "asrc": "https://static.audiobooksnow.com/audiobook/lockdown-star-wars-maul/389608/"
      },
      {
       "id": "republic-prelude-to-rebellion",
       "y": "33 BBY",
       "t": "Republic: Prelude to Rebellion",
       "k": "comic",
       "audio": "na",
       "syn": "On Cerea, Jedi Ki-Adi-Mundi resists a faction hungry for offworld technology, then is framed for murder and drawn into a plot that may involve Jabba the Hutt and the Trade Federation.",
       "series": "Republic",
       "sn": 1,
       "st": 34,
       "n": "Dark Horse, Republic #1–6 (1998–1999), by Jan Strnad"
      },
      {
       "id": "jedi-emergency",
       "y": "33 BBY",
       "t": "Jedi Emergency",
       "k": "novel",
       "audio": "unverified",
       "syn": "At an academy on Corulag, the player must save a Force-sensitive child from a misguided scientist while also stopping Bartokk bombs.",
       "series": "Episode I Adventures",
       "sn": 4,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #4 (1999), by Ryder Windham; issued as a story and a companion game book"
      },
      {
       "id": "the-hunt-for-anakin-skywalker",
       "y": "33 BBY",
       "t": "The Hunt for Anakin Skywalker",
       "k": "novel",
       "audio": "unverified",
       "syn": "The reader plays Sebulba or one of his friends and sets out to track down one of the children who helped free the captive Ghostlings.",
       "series": "Episode I Adventures",
       "sn": 6,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #6 (2000), by Dave Wolverton; issued as a story and a companion game book"
      },
      {
       "id": "capture-arawynne",
       "y": "33 BBY",
       "t": "Capture Arawynne",
       "k": "novel",
       "audio": "unverified",
       "syn": "This time the reader plays one of the villains, with the job of hunting down and recapturing the Ghostling children who have escaped.",
       "series": "Episode I Adventures",
       "sn": 7,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #7 (2000), by Dave Wolverton; issued as a story and a companion game book"
      },
      {
       "id": "trouble-on-tatooine",
       "y": "33 BBY",
       "t": "Trouble on Tatooine",
       "k": "novel",
       "audio": "unverified",
       "syn": "The reader must guide the Ghostling children through sand drainage tunnels beneath an arena so that they escape being executed there.",
       "series": "Episode I Adventures",
       "sn": 8,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #8 (2000), by Dave Wolverton; issued as a story and a companion game book"
      },
      {
       "id": "rescue-in-the-core",
       "y": "33 BBY",
       "t": "Rescue in the Core",
       "k": "novel",
       "audio": "unverified",
       "syn": "A seaquake strikes, and the player must survive it, help others caught in the damage and round up endangered animals loose from a research facility.",
       "series": "Episode I Adventures",
       "sn": 9,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #9 (2000), by Ryder Windham; issued as a story and a companion game book"
      },
      {
       "id": "festival-of-warriors",
       "y": "33 BBY",
       "t": "Festival of Warriors",
       "k": "novel",
       "audio": "unverified",
       "syn": "The player enters the Gungans’ annual Big Nasty Free-For-All contest while droids from offworld stir up trouble around the event.",
       "series": "Episode I Adventures",
       "sn": 10,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #10 (2000), by Ryder Windham; issued as a story and a companion game book"
      },
      {
       "id": "darth-maul-shadow-hunter",
       "y": "32.5 BBY",
       "t": "Darth Maul: Shadow Hunter",
       "k": "novel",
       "audio": "elc",
       "syn": "Sidious sends his apprentice Maul to silence an informant who has learned too much about the coming Naboo plot. A taut chase thriller through Coruscant's underlevels, showcasing Maul at his lethal best.",
       "qid": "maulsh",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20Reaves&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "darth-maul-2000",
       "y": "32.5 BBY",
       "t": "Darth Maul (2000)",
       "k": "comic",
       "audio": "na",
       "syn": "Shortly before the blockade of Naboo, Darth Sidious learns that the Black Sun crime syndicate threatens his plans, and he sends his apprentice Darth Maul to deal with it.",
       "n": "Dark Horse miniseries (2000), four issues, by Ron Marz and Jan Duursema"
      },
      {
       "id": "episode-i-the-phantom-menace",
       "y": "32 BBY",
       "t": "Episode I — The Phantom Menace",
       "k": "film",
       "audio": "na",
       "syn": "Two Jedi uncover a Trade Federation blockade of Naboo, a preternaturally gifted boy on Tatooine, and a horned Sith assassin who shouldn't exist — the first visible move in a plot a thousand years in the making.",
       "shared": "film-ep1",
       "qid": "tpm"
      },
      {
       "id": "tpm-novelization",
       "y": "32 BBY",
       "t": "The Phantom Menace (novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Terry Brooks’ expansion of the film, with Anakin’s podracing life on Tatooine given real weight.",
       "series": "Film novelizations",
       "qid": "tpmnov",
       "asrc": "https://www.penguinrandomhouse.com/books/19022/the-phantom-menace-star-wars-episode-i-by-terry-brooks/",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Novelization"
      },
      {
       "id": "bounty-hunter-game",
       "y": "32 BBY",
       "t": "Star Wars: Bounty Hunter",
       "k": "game",
       "audio": "na",
       "syn": "Darth Tyranus puts a bounty on Komari Vosa, Dark Jedi leader of the Bando Gora, and Jango Fett takes up a hunt that runs from Coruscant to Oovo IV to Kohlma.",
       "qid": "bountyhuntergame"
      },
      {
       "id": "republic",
       "y": "33–19 BBY",
       "t": "Republic",
       "k": "comic",
       "audio": "na",
       "n": "Dark Horse prequel-era series, #1–83 (1998–2006); each arc has its own row",
       "syn": "A long-running ongoing spanning the prequel era, from the Naboo crisis through the Clone Wars. It deepened countless film characters and introduced fan-favourites like the rogue Jedi Quinlan Vos.",
       "qid": "republiccomic"
      },
      {
       "id": "jango-fett-open-seasons",
       "y": "32 BBY",
       "t": "Jango Fett: Open Seasons",
       "k": "comic",
       "audio": "na",
       "syn": "Count Dooku weighs Jango Fett as a clone template and retells his life: orphaned by Death Watch, raised Mandalorian, then sole survivor of Galidraan. Dark Horse's Jango origin story."
      },
      {
       "id": "star-wars-episode-i-racer",
       "y": "32 BBY",
       "t": "Star Wars: Episode I Racer",
       "k": "game",
       "audio": "na",
       "syn": "LucasArts' podracing sim built on the Boonta Eve Classic: twenty-three racers, twenty-five tracks across eight worlds, and a parts economy funded by Watto's junk shop.",
       "n": "Game (1999) — no source states an in-universe year for the game itself; it is filed with the Boonta Eve Classic of The Phantom Menace, which it depicts"
      },
      {
       "id": "starfighter-2001-game",
       "y": "32 BBY",
       "t": "Starfighter (2001 game)",
       "k": "game",
       "audio": "na",
       "syn": "As the Trade Federation moves against Naboo, rookie pilot Rhys Dallows, mercenary Vana Sage and the pirate Nym are drawn into a shared guerrilla war against its droid forces.",
       "n": "Game (2001) — LucasArts; PlayStation 2, Xbox, Windows, arcade, PlayStation 3"
      },
      {
       "id": "episode-i-battle-for-naboo",
       "y": "32 BBY",
       "t": "Episode I: Battle for Naboo",
       "k": "game",
       "audio": "na",
       "syn": "When the Trade Federation invades, Lieutenant Gavyn Sykes of Naboo's security forces joins the resistance, clashing with Borvo the Hutt on the way to retaking Theed.",
       "n": "Game (2000) — Factor 5 and LucasArts; published by LucasArts, THQ in Europe on N64; Nintendo 64, Windows (2001)"
      },
      {
       "id": "obi-wan-2001-game",
       "y": "c. 32 BBY",
       "t": "Obi-Wan (2001 game)",
       "k": "game",
       "audio": "na",
       "syn": "Obi-Wan Kenobi confronts a Black Heth plot on Coruscant and trouble at a cortosis mine on Obredaan before the Trade Federation's invasion of Naboo draws him into a larger fight.",
       "n": "Game (2001) — LucasArts; Xbox"
      },
      {
       "id": "republic-outlander",
       "y": "32 BBY",
       "t": "Republic: Outlander",
       "k": "comic",
       "audio": "na",
       "syn": "New to the Jedi Council, Ki-Adi-Mundi goes to Tatooine to find the wayward Jedi Sharad Hett, facing a krayt dragon, the hunter Aurra Sing and the price of asking Jabba the Hutt for help.",
       "series": "Republic",
       "sn": 3,
       "st": 34,
       "n": "Dark Horse, Republic #7–12 (1999), by Timothy Truman"
      },
      {
       "id": "republic-emissaries-to-malastare",
       "y": "32 BBY",
       "t": "Republic: Emissaries to Malastare",
       "k": "comic",
       "audio": "na",
       "syn": "Half the Jedi Council goes to Malastare to make peace between two warring sides, while a hidden party works to assassinate them amid the dangers of Podracing.",
       "series": "Republic",
       "sn": 4,
       "st": 34,
       "n": "Dark Horse, Republic #13–18 (1999–2000), by Timothy Truman"
      },
      {
       "id": "search-for-the-lost-jedi",
       "y": "32 BBY",
       "t": "Search for the Lost Jedi",
       "k": "novel",
       "audio": "unverified",
       "syn": "Qui-Gon Jinn takes Obi-Wan Kenobi on a mission to find Jedi Master Adi Gallia, who has vanished while investigating a fleet of droid starfighters.",
       "series": "Episode I Adventures",
       "sn": 1,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #1 (1999), by Ryder Windham; issued as a story and a companion game book"
      },
      {
       "id": "the-bartokk-assassins",
       "y": "32 BBY",
       "t": "The Bartokk Assassins",
       "k": "novel",
       "audio": "unverified",
       "syn": "A gamebook chase after a freighter of stolen spacecraft seized by insectoid Bartokk assassins, with a hostage to free and a high-tech device to recover.",
       "series": "Episode I Adventures",
       "sn": 2,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #2 (1999), by Ryder Windham; issued as a story and a companion game book"
      },
      {
       "id": "the-fury-of-darth-maul",
       "y": "32 BBY",
       "t": "The Fury of Darth Maul",
       "k": "novel",
       "audio": "unverified",
       "syn": "The player, as a Sith agent, sets out to recover the remaining droid starfighters and to take revenge on the Bartokk assassins who now hold them.",
       "series": "Episode I Adventures",
       "sn": 3,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #3 (1999), by Ryder Windham; issued as a story and a companion game book"
      },
      {
       "id": "the-ghostling-children",
       "y": "33–32 BBY",
       "t": "The Ghostling Children",
       "k": "novel",
       "audio": "unverified",
       "syn": "Playing a slave on Tatooine, the reader must get into Gardulla the Hutt’s fortress and rescue Ghostling children who have been kidnapped to be sold.",
       "series": "Episode I Adventures",
       "sn": 5,
       "st": 15,
       "n": "Scholastic, Episode I Adventures #5 (2000), by Dave Wolverton; issued as a story and a companion game book"
      },
      {
       "id": "podracing-tales",
       "y": "32 BBY",
       "t": "Podracing Tales",
       "k": "comic",
       "audio": "na",
       "syn": "Eight vignettes about the podracers who contest the Boonta Eve Classic seen in The Phantom Menace.",
       "n": "StarWars.com web comic (2000), by Ryder Windham and Ken Steacy"
      },
      {
       "id": "the-phantom-menace-scholastic-junior-nov",
       "y": "32 BBY",
       "t": "The Phantom Menace (Scholastic junior novelization)",
       "k": "novel",
       "audio": "unverified",
       "syn": "Wrede's shorter retelling of Episode I for young readers, based on Lucas's story and screenplay and released just before the film. A separate book from Terry Brooks's adult novel.",
       "n": "Scholastic (1999), by Patricia C. Wrede",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "episode-i-journal-anakin-skywalker",
       "y": "32 BBY",
       "t": "Episode I Journal: Anakin Skywalker",
       "k": "novel",
       "audio": "unverified",
       "syn": "The Phantom Menace told by Anakin as a journal, with some moments from before and beside the film, including how he first heard of the Sith.",
       "series": "Episode I Journals",
       "n": "Scholastic (1999), by Todd Strasser",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Film journal"
      },
      {
       "id": "episode-i-journal-queen-amidala",
       "y": "32 BBY",
       "t": "Episode I Journal: Queen Amidala",
       "k": "novel",
       "audio": "unverified",
       "syn": "Padmé's private journal of Episode I: her background and fears, the strain of ruling while young, her time as a decoy handmaiden and her worry for Anakin.",
       "series": "Episode I Journals",
       "n": "Scholastic (1999), by Jude Watson",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Film journal"
      },
      {
       "id": "the-phantom-menace-comic-adaptation",
       "y": "32 BBY",
       "t": "The Phantom Menace (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Dark Horse's four-issue version of Episode I, with small departures from the screen: some lines differ, Sebulba speaks Basic and his fate in the podrace looks harsher.",
       "n": "Dark Horse (1999), 4 issues, by Henry Gilroy, art by Rodolfo Damaggio, Al Williamson",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "episode-i-adventures-obi-wan-kenobi",
       "y": "32 BBY",
       "t": "Episode I Adventures: Obi-Wan Kenobi",
       "k": "comic",
       "audio": "na",
       "syn": "A one-shot that goes back over much of Episode I from Obi-Wan Kenobi's side, as he describes it to Yoda.",
       "n": "Dark Horse (1999), by Henry Gilroy, art by Martin Egeland, Howard M. Shum",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "episode-i-the-phantom-menace-read-along-",
       "y": "32 BBY",
       "t": "Episode I: The Phantom Menace Read-Along Book and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "A 1999 read-along of the first prequel as a book with an audio CD; one listed edition was packaged with Micro Machines toys.",
       "n": "Book with audio CD (1999); no page read credits a writer",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://goodreads.com/book/show/12016696"
      },
      {
       "id": "the-phantom-menace-video-game",
       "y": "32 BBY",
       "t": "The Phantom Menace (video game)",
       "k": "game",
       "audio": "na",
       "syn": "Levels follow the film as Obi-Wan, Qui-Gon, Amidala or Panaka, with side missions, extra bosses and a Coruscant errand the film does not show.",
       "n": "LucasArts (1999), developed by Big Ape Productions",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Video game"
      },
      {
       "id": "the-phantom-menace-manga-adaptation",
       "y": "32 BBY",
       "t": "The Phantom Menace (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Kia Asamiya's two-volume manga version of Episode I, made in Japan and later published in English by Dark Horse with the pages mirrored to read left to right.",
       "n": "Shogakukan in Japan, Dark Horse in English (1999–2000), 2 volumes, by Kia Asamiya",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "episode-i-journal-darth-maul",
       "y": "32 BBY",
       "t": "Episode I Journal: Darth Maul",
       "k": "novel",
       "audio": "unverified",
       "syn": "Maul's own journal: his childhood training under Sidious, then the events of The Phantom Menace from his side, including his hunt on Tatooine.",
       "series": "Episode I Journals",
       "n": "Scholastic (2000), by Jude Watson",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Film journal"
      },
      {
       "id": "episode-i-jedi-power-battles",
       "y": "32 BBY",
       "t": "Episode I: Jedi Power Battles",
       "k": "game",
       "audio": "na",
       "syn": "A combat platformer loosely tracing the film from the Trade Federation ambush to the Maul duel, played as one of several Jedi, Mace Windu among them.",
       "n": "LucasArts (2000)",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Video game"
      },
      {
       "id": "episode-i-obi-wan-s-adventures",
       "y": "32 BBY",
       "t": "Episode I: Obi-Wan's Adventures",
       "k": "game",
       "audio": "na",
       "syn": "A Game Boy Color version of the film told through Obi-Wan alone, from the Trade Federation's invasion of Naboo and the Queen's rescue onward.",
       "n": "THQ and LucasArts (2000), developed by HotGen",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Video game"
      },
      {
       "id": "the-phantom-menace-photo-comic",
       "y": "32 BBY",
       "t": "The Phantom Menace (photo comic)",
       "k": "comic",
       "audio": "na",
       "syn": "A small manga-sized book that tells Episode I in comic layout using only frames from the film, as the Jedi come upon young Anakin and confront Darth Maul.",
       "series": "Film photo comics",
       "n": "Tokyopop in Europe (2005); reissued by Dark Horse in 2007",
       "lay": "retelling",
       "of": [
        "episode-i-the-phantom-menace"
       ],
       "form": "Photo comic"
      },
      {
       "id": "episode-i-anakin-skywalker",
       "y": "32 BBY",
       "t": "Episode I: Anakin Skywalker",
       "k": "comic",
       "audio": "na",
       "syn": "Just before The Phantom Menace introduces him, young Anakin runs errands through Mos Espa for his mother and for Watto, and crosses paths with his podracing rival Sebulba.",
       "series": "Episode I one-shots",
       "n": "Dark Horse (1999), by Timothy Truman, art by Steve Crespo"
      },
      {
       "id": "episode-i-queen-amidala",
       "y": "32 BBY",
       "t": "Episode I: Queen Amidala",
       "k": "comic",
       "audio": "na",
       "syn": "Just before the podrace, a flying creature steals a part from Anakin's racer, and Padmé goes with Jar Jar on the chase, hoping to keep slavers from seizing him.",
       "series": "Episode I one-shots",
       "n": "Dark Horse (1999), by Mark Schultz, art by Galen Showman and P. Craig Russell"
      },
      {
       "id": "episode-i-qui-gon-jinn",
       "y": "32 BBY",
       "t": "Episode I: Qui-Gon Jinn",
       "k": "comic",
       "audio": "na",
       "syn": "After the Boonta Eve podrace, Qui-Gon settles Anakin's freedom with Watto, who turns out to have a more devious side, while Sebulba comes by a new podracer.",
       "series": "Episode I one-shots",
       "n": "Dark Horse (1999), by Ryder Windham, art by Robert Teranishi"
      },
      {
       "id": "republic-twilight",
       "y": "31 BBY",
       "t": "Republic: Twilight",
       "k": "comic",
       "audio": "na",
       "syn": "Quinlan Vos, a Jedi robbed of his memory, tries to recover his past and find his missing Padawan Aayla Secura, among gamblers, false Jedi, crooked officials and the lure of the dark side.",
       "series": "Republic",
       "sn": 5,
       "st": 34,
       "n": "Dark Horse, Republic #19–22 (2000), by John Ostrander"
      },
      {
       "id": "republic-infinity-s-end",
       "y": "31 BBY",
       "t": "Republic: Infinity’s End",
       "k": "comic",
       "audio": "na",
       "syn": "Sent to Dathomir while still without his memories, Quinlan Vos faces witches trying to open a Portal of Infinity, an ancient travel route whose misuse destroys the planet Ova.",
       "series": "Republic",
       "sn": 6,
       "st": 34,
       "n": "Dark Horse, Republic #23–26 (2000–2001), by Pat Mills"
      },
      {
       "id": "republic-starcrash",
       "y": "31 BBY",
       "t": "Republic: Starcrash",
       "k": "comic",
       "audio": "na",
       "syn": "Shot down on a remote planetoid, new Jedi Knight Yoshi Raph-Elan finds a village ruled by war droids and a princess about to marry the tyrant behind them.",
       "series": "Republic",
       "sn": 7,
       "st": 34,
       "n": "Dark Horse, Republic #27 (2001), by Doug Petrie"
      },
      {
       "id": "republic-the-hunt-for-aurra-sing",
       "y": "30 BBY",
       "t": "Republic: The Hunt for Aurra Sing",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Ki-Adi-Mundi, A’Sharad Hett and Adi Gallia join forces to track down Aurra Sing, the bounty hunter known for hunting Jedi.",
       "series": "Republic",
       "sn": 8,
       "st": 34,
       "n": "Dark Horse, Republic #28–31 (2001), by Timothy Truman"
      },
      {
       "id": "republic-darkness",
       "y": "30 BBY",
       "t": "Republic: Darkness",
       "k": "comic",
       "audio": "na",
       "syn": "Still piecing together his lost past, Quinlan Vos is asked by relatives to look into trouble at home. The Council reluctantly sends him, with his old master Tholme quietly backing him.",
       "series": "Republic",
       "sn": 9,
       "st": 34,
       "n": "Dark Horse, Republic #32–35 (2001), by John Ostrander"
      },
      {
       "id": "republic-the-stark-hyperspace-war",
       "y": "44–30 BBY",
       "t": "Republic: The Stark Hyperspace War",
       "k": "comic",
       "audio": "na",
       "syn": "In a tale told back to Aayla Secura: a bacta shortage lets Iaco Stark’s syndicate raid the few supply ships, splitting the Republic between Valorum’s diplomacy and Tarkin’s call for an army.",
       "series": "Republic",
       "sn": 10,
       "st": 34,
       "n": "Dark Horse, Republic #36–39 (2001–2002), by John Ostrander. Told in 30 BBY; the war itself is a flashback to 44 BBY"
      },
      {
       "id": "republic-the-devaronian-version",
       "y": "30 BBY",
       "t": "Republic: The Devaronian Version",
       "k": "comic",
       "audio": "na",
       "syn": "Vilmarh Grahrk tells his own embellished version of the events of Jedi Council: Acts of War, the story of the Jedi Council’s clash with the Yinchorri.",
       "series": "Republic",
       "sn": 11,
       "st": 34,
       "n": "Dark Horse, Republic #40–41 (2002), by John Ostrander"
      },
      {
       "id": "republic-rite-of-passage",
       "y": "30 BBY",
       "t": "Republic: Rite of Passage",
       "k": "comic",
       "audio": "na",
       "syn": "The heir of Clan Secura is kidnapped along with Jedi Master Tholme, and Aayla Secura goes after the captors, a hunt that brings her to Quinlan Vos on Nar Shaddaa.",
       "series": "Republic",
       "sn": 12,
       "st": 34,
       "n": "Dark Horse, Republic #42–45, by John Ostrander"
      },
      {
       "id": "rogue-planet",
       "y": "29 BBY",
       "t": "Rogue Planet",
       "k": "novel",
       "audio": "elc",
       "syn": "A young Anakin and Obi-Wan travel to Zonama Sekot, a living world that grows organic starships, while a sinister Republic faction takes a dangerous interest.",
       "qid": "rogueplanet",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Greg%20Bear&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "deceptions",
       "y": "44–29 BBY",
       "t": "Deceptions",
       "series": "Jedi Apprentice",
       "sn": 19,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Bruck’s family charges Obi-Wan over the boy’s death. Twelve years later, he and Anakin investigate a colony of space nomads and find that its leader is Bruck’s brother Kad.",
       "asrc": "https://www.goodreads.com/work/editions/349905?per_page=100"
      },
      {
       "id": "the-followers",
       "y": "39–29 BBY",
       "t": "The Followers",
       "series": "Jedi Apprentice",
       "sn": 20,
       "st": 20,
       "k": "novel",
       "audio": "none",
       "qid": "jediapprentice",
       "syn": "Professor Murk Lundi’s obsessive hunt for a sunken Sith holocron on Kodai breaks his mind; ten years on, Obi-Wan and Anakin wrest the artifact from the follower Norval as its lure claims new victims.",
       "asrc": "https://openlibrary.org/works/OL2915054W/editions.json?limit=100"
      },
      {
       "id": "jedi-quest-comic",
       "y": "28 BBY",
       "t": "Jedi Quest (comic)",
       "k": "comic",
       "audio": "na",
       "syn": "Young Anakin Skywalker, training under Obi-Wan Kenobi, must take in the Jedi teachings while facing fears that centre on Darth Maul, the Sith who killed Qui-Gon.",
       "n": "Dark Horse miniseries (2001), four issues, by Ryder Windham and Pop Mhan"
      },
      {
       "id": "outbound-flight",
       "y": "27 BBY",
       "t": "Outbound Flight",
       "k": "novel",
       "audio": "elc",
       "n": "First-ever unabridged: Dec 2023",
       "syn": "A Jedi-led expedition sets out to explore the Unknown Regions, unaware that a young Chiss commander named Thrawn — and Palpatine's quiet sabotage — stand between them and survival.",
       "qid": "outbound",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Outbound%20Flight&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "path-to-truth",
       "y": "28–27 BBY",
       "t": "Path to Truth",
       "series": "Jedi Quest",
       "sn": 1,
       "st": 11,
       "k": "novel",
       "audio": "none",
       "qid": "jediquest",
       "syn": "After forging his lightsaber on Ilum, Anakin faces Krayn — the slaver he knew from Tatooine — while Obi-Wan works to keep his Padawan’s hunger for vengeance from consuming the mission.",
       "asrc": "https://starwars.fandom.com/wiki/Jedi_Quest:_Path_to_Truth",
       "n": "Unnumbered introduction to the series: Book 1 on the covers is The Way of the Apprentice, so the volumes here count one higher"
      },
      {
       "id": "the-way-of-the-apprentice",
       "y": "27 BBY",
       "t": "The Way of the Apprentice",
       "series": "Jedi Quest",
       "sn": 2,
       "st": 11,
       "k": "novel",
       "audio": "orig",
       "qid": "jediquest",
       "syn": "Four Padawans — Anakin, Ferus, Tru Veld and Darra Thel-Tanis — enter the toxin-split Containment Sector to recover data for a cure, Anakin’s reluctant command sharpening his rivalry with Ferus.",
       "asrc": "https://starwars.archivum.wiki/article/Jedi_Quest:_The_Way_of_the_Apprentice"
      },
      {
       "id": "the-trail-of-the-jedi",
       "y": "27 BBY",
       "t": "The Trail of the Jedi",
       "series": "Jedi Quest",
       "sn": 3,
       "st": 11,
       "k": "novel",
       "audio": "orig",
       "qid": "jediquest",
       "syn": "A survival exercise on Ragoon VI turns out to be bounty hunters testing the Jedi for Granta Omega.",
       "asrc": "https://starwars.fandom.com/wiki/Jedi_Quest:_The_Trail_of_the_Jedi"
      },
      {
       "id": "jango-fett-one-shot",
       "y": "27 BBY",
       "t": "Jango Fett (one-shot)",
       "k": "comic",
       "audio": "na",
       "syn": "A job to recover a stolen artifact takes Jango Fett to a jungle world, where he crosses paths again with Zam Wesell and learns the prize could destroy a planet.",
       "n": "Dark Horse 64-page one-shot (2002), by Ron Marz and Tom Fowler"
      },
      {
       "id": "zam-wesell-one-shot",
       "y": "27 BBY",
       "t": "Zam Wesell (one-shot)",
       "k": "comic",
       "audio": "na",
       "syn": "Jango Fett asks bounty hunter Zam Wesell to help destroy a dangerous artifact, but she means to sell it, and rivals are closing in on them both.",
       "n": "Dark Horse one-shot (2002), by Ron Marz and Ted Naifeh"
      },
      {
       "id": "the-bounty-hunters-aurra-sing",
       "y": "27 BBY",
       "t": "The Bounty Hunters: Aurra Sing",
       "k": "comic",
       "audio": "na",
       "syn": "Aurra Sing stalks a fallen Jedi who has hired two shape-changing Shi'ido to pose as him and throw any pursuer off his trail.",
       "n": "Dark Horse one-shot (1999), by Timothy Truman"
      },
      {
       "id": "starfighter-crossbones",
       "y": "26–24 BBY",
       "t": "Starfighter: Crossbones",
       "k": "comic",
       "audio": "na",
       "syn": "An ambassador pays the pirate Nym to deal with Sol Sixxa, a rival raider who has sunk a Trade Federation ship over Maramere and made off with mysterious cargo.",
       "n": "Dark Horse miniseries (2002), three issues, by Haden Blackman and Ramon Bachs. Sources differ on the year within this range"
      },
      {
       "id": "the-dangerous-games",
       "y": "27–25 BBY",
       "t": "The Dangerous Games",
       "series": "Jedi Quest",
       "sn": 4,
       "st": 11,
       "k": "novel",
       "audio": "abridged",
       "qid": "jediquest",
       "syn": "Illegal podracing at the Galactic Games lures Anakin, defying Obi-Wan’s orders, into a race against the son of his old rival Sebulba.",
       "asrc": "https://www.penguinrandomhouse.com/books/187356/star-wars-jedi-quest-3-the-dangerous-games-by-jude-watson/audio/"
      },
      {
       "id": "the-master-of-disguise",
       "y": "25 BBY",
       "t": "The Master of Disguise",
       "series": "Jedi Quest",
       "sn": 5,
       "st": 11,
       "k": "novel",
       "audio": "abridged",
       "qid": "jediquest",
       "syn": "Granta Omega exploits a volcanic eruption on Haariden, then disguises himself to bait Anakin.",
       "asrc": "https://www.penguinrandomhouse.com/books/187357/star-wars-jedi-quest-4-the-master-of-disguise-by-jude-watson/audio/"
      },
      {
       "id": "the-school-of-fear",
       "y": "25 BBY",
       "t": "The School of Fear",
       "series": "Jedi Quest",
       "sn": 6,
       "st": 11,
       "k": "novel",
       "audio": "none",
       "qid": "jediquest",
       "syn": "Undercover at Andara’s Leadership School, Anakin and rival Ferus search for a senator’s missing son.",
       "asrc": "https://starwars.archivum.wiki/article/Jedi_Quest:_The_School_of_Fear"
      },
      {
       "id": "the-shadow-trap",
       "y": "25 BBY",
       "t": "The Shadow Trap",
       "series": "Jedi Quest",
       "sn": 7,
       "st": 11,
       "k": "novel",
       "audio": "none",
       "qid": "jediquest",
       "syn": "Troubled by a vision he cannot explain, Anakin goes with Obi-Wan and Yaddle to war-torn Mawan, where three crime lords loot the surface and civilians hide underground.",
       "asrc": "https://starwars.archivum.wiki/article/Jedi_Quest:_The_Shadow_Trap"
      },
      {
       "id": "the-moment-of-truth",
       "y": "25–24 BBY",
       "t": "The Moment of Truth",
       "series": "Jedi Quest",
       "sn": 8,
       "st": 11,
       "k": "novel",
       "audio": "none",
       "qid": "jediquest",
       "syn": "Captured on Vanqor, Anakin becomes test subject for Jenna Zan Arbor’s Zone of Self-Containment drug.",
       "asrc": "https://starwars.fandom.com/wiki/Jedi_Quest:_The_Moment_of_Truth"
      },
      {
       "id": "poison-moon",
       "y": "25 BBY",
       "t": "Poison Moon",
       "k": "comic",
       "audio": "na",
       "syn": "Anakin and Obi-Wan investigate a stricken ship whose crew is dead, where Alysun Celz says she is taking the Dark Jedi Et Rex to Coruscant for trial.",
       "n": "Strip in Dark Horse Extra #44–47 (2002), by Michael Carriglitto"
      },
      {
       "id": "the-changing-of-the-guard",
       "y": "24 BBY",
       "t": "The Changing of the Guard",
       "series": "Jedi Quest",
       "sn": 9,
       "st": 11,
       "k": "novel",
       "audio": "none",
       "qid": "jediquest",
       "syn": "Posing as thieves on criminal world Romin, the Jedi close in on Zan Arbor until their cover unravels.",
       "asrc": "https://starwars.archivum.wiki/article/Jedi_Quest:_The_Changing_of_the_Guard"
      },
      {
       "id": "the-false-peace",
       "y": "24–23 BBY",
       "t": "The False Peace",
       "series": "Jedi Quest",
       "sn": 10,
       "st": 11,
       "k": "novel",
       "audio": "none",
       "qid": "jediquest",
       "syn": "As the Senate moves to defund the Jedi Order, Palpatine quietly pulls Anakin toward politics.",
       "asrc": "https://starwars.archivum.wiki/article/Jedi_Quest:_The_False_Peace"
      },
      {
       "id": "the-final-showdown",
       "y": "23 BBY",
       "t": "The Final Showdown",
       "series": "Jedi Quest",
       "sn": 11,
       "st": 11,
       "k": "novel",
       "audio": "none",
       "qid": "jediquest",
       "syn": "The chase ends on Korriban, among the tombs of the ancient Sith Lords, where Omega means to help the Sith destroy the Jedi Order — and rivals Anakin and Ferus each pursue him, Anakin bent on winning.",
       "asrc": "https://starwars.archivum.wiki/article/Jedi_Quest:_The_Final_Showdown"
      },
      {
       "id": "republic-honor-and-duty",
       "y": "23 BBY",
       "t": "Republic: Honor and Duty",
       "k": "comic",
       "audio": "na",
       "syn": "Senate guard Sagoro Autem, fourth of his family in the job, is drawn into a murder case that exposes corruption in the Senate, with Obi-Wan, Anakin and Chancellor Palpatine involved.",
       "series": "Republic",
       "sn": 13,
       "st": 34,
       "n": "Dark Horse, Republic #46–48, by John Ostrander"
      },
      {
       "id": "hunt-the-sun-runner",
       "y": "23 BBY",
       "t": "Hunt the Sun Runner",
       "k": "novel",
       "audio": "unverified",
       "syn": "A mysterious ship appears near Fondor, and Fondor and its moon Nallastia near civil war over who should claim it. The Jedi are called to settle it.",
       "series": "Star Wars Adventures (gamebooks)",
       "sn": 1,
       "st": 6,
       "n": "Scholastic gamebook (2002), by Ryder Windham"
      },
      {
       "id": "the-cavern-of-screaming-skulls",
       "y": "23 BBY",
       "t": "The Cavern of Screaming Skulls",
       "k": "novel",
       "audio": "unverified",
       "syn": "Stranded on Nallastia after the Sun Runner affair, the Jedi are sent by hostile natives to recover sacred gems bound up with an ancient prophecy.",
       "series": "Star Wars Adventures (gamebooks)",
       "sn": 2,
       "st": 6,
       "n": "Scholastic gamebook (2002), by Ryder Windham"
      },
      {
       "id": "the-hostage-princess",
       "y": "23 BBY",
       "t": "The Hostage Princess",
       "k": "novel",
       "audio": "unverified",
       "syn": "Mace Windu and Kit Fisto look into a sudden droid attack on a Fondor spaceport, and the capture of a Nallastian noble sends them in pursuit to save a captive princess.",
       "series": "Star Wars Adventures (gamebooks)",
       "sn": 3,
       "st": 6,
       "n": "Scholastic novel and gamebook (2002), by Ryder Windham"
      },
      {
       "id": "jango-fett-vs-the-razor-eaters",
       "y": "23 BBY",
       "t": "Jango Fett vs. the Razor Eaters",
       "k": "novel",
       "audio": "unverified",
       "syn": "Count Dooku uncovers a conspiracy that he wants crushed and turns to the one bounty hunter he believes can do the job, Jango Fett.",
       "series": "Star Wars Adventures (gamebooks)",
       "sn": 4,
       "st": 6,
       "n": "Scholastic gamebook (2003), by Ryder Windham"
      },
      {
       "id": "the-shape-shifter-strikes",
       "y": "23 BBY",
       "t": "The Shape-Shifter Strikes",
       "k": "novel",
       "audio": "unverified",
       "syn": "Darth Tyranus puts a bounty on droid engineer Hurlo Holowan, holed up in a fortified estate on Kuat that only the shapeshifter Zam Wesell can crack.",
       "series": "Star Wars Adventures (gamebooks)",
       "sn": 5,
       "st": 6,
       "n": "Scholastic gamebook (2003), by Ryder Windham"
      },
      {
       "id": "the-approaching-storm",
       "y": "22 BBY",
       "t": "The Approaching Storm",
       "k": "novel",
       "audio": "abridged",
       "syn": "On the eve of the Clone Wars, Obi-Wan and Luminara Unduli — with Padawans Anakin and Barriss Offee — are sent to the world of Ansion to keep a border dispute from triggering a chain of secessions.",
       "qid": "approachingstorm",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Alan%20Dean%20Foster&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "episode-ii-attack-of-the-clones",
       "y": "22 BBY",
       "t": "Episode II — Attack of the Clones",
       "k": "film",
       "audio": "na",
       "syn": "An attempt on Senator Amidala's life uncovers a secret clone army and pulls the galaxy toward open war. Anakin and Padmé fall in love as the Republic edges toward its own undoing.",
       "shared": "film-ep2",
       "qid": "aotc"
      },
      {
       "id": "aotc-novelization",
       "y": "22 BBY",
       "t": "Attack of the Clones (novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "R. A. Salvatore’s telling, which gives Shmi’s death and Anakin’s vengeance their full horror.",
       "series": "Film novelizations",
       "qid": "aotcnov",
       "asrc": "https://www.penguinrandomhouse.com/books/160114/attack-of-the-clones-star-wars-episode-ii-by-r-a-salvatore/",
       "of": [
        "episode-ii-attack-of-the-clones"
       ],
       "form": "Novelization"
      },
      {
       "id": "jedi-starfighter-game",
       "y": "22 BBY",
       "t": "Star Wars: Jedi Starfighter",
       "k": "game",
       "audio": "na",
       "syn": "Testing the Republic’s prototype starfighter, Adi Gallia joins the exiled pirate Nym against Captain Toth’s Sabaoth mercenaries and the Trade Federation’s Hex missile, on the eve of Geonosis.",
       "qid": "jedistarfighter"
      },
      {
       "id": "the-fight-to-survive",
       "y": "22 BBY",
       "t": "The Fight to Survive",
       "series": "Boba Fett",
       "sn": 1,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "bobafettseries",
       "syn": "After Mace Windu kills Jango on Geonosis, Boba follows his father’s black book toward Jabba and Dooku — until Aurra Sing steals Slave I and strands him on the junk world Raxus Prime.",
       "asrc": "https://starwars.archivum.wiki/article/Boba_Fett:_The_Fight_to_Survive"
      },
      {
       "id": "crossfire",
       "y": "22 BBY",
       "t": "Crossfire",
       "series": "Boba Fett",
       "sn": 2,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "bobafettseries",
       "syn": "Posing as an orphan named Teff, Boba slips from a Republic ship to reclaim Slave I from Aurra Sing.",
       "asrc": "https://starwars.archivum.wiki/article/Boba_Fett:_Crossfire"
      },
      {
       "id": "maze-of-deception",
       "y": "22 BBY",
       "t": "Maze of Deception",
       "series": "Boba Fett",
       "sn": 3,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "bobafettseries",
       "syn": "Aurra Sing brings young Boba Fett to the banking world Aargau to reach Jango's hidden fortune, which only Boba can unlock, and Boba plans to shake her off there.",
       "asrc": "https://books.disney.com/book/maze-of-deception-book-3/"
      },
      {
       "id": "hunted",
       "y": "22 BBY",
       "t": "Hunted",
       "series": "Boba Fett",
       "sn": 4,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "bobafettseries",
       "syn": "Young Boba Fett seeks out Jabba the Hutt and is hired, alongside the hunter Durge, to catch Gilramos Libkath, a thief who tortured children on Tatooine.",
       "asrc": "https://starwars.archivum.wiki/article/Boba_Fett:_Hunted"
      },
      {
       "id": "clone-wars-2003-micro-series",
       "y": "22–19 BBY",
       "t": "Clone Wars (2003 micro-series)",
       "k": "tv",
       "audio": "na",
       "n": "Genndy Tartakovsky",
       "syn": "Genndy Tartakovsky's stylized animated shorts bridge Episodes II and III with kinetic, near-silent action. They elevated figures like General Grievous and Asajj Ventress before the films could.",
       "qid": "cw2003"
      },
      {
       "id": "republic-commando-game",
       "y": "22–19 BBY",
       "t": "Republic Commando",
       "series": "Republic Commando",
       "k": "game",
       "audio": "na",
       "n": "Game (2005)",
       "syn": "You lead Delta Squad — Boss, Fixer, Scorch, and the sniper Sev — through Geonosis, a ghost ship, and the invasion of Kashyyyk in a tactical squad shooter.",
       "qid": "rcgame",
       "sn": 1,
       "st": 5
      },
      {
       "id": "republic-commando-hard-contact",
       "y": "22 BBY",
       "t": "Republic Commando: Hard Contact",
       "series": "Republic Commando",
       "sn": 2,
       "st": 5,
       "k": "novel",
       "audio": "none",
       "syn": "Four clone commandos are sent behind enemy lines to sabotage a weapons lab. Separated on landing, demolitions expert Darman falls in with Etain, an inexperienced Padawan.",
       "qid": "hardcontact",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Karen%20Traviss&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "clone-wars-wild-space",
       "y": "22 BBY",
       "t": "The Clone Wars: Wild Space",
       "k": "novel",
       "audio": "orig",
       "syn": "Bail Organa learns of a Sith holocron on Zigoola and recruits Obi-Wan to retrieve it. Stranded there, they face a world whose dark side preys on Obi-Wan's mind.",
       "qid": "wildspace",
       "asrc": "https://www.penguinrandomhouse.com/books/114726/wild-space-star-wars-legends-the-clone-wars-by-karen-miller/"
      },
      {
       "id": "galactic-battlegrounds-clone-campaigns",
       "y": "22 BBY–7 ABY",
       "t": "Galactic Battlegrounds: Clone Campaigns",
       "k": "game",
       "audio": "na",
       "syn": "The expansion that takes the strategy game into the Clone Wars, adding the Republic and the Confederacy and campaigns on Geonosis, Sarapin, Eredenn and Krant.",
       "n": "Expansion (2002) — filed separately because the base game campaigns skip the Clone Wars entirely, and its worlds largely appear in no base-game mission. The span runs past the Clone Wars because the expansion also carries the Liberation of Coruscant, dated 7 ABY."
      },
      {
       "id": "the-clone-wars-2002-game",
       "y": "22 BBY",
       "t": "The Clone Wars (2002 game)",
       "k": "game",
       "audio": "na",
       "syn": "Pandemic's vehicle-led war game opens at the First Battle of Geonosis and follows Anakin, Obi-Wan and Mace Windu against a Separatist plot on Rhen Var and Raxus Prime.",
       "n": "Game (GameCube 2002, PS2 2002, Xbox 2003) — distinct from the 2003 micro-series, the 2008 film and TV series, and the 2008 games of the same name"
      },
      {
       "id": "jedi-mace-windu",
       "y": "22 BBY",
       "t": "Jedi: Mace Windu",
       "k": "comic",
       "audio": "na",
       "syn": "Windu goes to the moon Ruul to face Sora Bulq and a circle of Jedi who have invoked the Right of Denial and refuse to fight the Clone Wars. Asajj Ventress is waiting for them.",
       "series": "Jedi one-shots",
       "sn": 1,
       "st": 5,
       "n": "Dark Horse one-shot (February 2003), Ostrander and Duursema — the year is derived from the mission being dated three months after Geonosis, not stated on the issue"
      },
      {
       "id": "jedi-shaak-ti",
       "y": "22 BBY",
       "t": "Jedi: Shaak Ti",
       "k": "comic",
       "audio": "na",
       "syn": "Five months into the war the Republic moves on Brentaal IV, where the warlord Shogar Tok has turned a prison complex into a Separatist stronghold and Shaak Ti leads the assault.",
       "series": "Jedi one-shots",
       "sn": 2,
       "st": 5,
       "n": "Dark Horse one-shot (May 2003), Ostrander and Duursema — the year is derived from the Battle of Brentaal IV being dated five months into the Clone Wars"
      },
      {
       "id": "jedi-aayla-secura",
       "y": "22 BBY",
       "t": "Jedi: Aayla Secura",
       "k": "comic",
       "audio": "na",
       "syn": "Secura goes undercover on Devaron against a senator arming Separatist raiders while playing both sides, in a task force that includes Tholme, T'ra Saa, Kit Fisto and the Dark Woman.",
       "series": "Jedi one-shots",
       "sn": 3,
       "st": 5,
       "n": "Dark Horse one-shot (August 2003), Ostrander and Duursema — the Devaron confrontation is dated to 22 BBY, six months after the First Battle of Geonosis"
      },
      {
       "id": "jedi-count-dooku",
       "y": "22 BBY",
       "t": "Jedi: Count Dooku",
       "k": "comic",
       "audio": "na",
       "syn": "A portrait of Dooku as liberator and tyrant at once, seen through Quinlan Vos, who has infiltrated his circle as a Dark Acolyte and must weigh the cover against his conscience.",
       "series": "Jedi one-shots",
       "sn": 4,
       "st": 5,
       "n": "Dark Horse one-shot (December 2003), Ostrander and Duursema; solicited as Jedi — Dooku. Dated 22 BBY, seven and a half months after Geonosis"
      },
      {
       "id": "jedi-yoda",
       "y": "22 BBY",
       "t": "Jedi: Yoda",
       "k": "comic",
       "audio": "na",
       "syn": "The Sephi world Thustra moves to secede under King Alaric, an old friend of Yoda's, and Yoda is sent to a war he would rather talk his way out of than win.",
       "series": "Jedi one-shots",
       "sn": 5,
       "st": 5,
       "n": "Dark Horse one-shot (July 2004) — Jeremy Barlow and Hoon, not Ostrander and Duursema like the other four. Wookieepedia contradicts itself on the year: the issue's own infobox says 22 BBY, its Battle of Thustra article says 21 BBY; filed on the issue's own page"
      },
      {
       "id": "the-new-droid-army",
       "y": "22 BBY",
       "t": "The New Droid Army",
       "k": "game",
       "audio": "na",
       "syn": "Anakin Skywalker follows rumors that the Separatists are building a droid lightsabers cannot harm, a trail that runs through Tatooine, Coruscant and Metalorn.",
       "n": "Game (2002), by Helixe, published by THQ for Game Boy Advance"
      },
      {
       "id": "the-clone-wars-novelization",
       "y": "22 BBY",
       "t": "The Clone Wars (novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Jabba the Hutt's young son has been kidnapped. Anakin Skywalker, his new Padawan Ahsoka and Obi-Wan Kenobi must find him while Count Dooku sets a trap around the rescue.",
       "n": "Film novelization by Karen Traviss (Del Rey, 2008)",
       "asrc": "https://www.audible.com/pd/Star-Wars-The-Clone-Wars-Audiobook/B002V8L8L4",
       "of": [
        "c-clone-wars-film"
       ],
       "form": "Novelization"
      },
      {
       "id": "the-hive",
       "y": "22 BBY",
       "t": "The Hive",
       "k": "novel",
       "audio": "none",
       "syn": "On Ord Cestus to stop the sale of deadly bio-droids to the Confederacy, Obi-Wan Kenobi must retrieve royal eggs from a booby-trapped chamber to reunite the divided X'Ting.",
       "n": "eBook novella, Steven Barnes",
       "asrc": "https://www.penguinrandomhouse.com/books/8832/the-hive-star-wars-legends-short-story-by-steven-barnes/9780345478689"
      },
      {
       "id": "breakout-squad",
       "y": "22 BBY",
       "t": "Breakout Squad",
       "k": "novel",
       "audio": "none",
       "syn": "When a Republic task force is ambushed at Kynachi, the young Chiss Padawan Nuru is cut off from his Master and leads a handful of untested clone troopers in a prison break.",
       "series": "The Clone Wars: Secret Missions",
       "sn": 1,
       "st": 4,
       "n": "Young-reader novel by Ryder Windham (2009)",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "curse-of-the-black-hole-pirates",
       "y": "22 BBY",
       "t": "Curse of the Black Hole Pirates",
       "k": "novel",
       "audio": "none",
       "syn": "Nuru and the new Breakout Squad take a dangerous detour into unknown space, near a black hole that upsets navigation, where space pirates overrun them and Nuru's past comes into view.",
       "series": "The Clone Wars: Secret Missions",
       "sn": 2,
       "st": 4,
       "n": "Young-reader novel by Ryder Windham (2010)",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "duel-at-shattered-rock",
       "y": "22 BBY",
       "t": "Duel at Shattered Rock",
       "k": "novel",
       "audio": "none",
       "syn": "Ordered to escort new allies across space to Coruscant, Nuru and Breakout Squad face a saboteur in their midst, while a Mandalorian assassin takes on a new job.",
       "series": "The Clone Wars: Secret Missions",
       "sn": 3,
       "st": 4,
       "n": "Young-reader novel by Ryder Windham, illustrated by Wayne Lo (2011)",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "guardians-of-the-chiss-key",
       "y": "22 BBY",
       "t": "Guardians of the Chiss Key",
       "k": "novel",
       "audio": "none",
       "syn": "An alien escape pod disappears from the Jedi Archives, and the trail draws the young Chiss Padawan Nuru Kungurama toward an encounter with his Jedi Master, Ring-Sol Ambase.",
       "series": "The Clone Wars: Secret Missions",
       "sn": 4,
       "st": 4,
       "n": "Young-reader novel by Ryder Windham, illustrated by Wayne Lo (2012); series finale",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "legacy-of-the-jedi",
       "y": "89–22 BBY",
       "t": "Legacy of the Jedi",
       "k": "novel",
       "audio": "none",
       "syn": "Four generations of Jedi — Dooku, Qui-Gon, Obi-Wan, Anakin — and the slow shadow of a fall.",
       "qid": "legacyjedi",
       "asrc": "https://www.audible.com/search?keywords=Jude+Watson+Star+Wars"
      },
      {
       "id": "secrets-of-the-jedi",
       "y": "39–22 BBY",
       "t": "Secrets of the Jedi",
       "k": "novel",
       "audio": "none",
       "syn": "Jedi guard a boy and his family from an assassination plot, in linked stories of the forbidden attachments of Qui-Gon and Tahl, Obi-Wan and Siri, and Anakin and Padmé.",
       "qid": "secretsjedi",
       "asrc": "https://www.goodreads.com/book/editions/359830"
      },
      {
       "id": "republic-sacrifice",
       "y": "22 BBY",
       "t": "Republic: Sacrifice",
       "k": "comic",
       "audio": "na",
       "syn": "On the Wheel space station, Aayla Secura seeks Quinlan Vos, undercover as a mercenary, as a stolen data disc exposes a Separatist plan to attack Kamino.",
       "series": "Republic",
       "sn": 14,
       "st": 34,
       "n": "Dark Horse, Republic #49 (2003), by John Ostrander"
      },
      {
       "id": "republic-the-battle-of-kamino",
       "y": "22 BBY",
       "t": "Republic: The Defense of Kamino",
       "k": "comic",
       "audio": "na",
       "syn": "Months into the war, the Confederacy moves to seize Kamino and cut off the Republic’s supply of clones, with a self-doubting Anakin Skywalker and Mon Calamari commander Merai in the thick of it.",
       "series": "Republic",
       "sn": 15,
       "st": 34,
       "n": "Dark Horse, Republic #50"
      },
      {
       "id": "republic-the-new-face-of-war",
       "y": "22 BBY",
       "t": "Republic: The New Face of War",
       "k": "comic",
       "audio": "na",
       "syn": "The Separatists unleash the war’s first chemical weapon, massacring Gungans on a moon of Naboo. Anakin, Obi-Wan, Glaive and Zule Xiss go to investigate, opposed by Ventress and Durge.",
       "series": "Republic",
       "sn": 16,
       "st": 34,
       "n": "Dark Horse, Republic #51–52"
      },
      {
       "id": "republic-blast-radius",
       "y": "22 BBY",
       "t": "Republic: Blast Radius",
       "k": "comic",
       "audio": "na",
       "syn": "On the volcanic planet Queyta, where the Techno Union runs a bioweapons plant, Obi-Wan and four legendary Jedi hunt an antidote to the gas that wiped out the Gungans, with Ventress in their way.",
       "series": "Republic",
       "sn": 17,
       "st": 34,
       "n": "Dark Horse, Republic #53"
      },
      {
       "id": "republic-double-blind",
       "y": "22 BBY",
       "t": "Republic: Double Blind",
       "k": "comic",
       "audio": "na",
       "syn": "Quinlan Vos runs his own spy network, trading information outside the control of Republic, Separatists or Hutts, until Master Agen Kolar arrives suspecting he has gone over to Count Dooku.",
       "series": "Republic",
       "sn": 18,
       "st": 34,
       "n": "Dark Horse, Republic #54, by John Ostrander"
      },
      {
       "id": "the-warlords-of-balmorra",
       "y": "23–22 BBY",
       "t": "The Warlords of Balmorra",
       "k": "novel",
       "audio": "unverified",
       "syn": "Count Dooku sets about getting what he wants, even from a Senator and a Hutt, with the help of bounty hunters Jango Fett and Aurra Sing.",
       "series": "Star Wars Adventures (gamebooks)",
       "sn": 6,
       "st": 6,
       "n": "Scholastic gamebook (2003), by Ryder Windham"
      },
      {
       "id": "decide-your-destiny-crisis-on-coruscant",
       "y": "22 BBY",
       "t": "Decide Your Destiny: Crisis on Coruscant",
       "k": "novel",
       "audio": "unverified",
       "syn": "As Shaak Ti’s Padawan, the reader must rescue Chancellor Palpatine and unmask a plot, on a trail from Coruscant’s underlevels to Jabba’s palace.",
       "n": "The Clone Wars gamebook (UK, 2010), by Jonathan Green"
      },
      {
       "id": "the-clone-wars-junior-novelization",
       "y": "22 BBY",
       "t": "The Clone Wars (junior novelization)",
       "k": "novel",
       "audio": "unverified",
       "syn": "Tracey West's young readers' version of the animated film: Anakin and Obi-Wan set out to rescue Jabba's kidnapped son. Separate from Karen Traviss's adult novel.",
       "n": "Grosset & Dunlap (2008), by Tracey West",
       "lay": "retelling",
       "of": [
        "c-clone-wars-film"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "attack-of-the-clones-scholastic-junior-n",
       "y": "22 BBY",
       "t": "Attack of the Clones (Scholastic junior novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Wrede's abridged retelling of Episode II for young readers, adapted from the Lucas and Hales screenplay and published before the film opened.",
       "n": "Scholastic (2002), by Patricia C. Wrede",
       "lay": "retelling",
       "of": [
        "episode-ii-attack-of-the-clones"
       ],
       "form": "Junior novelization",
       "asrc": "https://starwars.archivum.wiki/article/star_wars_episode_ii:_attack_of_the_clones_(junior_novelization"
      },
      {
       "id": "attack-of-the-clones-comic-adaptation",
       "y": "22 BBY",
       "t": "Attack of the Clones (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Dark Horse's version of Episode II, adapted from the screenplay, with some extended dialogue such as more talk between Obi-Wan and Jocasta Nu about Count Dooku.",
       "n": "Dark Horse (2002), 4 issues, by Henry Gilroy, art by Jan Duursema, Ray Kryssing",
       "lay": "retelling",
       "of": [
        "episode-ii-attack-of-the-clones"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "attack-of-the-clones-game-boy-advance-ga",
       "y": "22 BBY",
       "t": "Attack of the Clones (Game Boy Advance game)",
       "k": "game",
       "audio": "na",
       "syn": "Handheld action through key events of the film as Anakin, Obi-Wan or Mace Windu: the Sand People, the hunt for Jango Fett and the battle with Dooku.",
       "n": "THQ (2002), developed by David A. Palmer Productions",
       "lay": "retelling",
       "of": [
        "episode-ii-attack-of-the-clones"
       ],
       "form": "Video game"
      },
      {
       "id": "attack-of-the-clones-photo-comic",
       "y": "22 BBY",
       "t": "Attack of the Clones (photo comic)",
       "k": "comic",
       "audio": "na",
       "syn": "Episode II retold as a pocket comic built from still frames of the film, with no newly drawn art.",
       "series": "Film photo comics",
       "n": "Tokyopop in Europe (2005); reissued by Dark Horse in 2007",
       "lay": "retelling",
       "of": [
        "episode-ii-attack-of-the-clones"
       ],
       "form": "Photo comic"
      },
      {
       "id": "shatterpoint",
       "y": "21.5 BBY",
       "t": "Shatterpoint",
       "k": "novel",
       "audio": "elc",
       "syn": "Mace Windu returns to his brutal jungle homeworld of Haruun Kal to find a former apprentice who has gone feral leading a guerrilla war. A dark, intense meditation on what the Force costs its strongest wielders.",
       "qid": "shatterpoint",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Matthew%20Stover&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "clone-wars-no-prisoners",
       "y": "21 BBY",
       "t": "The Clone Wars: No Prisoners",
       "k": "novel",
       "audio": "orig",
       "syn": "Rex, Ahsoka and Captain Pellaeon rush to rescue a Republic spy on JanFathal, joined by Jedi Master Djinn Altis, whose unorthodox sect offers Anakin another way to be a Jedi.",
       "qid": "noprisoners",
       "asrc": "https://www.penguinrandomhouse.com/books/180096/no-prisoners-star-wars-legends-the-clone-wars-by-karen-traviss/"
      },
      {
       "id": "clone-wars-gambit-stealth",
       "y": "21 BBY",
       "t": "Clone Wars Gambit: Stealth",
       "k": "novel",
       "audio": "orig",
       "syn": "After a costly clash with Grievous on Kothlis, Anakin and Obi-Wan go undercover on Lanteeb, where an enslaved scientist is making a bioweapon for General Lok Durd.",
       "series": "Clone Wars Gambit",
       "sn": 1,
       "st": 2,
       "qid": "gambitstealth",
       "asrc": "https://www.penguinrandomhouse.com/books/114725/stealth-star-wars-legends-clone-wars-gambit-by-karen-miller/audio/"
      },
      {
       "id": "clone-wars-gambit-siege",
       "y": "21 BBY",
       "t": "Clone Wars Gambit: Siege",
       "k": "novel",
       "audio": "orig",
       "syn": "Stranded on Separatist-held Lanteeb and hunted by General Lok Durd's droid army, Obi-Wan and Anakin take refuge in a remote village that is soon surrounded.",
       "series": "Clone Wars Gambit",
       "sn": 2,
       "st": 2,
       "qid": "gambitsiege",
       "asrc": "https://www.penguinrandomhouse.com/books/180095/siege-star-wars-legends-clone-wars-gambit-by-karen-miller/audio/"
      },
      {
       "id": "the-cestus-deception",
       "y": "21 BBY",
       "t": "The Cestus Deception",
       "k": "novel",
       "audio": "abridged",
       "syn": "Obi-Wan Kenobi and Kit Fisto are sent to stop the world of Ord Cestus from mass-producing deadly anti-Jedi assassin droids for the Separatists. Diplomacy gives way to a hard moral reckoning.",
       "qid": "cestus",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Steven%20Barnes&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "republic-commando-triple-zero",
       "y": "21 BBY",
       "t": "Republic Commando: Triple Zero",
       "series": "Republic Commando",
       "sn": 3,
       "st": 5,
       "k": "novel",
       "audio": "none",
       "syn": "Omega and Delta squads go undercover on Coruscant — codename Triple Zero — with Sergeant Kal Skirata and his rogue Null ARCs to dismantle a Separatist terror network.",
       "qid": "triplezero",
       "asrc": "https://www.penguinrandomhouse.com/series/RPC/star-wars-republic-commando---legends/"
      },
      {
       "id": "republic-commando-true-colors",
       "y": "21 BBY",
       "t": "Republic Commando: True Colors",
       "series": "Republic Commando",
       "sn": 4,
       "st": 5,
       "k": "novel",
       "audio": "none",
       "syn": "Skirata's hunt for the Kaminoan scientist who could cure the clones' accelerated aging collides with front-line missions going wrong. Doubts about the war's purpose harden into plans for desertion.",
       "qid": "truecolors",
       "asrc": "https://www.penguinrandomhouse.com/series/RPC/star-wars-republic-commando---legends/"
      },
      {
       "id": "the-clone-wars-dark-horse-comic",
       "y": "21 BBY",
       "t": "The Clone Wars (Dark Horse comic)",
       "k": "comic",
       "audio": "na",
       "syn": "Anakin, Obi-Wan and Ahsoka set out to free the droid-occupied city of Kiros from a Count Dooku slaving plot, only to find its Togruta people gone, in a tie-in to the animated series.",
       "n": "Dark Horse series tied to the animated show (2008–2010), 12 issues, written by Henry Gilroy and Steven Melching"
      },
      {
       "id": "the-wrath-of-darth-maul",
       "y": "51–21 BBY",
       "t": "The Wrath of Darth Maul",
       "k": "novel",
       "audio": "none",
       "syn": "Maul's life from a childhood of neglect and brutal training under Darth Sidious on Mustafar, through a military academy on Orsis where he must hide his powers, to The Phantom Menace.",
       "n": "Young-reader biographical novel by Ryder Windham (2012); collected in the Lives & Adventures e-book (2014)",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "republic-the-battle-of-jabiim",
       "y": "21 BBY",
       "t": "Republic: The Battle of Jabiim",
       "k": "comic",
       "audio": "na",
       "syn": "On rain-lashed Jabiim, Obi-Wan and Anakin lead clone troops against Alto Stratus and his Nimbus warriors while storms cut off reinforcements and a band of masterless Padawans holds the line.",
       "series": "Republic",
       "sn": 19,
       "st": 34,
       "n": "Dark Horse, Republic #55–58 (2003), by Haden Blackman"
      },
      {
       "id": "republic-enemy-lines",
       "y": "21 BBY",
       "t": "Republic: Enemy Lines",
       "k": "comic",
       "audio": "na",
       "syn": "Stranded on Aargonar, Anakin must reach Republic lines beside A’Sharad Hett, a Jedi raised by Tuskens, while facing his hatred of them and hiding what he once did.",
       "series": "Republic",
       "sn": 20,
       "st": 34,
       "n": "Dark Horse, Republic #59 (2003), by John Ostrander"
      },
      {
       "id": "republic-hate-and-fear",
       "y": "21 BBY",
       "t": "Republic: Hate and Fear",
       "k": "comic",
       "audio": "na",
       "syn": "Held in Asajj Ventress’s castle, Obi-Wan Kenobi and ARC trooper Alpha plan an escape that may force Obi-Wan to set aside Jedi training and fight as ruthlessly as she does.",
       "series": "Republic",
       "sn": 21,
       "st": 34,
       "n": "Dark Horse, Republic #60 (2004), by W. Haden Blackman"
      },
      {
       "id": "republic-dead-ends",
       "y": "21 BBY",
       "t": "Republic: Dead Ends",
       "k": "comic",
       "audio": "na",
       "syn": "With the Jedi away at war, pirates attack Senator Bail Organa’s ship, and former Chancellor Valorum warns him that treachery is at work in the Senate.",
       "series": "Republic",
       "sn": 22,
       "st": 34,
       "n": "Dark Horse, Republic #61 (2004), by John Ostrander"
      },
      {
       "id": "republic-no-man-s-land",
       "y": "21 BBY",
       "t": "Republic: No Man’s Land",
       "k": "comic",
       "audio": "na",
       "syn": "Fleeing Rattatak in Ventress’s ship, Obi-Wan and Alpha crash on volcanic Riflor, while Anakin, sure from a vision that his master lives, sets out to find him.",
       "series": "Republic",
       "sn": 23,
       "st": 34,
       "n": "Dark Horse, Republic #62 (2004), by John Ostrander"
      },
      {
       "id": "republic-striking-from-the-shadows",
       "y": "21 BBY",
       "t": "Republic: Striking from the Shadows",
       "k": "comic",
       "audio": "na",
       "syn": "Continuing his double game, Quinlan Vos is carried by a tangle of events steadily upward toward the leadership of the Separatists.",
       "series": "Republic",
       "sn": 24,
       "st": 34,
       "n": "Dark Horse, Republic #63, by John Ostrander"
      },
      {
       "id": "republic-bloodlines",
       "y": "21 BBY",
       "t": "Republic: Bloodlines",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Ronhar Kim befriends a rising politician, and years later, amid the Clone Wars, that bond makes him the target of a powerful enemy.",
       "series": "Republic",
       "sn": 25,
       "st": 34,
       "n": "Dark Horse, Republic #64 (2004), by John Ostrander"
      },
      {
       "id": "republic-show-of-force",
       "y": "21 BBY",
       "t": "Republic: Show of Force",
       "k": "comic",
       "audio": "na",
       "syn": "When someone offers a bounty for dead Jedi, Mace Windu gathers the toughest Jedi he can find to warn the Bounty Hunters Guild that attacking them is a grave mistake.",
       "series": "Republic",
       "sn": 26,
       "st": 34,
       "n": "Dark Horse, Republic #65–66 (2004), by John Ostrander"
      },
      {
       "id": "republic-forever-young",
       "y": "21 BBY",
       "t": "Republic: Forever Young",
       "k": "comic",
       "audio": "na",
       "syn": "Obi-Wan’s clones must draw off a large Separatist force while new Jedi Knight Tohno goes after a droid factory, and Anakin, haunted by Jabiim, balks at the risk to her.",
       "series": "Republic",
       "sn": 27,
       "st": 34,
       "n": "Dark Horse, Republic #67 (2004), by Randy Stradley"
      },
      {
       "id": "decide-your-destiny-dooku-s-secret-army",
       "y": "21 BBY",
       "t": "Decide Your Destiny: Dooku’s Secret Army",
       "k": "novel",
       "audio": "unverified",
       "syn": "As Plo Koon’s apprentice, the reader searches several planets for the training ground of Count Dooku’s secret army and must choose whom to trust.",
       "n": "The Clone Wars gamebook (UK, 2010), by Sue Behrent"
      },
      {
       "id": "medstar-i-battle-surgeons",
       "y": "20 BBY",
       "t": "MedStar I: Battle Surgeons",
       "series": "MedStar",
       "k": "novel",
       "audio": "abridged",
       "syn": "On the grim jungle front of Drongar, overworked combat surgeons and a young Jedi healer, Barriss Offee, fight to save lives while a black market grows around a priceless medicinal plant.",
       "sn": 1,
       "st": 2,
       "qid": "medstar1",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20Reaves&title=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "medstar-ii-jedi-healer",
       "y": "20 BBY",
       "t": "MedStar II: Jedi Healer",
       "series": "MedStar",
       "k": "novel",
       "audio": "abridged",
       "syn": "The surgical unit's struggle on Drongar continues as a spy hunt and the fight over the bota harvest close in. Barriss Offee's gifts — and her doubts — deepen as the war grinds on.",
       "sn": 2,
       "st": 2,
       "qid": "medstar2",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20Reaves&title=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "jedi-trial",
       "y": "20 BBY",
       "t": "Jedi Trial",
       "k": "novel",
       "audio": "abridged",
       "syn": "Still a Padawan, Anakin Skywalker is paired with Jedi Master Nejaa Halcyon to break a Separatist assault on the communications world of Praesitlyn. His command in the battle earns him his knighthood.",
       "qid": "jeditrial",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Jedi%20Trial&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "darth-maul-death-sentence",
       "y": "20 BBY",
       "t": "Darth Maul: Death Sentence",
       "k": "comic",
       "audio": "na",
       "syn": "Maul and his brother Savage Opress leave violence across the Outer Rim. With Jedi and a mine owner's hired mercenaries hunting them, Maul decides to strike back at the source of the bounty.",
       "n": "Dark Horse miniseries (2012), four issues, by Tom Taylor and Bruno Redondo; follows on from The Clone Wars"
      },
      {
       "id": "general-grievous-comic",
       "y": "20 BBY",
       "t": "General Grievous (comic)",
       "k": "comic",
       "audio": "na",
       "syn": "After Grievous kills his master, Padawan Flynn Kybo defies the Jedi Council and gathers allies to stop the Separatist general before he can strike the planet Gentes.",
       "n": "Dark Horse miniseries (2005), four issues, by Chuck Dixon and Rick Leonardi"
      },
      {
       "id": "republic-armor",
       "y": "20 BBY",
       "t": "Republic: Armor",
       "k": "comic",
       "audio": "na",
       "syn": "Clone Commander Bly watches as Aayla Secura, hunting lost plans for a Separatist superweapon, confronts Quinlan Vos, her old master and friend who has turned dark.",
       "series": "Republic",
       "sn": 28,
       "st": 34,
       "n": "Dark Horse, Republic #68 (2004), by John Ostrander"
      },
      {
       "id": "republic-the-dreadnaughts-of-rendili",
       "y": "20 BBY",
       "t": "Republic: The Dreadnaughts of Rendili",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Saesee Tiin and Plo Koon fight to keep a fleet from the Separatists, while Obi-Wan, on a derelict research ship, is thrown together with the wanted Quinlan Vos.",
       "series": "Republic",
       "sn": 29,
       "st": 34,
       "n": "Dark Horse, Republic #69–71 (2004), by John Ostrander"
      },
      {
       "id": "republic-trackdown",
       "y": "20 BBY",
       "t": "Republic: Trackdown",
       "k": "comic",
       "audio": "na",
       "syn": "Quinlan Vos is still trying to unmask a second Sith Lord, and his fellow Jedi are no longer sure which side he is fighting on.",
       "series": "Republic",
       "sn": 30,
       "st": 34,
       "n": "Dark Horse, Republic #72–73, by John Ostrander"
      },
      {
       "id": "routine-valor",
       "y": "20 BBY",
       "t": "Routine Valor",
       "k": "comic",
       "audio": "na",
       "syn": "During the Clone Wars battle of Sarrish, Commander Cody and his troops are pinned in a position they cannot defend against an enemy they cannot overcome.",
       "n": "Free Comic Book Day story (Dark Horse, 2006), by Randy Stradley"
      },
      {
       "id": "the-clone-wars-gauntlet-of-death",
       "y": "21–20 BBY",
       "t": "The Clone Wars: Gauntlet of Death",
       "k": "comic",
       "audio": "na",
       "syn": "A Free Comic Book Day one-shot from the Clone Wars in which Jedi Master Kit Fisto takes on Geonosian forces on the world of Rishi.",
       "n": "Free Comic Book Day comic (Dark Horse, May 2009), by Henry Gilroy. Sources give 21 or 20 BBY"
      },
      {
       "id": "yoda-dark-rendezvous",
       "y": "19.5 BBY",
       "t": "Yoda: Dark Rendezvous",
       "k": "novel",
       "audio": "elc",
       "syn": "Yoda answers a seemingly genuine offer to negotiate peace with Count Dooku, suspecting a trap. A warm, witty, character-rich novel that gets inside the Grand Master's head.",
       "qid": "yodadr",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Sean%20Stewart&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "a-new-threat",
       "y": "19 BBY",
       "t": "A New Threat",
       "series": "Boba Fett",
       "sn": 5,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "bobafettseries",
       "syn": "Jabba the Hutt sends Boba Fett into the thick of the Clone Wars, where his newest bounty hunter has to prove himself and runs into General Grievous.",
       "asrc": "https://www.penguinrandomhouse.com/books/809294/star-wars-boba-fett-new-threat-by-elizabeth-hand/"
      },
      {
       "id": "pursuit",
       "y": "19 BBY",
       "t": "Pursuit",
       "series": "Boba Fett",
       "sn": 6,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "bobafettseries",
       "syn": "Boba saves Anakin from a space slug, then hunts down Mace Windu, his father’s killer, on Coruscant.",
       "asrc": "https://books.disney.com/book/pursuit-book-6/"
      },
      {
       "id": "labyrinth-of-evil",
       "y": "19 BBY",
       "t": "Labyrinth of Evil",
       "series": "Dark Lord Trilogy",
       "k": "novel",
       "audio": "elc",
       "n": "New ELC audio: Aug 2026 · Book 2 is the Revenge of the Sith novelization",
       "syn": "The Republic closes in on the elusive Darth Sidious in the final days of the Clone Wars, as Anakin and Obi-Wan chase Separatist leadership across the galaxy. A direct lead-in to Revenge of the Sith.",
       "qid": "labyrinth",
       "sn": 1,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=James%20Luceno&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "episode-iii-revenge-of-the-sith",
       "y": "19 BBY",
       "t": "Episode III — Revenge of the Sith",
       "k": "film",
       "audio": "na",
       "qid": "rots",
       "syn": "As the Clone Wars near their climax, Anakin Skywalker fears for Padmé and is drawn toward the dark side. The tragic hinge the whole saga turns on.",
       "shared": "film-ep3"
      },
      {
       "id": "rots-novelization",
       "y": "19 BBY",
       "t": "Revenge of the Sith (novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Matthew Stover’s adaptation, widely held the finest Star Wars novel, deepens the film — Palpatine’s slow seduction of Anakin, the Temple massacre shown outright, Yoda’s communion with Qui-Gon’s spirit.",
       "series": "Film novelizations",
       "qid": "rotsnov",
       "asrc": "https://www.penguinrandomhouse.com/books/174348/star-wars-revenge-of-the-sith-episode-iii-deluxe-edition-by-matthew-stover/",
       "of": [
        "episode-iii-revenge-of-the-sith"
       ],
       "form": "Novelization"
      },
      {
       "id": "republic-commando-order-66",
       "y": "19 BBY",
       "t": "Republic Commando: Order 66",
       "series": "Republic Commando",
       "sn": 5,
       "st": 5,
       "k": "novel",
       "audio": "none",
       "syn": "Skirata means to get his clan out of the Grand Army and home to Mandalore, but the war's last days and Palpatine's Order 66 throw every plan into danger.",
       "qid": "rcorder66",
       "asrc": "https://www.penguinrandomhouse.com/books/180089/order-66-star-wars-legends-republic-commando-by-karen-traviss/"
      },
      {
       "id": "dark-lord-the-rise-of-darth-vader",
       "y": "19 BBY",
       "t": "Dark Lord: The Rise of Darth Vader",
       "series": "Dark Lord Trilogy",
       "k": "novel",
       "audio": "elc",
       "syn": "In the chaos after Order 66, the newly armored Vader hunts surviving Jedi while reckoning with the ruin of Anakin Skywalker. A bridge between the prequels and the Empire's dark dawn.",
       "qid": "darklord",
       "sn": 3,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=James%20Luceno&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "kenobi",
       "y": "19 BBY",
       "t": "Kenobi",
       "k": "novel",
       "audio": "orig",
       "syn": "The newly exiled Ben Kenobi tries to disappear into the Tatooine frontier around a general store, its widowed keeper Annileen Calwell, and a brewing war with the Tuskens, while guarding a child from afar.",
       "qid": "kenobi",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=John%20Jackson%20Miller&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "imperial-commando-501st",
       "y": "19 BBY",
       "t": "Imperial Commando: 501st",
       "series": "Imperial Commando",
       "k": "novel",
       "audio": "none",
       "n": "Book 2 was never published",
       "syn": "Weeks after Order 66, Darman and Niner serve in the Empire's 501st hunting Jedi survivors while Skirata's clan shelters deserters on Mandalore.",
       "qid": "ic501",
       "asrc": "https://www.penguinrandomhouse.com/books/180085/501st-star-wars-legends-imperial-commando-by-karen-traviss/"
      },
      {
       "id": "jedi-twilight",
       "y": "19 BBY",
       "t": "Coruscant Nights I: Jedi Twilight",
       "series": "Coruscant Nights",
       "sn": 1,
       "st": 4,
       "k": "novel",
       "audio": "none",
       "syn": "In the underlevels of Imperial Coruscant, fugitive Jedi Jax Pavan scrapes by as a private investigator until the droid I-5YQ arrives carrying his dead father's legacy — and Vader's attention.",
       "qid": "jeditwilight",
       "asrc": "https://www.penguinrandomhouse.com/series/CCN/star-wars-coruscant-nights---legends/"
      },
      {
       "id": "dark-times",
       "y": "19 BBY",
       "t": "Dark Times",
       "k": "comic",
       "audio": "na",
       "syn": "Following Revenge of the Sith, scattered Jedi and ordinary people struggle to survive the Empire's brutal consolidation of power. A bleak, beautifully drawn series about the galaxy's darkest hour.",
       "n": "Dark Horse series (2006–13); each arc has its own row",
       "qid": "darktimescomic"
      },
      {
       "id": "purge-comic",
       "y": "19–18 BBY",
       "t": "Purge",
       "k": "comic",
       "audio": "na",
       "syn": "In Ostrander and Wheatley’s opening one-shot, Jedi who survived Order 66 gather on Kessel, where Shadday Potkin’s rumour of Obi-Wan is meant to lure Darth Vader into a trap.",
       "qid": "purgecomic"
      },
      {
       "id": "obsession",
       "y": "19 BBY",
       "t": "Obsession",
       "k": "comic",
       "audio": "na",
       "syn": "Certain Asajj Ventress survived, Obi-Wan pulls Anakin into an unsanctioned hunt for her that strains the bond between them. Dark Horse’s last Clone Wars arc."
      },
      {
       "id": "clone-wars-adventures",
       "y": "22–19 BBY",
       "t": "Clone Wars Adventures",
       "k": "comic",
       "audio": "na",
       "syn": "Dark Horse's ten digest volumes of short Clone Wars stories, drawn in the stripped-down style of the Tartakovsky micro-series but telling their own tales rather than adapting it.",
       "n": "Comic line (2004–2007) — ten volumes; not the 2010 Sony Online browser game of the same name"
      },
      {
       "id": "darth-vader-and-the-lost-command",
       "y": "19 BBY",
       "t": "Darth Vader and the Lost Command",
       "k": "comic",
       "audio": "na",
       "syn": "Still haunted by his past, Vader is sent into the Ghost Nebula with a capable co-commander to find a missing Imperial expedition and the officer who is Moff Tarkin's son.",
       "series": "Darth Vader (Dark Horse)",
       "sn": 1,
       "st": 4,
       "n": "Dark Horse miniseries (2011), five issues, written by Haden Blackman, pencilled by Rick Leonardi"
      },
      {
       "id": "darth-vader-and-the-ghost-prison",
       "y": "19 BBY",
       "t": "Darth Vader and the Ghost Prison",
       "k": "comic",
       "audio": "na",
       "syn": "A traitorous uprising against the young Empire leaves Palpatine close to death, and Darth Vader must dig into Jedi Council secrets and find the mysterious Ghost Prison.",
       "series": "Darth Vader (Dark Horse)",
       "sn": 2,
       "st": 4,
       "n": "Dark Horse miniseries (2012), five issues, by Haden Blackman and Agustin Alessio"
      },
      {
       "id": "darth-vader-and-the-ninth-assassin",
       "y": "19 BBY",
       "t": "Darth Vader and the Ninth Assassin",
       "k": "comic",
       "audio": "na",
       "syn": "A wealthy industrialist whose son Vader killed wants revenge. After a string of hired killers fail, he pays a high price for a masked assassin to go after the Sith Lord.",
       "series": "Darth Vader (Dark Horse)",
       "sn": 3,
       "st": 4,
       "n": "Dark Horse miniseries (2013), five issues, by Tim Siedell with pencils by Stephen Thompson and Iván Fernández"
      },
      {
       "id": "darth-vader-and-the-cry-of-shadows",
       "y": "19 BBY",
       "t": "Darth Vader and the Cry of Shadows",
       "k": "comic",
       "audio": "na",
       "syn": "Hock, a clone trooper left for dead in the Clone Wars, has come to hate the Jedi. As a stormtrooper in the new Empire, he sets out to serve Darth Vader and earn his respect.",
       "series": "Darth Vader (Dark Horse)",
       "sn": 4,
       "st": 4,
       "n": "Dark Horse miniseries (2013–2014), five issues, by Tim Siedell and Gabriel Guzmán"
      },
      {
       "id": "the-clone-wars-graphic-novellas",
       "y": "22–19 BBY",
       "t": "The Clone Wars (graphic novellas)",
       "k": "comic",
       "audio": "na",
       "syn": "Digest-sized side stories to the animated series. In the first, Shipyards of Doom, new Padawan Ahsoka joins a plan of Anakin and Obi-Wan; later ones include Crash Course and The Sith Hunters.",
       "n": "Dark Horse graphic novellas (2008–2013), 11 volumes, by writers including Henry Gilroy, John Ostrander, Jeremy Barlow and Justin Aclin"
      },
      {
       "id": "the-clone-wars-republic-heroes",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Republic Heroes",
       "k": "game",
       "audio": "na",
       "syn": "The Separatists recruit the Skakoan scientist Kul Teska to build a superweapon, and Jedi and clone troopers set out to stop him, with Dooku, Ventress and Cad Bane in the way.",
       "n": "Game (2009), by Krome Studios (DS version by LucasArts Singapore), published by LucasArts for Windows, Xbox 360, PS3, Wii, PSP, PS2 and Nintendo DS. Set during the Clone Wars; no exact year is stated"
      },
      {
       "id": "the-clone-wars-jedi-alliance",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Jedi Alliance",
       "k": "game",
       "audio": "na",
       "syn": "When Nightsisters attack Luminara Unduli's ship and its cargo of kyber crystals, Anakin and Ahsoka trace a plot linking them to Count Dooku and a Separatist mining operation.",
       "n": "Game (2008), by LucasArts Singapore, published by LucasArts for Nintendo DS. Set during the Clone Wars; no exact year is stated"
      },
      {
       "id": "the-clone-wars-lightsaber-duels",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Lightsaber Duels",
       "k": "game",
       "audio": "na",
       "syn": "The campaign follows duels from the Clone Wars film and first-season episodes, then adds a new mission: Anakin slips into a factory to destroy EG-5, a droid built to hunt Jedi.",
       "n": "Game (2008), by Krome Studios, published by LucasArts for Wii. Set during the Clone Wars; no exact year is stated"
      },
      {
       "id": "republic-siege-of-saleucami",
       "y": "19 BBY",
       "t": "Republic: Siege of Saleucami",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Master Oppo Rancisis leads Republic forces on Saleucami, and Aayla Secura must break through the Separatist fleet with reinforcements as Sora Bulq’s allies gather.",
       "series": "Republic",
       "sn": 31,
       "st": 34,
       "n": "Dark Horse, Republic #74–77 (2005), by John Ostrander"
      },
      {
       "id": "republic-loyalties",
       "y": "19 BBY",
       "t": "Republic: Loyalties",
       "k": "comic",
       "audio": "na",
       "syn": "Palpatine presents Darth Vader to his top officers. Sagoro Autem wants to get away from the new Empire, and Vader, who punishes opposition with his blade, means to stop him.",
       "series": "Republic",
       "sn": 32,
       "st": 34,
       "n": "Dark Horse, Republic #78 (2005), by John Ostrander"
      },
      {
       "id": "republic-into-the-unknown",
       "y": "19 BBY",
       "t": "Republic: Into the Unknown",
       "k": "comic",
       "audio": "na",
       "syn": "After Order 66, the Jedi Hudorra and Na hide from clone troopers, while Dass Jennir throws in with the people of New Plympto to fight the new Empire.",
       "series": "Republic",
       "sn": 33,
       "st": 34,
       "n": "Dark Horse, Republic #79–80 (2005), by Randy Stradley"
      },
      {
       "id": "republic-the-hidden-enemy",
       "y": "19 BBY",
       "t": "Republic: The Hidden Enemy",
       "k": "comic",
       "audio": "na",
       "syn": "Quinlan Vos is on Kashyyyk when Order 66 strikes and has to survive repeated brushes with death, just as his son is about to be born.",
       "series": "Republic",
       "sn": 34,
       "st": 34,
       "n": "Dark Horse, Republic #81–83, by John Ostrander"
      },
      {
       "id": "dark-times-the-path-to-nowhere",
       "y": "19 BBY",
       "t": "Dark Times: The Path to Nowhere",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Dass Jennir and his friend Bomo Greenbark, the only survivors of the Empire’s war on Bomo’s homeworld, go searching amid slavers, at the risk of exposing what Jennir is.",
       "series": "Dark Times",
       "sn": 1,
       "st": 7,
       "n": "Dark Horse, Dark Times #1–5 (2006–2007), by Mick Harrison (Randy Stradley)"
      },
      {
       "id": "dark-times-parallels",
       "y": "19 BBY",
       "t": "Dark Times: Parallels",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Master K’Kruhk flees the Empire with younglings in his care, while Bomo’s shipmates head to Mimban, where a capture and a double-cross set off fresh trouble.",
       "series": "Dark Times",
       "sn": 2,
       "st": 7,
       "n": "Dark Horse, Dark Times #6–10 (2007–2008), by Mick Harrison (Randy Stradley)"
      },
      {
       "id": "dark-times-vector",
       "y": "19 BBY",
       "t": "Dark Times: Vector",
       "k": "comic",
       "audio": "na",
       "syn": "Darth Vader interrogates the captured Janks as the crew learns what is in their mystery crate, and a trap laid by Vader brings out the ancient Jedi Celeste Morne.",
       "series": "Dark Times",
       "sn": 3,
       "st": 7,
       "n": "Dark Horse, Dark Times #11–12 (2008), by Mick Harrison (Randy Stradley)"
      },
      {
       "id": "dark-times-blue-harvest",
       "y": "19 BBY",
       "t": "Dark Times: Blue Harvest",
       "k": "comic",
       "audio": "na",
       "syn": "Three months after Order 66, Dass Jennir, living as an outlaw, takes a mysterious woman’s job to clear slavers from a town, though he suspects she is not telling him everything.",
       "series": "Dark Times",
       "sn": 4,
       "st": 7,
       "n": "Dark Horse, Dark Times #0, #13–17 (2009–2010), by Mick Harrison (Randy Stradley)"
      },
      {
       "id": "dark-times-out-of-the-wilderness",
       "y": "19 BBY",
       "t": "Dark Times: Out of the Wilderness",
       "k": "comic",
       "audio": "na",
       "syn": "Stranded after a crash on the desert world Prine, Dass Jennir and Ember face the heat and land pirates, with Vader, Falco Sang and the crew of the Uhumele all after them.",
       "series": "Dark Times",
       "sn": 5,
       "st": 7,
       "n": "Dark Horse miniseries #1–5 (2011–2012), by Mick Harrison (Randy Stradley)"
      },
      {
       "id": "dark-times-fire-carrier",
       "y": "19 BBY",
       "t": "Dark Times: Fire Carrier",
       "k": "comic",
       "audio": "na",
       "syn": "K’Kruhk and his younglings crash on Imperial-held Arkinnea, where a refugee camp conceals a massacre, while on Coruscant Darth Vader trains Falco Sang.",
       "series": "Dark Times",
       "sn": 6,
       "st": 7,
       "n": "Dark Horse miniseries #1–5 (2013), by Mick Harrison (Randy Stradley)"
      },
      {
       "id": "dark-times-a-spark-remains",
       "y": "19 BBY",
       "t": "Dark Times: A Spark Remains",
       "k": "comic",
       "audio": "na",
       "syn": "Beyghor Sahdett puts forward a plan to assassinate Darth Vader, drawing the crew into recruiting Kai Hudorra at a casino on Kestavel, with a betrayal in the works.",
       "series": "Dark Times",
       "sn": 7,
       "st": 7,
       "n": "Dark Horse miniseries #1–5 (2013), by Mick Harrison (Randy Stradley)"
      },
      {
       "id": "the-clone-wars-grievous-attacks",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Grievous Attacks!",
       "k": "novel",
       "audio": "unverified",
       "syn": "A 160-page junior novel retelling series episodes: Rookies, Downfall of a Droid, Duel of the Droids and Lair of Grievous, split among three writers.",
       "series": "The Clone Wars junior novels",
       "n": "Grosset & Dunlap (2009), by Veronica Wasserman, Tracey West, Rob Valois",
       "lay": "retelling",
       "of": [
        "c-clone-wars-tv"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "the-clone-wars-bounty-hunter-boba-fett",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Bounty Hunter: Boba Fett",
       "k": "novel",
       "audio": "unverified",
       "syn": "Fry's junior novel of the Season Two Boba Fett episodes Death Trap, R2 Come Home and Lethal Trackdown, with illustrations by Wayne Lo.",
       "series": "The Clone Wars junior novels",
       "n": "Grosset & Dunlap (2010), by Jason Fry, art by Wayne Lo",
       "lay": "retelling",
       "of": [
        "c-clone-wars-tv"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "the-clone-wars-defenders-of-the-republic",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Defenders of the Republic",
       "k": "novel",
       "audio": "unverified",
       "syn": "Follows the clones of Domino Squad from cadets on Kamino to posting on the Rishi moon and beyond, retelling three episodes from Seasons One and Three.",
       "series": "The Clone Wars junior novels",
       "n": "Grosset & Dunlap (2010), by Rob Valois",
       "lay": "retelling",
       "of": [
        "c-clone-wars-tv"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "the-clone-wars-warriors-of-the-deep",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Warriors of the Deep",
       "k": "novel",
       "audio": "unverified",
       "syn": "Valois's junior novel of the Season Four opening arc (Water War, Gungan Attack, Prisoners): Anakin helps Prince Lee-Char as war reaches underwater Mon Cala.",
       "series": "The Clone Wars junior novels",
       "n": "Grosset & Dunlap (2011), by Rob Valois",
       "lay": "retelling",
       "of": [
        "c-clone-wars-tv"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "the-clone-wars-darth-maul-shadow-conspir",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Darth Maul: Shadow Conspiracy",
       "k": "novel",
       "audio": "unverified",
       "syn": "Novelizes Maul's return and his building of a criminal alliance to draw out Obi-Wan, adding characters' thoughts, new scenes and Maul's training on Mustafar.",
       "series": "The Clone Wars junior novels",
       "n": "Scholastic (2013), by Jason Fry",
       "lay": "retelling",
       "of": [
        "c-clone-wars-tv"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "clone-wars-photo-comic",
       "y": "22–19 BBY",
       "t": "Clone Wars (photo comic)",
       "k": "comic",
       "audio": "na",
       "syn": "Frames from the 2003 animated shorts arranged as a pocket comic, covering the whole first season and the opening episode of the second.",
       "n": "Tokyopop (2005), later Dark Horse, from the shorts by Genndy Tartakovsky and others",
       "lay": "retelling",
       "of": [
        "clone-wars-2003-micro-series"
       ],
       "form": "Photo comic"
      },
      {
       "id": "revenge-of-the-sith-scholastic-junior-no",
       "y": "19 BBY",
       "t": "Revenge of the Sith (Scholastic junior novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Wrede's abridged retelling of Episode III for young readers, covering Anakin's fall to the dark side and leaving out the darkest scenes. Published ahead of the film.",
       "n": "Scholastic (2005), by Patricia C. Wrede",
       "lay": "retelling",
       "of": [
        "episode-iii-revenge-of-the-sith"
       ],
       "form": "Junior novelization",
       "asrc": "https://starwars.archivum.wiki/article/star_wars:_episode_iii_revenge_of_the_sith_(junior_novelization"
      },
      {
       "id": "revenge-of-the-sith-comic-adaptation",
       "y": "19 BBY",
       "t": "Revenge of the Sith (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "The Dark Horse version of Episode III, which adds a few touches to the screen story, among them a scene where Qui-Gon speaks with Yoda.",
       "n": "Dark Horse (2005), 4 issues, by Miles Lane, art by Doug Wheatley",
       "lay": "retelling",
       "of": [
        "episode-iii-revenge-of-the-sith"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "revenge-of-the-sith-photo-comic",
       "y": "19 BBY",
       "t": "Revenge of the Sith (photo comic)",
       "k": "comic",
       "audio": "na",
       "syn": "Episode III laid out as a manga-sized comic assembled from images taken from the film itself.",
       "series": "Film photo comics",
       "n": "Tokyopop in Europe (2005); reissued by Dark Horse in 2007",
       "lay": "retelling",
       "of": [
        "episode-iii-revenge-of-the-sith"
       ],
       "form": "Photo comic"
      },
      {
       "id": "revenge-of-the-sith-video-game",
       "y": "19 BBY",
       "t": "Revenge of the Sith (video game)",
       "k": "game",
       "audio": "na",
       "syn": "You alternate between Anakin and Obi-Wan through the film, with co-op and duel modes; the console version also offers a different ending as a bonus.",
       "n": "LucasArts (2005), developed by The Collective; Ubisoft made a separate handheld game",
       "lay": "retelling",
       "of": [
        "episode-iii-revenge-of-the-sith"
       ],
       "form": "Video game"
      },
      {
       "id": "the-desperate-mission",
       "y": "18 BBY",
       "t": "The Desperate Mission",
       "series": "The Last of the Jedi",
       "sn": 1,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Word that Ferus Olin survived draws Obi-Wan from his Tatooine vigil to Bellassa, where the fugitive runs with Roan Lands — until Boba Fett and other hunters strike and Ferus surrenders to save the planet.",
       "asrc": "https://www.penguinrandomhouse.com/books/809314/star-wars-the-last-of-the-jedi-the-desperate-mission-by-jude-watson/"
      },
      {
       "id": "dark-warning",
       "y": "18 BBY",
       "t": "Dark Warning",
       "series": "The Last of the Jedi",
       "sn": 2,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Obi-Wan and Ferus track a surviving Jedi to the Caves of Ilum, with Boba Fett hunting them.",
       "asrc": "https://www.penguinrandomhouse.com/books/809315/star-wars-the-last-of-the-jedi-dark-warning-by-jude-watson/"
      },
      {
       "id": "underworld",
       "y": "18 BBY",
       "t": "Underworld",
       "series": "The Last of the Jedi",
       "sn": 3,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Ferus Olin and Trever Flume return to Coruscant to free Jedi said to be held in the desecrated Temple, and seek allies in the city's underlevels.",
       "asrc": "https://www.penguinrandomhouse.com/books/809316/star-wars-the-last-of-the-jedi-underworld-by-jude-watson"
      },
      {
       "id": "death-on-naboo",
       "y": "18 BBY",
       "t": "Death on Naboo",
       "series": "The Last of the Jedi",
       "sn": 4,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Ferus Olin escapes Dontamo Prison on the day set for his execution and races to Naboo, where Inquisitor Malorum is digging for a secret about Padmé Amidala's child.",
       "asrc": "https://www.penguinrandomhouse.com/books/809317/star-wars-the-last-of-the-jedi-death-on-naboo-by-jude-watson/"
      },
      {
       "id": "a-tangled-web",
       "y": "18 BBY",
       "t": "A Tangled Web",
       "series": "The Last of the Jedi",
       "sn": 5,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Ferus unmasks Astri Oddo as Samaria’s saboteur, hiding her Force-sensitive son from the Empire.",
       "asrc": "https://www.penguinrandomhouse.com/books/809318/star-wars-the-last-of-the-jedi-a-tangled-web-by-jude-watson/"
      },
      {
       "id": "return-of-the-dark-side",
       "y": "18 BBY",
       "t": "Return of the Dark Side",
       "series": "The Last of the Jedi",
       "sn": 6,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Ferus Olin serves as Palpatine's double agent on Samaria while friends at a hidden asteroid base weigh an approach from a resistance operative called Flame.",
       "asrc": "https://www.penguinrandomhouse.com/books/809319/star-wars-the-last-of-the-jedi-return-of-the-dark-side-by-jude-watson/"
      },
      {
       "id": "secret-weapon",
       "y": "18 BBY",
       "t": "Secret Weapon",
       "series": "The Last of the Jedi",
       "sn": 7,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Vader kills Roan Lands on Belassa, and the Emperor tempts a captured Ferus with power of his own.",
       "asrc": "https://www.penguinrandomhouse.com/books/809320/star-wars-the-last-of-the-jedi-secret-weapon-by-jude-watson/"
      },
      {
       "id": "against-the-empire",
       "y": "18 BBY",
       "t": "Against the Empire",
       "series": "The Last of the Jedi",
       "sn": 8,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Bent on revenge, Ferus Olin plants an informant in a Coruscant hospital to watch Vader, who has hired Jenna Zan Arbor to erase memories, and Lune becomes her test subject.",
       "asrc": "https://www.penguinrandomhouse.com/books/809321/star-wars-the-last-of-the-jedi-against-the-empire-by-jude-watson/"
      },
      {
       "id": "master-of-deception",
       "y": "18 BBY",
       "t": "Master of Deception",
       "series": "The Last of the Jedi",
       "sn": 9,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Double agent Ferus Olin, under the Emperor’s orders, hunts a secret on peaceful Alderaan that matters to the Jedi’s future, a search that sets him against Darth Vader.",
       "asrc": "https://www.penguinrandomhouse.com/books/809322/star-wars-the-last-of-the-jedi-master-of-deception-by-jude-watson/"
      },
      {
       "id": "reckoning",
       "y": "18 BBY",
       "t": "Reckoning",
       "series": "The Last of the Jedi",
       "sn": 10,
       "st": 10,
       "k": "novel",
       "audio": "none",
       "qid": "lastofthejedi",
       "syn": "Ferus Olin learns that Darth Vader is his old rival Anakin Skywalker and vows to kill him, while Clive and Astri uncover the truth about their ally Flame.",
       "asrc": "https://www.penguinrandomhouse.com/books/809323/star-wars-the-last-of-the-jedi-reckoning-by-jude-watson/"
      },
      {
       "id": "evasive-action",
       "y": "19–18 BBY",
       "t": "Evasive Action",
       "k": "comic",
       "audio": "na",
       "syn": "As the Clone Wars enter their last year on Felucia, young padawans and known Jedi face a conflict that carries on past Order 66 into the Empire's first days and the origins of Baron Tagge.",
       "n": "Starwars.com Hyperspace web strip (2004–06) in four arcs, by Paul Ens and Tom Hodges"
      },
      {
       "id": "street-of-shadows",
       "y": "18 BBY",
       "t": "Coruscant Nights II: Street of Shadows",
       "series": "Coruscant Nights",
       "sn": 2,
       "st": 4,
       "k": "novel",
       "audio": "none",
       "syn": "Jax takes on the murder of a celebrated Caamasi artist whose light sculptures captivated Coruscant — while the bounty hunter Aurra Sing stalks him through the underworld. A whodunit wrapped in Imperial menace.",
       "qid": "streetshadows",
       "asrc": "https://www.penguinrandomhouse.com/books/139648/street-of-shadows-star-wars-legends-coruscant-nights-book-ii-by-michael-reaves/"
      },
      {
       "id": "patterns-of-force",
       "y": "18 BBY",
       "t": "Coruscant Nights III: Patterns of Force",
       "series": "Coruscant Nights",
       "sn": 3,
       "st": 4,
       "k": "novel",
       "audio": "none",
       "syn": "Jax shelters a raw, untrained Force prodigy as the Whiplash resistance network grows bolder and Vader's hunters finally close the distance.",
       "qid": "patternsforce",
       "asrc": "https://www.penguinrandomhouse.com/books/139647/patterns-of-force-star-wars-legends-coruscant-nights-book-iii-by-michael-reaves/"
      },
      {
       "id": "the-last-jedi-coruscant-nights",
       "y": "18 BBY",
       "t": "The Last Jedi (Coruscant Nights)",
       "k": "novel",
       "audio": "none",
       "syn": "Jax Pavan, a Jedi who survived Order 66, hides in the depths of Coruscant, working against the Empire while keeping Darth Vader from learning that he is still alive.",
       "series": "Coruscant Nights",
       "sn": 4,
       "st": 4,
       "n": "Novel by Michael Reaves and Maya Kaathryn Bohnhoff (2013)",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "the-paradise-snare",
       "y": "10 BBY",
       "t": "The Paradise Snare",
       "series": "The Han Solo Trilogy",
       "sn": 1,
       "st": 3,
       "k": "novel",
       "audio": "abridged",
       "qid": "hansolotrilogy",
       "syn": "A boy escapes Garris Shrike’s crew and falls in love on a religious colony that is anything but.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=A.%20C.%20Crispin&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "droids-dark-horse-comic",
       "y": "5.5 BBY",
       "t": "Droids (Dark Horse comic)",
       "k": "comic",
       "audio": "na",
       "syn": "Years before the Rebellion, R2-D2 and C-3PO serve the Pitareeze family in the Kalarba system and stumble into trouble with pirates, bounty hunters and rock monsters.",
       "n": "Dark Horse miniseries (1994 and 1995) and specials, by Dan Thorsland, Ryder Windham and others"
      },
      {
       "id": "the-hutt-gambit",
       "y": "5–4 BBY",
       "t": "The Hutt Gambit",
       "series": "The Han Solo Trilogy",
       "sn": 2,
       "st": 3,
       "k": "novel",
       "audio": "abridged",
       "qid": "hansolotrilogy",
       "syn": "On Nar Shaddaa Han and Chewie smuggle for the Hutts Jiliac and Jabba, dodge a Ylesian bounty carried by Boba Fett, and buy Admiral Greelanx’s battle plans to beat the Imperial strike on the Smugglers’ Moon.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=A.%20C.%20Crispin&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "droids-ewoks-cartoons",
       "y": "15 BBY–3 ABY",
       "t": "Droids / Ewoks",
       "k": "tv",
       "audio": "na",
       "syn": "Two Saturday-morning animated series — R2 and C-3PO between masters, and the Ewoks before the Rebellion arrived.",
       "qid": "droidsewoks"
      },
      {
       "id": "jabba-the-hutt-the-art-of-the-deal",
       "y": "5 BBY",
       "t": "Jabba the Hutt: The Art of the Deal",
       "k": "comic",
       "audio": "na",
       "syn": "Jabba the Hutt trades in lives as readily as goods, working deals through the galaxy's seamiest corners among criminals, schemers and ravenous princesses who cross him at their peril.",
       "n": "Four Dark Horse one-shots (1995–96) by Jim Woodring and Art Wetherell, collected in 1998"
      },
      {
       "id": "lando-calrissian-and-the-mindharp-of-sharu",
       "y": "3–2 BBY",
       "t": "Lando Calrissian and the Mindharp of Sharu",
       "series": "The Adventures of Lando Calrissian",
       "sn": 1,
       "st": 3,
       "k": "novel",
       "audio": "none",
       "qid": "landoadv",
       "syn": "Fresh from winning the Falcon, Lando is seized in the Rafa system — where crystals drain minds to prolong elite lives — and the sorcerer Rokur Gepta offers a choice: find the Sharu’s lost Mindharp or die.",
       "asrc": "https://www.goodreads.com/work/editions/177608?per_page=100"
      },
      {
       "id": "lando-calrissian-and-the-flamewind-of-oseon",
       "y": "3–2 BBY",
       "t": "Lando Calrissian and the Flamewind of Oseon",
       "series": "The Adventures of Lando Calrissian",
       "sn": 2,
       "st": 3,
       "k": "novel",
       "audio": "none",
       "qid": "landoadv",
       "syn": "Invited to a sabacc game in the Oseon, Lando kills attackers and faces death for using a weapon. His way out: catch a drug-addicted millionaire amid the Flamewinds.",
       "asrc": "https://openlibrary.org/works/OL546236W/editions.json?limit=100"
      },
      {
       "id": "lando-calrissian-and-the-starcave-of-thonboka",
       "y": "3–2 BBY",
       "t": "Lando Calrissian and the Starcave of ThonBoka",
       "series": "The Adventures of Lando Calrissian",
       "sn": 3,
       "st": 3,
       "k": "novel",
       "audio": "none",
       "qid": "landoadv",
       "syn": "When the Empire attacks the ThonBoka nebula, Lando and Vuffi Raa rush to aid Lehesu and his people, the vast, gentle, vacuum-dwelling Oswaft — Rokur Gepta's assault on an entire spaceborne species.",
       "asrc": "https://www.goodreads.com/work/editions/761548?per_page=100"
      },
      {
       "id": "the-force-unleashed-game",
       "y": "3 BBY",
       "t": "The Force Unleashed",
       "k": "game",
       "audio": "na",
       "syn": "You play Starkiller, Darth Vader's secret apprentice, hunting Jedi survivors of the purge — until the mission bends back on its master. Its events help seed the birth of the Rebel Alliance.",
       "series": "The Force Unleashed",
       "qid": "tfugame"
      },
      {
       "id": "the-force-unleashed-novel",
       "y": "3 BBY",
       "t": "The Force Unleashed",
       "k": "novel",
       "audio": "elc",
       "syn": "The novelization of the game, following Vader's secret apprentice Starkiller from Jedi-hunter to unwitting spark of rebellion. It adds interior depth to the game's operatic story.",
       "qid": "tfu",
       "series": "The Force Unleashed",
       "n": "Novelization",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Sean%20Williams&title=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50",
       "of": [
        "the-force-unleashed-game"
       ],
       "form": "Novelization"
      },
      {
       "id": "agent-of-the-empire-iron-eclipse",
       "y": "3 BBY",
       "t": "Agent of the Empire: Iron Eclipse",
       "k": "comic",
       "audio": "na",
       "syn": "Imperial agent Jahan Cross and his assistant IN-GA 44 head to the wealthy Corporate Sector on the trail of stolen droid technology, mixing with diplomats and desperadoes.",
       "series": "Agent of the Empire",
       "sn": 1,
       "st": 2,
       "n": "Dark Horse miniseries (2011–2012), five issues, written by John Ostrander; art credited to Stéphane Roux and Stéphane Créty"
      },
      {
       "id": "agent-of-the-empire-hard-targets",
       "y": "3 BBY",
       "t": "Agent of the Empire: Hard Targets",
       "k": "comic",
       "audio": "na",
       "syn": "On Serenno, Imperial spy Jahan Cross tangles with Boba Fett and works to steer the Five Great Families' choice of a regent, learning the Empire may be less kind than he believed.",
       "series": "Agent of the Empire",
       "sn": 2,
       "st": 2,
       "n": "Dark Horse miniseries (2012–2013), five issues, by John Ostrander and Davidé Fabbri"
      },
      {
       "id": "blood-ties-a-tale-of-jango-and-boba-fett",
       "y": "22–2 BBY",
       "t": "Blood Ties: A Tale of Jango and Boba Fett",
       "k": "comic",
       "audio": "na",
       "syn": "Shortly before the Clone Wars, Count Dooku sends Jango Fett to kill a masked target, and young Boba comes along. The job will reach into Boba's life some twenty years later.",
       "series": "Blood Ties",
       "sn": 1,
       "st": 2,
       "n": "Dark Horse miniseries (2010), four issues, by Tom Taylor and Chris Scalf"
      },
      {
       "id": "the-force-unleashed-graphic-novel",
       "y": "3 BBY",
       "t": "The Force Unleashed (graphic novel)",
       "k": "comic",
       "audio": "na",
       "syn": "The game's story of Vader's secret apprentice as a graphic novel, framed as an account that the droid PROXY gives to Bail Organa.",
       "n": "Dark Horse (2008), by Haden Blackman, art by Brian Ching, Bong Dazo, Wayne Nichols",
       "lay": "retelling",
       "of": [
        "the-force-unleashed-game",
        "the-force-unleashed-novel"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "the-force-unleashed-ii-game",
       "y": "1 BBY",
       "t": "The Force Unleashed II",
       "k": "game",
       "audio": "na",
       "syn": "Starkiller returns — or someone wearing his face does — questioning whether he's the original, a clone, or something else, while searching for the woman he lost.",
       "series": "The Force Unleashed",
       "qid": "tfu2game"
      },
      {
       "id": "the-force-unleashed-ii-novel",
       "y": "1 BBY",
       "t": "The Force Unleashed II",
       "k": "novel",
       "audio": "orig",
       "syn": "The novelization deepens Starkiller's crisis of identity as he defies Vader to find Juno Eclipse. It fleshes out the game's compressed, emotional arc.",
       "series": "The Force Unleashed",
       "n": "Novelization",
       "qid": "tfu2novel",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Sean%20Williams&title=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50",
       "of": [
        "the-force-unleashed-ii-game"
       ],
       "form": "Novelization"
      },
      {
       "id": "boba-fett-enemy-empire",
       "y": "1 BBY",
       "t": "Boba Fett: Enemy of the Empire",
       "k": "comic",
       "audio": "na",
       "syn": "Vader hires Fett to find the rogue Colonel Abal Karda and a casket holding the prophetic head of Queen Selestrine, then sets his own assassins on the bounty hunter’s trail.",
       "qid": "bobafettenemy"
      },
      {
       "id": "death-troopers",
       "y": "1 BBY",
       "t": "Death Troopers",
       "k": "novel",
       "audio": "orig",
       "n": "Horror",
       "syn": "When a derelict Star Destroyer infects an Imperial prison barge with a horrifying plague, the survivors face the dead returning to kill — with a young Han and Chewie among them.",
       "qid": "deathtroopers",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Joe%20Schreiber&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "star-wars-galactic-battlegrounds",
       "y": "39 BBY–4 ABY",
       "t": "Star Wars: Galactic Battlegrounds",
       "k": "game",
       "audio": "na",
       "syn": "Real-time strategy across six campaigns and six civilisations, from the Wookiee colonial war on Alaris Prime through the Trade Federation invasion of Naboo to Endor and after.",
       "n": "Game (2001) — the span is assembled from the dated events its campaigns depict, not from a stated timeline. The Gungan tutorial opens with the War of the Gungan tribes, which Wookieepedia dates to 3000 BBY; the entry is filed by the body of the game rather than by its framing prologue."
      },
      {
       "id": "jedi-dawn",
       "y": "1 BBY",
       "t": "Jedi Dawn",
       "k": "novel",
       "audio": "none",
       "syn": "Teenage orphan Havet Storm finds his Jedi grandfather's lightsaber hidden in a droid, travels from Korphir to militarized Toprawa and is drawn into a plot to steal the Death Star plans.",
       "series": "The Lost Jedi",
       "sn": 1,
       "n": "Solo gamebook (Boxtree, 1993, UK only) — the year follows the only stated value, though the Battle of Toprawa it depicts is itself dated 0 BBY; unrelated to Rebel Dawn or Dawn of the Jedi",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Paul+Cockburn&num_results=30&response_groups=product_desc,contributors,media,product_attrs"
      },
      {
       "id": "star-wars-x-wing",
       "y": "1 BBY–0 ABY",
       "t": "Star Wars: X-Wing",
       "k": "game",
       "audio": "na",
       "syn": "The Alliance's hit-and-fade war before Yavin, flown as Keyan Farlander through three tours that end at the Death Star trench.",
       "n": "Game (1993). The span is the base game; its two expansions, Imperial Pursuit and B-Wing, run 0.5–2 ABY"
      },
      {
       "id": "star-wars-battlefront",
       "y": "32 BBY–4 ABY",
       "t": "Star Wars: Battlefront",
       "k": "game",
       "audio": "na",
       "syn": "Squad-level battles with no protagonist and no narrator: the Clone Wars campaign opens at Theed in 32 BBY, the Civil War campaign runs Tatooine to Endor.",
       "n": "Game (2004). The span comes from its campaign headings, which begin at the Battle of Naboo; no timeline is stated"
      },
      {
       "id": "battlefront-legends",
       "y": "22 BBY–3 ABY",
       "t": "Star Wars: Battlefront II",
       "k": "game",
       "audio": "na",
       "syn": "The Clone Wars and the Empire that followed, narrated in retrospect by a 501st veteran, from Geonosis and Coruscant to the Tantive IV and the hunt for the Rebel Alliance.",
       "qid": "battlefrontlegends",
       "n": "Game (2005). The span comes from its dated campaign headings, 22–19 BBY and 18 BBY–3 ABY; no timeline is stated"
      },
      {
       "id": "rebel-dawn",
       "y": "2–0 BBY",
       "t": "Rebel Dawn",
       "series": "The Han Solo Trilogy",
       "sn": 3,
       "st": 3,
       "k": "novel",
       "audio": "abridged",
       "qid": "hansolotrilogy",
       "syn": "The Falcon changes hands, Bria’s rebellion demands everything, and the Kessel Run gets run.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=A.%20C.%20Crispin&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "blood-ties-boba-fett-is-dead",
       "y": "1 BBY",
       "t": "Blood Ties: Boba Fett Is Dead",
       "k": "comic",
       "audio": "na",
       "syn": "After word spreads that Boba Fett is dead, an unknown avenger starts picking off the team that killed him, and Connor Freeman, son of one of Jango Fett's clones, is pulled in.",
       "series": "Blood Ties",
       "sn": 2,
       "st": 2,
       "n": "Dark Horse miniseries (2012), four issues, by Tom Taylor and Chris Scalf"
      },
      {
       "id": "droids-marvel-comic",
       "y": "15–0 BBY",
       "t": "Droids (Marvel comic)",
       "k": "comic",
       "audio": "na",
       "syn": "Before they ever join the Rebels, C-3PO and R2-D2 drift through the galaxy in search of a master, landing in new adventures along the way.",
       "n": "Marvel/Star Comics series (1986–87), eight issues, by David Manak"
      },
      {
       "id": "han-solo-and-the-hollow-moon-of-khorya",
       "y": "1 BBY",
       "t": "Han Solo and the Hollow Moon of Khorya",
       "k": "comic",
       "audio": "na",
       "syn": "Han Solo and Chewbacca land in a tight spot, caught between criminal organizations on one side and the Galactic Empire on the other.",
       "series": "Star Wars Adventures",
       "sn": 1,
       "st": 6,
       "n": "Dark Horse digest-size graphic novel (2009), by Jeremy Barlow"
      },
      {
       "id": "underworld-the-yavin-vassilika",
       "y": "1 BBY",
       "t": "Underworld: The Yavin Vassilika",
       "k": "comic",
       "audio": "na",
       "syn": "Jabba and two rival Hutts bet on whose hired crew can seize a statue carved from a huge gem, drawing Han Solo, Lando Calrissian and Boba Fett into a race full of double-crosses.",
       "n": "Dark Horse series (2000–01), by Mike Kennedy"
      },
      {
       "id": "lethal-alliance",
       "y": "1 BBY",
       "t": "Lethal Alliance",
       "k": "game",
       "audio": "na",
       "syn": "Twi'lek mercenary Rianna Saren, helped by the droid Zeeo, wages her own fight against the Empire, taking jobs that lead from Coruscant to Alderaan, Mustafar and Tatooine.",
       "n": "Game (2006), by Ubisoft Montreal (PSP) and Ubisoft Casablanca (DS), published by Ubisoft for PlayStation Portable and Nintendo DS"
      },
      {
       "id": "battlefront-elite-squadron",
       "y": "19 BBY–12 ABY",
       "t": "Battlefront: Elite Squadron",
       "k": "game",
       "audio": "na",
       "syn": "X2, a clone trooper bred from a Jedi's DNA, serves in the Clone Wars under General Ferroda, breaks with the army after Order 66 and ends up fighting alongside the Rebels.",
       "n": "Game (2009), by Rebellion Developments (PSP) and n-Space (DS), published by LucasArts for PlayStation Portable and Nintendo DS"
      },
      {
       "id": "the-rise-and-fall-of-darth-vader",
       "y": "39 BBY–4 ABY",
       "t": "The Rise and Fall of Darth Vader",
       "k": "novel",
       "audio": "none",
       "syn": "A biography of Anakin Skywalker for young readers, told in the third person: from arriving on Tatooine as a small slave child through his life as Darth Vader, framed by Return of the Jedi.",
       "n": "Young-reader biographical novel by Ryder Windham (2007); collected in the Lives & Adventures e-book (2014)",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "the-life-and-legend-of-obi-wan-kenobi",
       "y": "44 BBY–9 ABY",
       "t": "The Life and Legend of Obi-Wan Kenobi",
       "k": "novel",
       "audio": "none",
       "syn": "Shortly before Return of the Jedi, Luke builds his second lightsaber in Obi-Wan's Tatooine home and reads journals that open flashbacks to Obi-Wan's life from the age of 13 onward.",
       "n": "Young-reader biographical novel by Ryder Windham (2008); collected in the Lives & Adventures e-book (2014)",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "a-new-hope-the-life-of-luke-skywalker",
       "y": "15 BBY–4 ABY",
       "t": "A New Hope: The Life of Luke Skywalker",
       "k": "novel",
       "audio": "none",
       "syn": "Back on Tatooine after Return of the Jedi, Luke grapples with his father's legacy and learns secrets kept from him, as the book retells his life from a childhood there as a supposed orphan.",
       "n": "Young-reader biographical novel by Ryder Windham (2009); collected in the Lives & Adventures e-book (2014)",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "empire-betrayal",
       "y": "1 BBY",
       "t": "Empire: Betrayal",
       "k": "comic",
       "audio": "na",
       "syn": "A cabal of disgruntled Imperial officers, backed by hired assassins and a private army, plots to kill Palpatine and Vader, though some mean to double-cross their partners.",
       "series": "Empire",
       "sn": 1,
       "st": 19,
       "n": "Dark Horse, Empire #1–4 (2002), by Scott Allie"
      },
      {
       "id": "han-solo-at-stars-end",
       "y": "2–1 BBY",
       "t": "Han Solo at Stars’ End",
       "series": "The Han Solo Adventures",
       "sn": 1,
       "st": 3,
       "k": "novel",
       "audio": "none",
       "qid": "hsa",
       "syn": "Needing a waiver for the Falcon, Han and Chewie hunt the Corporate Sector Authority's disappeared — and infiltrate the Stars' End prison on Mytus VII, blasting the tower off its foundations to escape.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Brian%20Daley&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "han-solo-s-revenge",
       "y": "2–1 BBY",
       "t": "Han Solo’s Revenge",
       "series": "The Han Solo Adventures",
       "sn": 2,
       "st": 3,
       "k": "novel",
       "audio": "none",
       "qid": "hsa",
       "syn": "A cargo job turns out to be a slave shipment Han never agreed to haul; with Authority auditor Fiolla on his heels he chases the ring to Ammuud, implicating high-ranking Authority officials.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Brian%20Daley&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "han-solo-and-the-lost-legacy",
       "y": "2–1 BBY",
       "t": "Han Solo and the Lost Legacy",
       "series": "The Han Solo Adventures",
       "sn": 3,
       "st": 3,
       "k": "novel",
       "audio": "none",
       "qid": "hsa",
       "syn": "With Badure, Hasti and historian Skynx, Han hunts Xim the Despot's treasure ship on Dellalt — finding cultists, ancient war-robots and obsolete arms instead of riches, and Gallandro waiting to draw.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Brian%20Daley&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "dark-forces-soldier-for-the-empire",
       "y": "1 BBY",
       "t": "Dark Forces: Soldier for the Empire",
       "series": "Dark Forces",
       "sn": 1,
       "st": 3,
       "k": "comic",
       "audio": "na",
       "qid": "darkforcesnovellas",
       "syn": "Stormtrooper cadet Kyle Katarn learns the Empire hid the truth about his father’s death, and a Rebel request to steal the Death Star plans offers him a chance to strike back."
      },
      {
       "id": "the-force-unleashed-ii-graphic-novel",
       "y": "1 BBY",
       "t": "The Force Unleashed II (graphic novel)",
       "k": "comic",
       "audio": "na",
       "syn": "Retells the second game's story from Boba Fett's side, following the bounty hunter as he goes after Juno, and goes beyond a straight adaptation.",
       "n": "Dark Horse (2010), by Haden Blackman, art by Omar Francia, Manuel Silva",
       "lay": "retelling",
       "of": [
        "the-force-unleashed-ii-game",
        "the-force-unleashed-ii-novel"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "han-solo-at-stars-end-newspaper-strip",
       "y": "2–1 BBY",
       "t": "Han Solo at Stars' End (newspaper strip)",
       "k": "comic",
       "audio": "na",
       "syn": "Brian Daley's smuggler novel turned into a newspaper strip, later recut by Dark Horse into comic issues without the repeated logos and recaps.",
       "n": "Newspaper strip (1980–1981), by Archie Goodwin, art by Alfredo Alcala; recut by Dark Horse as three issues in 1997",
       "lay": "retelling",
       "of": [
        "han-solo-at-stars-end"
       ],
       "form": "Newspaper strip"
      },
      {
       "id": "dark-forces-soldier-for-the-empire-audio",
       "y": "1 BBY",
       "t": "Dark Forces: Soldier for the Empire (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "Full-cast version of Dietz's book: Imperial cadet Kyle Katarn's past and his turn to the Rebel cause, with narrator, sound effects and film music.",
       "n": "HighBridge Audio (1997), 2 cassettes, by John Whitman",
       "lay": "retelling",
       "of": [
        "dark-forces-soldier-for-the-empire"
       ],
       "form": "Audio drama",
       "asrc": "https://blackwells.co.uk/bookshop/product/Star-Wars-Dark-Forces-Solider-for-the-Empire-by-William-C-Dietz/9781565112025"
      },
      {
       "id": "shadow-games",
       "y": "0 BBY",
       "t": "Shadow Games",
       "k": "novel",
       "audio": "none",
       "syn": "Broke smuggler Dash Rendar signs on as bodyguard to pop star Javul Charn, whose tour is stalked by murder and Black Sun, with Han Solo joining for the ride.",
       "qid": "shadowgames",
       "asrc": "https://www.penguinrandomhouse.com/books/7869/shadow-games-star-wars-legends-by-michael-reaves-and-maya-kaathryn-bohnhoff/"
      },
      {
       "id": "empire-princess-warrior",
       "y": "0 BBY",
       "t": "Empire: Princess… Warrior",
       "k": "comic",
       "audio": "na",
       "syn": "Three weeks before Yavin, Princess Leia slips undercover to Ralltiir, where Lord Tion has ordered the people purged, and joins forces with a local Rebel band.",
       "series": "Empire",
       "sn": 2,
       "st": 19,
       "n": "Dark Horse, Empire #5–6 (2003), by Randy Stradley"
      },
      {
       "id": "empire-darklighter",
       "y": "1–0 BBY",
       "t": "Empire: Darklighter",
       "k": "comic",
       "audio": "na",
       "syn": "Luke’s boyhood friend Biggs Darklighter leaves Tatooine for the Imperial Academy, only to turn against the Empire, lead a mutiny and throw in with the Rebellion.",
       "series": "Empire",
       "sn": 4,
       "st": 19,
       "n": "Dark Horse, Empire #8–9, #12, #15 (2003), by Paul Chadwick"
      },
      {
       "id": "empire-what-sin-loyalty",
       "y": "0 BBY",
       "t": "Empire: What Sin Loyalty?",
       "k": "comic",
       "audio": "na",
       "syn": "Days before the Battle of Yavin, stormtrooper TK-622 saves Commander Akobi from Rebels on Ralltiir, then follows him to the Death Star, where he suspects a saboteur is at work.",
       "series": "Empire",
       "sn": 6,
       "st": 19,
       "n": "Dark Horse, Empire #13 (2003)"
      },
      {
       "id": "empire-to-the-last-man",
       "y": "1 BBY–0 ABY",
       "t": "Empire: To the Last Man",
       "k": "comic",
       "audio": "na",
       "syn": "On the jungle world Maridun, an Imperial company finds a mining outpost destroyed, and young Lieutenant Janek Sunber faces wave after wave of Amani attackers.",
       "series": "Empire",
       "sn": 8,
       "st": 19,
       "n": "Dark Horse, Empire #16–18 (2004), by Welles Hartley. No source dates this arc; the span is the series’ own"
      },
      {
       "id": "death-star",
       "y": "3–0 BBY",
       "t": "Death Star",
       "k": "novel",
       "audio": "none",
       "syn": "An ensemble of officers, gunners, doctors, and prisoners aboard the first Death Star live ordinary lives in the shadow of a planet-killer, from its building to the Battle of Yavin.",
       "qid": "deathstar",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20Reaves&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "empire-the-short-happy-life-of-roons-sew",
       "y": "0 BBY",
       "t": "Empire: The Short, Happy Life of Roons Sewell",
       "k": "comic",
       "audio": "na",
       "syn": "General Dodonna pays tribute to Roons Sewell, a onetime actor who joined the Rebellion and died in battle shortly before the Battle of Yavin.",
       "series": "Empire",
       "sn": 5,
       "st": 19,
       "n": "Dark Horse, Empire #10–11 (2003), by Paul Chadwick. Set shortly before the Battle of Yavin"
      },
      {
       "id": "lego-star-wars-iii-the-clone-wars",
       "y": "—",
       "t": "LEGO Star Wars III: The Clone Wars",
       "k": "game",
       "audio": "na",
       "syn": "Adapts the 2008 Clone Wars film and episodes from the show's first two seasons, without spoken dialogue and with many comic departures, after a prologue at the Geonosis arena.",
       "series": "LEGO Star Wars",
       "n": "LucasArts (2011), developed by Traveller's Tales, directed by Jon Burton",
       "lay": "other",
       "of": [
        "c-clone-wars-film",
        "c-clone-wars-tv"
       ],
       "form": "LEGO game"
      },
      {
       "id": "lego-star-wars-the-video-game",
       "y": "—",
       "t": "LEGO Star Wars: The Video Game",
       "k": "game",
       "audio": "na",
       "syn": "Plays the prequel trilogy as brick-built slapstick, with mumbling minifigures instead of film dialogue, some levels cut and a short bonus stage from the start of A New Hope.",
       "series": "LEGO Star Wars",
       "n": "Eidos Interactive / Giant Interactive (2005), developed by Traveller's Tales, directed by Jon Burton",
       "lay": "other",
       "of": [
        "episode-i-the-phantom-menace",
        "episode-ii-attack-of-the-clones",
        "episode-iii-revenge-of-the-sith"
       ],
       "form": "LEGO game"
      },
      {
       "id": "robot-chicken-star-wars-episode-iii",
       "y": "—",
       "t": "Robot Chicken: Star Wars Episode III",
       "k": "tv",
       "audio": "na",
       "syn": "Longer, more chronological parody narrated by Palpatine, from before The Phantom Menace to after Return of the Jedi, with sketches starring minor characters.",
       "n": "Adult Swim (2010), by Seth Green, Geoff Johns, Breckin Meyer, Tom Root, Matthew Senreich, Zeb Wells and others, directed by Chris McKay",
       "lay": "other",
       "of": [
        "episode-i-the-phantom-menace",
        "episode-ii-attack-of-the-clones",
        "episode-iii-revenge-of-the-sith",
        "episode-iv-a-new-hope",
        "episode-v-the-empire-strikes-back",
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Parody"
      },
      {
       "id": "angry-birds-star-wars-ii",
       "y": "—",
       "t": "Angry Birds Star Wars II",
       "k": "game",
       "audio": "na",
       "syn": "Sequel to the crossover slingshot puzzle game, this time themed on the prequel trilogy rather than the original films.",
       "n": "Rovio Entertainment (2013)",
       "lay": "other",
       "of": [
        "episode-i-the-phantom-menace",
        "episode-ii-attack-of-the-clones",
        "episode-iii-revenge-of-the-sith"
       ],
       "form": "Parody"
      },
      {
       "id": "the-force-unleashed-tatooine-mission-pac",
       "y": "—",
       "t": "The Force Unleashed: Tatooine Mission Pack",
       "k": "game",
       "audio": "na",
       "syn": "Infinities add-on in which the Secret Apprentice has killed Vader and taken his place, and the Emperor sends him to Tatooine to recover the stolen Death Star plans.",
       "n": "LucasArts (2009)",
       "lay": "other",
       "of": [
        "the-force-unleashed-game"
       ],
       "form": "What-if game level"
      },
      {
       "id": "the-force-unleashed-hoth-ultimate-sith-e",
       "y": "—",
       "t": "The Force Unleashed: Hoth (Ultimate Sith Edition level)",
       "k": "game",
       "audio": "na",
       "syn": "Alternate Battle of Hoth in which Starkiller fights through the Rebel ice base alongside the Imperial assault, building to a duel with Luke Skywalker.",
       "n": "LucasArts (2009)",
       "lay": "other",
       "of": [
        "the-force-unleashed-game"
       ],
       "form": "What-if game level"
      },
      {
       "id": "the-force-unleashed-ii-endor",
       "y": "—",
       "t": "The Force Unleashed II: Endor",
       "k": "game",
       "audio": "na",
       "syn": "Add-on level set on Endor during Return of the Jedi, described by its producer as part of an alternate 'infinite universe' storyline.",
       "n": "LucasArts (2010)",
       "lay": "other",
       "of": [
        "the-force-unleashed-ii-game"
       ],
       "form": "What-if game level"
      },
      {
       "id": "resurrection-star-wars-tales",
       "y": "—",
       "t": "Resurrection (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Before Yavin, Vader follows a tip about the Death Star plans into a trap set by dark side prophets, who have revived Darth Maul to take his place.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #9 (Dark Horse, 2001), by Ron Marz, art by Rick Leonardi",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "lil-maul-in-hate-leads-to-lollipops-star",
       "y": "—",
       "t": "Lil' Maul in: Hate Leads to Lollipops (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Cartoon gag strip: Lil' Maul escapes a home for rowdy boys and goes off in search of a lollipop.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #9 (Dark Horse, 2001), by Dave McCaig",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "kessel-run-star-wars-tales",
       "y": "—",
       "t": "Kessel Run (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "A barroom storyteller spins a yarn about Han Solo, fresh owner of the Falcon, paying more and more for directions and cargo on his first try at the Kessel Run.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #16 (Dark Horse, 2003), by Gilbert Austin",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "george-r-binks-star-wars-tales",
       "y": "—",
       "t": "George R. Binks (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Parody strip about George R. Binks, the long-suffering 'magic father' of Jar Jar, from the humour issue of Star Wars Tales.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #20 (Dark Horse, 2004), by Tony Millionaire",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "luke-skywalker-detective-star-wars-tales",
       "y": "—",
       "t": "Luke Skywalker: Detective (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Teenage Luke accepts a speeder race challenge, but when his boastful rival turns up dead on race morning, Luke is accused and turns to Ben Kenobi.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #20 (Dark Horse, 2004), by Rick Geary",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "failing-up-with-jar-jar-binks-star-wars-",
       "y": "—",
       "t": "Failing Up With Jar Jar Binks (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Satire in which Senator Jar Jar muddles a tax vote and a war debate, insults a Rebel emissary, wins re-election anyway and is courted for higher office.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #20 (Dark Horse, 2004), by Peter Bagge",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "nobody-s-perfect-star-wars-tales",
       "y": "—",
       "t": "Nobody's Perfect (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "One-page gag: before the wedding Anakin confesses his worst deeds to Padmé, who is more concerned with which gown to wear.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #20 (Dark Horse, 2004), by Peter Bagge",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "young-lando-calrissian-star-wars-tales",
       "y": "—",
       "t": "Young Lando Calrissian (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Lando and his companion Flek pose as a Jedi to collect ancient relics as a reward for getting rid of a rancor that troubles the Meek.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #20 (Dark Horse, 2004), by Gilbert Hernandez",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "lego-star-wars-revenge-of-the-brick",
       "y": "—",
       "t": "LEGO Star Wars: Revenge of the Brick",
       "k": "tv",
       "audio": "na",
       "syn": "Short comedy set around a Separatist attack on Kashyyyk: Anakin and Obi-Wan fight droid fighters overhead while Yoda and the Wookiees deal with the battle on the ground.",
       "series": "LEGO Star Wars",
       "n": "Cartoon Network (2005), by Daniel Lipkowitz",
       "lay": "other",
       "form": "LEGO special"
      },
      {
       "id": "fett-club-star-wars-tales",
       "y": "—",
       "t": "Fett Club (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Two friends answer an advert to see whether they have what it takes to be Mandalorians, and find Jango Fett thinning out the candidates under Fett Club rules.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #24 (Dark Horse, 2005), by Kevin Rubio, art by Roger Langridge",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "tag-bink-ii-revenge-of-the-clone-menace",
       "y": "—",
       "t": "Tag & Bink II: Revenge of the Clone Menace",
       "k": "comic",
       "audio": "na",
       "syn": "Prequel-era gags: Tag and Bink, from Alderaan and Corellia, are tested as would-be Jedi, train with Mace Windu and Yoda, then decide to spy on Padmé and the Chosen One.",
       "series": "Tag & Bink",
       "n": "Dark Horse (2006), by Kevin Rubio, art by Lucas Marangon",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "lego-star-wars-the-quest-for-r2-d2",
       "y": "—",
       "t": "LEGO Star Wars: The Quest for R2-D2",
       "k": "tv",
       "audio": "na",
       "syn": "R2-D2 is blasted out of Anakin's starfighter and the Jedi set out to find him, while the droid is auctioned off to General Grievous. A Clone Wars era slapstick short.",
       "series": "LEGO Star Wars",
       "n": "Cartoon Network (2009), by Michael Pratt and others",
       "lay": "other",
       "form": "LEGO special"
      },
      {
       "id": "lego-star-wars-the-padawan-menace",
       "y": "—",
       "t": "LEGO Star Wars: The Padawan Menace",
       "k": "tv",
       "audio": "na",
       "syn": "Yoda takes a class of Jedi younglings on a tour of the Senate, gains a stowaway boy named Ian and senses trouble in the Force; C-3PO and R2-D2 are left to mind the children.",
       "series": "LEGO Star Wars",
       "n": "Cartoon Network (2011), by Michael Price, directed by David Scott",
       "lay": "other",
       "form": "LEGO special"
      },
      {
       "id": "lego-star-wars-the-yoda-chronicles",
       "y": "—",
       "t": "LEGO Star Wars: The Yoda Chronicles",
       "k": "tv",
       "audio": "na",
       "syn": "Set in the Clone Wars: Yoda teaches a new class of Padawans while Darth Sidious pursues a Sith plan that produces a Force-sensitive clone, Jek-14, whom both sides want.",
       "series": "LEGO Star Wars",
       "n": "Cartoon Network (2013), 3 episodes, by Michael Price, directed by Michael Hegner",
       "lay": "other",
       "form": "LEGO series"
      },
      {
       "id": "jedi-academy",
       "y": "—",
       "t": "Jedi Academy",
       "k": "comic",
       "audio": "na",
       "syn": "Roan is turned down by Pilot School and lands at Jedi Academy, where he has to learn the Force while getting through middle school troubles.",
       "series": "Jedi Academy (Jeffrey Brown and others)",
       "n": "Scholastic (2013), by Jeffrey Brown",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "lego-star-wars-the-new-yoda-chronicles",
       "y": "—",
       "t": "LEGO Star Wars: The New Yoda Chronicles",
       "k": "tv",
       "audio": "na",
       "syn": "Follow-up to The Yoda Chronicles set in the Empire's time: a fight over Jedi holocrons draws in Luke Skywalker and builds to a showdown with Darth Vader before Empire Strikes Back.",
       "series": "LEGO Star Wars",
       "n": "Disney XD (2014), 4 episodes, by Michael Price; kept with The Yoda Chronicles, though it aired after the 2014 reset",
       "lay": "other",
       "form": "LEGO series"
      },
      {
       "id": "jedi-academy-return-of-the-padawan",
       "y": "—",
       "t": "Jedi Academy: Return of the Padawan",
       "k": "comic",
       "audio": "na",
       "syn": "Roan's second year at the academy brings new alliances and fresh trouble from bullies, robots and a difficult girl.",
       "series": "Jedi Academy (Jeffrey Brown and others)",
       "n": "Scholastic (2014), by Jeffrey Brown",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "jedi-academy-the-phantom-bully",
       "y": "—",
       "t": "Jedi Academy: The Phantom Bully",
       "k": "comic",
       "audio": "na",
       "syn": "In his last year Roan is framed for trouble at the academy and has to clear his name before he is expelled.",
       "series": "Jedi Academy (Jeffrey Brown and others)",
       "n": "Scholastic (2015), by Jeffrey Brown",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "jedi-academy-a-new-class",
       "y": "—",
       "t": "Jedi Academy: A New Class",
       "k": "comic",
       "audio": "na",
       "syn": "A new lead, Victor Starspeeder, starts at Jedi Academy and juggles training with sibling rivalry and drama club chaos.",
       "series": "Jedi Academy (Jeffrey Brown and others)",
       "n": "Scholastic (2016), by Jarrett J. Krosoczka",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "jedi-academy-the-force-oversleeps",
       "y": "—",
       "t": "Jedi Academy: The Force Oversleeps",
       "k": "comic",
       "audio": "na",
       "syn": "Victor's second year at Jedi Academy brings rumours, rivalry, disappointment and loneliness alongside his Force lessons.",
       "series": "Jedi Academy (Jeffrey Brown and others)",
       "n": "Scholastic (2017), by Jarrett J. Krosoczka",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "jedi-academy-the-principal-strikes-back",
       "y": "—",
       "t": "Jedi Academy: The Principal Strikes Back",
       "k": "comic",
       "audio": "na",
       "syn": "A new droid principal brings strict rules and unsettling changes, and third-year Victor sets out to uncover what is behind them.",
       "series": "Jedi Academy (Jeffrey Brown and others)",
       "n": "Scholastic (2018), by Jarrett J. Krosoczka",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "jedi-academy-revenge-of-the-sis",
       "y": "—",
       "t": "Jedi Academy: Revenge of the Sis",
       "k": "comic",
       "audio": "na",
       "syn": "Christina Starspeeder takes over as lead, starting advanced Jedi training under a demanding mentor and at risk of being expelled if she falls behind.",
       "series": "Jedi Academy (Jeffrey Brown and others)",
       "n": "Scholastic (2019), by Amy Ignatow, Jarrett J. Krosoczka",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "jedi-academy-attack-of-the-furball",
       "y": "—",
       "t": "Jedi Academy: Attack of the Furball",
       "k": "comic",
       "audio": "na",
       "syn": "Christina brings home a baby nexu that grows into a serious problem and draws the attention of a dangerous bounty hunter.",
       "series": "Jedi Academy (Jeffrey Brown and others)",
       "n": "Scholastic (2019), by Amy Ignatow, Jarrett J. Krosoczka",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "jedi-academy-at-last-jedi",
       "y": "—",
       "t": "Jedi Academy: At Last, Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "Christina faces her final test at the academy, told through comics, notes and doodles, with surprises and new friendships.",
       "series": "Jedi Academy (Jeffrey Brown and others)",
       "n": "Scholastic (2020), by Amy Ignatow and Jarrett J. Krosoczka",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "tales-from-the-empire",
       "y": "11 BBY–11 ABY",
       "t": "Tales from the Empire",
       "k": "novel",
       "audio": "none",
       "syn": "Ten stories from the Star Wars Adventure Journal, edited by Peter Schweighofer, ranging from before the Battle of Yavin to years into the New Republic era.",
       "asrc": "https://www.goodreads.com/work/editions/214981?per_page=100"
      }
     ]
    },
    {
     "era": "Rebellion",
     "range": "0–5 ABY",
     "items": [
      {
       "id": "episode-iv-a-new-hope",
       "y": "0 BBY",
       "t": "Episode IV — A New Hope",
       "k": "film",
       "audio": "na",
       "qid": "anh",
       "syn": "Stolen plans hidden in R2-D2 draw farm boy Luke, old Obi-Wan and smuggler Han into a mission to save Princess Leia from the Empire and its planet-killing Death Star.",
       "shared": "film-ep4"
      },
      {
       "id": "anh-novelization",
       "y": "0 BBY",
       "t": "Star Wars: From the Adventures of Luke Skywalker",
       "k": "novel",
       "audio": "abridged",
       "syn": "Alan Dean Foster’s ghostwritten novelization, published before the film and full of roads not taken.",
       "series": "Film novelizations",
       "qid": "anhnov",
       "asrc": "https://www.starwars.com/news/sdcc-2026-star-wars-lucasfilm-publishing-panel",
       "aeta": "2027-02-02",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Novelization"
      },
      {
       "id": "radio-dramas",
       "y": "0 BBY–4 ABY",
       "t": "The Original Radio Dramas",
       "k": "tv",
       "audio": "na",
       "syn": "Brian Daley’s NPR full-cast dramatizations, 13, 10 and 6 parts, restore cut scenes and add new backstory. Anthony Daniels returns as C-3PO; Mark Hamill plays Luke in the first two.",
       "qid": "radiodramas",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope",
        "episode-v-the-empire-strikes-back",
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Radio drama"
      },
      {
       "id": "tales-mos-eisley",
       "y": "0 BBY",
       "t": "Tales from the Mos Eisley Cantina",
       "k": "novel",
       "audio": "none",
       "syn": "Kevin J. Anderson's sixteen-story anthology gives every alien in the cantina a history, a grudge, and a reason to be there — with tales by Timothy Zahn, Barbara Hambly and the band itself.",
       "series": "Tales",
       "qid": "talesmoseisley",
       "asrc": "https://www.penguinrandomhouse.com/books/121118/tales-from-the-mos-eisley-cantina-star-wars-legends-by-kevin-j-anderson/"
      },
      {
       "id": "star-wars-marvel-1977-86",
       "y": "0–4 ABY",
       "t": "Star Wars (Marvel 1977–86)",
       "k": "comic",
       "audio": "na",
       "n": "Original ongoing · Comic series",
       "syn": "Marvel's original ongoing ran alongside the first films, sending the heroes on wild adventures between the movies. Beloved and occasionally bizarre, it kept the saga alive on the page for nearly a decade.",
       "qid": "marvel7786"
      },
      {
       "id": "star-wars-tales-comic",
       "y": "0 BBY–4 ABY",
       "t": "Star Wars Tales",
       "k": "comic",
       "audio": "na",
       "syn": "Dark Horse's 24-issue anthology (1999–2005) of short comics from every era — later stamped Infinities — swinging from grim character studies like Being Boba Fett to a gleeful Jedi Chef.",
       "qid": "starwarstales"
      },
      {
       "id": "infinities",
       "y": "—",
       "t": "Star Wars: Infinities",
       "k": "comic",
       "audio": "na",
       "syn": "Dark Horse's what-if trilogy: Luke's torpedoes fail at the Death Star, he freezes to death on Hoth, or a damaged C-3PO wrecks the Jabba rescue — each film rewritten from one changed moment.",
       "n": "Outside continuity — alternate outcomes",
       "qid": "infinities",
       "lay": "other",
       "form": "What-if"
      },
      {
       "id": "scoundrels",
       "y": "0 ABY",
       "t": "Scoundrels",
       "k": "novel",
       "audio": "orig",
       "syn": "Broke and desperate after the Battle of Yavin, Han Solo assembles a ragtag crew for a high-risk heist against a crime lord. A breezy Star Wars caper in the mold of Ocean's Eleven.",
       "qid": "scoundrels",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&keywords=Star%20Wars%20Legends&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "allegiance",
       "y": "0 ABY",
       "t": "Allegiance",
       "k": "novel",
       "audio": "elc",
       "syn": "Just after A New Hope, Leia, Han, and Luke each pursue separate threads while a squad of disillusioned stormtroopers goes rogue and Mara Jade hunts on the Emperor's orders.",
       "qid": "allegiance",
       "asrc": "https://api.audible.com/1.0/catalog/products/B00D6SYSWO?response_groups=product_desc,product_attrs,contributors,media,product_extended_attrs"
      },
      {
       "id": "eaten-alive",
       "y": "0 ABY",
       "t": "Eaten Alive",
       "series": "Galaxy of Fear",
       "sn": 1,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "Stranded on D’vouran with their guardian Hoole, Tash and Zak Arranda find the Enzeen all smiles and welcome, yet people on the planet keep vanishing without a trace.",
       "asrc": "https://www.librarything.com/work/551275"
      },
      {
       "id": "city-of-the-dead",
       "y": "0 ABY",
       "t": "City of the Dead",
       "series": "Galaxy of Fear",
       "sn": 2,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "On Necropolis Dr. Evazan's serum raises corpses as a controllable army; when Zak is injected and buried alive, the Arrandas — and Boba Fett, hunting the doctor — move to stop him.",
       "asrc": "https://www.librarything.com/work/551272"
      },
      {
       "id": "planet-plague",
       "y": "0 ABY",
       "t": "Planet Plague",
       "series": "Galaxy of Fear",
       "sn": 3,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "On Gobindi, Tash suspects an Imperial plot to spread a deadly virus, and as a brown bump grows on her own arm she begins to wonder whether Uncle Hoole is working for the Empire.",
       "asrc": "https://www.goodreads.com/work/editions/350023?per_page=100"
      },
      {
       "id": "the-nightmare-machine",
       "y": "0 ABY",
       "t": "The Nightmare Machine",
       "series": "Galaxy of Fear",
       "sn": 4,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "At Hologram Fun World, Zak and Tash try the Nightmare Machine, which reads visitors’ minds and turns their worst fears into holograms, and daytime fun becomes night-time terror.",
       "asrc": "https://www.goodreads.com/work/editions/452637?per_page=100"
      },
      {
       "id": "ghost-of-the-jedi",
       "y": "0 ABY",
       "t": "Ghost of the Jedi",
       "series": "Galaxy of Fear",
       "sn": 5,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "Fleeing the Imperial scientist Gog, the Arrandas hide on Nespis 8, an abandoned station whose great Jedi library is said to be cursed and haunted, and something worse than a ghost waits.",
       "asrc": "https://www.goodreads.com/work/editions/427006?per_page=100"
      },
      {
       "id": "army-of-terror",
       "y": "0 ABY",
       "t": "Army of Terror",
       "series": "Galaxy of Fear",
       "sn": 6,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "On Kiva, digging into Project Starscream, Tash and Zak meet a spectral army and rescue a baby called Eppon from an abandoned laboratory. Luke, Leia and Han turn up as well.",
       "asrc": "https://www.goodreads.com/work/editions/350002?per_page=100"
      },
      {
       "id": "the-brain-spiders",
       "y": "0 ABY",
       "t": "The Brain Spiders",
       "series": "Galaxy of Fear",
       "sn": 7,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "Researching the B'omarr monks beneath Jabba's palace, Tash wakes as a brain in a spider droid while a freed murderer walks in her body — her only plea a warning scrawled in sand.",
       "asrc": "https://www.goodreads.com/work/editions/744828?per_page=100"
      },
      {
       "id": "the-swarm",
       "y": "0 ABY",
       "t": "The Swarm",
       "series": "Galaxy of Fear",
       "sn": 8,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "On S’krrr, Zak accidentally kills a batlike shreev, and ravenous beetles are soon overrunning the gardens. A young officer named Thrawn is there too.",
       "asrc": "https://www.librarything.com/work/999961"
      },
      {
       "id": "target",
       "y": "0 ABY",
       "t": "Target",
       "series": "Rebel Force",
       "sn": 1,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "rebelforce",
       "syn": "Soresh's assassin X-7, conditioned into a blank slate, infiltrates the Rebels as Tobin Elad on their funds mission to Muunilinst — and begins to suspect the pilot he seeks is Luke.",
       "asrc": "https://www.penguinrandomhouse.com/books/809324/star-wars-rebel-force-target-by-alex-wheeler/"
      },
      {
       "id": "hostage",
       "y": "0 ABY",
       "t": "Hostage",
       "series": "Rebel Force",
       "sn": 2,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "rebelforce",
       "syn": "X-7, the assassin who has wormed his way into the Rebels’ and Leia’s trust, still needs one secret from her, and her return home looks like his chance to get it.",
       "asrc": "https://www.penguinrandomhouse.com/books/809325/star-wars-rebel-force-hostage-by-alex-wheeler/"
      },
      {
       "id": "renegade",
       "y": "0 ABY",
       "t": "Renegade",
       "series": "Rebel Force",
       "sn": 3,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "rebelforce",
       "syn": "Luke returns to Tatooine for Biggs Darklighter’s funeral while the bounty hunter Bossk stalks him.",
       "asrc": "https://www.penguinrandomhouse.com/books/809326/star-wars-rebel-force-renegade-by-alex-wheeler/"
      },
      {
       "id": "firefight",
       "y": "0 ABY",
       "t": "Firefight",
       "series": "Rebel Force",
       "sn": 4,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "rebelforce",
       "syn": "Rather than face Soresh empty-handed, the unmasked X-7 hires six of the galaxy's best mercenary pilots — loyal only to money — to wipe out Red Squadron; one of them hides a secret.",
       "asrc": "https://www.penguinrandomhouse.com/books/809327/star-wars-rebel-force-firefight-by-alex-wheeler/"
      },
      {
       "id": "trapped",
       "y": "0 ABY",
       "t": "Trapped",
       "series": "Rebel Force",
       "sn": 5,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "rebelforce",
       "syn": "Luke chases the escaped prisoner Lune Divinian for a lead on X-7, who is unraveling from within.",
       "asrc": "https://www.penguinrandomhouse.com/books/809328/star-wars-rebel-force-trapped-by-alex-wheeler/"
      },
      {
       "id": "uprising",
       "y": "0 ABY",
       "t": "Uprising",
       "series": "Rebel Force",
       "sn": 6,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "rebelforce",
       "syn": "After X-7's attempt on Luke fails, renegade ex-Imperial commander Soresh threatens a shipful of innocent travelers; Luke walks knowingly into the trap to trade himself for their lives.",
       "asrc": "https://www.penguinrandomhouse.com/books/809329/star-wars-rebel-force-uprising-by-alex-wheeler/"
      },
      {
       "id": "empire-at-war",
       "y": "0 BBY–4 ABY",
       "t": "Star Wars: Empire at War",
       "k": "game",
       "audio": "na",
       "syn": "Galactic-scale strategy: build the fleets, take the worlds, fight the Civil War from the map down.",
       "qid": "empireatwar"
      },
      {
       "id": "star-wars-galaxies",
       "y": "0–4 ABY",
       "t": "Star Wars Galaxies",
       "k": "game",
       "audio": "na",
       "syn": "The long-running MMO that let players live ordinary lives in the Galactic Civil War — and famously rewrote itself mid-flight.",
       "qid": "galaxies"
      },
      {
       "id": "vaders-quest",
       "y": "0 ABY",
       "t": "Vader’s Quest",
       "k": "comic",
       "audio": "na",
       "syn": "After the Death Star's loss, Vader tortures a captured Rebel pilot and learns the name Skywalker, while resentful pilot Jal Te Gniev leaks word that Luke will be on Jazbina.",
       "qid": "vadersquest"
      },
      {
       "id": "rebellion-supremacy-games",
       "y": "0 ABY",
       "t": "Star Wars: Rebellion",
       "k": "game",
       "audio": "na",
       "syn": "Grand strategy over the whole Civil War: fleets, sectors, characters and diplomacy, opening the day after Yavin and running wherever the player takes it.",
       "qid": "rebellionsupremacy",
       "n": "Game (1998), released in the UK and Ireland as Star Wars: Supremacy — one game under two names, not two games. Open-ended: the start is stated, the end is whatever the sandbox does, so no end year is claimed"
      },
      {
       "id": "river-of-chaos",
       "y": "0 ABY",
       "t": "River of Chaos",
       "k": "comic",
       "audio": "na",
       "syn": "Months after the Death Star's destruction, the Emperor sends an Imperial pilot to spy on the governor of M'Haeli, where Rebels are active and, unknown to him, Princess Leia is present.",
       "n": "Dark Horse miniseries (1995), four issues, by Louise Simonson and June Brigman"
      },
      {
       "id": "star-wars-dark-horse-2013",
       "y": "0 ABY",
       "t": "Star Wars (Dark Horse 2013)",
       "k": "comic",
       "audio": "na",
       "syn": "With the Death Star gone, the Empire hounds the Rebels. Suspecting a spy, Leia forms a secret X-wing squadron with Luke to expose the traitor, while Han and Chewbacca take a covert mission.",
       "n": "Dark Horse series (January 2013 – August 2014), 20 issues in five arcs, written by Brian Wood"
      },
      {
       "id": "star-wars-3-d",
       "y": "0 ABY",
       "t": "Star Wars 3-D",
       "k": "comic",
       "audio": "na",
       "syn": "Three short 3-D tales: Luke hands on the Lars farm deed to a smuggler, the Rebels leave Yavin for Hoth, and Vader sets a Force trap for Luke on Dantooine.",
       "n": "Blackthorne 3-D series (1987–88), three issues, by Len Wein and John Stephenson"
      },
      {
       "id": "empire-at-war-forces-of-corruption",
       "y": "0 BBY",
       "t": "Empire at War: Forces of Corruption",
       "k": "game",
       "audio": "na",
       "syn": "Crime lord Tyber Zann is broken out of Kessel and rebuilds his Zann Consortium, chasing a Sith artifact while crossing Jabba, Black Sun and the Empire.",
       "n": "Expansion (2006) to Star Wars: Empire at War, by Petroglyph, published by LucasArts for Windows"
      },
      {
       "id": "winner-lose-all",
       "y": "0 ABY",
       "t": "Winner Lose All",
       "k": "novel",
       "audio": "none",
       "syn": "Lando Calrissian enters a high-stakes card tournament for a priceless sculpture and teams with twin thieves Bink and Tavia Kitik, who suspect the prize is a fake.",
       "n": "eBook novella, Timothy Zahn",
       "asrc": "https://www.penguinrandomhouse.com/books/225492/winner-lose-all--a-lando-calrissian-tale-star-wars-legends-novella-by-timothy-zahn/"
      },
      {
       "id": "star-wars-missions",
       "y": "0 ABY",
       "t": "Star Wars Missions",
       "k": "novel",
       "audio": "unverified",
       "syn": "Interactive gamebooks for young readers: you choose cards and options as a Rebel, bounty hunter or other character and roll dice for a score, while each mission runs along a set path.",
       "n": "Scholastic gamebook line, 20 books (1997–1999) by Ryder Windham and Dave Wolverton; choices and dice affect the score, not the outcome; one row for the line"
      },
      {
       "id": "chewbacca-and-the-slavers-of-the-shadowl",
       "y": "0 ABY",
       "t": "Chewbacca and the Slavers of the Shadowlands",
       "k": "comic",
       "audio": "na",
       "syn": "Chewbacca recalls his youth on Kashyyyk, when he and his friends braved the perilous Shadowlands and stumbled on slavers planning a raid on their village.",
       "series": "Star Wars Adventures",
       "sn": 6,
       "st": 6,
       "n": "Dark Horse digest-size graphic novel (2011), by Chris Cerasi and Jennifer L. Meyer. Filed on the frame; the story he tells happened nearly two centuries earlier"
      },
      {
       "id": "shadow-stalker",
       "y": "0 ABY",
       "t": "Shadow Stalker",
       "k": "comic",
       "audio": "na",
       "syn": "Darth Vader hires Jix, a former Academy combat trainer, to kill an Imperial governor who plans to defect, and to make the death look like the work of Rebels.",
       "n": "Serialized in Star Wars Galaxy magazine, collected as a Dark Horse one-shot (1997), by Ryder Windham and Nick Choles"
      },
      {
       "id": "choices-of-one",
       "y": "0 ABY",
       "t": "Choices of One",
       "k": "novel",
       "audio": "elc",
       "syn": "A sequel to Allegiance reuniting Mara Jade and the rogue stormtroopers of the Hand of Judgment as the Rebels weigh a dangerous alliance with a warlord. Zahn at his intricate, character-driven best.",
       "qid": "choicesofone",
       "asrc": "https://www.audible.com/pd/B0HC2PFGGK"
      },
      {
       "id": "rebellion",
       "y": "0 ABY",
       "t": "Rebellion",
       "k": "comic",
       "audio": "na",
       "syn": "A follow-up ongoing focused on the early Rebel Alliance and the personal costs of fighting the Empire. Character-driven war stories set just after the first film.",
       "n": "Dark Horse series, #0–16 (2006–08); each arc has its own row",
       "qid": "rebellioncomic"
      },
      {
       "id": "empire",
       "y": "1 BBY–0 ABY",
       "t": "Empire",
       "k": "comic",
       "audio": "na",
       "syn": "An anthology series exploring the era around A New Hope from many angles — including stories told from inside the Empire. It humanizes troopers, officers, and rebels alike.",
       "n": "Dark Horse series, #1–40 (2002–06); each arc has its own row",
       "qid": "empirecomic"
      },
      {
       "id": "empire-the-savage-heart",
       "y": "0 ABY",
       "t": "Empire: The Savage Heart",
       "k": "comic",
       "audio": "na",
       "syn": "Darth Vader crash-lands on Vaal, where he must face a pack of hunting beasts and make his way to an Imperial communications outpost and its crew.",
       "series": "Empire",
       "sn": 7,
       "st": 19,
       "n": "Dark Horse, Empire #14 (2003). Directly after the Battle of Yavin"
      },
      {
       "id": "empire-sacrifice",
       "y": "0 ABY",
       "t": "Empire: Sacrifice",
       "k": "comic",
       "audio": "na",
       "syn": "After the events of A New Hope, the bounty hunter Boba Fett takes up the hunt for Yolan Bren, a man the Rebellion holds up as a figurehead.",
       "series": "Empire",
       "sn": 3,
       "st": 19,
       "n": "Dark Horse, Empire #7 (2003), by John Wagner"
      },
      {
       "id": "empire-target-vader",
       "y": "0 ABY",
       "t": "Empire: Target: Vader",
       "k": "comic",
       "audio": "na",
       "syn": "Some months after Yavin, Darth Vader hunts the Bothan information broker Jib Kopatha, only to find that Falleen assassins are lying in wait for him.",
       "series": "Empire",
       "sn": 9,
       "st": 19,
       "n": "Dark Horse, Empire #19 (2004)"
      },
      {
       "id": "empire-a-little-piece-of-home",
       "y": "0 ABY",
       "t": "Empire: A Little Piece of Home",
       "k": "comic",
       "audio": "na",
       "syn": "Six months after Yavin, Leia visits Raal Panteer on a moon of Ryloth while scouting it as a possible Rebel base, and the jungle proves deadly.",
       "series": "Empire",
       "sn": 10,
       "st": 19,
       "n": "Dark Horse, Empire #20–21 (2004), by Ron Marz"
      },
      {
       "id": "empire-alone-together",
       "y": "0 ABY",
       "t": "Empire: Alone Together",
       "k": "comic",
       "audio": "na",
       "syn": "As the Rebel fleet evacuates some six months after Yavin, supply officer Deena Shan finds herself thrown in with Han Solo, Chewbacca and Princess Leia.",
       "series": "Empire",
       "sn": 11,
       "st": 19,
       "n": "Dark Horse, Empire #22 (2004)"
      },
      {
       "id": "empire-the-bravery-of-being-out-of-range",
       "y": "0 ABY",
       "t": "Empire: The Bravery of Being Out of Range",
       "k": "comic",
       "audio": "na",
       "syn": "BoShek, a smuggler gone straight, expects easy work escorting a young woman across the desert, but lands between a militant Rebel cell and Imperial operatives.",
       "series": "Empire",
       "sn": 12,
       "st": 19,
       "n": "Dark Horse, Empire #23 (2004), by Jeremy Barlow"
      },
      {
       "id": "empire-idiot-s-array",
       "y": "0 ABY",
       "t": "Empire: Idiot’s Array",
       "k": "comic",
       "audio": "na",
       "syn": "Han Solo is betrayed by Sheel Odala and subjected to torture, leaving Chewbacca to decide whether to trust Odala when she turns and asks for his help.",
       "series": "Empire",
       "sn": 13,
       "st": 19,
       "n": "Dark Horse, Empire #24–25 (2004), by Ron Marz"
      },
      {
       "id": "empire-general-skywalker",
       "y": "0 ABY",
       "t": "Empire: “General” Skywalker",
       "k": "comic",
       "audio": "na",
       "syn": "Luke and Red Squadron escort Rebel intelligence to a supposedly empty planet, where an Imperial patrol strands half the squad and a Clone Wars relic turns up.",
       "series": "Empire",
       "sn": 14,
       "st": 19,
       "n": "Dark Horse, Empire #26–27 (2004), by Ron Marz"
      },
      {
       "id": "empire-wreckage",
       "y": "0 ABY",
       "t": "Empire: Wreckage",
       "k": "comic",
       "audio": "na",
       "syn": "Boba Fett must retrieve a holo-projector with a one-of-a-kind recording from a wrecked Star Destroyer that Imperial fighters guard and the Empire means to destroy.",
       "series": "Empire",
       "sn": 15,
       "st": 19,
       "n": "Dark Horse, Empire #28 (2004), by Ron Marz"
      },
      {
       "id": "empire-in-the-shadows-of-their-fathers",
       "y": "0 ABY",
       "t": "Empire: In the Shadows of Their Fathers",
       "k": "comic",
       "audio": "na",
       "syn": "Luke and Leia seek new allies for the Rebellion on Jabiim, where Luke confronts his father’s Clone Wars legacy, Rebel turns on Rebel, and Darth Vader is drawn in.",
       "series": "Empire",
       "sn": 16,
       "st": 19,
       "n": "Dark Horse, Empire #29–30, #32–34 (2005), by Thomas Andrews"
      },
      {
       "id": "empire-the-price-of-power",
       "y": "0 ABY",
       "t": "Empire: The Price of Power",
       "k": "comic",
       "audio": "na",
       "syn": "Darth Vader arrives unannounced on Tiss’sharl, whose reptilian people often climb in business and politics by assassination, to teach them a hard lesson in force.",
       "series": "Empire",
       "sn": 17,
       "st": 19,
       "n": "Dark Horse, Empire #31 (2005), by Scott Allie"
      },
      {
       "id": "empire-a-model-officer",
       "y": "0 ABY",
       "t": "Empire: A Model Officer",
       "k": "comic",
       "audio": "na",
       "syn": "A prisoner taken on Jabiim tells Darth Vader where the Rebel fleet is, and the Rebels’ one hope of surviving the pursuit rests with a single Imperial officer.",
       "series": "Empire",
       "sn": 18,
       "st": 19,
       "n": "Dark Horse, Empire #35 (2005), by John Jackson Miller"
      },
      {
       "id": "empire-the-wrong-side-of-the-war",
       "y": "0 ABY",
       "t": "Empire: The Wrong Side of the War",
       "k": "comic",
       "audio": "na",
       "syn": "Imperial Lieutenant Janek Sunber, posted to the prison base on Kalist VI, faces a Rebel raid for fuel and a prisoner Vader wants, and an old friend on the other side.",
       "series": "Empire",
       "sn": 19,
       "st": 19,
       "n": "Dark Horse, Empire #36–40 (2005–2006), by Welles Hartley"
      },
      {
       "id": "rebellion-crossroads",
       "y": "0 ABY",
       "t": "Rebellion: Crossroads",
       "k": "comic",
       "audio": "na",
       "syn": "Before the events of The Empire Strikes Back, the paths of Luke Skywalker, the Rebel Jorin Sol and the Imperial officer Janek Sunber begin to cross.",
       "series": "Rebellion",
       "sn": 1,
       "st": 5,
       "n": "Dark Horse, Rebellion #0 (2006), by Thomas Andrews"
      },
      {
       "id": "rebellion-my-brother-my-enemy",
       "y": "0 ABY",
       "t": "Rebellion: My Brother, My Enemy",
       "k": "comic",
       "audio": "na",
       "syn": "Nine months after Yavin, a wronged Janek Sunber takes his grievance against Luke to Darth Vader, while a captive aboard a Rebel flagship turns violent and imperils the fleet.",
       "series": "Rebellion",
       "sn": 2,
       "st": 5,
       "n": "Dark Horse, Rebellion #1–5 (2006), by Rob Williams"
      },
      {
       "id": "rebellion-the-ahakista-gambit",
       "y": "0 ABY",
       "t": "Rebellion: The Ahakista Gambit",
       "k": "comic",
       "audio": "na",
       "syn": "With a bomb in his skull, Wyl Tarson, a crimelord’s lieutenant who informed for the Rebels, leads a team of misfits into an Imperial stronghold on Ahakista.",
       "series": "Rebellion",
       "sn": 3,
       "st": 5,
       "n": "Dark Horse, Rebellion #6–10 (2007), by Rob Williams"
      },
      {
       "id": "rebellion-small-victories",
       "y": "0 ABY",
       "t": "Rebellion: Small Victories",
       "k": "comic",
       "audio": "na",
       "syn": "Doubting herself after botched missions, Lieutenant Deena Shan means to quit, until Luke and Leia are captured and saving them falls to her alone.",
       "series": "Rebellion",
       "sn": 4,
       "st": 5,
       "n": "Dark Horse, Rebellion #11–14 (2008), by Jeremy Barlow"
      },
      {
       "id": "rebellion-vector",
       "y": "0 ABY",
       "t": "Rebellion: Vector",
       "k": "comic",
       "audio": "na",
       "syn": "Darth Vader plants false intelligence to draw Luke, Leia, Han and a commando team to a moon where Celeste Morne and the Muur Talisman have raised a Rakghoul threat.",
       "series": "Rebellion",
       "sn": 5,
       "st": 5,
       "n": "Dark Horse, Rebellion #15–16 (2008), by Rob Williams"
      },
      {
       "id": "emergency-in-escape-pod-four",
       "y": "0 ABY",
       "t": "Emergency in Escape Pod Four",
       "k": "novel",
       "audio": "unverified",
       "syn": "Rebel youngster Stuart Zissu, R2-D2, C-3PO and the droid Forbee-X are trapped in an out-of-control escape pod with asteroids in their way.",
       "series": "Science Adventures",
       "sn": 1,
       "st": 2,
       "n": "Science-themed chapter book (1999), by Jude Watson and K. D. Burkett"
      },
      {
       "id": "journey-across-planet-x",
       "y": "0 ABY",
       "t": "Journey Across Planet X",
       "k": "novel",
       "audio": "unverified",
       "syn": "Stuart Zissu, Forbee-X, R2-D2 and C-3PO are stranded on a mysterious planet of strange creatures, weird weather and killer twisters, with one chance of rescue.",
       "series": "Science Adventures",
       "sn": 2,
       "st": 2,
       "n": "Science-themed chapter book (1999), by Jude Watson and K. D. Burkett"
      },
      {
       "id": "boba-fett-overkill",
       "y": "0 ABY",
       "t": "Boba Fett: Overkill",
       "k": "comic",
       "audio": "na",
       "syn": "Boba Fett takes on a dangerous contract in a stand-alone story that proves deadly for everyone involved in it.",
       "n": "Dark Horse one-shot (April 2006), by Thomas Andrews and Francisco Ruiz Velasco"
      },
      {
       "id": "the-keeper-s-world-the-kingdom-of-ice",
       "y": "0 ABY",
       "t": "The Keeper’s World / The Kingdom of Ice",
       "k": "comic",
       "audio": "na",
       "syn": "After Yavin, a faulty ship throws Luke, Leia and the droids off course into an Imperial fleet. Later, on icy Akuria II, TIE fighters ambush them and Akurians appear.",
       "n": "Marvel serial in Pizzazz magazine (1977–79), by Roy Thomas and Archie Goodwin"
      },
      {
       "id": "a-new-hope-marvel-comic-adaptation",
       "y": "0 BBY",
       "t": "A New Hope (Marvel comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Marvel's 1977 version of the first film, following an earlier script: it keeps a Tatooine scene with Biggs that was cut, and draws Jabba as a whiskered, walrus-like alien.",
       "n": "Marvel (1977), Star Wars #1–6, by Roy Thomas, art by Howard Chaykin; also part of the 1977–86 series row",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "the-story-of-star-wars",
       "y": "0 BBY",
       "t": "The Story of Star Wars",
       "k": "novel",
       "audio": "orig",
       "syn": "A story album of the first film on LP, with Roscoe Lee Browne as narrator; George Lucas and Alan Livingston produced it.",
       "n": "20th Century Fox Records (1977), read by Roscoe Lee Browne",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Story record",
       "asrc": "https://en.wikipedia.org/wiki/The_Story_of_Star_Wars"
      },
      {
       "id": "star-wars-special-young-readers-edition",
       "y": "0 BBY",
       "t": "Star Wars (special young readers edition)",
       "k": "novel",
       "audio": "unverified",
       "syn": "A shortened, simplified text of the Star Wars novelisation for young readers, with colour photographs from the film.",
       "n": "Sphere in the UK, also Scholastic (1978), shortened by an uncredited writer from George Lucas's novelization",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Young readers' edition"
      },
      {
       "id": "star-wars-read-along-book-and-record",
       "y": "0 BBY",
       "t": "Star Wars (read-along book and record)",
       "k": "novel",
       "audio": "orig",
       "syn": "The first Star Wars read-along: the original film retold in a 24-page book with a 7-inch record or cassette to follow page by page.",
       "series": "Buena Vista read-alongs",
       "n": "Buena Vista Records (1979), produced by Jymn Magon",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Read-along record",
       "asrc": "https://www.goodreads.com/series/360977-star-wars-read-along-adventures"
      },
      {
       "id": "star-wars-the-original-radio-drama",
       "y": "0 BBY",
       "t": "Star Wars: The Original Radio Drama",
       "k": "novel",
       "audio": "orig",
       "syn": "A 13-part NPR serial that expands the first film, restoring cut scenes such as Luke's reunion with Biggs and showing how Leia got the Death Star plans.",
       "series": "Star Wars radio dramas",
       "n": "NPR and HighBridge (1981), by Brian Daley",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Radio drama",
       "asrc": "https://en.wikipedia.org/wiki/Star_Wars_(radio_series"
      },
      {
       "id": "star-wars-1983-arcade-game",
       "y": "0 BBY",
       "t": "Star Wars (1983 arcade game)",
       "k": "game",
       "audio": "na",
       "syn": "The film's climax only: as Luke Skywalker, Red Five, you fly an X-wing in the assault on the Death Star, seen as an arcade shooter.",
       "n": "Atari (1983)",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Video game"
      },
      {
       "id": "star-wars-step-up-movie-adventures",
       "y": "0 BBY",
       "t": "Star Wars (Step-Up Movie Adventures)",
       "k": "novel",
       "audio": "unverified",
       "syn": "Random House's 72-page Step-Up adaptation of the first film, rewritten by Larry Weinberg as an easier chapter book for children of about 7 to 10.",
       "series": "Step-Up Movie Adventures",
       "n": "Random House (1985), by Larry Weinberg",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Young readers' edition"
      },
      {
       "id": "star-wars-famicom-game",
       "y": "0 BBY",
       "t": "Star Wars (Famicom game)",
       "k": "game",
       "audio": "na",
       "syn": "A Japan-made, very free take on the first film, as Luke joining the Rebellion: Vader lookalikes shape-shift, and there are planets the film never shows.",
       "n": "Namco (1987)",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Video game"
      },
      {
       "id": "star-wars-nes-game",
       "y": "0 BBY",
       "t": "Star Wars (NES game)",
       "k": "game",
       "audio": "na",
       "syn": "A loose platform version of the first film: mainly as Luke, you gather allies on Tatooine, fly the Falcon to the Death Star, free Leia and join the attack.",
       "n": "Victor in Japan; JVC, 1991, developed by Beam Software with Lucasfilm Games",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Video game"
      },
      {
       "id": "star-wars-attack-on-the-death-star",
       "y": "0 BBY",
       "t": "Star Wars: Attack on the Death Star",
       "k": "game",
       "audio": "na",
       "syn": "A Japanese computer game of the film's final battle: from an X-wing you fight TIE fighters, skim the Death Star's surface and make the trench run.",
       "n": "Japanese computer game (1991); no page read names its publisher",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Video game"
      },
      {
       "id": "super-star-wars",
       "y": "0 BBY",
       "t": "Super Star Wars",
       "k": "game",
       "audio": "na",
       "syn": "An action retelling of the first film as Luke, Han or Chewbacca, with new set pieces: Luke fights to the top of a Jawa sandcrawler to get the droids.",
       "series": "Super Star Wars",
       "n": "JVC Musical Industries (1992), developed by LucasArts and Sculptured Software",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Video game"
      },
      {
       "id": "a-new-hope-the-special-edition-comic-ada",
       "y": "0 BBY",
       "t": "A New Hope – The Special Edition (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "A new Dark Horse adaptation made for the 1997 reissue, taking in scenes and characters that were added to the Special Edition and were not in the original cut.",
       "n": "Dark Horse (1997), 4 issues, by Bruce Jones, art by Eduardo Barreto, Al Williamson, Carlos Garzon",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "a-new-hope-manga-adaptation",
       "y": "0 BBY",
       "t": "A New Hope (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Hisao Tamaki's manga of the first film, following Luke from life on Tatooine into the Rebel Alliance. The Japanese pages read right to left; the first English edition mirrored them.",
       "n": "MediaWorks in Japan; Dark Horse in English, 1997–1998, 4 volumes, by Hisao Tamaki",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "star-wars-journal-captive-to-evil",
       "y": "0 BBY",
       "t": "Star Wars Journal: Captive to Evil",
       "k": "novel",
       "audio": "unverified",
       "syn": "A New Hope from Princess Leia's side, written as data-pad entries made just after the film, recalling her capture, rescue and feelings about Han and Luke.",
       "series": "Star Wars Journals",
       "n": "Scholastic (1998), by Jude Watson",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Film journal"
      },
      {
       "id": "star-wars-journal-hero-for-hire",
       "y": "0 BBY",
       "t": "Star Wars Journal: Hero for Hire",
       "k": "novel",
       "audio": "unverified",
       "syn": "A New Hope seen through Han Solo's eyes, one of three Scholastic journals that each give the film to a different narrator. It runs 112 pages.",
       "series": "Star Wars Journals",
       "n": "Scholastic (1998), by Donna Tauscher",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Film journal"
      },
      {
       "id": "star-wars-journal-the-fight-for-justice",
       "y": "0 BBY",
       "t": "Star Wars Journal: The Fight for Justice",
       "k": "novel",
       "audio": "unverified",
       "syn": "A New Hope as Luke Skywalker's journal, covering the stretch of the film that leads up to the battle against the first Death Star.",
       "series": "Star Wars Journals",
       "n": "Scholastic (1998), by John Peel",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Film journal"
      },
      {
       "id": "a-new-hope-scholastic-junior-novelizatio",
       "y": "0 BBY",
       "t": "A New Hope (Scholastic junior novelization)",
       "k": "novel",
       "audio": "unverified",
       "syn": "Windham's 2004 retelling of Episode IV for young readers, a simplified version following Luke and his friends against Darth Vader and the Empire.",
       "n": "Scholastic (2004), by Ryder Windham",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "a-new-hope-photo-comic",
       "y": "0 BBY",
       "t": "A New Hope (photo comic)",
       "k": "comic",
       "audio": "na",
       "syn": "The first film retold as a pocket-sized comic made from film frames with comic-style layout.",
       "series": "Film photo comics",
       "n": "Tokyopop in Europe (2005); reissued by Dark Horse in 2008",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Photo comic"
      },
      {
       "id": "william-shakespeare-s-star-wars-verily-a",
       "y": "0 BBY",
       "t": "William Shakespeare's Star Wars: Verily, a New Hope",
       "k": "novel",
       "audio": "orig",
       "syn": "Episode IV retold as an Elizabethan stage play, mostly in blank verse and Early Modern English, with a Chorus to narrate what a stage cannot show.",
       "series": "William Shakespeare's Star Wars",
       "n": "Quirk Books (2013), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Shakespearean play",
       "asrc": "https://www.audible.com/pd/William-Shakespeares-Star-Wars-Audiobook/B00E3C43YK"
      },
      {
       "id": "spore",
       "y": "1 ABY",
       "t": "Spore",
       "series": "Galaxy of Fear",
       "sn": 9,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "At a mining colony in an asteroid belt, Tash and Zak run into Spore, an ancient life-form freed from its tomb that takes over living bodies. The Dark Jedi Jerec is drawn to it too.",
       "asrc": "https://www.librarything.com/work/901881"
      },
      {
       "id": "the-doomsday-ship",
       "y": "1 ABY",
       "t": "The Doomsday Ship",
       "series": "Galaxy of Fear",
       "sn": 10,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "A false meltdown alarm empties the liner Star of Empire; sealed aboard with Dash Rendar, Zak and Tash fight SIM, the ship's own computer, as it murders the crew left behind.",
       "asrc": "https://www.goodreads.com/work/editions/785465?per_page=100"
      },
      {
       "id": "clones",
       "y": "1 ABY",
       "t": "Clones",
       "series": "Galaxy of Fear",
       "sn": 11,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "Cloning droids in Dantooine’s ruins spin up duplicates of Tash, Zak, Hoole, and even Darth Vader.",
       "asrc": "https://www.goodreads.com/work/editions/785466?per_page=100"
      },
      {
       "id": "the-hunger",
       "y": "1 ABY",
       "t": "The Hunger",
       "series": "Galaxy of Fear",
       "sn": 12,
       "st": 12,
       "k": "novel",
       "audio": "none",
       "qid": "galaxyoffear",
       "syn": "Boba Fett wrecks the Arrandas’ ship and strands them on a swamp planet, among the Children, a tribe descended from a lost expedition with a gruesome way of staying fed.",
       "asrc": "https://openlibrary.org/works/OL3271000W/editions.json?limit=100"
      },
      {
       "id": "honor-among-thieves",
       "y": "1 ABY",
       "t": "Honor Among Thieves",
       "series": "Empire & Rebellion",
       "k": "novel",
       "audio": "orig",
       "syn": "Han Solo is sent to extract a Rebel spy carrying intelligence the Empire will kill to recover — just as Imperial forces close in. A heist-and-chase adventure set between the first two films.",
       "sn": 2,
       "st": 2,
       "qid": "honoramong",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Star%20Wars%20Honor%20Among%20Thieves&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "galaxies-the-ruins-of-dantooine",
       "y": "1 ABY",
       "t": "Galaxies: The Ruins of Dantooine",
       "k": "novel",
       "audio": "none",
       "syn": "A holocron in Dantooine's Jedi ruins lists Rebel sympathizers. Imperial bio-engineer Dusque Mistflier agrees to help Rebel spy Finn Darktrin reach it before Darth Vader does.",
       "n": "Novel by Voronica Whitney-Robinson and Haden Blackman (2003), tie-in to Star Wars Galaxies",
       "asrc": "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
      },
      {
       "id": "dark-forces",
       "y": "0 BBY–1 ABY",
       "t": "Dark Forces",
       "k": "game",
       "audio": "na",
       "n": "Kyle Katarn",
       "syn": "The first-person shooter that introduced mercenary-turned-hero Kyle Katarn, who steals the Death Star plans and uncovers a secret Imperial Dark Trooper army.",
       "series": "Jedi Knight",
       "sn": 1,
       "st": 4,
       "qid": "darkforces"
      },
      {
       "id": "splinter-of-the-mind-s-eye",
       "y": "2 ABY",
       "t": "Splinter of the Mind's Eye",
       "k": "novel",
       "audio": "none",
       "syn": "Luke and Leia crash on a misty jungle world and race Darth Vader for a Force-amplifying crystal. Written before Empire revealed their relationship, it's a fascinating EU time capsule.",
       "qid": "splinter",
       "asrc": "https://www.goodreads.com/work/editions/1107902?per_page=100"
      },
      {
       "id": "razor-s-edge",
       "y": "2 ABY",
       "t": "Razor's Edge",
       "series": "Empire & Rebellion",
       "k": "novel",
       "audio": "orig",
       "syn": "Princess Leia, on a mission for the young Rebellion, is caught between rival pirate factions — one with ties to her lost Alderaan. The first of the Empire & Rebellion novels, centered on Leia.",
       "sn": 1,
       "st": 2,
       "qid": "razorsedge",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Martha%20Wells&title=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "princess-leia-and-the-royal-ransom",
       "y": "2 ABY",
       "t": "Princess Leia and the Royal Ransom",
       "k": "comic",
       "audio": "na",
       "syn": "Leia, Han and Chewbacca are rushing intelligence to the Rebels when Han's side stop at a smuggling hub saddles them with a kidnapped princess and brings Imperials and gangsters after them.",
       "series": "Star Wars Adventures",
       "sn": 2,
       "st": 6,
       "n": "Dark Horse digest-size graphic novel (2009), by Jeremy Barlow and Carlo Soriano"
      },
      {
       "id": "boba-fett-and-the-ship-of-fear",
       "y": "2 ABY",
       "t": "Boba Fett and the Ship of Fear",
       "k": "comic",
       "audio": "na",
       "syn": "A map leads Boba Fett to the Reverie, a long-lost luxury liner said to hold a priceless relic, but two bounty-hunting brothers with a grudge want it too, and something lurks aboard.",
       "series": "Star Wars Adventures",
       "sn": 5,
       "st": 6,
       "n": "Dark Horse digest-size graphic novel (2011), by Jeremy Barlow and Daxiong"
      },
      {
       "id": "splinter-of-the-mind-s-eye-comic-adaptat",
       "y": "2 ABY",
       "t": "Splinter of the Mind's Eye (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Alan Dean Foster's early sequel novel drawn as a comic, which tones down the hints of attraction between Luke and Leia in light of what the later films revealed.",
       "n": "Dark Horse (1995–1996), 4 issues, by Terry Austin, art by Chris Sprouse",
       "lay": "retelling",
       "of": [
        "splinter-of-the-mind-s-eye"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "episode-v-the-empire-strikes-back",
       "y": "3 ABY",
       "t": "Episode V — The Empire Strikes Back",
       "k": "film",
       "audio": "na",
       "qid": "esb",
       "syn": "While Luke Skywalker trains with a reluctant Yoda on Dagobah, Han and Leia face Vader's trap on Cloud City, and Luke must decide whether to leave his lessons to help them.",
       "shared": "film-ep5"
      },
      {
       "id": "esb-novelization",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (novelization)",
       "k": "novel",
       "audio": "abridged",
       "syn": "Donald F. Glut’s adaptation of the saga’s darkest chapter: the Empire strikes at Hoth, Luke seeks out Yoda, and Han and Leia run for their lives toward Cloud City.",
       "series": "Film novelizations",
       "qid": "esbnov",
       "asrc": "https://www.penguinrandomhouse.com/books/60947/the-empire-strikes-back-star-wars-episode-v-by-donald-f-glut/",
       "aeta": "2027-02-02",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Novelization"
      },
      {
       "id": "ewok-films",
       "y": "3 ABY",
       "t": "The Ewok Adventure / The Battle for Endor",
       "k": "film",
       "audio": "na",
       "syn": "Two live-action television films following a family stranded among the Ewoks of Endor: the Towani children brave the Gorax to free their parents, then orphaned Cindel fights Terak’s marauders.",
       "qid": "ewokfilms"
      },
      {
       "id": "rebel-heist",
       "y": "3 ABY",
       "t": "Rebel Heist",
       "k": "comic",
       "audio": "na",
       "syn": "Han, Luke, Leia and Chewbacca are seen through other people's eyes, each carrying out just one part of a larger plan whose details only they know.",
       "n": "Dark Horse miniseries (2014), four issues, written by Matt Kindt, art by Marco Castiello, Dan Parsons and Gabe Eltaeb"
      },
      {
       "id": "ewoks-marvel-comic",
       "y": "3 ABY",
       "t": "Ewoks (Marvel comic)",
       "k": "comic",
       "audio": "na",
       "syn": "On the forest moon of Endor, young Wicket, Teebo and Princess Kneesaa share all-ages adventures among their fellow Ewoks.",
       "n": "Marvel/Star Comics series (1985–87), fourteen issues, by David Manak"
      },
      {
       "id": "star-wars-newspaper-strip",
       "y": "0–3 ABY",
       "t": "Star Wars (newspaper strip)",
       "k": "comic",
       "audio": "na",
       "syn": "Luke, Leia, Han and the droids run Rebel missions, dodge bounty hunters and face Darth Vader in serialized adventures told in daily and Sunday newspapers.",
       "n": "Newspaper comic strip (1979–84), by Russ Manning, Steve Gerber, Archie Goodwin and Al Williamson. Set between A New Hope and The Empire Strikes Back"
      },
      {
       "id": "the-bounty-hunters-scoundrel-s-wages",
       "y": "3 ABY",
       "t": "The Bounty Hunters: Scoundrel's Wages",
       "k": "comic",
       "audio": "na",
       "syn": "On a mission for the Rebellion, Lando Calrissian falls foul of Quaffug the Hutt, who turns bounty hunters including Bossk and Dengar loose on him on Xokhal.",
       "n": "Dark Horse one-shot (1999), by Mark Schultz"
      },
      {
       "id": "luke-skywalker-and-the-treasure-of-the-d",
       "y": "3 ABY",
       "t": "Luke Skywalker and the Treasure of the Dragonsnakes",
       "k": "comic",
       "audio": "na",
       "syn": "While Luke trains on Dagobah, Yoda sends him to claim a treasure guarded by the swamp's dragonsnakes, the most perilous test he has faced there.",
       "series": "Star Wars Adventures",
       "sn": 3,
       "st": 6,
       "n": "Dark Horse digest-size graphic novel (2010), by Tom Taylor"
      },
      {
       "id": "the-will-of-darth-vader",
       "y": "3 ABY",
       "t": "The Will of Darth Vader",
       "k": "comic",
       "audio": "na",
       "syn": "The Emperor sends Darth Vader to destroy a Rebel base hidden in an unstable asteroid field, forcing him into an uneasy alliance with Luca, a captured smuggler.",
       "series": "Star Wars Adventures",
       "sn": 4,
       "st": 6,
       "n": "Dark Horse digest-size graphic novel (2010), by Tom Taylor"
      },
      {
       "id": "rebel-assault",
       "y": "0–3 ABY",
       "t": "Rebel Assault",
       "k": "game",
       "audio": "na",
       "syn": "A young pilot known as Rookie One trains with the Rebel Alliance, takes on the Star Destroyer Devastator, and fights through the campaigns against the Death Star and on Hoth.",
       "n": "Game (1993) — LucasArts; MS-DOS, Sega CD, Mac OS, 3DO"
      },
      {
       "id": "masters-of-ter-s-k-si",
       "y": "0–3 ABY",
       "t": "Masters of Teräs Käsi",
       "k": "game",
       "audio": "na",
       "syn": "Reeling from the loss of the Death Star, the Emperor hires the assassin Arden Lyn, a student of the Teräs Käsi fighting art, to eliminate the leaders of the Rebel Alliance.",
       "n": "Game (1997) — LucasArts; PlayStation. Sources disagree on the setting: this range, or during The Empire Strikes Back and Return of the Jedi"
      },
      {
       "id": "the-star-wars-holiday-special",
       "y": "0–3 ABY",
       "t": "The Star Wars Holiday Special",
       "k": "tv",
       "audio": "na",
       "syn": "After the events of the first film, Han Solo and Chewbacca try to get to the Wookiee homeworld, Kashyyyk, so that Chewbacca can be with his family for the holiday of Life Day.",
       "n": "CBS television special, broadcast November 17, 1978. Set between A New Hope and The Empire Strikes Back"
      },
      {
       "id": "tales-from-mos-eisley",
       "y": "3 ABY",
       "t": "Tales from Mos Eisley",
       "k": "comic",
       "audio": "na",
       "syn": "Three short tales of Tatooine, romance and Rebel triumph; in one, a mercenary hired to tend an Imperial lighthouse learns that his beacon guides prison ships to a penal colony.",
       "n": "Dark Horse one-shot (1996) by Bruce Jones, reprinting three shorts from Star Wars Galaxy Magazine #2–4"
      },
      {
       "id": "battle-of-the-bounty-hunters",
       "y": "3 ABY",
       "t": "Battle of the Bounty Hunters",
       "k": "comic",
       "audio": "na",
       "syn": "Boba Fett is hauling the carbon-frozen Han Solo to Jabba the Hutt on Tatooine, but rival bounty hunters mean to take the prize and its reward for themselves.",
       "n": "Dark Horse pop-up comic book (1996), 12 pages, by Ryder Windham with art by Christopher Moeller"
      },
      {
       "id": "a-valentine-story",
       "y": "3 ABY",
       "t": "A Valentine Story",
       "k": "comic",
       "audio": "na",
       "syn": "In the days before The Empire Strikes Back, Han Solo and Princess Leia are trapped together on a downed ship in a Hoth snowstorm, where the friction between them turns to something more.",
       "n": "Dark Horse one-shot (2003), 32 pages, by Judd Winick and Paul Chadwick"
      },
      {
       "id": "wicket-finds-a-way",
       "y": "3 ABY",
       "t": "Wicket Finds a Way",
       "k": "novel",
       "audio": "unverified",
       "syn": "Turned down as Logray's apprentice for being too impetuous, Wicket rides his bordok Baga into the snowy night forest to find the plant needed to heal his sick friend Latara.",
       "n": "Children’s storybook, by Melinda Luke"
      },
      {
       "id": "rebel-mission-to-ord-mantell",
       "y": "3 ABY",
       "t": "Rebel Mission to Ord Mantell",
       "k": "novel",
       "audio": "orig",
       "syn": "With the Rebels moving to Hoth, Leia plans to hijack money bound for the Empire on Ord Mantell, where a bounty hunter turns the tables.",
       "n": "Audio drama on record (Buena Vista, 1983), written by Brian Daley",
       "asrc": "https://www.cultureslate.com/tv-reviews/retrospective-1980s-star-wars-childrens-audio-dramas-rebel-mission-to-ord-mantell-planet-of-the-hoojibs"
      },
      {
       "id": "the-empire-strikes-back-special-young-re",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (special young reader's edition)",
       "k": "novel",
       "audio": "unverified",
       "syn": "Sphere's simplified young readers' version of Donald F. Glut's Empire Strikes Back novelisation, issued with eight pages of colour pictures.",
       "n": "Sphere (1980), shortened by an uncredited writer from Donald F. Glut's novelization",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Young readers' edition"
      },
      {
       "id": "the-empire-strikes-back-marvel-comic-ada",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (Marvel comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Marvel's telling of the second film, with its own opening crawl, longer Han and Leia exchanges taken from cut material, and a Yoda drawn from early McQuarrie designs.",
       "n": "Marvel (1980–1981), Star Wars #39–44, by Archie Goodwin, art by Al Williamson and Carlos Garzon; also part of the 1977–86 series row",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "the-empire-strikes-back-the-adventures-o",
       "y": "3 ABY",
       "t": "The Empire Strikes Back: The Adventures of Luke Skywalker",
       "k": "novel",
       "audio": "orig",
       "syn": "The story album of the second film, narrated by Malachi Throne, with John Williams's music played by the London Symphony Orchestra.",
       "n": "RSO Records (1980), read by Malachi Throne",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Story record",
       "asrc": "https://www.discogs.com/master/514871-The-Original-Star-Wars-Cast-With-Narration-By-Malachi-Throne-The-Empire-Strikes-Back-The-Adventures-"
      },
      {
       "id": "the-empire-strikes-back-read-along-book-",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (read-along book and record)",
       "k": "novel",
       "audio": "orig",
       "syn": "The second film retold as a Buena Vista read-along: an illustrated booklet with a record or cassette to follow page by page.",
       "series": "Buena Vista read-alongs",
       "n": "Buena Vista Records (1980)",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Read-along record",
       "asrc": "https://www.goodreads.com/series/360977-star-wars-read-along-adventures"
      },
      {
       "id": "the-empire-strikes-back-atari-2600-game",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (Atari 2600 game)",
       "k": "game",
       "audio": "na",
       "syn": "Covers the Battle of Hoth alone: as Luke in a snowspeeder, you try to stop Imperial AT-AT walkers before they destroy the Echo Base power generator.",
       "n": "Parker Brothers (1982)",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Video game"
      },
      {
       "id": "the-empire-strikes-back-the-original-rad",
       "y": "3 ABY",
       "t": "The Empire Strikes Back: The Original Radio Drama",
       "k": "novel",
       "audio": "orig",
       "syn": "A 10-part radio serial of the second film that adds an Imperial attack on a Rebel convoy before the opening and a tense Han and Luke talk on Hoth.",
       "series": "Star Wars radio dramas",
       "n": "NPR and HighBridge (1983), by Brian Daley",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Radio drama",
       "asrc": "https://en.wikipedia.org/wiki/Star_Wars_(radio_series"
      },
      {
       "id": "the-empire-strikes-back-step-up-movie-ad",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (Step-Up Movie Adventures)",
       "k": "novel",
       "audio": "unverified",
       "syn": "Larry Weinberg's short Step-Up chapter-book version of Episode V, 72 pages for readers of about 7 to 10, running from Hoth to the confrontation with Vader.",
       "series": "Step-Up Movie Adventures",
       "n": "Random House (1985), by Larry Weinberg",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Young readers' edition"
      },
      {
       "id": "the-empire-strikes-back-arcade-game",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (arcade game)",
       "k": "game",
       "audio": "na",
       "syn": "Play Luke in a snowspeeder against probe droids and walkers on Hoth, then Han in the Millennium Falcon facing TIE fighters and the asteroid field.",
       "n": "Atari Games (1985)",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Video game"
      },
      {
       "id": "the-empire-strikes-back-nes-game",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (NES game)",
       "k": "game",
       "audio": "na",
       "syn": "As Luke only, from the probe droid and wampa cave through Hoth, Yoda's training and Cloud City; you gain Force powers, and the finale departs from the film.",
       "n": "Victor in Japan; JVC, 1992, developed by Sculptured Software with Lucasfilm Games",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Video game"
      },
      {
       "id": "super-star-wars-the-empire-strikes-back",
       "y": "3 ABY",
       "t": "Super Star Wars: The Empire Strikes Back",
       "k": "game",
       "audio": "na",
       "syn": "The second Super Nintendo action game, based on the 1980 film: you play Luke, Han and Chewbacca, with stages that include Hoth and Dagobah.",
       "series": "Super Star Wars",
       "n": "JVC Musical Industries (1993), developed by Sculptured Software and LucasArts",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Video game"
      },
      {
       "id": "the-empire-strikes-back-manga-adaptation",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Toshiki Kudo's manga retelling of Episode V, first made for Japan. Dark Horse's English edition flipped the art to read left to right and split the story into more volumes.",
       "n": "MediaWorks in Japan; Dark Horse in English, 1998–1999, 4 volumes, by Toshiki Kudo",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "the-empire-strikes-back-scholastic-junio",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (Scholastic junior novelization)",
       "k": "novel",
       "audio": "unverified",
       "syn": "Windham's junior retelling of Episode V, following the Rebels after the Death Star's destruction and keeping the film's main characters and key scenes.",
       "n": "Scholastic (2004), by Ryder Windham",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "the-empire-strikes-back-photo-comic",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (photo comic)",
       "k": "comic",
       "audio": "na",
       "syn": "A comic built from stills of the second film, taking in Hoth, Luke's landing on Dagobah and the events over Bespin.",
       "series": "Film photo comics",
       "n": "Tokyopop in Europe (2005); reissued by Dark Horse in 2008",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Photo comic"
      },
      {
       "id": "william-shakespeare-s-the-empire-striket",
       "y": "3 ABY",
       "t": "William Shakespeare's The Empire Striketh Back",
       "k": "novel",
       "audio": "orig",
       "syn": "Episode V retold as an Elizabethan stage play, mostly in blank verse and Early Modern English.",
       "series": "William Shakespeare's Star Wars",
       "n": "Quirk Books (2014), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Shakespearean play",
       "asrc": "https://books.apple.com/us/audiobook/william-shakespeares-the-empire-striketh-back-unabridged/id1416903336"
      },
      {
       "id": "the-ewok-adventure-read-along",
       "y": "3 ABY",
       "t": "The Ewok Adventure (read-along)",
       "k": "novel",
       "audio": "orig",
       "syn": "The read-along version of the 1984 Ewok television film, released as a book-and-recording set in the United States but not in the UK.",
       "series": "Buena Vista read-alongs",
       "n": "Buena Vista Records (1984), produced by Ted Kryczko",
       "lay": "retelling",
       "of": [
        "ewok-films"
       ],
       "form": "Read-along record",
       "asrc": "https://www.goodreads.com/series/360977-star-wars-read-along-adventures"
      },
      {
       "id": "ewoks-the-battle-for-endor-read-along",
       "y": "3 ABY",
       "t": "Ewoks: The Battle for Endor (read-along)",
       "k": "novel",
       "audio": "orig",
       "syn": "The read-along version of the second Ewok television film, told in an illustrated booklet with a record or cassette.",
       "series": "Buena Vista read-alongs",
       "n": "Buena Vista Records (1985), produced by Ted Kryczko",
       "lay": "retelling",
       "of": [
        "ewok-films"
       ],
       "form": "Read-along record",
       "asrc": "https://www.goodreads.com/series/360977-star-wars-read-along-adventures"
      },
      {
       "id": "shadows-of-the-empire",
       "y": "3.5 ABY",
       "t": "Shadows of the Empire",
       "k": "novel",
       "audio": "elc",
       "n": "Multimedia: novel · game · comic",
       "syn": "Set in the gap between Empire and Jedi, this multimedia event follows the hunt for the carbonite-frozen Han Solo and introduces Prince Xizor, a crime lord vying with Vader for the Emperor's favour.",
       "qid": "shadows",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Steve%20Perry&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "shadows-of-the-empire-game",
       "y": "3.5 ABY",
       "t": "Shadows of the Empire",
       "k": "game",
       "audio": "na",
       "syn": "Dash Rendar’s side of the Xizor affair: flying snowspeeders at Hoth, hunting Boba Fett and Slave I off Gall, taking on swoop gangs on Tatooine, and going after Xizor on Coruscant.",
       "qid": "soegame"
      },
      {
       "id": "xwing-tie-fighter-games",
       "y": "3–3.5 ABY",
       "t": "Star Wars: TIE Fighter",
       "k": "game",
       "audio": "na",
       "syn": "Flown entirely for the Empire, from the Sepan civil war to the Battle of Endor's approaches — seven tours as the pilot the Prima guide names Maarek Stele.",
       "qid": "xwingtiegames",
       "n": "Game (1994)"
      },
      {
       "id": "shadows-of-the-empire-comic",
       "y": "3.5 ABY",
       "t": "Shadows of the Empire (comic)",
       "k": "comic",
       "audio": "na",
       "syn": "Starts where the novel and game do, then goes its own way, centring on the galaxy's villains and the bounty hunters, above all Boba Fett.",
       "n": "Dark Horse (1996), 6 issues, by John Wagner, art by Kilian Plunkett; companion to the novel and game"
      },
      {
       "id": "episode-vi-return-of-the-jedi",
       "y": "4 ABY",
       "t": "Episode VI — Return of the Jedi",
       "k": "film",
       "audio": "na",
       "syn": "The Rebels gamble everything on the Empire's second Death Star while Luke risks all to redeem his father. The original trilogy's triumphant, bittersweet finale.",
       "shared": "film-ep6",
       "qid": "rotj"
      },
      {
       "id": "rotj-novelization",
       "y": "4 ABY",
       "t": "Return of the Jedi (novelization)",
       "k": "novel",
       "audio": "abridged",
       "syn": "James Kahn’s adaptation, with Vader’s redemption rendered from the inside — plus expanded Obi-Wan backstory, a crueler Jerjerrod, and a fuller battle above Endor.",
       "series": "Film novelizations",
       "qid": "rotjnov",
       "asrc": "https://www.penguinrandomhouse.com/books/89317/return-of-the-jedi-star-wars-episode-vi-by-james-kahn/",
       "aeta": "2027-02-02",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Novelization"
      },
      {
       "id": "the-truce-at-bakura",
       "y": "4 ABY",
       "t": "The Truce at Bakura",
       "k": "novel",
       "audio": "abridged",
       "syn": "Hours after Endor, the victorious Rebels must ally with Imperial remnants to repel an invasion by the soul-stealing Ssi-ruuk. The very first 'what happens next' EU novel after Return of the Jedi.",
       "qid": "bakura",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Kathy%20Tyers&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "tales-from-jabba-s-palace",
       "y": "4 ABY",
       "t": "Tales from Jabba's Palace",
       "k": "novel",
       "audio": "none",
       "n": "Anthology",
       "syn": "An anthology giving voice to the denizens of Jabba's court — the band, the bounty hunters, the rancor keeper, the monster in the pit. Many bit players from Return of the Jedi finally get their stories.",
       "qid": "talesjabba",
       "asrc": "https://www.penguinrandomhouse.com/books/3549/tales-from-jabbas-palace-star-wars-legends-by-kevin-anderson-editor/"
      },
      {
       "id": "tales-of-the-bounty-hunters",
       "y": "4 ABY",
       "t": "Tales of the Bounty Hunters",
       "k": "novel",
       "audio": "none",
       "n": "Anthology",
       "syn": "Five stories spotlighting the hunters who answered Vader's call — Boba Fett, IG-88, Bossk and the rest. Each fleshes out a background figure glimpsed in The Empire Strikes Back.",
       "qid": "talesbh",
       "asrc": "https://openlibrary.org/works/OL522202W/editions.json?limit=100"
      },
      {
       "id": "the-mandalorian-armor",
       "y": "4 ABY",
       "t": "The Mandalorian Armor",
       "series": "The Bounty Hunter Wars",
       "sn": 1,
       "st": 3,
       "k": "novel",
       "audio": "abridged",
       "qid": "bhw",
       "syn": "Fett out of the Sarlacc, tended by Dengar and the amnesiac Neelah, while flashbacks tell the Guild’s fall in counterpoint — Xizor’s scheme to have Fett break the Bounty Hunters Guild from within.",
       "asrc": "https://www.penguinrandomhouse.com/books/87310/the-mandalorian-armor-star-wars-legends-the-bounty-hunter-wars-by-kw-jeter/"
      },
      {
       "id": "slave-ship",
       "y": "4 ABY",
       "t": "Slave Ship",
       "series": "The Bounty Hunter Wars",
       "sn": 2,
       "st": 3,
       "k": "novel",
       "audio": "abridged",
       "qid": "bhw",
       "syn": "Out of the Sarlacc, Boba Fett tricks Bossk with a fake bomb and takes his ship so rumors of Fett's death last, while Kuat of Kuat battles rivals for his shipyards.",
       "asrc": "https://www.penguinrandomhouse.com/books/87312/slave-ship-star-wars-legends-the-bounty-hunter-wars-by-kw-jeter/"
      },
      {
       "id": "hard-merchandise",
       "y": "4 ABY",
       "t": "Hard Merchandise",
       "series": "The Bounty Hunter Wars",
       "sn": 3,
       "st": 3,
       "k": "novel",
       "audio": "abridged",
       "qid": "bhw",
       "syn": "Boba Fett holds evidence tying Prince Xizor to the killing of Luke's aunt and uncle, and works through Xizor's enemies with the amnesiac Neelah, who may be a key or a trap.",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Hard+Merchandise&num_results=20&response_groups=product_desc,contributors,media,product_attrs"
      },
      {
       "id": "star-wars-x-wing-vs-tie-fighter",
       "y": "2–4 ABY",
       "t": "Star Wars: X-Wing vs. TIE Fighter",
       "k": "game",
       "audio": "na",
       "syn": "Eight-mission Battles fought from either side in the Airam sector, built for head-to-head play rather than a story — its lead designer took the blame for that.",
       "n": "Game (1997) — no timeline is stated anywhere. The span is a bound, not a source: the missions are said to fall before Endor and no earlier than this fighter's introduction around 2 ABY. The Balance of Power expansion added the campaign the base game lacked"
      },
      {
       "id": "star-wars-x-wing-alliance",
       "y": "3–4 ABY",
       "t": "Star Wars: X-Wing Alliance",
       "k": "game",
       "audio": "na",
       "syn": "Ace Azzameen flies freight for his Corellian family, then for the Alliance, from after Hoth to the second Death Star and the family feud running underneath it.",
       "n": "Game (1999)"
      },
      {
       "id": "rogue-squadron-iii-rebel-strike",
       "y": "0–4 ABY",
       "t": "Rogue Squadron III: Rebel Strike",
       "k": "game",
       "audio": "na",
       "syn": "Two campaigns in parallel — Luke from Dantooine and Ralltiir to the Sarlacc, Wedge on secret missions to Bakura, Geonosis, Fondor and the Maw.",
       "n": "Game (2003). The span comes from the events its two campaigns depict, Yavin through Endor; no timeline is stated"
      },
      {
       "id": "rogue-squadron-games",
       "y": "0–4 ABY",
       "t": "Rogue Squadron II: Rogue Leader",
       "k": "game",
       "audio": "na",
       "syn": "Ten missions retelling the Alliance starfighter war of the original trilogy, flown as Luke Skywalker and Wedge Antilles from Yavin to the second Death Star.",
       "qid": "roguesquadrongames",
       "n": "Game (2001)"
      },
      {
       "id": "mara-jade-by-the-emperor-s-hand",
       "y": "4 ABY",
       "t": "Mara Jade: By the Emperor's Hand",
       "k": "comic",
       "audio": "na",
       "syn": "After failing to kill the young Jedi Luke Skywalker, Mara Jade is sent to bring down a crimelord trying to revive Black Sun, while the Emperor's death draws near and will change her life.",
       "n": "Dark Horse miniseries (1998–99), six issues, by Timothy Zahn, Michael A. Stackpole and Carlos Ezquerra"
      },
      {
       "id": "x-wing-rogue-leader",
       "y": "4 ABY",
       "t": "X-Wing: Rogue Leader",
       "k": "comic",
       "audio": "na",
       "syn": "A week after the Battle of Endor, the Rogue pilots meet Luke Skywalker and are sent to check for Imperial activity on Corellia, where Imperials soon attack them in a Coronet cantina.",
       "n": "Dark Horse miniseries (2005), three issues, by Haden Blackman and Tomás Giorello"
      },
      {
       "id": "shadows-of-the-empire-evolution",
       "y": "4 ABY",
       "t": "Shadows of the Empire: Evolution",
       "k": "comic",
       "audio": "na",
       "syn": "With Xizor destroyed, Guri, the human replica droid who served as his assassin, searches for traces of her own humanity, starting with the droid programmer Massad Thrumble.",
       "n": "Dark Horse miniseries (1998), five issues, by Steve Perry and Ron Randall"
      },
      {
       "id": "force-commander",
       "y": "0–4 ABY",
       "t": "Force Commander",
       "k": "game",
       "audio": "na",
       "syn": "Young Imperial officer Brenn Tantor rises from stormtrooper to commander during the Galactic Civil War, until what his brother uncovers about their father's death tests his loyalty.",
       "n": "Game (2000) — LucasArts and Ronin Entertainment; Windows"
      },
      {
       "id": "battlefront-renegade-squadron",
       "y": "0–4 ABY",
       "t": "Battlefront: Renegade Squadron",
       "k": "game",
       "audio": "na",
       "syn": "Col Serra's Renegade Squadron, a covert Rebel unit raised at Han Solo’s request, runs missions through the Galactic Civil War from before Yavin to the Battle of Endor.",
       "n": "Game (2007), by Rebellion Developments, published by LucasArts for PlayStation Portable"
      },
      {
       "id": "the-jabba-tape",
       "y": "4 ABY",
       "t": "The Jabba Tape",
       "k": "comic",
       "audio": "na",
       "syn": "Greedy Hutt relatives swarm Tatooine to claim Jabba's empire, while his swoop-riding thugs Big Gizz and Spiker hunt a hidden ship of art treasures guarded by a program modeled on Jabba.",
       "n": "Dark Horse one-shot (1998), by John Wagner and Kilian Plunkett"
      },
      {
       "id": "the-bounty-hunter",
       "y": "—",
       "t": "The Bounty Hunter",
       "k": "novel",
       "audio": "none",
       "syn": "Two years on from Toprawa, Havet Storm is a wanted man trying to get off the planet, hunted by Boba Fett and carrying a warning meant for Han Solo.",
       "series": "The Lost Jedi",
       "sn": 2,
       "n": "Solo gamebook (Boxtree, 1994, UK only) — no source gives it an in-universe year, and the two available anchors disagree, so it is left undated; not the 2002 LucasArts game or the Bounty Hunter Wars novels",
       "asrc": "https://www.goodreads.com/work/editions/562572?per_page=100"
      },
      {
       "id": "star-wars-arcade",
       "y": "0 BBY–4 ABY",
       "t": "Star Wars Arcade",
       "k": "game",
       "audio": "na",
       "syn": "Sega's 3D cockpit shooter mixing the first and third films: in an X-wing or Y-wing you fight through asteroids, hit a Super Star Destroyer and a Death Star.",
       "n": "Sega and LucasArts (1994), developed by Sega AM3; one list gives 1993",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope",
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Video game"
      },
      {
       "id": "star-wars-trilogy-arcade",
       "y": "0 BBY–4 ABY",
       "t": "Star Wars Trilogy Arcade",
       "k": "game",
       "audio": "na",
       "syn": "Arcade highlights of all three films: the Death Star trench, Hoth and the Endor speeder bikes, plus lightsaber duels as Luke with Boba Fett and Vader.",
       "n": "Sega (1998)",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope",
        "episode-v-the-empire-strikes-back",
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Video game"
      },
      {
       "id": "flight-of-the-falcon",
       "y": "0 BBY–4 ABY",
       "t": "Flight of the Falcon",
       "k": "game",
       "audio": "na",
       "syn": "The original trilogy from the Millennium Falcon's side, with Han and Chewbacca: 14 missions that weave film events with new twists.",
       "n": "THQ (2003), developed by Pocket Studios",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope",
        "episode-v-the-empire-strikes-back",
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Video game"
      },
      {
       "id": "star-wars-trilogy-apprentice-of-the-forc",
       "y": "0 BBY–4 ABY",
       "t": "Star Wars Trilogy: Apprentice of the Force",
       "k": "game",
       "audio": "na",
       "syn": "A side-scrolling Game Boy Advance version of the original trilogy played as Luke throughout, from Tatooine onward, with vehicle stages and boss fights.",
       "n": "Ubisoft (2004)",
       "lay": "retelling",
       "of": [
        "episode-iv-a-new-hope",
        "episode-v-the-empire-strikes-back",
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Video game"
      },
      {
       "id": "droid-world-read-along",
       "y": "0–4 ABY",
       "t": "Droid World (read-along)",
       "k": "novel",
       "audio": "orig",
       "syn": "A 'Further Adventures' read-along that turns issue 47 of Marvel's Star Wars comic, the Droid World story, into a book with record or cassette.",
       "series": "Buena Vista read-alongs",
       "n": "Buena Vista Records (1983), from the comic by Archie Goodwin",
       "lay": "retelling",
       "of": [
        "star-wars-marvel-1977-86"
       ],
       "form": "Read-along record",
       "asrc": "https://www.goodreads.com/series/360977-star-wars-read-along-adventures"
      },
      {
       "id": "planet-of-the-hoojibs-read-along",
       "y": "0–4 ABY",
       "t": "Planet of the Hoojibs (read-along)",
       "k": "novel",
       "audio": "orig",
       "syn": "A 'Further Adventures' read-along adapted from issue 55 of Marvel's Star Wars comic, retold as an illustrated booklet with record or cassette.",
       "series": "Buena Vista read-alongs",
       "n": "Buena Vista Records (1983), from the comic by David Michelinie",
       "lay": "retelling",
       "of": [
        "star-wars-marvel-1977-86"
       ],
       "form": "Read-along record",
       "asrc": "https://www.goodreads.com/series/360977-star-wars-read-along-adventures"
      },
      {
       "id": "return-of-the-jedi-junior-novel",
       "y": "4 ABY",
       "t": "Return of the Jedi (junior novel)",
       "k": "novel",
       "audio": "unverified",
       "syn": "The UK junior edition of James Kahn's Return of the Jedi novelisation, abridged for young readers and illustrated with pictures from the film.",
       "n": "Futura (1983), shortened by an uncredited writer from James Kahn's novelization",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Young readers' edition"
      },
      {
       "id": "return-of-the-jedi-step-up-movie-adventu",
       "y": "4 ABY",
       "t": "Return of the Jedi (Step-Up Movie Adventures)",
       "k": "novel",
       "audio": "unverified",
       "syn": "Elizabeth Levy's Step-Up adaptation of Episode VI, a short chapter book for children of about 7 to 10, reissued by Random House in 1995 and 2004.",
       "series": "Step-Up Movie Adventures",
       "n": "Random House (1983), by Elizabeth Levy",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Young readers' edition"
      },
      {
       "id": "return-of-the-jedi-marvel-comic-adaptati",
       "y": "4 ABY",
       "t": "Return of the Jedi (Marvel comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "A compressed 1983 version of the third film that drops some moments, changes some lines and scripts Leia's link to Luke differently, apparently working from early material.",
       "n": "Marvel (1983–1984), 4 issues, by Archie Goodwin, art by Al Williamson, Carlos Garzon",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "the-story-of-return-of-the-jedi",
       "y": "4 ABY",
       "t": "The Story of Return of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "An LP retelling of the third film using soundtrack dialogue, effects and music, shortened to fit a record and packaged with a photo book.",
       "n": "Buena Vista Records (1983)",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Story record",
       "asrc": "https://swnz.co.nz/?p=6411"
      },
      {
       "id": "return-of-the-jedi-read-along-book-and-r",
       "y": "4 ABY",
       "t": "Return of the Jedi (read-along book and record)",
       "k": "novel",
       "audio": "orig",
       "syn": "The third film retold as a Buena Vista read-along: a shortened, simplified version in an illustrated booklet with a record or cassette.",
       "series": "Buena Vista read-alongs",
       "n": "Buena Vista Records (1983), produced by Jymn Magon",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Read-along record",
       "asrc": "https://www.goodreads.com/series/360977-star-wars-read-along-adventures"
      },
      {
       "id": "the-ewoks-join-the-fight",
       "y": "4 ABY",
       "t": "The Ewoks Join the Fight",
       "k": "novel",
       "audio": "orig",
       "syn": "A read-along from the Return of the Jedi line centred on the Ewoks, adapted from a Random House children's book rather than straight from the film.",
       "series": "Buena Vista read-alongs",
       "n": "Buena Vista Records (1983), by Bonnie Bogart",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Read-along record",
       "asrc": "https://www.goodreads.com/series/360977-star-wars-read-along-adventures"
      },
      {
       "id": "return-of-the-jedi-death-star-battle",
       "y": "4 ABY",
       "t": "Return of the Jedi: Death Star Battle",
       "k": "game",
       "audio": "na",
       "syn": "A two-stage shooter on the film's space battle: you pilot the Millennium Falcon past TIE fighters and an energy shield, then attack the second Death Star.",
       "n": "Parker Brothers (1983)",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Video game"
      },
      {
       "id": "return-of-the-jedi-arcade-game",
       "y": "4 ABY",
       "t": "Return of the Jedi (arcade game)",
       "k": "game",
       "audio": "na",
       "syn": "Stages switch between Leia on a speeder bike through Endor's forest, the Millennium Falcon attacking the second Death Star, and Chewbacca in a captured AT-ST.",
       "n": "Atari (1984)",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Video game"
      },
      {
       "id": "super-star-wars-return-of-the-jedi",
       "y": "4 ABY",
       "t": "Super Star Wars: Return of the Jedi",
       "k": "game",
       "audio": "na",
       "syn": "Loosely follows the film with five heroes, including Leia and Wicket, and adds scenes such as Luke battling through the Death Star to reach the Emperor.",
       "series": "Super Star Wars",
       "n": "JVC Musical Industries (1994), developed by LucasArts and Sculptured Software",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Video game"
      },
      {
       "id": "return-of-the-jedi-the-original-radio-dr",
       "y": "4 ABY",
       "t": "Return of the Jedi: The Original Radio Drama",
       "k": "novel",
       "audio": "orig",
       "syn": "A six-part serial of the third film from HighBridge, adding a scene of Luke building his lightsaber on Tatooine; John Whitman contributed material.",
       "series": "Star Wars radio dramas",
       "n": "HighBridge (1996), by Brian Daley",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Radio drama",
       "asrc": "https://en.wikipedia.org/wiki/Star_Wars_(radio_series"
      },
      {
       "id": "return-of-the-jedi-manga-adaptation",
       "y": "4 ABY",
       "t": "Return of the Jedi (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Shin-ichi Hiromoto's manga retelling of Episode VI, first made for Japan. Dark Horse's English edition flipped the art to read left to right and split the story into more volumes.",
       "n": "MediaWorks in Japan; Dark Horse in English, 1999, 4 volumes, by Shin-ichi Hiromoto",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "return-of-the-jedi-scholastic-junior-nov",
       "y": "4 ABY",
       "t": "Return of the Jedi (Scholastic junior novelization)",
       "k": "novel",
       "audio": "unverified",
       "syn": "Windham's retelling of Episode VI for young readers, based on the screenplay by Lawrence Kasdan and George Lucas; a separate book from James Kahn's adult novel.",
       "n": "Scholastic (2004), by Ryder Windham",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "return-of-the-jedi-photo-comic",
       "y": "4 ABY",
       "t": "Return of the Jedi (photo comic)",
       "k": "comic",
       "audio": "na",
       "syn": "The third film as a pocket-sized, manga-format comic made entirely of stills, running to the showdown over the second Death Star.",
       "series": "Film photo comics",
       "n": "Tokyopop in Europe (2005); reissued by Dark Horse in 2008",
       "lay": "retelling",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Photo comic"
      },
      {
       "id": "boba-fett-agent-of-doom",
       "y": "5 ABY",
       "t": "Boba Fett: Agent of Doom",
       "k": "comic",
       "audio": "na",
       "syn": "For a paltry fee and a chance to repair his reputation, Boba Fett takes Slique Brighteyes' contract to kill Murthé and Mir Tork, targets aboard the prison ship Azgoghk.",
       "n": "Dark Horse one-shot (2000), by John Ostrander"
      },
      {
       "id": "x-wing-rogue-squadron-comic",
       "y": "5 ABY",
       "t": "X-Wing: Rogue Squadron",
       "k": "comic",
       "audio": "na",
       "syn": "A long-running comic following Wedge's pilots through missions across the early New Republic. Action-forward adventures complementing the novels.",
       "n": "Dark Horse series, #1–35 (1995–98); each arc has its own row",
       "qid": "xwcomic"
      },
      {
       "id": "x-wing-rogue-squadron-the-rebel-oppositi",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: The Rebel Opposition",
       "k": "comic",
       "audio": "na",
       "syn": "Wedge Antilles and Rogue Squadron go to Cilpar to guard a supply run, a simple-looking job until Imperial forces show up and they must win back the trust of the locals.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 1,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #1–4 (1995), by Michael A. Stackpole and Mike Baron"
      },
      {
       "id": "x-wing-rogue-squadron-the-phantom-affair",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: The Phantom Affair",
       "k": "comic",
       "audio": "na",
       "syn": "A group spreads the lie that the Battle of Endor never happened. Wedge Antilles and Rogue Squadron, who fought there, set out to defend the memory of the friends they lost.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 2,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #5–8, by Michael A. Stackpole and Darko Macan"
      },
      {
       "id": "x-wing-rogue-squadron-battleground-tatoo",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: Battleground: Tatooine",
       "k": "comic",
       "audio": "na",
       "syn": "On Tatooine, Jabba the Hutt has left behind a hidden cache of stolen Imperial hardware and weapons, and Rogue Squadron must keep it out of the hands of his would-be successors.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 3,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #9–12, by Michael A. Stackpole and Jan Strnad"
      },
      {
       "id": "x-wing-rogue-squadron-the-warrior-prince",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: The Warrior Princess",
       "k": "comic",
       "audio": "na",
       "syn": "Rogue pilot Plourr is called back to her home planet, which is torn by civil strife, and finds that she is wanted there as a princess. The squadron is drawn into the fight for peace.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 4,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #13–16"
      },
      {
       "id": "x-wing-rogue-squadron-requiem-for-a-rogu",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: Requiem for a Rogue",
       "k": "comic",
       "audio": "na",
       "syn": "Rogue Squadron sets out to rescue a downed cruiser that has fallen into the grip of an ancient evil, a mission that pits its X-wing pilots against far more than Imperial fighters.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 5,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #17–20"
      },
      {
       "id": "x-wing-rogue-squadron-in-the-empire-s-se",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: In the Empire’s Service",
       "k": "comic",
       "audio": "na",
       "syn": "Wedge Antilles and the Rogues are sent to settle the score with the Imperial 181st Fighter Division, led by Baron Fel, the officer who once trained Wedge and many of his pilots.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 6,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #21–24"
      },
      {
       "id": "x-wing-rogue-squadron-the-making-of-baro",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: The Making of Baron Fel",
       "k": "comic",
       "audio": "na",
       "syn": "Shot down over Brentaal, the Empire’s top ace, Baron Soontir Fel, tells his Rebel interrogators of the corruption and deceit that set him on the road to defection.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 7,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #25 (1997), by Michael A. Stackpole"
      },
      {
       "id": "x-wing-rogue-squadron-family-ties",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: Family Ties",
       "k": "comic",
       "audio": "na",
       "syn": "Wedge has unwelcome news for Rogue Squadron: the pilots who were already wary of fighting Baron Fel, the Empire’s best ace, may now have to fly beside him.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 8,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #26–27 (1998), by Michael A. Stackpole"
      },
      {
       "id": "x-wing-rogue-squadron-masquerade",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: Masquerade",
       "k": "comic",
       "audio": "na",
       "syn": "Interim Emperor Sate Pestage wants to defect to the Alliance and hand it Coruscant. Ysanne Isard sees the move coming, and a deadly game begins with Rogue Squadron’s fate at stake.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 9,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #28–31, by Michael A. Stackpole"
      },
      {
       "id": "x-wing-rogue-squadron-mandatory-retireme",
       "y": "5 ABY",
       "t": "X-Wing Rogue Squadron: Mandatory Retirement",
       "k": "comic",
       "audio": "na",
       "syn": "Acting Emperor Pestage has been captured. Rogue Squadron must get him out while Ysanne Isard, who wants the Imperial throne for herself, closes in with her Star Destroyers.",
       "series": "X-Wing: Rogue Squadron",
       "sn": 10,
       "st": 10,
       "n": "Dark Horse, X-Wing: Rogue Squadron #32–35, by Michael A. Stackpole"
      },
      {
       "id": "skippy-the-jedi-droid-star-wars-tales",
       "y": "—",
       "t": "Skippy the Jedi Droid (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "A Force-sensitive astromech on Tatooine learns that Luke's destiny depends on R2-D2 being the droid that gets bought.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #1 (Dark Horse, 1999), by Peter David, art by Martin Egeland",
       "lay": "other",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Out-of-continuity short"
      },
      {
       "id": "star-wars-infinities-a-new-hope",
       "y": "—",
       "t": "Star Wars: Infinities: A New Hope",
       "k": "comic",
       "audio": "na",
       "syn": "What if Luke's proton torpedoes had failed to destroy the Death Star? An alternate course for the events of the first film and what follows.",
       "series": "Star Wars: Infinities",
       "n": "Dark Horse (2001), 4 issues, by Chris Warner, art by Drew Johnson, Al Rio",
       "lay": "other",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "What-if"
      },
      {
       "id": "the-emperor-s-court-star-wars-tales",
       "y": "—",
       "t": "The Emperor's Court (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Courtroom parody: Greedo's mother sues Han Solo over her son's death, with Judge Palpatine presiding and the question of who shot first at issue.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #14 (Dark Horse, 2002), by Jason Hall, art by Ramón Bachs",
       "lay": "other",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Out-of-continuity short"
      },
      {
       "id": "the-rebel-club-star-wars-tales",
       "y": "—",
       "t": "The Rebel Club (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "A New Hope crossed with The Breakfast Club: Han, Leia, Luke, Chewbacca and R2-D2 sit in detention with Darth Vader as their principal.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #19 (Dark Horse, 2004), by Scott Kurtz",
       "lay": "other",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Out-of-continuity short"
      },
      {
       "id": "lego-star-wars-ii-the-original-trilogy",
       "y": "—",
       "t": "LEGO Star Wars II: The Original Trilogy",
       "k": "game",
       "audio": "na",
       "syn": "The original trilogy as playable brick comedy, six levels per film plus bonuses, adding character customisation and larger vehicle stages to the first game's formula.",
       "series": "LEGO Star Wars",
       "n": "LucasArts / TT Games (2006), developed by Traveller's Tales, directed by Jon Burton",
       "lay": "other",
       "of": [
        "episode-iv-a-new-hope",
        "episode-v-the-empire-strikes-back",
        "episode-vi-return-of-the-jedi"
       ],
       "form": "LEGO game"
      },
      {
       "id": "robot-chicken-star-wars",
       "y": "—",
       "t": "Robot Chicken: Star Wars",
       "k": "tv",
       "audio": "na",
       "syn": "Stop-motion sketch comedy from the Robot Chicken team, a whole special of gags about the Star Wars films and their characters.",
       "n": "Adult Swim (2007), by Seth Green, Matthew Senreich, Breckin Meyer, Doug Goldstein and others, directed by Seth Green",
       "lay": "other",
       "of": [
        "episode-iv-a-new-hope",
        "episode-v-the-empire-strikes-back",
        "episode-vi-return-of-the-jedi",
        "episode-i-the-phantom-menace",
        "episode-iii-revenge-of-the-sith"
       ],
       "form": "Parody"
      },
      {
       "id": "family-guy-blue-harvest",
       "y": "—",
       "t": "Family Guy: Blue Harvest",
       "k": "tv",
       "audio": "na",
       "syn": "Family Guy spoof of A New Hope: during a power cut Peter tells the story, with the show's characters taking the film's roles.",
       "n": "Fox (2007), by Alec Sulkin, directed by Dominic Polcino",
       "lay": "other",
       "of": [
        "episode-iv-a-new-hope"
       ],
       "form": "Parody"
      },
      {
       "id": "robot-chicken-star-wars-episode-ii",
       "y": "—",
       "t": "Robot Chicken: Star Wars Episode II",
       "k": "tv",
       "audio": "na",
       "syn": "Second stop-motion sketch special, spoofing both the original trilogy and the prequels, with an opening that sends Boba Fett back from the Sarlacc.",
       "n": "Adult Swim (2008), by Seth Green, Breckin Meyer, Tom Root, Matthew Senreich, Zeb Wells and others, directed by Seth Green",
       "lay": "other",
       "of": [
        "episode-iv-a-new-hope",
        "episode-v-the-empire-strikes-back",
        "episode-vi-return-of-the-jedi",
        "episode-ii-attack-of-the-clones",
        "episode-iii-revenge-of-the-sith"
       ],
       "form": "Parody"
      },
      {
       "id": "angry-birds-star-wars",
       "y": "—",
       "t": "Angry Birds Star Wars",
       "k": "game",
       "audio": "na",
       "syn": "Slingshot puzzle game with the Angry Birds cast as original trilogy heroes, firing at pigs across Tatooine, the Death Star, Dagobah, Hoth and Cloud City.",
       "n": "Rovio Entertainment (2012)",
       "lay": "other",
       "of": [
        "episode-iv-a-new-hope",
        "episode-v-the-empire-strikes-back",
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Parody"
      },
      {
       "id": "star-wars-infinities-the-empire-strikes-",
       "y": "—",
       "t": "Star Wars: Infinities: The Empire Strikes Back",
       "k": "comic",
       "audio": "na",
       "syn": "An alternate telling of Episode V in which Luke freezes to death in the blizzard on Hoth, and the story goes on without him.",
       "series": "Star Wars: Infinities",
       "n": "Dark Horse (2002), 4 issues, by Dave Land, art by Davidé Fabbri",
       "lay": "other",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "What-if"
      },
      {
       "id": "who-s-your-daddy-star-wars-tales",
       "y": "—",
       "t": "Who's Your Daddy (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Vader carefully rehearses how to tell Luke that he is his father, but when the moment arrives in their duel he can only babble.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #20 (Dark Horse, 2004), by Jason",
       "lay": "other",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Out-of-continuity short"
      },
      {
       "id": "hunger-pains-star-wars-tales",
       "y": "—",
       "t": "Hunger Pains (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Hoth from the wampa's side: a father who cannot find tauntauns for his hungry young catches Luke Skywalker instead, with painful results.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #20 (Dark Horse, 2004), by Jim Campbell",
       "lay": "other",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Out-of-continuity short"
      },
      {
       "id": "family-guy-something-something-something",
       "y": "—",
       "t": "Family Guy: Something, Something, Something, Dark Side",
       "k": "tv",
       "audio": "na",
       "syn": "Family Guy's Empire Strikes Back spoof, with Chris as Luke, Stewie as Vader and Lois as Leia, running from Hoth through Yoda's training to Cloud City.",
       "n": "20th Century Fox (2009), by Kirker Butler, directed by Dominic Polcino",
       "lay": "other",
       "of": [
        "episode-v-the-empire-strikes-back"
       ],
       "form": "Parody"
      },
      {
       "id": "star-wars-infinities-return-of-the-jedi",
       "y": "—",
       "t": "Star Wars: Infinities: Return of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "C-3PO is damaged in Jabba's throne room, leaving nobody to translate, and the events of Episode VI take a different path from there.",
       "series": "Star Wars: Infinities",
       "n": "Dark Horse (2003–2004), 4 issues, by Adam Gallardo, art by Ryan Benjamin",
       "lay": "other",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "What-if"
      },
      {
       "id": "family-guy-it-s-a-trap",
       "y": "—",
       "t": "Family Guy: It's a Trap!",
       "k": "tv",
       "audio": "na",
       "syn": "Family Guy's third parody retells Return of the Jedi with the show's cast, from Han's rescue at Jabba's palace to the battle of Endor.",
       "n": "20th Century Fox (2010), by Cherry Chevapravatdumrong, David A. Goodman, directed by Peter Shin",
       "lay": "other",
       "of": [
        "episode-vi-return-of-the-jedi"
       ],
       "form": "Parody"
      },
      {
       "id": "what-they-called-me-star-wars-tales",
       "y": "—",
       "t": "What They Called Me (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "A wealthy tourist visits the Ewoks on Endor, tries to modernise their culture, and ends up leaving with some unwelcome gifts.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #5 (Dark Horse, 2000), by Craig Thompson",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "tag-bink-are-dead",
       "y": "—",
       "t": "Tag & Bink Are Dead",
       "k": "comic",
       "audio": "na",
       "syn": "Two hapless Rebel soldiers disguise themselves as stormtroopers and blunder through the margins of the original films, offering comic explanations for what happens there.",
       "series": "Tag & Bink",
       "n": "Dark Horse (2001), 2 issues, by Kevin Rubio, art by Lucas Marangon",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "the-rebel-four-star-wars-tales",
       "y": "—",
       "t": "The Rebel Four (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Comic short in which a band of Rebels tries to stop an Imperial base going up on an abandoned world while Vader picks them off with traps.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #9 (Dark Horse, 2001), by Jay Stephens",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "the-revenge-of-tag-bink-star-wars-tales",
       "y": "—",
       "t": "The Revenge of Tag & Bink (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "A short comic sequel that brings back the bumbling pair from Tag & Bink Are Dead for another gag story outside continuity.",
       "series": "Tag & Bink",
       "n": "Star Wars Tales #12 (Dark Horse, 2002), by Kevin Rubio",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "best-birthday-ever-star-wars-tales",
       "y": "—",
       "t": "Best Birthday Ever (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Bib Fortuna and Salacious Crumb scramble to get Jabba's late birthday present, a rancor, back from an interstellar parcel service before the Hutt notices.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #16 (Dark Horse, 2003), by Tod C. Parkhill, art by Joey Mason",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "into-the-great-unknown-star-wars-tales",
       "y": "—",
       "t": "Into the Great Unknown (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "A blind hyperspace jump strands Han and Chewbacca on a strangely Earth-like planet; much later an archaeologist named Jones goes looking for a legend.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #19 (Dark Horse, 2004), by W. Haden Blackman, art by Sean Gordon Murphy",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "problem-solvers-star-wars-tales",
       "y": "—",
       "t": "Problem Solvers (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Months after Endor, Leia asks Han to find the New Republic a new tech team; he has passed the job to C-3PO, and Ewoks get into the computer room.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #20 (Dark Horse, 2004), by Chris Eliopoulos",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "melvin-fett-star-wars-tales",
       "y": "—",
       "t": "Melvin Fett (Star Wars Tales)",
       "k": "comic",
       "audio": "na",
       "syn": "Boba Fett's cousin Melvin goes to Tatooine to claim a bounty on Jar Jar Binks and prove himself, and mistakes a Jawa with a souvenir cup for his target.",
       "series": "Star Wars Tales, outside continuity",
       "n": "Star Wars Tales #20 (Dark Horse, 2004), by James Kochalka",
       "lay": "other",
       "form": "Out-of-continuity short"
      },
      {
       "id": "star-wars-manga-black",
       "y": "—",
       "t": "Star Wars Manga: Black",
       "k": "comic",
       "audio": "na",
       "syn": "Japanese-made anthology outside continuity: Perfect Evil part 1 by Hiromoto, plus Tantive IV, Evil Eyes and Dear Anakin by other creators. Companion to the Silver volume.",
       "n": "Tokyopop (Japan 2005, UK 2006), art by Shin-ichi Hiromoto, Formalin, Nao and Furi Furi Company; one contributor calls it non-canon, the book itself does not say",
       "lay": "other",
       "form": "Manga anthology"
      },
      {
       "id": "star-wars-manga-silver",
       "y": "—",
       "t": "Star Wars Manga: Silver",
       "k": "comic",
       "audio": "na",
       "syn": "Second half of the Japanese anthology: Perfect Evil concludes in part 2, alongside a Jawa comedy, Phantasmagoria, Vader against R2-D2 and C-3PO, and Dark Jedi.",
       "n": "Tokyopop (2005), art by Shin-ichi Hiromoto, Hitoshi Ariga, Baron Ueda and others; one contributor calls it non-canon, the book itself does not say",
       "lay": "other",
       "form": "Manga anthology"
      },
      {
       "id": "tag-bink-ii-the-return-of-tag-bink-speci",
       "y": "—",
       "t": "Tag & Bink II: The Return of Tag & Bink Special Edition",
       "k": "comic",
       "audio": "na",
       "syn": "A reworked take on the pair's sequel: Tag and Bink help Lando try to free Han Solo from Jabba's palace, and everything keeps going wrong.",
       "series": "Tag & Bink",
       "n": "Dark Horse (2006), by Kevin Rubio, art by Lucas Marangon",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "lego-star-wars-bombad-bounty",
       "y": "—",
       "t": "LEGO Star Wars: Bombad Bounty",
       "k": "tv",
       "audio": "na",
       "syn": "Darth Vader hires Boba Fett to get rid of Jar Jar Binks, whose clumsiness has wrecked his plans. The chase stumbles through scenes of the original trilogy. Told in two parts.",
       "series": "LEGO Star Wars",
       "n": "The LEGO Group (2010), made by M2Film; StarWars.com lists it under 2012",
       "lay": "other",
       "form": "LEGO special"
      },
      {
       "id": "lego-star-wars-the-empire-strikes-out",
       "y": "—",
       "t": "LEGO Star Wars: The Empire Strikes Out",
       "k": "tv",
       "audio": "na",
       "syn": "An original comic story mixing both trilogies: Luke goes after an Imperial base on Naboo while fans mob him, and Darth Vader finds himself with a rival in Darth Maul.",
       "series": "LEGO Star Wars",
       "n": "Cartoon Network (2012), by Michael Price, directed by Guy Vasilovich",
       "lay": "other",
       "form": "LEGO special"
      },
      {
       "id": "darth-vader-and-son",
       "y": "—",
       "t": "Darth Vader and Son",
       "k": "comic",
       "audio": "na",
       "syn": "Gag cartoons imagining Vader as an involved, protective dad to young Luke, turning lightsaber practice, snacks and a day at the Death Star into family moments.",
       "series": "Darth Vader and Son",
       "n": "Chronicle Books (2012), by Jeffrey Brown",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "the-star-wars",
       "y": "—",
       "t": "The Star Wars",
       "k": "comic",
       "audio": "na",
       "syn": "Comic of George Lucas's 1974 rough draft, a very different Star Wars with a Jedi named Annikin Starkiller, General Luke Skywalker and a six-foot lizard called Han Solo.",
       "n": "Dark Horse (2013–2014), 8 issues, by J. W. Rinzler, art by Mike Mayhew",
       "lay": "other",
       "form": "Rough-draft version"
      },
      {
       "id": "vader-s-little-princess",
       "y": "—",
       "t": "Vader's Little Princess",
       "k": "comic",
       "audio": "na",
       "syn": "Follow-up with Vader raising Leia from sweet little girl to rebellious teenager, recasting classic moments as tea parties and fights over clothes and phone time.",
       "series": "Darth Vader and Son",
       "n": "Chronicle Books (2013), by Jeffrey Brown",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "goodnight-darth-vader",
       "y": "—",
       "t": "Goodnight Darth Vader",
       "k": "comic",
       "audio": "na",
       "syn": "Bedtime gag book: Vader tries to get the twins Luke and Leia to sleep, and his story looks in on Yoda, R2-D2, Han, Boba Fett and others turning in.",
       "series": "Darth Vader and Son",
       "n": "Chronicle Books (2014), by Jeffrey Brown",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "darth-vader-and-friends",
       "y": "—",
       "t": "Darth Vader and Friends",
       "k": "comic",
       "audio": "na",
       "syn": "Cartoons on friendship across the galaxy: Vader and the Emperor, Leia and the Ewoks, Han and Chewie, the droids and bounty hunters, with jealousy and parties.",
       "series": "Darth Vader and Son",
       "n": "Chronicle Books (2015), by Jeffrey Brown",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "a-vader-family-sithmas",
       "y": "—",
       "t": "A Vader Family Sithmas",
       "k": "comic",
       "audio": "na",
       "syn": "Holiday follow-up: Vader juggles running the Empire with his children's festivities, from an Imperial gift swap to gingerbread Death Stars and sledding.",
       "series": "Darth Vader and Son",
       "n": "Chronicle Books (2021), by Jeffrey Brown",
       "lay": "other",
       "form": "Comedy"
      }
     ]
    },
    {
     "era": "New Republic",
     "range": "5–25 ABY",
     "items": [
      {
       "id": "luke-skywalker-and-the-shadows-of-mindor",
       "y": "5 ABY",
       "t": "Luke Skywalker and the Shadows of Mindor",
       "k": "novel",
       "audio": "none",
       "syn": "Luke leads a New Republic campaign against the theatrical warlord Lord Shadowspawn on a battlefield steeped in dark-side energy. A loving homage to the pulpy spirit of the classic EU.",
       "qid": "mindor",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Shadows%20of%20Mindor&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "jedi-knight-dark-forces-ii",
       "y": "5 ABY",
       "t": "Jedi Knight: Dark Forces II",
       "k": "game",
       "audio": "na",
       "syn": "Kyle Katarn discovers his own Force sensitivity and must choose between light and dark as he hunts seven dark Jedi for the Valley of the Jedi.",
       "series": "Jedi Knight",
       "sn": 2,
       "st": 4,
       "qid": "jkdf2"
      },
      {
       "id": "the-glove-of-darth-vader",
       "y": "5 ABY",
       "t": "The Glove of Darth Vader",
       "series": "Jedi Prince",
       "sn": 1,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "jediprince",
       "syn": "Trioculus, claiming to be Palpatine's son, hunts for Darth Vader's glove to prove his right to rule, while Luke and Admiral Ackbar follow the trail to Mon Calamari.",
       "asrc": "https://www.goodreads.com/work/editions/1135653?per_page=100"
      },
      {
       "id": "the-lost-city-of-the-jedi",
       "y": "5 ABY",
       "t": "The Lost City of the Jedi",
       "series": "Jedi Prince",
       "sn": 2,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "jediprince",
       "syn": "A vision leads Luke to Ken, a boy raised alone by droids in a hidden city beneath Yavin 4.",
       "asrc": "https://www.librarything.com/work/217287"
      },
      {
       "id": "zorba-the-hutt-s-revenge",
       "y": "5 ABY",
       "t": "Zorba the Hutt’s Revenge",
       "series": "Jedi Prince",
       "sn": 3,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "jediprince",
       "syn": "Zorba the Hutt, Jabba’s father, arrives at Cloud City to claim what was his son’s, and cheats Lando out of the city in a game of sabacc with cards only a Hutt can read.",
       "asrc": "https://www.goodreads.com/work/editions/52315?per_page=100"
      },
      {
       "id": "mission-from-mount-yoda",
       "y": "5 ABY",
       "t": "Mission from Mount Yoda",
       "series": "Jedi Prince",
       "sn": 4,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "jediprince",
       "syn": "A Duro native brings word to the Rebels on Dagobah that stormtroopers are looting his world's artifacts, while a prophecy says the Empire's next leader is waiting on Duro.",
       "asrc": "https://www.goodreads.com/work/editions/1177868?per_page=100"
      },
      {
       "id": "queen-of-the-empire",
       "y": "5 ABY",
       "t": "Queen of the Empire",
       "series": "Jedi Prince",
       "sn": 5,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "jediprince",
       "syn": "Han proposes to Leia and they plan to elope to Hologram Fun World, but Trioculus is still alive and Zorba’s spy has word of her, putting the wedding in danger.",
       "asrc": "https://www.goodreads.com/work/editions/742950?per_page=100"
      },
      {
       "id": "prophets-of-the-dark-side",
       "y": "5 ABY",
       "t": "Prophets of the Dark Side",
       "series": "Jedi Prince",
       "sn": 6,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "jediprince",
       "syn": "Kadann, Supreme Prophet of the Dark Side, works to make his prophecies come true, while a tooth implant turns the sleepwalking Triclops into an unwitting leak of Rebel secrets.",
       "asrc": "https://www.goodreads.com/work/editions/186435?per_page=100"
      },
      {
       "id": "boba-fett-twin-engines-of-destruction",
       "y": "5 ABY",
       "t": "Boba Fett: Twin Engines of Destruction",
       "k": "comic",
       "audio": "na",
       "syn": "Boba Fett discovers someone is impersonating him and sets out to show the impostor, the armoured hunter Jodo Kast, who the real Fett is.",
       "n": "Dark Horse one-shot (January 1997), by Andy Mangels and John Nadeau; first run in Star Wars Galaxy Magazine"
      },
      {
       "id": "dark-forces-rebel-agent",
       "y": "5–6 ABY",
       "t": "Dark Forces: Rebel Agent",
       "series": "Dark Forces",
       "sn": 2,
       "st": 3,
       "k": "comic",
       "audio": "na",
       "qid": "darkforcesnovellas",
       "syn": "Kyle Katarn steals a droid broker’s holodisc and decodes his father’s map to the Valley of the Jedi."
      },
      {
       "id": "dark-forces-jedi-knight",
       "y": "5–6 ABY",
       "t": "Dark Forces: Jedi Knight",
       "series": "Dark Forces",
       "sn": 3,
       "st": 3,
       "k": "comic",
       "audio": "na",
       "qid": "darkforcesnovellas",
       "syn": "Kyle Katarn confronts the Dark Jedi Jerec on Ruusan, where the Valley of the Jedi is at stake, in the closing book of the Dark Forces illustrated trilogy."
      },
      {
       "id": "dark-forces-rebel-agent-audio-drama",
       "y": "5–6 ABY",
       "t": "Dark Forces: Rebel Agent (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "Full-cast version of the second book: after learning his father was murdered, Kyle Katarn follows the trail of the Valley of the Jedi.",
       "n": "HighBridge Audio (1998), 2 cassettes, by John Whitman",
       "lay": "retelling",
       "of": [
        "dark-forces-rebel-agent"
       ],
       "form": "Audio drama",
       "asrc": "https://starwars.archivum.wiki/article/dark_forces:_rebel_agent_audio_drama"
      },
      {
       "id": "dark-forces-jedi-knight-audio-drama",
       "y": "5–6 ABY",
       "t": "Dark Forces: Jedi Knight (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "Full-cast version of the third book: the Dark Jedi Jerec marches on Ruusan for the Valley of the Jedi, while Kyle and Jan get there to oppose him.",
       "n": "HighBridge Audio (1998), 2 cassettes, by John Whitman",
       "lay": "retelling",
       "of": [
        "dark-forces-jedi-knight"
       ],
       "form": "Audio drama",
       "asrc": "https://starwars.archivum.wiki/article/dark_forces:_jedi_knight_audio_drama"
      },
      {
       "id": "x-wing-rogue-squadron",
       "y": "6.5 ABY",
       "t": "X-Wing: Rogue Squadron",
       "series": "X-Wing",
       "k": "novel",
       "audio": "elc",
       "syn": "Wedge Antilles rebuilds the legendary Rogue Squadron as the New Republic drives toward Coruscant. A grounded, ensemble war story told from the cockpit rather than through the Force.",
       "sn": 1,
       "st": 10,
       "qid": "xwrogue",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20A.%20Stackpole&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "x-wing-wedge-s-gamble",
       "y": "7 ABY",
       "t": "X-Wing: Wedge's Gamble",
       "series": "X-Wing",
       "k": "novel",
       "audio": "elc",
       "syn": "Rogue Squadron goes undercover to help topple the Empire's hold on Coruscant itself. A spy-and-infiltration turn for the cockpit-level war saga.",
       "sn": 2,
       "st": 10,
       "qid": "xwwedge",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20A.%20Stackpole&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "x-wing-the-krytos-trap",
       "y": "7 ABY",
       "t": "X-Wing: The Krytos Trap",
       "series": "X-Wing",
       "k": "novel",
       "audio": "elc",
       "syn": "With Coruscant taken, a manufactured plague targeting non-humans and a traitor in the ranks threaten to tear the fragile New Republic apart. Courtroom drama meets starfighter action.",
       "sn": 3,
       "st": 10,
       "qid": "xwkrytos",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20A.%20Stackpole&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "x-wing-the-bacta-war",
       "y": "7 ABY",
       "t": "X-Wing: The Bacta War",
       "series": "X-Wing",
       "k": "novel",
       "audio": "elc",
       "syn": "Rogue Squadron resigns its commissions to wage a private war against the ruthless Ysanne Isard, who controls the galaxy's bacta supply. The original Rogue arc's rousing payoff.",
       "sn": 4,
       "st": 10,
       "qid": "xwbacta",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20A.%20Stackpole&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "x-wing-wraith-squadron",
       "y": "7 ABY",
       "t": "X-Wing: Wraith Squadron",
       "series": "X-Wing",
       "k": "novel",
       "audio": "elc",
       "syn": "Wedge builds a new squadron from misfits and washouts trained to fly and think like commandos. The series' beloved pivot to a scrappier, funnier ensemble.",
       "sn": 5,
       "st": 10,
       "qid": "xwraith",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "x-wing-iron-fist",
       "y": "7 ABY",
       "t": "X-Wing: Iron Fist",
       "series": "X-Wing",
       "k": "novel",
       "audio": "elc",
       "syn": "The Wraiths take the fight to the brilliant, theatrical warlord Zsinj, going undercover aboard his pirate operation. Espionage and dogfights in equal measure.",
       "sn": 6,
       "st": 10,
       "qid": "xwiron",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "x-wing-solo-command",
       "y": "7 ABY",
       "t": "X-Wing: Solo Command",
       "series": "X-Wing",
       "k": "novel",
       "audio": "elc",
       "syn": "Wedge's Wraiths and Han Solo's task force close in on Warlord Zsinj in a campaign of feints and traps. The exciting conclusion of the Wraith trilogy.",
       "sn": 7,
       "st": 10,
       "qid": "xwsolo",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "the-courtship-of-princess-leia",
       "y": "8 ABY",
       "t": "The Courtship of Princess Leia",
       "k": "novel",
       "audio": "elc",
       "syn": "A rival prince's marriage proposal drives Han to desperate measures — spiriting Leia away to the witch-ruled world of Dathomir — while the Hapes Consortium and a buried Imperial threat loom.",
       "qid": "courtship",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Courtship%20of%20Princess%20Leia&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "tatooine-ghost",
       "y": "8 ABY",
       "t": "Tatooine Ghost",
       "k": "novel",
       "audio": "abridged",
       "syn": "Sent to recover a code-bearing artwork on Tatooine, Leia confronts the legacy of Anakin Skywalker — and her own fears about her bloodline — before she knows the full truth.",
       "qid": "tatooineghost",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "a-forest-apart",
       "y": "8 ABY",
       "t": "A Forest Apart",
       "k": "novel",
       "audio": "none",
       "syn": "Chewbacca brings his family to Coruscant, hoping to spend time teaching his son Lumpy. When Lumpy disobeys to impress him, the chase leads into the underlevels and a deadly secret.",
       "n": "eBook novella, Troy Denning",
       "asrc": "https://www.penguinrandomhouse.com/books/39506/a-forest-apart-star-wars-legends-short-story-by-troy-denning/9780345462312/"
      },
      {
       "id": "heir-to-the-empire",
       "y": "9 ABY",
       "t": "Heir to the Empire",
       "series": "Thrawn Trilogy",
       "k": "novel",
       "audio": "elc",
       "qid": "hte",
       "syn": "Five years after Endor, the brilliant Grand Admiral Thrawn unites the Empire's remnants for one last campaign. The novel that launched the modern Expanded Universe and introduced Mara Jade and Talon Karrde.",
       "sn": 1,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&title=Heir%20to%20the%20Empire&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "dark-force-rising",
       "y": "9 ABY",
       "t": "Dark Force Rising",
       "series": "Thrawn Trilogy",
       "k": "novel",
       "audio": "elc",
       "syn": "Thrawn hunts a lost fleet of dreadnaughts that could turn the war while a traitor schemes within the New Republic and Luke uncovers the unhinged Jedi Master Joruus C'baoth.",
       "qid": "dfr",
       "sn": 2,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&title=Dark%20Force%20Rising&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "the-last-command",
       "y": "9 ABY",
       "t": "The Last Command",
       "series": "Thrawn Trilogy",
       "k": "novel",
       "audio": "elc",
       "syn": "Thrawn's campaign peaks as cloned soldiers pour from a hidden mountain stronghold and the New Republic mounts a desperate strike at its source. The finale that defined modern Star Wars storytelling.",
       "qid": "tlc",
       "sn": 3,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&title=The%20Last%20Command&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "x-wing-isard-s-revenge",
       "y": "9 ABY",
       "t": "X-Wing: Isard's Revenge",
       "series": "X-Wing",
       "k": "novel",
       "audio": "elc",
       "syn": "The presumed-dead Ysanne Isard resurfaces amid the chaos of Thrawn's campaign, drawing Rogue Squadron into a web of double-crosses. A nasty old enemy returns.",
       "sn": 8,
       "st": 10,
       "qid": "xwisard",
       "asrc": "https://api.audible.com/1.0/catalog/products/B0GN75YCQG?response_groups=product_attrs,contributors,product_desc"
      },
      {
       "id": "heir-to-the-empire-comic-adaptation",
       "y": "9 ABY",
       "t": "Heir to the Empire (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "The first Thrawn novel condensed into six issues that keep mainly the plot-carrying dialogue, with stylised art that gives the Noghri and Pellaeon a different look.",
       "n": "Dark Horse (1995–1996), 6 issues, by Mike Baron, art by Olivier Vatine, Fred Blanchard",
       "lay": "retelling",
       "of": [
        "heir-to-the-empire"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "dark-force-rising-comic-adaptation",
       "y": "9 ABY",
       "t": "Dark Force Rising (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "The middle Thrawn novel as a six-issue comic, dense with plot, with a new art team whose Pellaeon is younger and sturdier than in the previous series.",
       "n": "Dark Horse (1997), 6 issues, by Mike Baron, art by Terry Dodson, Kevin Nowlan",
       "lay": "retelling",
       "of": [
        "dark-force-rising"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "the-last-command-comic-adaptation",
       "y": "9 ABY",
       "t": "The Last Command (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "The closing Thrawn novel in six issues, largely faithful, with heavier text and more splash pages than the earlier two and a new first-issue image not found in the book.",
       "n": "Dark Horse (1997–1998), 6 issues, by Mike Baron, art by Edvin Biukovic, Eric Shanower",
       "lay": "retelling",
       "of": [
        "the-last-command"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "dark-empire",
       "y": "10 ABY",
       "t": "Dark Empire",
       "series": "Dark Empire",
       "k": "comic",
       "audio": "na",
       "syn": "A resurrected Emperor in cloned bodies draws Luke to the dark side and the galaxy into a desperate second war. Hugely influential on the EU's look and tone, if controversial in its premise.",
       "sn": 1,
       "st": 3,
       "n": "Comic series",
       "qid": "darkempire"
      },
      {
       "id": "dark-empire-ii",
       "y": "10 ABY",
       "t": "Dark Empire II",
       "series": "Dark Empire",
       "k": "comic",
       "audio": "na",
       "syn": "The cloned Emperor's war escalates as Luke and Leia fight to deny him a new generation of dark-side power. The middle act of the influential Dark Empire saga.",
       "sn": 2,
       "st": 3,
       "n": "Comic series",
       "qid": "darkempire2"
      },
      {
       "id": "star-wars-rogue-squadron",
       "y": "0–10 ABY",
       "t": "Star Wars: Rogue Squadron",
       "k": "game",
       "audio": "na",
       "syn": "Luke forms Rogue Squadron six months after Yavin and flies it through Barkhesh, Kessel, Thyferra and Mon Calamari — a decade, not a campaign season.",
       "n": "Game (1998). The last mission is the Battle of Calamari from the Dark Empire era, six years after Endor, which is why the span runs to 10 ABY"
      },
      {
       "id": "jedi-knight-mysteries-of-the-sith",
       "y": "10 ABY",
       "t": "Jedi Knight: Mysteries of the Sith",
       "k": "game",
       "audio": "na",
       "syn": "Kyle Katarn and his student Mara Jade fight Imperial forces for the New Republic. When Katarn goes missing while investigating a Sith temple on Dromund Kaas, Jade follows him.",
       "n": "Game (1998) — LucasArts; Windows. Expansion to Jedi Knight: Dark Forces II"
      },
      {
       "id": "boba-fett-death-lies-treachery",
       "y": "10 ABY",
       "t": "Boba Fett: Death, Lies & Treachery",
       "k": "comic",
       "audio": "na",
       "syn": "Three jobs for the lovesick Gorga the Hutt: Boba Fett must bring in a space pirate with a stage magician's help, win back a kidnapped bride, and take a contract on his client's father-in-law.",
       "n": "Three Dark Horse one-shots (1995–97), by John Wagner and Cam Kennedy; collected 1998"
      },
      {
       "id": "dark-empire-audio-drama",
       "y": "10 ABY",
       "t": "Dark Empire (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "Full-cast version of the comic with fuller dialogue: Ackbar takes Dodonna's place, Luke and the twins get new hologram moments, and some action is cut.",
       "n": "Time Warner AudioBooks (1994), 2 cassettes, by John Whitman",
       "lay": "retelling",
       "of": [
        "dark-empire"
       ],
       "form": "Audio drama",
       "asrc": "https://starwars.archivum.wiki/article/dark_empire_(audio"
      },
      {
       "id": "dark-empire-ii-audio-drama",
       "y": "10 ABY",
       "t": "Dark Empire II (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "Full-cast version of the second series: it drops Lando and the droids, among others, adds a Luke and Kam Solusar duel and leaves out the Duros sequence.",
       "n": "Time Warner AudioBooks (1995), 2 cassettes, by John Whitman",
       "lay": "retelling",
       "of": [
        "dark-empire-ii"
       ],
       "form": "Audio drama",
       "asrc": "https://starwars.archivum.wiki/article/dark_empire_ii_(audio"
      },
      {
       "id": "empire-s-end",
       "y": "11 ABY",
       "t": "Empire's End",
       "series": "Dark Empire",
       "k": "comic",
       "audio": "na",
       "syn": "The Emperor makes one last bid for immortality in a fresh clone body, and the Skywalkers move to end his cycle of resurrection for good. The conclusion of the Dark Empire arc.",
       "sn": 3,
       "st": 3,
       "n": "Comic series",
       "qid": "empiresendcomic"
      },
      {
       "id": "crimson-empire",
       "y": "11 ABY",
       "t": "Crimson Empire",
       "series": "Crimson Empire",
       "sn": 1,
       "st": 3,
       "k": "comic",
       "audio": "na",
       "qid": "crimsonempire",
       "syn": "Kir Kanos, one of Palpatine’s crimson guardsmen, hunts Carnor Jax, the guardsman who betrayed the cloned Emperor to seize power — drawing close to New Republic agent Mirith Sinn along the way."
      },
      {
       "id": "crimson-empire-ii-council-of-blood",
       "y": "11 ABY",
       "t": "Crimson Empire II: Council of Blood",
       "series": "Crimson Empire",
       "sn": 2,
       "st": 3,
       "k": "comic",
       "audio": "na",
       "qid": "crimsonempire",
       "syn": "With the Interim Council’s members being assassinated and Kir Kanos the prime suspect, the last Royal Guardsman is pulled into a struggle over who will rule the Empire."
      },
      {
       "id": "jedi-search",
       "y": "11 ABY",
       "t": "Jedi Search",
       "series": "Jedi Academy Trilogy",
       "k": "novel",
       "audio": "abridged",
       "syn": "Luke begins refounding the Jedi Order, recruiting students like Kyp Durron, while Han and Chewie, enslaved in Kessel's spice mines, escape into the Maw, where Imperial superweapons were born.",
       "qid": "jedisearch",
       "sn": 1,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Kevin%20Anderson&title=Jedi&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "dark-apprentice",
       "y": "11 ABY",
       "t": "Dark Apprentice",
       "series": "Jedi Academy Trilogy",
       "k": "novel",
       "audio": "abridged",
       "syn": "Luke's fledgling academy on Yavin 4 is tested when Kyp Durron is lured by the spirit of the ancient Sith Lord Exar Kun. The dangers of teaching the Force without the old Order's caution come to the fore.",
       "sn": 2,
       "st": 3,
       "qid": "darkapprentice",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Kevin%20Anderson&title=Jedi&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "champions-of-the-force",
       "y": "11 ABY",
       "t": "Champions of the Force",
       "series": "Jedi Academy Trilogy",
       "k": "novel",
       "audio": "abridged",
       "syn": "Luke fights for his life on the spirit plane while his students must defeat Exar Kun's ghost and keep the planet-killing Sun Crusher from the wrong hands.",
       "sn": 3,
       "st": 3,
       "qid": "championsforce",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Kevin%20Anderson&title=Jedi&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "i-jedi",
       "y": "11 ABY",
       "t": "I, Jedi",
       "k": "novel",
       "audio": "elc",
       "syn": "A rare first-person EU novel: Corran Horn, X-wing pilot and latent Jedi, goes undercover among pirates to rescue his kidnapped wife while wrestling with Luke's fledgling academy. Often cited as a fan-favourite.",
       "qid": "ijedi",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20A.%20Stackpole&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "the-bounty-hunters-kenix-kil",
       "y": "11 ABY",
       "t": "The Bounty Hunters: Kenix Kil",
       "k": "comic",
       "audio": "na",
       "syn": "Kir Kanos, last of the Emperor's Royal Guard and the most wanted man in the galaxy, tries to shake off the hunters on his trail by posing as one of them under the name Kenix Kil.",
       "n": "Dark Horse one-shot (1999), by Randy Stradley and Javier Saltares"
      },
      {
       "id": "hard-currency",
       "y": "11 ABY",
       "t": "Hard Currency",
       "k": "comic",
       "audio": "na",
       "syn": "Short of money, Kir Kanos, working as the bounty hunter Kenix Kil, takes a job targeting Massimo, a former New Republic soldier he had believed dead on the planet Xo.",
       "n": "Strip in Dark Horse Extra #21–24 (2000), by Randy Stradley"
      },
      {
       "id": "empire-s-end-audio-drama",
       "y": "11 ABY",
       "t": "Empire's End (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "A 43-minute full-cast version on one CD, first issued as a bonus in the Dark Empire collector's set, with more dialogue than the comic and a female Jenks.",
       "n": "Time Warner AudioBooks (1995), 1 CD, by John Whitman",
       "lay": "retelling",
       "of": [
        "empire-s-end"
       ],
       "form": "Audio drama",
       "asrc": "https://starwars.archivum.wiki/article/empire's_end_(audio"
      },
      {
       "id": "crimson-empire-audio-drama",
       "y": "11 ABY",
       "t": "Crimson Empire (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "Full-cast version of the six-issue comic about Royal Guards Kir Kanos and Carnor Jax turned enemies, directed by Peter Moore with film music.",
       "n": "HighBridge Audio (1999), 2 cassettes, from the comic by Mike Richardson and Randy Stradley; the adapter is not credited on the pages read",
       "lay": "retelling",
       "of": [
        "crimson-empire"
       ],
       "form": "Audio drama",
       "asrc": "https://starwars.archivum.wiki/article/crimson_empire_(audio"
      },
      {
       "id": "children-of-the-jedi",
       "y": "12 ABY",
       "t": "Children of the Jedi",
       "k": "novel",
       "audio": "abridged",
       "syn": "Luke and two students are caught aboard a reawakened automated Imperial dreadnought, where the spirit of a Jedi woman, Callista, lingers in its computers.",
       "qid": "childrenjedi",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Barbara%20Hambly&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "darksaber",
       "y": "12 ABY",
       "t": "Darksaber",
       "k": "novel",
       "audio": "abridged",
       "syn": "The Hutt crime lord Durga builds a stripped-down Death Star superlaser while Admiral Daala returns to unite the warlords and Callista seeks to regain the Force.",
       "qid": "darksaber",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Darksaber&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "jedi-knight-ii-jedi-outcast",
       "y": "12 ABY",
       "t": "Jedi Knight II: Jedi Outcast",
       "k": "game",
       "audio": "na",
       "syn": "Kyle Katarn, who had renounced the Force, must take up his lightsaber again to stop the Dark Jedi Desann from raising an army at the Valley of the Jedi. A celebrated entry famed for its lightsaber combat.",
       "series": "Jedi Knight",
       "sn": 3,
       "st": 4,
       "qid": "jk2outcast"
      },
      {
       "id": "crimson-empire-iii-empire-lost",
       "y": "13 ABY",
       "t": "Crimson Empire III: Empire Lost",
       "series": "Crimson Empire",
       "sn": 3,
       "st": 3,
       "k": "comic",
       "audio": "na",
       "qid": "crimsonempire",
       "syn": "Imperial officers plotting the Empire’s return recruit Kir Kanos, who must shield Mirith Sinn from assassins."
      },
      {
       "id": "planet-of-twilight",
       "y": "13 ABY",
       "t": "Planet of Twilight",
       "k": "novel",
       "audio": "abridged",
       "syn": "Leia is taken captive on the strange world of Nam Chorios amid a plot involving a deadly plague and a dark Force-user, while Luke's love Callista searches for her lost power.",
       "qid": "planettwilight",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Barbara%20Hambly&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "starfighters-of-adumar",
       "y": "13 ABY",
       "t": "X-Wing: Starfighters of Adumar",
       "series": "X-Wing",
       "sn": 9,
       "st": 10,
       "k": "novel",
       "audio": "elc",
       "syn": "Wedge, Tycho, Janson, and Hobbie are sent as diplomats to Adumar, a world that worships fighter pilots and settles politics with blastsword duels — opposite an Imperial delegation playing the same game.",
       "qid": "adumar",
       "asrc": "https://api.audible.com/1.0/catalog/products/B0GN6SNLCM?response_groups=product_attrs,contributors,product_desc"
      },
      {
       "id": "jedi-academy-leviathan",
       "y": "12–13 ABY",
       "t": "Jedi Academy: Leviathan",
       "k": "comic",
       "audio": "na",
       "syn": "Miners on stormy Corbos send a distress call after their digging disturbs something. Luke Skywalker sends Kyp Durron and Dorsk 82, who find the colony abandoned after a disaster.",
       "n": "Dark Horse miniseries (1998–99), four issues, by Kevin J. Anderson and Dario Carrasco Jr."
      },
      {
       "id": "the-third-time-pays-for-all",
       "y": "13 ABY",
       "t": "The Third Time Pays for All",
       "k": "comic",
       "audio": "na",
       "syn": "Kir Kanos captures a man for a 10,000-credit bounty, then learns what his prisoner has done and has to weigh the money against his own sense of justice.",
       "n": "Short in Dark Horse Presents #1 (April 2011), by Randy Stradley and Mike Richardson"
      },
      {
       "id": "the-crystal-star",
       "y": "14 ABY",
       "t": "The Crystal Star",
       "k": "novel",
       "audio": "abridged",
       "syn": "Leia chases her kidnapped children while reality itself frays near a dying star, empowering the monstrous entity Waru and a fallen Jedi's schemes. An infamously offbeat entry in the early EU.",
       "qid": "crystalstar",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Crystal%20Star&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "jedi-knight-jedi-academy",
       "y": "14 ABY",
       "t": "Jedi Knight: Jedi Academy",
       "k": "game",
       "audio": "na",
       "syn": "A new student trains under Luke and faces a cult bent on resurrecting the ancient Sith Lord Marka Ragnos. Notable for letting players build their own character and choose the light or dark path.",
       "series": "Jedi Knight",
       "sn": 4,
       "st": 4,
       "qid": "jkacademy"
      },
      {
       "id": "before-the-storm",
       "y": "16 ABY",
       "t": "Before the Storm",
       "series": "Black Fleet Crisis",
       "k": "novel",
       "audio": "abridged",
       "syn": "As Chief of State, Leia is courted by the xenophobic Yevetha's viceroy Nil Spaar while Luke chases rumors of his mother's people and Lando boards a mysterious alien ship.",
       "sn": 1,
       "st": 3,
       "qid": "beforestorm",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20P.%20Kube-McDowell&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "the-new-rebellion",
       "y": "17 ABY",
       "t": "The New Rebellion",
       "k": "novel",
       "audio": "abridged",
       "syn": "The Dark Jedi Kueller strikes at the New Republic with mass slaughter, a Senate bombing and booby-trapped droids, while Luke seeks answers from his former student Brakiss.",
       "qid": "newrebellion",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=The%20New%20Rebellion&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "tales-new-republic",
       "y": "17 ABY",
       "t": "Tales from the New Republic",
       "k": "novel",
       "audio": "none",
       "syn": "Eleven stories from the fringes of the young Republic, from spies to smugglers — led by Zahn and Stackpole’s Interlude at Darkknell, where a not-so-dead Garm Bel Iblis and Hal Horn chase Death Star plans.",
       "series": "Tales",
       "qid": "talesnewrepublic",
       "asrc": "https://www.penguinrandomhouse.com/books/162967/tales-from-the-new-republic-star-wars-legends-by-schweighofercarey/"
      },
      {
       "id": "shield-of-lies",
       "y": "16–17 ABY",
       "t": "Shield of Lies",
       "series": "Black Fleet Crisis",
       "k": "novel",
       "audio": "abridged",
       "syn": "The Yevetha's genocide of their non-Yevethan neighbours comes to light as Leia weighs war, Luke's quest for the elusive Fallanassi deepens, and Lando's ship mystery unfolds.",
       "sn": 2,
       "st": 3,
       "qid": "shieldoflies",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20P.%20Kube-McDowell&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "tyrant-s-test",
       "y": "16–17 ABY",
       "t": "Tyrant's Test",
       "series": "Black Fleet Crisis",
       "k": "novel",
       "audio": "abridged",
       "syn": "Han, commanding a task force, is captured and brutalized by Nil Spaar — a cruelty that backfires and unites the New Republic behind Leia's declaration of war. The Yevethan threat meets its reckoning.",
       "sn": 3,
       "st": 3,
       "qid": "tyrantstest",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20P.%20Kube-McDowell&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "ambush-at-corellia",
       "y": "18 ABY",
       "t": "Ambush at Corellia",
       "series": "Corellian Trilogy",
       "k": "novel",
       "audio": "abridged",
       "syn": "A trip to Han's homeworld turns deadly when his cousin Thrackan Sal-Solo seizes power amid a separatist uprising and a systemwide jamming field traps everyone — as an ancient star-killing weapon stirs.",
       "sn": 1,
       "st": 3,
       "qid": "ambushcorellia",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Roger%20MacBride%20Allen&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "assault-at-selonia",
       "y": "18 ABY",
       "t": "Assault at Selonia",
       "series": "Corellian Trilogy",
       "k": "novel",
       "audio": "abridged",
       "syn": "With Corellia in revolt and heroes scattered, Han is held by his cousin, Leia and Mara negotiate with the Selonians, and the race to find the planetary repulsors that can counter the superweapon begins.",
       "sn": 2,
       "st": 3,
       "qid": "assaultselonia",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Roger%20MacBride%20Allen&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "showdown-at-centerpoint",
       "y": "18 ABY",
       "t": "Showdown at Centerpoint",
       "series": "Corellian Trilogy",
       "k": "novel",
       "audio": "abridged",
       "syn": "The ancient station Centerpoint is revealed as the Starbuster — able to destroy stars across the galaxy — and the New Republic and Bakuran fleet must stop the Sacorrian Triad before it fires again.",
       "sn": 3,
       "st": 3,
       "qid": "showdowncenterpoint",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Roger%20MacBride%20Allen&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "specter-of-the-past",
       "y": "19 ABY",
       "t": "Specter of the Past",
       "series": "Hand of Thrawn",
       "k": "novel",
       "audio": "elc",
       "syn": "Ten years after his death, the mere rumor that Thrawn has returned throws the galaxy into turmoil as the Empire makes a final gambit. Zahn returns to his signature characters and a galaxy on the brink.",
       "sn": 1,
       "st": 2,
       "qid": "specter",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "vision-of-the-future",
       "y": "19 ABY",
       "t": "Vision of the Future",
       "series": "Hand of Thrawn",
       "k": "novel",
       "audio": "elc",
       "syn": "As Empire and New Republic edge toward a last reckoning, a forged conspiracy, a desperate Imperial remnant, and a deepening bond between Luke and Mara Jade all come to a head.",
       "sn": 2,
       "st": 2,
       "qid": "visionfuture",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "union-comic",
       "y": "19 ABY",
       "t": "Union",
       "k": "comic",
       "audio": "na",
       "syn": "Luke Skywalker and Mara Jade marry — and someone means to stop it: in Stackpole’s four-issue series, hands both Imperial and New Republican, Moff Derran Takkar among them, scheme against the wedding.",
       "qid": "unioncomic"
      },
      {
       "id": "scourge",
       "y": "19 ABY",
       "t": "Scourge",
       "k": "novel",
       "audio": "none",
       "syn": "Jedi archivist Mander Zuma looks into his former apprentice's death, a trail that leads to Hutt Space, the Tempest spice and a tangle of smugglers and crime lords.",
       "qid": "scourge",
       "asrc": "https://www.penguinrandomhouse.com/books/7866/scourge-star-wars-legends-by-jeff-grubb/"
      },
      {
       "id": "survivor-s-quest",
       "y": "22 ABY",
       "t": "Survivor's Quest",
       "k": "novel",
       "audio": "elc",
       "n": "First-ever unabridged: Dec 2023",
       "syn": "Luke and Mara Jade, newly married, journey to the frozen wreck of the long-lost Outbound Flight expedition. Secrets of the Republic's past — and a wary Chiss connection — await.",
       "qid": "survivorsquest",
       "asrc": "https://api.audible.com/1.0/catalog/products?title=Survivor%27s%20Quest&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "fool-s-bargain",
       "y": "22 ABY",
       "t": "Fool's Bargain",
       "k": "novel",
       "audio": "none",
       "syn": "Stormtroopers of the 501st, sent by the Empire of the Hand to back a revolt on Kariek and capture its Warlord, must decide whether to trust the freedom fighters who ambush them.",
       "n": "eBook novella, Timothy Zahn; later reprinted in Survivor's Quest",
       "asrc": "https://www.penguinrandomhouse.com/books/195396/fools-bargain-star-wars-legends-novella-by-timothy-zahn/9780345470904/"
      },
      {
       "id": "the-golden-globe",
       "y": "22 ABY",
       "t": "The Golden Globe",
       "series": "Junior Jedi Knights",
       "sn": 1,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "juniorjedi",
       "syn": "Anakin Solo arrives at the academy and meets Tahiri; shared dreams lead them to a golden globe beneath the Woolamander temple, where ancient Jedi Ikrit guards the trapped Massassi children.",
       "asrc": "https://www.librarything.com/work/512381"
      },
      {
       "id": "lyric-s-world",
       "y": "22 ABY",
       "t": "Lyric’s World",
       "series": "Junior Jedi Knights",
       "sn": 2,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "juniorjedi",
       "syn": "Anakin and Tahiri protect Lyric through her species’ transformation into an aquatic adult.",
       "asrc": "https://www.librarything.com/work/649092"
      },
      {
       "id": "promises",
       "y": "22 ABY",
       "t": "Promises",
       "series": "Junior Jedi Knights",
       "sn": 3,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "juniorjedi",
       "syn": "Tahiri treks the Dune Sea with Anakin to settle a Tusken debt — Sliven’s life rides on her trial — battling a krayt dragon and learning at last how her parents Cassa and Tryst Veila died.",
       "asrc": "https://www.librarything.com/work/716611"
      },
      {
       "id": "anakin-s-quest",
       "y": "22 ABY",
       "t": "Anakin’s Quest",
       "series": "Junior Jedi Knights",
       "sn": 4,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "juniorjedi",
       "syn": "Drawn by dreams of a secret cave, Anakin wins Luke’s leave to seek it on Dagobah with Tahiri, Artoo and Ikrit, and the swamps prove more dangerous than any of them expected.",
       "asrc": "https://www.librarything.com/work/649094"
      },
      {
       "id": "vader-s-fortress",
       "y": "22 ABY",
       "t": "Vader’s Fortress",
       "series": "Junior Jedi Knights",
       "sn": 5,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "juniorjedi",
       "syn": "Following a rumor that Vader hid Obi-Wan Kenobi's lightsaber in his abandoned fortress on Vjun, Anakin, Tahiri and their companions go to search it.",
       "asrc": "https://www.goodreads.com/work/editions/379697?per_page=100"
      },
      {
       "id": "kenobi-s-blade",
       "y": "22 ABY",
       "t": "Kenobi’s Blade",
       "series": "Junior Jedi Knights",
       "sn": 6,
       "st": 6,
       "k": "novel",
       "audio": "none",
       "qid": "juniorjedi",
       "syn": "Frustrated with the Force, Uldir takes Obi-Wan's lightsaber and a Holocron to Exis Station, seeking training from the Mage Orloc. Anakin and Tahiri follow him.",
       "asrc": "https://www.goodreads.com/work/editions/1558754?per_page=100"
      },
      {
       "id": "heirs-of-the-force",
       "y": "23 ABY",
       "t": "Heirs of the Force",
       "series": "Young Jedi Knights",
       "sn": 1,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Jacen, Jaina, Tenel Ka, and Lowbacca find a crashed TIE — and its pilot, still fighting a war that ended.",
       "asrc": "https://www.goodreads.com/work/editions/1177374?per_page=100"
      },
      {
       "id": "shadow-academy",
       "y": "23 ABY",
       "t": "Shadow Academy",
       "series": "Young Jedi Knights",
       "sn": 2,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Brakiss opens a cloaked dark-side school to answer Luke’s praxeum — and with Tamith Kai kidnaps Jacen, Jaina and Lowbacca from GemDiver Station to turn them into Dark Jedi.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Rebecca+Moesta&num_results=50&response_groups=product_desc,contributors,media,product_attrs"
      },
      {
       "id": "the-lost-ones",
       "y": "23 ABY",
       "t": "The Lost Ones",
       "series": "Young Jedi Knights",
       "sn": 3,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Zekk, their friend from Coruscant’s depths, is recruited by the enemy — seized by Tamith Kai and remade by Brakiss into the Shadow Academy’s prize Dark Jedi, turned against his old companions.",
       "asrc": "https://www.goodreads.com/work/editions/343083?per_page=100"
      },
      {
       "id": "lightsabers",
       "y": "23 ABY",
       "t": "Lightsabers",
       "series": "Young Jedi Knights",
       "sn": 4,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "With new Dark Jedi training at the Shadow Academy, Luke’s students are at last ready to build their own lightsabers, and learn that a careless bond with the blade has a price.",
       "asrc": "https://www.goodreads.com/work/editions/772732?per_page=100"
      },
      {
       "id": "darkest-knight",
       "y": "23 ABY",
       "t": "Darkest Knight",
       "series": "Young Jedi Knights",
       "sn": 5,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "While Jacen and Jaina back Lowbacca’s sister through a perilous Wookiee rite on Kashyyyk, Zekk is sent to raid Thikkiiana, where success would make him the Darkest Knight.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Rebecca+Moesta&num_results=50&response_groups=product_desc,contributors,media,product_attrs"
      },
      {
       "id": "jedi-under-siege",
       "y": "23 ABY",
       "t": "Jedi Under Siege",
       "series": "Young Jedi Knights",
       "sn": 6,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "The Second Imperium’s Shadow Academy descends on Yavin 4, and Luke’s students must defend their academy against Brakiss, Tamith Kai and their old friend Zekk.",
       "asrc": "https://www.goodreads.com/work/editions/163202?per_page=100"
      },
      {
       "id": "boba-fett-a-practical-man",
       "y": "24–25 ABY",
       "t": "Boba Fett: A Practical Man",
       "k": "novel",
       "audio": "none",
       "syn": "Boba Fett and his Mandalorians take a job from a mysterious client and end up serving the invading Yuuzhan Vong, while Fett looks for a way to help the resistance.",
       "n": "eBook novella, Karen Traviss",
       "asrc": "https://www.penguinrandomhouse.com/books/180084/boba-fett-a-practical-man-star-wars-legends-short-story-by-karen-traviss"
      },
      {
       "id": "shards-of-alderaan",
       "y": "23–24 ABY",
       "t": "Shards of Alderaan",
       "series": "Young Jedi Knights",
       "sn": 7,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Jacen and Jaina comb Alderaan's wreckage for a birthday gift for Leia, while a bounty hunter in Boba Fett's armor closes in on them.",
       "asrc": "https://www.goodreads.com/work/editions/379675?per_page=100"
      },
      {
       "id": "diversity-alliance",
       "y": "24 ABY",
       "t": "Diversity Alliance",
       "series": "Young Jedi Knights",
       "sn": 8,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Jacen, Jaina and friends search the empty world Kuar for Raynar's missing father, Bornan Thul, and are attacked by combat arachnids and assassin droids.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Rebecca+Moesta&num_results=50&response_groups=product_desc,contributors,media,product_attrs"
      },
      {
       "id": "delusions-of-grandeur",
       "y": "24 ABY",
       "t": "Delusions of Grandeur",
       "series": "Young Jedi Knights",
       "sn": 9,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Zekk’s bounty-hunting career lands him a job for a secretive employer, while Jacen, Jaina and their friends keep searching for Raynar’s missing father, Bornan Thul.",
       "asrc": "https://www.goodreads.com/work/editions/2849992?per_page=100"
      },
      {
       "id": "jedi-bounty",
       "y": "24 ABY",
       "t": "Jedi Bounty",
       "series": "Young Jedi Knights",
       "sn": 10,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Rescuing Lowbacca from the Diversity Alliance lands Jacen, Jaina, and Tenel Ka in Ryloth’s spice mines too.",
       "asrc": "https://www.goodreads.com/work/editions/379673?per_page=100"
      },
      {
       "id": "the-emperor-s-plague",
       "y": "24 ABY",
       "t": "The Emperor’s Plague",
       "series": "Young Jedi Knights",
       "sn": 11,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Jacen, Jaina and their friends follow Zekk's tracking beacon to Bornan Thul's ship, while others also want the location of the Emperor's hidden plague storehouse.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Rebecca+Moesta&num_results=50&response_groups=product_desc,contributors,media,product_attrs"
      },
      {
       "id": "return-to-ord-mantell",
       "y": "24 ABY",
       "t": "Return to Ord Mantell",
       "series": "Young Jedi Knights",
       "sn": 12,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "A starship race on Ord Mantell puts Han face to face with Anja Gallandro, who blames him for her father’s death.",
       "asrc": "https://www.goodreads.com/work/editions/379672?per_page=100"
      },
      {
       "id": "trouble-on-cloud-city",
       "y": "24 ABY",
       "t": "Trouble on Cloud City",
       "series": "Young Jedi Knights",
       "sn": 13,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Lando offers the young Jedi a holiday at his new Cloud City amusement park, where his partner’s death raises questions and Anja Gallandro is pursuing a plan of her own.",
       "asrc": "https://www.goodreads.com/work/editions/242274?per_page=100"
      },
      {
       "id": "crisis-at-crystal-reef",
       "y": "24 ABY",
       "t": "Crisis at Crystal Reef",
       "series": "Young Jedi Knights",
       "sn": 14,
       "st": 14,
       "k": "novel",
       "audio": "none",
       "qid": "youngjediknights",
       "syn": "Black Sun’s Czethros is moving on the Kessel spice operation, and Jacen, Jaina and their friends set out to stop him while Anja Gallandro struggles with her andris addiction.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Rebecca+Moesta&num_results=50&response_groups=product_desc,contributors,media,product_attrs"
      }
     ]
    },
    {
     "era": "The New Jedi Order",
     "range": "25–40 ABY",
     "items": [
      {
       "id": "vector-prime",
       "y": "25 ABY",
       "t": "Vector Prime",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "Extragalactic invaders, the Yuuzhan Vong, breach the galaxy with living biotech the Force can't even sense. The series opener shattered the EU's status quo — and killed a beloved hero in its opening act.",
       "qid": "vectorprime",
       "sn": 1,
       "st": 19,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=R.A.%20Salvatore&keywords=Vector%20Prime&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "chewbacca-comic",
       "y": "25 ABY",
       "t": "Chewbacca",
       "k": "comic",
       "audio": "na",
       "syn": "R2-D2 and C-3PO collect remembrances after Sernpidal: Han, Leia, Luke, Lando, Wedge — even a Trandoshan slaver — recall Chewbacca’s life, his people’s ways, and Han’s Imperial days.",
       "qid": "chewbaccacomic"
      },
      {
       "id": "dark-tide-i-onslaught",
       "y": "25 ABY",
       "t": "Dark Tide I: Onslaught",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "As the Yuuzhan Vong press deeper, Jaina and Jacen Solo and Master Skywalker grapple with how to fight an enemy invisible to the Force. The war's strategy and stakes sharpen.",
       "sn": 2,
       "st": 19,
       "qid": "darktide1",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20A.%20Stackpole&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "dark-tide-ii-ruin",
       "y": "25 ABY",
       "t": "Dark Tide II: Ruin",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "As the Yuuzhan Vong push through the Outer Rim, Luke struggles to hold the Jedi together while Jacen Solo and Corran Horn scout occupied Garqi for a secret that could weaken the invaders.",
       "sn": 3,
       "st": 19,
       "qid": "darktide2",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Michael%20A.%20Stackpole&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "agents-of-chaos-i-hero-s-trial",
       "y": "25 ABY",
       "t": "Agents of Chaos I: Hero's Trial",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "Still grieving for Chewbacca, Han Solo reconnects with his old mentor Roa and follows the Peace Brigade’s trail, while the Yuuzhan Vong send the priestess Elan to infiltrate the Jedi.",
       "sn": 4,
       "st": 19,
       "qid": "agentschaos1",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=James%20Luceno&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "invasion",
       "y": "25 ABY",
       "t": "Invasion",
       "k": "comic",
       "audio": "na",
       "syn": "As the Yuuzhan Vong devastate Artorias, royal son Finn Galfridian trains as a Jedi while his sister Kaye and stepmother Nina fight the invaders from a captured Vong slave ship.",
       "n": "Dark Horse series (2009–11), by Tom Taylor; each arc has its own row"
      },
      {
       "id": "agents-of-chaos-ii-jedi-eclipse",
       "y": "25 ABY",
       "t": "Agents of Chaos II: Jedi Eclipse",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "The Vong play the galaxy's factions against one another as the New Republic's unity frays and a major world hangs in the balance. Political and military pressure builds toward collapse.",
       "sn": 5,
       "st": 19,
       "qid": "agentschaos2",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=James%20Luceno&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "invasion-refugees",
       "y": "25 ABY",
       "t": "Invasion: Refugees",
       "k": "comic",
       "audio": "na",
       "syn": "The Yuuzhan Vong fall on the peaceful world of Artorias, scattering the royal Galfridian family, who are left to fight for survival apart from one another.",
       "series": "Invasion",
       "sn": 1,
       "st": 3,
       "n": "Dark Horse, Invasion #0–5 (2009), by Tom Taylor"
      },
      {
       "id": "invasion-rescues",
       "y": "25 ABY",
       "t": "Invasion: Rescues",
       "k": "comic",
       "audio": "na",
       "syn": "Prince Finn flies into danger with Jacen and Jaina Solo, Kaye and Queen Nina turn a captured Vong ship on its makers, and King Caled wages underground war on Artorias.",
       "series": "Invasion",
       "sn": 2,
       "st": 3,
       "n": "Dark Horse miniseries #1–6 (2010), by Tom Taylor"
      },
      {
       "id": "invasion-revelations",
       "y": "25 ABY",
       "t": "Invasion: Revelations",
       "k": "comic",
       "audio": "na",
       "syn": "The Galfridians lead refugees toward a haven under Imperial rule that may not be safe, while Finn and Jedi Master Dray slip into Coruscant and dig up secrets.",
       "series": "Invasion",
       "sn": 3,
       "st": 3,
       "n": "Dark Horse miniseries #1–5 (2011), by Tom Taylor"
      },
      {
       "id": "balance-point",
       "y": "26 ABY",
       "t": "Balance Point",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "On a refugee-choked world, Jacen Solo wrestles with a vision and an agonizing choice about the nature of the Force and his place in the war. A philosophical pivot amid the carnage.",
       "sn": 6,
       "st": 19,
       "qid": "balancepoint",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Kathy%20Tyers&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "edge-of-victory-i-conquest",
       "y": "26 ABY",
       "t": "Edge of Victory I: Conquest",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "Anakin Solo mounts a daring rescue at a captured Jedi academy as the Vong begin twisting captives and creatures into living weapons. The youngest Solo steps into the spotlight.",
       "sn": 7,
       "st": 19,
       "qid": "eov1",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Greg%20Keyes&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "edge-of-victory-ii-rebirth",
       "y": "26 ABY",
       "t": "Edge of Victory II: Rebirth",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "Anakin Solo, Tahiri and Corran Horn help defend Yag'Dhul, while Kyp Durron's strike on a Vong shipyard sharpens the debate over how far to go. Anakin's arc accelerates toward its peak.",
       "sn": 8,
       "st": 19,
       "qid": "eov2",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Greg%20Keyes&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "recovery",
       "y": "26 ABY",
       "t": "Recovery",
       "k": "novel",
       "audio": "none",
       "syn": "With Leia near death after Yuuzhan Vong torture, Han Solo searches for medical help while planets turn them away for blaming the war on the Jedi, and risks a trip to Coruscant.",
       "n": "eBook novella, Troy Denning. Part of The New Jedi Order",
       "asrc": "https://www.penguinrandomhouse.com/books/39516/recovery-star-wars-legends-short-story-by-troy-denning/9780345452146"
      },
      {
       "id": "star-by-star",
       "y": "27 ABY",
       "t": "Star by Star",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "The grimmest, most pivotal entry: a desperate strike mission and a catastrophic battle for Coruscant push the Solo and Skywalker families to their breaking point. Widely regarded as the saga's emotional core.",
       "qid": "starbystar",
       "sn": 9,
       "st": 19,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&num_results=50&response_groups=product_desc,product_attrs,contributors&keywords=Star%20by%20Star"
      },
      {
       "id": "dark-journey",
       "y": "27 ABY",
       "t": "Dark Journey",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "Reeling from catastrophe, Jaina Solo flirts with the dark side as she takes the fight to the enemy. A raw, transitional chapter centered on the surviving twin.",
       "sn": 10,
       "st": 19,
       "qid": "darkjourney",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Elaine%20Cunningham&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "enemy-lines-i-rebel-dream",
       "y": "27 ABY",
       "t": "Enemy Lines I: Rebel Dream",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "At the exposed outpost of Borleias, Wedge Antilles leads a desperate holding action to buy time, while a resistance network takes shape. The war's lowest ebb.",
       "sn": 11,
       "st": 19,
       "qid": "rebeldream",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "enemy-lines-ii-rebel-stand",
       "y": "27 ABY",
       "t": "Enemy Lines II: Rebel Stand",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "The stand at Borleias goes on while Luke, Mara and Tahiri slip into fallen Coruscant and pursue the mysterious Lord Nyax. Action and mystery converge.",
       "sn": 12,
       "st": 19,
       "qid": "rebelstand",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "traitor",
       "y": "27 ABY",
       "t": "Traitor",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "Captured and broken, Jacen Solo is forged by a mysterious mentor into something new in the galaxy's understanding of the Force. A short, strange, philosophical standout in the series.",
       "qid": "traitor",
       "sn": 13,
       "st": 19,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Matthew%20Stover&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "destiny-s-way",
       "y": "28 ABY",
       "t": "Destiny's Way",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "The battered New Republic reorganizes, names a new Chief of State, and at last devises a strategy that could turn the war. A pivotal turning point as a new government rises from the ashes.",
       "sn": 14,
       "st": 19,
       "qid": "destinysway",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Walter%20Jon%20Williams&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "force-heretic-i-remnant",
       "y": "28 ABY",
       "t": "Force Heretic I: Remnant",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "Luke seeks the living planet Zonama Sekot while the heroes forge an unlikely alliance with the Imperial Remnant. The hunt for a war-ending secret begins.",
       "sn": 15,
       "st": 19,
       "qid": "fhremnant",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Sean%20Williams&keywords=Force%20Heretic&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "force-heretic-ii-refugee",
       "y": "28 ABY",
       "t": "Force Heretic II: Refugee",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "The search for Zonama Sekot leads through hostile space and shifting allegiances as the Vong close in. Diplomacy and danger mount across multiple fronts.",
       "sn": 16,
       "st": 19,
       "qid": "fhrefugee",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Sean%20Williams&keywords=Force%20Heretic&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "force-heretic-iii-reunion",
       "y": "28 ABY",
       "t": "Force Heretic III: Reunion",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "The quest for Zonama Sekot reaches its goal even as betrayal threatens everything. The pieces fall into place for the war's endgame.",
       "sn": 17,
       "st": 19,
       "qid": "fhreunion",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Sean%20Williams&keywords=Force%20Heretic&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "the-final-prophecy",
       "y": "28 ABY",
       "t": "The Final Prophecy",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "A Yuuzhan Vong heretic and a group of Jedi follow a prophecy that could decide the war. The quieter penultimate move before the final confrontation.",
       "sn": 18,
       "st": 19,
       "qid": "finalprophecy",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Greg%20Keyes&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "ylesia",
       "y": "28 ABY",
       "t": "Ylesia",
       "k": "novel",
       "audio": "none",
       "syn": "Kyp Durron wants a heavy strike on Ylesia, base of the traitorous Peace Brigade. Jacen Solo proposes a riskier raid to capture its leaders, including Thrackan Sal-Solo.",
       "n": "eBook novella, Walter Jon Williams. Part of The New Jedi Order",
       "asrc": "https://www.penguinrandomhouse.com/books/191481/ylesia-star-wars-legends-by-walter-jon-williams/9780345459152"
      },
      {
       "id": "the-unifying-force",
       "y": "29 ABY",
       "t": "The Unifying Force",
       "series": "New Jedi Order",
       "k": "novel",
       "audio": "abridged",
       "syn": "The galaxy's defenders make their last stand against the Yuuzhan Vong in a climactic reckoning over Coruscant. The nineteen-book saga's sweeping, hard-won conclusion.",
       "sn": 19,
       "st": 19,
       "qid": "unifyingforce",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=James%20Luceno&num_results=50&response_groups=product_desc,product_attrs,contributors"
      },
      {
       "id": "the-joiner-king",
       "y": "35 ABY",
       "t": "The Joiner King",
       "series": "Dark Nest Trilogy",
       "k": "novel",
       "audio": "abridged",
       "syn": "A hive-minded insectoid species, the Killiks, begins drawing Jedi into its collective will, with Luke's missing students at the center. The trilogy opens a strange new threat rooted in the last war's fallout.",
       "sn": 1,
       "st": 3,
       "qid": "joinerking",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "the-unseen-queen",
       "y": "36 ABY",
       "t": "The Unseen Queen",
       "series": "Dark Nest Trilogy",
       "k": "novel",
       "audio": "abridged",
       "syn": "As the Killiks expand toward war, the Jedi struggle to learn who — or what — is really guiding the hive. The mystery behind the swarm deepens.",
       "sn": 2,
       "st": 3,
       "qid": "unseenqueen",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "the-swarm-war",
       "y": "36 ABY",
       "t": "The Swarm War",
       "series": "Dark Nest Trilogy",
       "k": "novel",
       "audio": "abridged",
       "syn": "The Killik crisis erupts into open conflict, forcing Luke to seize firm control of the Jedi Order and confront hard truths about its future. An escalating finale that sets the stage for darker days.",
       "sn": 3,
       "st": 3,
       "qid": "swarmwar",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      }
     ]
    },
    {
     "era": "Legacy",
     "range": "40+ ABY",
     "items": [
      {
       "id": "betrayal",
       "y": "40 ABY",
       "t": "Betrayal",
       "series": "Legacy of the Force",
       "k": "novel",
       "audio": "abridged",
       "syn": "A new galactic civil war pushes Jacen Solo, hero of the Vong war, down a darker path in the name of order and security. The nine-book series charts his fall toward a Sith identity, echoing his grandfather's.",
       "sn": 1,
       "st": 9,
       "qid": "lotfbetrayal",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "bloodlines",
       "y": "40 ABY",
       "t": "Bloodlines",
       "series": "Legacy of the Force",
       "k": "novel",
       "audio": "abridged",
       "syn": "As the Corellian crisis hardens into civil war, Boba Fett re-enters the saga in search of an heir while Jacen Solo edges further down a ruthless path. Family loyalties begin to fracture along ideological lines.",
       "sn": 2,
       "st": 9,
       "qid": "lotfbloodlines",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Karen%20Traviss&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "tempest",
       "y": "40 ABY",
       "t": "Tempest",
       "series": "Legacy of the Force",
       "k": "novel",
       "audio": "abridged",
       "syn": "Jacen's pursuit of order leads him to cross lines no Jedi should, while Han and Leia find themselves on the opposing side. The slide toward tragedy accelerates.",
       "sn": 3,
       "st": 9,
       "qid": "lotftempest",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "exile",
       "y": "40 ABY",
       "t": "Exile",
       "series": "Legacy of the Force",
       "k": "novel",
       "audio": "abridged",
       "syn": "The conflict widens as Jacen consolidates power, Ben is sent after a Sith amulet and Lumiya keeps manipulating the war. Allegiances keep shifting as the body count rises.",
       "sn": 4,
       "st": 9,
       "qid": "lotfexile",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "sacrifice",
       "y": "40 ABY",
       "t": "Sacrifice",
       "series": "Legacy of the Force",
       "k": "novel",
       "audio": "abridged",
       "syn": "Jacen Solo takes the final, irreversible step into a Sith identity — and the price is paid in the blood of someone close to him. The pivotal, devastating heart of the series.",
       "sn": 5,
       "st": 9,
       "qid": "lotfsacrifice",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Karen%20Traviss&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "inferno",
       "y": "40 ABY",
       "t": "Inferno",
       "series": "Legacy of the Force",
       "k": "novel",
       "audio": "abridged",
       "syn": "With the truth of Jacen's fall exposed, his own family and the Jedi take up arms against him. The war turns deeply, painfully personal.",
       "sn": 6,
       "st": 9,
       "qid": "lotfinferno",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "fury",
       "y": "40 ABY",
       "t": "Fury",
       "series": "Legacy of the Force",
       "k": "novel",
       "audio": "abridged",
       "syn": "Jacen — now Darth Caedus — tightens his grip and his self-justifications as the Jedi and his relatives close ranks against him. The hunt for the new Sith Lord intensifies.",
       "sn": 7,
       "st": 9,
       "qid": "lotffury",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "revelation",
       "y": "41 ABY",
       "t": "Revelation",
       "series": "Legacy of the Force",
       "k": "novel",
       "audio": "abridged",
       "syn": "Alliances crumble and secrets surface as the galaxy braces for a final confrontation with Caedus. The penultimate volume sets every piece in motion.",
       "sn": 8,
       "st": 9,
       "qid": "lotfrevelation",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Karen%20Traviss&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "invincible",
       "y": "41 ABY",
       "t": "Invincible",
       "series": "Legacy of the Force",
       "k": "novel",
       "audio": "abridged",
       "syn": "The war against Darth Caedus reaches its tragic conclusion, decided by the twin who knows him best. The series ends where it always had to.",
       "sn": 9,
       "st": 9,
       "qid": "lotfinvincible",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "crosscurrent",
       "y": "41 ABY",
       "t": "Crosscurrent",
       "k": "novel",
       "audio": "none",
       "syn": "An ancient Sith dreadnaught is hurled five thousand years into the future, where a Jedi must face the threat it carries. A standalone bridging two distant eras.",
       "qid": "crosscurrent",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Paul%20S.%20Kemp&keywords=Star%20Wars&response_groups=product_desc,product_attrs,contributors,media&num_results=50&products_sort_by=-ReleaseDate"
      },
      {
       "id": "riptide",
       "y": "41 ABY",
       "t": "Riptide",
       "k": "novel",
       "audio": "none",
       "syn": "A direct sequel to Crosscurrent, as the menace of cloned warriors and a dangerous Sith continues to ripple outward. A fast-moving standalone follow-up.",
       "n": "Sequel to Crosscurrent",
       "qid": "riptide",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Paul%20S.%20Kemp&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "millennium-falcon",
       "y": "43 ABY",
       "t": "Millennium Falcon",
       "k": "novel",
       "audio": "orig",
       "syn": "Han, Leia, and their granddaughter Allana trace the famous freighter's checkered history across its many former owners. A nostalgic standalone celebrating the galaxy's most storied ship.",
       "qid": "millenniumfalcon",
       "asrc": "https://api.audible.com/1.0/catalog/products/B002V57NZ2?response_groups=product_desc,product_attrs,contributors,product_extended_attrs,media"
      },
      {
       "id": "outcast",
       "y": "43 ABY",
       "t": "Outcast",
       "series": "Fate of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "Luke Skywalker, exiled and investigating what corrupted his nephew, retraces the roots of the dark side while a new threat stirs. The final nine-book Legends series before the 2014 continuity reset.",
       "sn": 1,
       "st": 9,
       "qid": "fotjoutcast",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "omen",
       "y": "43 ABY",
       "t": "Omen",
       "series": "Fate of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "As young Jedi succumb to a mysterious madness, Luke and Ben seek answers among the Aing-Tii, while on a remote world a hidden Sith tribe stirs with ambitions of its own.",
       "sn": 2,
       "st": 9,
       "qid": "fotjomen",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Christie%20Golden&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title&keywords=Star%20Wars"
      },
      {
       "id": "abyss",
       "y": "43 ABY",
       "t": "Abyss",
       "series": "Fate of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "Luke ventures among strange Force sects seeking answers about what corrupted Jacen, while the hidden Sith make their first move outward. The mystery deepens on the spiritual frontier.",
       "sn": 3,
       "st": 9,
       "qid": "fotjabyss",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "backlash",
       "y": "43 ABY",
       "t": "Backlash",
       "series": "Fate of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "The hunt for a rogue Sith apprentice leads to the witch clans of Dathomir and an uneasy alliance. Action and intrigue collide on a wild world.",
       "sn": 4,
       "st": 9,
       "qid": "fotjbacklash",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "allies",
       "y": "44 ABY",
       "t": "Allies",
       "series": "Fate of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "The Jedi forge a precarious partnership with the Sith tribe to face a shared, growing menace at the galaxy's edge. Old enemies must work together — for now.",
       "sn": 5,
       "st": 9,
       "qid": "fotjallies",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Christie%20Golden&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title&keywords=Star%20Wars"
      },
      {
       "id": "vortex",
       "y": "44 ABY",
       "t": "Vortex",
       "series": "Fate of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "The fragile Jedi-Sith alliance frays as the ancient dark entity Abeloth reveals her true scope. Betrayal looms even as the larger threat grows.",
       "sn": 6,
       "st": 9,
       "qid": "fotjvortex",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "conviction",
       "y": "44 ABY",
       "t": "Conviction",
       "series": "Fate of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "Back on Coruscant, the struggle for control of the government comes to a head while the cosmic threat advances. Political and mystical stakes rise together.",
       "sn": 7,
       "st": 9,
       "qid": "fotjconviction",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "ascension",
       "y": "44 ABY",
       "t": "Ascension",
       "series": "Fate of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "The Sith tribe makes a bold play for galactic power as the Jedi navigate a populace turning against them. The pieces align for the saga's climax.",
       "sn": 8,
       "st": 9,
       "qid": "fotjascension",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Christie%20Golden&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title&keywords=Star%20Wars"
      },
      {
       "id": "apocalypse",
       "y": "44 ABY",
       "t": "Apocalypse",
       "series": "Fate of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "The Jedi face both the resurgent Sith and the ancient dark power Abeloth as the Fate of the Jedi series reaches its final reckoning.",
       "sn": 9,
       "st": 9,
       "qid": "fotjapocalypse",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&response_groups=product_desc,product_attrs,contributors&num_results=50&products_sort_by=Title"
      },
      {
       "id": "x-wing-mercy-kill",
       "y": "44 ABY",
       "t": "X-Wing: Mercy Kill",
       "series": "X-Wing",
       "k": "novel",
       "audio": "orig",
       "syn": "Decades on, a new generation of Wraith Squadron undertakes a covert mission against corruption inside the Galactic Alliance. A late, nostalgic return to the beloved commando squadron.",
       "sn": 10,
       "st": 10,
       "qid": "xwmercy",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Aaron%20Allston&response_groups=product_desc,product_attrs,contributors,media&num_results=50"
      },
      {
       "id": "crucible",
       "y": "45 ABY",
       "t": "Crucible",
       "k": "novel",
       "audio": "orig",
       "syn": "Han, Luke, and Leia — older now — face a final adventure together. Published in 2013, it stands as the chronological send-off for the original trio in the Legends continuity.",
       "qid": "crucible",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Troy%20Denning&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "legacy-vol-1-cade-skywalker",
       "y": "130–137 ABY",
       "t": "Legacy (Vol. 1 — Cade Skywalker)",
       "k": "comic",
       "audio": "na",
       "syn": "More than a century on, a reborn Sith Order rules and a reluctant Skywalker descendant — bounty hunter and addict — would rather run than inherit his bloodline's burden.",
       "n": "Dark Horse series, #0–50 (2006–10); each arc has its own row",
       "qid": "legacy1"
      },
      {
       "id": "legacy-broken",
       "y": "130–137 ABY",
       "t": "Legacy: Broken",
       "k": "comic",
       "audio": "na",
       "syn": "More than a century after the films, the Jedi Temple comes under attack, an Emperor is betrayed and the Sith rise anew, setting the stage for Cade Skywalker’s story.",
       "series": "Legacy — Cade Skywalker",
       "sn": 1,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #1–3, #5–7 (2006–2007), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-noob",
       "y": "130–137 ABY",
       "t": "Legacy: Noob",
       "k": "comic",
       "audio": "na",
       "syn": "Stormtrooper recruit Anson Trask joins the 407th’s Joker Squad, overseen by Darth Maleval, as it is sent from Yinchorr to storm a defecting legion loyal to Roan Fel.",
       "series": "Legacy — Cade Skywalker",
       "sn": 2,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #4 (2006), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-allies",
       "y": "130–137 ABY",
       "t": "Legacy: Allies",
       "k": "comic",
       "audio": "na",
       "syn": "Behind the attack on Ossus and the betrayal of Emperor Roan Fel lie secret alliances, as Grand Moff Nyna Calixte and Darth Maladi run intelligence for Empire and Sith.",
       "series": "Legacy — Cade Skywalker",
       "sn": 3,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #8 (2007), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-trust-issues",
       "y": "130–137 ABY",
       "t": "Legacy: Trust Issues",
       "k": "comic",
       "audio": "na",
       "syn": "Emperor Roan Fel reaches out to the remnants of the Galactic Alliance, the Sith send an agent to wreck the pact, and Nyna Calixte wakes a long-dormant spy.",
       "series": "Legacy — Cade Skywalker",
       "sn": 4,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #9–10 (2007), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-the-ghosts-of-ossus",
       "y": "130–137 ABY",
       "t": "Legacy: The Ghosts of Ossus",
       "k": "comic",
       "audio": "na",
       "syn": "Cade Skywalker takes up a lightsaber again, though not as the Jedi hoped, while Deliah Blue and Jariah Syn, betrayed to a deadly enemy, must tell what they know of him.",
       "series": "Legacy — Cade Skywalker",
       "sn": 5,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #11–12 (2007), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-ready-to-die",
       "y": "130–137 ABY",
       "t": "Legacy: Ready to Die",
       "k": "comic",
       "audio": "na",
       "syn": "Darth Krayt is close to ruling the whole galaxy, and he is growing tired of the resistance that the deposed Emperor Roan Fel still puts up against the Sith.",
       "series": "Legacy — Cade Skywalker",
       "sn": 6,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #13 (2007), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-claws-of-the-dragon",
       "y": "130–137 ABY",
       "t": "Legacy: Claws of the Dragon",
       "k": "comic",
       "audio": "na",
       "syn": "Cade Skywalker is taken captive by the Sith and faces a hard choice: stay the prisoner of their Emperor, Darth Krayt, or become his thrall.",
       "series": "Legacy — Cade Skywalker",
       "sn": 7,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #14–19 (2007–2008), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-indomitable",
       "y": "130–137 ABY",
       "t": "Legacy: Indomitable",
       "k": "comic",
       "audio": "na",
       "syn": "Admiral Gar Stazi, seven years into a hit-and-run war on the Sith Empire, stakes his whole Alliance fleet on seizing a secret Imperial project that is nearly finished.",
       "series": "Legacy — Cade Skywalker",
       "sn": 8,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #20–21 (2008), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-the-wrath-of-the-dragon",
       "y": "130–137 ABY",
       "t": "Legacy: The Wrath of the Dragon",
       "k": "comic",
       "audio": "na",
       "syn": "Emperor Darth Krayt makes a whole race suffer for betraying him, with effects reaching the Outer Rim, and punishes failure harshly among his own Sith.",
       "series": "Legacy — Cade Skywalker",
       "sn": 9,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #22 (2008), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-loyalties",
       "y": "130–137 ABY",
       "t": "Legacy: Loyalties",
       "k": "comic",
       "audio": "na",
       "syn": "The pirate Rav has set nearly every bounty hunter in the galaxy on Cade Skywalker’s trail, so Cade turns the hunt around and goes after Rav himself.",
       "series": "Legacy — Cade Skywalker",
       "sn": 10,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #23–24 (2008), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-the-hidden-temple",
       "y": "130–137 ABY",
       "t": "Legacy: The Hidden Temple",
       "k": "comic",
       "audio": "na",
       "syn": "Cade Skywalker and his uncle seek a hidden Jedi temple on Taivas to ask the Jedi to help assassinate Darth Krayt, unaware that Imperial Knights are tracking them.",
       "series": "Legacy — Cade Skywalker",
       "sn": 11,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #25–26 (2008), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-into-the-core",
       "y": "130–137 ABY",
       "t": "Legacy: Into the Core",
       "k": "comic",
       "audio": "na",
       "syn": "Darth Wyyrlok braves the Deep Core for Andeddu's fortress on Prakith, seeking the secret of surviving death as Darth Krayt's body fails him.",
       "series": "Legacy — Cade Skywalker",
       "sn": 12,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #27 (2008), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-vector",
       "y": "130–137 ABY",
       "t": "Legacy: Vector",
       "k": "comic",
       "audio": "na",
       "syn": "A powerful Force-related threat that has crossed earlier eras, beginning more than 4,000 years before, reaches Cade Skywalker’s time and the heirs of his family.",
       "series": "Legacy — Cade Skywalker",
       "sn": 13,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #28–31 (2008), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-fight-another-day",
       "y": "130–137 ABY",
       "t": "Legacy: Fight Another Day",
       "k": "comic",
       "audio": "na",
       "syn": "As Darth Krayt tries to wipe out the Mon Calamari, only the Mon Cal Rangers guard the refugees, and a Sith weapon drives them to seek help from an unlikely source.",
       "series": "Legacy — Cade Skywalker",
       "sn": 14,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #32–33 (2009), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-storms",
       "y": "130–137 ABY",
       "t": "Legacy: Storms",
       "k": "comic",
       "audio": "na",
       "syn": "After battling Darth Krayt, Cade and his crew fly through a lightning storm with the badly wounded Azlyn Rae and Shado Vao, hoping Bantha Rawk can help save Azlyn.",
       "series": "Legacy — Cade Skywalker",
       "sn": 15,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #34–35 (2009), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-renegade",
       "y": "130–137 ABY",
       "t": "Legacy: Renegade",
       "k": "comic",
       "audio": "na",
       "syn": "Admiral Gar Stazi’s Alliance fleet joins Roan Fel’s Imperials to strike the Sith Empire, and Stazi must hold the shaky pact together and keep its members from cruelty.",
       "series": "Legacy — Cade Skywalker",
       "sn": 16,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #36 (2009), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-tatooine",
       "y": "130–137 ABY",
       "t": "Legacy: Tatooine",
       "k": "comic",
       "audio": "na",
       "syn": "Cade has turned his back on the Jedi to seek quick money as a pirate, but Imperial agents and Black Sun assassins hunt him to Tatooine, where his family’s legacy waits.",
       "series": "Legacy — Cade Skywalker",
       "sn": 17,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #37–40 (2009), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-rogue-s-end",
       "y": "130–137 ABY",
       "t": "Legacy: Rogue’s End",
       "k": "comic",
       "audio": "na",
       "syn": "Rogue Squadron tries to rescue Mon Calamari refugees, but a Sith and a Mandalorian bounty hunter complicate the mission, which puts Hondo Karr at the centre of danger.",
       "series": "Legacy — Cade Skywalker",
       "sn": 18,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #41 (2009), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-divided-loyalties",
       "y": "130–137 ABY",
       "t": "Legacy: Divided Loyalties",
       "k": "comic",
       "audio": "na",
       "syn": "Alliance ships, Roan Fel’s Imperials and Jedi out of hiding take on the Sith together, with a traitor aboard and each side rethinking what it is fighting for.",
       "series": "Legacy — Cade Skywalker",
       "sn": 19,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #42 (2009), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-monster",
       "y": "130–137 ABY",
       "t": "Legacy: Monster",
       "k": "comic",
       "audio": "na",
       "syn": "Cade and his friends are lured back to Wayland, now warped by alien biotechnology, where his father suffered his worst failure and Cade himself nearly died.",
       "series": "Legacy — Cade Skywalker",
       "sn": 20,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #43–46 (2009–2010), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-the-fate-of-dac",
       "y": "130–137 ABY",
       "t": "Legacy: The Fate of Dac",
       "k": "comic",
       "audio": "na",
       "syn": "The Sith are poisoning the oceans of Dac to kill all life there, and Admiral Gar Stazi races to evacuate the Mon Calamari, unsure if his Imperial allies will help.",
       "series": "Legacy — Cade Skywalker",
       "sn": 21,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #47 (2010), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-extremes",
       "y": "130–137 ABY",
       "t": "Legacy: Extremes",
       "k": "comic",
       "audio": "na",
       "syn": "The Galactic Alliance, Roan Fel’s exiled forces and the reunited Jedi prepare to strike the Sith Empire, while Cade Skywalker pursues a personal vendetta of his own.",
       "series": "Legacy — Cade Skywalker",
       "sn": 22,
       "st": 23,
       "n": "Dark Horse, Legacy vol. 1 #48–50 (2010), by John Ostrander. Sources date the arcs 130 or 137 ABY, so the series’ span is given"
      },
      {
       "id": "legacy-war",
       "y": "138 ABY",
       "t": "Legacy — War",
       "series": "Legacy — Cade Skywalker",
       "k": "comic",
       "audio": "na",
       "syn": "The reborn Sith Empire's grip on the galaxy reaches a breaking point as Cade Skywalker must decide what kind of man he'll be. The explosive conclusion of the original Legacy series.",
       "n": "Concluding mini-series",
       "qid": "legacywar",
       "sn": 23,
       "st": 23
      },
      {
       "id": "the-jedi-path",
       "y": "—",
       "t": "The Jedi Path",
       "k": "ref",
       "audio": "na",
       "syn": "An in-universe Jedi training manual, annotated in the margins by everyone from Yoda to Luke.",
       "series": "In-universe manuals",
       "qid": "jedipath"
      },
      {
       "id": "book-of-sith",
       "y": "—",
       "t": "Book of Sith",
       "k": "ref",
       "audio": "na",
       "syn": "Six dark-side texts — Sorzus Syn, Malgus, Bane, Mother Talzin, Plagueis, and Sidious’s own manifesto — gathered by Palpatine, with margin notes from hands as varied as Vader, Yoda, and Luke.",
       "series": "In-universe manuals",
       "qid": "booksith"
      },
      {
       "id": "bounty-hunter-code",
       "y": "—",
       "t": "The Bounty Hunter Code",
       "k": "ref",
       "audio": "na",
       "syn": "The Bounty Hunters’ Guild handbook, bound by Boba Fett together with a Death Watch manifesto from his files — the trade’s rules and creed, with margin notes from Fett, Dengar, and Bossk.",
       "series": "In-universe manuals",
       "qid": "bhcode"
      },
      {
       "id": "imperial-handbook",
       "y": "—",
       "t": "The Imperial Handbook",
       "k": "ref",
       "audio": "na",
       "syn": "The Empire’s official military guide — navy, army, stormtrooper corps, doctrine, a closing note from Palpatine — in a captured copy Luke passes to Alliance Command for rebuttal in the margins.",
       "series": "In-universe manuals",
       "qid": "imperialhandbook"
      },
      {
       "id": "essential-atlas",
       "y": "—",
       "t": "The Essential Atlas",
       "k": "ref",
       "audio": "na",
       "syn": "The galaxy mapped — hyperlanes, sectors, and the astrography behind every route in the fiction.",
       "series": "Essential Guides",
       "qid": "essentialatlas",
       "sn": 9,
       "st": 9
      },
      {
       "id": "the-essential-guide-to-characters",
       "y": "—",
       "t": "The Essential Guide to Characters",
       "series": "Essential Guides",
       "sn": 1,
       "st": 9,
       "k": "ref",
       "audio": "na",
       "qid": "essentialguides",
       "syn": "Character profiles — vital stats, allegiances, biographies — spanning film, novels, and comics."
      },
      {
       "id": "the-essential-guide-to-vehicles-and-vessels",
       "y": "—",
       "t": "The Essential Guide to Vehicles and Vessels",
       "series": "Essential Guides",
       "sn": 2,
       "st": 9,
       "k": "ref",
       "audio": "na",
       "qid": "essentialguides",
       "syn": "A hundred ships and vehicles from film and Expanded Universe, each given a two-page schematic spread."
      },
      {
       "id": "the-essential-guide-to-planets-and-moons",
       "y": "—",
       "t": "The Essential Guide to Planets and Moons",
       "series": "Essential Guides",
       "sn": 3,
       "st": 9,
       "k": "ref",
       "audio": "na",
       "qid": "essentialguides",
       "syn": "A hundred planets, moons, and asteroids, Deep Core to Outer Rim, each given a two-page profile."
      },
      {
       "id": "the-essential-guide-to-droids",
       "y": "—",
       "t": "The Essential Guide to Droids",
       "series": "Essential Guides",
       "sn": 4,
       "st": 9,
       "k": "ref",
       "audio": "na",
       "qid": "essentialguides",
       "syn": "About a hundred droid models, astromechs to one-of-a-kind machines, each given a two-page history."
      },
      {
       "id": "the-essential-guide-to-weapons-and-technology",
       "y": "—",
       "t": "The Essential Guide to Weapons and Technology",
       "series": "Essential Guides",
       "sn": 5,
       "st": 9,
       "k": "ref",
       "audio": "na",
       "qid": "essentialguides",
       "syn": "About a hundred items, from blasters and thermal detonators to cloaking devices and medical gear, grouped by type, with a guide to the major manufacturers."
      },
      {
       "id": "the-essential-guide-to-alien-species",
       "y": "—",
       "t": "The Essential Guide to Alien Species",
       "series": "Essential Guides",
       "sn": 6,
       "st": 9,
       "k": "ref",
       "audio": "na",
       "qid": "essentialguides",
       "syn": "Over 150 species profiled, evolution to homeworld, framed as anthropologist Mammon Hoole’s field guide."
      },
      {
       "id": "the-essential-guide-to-warfare",
       "y": "—",
       "t": "The Essential Guide to Warfare",
       "series": "Essential Guides",
       "sn": 7,
       "st": 9,
       "k": "ref",
       "audio": "na",
       "qid": "essentialguides",
       "syn": "A study of the galaxy’s armed conflicts — storied units, warship classes, weapons development, commander biographies, and soldiers’ firsthand accounts — spanning the saga’s entire timeline."
      },
      {
       "id": "the-essential-reader-s-companion",
       "y": "—",
       "t": "The Essential Reader’s Companion",
       "series": "Essential Guides",
       "sn": 8,
       "st": 9,
       "k": "ref",
       "audio": "na",
       "qid": "essentialguides",
       "syn": "Pablo Hidalgo synopsizes every novel, novella, short story, and comic in timeline order across eight era chapters, with over 100 new paintings and behind-the-scenes continuity notes."
      },
      {
       "id": "visual-dictionaries-legends",
       "y": "—",
       "t": "Visual Dictionaries & Cross-Sections",
       "k": "ref",
       "audio": "na",
       "syn": "DK’s twin lines: annotated photo spreads naming every character, droid, costume, and gadget, and Jenssen–Chasemore cutaways opening up the Falcon, X-wings, TIEs, and the Death Star.",
       "qid": "visualdictlegends"
      },
      {
       "id": "weg-d6-rpg",
       "y": "—",
       "t": "Star Wars: The Roleplaying Game (West End Games)",
       "k": "ref",
       "audio": "na",
       "syn": "The D6 line whose sourcebooks invented enormous swaths of the galaxy the novels then adopted.",
       "series": "Roleplaying games",
       "qid": "wegd6"
      },
      {
       "id": "wotc-d20-rpg",
       "y": "—",
       "t": "Star Wars Roleplaying Game (Wizards of the Coast)",
       "k": "ref",
       "audio": "na",
       "syn": "Three rules generations — the 2000 d20 core, 2002’s Revised edition, and 2007’s streamlined Saga Edition — carried era books from KOTOR to Legacy until the license lapsed in 2010.",
       "series": "Roleplaying games",
       "qid": "wotcd20"
      },
      {
       "id": "ffg-rpg",
       "y": "—",
       "t": "Edge of the Empire / Age of Rebellion / Force and Destiny",
       "k": "ref",
       "audio": "na",
       "syn": "Fantasy Flight's three interlocking lines: Edge of the Empire for fringe scoundrels, Age of Rebellion for Rebel fighters, Force and Destiny for Force users under the Empire.",
       "series": "Roleplaying games",
       "qid": "ffgrpg",
       "shared": "ffg-rpg"
      },
      {
       "id": "insider-short-fiction",
       "y": "—",
       "t": "Uncollected short fiction",
       "k": "novel",
       "audio": "na",
       "syn": "Short Star Wars stories from Star Wars Insider, Gamer and ebook releases, published over many years and not gathered into a single collection.",
       "qid": "insidershorts",
       "n": "Placeholder for short stories published in Star Wars Insider and similar magazines and never collected. Not a volume with an edition history, so the audiobook question does not apply to it — filed na rather than none, because no catalogue could ever confirm or refute an absence here."
      },
      {
       "id": "unknown-soldier-the-story-of-general-gri",
       "y": "—",
       "t": "Unknown Soldier: The Story of General Grievous",
       "k": "ref",
       "audio": "na",
       "syn": "Traces Qymaen jai Sheelal from the Huk war on Kalee to the cyborg body the Geonosians build him. An in-universe history feature, not a narrative work."
      },
      {
       "id": "legacy-vol-2-ania-solo",
       "y": "138–140 ABY",
       "t": "Legacy (Vol. 2 — Ania Solo)",
       "k": "comic",
       "audio": "na",
       "syn": "More than a century after the films, a junk dealer descended from the Solo line is swept into galaxy-spanning danger. A second Legacy series following a new, reluctant hero.",
       "n": "Dark Horse series, #1–18 (2013–14); each arc has its own row",
       "qid": "legacyania"
      },
      {
       "id": "legacy-vol-2-prisoner-of-the-floating-wo",
       "y": "138–140 ABY",
       "t": "Legacy vol. 2: Prisoner of the Floating World",
       "k": "comic",
       "audio": "na",
       "syn": "Junk dealer Ania Solo comes across a broken communications droid and a missing lightsaber, and what looks like a small adventure lands her and her friends in serious trouble.",
       "series": "Legacy — Ania Solo",
       "sn": 1,
       "st": 4,
       "n": "Dark Horse, Legacy vol. 2 #1–5, by Corinna Bechko and Gabriel Hardman"
      },
      {
       "id": "legacy-vol-2-outcasts-of-the-broken-ring",
       "y": "138–140 ABY",
       "t": "Legacy vol. 2: Outcasts of the Broken Ring",
       "k": "comic",
       "audio": "na",
       "syn": "Ania Solo and Imperial Knight Jao Assam set out to hunt the Sith Lord Darth Wredd. The trail leads to the dead world of Mon Calamari and another Sith with an army of pirates.",
       "series": "Legacy — Ania Solo",
       "sn": 2,
       "st": 4,
       "n": "Dark Horse, Legacy vol. 2 #6–10, by Corinna Bechko and Gabriel Hardman"
      },
      {
       "id": "legacy-vol-2-wanted-ania-solo",
       "y": "140 ABY",
       "t": "Legacy vol. 2: Wanted: Ania Solo",
       "k": "comic",
       "audio": "na",
       "syn": "Accused of killing an Imperial Knight, Ania Solo is a wanted woman. With her friends wary, her ship compromised and the group split, bounty hunters close in on her.",
       "series": "Legacy — Ania Solo",
       "sn": 3,
       "st": 4,
       "n": "Dark Horse, Legacy vol. 2 #11–15, by Corinna Bechko and Gabriel Hardman"
      },
      {
       "id": "legacy-vol-2-empire-of-one",
       "y": "138–140 ABY",
       "t": "Legacy vol. 2: Empire of One",
       "k": "comic",
       "audio": "na",
       "syn": "Ania Solo and her companions mount a covert rescue that brings them into a showdown with the Sith, one that could shift the balance of power across the galaxy.",
       "series": "Legacy — Ania Solo",
       "sn": 4,
       "st": 4,
       "n": "Dark Horse, Legacy vol. 2 #16–18, by Corinna Bechko and Gabriel Hardman"
      }
     ]
    }
   ]
  },
  {
   "key": "canon",
   "label": "Canon",
   "tagline": "The official Disney-era canon, in in-universe order.",
   "eras": [
    {
     "era": "The High Republic",
     "range": "382–132 BBY",
     "items": [
      {
       "id": "c-convergence",
       "y": "382 BBY",
       "t": "The High Republic: Convergence",
       "series": "The High Republic — Phase II",
       "k": "novel",
       "audio": "orig",
       "syn": "A war between two rival worlds tests the Jedi as a charismatic zealot of the Path of the Open Hand stokes distrust of the Force. Opens the High Republic's second phase, centuries before the Nihil.",
       "qid": "convergence",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Zoraida+Cordova&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-battle-of-jedha",
       "y": "382 BBY",
       "t": "The High Republic: The Battle of Jedha",
       "series": "The High Republic — Phase II",
       "k": "novel",
       "audio": "orig",
       "syn": "On the holy moon of Jedha, a fragile summit between faiths and factions collapses into open conflict. A full-cast audio drama at the heart of Phase II.",
       "n": "Audio drama",
       "qid": "battleofjedha",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=George+Mann&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-cataclysm",
       "y": "382 BBY",
       "t": "The High Republic: Cataclysm",
       "series": "The High Republic — Phase II",
       "k": "novel",
       "audio": "orig",
       "syn": "The fallout of Jedha spreads as the Jedi confront the Path of the Open Hand's true designs. The climax of the era's middle phase.",
       "qid": "cataclysmhr",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Lydia+Kang&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-hr-quest-hidden-city",
       "y": "382 BBY",
       "t": "The High Republic: Quest for the Hidden City",
       "k": "novel",
       "audio": "orig",
       "syn": "Jedi Knight Silandra Sho and Padawan Rooper Nitani trace a missing Pathfinder team to Gloam, a ravaged world said to be haunted by monsters, with a city hidden beneath it.",
       "series": "The High Republic — Phase II",
       "qid": "hrquesthidden",
       "asrc": "https://www.penguinrandomhouse.com/books/728202/star-wars-the-high-republic-quest-for-the-hidden-city-by-george-mann/"
      },
      {
       "id": "c-hr-path-of-vengeance",
       "y": "382 BBY",
       "t": "The High Republic: Path of Vengeance",
       "k": "novel",
       "audio": "orig",
       "syn": "Cousins Marda and Yana Ro are split by faith: Marda joins a risky trip to Planet X for creatures to use against the Jedi, while Yana schemes to take the Path away from the Mother.",
       "series": "The High Republic — Phase II",
       "qid": "hrpathvengeance",
       "asrc": "https://www.penguinrandomhouse.com/books/726092/star-wars-the-high-republic-path-of-vengeance-by-cavan--scott/"
      },
      {
       "id": "c-the-high-republic-path-of-deceit",
       "y": "382 BBY",
       "t": "The High Republic: Path of Deceit",
       "k": "novel",
       "audio": "orig",
       "syn": "On Dalna a Jedi Padawan investigating stolen Force artifacts falls for a true believer of the Path of the Open Hand. The young adult novel that opens Phase II and introduces the cult behind it.",
       "series": "The High Republic — Phase II",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=High%20Republic%20Path%20of%20Deceit&format=audiobook-overdrive,audiobook-mp3&perPage=12"
      },
      {
       "id": "c-the-high-republic-quest-for-planet-x",
       "y": "382 BBY",
       "t": "The High Republic: Quest for Planet X",
       "k": "novel",
       "audio": "orig",
       "syn": "Dass, Sky and Padawan Rooper set out from Travyx Prime on a hyperspace prospecting race for the fabled Planet X, with the Path of the Open Hand in the field.",
       "series": "The High Republic — Phase II",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=Quest%20for%20Planet%20X&format=audiobook-overdrive,audiobook-mp3&perPage=12"
      },
      {
       "id": "c-the-high-republic-the-blade",
       "y": "382 BBY",
       "t": "The High Republic: The Blade",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Knight Porter Engle, perhaps the finest lightsaber fighter of his age, and his fellow Jedi and sister Barash Silvain answer a plea for aid from a distant frontier world.",
       "series": "The High Republic — Phase II",
       "n": "Marvel miniseries (2022–23), four issues, by Charles Soule and Marco Castiello"
      },
      {
       "id": "c-the-high-republic-adventures-the-nameles",
       "y": "382 BBY",
       "t": "The High Republic Adventures: The Nameless Terror",
       "k": "comic",
       "audio": "na",
       "syn": "A routine Jedi mission to the planet Dalna turns dangerous when the team comes face to face with a Nameless, a creature that preys on users of the Force.",
       "series": "The High Republic — Phase II",
       "n": "Dark Horse miniseries (2023), four issues, by George Mann"
      },
      {
       "id": "c-the-high-republic-adventures-the-quest-o",
       "y": "382 BBY",
       "t": "The High Republic Adventures: The Quest of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "On the ancient world of Angcord, Jedi Knight Barnabas Vim and his Padawan seek a mysterious artifact of the Force known as an Echo Stone.",
       "series": "The High Republic — Phase II",
       "n": "Dark Horse one-shot (April 2023), by Claudia Gray"
      },
      {
       "id": "c-the-high-republic-adventures-pathfinders",
       "y": "362 BBY",
       "t": "The High Republic Adventures: Pathfinders",
       "k": "comic",
       "audio": "na",
       "syn": "A new team of Republic Pathfinders heads to a remote corner of the galaxy to look into a Jedi Master's strange death, and finds the mission is not what it seemed.",
       "n": "Dark Horse miniseries (2026), six issues, by George Mann; art by Partha Pratim and others; part of The High Republic Adventures line"
      },
      {
       "id": "c-light-of-the-jedi",
       "y": "232 BBY",
       "t": "The High Republic: Light of the Jedi",
       "series": "The High Republic — Phase I",
       "k": "novel",
       "audio": "orig",
       "syn": "A catastrophic hyperspace disaster scatters death across the frontier, drawing the Jedi to confront the marauding Nihil. The flagship opener at the Order's golden-age height.",
       "qid": "lotj",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Charles+Soule&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-thr-comic",
       "y": "232 BBY",
       "t": "The High Republic",
       "series": "The High Republic — Phase I",
       "k": "comic",
       "audio": "na",
       "syn": "Padawan Keeve Trennis comes into her own aboard Starlight Beacon as the Nihil threat grows. Marvel's ongoing thread through the era's first phase.",
       "n": "Marvel comic",
       "qid": "thrcomic"
      },
      {
       "id": "c-into-the-dark",
       "y": "232 BBY",
       "t": "The High Republic: Into the Dark",
       "k": "novel",
       "audio": "orig",
       "syn": "Padawan Reath Silas, a bookish young Jedi, is stranded at a remote station when the Nihil's Great Disaster strikes and a creeping dark-side menace stirs. A key Phase I young-adult thread.",
       "series": "The High Republic — Phase I",
       "n": "YA novel",
       "qid": "intothedark",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Claudia+Gray&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-hr-adventures",
       "y": "232 BBY",
       "t": "The High Republic Adventures",
       "k": "comic",
       "audio": "na",
       "syn": "Young Padawans and a band of misfits face the Nihil crisis from the frontier in an all-ages High Republic comic line, begun at IDW and continued at Dark Horse.",
       "n": "All-ages ongoing: IDW (2021–22), then Dark Horse (2022–25); miniseries and one-shots have their own rows",
       "qid": "hradventures"
      },
      {
       "id": "c-young-jedi-adventures",
       "y": "232 BBY",
       "t": "Young Jedi Adventures",
       "k": "tv",
       "audio": "na",
       "syn": "Younglings of the High Republic learn the Jedi way in the galaxy’s gentlest corner of the era.",
       "qid": "youngjediadv"
      },
      {
       "id": "c-the-high-republic-a-test-of-courage",
       "y": "232 BBY",
       "t": "The High Republic: A Test of Courage",
       "k": "novel",
       "audio": "orig",
       "syn": "Sabotage destroys their ship, and sixteen-year-old Jedi Knight Vernestra Rwoh must lead three young survivors through a jungle moon as Nihil raiders close in. Phase I's middle-grade launch title.",
       "series": "The High Republic — Phase I",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Justina+Ireland&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-the-high-republic-the-edge-of-balance-pr",
       "y": "382–232 BBY",
       "t": "The High Republic: The Edge of Balance: Precedent",
       "k": "comic",
       "audio": "na",
       "syn": "Wookiee Jedi Arkoff and Master Ravna join the battle on Dalna, in a story that reaches across two points in the history of the High Republic.",
       "series": "The High Republic — Phase II",
       "n": "Viz original manga (May 2023), by Daniel José Older, art by Tomio Ogata; the Battle of Dalna, with a frame in 232 BBY"
      },
      {
       "id": "c-rising-storm",
       "y": "231 BBY",
       "t": "The High Republic: The Rising Storm",
       "series": "The High Republic — Phase I",
       "k": "novel",
       "audio": "orig",
       "syn": "The Nihil strike the Republic Fair in a brazen act of terror, shattering the era's optimism as their leader Marchion Ro escalates. The Jedi scramble to hold the line.",
       "qid": "risingstorm",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Cavan+Scott&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-hr-out-of-the-shadows",
       "y": "231 BBY",
       "t": "The High Republic: Out of the Shadows",
       "k": "novel",
       "audio": "orig",
       "syn": "Cargo hauler Syl Yarrow is roped into a tycoon’s plan and finds she knew only part of the truth about her mother, as Jedi Knight Vernestra Rwoh’s hyperspace visions return.",
       "series": "The High Republic — Phase I",
       "qid": "hroutofshadows",
       "asrc": "https://www.penguinrandomhouse.com/books/728325/star-wars-the-high-republic-out-of-the-shadows-by-justina-ireland/"
      },
      {
       "id": "c-tempest-runner",
       "y": "231 BBY",
       "t": "The High Republic: Tempest Runner",
       "k": "novel",
       "audio": "orig",
       "syn": "The ruthless Nihil officer Lourna Dee is captured and dragged through the Republic's justice system — and plots her way back to power. A full-cast audio drama.",
       "series": "The High Republic — Phase I",
       "n": "Audio drama",
       "qid": "tempestrunner",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Cavan+Scott&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-the-high-republic-race-to-crashpoint-tow",
       "y": "231 BBY",
       "t": "The High Republic: Race to Crashpoint Tower",
       "k": "novel",
       "audio": "orig",
       "syn": "Padawan Ram Jomaram finds Valo's comm tower sabotaged as the Nihil strike the Republic Fair, and fights to get a distress call out. Runs alongside The Rising Storm.",
       "series": "The High Republic — Phase I",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=High%20Republic%20Race%20to%20Crashpoint%20Tower&format=audiobook-overdrive,audiobook-mp3&perPage=12"
      },
      {
       "id": "c-the-high-republic-trail-of-shadows",
       "y": "231 BBY",
       "t": "The High Republic: Trail of Shadows",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Emerick Caphtor and private detective Sian Holt, sent by different masters, both dig into the shocking events at the Republic Fair.",
       "series": "The High Republic — Phase I",
       "n": "Marvel miniseries (2021), five issues, by Daniel José Older and David Wachter"
      },
      {
       "id": "c-the-high-republic-adventures-the-monster",
       "y": "232–231 BBY",
       "t": "The High Republic Adventures: The Monster of Temple Peak",
       "k": "comic",
       "audio": "na",
       "syn": "Ty Yorrick, a former Jedi who now sells her lightsaber for hire, takes on a job to rid a community of a fearsome beast called a gretalax.",
       "series": "The High Republic — Phase I",
       "n": "IDW miniseries (2021), four issues, by Cavan Scott and Rachael Stott"
      },
      {
       "id": "c-fallen-star",
       "y": "230 BBY",
       "t": "The High Republic: The Fallen Star",
       "series": "The High Republic — Phase I",
       "k": "novel",
       "audio": "orig",
       "syn": "The Nihil bring down the great station Starlight Beacon in the era's darkest hour. The devastating climax of Phase I.",
       "qid": "fallenstar",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Claudia+Gray&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-hr-midnight-horizon",
       "y": "230 BBY",
       "t": "The High Republic: Midnight Horizon",
       "k": "novel",
       "audio": "orig",
       "syn": "Masters Cohmac and Kantam bring Padawans Reath and Ram to Corellia to probe a Nihil attack; with bodyguard Crash and Zeen they infiltrate high society — and find a plot aimed at the whole Order.",
       "series": "The High Republic — Phase I",
       "qid": "hrmidnight",
       "asrc": "https://www.penguinrandomhouse.com/books/728327/star-wars-the-high-republic-midnight-horizon-by-daniel-jose-older/"
      },
      {
       "id": "c-the-high-republic-the-battle-for-starlig",
       "y": "230 BBY",
       "t": "The High Republic: The Battle for Starlight",
       "k": "novel",
       "audio": "elc",
       "syn": "Padawans Bell Zettifar and Burryaga find sabotage aboard Starlight Beacon and help evacuate as the Nihil bring the station down. George Mann's storybook retelling of The Fallen Star.",
       "series": "The High Republic — Phase I",
       "asrc": "https://api.audible.com/1.0/catalog/products/B0D8QLSVJF?response_groups=product_desc,product_attrs,contributors,series,category_ladders,product_extended_attrs"
      },
      {
       "id": "c-the-high-republic-eye-of-the-storm",
       "y": "230 BBY",
       "t": "The High Republic: Eye of the Storm",
       "k": "comic",
       "audio": "na",
       "syn": "Traces where the Nihil came from and how their leader Marchion Ro rose, in a two-issue story that closes the first phase of the High Republic.",
       "series": "The High Republic — Phase I",
       "n": "Marvel miniseries (2022), two issues, by Charles Soule and Guillermo Sanna"
      },
      {
       "id": "c-the-high-republic-mission-to-disaster",
       "y": "230 BBY",
       "t": "The High Republic: Mission to Disaster",
       "k": "novel",
       "audio": "orig",
       "syn": "Jedi Knight prodigy Vernestra Rwoh and her Padawan Imri Cantaros get in over their heads with the Nihil.",
       "series": "The High Republic — Phase I",
       "n": "Young-reader novel (2022), by Justina Ireland",
       "asrc": "https://www.audiobooks.com/audiobook/star-wars-the-high-republic-mission-to-disaster/614771"
      },
      {
       "id": "c-the-high-republic-starlight-stories",
       "y": "232–230 BBY",
       "t": "The High Republic: Starlight Stories",
       "k": "novel",
       "audio": "unverified",
       "syn": "Five short High Republic stories by Charles Soule, Cavan Scott and Justina Ireland, set aboard the Starlight Beacon and collected from Star Wars Insider.",
       "series": "The High Republic — Phase I",
       "n": "Titan collection of Star Wars Insider stories, by Charles Soule, Cavan Scott and Justina Ireland"
      },
      {
       "id": "c-eye-of-darkness",
       "y": "229 BBY",
       "t": "The High Republic: The Eye of Darkness",
       "series": "The High Republic — Phase III",
       "k": "novel",
       "audio": "orig",
       "syn": "A year after Starlight's fall, the Jedi fight on beneath the Nihil's Stormwall as Marchion Ro tightens his grip. Phase III opens the war's final act.",
       "qid": "eyeofdarkness",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=George+Mann&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-the-high-republic-tales-of-light-and-lif",
       "y": "c. 396–229 BBY",
       "t": "The High Republic: Tales of Light and Life",
       "k": "novel",
       "audio": "orig",
       "syn": "Nine short stories, ten in one bookseller's edition, reach across the era from the early Jedi to their darkest year behind the Stormwall. The anthology that bridges the phases.",
       "series": "The High Republic — Phase III",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=Tales%20of%20Light%20and%20Life&format=audiobook-overdrive,audiobook-mp3&perPage=12"
      },
      {
       "id": "c-the-high-republic-escape-from-valo",
       "y": "229 BBY",
       "t": "The High Republic: Escape from Valo",
       "k": "novel",
       "audio": "orig",
       "syn": "Ram Jomaram hides his Jedi identity under the Nihil occupation of Valo and takes charge of three young Jedi stranded in an abandoned zoo. A Phase III junior novel.",
       "series": "The High Republic — Phase III",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=Escape%20from%20Valo&format=audiobook-overdrive,audiobook-mp3&perPage=12"
      },
      {
       "id": "c-the-high-republic-shadows-of-starlight",
       "y": "229 BBY",
       "t": "The High Republic: Shadows of Starlight",
       "k": "comic",
       "audio": "na",
       "syn": "In the lost year after Starlight Beacon's fall, the scattered Jedi feel out the Nihil's Stormwall while Yoda stakes everything on a plan of his own. Charles Soule's four-issue bridge into Phase III.",
       "series": "The High Republic — Phase III"
      },
      {
       "id": "c-the-high-republic-adventures-annual-2025",
       "y": "229 BBY",
       "t": "The High Republic Adventures Annual 2025",
       "k": "comic",
       "audio": "na",
       "syn": "Five stories of bravery and Nihil treachery, with Vernestra Rwoh, young Jedi, Churo the Hutt and Baron Boolan, lead toward the looming Battle of Eriadu.",
       "series": "The High Republic — Phase III",
       "n": "Dark Horse annual (January 2025), five stories by several writers. One source gives 229 BBY; the one-shot it leads into is dated 228 BBY"
      },
      {
       "id": "c-defy-the-storm",
       "y": "228 BBY",
       "t": "The High Republic: Defy the Storm",
       "k": "novel",
       "audio": "orig",
       "syn": "A daring mission aims to breach the Stormwall and turn the tide as the era races toward its end. A late Phase III adventure.",
       "series": "The High Republic — Phase III",
       "n": "YA novel",
       "qid": "defythestorm",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=High%20Republic%20Defy%20the%20Storm&format=audiobook-overdrive,audiobook-mp3&perPage=12"
      },
      {
       "id": "c-temptation-of-the-force",
       "y": "228 BBY",
       "t": "The High Republic: Temptation of the Force",
       "k": "novel",
       "audio": "orig",
       "syn": "With the Republic cut off behind the Nihil's Stormwall, the Jedi take desperate risks to strike back at Marchion Ro. The middle of Phase III.",
       "series": "The High Republic — Phase III",
       "qid": "temptationhr",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Tessa+Gratton&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-trials-of-the-jedi",
       "y": "228 BBY",
       "t": "The High Republic: Trials of the Jedi",
       "series": "The High Republic — Phase III",
       "k": "novel",
       "audio": "orig",
       "syn": "The Jedi mount their last stand against Marchion Ro and the horror of the Nameless. The capstone of the entire High Republic publishing era.",
       "qid": "trialsjedi",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=High%20Republic%20Trials%20of%20the%20Jedi&format=audiobook-overdrive,audiobook-mp3&perPage=12"
      },
      {
       "id": "c-the-high-republic-into-the-light",
       "y": "228 BBY",
       "t": "The High Republic: Into the Light",
       "k": "novel",
       "audio": "orig",
       "syn": "Jedi Knights and Padawans have to pull together against the Nihil, the Nameless and a blight that turns whatever it touches to dust.",
       "series": "The High Republic — Phase III",
       "n": "Young adult novel by Claudia Gray",
       "asrc": "https://books.apple.com/us/audiobook/star-wars-the-high-republic-into-the-light-unabridged/id1811801120?uo=2"
      },
      {
       "id": "c-the-high-republic-a-valiant-vow",
       "y": "228 BBY",
       "t": "The High Republic: A Valiant Vow",
       "k": "novel",
       "audio": "orig",
       "syn": "Padawans and younglings must work as a team to halt a spreading blight while crab-like scavenger droids wreck everything in their way.",
       "series": "The High Republic — Phase III",
       "n": "Middle-grade novel by Justina Ireland",
       "asrc": "https://www.audible.com/pd/B0F22GRQFB"
      },
      {
       "id": "c-the-high-republic-beware-the-nameless",
       "y": "228 BBY",
       "t": "The High Republic: Beware the Nameless",
       "k": "novel",
       "audio": "orig",
       "syn": "A relief team in the Occlusion Zone finds young stowaways aboard, and a distress call leads them to a world where the Nameless lurk.",
       "series": "The High Republic — Phase III",
       "n": "Middle-grade novel by Zoraida Córdova",
       "asrc": "https://static.audiobooksnow.com/audiobook/star-wars-the-high-republic-beware-the-nameless/10402212/"
      },
      {
       "id": "c-the-high-republic-tears-of-the-nameless",
       "y": "228 BBY",
       "t": "The High Republic: Tears of the Nameless",
       "k": "novel",
       "audio": "orig",
       "syn": "Over a year after Starlight Beacon fell, Reath Silas and Padawan Amadeo Azzazzo investigate the Nameless, creatures once thought a myth.",
       "series": "The High Republic — Phase III",
       "n": "Young adult novel by George Mann",
       "asrc": "https://www.audiobooks.com/audiobook/star-wars-the-high-republic-tears-of-the-nameless/818453"
      },
      {
       "id": "c-the-high-republic-tempest-breaker",
       "y": "228 BBY",
       "t": "The High Republic: Tempest Breaker",
       "k": "novel",
       "audio": "orig",
       "syn": "The Jedi make an uneasy pact with Lourna Dee, a former Tempest Runner, to track down the Nihil scientist who may know how to stop the blight.",
       "series": "The High Republic — Phase III",
       "n": "Audio drama by Cavan Scott, released 2024; script published 2025",
       "asrc": "https://www.starwars.com/news/star-wars-the-high-republic-tempest-breaker"
      },
      {
       "id": "c-the-high-republic-fear-of-the-jedi",
       "y": "228 BBY",
       "t": "The High Republic: Fear of the Jedi",
       "k": "comic",
       "audio": "na",
       "syn": "As the fighting in the Nihil Occlusion Zone grows fiercer, Jedi Master Keeve Trennis is set on a path that will change her life for good.",
       "series": "The High Republic — Phase III",
       "n": "Marvel miniseries (2025) by Cavan Scott and Marika Cresta"
      },
      {
       "id": "c-the-high-republic-adventures-crash-landi",
       "y": "228 BBY",
       "t": "The High Republic Adventures: Crash Landing",
       "k": "comic",
       "audio": "na",
       "syn": "Crash Ongwa and her ragtag crew carry on their fight against everyone who had a hand in helping the Nihil infiltrate and take hold of their corner of the galaxy.",
       "series": "The High Republic — Phase III",
       "n": "Dark Horse one-shot (March 2024), by Daniel José Older"
      },
      {
       "id": "c-the-high-republic-adventures-saber-for-h",
       "y": "228 BBY",
       "t": "The High Republic Adventures: Saber for Hire",
       "k": "comic",
       "audio": "na",
       "syn": "Saber-for-hire Ty Yorrick learns what real fear is when she confronts a Nameless, in a struggle that bears on the fate of those who are sensitive to the Force.",
       "series": "The High Republic — Phase III",
       "n": "Dark Horse miniseries (2024), four issues, by Cavan Scott"
      },
      {
       "id": "c-the-high-republic-adventures-echoes-of-f",
       "y": "228 BBY",
       "t": "The High Republic Adventures: Echoes of Fear",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Knight Reath Silas and Padawan Amadeo Azzazzo research the fabled Echo Stones, and come upon the legend of a Sith Lord and his quest to solve an ancient puzzle.",
       "series": "The High Republic — Phase III",
       "n": "Dark Horse miniseries (2024), four issues, by George Mann, art by Vincenzo Riccardi"
      },
      {
       "id": "c-the-high-republic-adventures-crash-and-b",
       "y": "228 BBY",
       "t": "The High Republic Adventures: Crash and Burn",
       "k": "comic",
       "audio": "na",
       "syn": "Crash Ongwa joins forces with Krix Kamerat, once a member of the Nihil, to attempt what seems impossible: tracking down their leader, Marchion Ro.",
       "series": "The High Republic — Phase III",
       "n": "Dark Horse one-shot (September 2024), by Daniel José Older"
      },
      {
       "id": "c-the-high-republic-adventures-dispatches-",
       "y": "228 BBY",
       "t": "The High Republic Adventures: Dispatches from the Occlusion Zone",
       "k": "comic",
       "audio": "na",
       "syn": "With modern technology useless inside the Occlusion Zone, the Jedi must find other ways to communicate with one another across Nihil-held space.",
       "series": "The High Republic — Phase III",
       "n": "Dark Horse miniseries (2024–25), four issues, by Daniel José Older, Alyssa Wong and Cavan Scott"
      },
      {
       "id": "c-the-high-republic-adventures-the-wedding",
       "y": "228 BBY",
       "t": "The High Republic Adventures: The Wedding Spectacular",
       "k": "comic",
       "audio": "na",
       "syn": "Guests from across the galaxy gather on Eriadu for the wedding of Lula Talisola and Zeen Mrala, young freedom fighters who have been resisting the Nihil.",
       "series": "The High Republic — Phase III",
       "n": "Dark Horse one-shot (December 2024), by Daniel José Older"
      },
      {
       "id": "c-the-high-republic-adventures-the-battle-",
       "y": "228 BBY",
       "t": "The High Republic Adventures: The Battle of Eriadu",
       "k": "comic",
       "audio": "na",
       "syn": "As war comes to Eriadu, two friends find themselves standing on opposite sides of a battle between the Nihil and those who are resisting them.",
       "series": "The High Republic — Phase III",
       "n": "Dark Horse one-shot (April 2025), by Alyssa Wong"
      },
      {
       "id": "c-the-high-republic-the-edge-of-balance",
       "y": "232–228 BBY",
       "t": "The High Republic: The Edge of Balance",
       "k": "comic",
       "audio": "na",
       "syn": "Jedi Knight Lily Tora-Asi must protect displaced civilians from the Drengir, and later defends the Jedi temple on Banchii against the Nihil and the Nameless.",
       "series": "The High Republic — Phase I",
       "n": "Viz original manga (2021–25), four volumes, by Shima Shinya, Justina Ireland and Daniel José Older, art by Mizuki Sakakibara"
      },
      {
       "id": "c-the-high-republic-the-edge-of-balance--2",
       "y": "228 BBY",
       "t": "The High Republic: The Edge of Balance: Premonition",
       "k": "comic",
       "audio": "na",
       "syn": "While Jedi Knights fight to defend the temple on Banchii, Master Yoda must keep the younglings safe from the weapon that Marchion Ro has turned on the Jedi.",
       "series": "The High Republic — Phase III",
       "n": "Viz manga (April 2025), by Daniel José Older"
      },
      {
       "id": "c-the-vow-of-silver-dawn",
       "y": "200 BBY",
       "t": "The Vow of Silver Dawn",
       "k": "novel",
       "audio": "unverified",
       "syn": "A Jedi Padawan separated from his master joins a band of smugglers and pulls at a corporate conspiracy. The first Chinese-original Star Wars novel, serialized online in China."
      },
      {
       "id": "c-acolyte-wayseeker",
       "y": "c. 150 BBY",
       "t": "The Acolyte: Wayseeker",
       "k": "novel",
       "audio": "orig",
       "syn": "Jedi Master Vernestra Rwoh, long a wandering Wayseeker, is drawn back to Coruscant, where a senator has asked for her and dangerous weapons threaten the Republic.",
       "qid": "wayseeker",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Justina%20Ireland&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-the-acolyte-the-crystal-crown",
       "y": "136 BBY",
       "t": "The Acolyte: The Crystal Crown",
       "k": "novel",
       "audio": "orig",
       "syn": "Padawans Jecki Lon and Yord, who don't get along, are guests at a world's coming-of-age ritual until it is disrupted and they must protect their new friends.",
       "n": "Young adult novel by Tessa Gratton, tie-in to The Acolyte. Sources differ on the year: 136 or 134 BBY",
       "asrc": "https://static.audiobooksnow.com/audiobook/star-wars-the-acolyte-the-crystal-crown/10428776/"
      },
      {
       "id": "c-the-acolyte-kelnacca",
       "y": "230–133 BBY",
       "t": "The Acolyte: Kelnacca",
       "k": "comic",
       "audio": "na",
       "syn": "Dying Jedi Master Yarzion Vell thinks back to his training as a Padawan under Kelnacca, a silent Wookiee Jedi, while his own student wonders who will teach her.",
       "n": "Marvel one-shot (2024); the span runs from the remembered training to the frame"
      },
      {
       "id": "c-the-acolyte",
       "y": "132 BBY",
       "t": "The Acolyte",
       "k": "tv",
       "audio": "na",
       "syn": "A Jedi investigates a string of killings tied to his past and a hidden dark-side power in the era's twilight. The first live-action venture into the High Republic.",
       "n": "TV (2024)",
       "qid": "acolytetv"
      }
     ]
    },
    {
     "era": "Fall of the Jedi",
     "range": "48–19 BBY",
     "items": [
      {
       "id": "c-hyperspace-stories-mace",
       "y": "48 BBY",
       "t": "Hyperspace Stories: Mace",
       "k": "comic",
       "audio": "na",
       "syn": "After bungling a sensitive assignment, a young Mace Windu is sent to protect an alien king, whose abduction pulls him into a conspiracy of politicians and revolutionaries.",
       "n": "Dark Horse graphic novel (2026), by Justina Ireland, art by Georges Duarte"
      },
      {
       "id": "c-mace-windu",
       "y": "c. 44 BBY",
       "t": "Mace Windu",
       "k": "comic",
       "audio": "na",
       "syn": "Before joining the Council, Mace Windu breaks out of an underwater prison on Devshi, then heads to Ro Mira to find Azita Cruuz, who is offering a dangerous fuel formula.",
       "n": "Marvel miniseries (2024) — distinct from the 2017 Jedi of the Republic series"
      },
      {
       "id": "c-padawan",
       "y": "c. 41 BBY",
       "t": "Padawan",
       "k": "novel",
       "audio": "orig",
       "syn": "A teenage Obi-Wan, left to his own devices, takes an unsanctioned trip to an abandoned world.",
       "qid": "padawan",
       "asrc": "https://www.penguinrandomhouse.com/books/727986/star-wars-padawan-by-kiersten-white/"
      },
      {
       "id": "c-jedi-fallen-order-dark-temple",
       "y": "41 BBY",
       "t": "Jedi: Fallen Order — Dark Temple",
       "k": "comic",
       "audio": "na",
       "syn": "The Jedi Council sends Master Eno Cordova and his impulsive Padawan Cere Junda to remote Ontotho to oversee a temple dig, where local resistance fighters and security troops clash.",
       "n": "Marvel miniseries (2019), five issues, by Matthew Rosenberg and Paolo Villanelli; prequel to the Respawn game. Filed on the Cordova and Cere story (41 BBY); it opens on a later Imperial-era scene"
      },
      {
       "id": "c-master-and-apprentice",
       "y": "40 BBY",
       "t": "Master & Apprentice",
       "k": "novel",
       "audio": "orig",
       "syn": "A young Obi-Wan and a conflicted Qui-Gon navigate a fraught mission that tests their bond before The Phantom Menace. Claudia Gray's study of the pair.",
       "qid": "masterapprentice",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Claudia%20Gray&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-darth-maul-2017",
       "y": "33 BBY",
       "t": "Darth Maul (2017)",
       "k": "comic",
       "audio": "na",
       "syn": "Barred from hunting Jedi, Maul defies Sidious and joins Cad Bane and Aurra Sing at a crime lord's auction to take a captured Padawan for himself. Cullen Bunn's Marvel miniseries."
      },
      {
       "id": "c-the-living-force",
       "y": "33 BBY",
       "t": "The Living Force",
       "k": "novel",
       "audio": "orig",
       "syn": "The whole Jedi Council leaves the Temple for a failing outpost world, one year before the blockade of Naboo.",
       "qid": "livingforce",
       "asrc": "https://www.penguinrandomhouse.com/books/714038/star-wars-the-living-force-by-john-jackson-miller/"
      },
      {
       "id": "c-tpm",
       "y": "32 BBY",
       "t": "Episode I — The Phantom Menace",
       "k": "film",
       "audio": "na",
       "syn": "Sent to negotiate over a trade blockade of Naboo, two Jedi come to the young queen's aid, meet a gifted slave boy on Tatooine and learn that the Sith have returned.",
       "shared": "film-ep1",
       "qid": "tpm"
      },
      {
       "id": "c-queens-peril",
       "y": "32 BBY",
       "t": "Queen's Peril",
       "k": "novel",
       "audio": "orig",
       "syn": "Newly elected at fourteen, Padmé Amidala assembles her handmaidens as the Trade Federation's blockade closes on Naboo. E.K. Johnston's lead-in to The Phantom Menace.",
       "series": "Queen’s trilogy",
       "sn": 2,
       "st": 3,
       "qid": "queensperil",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=E.+K.+Johnston&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-mace-windu-glass-abyss",
       "y": "32 BBY",
       "t": "Mace Windu: The Glass Abyss",
       "k": "novel",
       "audio": "orig",
       "syn": "In the raw aftermath of Qui-Gon’s death, Mace Windu takes a mission that tests what a Jedi may allow himself to feel.",
       "qid": "glassabyss",
       "asrc": "https://www.penguinrandomhouse.com/books/735099/star-wars-mace-windu-the-glass-abyss-by-steven-barnes/"
      },
      {
       "id": "c-jedi-knights",
       "y": "c. 32 BBY",
       "t": "Jedi Knights",
       "k": "comic",
       "audio": "na",
       "syn": "Before the Trade Federation's war, pairs of Jedi take on separate missions across the galaxy, while a mysterious new enemy marks Qui-Gon Jinn for death.",
       "n": "Marvel series (2025–), by Marc Guggenheim; launched with art by Madibek Musabekov. Set in the run-up to The Phantom Menace; no earlier year is stated"
      },
      {
       "id": "c-darth-maul-black-white-red",
       "y": "40–32 BBY",
       "t": "Darth Maul: Black, White & Red",
       "k": "comic",
       "audio": "na",
       "syn": "An anthology of Darth Maul's missions as a Sith: a silent prison ship carrying a cult, a lone conquest of a mining colony, and tests of his patience and loyalty.",
       "n": "Marvel anthology miniseries (2024), four issues, by Benjamin Percy, Greg Pak and Erica Schultz"
      },
      {
       "id": "c-jango-fett-trail-of-lost-hope",
       "y": "33–32 BBY",
       "t": "Jango Fett: Trail of Lost Hope",
       "k": "comic",
       "audio": "na",
       "syn": "Jango Fett takes on a new bounty tied to a stolen artifact at the center of a planetwide war, with Aurra Sing posing a threat along the way.",
       "n": "Marvel miniseries (2024), four issues, by Ethan Sacks"
      },
      {
       "id": "c-hyperspace-stories-qui-gon-jinn",
       "y": "62–32 BBY",
       "t": "Hyperspace Stories: Qui-Gon Jinn",
       "k": "comic",
       "audio": "na",
       "syn": "Across his life, Qui-Gon Jinn pieces together clues about the Brotherhood of the Ninth Door, Force users who may be allies or enemies of the Jedi.",
       "n": "Dark Horse graphic novel (March 2025), by George Mann and Andrea Mutti; three moments of his life. Sources give 62–39 or 32 BBY"
      },
      {
       "id": "c-william-shakespeare-s-the-phantom-of-men",
       "y": "32 BBY",
       "t": "William Shakespeare's The Phantom of Menace",
       "k": "novel",
       "audio": "none",
       "syn": "Episode I retold as an Elizabethan stage play, mostly in blank verse and Early Modern English.",
       "series": "William Shakespeare's Star Wars",
       "n": "Quirk Books (2015), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "c-tpm"
       ],
       "form": "Shakespearean play",
       "asrc": "https://simonandschuster.com.au/books/William-Shakespeares-The-Phantom-of-Menace-Star-Wars-Part-the-First/Ian-Doescher/9798886639780"
      },
      {
       "id": "c-the-phantom-menace-read-along-storybook-",
       "y": "32 BBY",
       "t": "The Phantom Menace Read-Along Storybook and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "A newer storybook-and-CD telling of Episode I with art by Brian Rood, made to be read along with its recording.",
       "series": "Read-Along Storybooks with CD",
       "n": "Disney–Lucasfilm Press (2017), by Elizabeth Schaefer, art by Brian Rood",
       "lay": "retelling",
       "of": [
        "c-tpm"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://starwars.archivum.wiki/article/The_Phantom_Menace_Read-Along_Storybook_and_CD"
      },
      {
       "id": "c-the-phantom-menace-idw-graphic-novel-ada",
       "y": "32 BBY",
       "t": "The Phantom Menace (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "About 80 pages retelling Episode I, in which Qui-Gon and Obi-Wan rescue Queen Amidala and meet Anakin; adapted by Alessandro Ferrari and first made for Europe.",
       "series": "IDW film graphic novels",
       "n": "IDW (2021), by Alessandro Ferrari",
       "lay": "retelling",
       "of": [
        "c-tpm"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-obi-wan-anakin-comic",
       "y": "29 BBY",
       "t": "Obi-Wan & Anakin",
       "k": "comic",
       "audio": "na",
       "syn": "Master and young apprentice, still uneasy together, marooned on a world at war with itself.",
       "qid": "obiwananakin"
      },
      {
       "id": "c-queens-shadow",
       "y": "28 BBY",
       "t": "Queen's Shadow",
       "k": "novel",
       "audio": "orig",
       "syn": "Padmé steps down as queen and finds her footing as a senator amid political danger. Bridges The Phantom Menace and Attack of the Clones.",
       "series": "Queen’s trilogy",
       "sn": 1,
       "st": 3,
       "qid": "queensshadow",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=E.+K.+Johnston&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-hyperspace-stories-tides-of-terror",
       "y": "24 BBY",
       "t": "Hyperspace Stories: Tides of Terror",
       "k": "comic",
       "audio": "na",
       "syn": "Kit Fisto, Mace Windu, Shaak Ti and Nahdar Vebb investigate an underwater research station on Tordus, where flooding and giant sea monsters threaten those inside.",
       "n": "Dark Horse miniseries (2025), by George Mann and Luis Morocho"
      },
      {
       "id": "c-aotc",
       "y": "22 BBY",
       "t": "Episode II — Attack of the Clones",
       "k": "film",
       "audio": "na",
       "syn": "An assassination plot exposes a secret clone army and ignites the Clone Wars as Anakin and Padmé fall in love.",
       "shared": "film-ep2",
       "qid": "aotc"
      },
      {
       "id": "c-queens-hope",
       "y": "22 BBY",
       "t": "Queen's Hope",
       "series": "Queen’s trilogy",
       "sn": 3,
       "st": 3,
       "k": "novel",
       "audio": "orig",
       "syn": "In the first days of the Clone Wars, a newly and secretly married Padmé slips away on a mission while Sabé stands in for her in the Senate — and discovers how much of herself the double role consumes.",
       "qid": "queenshope",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=Queen%27s%20Hope&format=audiobook-overdrive,audiobook-mp3&perPage=12"
      },
      {
       "id": "c-clone-wars-film",
       "y": "22 BBY",
       "t": "The Clone Wars",
       "series": "The Clone Wars",
       "k": "film",
       "audio": "na",
       "syn": "Anakin and his new Padawan Ahsoka Tano take on a rescue mission across the war-torn galaxy. The theatrical launch of the animated series.",
       "n": "Film (2008)",
       "qid": "cwfilm"
      },
      {
       "id": "c-clone-wars-tv",
       "y": "22–19 BBY",
       "t": "The Clone Wars",
       "series": "The Clone Wars",
       "k": "tv",
       "audio": "na",
       "syn": "The landmark animated series charts the Clone Wars across the galaxy, deepening Anakin, Obi-Wan, and especially Ahsoka. Seven seasons that reshaped the prequel era.",
       "qid": "clonewars",
       "n": "TV (2008–2020)"
      },
      {
       "id": "c-tales-of-the-jedi",
       "y": "22 BBY",
       "t": "Tales of the Jedi",
       "k": "tv",
       "audio": "na",
       "syn": "Animated shorts tracing two paths: Ahsoka's life across the war and Count Dooku's slow fall to the dark side. Filoni's elegiac prequel-era anthology.",
       "n": "TV (2022)",
       "qid": "talesjeditv"
      },
      {
       "id": "c-brotherhood",
       "y": "22 BBY",
       "t": "Brotherhood",
       "k": "novel",
       "audio": "orig",
       "syn": "In the war's opening days, newly knighted Anakin and Obi-Wan are tested on Cato Neimoidia as their friendship is forged under fire. Mike Chen's bridge into the Clone Wars.",
       "qid": "brotherhood",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Mike%20Chen&keywords=Star%20Wars&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-jar-jar",
       "y": "22 BBY",
       "t": "Jar Jar",
       "k": "comic",
       "audio": "na",
       "syn": "Summoned by Jedi Kelleran Beq to the mining world Urubai, Jar Jar Binks confronts what Palpatine's emergency powers, which he voted for, have set loose.",
       "n": "Marvel one-shot (2026) by Marc Guggenheim and Ahmed Best, art by Kieran McKeown and Laura Braga; released 11 Feb 2026"
      },
      {
       "id": "c-jedi-of-the-republic-mace-windu",
       "y": "c. 22 BBY",
       "t": "Jedi of the Republic — Mace Windu",
       "k": "comic",
       "audio": "na",
       "syn": "At the dawn of the Clone Wars, the Jedi find themselves generals in the Army of the Republic, and Mace Windu leads a small unit of them into battle.",
       "n": "Marvel miniseries (2017), five issues, by Matt Owens and Denys Cowan — distinct from the 2024 Mace Windu series"
      },
      {
       "id": "c-dooku-jedi-lost",
       "y": "23–22 BBY",
       "t": "Dooku: Jedi Lost",
       "k": "novel",
       "audio": "orig",
       "syn": "The path of the young Count Dooku from idealistic Jedi to disillusioned aristocrat, traced through his apprentice Asajj Ventress's investigation. A full-cast audio drama.",
       "n": "Audio drama",
       "qid": "dookulost",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Cavan%20Scott&keywords=Dooku&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-hyperspace-stories-grievous",
       "y": "22–21 BBY",
       "t": "Hyperspace Stories: Grievous",
       "k": "comic",
       "audio": "na",
       "syn": "Count Dooku sends General Grievous to conquer the jungle world Katou, where Jedi Knight Cardiff Baye and his clones arrive and are hunted through the forest.",
       "n": "Dark Horse graphic novel (March 2026), by Michael Moreci and Caio Filipe. Sources give 22 or 21 BBY"
      },
      {
       "id": "c-william-shakespeare-s-the-clone-army-att",
       "y": "22 BBY",
       "t": "William Shakespeare's The Clone Army Attacketh",
       "k": "novel",
       "audio": "unverified",
       "syn": "Episode II retold as an Elizabethan stage play, mostly in blank verse and Early Modern English.",
       "series": "William Shakespeare's Star Wars",
       "n": "Quirk Books (2015), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "c-aotc"
       ],
       "form": "Shakespearean play"
      },
      {
       "id": "c-attack-of-the-clones-read-along-storyboo",
       "y": "22 BBY",
       "t": "Attack of the Clones Read-Along Storybook and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "An illustrated storybook-and-CD set that goes back through Episode II, one of the prequel read-alongs issued in early 2017.",
       "series": "Read-Along Storybooks with CD",
       "n": "Disney–Lucasfilm Press (2017), by Elizabeth Schaefer",
       "lay": "retelling",
       "of": [
        "c-aotc"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://youtini.com/book/attack-of-the-clones-read-along-storybook"
      },
      {
       "id": "c-attack-of-the-clones-idw-graphic-novel-a",
       "y": "22 BBY",
       "t": "Attack of the Clones (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "IDW's comic of Episode II for young readers and longtime fans: Obi-Wan and Anakin guard Padmé after an assassination attempt and uncover a threat to the Republic.",
       "series": "IDW film graphic novels",
       "n": "IDW (2021), by Alessandro Ferrari",
       "lay": "retelling",
       "of": [
        "c-aotc"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-age-of-republic",
       "y": "20 BBY",
       "t": "Star Wars: Age of Republic",
       "k": "comic",
       "audio": "na",
       "syn": "Single-issue character studies of prequel-era heroes and villains — Qui-Gon, Obi-Wan, Anakin, Maul, Dooku, and more. Marvel's spotlight anthology.",
       "qid": "ageofrepublic"
      },
      {
       "id": "c-the-bad-batch-rogue-agents",
       "y": "20 BBY",
       "t": "The Bad Batch: Rogue Agents",
       "k": "comic",
       "audio": "na",
       "syn": "Clone Force 99 hunts a vanished Separatist scientist and his dangerous invention, only to find rivals on the same trail, including Aurra Sing and her rogue agents.",
       "n": "Dark Horse Hyperspace Stories, four issues (Dec 2025 to Jun 2026), collected Nov 2026; sequel to Ghost Agents"
      },
      {
       "id": "c-the-bad-batch-ghost-agents",
       "y": "20 BBY",
       "t": "The Bad Batch: Ghost Agents",
       "k": "comic",
       "audio": "na",
       "syn": "Hunter, Wrecker, Crosshair and Tech track a Separatist ghost agent behind a heist on Coruscant into the galaxy’s seedier corners, among kingpins and thugs.",
       "n": "Dark Horse Hyperspace Stories miniseries (2025), five issues, by Michael Moreci and Reese Hannigan"
      },
      {
       "id": "c-rots",
       "y": "19 BBY",
       "t": "Episode III — Revenge of the Sith",
       "k": "film",
       "audio": "na",
       "syn": "As the Clone Wars near their climax, Anakin is torn between the Jedi and Chancellor Palpatine while fear for Padmé consumes him. The tragic hinge of the saga.",
       "shared": "film-ep3",
       "qid": "rots"
      },
      {
       "id": "c-darth-maul-son-of-dathomir",
       "y": "19 BBY",
       "t": "Darth Maul: Son of Dathomir",
       "k": "comic",
       "audio": "na",
       "syn": "Maul escapes Sidious's prison and rebuilds his Shadow Collective, drawing Mother Talzin into open war on Dathomir. Adapted from four unproduced Clone Wars scripts."
      },
      {
       "id": "c-tales-from-the-nightlands",
       "y": "26 BBY–35 ABY",
       "t": "Tales from the Nightlands",
       "k": "comic",
       "audio": "na",
       "syn": "On Ryloth, Twi'lek legend says the dead pass into the Nightlands. A boogeyman called the Nightlander slips through and stalks Anakin, then Luke and Leia, then Rey and Finn across three generations.",
       "n": "Dark Horse three-issue miniseries (Cavan Scott, Sept-Dec 2025), collected in hardcover 24 Mar 2026. One story per era: 26 BBY, 3 ABY and 35 ABY (youtini)"
      },
      {
       "id": "c-zero-company",
       "y": "19 BBY",
       "t": "Zero Company",
       "k": "game",
       "audio": "na",
       "syn": "Late in the Clone Wars, former Republic officer Hawks leads an elite squad of operatives for hire against an emerging threat that could consume the whole galaxy.",
       "n": "Tactics game by Bit Reactor with Respawn, published by Electronic Arts (27 August 2026). The year comes from one source"
      },
      {
       "id": "c-dark-disciple",
       "y": "19 BBY",
       "t": "Dark Disciple",
       "k": "novel",
       "audio": "orig",
       "syn": "The Jedi sanction an assassination of Dooku, pairing rogue Jedi Quinlan Vos with the former Sith acolyte Asajj Ventress. Adapted from unproduced Clone Wars episodes.",
       "qid": "darkdisciple",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Christie%20Golden&keywords=Star%20Wars&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-the-clone-wars-stories-of-light-and-dark",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Stories of Light and Dark",
       "k": "novel",
       "audio": "orig",
       "syn": "Eleven stories revisit moments of the Clone Wars series: assassination attempts, stolen bounties and lost loves, with Anakin, Yoda, Ahsoka Tano and Count Dooku.",
       "n": "Young-reader anthology (2020) of eleven stories, ten of them retelling episodes of the series, by eleven authors",
       "asrc": "https://books.apple.com/us/audiobook/star-wars-the-clone-wars-stories-of-light/id1529011830"
      },
      {
       "id": "c-hyperspace-stories",
       "y": "22 BBY–35 ABY",
       "t": "Hyperspace Stories",
       "k": "comic",
       "audio": "na",
       "syn": "Dark Horse anthology of separate stories, from Yoda and Mace Windu fighting Count Dooku to Luke and Leia raiding a base and Rey and Chewbacca facing a bounty hunter.",
       "n": "Dark Horse anthology series (2022–23), twelve issues and an annual, by Cecil Castellucci, Amanda Deibert and Michael Moreci"
      },
      {
       "id": "c-lego-star-wars-droid-tales",
       "y": "—",
       "t": "LEGO Star Wars: Droid Tales",
       "k": "tv",
       "audio": "na",
       "syn": "C-3PO recounts the first six films in his own comic way, inside a new frame story in which R2-D2 is kidnapped after Endor and Threepio and Admiral Ackbar give chase.",
       "series": "LEGO Star Wars",
       "n": "Disney XD (2015), 5 episodes, by Michael Price, Matty Smith, Mick Kelly, directed by Michael Hegner, Martin Skov",
       "lay": "other",
       "of": [
        "c-tpm",
        "c-aotc",
        "c-rots",
        "c-anh",
        "c-esb",
        "c-rotj"
       ],
       "form": "LEGO series"
      },
      {
       "id": "c-star-wars-the-prequel-trilogy-a-graphic-",
       "y": "32–19 BBY",
       "t": "Star Wars: The Prequel Trilogy – A Graphic Novel",
       "k": "comic",
       "audio": "na",
       "syn": "Single-volume comic version of Episodes I-III, from the meeting with young Anakin on Tatooine to his fall and transformation into Darth Vader.",
       "n": "Disney Lucasfilm Press (2017), by Alessandro Ferrari, art by Matteo Piana, Ingo Römling and others",
       "lay": "retelling",
       "of": [
        "c-tpm",
        "c-aotc",
        "c-rots"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-the-skywalker-saga",
       "y": "32 BBY–34 ABY",
       "t": "The Skywalker Saga",
       "k": "novel",
       "audio": "unverified",
       "syn": "Illustrated single-volume retelling of Episodes I to VIII for ages 10 to 14, seen through the eyes of Anakin, Luke, Leia and Rey.",
       "n": "Published 2019, by Delilah S. Dawson, art by Brian Rood",
       "lay": "retelling",
       "of": [
        "c-tpm",
        "c-aotc",
        "c-rots",
        "c-anh",
        "c-esb",
        "c-rotj",
        "c-tfa",
        "c-tlj"
       ],
       "form": "Illustrated retelling"
      },
      {
       "id": "c-lego-star-wars-the-skywalker-saga",
       "y": "—",
       "t": "LEGO Star Wars: The Skywalker Saga",
       "k": "game",
       "audio": "na",
       "syn": "All nine saga films rebuilt as a new game: start with any trilogy, five main levels per film, explorable planets between them and an optional mumble-only mode.",
       "series": "LEGO Star Wars",
       "n": "Warner Bros. Games (2022), developed by Traveller's Tales, directed by James McLoughlin",
       "lay": "other",
       "of": [
        "c-tpm",
        "c-aotc",
        "c-rots",
        "c-anh",
        "c-esb",
        "c-rotj",
        "c-tfa",
        "c-tlj",
        "c-tros"
       ],
       "form": "LEGO game"
      },
      {
       "id": "c-star-wars-die-skywalker-saga-german-film",
       "y": "32 BBY–35 ABY",
       "t": "Star Wars: Die Skywalker Saga (German film audio dramas)",
       "k": "novel",
       "audio": "orig",
       "syn": "German-language audio dramas of the nine saga films, built on the dubbed film voices and sound; gathered as a nine-CD box of more than ten and a half hours.",
       "n": "Walt Disney Records, German (box set 2024, single discs earlier), by Oliver Döring and Gabriele Bingenheimer",
       "lay": "retelling",
       "of": [
        "c-tpm",
        "c-aotc",
        "c-rots",
        "c-anh",
        "c-esb",
        "c-rotj",
        "c-tfa",
        "c-tlj",
        "c-tros"
       ],
       "form": "Audio drama",
       "asrc": "https://www.exlibris.ch/de/musik/cd/star-wars/star-wars-die-skywalker-saga-9cd-hoerspielbox/id/0050087552954/"
      },
      {
       "id": "c-the-clone-wars-season-7-volume-1-screen-",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Season 7: Volume 1 (Screen Comix)",
       "k": "comic",
       "audio": "na",
       "syn": "320-page photo-comic retelling the first six episodes of the seventh season, using the show's own frames and dialogue.",
       "series": "Screen Comix",
       "n": "Random House (2020)",
       "lay": "retelling",
       "of": [
        "c-clone-wars-tv"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-the-clone-wars-ahsoka-vs-maul-screen-com",
       "y": "22–19 BBY",
       "t": "The Clone Wars: Ahsoka vs. Maul (Screen Comix)",
       "k": "comic",
       "audio": "na",
       "syn": "Screen Comix paperback for young readers retelling episodes 9 and 10 of the final season, as Ahsoka Tano and Bo-Katan Kryze set out to capture Maul.",
       "series": "Screen Comix",
       "n": "Random House (2023)",
       "lay": "retelling",
       "of": [
        "c-clone-wars-tv"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-william-shakespeare-s-tragedy-of-the-sit",
       "y": "19 BBY",
       "t": "William Shakespeare's Tragedy of the Sith's Revenge",
       "k": "novel",
       "audio": "unverified",
       "syn": "Episode III retold as an Elizabethan stage play, mostly in blank verse and Early Modern English.",
       "series": "William Shakespeare's Star Wars",
       "n": "Quirk Books (2015), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "c-rots"
       ],
       "form": "Shakespearean play"
      },
      {
       "id": "c-revenge-of-the-sith-read-along-storybook",
       "y": "19 BBY",
       "t": "Revenge of the Sith Read-Along Storybook and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "An illustrated storybook-and-CD set that goes back through Episode III, one of the prequel read-alongs issued in early 2017.",
       "series": "Read-Along Storybooks with CD",
       "n": "Disney–Lucasfilm Press (2017), by Elizabeth Schaefer",
       "lay": "retelling",
       "of": [
        "c-rots"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://youtini.com/book/revenge-of-the-sith-read-along-storybook"
      }
     ]
    },
    {
     "era": "Reign of the Empire",
     "range": "19–5 BBY",
     "items": [
      {
       "id": "c-mask-of-fear",
       "y": "19 BBY",
       "t": "The Mask of Fear",
       "series": "Reign of the Empire",
       "k": "novel",
       "audio": "orig",
       "syn": "In the Empire's first months, Mon Mothma, Bail Organa, and Saw Gerrera each grope toward resistance as Palpatine consolidates power. Alexander Freed opens a trilogy in the spirit of Andor.",
       "sn": 1,
       "st": 3,
       "n": "Trilogy in progress",
       "qid": "maskfear",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Alexander+Freed&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-bad-batch",
       "y": "19 BBY",
       "t": "The Bad Batch",
       "k": "tv",
       "audio": "na",
       "syn": "Clone Force 99, a squad of misfit clones, goes rogue in the Empire's early days and adopts the young clone Omega. Three seasons across the Empire's consolidation.",
       "qid": "badbatch",
       "n": "TV (2021–2024)"
      },
      {
       "id": "c-kanan-comic",
       "y": "19 BBY",
       "t": "Kanan",
       "k": "comic",
       "audio": "na",
       "syn": "Depa Billaba’s Padawan survives Order 66 when his own clones open fire; Greg Weisman traces how the hunted boy Caleb Dume buried his name to become Rebels’ Kanan Jarrus.",
       "qid": "kanancomic"
      },
      {
       "id": "c-vader-comic",
       "y": "19 BBY",
       "t": "Darth Vader",
       "k": "comic",
       "audio": "na",
       "syn": "Marvel's Vader series follows the Dark Lord hunting Jedi survivors, crushing rivals, and reckoning with his past. A defining canon portrait of Vader.",
       "n": "Marvel comic (2017–18)",
       "qid": "vadercomic"
      },
      {
       "id": "c-thrawn-ascendancy",
       "y": "19 BBY",
       "t": "Thrawn Ascendancy",
       "k": "novel",
       "audio": "orig",
       "syn": "Before he served the Empire, Thrawn rose through the Chiss Ascendancy in the Unknown Regions, defending his people from hidden threats. Zahn's trilogy of his origins (Chaos Rising, Greater Good, Lesser Evil).",
       "n": "Trilogy — one entry",
       "qid": "ascendancy",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&keywords=Ascendancy&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-master-of-evil",
       "y": "19 BBY",
       "t": "Master of Evil",
       "k": "novel",
       "audio": "orig",
       "syn": "Newly made Darth Vader chases the power to conquer death, and the Emperor, strangely supportive, sends him to the Diso system after a shaman said to raise the dead.",
       "n": "Adult novel by Adam Christopher (November 2025)",
       "asrc": "https://www.audible.com/pd/Star-Wars-Master-of-Evil-Audiobook/B0F8VZTJVZ"
      },
      {
       "id": "c-the-bad-batch-junior-novelization",
       "y": "19 BBY",
       "t": "The Bad Batch (junior novelization)",
       "k": "novel",
       "audio": "unverified",
       "syn": "French-market novel for young readers adapting the series: Clone Force 99 refuses the order to kill the Jedi and flees with Omega from Imperial pursuit.",
       "n": "Hachette Jeunesse (2023), by S.T. Bende; published in French only",
       "lay": "retelling",
       "of": [
        "c-bad-batch"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "c-tales-of-the-empire",
       "y": "18 BBY",
       "t": "Tales of the Empire",
       "k": "tv",
       "audio": "na",
       "syn": "Animated shorts following Morgan Elsbeth's rise under the Empire and a former Jedi's grim path. The dark companion to Tales of the Jedi.",
       "n": "TV (2024)",
       "qid": "talesempire"
      },
      {
       "id": "c-ahsoka-novel",
       "y": "18 BBY",
       "t": "Ahsoka",
       "k": "novel",
       "audio": "orig",
       "syn": "After surviving Order 66, Ahsoka Tano finds her way from hiding into the nascent rebellion. E.K. Johnston bridges the Clone Wars and Rebels.",
       "qid": "ahsokanovel",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=E.%20K.%20Johnston&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-catalyst",
       "y": "21–17 BBY",
       "t": "Catalyst",
       "k": "novel",
       "audio": "orig",
       "syn": "Galen Erso's research is exploited by Orson Krennic to build the Death Star, straining the Erso family to breaking. James Luceno's direct prequel to Rogue One.",
       "qid": "catalyst",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=James%20Luceno&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-tales-of-the-underworld",
       "y": "18 BBY",
       "t": "Tales of the Underworld",
       "k": "tv",
       "audio": "na",
       "syn": "Animated shorts following a resurrected Asajj Ventress in the early Empire and a young Cad Bane's hard road into bounty hunting. The third Tales anthology.",
       "n": "TV (2025)",
       "qid": "talesunderworld"
      },
      {
       "id": "c-adventures-in-wild-space-the-snare",
       "y": "18 BBY",
       "t": "Adventures in Wild Space: The Snare",
       "k": "novel",
       "audio": "orig",
       "syn": "Milo and Lina, with their monkey-lizard Morq and droid CR-8R, fly the Whisper Bird to Thune looking for help, only to find Captain Korda has laid a trap.",
       "series": "Adventures in Wild Space",
       "sn": 1,
       "st": 6,
       "n": "Young-readers book 1 of the series, by Cavan Scott (February 2016)",
       "asrc": "https://audible.co.uk/series/The-Star-Wars-Adventures-in-Wild-Space-Series-Audiobooks/B07DNYH76T"
      },
      {
       "id": "c-adventures-in-wild-space-the-nest",
       "y": "18 BBY",
       "t": "Adventures in Wild Space: The Nest",
       "k": "novel",
       "audio": "orig",
       "syn": "Having got away from Captain Korda, Milo and Lina Graf follow a rebel transmission to a jungle planet as they keep searching for their captured parents.",
       "series": "Adventures in Wild Space",
       "sn": 2,
       "st": 6,
       "n": "Young-readers book 2 of the series, by Tom Huddleston (February 2016)",
       "asrc": "https://audible.co.uk/series/The-Star-Wars-Adventures-in-Wild-Space-Series-Audiobooks/B07DNYH76T"
      },
      {
       "id": "c-adventures-in-wild-space-the-steal",
       "y": "18 BBY",
       "t": "Adventures in Wild Space: The Steal",
       "k": "novel",
       "audio": "orig",
       "syn": "The Graf children head to Lothal to find an ally in the hunt for their parents, but while they are there something precious is stolen from them.",
       "series": "Adventures in Wild Space",
       "sn": 3,
       "st": 6,
       "n": "Young-readers book 3 of the series, by Cavan Scott",
       "asrc": "https://audible.co.uk/series/The-Star-Wars-Adventures-in-Wild-Space-Series-Audiobooks/B07DNYH76T"
      },
      {
       "id": "c-adventures-in-wild-space-the-dark",
       "y": "18 BBY",
       "t": "Adventures in Wild Space: The Dark",
       "k": "novel",
       "audio": "orig",
       "syn": "Milo and Lina are prisoners aboard the bounty hunter Shade's ship, bound for Captain Korda, when a mysterious species attacks and they must rely on fellow captives.",
       "series": "Adventures in Wild Space",
       "sn": 4,
       "st": 6,
       "n": "Young-readers book 4 of the series, by Tom Huddleston",
       "asrc": "https://audible.co.uk/series/The-Star-Wars-Adventures-in-Wild-Space-Series-Audiobooks/B07DNYH76T"
      },
      {
       "id": "c-adventures-in-wild-space-the-cold",
       "y": "18 BBY",
       "t": "Adventures in Wild Space: The Cold",
       "k": "novel",
       "audio": "orig",
       "syn": "Milo and Lina Graf's hunt for their captured parents is ambushed deep in Wild Space, stranding them on a frozen world with an old enemy hunting them. Book five of a young-readers series.",
       "series": "Adventures in Wild Space",
       "sn": 5,
       "st": 6,
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=Adventures%20in%20Wild%20Space&format=audiobook-overdrive,audiobook-mp3&perPage=24"
      },
      {
       "id": "c-adventures-in-wild-space-the-rescue",
       "y": "18 BBY",
       "t": "Adventures in Wild Space: The Rescue",
       "k": "novel",
       "audio": "orig",
       "syn": "The Graf children finally reach the Wild Space world where their parents are held and have to break into a hidden Imperial facility past a full garrison. The series finale, by Tom Huddleston.",
       "series": "Adventures in Wild Space",
       "sn": 6,
       "st": 6,
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=Adventures%20in%20Wild%20Space&format=audiobook-overdrive,audiobook-mp3&perPage=24"
      },
      {
       "id": "c-shadow-of-maul",
       "y": "18 BBY",
       "t": "Shadow of Maul",
       "k": "comic",
       "audio": "na",
       "syn": "On Janix, a neon-lit world the Empire has not touched, Captain Brander Lawson and his droid partner Two Boots probe shady dealings as Maul plots to rebuild his crime syndicate.",
       "n": "Marvel miniseries (2026), five issues, by Benjamin Percy and Madibek Musabekov; prequel to Maul – Shadow Lord"
      },
      {
       "id": "c-sanctuary-a-bad-batch-novel",
       "y": "18 BBY",
       "t": "Sanctuary (A Bad Batch Novel)",
       "k": "novel",
       "audio": "orig",
       "syn": "Hunter, Wrecker, Tech and Omega take paid jobs through Phee to help rebuild the battered island community of Pabu, and the missions lead them into danger from Imperial security.",
       "n": "Adult novel by Lamar Giles (August 2025)",
       "asrc": "https://www.audible.com/pd/Star-Wars-Sanctuary-Audiobook/B0F2T6S6DY"
      },
      {
       "id": "c-maul-shadow-lord",
       "y": "18 BBY",
       "t": "Maul – Shadow Lord",
       "k": "tv",
       "audio": "na",
       "syn": "During the Empire's early years, Maul sets about rebuilding his crime syndicate on the planet Janix and goes looking for a new apprentice.",
       "n": "Disney+ animated series; season 1 is 10 episodes, 6 April to 4 May 2026; season 2 set for 2027"
      },
      {
       "id": "c-adventures-in-wild-space-the-escape",
       "y": "18 BBY",
       "t": "Adventures in Wild Space: The Escape",
       "k": "novel",
       "audio": "orig",
       "syn": "Milo and Lina Graf's parents are seized by the Empire, and the two children set out into the uncharted reaches of Wild Space to find them.",
       "n": "Young-readers prelude (unnumbered) by Cavan Scott (February 2016)",
       "asrc": "https://audible.co.uk/series/The-Star-Wars-Adventures-in-Wild-Space-Series-Audiobooks/B07DNYH76T"
      },
      {
       "id": "c-fallen-order",
       "y": "14 BBY",
       "t": "Jedi: Fallen Order",
       "series": "Star Wars Jedi",
       "k": "game",
       "audio": "na",
       "syn": "Surviving Padawan Cal Kestis is hunted by Inquisitors as he tries to secure a future for the Jedi. The acclaimed action game that launched Cal's story.",
       "qid": "fallenorder",
       "sn": 1,
       "st": 3,
       "n": "Game (2019)"
      },
      {
       "id": "c-tarkin",
       "y": "14 BBY",
       "t": "Tarkin",
       "k": "novel",
       "audio": "orig",
       "syn": "A taut character study of Governor Wilhuff Tarkin as he hunts elusive insurgents with Vader and rises through the Imperial ranks. James Luceno fills in the Death Star’s architect.",
       "qid": "tarkin",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=James%20Luceno&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-lords-of-the-sith",
       "y": "14 BBY",
       "t": "Lords of the Sith",
       "k": "novel",
       "audio": "orig",
       "syn": "Palpatine and Vader are stranded on Ryloth and hunted by Cham Syndulla's fighters. Paul Kemp puts master and apprentice under real threat.",
       "qid": "lordsofsith",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Paul%20S.%20Kemp&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-inquisitor-red-blade",
       "y": "22–14 BBY",
       "t": "Inquisitor: Rise of the Red Blade",
       "k": "novel",
       "audio": "orig",
       "syn": "Padawan Iskat Akaris, long distrusted by her fellow Jedi, takes the chance Order 66 offers and becomes an Imperial Inquisitor. Delilah S. Dawson's dark character study.",
       "qid": "inquisitorred",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Delilah%20S.%20Dawson&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-jedi-fallen-order-manga-adaptation",
       "y": "14 BBY",
       "t": "Jedi: Fallen Order (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Manga of the 2019 game: Cal Kestis, a former Padawan hunted by the Inquisitorius, joins a former Jedi and a pilot to try to revive the Jedi Order. It condenses the game's puzzles and combat.",
       "n": "Panini Manga in Europe (2026), 3 volumes so far, by Mangado and Sideranch; Random House Worlds publishes it in the US from 2027",
       "lay": "retelling",
       "of": [
        "c-fallen-order"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "c-most-wanted",
       "y": "13 BBY",
       "t": "Most Wanted",
       "k": "novel",
       "audio": "orig",
       "syn": "Teenage Han and Qi'ra, low-level thieves in Lady Proxima's gang on Corellia, are thrown together on the run. Rae Carson's prequel to Solo.",
       "qid": "mostwanted",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Rae%20Carson&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-crimson-climb",
       "y": "13–10 BBY",
       "t": "Crimson Climb",
       "k": "novel",
       "audio": "orig",
       "syn": "Dragged back to the White Worms when Han slips free, Qi’ra is plucked from captivity by Crimson Dawn and set before Dryden Vos: prove her worth to the syndicate or die failing.",
       "qid": "crimsonclimb",
       "asrc": "https://www.penguinrandomhouse.com/books/727531/crimson-climb-by-e-k-johnston/"
      },
      {
       "id": "c-jedi-battle-scars",
       "y": "12 BBY",
       "t": "Star Wars Jedi: Battle Scars",
       "k": "novel",
       "audio": "orig",
       "syn": "An Imperial deserter buys the Mantis crew’s help with word of a powerful Imperial technology, and the chase drags Cal, Cere, Merrin, Greez, and BD-1 across the Fifth Brother’s path.",
       "series": "Star Wars Jedi",
       "qid": "battlescars",
       "sn": 2,
       "st": 3,
       "asrc": "https://www.penguinrandomhouse.com/books/717213/star-wars-jedi-battle-scars-by-sam-maggs/"
      },
      {
       "id": "c-a-new-dawn",
       "y": "11 BBY",
       "t": "A New Dawn",
       "k": "novel",
       "audio": "orig",
       "syn": "The purposeful rebel pilot Hera Syndulla and the cynical, haunted ex-Jedi Kanan Jarrus meet and strike their first blow against the Empire. The novel that set up Rebels.",
       "qid": "anewdawn",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=John%20Jackson%20Miller&keywords=Star%20Wars&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-lando-s-luck",
       "y": "11 BBY",
       "t": "Lando's Luck",
       "k": "novel",
       "audio": "orig",
       "syn": "A middle-grade adventure from the days when Lando Calrissian captained the Millennium Falcon, with the droid L3-37 alongside him. Part of the Flight of the Falcon books.",
       "n": "Young-readers novel by Justina Ireland (October 2018)",
       "asrc": "https://www.audible.com/pd/Star-Wars-Landos-Luck-Star-Wars-Flight-of-the-Falcon-Audiobook/1984886509"
      },
      {
       "id": "c-solo",
       "y": "10 BBY",
       "t": "Solo: A Star Wars Story",
       "k": "film",
       "audio": "na",
       "syn": "A young Han Solo escapes Corellia, falls in with a crew of thieves, and meets Chewbacca and Lando on the way to a dangerous heist. The scoundrel’s canon origin.",
       "qid": "solo"
      },
      {
       "id": "c-solo-a-star-wars-story-tales-from-vandor",
       "y": "10 BBY",
       "t": "Solo: A Star Wars Story: Tales from Vandor",
       "k": "ref",
       "audio": "na",
       "syn": "An in-world journal kept at Fort Ypso on frozen Vandor, profiling the smugglers, gangsters and pirates passing through, Han Solo and Lando Calrissian among them."
      },
      {
       "id": "c-beckett",
       "y": "11–10 BBY",
       "t": "Beckett",
       "k": "comic",
       "audio": "na",
       "syn": "Career outlaw Tobias Beckett, veteran of many heists that have cost him dearly, finds the ruthless marauder Enfys Nest determined to take him down.",
       "n": "Marvel one-shot (2018) by Gerry Duggan, art by Marc Laming"
      },
      {
       "id": "c-han-solo-imperial-cadet",
       "y": "13–10 BBY",
       "t": "Han Solo: Imperial Cadet",
       "k": "comic",
       "audio": "na",
       "syn": "Young Han Solo, a thief used to the chaos of back-alley brawls, has to adjust to the order and discipline of the Imperial Navy.",
       "n": "Marvel miniseries (2018–19), five issues, by Robbie Thompson"
      },
      {
       "id": "c-outlaws-low-red-moon",
       "y": "19–10 BBY",
       "t": "Outlaws: Low Red Moon",
       "k": "novel",
       "audio": "orig",
       "syn": "After the Empire destroys his family on false charges, Jaylen becomes Jaylen Vrax and makes his name in the underworld with the droid ND-5, until a clue forces a choice.",
       "n": "Adult novel by Mike Chen (February 2026)",
       "asrc": "https://www.audible.com/pd/Star-Wars-Outlaws-Low-Red-Moon-Audiobook/B0FK6KMP2T"
      },
      {
       "id": "c-lando-double-or-nothing",
       "y": "11–10 BBY",
       "t": "Lando: Double or Nothing",
       "k": "comic",
       "audio": "na",
       "syn": "A young Lando Calrissian, before the Rebellion, before Cloud City and before he lost the Millennium Falcon, stars in a tale that leads up to his appearance in Solo.",
       "n": "Marvel miniseries (2018), five issues, by Rodney Barnes"
      },
      {
       "id": "c-solo-novelization",
       "y": "13–10 BBY",
       "t": "Solo (novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "The Expanded Edition adds Han’s Imperial Navy years and his tribunal, Qi’ra’s past, the Rebellion’s first stirrings, and scenes salvaged from the Kasdans’ alternate script drafts.",
       "series": "Film novelizations",
       "qid": "solonov",
       "asrc": "https://www.overdrive.com/media/4003694/solo",
       "of": [
        "c-solo"
       ],
       "form": "Novelization"
      },
      {
       "id": "c-solo-junior-novelization",
       "y": "10 BBY",
       "t": "Solo (junior novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Joe Schreiber's prose retelling of Solo: A Star Wars Story for readers aged about 8 to 12, separate from Mur Lafferty's adult novelization.",
       "n": "Published 2018, by Joe Schreiber",
       "lay": "retelling",
       "of": [
        "c-solo"
       ],
       "form": "Junior novelization",
       "asrc": "https://audible.com.au/series/Star-Wars-Junior-Novelizations-Audiobooks/B07D4198DN"
      },
      {
       "id": "c-solo-a-star-wars-story-read-along-storyb",
       "y": "10 BBY",
       "t": "Solo: A Star Wars Story Read-Along Storybook and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "A 32-page book-and-CD version of the Han Solo film, with sound effects, word-for-word narration and character voices.",
       "series": "Read-Along Storybooks with CD",
       "n": "Disney–Lucasfilm Press (2018)",
       "lay": "retelling",
       "of": [
        "c-solo"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://www.angusrobertson.com.au/books/solo-a-star-wars-story-read-along-storybook-and-cd-lucasfilm-press/p/9781368016261"
      },
      {
       "id": "c-solo-comic-adaptation",
       "y": "10 BBY",
       "t": "Solo (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Marvel's seven-issue comic version of Solo: A Star Wars Story, written by Robbie Thompson. The collected edition also includes a Beckett one-shot.",
       "n": "Marvel (2018–2019), 7 issues, by Robbie Thompson, art by Will Sliney",
       "lay": "retelling",
       "of": [
        "c-solo"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-solo-idw-graphic-novel-adaptation",
       "y": "10 BBY",
       "t": "Solo (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "IDW's compact all-ages retelling of Solo, about 80 pages, adapted by Alessandro Ferrari with art by Roberto Santillo, originally for European readers.",
       "series": "IDW film graphic novels",
       "n": "IDW (2019), by Alessandro Ferrari, art by Roberto Santillo",
       "lay": "retelling",
       "of": [
        "c-solo"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-jedi-survivor",
       "y": "9 BBY",
       "t": "Jedi: Survivor",
       "series": "Star Wars Jedi",
       "k": "game",
       "audio": "na",
       "syn": "A wearier Cal Kestis is drawn into a hunt for a hidden refuge as the Empire tightens its grip. The darker, larger sequel to Fallen Order.",
       "qid": "survivor",
       "sn": 3,
       "st": 3,
       "n": "Game (2023)"
      },
      {
       "id": "c-obi-wan-kenobi",
       "y": "9 BBY",
       "t": "Obi-Wan Kenobi",
       "k": "tv",
       "audio": "na",
       "syn": "A broken Obi-Wan, hiding on Tatooine, is pulled back into action and a reckoning with Darth Vader. Reuniting McGregor and Christensen.",
       "qid": "obiwan",
       "n": "TV (2022)"
      },
      {
       "id": "c-inquisitors",
       "y": "14–9 BBY",
       "t": "Inquisitors",
       "k": "comic",
       "audio": "na",
       "syn": "Under Darth Vader, the ruthless Inquisitors hunt the Jedi who survived Order 66, among them Tensu Run, who has faced both them and Vader before.",
       "n": "Marvel miniseries (2024), four issues, by Rodney Barnes and Ramon Rosanas"
      },
      {
       "id": "c-obi-wan-kenobi-comic-adaptation",
       "y": "9 BBY",
       "t": "Obi-Wan Kenobi (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Six-issue Marvel miniseries that retells the live-action Disney+ series Obi-Wan Kenobi in comic form, written by Jody Houser with pencils by Salvador Larroca.",
       "n": "Marvel (2023–2024), 6 issues, by Jody Houser, art by Salvador Larroca",
       "lay": "retelling",
       "of": [
        "c-obi-wan-kenobi"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-edge-of-the-abyss",
       "y": "6 BBY",
       "t": "Edge of the Abyss",
       "k": "novel",
       "audio": "orig",
       "syn": "Thirteen years into the Empire, Mon Mothma and Bail Organa lose ground in the Senate while Saw Gerrera feuds with rival rebels, and a captured partisan's secrets endanger them all.",
       "series": "Reign of the Empire",
       "sn": 2,
       "st": 3,
       "n": "Trilogy in progress",
       "asrc": "https://penguinrandomhouse.com/books/755774/star-wars-edge-of-the-abyss-reign-of-the-empire-by-rebecca-roanhorse"
      },
      {
       "id": "c-thrawn",
       "y": "15–2 BBY",
       "t": "Thrawn",
       "series": "Thrawn trilogy",
       "k": "novel",
       "audio": "orig",
       "syn": "The definitive canon origin of Grand Admiral Thrawn: his discovery by the Empire and his ruthless, brilliant ascent. Timothy Zahn reintroduces his signature character.",
       "qid": "thrawncanon",
       "sn": 1,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&title=Thrawn&response_groups=product_desc,product_attrs,contributors,media&num_results=50&content_type=Product"
      },
      {
       "id": "c-thrawn-comic-adaptation",
       "y": "15–2 BBY",
       "t": "Thrawn (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Marvel's six-issue version of Timothy Zahn's 2017 novel: Thrawn climbs the Imperial ranks with Eli Vanto as his aide, while Arihnda Pryce pursues a rise of her own.",
       "n": "Marvel (2018), 6 issues, by Jody Houser, art by Luke Ross",
       "lay": "retelling",
       "of": [
        "c-thrawn"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-thrawn-the-manga",
       "y": "15–2 BBY",
       "t": "Thrawn: The Manga",
       "k": "comic",
       "audio": "na",
       "syn": "Man Tsang's manga of Zahn's novel. Volume 1 covers roughly the first act, from Thrawn's exile from the Chiss Ascendancy into his early Imperial rise, staying closer to the book than Marvel did.",
       "n": "Random House Worlds; Panini in Europe, 2026, volume 1 of a planned 4, art by Man Tsang",
       "lay": "retelling",
       "of": [
        "c-thrawn"
       ],
       "form": "Manga adaptation"
      }
     ]
    },
    {
     "era": "Age of Rebellion",
     "range": "5 BBY–4 ABY",
     "items": [
      {
       "id": "c-rebels",
       "y": "5 BBY",
       "t": "Star Wars Rebels",
       "k": "tv",
       "audio": "na",
       "syn": "The crew of the Ghost wage a personal rebellion on Lothal that grows into something galactic. Filoni's beloved bridge between the prequels and the original trilogy.",
       "qid": "rebels",
       "n": "TV (2014–2018)"
      },
      {
       "id": "c-forces-of-destiny",
       "y": "—",
       "t": "Forces of Destiny",
       "k": "tv",
       "audio": "na",
       "syn": "Two- to three-minute 2D shorts (2017–18) follow Rey, Jyn, Leia, Ahsoka, Padmé, Sabine, and Hera, with Daisy Ridley, Ashley Eckstein, and Mark Hamill among the returning voices.",
       "qid": "forcesofdestiny"
      },
      {
       "id": "c-andor",
       "y": "5 BBY",
       "t": "Andor",
       "k": "tv",
       "audio": "na",
       "syn": "Cassian Andor's transformation from cynical thief to committed revolutionary, across two seasons of grounded political drama. Widely hailed as Star Wars' most adult work, ending at the doorstep of Rogue One.",
       "qid": "andor",
       "n": "TV (2022–2025)"
      },
      {
       "id": "c-servants-of-the-empire",
       "y": "6–4 BBY",
       "t": "Servants of the Empire",
       "k": "novel",
       "audio": "none",
       "syn": "Zare Leonis enters the Imperial Academy on Lothal as a mole, hunting for the sister the Empire made disappear. Four junior novels by Jason Fry that run alongside and inside Star Wars Rebels.",
       "asrc": "https://www.goodreads.com/work/editions/40026670?per_page=100"
      },
      {
       "id": "c-ezra-s-gamble",
       "y": "5 BBY",
       "t": "Ezra’s Gamble",
       "k": "novel",
       "audio": "unverified",
       "syn": "Fourteen-year-old Ezra Bridger is living by himself on Lothal, a planet out on the Outer Rim, in a junior novel tied to Rebels.",
       "n": "Junior novel (2014), by Ryder Windham; prelude to Star Wars Rebels"
      },
      {
       "id": "c-star-wars-rebels-rise-of-the-rebels",
       "y": "5 BBY",
       "t": "Star Wars Rebels: Rise of the Rebels",
       "k": "novel",
       "audio": "unverified",
       "syn": "Prose versions of the four prelude shorts (The Machine in the Ghost, Art Attack, Entanglement, Property of Ezra Bridger) that introduce the Rebels crew.",
       "series": "Star Wars Rebels chapter books",
       "n": "Published 2014, by Michael Kogge",
       "lay": "retelling",
       "of": [
        "c-rebels"
       ],
       "form": "Chapter book"
      },
      {
       "id": "c-star-wars-rebels-droids-in-distress",
       "y": "5 BBY",
       "t": "Star Wars Rebels: Droids in Distress",
       "k": "novel",
       "audio": "unverified",
       "syn": "Chapter book adapting the Spark of Rebellion opener and the episodes Droids in Distress and Rise of the Old Masters from early season one of Rebels.",
       "series": "Star Wars Rebels chapter books",
       "n": "Published 2014, by Michael Kogge",
       "lay": "retelling",
       "of": [
        "c-rebels"
       ],
       "form": "Chapter book"
      },
      {
       "id": "c-star-wars-rebels-the-rebellion-begins",
       "y": "5 BBY",
       "t": "Star Wars Rebels: The Rebellion Begins",
       "k": "novel",
       "audio": "unverified",
       "syn": "Junior novelization of the start of Rebels season one, retelling Ezra's first encounter with the Ghost crew and his decision to join them.",
       "n": "Published 2014, by Michael Kogge",
       "lay": "retelling",
       "of": [
        "c-rebels"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "c-star-wars-rebels-ezra-s-duel-with-danger",
       "y": "5 BBY",
       "t": "Star Wars Rebels: Ezra's Duel with Danger",
       "k": "novel",
       "audio": "unverified",
       "syn": "Chapter book retelling three season one episodes of Rebels: Empire Day, Gathering Forces and Path of the Jedi, as one continuing read.",
       "series": "Star Wars Rebels chapter books",
       "n": "Published 2015, by Michael Kogge",
       "lay": "retelling",
       "of": [
        "c-rebels"
       ],
       "form": "Chapter book"
      },
      {
       "id": "c-star-wars-rebels-battle-to-the-end",
       "y": "5 BBY",
       "t": "Star Wars Rebels: Battle to the End",
       "k": "novel",
       "audio": "unverified",
       "syn": "Chapter book covering the last three episodes of Rebels season one: Call to Action, Rebel Resolve and Fire Across the Galaxy.",
       "series": "Star Wars Rebels chapter books",
       "n": "Published 2015, by Michael Kogge",
       "lay": "retelling",
       "of": [
        "c-rebels"
       ],
       "form": "Chapter book"
      },
      {
       "id": "c-spark-of-rebellion-a-star-wars-rebels-ci",
       "y": "5 BBY",
       "t": "Spark of Rebellion: A Star Wars Rebels Cinestory Comic",
       "k": "comic",
       "audio": "na",
       "syn": "Screen-still comic covering the opening episodes of Rebels season one, as Ezra Bridger falls in with Kanan and the crew of the Ghost.",
       "series": "Cinestory comics",
       "n": "Joe Books (2017), by Dave Filoni and the episodes' other writers",
       "lay": "retelling",
       "of": [
        "c-rebels"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-path-of-the-jedi-a-star-wars-rebels-cine",
       "y": "5 BBY",
       "t": "Path of the Jedi: A Star Wars Rebels Cinestory Comic",
       "k": "comic",
       "audio": "na",
       "syn": "Screen-capture comic of later season one Rebels episodes, including Ezra and Kanan's visit to a Jedi temple on Lothal in search of guidance.",
       "series": "Cinestory comics",
       "n": "Joe Books (2017); sources disagree on the writers",
       "lay": "retelling",
       "of": [
        "c-rebels"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-maul-a-star-wars-rebels-cinestory-comic",
       "y": "5 BBY",
       "t": "Maul: A Star Wars Rebels Cinestory Comic",
       "k": "comic",
       "audio": "na",
       "syn": "Gathers Rebels episodes from seasons two and three about Maul's return, his manipulation of Ezra and his hunt for Obi-Wan Kenobi, told with images from the show.",
       "series": "Cinestory comics",
       "n": "Joe Books (2018), by Dave Filoni and the episodes' other writers",
       "lay": "retelling",
       "of": [
        "c-rebels"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-star-wars-rebels-manga-adaptation",
       "y": "5 BBY",
       "t": "Star Wars Rebels (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Manga of the animated series: on Lothal, teenage con artist Ezra, who has latent Force ability, joins the Jedi survivor Kanan and the crew of the Ghost as a rebellion takes shape.",
       "n": "LINE Manga in Japan; Yen Press in English, 2019–2022, 3 volumes, art by Mitsuru Aoki (misprinted as Akira in the first English volume)",
       "lay": "retelling",
       "of": [
        "c-rebels"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "c-leia-princess-alderaan",
       "y": "3 BBY",
       "t": "Leia: Princess of Alderaan",
       "k": "novel",
       "audio": "orig",
       "syn": "Sixteen-year-old Leia discovers what her parents have been building — and demands her place in it.",
       "qid": "leiaprincess",
       "asrc": "https://starwars.fandom.com/wiki/Leia,_Princess_of_Alderaan_(audiobook)"
      },
      {
       "id": "c-han-solo-and-chewbacca",
       "y": "8–2 BBY",
       "t": "Han Solo and Chewbacca",
       "k": "comic",
       "audio": "na",
       "syn": "A few years before A New Hope, Han Solo and Chewbacca take a theft job from Jabba the Hutt, with Greedo joining them and a new bounty hunter on their trail.",
       "n": "Marvel series (2022–23), ten issues, by Marc Guggenheim"
      },
      {
       "id": "c-leia-princess-of-alderaan-manga-adaptati",
       "y": "3 BBY",
       "t": "Leia, Princess of Alderaan (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Manga of Gray's novel: young Leia, preparing to be named heir, learns that her parents secretly lead the new Rebellion and must weigh duty to Alderaan against the fight with the Empire.",
       "n": "LINE Manga in Japan; Yen Press in English, 2019–2022, 2 volumes, art by Haruichi",
       "lay": "retelling",
       "of": [
        "c-leia-princess-alderaan"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "c-thrawn-alliances",
       "y": "2 BBY",
       "t": "Thrawn: Alliances",
       "series": "Thrawn trilogy",
       "k": "novel",
       "audio": "orig",
       "syn": "Thrawn and Vader are forced to work together on a mission spanning the Clone Wars and the Empire. Zahn pairs the tactician with the Sith Lord across two timelines.",
       "qid": "thrawnalliances",
       "n": "Present 2 BBY · flashbacks 19 BBY",
       "sn": 2,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&title=Thrawn&response_groups=product_desc,product_attrs,contributors,media&num_results=50&content_type=Product"
      },
      {
       "id": "c-thrawn-alliances-comic-adaptation",
       "y": "2 BBY",
       "t": "Thrawn: Alliances (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Four-issue comic of Zahn's novel, co-written by Zahn. Thrawn and Darth Vader, rivals for the Emperor's favor, share a mission that echoes an earlier hunt for Padmé Amidala.",
       "n": "Marvel (2024), 4 issues, by Jody Houser, Timothy Zahn, art by Pat Olliffe, Andrea Di Vito",
       "lay": "retelling",
       "of": [
        "c-thrawn-alliances"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-thrawn-treason",
       "y": "1 BBY",
       "t": "Thrawn: Treason",
       "series": "Thrawn trilogy",
       "k": "novel",
       "audio": "orig",
       "syn": "Thrawn's loyalty is tested as Imperial rivalries and the Grysk threat close in around the TIE Defender program. The finale of Zahn's canon Thrawn trilogy.",
       "sn": 3,
       "st": 3,
       "qid": "treason",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Timothy%20Zahn&title=Thrawn&response_groups=product_desc,product_attrs,contributors,media&num_results=50&content_type=Product"
      },
      {
       "id": "c-lost-stars",
       "y": "11 BBY–5 ABY",
       "t": "Lost Stars",
       "k": "novel",
       "audio": "orig",
       "syn": "Two friends from an Imperial backwater rise through the ranks, then end up on opposite sides as the Empire falls. Claudia Gray's beloved romance spanning the original trilogy to Jakku.",
       "qid": "loststars",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=Star%20Wars%20Lost%20Stars&format=audiobook-overdrive,audiobook-mp3&perPage=48"
      },
      {
       "id": "c-guardians-whills",
       "y": "1 BBY",
       "t": "Guardians of the Whills",
       "k": "novel",
       "audio": "none",
       "syn": "On occupied Jedha, the warrior-monks Chirrut Îmwe and Baze Malbus defend their people from the Empire's kyber strip-mining. Greg Rucka's Rogue One tie-in.",
       "qid": "guardianswhills",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Greg%20Rucka&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-vader-immortal",
       "y": "1 BBY",
       "t": "Vader Immortal",
       "k": "game",
       "audio": "na",
       "syn": "A three-episode VR journey into Vader’s Mustafar fortress: a Force-sensitive smuggler, heir to Lady Corvax, is forced to seek the Bright Star — the artifact Vader hopes will resurrect Padmé.",
       "qid": "vaderimmortal"
      },
      {
       "id": "c-rogue-one-chirrut-baze",
       "y": "1 BBY",
       "t": "Rogue One: Chirrut & Baze",
       "k": "comic",
       "audio": "na",
       "syn": "Chirrut Imwe and Baze Malbus try to sabotage a kyber mine seized by the Empire. An unexpected obstacle forces them to test their faith and make a hard choice.",
       "n": "Marvel one-shot (Rogue One 10th anniversary line) by Stephanie Phillips and Kieran McKeown; released 14 Oct 2026."
      },
      {
       "id": "c-rogue-one-darth-vader",
       "y": "1 BBY",
       "t": "Rogue One: Darth Vader",
       "k": "comic",
       "audio": "na",
       "syn": "When Krennic's talks with the ruler of Harreld stall over the planet's kyber, the Emperor sends Darth Vader to take the crystals the Death Star's superlaser needs by any means.",
       "n": "Marvel one-shot (Rogue One 10th anniversary line) by Chris Condon and Luke Ross; released 28 Oct 2026."
      },
      {
       "id": "c-obi-wan",
       "y": "1 BBY",
       "t": "Obi-Wan",
       "k": "comic",
       "audio": "na",
       "syn": "In his last days on Tatooine, old Ben Kenobi writes in leather journals, recalling his life from a perilous childhood adventure on Coruscant through the Clone Wars and beyond.",
       "n": "Marvel miniseries (2022), five issues, by Christopher Cantwell. Filed on the frame (1 BBY, weeks before A New Hope); the rest is recollection from his childhood onward"
      },
      {
       "id": "c-the-mighty-chewbacca-in-the-forest-of-fe",
       "y": "1 BBY",
       "t": "The Mighty Chewbacca in the Forest of Fear!",
       "k": "novel",
       "audio": "orig",
       "syn": "A job Chewbacca took for simple tooka cat ferrying proves far bigger, landing him and K-2SO in a blue forest of fear-causing mist, after a sacred book and a way to save Han Solo.",
       "n": "Young-readers novel by Tom Angleberger (May 2018)",
       "asrc": "https://origin-www.audible.com/pd/Star-Wars-The-Mighty-Chewbacca-in-the-Forest-of-Fear-Audiobook/B07BL5B82P"
      },
      {
       "id": "c-rebel-rising",
       "y": "13–1 BBY",
       "t": "Rebel Rising",
       "k": "novel",
       "audio": "orig",
       "syn": "After Saw Gerrera takes her in, a young Jyn Erso is forged into a hardened fighter — then abandoned. Beth Revis fills in Jyn's years before Rogue One.",
       "qid": "rebelrising",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Beth%20Revis&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-guardians-of-the-whills-manga-adaptation",
       "y": "1 BBY",
       "t": "Guardians of the Whills (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Manga of Greg Rucka's novel: on occupied Jedha, temple guardians Baze and Chirrut get an offer of help from Saw Gerrera and must decide how far they will compromise for peace.",
       "n": "VIZ Media (2021), by Jon Tsuei (from Greg Rucka's novel), art by Subaru",
       "lay": "retelling",
       "of": [
        "c-guardians-whills"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "c-rogue-one",
       "y": "0 BBY",
       "t": "Rogue One: A Star Wars Story",
       "k": "film",
       "audio": "na",
       "syn": "A ragtag band of rebels goes after the plans for the Death Star, the mission that leads straight into A New Hope. The grittiest of the canon films.",
       "qid": "rogueone"
      },
      {
       "id": "c-r1-novelization",
       "y": "0 BBY",
       "t": "Rogue One (novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Alexander Freed’s harder-edged adaptation follows Jyn Erso, Cassian Andor, and their doomed crew inside the desperate theft of the Death Star plans, with new scenes and expanded material beyond the film.",
       "series": "Film novelizations",
       "qid": "r1nov",
       "asrc": "https://www.overdrive.com/media/3070066/rogue-one-a-star-wars-story",
       "of": [
        "c-rogue-one"
       ],
       "form": "Novelization"
      },
      {
       "id": "c-anh",
       "y": "0 BBY",
       "t": "Episode IV — A New Hope",
       "k": "film",
       "audio": "na",
       "syn": "A farm boy, a smuggler, and a princess strike the first great blow against the Empire. The film that started it all.",
       "shared": "film-ep4",
       "qid": "anh"
      },
      {
       "id": "c-from-certain-pov",
       "y": "0 BBY",
       "t": "From a Certain Point of View",
       "k": "novel",
       "audio": "orig",
       "syn": "Forty short stories retell A New Hope through background characters — from Stormtroopers to cantina patrons. A 40th-anniversary anthology.",
       "n": "Anthology",
       "qid": "fromcertainpov",
       "asrc": "https://api.audible.com/1.0/catalog/products?keywords=From%20a%20Certain%20Point%20of%20View%20Star%20Wars&num_results=25&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-marvel-minis",
       "y": "0–3 ABY",
       "t": "Marvel character miniseries",
       "k": "comic",
       "audio": "na",
       "syn": "Solo outings from Marvel’s line: limited series spotlighting Princess Leia, Lando, and Chewbacca in 2015 and Han Solo in 2016, each hero carrying an adventure of their own between the films.",
       "qid": "marvelminis"
      },
      {
       "id": "c-age-of-rebellion",
       "y": "0 BBY",
       "t": "Star Wars: Age of Rebellion",
       "k": "comic",
       "audio": "na",
       "syn": "Single-issue spotlights on original-trilogy heroes and villains — Vader, Han, Leia, Boba Fett, and more. Marvel's companion to Age of Republic.",
       "qid": "ageofrebellion"
      },
      {
       "id": "c-heir-to-the-jedi",
       "y": "0 ABY",
       "t": "Heir to the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "A rare first-person tale of Luke Skywalker, still a raw recruit, learning the Force on his own after Yavin. Kevin Hearne.",
       "qid": "heirjedi",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Kevin%20Hearne&keywords=Star%20Wars&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-doctor-aphra",
       "y": "0 ABY",
       "t": "Doctor Aphra",
       "k": "comic",
       "audio": "na",
       "syn": "The amoral rogue archaeologist Chelli Aphra schemes, double-crosses, and barely survives across the galaxy's underworld. A breakout canon-comic antiheroine.",
       "qid": "aphra"
      },
      {
       "id": "c-inferno-squad",
       "y": "0 ABY",
       "t": "Battlefront II: Inferno Squad",
       "k": "novel",
       "audio": "orig",
       "n": "Prequel to Battlefront II’s campaign",
       "syn": "In the wake of Yavin, Iden Versio assembles Inferno Squad, the Empire's elite special-forces unit, and infiltrates the Dreamers — fanatical remnants of Saw Gerrera's partisans.",
       "qid": "infernosquad",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Christie%20Golden&keywords=Star%20Wars&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-the-weapon-of-a-jedi-a-luke-skywalker-ad",
       "y": "0 ABY",
       "t": "The Weapon of a Jedi: A Luke Skywalker Adventure",
       "k": "novel",
       "audio": "orig",
       "syn": "Chasing a vision to Devaron, Luke Skywalker finds a ruined Jedi temple, a scavenger who will sell him out, and his first real lightsaber training. A junior novel by Jason Fry with art by Phil Noto.",
       "series": "Journey to Star Wars: The Force Awakens",
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=Weapon%20of%20a%20Jedi&format=audiobook-overdrive,audiobook-mp3&perPage=12"
      },
      {
       "id": "c-star-wars-comic",
       "y": "0 ABY",
       "t": "Skywalker Strikes",
       "k": "comic",
       "audio": "na",
       "syn": "Luke, Leia and Han walk into Weapons Factory Alpha on Cymoon 1 disguised as Jabba's negotiators, and walk out having met Darth Vader face to face.",
       "n": "Marvel #1-6, Jason Aaron and John Cassaday — the first arc of the 2015 run",
       "qid": "swcomic",
       "series": "Star Wars (2015)",
       "sn": 1,
       "st": 14
      },
      {
       "id": "c-showdown-on-the-smuggler-s-moon",
       "y": "0 ABY",
       "t": "Showdown on the Smuggler's Moon",
       "k": "comic",
       "audio": "na",
       "syn": "Luke goes to Nar Shaddaa hunting Jedi lore and ends up in a gladiator pit, while Han and Leia meet the wife he never mentioned.",
       "series": "Star Wars (2015)",
       "sn": 2,
       "st": 14,
       "n": "Marvel #8-12, Jason Aaron. Vol. 2 also collects #7, a standalone from Ben Kenobi's journal set 9 or 8 BBY that Wookieepedia keeps outside the arc"
      },
      {
       "id": "c-vader-down",
       "y": "0 ABY",
       "t": "Vader Down",
       "k": "comic",
       "audio": "na",
       "syn": "Luke rams Vader’s TIE and strands him alone on Vrogas Vas. The Alliance seizes its chance and throws troops at one man, while others close in on the planet with aims of their own.",
       "series": "Star Wars (2015)",
       "sn": 3,
       "st": 14,
       "n": "A six-part crossover; Star Wars #13-14 are parts 3 and 5, the rest ran in Darth Vader. Aaron on this title, Gillen on the other"
      },
      {
       "id": "c-rebel-jail",
       "y": "0 ABY",
       "t": "Rebel Jail",
       "k": "comic",
       "audio": "na",
       "syn": "Leia and Sana Starros deliver Doctor Aphra to the Alliance's secret Sunspot Prison, where an intruder takes over and puts Leia's principles to the test.",
       "series": "Star Wars (2015)",
       "sn": 4,
       "st": 14,
       "n": "Marvel #16-19, Jason Aaron; the trade also collects Annual #1 by Kieron Gillen"
      },
      {
       "id": "c-the-last-flight-of-the-harbinger",
       "y": "0 ABY",
       "t": "The Last Flight of the Harbinger",
       "k": "comic",
       "audio": "na",
       "syn": "A rebel team hijacks a Star Destroyer while Sergeant Kreel's SCAR Squadron hunts them through its corridors.",
       "series": "Star Wars (2015)",
       "sn": 5,
       "st": 14,
       "n": "Marvel #21-25, Jason Aaron; Vol. 4 also collects #20, another Kenobi-journal standalone set years earlier"
      },
      {
       "id": "c-yoda-s-secret-war",
       "y": "0 ABY",
       "t": "Yoda's Secret War",
       "k": "comic",
       "audio": "na",
       "syn": "Reading Ben's journal, Luke learns of Yoda answering a call in the Force to a world of warring children and a mountain that remembers.",
       "series": "Star Wars (2015)",
       "sn": 6,
       "st": 14,
       "n": "Marvel #26-30, Jason Aaron. Wookieepedia dates it twice — c. 40 BBY for the flashback, 0 ABY for the frame — and it is filed on the frame. The planet is never named"
      },
      {
       "id": "c-the-screaming-citadel",
       "y": "0 ABY",
       "t": "The Screaming Citadel",
       "k": "comic",
       "audio": "na",
       "syn": "Aphra lures Luke to Ktath'atn, where a queen who feeds on minds offers to wake the Jedi consciousness trapped in the Rur crystal.",
       "series": "Star Wars (2015)",
       "sn": 7,
       "st": 14,
       "n": "A five-part crossover; Star Wars #31-32 are parts 2 and 4, the rest ran in Doctor Aphra"
      },
      {
       "id": "c-out-among-the-stars",
       "y": "c. 0–1 ABY",
       "t": "Out Among the Stars",
       "k": "comic",
       "audio": "na",
       "syn": "Largely self-contained stories rather than one plot — Luke and Leia stranded together, Sana on her own business, the war going on around them.",
       "series": "Star Wars (2015)",
       "sn": 8,
       "st": 14,
       "n": "Marvel #33-37, Jason Aaron. The only arc with no single stated year: the 0/1 ABY boundary falls inside it, at #33 against #34-37"
      },
      {
       "id": "c-vader-dark-visions",
       "y": "2–0 BBY",
       "t": "Vader: Dark Visions",
       "k": "comic",
       "audio": "na",
       "syn": "Separate stories of Darth Vader, each told from the point of view of someone who crossed the path of the Sith Lord.",
       "n": "Marvel miniseries (2019), five issues, by Dennis Hopeless; artists include Paolo Villanelli and Brian Level"
      },
      {
       "id": "c-cassian-k-2so",
       "y": "2–0 BBY",
       "t": "Cassian & K-2SO",
       "k": "comic",
       "audio": "na",
       "syn": "The story of how Cassian Andor, a morally grey Rebel spy, and K-2SO, a blunt former Imperial droid, first became partners.",
       "n": "Marvel one-shot, Rogue One special (2017), by Duane Swierczynski, art by Fernando Blanco and others"
      },
      {
       "id": "c-smuggler-s-run",
       "y": "0 ABY",
       "t": "Smuggler’s Run",
       "k": "novel",
       "audio": "orig",
       "syn": "Han Solo and Chewbacca star in a smuggling adventure set between the events of the original Star Wars film and The Empire Strikes Back.",
       "n": "Young-reader novel (2015), by Greg Rucka, illustrated by Phil Noto; Journey to The Force Awakens",
       "asrc": "https://www.overdrive.com/media/2163532/smugglers-run"
      },
      {
       "id": "c-rogue-one-junior-novelization",
       "y": "0 BBY",
       "t": "Rogue One (junior novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Matt Forbeck's middle-grade prose version of the film Rogue One, published as a shorter companion to Alexander Freed's adult novelization.",
       "n": "Disney Lucasfilm Press (2016), by Matt Forbeck",
       "lay": "retelling",
       "of": [
        "c-rogue-one"
       ],
       "form": "Junior novelization",
       "asrc": "https://audible.com.au/series/Star-Wars-Junior-Novelizations-Audiobooks/B07D4198DN"
      },
      {
       "id": "c-rogue-one-comic-adaptation",
       "y": "0 BBY",
       "t": "Rogue One (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Six-issue Marvel retelling of the film that brings in material from the novelization and moments cut from the movie, with deeper character beats for Jyn, Cassian, Bodhi and others.",
       "n": "Marvel (2017), 6 issues, by Jody Houser, art by Emilio Laiso",
       "lay": "retelling",
       "of": [
        "c-rogue-one"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-rogue-one-idw-graphic-novel-adaptation",
       "y": "0 BBY",
       "t": "Rogue One (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Roughly 80-page IDW comic of Rogue One for all ages, adapted by Alessandro Ferrari from the film and translated from a European edition.",
       "series": "IDW film graphic novels",
       "n": "IDW (2017), by Alessandro Ferrari, art by Andrea Parisi, Igor Chimisso, Matteo Piana",
       "lay": "retelling",
       "of": [
        "c-rogue-one"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-the-princess-the-scoundrel-and-the-farm-",
       "y": "0 BBY",
       "t": "The Princess, the Scoundrel, and the Farm Boy",
       "k": "novel",
       "audio": "orig",
       "syn": "Middle-grade retelling of A New Hope that centres on Leia, Han and Luke as they join forces against the Death Star while the Rebellion's hope runs short.",
       "n": "Published 2015, by Alexandra Bracken",
       "lay": "retelling",
       "of": [
        "c-anh"
       ],
       "form": "Middle-grade retelling",
       "asrc": "https://www.penguinrandomhouse.com/books/728842/star-wars-a-new-hope-the-princess-the-scoundrel-and-the-farm-boy-by-alexandra-bracken/audio/"
      },
      {
       "id": "c-a-new-hope-read-along-storybook-and-cd",
       "y": "0 BBY",
       "t": "A New Hope Read-Along Storybook and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "A newer read-along of the first film with Brian Rood's art and a CD of narration, music and character voices, from Luke meeting Obi-Wan to facing Vader.",
       "series": "Read-Along Storybooks with CD",
       "n": "Disney–Lucasfilm Press (2015), by Randy Thornton, art by Brian Rood",
       "lay": "retelling",
       "of": [
        "c-anh"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://youtini.com/book/a-new-hope-read-along-storybook"
      },
      {
       "id": "c-star-wars-a-new-hope-cinestory-comic",
       "y": "0 BBY",
       "t": "Star Wars: A New Hope Cinestory Comic",
       "k": "comic",
       "audio": "na",
       "syn": "A graphic novel built from screen captures of the 1977 film, issued by Joe Books to mark the saga's 40th anniversary.",
       "series": "Cinestory comics",
       "n": "Joe Books (2017)",
       "lay": "retelling",
       "of": [
        "c-anh"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-a-new-hope-idw-graphic-novel-adaptation",
       "y": "0 BBY",
       "t": "A New Hope (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Standalone all-ages comic of Episode IV, about 80 pages, adapted by Alessandro Ferrari for the European market and translated by IDW.",
       "series": "IDW film graphic novels",
       "n": "IDW (2018), by Alessandro Ferrari, art by Alessandro Pastrovicchio, Davide Turotti, Igor Chimisso, Matteo Piana, Kawaii Studio",
       "lay": "retelling",
       "of": [
        "c-anh"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-the-ashes-of-jedha",
       "y": "1 ABY",
       "t": "The Ashes of Jedha",
       "k": "comic",
       "audio": "na",
       "syn": "The Alliance reaches what the Death Star left of Jedha and finds the Empire still strip-mining the corpse of the moon.",
       "series": "Star Wars (2015)",
       "sn": 9,
       "st": 14,
       "n": "Marvel #38-43, Kieron Gillen taking over from Jason Aaron"
      },
      {
       "id": "c-mutiny-at-mon-cala",
       "y": "1 ABY",
       "t": "Mutiny at Mon Cala",
       "k": "comic",
       "audio": "na",
       "syn": "Leia wants the Mon Calamari fleet, but the Empire holds King Lee-Char. Winning Mon Cala over means reaching him in an Imperial prison on Strokill Prime.",
       "series": "Star Wars (2015)",
       "sn": 10,
       "st": 14,
       "n": "Marvel #44-49, Kieron Gillen"
      },
      {
       "id": "c-hope-dies",
       "y": "1 ABY",
       "t": "Hope Dies",
       "k": "comic",
       "audio": "na",
       "syn": "The Alliance masses its new fleet at Mako-Ta, and Queen Trios of Shu-Torun hands it to Vader. The title is not a metaphor.",
       "series": "Star Wars (2015)",
       "sn": 11,
       "st": 14,
       "n": "Marvel #50-55, Kieron Gillen; Vol. 9 also collects Annual #4 by Cullen Bunn"
      },
      {
       "id": "c-hiding-from-the-dark",
       "y": "c. 0–1 ABY",
       "t": "Hiding from the Dark",
       "k": "novel",
       "audio": "orig",
       "syn": "On Coruscant, twelve-year-old Bia is left alone when her mother vanishes on a work trip. Hunted by Imperial agents and a breathing figure in black, she flees to find her and learn what the Empire wants.",
       "n": "Middle-grade horror novel by Kiersten White (Disney-Lucasfilm Press, 1 Sep 2026). Year per youtini (0 ABY) and Wikipedia (c. 1 ABY); a reviewer places it between A New Hope and Return of the Jedi",
       "asrc": "https://rhcbteacherslibrarians.com/books/813448/hiding-from-the-dark-a-star-wars-horror-novel-by-kiersten-white"
      },
      {
       "id": "c-darth-vader-2015",
       "y": "0–1 ABY",
       "t": "Darth Vader (2015)",
       "k": "comic",
       "audio": "na",
       "syn": "After the Rebels destroy the Death Star, Vader works to restore the Empire's grip, torn between his duty to the Emperor and vengeance on the young pilot responsible.",
       "n": "Marvel series (2015–16), 25 issues and an annual, by Kieron Gillen with art by Salvador Larroca"
      },
      {
       "id": "c-the-last-jedi-storms-of-crait",
       "y": "0–1 ABY",
       "t": "The Last Jedi: Storms of Crait",
       "k": "comic",
       "audio": "na",
       "syn": "With the Death Star destroyed, Luke and Leia hunt for a new Rebel base and look to Crait, an old mining world where an ally of Leia's father comes into the story.",
       "n": "Marvel one-shot (2017) by Ben Acker and Ben Blacker, art by Mike Mayhew"
      },
      {
       "id": "c-doctor-aphra-audio-drama",
       "y": "0–1 ABY",
       "t": "Doctor Aphra (audio drama)",
       "k": "novel",
       "audio": "orig",
       "syn": "A full-cast retelling of Aphra's part in Marvel's Darth Vader, told by Aphra herself as an unreliable recording, with added backstory and new scenes.",
       "n": "Random House Audio (2020), by Sarah Kuhn",
       "lay": "retelling",
       "of": [
        "c-darth-vader-2015"
       ],
       "form": "Audio drama",
       "asrc": "https://books.apple.com/us/audiobook/doctor-aphra-star-wars-unabridged/id1524330964"
      },
      {
       "id": "c-the-escape",
       "y": "c. 2 ABY",
       "t": "The Escape",
       "k": "comic",
       "audio": "na",
       "syn": "Luke, Leia and Han go to ground on the forest moon Hubin among an isolationist clan, with SCAR Squadron closing in behind them.",
       "series": "Star Wars (2015)",
       "sn": 12,
       "st": 14,
       "n": "Marvel #56-61, Kieron Gillen. Wookieepedia dates five of the six issues c. 2 ABY and #60 c. 1 ABY — an inconsistency on the wiki, recorded rather than smoothed"
      },
      {
       "id": "c-the-scourging-of-shu-torun",
       "y": "c. 2 ABY",
       "t": "The Scourging of Shu-Torun",
       "k": "comic",
       "audio": "na",
       "syn": "Leia takes a strike team to Shu-Torun for the answer to Mako-Ta, and the Alliance discovers what it is willing to do.",
       "series": "Star Wars (2015)",
       "sn": 13,
       "st": 14,
       "n": "Marvel #62-67, Kieron Gillen"
      },
      {
       "id": "c-rebels-and-rogues",
       "y": "c. 2 ABY",
       "t": "Rebels and Rogues",
       "k": "comic",
       "audio": "na",
       "syn": "Hunted after Mako-Ta, the heroes split into decoy teams to pull Vader's fleet apart while the Alliance hunts for a new base.",
       "series": "Star Wars (2015)",
       "sn": 14,
       "st": 14,
       "n": "Marvel #68-75, Greg Pak and Phil Noto — not Gillen, as several summaries claim. One eight-part arc, which the trades split across two volumes, the second retitled Rogues and Rebels"
      },
      {
       "id": "c-battlefront-twilight",
       "y": "3 ABY",
       "t": "Battlefront: Twilight Company",
       "k": "novel",
       "audio": "orig",
       "syn": "The grunts of a Rebel infantry company slog through the war's brutal ground campaigns. Alexander Freed's boots-on-the-ground war story.",
       "qid": "twilightcompany",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Alexander%20Freed&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-bounty-hunters-comic",
       "y": "3 ABY",
       "t": "Bounty Hunters",
       "k": "comic",
       "audio": "na",
       "syn": "Ethan Sacks’ Marvel series set between Empire and Jedi: Beilert Valance, Boba Fett, Bossk, and the galaxy’s hunters caught in the crossfire of a syndicate war.",
       "qid": "bountyhunterscomic"
      },
      {
       "id": "c-war-bounty-hunters",
       "y": "3 ABY",
       "t": "War of the Bounty Hunters / Crimson Reign / Hidden Empire",
       "k": "comic",
       "audio": "na",
       "syn": "Qi’ra’s crime-war trilogy, fought over Han Solo’s carbonite slab and the Sith’s blind spots.",
       "qid": "warbountyhunters"
      },
      {
       "id": "c-dark-droids",
       "y": "3 ABY",
       "t": "Dark Droids",
       "k": "comic",
       "audio": "na",
       "syn": "A malevolent intelligence spreads through the galaxy’s droids, turning every machine into a threat.",
       "qid": "darkdroids"
      },
      {
       "id": "c-esb",
       "y": "3 ABY",
       "t": "Episode V — The Empire Strikes Back",
       "k": "film",
       "audio": "na",
       "syn": "The Rebellion reels, Luke trains with Yoda, and a confession on Cloud City changes everything.",
       "shared": "film-ep5",
       "qid": "esb"
      },
      {
       "id": "c-outlaws",
       "y": "3 ABY",
       "t": "Star Wars Outlaws",
       "k": "game",
       "audio": "na",
       "syn": "Scoundrel Kay Vess pulls off an underworld heist between the great battles, navigating rival crime syndicates. The first open-world Star Wars game.",
       "n": "Game (2024)",
       "qid": "outlaws"
      },
      {
       "id": "c-yoda",
       "y": "3 ABY",
       "t": "Yoda",
       "k": "comic",
       "audio": "na",
       "syn": "In exile on Dagobah, Yoda looks back on earlier adventures, from the High Republic to the years before the Clone Wars and the last stretch of that war.",
       "n": "Marvel miniseries (2022–23), ten issues, by Cavan Scott, Jody Houser and Marc Guggenheim. Filed on the 3 ABY frame; flashbacks run from c. 384 BBY to near the end of the Clone Wars"
      },
      {
       "id": "c-from-a-certain-point-of-view-the-empire-",
       "y": "3 ABY",
       "t": "From a Certain Point of View: The Empire Strikes Back",
       "k": "novel",
       "audio": "orig",
       "syn": "Forty short stories tied to The Empire Strikes Back, gathered in the follow-up to the A New Hope anthology From a Certain Point of View.",
       "n": "Anthology, Del Rey (10 November 2020)",
       "asrc": "https://www.audible.com/pd/0593215419"
      },
      {
       "id": "c-empire-ascendant",
       "y": "3 ABY",
       "t": "Empire Ascendant",
       "k": "comic",
       "audio": "na",
       "syn": "The Rebels dig in on the ice world Hoth while Darth Vader hunts for their base, Doctor Aphra faces life as a rebel, and Beilert Valance takes on a dangerous mission.",
       "n": "Marvel one-shot (December 2019), by Charles Soule, Greg Pak, Simon Spurrier and Ethan Sacks"
      },
      {
       "id": "c-star-wars-galaxy-of-adventures",
       "y": "0 BBY–34 ABY",
       "t": "Star Wars Galaxy of Adventures",
       "k": "tv",
       "audio": "na",
       "syn": "Short animated reimaginings of key film moments for young viewers, such as Luke receiving his father's lightsaber, the wampa cave escape and Vader's entrance.",
       "n": "Lucasfilm on YouTube (2018–2020), animated by Titmouse; the films linked are those the pages read mention",
       "lay": "retelling",
       "of": [
        "c-rogue-one",
        "c-anh",
        "c-esb",
        "c-rotj",
        "c-tfa"
       ],
       "form": "Animated shorts"
      },
      {
       "id": "c-so-you-want-to-be-a-jedi",
       "y": "3 ABY",
       "t": "So You Want to Be a Jedi?",
       "k": "novel",
       "audio": "orig",
       "syn": "Retells The Empire Strikes Back with Luke's and Yoda's scenes in second person, casting the reader as Luke, and adds Jedi meditation exercises between chapters.",
       "n": "Published 2015, by Adam Gidwitz",
       "lay": "retelling",
       "of": [
        "c-esb"
       ],
       "form": "Middle-grade retelling",
       "asrc": "https://www.overdrive.com/media/2062239/the-empire-strikes-back-so-you-want-to-be-a-jedi"
      },
      {
       "id": "c-the-empire-strikes-back-read-along-story",
       "y": "3 ABY",
       "t": "The Empire Strikes Back Read-Along Storybook and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "A newer read-along of the second film, illustrated by Brian Rood, with word-for-word narration and voices; it follows Luke's training with Yoda and Vader.",
       "series": "Read-Along Storybooks with CD",
       "n": "Disney–Lucasfilm Press (2015), art by Brian Rood",
       "lay": "retelling",
       "of": [
        "c-esb"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://randomhousekids.com/books/809603/star-wars-the-empire-strikes-back-read-along-storybook-by-lucasfilm-press/"
      },
      {
       "id": "c-the-empire-strikes-back-idw-graphic-nove",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Roughly 80-page IDW comic of Episode V for younger readers, written by Alessandro Ferrari and originally produced for Europe before its English translation.",
       "series": "IDW film graphic novels",
       "n": "IDW (2019), by Alessandro Ferrari, art by Andrea Parisi, Igor Chimisso, Matteo Piana",
       "lay": "retelling",
       "of": [
        "c-esb"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-the-empire-strikes-back-screen-comix",
       "y": "3 ABY",
       "t": "The Empire Strikes Back (Screen Comix)",
       "k": "comic",
       "audio": "na",
       "syn": "A 320-page retelling of Episode V assembled from the film's own frames and dialogue, following the Empire's pursuit of the Rebels after the first Death Star.",
       "series": "Screen Comix",
       "n": "Random House (2020)",
       "lay": "retelling",
       "of": [
        "c-esb"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-target-vader",
       "y": "1 BBY–3 ABY",
       "t": "Target Vader",
       "k": "comic",
       "audio": "na",
       "syn": "Fallen Imperial officer Beilert Valance leads a band of bounty hunters against Darth Vader, who is himself hunting a criminal syndicate that operates beyond the Empire's rule.",
       "n": "Marvel miniseries (2019), six issues, by Robbie Thompson; art attributed to Marc Laming. Sources disagree on the year: youtini 1 BBY, Wikipedia before 3 ABY"
      },
      {
       "id": "c-rotj",
       "y": "4 ABY",
       "t": "Episode VI — Return of the Jedi",
       "k": "film",
       "audio": "na",
       "syn": "Luke and his friends set out to free Han, then the Rebels strike at a second Death Star while Luke faces Vader and the Emperor. The original trilogy’s close.",
       "shared": "film-ep6",
       "qid": "rotj"
      },
      {
       "id": "c-princess-scoundrel",
       "y": "4 ABY",
       "t": "The Princess and the Scoundrel",
       "k": "novel",
       "audio": "orig",
       "syn": "Beth Revis marries Han and Leia on Endor’s forest moon, then sends them honeymooning aboard the luxury liner Halcyon — a publicized voyage that steers straight into Imperial remnants still waging the war.",
       "qid": "princessscoundrel",
       "asrc": "https://www.penguinrandomhouse.com/books/706293/star-wars-the-princess-and-the-scoundrel-by-beth-revis/"
      },
      {
       "id": "c-star-wars-battlefront-2015",
       "y": "1 BBY–5 ABY",
       "t": "Star Wars Battlefront (2015)",
       "k": "game",
       "audio": "na",
       "syn": "DICE's reboot of the shooter, fought over Hoth, Endor, Tatooine and Sullust with the original trilogy's heroes and hardware, and a Jakku expansion set a year after Endor.",
       "n": "Game (2015) — it has no original narrative, so the span is the era its maps and scenarios occupy rather than a story date"
      },
      {
       "id": "c-star-wars-adventures",
       "y": "—",
       "t": "Star Wars Adventures",
       "k": "comic",
       "audio": "na",
       "syn": "IDW's all-ages anthology: short self-contained stories with Luke, Leia, Han, Rey and others, set across every era, plus annuals and the Vader's Castle Halloween spin-offs.",
       "n": "IDW, vol. 1 (32 issues, 2017–20) and vol. 2 (14 issues, 2020–22); each story is dated on its own"
      },
      {
       "id": "c-tales-from-the-rancor-pit",
       "y": "3–4 ABY",
       "t": "Tales from the Rancor Pit",
       "k": "comic",
       "audio": "na",
       "syn": "A prisoner dangling over Jabba's rancor pit tries to buy his life with scary stories: clanking ghost droids, a monster in the wampa caves of Hoth, and a monster hunter on the trail of the supernatural.",
       "n": "Dark Horse original graphic novel (Cavan Scott), one-shot; three tales inside a Jabba's Palace frame, which is set while Han is frozen in carbonite. Year: youtini 4 ABY, jedi-bibliothek 3 ABY; set while Han is in carbonite"
      },
      {
       "id": "c-star-wars-2020",
       "y": "3–4 ABY",
       "t": "Star Wars (2020)",
       "k": "comic",
       "audio": "na",
       "syn": "After the defeat on Hoth, the scattered Rebels must regroup into a fleet able to face a second Death Star, while Luke, Leia and their allies plan how to get Han Solo back.",
       "n": "Marvel series (2020–24), 50 issues, by Charles Soule; launched with art by Jesús Saiz"
      },
      {
       "id": "c-darth-vader-2020",
       "y": "3–4 ABY",
       "t": "Darth Vader (2020)",
       "k": "comic",
       "audio": "na",
       "syn": "Luke has refused his offer to rule together, and Darth Vader sets out to hunt down everyone who helped hide the existence of his son from him.",
       "n": "Marvel series (2020–24), 50 issues, by Greg Pak; launched with art by Raffaele Ienco"
      },
      {
       "id": "c-tie-fighter",
       "y": "3–4 ABY",
       "t": "TIE Fighter",
       "k": "comic",
       "audio": "na",
       "syn": "Shadow Wing, an elite squadron of Imperial TIE fighter pilots, flies for the Empire in the run-up to the Battle of Endor.",
       "n": "Marvel miniseries (2019), five issues, by Jody Houser and Rogê Antônio. Not the 1994 game"
      },
      {
       "id": "c-sana-starros-family-matters",
       "y": "3–4 ABY",
       "t": "Sana Starros: Family Matters",
       "k": "comic",
       "audio": "na",
       "syn": "Sana Starros returns to her family's ancestral home, only for dinner there to be broken up by an attack from Imperial stormtroopers.",
       "n": "Marvel miniseries (2023), five issues, by Justina Ireland"
      },
      {
       "id": "c-ewoks",
       "y": "4 ABY",
       "t": "Ewoks",
       "k": "comic",
       "audio": "na",
       "syn": "Just after the Battle of Endor, Imperial-led bounty hunters and scavengers come looking for a secret weapons cache, and the Ewoks must defend their home.",
       "n": "Marvel miniseries (2024–25), four issues, by Steve Orlando, art by Álvaro López and Laura Braga"
      },
      {
       "id": "c-from-a-certain-point-of-view-return-of-t",
       "y": "4 ABY",
       "t": "From a Certain Point of View: Return of the Jedi",
       "k": "novel",
       "audio": "orig",
       "syn": "Forty storytellers revisit Return of the Jedi through side characters, from the rancor's trainer and a Sarlacc to Mon Mothma, Wicket and Palpatine.",
       "n": "Anthology of stories by forty contributors (29 August 2023), including Olivie Blake, Saladin Ahmed, Charlie Jane Anders and Mike Chen",
       "asrc": "https://audible.com/pd/From-a-Certain-Point-of-View-Return-of-the-Jedi-Star-Wars-Audiobook/B0BYF6JGFP"
      },
      {
       "id": "c-moving-target",
       "y": "4 ABY",
       "t": "Moving Target",
       "k": "novel",
       "audio": "orig",
       "syn": "Princess Leia leads a small rebel group on a dangerous mission against the Empire, in a story framed as an older Leia’s memoir.",
       "n": "Young-reader novel (2015), by Cecil Castellucci and Jason Fry, illustrated by Phil Noto; set just before Return of the Jedi",
       "asrc": "https://www.overdrive.com/media/2163531/moving-target"
      },
      {
       "id": "c-terror-on-mustafar",
       "y": "1 BBY–4 ABY",
       "t": "Terror on Mustafar",
       "k": "novel",
       "audio": "orig",
       "syn": "Imperial cadets trapped on Mustafar near Vader’s castle must work together to escape an evil scientist, his experiments and Darth Vader.",
       "n": "Audio original (April 2026), by Cavan Scott, read by Marc Thompson",
       "asrc": "https://jedi-bibliothek.de/?p=243086"
      },
      {
       "id": "c-return-of-the-jedi-one-shots-2023",
       "y": "4 ABY",
       "t": "Return of the Jedi one-shots (2023)",
       "k": "comic",
       "audio": "na",
       "syn": "One-shots set around the last film of the original trilogy, such as a plot to overthrow Jabba inside his palace and Ewoks trading tales round a fire on Endor.",
       "n": "Marvel one-shots (March to August 2023) for the film’s fortieth anniversary, each by a different team"
      },
      {
       "id": "c-forces-of-destiny-daring-adventures-volu",
       "y": "—",
       "t": "Forces of Destiny: Daring Adventures, Volume 1",
       "k": "novel",
       "audio": "elc",
       "syn": "Prose chapter book based on the Forces of Destiny animated shorts, with stories about Rey, Padmé and Sabine.",
       "series": "Forces of Destiny chapter books",
       "n": "Published 2017, by Emma Carlson Berne",
       "lay": "retelling",
       "of": [
        "c-forces-of-destiny"
       ],
       "form": "Chapter book",
       "asrc": "https://www.audiobooksnow.com/audiobook/star-wars-forces-of-destiny-daring-adventures-volumes-1-2/1941726/"
      },
      {
       "id": "c-forces-of-destiny-daring-adventures-vo-2",
       "y": "—",
       "t": "Forces of Destiny: Daring Adventures, Volume 2",
       "k": "novel",
       "audio": "elc",
       "syn": "Second prose chapter book based on the Forces of Destiny animated shorts, with adventures for Leia, Jyn Erso and Ahsoka and introductions by Maz Kanata.",
       "series": "Forces of Destiny chapter books",
       "n": "Published 2017, by Emma Carlson Berne",
       "lay": "retelling",
       "of": [
        "c-forces-of-destiny"
       ],
       "form": "Chapter book",
       "asrc": "https://www.kobo.com/us/en/audiobook/star-wars-forces-of-destiny-daring-adventures-volumes-1-2-3"
      },
      {
       "id": "c-forces-of-destiny-the-leia-chronicles",
       "y": "—",
       "t": "Forces of Destiny: The Leia Chronicles",
       "k": "novel",
       "audio": "elc",
       "syn": "Chapter book based on the Forces of Destiny animated shorts, with three stories about Princess Leia, leader in the Rebellion.",
       "series": "Forces of Destiny chapter books",
       "n": "Published 2018, by Emma Carlson Berne",
       "lay": "retelling",
       "of": [
        "c-forces-of-destiny"
       ],
       "form": "Chapter book",
       "asrc": "https://www.overdrive.com/media/3911705/the-leia-chronicles-the-rey-chronicles"
      },
      {
       "id": "c-forces-of-destiny-the-rey-chronicles",
       "y": "—",
       "t": "Forces of Destiny: The Rey Chronicles",
       "k": "novel",
       "audio": "elc",
       "syn": "Chapter book based on the Forces of Destiny animated shorts, the companion to The Leia Chronicles, with three stories about Rey, the scavenger who joins the Resistance.",
       "series": "Forces of Destiny chapter books",
       "n": "Published 2018, by Emma Carlson Berne",
       "lay": "retelling",
       "of": [
        "c-forces-of-destiny"
       ],
       "form": "Chapter book",
       "asrc": "https://www.audiobooksnow.com/audiobook/star-wars-forces-of-destiny-the-leia-chronicles-amp-the-rey-chronicles/2151883/"
      },
      {
       "id": "c-lost-stars-manga-adaptation",
       "y": "11 BBY–5 ABY",
       "t": "Lost Stars (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Manga of Claudia Gray's novel: friends Thane Kyrell and Ciena Ree, who share a love of flying on Jelucan, join the Imperial Academy after the Empire reaches their world.",
       "n": "LINE in Japan; Yen Press in English, 2017–2019, 3 volumes, art by Yusaku Komiyama",
       "lay": "retelling",
       "of": [
        "c-lost-stars"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "c-phineas-and-ferb-star-wars",
       "y": "—",
       "t": "Phineas and Ferb: Star Wars",
       "k": "tv",
       "audio": "na",
       "syn": "A New Hope seen from the sidelines: Phineas and Ferb are Tatooine moisture farmers who end up with the Death Star plans, with stormtroopers in pursuit.",
       "n": "Disney Channel (2014), by Dani Vetere, Jim Bernstein, Martin Olson, Scott Peterson (story), directed by Robert F. Hughes, Sue Perrotto",
       "lay": "other",
       "of": [
        "c-anh"
       ],
       "form": "Parody"
      },
      {
       "id": "c-disney-infinity-3-0-rise-against-the-emp",
       "y": "0 BBY–4 ABY",
       "t": "Disney Infinity 3.0: Rise Against the Empire",
       "k": "game",
       "audio": "na",
       "syn": "A toy-figure play set that condenses the original trilogy into missions around Tatooine, Hoth and Endor.",
       "series": "Disney Infinity 3.0",
       "n": "Disney Interactive Studios (2015), developed by Avalanche Software and partner studios",
       "lay": "retelling",
       "of": [
        "c-anh",
        "c-esb",
        "c-rotj"
       ],
       "form": "Video game"
      },
      {
       "id": "c-star-wars-hong-jacga-webtoon",
       "y": "0 BBY–4 ABY",
       "t": "Star Wars (Hong Jacga webtoon)",
       "k": "comic",
       "audio": "na",
       "syn": "Korean full-colour webtoon retelling the original trilogy from young Luke Skywalker's point of view, starting with his youth on Tatooine. Also known as The Story Before The Force Awakens.",
       "n": "Daum Webtoon in Korea; LINE Webtoon in English, 2015, 40 episodes, by Hong Jacga",
       "lay": "retelling",
       "of": [
        "c-anh",
        "c-esb",
        "c-rotj"
       ],
       "form": "Webtoon adaptation"
      },
      {
       "id": "c-star-wars-the-original-trilogy-a-graphic",
       "y": "0 BBY–4 ABY",
       "t": "Star Wars: The Original Trilogy – A Graphic Novel",
       "k": "comic",
       "audio": "na",
       "syn": "All-ages single volume of Episodes IV-VI in a flat 2D style inspired by classic Disney animation, condensing each film to key moments at about a page per two minutes.",
       "n": "Disney Lucasfilm Press (2016), by Alessandro Ferrari, art by Matteo Piana, Davide Turotti, Igor Chimisso, Kawaii Studio",
       "lay": "retelling",
       "of": [
        "c-anh",
        "c-esb",
        "c-rotj"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-galaxy-of-adventures-chapter-book",
       "y": "0 BBY–4 ABY",
       "t": "Galaxy of Adventures Chapter Book",
       "k": "novel",
       "audio": "unverified",
       "syn": "A short illustrated chapter book of mini-adventures drawn from moments in the saga, such as Luke receiving his lightsaber. Aimed at ages 5 to 8.",
       "n": "Disney–Lucasfilm Press (2019); the publisher names scenes from these two films, and the full contents were not seen",
       "lay": "retelling",
       "of": [
        "c-anh",
        "c-rotj"
       ],
       "form": "Chapter book"
      },
      {
       "id": "c-william-shakespeare-s-the-jedi-doth-retu",
       "y": "4 ABY",
       "t": "William Shakespeare's The Jedi Doth Return",
       "k": "novel",
       "audio": "orig",
       "syn": "Episode VI retold as an Elizabethan stage play, mostly in blank verse and Early Modern English.",
       "series": "William Shakespeare's Star Wars",
       "n": "Quirk Books (2014), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "c-rotj"
       ],
       "form": "Shakespearean play",
       "asrc": "https://books.apple.com/us/audiobook/william-shakespeares-the-jedi-doth-return-unabridged/id1418861198"
      },
      {
       "id": "c-beware-the-power-of-the-dark-side",
       "y": "4 ABY",
       "t": "Beware the Power of the Dark Side!",
       "k": "novel",
       "audio": "orig",
       "syn": "Return of the Jedi told by a wry narrator who speaks straight to the reader, with footnotes on side matters and 'IN WHICH...' chapter titles.",
       "n": "Published 2015, by Tom Angleberger",
       "lay": "retelling",
       "of": [
        "c-rotj"
       ],
       "form": "Middle-grade retelling",
       "asrc": "https://www.overdrive.com/media/2062226/return-of-the-jedi-beware-the-power-of-the-dark-side"
      },
      {
       "id": "c-return-of-the-jedi-read-along-storybook-",
       "y": "4 ABY",
       "t": "Return of the Jedi Read-Along Storybook and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "A newer read-along of the third film, in which the Rebellion takes on a second Death Star, with music, sound effects and character voices.",
       "series": "Read-Along Storybooks with CD",
       "n": "Disney–Lucasfilm Press (2015)",
       "lay": "retelling",
       "of": [
        "c-rotj"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://randomhousekids.com/books/809598/star-wars-return-of-the-jedi-read-along-storybook-by-lucasfilm-press/"
      },
      {
       "id": "c-return-of-the-jedi-idw-graphic-novel-ada",
       "y": "4 ABY",
       "t": "Return of the Jedi (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "IDW's short all-ages graphic novel of Episode VI, adapted by Alessandro Ferrari and translated into English from a version made for the European market.",
       "series": "IDW film graphic novels",
       "n": "IDW (2019), by Alessandro Ferrari, art by Andrea Parisi, Igor Chimisso, Matteo Piana",
       "lay": "retelling",
       "of": [
        "c-rotj"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-lego-star-wars-the-freemaker-adventures",
       "y": "—",
       "t": "LEGO Star Wars: The Freemaker Adventures",
       "k": "tv",
       "audio": "na",
       "syn": "Between Empire and Jedi, the Freemaker siblings scavenge wrecks to build and sell ships, until young Rowan's Force sensitivity draws them into a hunt for the pieces of the Kyber Saber.",
       "series": "LEGO Star Wars",
       "n": "Disney XD (2016–2017), 2 seasons, 26 episodes, by Bill Motz and Bob Roth",
       "lay": "other",
       "form": "LEGO series"
      }
     ]
    },
    {
     "era": "The New Republic",
     "range": "4–28 ABY",
     "items": [
      {
       "id": "c-battlefront-ii",
       "y": "4–5 ABY",
       "t": "Star Wars Battlefront II",
       "k": "game",
       "audio": "na",
       "syn": "Imperial special-forces commander Iden Versio defects after Endor and fights through Operation Cinder. The campaign bridges Jedi and the New Republic.",
       "n": "Game (2017)",
       "qid": "bf2"
      },
      {
       "id": "c-shattered-empire",
       "y": "4–5 ABY",
       "t": "Shattered Empire",
       "k": "comic",
       "audio": "na",
       "syn": "The days right after Endor, following Poe Dameron’s mother in the Rebellion’s last campaigns.",
       "qid": "shatteredempire"
      },
      {
       "id": "c-aftermath",
       "y": "4 ABY",
       "t": "Aftermath",
       "series": "Aftermath",
       "k": "novel",
       "audio": "orig",
       "syn": "As the Empire reels after Endor, a disparate band on Akiva uncovers a secret Imperial summit. Chuck Wendig opens the trilogy bridging to the sequels.",
       "qid": "aftermath",
       "sn": 1,
       "st": 3,
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Chuck+Wendig&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-alphabet-squadron",
       "y": "4 ABY",
       "t": "Alphabet Squadron",
       "k": "novel",
       "audio": "orig",
       "syn": "A misfit New Republic squadron flying mismatched starfighters hunts an elite Imperial wing in the war's aftermath. Alexander Freed's trilogy (Alphabet Squadron, Shadow Fall, Victory's Price).",
       "n": "Trilogy — one entry",
       "qid": "alphabet",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Alexander%20Freed&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-aftermath-life-debt",
       "y": "5 ABY",
       "t": "Aftermath: Life Debt",
       "series": "Aftermath",
       "k": "novel",
       "audio": "orig",
       "syn": "Han and Chewie move to liberate Kashyyyk as the New Republic presses its advantage and Imperial remnants scheme. The middle Aftermath volume.",
       "sn": 2,
       "st": 3,
       "qid": "lifedebt",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Chuck+Wendig&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-aftermath-empires-end",
       "y": "5 ABY",
       "t": "Aftermath: Empire's End",
       "series": "Aftermath",
       "k": "novel",
       "audio": "orig",
       "syn": "The fight between the New Republic and the remnants of the Empire comes to Jakku, with Sloane and Rax both in play. The last book of Chuck Wendig’s Aftermath trilogy.",
       "sn": 3,
       "st": 3,
       "qid": "empiresend",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Chuck+Wendig&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-squadrons",
       "y": "5 ABY",
       "t": "Star Wars: Squadrons",
       "k": "game",
       "audio": "na",
       "syn": "Pilots on both sides fly pivotal starfighter missions in the war's final phase. A cockpit-focused game in the Battle of Jakku era.",
       "n": "Game (2020)",
       "qid": "squadrons"
      },
      {
       "id": "c-alphabet-shadow-fall",
       "y": "5 ABY",
       "t": "Alphabet Squadron: Shadow Fall",
       "k": "novel",
       "audio": "orig",
       "syn": "With Hera Syndulla’s backing, Yrica Quell baits the riskiest trap of her career for Shadow Wing — but her old mentor Soran Keize now leads the elite Imperial unit, and the gambit costs more than ships.",
       "series": "Alphabet Squadron",
       "sn": 2,
       "st": 3,
       "qid": "shadowfall",
       "asrc": "https://www.penguinrandomhouse.com/books/609592/shadow-fall-star-wars-by-alexander-freed/"
      },
      {
       "id": "c-alphabet-victorys-price",
       "y": "5 ABY",
       "t": "Alphabet Squadron: Victory’s Price",
       "k": "novel",
       "audio": "orig",
       "syn": "The last battle with Shadow Wing, and what the war’s end asks of the people built to fight it.",
       "series": "Alphabet Squadron",
       "sn": 3,
       "st": 3,
       "qid": "victorysprice",
       "asrc": "https://www.penguinrandomhouse.com/books/609685/victorys-price-star-wars-by-alexander-freed/"
      },
      {
       "id": "c-the-battle-of-jakku",
       "y": "c. 4–5 ABY",
       "t": "The Battle of Jakku",
       "k": "comic",
       "audio": "na",
       "syn": "After Endor, the scattered Empire gathers for a desperate stand on Jakku as the Rebels discover its hidden base and the dead Emperor's contingency plans come into play.",
       "n": "Three Marvel miniseries (2024–25), four issues each: Insurgency Rising, Republic Under Siege and Last Stand, by Alex Segura; art by Leonard Kirk, Stefano Raffaele and Jethro Morales"
      },
      {
       "id": "c-star-wars-2025",
       "y": "5–6 ABY",
       "t": "Star Wars (2025)",
       "k": "comic",
       "audio": "na",
       "syn": "With the New Republic taking shape after Jakku, Luke takes on a band of mercenaries, Han digs into an underworld mystery and Leia confronts a new alliance opposed to it.",
       "n": "Marvel series (2025–), by Alex Segura with art by Phil Noto"
      },
      {
       "id": "c-doctor-aphra-chaos-agent",
       "y": "5–6 ABY",
       "t": "Doctor Aphra: Chaos Agent",
       "k": "comic",
       "audio": "na",
       "syn": "Now officially an agent of the New Republic, Chelli Aphra works alongside Luke, Han and Chewbacca on jobs ranging from a rare artifact to a threatened diplomatic mission.",
       "n": "Marvel series (2025–), by Cherish Chen; art by Gabriel Guzman, Kieran McKeown and Steven Cummings; #1–10 collected 2026. The year is provisional in its source"
      },
      {
       "id": "c-last-shot",
       "y": "7 ABY",
       "t": "Last Shot",
       "k": "novel",
       "audio": "orig",
       "syn": "Han and Lando, years apart, chase a threat tied to their shady pasts in a dual-timeline caper. Daniel José Older's scoundrel adventure.",
       "qid": "lastshot",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Daniel%20Jose%20Older&keywords=Star%20Wars&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-mandalorian",
       "y": "9 ABY",
       "t": "The Mandalorian",
       "k": "tv",
       "audio": "na",
       "syn": "A lone bounty hunter becomes the unlikely guardian of a Force-sensitive child in the lawless years after the Empire's fall. The series that revitalized live-action Star Wars.",
       "qid": "mandalorian",
       "n": "TV (2019–)"
      },
      {
       "id": "c-boba-fett",
       "y": "9 ABY",
       "t": "The Book of Boba Fett",
       "k": "tv",
       "audio": "na",
       "syn": "A returned Boba Fett seizes Jabba's old criminal territory on Tatooine. A Mandalorian-era spin-off.",
       "n": "TV (2021)",
       "qid": "bobafett"
      },
      {
       "id": "c-ahsoka-tv",
       "y": "9 ABY",
       "t": "Ahsoka",
       "k": "tv",
       "audio": "na",
       "syn": "Ahsoka Tano hunts the return of Grand Admiral Thrawn as the heroes of Rebels reunite. Filoni's continuation of that story.",
       "qid": "ahsokatv",
       "n": "TV (2023)"
      },
      {
       "id": "c-skeleton-crew",
       "y": "9 ABY",
       "t": "Skeleton Crew",
       "k": "tv",
       "audio": "na",
       "syn": "Four kids from a hidden world stumble off-planet into pirate-filled adventure trying to get home. A Goonies-flavored New Republic-era tale.",
       "n": "TV (2024–25)",
       "qid": "skeletoncrew"
      },
      {
       "id": "c-mando-grogu-film",
       "y": "9 ABY",
       "t": "The Mandalorian & Grogu",
       "k": "film",
       "audio": "na",
       "syn": "Din Djarin and Grogu's adventures reach the big screen. The first theatrical film of the new era.",
       "n": "Film (2026)",
       "qid": "mandogrogu"
      },
      {
       "id": "c-hunters-battle-for-the-arena",
       "y": "9 ABY",
       "t": "Hunters: Battle for the Arena",
       "k": "novel",
       "audio": "orig",
       "syn": "On Vespaara, where Hunters fight in teams, Force-sensitive Corellian orphan Rieve fears her past has caught up with her as a stranger stalks the Arena.",
       "n": "Young-reader novel (2023), by Mark Oshiro; prelude to the game Star Wars: Hunters",
       "asrc": "https://static.audiobooksnow.com/audiobook/star-wars-hunters-battle-for-the-arena/10402178/"
      },
      {
       "id": "c-the-mandalorian-junior-novelization",
       "y": "9 ABY",
       "t": "The Mandalorian (junior novelization)",
       "k": "novel",
       "audio": "none",
       "syn": "Joe Schreiber's junior novel retelling the whole first season of the Disney+ series The Mandalorian as a single prose book.",
       "n": "Random House (2021), by Joe Schreiber",
       "lay": "retelling",
       "of": [
        "c-mandalorian"
       ],
       "form": "Junior novelization",
       "asrc": "https://starwars.fandom.com/wiki/The_Mandalorian_Junior_Novel_(audiobook)"
      },
      {
       "id": "c-the-mandalorian-season-1-volume-1-screen",
       "y": "9 ABY",
       "t": "The Mandalorian: Season 1: Volume 1 (Screen Comix)",
       "k": "comic",
       "audio": "na",
       "syn": "A 320-page book that retells the first four episodes of season one with final frames and dialogue from the show, aimed at ages 8 to 12.",
       "series": "Screen Comix",
       "n": "Random House (2021)",
       "lay": "retelling",
       "of": [
        "c-mandalorian"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-the-mandalorian-season-2-junior-novel",
       "y": "9 ABY",
       "t": "The Mandalorian Season 2 Junior Novel",
       "k": "novel",
       "audio": "unverified",
       "syn": "Prose retelling of season two: the Mandalorian and Grogu search for more of Grogu's kind, meeting mysterious Jedi, old friends and Moff Gideon.",
       "n": "Random House (2022), by Joe Schreiber",
       "lay": "retelling",
       "of": [
        "c-mandalorian"
       ],
       "form": "Junior novelization"
      },
      {
       "id": "c-the-mandalorian-the-manga",
       "y": "9 ABY",
       "t": "The Mandalorian: The Manga",
       "k": "comic",
       "audio": "na",
       "syn": "Manga of the first season: a lone bounty hunter hired by an Imperial remnant to capture the Child bonds with him and turns protector, on a journey from Sorgan to Tatooine and beyond.",
       "n": "Art by Yusuke Osawa. Square Enix in Japan (2022–2024, 4 volumes); in English from VIZ Media, then Random House Worlds, volume 4 due February 2027",
       "lay": "retelling",
       "of": [
        "c-mandalorian"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "c-the-mandalorian-comic-adaptation-season-",
       "y": "9 ABY",
       "t": "The Mandalorian (comic adaptation, season 1)",
       "k": "comic",
       "audio": "na",
       "syn": "Marvel's eight-issue retelling of the first Disney+ season, giving one issue to each episode.",
       "n": "Marvel (2022–2023), 8 issues, by Rodney Barnes, art by Georges Jeanty",
       "lay": "retelling",
       "of": [
        "c-mandalorian"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-the-mandalorian-the-rescue-screen-comix",
       "y": "9 ABY",
       "t": "The Mandalorian: The Rescue (Screen Comix)",
       "k": "comic",
       "audio": "na",
       "syn": "Short photo-comic of Chapter 16: after Moff Gideon retakes Grogu, the Mandalorian sets out to get him back with Cara Dune, Boba Fett and Bo-Katan.",
       "series": "Screen Comix",
       "n": "Random House (2022)",
       "lay": "retelling",
       "of": [
        "c-mandalorian"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-the-mandalorian-season-2-comic-adaptatio",
       "y": "9 ABY",
       "t": "The Mandalorian Season 2 (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Eight-issue continuation of Marvel's adaptation, one issue per episode of the second season, opening with Chapter 9. Steven Cummings joins Georges Jeanty on art.",
       "n": "Marvel (2023–2024), 8 issues, by Rodney Barnes, art by Georges Jeanty, Steven Cummings",
       "lay": "retelling",
       "of": [
        "c-mandalorian"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-william-shakespeare-s-star-wars-the-mand",
       "y": "9 ABY",
       "t": "William Shakespeare's Star Wars: The Mandalorian of Nevarro",
       "k": "novel",
       "audio": "unverified",
       "syn": "Season one of The Mandalorian as a Shakespearean verse play, with stage directions, speeches for the main characters and twenty inked illustrations.",
       "series": "William Shakespeare's Star Wars",
       "n": "Insight Editions (2026), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "c-mandalorian"
       ],
       "form": "Shakespearean play"
      },
      {
       "id": "c-the-book-of-boba-fett-junior-novel",
       "y": "9 ABY",
       "t": "The Book of Boba Fett Junior Novel",
       "k": "novel",
       "audio": "orig",
       "syn": "Junior novelization of the series: after escaping the Sarlacc, Boba Fett lives among Tuskens, then moves to take over Jabba's palace with Fennec Shand.",
       "n": "Published 2023, by Joe Schreiber",
       "lay": "retelling",
       "of": [
        "c-boba-fett"
       ],
       "form": "Junior novelization",
       "asrc": "https://www.audible.com/pd/B0FDMHPP88"
      },
      {
       "id": "c-the-book-of-boba-fett-comic-adaptation",
       "y": "9 ABY",
       "t": "The Book of Boba Fett (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Seven-issue Marvel adaptation of the Disney+ series: after escaping the Sarlacc, Boba Fett takes over Jabba's syndicate and has to keep control of Tatooine.",
       "n": "Marvel (2026), 7 issues, by Rodney Barnes, art by Will Sliney",
       "lay": "retelling",
       "of": [
        "c-boba-fett"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-ahsoka-comic-adaptation",
       "y": "9 ABY",
       "t": "Ahsoka (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Marvel's eight-issue version of the eight-episode Ahsoka series, written by Rodney Barnes with Steven Cummings and Georges Jeanty alternating on art.",
       "n": "Marvel (2024–2025), 8 issues, by Rodney Barnes, art by Steven Cummings, Georges Jeanty",
       "lay": "retelling",
       "of": [
        "c-ahsoka-tv"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-william-shakespeare-s-star-wars-ahsoka-s",
       "y": "9 ABY",
       "t": "William Shakespeare's Star Wars: Ahsoka's Tale",
       "k": "novel",
       "audio": "unverified",
       "syn": "The first season of Ahsoka turned into Shakespearean verse drama, with stage directions, dialogue for each main character and twenty inked illustrations.",
       "series": "William Shakespeare's Star Wars",
       "n": "Insight Editions (2026), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "c-ahsoka-tv"
       ],
       "form": "Shakespearean play"
      },
      {
       "id": "c-poe-free-fall",
       "y": "18 ABY",
       "t": "Poe Dameron: Free Fall",
       "k": "novel",
       "audio": "orig",
       "syn": "A teenage Poe runs off with a spice crew, learning exactly what kind of pilot he wants to be.",
       "qid": "poefreefall",
       "asrc": "https://www.penguinrandomhouse.com/books/728167/star-wars-poe-dameron-free-fall-by-alex-segura/"
      },
      {
       "id": "c-shadow-of-the-sith",
       "y": "21 ABY",
       "t": "Shadow of the Sith",
       "k": "novel",
       "audio": "orig",
       "syn": "Luke and Lando hunt a Sith threat stalking a young child named Rey, while cultists seek the dead Emperor's bloodline. Adam Christopher's key bridge to the sequels.",
       "qid": "shadowsith",
       "asrc": "https://api.audible.com/1.0/catalog/products?keywords=Star%20Wars%20Lost%20Stars&num_results=25&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-lego-star-wars-the-mandalorian",
       "y": "—",
       "t": "LEGO Star Wars: The Mandalorian",
       "k": "tv",
       "audio": "na",
       "syn": "Comic retelling of the series: Mando and Grogu walk into a surprise party at the Mos Eisley cantina where friends recount stories from all three seasons as pirates gather outside.",
       "series": "LEGO Star Wars",
       "n": "Disney+ (2026), by Michael Price, directed by Chris Buckley",
       "lay": "other",
       "of": [
        "c-mandalorian",
        "c-boba-fett"
       ],
       "form": "LEGO special"
      }
     ]
    },
    {
     "era": "Rise of the First Order",
     "range": "28–35 ABY",
     "items": [
      {
       "id": "c-bloodline",
       "y": "28 ABY",
       "t": "Bloodline",
       "k": "novel",
       "audio": "orig",
       "syn": "Senator Leia Organa navigates a fracturing New Republic as a secret about her parentage threatens her career — and the First Order gathers in the shadows. Claudia Gray's lead-in to the sequels.",
       "qid": "bloodline",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Claudia%20Gray&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-rise-of-kylo-ren",
       "y": "28 ABY",
       "t": "The Rise of Kylo Ren",
       "k": "comic",
       "audio": "na",
       "syn": "Ben Solo's final turn to the dark side — the destruction of Luke's Jedi and the forging of Kylo Ren. A pivotal Marvel miniseries.",
       "qid": "riseofkylo"
      },
      {
       "id": "c-the-perfect-weapon",
       "y": "29 ABY",
       "t": "The Perfect Weapon",
       "k": "novel",
       "audio": "orig",
       "syn": "Mercenary Bazine Netal, a master of disguise, trains a green recruit to get a ship for her next job: finding an ex-stormtrooper and recovering the package he guards.",
       "n": "E-book short (2015), by Delilah S. Dawson; a prelude to The Force Awakens",
       "asrc": "https://books.apple.com/us/audiobook/the-perfect-weapon-star-wars-short-story-unabridged/id1418576100"
      },
      {
       "id": "c-force-collector",
       "y": "32 ABY",
       "t": "Force Collector",
       "k": "novel",
       "audio": "orig",
       "syn": "A teenager whose blackouts come from touching objects leaves Merokia to trace the vanished Jedi across the galaxy. Kevin Shinick's young adult novel about what the Order left behind.",
       "series": "Journey to Star Wars: The Rise of Skywalker",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Kevin+Shinick&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-eyes-like-stars",
       "y": "33 ABY",
       "t": "Eyes Like Stars",
       "k": "novel",
       "audio": "orig",
       "syn": "Ardent Quay, raised aboard her family's cruise liner Starfarer, hides a fugitive stranger from the First Order and is pulled into the romance-serial adventure she has only ever read about.",
       "asrc": "https://www.penguinrandomhouse.com/books/826176/star-wars-eyes-like-stars-by-ashley-poston/"
      },
      {
       "id": "c-c-3po-the-phantom-limb",
       "y": "c. 31–33 ABY",
       "t": "C-3PO: The Phantom Limb",
       "k": "comic",
       "audio": "na",
       "syn": "A crash strands C-3PO and other droids on a hostile world, and they trek toward a distant beacon with a prisoner who knows where Admiral Ackbar is held.",
       "n": "Marvel one-shot (2016) by James Robinson, art by Tony Harris"
      },
      {
       "id": "c-tfa",
       "y": "34 ABY",
       "t": "Episode VII — The Force Awakens",
       "k": "film",
       "audio": "na",
       "syn": "A scavenger, a defector, and a droid are swept into the fight against the First Order as the search for Luke Skywalker begins. The sequel trilogy's opener.",
       "qid": "tfa"
      },
      {
       "id": "c-tfa-novelization",
       "y": "34 ABY",
       "t": "The Force Awakens (novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Alan Dean Foster’s official adaptation of J.J. Abrams’ film returns to the world of Leia, Han, Chewbacca, and Luke Skywalker while introducing a host of new heroes — and an evil that does not relent.",
       "series": "Film novelizations",
       "qid": "tfanov",
       "asrc": "https://www.overdrive.com/media/2301078/the-force-awakens",
       "of": [
        "c-tfa"
       ],
       "form": "Novelization"
      },
      {
       "id": "c-poe-dameron-comic",
       "y": "34 ABY",
       "t": "Poe Dameron",
       "k": "comic",
       "audio": "na",
       "syn": "Black Squadron’s missions for Leia in the months before and after the First Order’s first strike.",
       "qid": "poedameron"
      },
      {
       "id": "c-resistance",
       "y": "34 ABY",
       "t": "Star Wars Resistance",
       "k": "tv",
       "audio": "na",
       "syn": "A young pilot spies for the Resistance aboard a refueling platform as the First Order rises. The anime-influenced animated series.",
       "n": "TV (2018–2020)",
       "qid": "resistancetv"
      },
      {
       "id": "c-tlj",
       "y": "34 ABY",
       "t": "Episode VIII — The Last Jedi",
       "k": "film",
       "audio": "na",
       "syn": "Rey seeks out a disillusioned Luke while the Resistance flees the First Order. The trilogy's ambitious, divisive middle chapter.",
       "qid": "tlj"
      },
      {
       "id": "c-tlj-novelization",
       "y": "34 ABY",
       "t": "The Last Jedi (novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Jason Fry’s expanded adaptation adds a funeral for Han Solo, a dream of the life Luke might have led on Tatooine, and deeper interiority throughout — the film’s story given room to breathe.",
       "series": "Film novelizations",
       "qid": "tljnov",
       "asrc": "https://www.overdrive.com/media/3488536/the-last-jedi",
       "of": [
        "c-tlj"
       ],
       "form": "Novelization"
      },
      {
       "id": "c-canto-bight",
       "y": "34 ABY",
       "t": "Canto Bight",
       "k": "novel",
       "audio": "orig",
       "syn": "Four novellas — by Saladin Ahmed, Rae Carson, Mira Grant, and John Jackson Miller — cross one fateful evening in Cantonica’s casino city, where salesmen, servants, and gamblers risk everything.",
       "qid": "cantobight",
       "asrc": "https://www.penguinrandomhouse.com/books/566723/canto-bight-star-wars-by-saladin-ahmed-rae-carson-mira-grant-john-jackson-miller/"
      },
      {
       "id": "c-phasma",
       "y": "34 ABY",
       "t": "Phasma",
       "k": "novel",
       "audio": "orig",
       "syn": "A Resistance spy pieces together the brutal origin of Captain Phasma, from a harsh homeworld to the First Order's ranks. Delilah S. Dawson.",
       "qid": "phasma",
       "asrc": "https://api.audible.com/1.0/catalog/products/B074CMPKG3?response_groups=product_desc,product_attrs,contributors,media"
      },
      {
       "id": "c-age-of-resistance",
       "y": "34 ABY",
       "t": "Star Wars: Age of Resistance",
       "k": "comic",
       "audio": "na",
       "syn": "Single-issue character studies of the sequel era — Rey, Finn, Poe, Kylo Ren, and more. The final 'Age of' Marvel anthology.",
       "qid": "ageofresistance"
      },
      {
       "id": "c-resistance-reborn",
       "y": "34 ABY",
       "t": "Resistance Reborn",
       "k": "novel",
       "audio": "orig",
       "syn": "After devastating losses, Leia and the scattered Resistance scramble to rally allies before the First Order finishes them. Rebecca Roanhorse's bridge into The Rise of Skywalker.",
       "qid": "resistancereborn",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Rebecca%20Roanhorse&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-black-spire",
       "y": "34 ABY",
       "t": "Galaxy’s Edge: Black Spire",
       "k": "novel",
       "audio": "orig",
       "syn": "Delilah S. Dawson sends Leia’s spy Vi Moradi to Batuu’s Black Spire Outpost to raise a Resistance cell of misfits — while Lieutenant Kath’s stormtroopers hunt her and Kylo Ren’s legion draws near.",
       "qid": "blackspire",
       "asrc": "https://www.penguinrandomhouse.com/books/609081/galaxys-edge-black-spire-star-wars-by-delilah-s-dawson/"
      },
      {
       "id": "c-tales-galaxys-edge",
       "y": "34 ABY",
       "t": "Tales from the Galaxy’s Edge",
       "k": "game",
       "audio": "na",
       "syn": "Batuu from the ground: a downed droid technician, local legends, and stories told in the spaceport.",
       "qid": "talesgalaxysedge"
      },
      {
       "id": "c-galaxy-s-edge",
       "y": "34 ABY",
       "t": "Galaxy's Edge",
       "k": "comic",
       "audio": "na",
       "syn": "Antiquities dealer Dok-Ondar recounts how his rarest pieces reached Batuu while a bounty hunter crew cases his shop. Marvel's tie-in to the Black Spire Outpost park land.",
       "series": "Galaxy's Edge"
      },
      {
       "id": "c-a-crash-of-fate",
       "y": "34 ABY",
       "t": "A Crash of Fate",
       "k": "novel",
       "audio": "orig",
       "syn": "Izzy comes back to Batuu as a smuggler with a parcel to drop and finds Jules, the friend she left thirteen years ago, still farming. Cordova's YA book for the Galaxy's Edge wave.",
       "series": "Galaxy's Edge",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Zoraida+Cordova&response_groups=product_desc,product_attrs,contributors&num_results=50"
      },
      {
       "id": "c-spark-of-the-resistance",
       "y": "34 ABY",
       "t": "Spark of the Resistance",
       "k": "novel",
       "audio": "orig",
       "syn": "Rey, Poe, Rose and BB-8 answer a distress call from jungle-covered Minfar and help the Zixon fight off a First Order weapon. Justina Ireland's junior novel.",
       "asrc": "https://api.audible.com/1.0/catalog/products?author=Justina%20Ireland&num_results=50&response_groups=product_desc,product_attrs,contributors,series"
      },
      {
       "id": "c-join-the-resistance-attack-on-starkiller",
       "y": "34 ABY",
       "t": "Join the Resistance: Attack on Starkiller Base",
       "k": "novel",
       "audio": "orig",
       "syn": "On the run after escaping the First Order, the young recruits of J Squadron scramble to rejoin the Resistance as the war reaches Starkiller Base. The trilogy's close.",
       "series": "Join the Resistance",
       "sn": 3,
       "st": 3,
       "asrc": "https://thunder.api.overdrive.com/v2/libraries/lapl/media?query=Join%20the%20Resistance&format=audiobook-overdrive,audiobook-mp3&perPage=24"
      },
      {
       "id": "c-han-solo-hunt-for-the-falcon",
       "y": "31–34 ABY",
       "t": "Han Solo: Hunt for the Falcon",
       "k": "comic",
       "audio": "na",
       "syn": "An older, restless Han Solo talks a reluctant Chewbacca into hunting for the Millennium Falcon, with rival claimants in the way, among them Ducain, who once stole the ship.",
       "n": "Marvel miniseries (2025–26), five issues, by Rodney Barnes and Ramon Rosanas"
      },
      {
       "id": "c-allegiance",
       "y": "34 ABY",
       "t": "Allegiance",
       "k": "comic",
       "audio": "na",
       "syn": "With the Resistance in hiding and short of options after Starkiller Base, Leia reaches out to the Mon Calamari, whose shipyards once armed the Rebel Alliance.",
       "n": "Marvel miniseries (2019), four issues, by Ethan Sacks; a Journey to The Rise of Skywalker tie-in. Not the 2007 Zahn novel"
      },
      {
       "id": "c-the-last-jedi-dj-most-wanted",
       "y": "34 ABY",
       "t": "The Last Jedi: DJ – Most Wanted",
       "k": "comic",
       "audio": "na",
       "syn": "A day in the life of DJ, the character Benicio Del Toro plays in The Last Jedi, following him shortly before his first appearance in the film.",
       "n": "Marvel one-shot (2018) by Ben Acker and Ben Blacker, art by Kev Walker"
      },
      {
       "id": "c-captain-phasma",
       "y": "34 ABY",
       "t": "Captain Phasma",
       "k": "comic",
       "audio": "na",
       "syn": "Starkiller Base has been destroyed, but Captain Phasma was not lost with it. The series follows what she did after The Force Awakens and how she got off the doomed world.",
       "n": "Marvel miniseries (2017), four issues, by Kelly Thompson; illustrated by Marco Checchetto per the collection page"
      },
      {
       "id": "c-pirate-s-price",
       "y": "34 ABY",
       "t": "Pirate's Price",
       "k": "novel",
       "audio": "orig",
       "syn": "Han Solo and Chewbacca, flying the Millennium Falcon, are caught up in new adventures that also involve the pirate Hondo Ohnaka. Part of the Flight of the Falcon books.",
       "n": "Young-readers novel by Lou Anders (January 2019)",
       "asrc": "https://www.audible.com/pd/Star-Wars-Pirates-Price-Audiobook/1984886525"
      },
      {
       "id": "c-legends-luke",
       "y": "34 ABY",
       "t": "The Legends of Luke Skywalker",
       "k": "novel",
       "audio": "orig",
       "syn": "Ken Liu’s anthology: aboard a cargo ship bound for Canto Bight, young travelers swap six wildly contradictory tall tales of Luke Skywalker, debating whether the legendary Jedi is real at all.",
       "qid": "legendsluke",
       "asrc": "https://www.penguinrandomhouse.com/books/730148/journey-to-star-wars-the-last-jedi-the-legends-of-luke-skywalker-by-ken-liu/"
      },
      {
       "id": "c-before-the-awakening",
       "y": "31–34 ABY",
       "t": "Before the Awakening",
       "k": "novel",
       "audio": "elc",
       "syn": "Before The Force Awakens: FN-2187 begins to doubt as a stormtrooper, Rey survives alone on Jakku, and Poe serves a Republic losing ground to the First Order.",
       "n": "Young-reader anthology (2015), three novellas by Greg Rucka, illustrated by Phil Noto",
       "asrc": "https://books.apple.com/us/audiobook/star-wars-the-force-awakens-before-the/id1821091587"
      },
      {
       "id": "c-cobalt-squadron",
       "y": "34 ABY",
       "t": "Cobalt Squadron",
       "k": "novel",
       "audio": "orig",
       "syn": "Sisters Rose and Paige Tico try to help save a planet, at the risk that their actions lead to all-out war.",
       "n": "Young-reader novel (2017), by Elizabeth Wein, illustrated by Phil Noto",
       "asrc": "https://books.apple.com/us/audiobook/star-wars-the-last-jedi-cobalt-squadron-unabridged/id1418910946"
      },
      {
       "id": "c-join-the-resistance",
       "y": "33–34 ABY",
       "t": "Join the Resistance",
       "k": "novel",
       "audio": "orig",
       "syn": "Mattis Banz, a 14-year-old orphan, is recruited by the Resistance and joins a band of unruly trainees whose first mission takes them to the swamps of Vodran.",
       "series": "Join the Resistance",
       "sn": 1,
       "st": 3,
       "n": "Young-reader novel (2017), by Ben Acker and Ben Blacker, illustrated by Annie Wu",
       "asrc": "https://campusstore.miamioh.edu/star-wars-join-resistance-unabridged/bk/9781982523091"
      },
      {
       "id": "c-join-the-resistance-escape-from-vodran",
       "y": "34 ABY",
       "t": "Join the Resistance: Escape from Vodran",
       "k": "novel",
       "audio": "orig",
       "syn": "The First Order captures Mattis and his squadron mates on the swamp planet Vodran; Mattis and Lorica must find a way to escape.",
       "series": "Join the Resistance",
       "sn": 2,
       "st": 3,
       "n": "Young-reader novel (2017), by Ben Acker and Ben Blacker, illustrated by Annie Wu",
       "asrc": "https://static.audiobooksnow.com/audiobook/star-wars-join-the-resistance-books-1-3/10417539/"
      },
      {
       "id": "c-hyperspace-stories-codebreaker",
       "y": "34 ABY",
       "t": "Hyperspace Stories: Codebreaker",
       "k": "comic",
       "audio": "na",
       "syn": "Poe Dameron and BB-8 hunt a rumoured First Order code-breaking device, find it is a captive Muun girl, and flee with her from an infamous TIE pilot.",
       "n": "Dark Horse miniseries (2025), four issues, by Ethan Sacks and Marc Yarza"
      },
      {
       "id": "c-galaxy-s-edge-echoes-of-the-empire",
       "y": "4–34 ABY",
       "t": "Galaxy’s Edge: Echoes of the Empire",
       "k": "comic",
       "audio": "na",
       "syn": "Luke Skywalker, Leia and Chewbacca travel to Batuu looking for vital intelligence, and turn up a dangerous relic that puts them on a collision course with the Empire.",
       "n": "Marvel miniseries (2026), five issues, by Ethan Sacks"
      },
      {
       "id": "c-the-force-awakens-junior-novelization",
       "y": "34 ABY",
       "t": "The Force Awakens (junior novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Michael Kogge's shorter prose version of The Force Awakens for middle-grade readers, a separate book from Alan Dean Foster's adult novelization.",
       "n": "Disney–Lucasfilm Press (2015), by Michael Kogge",
       "lay": "retelling",
       "of": [
        "c-tfa"
       ],
       "form": "Junior novelization",
       "asrc": "https://audible.com.au/series/Star-Wars-Junior-Novelizations-Audiobooks/B07D4198DN"
      },
      {
       "id": "c-disney-infinity-3-0-the-force-awakens",
       "y": "34 ABY",
       "t": "Disney Infinity 3.0: The Force Awakens",
       "k": "game",
       "audio": "na",
       "syn": "A play set following the film's outline from Jakku to Takodana and Starkiller Base, chiefly as Finn and Rey; it leaves out major reveals and moments.",
       "series": "Disney Infinity 3.0",
       "n": "Disney Interactive Studios (2015), developed by Avalanche Software and partner studios",
       "lay": "retelling",
       "of": [
        "c-tfa"
       ],
       "form": "Video game"
      },
      {
       "id": "c-the-force-awakens-rey-s-story",
       "y": "34 ABY",
       "t": "The Force Awakens: Rey's Story",
       "k": "novel",
       "audio": "orig",
       "syn": "The Force Awakens as Rey lives it, for young readers, starting from her scavenging on Jakku and adding a prologue of her own.",
       "n": "Disney–Lucasfilm Press (2016), by Elizabeth Schaefer, art by Brian Rood",
       "lay": "retelling",
       "of": [
        "c-tfa"
       ],
       "form": "Chapter book",
       "asrc": "https://audible.com.au/series/Star-Wars-Junior-Novelizations-Audiobooks/B07D4198DN"
      },
      {
       "id": "c-the-force-awakens-finn-s-story",
       "y": "34 ABY",
       "t": "The Force Awakens: Finn's Story",
       "k": "novel",
       "audio": "unverified",
       "syn": "The Force Awakens told from the viewpoint of Finn, a First Order stormtrooper who leaves its ranks and is pulled into an unexpected adventure.",
       "n": "Published 2016, by Jesse J. Holland, art by Brian Rood",
       "lay": "retelling",
       "of": [
        "c-tfa"
       ],
       "form": "Chapter book"
      },
      {
       "id": "c-the-force-awakens-read-along-storybook-a",
       "y": "34 ABY",
       "t": "The Force Awakens Read-Along Storybook and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "The seventh film retold as an illustrated 8x8 storybook with an audio CD, part of the Disney–Lucasfilm read-along line.",
       "series": "Read-Along Storybooks with CD",
       "n": "Disney–Lucasfilm Press (2016), by Elizabeth Schaefer",
       "lay": "retelling",
       "of": [
        "c-tfa"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://youtini.com/media/the-force-awakens-read-along-storybook"
      },
      {
       "id": "c-the-force-awakens-comic-adaptation",
       "y": "34 ABY",
       "t": "The Force Awakens (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Marvel's six-issue version of the film, with angles the camera did not show, some new bits and lightly reworked dialogue.",
       "n": "Marvel (2016), 6 issues, by Chuck Wendig, art by Luke Ross",
       "lay": "retelling",
       "of": [
        "c-tfa"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-the-force-awakens-idw-graphic-novel-adap",
       "y": "34 ABY",
       "t": "The Force Awakens (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Young-reader comic of Episode VII, about 80 pages, adapted by Alessandro Ferrari for the European market and translated by IDW; separate from Marvel's version.",
       "series": "IDW film graphic novels",
       "n": "IDW (2017), by Alessandro Ferrari, art by Alessandro Pastrovicchio, Davide Turotti, Igor Chimisso, Matteo Piana, Kawaii Studio",
       "lay": "retelling",
       "of": [
        "c-tfa"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-william-shakespeare-s-the-force-doth-awa",
       "y": "34 ABY",
       "t": "William Shakespeare's The Force Doth Awaken",
       "k": "novel",
       "audio": "orig",
       "syn": "Episode VII retold as an Elizabethan stage play, mostly in blank verse and Early Modern English, with a Chorus to narrate what a stage cannot show.",
       "series": "William Shakespeare's Star Wars",
       "n": "Quirk Books (2017), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "c-tfa"
       ],
       "form": "Shakespearean play",
       "asrc": "https://www.audiobooks.com/audiobook/william-shakespeares-the-force-doth-awaken-star-wars-part-the-seventh/306688"
      },
      {
       "id": "c-star-wars-resistance-animation-magazine-",
       "y": "34 ABY",
       "t": "Star Wars Resistance Animation magazine comic strips",
       "k": "comic",
       "audio": "na",
       "syn": "Short strips from the German magazine that loosely or partly adapt episodes of Resistance, including The Recruit, The Triple Dark and Fuel for the Fire.",
       "n": "Panini Verlag / nextmedia (2019), 4 strips, by Alec Worley, art by Ingo Römling, Bob Molesworth, Cosmo White",
       "lay": "retelling",
       "of": [
        "c-resistance"
       ],
       "form": "Comic strip"
      },
      {
       "id": "c-the-last-jedi-junior-novelization",
       "y": "34 ABY",
       "t": "The Last Jedi (junior novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Junior retelling of The Last Jedi: the Resistance flees the First Order while Rey seeks Luke's help on Ahch-To. Includes eight pages of film images.",
       "n": "Published 2018, by Michael Kogge",
       "lay": "retelling",
       "of": [
        "c-tlj"
       ],
       "form": "Junior novelization",
       "asrc": "https://audible.com.au/series/Star-Wars-Junior-Novelizations-Audiobooks/B07D4198DN"
      },
      {
       "id": "c-the-last-jedi-read-along-storybook-and-c",
       "y": "34 ABY",
       "t": "The Last Jedi Read-Along Storybook and CD",
       "k": "novel",
       "audio": "orig",
       "syn": "The eighth film retold in 29 pages of colour art by Brian Rood with an audio CD produced by Randy Thornton, aimed at ages three and up.",
       "series": "Read-Along Storybooks with CD",
       "n": "Disney–Lucasfilm Press (2018), by Elizabeth Schaefer, art by Brian Rood",
       "lay": "retelling",
       "of": [
        "c-tlj"
       ],
       "form": "Read-along book and CD",
       "asrc": "https://search.schlowlibrary.org/Record/480732/Description"
      },
      {
       "id": "c-the-last-jedi-comic-adaptation",
       "y": "34 ABY",
       "t": "The Last Jedi (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Marvel's adaptation retells many scenes from another character's side and adds new ones, with at least one addition per issue, including a moment for Admiral Ackbar, while keeping the film's events.",
       "n": "Marvel (2018), 6 issues, by Gary Whitta, art by Michael Walsh",
       "lay": "retelling",
       "of": [
        "c-tlj"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-the-last-jedi-idw-graphic-novel-adaptati",
       "y": "34 ABY",
       "t": "The Last Jedi (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "IDW's all-ages version of Episode VIII, about 80 pages, by Alessandro Ferrari; a shorter take made for Europe and distinct from Gary Whitta's Marvel comic.",
       "series": "IDW film graphic novels",
       "n": "IDW (2018), by Alessandro Ferrari, art by Stefano Simeone, Davide Turotti, Igor Chimisso, Massimo Rocca, Kawaii Studio",
       "lay": "retelling",
       "of": [
        "c-tlj"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-william-shakespeare-s-jedi-the-last",
       "y": "34 ABY",
       "t": "William Shakespeare's Jedi the Last",
       "k": "novel",
       "audio": "unverified",
       "syn": "Episode VIII retold as an Elizabethan stage play, mostly in blank verse and Early Modern English.",
       "series": "William Shakespeare's Star Wars",
       "n": "Quirk Books (2018), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "c-tlj"
       ],
       "form": "Shakespearean play"
      },
      {
       "id": "c-the-legends-of-luke-skywalker-manga-adap",
       "y": "34 ABY",
       "t": "The Legends of Luke Skywalker (manga adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Manga anthology drawn by several artists from Ken Liu's book of tales about Luke. It keeps four of the six stories and drops the framing narrative.",
       "n": "VIZ Media (2020), art by Akira Himekawa, Haruichi, Subaru, Akira Fukaya, Takashi Kisaki",
       "lay": "retelling",
       "of": [
        "c-legends-luke"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "c-tros",
       "y": "35 ABY",
       "t": "Episode IX — The Rise of Skywalker",
       "k": "film",
       "audio": "na",
       "syn": "The Resistance makes its final stand as a resurrected Emperor reveals himself and Rey confronts her lineage. The saga's concluding film.",
       "qid": "tros"
      },
      {
       "id": "c-tros-novelization",
       "y": "35 ABY",
       "t": "The Rise of Skywalker (novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Rae Carson’s Expanded Edition weaves in never-before-seen material and deleted scenes as Rey, Finn, Poe, and the Resistance confront an Emperor Palpatine returned from the dead.",
       "series": "Film novelizations",
       "qid": "trosnov",
       "asrc": "https://www.overdrive.com/media/5019880/the-rise-of-skywalker",
       "of": [
        "c-tros"
       ],
       "form": "Novelization"
      },
      {
       "id": "c-timelines",
       "y": "—",
       "t": "Star Wars: Timelines",
       "k": "ref",
       "audio": "na",
       "syn": "DK’s 2023 volume from Kristin Baver, Jason Fry, and co. maps the whole canon across seven eras in visual timelines — tracing lightsabers, TIE designs, and the Death Star plans through galactic history.",
       "qid": "timelines"
      },
      {
       "id": "c-visual-dictionaries",
       "y": "—",
       "t": "Visual Dictionaries",
       "k": "ref",
       "audio": "na",
       "syn": "DK’s annotated photographic guides dissect characters, creatures, vehicles, weapons, and props — the Complete edition alone packs 1,500-plus images spanning the saga through The Last Jedi.",
       "qid": "visualdictcanon"
      },
      {
       "id": "c-ultimate-star-wars",
       "y": "—",
       "t": "Ultimate Star Wars & the encyclopedic guides",
       "k": "ref",
       "audio": "na",
       "syn": "DK’s chronologically organized encyclopedia of characters, locations, weapons, and vehicles spans the films, The Clone Wars, and Rebels — a 2019 New Edition adds The Force Awakens, The Last Jedi and Resistance.",
       "qid": "ultimatesw"
      },
      {
       "id": "c-visions",
       "y": "—",
       "t": "Star Wars: Visions",
       "k": "tv",
       "audio": "na",
       "syn": "An anthology of standalone shorts unbound by canon: Japanese studios like Trigger and Production I.G lead Volumes 1 and 3, while Volume 2 spans studios from Spain, Ireland, Chile, India, and beyond.",
       "n": "Outside continuity — standalone visions",
       "qid": "visions",
       "lay": "other",
       "form": "Anthology"
      },
      {
       "id": "c-revelations-2023",
       "y": "—",
       "t": "Revelations (2023)",
       "k": "comic",
       "audio": "na",
       "syn": "Seven short stories in one 48-page Marvel issue - Vader on Mustafar, Doctor Aphra, Jango Fett, Mace Windu on Devshi - each planting a thread for the next year of Star Wars comics."
      },
      {
       "id": "c-ffg-rpg",
       "y": "—",
       "t": "Edge of the Empire / Age of Rebellion / Force and Destiny",
       "k": "ref",
       "audio": "na",
       "syn": "Fantasy Flight's three interlocking lines, each built around a different kind of protagonist. Age of Rebellion and Force and Destiny are canon throughout; Edge of the Empire crosses the 2014 reset.",
       "qid": "ffgrpg",
       "series": "Roleplaying games",
       "shared": "ffg-rpg"
      },
      {
       "id": "c-legacy",
       "y": "34–35 ABY",
       "t": "Legacy",
       "k": "novel",
       "audio": "orig",
       "syn": "After Crait, Leia takes her new apprentice Rey to a forgotten temple on Tython to mend the broken Skywalker lightsaber and to decide what the Jedi Order should become in their hands.",
       "asrc": "https://www.penguinrandomhouse.com/books/778550/star-wars-legacy-by-madeleine-roux/"
      },
      {
       "id": "c-the-fall-of-kylo-ren",
       "y": "34–35 ABY",
       "t": "The Fall of Kylo Ren",
       "k": "comic",
       "audio": "na",
       "syn": "Kylo Ren returns to the First Order more ruthless than ever and claims the Supreme Leader's throne, while Hux and Pryde scheme against each other and him in the run-up to The Rise of Skywalker.",
       "n": "Five-issue Marvel miniseries by Charles Soule and Will Sliney, from 12 Aug 2026; follows Legacy of Vader"
      },
      {
       "id": "c-tales-from-the-death-star",
       "y": "35 ABY",
       "t": "Tales from the Death Star",
       "k": "comic",
       "audio": "na",
       "syn": "A young rebel visits the wreck of the Death Star, and a hooded stranger tells her what haunts it: a trash compactor monster, a squadron of ghost ships, an undead workforce and Tarkin's final hour.",
       "n": "Dark Horse one-shot graphic novel (Cavan Scott, 2023), 96 pages; frame story at Kef Bir. Not the Legends novel Death Star.. Year 35 ABY per youtini, the only source that dates the frame"
      },
      {
       "id": "c-legacy-of-vader",
       "y": "34–35 ABY",
       "t": "Legacy of Vader",
       "k": "comic",
       "audio": "na",
       "syn": "Kylo Ren, newly in command of the First Order and fixated on Darth Vader, goes to Fortress Vader on Mustafar and on to Mos Espa, retracing his grandfather's past.",
       "n": "Marvel series (2025–), by Charles Soule; art by Luke Ross and Stefano Raffaele"
      },
      {
       "id": "c-tales-from-a-galaxy-far-far-away-aliens",
       "y": "—",
       "t": "Tales from a Galaxy Far, Far Away: Aliens",
       "k": "novel",
       "audio": "none",
       "syn": "Six short tales of alien characters around the time of The Force Awakens, among them a bank robbery for Constable Zuvio and a race for Count Dooku's lost treasure.",
       "n": "Short-story collection by Landry Q. Walker, cover by Tyler Scarlet; Disney Lucasfilm Press (5 April 2016)",
       "asrc": "https://www.fictiondb.com/author/lucasfilm-book-group~tales-from-a-galaxy-far-far-away-aliens~1324481~b.htm"
      },
      {
       "id": "c-myths-fables",
       "y": "—",
       "t": "Myths & Fables",
       "k": "novel",
       "audio": "orig",
       "syn": "Nine original fairy tales, myths and fables told across the Star Wars galaxy, including on Batuu, the Outer Rim world of Galaxy’s Edge.",
       "n": "Anthology (2019), by George Mann, illustrated by Grant Griffin; tales told in-universe, so undated",
       "asrc": "https://books.apple.com/ca/audiobook/star-wars-myths-fables-unabridged/id1475673373"
      },
      {
       "id": "c-dark-legends",
       "y": "—",
       "t": "Dark Legends",
       "k": "novel",
       "audio": "orig",
       "syn": "Six spooky tales and ghost stories from around the Star Wars galaxy, told as dark legends for readers aged eight to twelve.",
       "n": "Anthology (2020), by George Mann, companion to Myths & Fables; tales told in-universe, so undated",
       "asrc": "https://legacy.osortoo.com/audiobook/1821549446/star-wars-audio-adventures-dark-legends-unabridged"
      },
      {
       "id": "c-life-day-treasury",
       "y": "—",
       "t": "Life Day Treasury",
       "k": "novel",
       "audio": "unverified",
       "syn": "Eight midwinter myths and fables for Life Day, with feasts, ghostly apparitions and snowbound adventures featuring Jedi, Ewoks, Wookiees and droids.",
       "n": "Anthology (2021), by George Mann and Cavan Scott, illustrated by Grant Griffin; undated"
      },
      {
       "id": "c-the-last-order",
       "y": "35 ABY",
       "t": "The Last Order",
       "k": "novel",
       "audio": "orig",
       "syn": "After The Rise of Skywalker, Finn and Jannah hunt the First Order officer behind a kidnapping and face their own stormtrooper pasts.",
       "n": "Young-adult novel (October 2025), by Kwame Mbalia. One timeline lists 27–28 ABY; two give 35 ABY",
       "asrc": "https://www.audible.com/pd/B0FDXD6FV2"
      },
      {
       "id": "c-the-jaws-of-jakku",
       "y": "34–35 ABY",
       "t": "The Jaws of Jakku",
       "k": "novel",
       "audio": "orig",
       "syn": "Rey returns to Jakku with Finn and BB-8 to train, and meets a young girl on a dangerous mission to save her family in tunnels beneath the sand, home to gnaw-jaws.",
       "n": "Audible original (October 2025), by Cavan Scott, read by Helen Sadler; set between The Last Jedi and The Rise of Skywalker",
       "asrc": "https://comicbook.com/movies/news/star-wars-the-jaws-of-jakku-last-jedi-sequel-rey"
      },
      {
       "id": "c-halcyon-legacy",
       "y": "35 ABY",
       "t": "Halcyon Legacy",
       "k": "comic",
       "audio": "na",
       "syn": "Pirates led by Crimson Jack attack the starcruiser Halcyon, and the droid D3-O9 recalls an earlier High Republic assault when Jedi defended the ship against the Nihil.",
       "n": "Marvel miniseries (2022), five issues, by Ethan Sacks and Will Sliney; the frame is dated here, the droid’s memories reach back to 231 BBY"
      },
      {
       "id": "c-star-pilots",
       "y": "c. 35 ABY",
       "t": "Star Pilots",
       "k": "ref",
       "audio": "na",
       "syn": "An in-universe history of the galaxy’s star pilots, narrated by Wedge Antilles after the events of The Rise of Skywalker.",
       "n": "DK (October 2026), by Chris Kempshall; an in-universe history"
      },
      {
       "id": "c-lego-star-wars-the-force-awakens",
       "y": "—",
       "t": "LEGO Star Wars: The Force Awakens",
       "k": "game",
       "audio": "na",
       "syn": "Retells the film as brick comedy and adds new material: an Endor prologue and side stories filling the gap after Return of the Jedi, plus extra tales such as C-3PO's red arm.",
       "series": "LEGO Star Wars",
       "n": "Warner Bros. Interactive Entertainment (2016), developed by TT Fusion, written by Graham Goring",
       "lay": "other",
       "of": [
        "c-tfa"
       ],
       "form": "LEGO game"
      },
      {
       "id": "c-the-rise-of-skywalker-junior-novelizatio",
       "y": "35 ABY",
       "t": "The Rise of Skywalker (junior novelization)",
       "k": "novel",
       "audio": "orig",
       "syn": "Junior novel of the ninth film for ages 8 to 12, which adds deleted and extended scenes to its retelling of the Skywalker Saga's conclusion.",
       "n": "Published 2020, by Michael Kogge",
       "lay": "retelling",
       "of": [
        "c-tros"
       ],
       "form": "Junior novelization",
       "asrc": "https://audible.com.au/series/Star-Wars-Junior-Novelizations-Audiobooks/B07D4198DN"
      },
      {
       "id": "c-the-rise-of-skywalker-screen-comix",
       "y": "35 ABY",
       "t": "The Rise of Skywalker (Screen Comix)",
       "k": "comic",
       "audio": "na",
       "syn": "A 320-page photo-comic of Episode IX using film frames and dialogue, following Rey, Finn, Poe and Leia's Resistance against Kylo Ren and the First Order.",
       "series": "Screen Comix",
       "n": "Random House (2020)",
       "lay": "retelling",
       "of": [
        "c-tros"
       ],
       "form": "Photo comic"
      },
      {
       "id": "c-william-shakespeare-s-the-merry-rise-of-",
       "y": "35 ABY",
       "t": "William Shakespeare's The Merry Rise of Skywalker",
       "k": "novel",
       "audio": "none",
       "syn": "Episode IX retold as an Elizabethan stage play, mostly in blank verse and Early Modern English.",
       "series": "William Shakespeare's Star Wars",
       "n": "Quirk Books (2020), by Ian Doescher",
       "lay": "retelling",
       "of": [
        "c-tros"
       ],
       "form": "Shakespearean play",
       "asrc": "https://www.audible.com/series/William-Shakespeares-Star-Wars-Audiobooks/B00IYUI51E"
      },
      {
       "id": "c-the-rise-of-skywalker-idw-graphic-novel-",
       "y": "35 ABY",
       "t": "The Rise of Skywalker (IDW graphic novel adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Streamlined single-volume comic version of Episode IX, The Rise of Skywalker, that trims most of the comedy.",
       "series": "IDW film graphic novels",
       "n": "IDW (2021), by Alessandro Ferrari, art by Matteo Piana, Igor Chimisso",
       "lay": "retelling",
       "of": [
        "c-tros"
       ],
       "form": "Graphic novel adaptation"
      },
      {
       "id": "c-the-rise-of-skywalker-comic-adaptation",
       "y": "35 ABY",
       "t": "The Rise of Skywalker (comic adaptation)",
       "k": "comic",
       "audio": "na",
       "syn": "Five-issue Marvel adaptation released more than five years after the 2019 film, announced as including all-new scenes that were not in the final cut.",
       "n": "Marvel (2025), 5 issues, by Jody Houser, art by Will Sliney",
       "lay": "retelling",
       "of": [
        "c-tros"
       ],
       "form": "Comic adaptation"
      },
      {
       "id": "c-ronin-a-visions-novel",
       "y": "—",
       "t": "Ronin: A Visions Novel",
       "k": "novel",
       "audio": "orig",
       "syn": "Grows out of the short The Duel: a former Sith in self-imposed exile wanders the Outer Rim with a loyal droid until a duel with a bandit claiming the Sith title drags his past back.",
       "series": "Star Wars: Visions",
       "n": "Del Rey (2021), by Emma Mieko Candon",
       "lay": "other",
       "of": [
        "c-visions"
       ],
       "form": "Tie-in novel",
       "asrc": "https://www.audiobooks.com/audiobook/star-wars-visions-ronin-a-visions-novel-inspired-by-the-duel/508700"
      },
      {
       "id": "c-star-wars-visions-the-manga-anthology",
       "y": "—",
       "t": "Star Wars: Visions: The Manga Anthology",
       "k": "comic",
       "audio": "na",
       "syn": "Manga versions of four Visions shorts, The Elder, Lop and Ocho, The Ninth Jedi and The Twins, each by a different artist; first serialised in Japan in Big Gangan.",
       "series": "Star Wars: Visions",
       "n": "Square Enix Big Gangan in Japan; VIZ Media in English, 2022–2024, art by Kamome Shirahama, Yusuke Osawa, Haruichi, Keisuke Sato",
       "lay": "other",
       "of": [
        "c-visions"
       ],
       "form": "Manga adaptation"
      },
      {
       "id": "c-star-wars-visions-1-takashi-okazaki-2022",
       "y": "—",
       "t": "Star Wars: Visions #1 (Takashi Okazaki, 2022)",
       "k": "comic",
       "audio": "na",
       "syn": "A one-shot prequel to the Visions short The Duel, following the Ronin shortly before it and mixing Star Wars lore with the look and feel of feudal Japan.",
       "series": "Star Wars: Visions",
       "n": "Marvel (2022), by Takashi Okazaki",
       "lay": "other",
       "of": [
        "c-visions"
       ],
       "form": "Tie-in comic"
      },
      {
       "id": "c-star-wars-visions-takashi-okazaki-1",
       "y": "—",
       "t": "Star Wars: Visions – Takashi Okazaki #1",
       "k": "comic",
       "audio": "na",
       "syn": "Okazaki returns to the Ronin and his droid from The Duel, opening on a lightsaber fight with a masked foe in a straw hat and looking into the Ronin's Sith origins.",
       "series": "Star Wars: Visions",
       "n": "Marvel (2024), by Takashi Okazaki",
       "lay": "other",
       "of": [
        "c-visions"
       ],
       "form": "Tie-in comic"
      },
      {
       "id": "c-lego-star-wars-the-resistance-rises",
       "y": "—",
       "t": "LEGO Star Wars: The Resistance Rises",
       "k": "tv",
       "audio": "na",
       "syn": "Comic prequel to The Force Awakens: separate adventures for Poe and BB-8, Han and Chewbacca, Rey, and a stormtrooper called FN-2187 before the film begins.",
       "series": "LEGO Star Wars",
       "n": "Disney XD (2016), 5 episodes, by Michael Price, directed by Michael Hegner",
       "lay": "other",
       "form": "LEGO series"
      },
      {
       "id": "c-lego-star-wars-all-stars",
       "y": "—",
       "t": "LEGO Star Wars: All-Stars",
       "k": "tv",
       "audio": "na",
       "syn": "Spin-off from The Freemaker Adventures that jumps between Star Wars eras, pairing other members of the Freemaker family with figures such as young Han, Lando, Kylo Ren and General Leia.",
       "series": "LEGO Star Wars",
       "n": "Disney XD (2018), 8 shorts, 4 half-hour episodes, by Bill Motz and Bob Roth",
       "lay": "other",
       "form": "LEGO series"
      },
      {
       "id": "c-rey-and-pals",
       "y": "—",
       "t": "Rey and Pals",
       "k": "comic",
       "audio": "na",
       "syn": "Brown's cartoon treatment turned on the sequel trilogy, with child versions of Rey, Kylo Ren, Finn and Poe.",
       "n": "Chronicle Books (2019), by Jeffrey Brown",
       "lay": "other",
       "form": "Comedy"
      },
      {
       "id": "c-lego-star-wars-castaways",
       "y": "—",
       "t": "LEGO Star Wars: Castaways",
       "k": "game",
       "audio": "na",
       "syn": "Apple Arcade online game: the player crash-lands on a mysterious island and, with other castaways, visits altered Star Wars locations to cleanse a corruption of historical records.",
       "series": "LEGO Star Wars",
       "n": "Gameloft (2021), developed by Gameloft Montreal",
       "lay": "other",
       "form": "LEGO game"
      },
      {
       "id": "c-star-wars-visions-peach-momoko-1",
       "y": "—",
       "t": "Star Wars: Visions – Peach Momoko #1",
       "k": "comic",
       "audio": "na",
       "syn": "Centuries after a great Sith Lord's death, Ankok, who has dark powers, claims to be the successor. Kako and Gel set out to face the truth about her and her hold on the village.",
       "series": "Star Wars: Visions",
       "n": "Marvel (2023), by Peach Momoko",
       "lay": "other",
       "form": "Tie-in comic"
      }
     ]
    },
    {
     "era": "New Jedi Order",
     "range": "35+ ABY",
     "items": [
      {
       "id": "c-the-lego-star-wars-holiday-special",
       "y": "—",
       "t": "The LEGO Star Wars Holiday Special",
       "k": "tv",
       "audio": "na",
       "syn": "On Life Day after the war, Rey seeks help training Finn and finds a crystal that opens doorways to other moments of the saga, while Poe tries to throw a party on Kashyyyk.",
       "series": "LEGO Star Wars",
       "n": "Disney+ (2020), by David Shayne, directed by Ken Cunningham",
       "lay": "other",
       "form": "LEGO special"
      },
      {
       "id": "c-lego-star-wars-terrifying-tales",
       "y": "—",
       "t": "LEGO Star Wars: Terrifying Tales",
       "k": "tv",
       "audio": "na",
       "syn": "Stranded on Mustafar, Poe and BB-8 tour Vader's castle, now being made into a Hutt's hotel, and hear three spooky tales about Ben Solo, Darth Maul and a cursed Wookiee paw.",
       "series": "LEGO Star Wars",
       "n": "Disney+ (2021), by David Shayne, directed by Ken Cunningham",
       "lay": "other",
       "form": "LEGO special"
      },
      {
       "id": "c-lego-star-wars-summer-vacation",
       "y": "—",
       "t": "LEGO Star Wars: Summer Vacation",
       "k": "tv",
       "audio": "na",
       "syn": "On a holiday cruise after The Rise of Skywalker, Finn is separated from his friends and hears vacation stories from the Force ghosts of Obi-Wan, Anakin and Leia.",
       "series": "LEGO Star Wars",
       "n": "Disney+ (2022), by David Shayne, directed by Ken Cunningham",
       "lay": "other",
       "form": "LEGO special"
      },
      {
       "id": "c-lego-star-wars-rebuild-the-galaxy",
       "y": "—",
       "t": "LEGO Star Wars: Rebuild the Galaxy",
       "k": "tv",
       "audio": "na",
       "syn": "What-if adventure: farm boy Sig Greebling pulls a relic from a Jedi temple and the galaxy is rebuilt wrong, swapping heroes and villains and turning his brother into a Sith.",
       "series": "LEGO Star Wars",
       "n": "Disney+ (2024), 4 episodes, by Dan Hernandez, Benji Samit, directed by Chris Buckley",
       "lay": "other",
       "form": "LEGO series"
      },
      {
       "id": "c-lego-star-wars-rebuild-the-galaxy-pieces",
       "y": "—",
       "t": "LEGO Star Wars: Rebuild the Galaxy – Pieces of the Past",
       "k": "tv",
       "audio": "na",
       "syn": "Sequel to Rebuild the Galaxy: Sig is training with Jedi Bob, now Master Afol, when visions lead them to Dathomir, his Sith brother Dev and a new enemy, the Jedi Master Solitus.",
       "series": "LEGO Star Wars",
       "n": "Disney+ (2025), 4 episodes, by Dan Hernandez, Benji Samit, directed by Chris Buckley",
       "lay": "other",
       "form": "LEGO series"
      }
     ],
     "soon": [
      {
       "t": "Star Wars: Starfighter",
       "k": "film",
       "y": "c. 40 ABY",
       "due": "2027-05-28",
       "n": "Film directed by Shawn Levy, with Ryan Gosling. Lucasfilm sets it about five years after The Rise of Skywalker",
       "src": [
        "https://thedirect.com/article/star-wars-starfighter-historic-timeline-placement",
        "https://en.wikipedia.org/wiki/List_of_Star_Wars_books"
       ]
      },
      {
       "t": "Star Wars: Starfighter – Expanded Edition",
       "k": "novel",
       "y": "c. 40 ABY",
       "due": "2027-06-22",
       "n": "Novel of the film with added scenes, by Delilah S. Dawson. The year is the film's; none is stated for the book",
       "src": [
        "https://theholofiles.com/2026/10/09/star-wars-starfighter-nycc-books/",
        "https://vulkk.com/2026/10/10/nycc-2026-all-new-star-wars-books-and-comics-announcements/"
       ]
      }
     ]
    }
   ]
  }
 ]
};
