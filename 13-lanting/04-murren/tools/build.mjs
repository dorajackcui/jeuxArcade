import {build} from 'esbuild';
import {readFileSync, writeFileSync} from 'node:fs';
const code=await build({entryPoints:['src/main.js'],bundle:true,format:'iife',minify:true,legalComments:'inline',write:false});
const license=readFileSync('THREE.LICENSE','utf8');
const html=readFileSync('src/page.html','utf8').replace('/*STYLE*/',()=>readFileSync('src/style.css','utf8')).replace('/*SCENE*/',()=>code.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'));
writeFileSync('index.html',html.replace('<head>',()=>'<head>\n<!-- Three.js\n'+license+'-->'));
