import { build } from 'esbuild';
import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const dist=join(root,'dist');
await mkdir(dist,{recursive:true});
await cp(join(root,'public'),dist,{recursive:true});
const sheets=await Promise.all(['public/styles.css','src/atlas.css'].map(file=>readFile(join(root,file),'utf8')));
await writeFile(join(dist,'styles.css'),sheets.join('\n'));
await build({entryPoints:[join(root,'src/main.js')],bundle:true,format:'iife',target:['es2021'],minify:true,charset:'utf8',outfile:join(dist,'app.js')});

if (!process.argv.includes('--fast')) {
  const types={woff2:'font/woff2',webp:'image/webp',mp3:'audio/mpeg',svg:'image/svg+xml'};
  const data=async path=>'data:'+types[path.split('.').at(-1)]+';base64,'+(await readFile(join(dist,path))).toString('base64');
  let html=await readFile(join(dist,'index.html'),'utf8');
  let css=await readFile(join(dist,'styles.css'),'utf8');
  let js=await readFile(join(dist,'app.js'),'utf8');
  const sound={};
  for (const item of ['temple','road','tap','knock','deal','charm','kindle','ember','gong']) {
    const path='assets/sound/'+item+'.mp3';
    sound[path]=await data(path);
  }
  // A texture can occur in many selectors. Embed each texture just once.
  const urls=new Set(css.match(/assets\/[\w/.-]+/g));
  const variables=[];
  for(const path of urls) {
    // @font-face descriptors cannot resolve CSS variables. Keep the URL
    // literal here so the two bundled faces also work on a disconnected device.
    if(path.endsWith('.woff2')){
      css=css.replaceAll("url('"+path+"')","url('"+await data(path)+"')");
      continue;
    }
    const variable='--file'+variables.length;
    variables.push(variable+':url("'+await data(path)+'")');
    css=css.replaceAll("url('"+path+"')","var("+variable+")");
  }
  if(css.includes("assets/"))throw Error('Missing inline asset');
  css=':root{'+variables.join(';')+'}\n'+css;
  js='window.__localSound='+JSON.stringify(sound)+';\n'+js;
  const shader=await data('assets/mark.svg');
  const licenses=await Promise.all(['NotoSerifCJK','MaShanZheng'].map(f=>readFile(join(dist,'assets/font/'+f+'-OFL.txt'),'utf8')));
  html=html.replace(/<link rel="preload".*?>/g,'')
    .replace('assets/mark.svg',shader)
    .replace('<link rel="stylesheet" href="styles.css">',()=>'<style>'+css+'</style>\n<!-- '+licenses.join('\n').replace(/--/g,'—')+' -->')
    .replace('<script src="app.js"></script>',()=>'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>');
  await writeFile(join(dist,'狐火夜局.html'),html);
  console.log('Offline edition: '+(Buffer.byteLength(html)/1e6).toFixed(2)+' MB');
}
