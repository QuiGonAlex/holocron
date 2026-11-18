/* Can this question be answered on its own?

   The trials were written ten at a time, in order, and it shows: a stem would
   say "Who is that captain?" or "By whose hand?" and lean on the question
   before it for its subject. That reads fine in a bank. It is broken in the
   Gauntlet, which serves questions at random — a fact-check of all 354 banks
   found 59 of them, the largest single defect class in the set.

   WHAT COUNTS. Self-reference is fine: the app prints the work's title above
   the question, so "this novel" and "the book" anchor themselves. A pronoun is
   fine when the stem also names somebody — "Mace's namesake ability lets him
   sense what?" is self-contained. What does not anchor is a stem that names
   NOBODY and still points at something: a bare demonstrative ("that cloning
   stronghold", "those navigator girls") or a third-person pronoun with no
   antecedent anywhere in its own text.

   Run: node scripts/stemcheck.js [--all] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');

const SELF=/\b(?:this|the)\s+(?:novel|book|story|film|movie|series|game|comic|collection|anthology|duology|trilogy|run|episode|season|show|arc|volume|entry|adaptation|novelization|sourcebook|guide|set)\b/ig;
const DEM=/\b(?:that|those)\s+[a-z]/;
const PRON=/\b(?:he|she|him|her|his|hers|they|them|their|its)\b/i;
/* Sentence-initial capitals and interrogatives are not names. */
const STOP=new Set(['what','which','who','whom','whose','where','when','why','how',
  'the','a','an','in','on','at','by','for','to','of','and','or','is','was','does','did','do']);

function properNoun(s){
  return s.split(/[^A-Za-z0-9'\/-]+/).some((wrd,ix)=>{
    if(!wrd)return false;
    /* Position 0 is capitalised because it opens a sentence, so it only counts
       as a name when it is not one of the words a question normally opens with.
       Skipping index 0 outright missed every stem that begins with the name it
       is about — "Bane's apprentice has begun to wonder..." read as anchorless. */
    if(STOP.has(wrd.toLowerCase()))return false;
    return /^[A-Z]/.test(wrd);
  });
}

function sweep(){
  const w={};new Function('window',fs.readFileSync(path.join(root,'quizzes.js'),'utf8'))(w);
  const Q=w.SWQUIZ||{};const hits=[];
  Object.keys(Q).forEach(qid=>Q[qid].forEach((q,i)=>{
    const stripped=String(q.q).replace(SELF,' ');
    if(properNoun(stripped))return;
    const dem=DEM.test(stripped), pron=PRON.test(stripped);
    if(!dem&&!pron)return;
    hits.push({qid,i,kind:dem?'demonstrative':'pronoun',q:q.q});
  }));
  return hits;
}

/* Adjudicated 2026-08-20, one at a time, against the title the player actually
   sees above the question. Each of these points at the work itself, at a person
   the title names, or at something the stem supplies, and reads correctly when
   served alone in the Gauntlet. Four of them are the regex mistaking a RELATIVE
   "that" ("the weapon that ends the war") for a demonstrative — a distinction
   that needs a parser, not a pattern, so they are adjudicated rather than
   chased. Anything NOT on this list is new drift and fails. */
const OK=new Set([
 "ageofrebellion[2]", "ageofrepublic[5]", "ageofrepublic[7]",
 "ageofresistance[3]", "ageofresistance[4]", "ageofresistance[7]",
 "ambushcorellia[8]", "anewdawn[4]", "anhnov[2]", "aphra[1]", "aphra[2]",
 "aphra[3]", "aphra[6]", "balancepoint[1]", "banerule[1]", "bhcode[3]",
 "bobafett[1]", "bobafett[5]", "bountyhunterscomic[5]", "cestus[6]",
 "chewbaccacomic[1]", "chewbaccacomic[4]", "childrenjedi[8]",
 "childrenjedi[9]", "cloakdeception[3]", "crosscurrent[6]",
 "crosscurrent[9]", "crucible[0]", "darkdroids[0]", "darkforces[1]",
 "darkforcesnovellas[8]", "empirecomic[5]", "empirecomic[6]", "esbnov[9]",
 "essentialatlas[3]", "ewokfilms[1]", "ewokfilms[9]", "fallenstar[0]",
 "fatalalliance[6]", "ffgrpg[1]", "forcesofdestiny[7]",
 "forcesofdestiny[8]", "fotjabyss[3]", "fotjallies[0]", "freedonnadd[6]",
 "gambitsiege[1]", "guardianswhills[5]", "guardianswhills[7]",
 "guardianswhills[9]", "ic501[1]", "inquisitorred[1]", "insidershorts[5]",
 "insidershorts[9]", "jedivssith[5]", "jkacademy[2]", "kanancomic[3]",
 "legacyania[1]", "legacyania[2]", "legacyania[8]", "legacywar[3]",
 "leiaprincess[2]", "leiaprincess[4]", "leiaprincess[5]", "leiaprincess[7]",
 "lifedebt[2]", "marvelminis[7]", "maskfear[5]", "medstar1[5]",
 "outlaws[4]", "planettwilight[0]", "planettwilight[2]", "poedameron[1]",
 "poedameron[2]", "poefreefall[1]", "poefreefall[5]", "poefreefall[9]",
 "princessscoundrel[1]", "princessscoundrel[5]", "queensshadow[1]",
 "queensshadow[2]", "queensshadow[5]", "queensshadow[6]", "radiodramas[1]",
 "radiodramas[2]", "rcgame[8]", "rcorder66[0]", "rebellionsupremacy[8]",
 "rebellionsupremacy[9]", "rebelrising[1]", "riseofkylo[2]",
 "riseofkylo[8]", "riseofkylo[9]", "rogueplanet[0]",
 "roguesquadrongames[1]", "roguesquadrongames[8]", "soegame[7]",
 "specter[8]", "spiral[1]", "spiral[2]", "squadrons[1]", "swtorgame[1]",
 "talesjabba[9]", "talesmoseisley[9]", "talesnewrepublic[2]",
 "talesnewrepublic[9]", "tatooineghost[1]", "tempestrunner[1]",
 "tempestrunner[4]", "tempestrunner[9]", "tfanov[9]", "tfu2novel[5]",
 "tpmnov[4]", "triplezero[2]", "tros[9]", "truecolors[9]", "ultimatesw[7]",
 "victorysprice[6]", "visionfuture[1]", "visions[1]", "visions[7]",
 "visualdictcanon[1]", "visualdictcanon[4]", "visualdictcanon[5]",
 "visualdictlegends[1]", "visualdictlegends[9]", "wegd6[3]", "xwcomic[8]"
]);

module.exports={sweep,OK};

if(require.main===module){
  const hits=sweep(), fresh=hits.filter(h=>!OK.has(h.qid+'['+h.i+']'));
  (process.argv.includes('--all')?hits:fresh).forEach(h=>
    console.log(`  ${h.kind.padEnd(14)} ${(h.qid+'['+h.i+']').padEnd(24)} ${h.q}`));
  console.log(`\n${hits.length} stems name nobody and still point at something; ${OK.size} adjudicated, ${fresh.length} unreviewed`);
  process.exit(fresh.length?1:0);
}
