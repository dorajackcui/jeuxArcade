#version 300 es
precision highp float;
uniform sampler2D art, sky, grain;
uniform vec2 origin;
uniform float paper, edge, pigment, drift;
uniform int pass;
out vec4 RGBA;
const vec2 size = vec2(720.,960.);
// grain is a seamless noise atlas. Coordinates use the 720-pixel artboard.
vec4 field(vec2 px) { return texture(grain, px/512.)-.5; }
vec3 layers(vec2 p,vec2 offset) {
    vec2 st=p/size;
    vec4 obj=texture(art,st+offset);
    vec3 bg=texture(sky,st).rgb;
    return mix(bg,obj.rgb,obj.a);
}
void main() {
    vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
    if(pass<2){RGBA=vec4(layers(p,vec2(0.)),1.);return;}
    vec4 fine=field(p);
    vec4 medium=field(p*.36);
    vec4 fibres=field(p*vec2(.62,.155)+11.);
    vec4 clouds=field(p*.055);
    vec2 bend=(fine.rg*.73+medium.ba*1.22+clouds.gr*1.50+fibres.ga*.43)*edge;
    vec2 q=p+bend;
    vec2 pull=drift*vec2(.48+.38*clouds.r,-.15+.2*medium.b);
    // Registration is restricted to a fraction of a pixel at the default scale.
    vec3 c=layers(q,vec2(0.));
    vec3 left=layers(q-pull*1.6,vec2(0.)),right=layers(q+pull*1.6,vec2(0.));
    vec3 f=layers(q+vec2(.02,.72),vec2(0.)),b=layers(q-vec2(.02,.72),vec2(0.));
    c=mix(c,(left+right+f+b)*.25,.57);
    c.r=mix(c.r,right.r,.27);
    c.b=mix(c.b,left.b,.25);
    if(pass==2){RGBA=vec4(c,1.);return;}
    float value=dot(c,vec3(.26,.62,.12));
    // Fibres are pinned to the print bed. No random per-frame clock.
    float pulp=(fine.r+.55*fine.a+.83*fibres.b+.75*medium.g+.53*clouds.b);
    float tooth=.38*field(p*vec2(.086,.57)).r+.72*field(p*vec2(.30,.79)).g;
    vec2 uv=p-origin;
    vec4 mott=field(uv*.058+205.);
    vec4 bits=field(uv*.42+35.);
    float plate=texture(art,q/size).a;
    // Ink pickup is spatially correlated and stays in the moving art plane.
    float printNoise=.52*mott.r+.48*bits.b+.28*field(uv*.025).r;
    float dens=plate*printNoise+(1.-plate)*(.47*clouds.a+.53*medium.r);
    float variation=pigment*(dens*.119+(fine.g+.47*fine.b)*.064);
    c*=1.+variation;
    c+=paper*(pulp*.052+tooth*.056)*(.50+.50*smoothstep(.012,.32,value));
    float toner=smoothstep(.47,.95,clouds.a+.47*medium.r+.43*fibres.g+.24*field(p*.016).a);
    c+=paper*vec3(.078,.074,.065)*toner*(1.-value);
    float holes=smoothstep(.82,1.17,fine.g+.76*medium.a+.65*fibres.g);
    c=mix(c,vec3(.92,.78,.58),holes*.34*pigment);
    c*=1.-pigment*.18*smoothstep(.73,1.,fine.a-medium.b*.9-fine.r*.45);
    RGBA=vec4(clamp(c*vec3(.966,.97,.954),0.,1.),1.);
}
