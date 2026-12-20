#pragma once
// Broken glaze has two levels: the jagged contours in plan and a chalky body below the glaze.
vector<V> splitEdge(const vector<V>& path){
 vector<V> poly;
 V a=path.back();
 for(V b:path){
  bool rev=b.x<a.x||(a.x==b.x&&b.y<a.y);V p=rev?b:a,q=rev?a:b;
  double len=sqrt(dot(p-q,p-q));
  int n=1+int(len/5);
  V d=norm(V(q.y-p.y,p.x-q.x));
  for(int i=0;i<n;i++){
    double u=rev?1.-i/double(n):i/double(n);
    double e=sin(PI*u)*(1.55*noise(i+int(p.x),int(p.y))+3.6*field(u*8+p.x,p.y*.2)+6.0*field(u*4+p.y,p.x*.6));
    auto v=mix(p,q,u)+d*e;
    poly.push_back(v+V(313,304));
  }
  a=b;
 }
 return poly;
}
struct Chip{
 V pivot,start,turn;
 vector<V> clip;
 int x0=620,y0=598,x1=0,y1=0;
 double launch,stop;
 Chip(V g,V pos,V rot,vector<V> poly,double at,double end):pivot(g),start(pos),turn(rot),clip(splitEdge(poly)),launch(at),stop(end){
  for(V p:clip){x0=min(x0,int(p.x-1));y0=min(y0,int(p.y-1));x1=max(x1,int(p.x+2));y1=max(y1,int(p.y+2));}
  x0=max(x0,1);y0=max(y0,1);x1=min(x1,608);y1=min(y1,604);
 }
};
const V L(-312,-27),TL(-124,-308),TR(107,-308),R(312,71),BR(70,309),BL(-165,309);
const V A(-43,-108),B(62,-56),C(64,37),D(16,92),E(-76,63),F(-118,-17);
const vector<Chip> kiln={
 {{-154,-127},{184,689,15},{-.23,.41,-1.22},{L,TL,A,F},1.056,1.632},
 {{-2,-177},{535,716,-24},{.28,-.25,2.64},{TL,TR,B,A},1.041,1.57},
 {{169,-66},{192,233,16},{.12,-.22,-1.0},{TR,R,C,B},.78,1.402},
 {{152,141},{508,240,-26},{.27,.32,1.35},{R,BR,D,C},.902,1.466},
 {{-36,181},{149,456,-8},{-.38,.19,-1.56},{BR,BL,E,D},1.084,1.679},
 {{-169,87},{550,487,18},{.2,-.35,-2.5},{BL,L,F,E},1.008,1.51},
 {{-22,-4},{347,474,0},{.24,.14,.82},{A,B,C,D,E,F},.887,1.195}
};
void kilnScene(Frame&fr,double t){
 if(t>=2.535)return;
 V ctr(360,472);
 double roll=-.09+.11*smooth(1.,2.1,t);
 for(int i=0;i<7;i++){
  auto &m=kiln[i];
  double at=2.084+.037*((i*5+1)%7);
  double gone=smooth(at,at+.278,t);
  if(gone>.72)continue;
  double k=smooth(m.launch,m.stop,t),h=1.-k,w=sin(PI*k);
  V dir=norm(m.pivot);
  V to=ctr+rz(m.pivot*.893+dir*1.7,roll);
  double vib=sin(t*3.+i*3.86);
  V pose=mix(m.start+V(5*vib,8*cos(2.7*t+i*3.86),11*sin(i+t*3)),to,k)
        +V(-dir.y*44,dir.x*47,104*cos(i*2))*w;
  if(i==6)dir=V(.2,-1,0);
  pose+=V(dir.x*159,dir.y*145,-40+cos(i)*103)*gone;
  V angles=m.turn*h+V(.17*w*(i%2?1:-1),.057*vib*h+sin(PI*k)*.275,.067*vib*h+k*roll);
  angles+=V(dir.y*2.2,-dir.x*2.1,(i%2?-.41:.65))*gone;
  if(i==6)angles.y+=.25*h;
  double s=mix(.789,.89,k)*(1.-.092*gone);
  auto world=[&](double u,double v,double z=0.){
   double x=u-313,y=v-304,r=sqrt(x*x+y*y);
   double rim=smooth(187.,279.,r);
   V p=(V(x,y,16*rim+z)-m.pivot)*s;
   return pose+rz(ry(rx(p,angles.x),angles.y),angles.z);
  };
  for(int j=2;j>=0;j--){
    int mat=j?9:0;
    if(!j){
     if(!i&&k<.61)mat=10;
     if(i==1&&k<.56)mat=11;
     if(i==6&&k<.65)mat=12;
    }
    fr.mesh(mat,m.x0,m.y0,m.x1,m.y1,8,m.clip,[&](double u,double v){return world(u,v,-j*2.35);},j?.48:1.);
  }
  if(i==2){
   V p=world(433,314,0);
   double open=(1.-smooth(.78,1.35,t));
   double flower=1.-smooth(.71,1.26,t);
   if(flower>0)fr.mesh(7,45,791,491,1227,9,{},[&](double u,double v){
     V d=rz(V(u-262,v-1008),-.34+.41*t);
     return world(433+flower*41+d.x*.365*flower,314-39*flower+d.y*.365*flower,21.-.00025*(sqr(d.x)+sqr(d.y)));},1.08);
   fr.glint(p+V(-10,-10),23,V(255,213,135),.8*pulse(t,.24,.072));
  }
  int id[]={3,4,0,1,2,0,1};
  double beat=.24+id[i]*.477;
  if(i!=4)fr.glint(world(m.pivot.x+281,m.pivot.y+264),18,V(240,238,197),.77*pulse(t,beat,.081));
 }
}
