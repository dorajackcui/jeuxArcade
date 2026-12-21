'use strict';

// With a fixed orthographic direction the village can be drawn once, at the
// actual game pixel pitch. Scroll both colour and depth so 3D actors still
// pass behind scenery. The stream, bird, pollen and courier stay live.
const slope=.573, outdoorEye=vec(0,sin(slope),cos(slope));
function scrollVillage(renderer){
  const w=58,h=20,anchor=vec(14,1.26,.8);
  const atlasView=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,.1,80);
  atlasView.position.copy(anchor).addScaledVector(outdoorEye,26);
  atlasView.lookAt(anchor);
  const sheet=buffer(w*29,h*29);
  const framing=new T.Vector2(),center=vec();
  const art=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{ink:{value:sheet.texture},zMap:{value:sheet.depthTexture},
      framing:{value:framing},center:{value:center},eye:{value:outdoorEye},
      anchor:{value:anchor},courier:uniforms.courier},
    vertexShader:finish.vertexShader,
    fragmentShader:`
      varying vec2 v;
      uniform sampler2D ink,zMap;
      uniform vec3 anchor,center,eye,courier;
      uniform vec2 framing;
      void main(){
        vec3 up=vec3(0.,eye.z,-eye.y);
        vec2 stepXY=(v-.5)*framing;
        vec2 coords=(stepXY+vec2(center.x-anchor.x,dot(center-anchor,up)))/vec2(${w}.,${h}.)+.5;
        float depth=texture2D(zMap,coords).r+dot(center-anchor,eye)/79.9;
        vec3 world=center+vec3(stepXY.x,0.,0.)+up*stepXY.y-eye*(depth*79.9+.1-26.);
        vec4 c=texture2D(ink,coords);
        vec2 d=world.xz-courier.xz;
        float height=clamp(courier.y-world.y,0.,2.8);
        // A darker tight contact separates the feet from the cast shadow.
        float under=1.-smoothstep(.245,.648,length(d*vec2(.81,1.)));
        vec2 q=d-vec2(.38,-.27);
        float shade=1.-smoothstep(.29,.466,length(vec2(dot(q,vec2(.83,-.56))*.45,dot(q,vec2(.56,.83)))));
        if(world.y<courier.y+.18)
          c.rgb*=(1.-under*(.69-.18*height))*(1.-shade*(.41-.082*height));
        gl_FragColor=c;
        gl_FragDepth=clamp(depth,0.,1.);
      }`
  }));
  art.frustumCulled=false;
  // No character-dependent cutouts or shadows in the static pass.
  uniforms.courier.value.set(-100,0,0);
  renderer.setRenderTarget(sheet);
  renderer.render(background,atlasView);
  renderer.setRenderTarget(null);
  return ()=>{
    framing.set(camera.right*2,camera.top*2);
    center.copy(camera.position).addScaledVector(outdoorEye,-26);
    return art;
  };
}
