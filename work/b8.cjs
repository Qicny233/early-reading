module.exports=({edit,part,read})=>{
 edit('function sample(kind,variant=0){', 'const recordings='+read('school.samples')+';\nfunction sample(kind,variant=0){');
 edit('const rate=22050,b=audio.createBuffer',`if(recordings[kind]){
 const raw=atob(recordings[kind]),clip=audio.createBuffer(1,raw.length,12000),channel=clip.getChannelData(0);
 for(let j=0;j<raw.length;j++){const v=(raw.charCodeAt(j)-128)/126;channel[j]=v*Math.abs(v)}
 bank.set(id,clip);return clip
 }
 const rate=22050,b=audio.createBuffer`);
 edit('ambienceBus=audio.createGain();ambienceBus.connect(master);',`ambienceBus=audio.createGain();const slope=audio.createBiquadFilter();slope.type='highshelf';slope.frequency.value=2500;slope.gain.value=-4;
 const rumble=audio.createBiquadFilter();rumble.type='highpass';rumble.frequency.value=47;rumble.Q.value=.64;
 ambienceBus.connect(rumble);rumble.connect(slope);slope.connect(master);`);
 edit('vol=gain/(1+d*.29)',`vol=Math.min(.5,gain)*(dry?.56:kind==='metal'||kind==='tick'?.21:kind==='drag'||kind==='arc'?.59:.44)/(1+d*.32+d*d*.019)*(d>2&&!sight(eye,upstairs,[x,z],upstairs)?.49:1)`);
 edit("vol*.34,pan*.79","vol*.112,pan*.79");edit("?.39:.155","?.205:.085");
 edit("const main=sample(kind,variant);", "const main=sample(kind,variant);");
 edit("foley(floor,x,z,gain,0,footSerial++%3)",`const n=footSerial++%3;
 const stride=[.91,1.04,.975][n]*(floor==='steel'?1.15:floor==='track'?.75:floor==='wood'?.84:1);
 foley('sole',x,z,gain*.87,0,0,stride);foley(floor,x,z,gain*.25,.008,n,stride)`);
 edit("const level=ac.createGain();level.gain.value=.064","const level=ac.createGain();level.gain.value=.019");
 edit("hum.gain.value=.032","hum.gain.value=.003");
 edit("watching&&pace.bass?.105","watching&&pace.bass?.028");
 part('  if(watching&&pace.bass&&elapsed>=game.pulse)', 'function startChaseTrack()',`  if(watching&&pace.bass&&elapsed>=game.pulse){
   game.pulse=elapsed+1.32+Math.random()*.68;
   foley('thud',...guard,.23,0,0,.85);foley('breath',...guard,.17,.16)
  }
 }
}`);
 part('function southSound(t){','const eastStart=',`function roomNoise(){
 const id=room();
 if(game.soundRoom!==id){
  game.soundRoom=id;
  if(!game.echoRooms)game.echoRooms=new Set();
  if(!game.echoRooms.has(id)&&elapsed>5){
   game.echoRooms.add(id);
   if(/教室|走廊|书库|音乐室/.test(id))game.dragPoint=[eye[0]+(eye[0]<0?2.2:-2.8),eye[1]+1.9,travel]
  }
 }
 if(game.dragPoint&&!hidden&&pace.mute<.08&&travel-game.dragPoint[2]>2.7&&elapsed>16){
  const [x,z]=game.dragPoint;game.dragPoint=null;foley('drag',x,z,.39,0,0,.78+Math.random()*.21)
 }
}
const eastStartMarker=0;
`);
 part(' if(!southSound(t))',' const {p:g,state:audible',` roomNoise();
 wind.frequency.setTargetAtTime(eye[1]>17?890:upstairs?298:505,ac,.38);
 hum.gain.setTargetAtTime(eye[1]>17?.002:.003+.006*pace.breathe,ac,.66);
`);
 edit("stepSound(...g,hidden?.43:.84);cue(...g,450,144,.23,.135,'triangle')","stepSound(...g,hidden?.35:.54)");
 edit("cue(...eye,1250,410,quiet?.006:.023,.09,'triangle')","");
 edit("elapsed>(game.nextPage||0)", "travel>(game.nextPage||0)&&elapsed>16");
 edit("game.nextPage=elapsed+2.74","game.nextPage=travel+17");
 edit("223,44,.86","223,44,.24");
 edit("if(eye)foley(freq<230?'thud':freq>740?'metal':'hinge'", "if(eye)foley(freq<230?'thud':freq>740?'metal':'tap'");
}
