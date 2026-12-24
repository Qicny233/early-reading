module.exports=async({qa,log,assert})=>{
 const levels=await qa(`(async()=>{
 const analyser=audio.createAnalyser();master.connect(analyser);analyser.fftSize=2048;
 const data=new Float32Array(2048),results=[];
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 await pause(700);eye=[0,15.31];nextStep=nextSound=999999;
 for(const stage of [0,1,2]){
 let peak=0,sq=0,n=0;
 for(let i=0;i<100;i++){
 if(stage===0)soundscape(performance.now());
 if(stage===1&&i%20===0)stepSound(...eye,.31);
 if(stage===2&&i%30===0)cue(0,14.2,191,383,.15,.57,'triangle');
 await pause(20);analyser.getFloatTimeDomainData(data);
 for(const v of data){peak=Math.max(peak,Math.abs(v));sq+=v*v;n++}
 }
 results.push([Math.round(10*Math.log10(sq/n)),Math.round(20*Math.log10(peak))])
 }master.disconnect(analyser);return results})()`);
 log(JSON.stringify(levels));assert(levels[1][1]<0)
}
