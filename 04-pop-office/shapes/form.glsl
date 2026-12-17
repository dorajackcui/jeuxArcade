      die=0.;
      if(forming){
        float slot=baking ? (peeking ? push.x : mod(cell.x-.5,5.)) : index;
        die=slot*2.093+1.431*sin(slot*7.07+.27);
        float a=atan(q.y,q.x+.00003);
        float strain=.009*sin(3.*a+die)+.012*sin(2.*a-1.7*die)
                     +.004*cos(5.*a+2.3*die)+.002*sin(12.*a+.87*die);
        xy=q*(1.+strain*length(q))+.53*(xy-q);
        float h=formedHeight(q,die);
        float e=.008;
        vec2 ex=vec2(e,0.),ey=ex.yx;
        vec2 slope=vec2(formedHeight(q-ex,die)-formedHeight(q+ex,die),
                        formedHeight(q-ey,die)-formedHeight(q+ey,die))/(2.*e);
        float base=.86*air*(1.+.16*recoil)*z*(1.-dent*z5);
        height=(height-base)*.63+h*air*(1.+.095*recoil)*(1.-dent*z5);
        slope*=1.-dent*z5;
        slope-=5.*h*q*dent*z*z*z;
        slope-=1.32*force*(q+4.55*pad*z*z);
        normal=mix(normal,vec3(slope,1.),smoothstep(.18,.91,air));
        radius=.467;
      }
