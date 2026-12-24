// Cached mono foley. Noise through damped resonators, no audio files or network.
let bank=new Map(),footSerial=0;
function sample(kind,variant=0){
 const id=kind+variant;if(bank.has(id))return bank.get(id);
 const rate=22050,b=audio.createBuffer(1,Math.round(rate*1.55),rate),a=b.getChannelData(0);
 const spec={tile:[158,980,17],wood:[102,418,13],track:[77,171,24],steel:[186,1512,9],hinge:[280,622,3],metal:[682,1597,7],air:[113,280,2],breath:[301,842,2],radio:[422,1183,2],thud:[56,136,8],tail:[126,359,4],tick:[1244,1980,17],blast:[92,627,11],pressure:[46,88,1]};
 const [f,g,k]=spec[kind],pitch=1+variant*.053;
 let seed=991+17*variant+f,peak=.001,p=0,q=0,l=0,h=0;
 for(let i=0;i<a.length;i++){
  const t=i/rate,n=((seed=Math.imul(1664525,seed)+1013904223|0)/2147483648);
  l+=.098*(n-l);h+=.38*(n-h);
  const loop=kind==='pressure'||kind==='air',soft=kind==='breath'||kind==='radio';
  const env=loop?1:soft?Math.sin(Math.PI*t/1.55)**2:Math.min(1,t*310)*Math.exp(-k*t);
  const slip=kind==='hinge'?.27*Math.sin(t*16)+.27*t:kind==='radio'?.18*Math.sin(t*31):0;
  p+=6.283*f*(pitch+slip)/rate;q+=6.283*g*(pitch+slip)/rate;
  const scuff=Math.exp(-Math.abs(t-.087)*76);
  let v=kind==='air'?l:kind==='breath'?(h-l)*(.65+.3*Math.sin(t*6)):kind==='radio'?(h-l)*Math.sin(p)*(.53+.42*Math.sin(23*t)):kind==='pressure'?l*.7+Math.sin(p)*.52+Math.sin(q)*.22:
   (.65*Math.sin(p)+.28*Math.sin(q)+.17*Math.sin(q*1.413))*(kind==='hinge'?.72+.28*Math.sin(t*74):1)+l*1.7+(h-l)*(.35+scuff*3)+(kind==='blast'?n*2.6*Math.exp(-t*19):0);
  a[i]=v*env;peak=Math.max(peak,Math.abs(a[i]))
 }
 for(let i=0;i<a.length;i++)a[i]/=peak;
 bank.set(id,b);return b
}
function soundLayer(buf,at,volume,pan,speed,bus,repeat=false){
 const src=audio.createBufferSource(),amp=audio.createGain(),ear=audio.createStereoPanner?.();
 src.buffer=buf;src.playbackRate.value=speed;src.loop=repeat;src.connect(amp);amp.gain.value=volume;
 if(ear){ear.pan.value=pan;amp.connect(ear);ear.connect(bus)}else amp.connect(bus);
 src.onended=()=>{src.disconnect();amp.disconnect();ear?.disconnect()};src.start(at)
}
function foley(kind,x,z,gain,lag=0,variant=0,speed=1,dry=false){
 if(!audio||!master||!eye)return;
 const dx=x-eye[0],dz=z-eye[1],d=Math.hypot(dx,dz),pan=clamp((dx*Math.cos(yaw)+dz*Math.sin(yaw))/Math.max(.1,d),-.98,.98);
 const at=audio.currentTime+lag,vol=gain/(1+d*.29),bus=dry?master:ambienceBus;
 const space=eye[1]>17?.012:/廊|体育馆|楼梯/.test(room())?.39:.155;
 const main=sample(kind,variant);
 soundLayer(main,at,vol,pan,speed,bus);
 soundLayer(sample('tail'),at+.021,vol*.34,pan*.79,speed*.81,bus);
 soundLayer(main,at+.023+space*.23,vol*space,-pan*.63,speed*.95,bus);
 if(space>.1)soundLayer(main,at+.061+space*.43,vol*space*.38,pan*.22,speed*.87,bus)
}
function stepSound(x,z,gain){
 const floor=z>17?'track':onFlight([x,z])?'steel':x>6&&z<7||upstairs?'wood':'tile';
 foley(floor,x,z,gain,0,footSerial++%3)
}
function cue(x,z,start,end,gain,dur,type='sine',delay=0){
 const kind=start===191||start===326?'hinge':start>1400?'metal':start>700?'tick':dur>2?'air':start<255?'thud':'tail';
 foley(kind,x,z,gain,delay,0,clamp(.78+start/2100,.71,1.65))
}
function playNote(freq,end,gain,len,type='sine',lag=0){
 if(eye)foley(freq<230?'thud':freq>740?'metal':'hinge',...eye,gain,lag,0,clamp(.78+freq/1800,.73,1.61),true)
}
function beds(bus,kind){
 for(const [pitch,amp,pan] of [[1,.72,0],[.847,.33,-.65],[1.136,.31,.64]])soundLayer(sample(kind),audio.currentTime,amp,pan,pitch,bus,true)
}
