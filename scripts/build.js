// Build the standalone single-file app (sw-legends.html) from index.html
// by inlining the four data/script files. Fails loudly if any tag is missing.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const f of ['data.js','quizzes.js','paths.js','flow.js','planets.js','sources.js','user-data.js']){
  const tag=`<script src="${f}"></script>`;
  if(!html.includes(tag)) throw new Error(`build: missing tag for ${f} in index.html`);
  html=html.replace(tag,'<script>\n'+fs.readFileSync(path.join(root,f),'utf8')+'\n</script>');
}
fs.writeFileSync(path.join(root,'sw-legends.html'),html);
console.log('build: sw-legends.html',html.length,'chars');
