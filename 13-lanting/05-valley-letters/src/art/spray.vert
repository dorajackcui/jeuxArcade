attribute vec4 passage;
uniform float clock,flow,wind;
uniform vec3 eye;
varying vec4 water;
varying vec3 offset;
void main(){
  vec3 p=position;
  float t=passage.z;
  float seed=passage.w;
  float mass=fract(seed)*2.;
  float st=passage.y;
  float a=clock*flow;
  float sway=t*wind*min(3.7,.13*st+.22);
  float q=sin(st*.84-a*.443+4.3)+.59*sin(st*1.8-a*.51);
  float detail=.386*sin(st*3.4-1.82*a+seed*2.3)+.14*sin(st*7.7+a*3.4);
  p.x+=sway*(.74+.38*q+.4*detail)*mass;
  p.z+=sway*(.44+q+.42*detail)*mass;
  water=passage;
  offset=p-eye;
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*offset,1.);
}
