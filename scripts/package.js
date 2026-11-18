/* Build a single file that IS the archive, history and all.

   WHY THIS EXISTS. The container has been reclaimed eight times. The Project
   mirror survives that and has saved the work every time, but it holds the
   FILES, not the repository: restoring from it gives you a correct tree with no
   history, no commit messages, and no way to see how anything got that way.
   This project's commit messages carry most of its reasoning — why Tython is
   L-10, why `elc` widened, why a negative needs two catalogues — and losing
   them is losing the argument, not just the answer.

   A git bundle is the whole repository in one file. `git clone <bundle> <dir>`
   reconstructs everything: every commit, every message, every tag. It needs no
   server, no credentials and no network, and it is the thing to hold onto.

   The bundle is VERIFIED BEFORE IT IS OFFERED — cloned into a scratch
   directory, built, and put through the full suite. A backup nobody has
   restored is a hope, not a backup, and this project has already learned that a
   file that exists can still be a truncated fragment.

   Run: node scripts/package.js [--keep]
*/
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const root=path.join(__dirname,'..');
const sh=(c,o)=>cp.execSync(c,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','pipe'],...o}).trim();

const dirty=sh('git status --porcelain');
if(dirty){
  console.error('REFUSING: the working tree has uncommitted changes.\n'+dirty+
    '\n\nA bundle of a dirty tree is a lie — it would carry the last commit while the\n'+
    'files on disk say something else. Commit first, then package.');
  process.exit(1);
}

const sha=sh('git rev-parse --short HEAD');
const when=sh('git show -s --format=%cs HEAD');          /* the COMMIT's date, not today's */
const subject=sh('git show -s --format=%s HEAD');
const commits=sh('git rev-list --count HEAD');
const dist=path.join(root,'dist');
fs.mkdirSync(dist,{recursive:true});
const name=`sw-archive-${when}-${sha}.bundle`;
const out=path.join(dist,name);

/* --all takes every branch and tag, not just the current one. */
sh(`git bundle create ${JSON.stringify(out)} --all`);
const bytes=fs.statSync(out).size;

/* Verify by actually using it. */
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'swpkg-'));
const clone=path.join(tmp,'archive');
let verdict='';
try{
  sh(`git bundle verify ${JSON.stringify(out)}`);
  cp.execSync(`git clone --quiet ${JSON.stringify(out)} ${JSON.stringify(clone)}`,{stdio:'ignore'});
  const cs=sh('git rev-parse --short HEAD',{cwd:clone});
  if(cs!==sha)throw new Error(`clone HEAD is ${cs}, expected ${sha}`);
  /* Run the procedure RESTORE.md documents, including the install. Reusing the
     host's node_modules would verify the code and skip the one step most likely
     to have rotted — a dependency that no longer resolves. It takes five
     seconds. */
  cp.execSync('npm install --no-audit --no-fund',{cwd:clone,stdio:'ignore'});
  cp.execSync('node scripts/build.js',{cwd:clone,stdio:'ignore'});
  const suite=cp.execSync('node test/run.js',{cwd:clone,encoding:'utf8'});
  const m=/(\d+) passed, (\d+) failed/.exec(suite);
  if(!m||m[2]!=='0')throw new Error('suite failed inside the clone:\n'+suite.slice(-800));
  const ver=cp.execSync('node scripts/verify.js',{cwd:clone,encoding:'utf8'});
  if(!/All checks passed/.test(ver))throw new Error('verify.js failed inside the clone:\n'+ver.slice(-800));
  verdict=`cloned clean, npm install resolved, ${m[1]} checks passed, verify.js clean`;
}catch(e){
  console.error('BUNDLE FAILED VERIFICATION — not offering it.\n'+e.message);
  process.exit(1);
}finally{
  if(!process.argv.includes('--keep'))fs.rmSync(tmp,{recursive:true,force:true});
  else console.log('clone kept at '+clone);
}

const sum=cp.execSync(`sha256sum ${JSON.stringify(out)}`,{encoding:'utf8'}).split(/\s+/)[0];
const readme=`# Star Wars archive — restore from this bundle

This one file is the whole repository: every commit, every message, every tag.
It needs no server, no credentials and no network.

    git clone sw-archive.bundle sw-legends
    cd sw-legends
    npm install && npm run build && npm test && node scripts/verify.js

That is the entire procedure. \`git log\` works, \`git show\` works, everything is
there.

## What is in this one

    commit    ${sha} — ${subject}
    dated     ${when}
    history   ${commits} commits
    size      ${(bytes/1048576).toFixed(1)} MB
    sha256    ${sum}
    verified  ${verdict}

The bundle was not merely written — it was cloned into a scratch directory,
built, and put through the full suite before being offered. A backup nobody has
restored is a hope, not a backup.

## Why keep it

The container this was built in has been reclaimed eight times, each time
rolling the repository back with no warning. The Project mirror survives that,
but it holds the *files*: restoring from it gives a correct tree with no
history. This project's commit messages carry most of its reasoning — why one
coordinate overrides the published map, why a negative claim needs two
independent catalogues — and a tree without them is the answer without the
argument.

Make a new one any time with \`node scripts/package.js\`.
`;
fs.writeFileSync(path.join(dist,'RESTORE.md'),readme);
console.log(`${name}\n  ${(bytes/1048576).toFixed(1)} MB · ${commits} commits · HEAD ${sha}\n  sha256 ${sum}\n  ${verdict}\n  wrote dist/RESTORE.md`);
