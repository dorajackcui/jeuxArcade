#include "raster.h"
// All objects are built from geometry. No bitmaps or frame textures are used.
Mat dim(Finish t,double f){return {t,f};}
void eye(X x,double on,double flash=0){
    shard(x,ngon(24.5,20),5,CASE,STEEL,CASE,1.5);
    ring(x.offset(0,0,.1),19,23,AZURE,20,2);
    ring(x.offset(0,0,2.2),17.6,19,GOLD,20,0);
    ring(x.offset(0,0,2.2),13,17.6,BOARD,20,-2);
    for(int i=0;i<12;i++){
        X j=x.rz(i*pi/6).offset(21,0,2.4);
        facet(j,box(2.5,1.5),i%3==0?PEARL:STEEL);
    }
    X iris=x.offset(0,0,1);
    shard(iris,ngon(12.5,12),1,on>.02?Mat(HOT,on*.75):Mat(LACQUER,.64),LACQUER,INK,.4,4);
    if(on>.02){
        facet(iris.offset(0,0,5.1).rz(pi*.25),box(7,7),Mat(HOT,on*1.1));
        gleam(iris.at({0,0,5.5}),V{193,58,7}*(.96*on),14+4*flash,.48*flash);
        gleam(iris.at({0,0,5.6}),V{248,144,39}*(.55*on),4,.45*flash);
    }
}
void pinRow(X x,int count,double spacing,double length,double width){
    for(int i=0;i<count;i++){
        X q=x.offset(spacing*(i-.5*(count-1)),0,.65);
        block(q,width,length,1,GOLD,dim(GOLD,.76),.35);
        facet(q.offset(-.12*width,-.08*length,.2),box(.28*width,length*.73),dim(PEARL,.9));
    }
}
void cable(X x,double len,double wave){
    double z=0;
    V a{},b{};
    double ww=14;
    int n=13;
    for(int i=0;i<n;i++){
        double u=double(i+1)/n;
        double L=len/n;
        double lag=2.8*T-3*u;
        double dx=.28+.49*sin(-2.7+u*9.5+.46*wave*sin(lag))+.27*sin(lag)*wave;
        z+=.67*L*cos(8*u+wave*sin(lag));
        V c=b+V{L*dx,L*sqrt(max(.02,1-.57*dx*dx)),z-b.z};
        double w=ww*(1-u*.35);
        double h=i==0?ww:ww*(1-(u-1./n)*.35);
        V p=V{h*.5,0,sin((u-1./n)*9)*2},q=V{w*.5,0,sin(u*9)*2};
        if(i==0)p={ww*.5,0,0};
        for(int j=0;j<7;j++){
            double r=2*j/7.-1,s=r+2./7;
            quad(x,b+p*r,b+p*s,c+q*s,c+q*r,(j==0||j==6)?Mat(STEEL,.7):j%2==0?Mat(AZURE,.54):Mat(STEEL,.54));
        }
        a=b;b=c;
    }
    X end=x.pos(b).rz(-atan2(b.x-a.x,b.y-a.y));
    block(end,11,13,2,BOARD,STEEL,.6);
    pinRow(end.offset(0,1,0),3,3,10,2.1);
}
void hind(X x,double phase){
    cable(x.offset(31,38,-3),123+53*phase,.68*phase);
    Poly p={{0,0},{75,-3},{114,51},{83,84},{30,57}};
    shard(x,p,7,dim(BOARD,.88),dim(AZURE,.75),BOARD,1.2,8);
    shard(x.offset(0,0,5),{{0,2},{63,8},{111,51},{83,81}},3,dim(AZURE,.85),dim(AZURE,1.36),CASE,1.3,8);
    shard(x.offset(0,0,5),{{1,7},{77,81},{27,62}},3,dim(BOARD,1.3),STEEL,CASE,.8,4);
    for(int i=0;i<4;i++){
        X q=x.offset(84+6*i,70-6*i,10).rz(-.76);
        facet(q,box(3,5),i==0?GOLD:dim(STEEL,.75));
    }
}
// Each forewing is an annulus cut into an asymmetric fan of CD shards.
void fore(X x,double light,double flash,double lift){
    V center{81,-9,0};
    Poly edge={{1,-22,0},{73,-62,-4},{128,-67,2},{191,-49,0},{181,-16,4},{149,35,3},
               {119,68,0},{62,36,1},{1,21,1}};
    for(int i=0;i<9;i++){
        V a=edge[i],b=edge[(i+1)%9];
        V l=center+(a-center).unit()*23,r=center+(b-center).unit()*23;
        l.z=r.z=0;
        double seam=(i==0||i==2||i==6||i==8)?.026:.005;
        double d=(i%3==0?3:-1)+lift*(i%2?1.4:-1.4);
        V n=mix(a,b,seam),m=mix(b,a,seam);
        Mat foil{DISC,(i==8?.57:(i%2?.81:.94)),center,.94};
        shard(x.offset(0,0,d),{mix(l,r,seam),n,m,mix(r,l,seam)},5,foil,dim(STEEL,.92),BOARD,.85,(i%2?1.4:3));
    }
    shard(x.offset(0,0,4),{{1,-25},{88,-73},{137,-75},{190,-53},{129,-70},{74,-65}},5,STEEL,PEARL,BOARD,.8);
    shard(x.offset(0,0,4),{{0,-25},{77,-65},{54,-44},{0,-10}},6,Mat(DISC,.91,center),dim(STEEL,1.1),BOARD,1,2);
    shard(x.offset(0,0,3),{{133,-70},{194,-52},{189,-44},{178,-49}},6,STEEL,STEEL,BOARD,1,2);
    eye(x.pos(center).offset(0,0,6),light,flash);
    gleam(x.at({132,-75,6}),V{147,190,255}*pulse(8.86,.13),3,1.8);
}
void feeler(X x,double open){
    V a{6,-68,4};
    double curve=.21*sin(T*3.7);
    for(int k=0;k<5;k++){
        double angle=.09+.032*k+.32*(k>=2)+open*(.17*k+.055*sin(5*T-k))+curve*(k/6.);
        V b=a+V{sin(angle)*17,-cos(angle)*17,cos(k*1.4)*5};
        wire(x,a,b,1.38-.09*k,k==1?dim(AZURE,1.5):STEEL,1.23-.1*k);
        if(k==4){
            wire(x,b,b+(b-a)*.44,1.4,GOLD,.68);
            gleam(x.at(b),V{185,111,44}*pulse(8.4,.23),3,.4);
        }
        a=b;
    }
}
void thorax(X x,double u){
    for(int i=0;i<4;i++){
        X p=x.offset(0,21+10*i,-i*1.6);
        block(p,27-i*3,15,13,BOARD,dim(AZURE,1.25),1.6,3);
        facet(p.offset(0,3,.4),box(19-3*i,1.6),i==3?GOLD:STEEL);
    }
    block(x.offset(0,-58,2),31,27,20,AZURE,STEEL,2,5);
    block(x.offset(0,-14,4),45,87,22,BOARD,AZURE,2,4);
    block(x.offset(0,-14,7),38,80,8,dim(AZURE,.74),dim(AZURE,1.37),1.7,4);
    block(x.offset(0,-14,8),31,68,2,BOARD,CASE,1.5,2);
    X led=x.offset(0,-24,10);
    block(led,12,12,3,CASE,STEEL,1);
    block(led.offset(0,0,1),6,6,1,Mat(HOT,u),LACQUER,.45);
    gleam(led.at({0,0,2}),V{248,76,1}*(.42+.57*u+.58*pulse(9.74,.104)),6.7,.24+u*.28+pulse(9.74,.109));
    pinRow(x.offset(0,23,8),7,4.4,12,3.3);
    for(int s:{-1,1}){
        X f=x.stretch(s,1);
        for(int i=0;i<3;i++)facet(f.offset(10-i*4,5,9),box(1,5+4*i),dim(STEEL,.52));
        block(f.offset(21,-13,3),6,43,10,dim(AZURE,.72),STEEL,.7);
        wire(f,{8,-57,6},{8,-66,6},2.1,dim(STEEL,.87));
    }
}
void moth(){
    double start=step(5.54,6.28);
    double opening=.18*step(6.10,6.62)+.82*step(6.61,7.64);
    double flap=.47*pulse(7.88,.18)+.28*pulse(8.44,.22)+.34*pulse(9.33,.29);
    double hover=sin(T*3.45);
    double roll=.085*(1-opening)*sin(5*T)+.024*hover;
    double turn=(1-start)*2.92+.075*sin(4.4*T)*(1-opening)+.065*hover;
    double size=.91+.055*opening+.05*pulse(7.54,.3)+.028*step(8.46,10);
    X x=X{}.offset(0,43-54*opening+5*hover,0).rz(roll).ry(turn).rx(-.03+.11*cos(4*T)).scale(size);
    double u=step(7.53,7.83)*(.72+.11*sin(7*T))+.32*pulse(7.83,.14);
    thorax(x.offset(0,0,14),.26+.74*step(6.04,6.5));
    for(int s:{-1,1}){
        X f=x.stretch(s,1);
        feeler(f.offset(0,0,12),opening);
        double o=.14*step(6.04,6.56)+.86*step(6.39,7.52);
        hind(f.offset(11,-15,-7).ry((1-o)*1.22+.14+flap*.74).rz(.83*(1-o)+.12*sin(4*T)),o);
        X w=f.offset(17,-24,1).ry(1.26*(1-opening)+.115+flap+.025*s*hover).rz(-1.26*(1-opening)+.028*hover);
        fore(w,u,pulse(7.85,.21),1-opening);
    }
}
void scene();
int main(int argc,char **argv){
    for(int k=0;k<(argc==1?300:argc-1);k++){
        int frame=(argc==1?k:atoi(argv[k+1]));
        initFrame(frame);
        scene();
        render(frame);
    }
}

