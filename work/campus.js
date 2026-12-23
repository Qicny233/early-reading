// 南楼与操场共用原来的地面坐标。z=7 为西廊入口，z=17 为南门。
const boardSpot=[0,10.55],deckSpot=[9.56,10.43],poleSpot=[7,29.48];
const frequencies=['71.9','83.1','96.4'],campusStart=objects.length;
const enamelGreen=[.109,.237,.217],porcelain=[.64,.62,.53],gilt=[.64,.43,.217],carbon=[.063,.083,.098],fogBlue=[.19,.29,.36],litIce=[.77,1.1,1.25],litGold=[1.47,1.1,.59],vermilion=[.67,.09,.052];
const leaflets=[],spools=[],vu=[],flagBands=[],signals=[];
const noticeFaces=[];
function sitePart(x,y,z,w,h,d,c,m=0,r=0){return propBox(x,y,z,w,h,d,c,m,r)}
function solid(x,y,z,w,h,d,c,m=0){
 walls.push([x,z,w,d]);return sitePart(x,y,z,w,h,d,c,m)
}
function round(x,y,z,w,h,d,c,m=0,rx=0){
 const o=sitePart(x,y,z,w,h,d,c,m);o.kind=2;if(rx)o.pose=basis(0,0,rx);return o
}
function cardArt(x,y,z,w,h,id,side=0,m=8){
 const o=panelArt(x,y,z,w,h,'south/'+id,side);o.mat=m;return o
}
function plaster(x,z,w,d,h=4.85){
 solid(x,h/2,z,w,h,d,porcelain,2);
 sitePart(x,.73,z,w+.027,1.46,d+.027,enamelGreen,2);
 sitePart(x,1.47,z,w+.058,.036,d+.058,gilt,3);
 sitePart(x,.12,z,w+.036,.24,d+.036,carbon)
}
function crossWall(x0,x1,z,h){plaster((x0+x1)/2,z,x1-x0,.19,h)}
function edgeWall(x,z0,z1,h){plaster(x,(z0+z1)/2,.19,z1-z0,h)}
function lintel(x,z,w,h=4.85){
 sitePart(x,(h+2.95)/2,z,w,h-2.95,.24,enamelGreen,2);
 sitePart(x,2.94,z,w,.08,.37,gilt);
 for(const s of [-1,1])sitePart(x+s*w*.5,1.49,z,.118,2.98,.37,carbon)
}
sitePart(3.5,-.11,12,19,.22,10,[.32,.352,.33],1);
sitePart(0,4.98,12,12,.26,10,carbon,2);
sitePart(9.5,3.38,12,7,.18,10,carbon,2);
edgeWall(-6,7,17);edgeWall(6,7,11.55);edgeWall(6,13.65,17);
edgeWall(13,7,17,3.5);crossWall(6,13,7,3.5);
crossWall(-6,-1.53,17);crossWall(1.53,9.71,17);crossWall(11.89,13,17);
lintel(-4,7,2.42,3.78);lintel(0,17,3.06);lintel(10.8,17,2.18,3.5);
sitePart(6,3.86,12.6,.23,2,2.1,carbon);
gate(6,12.6,0,'广播室');
cardArt(5.84,3.29,12.6,1.98,.58,'radio',3,5);
cardArt(-4,3.26,7.15,2.04,.57,'stairs',0,5);
cardArt(4.14,2.15,7.18,2.4,1.08,'map');
for(const x of [-5.86,5.86])for(const z of [8.56,15.88]){
 solid(x,2.38,z,.44,4.76,.61,patina,2);
 for(const h of [.16,1.47,3.88,4.56])sitePart(x,h,z,.56,.079,.77,gilt)
}
for(const x of [-3.32,3.32]){
 for(const z of [10.34,14.1]){
  solid(x,2.38,z,.58,4.76,.58,enamelGreen,2);
  for(const h of [.19,1.45,4.42])sitePart(x,h,z,.68,.093,.68,gilt);
  sitePart(x,3.21,z+.301,.26,1.52,.068,carbon);
  sitePart(x,3.21,z+.345,.123,1.34,.045,litGold,5);
 }
 for(const dz of [0,.53]){
  sitePart(x*.47,4.34,12.1+dz,.05,.99,.05,steel)
 }
 for(const h of [.014,.044])sitePart(x*.83,h,12,.053,.007,9.93,gilt);
}
for(let i=0;i<7;i++){
 const z=7.7+1.43*i;
 sitePart(0,4.66,z,12,.32,.136,patina);
 sitePart(0,4.816,z+.68,5.7,.054,1.25,[.25,.448,.5],5);
 for(const x of [-2.54,-1.27,0,1.27,2.54])sitePart(x,4.74,z+.68,.047,.092,1.42,carbon);
}
for(const z of [8.9,12.11,15.3]){
 sitePart(0,4.08,z,3.77,.137,.46,carbon);
 for(const x of [-1.65,1.65])sitePart(x,4.47,z,.019,.79,.019,steel);
 for(const s of [-1,1])sitePart(0,3.998,z+s*.11,3.46,.04,.068,litIce,5)
}
// Freestanding brass-framed attendance board and a row of tear-off slips.
solid(0,1.76,10.45,4.75,2.52,.22,walnut,3);
for(const x of [-2.21,2.21]){
 sitePart(x,.49,10.45,.157,.98,.157,carbon);
 sitePart(x,.065,10.45,.46,.13,1.28,carbon);
 sitePart(x,1.76,10.589,.052,2.21,.026,gilt)
}
for(const y of [.565,2.973])sitePart(0,y,10.59,4.7,.069,.047,gilt);
sitePart(0,3.153,10.61,4.93,.185,.62,enamelGreen);
sitePart(0,3.04,10.83,4.37,.044,.07,litGold,5);
for(let i=0;i<2;i++)noticeFaces.push(cardArt(0,1.762,10.582,4.35,2.31,i?'after':'before'));
for(let i=0;i<14;i++){
 const x=-2+i*.306,o=movable(x,.65,10.656,.22,.31,.009,i===7?vermilion:paper,8);
 leaflets.push({o,x,i});
 sitePart(x,.79,10.678,.043,.033,.019,gilt)
}
for(let i=0;i<2;i++){
 const z=9.64+i*5.09;
 solid(-5.34,.413,z,.92,.827,2.74,walnut,3);
 for(let j=0;j<8;j++)sitePart(-4.866,.48,z-1.13+j*.32,.044,.48,.23,j%3?patina:iron);
 cardArt(-5.853,2.14,z,2.76,1.23,i?'rules':'map',2)
}
for(let i=0;i<29;i++){
 const x=dice()*10-5,z=7.7+dice()*8.9;
 sitePart(x,.012+i*.0003,z,.23,.005,.323,i%6?paper:porcelain,8,dice()*3)
}
// FM booth. The mixing table is an island, with two paths around it.
for(let k=0;k<39;k++){
 const x=6.21+k*.173;
 sitePart(x,1.69,7.19,.118,3.31,.134,k%4?walnut:oak,3)
}
for(const side of [-1,1])for(let j=0;j<11;j++){
 const z=7.5+j*.888;if(side<0&&Math.abs(z-12.6)<1.47)continue;
 for(let row=0;row<3;row++){
  sitePart(9.5+side*3.31,.62+row*1.04,z,.18,.997,.85,(j+row)%2?iron:midnight,2);
  for(let l=0;l<4;l++)sitePart(9.5+side*3.209,.62+row*1.04,z-.301+l*.19,.044,.944,.089,carbon)
 }
}
sitePart(9.5,1.93,7.34,4.32,1.83,.15,carbon);
cardArt(9.5,1.93,7.431,4.17,1.7,'booth',0,5);
sitePart(9.5,3,7.38,1.66,.411,.18,carbon);
cardArt(9.5,3,7.49,1.54,.324,'live',0,5);
for(const z of [9.93,14.62]){
 sitePart(9.5,3.13,z,3.32,.25,.31,carbon);
 sitePart(9.5,2.993,z,3.12,.039,.15,[1.15,.48,.204],5)
}
solid(9.56,.492,9.99,4.32,.984,1.205,walnut,3);
sitePart(9.56,1.018,9.99,4.54,.104,1.35,oak,3);
sitePart(9.55,1.099,10.12,2.53,.072,.893,carbon);
for(let i=0;i<17;i++){
 const x=8.444+i*.138;
 sitePart(x,1.145,10.27,.022,.011,.41,iron);
 sitePart(x,1.17,10.18+.22*dice(),.084,.042,.101,i%5?paper:vermilion);
 for(let k=0;k<3;k++)sitePart(x,1.164,9.78+k*.092,.068,.061,.052,k===1?gilt:steel);
 signals.push(movable(x,1.151,10.51,.049,.018,.032,litGold,5))
}
for(const x of [7.79,11.32]){
 sitePart(x,1.511,9.71,.663,.91,.477,carbon);
 for(const [y,r] of [[1.393,.458],[1.797,.167]]){
  round(x,y,9.962,r,.047,r,steel,0,1.571);
  round(x,y,9.996,r*.89,.048,r*.89,soot,0,1.571);
  round(x,y,10.03,r*.37,.033,r*.37,iron,0,1.571);
 }
}
sitePart(9.58,1.53,9.59,2.66,.991,.232,iron);
for(const [i,x] of [8.69,9.37].entries()){
 round(x,1.63,9.728,.65,.053,.65,carbon,0,1.571);
 round(x,1.63,9.777,.604,.044,.604,porcelain,0,1.571);
 round(x,1.63,9.812,.119,.074,.119,gilt,0,1.571);
 for(let j=0;j<3;j++)spools.push({x,i,o:movable(0,0,9.808,.163,.091,.017,carbon),a:j*2.094});
}
cardArt(10.225,1.594,9.72,.86,.496,'vu',0,5);
for(const x of [10.011,10.436])vu.push({x,o:movable(x,1.604,9.741,.009,.139,.01,carbon)});
for(let j=0;j<10;j++)sitePart(8.51+j*.148,1.224,9.777,.108,.077,.077,j===7?vermilion:steel);
round(10.996,1.1,10.32,.284,.062,.284,steel);
round(10.996,1.31,10.32,.035,.455,.035,gilt);
round(10.996,1.659,10.32,.16,.344,.16,midnight);
for(let i=0;i<8;i++)round(10.996,1.54+i*.033,10.32,.164,.01,.164,steel);
for(const x of [6.98,7.92]){
 solid(x,1.285,15.98,.874,2.57,.92,carbon);
 for(let i=0;i<11;i++){
  const y=.178+i*.22;sitePart(x,y,15.49,.794,.198,.044,steel);
  sitePart(x-.124,y,15.455,.47,.107,.035,midnight);
  for(let j=0;j<3;j++)sitePart(x+.18+j*.068,y,15.45,.027,.033,.016,i%4?teal:litGold,5)
 }
}
for(const a of [-1,1]){
 const x=10+a*1.3;
 solid(x,.496,14.696,.61,.989,.54,iron);
 sitePart(x,.921,14.696,.68,.159,.64,oak,3);
 for(let i=0;i<8;i++)sitePart(x,.189+i*.062,14.4,.496,.027,.041,carbon)
}
cardArt(10.8,2.89,16.84,1.81,.393,'field',0,5);
cardArt(6.193,2.456,12.597,1.6,.36,'return',2,5);

