const fs=require('node:fs');
const {resolve}=require('node:path');
const {execFileSync}=require('node:child_process');
const {mesh,read,replaceOne}=require('./shape.cjs');
const out=resolve(process.argv[2]||'proof');

function prepareSurface(){
  let src=mesh();
  const edit=(hook,code)=>src=replaceOne(src,hook,code);
  edit('  const coat = makeFilm(grid);','  const coat = makeWrapFilm(grid);');
  edit('    const poses = data[0]===blue ?',`    const [sheet,press,peeks,refills]=window.profileArt;
    const poses = data[0]===blue ?`);
  edit('pitch = canvas.width/cols;', 'pitch = canvas.width/wrapLayout.width;');
  edit('const x = i%cols+.5, y = Math.floor(i/cols)+.5;',`const x=wrapLayout.points[2*i],y=wrapLayout.points[2*i+1];`);
  edit('const state = air < .08 ? 7 : data[k+2] > .4 ? (air<.72?6:5) : view;',`const die=window.finishID===4 ? (data[k+6]>.5 ? 2+((17*i+Math.floor(i/4))%3) : (i+Math.floor(i/cols))%2) : view;
      const state = air < .08 ? 7 : data[k+2] > .4 ? (air<.72?6:5) : die;`);
  edit('    canvas.width = cols * resolution;','    canvas.width = Math.round(wrapLayout.width * resolution);');
  edit('    canvas.height = rows * resolution;','    canvas.height = Math.round(wrapLayout.height * resolution);');
  return src;
}

// The two forms share the V12 input, sound and animation systems. Changing the
// layout only recomputes sheet coordinates, it never re-creates a cell.
function controls(measure,entry){
  const bar=document.createElement('nav');
  bar.id='profiles';
  bar.setAttribute('aria-label','气泡纸形状对照');
  document.querySelector('.marque').appendChild(bar);
  const original=window.profileArt;
  const old=window.roundArt.map(url=>Object.assign(new Image(),{src:url}));
  let revision=0;
  async function choose(v){
    const token=++revision;
    const art=v===0?old:original;
    await Promise.all(art.map(img=>img.decode()));
    if(token!==revision)return;
    window.profileArt=art;
    window.finishID=v===0?2:4;
    window.arrangement=v;
    for(const element of document.querySelectorAll('#album,#book')){
      element.style.setProperty('--domes','url("'+art[0].src+'")');
    }
    for(const btn of bar.children)btn.setAttribute('aria-pressed',Number(btn.dataset.shape)===v);
    measure();
  }
  ['原圆顶','矮柱直排','矮柱错排'].forEach((label,i)=>{
    const button=document.createElement('button');
    button.textContent=label;
    button.type='button';
    button.dataset.shape=i;
    button.onclick=()=>choose(i);
    bar.appendChild(button);
  });
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||document.querySelector('dialog[open]'))return;
    if(/^[1-3]$/.test(e.key))choose(Number(e.key)-1);
  });
  choose(/^[0-2]$/.test(entry.get('shape'))?Number(entry.get('shape')):2);
}

function prepareGame(src){
  const edit=(hook,code)=>src=replaceOne(src,hook,code);
  edit('    bounds = grid.getBoundingClientRect();',`    mountPattern(grid,cells,columns,rows,pitch);
    bounds = grid.getBoundingClientRect();`);
  const from=src.indexOf('    centers = cells.map'),to=src.indexOf('    surface.resize',from);
  if(from<0||to<0)throw Error('Missing V12 coordinates');
  src=src.slice(0,from)+'    centers=projectPattern(bounds,perspective);\n'+src.slice(to);
  edit('return {x:(x*correction+.5)*columns, y:y*correction*rows};',
    'return {x:(x*correction+.5)*wrapLayout.width, y:y*correction*wrapLayout.height};');
  edit(`      const col = Math.floor(a), row = Math.floor(b);
      if (col < 0 || col >= columns || row < 0 || row >= rows) continue;
      const index=(a-col-.5)**2+(b-row-.5)**2<=.25 ? row*columns+col : -1;`,
    '      const index=wrapLayout.nearest(a,b);');
  edit('    surface.reflect(x,y);','    rollHover(surface,x,y,columns);');
  edit('  loadSheet(false);\n})();',`  loadSheet(false);
  (${controls})(measure,entry);
})();`);
  return src.replaceAll('pop-office.', 'pop-office-shape.');
}

const original=execFileSync(process.execPath,[resolve(__dirname,'../source/standalone.cjs'),'--study'],
  {encoding:'utf8',maxBuffer:12*1024*1024});
function images(key){
  return ['domes','press','peek','refill'].map(name=>
    'data:image/webp;base64,'+fs.readFileSync(resolve(out,key+'-'+name+'.webp'),'base64'));
}
const setup=`window.roundArt=${JSON.stringify(images(2))};
window.profileArt=['domes','press-poses','peek-poses','refill-poses'].map(id=>document.getElementById(id));
window.arrangement=2;window.finishID=4;
${read('layout.js')}
${read('film.js')}
`;
const game=read('../materials/v12/game.js');
let html=original.replace('<title>POP! 解压气泡膜</title>','<title>POP! 气泡纸形状对照</title>');
html=replaceOne(html,'</style>',read('sheets.css')+'\n</style>');
const tags=['domes','press-poses','peek-poses','refill-poses'];
images(4).forEach((data,i)=>{
  const tag='id="'+tags[i]+'" src="';
  const a=html.indexOf(tag)+tag.length;
  if(a<tag.length)throw Error('Missing '+tags[i]);
  html=html.slice(0,a)+data+html.slice(html.indexOf('"',a));
});
html=replaceOne(html,read('../materials/v12/surface.js'),setup+prepareSurface());
html=replaceOne(html,game,prepareGame(game));
fs.writeFileSync(resolve(out,'POP-Wrap.html'),html);
