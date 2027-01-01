// Optional companion to the game. Only this report build needs Pandoc.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const demo=`<section id="compare" aria-label="切换取签规则的对照实验">
  <h2>同一排签，先送哪端？</h2>
  <div class="pack" role="group" aria-label="选择一条规则">
    <button data-rule="0">常阵 · 题二</button><button data-rule="1">回澜 · 题五</button><button data-rule="2">封霜 · 题九</button>
  </div>
  <p id="policy"></p>
  <div class="info"><span>你　<b id="your-lamps">3</b></span><span id="stage">出手之前</span><span>对手　<b id="their-lamps">3</b></span></div>
  <div id="row" aria-label="签阵"></div>
  <p id="action" aria-live="polite"></p>
  <div class="actions"><button data-side="left">送左凶</button><button data-side="right">送右凶</button></div>
  <div id="outcome" aria-live="polite"></div>
  <div class="pack pager"><button id="previous">上一手</button><button id="next">下一手</button><button id="reset">重置</button></div>
  <p id="reason"></p>
</section>`;
const search=`<label class="searchbar"><input id="query" type="search" placeholder="搜索作品、作者或商店编号" aria-label="查找候选作品"><strong id="found" aria-live="polite"></strong></label>`;
const bundle=await build({entryPoints:['docs/compare.js'],bundle:true,write:false,format:'iife',target:['es2021'],minify:true,charset:'utf8'});
let template=await readFile('docs/compare.html','utf8');
const replace=(name,body)=>{template=template.replace('@'+name+'@',()=>body)};
replace('script',bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'));
for(const name of ['comparison','screening','research','verification']){
  let html=execFileSync('pandoc',['-f','gfm','-t','html5','--wrap=none','docs/'+name+'.md'],{encoding:'utf8'});
  html=html.replace(/href="(research|screening|comparison|verification)\.md"/g,'href="#$1"')
    .replace(/<a href="https:/g,'<a target="_blank" rel="noopener noreferrer" href="https:');
  if(name==='comparison'){
    const [intro,examples]=html.split('<h2 id="一个可以亲手验证的差别">');
    if(!examples)throw Error('Missing example');
    // Keep the interactive example above its written solution.
    html=intro+'<h2 id="一个可以亲手验证的差别">'+examples.replace('<table>',demo+'<table>');
  }
  if(name==='screening')html=html.replace('<h2',search+'<h2');
  replace(name,html);
}
for(const [name,path] of [['brush','font/brush.woff2'],['landscape','art/path.webp'],['faces','art/faces.webp']]){
  const mime=path.endsWith('woff2')?'font/woff2':'image/webp';
  replace(name,'data:'+mime+';base64,'+(await readFile('public/assets/'+path)).toString('base64'));
}
const license=await readFile('public/assets/font/MaShanZheng-OFL.txt','utf8');
template=template.replace('</head>','<!-- '+license.replaceAll('--','—')+' -->\n</head>');
await mkdir('dist',{recursive:true});
await writeFile('dist/comparison.html',template);
console.log('Offline comparison',Buffer.byteLength(template),'bytes');
