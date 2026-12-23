module.exports=({edit,part,read})=>{
 edit('<div id="nightDialogue"',`<button id="deskMode" title="切换白板双屏">双屏</button>
 <aside id="tablet" hidden>
  <canvas width="512" height="288" id="deskView"></canvas>
  <nav><button id="deskScale" title="向左拖动放大">⤡</button><button id="deskDrag">⠿　移动</button><button id="deskFlip">换边</button><button id="deskSpin">180°</button><button id="deskAdjust">视角</button><button id="deskHide">收起</button></nav>
  <div id="deskTools" hidden><label>灵敏度<input id="deskTune" type="range" min="35" max="240" value="100"></label><label>FOV<input id="deskFov" type="range" min="48" max="94" value="64"></label></div>
 </aside><div id="nightDialogue"`);
 edit('function bindSurvival(){',read('desk.js')+'\nfunction bindSurvival(){bindDesk();');
 edit('drawAir(t,w/h,focal,height,rift);','drawAir(t,w/h,focal,height,rift);mirror(t);');
 edit('const focal=(fall?.arrival?.85:1)', 'const focal=(fall?.arrival?.85:phase===2?1:lens)');
 edit('run++;cancelAnimationFrame(frame);cancelAnimationFrame(animFrame);','if(deskOn)dock(false);layoutRect=null;run++;cancelAnimationFrame(frame);cancelAnimationFrame(animFrame);');
 edit("bind(canvas,'pointerdown',e=>{","for(const surface of [canvas,padView]){bind(surface,'contextmenu',e=>e.preventDefault());bind(surface,'pointerdown',e=>{");
 edit("canvas.setPointerCapture(e.pointerId)", "surface.setPointerCapture(e.pointerId)");
 edit("bind(canvas,'pointermove',e=>{","bind(surface,'pointermove',e=>{");
 edit("yaw+=x*(e.pointerType==='mouse'?.0046:.0061);pitch=clamp(pitch-y*.0044", "const speed=(surface===padView?turnRate*1.24:1)/(1+.53*game.zoom);yaw+=x*speed*(e.pointerType==='mouse'?.0046:.0061);pitch=clamp(pitch-y*.0044*speed");
 edit("bind(canvas,'pointerup',e=>{","bind(surface,'pointerup',e=>{");
 edit("bind(canvas,'pointercancel',()=>look=null);","bind(surface,'pointercancel',()=>look=null)}");
 edit("if(auto||phase===2)return;\n  joyId","if(auto||fall||showPanel||phase===2)return;\n  joyId");
 edit("const m=Math.max(34,Math.hypot(x,y))","const m=Math.max(r.width*.31,Math.hypot(x,y))");
 edit("x*32/m+'px,'+y*32/m","x*r.width*.29/m+'px,'+y*r.width*.29/m");
}
