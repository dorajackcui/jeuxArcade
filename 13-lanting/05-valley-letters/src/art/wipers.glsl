// Railcar wipers use a parallelogram linkage. Two fixed pivots, each
// 377 mm inboard of its blade, trace a shallow rising and falling arc.
uniform float rain,snow;
float wiperCycle(float t){return fract((t+.018)/3.927);}
float wiperStroke(float t){
  float a=wiperCycle(t);
  float stroke=a>.312?smoothstep(.337,.625,a):1.-smoothstep(.024,.312,a);
  return .716*(1.-stroke)*smoothstep(.155,.513,max(rain,snow*.74));
}
float wiperLift(float travel){
  float x=.377-travel;
  return sqrt(.648*.648+.377*.377-x*x)-.648;
}
