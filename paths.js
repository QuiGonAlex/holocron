/* Star Wars catalog — curated reading paths.
   Shape: SWPATHS = { legends:[...], canon:[...] };
   each path = { id, title, blurb, stops:[ { id: entryId, why: note } ] }.
   The "why" notes are the point: they explain what each stop contributes and
   how it connects to the stops around it. Paths reuse catalog entries, so one
   book can serve several paths and your checkmarks count everywhere. */

window.SWPATHS = {
 "legends": [
  {
   "id": "sith-lineage",
   "title": "The Sith Lineage",
   "blurb": "The dark side's unbroken thread — from the ancient Sith Empire to the master who made Sidious. Four thousand years of history behind every Rule of Two line in the films.",
   "stops": [
    {
     "id": "the-golden-age-of-the-sith",
     "why": "Where it begins: two explorers stumble into the long-hidden Sith Empire, and ambition does the rest."
    },
    {
     "id": "the-fall-of-the-sith-empire",
     "why": "Naga Sadow's invasion shatters the old Empire — its scattered survivors seed everything that follows."
    },
    {
     "id": "the-freedon-nadd-uprising",
     "why": "A dead Sith's spirit proves the dark side outlives its bodies — the idea the whole lineage runs on."
    },
    {
     "id": "dark-lords-of-the-sith",
     "why": "Nadd's whisper corrupts the living Jedi Exar Kun: the fall mechanism, shown in motion."
    },
    {
     "id": "the-sith-war",
     "why": "Kun and Qel-Droma burn the galaxy. The scars the Jedi take here echo for four millennia."
    },
    {
     "id": "redemption",
     "why": "The rare epilogue: what remains of a Sith Lord once the power is stripped away."
    },
    {
     "id": "knights-of-the-old-republic-kotor",
     "why": "Revan and Malak inherit the pattern — fall, war, and the question of whether anyone comes back."
    },
    {
     "id": "darth-bane-path-of-destruction",
     "why": "Bane studies exactly these failures and answers with the Rule of Two."
    },
    {
     "id": "darth-bane-rule-of-two",
     "why": "The doctrine survives its first succession — barely, which is the design."
    },
    {
     "id": "darth-bane-dynasty-of-evil",
     "why": "The line is secured and pointed straight at the film era."
    },
    {
     "id": "darth-plagueis",
     "why": "The last master before Sidious: a thousand-year plan arriving on screen in The Phantom Menace."
    }
   ]
  },
  {
   "id": "clone-wars-ground",
   "title": "The Clone Wars, Ground Level",
   "blurb": "The war from below — commandos, medics, and one Padawan's knighting. No galactic chessboard, just the people fighting it and what it costs them.",
   "stops": [
    {
     "id": "republic-commando-hard-contact",
     "why": "The template: four strangers welded into Omega Squad, one green Padawan, a mission nobody planned for."
    },
    {
     "id": "shatterpoint",
     "why": "What the war costs its strongest warrior — Mace's Heart of Darkness sets the moral stakes for everything below."
    },
    {
     "id": "republic-commando-triple-zero",
     "why": "The commandos get a family — and start asking who, exactly, they're fighting for."
    },
    {
     "id": "the-cestus-deception",
     "why": "Obi-Wan learns the enemy isn't always the droids across the trench."
    },
    {
     "id": "medstar-i-battle-surgeons",
     "why": "The field-hospital view: triage, black markets, and Barriss Offee's education in limits."
    },
    {
     "id": "medstar-ii-jedi-healer",
     "why": "The Drongar front closes; the war's human ledger keeps growing."
    },
    {
     "id": "republic-commando-true-colors",
     "why": "Desertion stops being unthinkable. The clan starts planning."
    },
    {
     "id": "jedi-trial",
     "why": "Anakin earns knighthood the loud way — this path's one hero-scale battle, for contrast."
    },
    {
     "id": "yoda-dark-rendezvous",
     "why": "Even the Grand Master gambles on peace once. The war's last quiet moment."
    },
    {
     "id": "republic-commando-order-66",
     "why": "The order falls from inside the ranks that must obey it."
    },
    {
     "id": "imperial-commando-501st",
     "why": "Epilogue in Imperial white: what the survivors became."
    },
    {
     "id": "darth-vader-and-the-cry-of-shadows",
     "why": "A clone left for dead comes out of the war hating the Jedi, and goes looking for Vader's respect in the new Empire."
    }
   ]
  },
  {
   "id": "thrawn-thread",
   "title": "The Thrawn Thread (Legends)",
   "blurb": "The complete arc of the EU's greatest antagonist — from first contact in the Unknown Regions to the ghost that haunts the New Republic. The canon tab has its mirror-universe twin.",
   "stops": [
    {
     "id": "outbound-flight",
     "why": "Thrawn's earliest appearance: brilliance, ruthlessness, and the C'baoth connection that pays off thirty-six years later."
    },
    {
     "id": "heir-to-the-empire",
     "why": "The campaign begins. Notice how every asset Thrawn reaches for traces back to the Outbound Flight era."
    },
    {
     "id": "dark-force-rising",
     "why": "The Katana fleet gambit — he wins by knowing everyone's history better than they do."
    },
    {
     "id": "the-last-command",
     "why": "Mount Tantiss and the clone endgame: the seed planted at Outbound Flight blooms."
    },
    {
     "id": "x-wing-isard-s-revenge",
     "why": "Optional sidebar — the wreckage Thrawn's campaign leaves behind, seen from Rogue Squadron's cockpits."
    },
    {
     "id": "specter-of-the-past",
     "why": "Ten years dead and still the most dangerous name in the galaxy."
    },
    {
     "id": "vision-of-the-future",
     "why": "The truth behind the return — and, at last, the Empire's peace."
    },
    {
     "id": "fool-s-bargain",
     "why": "A novella from the ranks: 501st stormtroopers, sent by the Empire of the Hand, must decide whether to trust the rebels who ambush them."
    },
    {
     "id": "survivor-s-quest",
     "why": "Coda at the frozen wreck of Outbound Flight: the thread ties off exactly where it began."
    }
   ]
  },
  {
   "id": "xwing-campaign",
   "title": "The X-Wing Campaign",
   "blurb": "The beloved fighter-jock saga — the war from the cockpit, no Skywalkers required. Two novelists, two flavors: Stackpole's precision, Allston's heart.",
   "stops": [
    {
     "id": "x-wing-rogue-leader",
     "why": "A week after Endor, the Rogues meet Luke and head to Corellia to check for Imperials."
    },
    {
     "id": "x-wing-rogue-squadron-comic",
     "why": "Prelude in panels: the squadron in the scrappy years between Endor and the novels."
    },
    {
     "id": "x-wing-rogue-squadron",
     "why": "Stackpole rebuilds the Rogues around one target: Coruscant."
    },
    {
     "id": "x-wing-wedge-s-gamble",
     "why": "The capital falls to spies as much as pilots."
    },
    {
     "id": "x-wing-the-krytos-trap",
     "why": "Victory's bill arrives: plague, a courtroom, and a traitor."
    },
    {
     "id": "x-wing-the-bacta-war",
     "why": "The Rogues resign their commissions to finish Isard themselves."
    },
    {
     "id": "x-wing-wraith-squadron",
     "why": "Allston's turn: misfits and washouts, the series' biggest laughs and its hardest losses."
    },
    {
     "id": "x-wing-iron-fist",
     "why": "Undercover inside Zsinj's own fleet — the Wraiths' long con deepens."
    },
    {
     "id": "x-wing-solo-command",
     "why": "Wedge's Wraiths and Han Solo's task force close the net on Zsinj — or think they have."
    },
    {
     "id": "x-wing-isard-s-revenge",
     "why": "Stackpole returns to tie off the Thrawn-era loose end."
    },
    {
     "id": "starfighters-of-adumar",
     "why": "The tonal high point: diplomacy by blastsword, and Wedge's finest hour off the stick."
    },
    {
     "id": "x-wing-mercy-kill",
     "why": "Decades later, one last Wraith job — the series' farewell."
    }
   ]
  },
  {
   "id": "njo-spine",
   "title": "The Vong War: Essential Spine",
   "blurb": "The nineteen-book invasion compressed to its ten load-bearing volumes. The Series view holds the complete order; this is the fastest honest route through the war.",
   "stops": [
    {
     "id": "vector-prime",
     "why": "The invasion begins, and the old certainties die with a hero."
    },
    {
     "id": "dark-tide-i-onslaught",
     "why": "The Jedi learn how to fight what the Force can't see."
    },
    {
     "id": "dark-tide-ii-ruin",
     "why": "Ithor falls. The galaxy learns what losing means."
    },
    {
     "id": "edge-of-victory-i-conquest",
     "why": "Anakin Solo's coming-of-age raid — the heart of the war's middle act."
    },
    {
     "id": "edge-of-victory-ii-rebirth",
     "why": "The shapers' horrors, and the Jedi's first real answer."
    },
    {
     "id": "balance-point",
     "why": "Jacen's crisis of conscience. Remember it when you reach the Legacy era."
    },
    {
     "id": "star-by-star",
     "why": "The war's devastating pivot. Read rested."
    },
    {
     "id": "traitor",
     "why": "The strange, brilliant one: Jacen unmade and remade. Essential for everything after."
    },
    {
     "id": "destiny-s-way",
     "why": "The counterattack takes shape; the war becomes winnable."
    },
    {
     "id": "the-unifying-force",
     "why": "The reckoning over Coruscant — earned, sweeping, final."
    }
   ]
  },
  {
   "id": "jacen-fall",
   "title": "The Fall of Jacen Solo",
   "blurb": "From the Vong war's philosophical survivor to Darth Caedus — the EU's long, deliberate echo of Anakin's tragedy, a generation on.",
   "stops": [
    {
     "id": "traitor",
     "why": "Where the questions start: Vergere's teaching cuts both ways."
    },
    {
     "id": "ylesia",
     "why": "Jacen proposes a risky raid to capture the Peace Brigade's leaders, Thrackan Sal-Solo among them."
    },
    {
     "id": "the-joiner-king",
     "why": "Eight years on, the Killik crisis blurs every line Jacen still holds."
    },
    {
     "id": "the-swarm-war",
     "why": "The compromise that teaches him ends can buy means."
    },
    {
     "id": "betrayal",
     "why": "The first step taken freely."
    },
    {
     "id": "bloodlines",
     "why": "Grandfather's shadow — the Vader parallels turn explicit."
    },
    {
     "id": "tempest",
     "why": "Family becomes the opposition."
    },
    {
     "id": "sacrifice",
     "why": "The irreversible act. The arc's dark heart."
    },
    {
     "id": "inferno",
     "why": "The Jedi answer, and the war turns personal."
    },
    {
     "id": "revelation",
     "why": "The last alliances break."
    },
    {
     "id": "invincible",
     "why": "Decided, as it always had to be, by his twin."
    }
   ]
  },
  {
   "id": "scoundrels-run",
   "title": "The Scoundrel's Run",
   "blurb": "Han Solo's Legends life in order — street kid to the carbonite slab, with the classic pulp trilogies where the swagger was forged.",
   "stops": [
    {
     "id": "the-paradise-snare",
     "why": "The origin: the Academy, Chewbacca's life debt, Bria, and how he won the Falcon. Read on through The Hutt Gambit and Rebel Dawn — the trilogy is one arc."
    },
    {
     "id": "lando-calrissian-and-the-mindharp-of-sharu",
     "why": "The Falcon's previous owner, in full cape — the ship's history before the sabacc game. The other two Lando novels follow straight on."
    },
    {
     "id": "han-solo-at-stars-end",
     "why": "Daley's Corporate Sector capers: the blueprint for every Solo one-liner since. Daley’s other two Corporate Sector novels continue it."
    },
    {
     "id": "underworld-the-yavin-vassilika",
     "why": "Jabba and two rival Hutts bet on a treasure race, and Han is in it with Lando and Boba Fett. Double-crosses follow."
    },
    {
     "id": "episode-iv-a-new-hope",
     "why": "The payoff — everything above walks into the cantina."
    },
    {
     "id": "scoundrels",
     "why": "Fresh off Yavin, broke, and running an Ocean's Eleven job with the reward money gone."
    },
    {
     "id": "a-valentine-story",
     "why": "A downed ship, a Hoth snowstorm, and the friction between Han and Leia turning into something else."
    },
    {
     "id": "shadows-of-the-empire",
     "why": "The carbonite year: the underworld wars over him in absentia."
    }
   ]
  },
  {
   "id": "fett-dossier",
   "title": "The Fett Dossier",
   "blurb": "The galaxy's most feared bounty hunter, tracked from the Empire's shadow to Mand'alor's throne — and the strange late-life debt he settles with the Solos.",
   "stops": [
    {
     "id": "blood-ties-a-tale-of-jango-and-boba-fett",
     "why": "Young Boba rides along on one of Jango's jobs, one that will reach into his life some twenty years on."
    },
    {
     "id": "tales-of-the-bounty-hunters",
     "why": "The definitive early portrait: Fett's own novella sets the code everything later tests."
    },
    {
     "id": "the-mandalorian-armor",
     "why": "Out of the Sarlacc and into the Guild's collapse — the trilogy that made survival his legend. Slave Ship and Hard Merchandise complete the trilogy."
    },
    {
     "id": "boba-fett-a-practical-man",
     "why": "Fett and his Mandalorians end up serving the invading Yuuzhan Vong while he looks for a way to help the resistance."
    },
    {
     "id": "bloodlines",
     "why": "Decades on: Mand'alor, dying, and meeting the granddaughter he never knew."
    },
    {
     "id": "revelation",
     "why": "The unthinkable arrangement — Fett forges Jaina Solo into the weapon that will end a Sith."
    },
    {
     "id": "invincible",
     "why": "The debt settles: his training decides the war's final duel."
    }
   ]
  },
  {
   "id": "old-republic-war",
   "title": "The Old Republic at War",
   "blurb": "Four thousand years before the films: the Mandalorian Wars, the Jedi Civil War, and the cold war with the returned Sith Empire — the era of the beloved RPGs, end to end.",
   "stops": [
    {
     "id": "kotor-comic",
     "why": "Zayne Carrick's frame-up runs beneath the Mandalorian Wars — the era's street-level view."
    },
    {
     "id": "war",
     "why": "Zayne drafted: the wars stop being backdrop."
    },
    {
     "id": "knights-of-the-old-republic-kotor",
     "why": "The RPG itself — Revan, Malak, and the twist that defines the era."
    },
    {
     "id": "knights-of-the-old-republic-ii-the-sith-lords",
     "why": "The Exile's darker sequel interrogates everything the first game celebrated."
    },
    {
     "id": "the-old-republic-revan",
     "why": "The bridge: what Revan found in the Unknown Regions — and what found him."
    },
    {
     "id": "the-old-republic-deceived",
     "why": "Three centuries on, the Sith Empire returns: Malgus sacks the Jedi Temple."
    },
    {
     "id": "threat-of-peace-blood-of-the-empire",
     "why": "The uneasy treaty and the making of a Sith Lord — the MMO's table-setting."
    },
    {
     "id": "star-wars-the-old-republic-swtor",
     "why": "The cold war playable: eight storylines across both sides."
    },
    {
     "id": "the-old-republic-fatal-alliance",
     "why": "Spies, Jedi, and Sith collide over a buried prize — the cold war in miniature."
    },
    {
     "id": "the-old-republic-annihilation",
     "why": "Theron Shan's thriller closes the novel line with the war reignited."
    }
   ]
  },
  {
   "id": "grand-chronology",
   "title": "The Grand Chronology: A Legends Speedrun",
   "blurb": "One volume per age — seventeen stops that walk the entire Legends continuity from the ancient Sith to the last Skywalker heir. The fastest way to feel the whole shape of the saga.",
   "stops": [
    {
     "id": "knights-of-the-old-republic-kotor",
     "why": "The ancient era in one masterpiece: Jedi, Sith, and the price of redemption."
    },
    {
     "id": "darth-bane-path-of-destruction",
     "why": "The bridge across a thousand years: how the Sith became two."
    },
    {
     "id": "darth-plagueis",
     "why": "The plan behind the prequels, told from the shadows."
    },
    {
     "id": "episode-i-the-phantom-menace",
     "why": "The visible surface of everything Plagueis arranged."
    },
    {
     "id": "shatterpoint",
     "why": "One Clone Wars novel to feel the war's weight — the darkest and best."
    },
    {
     "id": "episode-iii-revenge-of-the-sith",
     "why": "The fall itself — the hinge everything else swings on."
    },
    {
     "id": "kenobi",
     "why": "The morning after: exile, grief, and a general store on the edge of nowhere."
    },
    {
     "id": "the-paradise-snare",
     "why": "The dark times from the gutter up — and how the Falcon changed hands. Read on through The Hutt Gambit and Rebel Dawn — the trilogy is one arc."
    },
    {
     "id": "episode-iv-a-new-hope",
     "why": "The spark — where every thread above converges in a cantina."
    },
    {
     "id": "episode-v-the-empire-strikes-back",
     "why": "The blow — the saga’s perfect dark middle."
    },
    {
     "id": "episode-vi-return-of-the-jedi",
     "why": "The redemption."
    },
    {
     "id": "heir-to-the-empire",
     "why": "The trilogy that built the EU — read all three if it takes hold (it will)."
    },
    {
     "id": "vector-prime",
     "why": "The invasion that broke the peace — and the rules."
    },
    {
     "id": "traitor",
     "why": "The war's strange philosophical heart, and the seed of what follows."
    },
    {
     "id": "invincible",
     "why": "The Skywalker tragedy repeated a generation on, and answered."
    },
    {
     "id": "crucible",
     "why": "The original trio's chronological farewell."
    },
    {
     "id": "legacy-vol-1-cade-skywalker",
     "why": "A century later: the bloodline endures, reluctantly. The saga's far horizon."
    }
   ]
  },
  {
   "id": "jedi-academy-thread",
   "title": "Rebuilding the Order",
   "blurb": "Luke's long project: turning a dead religion back into an institution. The Bantam era's real spine, mistakes and all — and the generation it produces.",
   "stops": [
    {
     "id": "jedi-search",
     "why": "Luke goes looking for candidates, and the Jedi stop being a memory and start being a project."
    },
    {
     "id": "dark-apprentice",
     "why": "The first failure. Kyp Durron falls, and something very old is awake in the temples at Yavin."
    },
    {
     "id": "champions-of-the-force",
     "why": "Exar Kun answered and the Sun Crusher ended — the first class survives its teacher's mistakes."
    },
    {
     "id": "i-jedi",
     "why": "The same academy from a student who thinks it is badly run. The era's sharpest book, and a deliberate rebuttal to the three above."
    },
    {
     "id": "children-of-the-jedi",
     "why": "Luke falls for a woman with no body, and the Callista trilogy begins."
    },
    {
     "id": "darksaber",
     "why": "The Hutts build a Death Star of their own while Luke looks for a way to make Callista whole."
    },
    {
     "id": "planet-of-twilight",
     "why": "Callista's ending, and Leia in the hands of something older and stranger than the Empire."
    },
    {
     "id": "jedi-academy-leviathan",
     "why": "Luke sends Kyp Durron and Dorsk 82 to answer a distress call, and they find the colony abandoned."
    },
    {
     "id": "jedi-knight-jedi-academy",
     "why": "The praxeum from a student's chair a decade on — Luke's Order finally working as an institution."
    },
    {
     "id": "the-new-rebellion",
     "why": "Kueller: proof that the academy can produce its own enemies as easily as its defenders."
    },
    {
     "id": "heirs-of-the-force",
     "why": "The next generation arrives — Jacen, Jaina, Tenel Ka and Lowbacca, taught by the survivors of stop one."
    },
    {
     "id": "jedi-under-siege",
     "why": "A Shadow Academy answers Luke's, and the students have to hold the praxeum themselves."
    }
   ]
  },
  {
   "id": "maul-apprentice",
   "title": "Maul: The Apprentice",
   "blurb": "Sidious's weapon, from a brutal childhood through the missions before Naboo and beyond.",
   "stops": [
    {
     "id": "the-wrath-of-darth-maul",
     "why": "The overview: neglect, brutal training on Mustafar and a school where he has to hide what he is."
    },
    {
     "id": "darth-maul-saboteur",
     "why": "A short, covert job for his master at a mining operation."
    },
    {
     "id": "maul-lockdown",
     "why": "Sent into a space prison where convicts fight to the death, to seize a powerful object."
    },
    {
     "id": "darth-maul-shadow-hunter",
     "why": "An informant knows too much about Naboo, and Maul hunts him through Coruscant's underlevels."
    },
    {
     "id": "darth-maul-2000",
     "why": "Black Sun threatens the plan, so Sidious sends his apprentice to deal with it."
    },
    {
     "id": "episode-i-the-phantom-menace",
     "why": "The first visible move of the plot, with a horned assassin at its edge."
    },
    {
     "id": "jedi-quest-comic",
     "why": "Years on, young Anakin is still facing fears that centre on Maul."
    },
    {
     "id": "darth-maul-death-sentence",
     "why": "Maul and Savage Opress on the Outer Rim, with a bounty on them and Maul going after its source."
    }
   ]
  },
  {
   "id": "vader-imperial-years",
   "title": "Vader: The Imperial Years",
   "blurb": "What the Emperor's enforcer was doing while the saga looked elsewhere, from the suit to the throne room.",
   "stops": [
    {
     "id": "episode-iii-revenge-of-the-sith",
     "why": "Where the armour comes from."
    },
    {
     "id": "dark-lord-the-rise-of-darth-vader",
     "why": "Newly armoured, hunting Jedi and reckoning with what he lost."
    },
    {
     "id": "purge-comic",
     "why": "Surviving Jedi lay a trap for him on Kessel."
    },
    {
     "id": "darth-vader-and-the-lost-command",
     "why": "Still haunted, he goes into the Ghost Nebula after Tarkin's missing son."
    },
    {
     "id": "darth-vader-and-the-ghost-prison",
     "why": "An uprising leaves Palpatine close to death, and Vader digs into Jedi Council secrets."
    },
    {
     "id": "darth-vader-and-the-ninth-assassin",
     "why": "A grieving industrialist pays for a masked assassin to go after him."
    },
    {
     "id": "darth-vader-and-the-cry-of-shadows",
     "why": "A clone who hates the Jedi sets out to earn Vader's respect."
    },
    {
     "id": "the-force-unleashed-novel",
     "why": "He keeps a secret apprentice to hunt Jedi."
    },
    {
     "id": "boba-fett-enemy-empire",
     "why": "He hires Boba Fett, then sends assassins after him."
    },
    {
     "id": "vaders-quest",
     "why": "A captured Rebel gives up a name: Skywalker."
    },
    {
     "id": "shadow-stalker",
     "why": "A governor plans to defect, and Vader wants him dead with the blame on the Rebels."
    },
    {
     "id": "the-will-of-darth-vader",
     "why": "A Rebel base in an asteroid field forces him into an alliance with a smuggler."
    },
    {
     "id": "episode-vi-return-of-the-jedi",
     "why": "The throne room, and Luke's attempt to reach him."
    }
   ]
  },
  {
   "id": "hunters-for-hire",
   "title": "Hunters for Hire",
   "blurb": "The comics that follow the bounty trade: Jango, Zam, Aurra Sing, Boba and whoever is paying.",
   "stops": [
    {
     "id": "jango-fett-open-seasons",
     "why": "Jango's life story, from orphan to clone template candidate."
    },
    {
     "id": "the-bounty-hunters-aurra-sing",
     "why": "Aurra Sing stalks a fallen Jedi who has hired decoys."
    },
    {
     "id": "jango-fett-one-shot",
     "why": "A stolen artifact, a jungle world and Zam Wesell again."
    },
    {
     "id": "zam-wesell-one-shot",
     "why": "Jango wants the artifact destroyed. Zam means to sell it."
    },
    {
     "id": "blood-ties-a-tale-of-jango-and-boba-fett",
     "why": "A job with young Boba along, and a long tail."
    },
    {
     "id": "agent-of-the-empire-hard-targets",
     "why": "Boba seen from the other side, tangling with an Imperial spy on Serenno."
    },
    {
     "id": "underworld-the-yavin-vassilika",
     "why": "Three Hutts, hired crews and one gem statue."
    },
    {
     "id": "boba-fett-enemy-empire",
     "why": "Vader is the client, and a risky one."
    },
    {
     "id": "blood-ties-boba-fett-is-dead",
     "why": "Word says Boba is dead, and someone starts picking off the team responsible."
    },
    {
     "id": "battle-of-the-bounty-hunters",
     "why": "Fett has Han in carbonite, and the competition wants the reward."
    },
    {
     "id": "the-bounty-hunters-scoundrel-s-wages",
     "why": "Lando, on Rebel business, finds Bossk and Dengar on his trail."
    },
    {
     "id": "boba-fett-agent-of-doom",
     "why": "A cheap contract aboard a prison ship, taken partly to repair a reputation."
    },
    {
     "id": "the-bounty-hunters-kenix-kil",
     "why": "The hunted man poses as a hunter."
    }
   ]
  },
  {
   "id": "yavin-to-hoth",
   "title": "Yavin to Hoth",
   "blurb": "The three years between the first two films, when the Rebels had won once and had to keep running.",
   "stops": [
    {
     "id": "episode-iv-a-new-hope",
     "why": "The victory that starts the chase."
    },
    {
     "id": "star-wars-dark-horse-2013",
     "why": "The Empire hounds the Rebels and Leia suspects a spy."
    },
    {
     "id": "river-of-chaos",
     "why": "An Imperial pilot is sent to spy on a governor, with Leia on the same world."
    },
    {
     "id": "scoundrels",
     "why": "Han is broke and planning a heist."
    },
    {
     "id": "allegiance",
     "why": "Three heroes on separate threads, while some stormtroopers go rogue and Mara Jade hunts."
    },
    {
     "id": "choices-of-one",
     "why": "The sequel: Mara and those troopers again, as the Rebels weigh a risky alliance."
    },
    {
     "id": "honor-among-thieves",
     "why": "Han goes in to pull out a Rebel spy before the Empire gets there."
    },
    {
     "id": "razor-s-edge",
     "why": "Leia, caught between pirate factions, one with ties to Alderaan."
    },
    {
     "id": "splinter-of-the-mind-s-eye",
     "why": "Luke and Leia race Vader for a crystal. Written before Empire, and it shows its age in interesting ways."
    },
    {
     "id": "princess-leia-and-the-royal-ransom",
     "why": "An intelligence run picks up a kidnapped princess along the way."
    },
    {
     "id": "a-valentine-story",
     "why": "A snowstorm on Hoth, with Han and Leia stuck in it."
    },
    {
     "id": "episode-v-the-empire-strikes-back",
     "why": "The chase catches up."
    }
   ]
  }
 ],
 "canon": [
  {
   "id": "c-rebellion-birth",
   "title": "Birth of the Rebellion",
   "blurb": "How refusal became revolution — the canon spine from the Empire's first morning to the shot heard across the galaxy.",
   "stops": [
    {
     "id": "c-mask-of-fear",
     "why": "Day one of the Empire: Mon Mothma, Bail, and Saw each refuse in their own way."
    },
    {
     "id": "c-a-new-dawn",
     "why": "The first cell: Hera and Kanan find each other, and a cause."
    },
    {
     "id": "c-rebels",
     "why": "The Ghost crew grows a family into a fleet."
    },
    {
     "id": "c-andor",
     "why": "The revolution's hard machinery — how ordinary anger becomes organization."
    },
    {
     "id": "c-rebel-rising",
     "why": "Jyn Erso, forged and abandoned in the cracks between cells."
    },
    {
     "id": "c-cassian-k-2so",
     "why": "How a morally grey Rebel spy and a blunt former Imperial droid first became partners."
    },
    {
     "id": "c-guardians-whills",
     "why": "Occupied Jedha: faith itself as resistance."
    },
    {
     "id": "c-rogue-one",
     "why": "The plans — at the price this whole path has been counting."
    },
    {
     "id": "c-anh",
     "why": "The payoff. Every sacrifice above is in that trench run."
    }
   ]
  },
  {
   "id": "c-thrawn-thread",
   "title": "The Thrawn Thread (Canon)",
   "blurb": "Zahn's reinvented Chiss, from the Ascendancy to the Ahsoka hunt — a deliberate mirror of the Legends thread, rewarding to read against it.",
   "stops": [
    {
     "id": "c-thrawn-ascendancy",
     "why": "The Chiss context: what Thrawn is actually loyal to, before the Empire ever sees him."
    },
    {
     "id": "c-thrawn",
     "why": "The Imperial ascent, with Eli Vanto as our eyes."
    },
    {
     "id": "c-thrawn-alliances",
     "why": "Vader, Batuu, and the Clone Wars flashback that explains their wary respect."
    },
    {
     "id": "c-thrawn-treason",
     "why": "The Grysk endgame — and why he's aboard the Chimaera at exactly the wrong moment."
    },
    {
     "id": "c-rebels",
     "why": "The wrong moment itself: Lothal, and the purrgil."
    },
    {
     "id": "c-ahsoka-tv",
     "why": "The return from exile — and the hunt that fails: Thrawn gets home, Ahsoka does not."
    }
   ]
  },
  {
   "id": "c-high-republic-order",
   "title": "The High Republic, In Publishing Order",
   "blurb": "The one series where timeline order is a trap — Phase II is a 150-year flashback. Phase I, then the past, then the finale, in publishing order — with the Acolyte coda held to the end, where its century-later setting belongs.",
   "stops": [
    {
     "id": "c-light-of-the-jedi",
     "why": "The Great Disaster and the Jedi at their height — the era's thesis statement."
    },
    {
     "id": "c-into-the-dark",
     "why": "The YA thread matters here: Reath's station uncovers the era's second, older menace."
    },
    {
     "id": "c-rising-storm",
     "why": "The Republic Fair attack — optimism takes its first real wound."
    },
    {
     "id": "c-the-high-republic-trail-of-shadows",
     "why": "A Jedi and a private detective, sent by different masters, both dig into what happened at the Republic Fair."
    },
    {
     "id": "c-tempest-runner",
     "why": "Lourna Dee's audio drama: the Nihil from inside."
    },
    {
     "id": "c-fallen-star",
     "why": "Starlight falls. End of Phase I — end of the golden hour."
    },
    {
     "id": "c-the-high-republic-eye-of-the-storm",
     "why": "Where the Nihil came from and how Marchion Ro rose. It closes the first phase."
    },
    {
     "id": "c-convergence",
     "why": "Now jump 150 years back: Phase II begins showing where the Nihil's Path truly began."
    },
    {
     "id": "c-battle-of-jedha",
     "why": "The faiths of Jedha collide — audio drama at the flashback's center."
    },
    {
     "id": "c-cataclysm",
     "why": "Phase II closes; the Path's true design is on the table."
    },
    {
     "id": "c-eye-of-darkness",
     "why": "Return to the present: a year behind the Stormwall."
    },
    {
     "id": "c-defy-the-storm",
     "why": "The breach attempt — the YA and adult threads braid tightest here."
    },
    {
     "id": "c-temptation-of-the-force",
     "why": "Desperate risks, and the era's central romance pays its costs."
    },
    {
     "id": "c-the-high-republic-tears-of-the-nameless",
     "why": "Reath Silas is back, investigating the Nameless with Padawan Amadeo Azzazzo."
    },
    {
     "id": "c-the-high-republic-tempest-breaker",
     "why": "The Jedi make an uneasy pact with Lourna Dee to find the Nihil scientist who may know how to stop the blight."
    },
    {
     "id": "c-trials-of-the-jedi",
     "why": "The finale: Marchion Ro, the Nameless, and the Order's answer."
    },
    {
     "id": "c-acolyte-wayseeker",
     "why": "Eighty years on — the Order Vernestra knew is already pulling back from the frontier."
    },
    {
     "id": "c-the-acolyte",
     "why": "The twilight epilogue, on screen."
    }
   ]
  },
  {
   "id": "c-road-sequels",
   "title": "The Road to the Sequels",
   "blurb": "From Endor's embers to Starkiller's ignition — the canon connective tissue the sequel films assume you can feel.",
   "stops": [
    {
     "id": "c-battlefront-ii",
     "why": "Endor from the losing side; Operation Cinder shows the Empire's death was ordered from within."
    },
    {
     "id": "c-aftermath",
     "why": "The Empire staggers; new hands pick through the wreckage."
    },
    {
     "id": "c-aftermath-life-debt",
     "why": "Kashyyyk freed — and Sloane digs toward who is really steering the remnant."
    },
    {
     "id": "c-aftermath-empires-end",
     "why": "Jakku: the Contingency fires, and the First Order's seed rides into the Unknown Regions."
    },
    {
     "id": "c-bloodline",
     "why": "Twenty years on, the peace curdles; Leia loses everything but purpose."
    },
    {
     "id": "c-shadow-of-the-sith",
     "why": "Back up seven years: Exegol stirs, Rey's parents run. The sequel mysteries, seeded."
    },
    {
     "id": "c-rise-of-kylo-ren",
     "why": "The night the temple burned."
    },
    {
     "id": "c-han-solo-hunt-for-the-falcon",
     "why": "An older, restless Han talks a reluctant Chewbacca into hunting for the Millennium Falcon."
    },
    {
     "id": "c-tfa",
     "why": "The spark catches."
    }
   ]
  },
  {
   "id": "c-ahsoka-line",
   "title": "The Padawan's Line: Ahsoka",
   "blurb": "The apprentice who walked away — Ahsoka Tano's whole canon arc, from Anakin's shadow to the hunt beyond the galaxy.",
   "stops": [
    {
     "id": "c-clone-wars-tv",
     "why": "The making of her: seven seasons from brash Padawan to the Order's conscience — and the walk down the temple steps."
    },
    {
     "id": "c-tales-of-the-jedi",
     "why": "The margins filled in: her beginnings, and the day the clones turned."
    },
    {
     "id": "c-ahsoka-novel",
     "why": "The year after Order 66: grief, hiding, and the first spark of Fulcrum."
    },
    {
     "id": "c-rebels",
     "why": "Fulcrum revealed — and the duel with what her master became."
    },
    {
     "id": "c-ahsoka-tv",
     "why": "The hunt for Thrawn: the apprentice becomes the master, on her own terms."
    }
   ]
  },
  {
   "id": "c-grand-chronology",
   "title": "The Grand Chronology: A Canon Speedrun",
   "blurb": "One work per age — twenty stops that walk the whole Disney-era continuity from the High Republic's height to the last Skywalker. The Legends edition has had this route since the beginning; this is its opposite number.",
   "stops": [
    {
     "id": "c-light-of-the-jedi",
     "why": "The Republic at its confident height — and the Great Disaster that proves it mortal."
    },
    {
     "id": "c-the-acolyte",
     "why": "A century of quiet later, the first crack: a Sith moving unseen while the Order looks away."
    },
    {
     "id": "c-master-and-apprentice",
     "why": "Qui-Gon and Obi-Wan before the films — a master who reads prophecy and an apprentice who does not."
    },
    {
     "id": "c-tpm",
     "why": "The surface everything above has been running toward — and a boy nobody knew to fear."
    },
    {
     "id": "c-aotc",
     "why": "The Republic hands itself an army, and Palpatine collects the last piece he needs."
    },
    {
     "id": "c-clone-wars-tv",
     "why": "The war itself, and the best storytelling in canon — Ahsoka's whole arc lives here."
    },
    {
     "id": "c-rots",
     "why": "The fall — the hinge every other stop on this list swings on."
    },
    {
     "id": "c-solo",
     "why": "The dark times from the gutter up, and how the Falcon changed hands."
    },
    {
     "id": "c-rebels",
     "why": "A crew, a stolen ship, and the rebellion assembling one cell at a time."
    },
    {
     "id": "c-andor",
     "why": "The same years told from the ground: what a rebellion actually costs to build."
    },
    {
     "id": "c-rogue-one",
     "why": "The plans, and the price — this is the film Andor was written to earn."
    },
    {
     "id": "c-anh",
     "why": "The spark, where every thread above finally converges."
    },
    {
     "id": "c-esb",
     "why": "The blow, and the saga's perfect dark middle."
    },
    {
     "id": "c-rotj",
     "why": "The redemption, and the end of the war the Republic started losing in stop four."
    },
    {
     "id": "c-aftermath",
     "why": "The Empire does not simply stop; it staggers, and other hands pick through the wreckage."
    },
    {
     "id": "c-mandalorian",
     "why": "The frontier the New Republic cannot hold, and the foundling who changes one hunter's mind."
    },
    {
     "id": "c-bloodline",
     "why": "Twenty years on the peace curdles, Leia's parentage surfaces, and the First Order stirs."
    },
    {
     "id": "c-tfa",
     "why": "The spark catches again — a generation later, with the same family at the center."
    },
    {
     "id": "c-tlj",
     "why": "The past burned down on purpose, and what refuses to burn with it."
    },
    {
     "id": "c-tros",
     "why": "The bloodline answered, and the saga's last word."
    }
   ]
  },
  {
   "id": "c-mandoverse",
   "title": "The Mandoverse",
   "blurb": "The connected New Republic-era shows, in the order that makes them one story. Two threads set up decades earlier — Mandalore's ruin and Ezra's disappearance — come due here.",
   "stops": [
    {
     "id": "c-clone-wars-tv",
     "why": "The Siege of Mandalore: Ahsoka and Bo-Katan against Maul, and the wound Mandalore never recovers from."
    },
    {
     "id": "c-rebels",
     "why": "Sabine wins the Darksaber and hands it to Bo-Katan; Ezra and Thrawn vanish together. Both debts are collected below."
    },
    {
     "id": "c-mandalorian",
     "why": "A hunter, a foundling, and a creed — the show this whole corner of canon grew out of."
    },
    {
     "id": "c-boba-fett",
     "why": "Fett claims Jabba's throne, and the middle chapters quietly hand Din's story forward."
    },
    {
     "id": "c-ahsoka-tv",
     "why": "The Rebels finale's unfinished business, picked up a decade on: Thrawn found, Ezra found."
    },
    {
     "id": "c-skeleton-crew",
     "why": "The same frontier from a kid's-eye view — the New Republic's reach, where nobody is watching."
    },
    {
     "id": "c-mando-grogu-film",
     "why": "Din and Grogu's story arrives on the big screen."
    }
   ]
  },
  {
   "id": "c-vader-shadow",
   "title": "Vader's Shadow",
   "blurb": "Twenty-three years inside the suit. Anakin's canon afterlife, from the Coruscant operating table to the throne room over Endor — the arc the films only bookend.",
   "stops": [
    {
     "id": "c-rots",
     "why": "The suit closes. Everything below is what a man does with a life he did not want."
    },
    {
     "id": "c-vader-comic",
     "why": "The first year: Vader hunts down a surviving Jedi, takes his kyber crystal, and bleeds the blade red."
    },
    {
     "id": "c-lords-of-the-sith",
     "why": "Stranded and hunted on Ryloth with Sidious — master and apprentice with no Empire between them."
    },
    {
     "id": "c-tarkin",
     "why": "The other instrument. How the Empire's favourite officer and its enforcer learn to work the same room."
    },
    {
     "id": "c-obi-wan-kenobi",
     "why": "The rematch. Vader says out loud what the suit is for — he killed Anakin Skywalker, and he means it."
    },
    {
     "id": "c-vader-immortal",
     "why": "Alone on Mustafar, chasing a way to bring Padmé back. The grief the armour was built over."
    },
    {
     "id": "c-rogue-one",
     "why": "The corridor. Thirty seconds that explain the fear every stop above has been building."
    },
    {
     "id": "c-darth-vader-2015",
     "why": "The Death Star is gone. Vader works to restore the Empire's grip and wants vengeance on the young pilot responsible."
    },
    {
     "id": "c-esb",
     "why": "He knows about the boy. The whole arc turns on the hand he offers at Bespin."
    },
    {
     "id": "c-darth-vader-2020",
     "why": "Luke has refused him, and Vader hunts down everyone who helped hide his son."
    },
    {
     "id": "c-rotj",
     "why": "Anakin, finally — the throne room answers what the suit spent twenty-three years hiding."
    }
   ]
  },
  {
   "id": "c-clone-wars-order",
   "title": "The Clone Wars, End to End",
   "blurb": "The war in order across every medium — film, series, novels, and the shorts that fill the seams. Legends has its ground-level route; this is the canon one.",
   "stops": [
    {
     "id": "c-aotc",
     "why": "The Republic accepts an army it did not build and cannot audit. The war starts as a gift."
    },
    {
     "id": "c-brotherhood",
     "why": "Days later: Obi-Wan and Anakin as master and newly knighted equal, learning to be partners instead."
    },
    {
     "id": "c-jedi-of-the-republic-mace-windu",
     "why": "The Jedi find themselves generals, and Mace Windu leads a small unit of them into battle."
    },
    {
     "id": "c-clone-wars-film",
     "why": "Ahsoka arrives, and Anakin gets the apprentice nobody thought he was ready for."
    },
    {
     "id": "c-clone-wars-tv",
     "why": "Seven seasons of the war itself — the best sustained storytelling in canon, and Ahsoka's whole education."
    },
    {
     "id": "c-tales-of-the-jedi",
     "why": "Six vignettes threaded through the same years, running Ahsoka's beginning against Dooku's fall."
    },
    {
     "id": "c-dark-disciple",
     "why": "The Council sends a Jedi to commit murder, and Ventress pays for it. The war's darkest experiment."
    },
    {
     "id": "c-rots",
     "why": "Order 66 — and the purpose the whole war was built to serve."
    },
    {
     "id": "c-bad-batch",
     "why": "The same moment from the clones' side, and what the Empire does with an army once it has won."
    }
   ]
  },
  {
   "id": "c-between-the-films",
   "title": "Between the Films: The Comic Road",
   "blurb": "What happened to everyone from the trench run to the second Death Star? The canon comics, with the three films as mileposts.",
   "stops": [
    {
     "id": "c-anh",
     "why": "The starting line: a farm boy, a smuggler and a princess land the first great blow."
    },
    {
     "id": "c-star-wars-comic",
     "why": "A raid on a weapons factory, under false pretences, puts the heroes face to face with Vader."
    },
    {
     "id": "c-darth-vader-2015",
     "why": "The same months from Vader's side: an Empire to steady and a pilot to find."
    },
    {
     "id": "c-vader-down",
     "why": "Luke strands Vader alone, and the Alliance throws everything it has at him."
    },
    {
     "id": "c-mutiny-at-mon-cala",
     "why": "Leia goes after the shipyards a real fleet needs."
    },
    {
     "id": "c-hope-dies",
     "why": "The Alliance masses its new fleet at Mako-Ta. The title is not a metaphor."
    },
    {
     "id": "c-esb",
     "why": "The middle milepost: the Rebellion reels and Luke trains with Yoda."
    },
    {
     "id": "c-war-bounty-hunters",
     "why": "A crime war breaks out over Han Solo's carbonite slab."
    },
    {
     "id": "c-star-wars-2020",
     "why": "The scattered Rebels regroup while Luke and Leia plan how to get Han back."
    },
    {
     "id": "c-darth-vader-2020",
     "why": "Vader goes after everyone who helped hide his son from him."
    },
    {
     "id": "c-dark-droids",
     "why": "A malevolent intelligence spreads through the galaxy's droids."
    },
    {
     "id": "c-rotj",
     "why": "The finish: the second Death Star, and Luke's father."
    }
   ]
  },
  {
   "id": "c-obi-wan-road",
   "title": "Obi-Wan: The Long Watch",
   "blurb": "One Jedi from his teens to old age on Tatooine. What did each stage ask of him?",
   "stops": [
    {
     "id": "c-padawan",
     "why": "A teenage Obi-Wan, left to himself, takes a trip nobody signed off on."
    },
    {
     "id": "c-master-and-apprentice",
     "why": "A fraught mission tests the bond between Obi-Wan and Qui-Gon."
    },
    {
     "id": "c-tpm",
     "why": "A blockade, a gifted boy on Tatooine and the return of the Sith."
    },
    {
     "id": "c-obi-wan-anakin-comic",
     "why": "Now he is the master, and neither of them is easy with it yet."
    },
    {
     "id": "c-brotherhood",
     "why": "The war opens with Anakin newly knighted and the friendship forged under fire."
    },
    {
     "id": "c-clone-wars-tv",
     "why": "The war at full length, with Obi-Wan in the thick of it."
    },
    {
     "id": "c-rots",
     "why": "The war ends, and Anakin becomes Darth Vader."
    },
    {
     "id": "c-obi-wan-kenobi",
     "why": "Broken and hiding, he is pulled back to face Vader."
    },
    {
     "id": "c-obi-wan",
     "why": "Old Ben writes it all down in leather journals. A fitting place to look back."
    }
   ]
  }
 ]
};
