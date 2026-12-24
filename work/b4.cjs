module.exports=({edit,part,read})=>{
 part('function playNote(freq,','function introFrame(',read('foley.js'));
 part(' for(const hz of [55,','function hideSpot()', " beds(music,'pressure')\n}");
 part(' const samples=ac.createBuffer(1,ac.sampleRate*3','function soundscape(t)',` wind=ac.createBiquadFilter();wind.type='lowpass';wind.frequency.value=450;
 const level=ac.createGain();level.gain.value=.064;level.connect(wind);wind.connect(atmosphere);beds(level,'air');
 hum=ac.createGain();hum.gain.value=.032;hum.connect(atmosphere);beds(hum,'pressure')
}`);
 edit('music.connect(master);','music.connect(ambienceBus);');
 edit("cue(...g,155,46,hidden?.41:.72,.32);","stepSound(...g,hidden?.43:.84);");
 edit("cue(...eye,onSteps()?182:134,45,quiet?.04:.15,.21,'triangle');","stepSound(...eye,quiet?.061:.31);if(game.running&&footSerial%3===0)foley('breath',...eye,.22);");
 edit("if(studio)cue(9.5,10,", "if(studio&&r.epoch%4===0)foley('radio',9.5,10,.34);if(studio)cue(9.5,10,");
 edit("ambienceBus=atmosphere=music=null;","bank.clear();ambienceBus=atmosphere=music=null;");
 edit("if(watching&&pace.bass&&elapsed>=game.pulse)", "if(watching&&pace.bass&&elapsed>=game.pulse)");
 part("const hz=[220,233", "function startChaseTrack()", "foley('breath',...guard,.15)}\n }\n}");
}
