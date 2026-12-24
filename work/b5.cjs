module.exports=({edit,part,read})=>{
 edit('</style>\n<dialog id="night"',read('quests.css')+'\n</style>\n<dialog id="night"');
 edit('<div id="nightTime">','<aside id="quest"><button id="questTop" aria-label="本局任务"></button><div id="orders"></div></aside><button id="atlas" aria-label="切换楼层地图大小"><canvas id="floorPlan" width="400" height="400"></canvas><span id="whichFloor"></span></button><div id="nightTime">');
 edit('function bindSurvival(){',`function bindSurvival(){
 bind($('questTop'),'click',()=>$('quest').classList.toggle('small'));
 bind($('atlas'),'click',()=>{$('atlas').classList.toggle('big');drawAtlas()});`);
 part('function nextGoal(){','function guide(){',read('tasks.js'));
 edit('resetChair();resetPace();','resetChair();resetPace();planJobs();');
 edit("if(r.step!==1||southRoom()!=='广播室'", "if(southRoom()!=='广播室'");
 edit('r.step=2;playArchive()', 'if(r.step<2)r.step=2;playArchive();finishJob(2)');
 edit('if(!game.stamp||upstairs||distance(eye,breaker)>1.63||!game.key||!game.log||game.power)return;', 'if(upstairs||distance(eye,breaker)>1.63||game.power)return;');
 edit("message('门禁断电 · 去教室输入备用密码')","finishJob(1)");
 edit("if(upstairs||distance(eye,door)>1.69||!game.power", "if(upstairs||distance(eye,door)>1.69||nextGoal().id!==5");
 edit("game.power?.34:phase===1?.76:1","game.power?1:phase===1?.76:.83");
 edit('const lit=!game.power&&','const lit=(game.power||phase===0)&&');
 edit('game.power?.73:1','game.power?1:.89');
 edit("08   /   电闸已断开","西楼   /   供电已恢复");
 edit("还差一分钟","电源接通");
 edit("切断门禁回路","恢复门禁供电");
 edit("取得配电箱钥匙","找到档案室钥匙");
 edit("计分器多算了一人。去旧书库，把缺席条盖上归还章。","终场哨响了。巡查员会被吸引到计分台。");
 part('  if(game.south.step===0)takeSlip();',"  leg='';rest=",'  doJob(goal.id,true);');
 part('const localAction=eastAction()', ' const d=gateNear(eye,upstairs);', 'const job=nearbyJob();if(job)return job;');
 part(' const target=nextGoal(),clue=', ' const ai=nearestWarden().state;',` const target=nextGoal();
 if(t-game.mapTime>85||game.mapTime<0){game.mapTime=t;drawAtlas()}
 put($('#nightInfo b'),target.id===5?'终局　/　归还缺席者':'核验　/　'+game.jobs.filter(j=>j.done).length+' of 2');
 put(objective,(target.id===2?'FM '+game.south.station+'　':target.f?'2F  ':'1F  ')+target.label+' · '+target.action);`);
}
