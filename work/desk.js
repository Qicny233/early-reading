const padView=$('deskView'),tablet=$('tablet'),toolsBar=$('deskTools'),screen2=padView.getContext('2d',{alpha:false});
let mirrorAt=0,deskOn=false,layoutRect=null,lens=1,turnRate=1;
const dockItems=['nJoy','nightPad','nightUse','armPad','nightHint','nightStatus','nightInfo','nightVitals','reticle','nightPanel','nightDialogue'].map(id=>{
 const node=$(id),anchor=document.createComment(id);
 node.before(anchor);return {node,anchor}
});
function deskRect(x,y,w){
 const margin=9,max=Math.min(innerWidth-18,(innerHeight-88)*16/9);
 w=Math.min(max,Math.max(500,w));const h=w*9/16;
 x=clamp(x,margin,innerWidth-margin-w);y=clamp(y,69,innerHeight-margin-h);
 Object.assign(tablet.style,{width:w+'px',left:x+'px',top:y+'px'});
 layoutRect={x,y,w}
}
function dock(enable){
 deskOn=enable;clearInput();toolsBar.hidden=true;tablet.hidden=!enable;
 dlg.classList.toggle('dual',enable);$('deskMode').textContent=enable?'单屏':'双屏';
 for(const {node,anchor} of dockItems)if(enable)tablet.append(node);else anchor.after(node);
 if(enable){
  const {x,y,w}=layoutRect||{x:innerWidth,y:innerHeight,w:innerWidth*.3};
  deskRect(x,y,w);mirrorAt=0
 }else{lens=turnRate=1;$('deskTune').value=100;$('deskFov').value=64}
}
function mirror(t){
 if(!deskOn||!dlg.open||t<mirrorAt)return;
 mirrorAt=t+21;
 screen2.drawImage(canvas,0,0,512,288);
 screen2.globalCompositeOperation='screen';screen2.drawImage(air,0,0,512,288);
 screen2.globalCompositeOperation='source-over'
}
function bindDesk(){
 bind($('deskMode'),'click',()=>dock(!deskOn));
 bind($('deskHide'),'click',()=>dock(false));
 bind($('deskFlip'),'click',()=>deskRect(layoutRect.x+layoutRect.w/2>innerWidth/2?8:innerWidth,layoutRect.y,layoutRect.w));
 bind($('deskSpin'),'click',()=>{if(!auto&&!fall&&!showPanel&&phase!==2)yaw+=Math.PI});
 bind($('deskAdjust'),'click',()=>toolsBar.hidden=!toolsBar.hidden);
 bind($('deskTune'),'input',e=>turnRate=+e.target.value/100);
 bind($('deskFov'),'input',e=>{lens=Math.tan(32*Math.PI/180)/Math.tan(+e.target.value*Math.PI/360)});
 bind(window,'resize',()=>{if(deskOn)deskRect(layoutRect.x,layoutRect.y,layoutRect.w);else layoutRect=null});
 for(const id of ['deskDrag','deskScale']){
  const b=$(id);let grip=null;
  bind(b,'pointerdown',e=>{grip={...layoutRect,s:e.clientX,t:e.clientY,id:e.pointerId};b.setPointerCapture(e.pointerId)});
  bind(b,'pointermove',e=>{
   if(grip?.id!==e.pointerId)return;
   const dx=e.clientX-grip.s,dy=e.clientY-grip.t;
   if(id==='deskDrag')deskRect(grip.x+dx,grip.y+dy,grip.w);
   else{const w=clamp(grip.w-dx,Math.min(innerWidth-18,500),innerWidth-18);deskRect(grip.x+grip.w-w,grip.y+(grip.w-w)*.5625,w)}
  });
  bind(b,'lostpointercapture',()=>grip=null)
 }
}
