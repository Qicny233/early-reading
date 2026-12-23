const {chromium,devices}=require('playwright-core'),assert=require('assert/strict'),{pathToFileURL}=require('url');
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader']});
try{
for(const mobile of [true,false]){
const p=await b.newPage({viewport:mobile?{width:390,height:844}:{width:1200,height:744},isMobile:mobile,deviceScaleFactor:1,hasTouch:mobile}),errors=[];
const log=(...a)=>console.log(mobile?'phone':'desk',...a);
p.on('pageerror',e=>{errors.push(e.message);log(e.stack)});await p.route(/^https?:/,r=>r.abort());
await p.goto(pathToFileURL('outputs/早读评比V4.html').href);
p.setDefaultTimeout(6000);
const card=p.locator('.student').filter({hasText:'周佳乐'}),other=p.locator('.student').filter({hasNotText:/周佳乐|王毅彬/}).first(),dlg=p.locator('#night');
const go=async(c,n)=>{if(mobile){await c.scrollIntoViewIfNeeded();const r=await c.boundingBox();for(let j=0;j<n;j++)await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)}else await c.click({clickCount:n,delay:24})};
const tap=id=>mobile?p.locator('#'+id).tap():p.click('#'+id);
const snapshot=()=>p.evaluate(()=>JSON.stringify(students));
const snap=name=>p.screenshot({path:'work/'+(mobile?'m':'d')+name+'.jpg'});
const start=await snapshot();await go(other,5);assert(!await dlg.isVisible());assert.notEqual(start,await snapshot());
await go(card,4);assert(!await dlg.isVisible());await p.waitForTimeout(570);assert(!await dlg.isVisible());log('only correct trigger');
const before=await snapshot();
await go(card,5);await dlg.waitFor();await p.waitForTimeout(330);await snap('warp');await tap('nightExit');await p.waitForTimeout(430);assert(!await dlg.isVisible());assert.equal(await snapshot(),before);log('early exit');
await go(card,5);await p.waitForSelector('#night:not(.intro)');await p.waitForTimeout(1150);await snap('entry');
if(mobile){
 const r=await p.locator('#nJoy').boundingBox();
 const cdp=await p.context().newCDPSession(p);
 const x=r.x+r.width/2,y=r.y+r.height/2;
 for(const [type,dy] of [['touchStart',0],['touchMove',-41],['touchEnd',0]]){
  await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:y+dy,id:1}]});
  await p.waitForTimeout(type==='touchMove'?680:40);
 }
 await tap('nightTorch');await snap('dark');await tap('nightTorch');await tap('nightQuiet');
}else{
 await p.keyboard.press('c');await p.keyboard.down('w');await p.waitForTimeout(970);await p.keyboard.up('w');
 await p.mouse.move(410,370);await p.mouse.down();await p.mouse.move(493,348,{steps:6});await p.mouse.up();
 await snap('look');
}
log('movement',await p.textContent('#routeText'));
await tap('nightAuto');
await p.waitForFunction(()=>document.querySelector('#nightInfo b').textContent.startsWith('02'),undefined,{timeout:45000});
await p.waitForTimeout(3020);await snap('upper');
await p.waitForFunction(()=>document.querySelector('#nightInfo b').textContent.startsWith('03'),undefined,{timeout:50000});log('broadcast tuned');
await p.waitForTimeout(4200);await snap('return');
await p.waitForFunction(()=>document.querySelector('#nightInfo b').textContent.startsWith('04'),undefined,{timeout:52000});await p.waitForTimeout(5200);await snap('vision');log('signed');
await p.waitForSelector('#night.won',{timeout:165000});
await p.waitForTimeout(3400);await snap('rift');
await p.waitForSelector('#nightUse:not(:disabled)',{timeout:16000});await snap('found');
if(mobile)await tap('nightUse');else await p.keyboard.press('e');
await p.waitForTimeout(1070);await snap('finish');
await tap('jiaBack');await dlg.waitFor({state:'hidden'});await p.waitForTimeout(470);assert.equal(await snapshot(),before);
await go(other,1);assert.notEqual(await snapshot(),before);log('state retained and scoring OK');
await go(card,5);await p.waitForSelector('#night:not(.intro)');await tap('nightExit');assert(!await dlg.isVisible());assert(!errors.length,errors.join());log('PASS');await p.close();
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})



