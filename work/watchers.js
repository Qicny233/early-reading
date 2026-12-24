// Two missing attendance slips, folded into hovering sentries.
const slips=[[12,-6.38],[-4,2.15]].map(home=>{
 const parts=[];
 function fold(x,y,z,w,h,d,roll,col,lit=0){
  const o=movable(0,0,0,w,h,d,col,lit);parts.push({o,x,y,z,roll})
 }
 const ivory=[.79,.735,.574],ink=[.072,.061,.052],red=[1.24,.19,.079];
 for(const a of [-1,1]){
  for(let j=0;j<5;j++)fold(a*(.13+.043*j),.037*j,-.022*j,.112,.48-.063*j,.029,-a*(.31+.171*j),j%2?paper:ivory);
  fold(a*.087,.038,.129,.077,.045,.017,.27*a,red,5);
  fold(a*.086,-.363,.015,.08,.42,.029,.074*a,ivory)
 }
 fold(0,.03,.062,.289,.305,.112,.7854,ivory);
 fold(0,.036,.121,.303,.096,.016,0,ink);
 fold(0,-.149,.136,.123,.123,.02,.785,red,5);
 return {home,parts}
});
function initSlips(){
 for(const s of slips){s.p=s.home.slice();s.route=[];s.r=0;s.lift=1.43;s.awake=false;s.engaged=false;poseSlip(s)}
}
function poseSlip(s){
 const R=basis(s.r);
 for(const {o,x,y,z,roll} of s.parts){
  const p=rotVec(R,x,y,z);o.x=s.p[0]+p[0];o.y=s.lift+y;o.z=s.p[1]+p[2];o.pose=rotMat(R,basis(0,roll));o.gone=phase===2
 }
}
function followSlips(dt){
 for(const s of slips){
  if(phase===2){poseSlip(s);continue}
  if(upstairs||hidden||auto||onSteps())continue;
  const x=s.p[0]-eye[0],z=s.p[1]-eye[1],r=Math.hypot(x,z);
  const visible=sight(eye,false,s.p,false);
  if(visible&&r<10)s.awake=true;
  if(!s.awake||r>17)continue;
  const depth=x*Math.sin(yaw)-z*Math.cos(yaw),dy=s.lift-(quiet?1.18:1.56),f=depth*Math.cos(pitch)+dy*Math.sin(pitch);
  const focal=(1+.53*game.zoom)*lens*Math.min(1.61,Math.max(.82,1.64*canvas.width/canvas.height));
  if(visible&&f>0&&Math.abs(x*Math.cos(yaw)+z*Math.sin(yaw))<f*canvas.width/canvas.height/focal+.43&&Math.abs(dy*Math.cos(pitch)-depth*Math.sin(pitch))<f/focal+.58)continue;
  if(r<.97&&visible){
   if(!s.engaged){s.engaged=true;noise(s.p,false,17,'纸页撕裂');foley('radio',...s.p,.75);message('纸影报出了你的位置 · 看着它后退')}
   continue
  }
  if(r>2)s.engaged=false;
  if(!s.to||distance(s.to,eye)>1.04){s.to=eye.slice();s.route=routeFor(s.p,false,s.to,false)}
  while(s.route.length&&distance(s.p,s.route[0])<.04)s.route.shift();
  const p=s.route[0];if(!p)continue;
  const u=Math.min(1,dt*1.53/distance(s.p,p)),q=s.p.map((a,i)=>a+(p[i]-a)*u);
  if(!staticWalk(...q,false)||blocked(q,false)||onFlight(q))continue;
  s.p=q;s.r=Math.atan2(-x,-z);s.lift=1.43+.064*Math.sin(elapsed*6);poseSlip(s)
 }
}
