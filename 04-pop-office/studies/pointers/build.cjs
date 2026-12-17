// Build a self-contained, non-production cursor sampler from the actual game.
const {readFileSync,writeFileSync}=require('node:fs');
const {execFileSync}=require('node:child_process');
const {resolve}=require('node:path');
const local=name=>readFileSync(resolve(__dirname,name),'utf8');
const out=resolve(process.argv[2]||'Pop-Poke.html');
const app=execFileSync(process.execPath,[resolve(__dirname,'../../source/standalone.cjs')],
  {encoding:'utf8',maxBuffer:20*1024*1024});
const cursors=local('pointer.js').replace('img.src=item.src;',()=>{
  const sources=['pin','rubber','drop'].map(file=>{
    const svg=local(file+'.svg').replace(/(width|height)="46"/g,'$1="184"');
    return 'data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64');
  });
  return 'img.src='+JSON.stringify(sources)+'[i];';
});
const init='const glove = makeGlove(grid, still);';
if(!app.includes(init))throw Error('Missing game pointer');
const demo=app
  .replace('<title>POP! 解压气泡膜</title>','<title>Pop! · 戳泡工具试稿</title>')
  .replaceAll("'pop-office.","'pop-poke-study.")
  .replace(/^#grid, \.bubble \{ cursor:.*$/m,'')
  .replace(init,"const glove = {press(){grid.dispatchEvent(new Event('poke'))},hide(){}};")
  .replace('</head>',()=>'<style>'+local('strip.css')+'</style></head>')
  .replace('</body>',()=>'<script>{\n'+cursors+'\n}</script></body>');
writeFileSync(out,demo);
console.log(out);
