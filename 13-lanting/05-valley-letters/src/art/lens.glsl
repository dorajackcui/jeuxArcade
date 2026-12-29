uniform sampler2D picture,glow;
uniform float aperture,bloomGain,chromaGain,grainGain,toneSteps;
uniform float filmHeight,ridgeSoftness;
vec3 colour(vec2 uv){return texture2D(picture,uv).rgb;}
void main(){
  vec2 uv=uv0;
  float d=depthAt(uv);
  float isSky=step(1.,texture2D(depth,uv).x);
  vec3 col=colour(uv);
  float radius=length(uv-.5);
  float defocus=abs(d-focus);
  float tilt=max(0.,abs(uv.y-.5)-.211);
  float amount=defocus/max(8.2,filmHeight);
  float blur=aperture*min(4.65,max(0.,amount-.098)*9.+tilt*3.93+max(0.,radius-.35)*4.8);
  if(lens==0.){
    // The small model in Mürren used a 2.45 unit plane of focus, or
    // 8.575 metres here. Preserve the window bars of that chalet at
    // close range, then widen to the valley's own depth convention.
    float table=min(3.7,max(0.,defocus-8.575)*.10857+max(0.,radius-.32)*6.2);
    float back=1.-smoothstep(72.,172.,filmHeight);
    blur=mix(blur,aperture*table,.754*back);
  }
  if(lens>0.)blur*=mix(.85,.19,smoothstep(.05,.99,lens));
  if(lens>0.)blur+=aperture*ridgeSoftness*smoothstep(280.,2060.,d)*1.83*(1.-isSky*.41);
  float occ=0.;
  vec3 halo=vec3(0.);
  vec3 c=col;
  float taps=1.;
  for(int i=0;i<12;i++){
    float phi=float(i)*2.39996;
    vec2 v=vec2(cos(phi),sin(phi));
    float rad=sqrt((float(i)+.5)/12.);
    if(i<6){
      float dd=d-depthAt(uv+texel*v*(i<3?1.18:3.0));
      occ+=smoothstep(.17,1.29,dd)*(1.-smoothstep(3.7,10.8,dd));
    }
    if(blur>.41){
      c+=colour(uv+texel*v*blur*rad);
      taps+=1.;
    }
    halo+=texture2D(glow,uv+texel*v*(1.+rad*rad*12.)).rgb;
  }
  col=mix(col,c/taps,smoothstep(.41,1.41,blur));
  col*=1.-occ*.041;
  if(lens==0.)col+=vec3(.018,.019,.019)*smoothstep(.15,.51,sun)*(1.-smoothstep(.731,.936,sun));
  halo*=1.-.84*smoothstep(max(98.,filmHeight),max(244.,filmHeight*1.97),d-focus);
  col+=halo*vec3(.037,.028,.016)*(1.26-.59*sun)*bloomGain;
  float ordered=halftone(gl_FragCoord.xy);
  col=mix(col,vec3(dot(col,vec3(.28,.55,.17))),.14-.86*(chromaGain-1.));
  float steps=clamp(floor(toneSteps+.5),12.,56.);
  col=mix(floor(col*steps+ordered+.13)/steps,col,isSky*.67);
  col+=(hash(gl_FragCoord.xy)-.5)*(.044-.022*isSky)*grainGain;
  col*=1.-.24*dot(uv-.5,uv-.5);
  gl_FragColor=vec4(col,1.);
}
