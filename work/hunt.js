// The guard shares the player's walkable surfaces. The only floor change is the stair landing.
const patrolStops=[
 [-4.26,12.5,0],[.23,14.3,0],[9.42,12.37,0],[10.8,18.9,0],[3.98,23.63,0],[9.7,27.08,0],
 [-4,4,0],[-3.67,-5.9,0],[1.61,-6.71,0],[4.93,-3.5,0],[1.7,3.36,0],[4.87,5.87,0],
 [0,-13.76,1],[0,-6,1],[0,4.32,1],[3.51,-9.84,1],[3.4,2.4,1],[-3.24,-1.93,1],[-2.23,4.1,1]
];
const pick=a=>a[Math.floor(Math.random()*a.length)];
let game,ai,showPanel='',typed='',music,headingTarget=0;
function invalidatePaths(){
 if(ai){ai.plan=0;ai.path=[]}
 leg='';trip=[];if(game)game.arrowAt=0;
}
function viaStairs(f){return f?[-4,-12.74]:[-4,-13.62]}
function routeFor(p,f,q,g){return routeOn(p,!!f===!!g?q:viaStairs(f),!!f)}
function choosePatrol(){
 const cross=Math.random()<.29;
 const list=patrolStops.filter(p=>p[2]===(cross?+!ai.f:+ai.f)&&distance(guard,p)>2.2);
 const q=pick(list.length?list:patrolStops);
 assign('patrol',q,!!q[2]);
}
function assign(mode,p,f){
 ai.mode=mode;ai.target=copyPos(p);ai.floor=!!f;ai.path=[];ai.plan=0;ai.wait=0;
}
function noise(p,f,radius,kind){
 if(auto||phase===2||fall)return;
 game.noise={kind,until:elapsed+1.5,radius};
 if(elapsed<protectedUntil||ai.mode==='chase'&&elapsed-ai.seen<.94)return;
 const closed=gates.filter(d=>d.f===+f&&d.progress<.97&&segment(p,guard,0,d.wall)).length;
 const reach=distance(guard,p)+closed*1.55+(ai.f!==!!f?4:0);
 if(reach>radius)return;
 if(ai.f!==!!f&&!onFlight(guard)&&!onFlight(p)&&distance(guard,landing)+distance(landing,p)>radius)return;
 assign('listen',p,f);ai.alert=elapsed+.27;ai.heard=kind;
}
function sight(p,f,q,g){
 if(f!==g&&!(onFlight(p)&&onFlight(q)))return false;
 if(Math.abs(heightAt(p,f)-heightAt(q,g))>3.9)return false;
 const list=f&&g?highWalls:walls;
 if(list.some(rect=>{const [,,w,d]=rect;if((d===.8||d===.84||d===.56||d===.47)&&w<3)return false;return segment(p,q,.015,rect)}))return false;
 return !gates.some(d=>d.f===+f&&d.progress<.97&&segment(p,q,.01,d.wall))
}
function seen(){
 if(hidden||auto||elapsed<protectedUntil)return false;
 const len=distance(guard,eye);
 const range=(quiet?3.25:game.running?10.7:8.75)*(game.power?.73:1)+(torch?1.3:0);
 return len<range&&facingPlayer(guard,len)&&sight(guard,ai.f,eye,upstairs)
}
function search(){
 ai.origin=copyPos(guard);ai.mode='search';ai.until=elapsed+5.5+Math.random()*2;
 ai.wait=elapsed+.95;ai.path=[];ai.scan=Math.random()<.5?-1:1;
}
function searchNext(){
 const angle=Math.random()*Math.PI*2;
 for(let i=0;i<9;i++){
  const q=[ai.origin[0]+Math.cos(angle+i)*2.05,ai.origin[1]+Math.sin(angle+i)*2.05];
  if(crossing(q,ai.f)!==ai.f||!staticWalk(...q,ai.f))continue;
  const path=routeOn(guard,q,ai.f);
  if(path.length&&path.length<4){ai.target=q;ai.floor=ai.f;ai.path=path;ai.scan*=-1;return}
 }
 ai.wait=elapsed+.85;
}
function steerGuard(dt){
 const state=patrolPose[0],mode=ai.mode;
 const move=(p,s)=>walkPatrol(guard,p,s,dt);
 if(mode==='listen'&&elapsed<ai.alert){move(null,0);return}
 if(mode==='search'){
  if(elapsed>=ai.until){choosePatrol();move(null,0);return}
  if(elapsed<ai.wait){state.yaw+=ai.scan*1.76*dt;move(null,0);return}
  if(!ai.path.length)searchNext();
 }else if(elapsed>=ai.plan){
  ai.path=routeFor(guard,ai.f,ai.target,ai.floor);
  ai.plan=elapsed+(mode==='chase'?.38:5.5);
 }
 while(ai.path.length&&distance(guard,ai.path[0])<.032)ai.path.shift();
 const next=ai.path[0];
 if(!next){
  move(null,0);
  if(mode==='patrol'){if(!ai.wait)ai.wait=elapsed+.7;if(elapsed>ai.wait)choosePatrol()}
  else if(mode==='listen'||mode==='chase'&&elapsed-ai.seen>.38)search();
  return
 }
 const speed=mode==='chase'?3.18:mode==='listen'?2.02:mode==='search'?1.1:1.29;
 const d=distance(guard,next),a=Math.min(dt*speed/d,1);
 const test=[guard[0]+(next[0]-guard[0])*a,guard[1]+(next[1]-guard[1])*a];
 const gate=blocked(test,ai.f,.29);
 if(gate){
  if(!gate.secret){if(!gate.open)toggleGate(gate,true)}
  else ai.plan=0;
  move(null,0);return;
 }
 if(!staticWalk(...test,ai.f)){ai.plan=0;ai.path=[];move(null,0);return}
 move(next,speed);
 const f=crossing(guard,ai.f);
 if(f!==ai.f){ai.f=f;ai.path=[];ai.plan=0}
 if(mode==='search'&&distance(guard,ai.target)<.14){ai.path=[];ai.wait=elapsed+1.01}
}
function patrol(dt){
 if(phase===2){updateRescue();return}
 elapsed+=dt;
 const visible=seen();
 if(visible){
  if(ai.mode!=='chase'){
   assign('chase',eye,upstairs);cue(...guard,158,43,.5,.85,'triangle');
  }
  ai.seen=elapsed;ai.target=eye.slice();ai.floor=upstairs;
 }else if(ai.mode==='chase'&&elapsed-ai.seen>3.8&&distance(guard,ai.target)<1.5)search();
 if(ai.mode==='chase'&&elapsed-ai.seen>8)search();
 steerGuard(dt);
 const watching=ai.mode==='chase'&&!auto;
 const close=distance(guard,eye)<.79&&ai.f===upstairs;
 if(!auto&&close&&elapsed>protectedUntil&&sight(guard,ai.f,eye,upstairs)&&(visible||hidden&&game.witness))capture();
 dlg.classList.toggle('danger',watching);
 if(music&&audio){
  music.gain.setTargetAtTime(watching?.105:.00001,audio.currentTime,watching?.09:.88);
  if(watching&&elapsed>=game.pulse){const n=game.beat=(game.beat||0)+1;game.pulse=elapsed+.35+.09*clamp(distance(eye,guard)/9);cue(...guard,97,36,.45,.29,'triangle');cue(...guard,n%2?1510:1061,485,.109,.09,'triangle',.08);const hz=[220,233,220,110,164.8,155.6,110,82.4][n%8];cue(...guard,hz,hz*.975,.196,.65,'triangle',.12)}
 }
}
function startChaseTrack(){
 if(!audio||!master)return;
 music=audio.createGain();music.gain.value=.00001;music.connect(master);
 for(const hz of [55,58.27,110,164.81]){
  const tone=audio.createOscillator();tone.type='triangle';tone.frequency.value=hz;
  const mod=audio.createOscillator(),v=audio.createGain();mod.frequency.value=hz<100?3.4:6.8;mod.type='sine';
  const depth=audio.createGain();depth.gain.value=.32;v.gain.value=.37;mod.connect(depth);depth.connect(v.gain);
  tone.connect(v);v.connect(music);tone.start();mod.start()
 }
}
function hideSpot(){
 if(onSteps()||phase===2||fall||auto)return null;
 if(hidden)return game.hide;
 return hides.find(h=>h.f===+upstairs&&distance(eye,h.p)<(h.kind==='铁柜'?1.47:1.58)&&!gates.some(d=>d.f===h.f&&d.progress<.97&&segment(eye,h.p,0,d.wall)))
}
function hideNow(){
 if(showPanel||transitioning||fall||auto||phase===2)return;
 const spot=hideSpot();if(!spot)return;
 if(hidden){
  hidden=false;game.hide=null;game.witness=false;dlg.classList.remove('sheltered');clearInput();return
 }
 game.witness=seen();
 if(game.witness){assign('chase',eye,upstairs);ai.seen=elapsed}
 hidden=true;game.hide=spot;game.running=false;game.runLock=false;clearInput();
 dlg.classList.toggle('sheltered',spot.kind==='铁柜');
 yaw=Math.atan2(eye[0]-spot.p[0],spot.p[1]-eye[1]);pitch=0;
 message(game.witness?'他看见你躲进去了！':'保持安静，等脚步声走远',2.3)
}
function cameraPos(){
 if(!hidden||!game.hide)return eye;
 const spot=game.hide,p=spot.p;
 if(spot.kind==='铁柜')return [p[0]+(p[0]<0?.64:-.64),p[1]];
 return [p[0],p[1]+.09]
}
function throwToken(){
 if(transitioning||showPanel||auto||hidden||fall||phase===2||onSteps())return;
 const t=tokens.find(x=>!x.active);
 if(!t){message('没有硬币了，靠近落点可拾回');return}
 const from=eye.slice(),f=upstairs;let end=from.slice();
 for(let d=.15;d<6;d+=.09){
  const q=[eye[0]+Math.sin(yaw)*d,eye[1]-Math.cos(yaw)*d];
  if(!canWalk(...q)||onFlight(q))break;end=q
 }
 Object.assign(t,{from,end,f,start:elapsed,active:true,hit:false});message('掷出硬币 · 金属声会引开巡查员',1.8);
}
function updateCoins(){
 for(const t of tokens){
  t.o.gone=!t.active;if(!t.active)continue;
  const u=clamp((elapsed-t.start)/.58);
  t.o.x=t.from[0]*(1-u)+t.end[0]*u;t.o.z=t.from[1]*(1-u)+t.end[1]*u;
  t.o.y=(t.f?4:0)+.032+(1-u)*1.2+u*(1-u)*2.35;
  t.o.h=.031;t.o.pose=basis(0,Math.PI*4*u);
  if(u===1&&!t.hit){
   t.hit=true;noise(t.end,t.f,17,'硬币');
   for(let i=0;i<3;i++)cue(...t.end,2150-i*211,850,.46/(1+i),.37,'triangle',i*.109);
  }
 }
}
function nextGoal(){
 if(game.south.step<3)return southGoals[game.south.step];
 if(!game.key)return {p:game.keySpot,f:true,label:keySpawns[previousSpawn].name,action:'钥匙'};
 if(!game.log)return {p:game.logSpot,f:true,label:game.logData.name,action:'值班簿'};
 if(!game.power)return {p:[-4.39,-.6],f:false,label:'西走廊配电箱',action:'断电'};
 return {p:[1.65,-7.62],f:false,label:'101 档案室',action:'密码锁'}
}
function guide(){
 const goal=nextGoal();
 if(game.arrowAt<elapsed||!game.arrow||game.arrowFloor!==upstairs||distance(eye,game.arrow)<.28){
  const route=routeFor(eye,upstairs,goal.p,goal.f);
  game.arrow=route[0]||goal.p;game.arrowFloor=upstairs;game.arrowAt=elapsed+.78
 }
 return [game.arrow,goal.f!==upstairs?(upstairs?'西楼梯下楼':'西楼梯上楼'):goal.label]
}
function drive(dt){
 if(phase===2||!auto)return;
 if(rest>0){rest-=dt;return}
 const goal=nextGoal(),id=goal.action+upstairs;
 if(game.south.step===3&&elapsed-game.south.signed<5.64)return;
 if(leg!==id||!trip.length){trip=routeFor(eye,upstairs,goal.p,goal.f);leg=id;stuck=0}
 const next=trip[0];if(!next){leg='';return}
 const dist=distance(eye,next),arrived=trip.length===1&&goal.f===upstairs&&dist<.07;
 const focus=arrived?goal.look||(!game.key?keyPosition:!game.log?game.logData.position:!game.power?breaker:door):next;
 const a=Math.atan2(focus[0]-eye[0],eye[1]-focus[1])-yaw;
 const diff=Math.atan2(Math.sin(a),Math.cos(a));yaw+=diff*(1-Math.exp(-6*dt));
 const tilt=arrived&&goal.look?goal.tilt:onSteps()?(goal.f?.38:-.44):arrived&&!game.log?-.33:-.07;
 pitch+=(tilt-pitch)*(1-Math.exp(-5*dt));
 if(arrived){
  if(Math.abs(diff)>.08)return;
  if(game.south.step===0)takeSlip();
  else if(game.south.step===1)tuneRadio(game.south.station);
  else if(game.south.step===2)answerRoll();
  else if(!game.key)takeKey();
  else if(!game.log)takeLog();
  else if(!game.power)tripSwitch(game.wire);
  else tryCode(game.code);
  leg='';rest=goal.look?(goal.action==='调频'?4.88:2.41):1.23;return
 }
 if(dist<.0001){trip.shift();return}
 if(Math.abs(diff)>1.1)return;
 const step=Math.min(.106,dt*3.04,dist);
 const dx=(next[0]-eye[0])*step/dist,dz=(next[1]-eye[1])*step/dist;
 const gate=blocked([eye[0]+dx,eye[1]+dz],upstairs,.32);
 if(gate){if(!gate.open)toggleGate(gate);return}
 const before=eye.slice();movePlayer(dx,dz,true);
 stuck=distance(before,eye)<.00001?stuck+dt:0;
 if(stuck>.35){leg='';stuck=0}
}
