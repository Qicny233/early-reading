module.exports=async({p,qa,snap,log,assert})=>{
await qa('eye=[0,15.31];planJobs([2,4]);yaw=0;updateHud(performance.now());renderScene(performance.now(),.03)');
await snap('tasks');await p.click('#atlas');await snap('map');await p.click('#atlas');
const rows=await qa(`(()=>{const r=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j){
 resetRound();planJobs([i,j]);setPilot(true);
 for(let k=0;k<2800&&phase!==2;k++){updateGates(.05);campusMotion(.05);drive(.05);elapsed+=.05}
 if(phase!==2||!game.jobs.every(j=>j.done))r.push([i,j,eye,nextGoal().id])
}return r})()`);log('bad orders '+JSON.stringify(rows));assert.deepEqual(rows,[])}
