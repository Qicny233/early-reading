module.exports=({edit,part,read})=>{
 edit('const portalStart=objects.length;',read('combat.js')+'\nconst portalStart=objects.length;');
 edit('for(const {o,j,x,y,z,rest} of guardParts){','for(const [ix,{o:src,j,x,y,z,rest}] of guardParts.entries()){const o=otherActive?twinParts[ix]:src;');
 edit('hips.r=basis(state.yaw);',`const age=elapsed-(ai.hurt??-10),down=ai.dead?ease(age,0,.82):0;
 hips.p[1]-=.62*down;
 hips.r=basis(state.yaw,.13*Math.sin(down*Math.PI),-1.57*down-.22*Math.sin(Math.PI*clamp(age/.28)));`);
 edit('updateGates(0);walkPatrol(guard,null,0,0);','updateGates(0);walkPatrol(guard,null,0,0);combatReset();');
 edit('if(ai){ai.plan=0;ai.path=[]}', 'if(ai){ai.plan=0;ai.path=[]}if(second){second.state.plan=0;second.state.path=[]}');
 edit('if(d.open&&((d.f===+upstairs', 'if(d.open&&((!second.state.dead&&d.f===+second.state.f&&Math.abs(second.p[0]-d.x)<.49&&Math.abs(second.p[1]-d.z)<1.31)||(!ai.dead&&d.f===+upstairs'.replace('!ai.dead&&',''));
 edit('||(d.f===+ai.f&&','||(!ai.dead&&d.f===+ai.f&&');
 edit('if(elapsed<protectedUntil||ai.mode',`function hear(){
 if(ai.dead||elapsed<protectedUntil&&kind!=='枪声'||ai.mode`);
 edit('ai.heard=kind;', 'ai.heard=kind;} hear();alternate(hear);');
 edit('if(hidden||auto||elapsed<protectedUntil)', 'if(ai.dead||hidden||auto||elapsed<protectedUntil)');
 part(' game.witness=seen();',' hidden=true;game.hide=',` function spotHide(){ai.witness=seen();if(ai.witness){assign('chase',eye,upstairs);ai.seen=elapsed}return ai.witness}
 const first=spotHide();game.witness=alternate(spotHide)||first;
`);
 edit("if(ai.mode==='chase')search()", "if(ai.mode==='chase')search();alternate(()=>{if(ai.mode==='chase')search()})");
 edit("choosePatrol();ai.seen=-100;protectedUntil", "if(!ai.dead)choosePatrol();alternate(()=>{if(!ai.dead)choosePatrol()});ai.seen=-100;protectedUntil");
 edit('elapsed+=dt;\n const visible=seen();',`elapsed+=dt;
 stepGuard(dt);if(!fall)alternate(()=>stepGuard(dt));
 const near=nearestWarden();
 if(near.state===ai)chaseBeat();else alternate(chaseBeat)
}
function stepGuard(dt){
 if(ai.dead){if(!ai.resting){walkPatrol(guard,null,0,dt);ai.resting=elapsed-ai.hurt>1.1}return}
 const visible=seen();`);
 edit(" const watching=ai.mode==='chase'&&!auto&&!fall;",'');
 edit('hidden&&game.witness))capture();',`hidden&&ai.witness))capture();
}
function chaseBeat(){
 const watching=ai.mode==='chase'&&!auto&&!fall;`);
 edit('const g=guard;\n gl.uniform3f(L.lantern,g[0],phase===2?-15:heightAt(g,ai.f)', 'const {p:g,state:lit}=nearestWarden();\n gl.uniform3f(L.lantern,g[0],phase===2||lit.dead?-15:heightAt(g,lit.f)');
 edit('const g=guard;\n if(t>nextSound&&patrolPose[0].swing','const {p:g,state:audible,pose:stride}=nearestWarden();\n if(!audible.dead&&t>nextSound&&stride.swing');
 edit('nextSound=t+(ai.mode==="chase"?325:593);if(ai.f===upstairs','nextSound=t+(audible.mode==="chase"?325:593);if(audible.f===upstairs');
 edit('const hunt=ai.mode', "const ai=nearestWarden().state;const hunt=ai.dead?'两名巡查员都已倒下':ai.mode");
 edit('const localAction=eastAction()', "if(!game.dickPistol&&!upstairs&&distance(eye,game.rack)<1.47&&sight(eye,false,game.rack,false))return ['拾取迪克大手枪 · 1',equip];const localAction=eastAction()");
 edit('const focal=Math.min(1.61','weaponFrame(dt,cameraPos(),height,w/h);const focal=(1+.53*game.zoom)*Math.min(1.61');
 edit('if(i>=guardStart&&i<extraStart&&phase===2)', 'if((o.twin||i>=guardStart&&i<extraStart)&&phase===2)');
 edit('for(const [i,o] of dynamic){if(o.gone)continue;',`let raised=false;
 for(const [i,o] of dynamic){if(o.gone)continue;
 if(o.held&&!raised){gl.clear(gl.DEPTH_BUFFER_BIT);raised=true}`);
 edit("if(auto||fall||look||transitioning||showPanel)return;", "if(auto||fall||look||transitioning||showPanel)return;if(e.button===2){aimDickPistol();return}");
 edit("if(look.m<7&&action())interact()", "if(look.m<7){if(action())interact();else triggerShot()}");
 edit("if(!['w','a','s','d'", "if(k===' '&&game.dickPistol){e.stopImmediatePropagation();e.preventDefault();if(type==='keydown'&&!e.repeat)triggerShot();return}if(!['w','a','s','d'");
 edit('function bindSurvival(){',`function bindSurvival(){
 bind(canvas,'contextmenu',e=>e.preventDefault());bind($('scopeBtn'),'click',aimDickPistol);bind($('fireBtn'),'click',triggerShot);`);
 edit('<div id="nightPad">','<div id="armPad"><button id="scopeBtn">瞄准</button><button id="fireBtn">射击 · 1</button></div><div id="nightPad">');
 edit('const chapterName=[','const chapterName=game.south.step===3&&!game.stamp?(game.gym?"05  /  未归还":"04  /  多出来的人"):[');
 edit("06  /  余下一分钟","08  /  余下一分钟");edit("05  /  断电","07  /  断电");edit("04  /  遗失物","06  /  遗失物");
}
