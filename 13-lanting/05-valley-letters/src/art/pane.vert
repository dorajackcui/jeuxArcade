uniform vec3 eye;
varying vec3 p;
varying vec3 windowPoint;
void main(){
  windowPoint=position;
  p=(modelMatrix*vec4(position,1.)).xyz-eye;
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
}
