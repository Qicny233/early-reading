module.exports=async({qa,assert,log,snap})=>{
const states=await qa(`(()=>{resetRound();game.invincible=true;elapsed=23;protectedUntil=0;eye=[0,15];guard=[12,1];noise([12,2],false,13,'硬币');
 const modes=[];for(let i=0;i<300;i++){patrol(.05);if(i===3||i===145||i===164||i===299)modes.push(ai.mode)}
 eye=[12,4];guard=[12,1];patrolPose[0].yaw=0;patrol(.05);modes.push(ai.mode);eye=[0,15];
 for(let i=0;i<165;i++)patrol(.05);modes.push(!!ai.memory);return modes})()`);
log(JSON.stringify(states));assert.deepEqual(states,['listen','listen','search','patrol','chase',true]);
assert(await qa("eye=[-4,5];yaw=pitch=0;initSlips();letSentryTest()".replace('letSentryTest()',`(()=>{const s=slips[1],a=s.p.slice();followSlips(.05);if(distance(a,s.p))return false;yaw=Math.PI;followSlips(.05);return distance(a,s.p)>0})()`)));
await qa('yaw=0;renderScene(started+15000,.03)');await snap('slip')
}
