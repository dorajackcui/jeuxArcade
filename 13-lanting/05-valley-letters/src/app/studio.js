import {$,show,store,tip,download,selectedRange,button} from './dom.js';
import {tool,icon,outline} from './icons.js';
import {clockTime,weather,seasons} from '../time/light.js';
import {places,routeViews,tickets,carriage} from './places.js';

const pad=v=>String(v).padStart(2,'0');
const png=canvas=>new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('PNG encoding failed')),'image/png'));
function postcard(canvas,s,message){
  const {width:w,height:h}=canvas;
  const where=places[s.place];
  const r=Math.min(w/405,Math.max(w,h)/1000);
  const rim=Math.round(r*23),foot=Math.round(r*(message?149:91));
  const card=document.createElement('canvas');
  const a=card.width=w+2*rim,b=card.height=h+rim+foot;
  const c=card.getContext('2d');
  c.fillStyle='#faf1da';c.fillRect(0,0,a,b);
  c.drawImage(canvas,rim,rim);
  c.scale(r,r);const y=(b-foot)/r,W=a/r;
  c.textBaseline='middle';
  const serif=' "Noto Serif CJK SC","Songti SC",serif';
  c.fillStyle='#2d423d';
  c.font='600 22px'+serif;c.fillText(where.name.split('').join(' '),26,y+33);
  c.font='italic 16px Georgia,serif';c.fillText(where.local,26,y+61);
  c.fillStyle='#875433';
  c.textAlign='right';
  c.font='600 15px'+serif;c.fillText('岚 汀　·　山 谷 来 信',W-119,y+34);
  c.font='13px'+serif;c.fillText(seasons[s.season].name+'　'+weather[s.weather].name+'　'+clockTime(s.hour*60),W-119,y+58);
  if(message){
    c.textAlign='left';c.font='21px'+serif;c.fillStyle='#3b4a42';
    c.fillText(message,26,y+114,W-52);
    c.beginPath();c.moveTo(26,y+86);c.lineTo(W-26,y+86);
    c.strokeStyle='#a08a654f';c.lineWidth=.92;c.stroke();
  }
  c.translate(W-63,y+43);c.rotate(-.157);
  c.strokeStyle='#a65a3b';c.lineWidth=1.45;c.fillStyle='#a65a3b';
  for(const radius of [35,31.5]){
    c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.stroke();
  }
  c.save();c.translate(-16.8,-23);c.scale(1.4,1.4);c.lineWidth=1.16;
  c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(outline(where.icon)));c.restore();
  c.textAlign='center';c.font='bold 10px Georgia,serif';c.fillText('BLM  ·  '+pad(s.place+1),0,16);
  return card;
}
// A contact print, made on demand. Keep the original aspect in storage
// and crop only in the tiny list. Never keep message text or the HUD.
function contact(canvas){
  const copy=document.createElement('canvas'),ratio=208/Math.max(canvas.width,canvas.height);
  copy.width=Math.max(1,Math.round(canvas.width*ratio));
  copy.height=Math.max(1,Math.round(canvas.height*ratio));
  const c=copy.getContext('2d');
  c.imageSmoothingQuality='high';c.drawImage(canvas,0,0,copy.width,copy.height);
  return copy.toDataURL('image/jpeg',.78);
}

