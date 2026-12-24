module.exports=async({qa,snap,assert,log})=>{
for(const [n,x,z,a,p,f] of [['dark',-4,5.4,0,.05,false],['broken',-4,5.4,0,.18,false],['gym',15.4,5.4,-1.1,.03,false],['shelf',12,-3,0,-.06,false],['outside',10.72,18.55,3.46,.14,false],['floor2',0,4.88,0,.04,true]]){
 const result=await qa('eye=['+x+','+z+'];yaw='+a+';pitch='+p+';torch=false;upstairs='+f+';game.ballast='+(n==='broken'?'{lamp:sockets[1],at:elapsed-.57,deep:.85}':'{lock:100}')+';updateHud(performance.now());renderScene(started+15741,.02);gl.getError()');
 assert.equal(result,0);await snap(n)
}
assert(await qa("upstairs=false;eye=[-4,5.4];game.ballast={lock:0};for(let i=0;i<2000&&!game.ballast.lamp;i++)ballast(.05);bank.has('arc0')"))
}
