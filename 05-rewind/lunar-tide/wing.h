#pragma once
// Coordinates in this file are the print coordinates of specimens.png.
// All motion is composed around the creases or anatomical joints.
inline void wing(Frame& fr, double t){
    using Cut=vector<V>;
    if(t<2.36 || t>=4.717)return;
    if(t<3.4){
        double loose=1.-smooth(2.36,2.552,t);
        double close=smooth(3.076,3.385,t);
        double turn=smooth(3.106,3.388,t);
        double hit=pulse(t,2.554,.051);
        double sweep=1.-close;
        double beat=(t-2.566)*14.6;
        double gain=.916+.032*hit-.10*close-.221*loose;
        V position(360+(23.-60.*smooth(2.49,3.13,t))*sweep,
                   470+(13*sin(beat*.58+.21)+7*loose)*sweep,0);
        // A quarter turn in the picture plane and a roll about the keel.
        // The nose becomes the cap of the vertical folded spindle.
        auto world=[&](V p){
            p=p-V(937,315,0);
            p=rx(p,.085*cos(beat)*sweep+1.398*close);
            p=ry(p,.102*sin(beat-.8)*sweep+.09*close);
            return position+rz(p,(.046*sin(beat*.85)-.053-.18*loose)*sweep+
                               1.558*turn)*gain;
        };
        // The crease which stops at the nape is a continuous living hinge,
        // including on the first frame. No separate floating eye or jaw.
        auto hull=[&](double u,double v){
            double r=clamp01(1.-fabs(v-309.)/56.);
            double h=17.*r*clamp01(1.-fabs(u-737.)/222.);
            h+=8*pulse(u,671.4,10.)*pulse(v,303.,10.);
            V q(u,v,h);
            if(u<716){
                const V neck(716,310,0);
                q=neck+ry(q-neck,-.625*loose-.038*sin(beat)*sweep);
            }
            return world(q);
        };
        const Cut spine={{620,240},{726,240},{730,273},{905,279},{961,291},
                         {952,357},{818,363},{761,359},{730,353},{730,366},{620,366}};
        fr.mesh(1,620,240,962,368,5,spine,hull,1.04);
        // The fans have independent flight phases, a folded edge and a
        // shallow alternating mountain/valley relief radiating from the pin.
        const Cut upper={{720,40},{1008,40},{1008,103},{949,250},{911,282},
                         {895,284},{717,277},{726,249}};
        const Cut lower={{721,336},{756,350},{809,360},{914,388},{914,553},
                         {718,553},{725,362}};
        for(int sign:{-1,1}){
            bool top=sign<0;
            double open=1.-smooth(top?2.365:2.387,top?2.516:2.557,t);
            V pin=top?V(717,277,7):V(722,338,9);
            double slope=top?.037:.264;
            double spread=(.32+.498*sin(beat+(top?.17:-.55))-.18*hit);
            double angle=-sign*(spread-.995*open)*sweep;
            auto fin=[&](double u,double v){
                V a=rz(V(u-pin.x,v-pin.y,0),-slope);
                double len=hypot(a.x,a.y);
                double relief=asin(.995*cos(atan2(a.y,a.x)*(top?32.:30.)+.4));
                a.z=std::min(1.,fabs(a.y)/30.)*len*.018*relief;
                a=rx(a,angle);
                a=rz(a,slope+sign*(.27*open+.025*cos(beat-.44))*sweep);
                V gap=V(top?29.:-17.,sign*74.,top?-81.:76.)*open;
                return world(pin+a+gap);
            };
            if(top)fr.mesh(1,712,39,1009,286,7,upper,fin,1.08);
            else fr.mesh(1,716,331,917,554,7,lower,fin,1.1);
        }
        // The two tails meet at the same pivot. Each has a chain of three
        // creases, the outer lobes following the stroke with increasing lag.
        const Cut caudalTop={{941,322},{944,292},{962,272},{988,225},{1013,92},
                     {1210,56},{1253,57},{1253,270},{1082,300},{1060,303}};
        const Cut caudalBottom={{942,319},{1060,300},{1093,301},{1253,262},
                     {1253,570},{931,570},{931,335}};
        for(int sign:{-1,1}){
            bool top=sign<0;
            double fly=1.-smooth(top?2.373:2.393,top?2.535:2.558,t);
            double phase=beat-.75+.164*sign;
            auto tail=[&](double u,double v){
                V a(u-944.,v-320.,0);
                double radius=hypot(a.x,a.y);
                a.z=.042*radius*sin(atan2(a.y,a.x)*18.)*sweep;
                // Work from the free end back to the caudal peduncle.
                for(int k=2;k>=0;k--){
                    double joint=k*104.;
                    if(u-944.<joint)continue;
                    V pin(joint,0,0);
                    double yaw=(k==0?.325:.207)*sin(phase-k*.94);
                    a=pin+ry(a-pin,(yaw+.13*sign*fly)*sweep);
                }
                double fold=.16+.227*cos(phase+.26)+.61*fly;
                a=rx(a,-sign*fold*sweep);
                a=rz(a,(sign*.28*fly+.072*sin(phase))*sweep);
                return world(V(944,320,4)+a+V(49.,sign*38.,sign*57.)*fly);
            };
            fr.mesh(1,930,top?55:260,1253,top?326:572,8,
                    top?caudalTop:caudalBottom,tail,1.074);
        }
        fr.glint(hull(666.7,298.),8.,V(255,232,209),.82*hit+.33*pulse(t,2.917,.042));
        return;
    }

    // A velvet moth. The front and back wings articulate from either side
    // of the pearl spine; the posterior wing is tucked behind the forewing.
    const double rise=smooth(3.4,3.584,t);
    const double lock=pulse(t,3.581,.072);
    const double lift=pulse(t,3.903,.14)+.57*pulse(t,4.363,.14);
    const double freeTime=t-3.58;
    const double phi=freeTime*9.2;
    const double bob=sin(7.4*freeTime);
    auto moth=[&](V p){
        p=p-V(315,914,0);
        p=rx(p,.045*bob-.10*lift);
        p=ry(p,.073*sin(phi)*rise);
        p=rz(p,.023*sin(5.7*freeTime)*rise+.015*(1.-rise));
        return V(360.+6.*sin(phi*.43)*rise,
                 470.+rise*(8.*bob-15.*lift),0.)+
               p*(.815+.016*lock+.018*sin(4.65*freeTime)*rise);
    };
    for(int sign:{-1,1}){
        auto uv=[&](double a,double y){return V(315+sign*a,y,0);};
        const Cut feeler={uv(.5,632),uv(125,632),uv(124,687),
                           uv(74,704),uv(25,726),uv(.5,738)};
        double splay=(1.-rise)*1.14+.14*sin(phi+sign*.28)+.20*lift;
        auto antenna=[&](double u,double v){
            V root(315.+sign*4.7,735.,9.);
            V p=V(u,v,9)-root;
            p=ry(p,sign*splay);
            p=rz(p,sign*(.071*sin(phi+.78)+.11*lift-.27*(1.-rise)));
            return moth(root+p);
        };
        fr.mesh(2,sign<0?187:314,631,sign<0?316:443,742,5,feeler,antenna,1.18);

        const Cut upper={uv(24.,751),uv(73.,711),uv(122.,675),uv(314.,649),
             uv(314.,888),uv(222.,876),uv(206.,895),uv(185.,893),
             uv(157.,881),uv(123.,849),uv(84.,822),uv(26.,797)};
        const Cut lower={uv(21.,782),uv(106.,806),uv(221.,867),
             uv(227.,1022),uv(147.,1207),uv(9.,1207),uv(10.,894),uv(18.,833)};
        for(bool front:{false,true}){
            double dt=front?0.:.044;
            double opened=smooth(3.4+dt*.34,3.584+dt,t);
            double beat=.97*pulse(t,3.907+dt,.114)+.667*pulse(t,4.36+dt,.12);
            double angle=(front?1.495:1.421)*(1.-opened)+
                         opened*(.086+.045*sin(phi+.25)+beat-.21*pulse(t,3.61+dt,.063));
            double arc=(front?-.087:.038)*opened*beat;
            double spindle=front?19.:14.;
            V pin(315.+sign*spindle,front?790.:817.,front?5.:-10.);
            auto panel=[&](double u,double v){
                V p=V(u,v,pin.z)-pin;
                double d=sign*p.x;
                double span=clamp01(d/294.);
                double r=atan2(p.y,d);
                // The ribbed velvet bows over the spars, with a rolled hem.
                p.z=(16.*sin(PI*span)+span*3.2*sin(18*r)+
                     4.8*sin(5*r)*sin(PI*span))*opened;
                if(!front && p.y>172.){
                    V h(0,172,0);
                    p=h+rx(p-h,.25*opened*sin(phi-1.13+sign*.18));
                    if(p.y>256.){
                        V q(0,256,0);
                        p=q+rx(p-q,.22*opened*sin(phi-2.17+sign*.18));
                    }
                }
                p=rz(p,sign*arc);
                p=ry(p,sign*angle);
                return moth(pin+p);
            };
            if(front)fr.mesh(2,sign<0?0:320,643,sign<0?310:629,902,8,upper,panel,1.13);
            else fr.mesh(2,sign<0?84:320,777,sign<0?310:545,1209,8,lower,panel,1.105);
        }
    }
    // Each pearl has its own convex cap. The glints travel with the brooch.
    const double bead[][2]={{766,24},{811,22},{851,19},{884,17},{911,13},{932,9}};
    const Cut center={{307,722},{322,722},{342,737},{341,790},{338,834},
                      {335,869},{331,896},{327,925},{326,950},{304,950},
                      {302,919},{299,898},{294,867},{292,831},{288,789},{287,738}};
    auto breast=[&](double u,double v){
        double z=12;
        for(auto& pearl:bead){
            double y=pearl[0],r=pearl[1];
            double a=r*r-(u-315.)*(u-315.)-(v-y)*(v-y);
            if(a>0)z+=sqrt(a)*.60;
        }
        return moth(V(u,v,z));
    };
    fr.mesh(3,285,720,345,952,4,center,breast,1.015);
    const double cues[]={3.845,4.032,4.158};
    for(int i=0;i<3;i++){
        double intensity=pulse(t,cues[i],.040);
        auto& b=bead[2*i];
        fr.glint(breast(315.-.27*b[1],b[0]-.39*b[1]),22.-3*i,
                 V(255,239,201),1.34*intensity);
    }
}
