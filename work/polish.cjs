module.exports=({edit,part,read})=>{
 // Yield on measured initialization boundaries. A cancelled entry can resume its own GL work.
 edit('function init(){loadStep(1,"准备光影");','let bootStage;function* init(){loadStep(1,"准备光影");yield;');
 edit('loadStep(2,"装配场景");','loadStep(2,"装配场景");yield;');
 edit("loadStep(3,'生成材质');","loadStep(3,'生成材质');yield;");
 edit('if(!loc)loc=init();loadStep(4,"绘制首帧");',`if(!loc){
    if(!bootStage)bootStage=init();
    const stage=bootStage.next();
    if(!stage.done){animFrame=requestAnimationFrame(begin);return}
    loc=stage.value;bootStage=null;loadStep(4,"绘制首帧");animFrame=requestAnimationFrame(begin);return
   }`);
 edit("catch(e){console.error(e);caption.textContent='无法启动 3D 画面", "catch(e){bootStage=null;console.error(e);$('nightLoading').textContent='图形初始化失败 · 可退出重试';caption.textContent='无法启动 3D 画面");
 edit('e.preventDefault();loc=null;if(dlg.open)close()', 'e.preventDefault();loc=bootStage=null;if(dlg.open)close()');
 edit("if(o.seat&&(upstairs||eye[1]<9))",`if(!o.weapon&&i>=eastStart&&i<eastEnd&&(upstairs||eye[0]<-.5||eye[1]>18))continue;
 if(o.sign&&Math.hypot(o.x-eye[0],o.z-eye[1])>Math.max(15,o.w*4,o.d*4))continue;
 if(o.seat&&(upstairs||eye[1]<9))`);
 edit("x>0||z>16:z<17||z>16","!upstairs&&(x>0&&z<9||x>11&&z<19):z<18||z>25");
 edit("key==='field'?z>7","key==='field'?z>6");
 edit("key==='hall'?z>0","key==='hall'?z>-5");
 edit('if(o.x>6&&o.z<=7.01)', 'if(o.x>6&&o.z<=7.01&&o.mat!==10)');
 // Replace the placeholder late-night assistance prompts with the correct chapter names.
 edit("chapter('04   /   二楼'","chapter('06   /   二楼'");
 edit("chapter('05   /   电闸已断开'","chapter('08   /   电闸已断开'");
 edit("echoLine('借阅人「周佳乐」　归还地点「西楼 101」　书架尽头藏着迪克大手枪。',6)",`echoLine('借阅人「周佳乐」　归还地点「西楼 101」'+(game.dickPistol?'':'　迪克大手枪在'+(game.rack[1]>-8?'东侧靠门':game.rack[0]<12?'西北角':'东北角')+'的铜架上。'),6)`);
 edit("gameBall.y=.231+1.2*4*u*(1-u);","gameBall.y=.231+4.8*u*(1-u)*(game.gym?1-ease(elapsed-game.stopAt,0,.43):1);");
 edit('for(const p of [locker,secondLocker]){',`const moreLockers=[[17.375,-7.05],[17.34,.04],[12.315,13.07]];
 for(const p of [locker,secondLocker,...moreLockers]){`);
 edit('for(const [x,z] of [locker,secondLocker]){','for(const [x,z] of [locker,secondLocker,...moreLockers]){');
 edit("const hides=[{p:locker", "const hides=[...moreLockers.map(p=>({p,f:0,kind:'铁柜'})),{p:locker");
 edit('const scale=far?1+ease(u,1.5,1)*12:2;',`const scale=far?1+ease(u,1.5,1)*10:1.74;`);
 edit('Math.cos(patrolPose[0].stride);','Math.cos(u*9);');
 edit('2.24+.077*Math.sin(patrolPose[0].stride);','2.24+.054*Math.sin(u*9);');
 edit('shade.style.opacity=.47*ease(u,1.42,.55)*+far;',`shade.style.opacity=.66*ease(u,1.42,.55)*+far;
  if(u>12&&!f.arrival){$('skipRide').hidden=false;f.stalled=true}`);
 edit('fall&&witnessedLaunch&&!showPanel','fall&&(witnessedLaunch||fall.stalled)&&!showPanel');
 // Project moving contact shadows from both patrols, plus bounce light from the launch and muzzle.
 edit('uniform vec3 eye,aim,lantern,prize;', 'uniform vec3 eye,aim,lantern,prize,watchA,watchB;uniform vec2 burst;');
 edit('eye aim lantern prize pulse', 'eye aim lantern prize watchA watchB burst pulse');
 edit('gl.uniform3f(L.prize,keyPosition',`const shadow=(slot,p,state)=>gl.uniform3f(slot,p[0],state.dead||phase===2?-49:heightAt(p,state.f),p[1]);
 shadow(L.watchA,guard,ai);shadow(L.watchB,second.p,second.state);
 gl.uniform2f(L.burst,fall?.time?ease(fall.time,3.7,1.5)*(1-ease(fall.time,5.28,.92)):0,game.dickPistol&&!fall?1-clamp((elapsed-game.fired)/.12):0);
 gl.uniform3f(L.prize,keyPosition`);
 edit('float sq(float x)',`float footprint(vec3 p,vec3 g){
 vec2 dir=normalize(g.xz-eye.xz+vec2(.0001)),r=p.xz-g.xz;
 float s=clamp(dot(dir,r),0.,2.45);
 float width=length(r-dir*s);
 return 1.-(1.-smoothstep(.045,.41,abs(p.y-g.y)))*(.34/(1.+dot(r,r)*9.)+.38*flash*(1.-smoothstep(.03,.38+.13*s,width))*(1.-smoothstep(.8,2.45,s))*smoothstep(.5,.95,dot(aim.xz,dir)));
}float sq(float x)`.replaceAll('\n',' '));
 edit('float floorTile=step',`if(N.y>.55&&mat<8.5)base*=footprint(P,watchA)*footprint(P,watchB);
 if(burst.x>.001&&P.z>20.)base+=vec3(1.,.353,.095)*glint((P-vec3(13.,.5,29.35))*.72)*burst.x;
 if(burst.y>.001)base+=vec3(.62,.29,.067)*burst.y/(1.+d*d*.27);
 float floorTile=step`.replaceAll('\n',' '));
 edit('vec3 eastColor=base*',`if(P.y<.07){
 vec2 bd=P.xz-vec2(11.86,2.45);tL*=1.-.59/(1.+dot(bd,bd)*21.);
 float stripe=frame(mod(P.z+.34*P.x,1.9)-.95,.62,.16);
 float polish=pow(1.-abs(dot(N,V)),2.);
 tL+=vec3(.24,.37,.43)*stripe*polish*(1.-eastHall);
 float shelf=abs(mod(P.x-7.03,2.26)-1.13);
 tL*=1.-.75*(1.-smoothstep(.33,.86,shelf))*eastHall*frame(mod(P.z+6.63,4.82)-2.41,1.32,.42);
 }
 vec3 eastColor=base*`.replaceAll('\n',' '));
}
