if(!window.captureMode){
const $=id=>document.getElementById(id);
const designs=[
 ['折面只用两种金黄','鱼身由浅金和赭黄两片折纸拼成。朱红只落在眼睛和尾鳍，摆尾时翻出暗红背面。',['#ffe7ab','#ffcb65','#e39846','#ef2514','#98192a']],
 ['一把伞，三块红','暗面从朱红转向酒红，亮面只留一笔橘色。雨线和伞柄借用浅奶油色，衬出伞面的厚度。',['#ff6937','#ef2514','#9a1220','#ffe7ab']],
 ['红色从伞面游回心脏','青绿伞盖透出背后的细线。几条朱红磁带随水流翻身，折到背面时颜色变深，宽度也变窄。',['#7bd4bb','#38b4a6','#117e86','#ef2514','#98192a']]
];
const notes=[
 '先看主体的轮廓和面积。关掉星空，检验深色部分在黑底上还能不能读出来。',
 '用手选的深浅色区分正反面。鱼鳍、伞骨和水母的内外层各有自己的分界线。',
 '折线和轮廓保留原有形状，只在边缘加入轻微起伏和套色偏移。可以定格后调节下方参数。',
 '在整幅纸上铺细纤维，再让物体表面的墨色有局部浓淡。这里的数值是强度倍率，往左拉到零就能关掉对应效果。'
];
let time=.6,run=!matchMedia('(prefers-reduced-motion: reduce)').matches,clock=performance.now(),last=0;
const defaults={...opts};
function draw(){window.shot(theme,stage,time)}
function press(id,n){Array.from($(id).children).forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)))}
function refresh(){
  let [title,cap,palette]=designs[theme];
  $('number').textContent='0'+(theme+1)+' / 03';
  $('inks').innerHTML=palette.map(col=>'<b style="background:'+col+'" title="'+col+'"></b>').join('');
  $('heading').textContent=title;$('caption').textContent=cap;$('info').textContent=notes[stage];
  press('subjects',theme);press('stages',stage);
  $('play').innerHTML='<span>'+(run?'Ⅱ':'▶')+'</span>'+(run?'定格':'播放');
  $('switchSky').setAttribute('aria-pressed',String(!useSky));
  $('switchSky').textContent=useSky?'纯黑背景':'恢复星空';
  $('edgeSet').disabled=stage<2||!gl;$('inkSet').disabled=stage<3||!gl;
  $('ab').textContent=stage===0?'查看印刷':'对比平涂';
  for(const [k,v] of Object.entries(opts)){
    const el=$(k);el.value=v;el.nextElementSibling.value=v.toFixed(2);
    el.style.setProperty('--volume',(v/2.5*100)+'%');
  }
  draw();
}
function freeze(){run=!run;clock=performance.now();refresh()}
$('play').onclick=freeze;screenCanvas.onclick=freeze;
$('switchSky').onclick=()=>{useSky=!useSky;refresh()};
Array.from($('subjects').children).forEach((b,n)=>b.onclick=()=>{theme=n;refresh()});
Array.from($('stages').children).forEach((b,n)=>b.onclick=()=>{stage=n;refresh()});
for(const k of Object.keys(opts))$(k).oninput=e=>{opts[k]=Number(e.target.value);e.target.nextElementSibling.value=opts[k].toFixed(2);e.target.style.setProperty('--volume',opts[k]*40+'%');draw()};
$('ab').onclick=()=>{if(run)run=false;stage=stage===0?3:0;refresh()};
$('reset').onclick=()=>{Object.assign(opts,defaults);stage=3;refresh()};
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
$('save').onclick=()=>{run=false;refresh();screenCanvas.toBlob(b=>save(b,'paper-'+(theme+1)+'-'+(stage+1)+'.png'))};
$('glsl').onclick=()=>save(new Blob([patch],{type:'text/plain'}),'ink.frag');
$('nogl').hidden=!!gl;
document.addEventListener('keydown',e=>{if(e.target.matches('button,input'))return;if(e.code==='Space'){e.preventDefault();freeze()}else if(['1','2','3'].includes(e.key)){theme=+e.key-1;refresh()}});
document.addEventListener('visibilitychange',()=>clock=performance.now());
function play(t){if(t-last>40){if(run&&!document.hidden){time+=Math.min((t-clock)*.001,.1);draw()}clock=t;last=t}requestAnimationFrame(play)}
refresh();requestAnimationFrame(play)
}
