const chunks=new Map(),texPool=new Map();
function loadStep(n,msg){$('nightLoading').textContent=msg+'　'+n+' / 5'}
function zoneOf(o){
 if(o.z>17)return 'field';
 if(o.z>7)return 'hall';
 if(o.y>3.86)return 'upper';
 if(o.x>6.02)return 'east';
 return 'west'
}
function drawChunks(L,t){
 const [x,z]=eye;
 for(const [key,obj] of chunks){
  const needed=key==='hall'?z>0: key==='field'?z>7:key==='upper'?upstairs||x<-1&&z<-3||z>16:key==='east'?z<13&&x>0||z>16:z<11||z>16;
  if(!needed){
   if(obj.buf&&t-obj.age>6000){gl.deleteBuffer(obj.buf);obj.buf=null}
   continue
  }
  obj.age=t;
  if(!obj.buf){obj.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,obj.buf);gl.bufferData(gl.ARRAY_BUFFER,obj.data,gl.STATIC_DRAW)}
  else gl.bindBuffer(gl.ARRAY_BUFFER,obj.buf);
  for(const [id,n,off] of [[L.p,3,0],[L.n,3,12],[L.paint,3,24],[L.surface,1,36]])gl.vertexAttribPointer(id,n,gl.FLOAT,false,40,off);
  gl.drawArrays(gl.TRIANGLES,0,obj.count)
 }
 for(const [key,item] of texPool)if(t-item.age>12000){gl.deleteTexture(item.tex);texPool.delete(key)}
}
function signTexture(title,t){
 if(!texPool.has(title)){
  const w=['clock','abyss'].includes(title)?2048:/lane|stairs|field|radio|live|return/.test(title)?512:1024;
  texPool.set(title,{tex:canvasMap(w,w/2,(c,w,h)=>artwork(c,w,h,title),0)})
 }
 const item=texPool.get(title);item.age=t;return item.tex
}
