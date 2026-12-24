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
await qa('elapsed=20;protectedUntil=0;guard=[12,1];eye=[12,5];patrolPose[0].yaw=0;patrol(.05)');assert(await qa("ai.mode==='chase'"));
await qa("eye=[16.55,-7.05];second.p=[-4,2]");await key('h');
assert(await qa("hidden&&!game.witness"));await view('cabinet');
let states=await qa("(()=>{let modes=new Set;for(let i=0;i<445;i++){updateGates(.05);patrol(.05);modes.add(ai.mode)}return [...modes]})()");
console.log('lost',states);assert(states.includes('search')&&states.includes('patrol'));assert(await qa('hidden&&!fall'));await key('h');
await qa("guard=[12,1];eye=[12,5];noise(eye,false,12,'推门')");assert(await qa("ai.mode==='listen'"));
await qa("game.dickPistol=true;eye=[9.4,-4.1];guard=[7.1,-4.1];yaw=-Math.PI/2;pitch=0");await key('Space');assert(await qa("ai.hp===1"));
console.log('wall ok');
for(const j of [0,1,2]){
 await qa("game.dickPistol=false;game.rack=rackSites["+j+"];eye=[game.rack[0],game.rack[1]-.71];yaw=Math.PI;pitch=-.7");
 assert(await qa('canWalk(...eye)'));await key('e');assert(await qa('game.dickPistol'))
}
await qa("eye=[16.55,-7.05];guard=[14.6,-7.05];patrolPose[0].yaw=Math.PI/2;hideNow()");assert(await qa("hidden&&game.witness"));
await qa('for(let i=0;i<45&&!fall;i++){updateGates(.05);patrol(.05)}');assert(await qa("!!fall"));
await p.click('#nightExit');assert(await qa('!audio&&!listeners.length&&!dlg.open'));assert.deepEqual(errors,[]);console.log("cover PASS")
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})


