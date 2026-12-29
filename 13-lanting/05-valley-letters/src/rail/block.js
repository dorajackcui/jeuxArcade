// A little three-colour semaphore for the player. An interpretation of
// the one-aperture heads, not an operating rulebook. Reservations come
// from the current service state, including when the clock runs backwards.
export const aspects=['stop','ready','go'];
export const signals=[
  {s:52.769,x:2.585,name:'G 1',dir:1,from:'upper'},
  {s:87.574,x:-2.55,name:'G 2',dir:-1,to:'upper'},
  {s:1840.647,x:2.649,name:'W 1',dir:1,to:'winter'},
  {s:1899.83,x:2.37,name:'W 2',dir:-1,id:0,from:'winter'},
  {s:1899.83,x:-2.37,name:'W 3',dir:-1,id:1,from:'winter'},
  {s:1964.05,x:2.55,name:'W 4',dir:1,id:0,from:'winter'},
  {s:1964.05,x:-2.55,name:'W 5',dir:1,id:1,from:'winter'},
  {s:2051.11,x:-2.673,name:'W 6',dir:-1,to:'winter'},
  {s:4184.481,x:2.514,name:'M 1',dir:1,to:'village'},
  {s:4216.331,x:-2.56,name:'M 2',dir:-1,from:'village'}
];
export function indication({s,dir,from,to,id},state){
  for(const car of state.cars){
    if(car.direction!==dir||(id!=null&&car.id!==id))continue;
    if(car.place){
      if(car.place===from&&car.wait<=9.5)return car.wait<=4.6?2:1;
      continue;
    }
    const d=(s-car.chain)*dir;
    if(d< -24.3)continue;
    if(from&&car.last===from)return 2;
    if(to&&car.next===to&&d<196)return d<157?2:1;
  }
  return 0;
}
export function turnout(state,s){
  const [a,b]=state.cars;
  // Protect the entire train before changing the indicator.
  const outside=s<1929?-1:1;
  const occupied=car=>(car.chain-s)*outside;
  if(occupied(b)>-19&&occupied(b)<23)return true;
  if(occupied(a)>-17&&occupied(a)<24)return false;
  return occupied(b)>0&&occupied(b)<120||b.last==='winter'&&
      b.direction===outside&&occupied(b)<=0;
}
