// Interactive sliding leaves are built in the same space as the navigation barriers.
const gates=[],book=[],tokens=[],mechanisms=[];
function movable(...args){const o=propBox(...args);o.live=true;return o}
function gate(x,z,f,name,hiddenPanel=false){
 const d={x,z,f,name,secret:hiddenPanel,progress:0,open:false,parts:[],wall:[x,z,.15,1.98]};
 function detail(dx,y,dz,w,h,b,c,m){
  const o=movable(x+dx,y+4*f,z+dz,w,h,b,c,m);
  d.parts.push({o,dz})
 }
 detail(0,1.38,0,.122,2.76,1.96,hiddenPanel?patina:walnut,hiddenPanel?2:3);
 for(const s of [-1,1]){
  if(hiddenPanel){
   detail(.071*s,.59,0,.021,1.21,1.96,[.16,.28,.26],2);
   detail(.076*s,1.19,0,.035,.034,1.96,steel,0);
   for(let i=0;i<5;i++)detail(.078*s,1.54+i*.06,0,.022,.022,.98,midnight,0);
   detail(.093*s,1.35,.63,.024,.059,.064,[1,.55,.24],5)
  }else{
   detail(.071*s,.69,0,.025,1.21,1.75,patina,2);
   detail(.072*s,1.96,0,.02,.86,1.49,[.12,.17,.18],0);
   for(const dz of [-.46,0,.46])detail(.11*s,1.96,dz,.034,.85,.042,steel,0);
   detail(.094*s,1.5,0,.05,.063,1.54,trim,3);
   detail(.097*s,2.59,0,.03,.042,.53,light,5)
  }
  detail(.113*s,1.11,-.73,.06,.366,.055,brass,3);
 }
 gates.push(d);return d;
}
gate(1.35,-9.8,1,'实验室');gate(-1.35,-1.95,1,'阅览室');gate(-1.35,4,1,'阅览室');gate(1.35,0,1,'音乐室');
gate(-2,-6,0,'教室');
const secretGate=gate(-2,2.85,0,'检修暗道',true);
for(const z of [1.84,3.86]){
 box(-1.55,1.44,z,1.01,2.88,.09,iron,true);
 box(-1.55,.56,z,1.01,1.12,.12,patina);
 box(-1.55,2.55,z,1.04,.068,.14,brass)
}
box(-1.55,2.87,2.85,1.05,.16,2.08,iron);
box(-1.55,2.75,2.85,.16,.039,.75,light);
for(const z of [1.73,3.97])box(-2.14,1.42,z,.095,2.87,.071,steel);
walls.push([-5.15,-3,.91,.74]);
const breaker=[-5.39,-.6],dial=[1.65,-8.7];
for(let i=0;i<3;i++){
 const z=-.6+(i-1)*.194;
 box(-5.395,1.34,z,.086,.314,.142,rubber);
 mechanisms.push(movable(-5.31,1.405,z,.099,.138,.096,[.99,.55,.18],5));
}
box(-5.329,1.66,-.6,.083,.04,.636,light);
box(2.878,1.34,-8.443,.426,.69,.117,midnight);
for(let i=0;i<9;i++)box(2.878+(i%3-1)*.103,1.29+(1-Math.floor(i/3))*.107,-8.37,.069,.069,.03,paper);
const lockLight=movable(2.878,1.56,-8.362,.30,.073,.043,[1,.14,.08],5);
const notebook=(a,b,w,h,d,c,m)=>{const o=movable(0,b,0,w,h,d,c,m);book.push({o,a,c:0});return o};
notebook(0,4.971,.425,.067,.54,[.6,.074,.039],3);
notebook(0,5.011,.393,.035,.507,paper,0);
notebook(0,5.036,.43,.017,.54,[.71,.164,.08],3);
notebook(-.158,5.05,.025,.014,.54,brass,5);
notebook(.041,5.05,.191,.014,.165,paper,8);
for(let i=0;i<3;i++){notebook(.04,5.061,.149,.009,.012,midnight);book[book.length-1].c=(i-1)*.038}
for(let i=0;i<3;i++){
 const o=movable(0,.05,0,.087,.128,.087,brass,7);o.kind=2;
 tokens.push({o,active:false})
}
const hides=[{p:locker,f:0,kind:'铁柜'},{p:secondLocker,f:0,kind:'铁柜'}];
for(const z of [-4,0,4])for(const x of [0,3.4])hides.push({p:[x,z],f:0,kind:'桌下'});
for(const p of [[-3.69,-3.56],[-3.7,5.44],[3.75,-12.4],[3.75,-6.11],[3.67,4.84]])hides.push({p,f:1,kind:'桌下'});
const copyPos=p=>[p[0],p[1]];
function heightAt(p,f){return f?4:p[0]<-2?Math.min(4,Math.max(0,(-7.1-p[1])*2/3)):0}
function onFlight(p){return p[0]<-2.3&&p[1]<-7.1}
function crossing(p,f){return onFlight(p)?p[1]<=-13.1:!!f}
function segment(a,b,r,rect){
 let lo=0,hi=1;
 for(let j=0;j<2;j++){
  const v=b[j]-a[j],k=rect[j]-a[j],e=rect[j+2]*.5+r;
  if(Math.abs(v)<.00001){if(Math.abs(k)>=e)return false;continue}
  const l=(k-e)/v,h=(k+e)/v;
  lo=Math.max(lo,Math.min(l,h));hi=Math.min(hi,Math.max(l,h));
  if(lo>=hi)return false;
 }
 return true
}
function gatesHere(f){return gates.filter(d=>d.f===+f)}
function staticWalk(x,z,f){
 if(x<=-5.77||z<=-14.76)return false;
 if(f||z<7){if(x>=5.77||f&&z>=6.76)return false}
 else if(z>=34.9||x>=(z<17.23?12.74:17.72))return false;
 if(x<-2&&z<-7.1&&(!f||z>-13.1)&&(x<-5.47||x>-2.53))return false;
 return !(f?highWalls:walls).some(([a,b,w,d])=>Math.abs(x-a)<w/2+.2&&Math.abs(z-b)<d/2+.2)
}
function blocked(p,f,r=.21){return gates.find(d=>d.f===+f&&d.progress<.975&&Math.abs(p[0]-d.x)<r+.08&&Math.abs(p[1]-d.z)<r+.99)}
function canWalk(x,z){return staticWalk(x,z,upstairs)&&!blocked([x,z],upstairs)}
function movePlayer(dx,dz,diagonal=false){
 const x=eye[0]+dx,z=eye[1]+dz;
 if(diagonal&&canWalk(x,z)){eye[0]=x;eye[1]=z}
 else{
  if(canWalk(x,eye[1]))eye[0]=x;
  else if(Math.abs(dx)>.008&&!quiet)bump();
  if(canWalk(eye[0],z))eye[1]=z;
  else if(Math.abs(dz)>.008&&!quiet)bump();
 }
 upstairs=crossing(eye,upstairs);
}
function bump(){
 if(elapsed>game.bump){game.bump=elapsed+1.25;noise(eye,upstairs,game.running?10:4,'碰撞');cue(...eye,153,57,.21,.23,'triangle')}
}
function gateNear(p,f,r=1.43){
 return gates.find(d=>d.f===+f&&Math.abs(d.x-p[0])<r&&Math.abs(d.z-p[1])<1.24)
}
function toggleGate(d,byAI=false){
 if(!d||d.open&&byAI)return false;
 if(d.open&&((d.f===+upstairs&&Math.abs(eye[0]-d.x)<.42&&Math.abs(eye[1]-d.z)<1.25)||(d.f===+ai.f&&Math.abs(guard[0]-d.x)<.49&&Math.abs(guard[1]-d.z)<1.31))){
  message('门口有人，暂时关不上',1.3);return false
 }
 d.open=!d.open;
 if(d.secret){game.passage=d.open;invalidatePaths();message(d.open?'发现暗道 · 从后排直达西走廊':'检修暗道已合上')}
 if(!byAI)noise(eye,upstairs,d.secret?9:quiet?3.5:8,'推门');
 cue(d.x,d.z,d.open?191:326,d.open?383:78,.15,.57,'triangle');
 cue(d.x,d.z,170,39,.31,.25,'sine',.42);return true
}
function updateGates(dt){
 for(const d of gates){
  if(!d.open&&d.progress>.95&&((d.f===+ai.f&&Math.abs(guard[0]-d.x)<.35&&Math.abs(guard[1]-d.z)<1.26)||(d.f===+upstairs&&Math.abs(eye[0]-d.x)<.32&&Math.abs(eye[1]-d.z)<1.23)))d.open=true;
  d.progress=clamp(d.progress+dt*(d.open?1.9:-2.5));
  for(const {o,dz} of d.parts){o.z=d.z+dz+2.19*ease(d.progress,0,1);o.gone=d.progress>=.999}
 }
}
