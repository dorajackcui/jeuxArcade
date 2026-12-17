    // A heat-sealed pocket viewed from above. The outer weld stays flat.
    // The window reflection is pinched into broken facets at the shoulders.
    float bell(float x,float k) { return exp(-k*x*x); }
    vec4 airFilm(float rough,float speck) {
      float t=clamp(pressure,0.,1.);
      float pull=pressure*exp(-3.3*dot(pad,pad));
      float rising=smoothstep(.02,.95,air);
      float r=length(uv);
      vec2 p=uv + (1.-r*r)*(.89*pull*pad+vec2(.041,-.118)*pressure);
      float view=offset.x*9.+offset.y*4.;
      float lit=.42+.58*exposure;
      vec3 white=mix(vec3(1.,.999,.91),vec3(1.,.901,.89),dusk);

      // Short flat spots, where the plastic shrank around the hot stamp.
      float f=max(abs(uv.y),max(abs(dot(uv,vec2(.866,.5))),abs(dot(uv,vec2(.866,-.5)))));
      float bend=.014*sin(8.*uv.y+view)*sin(4.*uv.x-view)+.012*cos(7.*uv.x+4.*uv.y);
      float weld=max(r-.984,f-.958) + bend+.023*rough;
      float extent=1.-smoothstep(-.009,.017,weld);
      vec2 axis=mix(vec2(.64,.768),vec2(.566,.824),dusk);
      vec2 sides=vec2(axis.y,-axis.x);
      float x=dot(p,sides);
      float y=dot(p,axis);
      float cut=abs(x-.30-.10*view);
      float glass=y+.24*x*x-.11*cut + .076*abs(x+.16)+.085*offset.x;
      float crimp=smoothstep(.44,.98,r);
      float fold=crimp*(.085*sin(10.*x+6.*y+view)+.058*sin(15.*y-4.*x-view));
      float u=x+.17*fold+1.21*offset.x+.31*pull*pad.x;
      float v=glass-.26*offset.y+.5*fold+.03*rough;

      // A broad, nearly flat span of colour, light in the centre.
      float turn=smoothstep(.04,.59,v);
      float field=.94-.227*smoothstep(-.33,.146,v)-.5*turn;
      vec3 dye=mix(mid,light,field+.054*lit);
      dye=mix(dye,mid,.27*(1.-exposure));
      float alpha=.263+.183*dusk+.48*smoothstep(.362,.837,r);
      float paneLight=(1.-smoothstep(-.561,-.03,v))*(1.-smoothstep(.67,.96,r));
      alpha+=.363*paneLight*(1.-.66*smoothstep(.61,.97,r));
      dye=mix(dye,light,.51*paneLight);
      float wall=smoothstep(-.143,-.013,weld-.362*fold);
      float farSide=smoothstep(-.5,.63,y+.32*x*x);
      float shade=wall*(.71+.26*farSide);
      dye=mix(dye,mix(mid,dark,.58+.37*farSide),shade);
      alpha=mix(alpha,.933,shade);

      // A broken trapezoid of sun, torn to a point at the left shoulder.
      float edgeA=v-.232*u-.29*u*u-.075*view+.084*abs(u+.462);
      float broad=smoothstep(-.679,-.641,edgeA)*(1.-smoothstep(-.107,-.062,edgeA));
      float split=smoothstep(.008,.036,abs(u+.121-.10*v+.04*view));
      float upper=1.-smoothstep(-.417,-.371,v-.04*u-.29*abs(u+.286)+.037*view);
      float glint=smoothstep(-.675,-.586,v-.12*u-.15*abs(u+.31));
      float edgeB=1.-smoothstep(.195,.228,u-.12*v);
      float pane=split*upper*glint*edgeB;
      float sky=bell(v+.51,16.);
      float flash=bell(v+.47+.19*u,92.)*bell(u+.13,4.4);
      float ray=1.-smoothstep(.008,.043,abs(edgeA+.536-.36*fold)+.05*abs(u+.28));
      float blade=bell(v+.57,117.)*bell(u-.213,43.);
      float key=lit*(.171*broad+.43*pane+.32*flash*split+.087*sky*edgeB+.77*ray*sky*split+.56*blade);
      key=min(key,1.)*(1.-smoothstep(-.121,-.03,weld+.22*fold));
      dye=mix(dye,white,key);
      alpha+=key*(1.-alpha);
      // Dark folded shoulder above the transmitted light.
      float lower=smoothstep(.198,.318,v+.29*rough+.227*x*x-.108*abs(x+.23))*bell(v-.32,8.);
      dye=mix(dye,mid,.615*lower);
      alpha+=.56*lower*(1.-alpha);

      // Light returned through the clear film and concentrated below.
      float caustic=v+.284*x*x-.588+.077*t-.17*fold+.07*abs(x-.44);
      float beam=bell(caustic,33.)*bell(x-.04,1.76);
      float pool=bell(caustic-.132,903.)*bell(x-.02,3.);
      vec3 glow=mix(light,white,.521);
      float fire=clamp((.71*beam+.934*pool)*lit*rising,0.,1.);
      dye=mix(dye,glow,fire);
      alpha+=fire*(1.-alpha)*.94;

      // Specular islands along the seam. Alternate short white cuts with
      // clear stretches so there is no continuous outline.
      float d=weld+.037+.237*fold;
      float bits=bell(x+.65,24.)+bell(x-.275,28.)+bell(x-.916,30.);
      float edge=smoothstep(-.26,.32,y+.35*x*x);
      float clusters=mix(.12+.82*bits,1.17*bits,edge);
      float shard=smoothstep(.041,.095,abs(fold)+.024*rough);
      float shine=(1.-smoothstep(.006,.048,abs(d)+.061*rough))*(.49+.56*shard)*clusters;
      float streak=bell(v+.743,312.)*bell(u+.52,19.);
      float lap=1.-smoothstep(.012,.043,abs(weld+.11+.158*v-.56*fold));
      lap*=bell(v-.42,16.)*smoothstep(.403,.827,u);
      float dash=bell(weld+.113-.56*fold,1670.)*bell(y-.481,26.)*smoothstep(.62,.89,-u);
      float flare=bell(v+.82-.18*u-.37*fold,593.)*bell(u-.18,32.);
      float gloss=clamp(lit*(1.05*shine+1.03*streak+.78*lap+.98*dash+.77*flare),0.,1.);
      dye=mix(dye,white,gloss);
      alpha+=gloss*(1.-alpha);
      dye=mix(dye,mid,.54*max(0.,pull));
      float rim=bell(length(pad)-.44,184.)*smoothstep(-.04,.31,y)*t;
      dye=mix(dye,white,.67*rim);
      return vec4(clamp(dye+.03*speck,0.,1.),extent*clamp(alpha,0.,1.));
    }
