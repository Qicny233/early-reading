module.exports=({edit,part,read})=>{
 edit('function weaponFrame(dt,cam,h,ratio){',`function weaponFrame(dt,cam,h,ratio){
 const count=game.rounds?'射击 · 1':'空仓 · 0';if($('fireBtn').textContent!==count)$('fireBtn').textContent=count;`);
 edit("gl.uniform2f(L.angle,yaw,pitch+drift);",`const kick=reduced?0:1-clamp((elapsed-game.hitAt)/.12);
 gl.uniform2f(L.angle,yaw+.005*kick*Math.sin(165*elapsed),pitch+drift+.018*kick*Math.sin(103*elapsed));`);
 edit('if((o.twin||i>=guardStart&&i<extraStart)&&phase===2)', 'if((o.twin&&!second.state.dead||i>=guardStart&&i<extraStart&&!ai.dead)&&phase===2)');
 edit('if(ai.dead||kind!', "if(kind==='枪声'&&!ai.dead){assign('listen',p,f);ai.heard=kind;ai.alert=elapsed;ai.investigateUntil=elapsed+8;return}if(ai.dead||kind!");
 edit("game.dickPistol?'':'  旧书库的铜架上有遗失的道具。'", "game.dickPistol?'':'  戏剧社《迪克》遗失道具「迪克大手枪」在'+(game.rack[1]>-8?'东侧靠门':game.rack[0]<12?'西北角':'东北角')+'的铜架上。'");
 edit("const job=nearbyJob();if(job)return job;",`const job=nearbyJob();if(job)return job;
 if(!upstairs&&distance(eye,catalog)<2.3)return ['查阅失物台账',()=>echoLine('戏剧社《迪克》道具 · 迪克大手枪。只剩一发，能让一座行走的钟永远停下。',6)];`);
 edit("if(look.m<7){if(action())interact();else triggerShot()}", "if(look.m<7){if(game.dickPistol&&game.aim&&game.rounds&&phase!==2)triggerShot();else if(action())interact();else triggerShot()}");
 edit("recoil*.026","recoil*.049");
 edit(".22*recoil",".32*recoil");
 edit('s.route=[];s.r=0;', 's.route=[];s.to=null;s.r=0;');
 edit("if(!s.awake||r>17)continue;", "if(!s.awake||r>17)continue;");
}

