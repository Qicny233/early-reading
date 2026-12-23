function bindSurvival(){
 bind($('nightGod'),'click',toggleInvincibility);
 bind($('nightRun'),'click',runToggle);bind($('nightCoin'),'click',throwToken);bind($('nightHide'),'click',hideNow);
 bind($('nightPanel'),'click',e=>{const b=e.target.closest('[data-value]');if(b)inputPanel(b.dataset.value)});
}
function updateHud(t){
 const a=action();use.disabled=!a||!!fall||auto||transitioning;
 if(a&&a[0]!==use.dataset.action){use.dataset.action=a[0];use.innerHTML='<kbd>E</kbd> '+a[0]}
 if(phase===2||fall)return;
 const put=(el,text)=>{if(el.textContent!==text)el.textContent=text};
 const target=nextGoal(),clue=game.log?'　'+game.wire+' 区 / '+game.code:'';
 const chapterName=['01  /  明日的名单','02  /  昨日的声音','03  /  空场点名'][game.south.step];
 put($('#nightInfo b'),chapterName|| (game.power?'06  /  余下一分钟':game.log&&game.key?'05  /  断电':'04  /  遗失物')+clue);
 put(objective,(target.look?(game.south.step===1?'FM '+game.south.station+'　':''):target.f?'2F  ':'1F  ')+target.label+' · '+target.action);
 const hunt=ai.mode==='chase'?'被发现了 · 绕开视线':ai.mode==='search'?'正在搜查附近':ai.mode==='listen'?'正在调查'+ai.heard:quiet?'潜行 · 避开正面':'留意巡查员的脚步';
 put(status,auto?'Auto · 自动探索':hidden?(game.witness?'他知道你在哪！':game.hide.kind+' · '+(ai.mode==='chase'?'屏住呼吸':hunt)):ai.mode==='chase'?hunt:elapsed<noticeUntil?notice:hunt);
 const [goal,label]=guide(),ang=Math.atan2(goal[0]-eye[0],eye[1]-goal[1])-yaw;
 $('#navArrow').style.transform='rotate('+ang+'rad)';
 const str=hidden?'拖动窥视':a&&a[0].includes('推开')?a[0]:label+'　'+Math.ceil(distance(eye,goal))+' m';
 const txt=$('#routeText'),v=room()+str;
 if(txt.dataset.route!==v){txt.dataset.route=v;txt.innerHTML='<small>'+room()+'</small>'+str}
 help.style.opacity=auto||a||t-started>13500?0:1;
 const n=game.noise;
 put($('lifeRead'),'◆ '.repeat(game.lives)+'◇ '.repeat(3-game.lives));
 put($('noiseRead'),game.exhausted?'力竭':n&&n.until>elapsed?n.kind:game.running?'奔跑':hidden?'藏匿':'静');
 $('breathBar').style.transform='scaleX('+game.stamina+')';
 $('nightRun').setAttribute('aria-pressed',String(game.runLock||game.running));
 const count=tokens.filter(t=>!t.active).length;put($('nightCoin'),'投币 '+count);
 $('nightCoin').disabled=!count||hidden||auto||onSteps();
 $('nightHide').disabled=!hideSpot();put($('nightHide'),hidden?'离开':'躲藏');
}
function movement(dt){
 const f=+keys.has('w')-keys.has('s')+stick[1]+keys.has('arrowup')-keys.has('arrowdown'),side=+keys.has('d')-keys.has('a')+stick[0];
 yaw+=(+keys.has('r')-keys.has('q')+keys.has('arrowright')-keys.has('arrowleft'))*dt*1.84;
 game.running=!hidden&&!quiet&&!game.exhausted&&(game.runLock||keys.has('shift'))&&Math.hypot(f,side)>.14;
 game.stamina=clamp(game.stamina+dt*(game.running?-.176:.12));
 if(!game.stamina){game.exhausted=true;game.runLock=false}
 if(game.stamina>.32)game.exhausted=false;
 const target=(quiet?1.57:game.running?4.72:2.61)/Math.max(1,Math.hypot(f,side)),v=1-Math.exp(-dt*14);
 velocity[0]+=(f*target-velocity[0])*v;velocity[1]+=(side*target-velocity[1])*v;
 if(hidden||Math.abs(velocity[0])+Math.abs(velocity[1])<.012)return;
 const [a,b]=velocity;
 const x=dt*(a*Math.sin(yaw)+b*Math.cos(yaw)),z=dt*(b*Math.sin(yaw)-a*Math.cos(yaw));
 const steps=Math.ceil(Math.hypot(x,z)/.12);for(let j=0;j<steps;j++)movePlayer(x/steps,z/steps)
}
