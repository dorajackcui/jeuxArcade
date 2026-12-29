// All the near objects share one pigment/material convention, including
// meshes from Blender and batches from the small Mürren scene.
uniform vec3 eye;
uniform float clock,wind,meadowHeight,snowCover;
varying vec3 relativePos, paint;
varying float fx;
#ifdef GROUND
varying vec3 hillside;
#else
attribute vec3 pigment;
attribute float kind;
#endif
void main(){
  vec3 local=position;
  #ifndef GROUND
    if(kind==29.||kind==30.){
      float swipe=wiperStroke(clock);
      float k=kind==29.?1.:smoothstep(1.438,2.019,local.y);
      float lift=wiperLift(swipe);
      float x=local.x-sign(local.x)*swipe;
      float tilt=local.y<1.792?.071:local.y<2.191?.245:.493;
      local.z+=k*(.073*(local.x*local.x-x*x)-tilt*lift);
      local.x=mix(local.x,x,k);
      local.y+=k*lift;
    }
  #endif
  #ifdef USE_INSTANCING
    local=(instanceMatrix*vec4(local,1.)).xyz;
  #endif
  vec3 q=(modelMatrix*vec4(local,1.)).xyz;
  #ifdef GROUND
    hillside=normal;
    paint=vec3(1.);
    fx=17.;
  #else
    paint=pigment;
    fx=kind;
    #ifdef USE_INSTANCING_COLOR
      paint*=instanceColor;
    #endif
    float h=fract(kind);
    if(kind>=12.&&kind<14.){
      h*=2.;
      q.y+=h*(meadowHeight-1.)-.717*snowCover*h;
      h*=meadowHeight;
      fx=floor(kind);
      float phase=q.x*.59+q.z*.344+sin(q.z*.73)*.73;
      float wave=sin(phase-clock*2.11)+.48*sin(1.82*phase-clock*3.37);
      float bend=wind*h*h*(.19+.145*wave);
      q.x+=bend;
      q.z+=.061*wind*h*sin(1.4*phase-clock*1.73);
      q.y-=bend*bend*.43;
      paint*=1.+.132*wave*h*wind;
    }
    if(kind==3.||kind==9.||kind==8.){
      float t=clock;
      float leaf=kind==9.?.073:kind==8.?.272:.227;
      float w=sin(t*1.85+q.z*.24+q.x*.13)+.46*sin(q.x*.45+t*3.1+q.y*.53);
      if(kind==8.)w=sin(t*5.7+q.y*1.34+q.x*.34)*.7+.65*cos(t*3.+q.z*.29);
      q.x+=wind*leaf*w;
      q.z+=wind*leaf*.58*sin(q.y*(kind==8.?1.7:.52)+t*3.65+q.x*.31);
      q.y+=wind*leaf*.23*cos(q.x*.21+t*2.62);
    }
  #endif
  relativePos=q-eye;
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*relativePos,1.);
}
