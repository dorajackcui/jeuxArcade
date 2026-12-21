'use strict';

// Decode the source GLBs once. Keep the original PBR materials for the
// control image. The print uses the same meshes with semantic paint slots.
async function schoolKit(mode) {
  const loader=new T.GLTFLoader();
  const models=new Map();
  await Promise.all(Object.entries(schoolModels).map(async ([name,encoded])=>{
    const data=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
    const {scene:root}=await loader.parseAsync(data.buffer,'');
    const box=new T.Box3().setFromObject(root,true);
    const center=box.getCenter(vec());
    center.y=box.min.y;
    models.set(name,{root,center,size:box.getSize(vec())});
  }));

  // One material table for the two collections. Each slot specifies a
  // colour, ink strength and the surface kind already used by schoolPaint.
  const slots={
    wood:[0xb8743d,.929,81], metal:[0x596665,.73,75],
    metalMedium:[0x38404c,.862,75], plant:[0x718438,.305,80],
    leafsGreen:[0x839431,.266,80], grass:[0x9b9f39,.351,80],
    carpetDarker:[0x9e4035,.54,74], carpetWhite:[0xf4deac,.39,76]
  };
  const edits={
    books:{plant:[0x285b56,.652,75],metal:[0x9a8038,.571,74]},
    radio:{wood:[0x9a402a,.88,81],metal:[0xd5b671,.449,79]},
    chair:{wood:[0xa75e36,.939,81]}
  };
  const source=mode==='source';
  const counts={};
  function put(parent,name,dimensions,x,y,z,yaw=0){
    const {root,center,size}=models.get(name);
    const holder=group(parent,x,y,z);
    holder.rotation.y=yaw;
    if(name==='desk' || name==='table') holder.userData.contact=[1.68,1.27,.55];
    if(name==='chair') holder.userData.contact=[.95,.87,.42];
    const instance=group(holder);
    instance.scale.set(...dimensions).divide(size);
    const pivot=group(instance,-center.x,-center.y,-center.z);
    const model=root.clone();
    pivot.add(model);
    model.traverse(mesh=>{
      if(!mesh.isMesh) return;
      const key=mesh.material.name;
      const slot=edits[name]?.[key] || slots[key];
      if(!slot) throw new Error('Missing material mapping: '+name+'/'+key);
      const [color,ink,surface]=slot;
      mesh.userData={color,ink,surface,source,imported:true};
    });
    counts[name]=(counts[name]||0)+1;
    return holder;
  }

  // The source comparison stays in the same camera and sun study. Move
  // just the stock models out of the batch before baking the shadow depth.
  function separateOriginals(room){
    if(!source) return;
    const assets=[];
    room.traverse(o=>{if(o.isMesh && o.userData.source) assets.push(o);});
    for(const item of assets){
      // Alpha is an ink mask here. Keep the colour shader intact and
      // reserve the top quarter of alpha exclusively for the courier.
      item.material=item.material.clone();
      item.material.onBeforeCompile=shader=>{
        shader.uniforms.propInk={value:item.userData.ink*.678};
        shader.fragmentShader='uniform float propInk;\n'+shader.fragmentShader.replace(
          '#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a=propInk;');
      };
      background.attach(item);
    }
    const key=new T.DirectionalLight(0xffecd4,2.09);
    key.position.copy(uniforms.sunDir.value);
    background.add(key,new T.HemisphereLight(0xfff9ec,0x987f8d,1.86));
  }

  return {mode,counts,put,separateOriginals};
}

// The official add-on renders both the colour and the view-space normals.
// Use its defaults and a 320 by 240 internal target for a fair comparison.
function pixelStudy(renderer,view){
  const pass=new T.RenderPixelatedPass(1,scene,view);
  pass.setSize(320,240);
  pass.renderToScreen=true;
  scene.add(background);
  return ()=>pass.render(renderer);
}
