function message(text,seconds=3){notice=text;noticeUntil=elapsed+seconds}
function distance(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function hush(){if(audio&&music)music.gain.setTargetAtTime(.00001,audio.currentTime,.18)}
function resetRound(){
 for(const p of doorPieces){p.o.x=.735+p.x;p.o.z=door[1]+p.z;p.o.pose=I}
 for(const [j,g] of archiveSets.entries())for(const p of g){p.o.x=p.x+3.4*j;p.o.y=p.y+.55;p.o.z=p.z-11.66;p.o.pose=I}
 resetPose();upstairs=false;randomizeKey();shot=null;dlg.classList.remove('won');$('nightDialogue').hidden=true;
 dollPieces.forEach(p=>{p.object.x=target[0]+p.x;p.object.y=p.y;p.object.z=target[1]+p.z});
 phase=0;alertUntil=0;protectedUntil=5;hidden=false;quiet=false;elapsed=0;notice='';noticeUntil=0;
 if(!walls.includes(lockedWall))walls.push(lockedWall);
 const logData=pick(keySpawns.filter(k=>k.name.slice(0,3)!==keySpawns[previousSpawn].name.slice(0,3)));
 const spot=([x,z])=>[x,z+(z>4?-1:1)];
 game={logData,logSpot:spot(logData.position),keySpot:spot(keyPosition),key:false,log:false,power:false,wire:pick(['A','B','C']),code:String(100+Math.floor(Math.random()*900)),lives:3,invincible:false,stamina:1,runLock:false,running:false,bump:0,pulse:0,arrowAt:-1,passage:false,steps:0};
 syncInvincibility();initSouth();
 book.forEach(({o,a,c})=>{o.x=logData.position[0]+a;o.z=logData.position[1]+c;o.gone=false});
 for(const o of mechanisms){o.y=1.405;o.col=[.99,.55,.18]}
 lockLight.col=[1,.14,.08];for(const t of tokens){t.active=false;t.o.gone=true}
 guard=pick([[4.9,-6],[1.6,-6.4],[4.92,4.88]]);ai={mode:'patrol',f:false,seen:-100};choosePatrol();
 for(const d of gates){d.open=!!d.f&&Math.random()<.28;d.progress=+d.open}
 eye=[0,15.31];yaw=pitch=act=travel=nextStep=0;
 updateGates(0);walkPatrol(guard,null,0,0);
 resetEffects();quietBtn.setAttribute('aria-pressed','false');dlg.classList.remove('danger','sheltered');
 hush();$('nightTime').textContent='07:19';
}
function setPilot(enabled){
 if(enabled&&(fall||showPanel))return;
 auto=enabled;leg='';trip=[];stuck=rest=0;clearInput();game.running=game.runLock=false;
 autoBtn.setAttribute('aria-pressed',String(auto));autoBtn.textContent=auto?'手动':'Auto';
 for(const b of dlg.querySelectorAll('#nightRun,#nightCoin,#nightQuiet,#nightHide'))b.disabled=auto;
 if(auto){
  quiet=hidden=game.witness=false;game.hide=null;quietBtn.setAttribute('aria-pressed','false');
  dlg.classList.remove('danger','sheltered');if(ai.mode==='chase')search()
 }else protectedUntil=Math.max(protectedUntil,elapsed+2);
}
function syncInvincibility(){
 const button=$('nightGod');
 button.setAttribute('aria-pressed',String(game.invincible));
 button.textContent=game.invincible?'无敌·开':'无敌';
}
function toggleInvincibility(){
 game.invincible=!game.invincible;
 if(game.invincible&&fall){
  game.lives=Math.min(3,game.lives+1);
  respawn();
 }
 syncInvincibility();
 message(game.invincible?'无敌已开启 · 免疫所有攻击':'无敌已关闭 · 注意躲避巡查员');
}
function capture(){
 if(game.invincible||auto||fall||phase===2)return;
 dismiss();silenceLine();hush();game.lives--;game.running=game.runLock=false;
 hidden=false;dlg.classList.remove('sheltered','danger');
 const turn=Math.atan2(guard[0]-eye[0],eye[1]-guard[1])-yaw;
 fall={start:performance.now(),base:pitch,height:1.56,yaw,turn:Math.atan2(Math.sin(turn),Math.cos(turn)),grab:0};
 clearInput();dlg.classList.add('caught');caption.textContent='';chapterFx?.cancel();
 playNote(80,480,.26,1.5,'triangle');playNote(435,122,.105,1.7,'sine',.15);
}
function respawn(){
 if(!game.lives||!fall)return;
 dismiss();eye=upstairs?landing.slice():game.south.step<3?[0,15.31]:[-4,4];yaw=upstairs?Math.PI/2:0;pitch=0;
 choosePatrol();ai.seen=-100;protectedUntil=elapsed+6;game.stamina=1;game.witness=false;game.arrowAt=0;
 fall=null;dlg.classList.remove('caught','danger');shade.style.opacity=0;caption.style.opacity=0;
 message('已保留线索 · 六秒内安全',3);
}
function liftAndDrop(t){
 const u=(t-fall.start)/1000;
 const rise=Math.sin(clamp(u/1.12)*Math.PI/2),drop=clamp((u-1.48)/.42)**2;
 fall.grab=ease(u,0,.31);yaw=fall.yaw+fall.turn*ease(u,0,.32);
 walkPatrol(guard,null,0,.03);
 fall.height=1.56+1.55*rise-2.91*drop;
 pitch=fall.base*(1-rise)-.91*rise-.27*drop;
 if(drop===1&&!fall.hit){fall.hit=true;playNote(162,32,.62,.83,'triangle')}
 shade.style.opacity=clamp((u-1.83)*9)*.86;
 if(u>2.26&&!showPanel)panelOpen('death')
}
function dismiss(){
 showPanel='';typed='';$('nightPanel').hidden=true;dlg.classList.remove('solving');clearInput()
}
function panelOpen(mode){
 clearInput();showPanel=mode;typed='';const el=$('nightPanel');el.hidden=false;dlg.classList.add('solving');
 const death=mode==='death',code=mode==='code';
 const btn=(id,label)=>'<button data-value="'+id+'">'+label+'</button>';
 if(mode==='tuner'){
  el.innerHTML='<section class="tuner"><small>南楼　 /　 晨读广播站</small><h2>接通点名录音</h2><p>缺席条背面　FM '+game.south.station+' MHz</p><div>'+frequencies.map(n=>btn(n,n)).join('')+'</div>'+btn('back','收起')+'<small id="alarmText">磁带日期　·　明天</small></section>';
  animate(el.firstElementChild,[{opacity:0,translate:'0 15px'},{opacity:1,translate:'0 0'}],320);
  return
 }
 const option=death?(game.lives?btn('continue','继续'):'')+btn('reset','重新开局'):code?[1,2,3,4,5,6,7,8,9,'删除',0,'确认'].map(a=>btn(a,a)).join(''):['A','B','C'].map(a=>btn(a,a)).join('');
 el.innerHTML='<section class="'+mode+'"><small>'+(death?'07 : 19　/　巡查记录':code?'101　/　电磁门禁':'1F　/　西楼配电箱')+'</small><h2>'+(death?(game.lives?'脚步停在了身后':'第三次铃声响了'):code?'输入档案室密码':'切断门禁回路')+'</h2><p>'+(death?(game.lives?'剩余 '+game.lives+' 次机会，已保留道具和机关进度。':'机会耗尽，重新开局将重置物品和密码。'):'值班簿记录　'+game.wire+' 区　/　'+game.code)+'</p>'+(code?'<output id="codeRead">· · ·</output>':'')+'<div>'+option+'</div>'+(death?'':btn('back','收起')+'<small id="alarmText">留意身后的脚步声</small>')+'</section>';
 animate(el.firstElementChild,[{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],300)
}
function inputPanel(k){
 if(!showPanel)return;
 if(showPanel==='death'){
  if(k==='continue')respawn();
  if(k==='reset'){dismiss();resetRound();started=last=introLast=performance.now();chapter('07 : 19   /   西楼','又是这一天',2200)}
  return
 }
 if(k==='back'){dismiss();return}
 if(showPanel==='tuner'){if(frequencies.includes(k))tuneRadio(k);else if(/^[123]$/.test(k))tuneRadio(frequencies[+k-1]);return}
 if(showPanel==='switch'){if(/^[ABC]$/.test(k))tripSwitch(k);return}
 if(k==='确认'){tryCode(typed);typed=''}
 else if(k==='删除')typed=typed.slice(0,-1);
 else if(/^\d$/.test(k)&&typed.length<3)typed+=k;
 if(showPanel==='code')$('codeRead').textContent=typed.padEnd(3,'·').split('').join(' ');
}
function alarm(){
 noise(eye,upstairs,23,'警报');cue(...eye,975,610,.37,.71,'square');
 if(showPanel)$('alarmText').textContent='验证错误，警报已响！'
}
function takeKey(){
 if(!upstairs||game.key||distance(eye,keyPosition)>1.62)return;
 game.key=true;phase=1;game.arrowAt=-1;cue(...eye,900,1850,.23,.53);message('取得配电箱钥匙')
}
function takeLog(){
 if(!upstairs||game.log||distance(eye,game.logData.position)>1.62)return;
 game.log=true;game.arrowAt=-1;book.forEach(({o})=>o.gone=true);
 cue(...eye,393,784,.26,.55);message('值班簿 · '+game.wire+' 区门禁密码 '+game.code)
}
function tripSwitch(letter){
 if(game.south.step<3||upstairs||distance(eye,breaker)>1.63||!game.key||!game.log||game.power)return;
 if(letter!==game.wire)return alarm();
 dismiss();game.power=true;game.arrowAt=-1;
 const lever=mechanisms['ABC'.indexOf(letter)];lever.y=1.269;lever.col=teal;
 lockLight.col=teal;cue(...breaker,310,32,.45,.89,'sawtooth');noise(eye,false,11,'电闸');
 message('门禁断电 · 去教室输入备用密码')
}
function tryCode(value){
 if(upstairs||distance(eye,door)>1.69||!game.power||phase===2)return;
 if(value!==game.code)return alarm();
 dismiss();hush();completeRescue()
}
function action(){
 if(showPanel||fall)return null;
 if(phase===2)return shot?.ready&&!shot.spoken?['叫醒周佳乐',callJia]:null;
 if(hidden)return ['离开'+game.hide.kind,hideNow];
 const localAction=southAction();if(localAction)return localAction;
 if(upstairs&&!game.key&&distance(eye,keyPosition)<1.6)return ['拿取钥匙',takeKey];
 if(upstairs&&!game.log&&distance(eye,game.logData.position)<1.6)return ['翻开值班簿',takeLog];
 if(!upstairs&&distance(eye,door)<1.68)return ['档案室密码锁',()=>game.power?panelOpen('code'):message('电磁锁通电中 · 先切断西走廊回路')];
 if(!upstairs&&!game.power&&distance(eye,breaker)<1.62)return ['检查配电箱',()=>game.south.step<3?message('配电箱锁定 · 先到南楼补签'):game.key&&game.log?panelOpen('switch'):message('需要配电箱钥匙和值班簿')];
 const d=gateNear(eye,upstairs);
 if(d)return [(d.open?'关闭':'推开')+(d.secret?'检修暗门':d.name+'门'),()=>toggleGate(d)];
 const coin=tokens.find(t=>t.active&&t.hit&&t.f===upstairs&&distance(t.end,eye)<1.24&&sight(eye,upstairs,t.end,t.f));
 if(coin)return ['拾回硬币',()=>{coin.active=false;cue(...eye,1550,1680,.135,.28)}];
 const spot=hideSpot();if(spot)return ['藏入'+spot.kind,hideNow];
 return null
}
function sneak(){if(auto||fall||phase===2||hidden||showPanel)return;quiet=!quiet;if(quiet)game.runLock=false;quietBtn.setAttribute('aria-pressed',String(quiet))}
function runToggle(){if(!auto&&!hidden&&!fall&&!showPanel){if(quiet)sneak();game.runLock=!game.runLock}}
