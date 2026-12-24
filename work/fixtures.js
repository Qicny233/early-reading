// One failing ballast at a time. Its tube, light pool and crackle share the same envelope.
const sockets=[[0,4,12.11],[-4,3.17,2],[0,3.54,2],[3.4,3.54,-2],[0,7.54,-4],[0,7.54,5],[12,3.12,-6.42],[15,5.74,2.45],[15.5,3.19,10.14]];
function ballast(dt){
 if(reduced||fall||phase===2||transitioning)return [0,0,0,0];
 const b=game.ballast??={lock:2.8+Math.random()*1.8};
 if(!b.lamp&&elapsed>b.lock){
  const list=sockets.filter(([x,y,z])=>upstairs===(y>7)&&Math.hypot(x-eye[0],z-eye[1])<5.9&&sight(eye,upstairs,[x,z],upstairs));
  if(list.length&&Math.random()<dt*(.24+pace.flash*.21)){
   b.lamp=pick(list);b.at=elapsed;b.deep=.66+Math.random()*.24;
   const [x,,z]=b.lamp;foley('arc',x,z,.32,0,0,.88+Math.random()*.25,true);
   foley('tap',x,z,.083,.55,1,.71)
  }
 }
 if(!b.lamp)return [0,0,0,0];
 const t=elapsed-b.at;
 if(t>1.52){b.lock=elapsed+8+Math.random()*11;b.lamp=null;return [0,0,0,0]}
 const dip=ease(t,0,.09)*(1-ease(t,.19,.12))*.59+ease(t,.34,.11)*(1-ease(t,.81,.68));
 return [...b.lamp,dip*b.deep]
}
