import {readFileSync, writeFileSync, mkdirSync, readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {buildSync} from 'esbuild';
const directory = fileURLToPath(new URL('../',import.meta.url));
const filetypes = {html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',png:'image/png',svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2',txt:'text/plain; charset=utf-8'};

export function bundle() {
  const assets = {};
  const result = buildSync({entryPoints:['src/app.js'],outdir:'out',bundle:true,format:'esm',target:'es2022',minify:true,splitting:true,write:false});
  for (const part of result.outputFiles) assets['/'+path.basename(part.path)]=[filetypes.js,Buffer.from(part.contents).toString('base64')];
  for (const dir of ['src','assets']) {
    for (const name of readdirSync(path.join(directory,dir))) {
      if (dir==='assets' && !/^(bank|note|orbit|turn-?[0-9]{1,2})\.webp$/.test(name) && !['bundles.webp','logo.svg','inter.woff2','Inter-LICENSE.txt'].includes(name)) continue;
      const type = filetypes[name.split('.').at(-1)];
      if (!type || name.endsWith('.js')) continue;
      const uri = dir==='assets'? '/assets/'+name : name==='index.html' ? '/' : '/'+name;
      assets[uri] = [type,readFileSync(path.join(directory,dir,name)).toString('base64')];
    }
  }
  return assets;
}
// Keep the downloadable entry point usable under file:// and a subdirectory.
// Inline the code and font to avoid cross-origin restrictions on local files.
function offline() {
  const js=buildSync({entryPoints:['src/app.js'],bundle:true,format:'iife',target:'es2022',
    define:{OFFLINE_DEMO:'true'},minify:true,write:false}).outputFiles[0].text;
  const font=readFileSync('assets/inter.woff2').toString('base64');
  const css=['style','counter'].map(name=>readFileSync('src/'+name+'.css','utf8')).join('\n')
    .replace('/assets/inter.woff2','data:font/woff2;base64,'+font);
  const page=readFileSync('src/index.html','utf8')
    .replace(/<link rel="preload"[^>]*>\n/,'')
    .replace(/<link rel="stylesheet"[^>]*>\n/g,'')
    .replace('<script type="module" src="/app.js"></script>',()=>'<style>'+css+'</style>')
    .replaceAll('"/assets/','"./assets/')
    .replace('</body>',()=>'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>\n</body>');
  writeFileSync('index.html',page);
}

if (process.argv[1]===fileURLToPath(import.meta.url)) {
  mkdirSync('dist/server',{recursive:true});
  const code=readFileSync('worker.js','utf8').replace('/* ASSETS */ {}',()=>JSON.stringify(bundle()));
  writeFileSync('dist/server/index.js',code);
  offline();
}
