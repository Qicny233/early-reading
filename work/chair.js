// The attendance bell doubles as the launch gantry on track 8.
const seatX=13,seatZ=29.35,berth=[11.53,28.25],seatParts=[];
let witnessedLaunch=false;
function seatPart(x,y,z,w,h,d,c,kind=0,mat=0,roll=0,tip=0,group='chair'){
 const o=movable(seatX+x,y,seatZ+z,w,h,d,c,mat);o.kind=kind;o.pose=basis(0,roll,tip);o.seat=true;
 seatParts.push({o,x,y,z,rot:o.pose,group});return o
}
solid(seatX,.088,seatZ,2.08,.176,1.66,carbon);
for(let i=0;i<36;i++){
 const a=i*Math.PI/18;sitePart(seatX+1.67*Math.sin(a),.035,seatZ+1.67*Math.cos(a),.235,.024,.058,i%3?gilt:litGold,5).pose=basis(a)
}
{
 const pad=[.49,.065,.038],frame=[.29,.38,.41],trim=[.92,.6,.188],ruby=[1.93,.11,.03],jacket=[.193,.361,.43],skin=[.95,.664,.424],hair=[.087,.061,.044];
 const add=seatPart;
 add(0,.69,0,1.11,.21,.99,frame);add(0,.83,-.01,.92,.16,.96,pad);
 add(0,1.57,.375,1,.24,1.58,pad,0,0,0,1.5);
 for(let i=0;i<8;i++)add(0,1.03+i*.159,.21+i*.012,.91,.155,.126,pad,1);
 add(0,.375,-.611,1.08,.117,.562,trim);
 add(0,2.337,.383,.92,.188,.92,trim,2,0,0,1.571);
 add(0,2.337,.26,.802,.126,.802,carbon,2,0,0,1.571);
 for(let j=0;j<12;j++){const a=j*Math.PI/6;add(.333*Math.sin(a),2.337+.333*Math.cos(a),.189,.026,.072,.016,litGold,0,5,-a)}
 add(0,2.337,.177,.027,.626,.024,ruby,0,5,0,0,'hand');
 for(const s of [-1,1]){
  add(s*.499,1.424,.36,.095,1.84,.168,trim);
  add(s*.522,.986,-.128,.156,.35,.84,frame);
  add(s*.522,1.18,-.128,.173,.069,.85,trim);
  add(s*.738,1.397,.206,.384,1.834,.384,frame,2);
  add(s*.738,2.314,.206,.387,.467,.387,pad,1);
  add(s*.738,2.61,.206,.043,.306,.043,trim,2);
  add(s*.738,2.784,.206,.134,.134,.134,ruby,1,5,0,0,'lamp');
  for(const h of [.51,.66,1.81,2.23])add(s*.738,h,.206,.439,.103,.439,trim,2);
  add(s*.738,.325,.206,.426,.31,.426,carbon,2);
  add(s*.738,.184,.206,.496,.065,.496,ruby,2,5);
  for(let i=0;i<5;i++)add(s*.738,.892+i*.166,-.002,.23,.066,.04,litGold,0,5,0,0,'lamp');
  for(let j=0;j<3;j++)add(s*(.983+j*.076),.807-j*.105,.283,.089,1.18-j*.202,.357,j===0?trim:pad,0,0,s*-.085);
  add(s*.348,1.553,-.343,.126,.747,.145,trim,0,0,s*-.12,0,'brace');
  add(s*.224,1.23,-.356,.511,.158,.147,carbon,0,0,0,0,'brace');
  add(s*.068,1.23,-.449,.104,.107,.039,ruby,0,5,0,0,'brace');
  add(s*.214,.687,-.786,.445,.132,.085,trim,0,0,0,0,'brace');
 }
 const body=(x,y,z,w,h,d,c,rx=0,rz=0)=>add(x,y,z,w,h,d,c,1,0,rz,rx,'rider');
 body(0,1.321,-.047,.641,.954,.493,jacket,.1);
 body(0,1.705,-.066,.4,.13,.4,porcelain);
 body(0,1.854,-.081,.418,.503,.419,skin,.2);
 body(0,1.991,-.05,.45,.353,.466,hair,.16);
 body(0,1.966,-.207,.442,.172,.223,hair,.16);
 for(const s of [-1,1]){
  body(s*.084,1.857,-.279,.073,.016,.012,hair);
  body(s*.322,1.425,-.09,.199,.53,.237,jacket,.18,s*.183);
  body(s*.393,1.284,-.275,.18,.189,.43,porcelain);
  body(s*.395,1.289,-.49,.151,.156,.171,skin);
  body(s*.165,.987,-.288,.276,.303,.799,midnight);
  body(s*.165,.755,-.61,.228,.618,.237,midnight);
  body(s*.165,.493,-.678,.233,.156,.391,porcelain)
 }
}
function rigSeat(time=-2){
 const latch=ease(time,.89,.77),sit=ease(time,0,1.04),lift=4.23*Math.max(0,time-5.07)**2;
 for(const {o,x,y,z,rot,group:g} of seatParts){
  o.gone=g==='rider'&&time<0;
  let p=[x,y,z],r=I;
  if(g==='brace'){
   const side=Math.sign(x),pin=side*.546;r=basis(side*1.79*(1-latch));
   const v=rotVec(r,x-pin,0,z+.36);p=[pin+v[0],y,v[2]-.36]
  }
  if(g==='rider'){
   r=basis(.76*(1-sit),-.61*(1-sit),.107*Math.sin(Math.PI*sit));
   const v=rotVec(r,x,y-1.3,z);p=[v[0]-.964*(1-sit),v[1]+1.3+.38*(1-sit)+.221*Math.sin(sit*Math.PI),v[2]-.57*(1-sit)]
  }
  if(g==='hand')r=basis(0,-Math.PI*2*clamp((time-1.6)/3.5));
  if(g==='lamp')o.col=time<1.3?[.56,.3,.065]:Math.sin((time-1.3)*time*3)>-.32?[2,.18,.047]:[1.1,.51,.06];
  o.x=seatX+p[0];o.y=p[1]+lift;o.z=seatZ+p[2];o.pose=rotMat(r,rot)
 }
 return lift
}
function resetChair(){
 rigSeat();$('skipRide').hidden=true;$('bellCount').hidden=true;dlg.classList.remove('launching')
}
function finishRide(){
 witnessedLaunch=true;$('skipRide').hidden=true;$('bellCount').hidden=true;
 shade.style.opacity=.54;panelOpen('death')
}
function liftAndDrop(t){
 if(showPanel)return;
 if(fall.twin)alternate(()=>carry(t));else carry(t)
}
function carry(t){
 const f=fall,u=(t-f.start)/1000,dt=clamp(u-(f.prev||0),0,.08);f.prev=u;
 if(!f.origin){f.origin=eye.slice();f.floor=upstairs;f.bearing=yaw;f.ring=-1;f.step=0;f.grab=0}
 const b=ease(u,0,.65);
 f.grab=b;drift=bounce=0;
 if(u<.83){
  yaw=f.yaw+f.turn*b;pitch=f.base*(1-b)-.39*b;
  f.height=ground()+1.56+.413*b;walkPatrol(guard,null,0,dt);return
 }
 if(!f.arrival){
  if(!f.go){assign('escort',berth,false);f.go=true}
  const far=ai.f||distance(guard,berth)>4;
  const scale=far?1+ease(u,1.5,1)*12:2;
  for(let i=0;i<Math.max(1,Math.ceil(dt*scale/.045));i++){
   const d=dt*scale/Math.max(1,Math.ceil(dt*scale/.045));elapsed+=d;
   updateGates(d);steerGuard(d);
   if(!ai.f&&distance(guard,berth)<.08){f.arrival=u;break}
  }
  upstairs=ai.f;eye=guard.slice();const a=patrolPose[0].yaw;
  const turn=Math.PI-a-yaw;yaw+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-dt*6));
  pitch=-.32+.036*Math.cos(patrolPose[0].stride);
  f.height=heightAt(guard,ai.f)+2.24+.077*Math.sin(patrolPose[0].stride);
  if(u>f.step){f.step=u+.363;playNote(123,45,.35,.31)}
  shade.style.opacity=.47*ease(u,1.42,.55)*+far;
  if(!f.arrival)return
 }
 const v=f.time=u-f.arrival,go=ease(v,0,1.56),burn=ease(v,4.1,.98),zoomOut=ease(v,3.1,2.1);
 const launch=f.lift=rigSeat(v);
 const impact=Math.sin(v*60)*burn*(1-ease(v,5.2,.8));
 f.grab=1-ease(v,.66,1.34);
 patrolPose[0].yaw=1.12+go*.87;walkPatrol(guard,null,0,dt);
 dlg.classList.add('launching');shade.style.opacity=.64*(1-ease(v,0,.343));
 const wide=innerWidth<innerHeight?1.28:1;
 const a=1.08-.86*go-.59*zoomOut;
 const r=(4.51-1.57*go+2.74*zoomOut)*wide;
 eye=[seatX+Math.sin(a)*r,seatZ-Math.cos(a)*r];
 f.height=1.28+.5*go-1.11*zoomOut+.03*impact;
 yaw=Math.PI+a+.006*impact;
 pitch=Math.atan2(1.37+launch*.93-f.height,r)+impact*.008;
 const count=$('bellCount');count.hidden=false;
 const ring=v<1.64?0:Math.min(5,1+Math.floor((v-1.64)/.865));
 if(ring!==f.ring){
  f.ring=ring;count.textContent=['迟 到 登 记','03','02','01','点 火',''][ring];
  if(!ring)playNote(633,110,.23,.87,'triangle');
  else if(ring<5){
   playNote(310+ring*109,640+ring*110,.23,.58,'triangle');playNote(66,30,.28,.62);
   if(ring===1)playNote(686,32,.41,.21,'sawtooth')
  }else{playNote(187,38,.51,1.84,'triangle');playNote(72,822,.195,1.87,'sawtooth')}
 }
 if(v>7.11)finishRide()
}
function launchFX(c,project,halo){
 const v=fall?.time;if(v==null)return;
 const fire=ease(v,4.04,1.21),lift=fall.lift;
 c.save();c.globalCompositeOperation='lighter';
 for(const s of [-1,1]){
  const x=seatX+s*.738;
  halo(x,2.784+lift,seatZ+.206,.73,'#ff4216',.28+.33*Math.sin(v*v*3)+.29*fire);
  if(fire>0)halo(x,.15+lift,seatZ,.94+fire*1.136,'#ff7c27',fire*.92);
  for(let j=0;j<102*fire;j++){
   const seed=j*73.519,age=(v*.94+j*.3941)%1,r=(.6+2.56*fire)*age;
   const smoke=j%3===0,dy=smoke?.14+age*.77:lift*(1-age)+Math.sin(age*3.14)*(j%7)*.21;
   const p=project(x+Math.cos(seed)*r,dy,seatZ+.17+Math.sin(seed)*r);if(!p)continue;
   const [a,b,d]=p;
   c.globalAlpha=(1-age)*fire*(smoke?.19:.94);
   c.fillStyle=smoke?'#e2e0d4':j%2?'#ff7b26':'#fff8bc';
   if(smoke){c.beginPath();c.arc(a,b,(.12+age*.51)*c.canvas.height/d,0,6.29);c.fill()}
   else c.fillRect(a,b,2,3+age*6)
  }
  if(lift>0)for(let j=0;j<10;j++)halo(x,lift-.14-j*.292,seatZ,.323+.026*j,j<4?'#ffe294':'#ff641d',1-j*.093)
 }
 c.restore()
}
resetChair();
