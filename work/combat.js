// Both wardens use the same rig, but retain separate route, perception and bone transforms.
const twinParts=guardParts.map(({o})=>{
 const twin={...o,live:true,twin:true,col:o.mat===5?[.46,1.48,1.81]:[o.col[2]*.85,o.col[1]*1.05,o.col[0]*1.3]};
 objects.push(twin);return twin
});
let second,otherActive=false;
function alternate(fn){
 if(!second)return;
 const old=[guard,ai,patrolPose[0]];
 [guard,ai,patrolPose[0]]=[second.p,second.state,second.pose];otherActive=true;
 try{return fn()}finally{[guard,ai,patrolPose[0]]=old;otherActive=false}
}
function nearestWarden(){
 const rank=(p,s)=>s.dead?1e6:distance(p,eye)+(s.f!==upstairs?6:0)-(s.mode==='chase'?100:0);
 return rank(second.p,second.state)<rank(guard,ai)?second:{p:guard,state:ai,pose:patrolPose[0]}
}
function combatReset(){
 ai.hp=1;second={p:[12,-6.6],state:{f:false,mode:'patrol',seen:-100,hp:1},pose:{yaw:0,stride:0,swing:0}};
 alternate(()=>{choosePatrol();walkPatrol(guard,null,0,0)});
 Object.assign(game,{rack:pick(rackSites),dickPistol:false,rounds:1,aim:false,zoom:0,fired:-10,hitAt:-10});
 dlg.classList.remove('armed','ads','marked','killed');
}
const dickPistolParts=[];
function forge(x,y,z,w,h,d,c,kind=0,angle=0,mat=0){
 const o=movable(0,0,0,w,h,d,c,mat);o.kind=kind;o.weapon=true;
 dickPistolParts.push({o,x,y,z,r:basis(0,0,angle)})
}
{
 const iron=[.143,.174,.189],bron=[.78,.51,.23],rust=[.85,.235,.088],ivory=[1.72,1.26,.47];
 forge(0,-.098,.091,.069,.196,.087,iron,0,-.24);
 for(let i=-1;i<=1;i+=2){
  forge(.033*i,-.111,.093,.013,.145,.066,rust,0,-.24);
  for(let j=0;j<7;j++)forge(.04*i,-.061-j*.016,.084+j*.004,.006,.005,.06,bron,0,-.24)
 }
 forge(0,-.03,.008,.094,.069,.202,iron);
 forge(0,-.104,-.011,.019,.011,.108,iron);
 forge(0,-.076,-.06,.019,.065,.013,iron,0,.36);
 forge(0,0,-.079,.096,.376,.096,rust,2,1.571);
 for(const z of [.099,.073,-.149,-.221,-.26])forge(0,0,z,.107,.021,.107,bron,2,1.571);
 forge(0,.004,.117,.102,.033,.102,iron,2,1.571);
 forge(0,.005,.14,.066,.02,.066,bron,2,1.571);
 forge(0,.005,.154,.041,.014,.041,iron,2,1.571);
 forge(0,.055,-.214,.014,.026,.035,ivory,0,0,5);
 for(const i of [-1,1])forge(i*.024,.053,.071,.018,.024,.036,iron);
 forge(0,.002,-.278,.08,.03,.08,[.028,.031,.029],2,1.571)
}
function equip(){
 game.dickPistol=true;cue(...eye,1100,311,.41,.1,'triangle');cue(...eye,931,511,.28,.14,'triangle',.12);
 message('迪克大手枪 · 1　空格射击 · 右键瞄准 · 仅一发 · 一击必杀',5)
}
function aimDickPistol(){if(game.dickPistol&&!auto&&!fall&&!hidden&&!showPanel&&phase!==2)game.aim=!game.aim}
// Transform the crosshair ray into each articulated part's unit space.
function rayPart(o,origin,dir){
 const m=o.pose||basis(o.rot||0),p=[origin[0]-o.x,origin[1]-o.y,origin[2]-o.z];
 const local=(v,i,size)=>(v[0]*m[i]+v[1]*m[i+1]+v[2]*m[i+2])*2/size;
 const point=v=>[local(v,0,o.w),local(v,3,o.h),local(v,6,o.d)];
 const a=point(p),b=point(dir);
 let low=.038,high=54;
 if(o.kind){
  let A=0,B=0,C=-1;
  for(const j of o.kind===2?[0,2]:[0,1,2]){A+=b[j]*b[j];B+=a[j]*b[j];C+=a[j]*a[j]}
  const disc=B*B-A*C;if(disc<0)return Infinity;
  if(A>1e-10){low=Math.max(low,(-B-Math.sqrt(disc))/A);high=Math.min(high,(-B+Math.sqrt(disc))/A)}
  else if(C>0)return Infinity
 }
 for(let i=0;i<3;i++){
  if(Math.abs(b[i])<1e-8){if(Math.abs(a[i])>1)return Infinity;continue}
  const x=(-1-a[i])/b[i],y=(1-a[i])/b[i];low=Math.max(low,Math.min(x,y));high=Math.min(high,Math.max(x,y));
  if(low>high)return Infinity
 }
 return low
}
function dickPistolTarget(){
 const h=ground()+(quiet?1.18:1.56)+bounce,a=pitch+drift,origin=[eye[0],h,eye[1]];
 const dir=[Math.sin(yaw)*Math.cos(a),Math.sin(a),-Math.cos(yaw)*Math.cos(a)];
 let best=Infinity,hit=null;
 for(const [parts,s] of [[guardParts,ai],[twinParts,second.state]]){
  if(s.dead)continue;
  for(const part of parts){
   const o=part.o||part;if(o.gone)continue;
   const t=rayPart(o,origin,dir);if(t<best){best=t;hit=s}
  }
 }
 if(!hit)return null;
 for(let i=0;i<portalStart;i++){
  const o=objects[i];
  if(o.gone||o.skip||o.weapon||o.twin||o.mat>=10||i>=guardStart&&i<extraStart||i>=dollStart&&i<dollStart+dollPieces.length||i>=keyStart&&i<guardStart)continue;
  if(Math.abs(o.x-eye[0])>best+o.w+o.d||Math.abs(o.z-eye[1])>best+o.d+o.w)continue;
  if(rayPart(o,origin,dir)<best-.004)return null
 }
 return hit
}
function triggerShot(){
 if(!game.dickPistol||transitioning||auto||hidden||showPanel||fall||phase===2||elapsed-game.fired<.28)return;
 if(!game.rounds){message('弹仓已空 · 用硬币引开巡查员',2);return}
 const hit=dickPistolTarget();
 game.rounds=0;game.fired=elapsed;pace.alarm=true;game.kill=!!hit;
 foley('blast',...eye,1.24,0,0,.91,true);
 noise(eye,upstairs,120,'枪声');
 if(hit){
  game.hitAt=hit.hurt=elapsed;hit.hp=0;hit.dead=true;hit.mode='down';hit.path=[];hit.witness=false;
  foley('thud',...(hit===ai?guard:second.p),1.16,.041,1,.75,true);
  message('巡查员倒下了 · 另一名正在寻找声源',4)
 }else message('最后一发落空了 · 快离开这里',3)
}
function weaponFrame(dt,cam,h,ratio){
 const held=game.dickPistol&&!hidden&&!auto&&!fall&&phase!==2;
 const ads=held&&game.aim&&!showPanel,age=elapsed-game.fired;
 game.zoom+=(+ads-game.zoom)*(1-Math.exp(-dt*15));
 dlg.classList.toggle('armed',held);dlg.classList.toggle('ads',!!ads);dlg.classList.toggle('marked',held&&elapsed-game.hitAt<.21);dlg.classList.toggle('killed',!!game.kill);
 const k=game.zoom,recoil=held?Math.sin(Math.PI*clamp(age/.275)**.45):0;
 const R=basis(-yaw,0,pitch+drift),side=(1-k)*Math.min(.226,ratio*.21);
 const off=rotVec(R,side,-.217+.141*k+.009*Math.sin(travel*5)+recoil*.026,-.489+.085*recoil);
 const base=held?[cam[0]+off[0],h+off[1],cam[1]+off[2]]:[game.rack[0],.485+.054*Math.sin(elapsed*2),game.rack[1]];
 const rt=held?rotMat(R,basis(.058*(1-k),-.068*(1-k),.22*recoil)):basis(elapsed*.98,0,-.12);
 for(const {o,x,y,z,r} of dickPistolParts){
  o.gone=game.dickPistol&&!held;o.held=held;const d=rotVec(rt,x,y,z);
  o.x=base[0]+d[0];o.y=base[1]+d[1];o.z=base[2]+d[2];o.pose=rotMat(rt,r)
 }
}

