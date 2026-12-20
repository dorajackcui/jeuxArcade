#pragma once
// The eight leaves of the umbrella become the bell of a swimming medusa.
// Their polar seams follow the flutes in the glass. A mechanical hook slides
// behind the bell before the suspension threads and the oral arms descend.
struct Bell{
 double t,water,beat,release,angle,size;
 V ctr;
 Bell(double sec):t(sec){
  water=smooth(6.536,7.52,t);
  auto hit=[&](double dt){return pulse(t,7.28+dt,.171)+pulse(t,8.49+dt,.177)+pulse(t,9.59+dt,.18);};
  beat=hit(0.);
  release=hit(.235);
  double rise=23*smooth(7.24,7.72,t)+25*smooth(8.46,8.92,t)+11*smooth(9.55,9.9,t);
  angle=(-.142+.031*cos((t-6.04)*6))*(1-water)+water*(.065*sin(3.64*t)-.028);
  angle*=smooth(5.79,6.132,t);
  size=.478*(1.+.025*pulse(t,5.993,.052)-.16*water-.065*beat+.028*release);
  ctr={360.-(1.-water)*18+water*17*sin(t*3.46+.09), 280.-54*water-rise+water*(10*sin(3.32*t)-15*release+6*beat),0};
  ctr+=V(20,-42,0)*(1.-smooth(5.774,5.981,t));
 }
 V world(V p)const{return ctr+rz(p,angle);}
 V shape(double u,double v)const{
  double x=(u-622),y=(v-90), f=clamp01(y/430);
  double r=x/608.;
  double z=(.013+.022*water)*y+52*(.093+.925*f)*(1.-r*r);
  double ht=1.+.232*water+.161*beat-.045*release;
  double scallops=cos(r*14.)*2.7*water;
  return {x*size*(1.-.028*beat*f),y*.472*ht+scallops*f,z};
 }
 V rim(double x)const{
  return shape(622+578*x,490+21*sin(14*x+1.9));
 }
};
void lamp(Frame &fr,Bell b){
 double t=b.t;
 double drop=smooth(5.82,6.009,t);
 double hook=1.-smooth(6.55,7.172,t);
 if(hook>.001){
    fr.mesh(6,max(23,int(62+(312*(1.-hook)+182*(1.-drop)+29)/.441)),543,1218,768,10,{},[&](double u,double v){
       V p((v-722)*.45,(u-58)*.441,0);
       p=ry(p,.19*sin(9*t)+2.92*(1.-hook));
       return b.world(p+V(0,-13-312*(1.-hook)-182*(1.-drop),-38));
    },1.,smooth(.18,.49,hook));
 }
 // A single ruby at the crown, the upper edge of each gore seated under it.
 const int stops[][3]={{-1,-1,-1},{246,164,118},{366,287,242},{486,411,365},{624,635,638},{750,849,907},{891,974,1036},{1016,1109,1181},{1256,1256,1256}};
 auto rib=[&](int j){
   double x=stops[j][0],r=stops[j][1],q=stops[j][2];
   if(j==0||j==8)return vector<V>{{x,0},{x,541}};
   return vector<V>{{x,0},{x,108},{.56*x+.44*r,199},{r,313},{q,458},{q,541}};
 };
 for(int i=0;i<8;i++){
  auto left=rib(i),right=rib(i+1);left.insert(left.end(),right.rbegin(),right.rend());
  int a=1253,z=0;
  for(auto corner:left){a=min(a,int(corner.x)-3);z=max(z,int(corner.x)+3);}
  double side=i<4?-1.:1.;
  double d=abs(i-3.5);
  double lock=5.91+.029*d+(i%2?.009:-.017);
  double q=.46*(1.-smooth(5.779,lock,t));
  auto point=[&](double u,double v){
    V p=b.shape(u,v);
    p=rx(p,q*(.55+.032*i));
    p=ry(p,q*side*(.64+.089*i));
    p=rz(p,q*side*(.011+.022*d));
    p+=V(side*(2+3*d),-17+6*d,6*d)*q;
    return b.world(p);
  };
  fr.mesh(5,max(0,a),75,min(1253,z),539,8,left,point);
 }
 fr.mesh(5,534,8,725,75,5,{},[&](double u,double v){
    V p=b.shape(u,v);
    return b.world(p);
 });
 double hi=pulse(t,6.10,.099)+pulse(t,7.26,.091)+pulse(t,9.741,.084);
 fr.glint(b.world(b.shape(605,36)),20,V(255,207,163),1.14*hi);
 for(int j=0;j<6;j++){
   double r=-.871+.335*j;
   V p=b.world(b.rim(r))+V(-6,0);
   fr.glint(p,12,V(199,249,255),pulse(t,6.322+j*.095,.067)*.94);
 }
}
// A hanging silk flower has a spherical silhouette when closed, a cupped
// receptacle at half bloom and open, slightly tilted petals at maturity.
void bloom(Frame &fr,V center,double stage,double radius,double spin,double nod,double t){
 if(stage<=.004)return;
 int state=stage<.412?0:stage<.716?1:2;
 int cx[]={1069,704,261},cy[]={1020,995,1010},sx[]={942,542,38},sy[]={857,821,791},ex[]={1187,880,483},ey[]={1173,1187,1226};
 double magn=radius*(.061+.938*smooth(0.,.98,stage))*(state==2?1.:state==1?.98:.955);
 auto rose=[&](double u,double v){
   double x=u-cx[state],y=v-cy[state],r=sqrt(x*x+y*y)/207;
   double a=atan2(y,x);
   double curvature=state==0?39-r*r*91:state==1?22-r*r*66:19+22*sin(6*a+.8*t)*r*r+13*cos(13*a)*r;
   V local(x,y,curvature);
   local=rz(ry(rx(local,nod+.25*(1.-stage)),.165*sin(t*4.2+spin)),spin);
   return center+local*(magn/207.);
 };
 fr.mesh(7,sx[state],sy[state],ex[state],ey[state],6,{},rose,1.135);
}
void cords(Frame&fr,Bell b){
 double t=b.t;
 if(t<6.03)return;
 V gold(224,164,79),ice(167,224,232),cream(255,239,198);
 double k=b.water;
 // Suspended light follows a delayed wave. Its free end always lags the canopy.
 auto strand=[&](int i,double root,double len,double y,double phase){
   V pin=b.rim(root);
   double d=sin(4.18*t+phase-y*4.2),e=cos(4.88*t-i*2.37-y*8.3);
   double pull=1.-b.beat*.074+b.release*.034;
   double f=smooth(0,.33,y);
   double bend=k*f*((10+17*y)*d+(4+8*y)*e+24*root*sin(y*5.18+.4)+19*sin(t*2.4+phase*.05)*y);
   double z=k*f*(38*sin(5.7*y+phase+2.8*t)+17*sin(14*y-phase));
   return b.world(V(pin.x+bend, pin.y-27+len*y*pull, -20.+z));
 };
 // Glass scrolls amongst the threadlike tentacles. Their coils cross in depth.
 for(int j=0;j<4 && k>.08;j++){
   double root=-.365+j*.238;
   double phase=2.67*j;
   double length=(j==0?316:j==1?417:j==2?356:280)*smooth(6.79+.066*j,7.979+.07*j,t);
   if(length<3)continue;
   auto spiral=[&](double u,double v){
     double y=(v-148.)/277.;
     V p=strand(j+1,root,length,y,phase);
     double a=phase+16.*y-2.56*t+.45*sin(y*21.-t*4);
     double w=(10.+5.3*cos(phase+12.2*y+t))*(1.-y*y*.93)*k;
     double r=(u-595.)/110.;
     p+=V(13.*sin(a*.683),2.9*r*sin(a),-11.+18.*cos(a*.683));
     p+=V(w*r*cos(a),6*r*sin(5*a),w*r*sin(a));
     return p;
   };
   fr.mesh(5,485,148,705,425,4,{},spiral,.87,.84);
 }
 // Each chain is pinned to the underside of a scallop.
 const double lengths[11]={182,272,343,268,424,466,326,401,311,240,161};
 for(int i=0;i<11;i++){
   double root=(i-5)*.173,phase=i*2.765+1.37;
   double launch=6.082+.045*i;
   double first=smooth(launch,launch+.267,t);
   if(first<.002)continue;
   double small=45+16*(i%2)+4*sin(i);
   double unwind=smooth(6.606+.199*sin(phase),7.74+.28*cos(phase),t);
   double length=mix(small,lengths[i],unwind)*first;
   V prev=strand(i,root,length,0.,phase);
   int n=clamp(int(length*.53),9,264);
   for(int j=1;j<=n;j++){
     double y=j/double(n);
     V p=strand(i,root,length,y,phase);
     double angle=sin(y*29+phase-t*6.);
     V col=i%3==0?ice:gold;
     double a=.76+.23*angle;
     fr.thread(prev,p,i%2==1?1.46:.86,col*a,.9);
     prev=p;
   }
   int m=length/9.;
   for(int j=1;j<m;j++){
    double y=j/double(m);
    V p=strand(i,root,length,y,phase)+V(0,0,1);
    bool light=((i*3+j)%6==0);
    double r=light?2.64:i%2==1?1.74:1.14;
    fr.ball(p,r*(.92+.22*sin(phase+j+3*t)),light?cream:gold);
   }
   V tip=prev+V(0,3,3);
   bool dark=i%4==1;
   fr.ball(tip,4.45+.85*sin(phase)+1.56*(1.-k),dark?V(199,38,21):cream);
   fr.glint(tip,12,cream,pulse(t,launch+.264,.076)*.95);
   // Large flower is seen once in the first porcelain shard and once here.
   struct Flower{int pin;double when,r,angle;};
   static const Flower details[]={{1,7.88,35.,-.34},{3,7.31,53.,-.29},{5,8.57,65.,.03},{7,7.65,46.,.34},{9,8.12,39.,.94}};
   for(auto flower:details)if(flower.pin==i){
     double q=clamp01((t-flower.when)/1.02);
     double f=smooth(0,1,q)*(i==9?.683:i==5?.393:1.);
     // Stem enters at the top of the bud, then the flowers slowly turn towards us.
     double angle=flower.angle+.19*sin(t*4.-phase)+1.45*(1.-smooth(.34,.87,q))+(i==5?1.22:i==9?-.48:0);
     V p=tip+V(-6*sin(angle),flower.r*f*.36,73.);
     bloom(fr,p,f,flower.r,angle,.17*cos(t*3.5+phase),t);
   }
 }
 // Very fine luminous stinging threads trail behind the heavier beaded chains.
 for(int j=0;j<14&&k>.02;j++){
   double h=5.78*j,root=.879*sin(j*7.34);
   double length=(269+143*cos(h+7.))*smooth(6.91+.114*sin(h),8.05+.31*sin(h),t);
   if(length<1)continue;
   V prev;
   for(int i=0;i<=111;i++){
     double y=i/111.,a=5*t+h-12*y;
     V p=strand(j,root,length,y,h);
     p+=V(y*(10+14*cos(h))*sin(a),y*11*cos(a),-36);
     if(i)fr.thread(prev,p,.86-.32*y,j%3?ice:gold,.68-.41*y);
     if(i==111)fr.ball(p,1.7,j%3?ice:gold);
     prev=p;
   }
 }
}
void ocean(Frame &fr,double t){
 if(t<5.8)return;
 Bell b(t);
 if(t>6.5)for(int i=0;i<117;i++){
    double sea=smooth(6.54,8.42,t);
    V p(11+rng(i+587)*692.+11*sin(1.68*t+i),fmod(2100+rng(i+442)*977.-t*(8.+53*rng(i+23)),986.)-13,-139);
    double r=.52+2.*pow(rng(i+197),6);
    double a=sea*(.19+.58*sqr(cos(t*1.21+i)));
    fr.ball(p,r,V(168,220,214)*a);
 }
 cords(fr,b);lamp(fr,b);
}
