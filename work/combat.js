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
 ai.hp=3;second={p:[12,-6.6],state:{f:false,mode:'patrol',seen:-100,hp:3},pose:{yaw:0,stride:0,swing:0}};
 alternate(()=>{choosePatrol();walkPatrol(guard,null,0,0)});
 Object.assign(game,{rack:pick(rackSites),gun:false,aim:false,zoom:0,fired:-10,hitAt:-10});
 dlg.classList.remove('armed','ads','marked','killed');
}
const launcher=[];
function forge(x,y,z,w,h,d,c,kind=0,angle=0,mat=0){
 const o=movable(0,0,0,w,h,d,c,mat);o.kind=kind;o.weapon=true;
 launcher.push({o,x,y,z,r:basis(0,0,angle)})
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
 game.gun=true;cue(...eye,1100,311,.41,.1,'triangle');cue(...eye,931,511,.28,.14,'triangle',.12);
 message('信号枪 ∞　空格射击 · 右键瞄准 · 命中三次击倒',5)
}
function aimGun(){if(game.gun&&!auto&&!fall&&!hidden&&!showPanel&&phase!==2)game.aim=!game.aim}
function triggerShot(){
 if(!game.gun||transitioning||auto||hidden||showPanel||fall||phase===2||elapsed-game.fired<.28)return;
 game.fired=elapsed;noise(eye,upstairs,62,'枪声');
 playNote(201,31,.62,.37,'triangle');playNote(831,116,.16,.133,'sawtooth');playNote(121,36,.26,.44,'triangle',.12);
 const ray=[Math.sin(yaw),-Math.cos(yaw)],y=ground()+(quiet?1.18:1.56)+bounce;
 let best=Infinity,hit;
 for(const {p,state} of [{p:guard,state:ai},second]){
  if(state.dead)continue;
  const x=p[0]-eye[0],z=p[1]-eye[1],r=x*ray[0]+z*ray[1];
  const dy=y+r*Math.tan(pitch+drift)-heightAt(p,state.f);
  if(r<=0||r>=best||dy<.03||dy>2.28||Math.abs(x*ray[1]-z*ray[0])>(dy>1.78?.34:.408)||!sight(eye,upstairs,p,state.f))continue;
  best=r;hit=state
 }
 game.kill=false;
 if(hit){
  game.hitAt=hit.hurt=elapsed;hit.hp--;
  if(!hit.hp){hit.dead=true;hit.mode='down';hit.path=[];game.kill=true;hit.witness=false;message('巡查员已倒下 · 本局不会再出现',3);playNote(450,65,.38,.76,'triangle',.15)}
  else playNote(1320,940,.23,.146,'triangle',.066)
 }
}
function weaponFrame(dt,cam,h,ratio){
 const held=game.gun&&!hidden&&!auto&&!fall&&phase!==2;
 const ads=held&&game.aim&&!showPanel,age=elapsed-game.fired;
 game.zoom+=(+ads-game.zoom)*(1-Math.exp(-dt*15));
 dlg.classList.toggle('armed',held);dlg.classList.toggle('ads',!!ads);dlg.classList.toggle('marked',held&&elapsed-game.hitAt<.21);dlg.classList.toggle('killed',!!game.kill);
 const k=game.zoom,recoil=held?Math.sin(Math.PI*clamp(age/.275)**.45):0;
 const R=basis(-yaw,0,pitch+drift),side=(1-k)*Math.min(.226,ratio*.21);
 const off=rotVec(R,side,-.217+.141*k+.009*Math.sin(travel*5)+recoil*.026,-.489+.085*recoil);
 const base=held?[cam[0]+off[0],h+off[1],cam[1]+off[2]]:[game.rack[0],.485+.054*Math.sin(elapsed*2),game.rack[1]];
 const rt=held?rotMat(R,basis(.058*(1-k),-.068*(1-k),.22*recoil)):basis(elapsed*.98,0,-.12);
 for(const {o,x,y,z,r} of launcher){
  o.gone=game.gun&&!held;o.held=held;const d=rotVec(rt,x,y,z);
  o.x=base[0]+d[0];o.y=base[1]+d[1];o.z=base[2]+d[2];o.pose=rotMat(rt,r)
 }
}

