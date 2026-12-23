// Local lighting for the three connected spaces in the south wing.
 if(mat>9.5 && mat<10.5){
  vec3 ray=-V;
  float a=clamp(ray.y*1.85,0.,1.);
  vec3 sky=mix(vec3(.79,.535,.403),vec3(.22,.345,.493),smoothstep(0.,.53,a));
  sky=mix(sky,vec3(.045,.119,.215),smoothstep(.39,1.,a));
  vec2 cloud=ray.xz/(.12+max(ray.y,.01))*.092;
  float cl=texture2D(grain,cloud+vec2(.002*tm,0.)).g*.73+texture2D(grain,cloud*2.29).g*.27;
  sky+=vec3(.41,.36,.36)*(cl-.52)*smoothstep(.02,.29,a);
  float sun=length(ray-normalize(vec3(.312,.291,1.)));
  sky+=vec3(1.,.725,.47)*(.72*(1.-smoothstep(.041,.044,sun))+.47*glint(vec3(sun*8.6)));
  float row=texture2D(grain,vec2(floor(atan(ray.z,ray.x)*42.)*.015,.78)).g;
  sky=mix(vec3(.146,.223,.279),sky,smoothstep(.06,.074,ray.y-.068*row));
  gl_FragColor=vec4(mix(sky,sky*vec3(1.06,.54,.49),inversion*.8),1.);return;
 }
 if(P.z>7.01){
  float court=smoothstep(16.68,17.26,P.z),studio=smoothstep(5.92,6.19,P.x);
  vec3 lobbyL=vec3(.10,.21,.239)+vec3(.214,.402,.417)*smoothstep(1.6,5.,P.y);
  float slats=mod(P.z+.44*P.y-.32*P.x,1.43);
  float shaft=smoothstep(.07,.18,slats)*(1.-smoothstep(1.04,1.14,slats));
  lobbyL+=vec3(.192,.275,.273)*shaft*frame(P.x-.54*(4.6-P.y),2.88,.4);
  lobbyL+=vec3(.997,.708,.366)*glint((P-vec3(0.,2.76,10.99))*vec3(.33,.68,1.3));
  lobbyL+=vec3(.72,.464,.244)*glint(vec3((abs(P.x)-3.32)*1.13,P.y-3.11,(abs(P.z-12.22)-1.88)*1.16));
  vec3 radioL=vec3(.126,.084,.086)+vec3(.174,.298,.387)*glint((P-vec3(9.5,2.,7.61))*vec3(.49,.76,.76));
  radioL+=vec3(1.07,.473,.172)*glint((P-vec3(9.6,2.34,10.14))*vec3(.55,.72,.788));
  radioL+=vec3(.836,.113,.048)*(.71+.24*sin(tm*3.))*glint((P-vec3(9.5,2.8,7.92))*.9);
  radioL+=vec3(.174,.396,.501)*glint((P-vec3(8.13,1.48,15.28))*.83);
  float distPole=length((P.xz-vec2(7.,30.24))*vec2(.5,1.));
  vec3 sunrise=vec3(.684,.453,.312);
  vec3 outside=vec3(.251,.372,.504)+vec3(.25,.25,.24)*max(0.,N.y);
  outside+=sunrise*max(dot(N,normalize(vec3(.31,.31,1.))),0.)*.77;
  outside+=vec3(.99,.485,.132)/(1.+.318*distPole*distPole);
  outside=mix(outside,outside*vec3(1.05,.457,.406),inversion*.87);
  if(floorTile>.5){
   float check=mod(floor(P.x/.83)+floor(P.z/.83),2.);
   base*=mix(vec3(.7,.875,.842)+check*.12,vec3(.383,.254,.202),studio);
   ao=texture2D(baked,vec2((P.x+6.)/24.,.5+(P.z-7.)/58.)).r;
   ao*=1.-.75*glint(vec3((P.xz-lantern.xz)*3.,0.));
  }
  vec3 lighting=mix(mix(lobbyL,radioL,studio),outside,court);
  float alcove=1.-.51*(1.-smoothstep(0.,.24,P.y))*(1.-abs(N.y));
  vec3 col=base*(lighting*mix(.64,1.,dim)+vec3(1.,.935,.81)*beam*.86+vec3(1.,.52,.23)*glint((P-lantern)*1.79))*ao*alcove;
  if(P.y<.065&&N.y>.58){
   float damp=clamp(.39+1.63*stain+.32*noise,.06,.93);
   float sheen=pow(1.-nd,2.);
   float lines=frame(mod(P.z+stain*.41,.8)-.4,.27,.19);
   vec3 sheenTint=mix(mix(vec3(.32,.618,.63)*shaft,vec3(.93,.36,.14),studio),mix(vec3(.37,.563,.75),sunrise,lines),court);
   col+=damp*sheen*sheenTint*ao;
   col+=court*vec3(.67,.348,.155)*frame(P.x-7.+stain*1.52,1.98,1.28)*damp*lines;
   if(P.z>17.)col*=1.-.6*glint(vec3((P.xz-lantern.xz)*2.6,0.));
  }
  if(fixture>.5)col=base*(.78+.27*pulse);
  if(leaf>.5)col+=base*.34;
  if(brass>.5)col+=base*.4;
  vec3 mist=mix(vec3(.104,.193,.206),vec3(.162,.064,.045),studio);
  mist=mix(mist,mix(vec3(.391,.507,.588),vec3(.62,.263,.177),inversion),court);
  float fog=1.-exp(-d*mix(.033,.046,court));
  col=mix(col,mist,fog);
  if(P.z>17.&&P.y>4.)col+=vec3(.139,.08,.04)*fog;
  float filmGrain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))-.5;
  gl_FragColor=vec4(col+.022*filmGrain,1.);return;
 }
