#include "kiln.h"
#include "medusa.h"
#if __has_include("clock.h")
#include "clock.h"
#else
void citrus(Frame&,double){}
#endif
void acts(Frame&fr,double t){
 kilnScene(fr,t);
 if(t>=4.717&&t<5.80)citrus(fr,t);
 ocean(fr,t);
}
