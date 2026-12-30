// Sonidos y música hechos al momento, sin archivos. Las melodías son de dominio público:
// «The Entertainer» (Joplin, 1902), el galop de «Orfeo en los infiernos» (Offenbach, 1858), «En la gruta del rey de la montaña» (Grieg, 1875),
// «El Danubio azul» (Strauss, 1866) y la «Gymnopédie n.º 1» (Satie, 1888).
const Son={x:null,mudo:false,
abre(){try{if(navigator.audioSession)navigator.audioSession.type="playback";this.x??=new AudioContext;if(this.x.state!=="running")this.x.resume()}catch{}},
get va(){return this.x&&this.x.state==="running"&&!this.mudo},
// El eco y el ruido se calculan a ratos sueltos nada más abrir: hacerlo con el primer toque lo dejaba enganchado
ech:[new Float32Array(52800),new Float32Array(52800)],rui:new Float32Array(48000),N:52800,hechos:new Set,
prepara(){const una=(k,f)=>()=>{if(!this.hechos.has(k)){this.hechos.add(k);f()}};return[...[0,1].flatMap(k=>[0,1,2].map(j=>una(k+"e"+j,()=>{const m=this.N/3;for(let i=j*m;i<(j+1)*m;i++)this.ech[k][i]=(Math.random()*2-1)*(1-i/this.N)**3.4}))),una("r",()=>{for(let i=0;i<48000;i++)this.rui[i]=Math.random()*2-1})]},
// Todo pasa por aquí: un compresor y un poco de eco de sala de cine
sal(){if(!this.o){const x=this.x,c=x.createDynamicsCompressor(),e=x.createConvolver(),g=x.createGain(),b=x.createBuffer(2,this.N,x.sampleRate);this.prepara().forEach(f=>f());for(const k of[0,1])b.getChannelData(k).set(this.ech[k]);
 e.buffer=b;g.gain.value=.16;this.o=x.createGain();this.o.connect(c);this.o.connect(e).connect(g).connect(c);c.connect(x.destination)}return this.o},
t(f,en,d,{tipo="triangle",v=.2,a=.005,hasta,filtro}={}){const x=this.x,t=x.currentTime+en,o=x.createOscillator(),g=x.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(hasta)o.frequency.exponentialRampToValueAtTime(hasta,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+d);let n=o;if(filtro){const b=x.createBiquadFilter();b.type="lowpass";b.frequency.value=filtro;o.connect(b);n=b}n.connect(g).connect(this.sal());o.start(t);o.stop(t+d+.02);return o},
r(en,d,{f=1000,q=.8,v=.3,tipo="bandpass"}={}){const x=this.x,t=x.currentTime+en;if(!this.b){this.prepara().at(-1)();this.b=x.createBuffer(1,48000,x.sampleRate);this.b.getChannelData(0).set(this.rui)}
 const s=x.createBufferSource(),b=x.createBiquadFilter(),g=x.createGain();s.buffer=this.b;b.type=tipo;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(g).connect(this.sal());s.loop=true;s.start(t,Math.random()*.5);s.stop(t+d+.02)},
toca(n,...a){if(!this.va)return;try{this[n](...a)}catch{}},
claqueta(){this.r(0,.09,{f:2400,v:.9});this.r(0,.05,{f:700,v:.8});for(let i=0;i<14;i++)this.r(.25+i*.06,.025,{f:3200,v:.07})},
aplauso(n=16){for(let i=0;i<n;i++)this.r(Math.random()*.06*n/2,.045,{f:900+Math.random()*1500,q:1.1,v:.28})},
tomate(){this.t(900,0,.16,{tipo:"sine",hasta:260,v:.1});this.r(.15,.22,{f:420,q:.5,v:.9,tipo:"lowpass"});this.r(.17,.12,{f:1500,v:.25})},
tic(){this.r(0,.03,{f:2600,v:.35});this.t(1100,0,.04,{v:.08})},
tiempo(){[[311,.32],[294,.32],[277,.32],[262,1]].forEach(([f,d],i)=>{const o=this.t(f,i*.34,d,{tipo:"sawtooth",v:.2,filtro:900,a:.03});if(i===3){const l=this.x.createOscillator(),g=this.x.createGain();l.frequency.value=6;g.gain.value=9;l.connect(g).connect(o.frequency);l.start();l.stop(this.x.currentTime+3)}})},
acierto(){[523,659,784,1047].forEach((f,i)=>{this.t(f,i*.09,i===3?.7:.16,{tipo:"sawtooth",v:.12,filtro:2600});this.t(f/2,i*.09,.2,{v:.12})})},
sabotaje(){[98,117,147,185].forEach(f=>this.t(f,0,1.6,{tipo:"sawtooth",v:.12,filtro:1100,a:.01}));[98,104].forEach((f,i)=>this.t(f*2,.5+i*.22,.5,{tipo:"sawtooth",v:.14,filtro:1400}))},
voto(){[1568,2349].forEach(f=>this.t(f,0,.9,{tipo:"sine",v:.09}))},
resultado(){for(let i=0;i<22;i++)this.r(i*.034,.05,{f:240,v:.12+i*.012,tipo:"lowpass"});this.r(.78,.9,{f:6000,v:.25,tipo:"highpass"})},
trampa(){this.t(180,0,.5,{tipo:"square",v:.12,hasta:90});this.t(170,.25,.6,{tipo:"square",v:.12,hasta:70})},
apuesta(){for(let i=0;i<5;i++)this.t(1800+i*160,i*.05,.12,{tipo:"sine",v:.08})},
entra(){this.t(784,0,.3,{v:.12});this.t(1047,.13,.5,{v:.12})},
toma(){this.t(392,0,.25,{v:.14});this.t(523,.12,.25,{v:.14});this.t(659,.24,.5,{v:.14})},
estreno(){[392,523,659,784,659,784,1047].forEach((f,i)=>{this.t(f,i*.15,i===6?1.4:.2,{tipo:"sawtooth",v:.13,filtro:2400});this.t(f/2,i*.15,.22,{v:.12})});setTimeout(()=>this.toca("aplauso",70),900)},
toque(){this.r(0,.028,{f:1900,q:1.6,v:.45});this.t(520,0,.05,{hasta:380,v:.13})},
telon(){for(let i=0;i<9;i++)this.r(i*.1,.2,{f:500+i*90,q:.7,v:.2+.1*Math.sin(i/8*3.1)});for(let i=0;i<7;i++)this.t(1500+Math.random()*900,.08+i*.12,.05,{tipo:"sine",v:.018});this.r(.95,.16,{f:160,v:.5,tipo:"lowpass"})},
proyector(s=1.1){for(let i=0;i<s*18;i++){this.r(i/18,.022,{f:1500,q:2,v:.26});this.r(i/18+.026,.018,{f:3300,q:2,v:.15})}},
maquina(n=8){for(let i=0;i<n;i++){const t=.25+i*.062+Math.random()*.018;this.r(t,.022,{f:2700+Math.random()*900,q:1.6,v:.3});this.r(t,.03,{f:420,v:.2})}this.t(2093,.34+n*.062,.7,{tipo:"sine",v:.07})},
flash(){this.r(0,.05,{f:5200,v:.7,tipo:"highpass"});this.r(.01,.5,{f:1500,q:.4,v:.4});this.t(2600,.12,.9,{tipo:"sine",hasta:6200,v:.018})},
publico(n=5,g=1){for(let i=0;i<n;i++){const f=[110,131,165,196,220,147][i%6]*(1+Math.random()*.05),t=Math.random()*.12;this.t(f,t,1.1,{tipo:"sawtooth",hasta:f*(g>0?1.18:.8),v:.055,filtro:g>0?900:520,a:.12})}this.r(.05,1,{f:g>0?800:380,q:.6,v:.1})},
gancho(){this.t(420,.1,.55,{tipo:"sine",hasta:980,v:.16});this.r(.68,.09,{f:900,v:.6});this.t(1050,.75,.75,{tipo:"sine",hasta:170,v:.18});for(let i=0;i<6;i++)this.r(.8+i*.09,.05,{f:300+i*30,v:.25});setTimeout(()=>this.toca("publico",6,-1),900);this.r(1.55,.12,{f:190,v:.7,tipo:"lowpass"});this.t(300,1.55,.1,{hasta:120,v:.15})},
cuenta(n=10){for(let i=0;i<n;i++)this.t(880+i*46,.75+i*.07,.06,{v:.07});this.t(1760,.8+n*.07,.7,{tipo:"sine",v:.09})},
moneda(){this.t(2350,0,.12,{tipo:"sine",v:.1});this.t(3130,.08,.6,{tipo:"sine",v:.1})},
laurel(i=0){[1047,1319,1568].forEach((f,k)=>this.t(f*(1+(i%4)*.06),k*.05,.9,{tipo:"sine",v:.05}))},
latido(){this.t(70,0,.13,{tipo:"sine",hasta:42,v:.5});this.r(0,.05,{f:150,v:.25,tipo:"lowpass"});this.t(64,.17,.12,{tipo:"sine",hasta:40,v:.32})},
adios(){[523,440,349,262].forEach((f,i)=>this.t(f,i*.16,.4,{v:.12}));this.r(.62,.3,{f:240,v:.3,tipo:"lowpass"})},

/* ---------- La orquesta ----------
 Cada pieza: u, lo que dura una parte en segundos; m, melodía [nota MIDI, partes]; b, qué hace el acompañamiento en la parte s.
 Se programa un poco por delante para que no dependa de lo ocupado que esté el móvil. */
hz:m=>440*2**((m-69)/12),
piano(m,en,d,v){const f=this.hz(m);this.t(f,en,d,{v,a:.003});this.t(f*2.003,en,d*.5,{tipo:"sine",v:v*.35,a:.003});this.t(f*1.004,en,d*.8,{v:v*.3,a:.003});this.r(en,.012,{f:2200,v:v*.35})},
cuerdas(m,en,d,v){const f=this.hz(m);for(const k of[.997,1.004]){const o=this.t(f*k,en,d,{tipo:"sawtooth",v:v*.6,a:.05,filtro:f*3.2});if(d>.6){const l=this.x.createOscillator(),g=this.x.createGain(),t=this.x.currentTime+en;l.frequency.value=5.4;g.gain.value=f*.006;l.connect(g).connect(o.frequency);l.start(t);l.stop(t+d)}}},
pizz(m,en,v){const f=this.hz(m);this.t(f,en,.22,{v,a:.002,filtro:1800});this.t(f*2,en,.09,{tipo:"sine",v:v*.4,a:.002});this.r(en,.012,{f:900,v:v*.6})},
campanil(m,en,d,v){const f=this.hz(m);this.t(f,en,d,{tipo:"sine",v,a:.004});this.t(f*3.98,en,d*.25,{tipo:"sine",v:v*.22,a:.002})},
PZ:(()=>{const a=(...l)=>l.map(x=>Array.isArray(x)?x:[x,1]),D=[50,[62,66,69]],A=[45,[61,64,67]],G=[43,[62,67,71]],E=[52,[64,67,71]],D2=[45,[62,66,69]];
 const danubio=[D,D,D,D,D,D,A,A,A,A,A,A,A,A,D,D,D,D,D,D,D,D,G,G,E,E,E,D2,D,A,A,D],satie=[[43,[59,62,66]],[38,[57,61,66]]];
 const RAG=[[36,[64,67]],[31,[64,67]],[36,[64,70]],[41,[65,69]],[43,[65,71]],[31,[65,71]],[36,[64,67]],[31,[64,67]],[36,[64,67]],[31,[64,67]],[36,[64,70]],[41,[65,69]],[38,[66,72]],[33,[66,72]],[43,[65,71]],[31,[65,71]]];
 const C=[48,43,[64,67]],G7=[43,50,[65,71]],can=[C,C,C,C,G7,G7,C,G7,C,C,C,C,G7,G7,C,C];
 return{
 rag:{u:.125,m:a(62,63,64,[72,2],64,[72,2],64,[72,5],[0,1],84,86,87,88,84,86,[88,2],83,[86,2],[84,6],62,63,64,[72,2],64,[72,2],64,[72,5],[0,2],81,79,78,81,84,[88,2],86,84,81,[86,6]),
  n(S,m,en,d){S.piano(m,en,.12+d*.1,.09)},b(S,s,en){const c=s-2;if(c<0||c%2)return;const[b,l]=RAG[(c>>2)%16];if(c%4===0)S.piano(b+12,en,.3,.09);else l.forEach(m=>S.piano(m-12,en,.16,.045))}},
 cancan:{u:.155,m:a([72,4],74,77,76,74,[79,2],[79,2],79,81,76,77,[74,2],[74,2],74,77,76,74,72,84,83,81,79,77,76,74, [72,4],74,77,76,74,[79,2],[79,2],79,81,76,77,[74,2],[74,2],74,77,76,74,72,79,74,76,[72,2],[84,2]),
  n(S,m,en,d,w){S.piano(m,en,.1+d*.09,.085);if(w%2)S.piano(m+12,en,.1+d*.05,.04)},b(S,s,en){const[x,y,l]=can[(s>>2)%16];if(s%2===0)S.piano(s%4?y:x,en,.2,.1);else l.forEach(m=>S.piano(m,en,.1,.04))}},
 montana:{u:.19,m:a(59,61,62,64,66,62,[66,2],65,61,[65,2],64,60,[64,2],59,61,62,64,66,62,66,71,69,66,62,66,[69,4]),
  n(S,m,en,d,w){const k=w?12:0;S.pizz(m+k,en,.17+Math.min(w,3)*.02);if(w)S.piano(m,en,.14,.06)},b(S,s,en,w){if(s%2===0)S.pizz(s%4?54:47,en,.16);if(w&&s%4===2)S.r(en,.05,{f:5200,v:.07,tipo:"highpass"})}},
 danubio:{u:.355,m:a(62,66,69,[69,2],81,[81,2],78,[78,2],62,62,66,69,[69,2],81,[81,2],79,[79,2],61,61,64,71,[71,2],83,[83,2],79,[79,2],61,61,64,71,[71,2],83,[83,2],78,[78,2],62,62,66,69,[74,2],86,[86,2],81,[81,2],62,62,66,69,[74,2],86,[86,2],83,[83,2],64,64,67,71,[71,3],71,68,69,[78,3],78,74,66,[66,2],64,[71,2],69,[62,2],62),
  n(S,m,en,d){m>76&&d<3?S.campanil(m,en,.35+d*.12,.075):S.cuerdas(m,en,d*.355+.12,.075)},b(S,s,en){const[b,l]=danubio[(s/3|0)%32];if(s%3===0)S.pizz(b,en,.13);else l.forEach(m=>S.pizz(m,en,.036))}},
 satie:{u:.72,m:a([0,13],78,81,79,78,73,71,73,74,[69,3],[66,12]),
  n(S,m,en,d){S.campanil(m,en,1.1+d*.5,.085)},b(S,s,en){const[b,l]=satie[(s/3|0)%2];if(s%3===0)S.piano(b+12,en,1.5,.07);if(s%3===1)l.forEach(m=>S.piano(m,en,1.3,.032))}}}})(),
mz:null,
musica(n,vel=1,espera=.6){if(!this.va||!n){this.mz=null;return}const z=this.PZ[n],y=this.x.currentTime;let p=this.mz;if(p?.n!==n)p=this.mz={n,t:y+espera,i:0,s:0,q:0,w:0};if(p.t<y-.4)p.t=y+.05;
 while(p.t<y+.35){const en=Math.max(0,p.t-y);
  if(p.s===p.q){const[m,d]=z.m[p.i];if(m)z.n(this,m,en,d,p.w);p.q+=d;if(++p.i===z.m.length){p.i=0;p.w++}}
  z.b(this,p.s,en,p.w);p.s++;p.t+=z.u/vel}}};
