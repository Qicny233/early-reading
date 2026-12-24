// The covered passage leads from the track into the gym and the closed stacks.
const eastStart=objects.length,scoreDesk=[8.06,2.45],catalog=[12.08,-13.37],rackSites=[[16.56,-5.11],[8.31,-10.92],[15.88,-10.92]];
const vinyl=[.073,.126,.174],gymWood=[.54,.321,.18],mint=[.38,.79,.648],clay=[.784,.237,.105];
function divider(a,b,z){solid((a+b)/2,3.39,z,b-a,6.78,.165,patina,2)}
function signEast(x,y,z,w,h,name,rev=false){
 const o=panelArt(x,y,z,w,h,name);o.mat=5;
 // front faces looking toward positive z need horizontally mirrored texture
 if(rev)o.sign=4;
 return o
}
sitePart(11.93,-.11,-4,11.86,.22,22,gymWood,3);
sitePart(15.48,-.11,12,4.99,.22,10,steel,1);
sitePart(15.48,3.57,12,5,.19,10,iron,2);
sitePart(12,6.88,-4,12,.24,22,midnight,2);
solid(17.975,3.38,-4,.18,6.76,22,iron,2);
solid(17.948,1.69,12,.202,3.38,10,patina,2);
divider(6,18,-15);divider(6,10.81,-2.1);divider(13.19,18,-2.1);
divider(13,14.31,7);divider(16.69,18,7);
sitePart(9.5,5.07,7,7,3.36,.166,iron,2);
sitePart(6,5.36,-5.98,.182,3.14,2.31,iron,2);
lintel(12,-2.1,2.38,6.8);lintel(15.5,7,2.38,6.8);lintel(15.5,17,4.94,3.5);
gate(6,-5.98,0,'旧书库');
signEast(15.5,2.98,17.18,3.06,.64,'体育馆  ↑',false);
signEast(12,3.55,-1.946,3.21,.92,'旧书库  /  B',false);
cardArt(6.183,3.25,-5.98,1.98,.516,'return',2,5);
for(let i=0;i<5;i++){
 const z=8.18+i*1.96;
 sitePart(15.5,3.33,z,4.9,.16,.21,vinyl);sitePart(15.5,3.19,z,1.64,.079,.13,litIce,5);
 sitePart(17.79,1.88,z,.05,1.76,1.78,steel,4);
 sitePart(13.21,1.82,z,.069,2,.21,gilt)
}
solid(14.07,.88,11.17,2.08,1.76,.88,vinyl,2);
solid(17.14,.655,14.27,1.49,1.31,1.17,iron,2);
for(const z of [-1.62,6.53])sitePart(12,.014,z,10.76,.018,.065,paper);
for(const x of [6.62,11.97,17.38])sitePart(x,.017,2.45,.047,.013,8.19,paper);
for(let j=0;j<56;j++){
 const a=j*Math.PI/28;sitePart(12+1.61*Math.cos(a),.019,2.45+1.61*Math.sin(a),.19,.014,.047,paper,0,Math.PI*.5-a)
}
for(let i=0;i<5;i++){
 const z=-1.35+i*1.9;
 sitePart(12,6.35,z,11.86,.45,.177,patina,2);
 for(const x of [9,15]){
  sitePart(x,5.88,z,1.38,.234,.82,iron);sitePart(x,5.74,z,1.22,.072,.696,i===2?litGold:litIce,5)
 }
 sitePart(17.822,4.26,z,.062,2.27,1.59,steel,4)
}
for(let j=0;j<3;j++){
 solid(17.47-j*.451,.62-j*.202,4.58,.49,1.24-j*.404,3.67,walnut,3);
 sitePart(17.47-j*.451,1.258-j*.404,4.58,.484,.061,3.67,gymWood,3)
}
for(const s of [-1,1]){
 const x=12+s*5.49;
 sitePart(x,3.26,2.45,.117,1.28,2.18,porcelain);
 for(const dz of [-.409,.409])sitePart(x-s*.077,3.2,2.45+dz,.053,.58,.062,clay);
 for(const y of [2.926,3.48])sitePart(x-s*.077,y,2.45,.053,.058,.875,clay);
 for(let i=0;i<20;i++){
  const a=i*Math.PI/10,xx=x-s*.48+.331*Math.cos(a),zz=2.45+.331*Math.sin(a);
  sitePart(xx,2.89,zz,.127,.041,.041,clay,0,1.571-a);
  if(!(i%2))sitePart(xx,2.667,zz,.014,.409,.014,porcelain)
 }
}
solid(8.06,.482,2.45,1.34,.963,1.92,midnight);
sitePart(8.06,.994,2.45,1.49,.089,2.08,oak,3);
for(let j=0;j<5;j++)sitePart(8.49,1.079,1.922+j*.258,.17,.117,.141,j===2?clay:steel);
const timerBoard=cardArt(8.04,1.538,2.45,1.747,.92,'timer',2,5);
const gameBall=movable(11.86,1.3,2.45,.41,.41,.41,clay);gameBall.kind=1;
const stripes=[0,1,2].map(()=>{const o=movable(0,0,0,.417,.014,.417,carbon);o.kind=2;return o});
for(const x of [8.16,10.42,13.58,15.84]){
 for(const z of [-4.22,-9.04]){
  solid(x,1.703,z,.696,3.406,2.63,walnut,3);
  for(let k=0;k<7;k++){
   const y=.203+k*.46;
   sitePart(x,y,z,.87,.063,2.72,oak,3);
   for(let n=0;n<17;n++){
    const h=.237+dice()*.153;
    sitePart(x,y+.041+h*.5,z-1.19+n*.15,.781,h,.137,[iron,patina,porcelain,vinyl,walnut][Math.floor(dice()*5)],3)
   }
  }
  for(const end of [-1,1])sitePart(x,1.729,z+end*1.354,.87,3.44,.083,walnut,3);
  sitePart(x,2.217,z+1.409,.591,.238,.026,gilt,7)
 }
}
for(const z of [-3.67,-6.42,-9.41,-12.83]){
 sitePart(12,4.5,z,11.91,.377,.158,iron,2);
 for(const x of [9.24,12,14.76]){
  sitePart(x,3.87,z,.021,1.27,.021,steel);
  round(x,3.23,z,.644,.162,.644,enamelGreen);
  round(x,3.122,z,.512,.069,.512,[.47,.92,.66],5)
 }
}
solid(12.08,.512,-13.37,3.22,1.024,1.03,walnut,3);
signEast(12,2.45,-14.86,4.32,1.15,'早读借阅处');
for(let n=0;n<14;n++)sitePart(11.126+n*.139,1.032+n*.003,-13.342,.355,.011,.507,paper,8,dice()*.44);
sitePart(12.08,1.195,-13.112,.328,.281,.256,clay,7);
for(const [x,z] of rackSites){
 sitePart(x,.118,z,.696,.236,.429,vinyl);
 sitePart(x,.24,z,.671,.018,.413,gilt,7)
}
const eastEnd=objects.length;
const eastGoals=[
 {p:[9.431,2.45],f:false,action:'停表',label:'体育馆',look:scoreDesk,tilt:-.13},
 {p:[12.08,-12.22],f:false,action:'盖归还章',label:'旧书库',look:catalog,tilt:-.26}
];
function eastAction(){
 if(game.south.step<3||upstairs)return null;
 if(!game.gym&&distance(eye,scoreDesk)<2.04)return ['停止计分器',stopClock];
 if(distance(eye,catalog)<2.31&&!game.stamp)return ['归还缺席条',()=>game.gym?stampCard():message('计分器还在走 · 先去体育馆')];
 return null
}
function stopClock(){
 game.gym=true;game.arrowAt=-1;game.stopAt=elapsed;
 noise(eye,false,16,'终场哨');cue(8,2.4,1720,1289,.31,.69,'triangle');
 echoLine('计分器多算了一人。去旧书库，把缺席条盖上归还章。')
}
function stampCard(){
 game.stamp=true;game.arrowAt=-1;cue(...catalog,470,49,.48,.19,'triangle');
 echoLine('借阅人「周佳乐」　归还地点「西楼 101」　书架尽头藏着迪克大手枪。',6)
}
function eastTick(){
 const t=game.gym?game.stopAt:elapsed,u=(t*1.41)%1;
 gameBall.y=.231+1.2*4*u*(1-u);
 stripes.forEach((o,i)=>{o.x=gameBall.x;o.y=gameBall.y;o.z=gameBall.z;o.pose=basis(i*1.05,t*1.6,i*.9)});
 timerBoard.gone=game.gym;
 if(eye[0]>6&&eye[1]<17&&!upstairs&&(eye[1]<7||eye[0]>13)){
  if(!game.gym&&eye[1]>-2&&u<game.lastBall)cue(11.86,2.45,223,44,.86,.413,'triangle');
  if(eye[1]<-2&&elapsed>(game.nextPage||0)){
   game.nextPage=elapsed+2.74;cue(10.42,-8.33,712,108,.146,.34,'triangle');cue(13.58,-6.02,961,123,.132,.32,'triangle',.28)
  }
 }
 game.lastBall=u
}

