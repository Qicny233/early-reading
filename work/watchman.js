// The timekeeper. Rigid meshes are bound to a joint hierarchy in local space.
const guardStart=objects.length,guardParts=[];
const oil=[.063,.095,.106],coat=[.106,.169,.171],seam=[.185,.233,.222],bronze=[.59,.372,.14],goldLeaf=[.96,.713,.351],soot=[.037,.035,.034],strap=[.214,.118,.073];
function link(parent,x,y,z){return {parent,x,y,z,p:[0,0,0],r:I}}
function jointPart(j,kind,x,y,z,w,h,d,col,rz=0,rx=0,mat=0){
 mesh(kind,x,y,z,w,h,d,col);const o=objects[objects.length-1];o.mat=mat;
 guardParts.push({o,j,x,y,z,rest:basis(0,rz,rx)})
}
const hips=link(null,0,.91,0),chest=link(hips,0,.18,0),neck=link(chest,0,.54,.036);
const limbs=[-1,1].map(s=>{
 const thigh=link(hips,s*.14,-.04,0),shin=link(thigh,0,-.4,0),foot=link(shin,0,-.37,0);
 const upper=link(chest,s*.31,.315,0),fore=link(upper,0,-.349,0),palm=link(fore,0,-.324,0);
 jointPart(thigh,1,0,-.209,0,.226,.552,.253,oil);
 jointPart(shin,1,0,-.16,0,.181,.492,.208,oil);
 jointPart(shin,2,0,-.226,0,.184,.29,.202,soot);
 jointPart(shin,2,0,-.089,0,.204,.044,.223,strap);
 jointPart(foot,1,0,-.024,.061,.218,.157,.39,soot);
 jointPart(foot,1,0,-.076,.068,.229,.059,.396,[.067,.056,.045]);
 jointPart(upper,1,0,-.125,0,.213,.49,.232,coat);
 jointPart(upper,1,0,.029,0,.23,.101,.262,seam);
 jointPart(upper,2,0,-.178,0,.221,.074,.235,s>0?strap:bronze);
 jointPart(fore,1,0,-.119,0,.18,.43,.186,coat);
 jointPart(fore,2,0,-.25,0,.178,.099,.183,strap);
 jointPart(fore,2,0,-.217,0,.184,.018,.192,bronze);
 jointPart(palm,1,0,-.043,.014,.135,.186,.174,soot);
 for(let i=0;i<4;i++)jointPart(palm,1,(i-1.5)*.032,-.123+(i===3?.023:0),.04,.042,.133,.066,soot,0,-.24);
 jointPart(palm,1,-s*.067,-.045,.075,.054,.104,.057,strap);
 jointPart(hips,1,.147*s,-.12,0,.38,.644,.477,coat,s*.112);
 jointPart(chest,1,s*.131,.343,.101,.099,.343,.211,seam,-s*.54);
 jointPart(chest,0,s*.192,-.003,.163,.177,.141,.081,oil);
 jointPart(chest,0,s*.192,.045,.209,.179,.046,.024,seam);
 jointPart(chest,1,s*.192,.026,.224,.032,.032,.014,bronze);
 return {s,thigh,shin,foot,upper,fore,palm}
});
jointPart(chest,1,0,.129,0,.68,.78,.47,coat);
jointPart(chest,1,0,.38,0,.616,.29,.43,oil);
jointPart(chest,2,0,.408,0,.48,.15,.41,oil);
jointPart(chest,0,0,.179,.221,.082,.376,.04,oil);
for(let i=0;i<4;i++)jointPart(chest,1,0,.32-i*.091,.248,.037,.037,.019,bronze);
jointPart(chest,0,0,.153,.245,.063,.752,.019,strap,-.79);
jointPart(hips,2,0,.027,0,.681,.097,.506,strap);
jointPart(hips,0,0,.03,.258,.124,.093,.024,bronze);
jointPart(hips,0,0,.03,.276,.079,.054,.017,soot);
jointPart(neck,1,0,.18,-.073,.585,.672,.513,oil);
jointPart(neck,1,0,.345,-.102,.571,.374,.548,coat);
jointPart(neck,1,0,.127,.059,.594,.617,.335,strap);
jointPart(neck,1,0,.127,.114,.555,.562,.304,bronze);
jointPart(neck,1,0,.127,.136,.526,.532,.289,soot);
jointPart(neck,1,0,.127,.209,.474,.474,.154,[.136,.125,.091]);
for(let i=0;i<12;i++){
 const a=i*Math.PI/6;
 jointPart(neck,0,.203*Math.sin(a),.127+.203*Math.cos(a),.269,i%3?.014:.026,i%3?.041:.058,.013,goldLeaf,-a,0,5);
}
const minuteHand=link(neck,0,.127,.296),hourHand=link(neck,0,.127,.3);
jointPart(minuteHand,0,0,.073,0,.012,.217,.014,[1.78,.54,.13],0,0,5);
jointPart(hourHand,0,0,.049,0,.022,.162,.013,[1.61,1.28,.69],0,0,5);
jointPart(neck,1,0,.127,.314,.048,.048,.018,goldLeaf);
const lampJoint=link(limbs[1].palm,0,-.087,.04);
jointPart(lampJoint,2,0,-.179,0,.144,.194,.144,[1.69,.68,.12],0,0,5);
for(const h of [-.067,-.282])jointPart(lampJoint,2,0,h,0,.212,.046,.212,bronze);
for(const a of [-1,1])jointPart(lampJoint,0,a*.083,-.166,0,.022,.32,.022,soot);
function rotVec(m,x,y,z){
 return [m[0]*x+m[3]*y+m[6]*z,m[1]*x+m[4]*y+m[7]*z,m[2]*x+m[5]*y+m[8]*z]
}
function rotMat(a,b){return [...rotVec(a,b[0],b[1],b[2]),...rotVec(a,b[3],b[4],b[5]),...rotVec(a,b[6],b[7],b[8])]}
function setBone(j,r){
 const t=j.parent,d=rotVec(t.r,j.x,j.y,j.z);
 j.p=[t.p[0]+d[0],t.p[1]+d[1],t.p[2]+d[2]];j.r=rotMat(t.r,r)
}
function poseTimekeeper(pos,state,speed){
 const run=ai.mode==='chase',scan=ai.mode==='search',grab=fall?.grab||0;
 const cycle=state.stride,bob=Math.abs(Math.sin(cycle))*.046*state.swing+.008*Math.sin(elapsed*3.2);
 hips.p=[pos[0],heightAt(pos,ai.f)+.908+bob,pos[1]];hips.r=basis(state.yaw);
 setBone(chest,basis(.115*state.swing*Math.sin(cycle),0,(run?.18:.052)+.15*grab));
 setBone(neck,basis(scan?.56*Math.sin(elapsed*3.1):.035*Math.sin(elapsed*2),scan?.19:run?-.09:.066,-.065));
 setBone(minuteHand,basis(0,-Math.PI*19/30+(run?Math.sin(elapsed*16)*.09:0)+grab*5.2));
 setBone(hourHand,basis(0,-Math.PI*(7+19/60)/6));
 for(const {s,thigh,shin,foot,upper,fore,palm} of limbs){
  const a=s*Math.sin(cycle)*state.swing,flex=Math.max(0,-s*Math.cos(cycle))*state.swing;
  const hip=a*(run?.56:.358)-flex*.22,knee=.037+flex*(run?.79:.53);
  setBone(thigh,basis(0,0,hip));setBone(shin,basis(0,0,knee));setBone(foot,basis(0,0,-hip-knee));
  const lift=grab*1.55+(run?.24:scan&&s===1?.43:.082);
  setBone(upper,basis(0,s*.132,-a*(run?.56:.29)-lift));
  setBone(fore,basis(0,-s*.074,-(run?.69:.29)+grab*.46));
  setBone(palm,I)
 }
 lampJoint.p=limbs[1].palm.p;lampJoint.r=basis(state.yaw,Math.sin(cycle)*state.swing*.14,.145*Math.cos(cycle));
 for(const {o,j,x,y,z,rest} of guardParts){
  const d=rotVec(j.r,x,y,z);
  o.x=j.p[0]+d[0];o.y=j.p[1]+d[1];o.z=j.p[2]+d[2];o.pose=rotMat(j.r,rest)
 }
}
