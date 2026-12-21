'use strict';

// The location studies share a 4:3 frame, lens and patched cap.
function studyMaterial(shader) {
  return new T.ShaderMaterial({
    uniforms, side:T.DoubleSide, vertexShader:paint.vertexShader,
    fragmentShader:common+`
      varying vec4 dye;
      varying vec3 P,N;
      varying float surface;
      uniform vec3 courier;
      uniform mat4 sunMatrix;
      uniform sampler2D solar;
      // In the overhead studies the camera is pulled back for clearance.
      // Keep the fog and airborne dust at the same depth relative to the cat.
      vec3 viewRay(){
        return overhead ? -vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2])
                        : normalize(P-cameraPosition);
      }
      float sceneDepth(){
        return overhead ? max(.1,6.2+dot(P-courier,viewRay())) : length(P-cameraPosition);
      }
      float contact(vec2 v) {
        float radius=length(v*vec2(.846,1.09))/courierScale;
        return .149+.851*smoothstep(.242,.616,radius);
      }
      float shadeMap(vec3 n) {
        vec3 q=(sunMatrix*vec4(P+.019*n,1.)).xyz*.5+.5;
        if(any(greaterThan(abs(q.xy-.5),vec2(.498)))) return 1.;
        float sum=0.;
        for(int i=0;i<4;i++){
          vec2 d=vec2(float(i%2),float(i/2))-.5;
          sum+=step(q.z-.00049,texture2D(solar,q.xy+d/1420.).r);
        }
        return .25*sum;
      }
    `+shader
  });
}

function studyBatch(root,material) {
  bake(root);
  root.children[0].material=material;
  return root;
}

// Match the painted shadow on the ground to the baked shadows of the set.
// The silhouette is kept in one shape, even as the tail and ears move.
const lateLight = `
  float castShadow(vec2 delta,vec2 displacement){
    delta/=courierScale;
    float t=clamp(dot(delta,displacement)/dot(displacement,displacement),0.,1.);
    float d=length(delta-t*displacement);
    float radius=mix(.34,.49,smoothstep(.52,.91,t));
    float blur=.083+.168*t;
    d+=.061*(noise(delta*4.)-.5);
    return (1.-smoothstep(radius-blur,radius+blur,d))*(1.-.28*t);
  }
  float sunDepth(vec3 pt){
    vec3 q=(sunMatrix*vec4(pt,1.)).xyz*.5+.5;
    return step(q.z-.00043,texture2D(solar,q.xy).r);
  }
`;

function afternoon(light){
  sun.position.copy(light);
  sun.lookAt(0,0,0);
  sun.updateMatrixWorld();
  uniforms.sunMatrix.value.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse);
  uniforms.raking.value=true;
  uniforms.sunDir.value.copy(light).normalize();
  uniforms.simplePrint.value=true;
  uniforms.amberLight.value=true;
}

function frameOverhead(view, mill, height=9.18, yaw=35, tilt=37) {
  const a=yaw*PI/180, b=tilt*PI/180;
  const pivot=mill ? vec(-.287,.972,-1.01) : vec(-.36,1.18,-1.385);
  view.top=height/2;
  view.bottom=-view.top;
  view.right=height*2/3;
  view.left=-view.right;
  view.position.set(sin(a)*cos(b),sin(b),cos(a)*cos(b)).multiplyScalar(24).add(pivot);
  view.lookAt(pivot);
  view.updateProjectionMatrix();
  uniforms.scale.value=240/(height*44);
  redraw=true;
}
