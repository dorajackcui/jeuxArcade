import {BoxGeometry, CanvasTexture, Group, Mesh, MeshStandardMaterial, SRGBColorSpace} from 'three';
import {printPlate,W,H,cream,box,path,ink,milk,gold} from './ink.js';
import {cover,clock,banner,backCover,foldPaper,pivot,secondHand} from './binding.js';
import {stations,wall,desks,corner,sizes,floorY} from './scenery.js';
import {performanceRig} from './performance.js';
import {recordCast} from './ink.js';
import {dieCut} from './cut.js';

function paper(color,map=null){
  const mat = new MeshStandardMaterial({color,map,roughness:1});
  mat.onBeforeCompile = shader=>{
    shader.vertexShader = 'varying vec3 vPaper;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vPaper = position;');
    shader.fragmentShader = `
      varying vec3 vPaper;
      float fleck(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
    ` + shader.fragmentShader.replace('#include <colorspace_fragment>', `
      #include <colorspace_fragment>
      vec2 sheet = vPaper.xy + vPaper.z * vec2(.43,1.);
      float pulp = (fleck(floor(sheet*10.1))-.5)*.083 + (fleck(floor(sheet*3.7))-.5)*.053;
      pulp += (fleck(floor(sheet*vec2(1.5,11.)))-.5)*.033;
      gl_FragColor.rgb += pulp;
    `);
  };
  return mat;
}
function printed(canvas) {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace=SRGBColorSpace;
  texture.anisotropy=4;
  return paper(0xffffff, texture);
}
function add(parent,child,name) {
  child.name=name;
  parent.add(child);
  if(child.isMesh)child.castShadow=child.receiveShadow=true;
  return child;
}
export function buildBook({live=true,quality=1}={}) {
  const rig=performanceRig(quality);
  const book=new Group();
  book.name='OPEN PLAN • office tunnel book';
  const labels=stations.map((name,i)=>'0'+(i+1)+' '+name);
  const leaves=labels.map(name=>add(book,new Group(),name));
  const raw=paper('#efcd8e'), edge=paper('#f8dda3'),boardEdge=paper('#b8854f');
  function sheet(page,name,draw,z,thickness,scale=1.5,reverse=raw){
    const cast=[];
    const sheet=live?recordCast(scale,cast,()=>printPlate(draw,scale)):printPlate(draw,scale);
    const geometry=dieCut(sheet,thickness,reverse!==raw);
    // The holes live in the geometry. All print maps are opaque, including
    // the bleed just beyond the trim, so there is no alpha sorting.
    const ctx=sheet.getContext('2d');
    ctx.globalCompositeOperation='destination-over';
    ctx.fillStyle=cream; ctx.fillRect(0,0,W,H);
    // Small appliqués only need the patch of the plate actually carrying ink.
    let patch=sheet;
    geometry.computeBoundingBox();
    const {min,max}=geometry.boundingBox;
    if((max.x-min.x)*(max.y-min.y)<59500){
      const x=Math.max(0,Math.floor((900+min.x*5-2)*scale));
      const y=Math.max(0,Math.floor((480-max.y*5-2)*scale));
      patch=document.createElement('canvas');
      patch.width=Math.min(sheet.width,Math.ceil((900+max.x*5+2)*scale))-x;
      patch.height=Math.min(sheet.height,Math.ceil((480-min.y*5+2)*scale))-y;
      patch.getContext('2d').drawImage(sheet,-x,-y);
      const uv=geometry.attributes.uv;
      for(let j=0;j<uv.count;j++){
        uv.setXY(j,(uv.getX(j)*sheet.width-x)/patch.width,
          1-((1-uv.getY(j))*sheet.height-y)/patch.height);
      }
    }
    const mesh=add(leaves[page],new Mesh(geometry,[printed(patch),reverse,thickness>2?boardEdge:edge]),name);
    mesh.position.z=z;
    rig.register(mesh,cast,page,thickness);
    return mesh;
  }
  sheet(0,'Elevator doors',cover,0,2.6,1.55);
  sheet(0,'Station clock',clock,2.08,1.4,1.85);
  sheet(0,'Marquee',banner,2.21,1.7,2);
  const hand=sheet(0,'Second hand',secondHand,3.14,.55,2);
  hand.position.x=(pivot[0]-900)/5;
  hand.position.y=(480-pivot[1])/5;
  hand.geometry.translate(-hand.position.x,-hand.position.y,0);

  const risers=[];
  const lip=new BoxGeometry(303,.72,1);
  for(let i=1;i<=7;i++){
    const room=stations[i];
    sheet(i,room+' • arcade',()=>wall(i),0,1.32,1.55);
    const row=sheet(i,room+' • front desk',()=>desks(i),1.3,1.04,i<4?1.6:2);
    // The hinged floor returns carry the carpet around the fold.
    const floorPrint=printed(printPlate(()=>{
      box(0,0,1515,60,0,cream);
      for(let j=0;j<32;j++)box(j*72,0,34,60,0,milk);
      const r=74*sizes[i];
      for(const [a,col] of [[.38,ink],[.36,gold],[.32,ink],[.294,'#b33c27']]){
        const dx=a*r*5;
        path('M'+(757-dx*.88)+' 0H'+(757+dx*.88)+' L'+(757+dx)+' 60H'+(757-dx)+'Z',col,null);
      }
    },1,1515,60));
    const shelf=add(leaves[i],new Mesh(lip,[edge,edge,floorPrint,floorPrint,edge,edge]),room+' • ledge');
    shelf.position.y=(480-floorY(i))/5-.55;
    risers.push({row,shelf});
  }
  const back=printed(printPlate(backCover,1.3));
  sheet(8,'A room with a view',corner,0,2.6,2.2,back);

  const binding=add(book,new Group(),'Constant-length pleated hinges');
  const paperWidth=26, folds=[], foldGeometry=new BoxGeometry(paperWidth,187,.3);
  const stock=printed(printPlate(foldPaper,1,80,H));
  const mats=[edge.clone(),stock,paper(0x284145)];
  foldGeometry.clearGroups();
  foldGeometry.addGroup(0,24,0);
  foldGeometry.addGroup(24,6,1);
  foldGeometry.addGroup(30,6,2);
  const leftMats=[mats[0],mats[2],mats[1]];
  for(const side of [-1,1]) for(let i=0;i<16;i++) {
    const mesh=add(binding,new Mesh(foldGeometry,side===1?mats:leftMats), (side<0?'Left ':'Right ')+(i+1));
    folds.push({i,side,mesh});
  }

  const soffit=printed(printPlate(()=>{
    box(0,0,700,130,0,'#7a4228');
    for(let j=0;j<9;j++){
      box(5+77*j,6,73,118,3,'#c28241',ink,4);
      box(11+77*j,12,61,106,2,'#295052',cream,3);
      box(17+77*j,18,49,94,2,null,gold,2);
    }
  },1.5,700,130));
  // Two pairs of real ceiling folds, visible when the eye passes beneath
  // the mailroom lights. Roll them up with the side concertinas.
  const canopy=[];
  for(const [bay,width] of [[1,302],[2,198]]){
    const roof=new BoxGeometry(width,.36,paperWidth);
    const surfaces=[edge,edge,soffit,soffit,edge,edge];
    for(let i=0;i<2;i++)canopy.push({bay,i,obj:add(binding,
      new Mesh(roof,surfaces),'Folding skylight '+bay+' • '+i)});
  }
  function setPose(open,explode) {
    const relief=.38+7.5*open;
    for(const {row,shelf} of risers){
      row.position.z=1.18+relief;
      shelf.position.z=.66+relief/2;
      shelf.scale.z=relief;
    }
    const gap=4.2+(46-4.2)*open;
    const inset=Math.sqrt(paperWidth**2-(gap/2)**2);
    // Slide the detached hinges off the boards before separating the leaves.
    const removal=Math.min(1,explode*5);
    const spacing=gap+Math.max(0,(explode-.2)/.8)*54;
    leaves.forEach((page,i)=>{page.position.z=(4-i)*spacing;});
    // Each V is made of two rigid strips. The valley moves inward on closing.
    binding.visible=removal<1;
    for(const m of mats){
      m.transparent=removal>0;
      m.opacity=1-removal;
    }
    for(const {mesh,i,side} of folds) {
      const dx=(i%2?1:-1)*side*inset;
      mesh.rotation.y=Math.atan2(gap/2,dx);
      mesh.position.set(side*(179.6-inset/2+25*removal),0,(7.5-i)*gap/2);

    }
    canopy.forEach(({obj,bay,i})=>{
      obj.rotation.x=(i===0?-1:1)*Math.atan2(inset,gap/2);
      obj.position.set(0,93-inset/2+removal*55,(3.75-bay-i*.5)*gap);
      obj.visible=removal<.5;
    });
    book.updateMatrixWorld(true);
    return 8*spacing;
  }
  function operate(phase,angle){
    leaves[0].children[2].position.y=-phase*1.9;
    hand.rotation.z=-angle;
  }
  setPose(1,0);
  function animate(time,focus=0,solo=-1,refresh=false,printing=false){
    rig.expose(time,focus,solo,refresh);
    if(!printing)hand.rotation.z=-Math.floor(time)*Math.PI/30;
  }
  animate(0);
  return {book,setPose,operate,leaves,binding,animate,cast:rig.groups};
}
