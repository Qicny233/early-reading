let pace,ambienceBus;
function resetPace(){
 pace={rooms:new Set(),door:-100,until:-1,alarm:false,near:false,bass:false,fog:0,flash:0,mute:0,dust:0,breathe:0,danger:0};
 if(ambienceBus)ambienceBus.gain.value=1
}
function directPace(dt){
 const p=pace,name=room();
 if(!p.rooms.has(name)){if(p.rooms.size)p.until=elapsed+3;p.rooms.add(name)}
 const d=Math.min(...[{p:guard,state:ai},second].map(({p:q,state:s})=>{
 const r=distance(q,eye);
 return s.dead||hidden||r>6||!sight(eye,upstairs,q,s.f)||((q[0]-eye[0])*Math.sin(yaw)-(q[1]-eye[1])*Math.cos(yaw))<r*.5?Infinity:r
 }));
 const live=p.alarm||elapsed>=45&&p.rooms.size>=5;
 const near=live&&d<=6;
 if(near&&!p.near)p.lowAt=elapsed+.8;
 p.near=near;p.bass=live&&(!near||elapsed>=p.lowAt)&&elapsed>=p.until;
 const lit=!game.power&&eye[1]<17&&Math.abs(Math.sin(eye[1]*1.047))<.56;
 const urge=clamp(.25+.45*+near+.13*+torch+.19*+(elapsed-p.door<4)-.1*+quiet-.13*+lit);
 const entering=elapsed<p.until,mask=entering||near&&elapsed<p.lowAt;
 const targets={fog:entering?0:urge,flash:lit?urge:urge*.44,mute:+mask,dust:.27+urge*.64,breathe:quiet?.12:urge,danger:near?clamp(1-d/8):0};
 for(const k in targets){
  const target=k==='mute'||live?targets[k]:0;
  p[k]+=clamp(target-p[k],-dt/.55,dt/(k==='mute'?.35:.52))
 }
 if(!reduced)drift+=Math.sin(elapsed*2.48)*.005*p.breathe;
 if(audio&&ambienceBus)ambienceBus.gain.setTargetAtTime(1-p.mute,audio.currentTime,.027)
}
