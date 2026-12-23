exports.app=html=>{
 const a=html.indexOf('<script src="https://cdn.jsdelivr.net/npm/xlsx'),b=html.indexOf('<style>',a);
 const urls=Array.from(html.slice(a,b).matchAll(/src="(https:[^"]+)"/g),m=>m[1]);
 if(urls.length!==4)throw Error('import libraries');
 html=html.slice(0,a)+`<link rel="icon" href="data:,">
<script>
const officeRequests={};
function officeLib(key){
 if(window[key])return Promise.resolve();
 if(officeRequests[key])return officeRequests[key];
 const urls=${JSON.stringify(urls)}.slice(key==='XLSX'?0:2,key==='XLSX'?2:4);
 return officeRequests[key]=(async()=>{
  for(const url of urls){
   await new Promise(done=>{
    const tag=document.createElement('script'),finish=()=>{clearTimeout(timer);tag.remove();done()},timer=setTimeout(finish,8000);
    tag.onload=tag.onerror=finish;tag.src=url;document.head.append(tag)
   });
   if(window[key])break
  }
  delete officeRequests[key]
 })()
}
</script>\n`+html.slice(b);
 return html.replace('function exportExcel() {',"async function exportExcel() {await officeLib('XLSX');")
 .replace("if(typeof XLSX==='undefined')","await officeLib('XLSX');if(typeof XLSX==='undefined')")
 .replace(/(if\s*\(\s*(?:!window\.JSZip|typeof JSZip === 'undefined'))/g,"await officeLib('JSZip');$1")
};
exports.game=({edit,part,read})=>{
 edit('(()=>{\n\nconst dlg=document.querySelector(\'#night\')',`let mounted=false;
 function mountNight(){
 if(mounted)return;mounted=true;
 const dlg=document.querySelector('#night')`);
 edit('})();\n</script>\n</body>',`};
 window.nightTap=(el,score)=>{mountNight();window.nightTap(el,score)};
 if(window.requestIdleCallback)requestIdleCallback(mountNight,{timeout:1800});else setTimeout(mountNight,260);
 </script>
</body>`);
 edit('<div id="film">','<output id="nightLoading"></output><div id="film">');
 edit('function init(){',read('stream.js')+'\nfunction init(){loadStep(1,"准备光影");');
 edit('const baked=[];','loadStep(2,"装配场景");const batches=new Map();');
 edit('const a=Math.cos(o.rot||0)',`const zone=zoneOf(o);if(!batches.has(zone))batches.set(zone,[]);
  const baked=batches.get(zone);
  const a=Math.cos(o.rot||0)`);
 part('batchCount=baked.length/10;', 'canvasMap(512,512,makeGrain',`chunks.clear();texPool.clear();buff=upload(verts);
 for(const [key,data] of batches)chunks.set(key,{data:new Float32Array(data),count:data.length/10});
 for(const {o,title} of notices)o.title=title;
 loadStep(3,'生成材质');`);
 part('gl.bindBuffer(gl.ARRAY_BUFFER,staticBuff);','gl.disableVertexAttribArray(L.paint);',`gl.enableVertexAttribArray(L.paint);gl.enableVertexAttribArray(L.surface);
 gl.uniform1i(L.fixedMesh,1);drawChunks(L,t);`);
 edit('if(o.sign)gl.bindTexture(gl.TEXTURE_2D,o.tex);','if(o.sign)gl.bindTexture(gl.TEXTURE_2D,signTexture(o.title,t));');
 edit('const id=++run;', 'const id=++run;loadStep(loc?4:0,loc?"恢复视角":"准备进入");');
 edit('if(!loc)loc=init();renderScene(performance.now(),.01)','if(!loc)loc=init();loadStep(4,"绘制首帧");renderScene(performance.now(),.01);loadStep(5,"进入南楼")');
 edit('1380,310,\'both\'', "loc?885:1160,loc?100:180,'both'");
 edit('try{if(!loc)', 'try{if(!loc)');
 edit('1990000','(innerWidth>=3000?4300000:2100000)');
 edit('let pending=[],timer=0,card=null;',`canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();loc=null;if(dlg.open)close()});
 let pending=[],timer=0,card=null;`);
 require('./eastBuild.cjs')({edit,part,read});
 require('./combatBuild.cjs')({edit,part,read});
 require('./chairBuild.cjs')({edit,part,read});
 require('./deskBuild.cjs')({edit,part,read});
 require('./polish.cjs')({edit,part,read});
 edit('</style>\n<dialog id="night"', read('v5.css')+'\n</style>\n<dialog id="night"');
}
