const fs=require('node:fs');
const {resolve}=require('node:path');
const {withStudy}=require('../materials/shader.cjs');
const read=name=>fs.readFileSync(resolve(__dirname,name),'utf8');
// Compose a separate proof, so the previous shader choices, original game
// and their captures all remain reproducible.
function replaceOne(text,hook,code){
  if(text.split(hook).length!==2)throw Error('V12 hook changed: '+hook);
  return text.replace(hook,()=>code);
}
function mesh(){
  let src=withStudy(read('../materials/v12/surface.js'));
  const before=(match,prefix)=>src=replaceOne(src,match,prefix+'\n'+match);
  before('    // A soft lip remains',read('profile.glsl'));
  before('      position = vec3(xy,height);',read('form.glsl'));
  before('      gl_Position = vec4((plane/size',`      if(forming && !baking && span.x>0.) {
        plane=(positionTable[gl_InstanceID]+plane-cell)*size/span;
      }`);
  before('    // The light terminator',read('skin.glsl'));
  before('        if (peeking) color=mix(color,dye,',`        if(finishID==4){
          vec4 paint=wrapSkin(n,view,speck,rough,dye);
          dye=paint.rgb;
          transmission=paint.a*smoothstep(.09,.89,air);
        }`);
  src=replaceOne(src,'        if (finishID>0) {','        if (finishID>0 && finishID<4) {');
  src=replaceOne(src,'const slices = 52, rings = 17;','const slices = 74, rings = 31;');
  before("  const pitch = gl.getUniformLocation(program,'tilt');",`
  const forming=gl.getUniformLocation(program,'forming');
  const span=gl.getUniformLocation(program,'span');
  const locations=gl.getUniformLocation(program,'positionTable[0]');`);
  before('    gl.uniform1f(pitch,tilt);',`    gl.uniform1i(forming,Number(window.finishID===4));
    if (window.finishID===4 && !baking) {
      gl.uniform2f(span,wrapLayout.width,wrapLayout.height);
      gl.uniform2fv(locations,wrapLayout.points);
    }`);
  return src;
}
module.exports={mesh,read,replaceOne};
