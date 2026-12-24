module.exports=({edit,part,read})=>{
 edit('function sweepProfile(axis,steps){',read('craft.js')+'\nfunction sweepProfile(axis,steps){');
 edit('const batches=new Map();','const batches=new Map(),workshop=makeWorkshop(batches);');
 edit('const a=Math.cos(o.rot||0)', 'if(workshop.sculpt(o,baked))continue;const a=Math.cos(o.rot||0)');
 edit('chunks.clear();texPool.clear();buff=', 'workshop.detail();chunks.clear();texPool.clear();buff=');
 edit('o.mat||0)\n  }\n }\n function upload','o.col===steel||o.col===iron?11:o.mat||0)\n  }\n }\n function upload');
 edit('const o=objects[objects.length-1];o.mat=mat;\n guardParts.push', 'const o=objects[objects.length-1];o.mat=mat||(col===bronze||col===strap?11:col===coat||col===seam?12:0);\n guardParts.push');
 edit('const minuteHand=link',`for(let k=0;k<24;k++){
 const a=(k+.5)*Math.PI/12;
 jointPart(neck,0,.221*Math.sin(a),.127+.221*Math.cos(a),.249,.011,.021,.017,bronze,-a)
}
for(const s of [-1,1]){
 jointPart(neck,2,s*.283,.129,.111,.063,.094,.065,bronze,1.57);
 jointPart(neck,1,s*.307,.129,.11,.057,.059,.069,leather);
 jointPart(chest,0,s*.227,.393,.123,.084,.119,.071,bronze,-s*.45);
 for(let i=0;i<6;i++)jointPart(chest,1,s*(.171+i*.024),.398-i*.014,.187,.039,.055,.027,bronze)
}
const minuteHand=link`);
 edit('float side=high?',`float metal=step(10.5,mat)*(1.-step(11.5,mat));
 float cloth=step(11.5,mat)*(1.-step(12.5,mat));
 if(metal>.5){
  vec2 brushed=vec2(uv.x*2.6,uv.y*31.);
  float nick=texture2D(grain,brushed).g;
  base*=.74+.41*nick+.29*stain;
  base+=vec3(.15,.11,.059)*smoothstep(.22,.33,stain);
 }
 if(cloth>.5){
  float weave=.55+.45*cos(uv.x*116.)*sin(uv.y*161.);
  base*=.96+.14*weave;
 }
 if(wood>.5){
  vec2 U=vec2(uv.x*.34,uv.y*4.17);
  float fibers=texture2D(grain,U+stain*.081).b;
  base*=.98+.148*sin(U.y*67.+fibers*6.+2.*sin(uv.x*7.))+.22*fibers;
 }
 float side=high?`.replaceAll('\n',' '));
 edit('float patch=texture2D(grain,P.xz*.057).g;  float ceilingGlow=1.-smoothstep(0.,.6,abs(y-3.5));',`float shine=pow(max(0.,dot(N,normalize(V+vec3(-.73,.89,.31)))),24.)*current;
 float edgeSpec=pow(max(.0,1.-nd),3.);
 vec3 glintColor=vec3(.43,.58,.64)*(.08+.81*shine+.31*edgeSpec)*metal+vec3(.098,.114,.121)*edgeSpec*cloth;
 glintColor+=vec3(.34,.253,.155)*wood*(.52*shine+.12*edgeSpec)*max(.23,flash);
 glintColor+=vec3(.56,.52,.424)*flash*smoothstep(.91,1.,dot(-V,aim))*metal*pow(nd,8.)/(1.+.22*d);
 if(metal>.5||cloth>.5)base+=glintColor;`.replaceAll('\n',' '));
 edit('vec3 rgb=base*(ambient',`float spillX=frame(mod(P.z+.56*P.x+.53*y+2.,4.)-2.,.79,.18);
 float shadeX=frame(mod(P.z+.56*P.x+.53*y+.17,.72)-.36,.297,.045);
 float edgeLit=spillX*shadeX*frame(P.x-2.,3.79,.31)*max(.0,dot(N,normalize(vec3(.69,.66,.28))));
 ambient+=vec3(.148,.274,.347)*edgeLit*current;
 ambient+=vec3(.045,.078,.099)*frame(P.x-1.74,3.75,.33)*max(N.y,0.);
 vec3 rgb=glintColor*.69+base*(ambient`.replaceAll('\n',' '));
 edit('vec3 eastColor=base*',`float readingPool=glint(vec3((P.x-12.)*.7,0.,(mod(P.z+1.37,3.1)-1.55)*.71));
 tL+=vec3(.18,.37,.32)*eastHall*readingPool*(.27+.73*max(N.y,0.));
 vec3 eastColor=glintColor*.74+base*`.replaceAll('\n',' '));
 edit('vec3 col=base*(lighting','vec3 col=glintColor*.76+base*(lighting');
 edit("const detailed=i<campusStart&&Math.max(w,h,d)>.2&&Math.min(w,h,d)>.02;", "const detailed=i<campusStart&&Math.max(w,h,d)>.2&&Math.min(w,h,d)>.02&&Math.max(w,h,d)<3.4;");
 // A paper sentry rises in the passing warden's draft. Its ground position stays locked.
 edit('function poseSlip(s){',`function slipDraft(s){
 const d=Math.min(ai.f||ai.dead?100:distance(s.p,guard),!second||second.state.f||second.state.dead?100:distance(s.p,second.p));
 const t=clamp((1.62-d)/.91,0,1);
 return 1.51*t*t*(3-2*t)
}
function poseSlip(s){`);
 edit('s.lift=1.43;s.awake=false;', 's.draft=slipDraft(s);s.lift=1.43;s.awake=false;');
 edit('o.y=s.lift+y;', 'o.y=s.lift+s.draft+y;');
 edit('if(upstairs||hidden||auto||onSteps())continue;',`const lift=slipDraft(s);
 if(lift!==s.draft){s.draft=Math.max(lift,s.draft-3.5*dt);poseSlip(s)}
 if(upstairs||hidden||auto||onSteps())continue;`);
 edit('dy=s.lift-(quiet?', 'dy=s.lift+s.draft-(quiet?');
}
