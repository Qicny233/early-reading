// Sweep a rounded side outline through the depth, with circular transitions onto each cap.
// Each point stores the signed core corner and the outward unit normal.
function sweepProfile(axis,steps){
 const pts=[],u=(axis+1)%3,v=(axis+2)%3;
 function strip(side,angle){
  const row=[];
  for(let k=0;k<4;k++)for(let j=0;j<=steps;j++){
   const a=Math.PI*.5*(k+j/steps),c=[0,0,0],n=c.slice();
   c[u]=k===1||k===2?-.5:.5;c[v]=k>1?-.5:.5;c[axis]=side*.5;
   n[u]=Math.cos(a)*Math.cos(angle);n[v]=Math.sin(a)*Math.cos(angle);n[axis]=side*Math.sin(angle);
   row.push([...c,...n])
  }
  return row
 }
 let prev;
 for(const side of [-1,1])for(let j=0;j<=steps;j++){
  const row=strip(side,Math.PI*.5*(side<0?1-j/steps:j/steps));
  if(!j&&side<0||side>0&&j===steps){
   const h=steps+1;pts.push(row[0],row[h],row[2*h],row[0],row[2*h],row[3*h])
  }
  if(prev)for(let i=0;i<row.length;i++){
   const q=(i+1)%row.length;pts.push(prev[i],row[i],row[q],prev[i],row[q],prev[q])
  }
  prev=row
 }
 return pts
}
const outlines=[0,1,2].map(i=>[sweepProfile(i,1),sweepProfile(i,3)]);
const movableOutline=outlines[2][0];
