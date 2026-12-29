import {furnishings,blank,scenery,parsePlan,limit,removals,suitable} from './planting.js';
import {tip,store,download,$,button,on} from './dom.js';
import {tool} from './icons.js';
import {tau,deg,clamp,mod,cos,sin} from '../core/math.js';
import {dynamicProp} from '../core/batches.js';

function cursor(ctx){
  const mesh=dynamicProp(ctx,'Planting guide',768,false);
  let selected;
  const plot=val=>{selected=val;};
  ctx.systems.push({draw(){
    if(!selected)return mesh.draw();
    const {x,z,type,scale,r}=selected;
    const d=(furnishings[type][1]+.353)*scale;
    mesh.draw(b=>{
      const point=a=>{
        const i=x+d*sin(a),j=z+d*cos(a);
        return [i,ctx.atlas.height(i,j)+.145,j];
      };
      for(let n=0;n<20;n++)b.beam(point(r+n*tau/20),point(r+(n+.7)*tau/20),.046,0xf7d680,.052,14);
      const [u,h,v]=point(r);
      b.at(u,h,v,r,1.37,t=>{
        t.tri([-.164,0,.135],[.164,0,.135],[0,0,.444],0xffcc67,14);
      });
    });
  }});
  return plot;
}
export function workspace(p,ui){
  const {g,state:s}=p;
  const garden=scenery(g),plot=cursor(g);
  let plan=parsePlan(g,store.read('planting'))||blank();
  garden.refresh(plan);
  const past=[],future=[];
  let toolName='pine',active=-1,autoSave=true;
  function panel(){
    if(ui.action!=='edit')return;
    const pick=plan.extras[active];
    const selected=pick&&toolName==='select';
    const kit=Object.entries(furnishings).map(([k,[name]])=>
      '<button data-act="plant" data-id="'+k+'"'+on(toolName===k)+'>'+name+'</button>').join('');
    const switches=tool('undo','undo','撤销','id="undo" '+(past.length?'':'disabled'))+
      tool('redo','redo','重做','id="redo" '+(future.length?'':'disabled'))+
      tool('lens','map','切换俯瞰与透视')+tool('plans','adjust','保存、导入与重置');
    const help=selected?'轻点草地移到这里':toolName==='erase'?'轻点物件或可移除的树木':
      toolName==='select'?'轻点自己添加的物件':'轻点草地放置';
    $('work').innerHTML=`<div class="row kit">${kit}</div>
      <div class="row edit-tools">
        <div class="row tight">
          <button data-act="plant" data-id="select"${on(toolName==='select')}>选取</button>
          <button data-act="plant" data-id="erase"${on(toolName==='erase')}>移除</button>
          <span class="count">${plan.extras.length} / ${limit}</span>
        </div>
        <div class="row tight">${switches}</div>
      </div>
      <div class="row picked"><span>${selected?furnishings[pick.type][0]+' · ':''}${help}</span>
      ${selected?'<div class="row tight">'+tool('scaleDown','minus','缩小')+'<span>'+Math.round(pick.scale*100)+'%</span>'+
        tool('scaleUp','plus','放大')+tool('rotate','turn','转动 30°')+tool('removeItem','trash','移除当前物件')+'</div>':''}</div>`;
    plot(selected?pick:null);p.dirty();
  }
  function update(data){
    plan=data;garden.refresh(plan);
    const wrote=store.write('planting',plan);
    if(!wrote&&autoSave)tip('本页无法自动保存，可在造景设置里导出文件。',3800);
    autoSave=wrote;
    panel();p.dirty();
  }
  function apply(data){
    past.push(plan);if(past.length>64)past.shift();
    future.length=0;update(data);
  }
  function edit(){
    if(s.mode==='film')p.stay(false);
    if(s.mode==='ride')p.alight();
    p.release();
    if(p.camera.lens)p.lens();
    const q=p.camera;
    const minSpan=16*Math.max(1,innerHeight/innerWidth);
    q.span=clamp(q.span,minSpan,Math.max(127,minSpan));
    q.y=clamp(q.y,g.atlas.height(q.x,q.z)+.8,g.atlas.height(q.x,q.z)+q.span*.13);
    q.alt=clamp(q.alt,34,78);
    ui.action='edit';active=-1;toolName='pine';
    panel();
  }
  function finish(){
    if(ui.action!=='edit')return;
    plot(null);active=-1;ui.action='';$('work').replaceChildren();p.dirty();
  }
  function replace(value,check=true){
    if(active<0||!plan.extras[active])return;
    const item={...plan.extras[active],...value};
    const reason=check?suitable(g,item,plan,active):null;
    if(reason)return tip(reason);
    const extras=plan.extras.slice();extras[active]=item;
    apply({...plan,extras});
  }
  function remove(index){
    if(!plan.extras[index])return;
    active=-1;apply({...plan,extras:plan.extras.filter((v,i)=>index!==i)});
  }
  function click(q){
    const hit=g.pick(q.x,q.y);
    if(!hit){tip('请选一处看得到的草地');return;}
    const choice=garden.locate(hit,q);
    if(toolName==='erase'){
      if(choice?.index!=null)return remove(choice.index);
      if(choice?.native!=null){
        if(plan.hidden.length>=removals)return tip('清理的树木已达上限');
        apply({...plan,hidden:[...plan.hidden,choice.native]});return;
      }
      return tip('可以移除新增的物件、林木和米伦村心的植被');
    }
    if(toolName==='select'){
      if(choice?.index!=null){active=choice.index;panel();return;}
      if(active<0){tip('请点选自己放置的物件');return;}
    }
    const {x,y,z}=hit.point;
    const gap=y-g.atlas.height(x,z);
    if(![0,9,12,13,16,17,21].includes(hit.fx)||gap<-.57||gap>1.039)
      return tip('请选一块露出来的草地');
    if(toolName==='select')return replace({x,z});
    if(plan.extras.length>=limit)return tip('已添满 '+limit+' 件，先移开一件吧。');
    const seed=Math.floor(Math.random()*989531);
    const r=mod((p.camera.yaw+(seed%19-9))*deg,tau);
    const value={x,z,r,type:toolName,scale:1,seed};
    const reason=suitable(g,value,plan);
    if(reason)return tip(reason);
    apply({...plan,extras:[...plan.extras,value]});
  }
  function files(){
    return '<p>'+plan.extras.length+' 件新增物件，'+plan.hidden.length+' 处已移除。'+
      (autoSave?'修改会尽量留在这个浏览器。':'当前浏览器未开放本地存储。')+
      '导出一份文件，就能带到别的设备上继续布置。</p>'+
      button('exportPlan','save','导出造景文件','JSON')+
      button('importPlan','open','从文件恢复')+
      button('resetPlan','undo','恢复原有布置','可撤销')+
      '<p>选取新添的物件后，轻点空地即可移动。桌面使用 Ctrl + Z 撤销，Ctrl + Shift + Z 重做。</p>';
  }
  ui.sections.plans=['造景存档','edit',files];
  ui.place=click;ui.finishEdit=finish;
  ui.handlers.workspace=edit;ui.handlers.edit=edit;
  ui.garden={data:()=>plan,check:item=>suitable(g,item,plan),restore:raw=>{
    const data=parsePlan(g,raw);
    if(!data)throw new Error('无法读取此造景文件，请检查版本和物件位置');
    active=-1;apply(data);
  }};
  Object.assign(ui.handlers,{
    plant:name=>{toolName=name;active=-1;panel();},
    undo(){if(!past.length||ui.action!=='edit')return;active=-1;future.push(plan);update(past.pop());},
    redo(){if(!future.length||ui.action!=='edit')return;active=-1;past.push(plan);update(future.pop());},
    resetPlan(){if(plan.extras.length||plan.hidden.length){active=-1;apply(blank());}},
    scaleUp(){if(active>=0)replace({scale:clamp(plan.extras[active].scale+.125,.5,1.625)});},
    scaleDown(){if(active>=0)replace({scale:clamp(plan.extras[active].scale-.125,.5,1.625)});},
    rotate(){if(active>=0)replace({r:mod(plan.extras[active].r+tau/12,tau)},false);},
    removeItem:()=>remove(active),
    exportPlan:()=>download(new Blob([JSON.stringify(plan,null,2)],{type:'application/json'}),'Lanting-garden.json'),
    importPlan(){$('loadPlan').click();}
  });
  $('loadPlan').addEventListener('change',async e=>{
    const file=e.target.files?.[0];
    e.target.value='';
    if(!file)return;
    try{
      if(file.size>130000)throw Error('造景文件太大了');
      const raw=JSON.parse(await file.text());
      ui.garden.restore(raw);tip('已恢复造景，可以撤销。');
    }catch(error){tip(error instanceof SyntaxError?'请选用山谷导出的 JSON 文件':error.message);}
  });
}
