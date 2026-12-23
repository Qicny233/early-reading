function paintCampus(c,w,h,id){
 c.save();c.scale(w/1024,h/512);
 function fill(x,y,a,b,color){c.fillStyle=color;c.fillRect(x,y,a,b)}
 function label(word,x,y,size,color,face='Microsoft YaHei',max=962){
  c.font='bold '+size+'px "'+face+'",sans-serif';c.fillStyle=color;c.fillText(word,x,y,max)
 }
 const dark='#102824',tan='#ede3c4',red='#9e3932',dull='#344a40';
 fill(0,0,1024,512,dark);
 if(id==='before'||id==='after'){
  const changed=id==='after';
  fill(0,0,1024,512,'#243e37');fill(2,2,1020,116,'#203833');
  fill(24,105,976,3,'#cdac6d');fill(20,18,3,68,'#d9bb76');
  label('早  读  评  比  公  示  栏',469,59,49,tan,'SimSun');
  label('07 : 19',922,59,32,'#cfb372','Georgia');
  for(let i=0;i<3;i++){
   const x=25+i*328;
   c.save();c.translate(x+154,296);c.rotate([-.022,.016,-.031][i]);
   fill(-150,-155,311,328,'#091a18');fill(-155,-159,311,325,i===1?'#ecdfb9':'#c6cec0');
   label(['晨 读 记 录','缺 席 登 记','广 播 值 班'][i],0,-112,32,i===1?red:dull,'SimSun');
   for(let j=0;j<6;j++)fill(-131,-81+j*40,262,1,'#50614f80');
   if(i===1){
    label('周 佳 乐',0,-26,47,dark,'SimSun');
    label(changed?'已于明日补签':'请取下方红签',0,45,25,red);
    label(changed?'07 : 20':'待    核    实',0,102,26,red);
    c.strokeStyle=red;c.lineWidth=3;c.strokeRect(-103,78,206,48);
   }else{
    for(let j=0;j<5;j++){
     label(changed?'07:19':i===0?'20'+(j+1)+' 室':['晨间点名','操场试音','升旗仪式','设备检查','钥匙归还'][j],-62,-59+40*j,20,dull);
     label(changed?'缺席':i===0?['到齐','到齐','复核','到齐','到齐'][j]:['07:10','07:19','07:20','07:25','07:30'][j],79,-59+40*j,20,changed||j===2?red:dull);
    }
   }
   for(const k of [-1,1]){c.beginPath();c.fillStyle='#7c4325';c.arc(126*k,-142,6,0,6.29);c.fill()}
   c.restore()
  }
 }else if(id==='map'||id==='rules'){
  fill(0,0,1024,512,tan);fill(22,18,980,84,dull);
  label(id==='map'?'南  楼   /   疏  散  图':'晨 读 值 日 须 知',512,63,44,tan);
  if(id==='map'){
   for(const [x,y,a,b,n] of [[72,148,270,96,'西楼梯'],[72,271,460,109,'公告大厅'],[566,188,360,192,'广播室'],[72,399,854,74,'南操场']]){
    fill(x,y,a,b,'#697b66');label(n,x+a/2,y+b/2,34,tan)
   }
   fill(362,305,283,14,red);fill(633,307,12,125,red);fill(348,293,32,32,red)
  }else{
   ['01   缺席条交至广播室','02   听见自己的声音，停止跟读','03   明日的名单请在今天补签'].forEach((v,i)=>label(v,512,183+i*112,46,i===2?red:dull))
  }
 }else if(id==='booth'){
  const g=c.createLinearGradient(0,0,0,512);
  for(const [s,a] of [[0,'#142832'],[.44,'#425d62'],[.8,'#24353b'],[1,'#11171e']])g.addColorStop(s,a);
  fill(0,0,1024,512,g);
  for(let k=0;k<8;k++){
   const d=1/(1+.59*k);fill(512-d*139,255-d*195,d*278,12*d,'#b6dbd5');
   fill(512-d*490,256-d*247,d*42,d*500,'#16242c');fill(512+d*448,256-d*247,d*42,d*500,'#14242b')
  }
  for(let j=0;j<2;j++)fill(329+366*j,0,22,512,'#0b141a');
  fill(0,385,1024,13,'#0d181b');for(let i=0;i<13;i++)fill(0,i*13,1024,6,'#101b20ae');
 }else if(id==='dial'){
  fill(0,0,1024,512,'#151f23');c.translate(512,256);c.scale(2,1);
  for(const [r,col] of [[250,'#754128'],[242,'#ffd491'],[235,'#1d2125'],[223,'#ce854a'],[218,'#251d1e']]){
   c.beginPath();c.fillStyle=col;c.arc(0,0,r,0,6.284);c.fill()
  }
  for(let i=0;i<60;i++){
   c.save();c.rotate(i*Math.PI/30);fill(-2,-211,i%5?3:6,i%5?9:18,tan);c.restore()
  }
  for(let i=1;i<=12;i++)label(i,164*Math.sin(i*.523599),-164*Math.cos(i*.523599),42,'#ffde98','Georgia');
  for(const [a,b,t] of [[3.835,115,14],[1.989,165,7]]){
   c.save();c.rotate(a);fill(-t/2,-b,t,b+30,'#ffe1a2');c.restore()
  }
  c.restore();return
 }else if(id==='upside'){
  fill(0,0,1024,512,'#62241b');c.scale(1,2.33);label('西 楼   /   早 读 评 比',512,112,104,'#ffe2a0')
 }else if(id==='vu'){
  fill(0,0,1024,512,'#261c14');
  for(const x of [261,763]){
   fill(x-238,37,476,426,'#f3bf69');
   for(let j=0;j<=28;j++){
    c.save();c.translate(x,398);c.rotate((j-14)*.05);fill(-3,-294,6,j%4===0?55:25,j>21?red:dark);c.restore()
   }
   label('VU',x,266,53,dark,'Georgia')
  }
 }else if(id.startsWith('lane')){
  fill(0,0,1024,512,'#873d30');label(id.slice(4),512,256,492,'#f5e6bf','Arial')
 }else{
  const [bg,color,str,size]=({
   radio:['#172e2c','#d9e2b1','广  播  室     →',151],
   field:['#114039','#c9ece0','操   场     ↑',178],
   return:['#114039','#c9ece0','公 告 大 厅',149],
   stairs:['#104037','#bcded6','↑  西 楼 梯   2F',118],
   south:['#102626','#cfe2d2','南 楼   /   早 读 大 厅',119],
   sign:['#ece0be','#8e2922','缺 席 补 签',168],
   live:['#811e16','#ffb689','●   O N    A I R',154]
  })[id];
  fill(0,0,1024,512,bg);c.strokeStyle=color;c.lineWidth=6;c.strokeRect(21,26,982,460);
  c.save();c.translate(512,256);c.scale(1,id==='sign'?1.3:1.93);label(str,0,0,size,color);c.restore()
 }
 for(let j=0;j<5900;j++)fill(dice()*1024,dice()*512,dice()*3,dice()*2,j%3?'#00000026':'#fbffea31');
 c.restore()
}