// South court, running track and flag apron.
sitePart(5,-.115,28,53,.221,22,[.17,.277,.224],2);
sitePart(6,-.03,23.36,43,.071,8.96,[.48,.142,.104],2);
for(let i=0;i<9;i++)sitePart(6,.011,18.94+1.111*i,43,.009,.053,porcelain);
for(const x of [-1.5,12.82]){
 sitePart(x,.017,23.39,.087,.011,8.94,paper);
 for(let i=0;i<8;i++){
  const z=19.49+i*1.111;
  sitePart(x+.231,.021,z,.068,.008,.42,litGold);
  const n=cardArt(x-.55,.023,z,.724,.626,'lane'+(i+1));n.pose=basis(Math.PI,0,-1.571)
 }
}
for(const z of [17.23,28.45]){
 sitePart(4.98,.016,z,24,.048,.38,steel);
 for(let i=0;i<124;i++)sitePart(-5.94+i*.194,.044,z,.094,.016,.32,carbon)
}
for(const x of [-4.54,16.5]){
 for(const z of [20.04,31.83]){
  solid(x,.347,z,1.474,.693,1.49,steel,2);
  round(x,4.98,z,.214,9.92,.214,iron);
  for(let h=0;h<3;h++){
   sitePart(x,8.91+h*.49,z,2.62,.477,.31,carbon);
   for(let j=0;j<5;j++)sitePart(x-.97+j*.49,8.91+h*.49,z,.422,.36,.36,litIce,5)
  }
 }
}
for(const [x,z] of [[1.77,25.53],[13.99,21.2],[-2.96,31.34]]){
 solid(x,.668,z,2.362,1.337,1.013,enamelGreen,2);
 sitePart(x,1.375,z,2.43,.134,1.13,iron);
 for(const s of [-1,1]){
  sitePart(x+.9*s,.69,z,.062,1.35,1.074,gilt);
  sitePart(x+.9*s,.123,z,.16,.226,1.29,carbon);
 }
 for(let i=0;i<6;i++)sitePart(x,1.155-i*.124,z-.51,1.49,.054,.042,midnight)
}
solid(7,.25,30.83,5.9,.501,2.69,[.322,.296,.251],2);
for(let j=0;j<3;j++){
 sitePart(7,.081+j*.152,29.29+j*.083,4.06-j*.21,.158,.62,steel,2);
 sitePart(7,.148+j*.152,28.996+j*.083,4.06-j*.21,.027,.057,litGold,5)
}
for(const x of [4.27,9.73]){
 sitePart(x,.893,30.83,.173,.812,2.62,iron);
 sitePart(x,1.319,30.83,.209,.064,2.62,litIce,5);
}
round(7,.76,30.26,.68,.568,.68,iron);round(7,.99,30.26,.435,.079,.435,gilt);
round(7,4.84,30.26,.106,7.95,.106,porcelain);
round(7,8.82,30.26,.196,.204,.196,gilt,7);
for(const x of [6.85,7.114])sitePart(x,4.667,30.258,.012,7.943,.015,paper);
sitePart(7,1.36,29.86,.79,.778,.31,walnut,3);
const checkPlate=cardArt(7,1.368,29.691,.716,.476,'sign');checkPlate.pose=basis(Math.PI);
for(let j=0;j<24;j++)flagBands.push(movable(7,6.55,30.26,.119,1.638,.042,vermilion,0));
for(const [x,z] of [[3.69,31.14],[10.36,31.14]]){
 round(x,2.066,z,.093,4.133,.093,steel);
 for(let i=0;i<6;i++)round(x,3.89,z+.16-i*.112,.191+i*.108,.12,.191+i*.111,i===5?midnight:iron,0,1.571);
}
for(let i=0;i<7;i++){
 sitePart(5,.224+i*.417,35.55+i*.685,40,.444,.721,steel,2);
 sitePart(5,.448+i*.417,35.23+i*.685,40,.042,.095,porcelain)
}
for(const x of [-6,18]){
 for(let i=0;i<11;i++){
  const z=17.25+1.764*i;
  sitePart(x,1.49,z,.098,2.98,.099,iron);
  for(let j=0;j<5;j++)sitePart(x,.369+j*.516,z,.042,.033,1.78,steel)
 }
}
for(let i=0;i<14;i++)sitePart(-6+i*1.84,1.508,35.14,.108,3.017,.108,iron);
for(const y of [.41,1.45,2.87])sitePart(6,y,35.14,24,.074,.079,steel);
for(const z of [17,35.14])for(let j=0;j<70;j++){
 const x=-6+.35*j;
 if(z<18&&x<13)continue;
 sitePart(x,.744,z,.021,1.488,.022,steel)
}
for(const x of [-3.93,4.735,8.278,12.546]){
 sitePart(x,2.45,17.182,.452,4.9,.56,iron,2);
 sitePart(x,2.26,17.521,.184,1.143,.16,litIce,5)
}
sitePart(3.5,4.991,17,19.12,.224,1.54,patina,2);
sitePart(3.5,4.664,17.56,19.12,.5,.12,enamelGreen,2);
sitePart(3.5,4.365,17.656,18.99,.067,.078,litIce,5);
const lobbyDoor=cardArt(0,3.86,17.172,3.268,.74,'south',0,5);
lobbyDoor.pose=I;
for(const [x,w] of [[-4,2.51],[3.01,2.1],[7.125,2.38]]){
 const pane=cardArt(x,2.29,17.158,w,1.964,'booth',0,5);pane.pose=basis(Math.PI);
}
function schoolFront(z,flipped){
 const s=flipped?-1:1,m=flipped?20:0,b=flipped?17:0;
 const panel=(x,y,offset,w,h,d,c,mat=0)=>sitePart(x,b+y*s,z+offset,w,h,d,c,m+mat);
 panel(5,6,1.18,43,12.04,1.012,fogBlue,2);
 for(let j=0;j<4;j++){
  const h=1.48+j*3;
  panel(5,h-1.29,.39,43,.205,1.38,steel,2);
  panel(5,h-.28,.13,43,.071,.078,iron);
  panel(5,h+.973,.565,43,.172,.358,carbon);
  for(let i=0;i<22;i++){
   const x=-15+i*1.91;
   panel(x,h,.585,1.517,1.865,.099,flipped?[.99,.484,.21]:dice()<.15?[.66,.515,.315]:[.058,.123,.167],5);
   panel(x,h,.489,.064,1.923,.162,carbon);
   panel(x,h+.417,.472,1.57,.061,.17,iron);
   panel(x-.908,h,.196,.172,2.85,.73,iron,2)
  }
 }
 panel(5,12.146,.53,43,.477,2.48,patina,2)
}
schoolFront(40,false);schoolFront(36.32,true);
for(const [x,y,z,w,h,d] of [[5,10,42,66,64,.32],[-16,10,24,.32,64,48],[29,10,24,.32,64,48],[5,29,22,62,.32,53],[5,20,6.65,55,24,.21],[17.59,7,6.68,23,14,.11]])sitePart(x,y,z,w,h,d,[.17,.35,.48],10);
// The second school moves down in front of the roofline.
const strangeClock=cardArt(3.4,8.24,35.48,4.85,4.85,'dial',0,5);
strangeClock.pose=basis(Math.PI,Math.PI);
const upsideTitle=cardArt(10.82,6.05,35.61,5.83,1.21,'upside',0,5);
upsideTitle.pose=basis(Math.PI,Math.PI);
for(const x of [-1.72,3.4,8.52,13.64]){
 sitePart(x,8.811,35.91,.31,8.05,.481,iron,22);
 sitePart(x,4.6,35.95,.684,.249,.63,enamelGreen,22);
}
sitePart(3.4,8.6,35.946,5.14,7.763,.59,midnight,22);
for(const y of [5.06,5.34,11.422,11.73])sitePart(3.4,y,35.6,5.53,.064,.395,gilt,23);
for(let i=0;i<8;i++){
 const x=-2.81+i*2.84,depth=33.5+Math.sin(i)*1.58;
 for(const s of [-1,1])sitePart(x+s*.57,7.724,depth,.032,6.78,.028,carbon,20);
 sitePart(x,4.35,depth,1.68,.147,.816,oak,23);
 sitePart(x,4.49,depth,1.42,.185,.604,enamelGreen,22);
 for(const a of [-1,1])for(const b of [-1,1])sitePart(x+a*.654,4.829,depth+b*.28,.056,.872,.056,steel,20);
 for(const s of [-1,1])sitePart(x+s*.32,3.833,depth,.021,.948,.021,carbon,20);
 sitePart(x,3.374,depth,.84,.093,.24,midnight,20);
 sitePart(x,3.311,depth,.764,.037,.161,litGold,25)
}
const looseScorecards=Array.from({length:36},(_,i)=>({o:movable(0,0,0,.212,.306,.009,i%5?paper:vermilion,8),x:1+12*dice(),z:29.31+dice()*6,s:.44+dice()*.64,k:dice()*6}));
const campusEnd=objects.length;
