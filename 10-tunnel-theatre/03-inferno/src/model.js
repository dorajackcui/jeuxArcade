import * as T from 'three';
import {printPlate,redraw,at,oval,pi} from './ink.js';
import {names,colors,level,scale,hole} from './circles.js';
import {arch,bellows,columns,crest,plaque,leafPrint,marquee,eye} from './press.js';
import {mural,weather} from './sets.js';
import {upper} from './upper.js';
import {middle} from './middle.js';
import {lower} from './lower.js';
import {lift} from './lift.js';

const flat=(color)=>new T.MeshStandardMaterial({color,roughness:.94,side:T.DoubleSide});
const gilt=flat('#ebb574'),black=flat('#271423'),leather=flat('#712129'),snow=flat('#8dd2de');
function add(group,mesh,x,y,z,name=''){
  group.add(mesh);mesh.position.set(x,y,z);mesh.name=name;
  return mesh;
}
function brick(group,w,h,d,x,y,z,mat,name){
  return add(group,new T.Mesh(new T.BoxGeometry(w,h,d),mat),x,y,z,name);
}
function printed(canvas,live=false,direct=false){
  const map=new T.CanvasTexture(canvas);
  if(!direct)map.colorSpace=T.SRGBColorSpace;
  else{
    // Match the source canvas layout so the browser can copy it directly.
    map.premultiplyAlpha=true;
    map.flipY=false;map.repeat.y=-1;map.offset.y=1;
  }
  if(live){map.generateMipmaps=false;map.minFilter=T.LinearFilter;}
  else map.anisotropy=4;
  const m=new T.MeshBasicMaterial({map,alphaTest:.38,side:T.DoubleSide});
  if(direct)m.customProgramCacheKey=()=>'animated-ink';
  m.onBeforeCompile=s=>{
    if(direct)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      diffuseColor.rgb=sRGBTransferEOTF(vec4(diffuseColor.rgb/max(.01,diffuseColor.a),1.)).rgb;
    `);
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      if(!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.69,0.43,0.17),0.84);
    `);
  };
  return m;
}
function face(group,w,h,x,y,z,name,paint,q=.95){
  const mat=printed(printPlate(paint,q,w,h));
  return add(group,new T.Mesh(new T.PlaneGeometry(w,h),mat),x,y,z,name);
}
function living(group,w,h,x,y,z,name,paint,q=1,film=false){
  // Allocate the backing store at the first exposure, once the camera scale
  // is known. Keep the texture object, including its version, across changes.
  const canvas=document.createElement('canvas'),mat=printed(canvas,true,!film);
  const mesh=add(group,new T.Mesh(new T.PlaneGeometry(w,h),mat),x,y,z,name);
  const ctx=canvas.getContext('2d',film?{willReadFrequently:true}:{});
  let frame=-1,size=0;
  return {mesh,paint(t,detail=1,stride=1,phase=0,held=false){
    // Alternate exposures between *groups*, never between parts of a body.
    // This spreads rasterization and texture uploads across camera frames.
    const f=Math.floor(t*12+phase+.000001);
    if(frame>=0&&f>=frame&&f-frame<stride&&(!held||size===detail))return;
    if(size!==detail){
      if(size)mat.map.dispose();
      size=detail;
      canvas.width=Math.round(w*q*size);
      canvas.height=Math.round(h*q*size);
      ctx.scale(q*size,q*size);
      ctx.lineJoin=ctx.lineCap='round';
    }
    frame=f;
    redraw(canvas,ctx=>{ctx.clearRect(0,0,w+1,h+1);paint(f/12);});
    mat.map.needsUpdate=true;
  }};
}
// Octagonal boards with an actual open inner contour. Texture coordinates are
// in the page plane, independent of bevel thickness and winding.
function board(group,i){
  const w=910,d=679;
  const shape=new T.Shape();
  shape.moveTo(-760,-d);shape.lineTo(760,-d);shape.lineTo(w,-445);shape.lineTo(w,495);
  shape.lineTo(764,d);shape.lineTo(-764,d);shape.lineTo(-w,495);shape.lineTo(-w,-445);shape.closePath();
  const r=hole(i);
  if(r){
    const cut=new T.Path();
    cut.absarc(0,0,r,0,pi*2,true);
    shape.holes.push(cut);
  }
  const geom=new T.ExtrudeGeometry(shape,{depth:49,curveSegments:52,bevelThickness:4,bevelSize:4,bevelSegments:2});
  const {uv,position}=geom.attributes;
  for(let j=0;j<uv.count;j++)uv.setXY(j,.5+position.getX(j)/1840,.5+position.getY(j)/1430);
  const surface=printed(printPlate(()=>leafPrint(i),i?.79:1,1840,1430));
  const obj=add(group,new T.Mesh(geom,[surface,i===9?snow:leather]),0,-53,0,names[i]+' • pierced board');
  obj.rotation.x=-pi/2;
  if(r) {
    const binding=add(group,new T.Mesh(new T.CylinderGeometry(r-1,r-1,9,90,1,true),i===9?snow:gilt),0,-9,0,'Gilt cut edge');
    binding.material.side=T.DoubleSide;
  }
  // Little printed vignettes on the inner lip are legible when looking down
  // the shaft. Use the very same players as on the vertical pop-ups.
  if(i){
    const radius=(r||187)+84;
    for(const p of [-1,0,1]){
      const angle=p*.86;
      const f=(i===9?.87:1)*(p?.284:.271);
      const plate=face(group,626,458,radius*Math.sin(angle),4,radius*Math.cos(angle),
        'Vignette',()=>at(313,229,0,()=>at(0,p?172:204,0,()=>cast(i,p,.31*i+.18*p))),.44);
      plate.rotation.order='YXZ';
      plate.rotation.y=angle;
      plate.rotation.x=-pi/2;
      plate.scale.setScalar(f);
    }
  }
  face(group,1520,82,0,-29,692,'Front rail',()=>crest(i),1.1);
  if(i)face(group,702,120,0,-31,707,'Nameplate',()=>plaque(i),1.65);
  for(let j of [-1,1]){
    brick(group,18,56,952,j*908,-28,-24,leather);
    for(let y of [-5,-46]){
      brick(group,19,7,953,j*910,y,-25,gilt);
      const corner=brick(group,280,10,11,j*835,y,562,gilt);
      corner.rotation.y=j*1.0;
    }
    for(let k=0;k<3;k++)brick(group,15,58,22,j*918,-29,421-k*427,gilt)
  }
}
// Two pairs of V pleats. The slant edge is constant as the leaves close.
function pleat(group,i,j,k,material){
  const surface=add(group,new T.Mesh(new T.PlaneGeometry(1,1),material),0,0,0,'Concertina • '+i);
  return (gap,fold)=>{
    const dy=(gap-56)/4,dx=Math.sqrt(Math.max(0,147**2-dy**2));
    const out=(k%2===0?1:-1)*j;
    const lean=44*(k+.5)/4;
    surface.position.set((820+lean+dx/2)*j,7+(k+.5)*dy,-123);
    surface.rotation.order='YXZ';
    surface.rotation.y=pi/2;
    surface.rotation.x=Math.atan2(out*dx+j*11,dy);
    surface.scale.set(890,Math.hypot(dy,out*dx+j*11)+3,1);
  };
}
function cast(i,p,t){
  (i<=3?upper:i<=6?middle:lower)(i,p,t);
}
function bay(g,i,film){
  const pop=add(g,new T.Group(),0,0,0,'Pop-up • '+names[i]),folds=[];
  const mat=printed(printPlate(()=>bellows(i),.52,1000,308));
  mat.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n diffuseColor.rgb *= 0.58;');
  };
  const moving=[],hinges=[];
  face(pop,1700,569,0,284,-655,'Painted cyclorama',()=>mural(i),.97);
  const paper=flat(colors[i][4]);
  brick(pop,1706,575,13,0,281,-664,paper,'Back cover');
  face(pop,1700,395,0,373,554,'Proscenium',()=>arch(i));
  if(i===9){
    const watcher=living(g,324,272,0,3,0,'The eye of the abyss',t=>{
      const blink=1-.96*Math.max(0,Math.cos(1.8*t+.9))**96;
      at(162,136,0,()=>eye(0,0,1.99,colors[i][6],8*Math.tanh(5*Math.sin(t*2.24))),1,blink);
    },1.9,film);
    watcher.mesh.rotation.x=-pi/2;
    moving.push(watcher);
  }
  for(let j of [-1,1]){
    for(let k=0;k<4;k++)folds.push(pleat(g,i,j,k,mat));
    brick(pop,104,566,103,j*759,279,501,paper,'Pillar');
    face(pop,120,570,j*759,283,561,'Pillar • relief',()=>columns(i),1.1);
    for(let y of [26,106,482,541])brick(pop,126,12,116,j*759,y,501,i===9?snow:gilt);
    // A second row of pilasters carries the scenery at the rear.
    brick(pop,71,568,72,j*786,281,-499,paper);
    face(pop,120,570,j*786,282,-460,'Gallery',()=>columns(i),.65).scale.x=.73;
    for(let y of [40,481])brick(pop,117,30,111,j*759,y,491,paper);
  }
  for(const p of [-1,0,1]){
    const z=p?-362:-519,x=p*513;
    const w=p?450:622,h=p?371:449;
    const hinged=add(g,new T.Group(),x,2,z,'Standing die • '+p);
    hinges.push(hinged);
    const actor=living(hinged,w,h,0,h/2-3,0,names[i]+' • '+(p? p===1?'right':'left':'centre'),t=>{
      at(w/2,h-4,0,()=>cast(i,p,t))
    },1.35,film);
    moving.push(actor);
    const shade=face(g,w-18,85,x,2,z,'Contact',()=>{
      for(let n=0;n<6;n++)oval((w-18)/2,42,(w-20)*(.49-n*.025),42-n*5,'#19091325',null);
    },.5);shade.rotation.x=-pi/2;
    brick(hinged,w*.67,9,14,0,2,0,paper,'Tab');
  }
  const air=living(pop,1570,504,0,275,98,'Weather',t=>at(785,0,0,()=>weather(i,t)),.65,film);
  air.mesh.material.transparent=true;
  air.mesh.material.forceSinglePass=true;
  air.mesh.material.depthWrite=false;
  air.mesh.material.alphaTest=.01;
  moving.push(air);
  function arrange(gap,fold){
    const height=(gap-56)/549;
    pop.scale.y=height;
    for(const hinge of hinges)hinge.rotation.x=Math.acos(Math.min(1,height*1.17));
    for(const fn of folds)fn(gap,fold);
  }
  return {moving,arrange};
}
function ropes(g){
  const cs=[];
  for(const sign of [-1,1]){
    const rope=add(g,new T.Group(),sign*111,0,0,'Suspension');
    cs.push(rope);
    brick(rope,8,1,8,0,.5,0,black);
    brick(rope,2.8,1,2,1,.5,5,gilt);
  }
  return h=>cs.forEach(c=>{c.position.y=422;c.scale.y=Math.max(1,h-422)});
}
// Hinges and moving prints keep separate objects. The many fixed strips of
// brass and board stock on each parent share one draw call per material.
function batchStrips(group){
  const sets=new Map();
  for(const obj of group.children){
    if(obj.isGroup)batchStrips(obj);
    else if(obj.geometry instanceof T.BoxGeometry){
      if(!sets.has(obj.material))sets.set(obj.material,[]);
      sets.get(obj.material).push(obj);
    }
  }
  for(const [mat,items] of sets){
    if(items.length<3)continue;
    const batch=new T.InstancedMesh(new T.BoxGeometry(),mat,items.length);
    batch.name='Fixed rails and trim';
    items.forEach((obj,index)=>{
      const {width,height,depth}=obj.geometry.parameters;
      obj.scale.set(width,height,depth);
      obj.updateMatrix();batch.setMatrixAt(index,obj.matrix);
      group.remove(obj);obj.geometry.dispose();
    });
    group.add(batch);
  }
}
export function tower({film=false}={}){
  const book=new T.Group(),leaves=[];
  for(let i=0;i<=9;i++){
    const g=add(book,new T.Group(),0,0,0,names[i]);
    g.userData.circle=i;
    const s=scale(i);g.scale.setScalar(s);
    board(g,i);
    leaves.push({g,i,...(i?bay(g,i,film):{})});
    if(!i){
      face(g,1808,356,0,131,657,'The gate of hell',marquee,1.15);
      brick(g,1487,36,16,0,7,648,black);
    }
  }
  const liftFrame=add(book,new T.Group(),0,0,0,'Dante & Virgil');
  const poets=living(liftFrame,394,460,0,226,0,'The pilgrims',t=>at(197,456,0,()=>lift(t)),1.25,film);
  const rig=ropes(liftFrame);
  batchStrips(book);
  let prev=-1,previousTime=-1;
  function pose(open){
    if(open===prev)return;
    prev=open;
    for(const leaf of leaves){
      const {g,i,arrange}=leaf;
      g.position.y=level(i)*open;
      if(i)arrange(605*open,open);
    }
  }
  function animate(t,focus,all,showLift=true,settings={}){
    const {overview=0,abyss=0,zoom=1,portrait=false,pixelRatio=window.devicePixelRatio}=settings;
    const held=previousTime===t;
    previousTime=t;
    // A display pixel per design unit already resolves the nearest figures
    // on a typical desktop. Reserve the large plates for close inspection.
    const pixels=innerWidth*pixelRatio*zoom;
    const normal=pixels>2070?1:pixels>1350?.78:.57;
    const miniature=overview>.42||abyss>.6;
    const reach=(portrait?3.5:2.3)/Math.min(1,zoom);
    for(const {moving,i} of leaves)if(i){
      const distance=Math.abs(focus-i);
      if(film){
        if(all||distance<=3.6)for(const image of moving)image.paint(t);
        continue;
      }
      if(!all&&distance>reach+.75)continue;
      for(let j=0;j<moving.length;j++){
        const iris=i===9&&j===0;
        const far=miniature||distance>reach;
        const detail=iris?1:far?.36:normal;
        const stride=iris?1:abyss>.85?4:far?2:1;
        const phase=((i*13+j*7)%37)/37;
        moving[j].paint(t,detail,stride,phase,held);
      }
    }
    const s=scale(focus);
    liftFrame.visible=showLift;
    if(showLift){
      // During the pull-in the cage arrives on its cables from above frame.
      const u=Math.min(1,Math.max(0,overview/.26));
      const drop=Math.max(2050,1960*innerHeight/innerWidth)*u*u*(3-2*u);
      const y=prev*level(focus)+(40+drop)*s;
      liftFrame.position.set(-1070*s,y,348*s);
      liftFrame.scale.setScalar(.86*s);
      rig((level(0)*prev+1150+drop*s-y)/(.86*s));
      poets.paint(t,film?1:normal,1,0,held);
    }
  }
  pose(1);
  return {book,pose,animate,leaves};
}
