module.exports=({edit,part,read})=>{
 edit('const portalStart=objects.length;',read('east.js')+'\nconst portalStart=objects.length;');
 edit('[6,-4,.2,22]', '[6,-11.04,.2,7.92],[6,1.06,.2,11.88]');
 edit('const z=-14+i*2.64;', 'const z=-14+i*2.64;if(i===3)continue;');
 edit('if(z<18&&x<13)continue;', 'if(z<18)continue;');
 edit('[17.59,7,6.68,23,14,.11]', '[17.59,12,6.68,23,10,.11]');
 edit('if(f||z<7){if(x>=5.77||f&&z>=6.76)return false}\n else if(z>=34.9||x>=(z<17.23?12.74:17.72))return false;', 'if(f?(x>=5.77||z>=6.76):z>=34.9||x>=17.69)return false;');
 edit('const patrolStops=[','const patrolStops=[[12,-6.6,0],[15.55,3,0],[15.4,9.45,0],');
 edit('function nextGoal(){', 'function nextGoal(){\n if(game.south.step===3&&!game.stamp)return eastGoals[+!!game.gym];');
 edit("else if(!game.key)takeKey();","else if(!game.gym)stopClock();else if(!game.stamp)stampCard();else if(!game.key)takeKey();");
 edit("const localAction=southAction()", "const localAction=eastAction()||southAction()");
 edit('if(game.south.step<3||upstairs||distance(eye,breaker)', 'if(!game.stamp||upstairs||distance(eye,breaker)');
 edit("game.south.step<3?message('配电箱锁定 · 先到南楼补签')","!game.stamp?message('配电箱锁定 · 需要旧书库归还章')");
 edit("if(southRoom())return southRoom();","if(!upstairs&&eye[0]>6&&eye[1]<7)return eye[1]<-2.1?'旧书库':'室内体育馆';if(!upstairs&&eye[0]>13&&eye[1]<17)return '东连廊';if(southRoom())return southRoom();");
 edit('西楼倒过来了。穿过大厅，回西楼梯。','西楼倒过来了。沿操场东侧的连廊进体育馆。');
 edit("game.south.step===1?'FM '+game.south.station+'　':''","target.action==='调频'?'FM '+game.south.station+'　':''");
 edit('campusMotion(dt);if(auto)','campusMotion(dt);eastTick();if(auto)');
 edit("if(id==='before'||id==='after'){","if(id==='timer'){fill(0,0,1024,512,'#0f1718');label('07 : 19',512,193,206,'#ff8050','Georgia');label('超 员　+ 1',512,394,92,'#ffc562')}else if(id==='before'||id==='after'){");
 edit('if(o.z<7&&o.y>4.15', 'if(o.x<6&&o.z<7&&o.y>4.15');
 edit('float lane=high?',`if(P.x>6.01&&P.z<=7.01){vec3 tL=vec3(.093,.126,.167);float eastHall=1.-smoothstep(-2.32,-1.94,P.z);vec3 source=vec3(mod(P.x-10.5,3.)-1.5,P.y-3.,mod(P.z+1.9,3.)-1.5);tL+=mix(vec3(.77,.36,.121),vec3(.27,.629,.45),eastHall)*glint(source*.66);tL+=vec3(.21,.432,.65)*smoothstep(10.,18.,P.x)*(1.-eastHall);vec3 eastColor=base*(tL+vec3(1.,.86,.71)*beam);if(fixture>.5||brass>.5)eastColor=base*.93;gl_FragColor=vec4(mix(eastColor,vec3(.053,.113,.138),1.-exp(-d*.042)),1.);return;}float lane=high?`);
 edit('if(o.z>17)return', "if(o.x>6&&o.z<=7.01)return 'east';if(o.z>17)return");
 edit("key==='field'?z>7:", "key==='field'?z>7:");
 edit("z<13&&x>0||z>16:z<11||z>16", "x>0||z>16:z<17||z>16");
}