function entry(v,i){
  const title=places[v.place].name;
  const where=v.ride?carriage(tickets[v.ride.index]).find(([k])=>k===v.ride.seat)?.[1]||'客舱':
    v.film!=null?'随信上山':v.auto==='ride'?'秋千':seasons[v.season].name;
  const details=clockTime(v.hour*60)+' · '+weather[v.weather].name+' · '+where;
  const preview=v.print?'<img alt="" src="'+v.print+'">':icon('pin');
  const label=preview+'<span class="item">'+title+'<small>'+details+'</small></span>';
  return '<div class="row recall">'+button('recall','',label,'',i)+
    tool('dropView','close','移除此机位','data-id="'+i+'"')+'</div>';
}
export function validView(q){
  if(!q||!Number.isInteger(q.place)||!places[q.place]||
    !Object.hasOwn(weather,q.weather)||!Object.hasOwn(seasons,q.season)||
    !Number.isInteger(q.view)||!routeViews(q.place,q.season)[q.view]||!q.p)return false;
  const range=(value,low,high)=>Number.isFinite(value)&&value>=low&&value<=high;
  if(q.print!=null&&(typeof q.print!=='string'||q.print.length>121000||
    !/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(q.print)))return false;
  if(q.aperture!=null&&!range(q.aperture,0,1.2))return false;
  if(q.shift!=null&&!range(q.shift,-12,12))return false;
  if(q.film!=null&&!range(q.film,0,1440))return false;
  if(q.auto!=null&&q.auto!==routeViews(q.place,q.season)[q.view][0])return false;
  if(q.ride!=null){
    const {index,base,id,look,seat,rate}=q.ride;
    if(!Number.isInteger(index)||!tickets[index]||!range(base,-4500,7200)||
       !look||!range(look.yaw,-1e6,1e6)||!range(look.pitch,-90,90)||
       !range(look.zoom,.28,3.1)||!range(rate,.25,16))return false;
    const t=tickets[index],lift=t.id==='lift';
    if(lift?id!=='lift':id!==0&&id!==1)return false;
    const extra=lift?['hats']:['family','sill'];
    if(!carriage(t).some(([k])=>k===seat)&&!extra.includes(seat))return false;
  }
  const {x,y,z,lens,span,yaw,alt,focus}=q.p;
  return range(x,-3900,3900)&&range(y,480,4800)&&range(z,-3900,3900)&&range(alt,-90,90)&&
    range(yaw,-1000000,1000000)&&range(lens,0,3)&&range(span,.1,6100)&&range(focus,-17000,17000)&&
    range(q.wind,0,1.75)&&range(q.hour,0,24)&&range(q.phase,-3600,7200)&&range(q.seconds,-300,1e7);
}
export function album(p,ui){
  const {state:s,g}=p;
  const saved=store.read('views',[]);
  let views=Array.isArray(saved)?saved.filter(validView).slice(0,24):[];
  let standby,aperture;
  const entries=()=>views.map(entry).join('');
  ui.sections.saved=['收藏的机位','right',()=>button('keep','slip','收藏当前机位',views.length+' / 24')+
    (views.length?'<div class="section">'+entries()+'</div>':'<p>记住这一刻的风景和光线。收藏车上的机位，回来还能从原来的座位继续走。</p>')];
  function saveView(){
    const item=p.bookmark();
    try{item.print=contact(g.renderer.domElement);}catch{/* pose alone still works */}
    if(!validView(item)){tip('请在山谷里选择一处机位');return;}
    if(views.length>=24){tip('已收藏 24 个机位，请先移除一个。');return;}
    views.unshift(item);
    tip(store.write('views',views)?'收好了这处风景。':'已收藏，本次打开期间有效。');
  }
  function beginPhoto(){
    standby=s.paused;p.pause(true);
    aperture=g.cfg.aperture;g.focusOffset=0;
    ui.action='photo';
    $('work').innerHTML=`<div class="row sliders">
      <label>景深 <input id="aperture" aria-label="照片景深" type="range" min="0" max="120" value="${Math.round(aperture*100)}"></label>
      <label>焦点 <input id="distance" aria-label="焦点远近" type="range" min="-100" max="100" value="0"></label>
      ${tool('keep','slip','收藏机位')}${tool('inscribe','pencil','在明信片上留一句话','id="inscribe" aria-expanded="false"')}
      </div><div class="row" id="captionLine" hidden>
        <input id="caption" type="text" autocomplete="off" spellcheck="false" maxlength="32" placeholder="写在明信片上…" aria-label="写在明信片上的话">
      </div><div class="row photoAct">
      <button class="ghost" data-act="print">${icon('envelope')}保存明信片</button>
      <button class="primary" data-act="snap">${icon('camera')}保存原画</button>
    </div>`;
    for(const el of $('work').querySelectorAll('input'))selectedRange(el,+el.value);
  }
  ui.handlers.inscribe=()=>{
    const field=$('caption'),line=$('captionLine'),pen=$('inscribe');
    const visible=line.hidden;
    show(line,visible);pen.setAttribute('aria-expanded',String(visible));
    if(visible){
      field.maxLength=innerWidth/innerHeight<.74?18:32;
      field.focus({preventScroll:true});
    }
  };
  ui.inputs.aperture=n=>{g.cfg.aperture=n/100;p.dirty();};
  ui.inputs.distance=n=>{g.focusOffset=n*.0051;p.dirty();};
  function finishPhoto(){
    if(ui.action!=='photo')return false;
    g.focusOffset=0;
    g.cfg.aperture=aperture;
    p.pause(standby);ui.action='';$('work').replaceChildren();return true;
  }
  ui.finishPhoto=finishPhoto;
  async function capture(frame){
    if(ui.busy)return;
    ui.busy=true;tip('正在留影…',0);
    const canvas=g.renderer.domElement;
    const [w,h,detail]=[canvas.width,canvas.height,g.cfg.detail];
    const scale=Math.max(1,1440/Math.max(w,h));
    const key='Lanting-'+places[s.place].id+'-'+clockTime(60*s.hour).replace(':','')+(frame?'-card':'');
    const st={...s};
    try{
      g.cfg.detail=1;
      g.setFrameSize(w*scale,h*scale);
      g.draw(s.seconds);
      const note=$('caption')?.value.trim()||'';
      const shot=png(frame?postcard(canvas,st,note):canvas);
      g.cfg.detail=detail;g.setFrameSize(w,h);g.draw(s.seconds);
      const blob=await shot;
      download(blob,key+'.png');tip(frame?'已生成明信片':'已生成无字原画');
    }catch(e){
      console.error(e);tip('未能导出，请尝试缩小窗口后重试。');
    }finally{
      if(canvas.width!==w||canvas.height!==h)g.setFrameSize(w,h);
      ui.busy=false;g.cfg.detail=detail;p.dirty();
    }
  }
  Object.assign(ui.handlers,{
    photo:beginPhoto,print:()=>capture(true),snap:()=>capture(false),keep:saveView,
    recall:id=>p.restore(views[+id]),
    dropView:id=>{views.splice(+id,1);store.write('views',views);ui.open('saved');}
  });
}
