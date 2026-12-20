// The same 8 folding ribs form the umbrella and the jellyfish.
// The inner mechanism, distant film strips and lining render before the front glass.
struct Canopy{
    double open=step(5.617,5.99), spring=pulse(5.97,.097), dive=step(6.438,7.625);
    double motor=step(6.475,7.055), endPulse=pulse(9.773,.092);
    double wave=pulse(7.32,.239)+pulse(8.53,.26)+.52*pulse(9.629,.22);
    double relax=pulse(7.81,.30)+pulse(9.064,.33);
    double radius=36+139*open+14*spring-9*dive-33*wave+10*relax;
    double height=217-106*open-6*spring+34*dive+19*wave-5*relax;
    double top=-181+55*open+8*spring-94*dive-14*wave+5*relax+5*sin(5*T);
    double lean=.19+step(5.2,5.55)*(-.36)+.19*open+.068*cos(T*3.35)-.065*wave;
    double turn=.22+step(5.2,5.88)*1.1+T*.18+.7*step(6.52,7.83)+.18*sin(T*2.55);
    X base=X{}.offset(6*dive*sin(3*T),top,0).rz(lean).rx(-.106*open+.238*dive-.072*wave+.04*sin(5*T));
    X shell=base.ry(turn);
    // u counts 45-degree gores. t runs from apex to hem.
    V point(double u,double t,double out=0){
        double a=u*pi/4,side=sin(pi*fract(u)),arch=sin(.5*pi*t);
        double lobe=pow(side,2.);
        double strength=sin(t*pi*.5);
        double dr=lerp(t,arch,.41+.35*open+.24*dive);
        double y=height*lerp(t,.94-.94*cos(t*1.57)+.06*t,open*(.49+.51*dive));
        y-=(19*open+8*(1-open))*pow(t,5)*lobe;
        y+=dive*(6*cos(7*a+5*T)*sq(t)+4.1*sin(4*a-5*T)*sq(t));
        double r=radius*dr*(1+(.12*(1-open)-.051)*lobe+.021*dive*cos(5*a-3*T)*t);
        r+=out*strength+dive*t*3.4*sin(6*a+T*3);
        return {r*cos(a),y-out*(1-strength),r*sin(a)};
    }
    // Round fasteners and strings of nacre. Their hard polygonal highlights contrast
    // with the satin folds of the sheet-music panel and the bands of the wood grip.
    void nacre(X parent,V center,double r,double tint=0){
        if(r<.25)return;
        X x=X{}.pos(parent.at(center)).scale(r);
        V hi={-.34,-.58,.75};
        const int n=9;
        for(int i=0;i<n;i++)for(int k=0;k<5;k++){
            auto q=[&](int a,int b){
                double p=(b/5.-.5)*pi;
                return V{cos(p)*cos(a*tau/n),sin(p),cos(p)*sin(a*tau/n)};
            };
            V a=q(i,k),b=q(i+1,k),c=q(i+1,k+1),d=q(i,k+1);
            V normal=(a+b+c+d).unit();
            double lam=sat(.36+.72*hi.dot(normal));
            V base=mix({97,70,95},{255,241,192},lam);
            V color=base+V{36,47,88}*(.3+.7*sq(normal.y));
            color=mix(color,mix({44,69,141},{177,253,255},lam),tint);
            quad(x,a,b,c,d,lit(color));
        }
        ring(x.offset(-.33,-.42,.90),0,.22,lit({255,250,232},1.3),6);
    }
    void crook(X g){
        // Swept U-shaped wood section with longitudinal streaks and brass ferrules.
        int bands=24;
        auto pos=[&](int j,int m){
            double a=max(0,j)*pi/20, y=min(0,j)*4.;
            double c=cos(a),s=sin(a),b=m*tau/bands;
            double r=j==-10?8.5:j<-7||j>=19||j==-1?10.4:9.1;
            return V{-29+(29+r*cos(b))*c,16+y+(29+r*cos(b))*s,r*sin(b)};
        };
        for(int j=-10;j<20;j++)for(int m=0;m<bands;m++){
            bool collar=j<-7 || (j>=-2 && j<=-1)||j>=18;
            if(collar){
                quad(g,pos(j,m),pos(j+1,m),pos(j+1,m+1),pos(j,m+1),Mat(GOLD,j==-9||j==19?.69:1.31));
            }else{
                double b=(m+.5)*tau/bands;
                double grain=.5+.34*sin(m*2.07+.32*j)+.12*sin(m*3.7-.21*j);
                double l=.4+.56*sat(.66*sin(b)-.29*cos(b)+.22*sin(j*.27));
                V stain=mix({99,37,17},{229,138,66},grain)*l;
                stain=stain+V{100,65,31}*ridge((sin(b-.94+.17*sin(j*.56)))*8);
                quad(g,pos(j,m),pos(j+1,m),pos(j+1,m+1),pos(j,m+1),lit(stain));
            }
        }
        wire(g,{0,-25,0},{0,-27,0},8.8,Mat(GOLD,1.14));
        wire(g,{-58,16,0},{-58,13,0},10.4,Mat(GOLD,1.18),7.5);
        nacre(g,{-58,11,0},7.1);
    }
    // Evaluate embroidery on the folding mesh itself, not in screen space.
    V leaf(double u,double t,double depth=2.4){
        double i=floor(u*4),j=min(5.,floor(t*6));
        double a=u*4-i,b=t*6-j;
        V l=point(i*.25,j/6.,depth),r=point((i+1)*.25,(j+1)/6.,depth);
        if(a>b)return l*(1-a)+point((i+1)*.25,j/6.,depth)*(a-b)+r*b;
        return l*(1-b)+point(i*.25,(j+1)/6.,depth)*(b-a)+r*a;
    }
    void ornaments(){
        double f=1-smooth(6.45,7.23,T);
        if(f<.004)return;
        double size=f*(.52+.48*open);
        for(int gore=0;gore<8;gore++){
            if(sin((gore+.5)*pi/4-turn)<-.22)continue;
            auto at=[&](double a,double b){return leaf(gore+a,b,3.1);};
            int type=gore%4;
            // Five printed lines and ink notes on folded ivory paper.
            if(type==1){
                for(int stave=0;stave<2;stave++){
                    double level=.38+.307*stave;
                    for(int n=0;n<5;n++){
                        double t=level+.035*n;
                        for(int k=0;k<8;k++)
                            wire(shell,at(.056+k*.11,t),at(.166+k*.11,t),.77*size,lit({84,47,41}));
                    }
                    for(int n=0;n<5;n++){
                        double u=.15+.17*n,t=level+.0175*((3*n+1+3*stave)%8);
                        V p=at(u,t);
                        X print=X{}.pos(shell.at(p)).rz(-.31);
                        facet(print,ngon((n%2?3.2:3.8)*size,7),lit({44,23,16}));
                        wire(shell,at(u-.021,t),at(u-.021,t-.125),1.05*size,lit({44,23,16}));
                    }
                }
            }
            // Angular gold seams in the fractured turquoise glass.
            if(type==0){
                V last=at(.44,.07);
                for(int k=1;k<=9;k++){
                    double t=.07+.096*k;
                    double u=.24+.48*rnd(k,53);
                    V p=at(u,t);
                    wire(shell,last,p,1.17*size,lit({243,187,89}));
                    if(k%2==0){
                        double r=k%4?.86:.15;
                        V q=at(r,t-.068);
                        wire(shell,p,q,.95*size,lit({235,199,107}));
                        wire(shell,q,at(r<.5?.03:.97,t+.095),.64*size,lit({255,245,167}));
                    }
                    last=p;
                }
            }
            // Pearl scallops on indigo. Each small bead reflects independently.
            if(type==3){
                for(int line=0;line<2;line++){
                    V prev;
                    for(int k=0;k<=12;k++){
                        double a=(k+.75)/13.5;
                        V p=at(a,.40+.29*line+.16*sin(a*pi));
                        if(k)wire(shell,prev,p,.96*size,GOLD);
                        if(k%2==0)nacre(shell,p,(3.8+1.28*line)*size);
                        prev=p;
                    }
                }
            }
            if(type==2){
                for(int i=0;i<7;i++){
                    double u=.14+.12*i,t=.73+.033*sin(i*1.8);
                    diamond(X{}.pos(shell.at(at(u,t))),3.3*size,lit({255,196,103}));
                }
            }
        }
    }
    void dome(bool near){
        const int M=32,N=6;
        for(int j=0;j<M;j++){
            double u=j*.25,v=(j+1)*.25;
            bool front=sin((u+.125)*pi/4-turn)>0;
            if(front!=near)continue;
            int gore=j/4;
            for(int k=N-1;k>=0;k--){
                double t=(k+1.)/N,s=k/double(N);
                V a=point(u,s),b=point(v,s),c=point(v,t),d=point(u,t);
                double g=(gore%2?.735:1.025)*(j%4==2?1.13:1)*(.8+t*.27);
                Mat m(BELL,g,{},1,(gore*1.4+t*.83));
                if(k==N-1)m.gain*=1.11;
                if(gore==6)m.gain*=1.15;
                double alpha=(front?.84:.73)-dive*(front?.36:.22);
                alpha+=.087*sin(m.rotation*4+T)+.045*(j%2);
                if(!front) m.gain*=.66;
                tri(shell,a,b,c,glass(m,alpha));
                m.gain*=.83+.17*sin(.8*k+j*.72);
                tri(shell,a,c,d,glass(m,alpha));
                // Four physical panels weather away as the living bell draws in.
                double f=1-smooth(6.395,7.354,T);
                if(f>.001){
                    auto cap=[&](V A,V B,V C,int side){
                        double h=.5+.5*sin(j*4.5+side*1.3+k*5.184);
                        Mat finish;
                        double density=1.;
                        switch(gore%4){
                        case 0:
                            finish=lit(mix({4,89,127},{23,221,222},h),.85+.27*side);
                            if(h>.88)finish=lit({135,252,248},.96);
                            density=.80;
                            break;
                        case 1:
                            finish=lit(mix({152,110,75},{247,228,183},j%2?.53:1.),.94+.075*side);
                            break;
                        case 2:
                            finish=lit(mix({104,1,24},{242,24,52},h),.68+.29*side+.23*h);
                            if(side==1 && h>.94)finish=lit({255,105,90});
                            break;
                        default:
                            finish=lit(mix({11,13,35},{36,34,91},j%2?.22:.92),.78+.21*side);
                            break;
                        }
                        // Layer the lacquer just above the bell without shifting screen-space edges.
                        double shrink=1-.22/lens;
                        X cover=shell.scale(shrink);
                        cover.p=shell.p*shrink+V{0,0,.22};
                        tri(cover,A,B,C,glass(finish,f*density*(front?1.:.83)));
                    };
                    cap(a,b,c,0);
                    cap(a,c,d,1);
                }
                V o=point(u,t,1.4),p=point(v,t,1.4);
                if(k==N-1){
                    V e=point(u,t-.032,1.8),f=point(v,t-.032,1.8);
                    quad(shell,o,p,f,e,lit(mix({194,112,28},{182,211,255},dive)));
                    wire(shell,o,p,1.34+1.25*dive,lit(mix({255,208,115},cyan,dive),.9+.23*sin(j+T*3)));
                    if(dive>.01){
                        V l=o+V{0,dive*(8+6*sin(pi*u)),0};
                        V r=p+V{0,dive*(8+6*sin(pi*v)),0};
                        quad(shell,o,p,r,l,glass(Mat(SILK,1.04,{},1,u*4.5),.82));
                        wire(shell,l,r,.87,lit(violet,1.31));
                    }
                }
                if(j%4==0){
                    V e=point(u,s,1.4);
                    wire(shell,e,o,1.78,lit(mix({117,62,25},{138,160,227},dive)));
                    wire(shell,point(u,s,3.1),point(u,t,3.1),.86,lit(mix({252,205,127},cyan,dive),.8+.16*wave));
                }
                if(k==1 && j%4!=0)
                    mark(shell,point(u,s,1),point(v,s,1),2,FOIL);
            }
        }
    }
    void veins(){
        for(int j=0;j<8;j++){
            double depth=sin(j*pi/4-turn);
            V a=point(j,1,2);
            X bead=shell.pos(a);
            nacre(shell,a,4.85,dive*.69);
            if(depth>-.05){
                gleam(bead.at({0,0,4}),mix(cream,cyan,dive)*(.19+.44*dive+.14*cos(j+5*T)),3.2,.49);
                for(int k=0;k<6;k++){
                    double t=.52+.068*k;
                    V p=point(j-.086,t,3.9);
                    diamond(shell.pos(p),1.35+.46*sin(k*2+4*T),k%2?PEARL:GOLD);
                }
            }
            for(int s:{-1,1}){
                double u=j+.47*s;
                double q=step(6.456+.13*cos(j*8.),7.535+.19*sin(j));
                if(q<.005)continue;
                double delta=.096*s;
                V e=point(u,.12,3.3);
                for(int k=1;k<=14;k++){
                    double t=.12+.81*k/14*q;
                    double z=u+delta*floor(k/4.)+.017*sin(7*t+j+T*3);
                    V b=point(z,t,4.1);
                    double bulb=pulse(6.97+.2*j+.054*k,.18)+.62*pulse(8.6+.045*k,.2);
                    V color=mix({101,150,250},{109,252,255},.5+.5*cos(7*t+j));
                    wire(shell,e,b,.75+.37*bulb,lit(color,.54+.7*bulb+.23*dive));
                    if(k%4==2){
                        V tip=point(z-.118*s,t+.076,4.5);
                        wire(shell,b,tip,.64,lit(cyan,.67));
                        diamond(shell.pos(tip),2.1,lit(cyan,.78+bulb));
                    }
                    if(k%3==0)diamond(shell.pos(b),1.45,lit(silver,.94+bulb));
                    if(bulb>.42)gleam(shell.at(b),cyan*.41*bulb,3.5,.09);
                    e=b;
                }
            }
        }
    }
    void mechanics(){
        double h=height;
        double slide=step(6.57,7.24),length=lerp(310.,273.,open);
        length=lerp(length,h*.85,slide);
        X stem=base;
        wire(stem,{0,2,0},{0,length,0},4.75,Mat(GOLD,1.08));
        wire(stem,{1,2,4},{1,length,4},1.14,lit({245,220,152}));
        if(slide<.995){
            X g=stem.offset(0,length-26*(1-slide),0).scale(1-slide);
            crook(g);
        }
        V joint{0,h*(.83-.06*open),0};
        for(int j=0;j<8;j++){
            V p=point(j,.715,-5);
            wire(shell,joint,p,1.24+.9*dive,STEEL);
            wire(shell,p,point(j,1,-2),1.51,STEEL);
        }
        double tip=1-step(6.477,6.93);
        if(tip>.02){
            X post=base.scale(tip);
            wire(post,{}, {0,-19,0},7.8,GOLD,4.1);
            wire(post,{0,-8,0},{0,-18,0},5.3,EMBER,4.5);
            light(post.offset(0,-17,4),3.62,.64+1.44*pulse(5.62,.063),ember,pulse(5.62,.093)*1.2);
            ring(post.offset(0,3,6),0,9,GOLD,10);
        }
        if(open<.94){
            double w=1-step(5.658,5.82);
            double r=radius*.9+1;
            if(w>.01)for(int j=0;j<16;j++){
                auto belt=[&](int a,double y){return V{r*cos(a*tau/16),.71*h+y*w,r*sin(a*tau/16)};};
                quad(shell,belt(j,-10),belt(j+1,-10),belt(j+1,10),belt(j,10),j%3?CASE:STEEL);
                wire(shell,belt(j,-11),belt(j+1,-11),1.2,FOIL);
            }
        }
    }
    void heart(){
        // A cassette hub behind the translucent dome. Its LED splits into a corona.
        double u=motor,z=.34+.085*open+.465*dive;
        double boom=.31*wave+.36*endPulse+.28*pulse(7.68,.11);
        double h=height*(.978-.43*dive);
        X x=base.offset(0,h,5).rz(-lean).scale(z*(1+.17*boom));
        spool(x,-turn+T*2-18*step(6.4,7.72)+3*sin(5*T),.32+.16*u+.3*boom);
        if(motor<.01)return;
        X q=x.offset(0,0,8);
        ring(q,0,30*u,glass(LACQUER,.88),24,2.4);
        for(int j=0;j<10;j++){
            double a=j*tau/10+T*1.46;
            X r=q.rz(a);
            V end{(39+7*sin(4*T+j))*u,0.,3};
            shard(r,{{12,-6,1},end,{12,6,1}},2,Mat(EMBER,.89+boom),GOLD,CASE,.6,5);
            diamond(r.pos(end),2.7,lit(cream));
        }
        ring(q.offset(0,0,6),12*u,22.5*u,Mat(LACQUER,.8),18,2.8);
        ring(q.offset(0,0,9),20*u,23*u,lit(ember,1.12),18,2.8);
        for(int j=0;j<6;j++)facet(q.offset(0,0,9).rz(j*pi/3-T*2).offset(17*u,0),box(5*u,4*u),Mat(GOLD,.92));
        shard(q.offset(0,0,10),ngon(11*u,10),5,lit({255,171,32},1.2+boom),lit(ember),GOLD,1.5,7);
    }
    void trails(){
        if(T<6.31){
            if(T>5.74){
                double q=step(5.74,6.05);
                tape(base,[&](double t){return V{.5+14*t*sin(5*t+4*T),height+118*t*q,7+8*sin(5*t)};},21,8,4,2.);
            }
            return;
        }
        // Each ribbon responds to the bell at its own delay. Farthest strands lead the skirt.
        for(int j=0;j<27;j++){
            double a=j*2.39996+.21*sin(T*.79+j*.155),drift=1.7*T+j*4.;
            bool center=j<5,film=(j<12),strand=j>=17;
            double lag=.065*j+.2*sin(j*12.7);
            double birth=j?6.39+.51*rnd(j,51):5.78;
            double u=j?step(birth,birth+1.13+.77*rnd(j,32)):1;
            if(u<.012)continue;
            double q=step(6.52,7.98);
            double len=289+47*cos(j*2.61)-12*wave;
            if(!center)len*=.64+.33*rnd(j,38);
            if(strand)len*=.86;
            if(j==0)len=lerp(118.,333.,q);
            double start=(center?.18:film?.41:strand?.74:.58);
            double originX=radius*start*cos(a)*motor;
            double originZ=radius*start*sin(a)*motor;
            double amp=(center?.68:1.)*(.60+.24*q);
            auto path=[&](double t){
                double s=t*u,time=T-.53*s;
                double p=2.7*time+drift*.33+lag, f=1.22+sin(j*1.4)*.19;
                double ripple=sin(s*10*f-3.*T+j*.7);
                double arc=sin(s*pi*.83), last=sin(7.8*s+p);
                double x=originX+amp*(sin(a*5)*23*s+(film?16:20)*cos(a)*arc+24*last*arc+21*s*sin(p+2*s)+6*ripple+18*s*sin(2.9*T-6*s));
                double z=originZ+32*sin(p+s*7)*s;
                double y=height*(1-.22*motor)+len*s+9*s*cos(3*T-5*s+j);
                if(!j){
                    x=lerp(.5+14*t*sin(5*t+4*T),x,q);
                    z=lerp(7+8*sin(5*t),z,q);
                }
                return V{x,y,z};
            };
            if(strand){
                V last=path(0);
                for(int k=1;k<=34;k++){
                    V p=path(k/34.);
                    double w=(.63+.51*sin(j)*sin(j))*(1-k/60.);
                    wire(base,last,p,w,lit(mix(violet,cyan,.5+.5*sin(j+T*2+k*.18)),.73+.31*sin(3*T+j)));
                    if((j==17 || j==21 || j==24) && k%3==0){
                        nacre(base,p,(3.94-k*.057)*u,.13+.17*cos(k*.26));
                    }
                    last=p;
                }
                diamond(base.pos(last),2.1,lit(cyan,1.4));
                gleam(base.at(last),cyan*.62,2.1,.25);
            } else {
                double width=center?13.:film?6.5:11.5+3.4*cos(j);
                if(!j)width=8+7*q;
                tape(base,path,43,width,film?8:13,j*3.7+1.18*T,1.07+.23*sin(j+T*2),!film);
                if(u>.55 && q>.16){
                    double loc=fract((T-6.77)*.73+.3*rnd(j)+.34*j);
                    V point=path(loc);
                    double energy=sin(loc*pi)*q;
                    if(energy>.3){
                        V color=j%5==0?ember:cyan;
                        diamond(base.pos(point).offset(0,0,6),1.84*energy,lit(color,1.55));
                        gleam(base.at(point+V{0,0,6}),color*(.68*energy),3.3,.35);
                    }
                }
                if(film && j%3==0 && q>.25){
                    V end=path(1);
                    diamond(base.pos(end),3.,lit(ember));
                    gleam(base.at(end),warm*.58,3,.23);
                }
            }
        }
    }
    void draw(){
        marine=dive;
        emberCenter=project(base.at({0,height*(.978-.43*dive),5}));
        dome(false);
        mechanics();
        trails();
        heart();
        dome(true);
        ornaments();
        veins();
        V core=base.at({0,height*(.978-.43*dive),5});
        core=V{core.x,core.y,0}*((lens-211)/(lens-core.z));
        double f=.48+.33*wave+.23*pulse(7.69,.16)+1.71*endPulse;
        if(motor>.01){
            gleam({core.x,core.y,211},V{195,26,1}*motor*f,20+7*endPulse,.26+endPulse);
            gleam({core.x,core.y,211},V{211,69,11}*motor*f,9,1.4*endPulse);
        }
    }
};
void jelly(){Canopy c;c.draw();}
