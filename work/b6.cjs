module.exports=({edit,part,read})=>{
 edit('const portalStart=objects.length;',read('watchers.js')+'\nconst portalStart=objects.length;');
 edit('resetPace();planJobs();','resetPace();planJobs();initSlips();');
 edit('stepGuard(dt);if(!fall)', 'followSlips(dt);stepGuard(dt);if(!fall)');
 edit('phase=2;\n shot={','phase=2;followSlips(0);\n shot={');
 edit("assign('listen',p,f);ai.alert=elapsed+.27;","assign('listen',p,f);ai.investigateUntil=elapsed+8;ai.alert=elapsed+.27;");
 edit("if(ai.dead||elapsed<protectedUntil&&kind!=='枪声'||ai.mode==='chase'&&elapsed-ai.seen<.94)return;", "if(ai.dead||kind!=='枪声'&&(elapsed<protectedUntil||ai.mode==='chase'&&elapsed-ai.seen<.94||ai.mode==='listen'&&kind==='脚步'))return;");
 part('function search(){','function steerGuard(dt){',`function search(){
 if(ai.mode==='chase'){ai.memory=ai.target.slice();ai.memoryFloor=ai.floor;ai.forget=elapsed+12}
 ai.mode='search';ai.scan=patrolPose[0].yaw;ai.index=0;ai.path=[];ai.hold=0
}
function scanThree(dt){
 const state=patrolPose[0],target=ai.scan+[-1.12,0,1.12][ai.index];
 const d=target-state.yaw;state.yaw+=clamp(d,-dt*1.93,dt*1.93);
 if(Math.abs(d)<.045&&(ai.hold+=dt)>.51){ai.hold=0;if(++ai.index===3)choosePatrol()}
 walkPatrol(guard,null,0,dt)
}`);
 part(" if(mode==='listen'&&elapsed<ai.alert)",'  ai.path=routeFor(guard',` if(mode==='listen'&&elapsed>=ai.investigateUntil){search();return}
 if(mode==='listen'&&elapsed<ai.alert){move(null,0);return}
 if(mode==='search'){scanThree(dt);return}
 if(elapsed>=ai.plan){`);
 edit("else if(mode==='listen'||mode==='chase'&&elapsed-ai.seen>.38)search();","else if(mode==='listen'){if(!ai.investigateUntil||elapsed>=ai.investigateUntil)search()}else if(mode==='chase'&&elapsed-ai.seen>.38)search();");
 edit('function stepGuard(dt){','function stepGuard(dt){if(ai.memory&&elapsed>=ai.forget)ai.memory=null;');
 edit("const range=(quiet?", "const recall=ai.memory&&ai.memoryFloor===upstairs&&distance(eye,ai.memory)<2?1.28:1;const range=recall*(quiet?");
 edit('const hunt=ai.dead?', "const hunt=ai.dead?");
}
