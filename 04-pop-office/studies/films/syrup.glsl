    float lens(float u,float k) { return exp(-k*u*u); }

    // Pinch the reflection field in place. The footprint stays fixed when
    // the soft centre is pressed, while the pool of light slides inwards.
    vec4 airFilm(float rough,float speck) {
      float r=length(uv), r2=dot(uv,uv);
      float drop=pressure*exp(-3.65*dot(pad,pad));
      float lift=smoothstep(.04,.94,air);
      vec2 p=uv+(1.-r2)*(.84*drop*pad+vec2(0.,.045*lift-.10*pressure));
      vec2 key=mix(vec2(.318,.948),vec2(.509,.859),dusk);
      vec2 tangent=vec2(key.y,-key.x);
      float x=dot(p,tangent), y=dot(p,key);
      float lit=.61+.39*exposure;
      vec3 white=mix(vec3(1.,1.,.95),vec3(1.,.928,.88),dusk);
      float cool=smoothstep(.0,.54,light.g-light.r);
      float hot=smoothstep(.049,.44,light.r-light.b);

      // Looking through the crown, saturated dye thickens on the far
      // wall of the lens. The base catches a broad spill of refracted light.
      float field=y+.39*x*x-.07*x;
      float edge=smoothstep(.751,1.003,r);
      float spill=smoothstep(-.21,.63,field);
      vec3 core=mix(mid,dark,.35);
      core=mix(core,vec3(-.025,.263,.53),cool*.78);
      core=mix(core,vec3(.823,.154,.306),hot*.72);
      vec3 syrup=mix(dark,core,.76+.24*smoothstep(-.62,.08,field));
      vec3 tint=light+.29*(light-mid);
      tint.r-=.31*cool;
      tint.b+=.19*cool;
      syrup=mix(syrup,mid,.75*smoothstep(-.45,.32,field));
      syrup=mix(syrup,tint,.98*spill);
      syrup=mix(syrup,dark,.85*edge);
      syrup*=.72+lit*.28;
      float alpha=.971-.345*lens(r,4.2);

      // Fold a bright bow of focused transmission under the gel.
      float curve=y+.62*x*x-.09*x-.67+.105*pressure+.37*offset.x;
      float crossGlow=y+1.09*x*x+.12*x-.737+.058*pressure-.29*offset.x;
      float cutoff=1.-smoothstep(.78,.96,r);
      float glow=lit*cutoff*(.53+.47*lift);
      float pool=lens(curve,12.)*lens(x-.03,1.9);
      float ribbon=lens(curve+.062,89.)*lens(x-.14,4.);
      float arc=lens(curve+.025,637.)*lens(x+.02,3.);
      float twin=lens(crossGlow+.078,187.)*lens(x+.05,3.);
      vec3 honey=mix(tint,white,.36);
      honey=mix(honey,vec3(.539,1.,.50),.98*cool);
      honey=mix(honey,vec3(1.,.849,.49),.78*hot);
      syrup=mix(syrup,honey,1.064*glow*pool);
      syrup=mix(syrup,white,glow*(.62*ribbon+.38*arc+.309*twin));
      float shell=dot(uv,key);
      syrup=mix(syrup,tint,.84*lens(r-.903,196.)*smoothstep(.04,.81,-shell));
      syrup+=.36*light*lens(r-.949,1550.)*smoothstep(.05,.83,shell);
      syrup+=light*lit*0.32*lens(r-.832,835.)*lens(shell+.29,7.)*smoothstep(.28,.61,-x);

      // Reflected soft box, pin light and a short counter-reflection.
      vec2 w=p-offset+.45*drop*pad;
      float a=dot(w,vec2(.78,-.626))+.074;
      float b=dot(w,vec2(.626,.78))+.595-.69*a*a;
      float c=a+.076;
      float blob=c*c*6.85+b*b*47.*(1.+.71*c);
      float shine=(1.-smoothstep(.59,1.13,blob+.11*rough))*(.22+.78*smoothstep(-.073,.069,-b+.206*c));
      float dotLight=1.-smoothstep(.037,.083,length(vec2(a-.399,b-.011)));
      float side=lens(r-.845,889.)*lens(y+.03,16.)*smoothstep(.15,.78,x);
      float tintLight=lens(b+.029,9.)*lens(c,1.57);
      float band=dot(w,vec2(.565,.825))+.253-.237*a*a;
      float pane=(1.-smoothstep(-.055,.018,band+.132*rough))*lens(a,1.7);
      float lightness=(.54+.46*exposure)*(.98-.09*dusk);
      float curl=lens(r-.937,1770.)*lens(x+.41,4.)*smoothstep(.25,.7,-shell);
      float glint=lens(x-.386,229.)*lens(curve-.087,509.);
      float sparkle=1.-smoothstep(.012,.042,length(vec2(a-.296,b+.091)));
      float sheen=lens(r-.801,1184.)*lens(x+.365,8.)*smoothstep(.05,.56,shell);
      float spec=(shine+dotLight+.86*sparkle+.72*sheen+.76*curl+.721*glint+.18*tintLight+.78*side+.21*pane)*lightness;
      spec=clamp(spec,0.,1.);
      syrup=mix(syrup,white,spec);
      alpha+=spec*(1.-alpha);
      syrup=mix(syrup,dark,.61*max(0.,drop));
      float dent=lens(dot(pad,pad)-.18,152.)*smoothstep(.065,.405,dot(pad,key));
      syrup=mix(syrup,honey,.7*clamp(pressure,0.,1.)*dent);
      syrup+=.032*speck;
      return vec4(clamp(syrup,0.,1.),clamp(alpha,0.,1.));
    }
