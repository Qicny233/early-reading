const fs=require('fs'),{chromium}=require('playwright-core'),assert=require('assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader']});
try{
const p=await b.newPage({viewport:{width:1920,height:1080},hasTouch:true}),errors=[];
p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack)});await p.route(/^https?:/,r=>r.abort());
let s=fs.readFileSync('outputs/早读评比V4.html','utf8');
await p.setContent(s.replace('let pending=[],timer=0,card=null;',`window.qa=code=>eval(code);
let pending=[],timer=0,card=null;`));
const qa=code=>p.evaluate(c=>qa(c),code),snap=async name=>{await p.waitForTimeout(210);await p.screenshot({path:'work/check'+name+'.jpg'})},key=k=>p.keyboard.press(k);
const card=p.locator('.student').filter({hasText:'周佳乐'});const before=await p.evaluate(()=>JSON.stringify(students));
await card.click({clickCount:5,delay:25});await p.waitForSelector('#night:not(.intro)',{timeout:12000});
p.setDefaultTimeout(4500);
const cdp=await p.context().newCDPSession(p),tap=id=>p.locator('#'+id).tap(),rect=id=>p.locator('#'+id).boundingBox(),drag=async(id,dx,dy,d=.5,v=.5)=>{
 const r=await rect(id),x=r.x+r.width*d,y=r.y+r.height*v;
 for(const [type,f] of [['touchStart',0],['touchMove',1],['touchEnd',1]]){
 await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx*f,y:y+dy*f,id:1}]});
 await p.waitForTimeout(type==='touchMove'?360:40)}
};
await tap('deskMode');await tap('nightGod');await p.waitForTimeout(1200);
const photo=async id=>{await p.waitForTimeout(220);await p.locator('#tablet').screenshot({path:'work/check'+id+'.jpg'})}
await photo('tablet');const orig=await qa('eye.slice()');await tap('nightRun');await drag('nJoy',0,-41);assert(await qa('eye[1]')<orig[1]);
await drag('deskView',76,-12);const dir=await qa('yaw');assert(dir>.1);
await tap('deskSpin');assert(Math.abs(await qa('yaw')-dir-Math.PI)<.01);
await tap('nightQuiet');assert(await qa('quiet'));await tap('deskFlip');assert((await rect('tablet')).x<20);
await drag('deskDrag',230,-113);console.log('drag',await rect('tablet'));await drag('deskScale',-83,35);console.log('scale',await rect('tablet'));assert((await rect('tablet')).width>620);
await tap('deskAdjust');await drag('deskFov',30,0);await drag('deskTune',25,0);console.log('lens',await qa('[lens,turnRate]'));await tap('deskAdjust');
await qa('eye=[16.56,-4.21];game.rack=rackSites[0];pitch=yaw=0;upstairs=false');await tap('nightUse');await tap('scopeBtn');await tap('fireBtn');assert(await qa('game.aim&&game.fired>0'));await photo('tabletArm');
await qa("panelOpen('code')");await photo('tabletCode');await p.locator('[data-value=back]').tap();await tap('deskHide');assert(!await qa('deskOn'));
await p.setViewportSize({width:3840,height:2160});await p.waitForTimeout(500);await tap('deskMode');await photo('tablet4k');console.log('4k',await rect('tablet'),await qa('[canvas.width,canvas.height,gl.getError()]'));
await tap('nightExit');assert.equal(before,await p.evaluate(()=>JSON.stringify(students)));assert.deepEqual(errors,[]);console.log("touch OK")
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})


