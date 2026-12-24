module.exports=({edit,read})=>{
 edit('function room(){',read('pace.js')+'\nfunction room(){');
 edit('combatReset();resetChair();','combatReset();resetChair();resetPace();');
 edit('d.open=!d.open;', 'd.open=!d.open;pace.door=elapsed;');
 edit('roadside(t);soundscape(t);','directPace(dt);roadside(t);soundscape(t);');
 edit('uniform vec2 burst;', 'uniform vec2 burst;uniform float haze;');
 edit('burst pulse inversion','burst haze pulse inversion');
 edit('gl.uniform1f(L.pulse,jitter*','gl.uniform1f(L.haze,pace.fog);gl.uniform1f(L.pulse,(1+(jitter-1)*pace.flash)*');
 edit('d*mix(.033,.046,court)','d*mix(.033,.046,court)*(.78+.9*haze)');
 edit('d*.042)),1.);return;', 'd*.042*(.78+.9*haze))),1.);return;');
 edit('vec4(rgb+.021*grainFilm','vec4(mix(rgb,vec3(.073,.115,.126),haze*(1.-exp(-.044*d)))+.021*grainFilm');
 edit('c.globalAlpha=alpha*(.18+.54*n)', 'c.globalAlpha=pace.dust*alpha*(.18+.54*n)');
 edit("put(status,auto?", "status.style.color='rgb('+Math.round(199+56*pace.danger)+','+Math.round(213-79*pace.danger)+','+Math.round(214-123*pace.danger)+')';put(status,auto?");
 edit("music.gain.setTargetAtTime(watching?", "music.gain.setTargetAtTime(watching&&pace.bass?");
 edit('if(watching&&elapsed>=game.pulse)', 'if(watching&&pace.bass&&elapsed>=game.pulse)');
 edit('atmosphere.connect(master);','atmosphere.connect(ambienceBus);');
 edit('master.connect(limiter);','ambienceBus=audio.createGain();ambienceBus.connect(master);master.connect(limiter);');
 edit('atmosphere=music=null;','ambienceBus=atmosphere=music=null;');
 edit('if(auto||fall||phase===2||hidden||showPanel)return;quiet=', 'if(auto||fall||phase===2||hidden||showPanel)return;quiet=');
}
