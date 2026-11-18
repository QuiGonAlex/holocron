/* Is the answer guessable from the shape of the choices?

   The trials were written the way most quizzes are written: the correct answer
   with care and detail, the three distractors in four words. Measured across
   3,540 questions, that produced a real exploit — 1,048 questions had a
   VISIBLY longest option and it was the answer 86.5% of the time, so a player
   who never read a question and always clicked the longest choice scored
   43.2% against 25% chance.

   WHY "VISIBLY". An earlier version of this ranked all four choices by length
   and reported the answer's rank. That over-counts: nobody can rank two
   options by eye when they differ by one character, and half the bank asks for
   short factual answers ("Bossk", "Red Two", "66") where all four options are
   naturally the same size. Counting those as a tell would demand busywork on
   questions no player could exploit. The threshold is a clear gap — about a
   word.

   The app already shuffles choice order on every attempt, so POSITION is not a
   tell. Length survives shuffling, which is why it had to be fixed in the data.

   Run: node scripts/quizcheck.js [--list] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const GAP=8;

function measure(){
  const w={};new Function('window',fs.readFileSync(path.join(root,'quizzes.js'),'utf8'))(w);
  const Q=w.SWQUIZ||{};
  let n=0,score=0;const visible=[];
  Object.keys(Q).forEach(qid=>Q[qid].forEach((q,i)=>{
    n++;
    const lens=q.c.map(c=>c.length);
    const sorted=lens.slice().sort((a,b)=>b-a);
    if(sorted[0]-sorted[1]>=GAP){
      const isAns=lens[q.a]===sorted[0];
      visible.push({qid,i,isAns,gap:sorted[0]-sorted[1]});
      if(isAns)score++;
    } else score+=0.25;   /* nothing to see: an honest guess */
  }));
  const hit=visible.filter(v=>v.isAns).length;
  return {n,score:score/n,visible,hit,
          hitRate:visible.length?hit/visible.length:0};
}
module.exports={measure,GAP};

if(require.main===module){
  const m=measure();
  console.log(`${m.n} questions`);
  console.log(`  ${m.visible.length} have a visibly longest choice (gap >= ${GAP} chars), `+
    `${(m.visible.length/m.n*100).toFixed(1)}% of the bank`);
  console.log(`  that choice is the answer ${m.hit} times (${(m.hitRate*100).toFixed(1)}%)`);
  console.log(`  "always click the longest, else guess" scores ${(m.score*100).toFixed(1)}%  (chance 25.0%)`);
  if(process.argv.includes('--list'))
    m.visible.filter(v=>v.isAns).forEach(v=>console.log(`    ANSWER IS LONGEST  ${v.qid}[${v.i}]  +${v.gap}`));
}
