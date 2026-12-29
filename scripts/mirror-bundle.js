/* Pack / unpack / check the script-and-docs bundle mirrored to the Project.
   RECONSTRUCTED after reclaim #9 — the original mirror-bundle.js was not in
   the surviving bundle (it packed 19 of the repo's then-28 scripts and none of
   the docs, which is how test/run.js and package.json were lost). This version
   therefore packs EVERYTHING matching the manifest globs below, and `check`
   fails loudly when a tracked file is missing from the bundle rather than
   quietly packing a subset.

   Format (unchanged, so old bundles still unpack):
     ===== relative/path =====
     <file content>
     <blank line between sections>

   Run: node scripts/mirror-bundle.js pack|unpack|check [bundle-path]
   Default bundle path: dist/script-bundle.txt (pack) or
   /home/claude/restore/script-bundle.txt if given. */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');

function manifest(){
  const files=[];
  for(const f of fs.readdirSync(path.join(root,'scripts')).sort())
    if(/\.(js|py)$/.test(f))files.push('scripts/'+f);
  if(fs.existsSync(path.join(root,'test')))
    for(const f of fs.readdirSync(path.join(root,'test')).sort())
      if(f.endsWith('.js'))files.push('test/'+f);
  for(const f of ['package.json','sw.js','manifest.webmanifest','user-data.js','data/forthcoming.json','data/weak-claims.json','data/syn-verify.log','data/prose-verify.log','data/path-verify.log','data/source-verify.log','data/source-weak.json','data/quiz-verify.log',
    /* test 34 reads unmapped.json: without it a restore fails its own suite */
    'data/audit-33/unmapped.json','data/audit-33/findings.json','data/audit-33/build.js',
    'test/browser/lib.py','test/browser/verify.py',
    'test/browser/synclib.py','test/browser/sync_faults.py','test/browser/sync_held.py','test/browser/sync_fuzz.py'])
    if(fs.existsSync(path.join(root,f)))files.push(f);
  /* The quiz audits' doubts have no ledger of their own yet; mirror every
     per-batch weak.json under data/audit-27 and data/audit-28. */
  for(const a of ['audit-27','audit-28','audit-29']){
    const dir=path.join(root,'data',a);
    if(fs.existsSync(dir))
      for(const d of fs.readdirSync(dir).sort())
        if(fs.existsSync(path.join(dir,d,'weak.json')))files.push('data/'+a+'/'+d+'/weak.json');
  }
  for(const f of fs.readdirSync(root).sort())
    if(f.endsWith('.md'))files.push(f);
  return files;
}

const mode=process.argv[2];
const arg=process.argv[3];

if(mode==='pack'){
  const files=manifest();
  const out=arg||path.join(root,'dist/script-bundle.txt');
  fs.mkdirSync(path.dirname(out),{recursive:true});
  const txt=files.map(f=>'===== '+f+' =====\n'+
    fs.readFileSync(path.join(root,f),'utf8').replace(/\n*$/,'\n')).join('\n');
  fs.writeFileSync(out,txt);
  console.log('packed '+files.length+' files, '+(txt.length/1024).toFixed(0)+' KB -> '+out);
  files.forEach(f=>console.log('  '+f));
}else if(mode==='unpack'){
  const src=arg||path.join(root,'dist/script-bundle.txt');
  const txt=fs.readFileSync(src,'utf8');
  const parts=txt.split(/^===== (.+?) =====\n/m);
  let n=0;
  for(let i=1;i<parts.length;i+=2){
    const p=parts[i].trim();
    if(/\.\.|^\//.test(p)){console.error('REFUSING path '+p);process.exit(1);}
    const dest=path.join(root,p);
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    fs.writeFileSync(dest,parts[i+1].replace(/\n+$/,'\n'));
    console.log('  '+p);n++;
  }
  console.log('unpacked '+n+' files');
}else if(mode==='check'){
  const src=arg||path.join(root,'dist/script-bundle.txt');
  const txt=fs.readFileSync(src,'utf8');
  const parts=txt.split(/^===== (.+?) =====\n/m);
  const inBundle={};
  for(let i=1;i<parts.length;i+=2)inBundle[parts[i].trim()]=parts[i+1].replace(/\n+$/,'\n');
  let bad=0;
  for(const f of manifest()){
    const disk=fs.readFileSync(path.join(root,f),'utf8').replace(/\n*$/,'\n');
    if(!(f in inBundle)){console.log('  MISSING from bundle: '+f);bad++;}
    else if(inBundle[f]!==disk){console.log('  DIFFERS: '+f);bad++;}
  }
  for(const f of Object.keys(inBundle))
    if(!manifest().includes(f))console.log('  extra in bundle (ok): '+f);
  console.log(bad?bad+' problem(s)':'bundle matches the working tree');
  process.exit(bad?1:0);
}else{
  console.error('usage: mirror-bundle.js pack|unpack|check [bundle-path]');
  process.exit(2);
}
