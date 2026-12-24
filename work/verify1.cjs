module.exports=async({qa,log,fs,path})=>{
const items=await qa(`objects.map((o,i)=>{
 if(o.skip||o.gone||i>=portalStart||i>=dollStart&&i<dollStart+dollPieces.length)return;
 const m=o.pose||basis(o.rot||0),s=[o.w,o.h,o.d],r=[0,1,2].map(j=>s.reduce((v,d,k)=>v+Math.abs(m[3*k+j])*d/2,0));
 const group=o.twin?'blue':i>=guardStart&&i<extraStart?'amber':o.seat?'seat':o.weapon?'gun':i>=keyStart&&i<guardStart?'key':gates.findIndex(g=>g.parts?.some(v=>v.o===o));
 return {i,p:[o.x,o.y,o.z],r,group:group===-1?'id'+i:group}
}).filter(Boolean)`);
function audit(move){
 let bad=0,flat=0,details=[];
 const a=items.slice().sort((a,b)=>a.p[0]-a.r[0]-b.p[0]+b.r[0]);
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
 const u=a[i],v=a[j];if(!move&&v.p[0]-v.r[0]>u.p[0]+u.r[0]+.004)break;
 if(u.group===v.group)continue;
 let k=-1,depth=Infinity,gap=Infinity,axis=-1,vol=1,small=1,big=1;
 for(let l=0;l<3;l++){
 const diff=Math.abs(u.p[l]-v.p[l]),r=u.r[l],s=v.r[l],d=r+s-diff;
 if(d<-.004){vol=-1;break}
 if(d<depth){k=l;depth=d}
 const g=Math.min(Math.abs(d),Math.abs(diff-Math.abs(r-s)));
 if(g<gap){gap=g;axis=l}
 vol*=Math.max(0,Math.min(d,2*r,2*s));small*=2*r;big*=2*s
 }
 if(vol<0)continue;
 const hit=vol>Math.min(small,big)*.05,plane=gap<.004&&[0,1,2].every(l=>l===axis||Math.abs(u.p[l]-v.p[l])<u.r[l]+v.r[l]-1e-6);
 if(!hit&&!plane)continue;
 bad+=+hit;flat+=+plane;details.push([u.i,v.i,hit,plane]);
 if(move){const d=hit?k:axis;v.p[d]+=(v.p[d]>=u.p[d]?1:-1)*(hit?.02:.01)}
 }
 return {bad,flat,details}
}
const start=audit(false);fs.writeFileSync(path+'-pairs.json',JSON.stringify(start.details));log('AABB '+items.length+' 穿模 '+start.bad+' / 共面 '+start.flat);
for(let i=0;i<3;i++)audit(true);
const after=audit(false);log('sandbox retry '+after.bad+' / '+after.flat);if(start.bad||start.flat)throw Error('fixed poses prevent acceptance')
}
