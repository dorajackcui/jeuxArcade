#pragma once
#include "render.h"
// Specular hard points over a dark granular ground.
void Frame::ball(V pos,double radius,V tint,double glow){
 V p=project(pos);double r=radius*ss*1680/(1680-pos.z);
 if(r<.12)return;
 for(int j=max(0,int(p.y-r-1));j<min(H,int(p.y+r+2));j++)for(int i=max(0,int(p.x-r-1));i<min(W,int(p.x+r+2));i++){
  double x=(i+.5-p.x)/r,y=(j+.5-p.y)/r,d=x*x+y*y;if(d>1)continue;
  double z=sqrt(1.-d);auto& a=img[j*W+i];double depth=p.z+z*radius;
  if(depth<a.depth)continue;
  double h=sqr(x+.34)+sqr(y+.41);
  V col=tint*(.32+.56*max(0.,-.46*x-.57*y+.69*z)+.3*max(0.,y)+.24*exp(-sqr((z-.47)*7))+glow)
    +V(255,247,221)*(exp(-h*34)+.24*exp(-h*7)+.42*exp(-(sqr(x-.26)+sqr(y-.68))*48));
  a.set(col,depth);
 }
}
void Frame::thread(V p,V q,double width,V ink,double opacity){
 V a=project(p),b=project(q),d=b-a;
 double r=width*.5*ss,v=1./(d.x*d.x+d.y*d.y+1e-6);
 for(int j=max(0,int(min(a.y,b.y)-r-1));j<min(H,int(max(a.y,b.y)+r+2));j++)
  for(int i=max(0,int(min(a.x,b.x)-r-1));i<min(W,int(max(a.x,b.x)+r+2));i++){
    double x=i+.5-a.x,y=j+.5-a.y,u=clamp01((x*d.x+y*d.y)*v);
    double dist=sqrt(sqr(x-d.x*u)+sqr(y-d.y*u));
    if(dist>r+.55)continue;
    double z=a.z+d.z*u;
    Pixel &c=img[j*W+i];if(z<c.depth-.02)continue;
    double k=clamp01(r+.55-dist)*opacity;
    c.set(mix(c.rgb(),ink,k),z);
  }
}
struct Paper{float bg,texture;};
vector<Paper> ground;
void initPaper(int W){
 int H=W*4/3;
 ground.resize(W*H);
 #pragma omp parallel for
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){
   double x=i*720./W,y=j*720./W;
   double base=field(x*.041,y*.041)*3.5+field(x*.177,y*.164)*2.7+field(x*.011,y*.011)*3.2;
   double fib=field(x*1.07,y*.29)*5.+field(.34*x,y*.9)*3.6;
   double fine=noise(i,j)*9.3+noise(i*7,j*5)*3.8;
   double fuzz=fine+fib+base;
   double radial=max(.0,1.0-sqr((x-388)/512)-sqr((y-465)/659));
   ground[i+W*j]={(float)(2.8+radial*3.3),(float)fuzz};
 }
}
inline unsigned char byte8(double x){return (unsigned char)(max(0.,min(255.,x))+.499);}
void Frame::finish(unsigned char *rgb,int frame){
 double sea=smooth(6.54,7.89,t);
 for(int j=0;j<H;j++){
   double ink=sea*max(0.,1.-sqr((j-H*.45)/(.57*H)));
   for(int i=0;i<W;i++){
    auto n=j*W+i;auto p=img[n];auto b=ground[n];
    double n1=(rng(n+frame*387234u)-.5),k=b.texture+n1*4.7;
    double y=b.bg;
    double v=ink*max(0.,(y-3)*.31);
    V bg=V(y*.78,y*.82+v*4.,y*.98+v*5.5);
    V col=p.rgb();
    if(p.depth< -9900)col+=bg;
    double m=(col.x+col.y+col.z)/3.;
    double grain=k*(.63+min(1.,m*.019)*.86);
    auto dest=rgb+3*n;
    dest[0]=byte8(col.x*1.015+grain);
    dest[1]=byte8(col.y+grain*.966);
    dest[2]=byte8(col.z*.992+grain*.93);
   }
 }
}
