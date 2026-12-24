const fs=require('fs'),{chromium}=require('playwright-core'),assert=require('node:assert/strict');
const batch=process.argv[2]||'0',path='work/audit'+batch;
const log=t=>{console.log(t);fs.appendFileSync(path+'.log',t+'\n')};
fs.writeFileSync(path+'.log','');
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',args:['--enable-unsafe-swiftshader']});
try{
const p=await b.newPage({viewport:{width:1280,height:800}}),errors=[];
p.on('console',e=>log(e.type()+' '+e.text().slice(0,320)));p.on('pageerror',e=>{log(e.stack);errors.push(e.message)});
await p.route(/^https?:/,r=>{errors.push('network '+r.request().url());return r.abort()});
let s=fs.readFileSync('outputs/早读评比V4.html','utf8');assert(s===fs.readFileSync('docs/index.html','utf8'));
log('bytes '+Buffer.byteLength(s));assert(Buffer.byteLength(s)<=1346803*1.15);
await p.setContent(s.replace('let pending=[],timer=0,card=null;','window.qa=code=>eval(code);let pending=[],timer=0,card=null;'));
const qa=code=>p.evaluate(c=>qa(c),code),snap=async name=>{await p.waitForTimeout(160);await p.screenshot({path:path+'-'+name+'.jpg',quality:93})};
const card=p.locator('.student').filter({hasText:'周佳乐'}),before=await p.evaluate(()=>JSON.stringify(students));
await card.click({clickCount:5,delay:25});await p.waitForSelector('#night:not(.intro)',{timeout:14000});
await qa("cancelAnimationFrame(frame);silenceLine();chapterFx?.cancel();phaseTitle.style.opacity=0;game.invincible=true;elapsed=20");
for(const [name,x,z,a] of [['hall',0,15.31,0],['walk',-4,5.4,0],['room',1.55,5.65,-.18]]){
 const err=await qa('eye=['+x+','+z+'];yaw='+a+';pitch=-.08;updateHud(performance.now());renderScene(started+14500,.04);gl.getError()');assert.equal(err,0);await snap(name)
}
if(fs.existsSync('work/verify'+batch+'.cjs'))await require('./verify'+batch+'.cjs')({p,qa,snap,log,assert,fs,path});
await p.click('#nightExit');assert.equal(before,await p.evaluate(()=>JSON.stringify(students)));assert.deepEqual(errors,[]);log('PASS '+batch)
}finally{await b.close()}
})().catch(e=>{log(e.stack);process.exitCode=1})
