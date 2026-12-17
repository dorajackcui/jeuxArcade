// The blank has a shallow crown, a rolled shoulder and a near-vertical draw
// down to the weld. Units are fractions of the radius including the seam.
uniform bool forming;
uniform vec2 positionTable[96];
uniform vec2 span;
flat out float die;
float formedHeight(vec2 p, float seed) {
  float r2=dot(p,p);
  float a=atan(p.y,p.x+.00003);
  float r=sqrt(r2);
  float radius=r+.009*r2*sin(5.*a+seed)+.006*r2*sin(9.*a-2.*seed);
  float corner=smoothstep(.685,.847,radius);
  float wall=1.-mix(smoothstep(.735,.944,radius),clamp((radius-.758)/.172,0.,1.),.67);
  float roof=.578+.019*sin(seed*3.1)-.050*r2-.023*corner;
  float wave=sin(6.*a+.79*sin(3.*a+seed)+seed+1.45*r);
  float pleat=exp(-19.*wave*wave)*(.012+.014*sin(3.*a+seed));
  float pull=sin(p.x*6.+p.y*9.+seed)*sin(p.x*3.-p.y*5.+seed);
  float grain=.006*pull-pleat*smoothstep(.35,.75,r);
  return (roof+grain)*wall;
}
