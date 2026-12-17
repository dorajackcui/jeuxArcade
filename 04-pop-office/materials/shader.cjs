// Compose the study at build time. The published game's shader is left alone.
const fs = require('node:fs');
const path = require('node:path');
const read = filename => fs.readFileSync(path.resolve(__dirname,filename),'utf8');
function withStudy(source){
  function inject(where, before){
    if (source.split(where).length !== 2) throw Error('V12 shader hook changed: '+where);
    source=source.replace(where,()=>before+'\n'+where);
  }
  inject('    // The light terminator',read('optics.glsl'));
  inject('        // Reflections of the window and the lamps', '        vec3 pigment=dye;');
  inject('        if (peeking) color=mix(color,dye,',`
        if (finishID>0) {
          vec4 layer=gel(n,view,speck,rough,pigment);
          dye=layer.rgb;
          transmission=layer.a*smoothstep(.08,.85,air);
        }`);
  inject("  const pitch = gl.getUniformLocation(program,'tilt');",
         "  const finishLoc=gl.getUniformLocation(program,'finishID');");
  inject('    gl.uniform1f(pitch,tilt);','    gl.uniform1i(finishLoc,window.finishID||0);');
  return source;
}
module.exports={read,withStudy};
