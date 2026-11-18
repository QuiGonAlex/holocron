/* How often does one question's stem contain another question's scored
   answer, within the same bank?

   Audit-23 asked the question for the first time across the whole bank and
   got 296 hits. That number is REAL but it is not 296 defects: a bank about
   Heir to the Empire cannot ask ten questions without the stems naming
   Thrawn, and Thrawn is inevitably some question's answer. The exploit only
   exists when the Gauntlet happens to serve the revealing stem before the
   revealed question, and only helps a player who both notices and remembers.

   So, like quizcheck, this is a standing MEASUREMENT, not a gate — a gate
   nobody can make green is a gate somebody turns off (the kindcheck lesson).
   The number should go DOWN when questions are reworked for other reasons:
   prefer pronouns or epithets over a name that is a sibling question's
   answer, where it does not hurt the stem. Never fix a leak by making a stem
   vaguer than the Gauntlet's stand-alone rule allows.

   Run: node scripts/leakcheck.js [--list] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const MIN=5;   /* answers shorter than this ("0-0", "Red") match noise */

function measure(){
  const w={};new Function('window',fs.readFileSync(path.join(root,'quizzes.js'),'utf8'))(w);
  const Q=w.SWQUIZ||{};
  const hits=[];let n=0;
  Object.keys(Q).forEach(qid=>{
    const bank=Q[qid];
    bank.forEach((q,i)=>{n++;
      bank.forEach((q2,j)=>{
        if(i===j)return;
        const ans=q2.c[q2.a];
        if(ans.length<MIN)return;
        if(String(q.q).toLowerCase().includes(ans.toLowerCase()))
          hits.push({qid,i,j,ans});
      });
    });
  });
  return {n,hits};
}
module.exports={measure,MIN};

if(require.main===module){
  const m=measure();
  console.log(m.n+' questions; '+m.hits.length+' stems contain a sibling question\'s scored answer (>= '+MIN+' chars)');
  if(process.argv.includes('--list'))
    m.hits.forEach(h=>console.log('  '+h.qid+'['+h.i+'] contains '+h.qid+'['+h.j+'] answer "'+h.ans+'"'));
}
