// Each floor has its own cached walk grid. Sliding doors are opened on approach.
const routeGrids=new Map();
function routeOn(start,goal,upper){
 const sealed=!upper&&!game.passage,cell=.25,cols=101,rows=203;
 const pass=(x,z)=>staticWalk(x,z,upper)&&(!sealed||!segment([x,z],[x,z],.20,secretGate.wall));
 const cross=x=>x[0]<-2&&x[1]<-7.1&&((upper&&x[1]>-13.1&&goal[1]<-13.1)||(!upper&&x[1]<=-13.1&&goal[1]>-13.1));
 function clear(a,b){
  if(cross(b)||!pass(...b))return false;
  if((upper?highWalls:walls).some(rect=>segment(a,b,.20,rect)))return false;
  if(sealed&&segment(a,b,.20,secretGate.wall))return false;
  if(segment(a,b,0,[-5.79,-11.14,.64,upper?4:8.08])||segment(a,b,0,[-2.265,upper?-10.1:-11.14,.53,upper?6:8.08]))return false;
  if(Math.min(a[0],b[0])<-2&&Math.min(a[1],b[1])<-7.1){
   const n=Math.ceil(distance(a,b)/.07);
   for(let i=1;i<n;i++){const q=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n];if(cross(q)||!pass(...q))return false}
  }
  return true
 }
 if(clear(start,goal))return [copyPos(goal)];
 const size=cols*rows,index=(x,z)=>Math.round((x+6)*4)+Math.round((z+15)*4)*cols;
 const pos=i=>[(i%cols)*cell-6,Math.floor(i/cols)*cell-15];
 const key=upper?'upper':sealed?'sealed':'ground';
 let grid=routeGrids.get(key);
 if(!grid){
  grid=new Uint8Array(size);
  for(let i=0;i<size;i++)grid[i]=+pass(...pos(i));
  routeGrids.set(key,grid)
 }
 const queue=new Int32Array(size),from=new Int32Array(size),origin=index(...start);
 let head=0,tail=0,end=0;
 for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
  const i=origin+dx+cols*dz;
  if(!grid[i]||!clear(start,pos(i)))continue;
  from[i]=-1;queue[tail++]=i
 }
 while(head<tail){
  const i=queue[head++],p=pos(i);
  if(distance(p,goal)<.43&&clear(p,goal)){end=i;break}
  for(const j of [i+1,i-1,i+cols,i-cols]){
   if(!grid[j]||from[j]||cross(pos(j)))continue;
   from[j]=i;queue[tail++]=j
  }
 }
 if(!end)return [];
 const raw=[goal];
 for(let k=end;k>0;k=from[k])raw.unshift(pos(k));
 raw.unshift(start);
 const route=[];
 for(let i=0;i<raw.length-1;){
  let j=raw.length-1;while(j>i+1&&!clear(raw[i],raw[j]))j--;
  route.push(copyPos(raw[j]));i=j
 }
 return route
}
