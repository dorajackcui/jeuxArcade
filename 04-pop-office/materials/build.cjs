// Make a self-contained working build for the material study in the output
// directory. V12 is read as-is and its original assets stay in place.
const {execFileSync}=require('node:child_process');
const {resolve}=require('node:path');
const fs=require('node:fs');
const {read,withStudy}=require('./shader.cjs');
const out=resolve(process.argv[2]||__dirname+'/proof');
const standalone=execFileSync(process.execPath,[resolve(__dirname,'../source/standalone.cjs'),'--study',out],
  {encoding:'utf8',maxBuffer:12*1024*1024});
const sets=[null,...[1,2,3].map(v=>['domes','press','peek','refill'].map(name=>
  'data:image/webp;base64,'+fs.readFileSync(resolve(out,v+'-'+name+'.webp'),'base64')))];

// Insert the selector after V12 has installed the sound and pressure handlers
// on its four controls. It swaps just the optics, including canvas fallbacks.
function controls(surface,entry){
  const bar=document.createElement('nav');
  bar.id='finishes';
  bar.setAttribute('aria-label','泡泡材质对照');
  document.querySelector('.marque').appendChild(bar);
  const labels=['V12','A  水膜','B  软冻','C  汽水冻'];
  let revision=0;
  async function choose(v){
    const token=++revision;
    const sheets=v===0?window.originalArt:window.altSheets[v].map(url=>{
      const img=new Image();
      img.src=url;
      return img;
    });
    await Promise.all(sheets.map(img=>img.decode()));
    if(token!==revision)return;
    window.selectedArt=sheets;
    window.finishID=v;
    for(const element of document.querySelectorAll('#album,#book')){
      element.style.setProperty('--domes','url("'+sheets[0].src+'")');
    }
    for(const button of bar.children){
      button.setAttribute('aria-pressed',Number(button.dataset.opt)===v);
    }
    surface.refresh();
  }
  labels.forEach((label,i)=>{
    const button=document.createElement('button');
    button.textContent=label;
    button.type='button';
    button.dataset.opt=i;
    button.onclick=()=>choose(i);
    bar.appendChild(button);
  });
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.repeat||document.querySelector('dialog[open]'))return;
    if(/^[0-3]$/.test(e.key))choose(Number(e.key));
  });
  choose(/^[0-3]$/.test(entry.get('finish'))?Number(entry.get('finish')):2);
}
const style=`
.marque {z-index:5}
.marque h1 {display:none}
#finishes {
  width:max-content; display:flex; gap:2px; padding:4px;
  position:absolute; left:50%; top:45%; transform:translate(-50%,-50%);
  max-width:98vw; white-space:nowrap; pointer-events:auto;
  font-size:clamp(12px,min(3.65vw,2.15dvh),20px);
  background:#fff2ddf5; border-radius:2em;
  box-shadow:0 .13em 0 #d47b80a0,0 .23em .6em #71244336,inset 0 .1em white;
}
#finishes button {
  min-height:32px; border-radius:2em; padding:.52em min(2.6vw,1em);
  color:#542747; font-weight:700; line-height:1.28;
}
#finishes button[aria-pressed="true"] {color:#fff5e7;background:#aa3756}
.night #finishes {background:#e9edffed;box-shadow:0 .15em #585692,0 .3em .6em #20124455}
.night #finishes button[aria-pressed="true"] {background:#46438c;color:#fdf2ff}
#finishes button:focus-visible {outline-color:#2a6084;outline-offset:-2px}
@media(max-height:480px){
 #finishes {padding:2px;font-size:11px}
 #finishes button {min-height:24px;padding:.35em .85em}
}
`;
const surface=read('v12/surface.js');
const newSurface=withStudy(surface).replace('    const poses = data[0]===blue',
 `    const [sheet,press,peeks,refills]=window.selectedArt;
    const poses = data[0]===blue`);
const prelude=`window.altSheets=${JSON.stringify(sets)};
window.selectedArt=window.originalArt=['domes','press-poses','peek-poses','refill-poses'].map(id=>document.getElementById(id));
window.finishID=0;\n`;
const game=read('v12/game.js');
const newGame=game.replace(/\n\}\)\(\);\s*$/,()=>'\n  ('+controls+')(surface,entry);\n})();\n')
  .replaceAll('pop-office.', 'pop-office-study.');
if(!standalone.includes(game)||!standalone.includes(surface)||!newGame.includes('finishes')||
   !newSurface.includes('window.selectedArt'))throw Error('V12 material study hook changed');
const html=standalone
  .replace('</style>',()=>style+'\n</style>')
  .replace('<title>POP! 解压气泡膜</title>','<title>POP! 泡泡材质对照</title>')
  .replace(surface,()=>prelude+newSurface)
  .replace(game,()=>newGame);
fs.writeFileSync(resolve(out,'POP-Materials.html'),html);
