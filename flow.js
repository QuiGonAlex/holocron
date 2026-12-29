/* Star Wars catalog — the saga flow map.
   Shape: SWFLOW = { legends:{nodes,edges}, canon:{nodes,edges} }.
   Nodes cluster catalog entries via match rules (eras / series / ids, with
   notSeries exclusions); note:true nodes are annotations — the divergence
   markers between continuities. Edges carry optional labels for the great
   time-gaps and cross-currents. Rendered by the Flow view as an SVG chart
   whose nodes double as live progress meters. */

window.SWFLOW = {
 "legends": {
  "nodes": [
   {
    "id": "dawn",
    "label": "Dawn of the Jedi",
    "col": 0,
    "lane": 1,
    "match": {
     "series": [
      "Dawn of the Jedi"
     ],
     "ids": [
      "dawn-of-the-jedi",
      "into-the-void"
     ]
    }
   },
   {
    "id": "totj",
    "label": "Tales of the Jedi",
    "col": 1,
    "lane": 1,
    "match": {
     "series": [
      "Tales of the Jedi"
     ]
    }
   },
   {
    "id": "kotor",
    "label": "KOTOR era",
    "col": 2,
    "lane": 1,
    "match": {
     "series": [
      "Knights of the Old Republic"
     ],
     "ids": [
      "knights-of-the-old-republic-kotor",
      "knights-of-the-old-republic-ii-the-sith-lords",
      "kotor-comic"
     ]
    }
   },
   {
    "id": "lost",
    "label": "Lost Tribe of the Sith",
    "col": 2,
    "lane": 2,
    "match": {
     "series": [
      "Lost Tribe of the Sith"
     ]
    }
   },
   {
    "id": "tor",
    "label": "The Old Republic",
    "col": 3,
    "lane": 1,
    "match": {
     "series": [
      "The Old Republic",
      "The Old Republic — comics"
     ],
     "ids": [
      "the-old-republic-revan",
      "star-wars-the-old-republic-swtor",
      "the-old-republic-red-harvest"
     ]
    }
   },
   {
    "id": "bane",
    "label": "The New Sith Wars & Bane",
    "col": 4,
    "lane": 1,
    "match": {
     "series": [
      "Darth Bane",
      "Knight Errant",
      "Knight Errant — comics"
     ],
     "ids": [
      "jedi-vs-sith"
     ]
    }
   },
   {
    "id": "prequels",
    "label": "Prequels & Clone Wars",
    "col": 5,
    "lane": 1,
    "match": {
     "eras": [
      "Rise of the Empire"
     ],
     "notSeries": [
      "Republic Commando",
      "Imperial Commando",
      "Coruscant Nights",
      "The Force Unleashed",
      "Darth Bane"
     ]
    }
   },
   {
    "id": "rc",
    "label": "Republic Commando",
    "col": 5,
    "lane": 2,
    "match": {
     "series": [
      "Republic Commando",
      "Imperial Commando"
     ]
    }
   },
   {
    "id": "darktimes",
    "label": "The Dark Times",
    "col": 6,
    "lane": 2,
    "match": {
     "series": [
      "Coruscant Nights",
      "The Force Unleashed"
     ]
    }
   },
   {
    "id": "rebellion",
    "label": "The Rebellion",
    "col": 6,
    "lane": 1,
    "match": {
     "eras": [
      "Rebellion"
     ]
    }
   },
   {
    "id": "split",
    "label": "◇ Canon diverges after Return of the Jedi",
    "col": 7,
    "lane": 0,
    "note": true
   },
   {
    "id": "newrep",
    "label": "New Republic era",
    "col": 7,
    "lane": 1,
    "match": {
     "eras": [
      "New Republic"
     ]
    }
   },
   {
    "id": "njo",
    "label": "NJO & Dark Nest",
    "col": 8,
    "lane": 1,
    "match": {
     "eras": [
      "The New Jedi Order"
     ]
    }
   },
   {
    "id": "legacyera",
    "label": "Legacy era: LOTF & FOTJ",
    "col": 9,
    "lane": 1,
    "match": {
     "eras": [
      "Legacy"
     ]
    }
   }
  ],
  "edges": [
   {
    "from": "dawn",
    "to": "totj"
   },
   {
    "from": "totj",
    "to": "kotor"
   },
   {
    "from": "kotor",
    "to": "tor"
   },
   {
    "from": "totj",
    "to": "lost",
    "dashed": true,
    "label": "the Omen, stranded on Kesh"
   },
   {
    "from": "tor",
    "to": "bane",
    "label": "2,600 years"
   },
   {
    "from": "bane",
    "to": "prequels",
    "label": "1,000 years"
   },
   {
    "from": "prequels",
    "to": "rc"
   },
   {
    "from": "prequels",
    "to": "rebellion"
   },
   {
    "from": "rc",
    "to": "darktimes"
   },
   {
    "from": "darktimes",
    "to": "rebellion"
   },
   {
    "from": "rebellion",
    "to": "newrep"
   },
   {
    "from": "rebellion",
    "to": "split",
    "dashed": true
   },
   {
    "from": "newrep",
    "to": "njo"
   },
   {
    "from": "njo",
    "to": "legacyera"
   },
   {
    "from": "lost",
    "to": "legacyera",
    "dashed": true,
    "label": "castaways resurface, 5,000 years on"
   }
  ]
 },
 "canon": {
  "nodes": [
   {
    "id": "hr2",
    "label": "High Republic — Phase II",
    "col": 0,
    "lane": 2,
    "match": {
     "series": [
      "The High Republic — Phase II"
     ],
     "ids": [
      "c-the-high-republic-adventures-pathfinders"
     ]
    }
   },
   {
    "id": "hr13",
    "label": "High Republic — Nihil war",
    "col": 1,
    "lane": 1,
    "match": {
     "series": [
      "The High Republic — Phase I",
      "The High Republic — Phase III"
     ],
     "ids": [
      "c-hr-adventures",
      "c-young-jedi-adventures",
      "c-the-vow-of-silver-dawn"
     ]
    }
   },
   {
    "id": "acolyte",
    "label": "The Acolyte era",
    "col": 2,
    "lane": 1,
    "match": {
     "ids": [
      "c-the-acolyte-kelnacca",
      "c-the-acolyte",
      "c-acolyte-wayseeker",
      "c-the-acolyte-the-crystal-crown"
     ]
    }
   },
   {
    "id": "falljedi",
    "label": "Fall of the Jedi",
    "col": 3,
    "lane": 1,
    "match": {
     "eras": [
      "Fall of the Jedi"
     ]
    }
   },
   {
    "id": "thrawn",
    "label": "The Thrawn thread",
    "col": 3,
    "lane": 2,
    "match": {
     "ids": [
      "c-thrawn-ascendancy",
      "c-thrawn",
      "c-thrawn-alliances",
      "c-thrawn-treason"
     ]
    }
   },
   {
    "id": "reign",
    "label": "Reign of the Empire",
    "col": 4,
    "lane": 1,
    "match": {
     "eras": [
      "Reign of the Empire"
     ],
     "notIds": [
      "c-thrawn-ascendancy",
      "c-thrawn"
     ]
    }
   },
   {
    "id": "rebellion",
    "label": "Age of Rebellion",
    "col": 5,
    "lane": 1,
    "match": {
     "eras": [
      "Age of Rebellion"
     ],
     "notIds": [
      "c-thrawn-alliances",
      "c-thrawn-treason"
     ]
    }
   },
   {
    "id": "split",
    "label": "◇ Legends diverges after Return of the Jedi",
    "col": 6,
    "lane": 0,
    "note": true
   },
   {
    "id": "mando",
    "label": "Aftermath & the Mandoverse",
    "col": 6,
    "lane": 1,
    "match": {
     "eras": [
      "The New Republic"
     ]
    }
   },
   {
    "id": "firstorder",
    "label": "Rise of the First Order",
    "col": 7,
    "lane": 1,
    "match": {
     "eras": [
      "Rise of the First Order"
     ]
    }
   },
   {
    "id": "newjedi",
    "label": "New Jedi Order",
    "col": 8,
    "lane": 1,
    "match": {
     "eras": [
      "New Jedi Order"
     ]
    }
   }
  ],
  "edges": [
   {
    "from": "hr2",
    "to": "hr13",
    "dashed": true,
    "label": "150 years"
   },
   {
    "from": "hr13",
    "to": "acolyte",
    "label": "half a century of quiet"
   },
   {
    "from": "acolyte",
    "to": "falljedi"
   },
   {
    "from": "falljedi",
    "to": "reign"
   },
   {
    "from": "falljedi",
    "to": "thrawn",
    "dashed": true,
    "label": "meanwhile, in the Chaos"
   },
   {
    "from": "thrawn",
    "to": "reign"
   },
   {
    "from": "reign",
    "to": "rebellion"
   },
   {
    "from": "rebellion",
    "to": "mando"
   },
   {
    "from": "rebellion",
    "to": "split",
    "dashed": true
   },
   {
    "from": "thrawn",
    "to": "mando",
    "dashed": true,
    "label": "the hunt for Thrawn"
   },
   {
    "from": "mando",
    "to": "firstorder"
   },
   {
    "from": "firstorder",
    "to": "newjedi"
   }
  ]
 }
};
