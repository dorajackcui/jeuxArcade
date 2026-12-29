import * as T from 'three';
import {unzipSync,strFromU8} from 'fflate';
import stock from '../../assets/rolling.zip';
import {Batch} from '../core/geometry.js';
import common from '../art/shared.glsl';
import sky from '../art/sky.glsl';
import vertexShader from '../art/pane.vert';
import wipers from '../art/wipers.glsl';
import glass from '../art/pane.frag';

export function unpackFleet(buffer){
  const {parts,data}=unzipSync(buffer);
  const result=new Map();
  for(const [k,[offset,n,indices,casts]] of Object.entries(JSON.parse(strFromU8(parts)))){
    const p16=new Int16Array(data.buffer,data.byteOffset+offset,n*3);
    const c8=new Uint8Array(data.buffer,data.byteOffset+offset+6*n,n*4);
    const positions=new Float32Array(3*n);
    const pigment=new Uint8Array(3*n),kind=new Uint8Array(n);
    for(let i=0;i<n;i++){
      positions[3*i]=.001*p16[3*i];
      positions[3*i+1]=.001*p16[3*i+1];
      positions[3*i+2]=.001*p16[3*i+2];
      pigment[3*i]=c8[4*i];
      pigment[3*i+1]=c8[4*i+1];
      pigment[3*i+2]=c8[4*i+2];
      kind[i]=c8[4*i+3];
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(positions,3));
    g.setAttribute('pigment',new T.BufferAttribute(pigment,3,true));
    g.setAttribute('kind',new T.BufferAttribute(kind,1));
    g.setIndex(new T.BufferAttribute(new Uint16Array(data.buffer,data.byteOffset+offset+10*n,indices),1));
    g.computeBoundingBox();
    g.computeBoundingSphere();
    result.set(k,{geometry:g,casts,window:kind[0]===23});
  }
  return result;
}

// A mesh can be shared between two trains, and between the two ends of a
// single train. Keep only one copy of each Blender buffer on the GPU.
export function workshop(ctx){
  const parts=unpackFleet(stock);
  const pane=new T.ShaderMaterial({uniforms:ctx.uniforms,vertexShader,fragmentShader:common+sky+wipers+glass,
    transparent:true,side:T.DoubleSide,forceSinglePass:true,depthTest:false,depthWrite:false});
  function rig(title){
    const units=[];
    function add(name,object=parts.get(name)){
      if(!object)throw Error('Unknown part '+name);
      const {window,geometry,casts}=object;
      const mesh=new T.Mesh(geometry,window?pane:ctx.surface);
      mesh.name=title+' · '+name;
      mesh.matrixAutoUpdate=false;
      mesh.visible=false;
      if(window)mesh.renderOrder=4;
      if(casts)mesh.layers.enable(2);
      (window?ctx.air:ctx.stage).add(mesh);
      units.push(mesh);
      return mesh;
    }
    function hand(name,fn,casts=false){
      const b=new Batch();
      fn(b);
      return add(name,{casts,geometry:b.geometry()});
    }
    function hide(){
      for(const mesh of units)mesh.visible=false;
    }
    return {title,units,add,hand,hide};
  }
  return {parts,rig};
}

const offset=new T.Matrix4(),axis=new T.Euler();
export function place(mesh,matrix,x=0,y=0,z=0,ry=0,rx=0,rz=0){
  mesh.visible=true;
  mesh.matrix.copy(matrix);
  if(x||y||z||ry||rx||rz){
    offset.makeRotationFromEuler(axis.set(rx,ry,rz,'YXZ'));
    offset.setPosition(x,y,z);
    mesh.matrix.multiply(offset);
  }
  mesh.matrixWorldNeedsUpdate=true;
  return mesh;
}
