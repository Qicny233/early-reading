module.exports=async ctx=>{
 await require('./verify9.cjs')(ctx);
 const {qa,snap,assert,log}=ctx;assert(await qa('slipDraft(slips[0])>1.4&&slips[0].draft>1.4'));
 for(const [name,x,z,a,p] of [['desk',1.33,2,-.62,-.36],['windows',-3.34,4.61,-.67,.04],['book',12,-5,0,.04],['guard',12,4,0,.02],['hallSide',-3.96,13.6,.75,.02]]){
 const err=await qa('upstairs=false;torch=true;eye=['+x+','+z+'];yaw='+a+';pitch='+p+';guard=[12,1.2];patrolPose[0].yaw=0;walkPatrol(guard,null,0,0);updateHud(performance.now());renderScene(started+13700,.05);gl.getError()');
 assert.equal(err,0);await snap(name)
 }
 log(JSON.stringify(await qa('[...chunks.values()].map(x=>x.count)')))
}

