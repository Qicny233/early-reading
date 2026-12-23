const southGoals=[
 {p:[0,12.06],f:false,label:'公告栏',action:'取缺席条',look:boardSpot,tilt:.06},
 {p:[9.56,11.63],f:false,label:'广播室',action:'调频',look:deckSpot,tilt:-.075},
 {p:[7,27.85],f:false,label:'升旗台',action:'补签',look:poleSpot,tilt:.09}
];
function southRoom(){
 if(upstairs||eye[1]<7)return '';
 if(eye[1]>17)return eye[1]>26&&Math.abs(eye[0]-7)<4?'升旗台':'南操场';
 return eye[0]>6?'广播室':'公告栏大厅'
}
function initSouth(){
 const station=pick(frequencies);
 game.south={step:0,station,ink:0,onAir:-100,signed:-100,next:0,epoch:0,line:'',until:-1,invert:0,seenField:false};
 $('nightEcho').textContent='';$('nightEcho').style.opacity=0;
 campusMotion(0);
}
function echoLine(s,duration=4.7){
 const route=game.south;route.until=elapsed+duration;route.line=s;
 $('nightEcho').textContent=s;$('nightEcho').style.opacity=1
}
function southAction(){
 const r=game.south;
 if(upstairs||eye[1]<7)return null;
 const [x,z]=eye;
 if(Math.abs(x)<2.49&&z>=10.76&&z<12.72)return r.step===0?['取下缺席条',takeSlip]:['查看公示栏',()=>echoLine(r.step===3?'所有人的缺席时间都变成了 07:19。':'缺席条背面写着　FM '+r.station+'　·　明日 07:19')];
 if(x>7.25&&x<11.88&&z>10.59&&z<12.02)return ['操作调音台',()=>r.step===0?echoLine('收音机上夹着一行字　「频率在大厅的红签背面。」'):r.step===1?panelOpen('tuner'):playArchive];
 if(Math.abs(x-7)<2.45&&z>27.49&&z<29.49)return r.step<2?['检查签到处',()=>echoLine('「先听广播，再替缺席的人答到。」')]:r.step===2?['替周佳乐答到',answerRoll]:['查看签名',()=>echoLine('签名栏里，写的是「西楼 101」。')];
 return null
}
function takeSlip(){
 const r=game.south;if(r.step||upstairs||distance(eye,boardSpot)>3.64)return;
 chapterFx?.cancel();r.step=1;r.ink=elapsed;game.arrowAt=-1;
 cue(0,10.6,813,96,.23,.41,'triangle');
 echoLine('周佳乐缺席　明日 07:19　FM '+r.station,5.2)
}
function tuneRadio(freq){
 const r=game.south;if(r.step!==1||southRoom()!=='广播室'||distance(eye,deckSpot)>3.03)return;
 if(freq!==r.station){
  noise(eye,false,14,'串台声');cue(...deckSpot,1702,217,.15,.53,'sawtooth');
  if(showPanel)$('alarmText').textContent='只有杂音，看看缺席条背面的频率。';return
 }
 dismiss();game.arrowAt=-1;r.step=2;playArchive()
}
function playArchive(){
 const r=game.south;
 silenceLine();r.onAir=elapsed;r.heard=false;
 echoLine('「不管了，佳乐，你在哪？」　明天的录音里，怎么会有我的声音？',4.15);
 cue(...deckSpot,512,151,.31,.17,'triangle');noise(eye,false,12,'广播声');
 if(!audio||audio.state!=='running'){playVoice(2);return}
 // Reuse the narrator's actual opening line. Only the tape copy is band-limited.
 const src=audio.createBufferSource(),band=audio.createBiquadFilter(),amp=audio.createGain();
 src.buffer=getVoice(2);src.playbackRate.value=.939;band.type='bandpass';band.frequency.value=1290;band.Q.value=.59;
 amp.gain.value=1.38;src.connect(band);band.connect(amp);amp.connect(master);
 const delay=audio.createDelay(.5),ref=audio.createGain();delay.delayTime.value=.218;ref.gain.value=.23;
 band.connect(delay);delay.connect(ref);ref.connect(master);
 reader=src;src.start(audio.currentTime+.28);
 src.onended=()=>{src.disconnect();if(reader===src)reader=null};
}
function answerRoll(){
 const r=game.south;if(r.step!==2||southRoom()!=='升旗台'||distance(eye,poleSpot)>3.45)return;
 r.step=3;r.signed=elapsed;game.arrowAt=-1;protectedUntil=Math.max(protectedUntil,elapsed+5.4);
 r.aim=yaw;r.look=pitch;
 echoLine('签到簿上的字在倒着写。抬头。',3.2);
 noise(eye,false,20,'升旗铃');
 cue(7,30,706,689,.46,3.6);cue(7,31,1411,1362,.177,2.59,'sine',.12);
 cue(7,34,126,29,.62,4.36,'triangle',.62);
}
function campusMotion(dt){
 const r=game.south,t=elapsed,ink=r.step?ease(t-r.ink,0,1.17):0,run=t-r.onAir;
 const since=t-r.signed,inv=r.invert=r.step===3?ease(since,.47,3.81):0;
 for(const [i,o] of noticeFaces.entries())o.gone=i!==+(ink>.57);
 for(const {o,x,i} of leaflets){
  const d=r.step?ease(t-r.ink,.032*i,1.66):0;
  o.x=x+d*.28*Math.sin(i*8);o.z=10.664+d*(.35+.047*i);o.y=.65-d*.623+.127*Math.sin(d*3.14);
  o.pose=basis(0,.042*Math.sin(2.5*t+i)*(1-d),1.57*d);
  o.gone=i===7&&!!r.step
 }
 for(const {o,i,x,a} of spools){
  const k=a+(i===0?1:-1)*(t*.29+Math.min(run,8)*3.82);
  o.x=x+.157*Math.cos(k);o.y=1.63+.157*Math.sin(k);o.pose=basis(0,k)
 }
 for(const {x,o} of vu){
  const a=.51*Math.sin(t*15+x)*(run<6?1:.09)-.19;
  o.x=x+.058*Math.sin(a);o.y=1.59+.063*Math.cos(a);o.pose=basis(0,-a)
 }
 signals.forEach((o,i)=>o.col=(i<((run<6?10:3)+Math.sin(t*8)*4)?litGold:patina));
 for(const [i,o] of flagBands.entries()){
  const wave=i/24,a=wave*6-t*2.4;
  o.x=7.103+i*.106;o.y=3.71+3.982*inv+wave*(Math.sin(a)*.119-.214);o.z=30.26+wave*.225*Math.sin(a);
  o.pose=basis(-.49*wave*Math.cos(a),.012*wave*Math.sin(a));
 }
 strangeClock.y=8.24+32*(1-inv);upsideTitle.y=6.05+32*(1-inv);
 strangeClock.gone=upsideTitle.gone=!inv;
 for(const {o,x,z,s,k} of looseScorecards){
  o.gone=!inv;if(!inv)continue;
  const d=(s*since+k)%7;o.x=x+.67*Math.sin(d+k);o.y=.165+d*1.543;o.z=z+.38*Math.cos(k+d);
  o.pose=basis(k+d,d*1.19,d*1.641)
 }
 if(!dt)return;
 if(r.step===3&&since<5.53&&!hidden&&!fall){
  if(look||['w','a','s','d','q','r','arrowleft','arrowright','arrowup','arrowdown'].some(k=>keys.has(k))||joyId!==null)r.freeLook=true;
  if(!r.freeLook){
   const a=Math.atan2(6.22-eye[0],eye[1]-33)-r.aim;
   yaw=r.aim+Math.atan2(Math.sin(a),Math.cos(a))*ease(since,0,1.45);
   pitch=r.look+(.73-r.look)*ease(since,.16,3.01)-.755*ease(since,4.01,1.51)
  }
 }
 if(r.step===3&&since>=4.56&&!r.back){r.back=true;echoLine('西楼倒过来了。穿过大厅，回西楼梯。',5.33)}
 if(r.step===2&&run>4.2&&!r.heard){
  r.heard=true;echoLine('三声敲击，从南操场的升旗台传来。',4.1);
  for(let j=0;j<3;j++)cue(10.8,18.7,335,93,.86,.4,'triangle',j*.35)
 }
 $('nightEcho').style.opacity=clamp((r.until-t)*3);
 if(!r.seenField&&eye[1]>17.42){
  r.seenField=true;cue(7,30,703,417,.51,2.31);cue(3,25,116,39,.64,2.9,'triangle',.64)
 }
}
function southSound(t){
 const r=game.south,room=southRoom();
 if(!room)return false;
 const field=eye[1]>17,studio=!field&&eye[0]>6;
 const now=audio.currentTime;
 wind.frequency.setTargetAtTime(field?1540:studio?(elapsed-r.onAir<4?2550:775):415,now,.4);
 hum.gain.setTargetAtTime(field?.012:studio?.066:.033,now,.52);
 if(t>r.next){
  r.next=t+(field?2330:studio?506:1030);
  if(studio)cue(9.5,10,800+52*(r.epoch%2),198,.077,.075,'triangle');
  else if(field){
   for(let j=0;j<5;j++)cue((r.epoch%2?13:2)+(r.epoch%2?-1:1)*j*2.6,24,186-j*5,41,.69,.218,'triangle',j*.307);
   cue(7,30,1828,1518,.142,.9,'sine',.81);
  }else{
   cue(0,10.6,r.epoch%2?1108:816,282,.21,.084,'triangle');
   cue(-4,7.22,533,174,.072,.152,'triangle',.235)
  }
  r.epoch++
 }
 return true
}
