module.exports=async({p,qa,assert,snap,log})=>{
await qa("resetRound();elapsed=12;protectedUntil=0;game.rack=rackSites[0];eye=[16.56,-4.21];pitch=-.66;yaw=0");
await p.keyboard.press('e');assert(await qa('game.dickPistol&&game.rounds===1'));
await qa("eye=[12,5];guard=[12,1];pitch=yaw=bounce=drift=0;patrolPose[0].yaw=0;walkPatrol(guard,null,0,0);game.aim=true;weaponFrame(.6,eye,1.56,1.6);updateHud(performance.now());renderScene(started+13000,.04)");
await snap('aim');await p.keyboard.press('Space');
const got=await qa('[game.rounds,ai.dead,second.state.mode,second.state.heard,pace.alarm]');log(JSON.stringify(got));assert.deepEqual(got,[0,true,'listen','枪声',true]);
await qa("game.invincible=true;game.aim=false;for(let i=0;i<50;i++)patrol(.05);pitch=-.28;updateHud(performance.now());renderScene(started+15600,.08)");
await snap('kill');
assert(await qa("game.invincible=false;alternate(capture);respawn();elapsed+=24;triggerShot();ai.dead&&!second.state.dead&&game.rounds===0&&ai.resting"));
assert(await qa("resetRound();game.dickPistol=true;eye=[9.4,-4.1];guard=[7.1,-4.1];walkPatrol(guard,null,0,0);yaw=-Math.PI/2;pitch=0;triggerShot();!ai.dead&&!game.rounds"));
await qa("resetRound();planJobs([1,3]);eye=[-4.39,-.6];doJob(1);inputPanel(game.wire);eye=[7,27.85];doJob(3);eye=[1.65,-7.62];doJob(5);for(const d of game.code)inputPanel(d);inputPanel('确认')");
assert(await qa('phase===2'));await qa('resetRound();planJobs([2,4])');
await p.setViewportSize({width:390,height:844});await qa("planJobs([2,4]);updateHud(performance.now());renderScene(started+7777,.04)");await snap('phone');
assert(await qa("$('quest').classList.contains('small')"));
}
