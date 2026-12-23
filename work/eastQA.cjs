const fs=require('fs'),{chromium}=require('playwright-core'),assert=require('assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader']});
try{
const p=await b.newPage({viewport:{width:1080,height:700}}),errors=[];
p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack)});await p.route(/^https?:/,r=>r.abort());
let s=fs.readFileSync('outputs/早读评比V4.html','utf8');
await p.setContent(s.replace('let pending=[],timer=0,card=null;',`window.qa=code=>eval(code);
let pending=[],timer=0,card=null;`));
const qa=code=>p.evaluate(c=>qa(c),code),snap=async name=>{await p.waitForTimeout(210);await p.screenshot({path:'work/check'+name+'.jpg'})},key=k=>p.keyboard.press(k);
const card=p.locator('.student').filter({hasText:'周佳乐'});const before=await p.evaluate(()=>JSON.stringify(students));
await card.click({clickCount:5,delay:25});await p.waitForSelector('#night:not(.intro)',{timeout:12000});
await qa('cancelAnimationFrame(frame);silenceLine()');await p.waitForTimeout(600);await snap('openingSouth');await qa('chapterFx?.cancel()');

async function view(title,body=''){await qa(body+';updateHud(performance.now());renderScene(performance.now(),.04)');await snap(title)}
await view('atrium');
await view('slip','eye=[0,12.06];yaw=pitch=0');await key('e');
await view('booth','eye=[9.56,12.04];pitch=-.05;elapsed+=6;campusMotion(.05)');await qa('eye=[9.56,11.63]');await key('e');
await snap('tuning');
const wrong=await qa('frequencies.find(x=>x!==game.south.station)');
await p.locator('[data-value="'+wrong+'"]').click({timeout:4000});
assert(await qa("game.noise.kind==='串台声'&&showPanel==='tuner'&&game.south.step===1"));
await p.locator('[data-value="'+await qa('game.south.station')+'"]').click({timeout:4000});
await view('court','eye=[10.72,18.55];yaw=3.46;pitch=.14;elapsed+=10;campusMotion(.05)');
await view('closeFlag','eye=[7,27.85];pitch=.19;yaw=Math.PI;elapsed+=7;campusMotion(.05)');await key('e');
await view('dream','elapsed+=4;campusMotion(.05)');
await view('homeward','elapsed+=6;campusMotion(.05);eye=[5,25];yaw=-.42;pitch=.11;');
await view('gym','eye=[15.4,5.4];yaw=-1.1;pitch=0;elapsed+=8;campusMotion(.05);eastTick()');await view('lib','eye=[12,-3];yaw=pitch=0;');assert.equal(await qa('game.south.step'),3);assert.equal(await qa('gl.getError()'),0);assert.deepEqual(errors,[]);
const chase=await qa(`(()=>{
 resetRound();protectedUntil=200;elapsed=20;
 guard=[9.84,11.3];eye=[10.66,19.25];
 assign("listen",[0,14.63],false);ai.alert=0;const g=gates.find(d=>d.name==='广播室');g.open=false;g.progress=0;
 for(let i=0;i<156&&guard[0]>=3.7;i++){updateGates(.05);patrol(.05)}
 const entered=g.open&&guard[0]<3.7;
 guard=[7,22.7];eye=[7,27.9];patrolPose[0].yaw=0;protectedUntil=0;
 patrol(.05);const seenField=ai.mode==='chase';for(let i=0;i<68&&!fall;i++)patrol(.05);
 return {entered,seenField,caught:!!fall}})()`);console.log(chase);assert(chase.entered&&chase.seenField&&chase.caught);
const outcome=await qa(`(()=>{
 let result=[],bad=[],transitions=0;
 const realRandom=Math.random;
 for(let k=0;k<5;k++)for(let l=0;l<5;l++){
  if(keySpawns[k].name.slice(0,3)===keySpawns[l].name.slice(0,3))continue;
  previousSpawn=-1;
  Math.random=()=>{Math.random=realRandom;return (k+.5)/5};resetRound();
  game.logData=keySpawns[l];const [x,z]=game.logData.position;game.logSpot=[x,z+(z>4?-1:1)];
  setPilot(true);
  for(const d of gates){d.open=false;d.progress=0}
  for(let j=0;j<3400&&phase!==2;j++){
   const dt=.05,prev=guard.slice(),f=ai.f;
   updateGates(dt);campusMotion(dt);drive(dt);patrol(dt);
   if(ai.f!==f)transitions++;
   if(phase!==2&&(!staticWalk(...guard,ai.f)||distance(prev,guard)>.171||blocked(guard,ai.f,.18))){bad.push([k,l,j,f,guard.slice(),prev]);break}
  }
  if(phase===2&&game.lives===3)result.push([k,l]);else bad.push({k,l,phase,eye,leg,trip,upstairs,goal:nextGoal()})
 }
 return {ok:result.length,bad,transitions}
})()`);
console.log(JSON.stringify(outcome));assert(!outcome.bad.length);assert.equal(outcome.ok,16);await p.click('#nightExit');assert.equal(before,await p.evaluate(()=>JSON.stringify(students)));
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
