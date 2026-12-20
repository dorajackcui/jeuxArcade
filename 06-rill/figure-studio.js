const $=id=>document.getElementById(id);
const samples=RillScores.map(score=>{
  const button=document.createElement('button');
  button.textContent=score.title;
  button.onclick=()=>choose(score);
  $('samples').append(button);
  return button;
});
const stringify=score=>JSON.stringify(score,null,2);
const axes=['beat','lift','reach'];
let active,actor,pose,mode='ink',frame=0;

function redraw() {
  for (const key of axes) {
    const input=$(key);
    input.value=pose[key]*100;
    input.nextElementSibling.value=input.value+'%';
  }
  $('canvas').innerHTML=actor.draw(pose,mode);
}
function stop() {
  cancelAnimationFrame(frame);
  frame=0;
  $('play').setAttribute('aria-pressed',false);
  $('play').textContent='播放';
}
function reset() {
  stop();
  pose={...active.pose};
  redraw();
}
function choose(score) {
  const compiled=RillFigure.compile(score);
  actor=compiled;
  active=score;
  $('title').textContent=score.title;
  $('idea').textContent=score.idea||'';
  $('data').value=stringify(score);
  samples.forEach((button,i)=>button.setAttribute('aria-pressed',score===RillScores[i]));
  $('readout').textContent=score.parts.length+' 个部件。改动名称不会改变造型。';
  reset();
}
$('play').onclick=()=>{
  if (frame) return stop();
  $('play').setAttribute('aria-pressed',true);
  $('play').textContent='暂停';
  const offset=(pose.flow<0?-1:1)*Math.acos(pose.beat)/(2*Math.PI);
  const start=performance.now();
  let last=-Infinity;
  function tick(now) {
    if (now-last>=1000/30) {
      pose=RillFigure.cycle(pose,offset+(now-start)/1440);
      redraw();
      last=now;
    }
    frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
};
$('reset').onclick=reset;
for (const key of axes) $(key).oninput=()=>{
  stop();
  pose[key]=Number($(key).value)/100;
  if (key==='beat') pose.flow=0;
  redraw();
};
const modes=[...$('mode').children];
modes.forEach(button=>button.onclick=()=>{
  mode=button.dataset.mode;
  modes.forEach(b=>b.setAttribute('aria-pressed',b===button));
  redraw();
});

function download(content,type,ext) {
  const url=URL.createObjectURL(new Blob([content],{type}));
  const a=document.createElement('a');
  a.href=url;
  a.download=active.title+'.'+ext;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
}
$('save').onclick=()=>download(actor.draw(pose,mode),'image/svg+xml','svg');
$('json').onclick=()=>download(stringify({...active,pose}),'application/json','json');
function apply(text) {
  try {
    if (text.length>60000) throw Error('结构请控制在 60 KB 内。');
    choose(JSON.parse(text.trim().replace(/^```(json)?/i,'').replace(/```$/,'')));
  } catch (err) {
    $('readout').textContent=err.message;
  }
}
$('upload').onchange=async event=>{
  const file=event.target.files[0];
  if (!file) return;
  event.target.value='';
  if (file.size>60000) { $('readout').textContent='文件请控制在 60 KB 内。'; return; }
  apply(await file.text());
};
$('apply').onclick=()=>apply($('data').value);
$('brief').onclick=async()=>{
  const subject=$('subject').value.trim();
  if (!subject) {
    $('subject').focus();
    $('readout').textContent='请先输入想画的题材。';
    return;
  }
  const prompt=RillPrompt(subject);
  $('manual').hidden=true;
  try {
    await navigator.clipboard.writeText(prompt);
    $('readout').textContent='提示词已复制，可以发给 AI 了。';
  } catch {
    $('manual').value=prompt;
    $('manual').hidden=false;
    $('manual').select();
    $('readout').textContent='请复制选中的提示词。';
  }
};
choose(RillScores[0]);
