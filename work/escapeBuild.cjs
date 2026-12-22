const fs=require('fs'),read=n=>fs.readFileSync('work/'+n,'utf8').replace(/^\uFEFF/,'').replaceAll('\r\n','\n');
let base=read('escapeBase.html'),i=base.indexOf('#night #nightAir,'),s=base.slice(i);
function edit(a,b){if(!s.includes(a))throw Error(a);s=s.replace(a,()=>b)}
function part(a,b,r){let i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<i)throw Error(a);s=s.slice(0,i)+r+'\n'+s.slice(j)}
edit('</style>\n<dialog id="night"',read('escape.css')+'\n</style>\n<dialog id="night"');
edit('<button id="nightSound"','<button id="nightGod" aria-pressed="false" title="开启后免疫所有攻击">无敌</button>\n<button id="nightSound"');
edit('<div id="nightPad">','<div id="nightVitals"><span id="lifeRead"></span><i><b id="breathBar"></b></i><span id="noiseRead"></span></div><div id="nightPanel" hidden></div>\n<div id="nightPad">\n<button id="nightRun" title="Shift" aria-pressed="false">奔跑</button><button id="nightCoin" title="G">投币 3</button><button id="nightHide" title="H">躲藏</button>');
edit('[-2,1,.18,12]','[-2,-1.575,.18,6.85],[-2,5.425,.18,3.15]');
edit('propBox(x,1.216,1,.072,.053,12,patina);\n propBox(x,.098,1,.075,.19,12,midnight);','for(const [z,d] of x===-2.14?[[-1.575,6.85],[5.425,3.15]]:[[1,12]]){propBox(x,1.216,z,.072,.053,d,patina);propBox(x,.098,z,.075,.19,d,midnight)}');
edit('for(let z=-5;z<6;z+=2.6){','for(let z=-5;z<6;z+=2.6){if(z>2&&z<3)continue;');
s=s.replaceAll(',1.93,1.38,',',1.93,.46,');
edit('const portalStart=objects.length;',read('escapeWorld.js')+'\nconst portalStart=objects.length;');
edit('if(o.kind||o.sign||o.rail||o.loose','if(o.live||o.kind||o.sign||o.rail||o.loose');
edit('for(const [i,o] of dynamic){','for(const [i,o] of dynamic){if(o.gone)continue;');
part('const route=[[-4,2]','function room(){','let phase,guard,alertUntil=0,protectedUntil,hidden,quiet,noticeUntil,notice,elapsed;\nconst landing=[-4,-14];');
part('function guide(){','const autoBtn=dlg.querySelector','');
part('function setPilot(enabled){','// Find a walkable route','');
edit('function autoRoute(goal){\n const start=eye.slice(),cell=.25,upper=upstairs;', 'function routeOn(start,goal,upper){\n const cell=.25;');
edit('return canWalk(x,z)\n }','return staticWalk(x,z,upper)&&(upper||game.passage||!segment([x,z],[x,z],.2,secretGate.wall))\n }');
edit('const obstacles=(upper?highWalls:walls).slice();','const obstacles=(upper?highWalls:walls).slice();if(!upper&&!game.passage)obstacles.push(secretGate.wall);');
edit('const queue=[{p:start,prev:null}],seen=new Set();','if(clear(start,goal))return [goal];\n const queue=[{p:start,prev:null}],seen=new Set();');
part('function drive(dt){','function roadside(t){',read('hunt.js')+'\n'+read('escapeLogic.js'));
part('function resetRound(){\n for(const p of doorPieces){p.o.x=.735+p.x;p.o.z=door[1]+p.z;p.o.pose=I}\n for(const [j,g] of archiveSets.entries())for(const p of g){p.o.x=p.x+3.4*j;p.o.y=p.y+.55;p.o.z=p.z-11.66;p.o.pose=I}\n\n resetPose();','const keySpawns=', '');
part('function action() {','let loc;','');
part('function movement(dt){','function tick(t){',read('escapeHud.js'));
s=s.replaceAll('patrolPose[+upstairs]','patrolPose[0]').replaceAll('const g=upstairs?hallGuard:guard','const g=guard');
edit('o.y=(upstairs?4:0)+y+lift','o.y=heightAt(pos,ai.f)+y+lift');
edit('o.x=pos[0]+x*c+z*s;', 'if(fall&&i>=11&&i<29){const j=(i-11)%9;if(j>=3&&j<=5){const reach=(j-2)*fall.grab;lift+=reach*.19;z+=reach*.18;x*=1-.13*reach}}\n  if(ai.mode==="search"&&y>1.45){const turn=.31*Math.sin(elapsed*3.1),ox=x;x=x*Math.cos(turn)+z*Math.sin(turn);z=z*Math.cos(turn)-ox*Math.sin(turn);lift-=.05}\n  o.x=pos[0]+x*c+z*s;');
edit('gl.uniform3f(L.lantern,g[0],upstairs?4.52:.52,g[1]);','gl.uniform3f(L.lantern,g[0],phase===2?-15:heightAt(g,ai.f)+.52,g[1]);');
edit('ao*=1.-.91*glint(vec3((P.xz-vec2(5.,-9.82))','vec2 shadowDir=normalize(lantern.xz-eye.xz+vec2(.0001));vec2 castDelta=P.xz-lantern.xz;float ahead=clamp(dot(shadowDir,castDelta),0.,2.9);float shape=length(castDelta-shadowDir*ahead);ao*=1.-.64*flash*(1.-smoothstep(.09,.52+ahead*.14,shape))*(1.-smoothstep(1.1,3.,ahead))*(1.-smoothstep(.12,.54,abs(P.y-lantern.y+.52)))*smoothstep(.55,.93,dot(aim.xz,shadowDir));ao*=1.-.91*glint(vec3((P.xz-vec2(5.,-9.82))');
edit('jitter*(phase===1?.65:1)','jitter*(game.power?.34:phase===1?.76:1)');
edit('gl.uniform3f(L.eye,eye[0],height,eye[1]);','const camera=cameraPos();gl.uniform3f(L.eye,camera[0],height,camera[1]);');
edit('quiet||hidden?1.18:1.56',"hidden&&game.hide?.kind==='桌下'?.43:quiet||hidden?1.18:1.56");
edit('if(upstairs&&!phase&&distance(eye,keyPosition)<3.35)',"if(upstairs&&!game.log&&distance(eye,game.logData.position)<3.35)halo(game.logData.position[0],5.12,game.logData.position[1],.56,'#ff623c',.56);\n if(upstairs&&!phase&&distance(eye,keyPosition)<3.35)");
edit('nextSound=t+(elapsed<alertUntil?330:630);','nextSound=t+(ai.mode==="chase"?325:593);if(ai.f===upstairs||onSteps()||onFlight(g)){');
edit("cue(...g,450,144,.23,.135,'triangle')","cue(...g,450,144,.23,.135,'triangle')}");
edit('setupControls();startSound();bed();','setupControls();startSound();bed();startChaseTrack();');
edit('atmosphere=null;\n if(audio)','atmosphere=music=null;dismiss();\n if(audio)');
edit('function setupControls(){','function setupControls(){\n bindSurvival();');
edit("if(!['w','a','s','d','e','c','q','r','f',","if(showPanel){if(k==='tab'||k==='enter'&&e.target.closest?.('#nightPanel button,#nightExit'))return;e.preventDefault();e.stopImmediatePropagation();if(type==='keydown'&&!e.repeat)inputPanel(k==='enter'?'确认':k==='backspace'?'删除':k.toUpperCase());return}\n  if(!['w','a','s','d','e','c','q','r','f','g','h','shift',");
edit("if(k==='e')interact();","if(k==='e')interact();else if(k==='g')throwToken();else if(k==='h')hideNow();");
edit('if(auto)drive(dt);else movement(dt);','updateGates(dt);updateCoins();if(auto)drive(dt);else if(!showPanel)movement(dt);');
edit('travel+=moved;','travel+=moved;if(!auto&&!quiet&&moved>.005&&(game.steps-=moved)<=0){game.steps=.83;noise(eye,upstairs,game.running?13:2.8,game.running?"奔跑":"脚步")}');
edit("if(phase===1&&act!==2){act=2;chapter('03   /   钥匙刻着 07:19'","if(game.power&&act!==2){act=2;chapter('03   /   电闸已断开'");
edit('WASD 移动　·　拖动视角　·　E 交互　·　C 潜行','WASD 移动　·　拖动视角　·　Shift 跑　·　E 交互　·　C 潜行　·　G 投币　·　H 躲藏');
edit('if(auto||fall||look||transitioning)return;','if(auto||fall||look||transitioning||showPanel)return;');
edit('const watching=ai.mode===\'chase\'&&!auto;','const watching=ai.mode===\'chase\'&&!auto&&!fall;');
part('const guardStart=objects.length;','const extraStart=objects.length',read('watchman.js').replaceAll('soot','leather'));
part('state.stride+=moved*6.1;', 'function facingPlayer', 'state.stride+=moved*(speed>2.5?4.87:5.7);\n state.swing+=((moved>0?1:0)-state.swing)*(1-Math.exp(-15*dt));\n poseTimekeeper(pos,state,speed)\n}');
edit('const logData=pick(',`const rooms=['201','202','203'],order=pick(['021','102','120','201','210']);
 const digits=[];while(digits.length<3){const d=1+Math.floor(Math.random()*9);if(!digits.includes(d))digits.push(d)}
 const formula=rooms.map((n,i)=>n+' 室 '+digits[i]).join('　');
 const sequence=[...order].map(i=>rooms[i]).join(' → ');
 const logData=pick(`);
edit('code:String(100+Math.floor(Math.random()*900))','formula,sequence,code:[...order].map(i=>digits[i]).join("")');
edit("'值班簿记录　'+game.wire+' 区　/　'+game.code","code?'值班簿　'+game.formula+'<br>按房间顺序输入　'+game.sequence:'值班簿记录　门禁在 '+game.wire+' 区'");
edit("message('值班簿 · '+game.wire+' 区门禁密码 '+game.code)","message('值班簿 · '+game.wire+' 区门禁 · 已抄下房间编号')");
edit("'　'+game.wire+' 区 / '+game.code","'　'+game.wire+' 区'");



const js=s.split('<script>').pop().split('</script>')[0];new Function(js);
const output=fs.existsSync('outputs/早读评比V4.html')?'outputs/早读评比V4.html':'outputs/早读评比Pro.html';
fs.writeFileSync(output,base.slice(0,i)+s);
console.log('built',js.length)


