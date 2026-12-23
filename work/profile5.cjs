const {chromium}=require('playwright-core'),fs=require('fs'),http=require('http');
(async()=>{
let html=fs.readFileSync('docs/index.html','utf8').replace('function* init(){','function* init(){performance.mark("init");').replace('for(const [type,src] of [[gl.VERTEX_SHADER','performance.mark("compile");for(const [type,src] of [[gl.VERTEX_SHADER').replace('gl.useProgram(program);','gl.useProgram(program);performance.mark("program");').replace('canvasMap(512,512,makeGrain','performance.mark("textures");canvasMap(512,512,makeGrain').replace('gl.enable(gl.DEPTH_TEST);','performance.mark("texturesEnd");gl.enable(gl.DEPTH_TEST);').replace('function open(el){','function open(el){performance.mark("tap");').replace("transitioning=false;dlg.classList.remove('intro')","performance.mark('ready');transitioning=false;dlg.classList.remove('intro')");
const srv=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html;charset=utf-8');res.end(html)}).listen(0,'127.0.0.1');
const b=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',args:['--enable-unsafe-swiftshader']});
try{
const p=await b.newPage({viewport:{width:1920,height:1080}}),cdp=await p.context().newCDPSession(p);
p.on('pageerror',e=>console.log('err',e.message));
await cdp.send('Network.enable');await cdp.send('Performance.enable');let requests={};
cdp.on('Network.requestWillBeSent',({requestId,request,timestamp})=>{if(request.url.startsWith('http'))requests[requestId]=[request.url.split('/').at(-1),timestamp]});
for(const ev of ['Network.loadingFailed','Network.loadingFinished'])cdp.on(ev,e=>{let a=requests[e.requestId];if(a)console.log('network',a[0],Math.round((e.timestamp-a[1])*1000),e.errorText||e.encodedDataLength)});
const measure=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.filter(m=>/ScriptDuration|JSHeapUsedSize|TaskDuration/.test(m.name)).map(m=>[m.name,Math.round(m.value*(m.name.startsWith('JS')?1/1048576:1000))]));
await p.goto('http://127.0.0.1:'+srv.address().port,{waitUntil:'domcontentloaded',timeout:140000});
console.log('DOM',await p.evaluate(()=>Math.round(performance.now())),await measure());
for(let i=0;i<2;i++){
 await p.locator('.student').filter({hasText:'周佳乐'}).click({clickCount:5,delay:23});
 await p.waitForSelector('#night:not(.intro)',{timeout:40000});
 await p.click('#nightTorch');console.log('click',i,await p.evaluate(()=>[performance.getEntriesByType('mark').map(m=>[m.name,Math.round(m.startTime)]),Math.round(performance.now()),document.querySelector('#nightTorch').getAttribute('aria-pressed')]),await measure());
 const fps=()=>p.evaluate(()=>new Promise(res=>{let n=0,t0=performance.now();function f(t){if(t-t0>=3500)res((n*1000/(t-t0)).toFixed(1));else {n++;requestAnimationFrame(f)}}requestAnimationFrame(f)}));
 console.log('fps',await fps(),await measure());
 if(!i&&await p.locator('#deskMode').count()){await p.click('#deskMode');console.log('mirror',await fps(),await measure())}
 await p.click('#nightExit');await p.waitForTimeout(450)
}
}finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)})
