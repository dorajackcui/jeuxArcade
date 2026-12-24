import {BoxGeometry, CanvasTexture, Group, Mesh, MeshStandardMaterial, SRGBColorSpace} from 'three';
import {printPlate,W,H,cream} from './ink.js';
import {cover,wings,banner,backCover,foldPaper} from './binding.js';
import {pivot,secondHand} from './director.js';
import {stations,street,monday} from './scenery.js';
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
export function buildBook() {
  const book=new Group();
  book.name='Overtime • tunnel book';
  const labels=stations.map((name,i)=>'0'+(i+1)+' '+name);
  const leaves=labels.map(name=>add(book,new Group(),name));
  const raw=paper('#efcd8e'), edge=paper('#f8dda3'),boardEdge=paper('#b8854f');
  function sheet(page,name,draw,z,thickness,scale=1.5,reverse=raw){
    const sheet=printPlate(draw,scale);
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
    if((max.x-min.x)*(max.y-min.y)<20000){
      const x=Math.max(0,Math.floor((600+min.x*5-2)*scale));
      const y=Math.max(0,Math.floor((420-max.y*5-2)*scale));
      patch=document.createElement('canvas');
      patch.width=Math.min(sheet.width,Math.ceil((600+max.x*5+2)*scale))-x;
      patch.height=Math.min(sheet.height,Math.ceil((420-min.y*5+2)*scale))-y;
      patch.getContext('2d').drawImage(sheet,-x,-y);
      const uv=geometry.attributes.uv;
      for(let j=0;j<uv.count;j++){
        uv.setXY(j,(uv.getX(j)*sheet.width-x)/patch.width,
          1-((1-uv.getY(j))*sheet.height-y)/patch.height);
      }
    }
    const mesh=add(leaves[page],new Mesh(geometry,[printed(patch),reverse,thickness>2?boardEdge:edge]),name);
    mesh.position.z=z;
    return mesh;
  }
  sheet(0,'Clothbound cover',cover,0,2.6,2);
  sheet(0,'Winged eye',wings,2.08,1.4,1.5);
  sheet(0,'Letterpress ribbon',banner,2.21,1.7,2);
  for(let i=1;i<=7;i++)sheet(i,stations[i]+' street',()=>street(i),0,1.42,i<4?1.8:2);
  const hand=sheet(1,'Sweep',secondHand,1.22,.85,2);
  hand.position.x=(pivot[0]-600)/5;
  hand.position.y=(420-pivot[1])/5;
  hand.geometry.translate(-hand.position.x,-hand.position.y,0);
  hand.rotation.z=-.19;

  const back=printed(printPlate(backCover,1.5));
  sheet(8,'Monday and time card',monday,0,2.6,2.5,back);

  const binding=add(book,new Group(),'Constant-length pleated hinges');
  const paperWidth=26, folds=[], foldGeometry=new BoxGeometry(paperWidth,163,.3);
  const stock=printed(printPlate(foldPaper,1,80,840));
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

  function setPose(open,explode) {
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
      mesh.position.set(side*(119.6-inset/2+25*removal),0,(7.5-i)*gap/2);

    }
    book.updateMatrixWorld(true);
    return 8*spacing;
  }
  function operate(phase,angle){
    leaves[0].children[1].position.y=-phase*2;
    hand.rotation.z=-.19-angle;
  }
  setPose(1,0);
  return {book,setPose,operate,leaves,binding};
}
