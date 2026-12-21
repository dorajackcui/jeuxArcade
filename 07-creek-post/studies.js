'use strict';

function renderStudy(kit=null){
  const query=new URLSearchParams(location.search);
  const locationName=document.body.dataset.scene || query.get('scene');
  const mill=locationName==='foundry', school=locationName==='school';
  const overhead=school || (document.body.dataset.view || query.get('view'))==='overhead';
  const requested=document.body.dataset.art || query.get('art');
  const art=school ? (kit?.mode || '') : mill && overhead && ['form','light','brush','combined','simple','skylight'].includes(requested) ? requested : '';
  const canvas=document.querySelector('canvas');
  const alt=school?'猫邮差在废校教室的斜阳里发现一只红纸鹤':mill?'猫邮差站在废弃的铸造车间里':'猫邮差站在重复的黄色走廊里';
  const title=(school?'放学以后 · 旧校舍':mill?'七号铸造车间':'黄墙后室')+(overhead?' · 斜俯视':'');
  const label={form:'造型',light:'配色与光影',brush:'材质笔触',combined:'综合',simple:'简笔',skylight:'天窗',source:'模型原色',pixel:'官方像素',palette:'统一配色',reuse:'复用版'};
  document.title=title+(art?' · '+label[art]:'')+' · 溪畔邮局';
  canvas.setAttribute('aria-label',alt);
  if(!canvas.getContext('webgl2',{antialias:false})) {
    const image=new Image();
    image.alt=alt;
    const plate=school?'school':(mill?'foundry':'backrooms')+(overhead?'-overhead':'');
    image.src=document.body.dataset.still || plate+(art?'-'+art:'')+'.webp';
    canvas.replaceWith(image);
    return;
  }
  const renderer=new T.WebGLRenderer({canvas,antialias:false});
  const view=overhead ? new T.OrthographicCamera(-1,1,1,-1,.1,80)
                      : new T.PerspectiveCamera(51,4/3,1,80);
  uniforms.overhead.value=overhead;
  uniforms.study.value=mill||school?2:1;
  const kitty=makeCourier(school || art==='simple' || art==='skylight',school);
  if(school){
    const size=1.26;
    kitty.root.scale.setScalar(size);
    uniforms.courierScale.value=size;
  }
  uniforms.courier.value=kitty.root.position;
  kitty.root.position.set(-.802,0,0);
  kitty.root.rotation.y=mill ? .17 : .486;
  const updateSet=school?classroom(renderer,kit):mill?foundry(renderer,view,art):backrooms(renderer,view);
  if(overhead) {
    if(school){
      // Same azimuth and elevation. Move in just enough to keep the courier
      // at roughly one third of frame height, with the crane by the feet.
      frameOverhead(view,true,7.35);
      view.position.add(vec(-.486,.263,.289));
    } else frameOverhead(view,mill);
    kitty.root.rotation.y=.836;
  }
  function resize(){
    resizePrint(renderer,320,240);
    if(!overhead) uniforms.scale.value=240/(2*6.2*Math.tan(51*PI/360)*44);
  }
  resize();
  addEventListener('resize',resize);
  const render=art==='pixel' ? pixelStudy(renderer,view) : ()=>draw(renderer,view);
  function frame(ms) {
    const t=ms/1000;
    uniforms.clock.value=t;
    // A slow look down at the folded bird, then back up to the room.
    const glance=school ? .444*Math.pow(.5-.5*cos(TAU*(t-.55)/8),4) : 0;
    kitty.pose(t,.016,false,0,overhead ? -.374+glance : -.188);
    updateSet(t);
    render();
    if(!canvas.dataset.ready) canvas.dataset.ready="true";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return {view,kitty,mill,renderer,kit};
}
let locationStudy;
{
  const query=new URLSearchParams(location.search);
  const sceneName=document.body.dataset.scene || query.get('scene');
  const mode=document.body.dataset.art || query.get('art');
  if(sceneName==='school' && ['source','pixel','palette','reuse'].includes(mode)){
    schoolKit(mode).then(kit=>{locationStudy=renderStudy(kit);});
  } else locationStudy=renderStudy();
}
