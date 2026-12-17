// Make one portable game for art review. Only this build uses the switcher.
// All six variants use the same renderer and the matching pre-rendered poses.
const {execFileSync}=require('node:child_process');
const {readFileSync,writeFileSync}=require('node:fs');
const {resolve}=require('node:path');
const sharp=require('sharp');
const {get,style,variants,titles}=require('./lib.cjs');
const out=resolve(process.argv[2]||'studies/out');
const files=['domes','press','refill','peek'];
const data=file=>'data:image/webp;base64,'+file.toString('base64');
const root=resolve(__dirname,'..');

(async()=>{
  execFileSync(process.execPath,[resolve(__dirname,'bake.cjs'),out],{stdio:'inherit'});
  const looks=[];
  for(const [i,id] of variants.entries()){
    const textures=files.map(file=>readFileSync(resolve(out,id,'art/'+file+'.webp')));
    const thumb=await sharp(textures[0]).extract({left:480,top:0,width:160,height:2240})
        .resize(88,88*14).webp({quality:91}).toBuffer();
    looks.push({letter:'ABCDEF'[i],title:titles[i],images:i?textures.map(data):null,css:style(id),thumb:data(thumb)});
  }
  let html=execFileSync(process.execPath,[resolve(root,'source/standalone.cjs')],{encoding:'utf8',maxBuffer:20*1024*1024});
  // The game now ships with E. The sampler still opens on the old A,
  // with E's shadows and portraits appearing only when E is selected.
  html=html.replace(style('cloud'),'');
  for(const file of files){
    const current=data(readFileSync(resolve(root,'art',file+'.webp')));
    const baseline=data(readFileSync(resolve(out,'ink/art',file+'.webp')));
    if(!html.includes(current))throw Error('Missing game atlas '+file);
    html=html.replace(current,()=>baseline);
  }
  const source=get('surface.js');
  const head=source.indexOf('  try { render = createDomeMesh(canvas);');
  const end=source.indexOf('  function useSprites()',head);
  if(head<0||end<0||!html.includes(source))throw Error('Unexpected surface.js');
  const runtime=source.slice(0,head)+
    "  document.addEventListener('study-paint',()=>{render=createSpriteRenderer(canvas,request);request()});\n"+
    source.slice(end);
  html=html.replace(source,()=>runtime)
      .replaceAll("localStorage.getItem('pop-office.","localStorage.getItem('pop-swatch.")
      .replaceAll("localStorage.setItem('pop-office.","localStorage.setItem('pop-swatch.")
      .replace('<title>POP! 解压气泡膜</title>','<title>Pop! · 气泡打样</title>')
      .replace('</head>',()=>'<style>'+get('studies/strip.css')+'</style><style id="look-ink"></style></head>')
      .replace('</body>',()=>'<script id="looks" type="application/json">'+JSON.stringify(looks)+'</script>\n<script>'+get('studies/strip.js')+'</script></body>');
  const filename=resolve(out,'Pop-Six.html');
  writeFileSync(filename,html);
  console.log(filename,Math.ceil(Buffer.byteLength(html)/1048576)+' MiB');
})().catch(e=>{console.error(e);process.exitCode=1});
