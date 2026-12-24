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
await qa('elapsed=23;protectedUntil=0;game.invincible=true;game.rack=rackSites[0];eye=[16.56,-4.21];pitch=-.66;yaw=0');await key('e');assert(await qa('game.dickPistol'));
await view("arm","eye=[12,5];pitch=0;yaw=0;guard=[12,1];patrolPose[0].yaw=0;walkPatrol(guard,null,0,0)");
await p.click('#scopeBtn',{timeout:2000});await view('ads','weaponFrame(.6,eye,1.56,1.5)');
await key('Space');
console.log(await qa('[ai.hp,ai.dead,second.state.mode,second.state.heard]'));assert(await qa("ai.dead&&second.state.heard==='枪声'"));
await view('down','for(let i=0;i<28;i++)patrol(.05);pitch=-.23');
await qa('for(let j=0;j<70;j++){triggerShot();elapsed+=.32}');assert(await qa('game.dickPistol&&game.rounds===0&&game.fired<25'));
await qa('game.invincible=false;alternate(capture);respawn()');assert(await qa('game.lives===2&&ai.dead&&game.dickPistol'));
await qa('eye=[12,4];second.p=[12,1];pitch=yaw=0;for(let j=0;j<3;j++){triggerShot();elapsed+=.32}for(let i=0;i<240;i++)patrol(.05)');assert(await qa("ai.dead&&game.rounds===0&&!second.state.dead"));
await qa('resetRound()');assert(await qa('!game.dickPistol&&second.state.hp===1&&ai.hp===1'));assert.deepEqual(errors,[]);console.log("combat ok")
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
