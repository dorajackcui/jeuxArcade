import * as T from 'three';
import {tower} from './model.js';
import {level,scale} from './circles.js';
const {min,max,cos,sin,PI}=Math;
export const clamp=(n,a,b)=>min(b,max(a,n));
export const ease=t=>t*t*(3-2*t);
export function studio(canvas,{film=false}={}){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(25,1,32,34000);
  const lamp=new T.DirectionalLight(0xffefd3,2.3);
  lamp.position.set(-2700,1380,3060);
  scene.add(lamp,new T.AmbientLight(0xffebd9,1.93));
  const cool=new T.DirectionalLight(0xb4e6ff,1.33);
  cool.position.set(1400,1100,-700);
  scene.add(cool);
  const model=tower({film});
  scene.add(model.book);
  const safe=document.getElementById('safe');
  let width,height,frame;
  function resize(){
    width=canvas.clientWidth;height=canvas.clientHeight;frame=safe.getBoundingClientRect();
    const pixelRatio=film?min(2,window.devicePixelRatio*1.27,2880/max(width,height)):
      min(2,max(1.14,window.devicePixelRatio),Math.sqrt(2140000/(width*height)));
    if(renderer.getPixelRatio()!==pixelRatio)renderer.setPixelRatio(pixelRatio);
    if(canvas.width!==Math.floor(width*pixelRatio)||canvas.height!==Math.floor(height*pixelRatio))renderer.setSize(width,height,false);
  }
  resize();
  const mix=(a,b,t)=>a+(b-a)*t;
  const ray=new T.Raycaster();
  function pick(x,y){
    ray.setFromCamera({x:2*x/width-1,y:1-2*y/height},camera);
    for(const hit of ray.intersectObject(model.book)){
      let g=hit.object;
      while(g&&g.userData.circle===undefined)g=g.parent;
      if(g)return g.userData.circle||1;
    }
  }
  function render({p,yaw,tilt,overview,abyss,fold,zoom,close},t){
    const fi=scale(p),small=width<720,portrait=frame.height>frame.width*1.16;
    const D=6100*fi,open=1-overview*(1-fold);
    const base=level(p)*open;
    const travel=clamp(p-1,0,1);
    const closeIn=close*ease(clamp((p-1)*1.1,0,1));
    const centered=1-ease(clamp((p-1)*1.4,0,1));
    const stageWidth=(small?2530:2670)-closeIn*(small?18:40);
    const framing=mix(1260,945,closeIn);
    const fit=max(stageWidth/frame.width,framing/frame.height);
    // Set the upper edge from the actual crest when viewing the beginning.
    const head=max(-305,976-fit*frame.height*.48);
    const finalPad=portrait?min(880,frame.height*fit*.34):370;
    const storyY=mix(mix(264,head,centered),finalPad,ease(clamp(p-8,0,1)));
    let target=base+fi*storyY, distance=D, horizontal=fit*width;
    const top=level(0)*open+332,bottom=level(9)*open-161;
    horizontal*=fi;
    horizontal=mix(horizontal,max(2890/frame.width,(top-bottom+182)/frame.height)*width,overview);
    target=mix(target,(top+bottom)/2,overview);
    distance=mix(distance,17400,overview);
    // The camera really drops through the pierced decks. No hidden pages,
    // depth swaps, or dissolves. The last iris is painted on solid card.
    const end=ease(clamp(p-8,0,1));
    const depth=960+3420*(1-travel)**3-510*end;
    const apertureFit=max((2120-890*travel-390*end)/frame.width,(1670-570*travel-340*end)/frame.height);
    target=mix(target,base+centered*610,abyss);
    distance=mix(distance,depth*fi,abyss);
    horizontal=mix(horizontal,apertureFit*width*fi,abyss);
    const latitude=mix(tilt+overview*(.30*(1-open)-.042),PI/2-.00003,abyss);
    const longitude=yaw+overview*(.275+.30*(1-open));
    model.pose(open);
    model.animate(t,p,overview>.01||abyss>.01||portrait||zoom<.86,abyss<.05&&overview<.26,
      {overview,abyss,zoom,portrait,pixelRatio:renderer.getPixelRatio()});
    camera.position.set(distance*cos(latitude)*sin(longitude),target+distance*sin(latitude),distance*cos(latitude)*cos(longitude));
    camera.lookAt(0,target,0);
    camera.near=abyss>.8?5:32;
    camera.fov=360/PI*Math.atan(.5*horizontal*height/(width*distance*zoom));
    const shift=small?-width*.041*(1-overview)*(1-abyss):0;
    camera.setViewOffset(width,height,shift,height/2-(frame.top+frame.height/2),width,height);
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  }
  return {model,render,pick,resize};
}
