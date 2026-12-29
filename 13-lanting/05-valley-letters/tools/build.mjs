import {build} from 'esbuild';
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const glide=process.argv.includes('--traverse');
const output=glide?'traverse.html':'index.html';
const entry=await build({
  // Compile away optional camera controls in the reference edition.
  define:{'globalThis.__VALLEY_TRAVERSE__':String(glide),
          'globalThis.__MURREN_FRUSTUM__':String(glide)},
  plugins:glide?[{name:'continuous-take',setup(b){
    b.onResolve({filter:/\/view\/sequence\.js$/},()=>({
      path:fileURLToPath(new URL('../src/view/traverse.js',import.meta.url))
    }));
  }}]:[],
  absWorkingDir:process.cwd(),
  entryPoints:['src/main.js'],bundle:true,format:'iife',minify:!process.env.DEBUG,
  legalComments:'inline',target:'es2022',write:false,
  loader:{'.zip':'binary','.glb':'binary','.glsl':'text','.vert':'text','.frag':'text','.woff2':'dataurl'}
});
const read=p=>readFileSync(p,'utf8');
const notices=['THREE','MARTINI','FFLATE'].map(key=>read(key+'.LICENSE')).join('\n');
const html=read('src/page.html')
  .replace('/*STYLE*/',()=>read('src/style.css'))
  .replace('/*SCENE*/',()=>entry.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'))
  .replace('<head>',()=>'<head>\n<!-- Libraries\n'+notices+'-->');
writeFileSync(output,glide?html.replace('山谷来信</title>','山谷来信 · 一镜上山</title>')
  // Film bookmarks use seconds, so keep the editions' saves separate.
  .replace('lanting.valley.1.', 'lanting.valley.glide.1.')
  .replace('正在展开山谷','一镜上山 · 正在展开山谷'):html);
console.log('Valley Letters',Math.round(Buffer.byteLength(html)/1024),'KiB');
