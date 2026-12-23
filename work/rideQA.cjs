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
await qa('elapsed=20;eye=[0,15.3];guard=[0,14.62];patrolPose[0].yaw=0;patrol(.05)');assert(await qa('!!fall'));await view('grab','liftAndDrop(fall.start+650)');
console.log('arrival',await qa('for(let i=14;i<280&&!fall.arrival;i++)liftAndDrop(fall.start+i*50);[fall.arrival,guard,ai]'));
for(const [n,t] of [['sit',.84],['chair',2.6],['blast',5.92],['sky',6.6],['panel',7.4]])await view(n,'liftAndDrop(fall.start+1000*(fall.arrival+'+t+'))');
await p.click('[data-value="continue"]',{timeout:2200});assert(await qa('game.lives===2&&!fall'));
await qa('alternate(capture)');await p.click('#skipRide',{timeout:2300});await p.click('[data-value="reset"]');assert(await qa('game.lives===3&&!fall'));
console.log('escorts',await qa(`(()=>{const runs=[];for(const [x,z,f] of [[12,-6,0],[0,-11,1],[-4,-2,0],[9.6,11.9,0],[7,27,0],[4,4,1]]){
resetRound();guard=[x,z];ai.f=upstairs=!!f;if(!staticWalk(...guard,ai.f)){runs.push("invalid");continue}capture();for(let i=0;i<360&&!fall.arrival;i++)liftAndDrop(fall.start+i*50);runs.push(fall.arrival||guard.slice())}return runs})()`));assert.deepEqual(errors,[])
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})


