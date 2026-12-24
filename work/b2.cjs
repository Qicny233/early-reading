module.exports=({edit,part,read})=>{
 edit('let bootStage;',read('profile.js')+'\nlet bootStage;');
 edit('loadStep(2,', 'for(const p of movableOutline)verts.push(...p.slice(0,3),...p.slice(3).map(x=>x*2));loadStep(2,');
 edit('else{world=pos+pose*(p*sz);','else if(dot(n,n)>2.){float r=min(.01,.49*min(min(sz.x,sz.y),sz.z));norm=pose*n*.5;vec3 pt=p*(sz-2.*r)+r*n*.5;world=pos+pose*pt;local=pt/sz;tint=color;mat=mode;}else{world=pos+pose*(p*sz);');
 edit('vec3 base=tint;', 'vec3 base=tint;float rim=1.-max(abs(N.x),max(abs(N.y),abs(N.z)));base+=vec3(.16,.149,.128)*smoothstep(.006,.15,rim)*pow(max(dot(N,normalize(V+vec3(.23,1.,.18))),0.),5.);');
 edit('o.kind?36:0,o.kind===2?336:o.kind?3840:36','o.kind?36:4212,o.kind===2?336:o.kind?3840:movableOutline.length');
 part('  const baked=batches.get(zone);',' function upload(arr)',`  const baked=batches.get(zone),w=o.w,h=o.h,d=o.d,rad=Math.min(.01,.49*Math.min(w,h,d));
  const a=Math.cos(o.rot||0),b=Math.sin(o.rot||0);
  const axis=w<h&&w<d?0:h<d?1:2;
  const detailed=i<campusStart&&Math.max(w,h,d)>.2&&Math.min(w,h,d)>.02;
  for(const [i,j,k,nx,ny,nz] of outlines[axis][+detailed]){
   const x=i*(w-2*rad)+nx*rad,y=j*(h-2*rad)+ny*rad,z=k*(d-2*rad)+nz*rad;
   baked.push(o.x+x*a+z*b,o.y+y,o.z+z*a-x*b,nx*a+nz*b,ny,nz*a-nx*b,o.col[0],o.col[1],o.col[2],o.mat||0)
  }
 }`);
}

