const fs=require('node:fs'),esbuild=require('esbuild')
const read=f=>fs.readFileSync(f,'utf8')
const params={bundle:true,write:false,format:'iife',target:'es2022',platform:'browser',charset:'utf8',legalComments:'none',minify:true,logLevel:'warning',metafile:true,loader:{'.html':'text','.md':'text'}}
const pack=f=>esbuild.buildSync({...params,entryPoints:[f]})
const js=pack('app/main.mjs').outputFiles[0].text.replace(/<\/script/ig,'<\\/script')
const font=fs.readFileSync('art/Bungee.ttf').toString('base64')
let html=read('app/page.html')
const css=read('app/game.css')+'\n'+read('app/studio.css')
html=html.replace('/*BASE*/',()=>css.replace('%%FONT%%',font)).replace('/*MAIN*/',()=>js)
if(html.includes('___WORKER___')){
 const data=pack('app/worker.mjs').outputFiles[0].text
 html=html.replace(/"___WORKER___"/g,()=>JSON.stringify(data).replace(/<\/script/ig,'<\\/script'))
}
html=html.replace('<!--NOTICE-->',()=>'\n<!--\n'+(read('art/Notices.txt')+'\n'+read('art/Bungee-OFL.txt')).replaceAll('--','—')+'\n-->\n')
const dest=process.argv[2]||'index.html'
fs.writeFileSync(dest,html);console.log(dest,Buffer.byteLength(html),'bytes')

if(dest==='index.html'){
 const studio=require('./studio-entry.cjs')(html)
 fs.mkdirSync('studio',{recursive:true})
 fs.writeFileSync('studio/index.html',studio)
 console.log('studio/index.html',Buffer.byteLength(studio),'bytes')
}
