// Parametric surfaces are baked into the same regional buffers as the original walls.
function makeWorkshop(batches){
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k);
 const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u],unit=a=>mul(a,1/(Math.hypot(...a)||1));
 const tau=2*Math.PI,bronzed=[.58,.355,.119],zinc=[.31,.38,.39],lace=[.52,.54,.44],silk=[.126,.218,.238],coal=[.054,.073,.077];
 function emit(out,v,n,c,m){out.push(...v,...n,...c,m)}
 function group(pos){
  const key=zoneOf({x:pos[0],y:pos[1],z:pos[2]});if(!batches.has(key))batches.set(key,[]);return batches.get(key)
 }
 function grid(out,rows,cols,fn,c,m){
  let prev;
  for(let i=0;i<=rows;i++){
   const row=[];for(let j=0;j<=cols;j++)row.push(fn(i/rows,j/cols,i,j));
   if(i)for(let j=0;j<cols;j++){
    const A=prev[j],B=row[j],C=row[j+1],D=prev[j+1];
    for(const v of [A,B,C,A,C,D])emit(out,v[0],v[1],v[2]||c,m)
   }
   prev=row
  }
 }
 function tube(path,r,c,m=11,sides=7,out=group(path[0])){
  const axes=[];let prev;
  for(let i=0;i<path.length;i++){
   const w=unit(sub(path[Math.min(path.length-1,i+1)],path[Math.max(0,i-1)]));
   const u=unit(cross(w,prev|| (Math.abs(w[1])>.86?[1,0,0]:[0,1,0]))),v=cross(w,u);
   axes.push([u,v]);prev=mul(v,-1)
  }
  grid(out,path.length-1,sides,(s,t,i)=>{
   const n=add(mul(axes[i][0],Math.cos(t*tau)),mul(axes[i][1],Math.sin(t*tau)));
   return [add(path[i],mul(n,r)),n]
  },c,m)
 }
 const curve=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
 function disk(x,y,z,profile,c,m,n=20){
  grid(group([x,y,z]),profile.length-1,n,(s,t,i)=>{
   const [r,h]=profile[i],a=Math.cos(t*tau),b=Math.sin(t*tau);
   const [dr,dh]=sub(profile[Math.min(i+1,profile.length-1)],profile[Math.max(0,i-1)]);
   return [[x+r*a,y+h,z+r*b],unit([dh*a,-dr,dh*b])]
  },c,m)
 }
 function sculpt(o,out){
  const {w,h,d,x,y,z,col:c}=o;
  const back=w===.62&&h===.137&&d===.067,seat=w===.6&&h===.08&&d===.56;
  const desktop=(w===1.6&&d===.8&&h===.09)||(h===.12&&d===.84&&y>4);
  const pack=w===.44&&d===.2&&h===.48;
  if(back||seat||desktop||pack){
   const side=pack||back,span=(side?h:d)*.5,width=w*.5,thick=(side?d:h)*.5;
   const m=pack?12:3,corner=pack?.076:back?.034:seat?.072:.044;
   const point=(u,v,t)=>{
    const edge=Math.max(0,Math.abs(u)*width-width+corner);
    const q=span-corner+Math.sqrt(Math.max(0,corner*corner-edge*edge));
    const slope=back?.012*(1-u*u):seat?-.011*(1-u*u)*(1-v*v):0;
    const bow=back?.014*(1-2*u*u):pack?.027*(1-u*u)*(1-v*v):0;
    return side?[x+width*u,y+v*(q-Math.abs(slope))+slope,z+bow+(thick-(pack?.027:.014))*t]:[x+width*u,y+slope+(thick+(seat?-.011:0))*t,z+q*v]
   };
   const vals=[-1,-.993,-.973,-.937,-.86,-.69,-.42,-.21,0,.21,.42,.69,.86,.937,.973,.993,1];
   for(const sign of [-1,1]){
    function face(axis,rows,cols,coord){
     grid(out,rows,cols,(a,b,i,j)=>{
      const u=axis===0?2*a-1:vals[i],v=b*2-1,p=coord(u,v);
      const n=unit(cross(sub(coord(Math.min(1,u+.003),v),coord(Math.max(-1,u-.003),v)),sub(coord(u,v+.003),coord(u,v-.003))));
      return [p,mul(n,sign*(axis===2?-1:1)*(side?1:-1))]
     },c,m)
    }
    face(1,16,seat||pack?8:2,(u,v)=>point(u,v,sign));
    face(2,16,1,(u,v)=>point(u,sign,v));
    face(0,4,1,(u,v)=>point(sign,u,v));
    const lip=vals.map(u=>point(u,sign,.79));
    tube(lip,pack?.005:.0065,pack?lace:[.34,.194,.087],pack?12:3,6,out)
   }
   return true
  }
  if((c===steel||c===rubber||c===trim)&&Math.abs(w-d)<.019&&w<.123&&h>.17&&h>w*2){
   disk(x,y,z,[[.001,-h/2],[w*.44,-h/2],[w*.5,-h*.47],[w*.5,h*.47],[w*.46,h/2],[.001,h/2]],c,11,10);return true
  }
  return false
 }
 function detail(){
  // Bent supports, pencil cup, binding wires, hanging straps and edge irons.
  for(const x of [0,3.4])for(const z of [-4,0,4]){
   for(const s of [-1,1]){
    tube([[x+s*.665,.48,z-.278],[x+s*.665,.692,z-.278],[x+s*.665,.762,z-.221],[x+s*.665,.79,z-.14],[x+s*.665,.79,z+.13],[x+s*.665,.768,z+.221],[x+s*.665,.69,z+.278],[x+s*.665,.44,z+.278]],.019,zinc);
    tube([[x+s*.242,.27,z+.785],[x+s*.242,.395,z+.785],[x+s*.242,.421,z+.83],[x+s*.242,.421,z+1.14],[x+s*.242,.472,z+1.22],[x+s*.242,.81,z+1.22]],.018,zinc);
    for(const h of [.78,.95])tube([[x+s*.245,h,z+1.259],[x+s*.245,h,z+1.286]],.012,bronzed,11,10)
   }
   if(z===4||x>1&&z===-4){
    const a=x+.17,b=z-.226;disk(a,.924,b,[[.059,0],[.072,.163],[.073,.177],[.066,.182],[.058,.168],[.047,.017]],patina,11);
    for(let j=0;j<6;j++){
     let r=j*2.4;const e=Math.cos(r),f=Math.sin(r);
     tube([[a+.019*e,1.021,b+.019*f],[a+.065*e,1.196+.037*Math.sin(r*2),b+.065*f]],.008,j%2?bronzed:coal,3)
    }
   }
   if(z!==0)for(let i=0;i<8;i++)tube(curve(7,t=>[x-.659+.024*Math.cos(t*tau),.953+.016*Math.sin(t*tau),z-.22+i*.044]),.0022,zinc,11,4);
  }
  for(const [x,z] of [locker,secondLocker,...moreLockers]){
   const a=x+(x>0?-.529:.529);
   for(const s of [-1,1]){
    const b=z+s*.466;
    tube([[a,1.41,b],[a+(x>0?-.053:.053),1.38,b],[a+(x>0?-.053:.053),1.19,b],[a,1.16,b]],.014,bronzed);
    for(let j=0;j<3;j++)tube([[a, .23+j*.083,b-.165],[a,.23+j*.083,b+.165]],.012,patina)
   }
  }
  // Curtain hems and angled pipework cast a distinct silhouette against the windows.
  for(const z of [-4,-1,2,5]){
   tube([[-5.46,3.01,z-1.1],[-5.46,3.01,z+1.1]],.021,bronzed);
   for(const s of [-1,1])grid(group([-5,1,z]),10,20,(u,v)=>{
    const a=20*v+u*.9+z,drop=(z===2?2.13:1.78)+.046*Math.sin(a*1.25);
    const p=[-5.462+.059*Math.sin(a)+.121*u*u,3.01-drop*u,z+s*(1.01-v*(.274+.144*u)+.08*Math.sin(3.14*u))];
    return [p,unit([1,.07*u,s*3.2*Math.cos(a)]),mul(silk,.68+.34*Math.sin(a))]
   },silk,12);
   for(const j of [-1,1])tube([[-4.71,3.171,z+.083*j],[-3.29,3.171,z+.083*j]],.035,j>0?steel:patina,11)
  }
  for(const x of [-4.92,-4.79])tube([[x,3.32,6.9],[x,3.32,-5.78],[x+.048,3.28,-5.89],[x+.111,3.17,-5.94],[x+.146,2.84,-5.94]],.033,zinc);
  for(const [x,y,z,len] of [[0,3.76,12.11,2.1],[-3.39,3.09,1.83,2.45],[1.62,3.57,-2,2.96],[0,7.47,-7.07,2.27],[12,4.21,-6.44,3.42]]){
   tube(curve(27,t=>[x+(t-.5)*len,y-.44*Math.sin(t*Math.PI)-.085*Math.sin(2*t*Math.PI),z+.067*Math.sin(t*5)]),.014,coal)
  }
  // Glass reading lamps with spun shades, socket clips and brass beads.
  for(const z of [-3.67,-6.42,-9.41,-12.83])for(const x of [9.24,12,14.76]){
   disk(x,3.152,z,[[.348,0],[.355,.02],[.302,.156],[.214,.223],[.085,.255],[.054,.337]],enamelGreen,11);
   disk(x,3.152,z,[[.341,-.015],[.351,.003],[.346,.031]],bronzed,11)
  }
  for(const z of [-4.22,-9.04])for(const x of [8.16,10.42,13.58,15.84]){
   for(const s of [-1,1])for(let j=0;j<7;j++){
    const y=.32+j*.46;
    tube([[x+s*.39,y,z-1.238],[x+s*.39,y,z+1.238]],.007,bronzed,11,4)
   }
  }
  for(const x of [-3.32,3.32])for(const z of [10.34,14.1]){
   disk(x,.008,z,[[.49,0],[.49,.065],[.447,.109],[.438,.14],[.423,.18],[.413,.39]],patina,11);
   disk(x,.018,z,[[.452,.103],[.455,.13],[.431,.16]],bronzed,11)
  }
  for(const s of [-1,1]){
   const x=12+s*5.49-s*.48;
   for(let j=0;j<12;j++)for(const q of [-1,1])tube(curve(5,t=>{const a=(j+t*.97*q)*tau/12,r=.322-t*.122;return [x+r*Math.cos(a),2.874-.42*t,2.45+r*Math.sin(a)]}),.005,lace,8,4)
  }
 }
 return {sculpt,detail}
}

