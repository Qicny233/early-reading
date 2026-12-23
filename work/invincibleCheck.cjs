const fs=require('fs'),assert=require('assert/strict'),{chromium}=require('playwright-core');
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader']});
 try{
  for(const mobile of [false,true]){
   const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1200,height:744},hasTouch:mobile,isMobile:mobile}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));await p.route(/^https?:/,r=>r.abort());
   const html=fs.readFileSync(fs.existsSync('outputs/早读评比V4.html')?'outputs/早读评比V4.html':'outputs/早读评比Pro.html','utf8');
   await p.setContent(html.replace('let pending=[],timer=0,card=null;','window.qa=code=>eval(code);let pending=[],timer=0,card=null;'));
   const qa=code=>p.evaluate(c=>qa(c),code),press=async()=>mobile?p.locator('#nightGod').tap():p.locator('#nightGod').click();
   const card=p.locator('.student').filter({hasText:'周佳乐'});
   const before=await p.evaluate(()=>JSON.stringify(students));
   await card.click({clickCount:5,delay:25});await p.waitForSelector('#night:not(.intro)',{timeout:15000});
   await qa('cancelAnimationFrame(frame);chapterFx?.cancel();silenceLine()');
   assert.equal(await p.locator('#nightGod').getAttribute('aria-pressed'),'false');
   await press();assert.equal(await qa('game.invincible'),true);
   await qa('protectedUntil=0;elapsed=10;eye=[-4,3];guard=[-4,2.5];patrolPose[0].yaw=0;for(let j=0;j<100;j++)patrol(.05);capture();updateHud(performance.now());renderScene(performance.now(),.03)');
   assert(await qa('game.lives===3&&!fall&&ai.mode==="chase"'));console.log(mobile?'phone':'desktop','immune to pursuit and direct capture');
   if(mobile){
    const a=await p.locator('#nightGod').boundingBox(),exit=await p.locator('#nightExit').boundingBox(),clock=await p.locator('#nightTime').boundingBox();
    assert(a.x>=0&&a.x+a.width<=390&&a.y+a.height<=844);assert(a.x>=exit.x+exit.width);assert(a.x+a.width<=clock.x);
   }
   await p.screenshot({path:'work/invincible-'+(mobile?'phone':'desktop')+'.jpg'});
   await press();await qa('capture()');assert(await qa('!!fall&&game.lives===2'));
   await press();assert(await qa('game.invincible&&!fall&&game.lives===3'));
   await qa('game.lives=1;game.invincible=false;syncInvincibility();capture();for(let i=0;i<360&&!showPanel;i++)liftAndDrop(fall.start+i*50)');
   assert(await qa('game.lives===0&&showPanel==="death"'));
   await press();assert(await qa('game.invincible&&!fall&&game.lives===1&&showPanel===""'));
   await qa('setPilot(true);setPilot(false);capture()');assert(await qa('game.invincible&&!fall&&game.lives===1'));
   await p.locator('#nightExit').click();assert(await qa('!dlg.open&&!audio&&!listeners.length'));
   assert.equal(before,await p.evaluate(()=>JSON.stringify(students)));
   await card.click({clickCount:5,delay:25});await p.waitForSelector('#night:not(.intro)',{timeout:15000});
   assert.equal(await p.locator('#nightGod').getAttribute('aria-pressed'),'false');
   await p.locator('#nightExit').click();assert.deepEqual(errors,[]);await p.close();
   console.log(mobile?'phone':'desktop','PASS toggle off, rescue, auto, exit, scoring unchanged, default reset');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
