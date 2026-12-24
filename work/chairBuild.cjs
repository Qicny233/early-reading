module.exports=({edit,part,read})=>{
 part('function liftAndDrop(t){','function dismiss(){','');
 edit('const portalStart=objects.length;',read('chair.js').trimEnd().slice(0,-'resetChair();'.length)+'\nconst portalStart=objects.length;');
 edit('const dickPistolParts=[];', 'const dickPistolParts=[];');
 edit('combatReset();','combatReset();resetChair();');
 edit('fall={start:performance.now()', "fall={twin:otherActive,start:performance.now()");
 edit('clearInput();dlg.classList.add(\'caught\');', "clearInput();$('skipRide').hidden=!witnessedLaunch;dlg.classList.add('caught');");
 edit("dismiss();eye=upstairs?", "upstairs=fall.floor??upstairs;resetChair();dismiss();eye=upstairs?");
 edit('const speed=mode===', "const speed=mode==='escort'?2.62:mode===");
 edit('height=phase===2?shot.height:ground()+(fall?fall.height:hidden', 'height=phase===2?shot.height:fall?fall.height:ground()+(hidden');
 edit('const focal=(1+.53*game.zoom)', 'const focal=(fall?.arrival?.85:1)*(1+.53*game.zoom)');
 edit('if(phase===2)halo(1.65',`launchFX(c,project,halo);
 if(game.dickPistol&&!fall&&elapsed-game.fired<.115){const o=dickPistolParts.at(-1).o;halo(o.x,o.y,o.z,.27,'#ffb13d',1-clamp((elapsed-game.fired)/.115))}
 if(phase===2)halo(1.65`);
 edit('function bindSurvival(){', "function bindSurvival(){bind($('skipRide'),'click',()=>{if(fall&&witnessedLaunch&&!showPanel)finishRide()});");
 edit('<div id="interference">','<button id="skipRide" hidden>跳过演出</button><output id="bellCount" hidden></output><div id="interference">');
 edit('脚步停在了身后','你错过了早读');
 edit('if(o.held&&!raised)', 'if(o.seat&&(upstairs||eye[1]<9))continue;if(o.held&&!raised)');
}