// The seven modules live in their own local coordinate systems. Assemble with
// rotations around their centers, keeping all grooves and notches attached.
X assemble(X base,int id,V locked,V apart,V angle){
    const double lead=.045*cos(2*id);
    const double q=step(2.045+lead,2.545+lead);
    const double jump=sin(pi*q);
    double k=1-q;
    double theta=.78*T+2.79*id;
    V drift{sin(theta)*3,cos(theta*1.45)*4,sin(theta)*14};
    V p=mix(apart+drift,locked,q)+V{13*sin(3*id),12*cos(id),42*cos(id*3.6)}*jump;
    return base.pos(p).rz(k*(angle.z+.055*cos(theta))+.27*jump*cos(id))
               .ry(k*(angle.y+.19*sin(theta))+jump*1.49*cos(id*2.4))
               .rx(k*(angle.x+.11*cos(theta))-.85*jump*sin(id*1.61));
}
void saveCard(){
    double k=step(2.085,2.6), hit=pulse(2.58,.11);
    double q=step(2.96,3.20);
    double s=.92+.062*step(-.25,2.25)+.18*k+.13*hit;
    X x=X{}.offset(0,6*cos(T*1.05),0).rz(-.035+.077*sin(2.6*T)-.27*q)
          .ry(.15*cos(T*1.9)-.25*k+.37*step(2.48,3.13)+q*1.38).rx(-.185*k).scale(s);
    // Deep tray, only visible behind the modules as their contacts lock.
    if(k>.3){
        X tray=x.offset(0,0,-15).scale(step(2.25,2.56));
        block(tray,176,217,14,CASE,dim(AZURE,.88),2,12);
        block(tray.offset(0,-5,2),181,199,4,BOARD,dim(STEEL,.81),1.5,9);
    }
    for(int sign:{-1,1}){
        X a=x.stretch(sign,1);
        int i=sign==1?0:3;
        // Foil label tab
        X cap=assemble(a,i,{45,-79,4},{86,-130,4},{.31*sign,-.37,.23*sign}).offset(-45,79);
        shard(cap,{{1,-116},{77,-116},{92,-102},{92,-43},{1,-43}},20,AZURE,dim(AZURE,1.3),BOARD,2,2);
        shard(cap.offset(0,0,3),{{1,-98},{72,-98},{76,-94},{76,-47},{1,-47}},2,CASE,STEEL,BOARD,.75);
        shard(cap.offset(0,0,4),{{1,-95},{71,-95},{73,-93},{73,-50},{1,-50}},1.1,Mat(DISC,.99,{0,-70},.95),PEARL,BOARD,.5);
        facet(cap.offset(52,-55,5),box(31,2),BOARD);
        for(int j=0;j<3;j++)facet(cap.offset(64-3*j,-59,5),box(1.45,4),CASE);
        facet(cap.offset(0,0,6),{{1,-90},{7,-78},{27,-70},{7,-66},{1,-55}},BOARD);
        for(int j=0;j<4;j++)block(cap.offset(18+13*j,-108,4),9,2,2,BOARD,AZURE,.4);
        // Vertical grips
        X bar=assemble(a,i+1,{67,5,3},{137,1,2},{-.28,.5*sign,-.3*sign}).offset(-67,-5);
        shard(bar,{{43,-41},{92,-41},{92,51},{68,51},{43,27}},19,dim(BOARD,1.22),AZURE,CASE,2,3);
        shard(bar.offset(0,0,4),{{55,-38},{85,-38},{85,43},{69,43},{55,27}},4,dim(AZURE,.76),dim(AZURE,1.3),CASE,1);
        for(int j=0;j<6;j++){
            X line=bar.offset(72,-26+j*10,5);
            block(line,18,4,2,CASE,dim(STEEL,.87),.9);
        }
        block(bar.offset(48,-8,4),3,53,4,dim(GOLD,.8),BOARD,.55);
        // The two halves of the contact edge
        X pin=assemble(a,i+2,{45,83,2},{87,128,-6},{.13,-.40*sign,-.49*sign}).offset(-45,-83);
        shard(pin,{{1,54},{91,54},{91,95},{77,110},{1,110}},18,dim(AZURE,.72),AZURE,BOARD,2,2);
        block(pin.offset(33,95,5),64,40,12,CASE,dim(STEEL,.9),2,3);
        pinRow(pin.offset(33,98,6),5,12,31,8.1);
        wire(pin,{73,93,4},{73,65,4},1.5,dim(STEEL,.87));
        facet(pin.offset(0,0,5),{{68,64},{78,64},{73,58}},dim(PEARL,.81));
        if(sign<0)gleam(pin.at({39,108,7}),V{184,129,39}*(pulse(.84,.19)+pulse(2.59,.06)),4,1.15);
    }
    X chip=assemble(x,6,{0,4,6},{0,2,7},{-.18,.01,pi*.25});
    shard(chip,{{-41,-45},{41,-45},{41,23},{64,48},{-64,48},{-41,23}},19,BOARD,AZURE,CASE,1.5,2);
    block(chip.offset(0,-4,3),72,74,7,dim(BOARD,.86),dim(STEEL,.81),1.3,7);
    for(int d:{-1,1}){
        X b=chip.stretch(d,1).offset(31,-8,4);
        for(int j=0;j<6;j++)facet(b.offset(1,j*8-17,.3),box(4.4,2.5),GOLD);
    }
    double u=.22+.62*pulse(.58,.13)+.56*pulse(1.35,.13)+.55*step(1.89,2.1)+hit*.53;
    eye(chip.offset(0,-5,6),u,hit);
    for(int j=-2;j<=2;j++)block(chip.offset(9*j,39,4),5.4,2.6,1,abs(j)==0?HOT:STEEL,CASE,.15);
    gleam(chip.at({0,-5,15}),V{203,102,23}*hit,19,1.4);
}
void disc(){
    double enter=step(3.12,3.39),split=step(3.65,3.92),phase=T-3.1;
    X x=X{}.rz(-.4).ry(-1.47*(1-enter)-.06+.13*sin(T*7)).rx(.35-.36*enter-.05)
        .rz(phase*4.1-.8*split).scale(.94+.13*enter-.085*split);
    int n=12;
    for(int i=0;i<n;i++){
        double ang=tau*i/n;
        V dir=polar(ang,1);
        double f=sin(ang*3+1);
        double j=(.64+.35*f)*(1-enter+split);
        X p=x.pos(dir*(j*44)).offset(0,0,j*32*cos(ang*5)).rz(ang)
            .offset(79,0).ry(j*2.38).offset(-79,0);
        double w=pi/n-.008;
        Mat front=Mat(DISC,.84+.05*f,{},.91,ang);
        shard(p,{polar(-w,34),polar(-w,145),polar(0,145),polar(w,145),polar(w,34)},5,front,PEARL,AZURE,.7,.65);
        ring(p.offset(0,0,1.1),138,141,dim(STEEL,1.32),2,0,-w,w*2);
        ring(p.offset(0,0,1.2),129.5,131,dim(BOARD,.74),2,0,-w,w*2);
        ring(p.offset(0,0,1.2),56,57,PEARL,2,0,-w,w*2);
        ring(p.offset(0,0,1.2),34,48,dim(BOARD,1.26),2,1,-w,w*2);
        ring(p.offset(0,0,2.3),37,40,STEEL,2,0,-w,w*2);
        for(int k=0;k<9;k++){
            X stamp=p.rz(-w+(k+1)*w/5).offset(122,0,1.4);
            facet(stamp,box(k%2?4:9,k%3?1.3:2.7),dim(BOARD,.8));
        }
        if(i%4==0){
            facet(p.offset(65,0,1.5),{{-6,-7},{4,0},{-6,7}},BOARD);
            gleam(p.at({141,0,2}),V{140,195,253}*pulse(3.44,.11),3,1.48);
        }
    }
    X core=X{}.ry(.35*(1-enter)).scale(1.21);
    eye(core,.76+.4*pulse(3.46,.14),pulse(3.47,.11));
}
void watch(){
    double open=.10+.9*step(3.86,4.12)-.95*step(4.63,4.90);
    double w=1.13-.11*step(3.89,4.19)+.12*step(4.41,4.91);
    X x=X{}.rz(.32*(1-step(3.82,4.09))+.035*sin(T*12)).ry(.07*sin(T*7)).scale(w);
    double move=-20+52*step(4.02,4.17)-31*step(4.38,4.49);
    for(int sign:{1,-1}){
        X y=x.stretch(1,sign);
        for(int side:{-1,1}){
            X f=y.stretch(side,1);
            // Kite-shaped sclera and double bevel of the lids
            Poly arc={{0,81},{56,72},{116,45},{171,0}};
            for(int k=0;k<3;k++){
                V a=arc[k],b=arc[k+1];a.y*=open;b.y*=open;
                V da{0,17.-3*k,2},db{0,14.-3*k,2};
                X p=f.offset(0,0,-10);
                tri(p,V{0,0,4},a,b,dim(BOARD,k==2?.95:1.1));
                shard(f.offset(0,0,15),{a,b,b+db,a+da},9,Mat(DISC,.9,{},.87),STEEL,AZURE,1,3);
                shard(f.offset(0,3,14),{a+da,b+db,b+db*1.65,a+da*1.65},7,AZURE,dim(AZURE,1.32),BOARD,.78,1);
                if(sign==-1){
                    X lash=f.pos(a+da).offset(0,7,14);
                    if(!(k==0&&side<0)){
                        V point{double(k)*13,open*(40.-k*6)+5,2};
                        shard(lash,{{-6,-1},point,{6,-1}},4,dim(GOLD,.98),STEEL,BOARD,.78,2);
                    }
                }
                if(k>0){
                    wire(f,a+V{0,-8,-1},b+V{0,-3,-1},1,dim(STEEL,1.16));
                }
            }
            wire(f,{167,1,0},{185,1,0},1.3,GOLD);
        }
    }
    X e=x.offset(move,0,6).stretch(1,open);
    ring(e,0,75,INK);
    ring(e,70,74,STEEL,32,1);
    ring(e,65,70,dim(AZURE,.74),32,2);
    ring(e,62,63,GOLD,32,2);
    for(int i=0;i<24;i++){
        X a=e.rz(i*pi/12+2.3*T);
        double d=i%3==1?60:56;
        shard(a.offset(0,0,2),{{32,-4},{d,-2},{d+1,8},{32,4}},2,Mat(DISC,i%2?.73:.98,{},1.55,i*pi/12),dim(STEEL,.7),BOARD,.5,1.72);
    }
    eye(e.offset(0,0,4).scale(1.43),.58+pulse(4.46,.115)*.51,pulse(4.47,.1));
    gleam(e.at({-15,-19,14}),V{183,228,241}*(open*.8),3.6,.56);
}
void beacon(){
    double u=step(4.86,5.11),v=step(5.24,5.59);
    double glow=pulse(5.06,.14);
    X x=X{}.ry(.1*sin(T*14)+v*1.52).rz(-1.6*(1-u)+.29*v+.09*cos(T*8)).scale(.38+.63*u+.08*glow);
    for(int i=0;i<4;i++){
        X p=x.rz(i*pi*.5);
        double h=i%2?131:177;
        for(int j:{-1,1}){
            X b=p.stretch(j,1);
            shard(b,{{1,19,15},{1,h,1},{21,55,4},{40,39,0}},7,j==1?Mat(GOLD,1.19):Mat(DISC,.91),dim(PEARL,.9),AZURE,1.4,4);
            shard(b,{{2,17,12},{40,36},{19,2,12}},4,dim(AZURE,.83),GOLD,BOARD,.65,2);
        }
        X line=p.rz(.25*pi).offset(0,86,0);
        double d=22+24*u;
        shard(line,{{0,-24},{-5,0},{0,d},{5,0}},5,STEEL,GOLD,BOARD,1.1,4);
        gleam(p.at({0,h,5}),V{237,176,69}*glow,4,.9);
    }
    eye(x.offset(0,0,13),.82+glow*.38,1.54*glow);
    gleam(x.at({0,0,22}),V{160,60,7}*glow,36,1);
}
void scene(){
    if(T<3.17) saveCard();
    else if(T<3.88) disc();
    else if(T<4.89) watch();
    else if(T<5.56) beacon();
    else moth();
}
