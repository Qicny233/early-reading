const jobColors=['#ffca76','#68e5d6'];
function planJobs(order){
 const pool=[
 {p:game.keySpot,look:keyPosition,tilt:-.36,f:true,label:keySpawns[previousSpawn].name,action:'取钥匙'},
 {p:[-4.39,-.6],look:breaker,tilt:-.1,f:false,label:'西走廊',action:'恢复供电'},
 {...southGoals[1],action:'广播调频'},
 {...southGoals[2],action:'升旗台答到'},
 {...eastGoals[1],action:'查借阅记录'}];
 const ids=[0,1,2,3,4];for(let i=4;i;i--){let j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 game.jobs=(order||ids.slice(0,2)).map(id=>({...pool[id],id,done:false}));
 game.exitGoal={p:[1.65,-7.62],look:door,tilt:-.06,f:false,label:'101 档案室',action:'输入密码',id:5};
 game.cells=[new Set(),new Set()];game.mapTime=-1;
 $('quest').classList.toggle('small',innerHeight>innerWidth||innerHeight<510);$('atlas').classList.remove('big');syncJobs()
}
function nextGoal(){return game.jobs.find(j=>!j.done)||game.exitGoal}
function syncJobs(){
 const active=nextGoal();
 $('orders').innerHTML=game.jobs.map((j,i)=>'<div style="--ink:'+jobColors[i]+'"><b>'+(j.done?'✓':i+1)+'</b><span>'+j.action+'<small>'+(j.f?'2F ':'1F ')+j.label+'</small></span><em>'+(j.done?'已完成':active===j?'进行中':'未开始')+'</em></div>').join('');
 $('questTop').textContent='本局任务　'+game.jobs.filter(j=>j.done).length+' / 2';
 game.arrowAt=-1;game.mapTime=-1;leg='';trip=[]
}
function finishJob(id){
 const job=game.jobs.find(j=>j.id===id&&!j.done);if(!job)return;
 job.done=true;syncJobs();foley('tick',...eye,.25,0,1,1.23,true);
 const final=nextGoal().id===5;
 message('✓ '+job.action+(final?'　去 101 核对房间密码':'　下一站 · '+nextGoal().label),4);
 if(final){lockLight.col=teal;echoLine('两项已核验。回一楼教室，按门禁上的房间顺序输入密码。',5)}
}
function doJob(id,pilot=false){
 if(id===0)takeKey();
 if(id===1){if(!pilot)return panelOpen('switch');tripSwitch(game.wire)}
 if(id===2){if(!pilot)return panelOpen('tuner');tuneRadio(game.south.station)}
 if(id===3){game.south.step=2;answerRoll()}
 if(id===4){game.stamp=true;cue(...catalog,470,49,.48,.19);echoLine('最后借阅人　周佳乐　·　101 档案室。'+(game.dickPistol?'':'  旧书库的铜架上有遗失的道具。'),5)}
 if(id===5)return pilot?tryCode(game.code):panelOpen('code');
 finishJob(id)
}
function nearbyJob(){
 for(const j of game.jobs){
  if(j.done||j.f!==upstairs||distance(eye,j.look)>[1.6,1.63,2.19,3.39,2.28][j.id])continue;
  return [j.action,()=>doJob(j.id)]
 }
 if(upstairs)return null;
 if(distance(eye,door)<1.68)return ['档案室密码锁',()=>nextGoal().id===5?doJob(5):message('先核验两项任务 · '+nextGoal().action)];
 if(distance(eye,boardSpot)<2.4)return ['查看缺席条',()=>echoLine('今日核验　'+game.jobs.map(j=>j.action).join(' / ')+'　·　广播 FM '+game.south.station)];
 if(!game.gym&&distance(eye,scoreDesk)<2.04)return ['停表引开巡查员',stopClock];
 return null
}
function drawAtlas(){
 const expanded=$('atlas').classList.contains('big'),canvas2=$('floorPlan'),c=canvas2.getContext('2d');
 const f=+upstairs,visited=game.cells[f],list=f?highWalls:walls;
 const X=Math.floor(eye[0]),Z=Math.floor(eye[1]),key=X+':'+Z;
 if(game.place!==key+f||game.mapTime===-1){
  game.place=key+f;
  for(let i=X-4;i<=X+4;i++)for(let k=Z-4;k<=Z+4;k++){
   const q=[i+.5,k+.5];if(distance(q,eye)<4.3&&sight(eye,upstairs,q,upstairs))visited.add(i+':'+k)
  }
 }
 const size=canvas2.width,S=expanded?size/54:size/21,origin=expanded?[6,10]:eye;
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#09181e';c.fillRect(0,0,size,size);c.save();
 c.translate(size/2,size/2);c.scale(S,S);c.translate(-origin[0],-origin[1]);
 c.beginPath();for(const cell of visited){const [x,z]=cell.split(':').map(Number);c.rect(x-.21,z-.21,1.42,1.42)}
 c.fillStyle='#224046';c.fill();c.save();if(!expanded)c.clip();
 c.fillStyle='#95aaa8';for(const [x,z,w,d] of list)c.fillRect(x-w/2,z-d/2,Math.max(.14,w),Math.max(.14,d));
 for(const gate of gates)if(+gate.f===f&&!gate.open){c.fillStyle='#cb9661';c.fillRect(gate.x-.11,gate.z-1,.22,2)}
 c.restore();
 function mark(q,color,label){
  const a=q[0]-origin[0],b=q[1]-origin[1],r=Math.max(1,Math.max(Math.abs(a),Math.abs(b))*S/(size*.43));
  c.beginPath();c.arc(origin[0]+a/r,origin[1]+b/r,(label?18:11)/S,0,Math.PI*2);c.fillStyle=color;c.fill();
  if(label){c.fillStyle='#07141c';c.textAlign='center';c.font='bold '+(23/S)+'px sans-serif';c.fillText(label,origin[0]+a/r,origin[1]+b/r+8/S)}
 }
 for(const {p,state} of [{p:guard,state:ai},second])if(!state.dead&&state.f===upstairs&&distance(eye,p)<=8)mark(p,'#ff6359');
 game.jobs.forEach((j,i)=>{if(!j.done)mark(j.p,jobColors[i],j.f===upstairs?String(i+1):j.f?'↑':'↓')});
 if(nextGoal().id===5)mark(game.exitGoal.p,'#fff0b6','★');
 c.translate(...eye);c.rotate(yaw);c.scale(1/S,1/S);c.fillStyle='white';c.beginPath();c.moveTo(0,-21);c.lineTo(-14,15);c.lineTo(0,8);c.lineTo(14,15);c.closePath();c.fill();c.restore();
 $('whichFloor').textContent=(f?'2F':'1F')+(expanded?'　全图 · 再点收起':'　＋')
}
