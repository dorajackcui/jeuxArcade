import {locationFrames} from './view/rig.js';
import {screening} from './view/sequence.js';
import {engine} from './core/engine.js';
import {controller} from './app/player.js';
import {arrive} from './app/arrive.js';
import {landscapeSound,printSound} from './sound/index.js';
import {workspace} from './app/editor.js';
import {album} from './app/studio.js';
import {correspondence} from './app/letters.js';
import {proof} from './app/proof.js';
import {encounters} from './app/encounters.js';
import {controls} from './app/ui.js';
import {$,show,tip,text} from './app/dom.js';

function fault(e){
  console.error(e);
  show('loading');$('loading').className='fault';
  text('loadingText','山谷暂时无法展开。请在支持 WebGL 2 的浏览器里打开，启用硬件加速后重试。');
}
function boot(){
  const g=window.garden=engine($('land'));
  locationFrames(g);
  g.film=screening(g);
  g.stageProof=shot=>proof(g,shot);
  if(window.__STILL__){
    g.controller=(query='')=>{
      const player=controller(g);
      if(query)arrive(player,query);
      return player;
    };
    g.printSound=opts=>printSound(g,opts);
    g.resize();show('loading',false);return;
  }
  const events={},p=g.player=controller(g,events);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const s=p.state;
  let lastTime=0,first=true,size=true,cap=898,record=[],retune=0;
  if(!window.__LANTING_ART__&&location.search)arrive(p,location.search);
  else if(globalThis.__VALLEY_TRAVERSE__&&!window.__LANTING_ART__)p.play(0);
  if(reduce)p.pause(true);
  if(window.__LANTING_ART__)proof(g,window.__LANTING_ART__,p);
  function resize(reset=false){size=true;if(reset===true){cap=898;record=[];}p.dirty();}
  const ui=g.ui=controls(p,events,resize,reduce);
  correspondence(p,ui);encounters(p,ui);album(p,ui);workspace(p,ui);landscapeSound(p,ui);
  ui.finish=()=>ui.finishPhoto()||ui.finishEdit?.();
  function measure(){
    const w=innerWidth,h=innerHeight;
    const quality=ui.quality;
    const ceiling={fine:1032,lite:550,print:1488,auto:cap}[quality];
    const ratio=Math.min(ceiling/Math.max(w,h),quality==='print'?1.85:quality==='auto'?.88:1.09);
    g.cfg.detail=quality==='lite'?1.67:quality==='auto'&&cap<689?1.32:1;
    g.setFrameSize(Math.max(1,w*ratio),Math.max(1,h*ratio));
    p.resize(w/h);size=false;
  }
  function adapt(ms,now){
    if(ui.quality!=='auto'||!ms||s.paused||first||now-retune<1400)return;
    record.push(ms);
    if(record.length<36)return;
    const median=record.sort((a,b)=>a-b)[18];
    record=[];
    const ideal=median>78?571:median>50?678:median>32?793:median<20?966:cap;
    const next=ideal<cap?ideal:Math.min(ideal,cap+108);
    if(Math.abs(next-cap)>=68){cap=next;retune=now;resize();}
  }
  function live(now){
    try{
      const elapsed=lastTime?Math.max(0,now-lastTime):0;
      lastTime=now;
      if(size)measure();
      if(!document.hidden){
        ui.update(Math.min(elapsed*.001,.41));
        if(s.dirty&&!ui.busy){
          s.dirty=false;
          g.draw(s.seconds);
          ui.listen?.();
        }
        ui.draw();
        adapt(elapsed,now);
        if(first){
          first=false;show('hud');
          requestAnimationFrame(()=>{
            $('loading').classList.add('gone');
            setTimeout(()=>show('loading',false),620);
            ui.ready?.();
          });
        }
      }
      requestAnimationFrame(live);
    }catch(e){fault(e);}
  }
  document.addEventListener('visibilitychange',()=>{lastTime=0;ui.visibility?.();});
  window.addEventListener('resize',resize);
  window.addEventListener('pageshow',()=>{lastTime=0;resize();});
  $('land').addEventListener('webglcontextlost',e=>{
    e.preventDefault();p.pause(true);tip('正在等待图形设备恢复。',0);
  });
  $('land').addEventListener('webglcontextrestored',()=>{
    resize();g.invalidateShadow();tip('画面已恢复，点击播放继续。');
  });
  requestAnimationFrame(live);
}
function start(){try{boot();}catch(e){fault(e);}}
if(window.__STILL__)start();
else requestAnimationFrame(()=>requestAnimationFrame(start));
