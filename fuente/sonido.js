// Sonidos hechos al momento, sin archivos. La melodía del piano es «The Entertainer», de Scott Joplin (1902), de dominio público.
const Son={x:null,mudo:false,
abre(){try{if(navigator.audioSession)navigator.audioSession.type="playback";this.x??=new AudioContext;if(this.x.state!=="running")this.x.resume()}catch{}},
get va(){return this.x&&this.x.state==="running"&&!this.mudo},
sal(){if(!this.o){this.o=this.x.createDynamicsCompressor();this.o.connect(this.x.destination)}return this.o},
t(f,en,d,{tipo="triangle",v=.2,a=.005,hasta,filtro}={}){const x=this.x,t=x.currentTime+en,o=x.createOscillator(),g=x.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(hasta)o.frequency.exponentialRampToValueAtTime(hasta,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+d);let n=o;if(filtro){const b=x.createBiquadFilter();b.type="lowpass";b.frequency.value=filtro;o.connect(b);n=b}n.connect(g).connect(this.sal());o.start(t);o.stop(t+d+.02);return o},
r(en,d,{f=1000,q=.8,v=.3,tipo="bandpass"}={}){const x=this.x,t=x.currentTime+en;if(!this.b){this.b=x.createBuffer(1,x.sampleRate,x.sampleRate);const c=this.b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}
 const s=x.createBufferSource(),b=x.createBiquadFilter(),g=x.createGain();s.buffer=this.b;b.type=tipo;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(g).connect(this.sal());s.start(t,Math.random()*.5);s.stop(t+d+.02)},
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
// Pianola: se programa un poco por delante, y acelera al final
M:[[62,1],[63,1],[64,1],[72,2],[64,1],[72,2],[64,1],[72,5],[0,1],[84,1],[86,1],[87,1],[88,1],[84,1],[86,1],[88,2],[83,1],[86,2],[84,6],[62,1],[63,1],[64,1],[72,2],[64,1],[72,2],[64,1],[72,5],[0,2],[81,1],[79,1],[78,1],[81,1],[84,1],[88,2],[86,1],[84,1],[81,1],[86,6]],
B:[[36,[64,67]],[31,[64,67]],[36,[64,70]],[41,[65,69]],[43,[65,71]],[31,[65,71]],[36,[64,67]],[31,[64,67]],[36,[64,67]],[31,[64,67]],[36,[64,70]],[41,[65,69]],[38,[66,72]],[33,[66,72]],[43,[65,71]],[31,[65,71]]],
piano:null,
pianola(vel){if(!this.va||!vel){this.piano=null;return}const x=this.x,hz=m=>440*2**((m-69)/12);let p=this.piano??={t:x.currentTime+.6,i:0,s:0,q:0};const u=.125/vel;
 const nota=(m,en,d,v)=>{this.t(hz(m),en,d,{v,a:.003});this.t(hz(m)*2.003,en,d*.5,{tipo:"sine",v:v*.35,a:.003})};
 while(p.t<x.currentTime+.35){const en=Math.max(0,p.t-x.currentTime);
  if(p.s===p.q){const[m,d]=this.M[p.i];if(m)nota(m,en,.12+d*.1,.085);p.q+=d;p.i=(p.i+1)%this.M.length}
  const c=p.s-2;if(c>=0&&c%2===0){const[b,a]=this.B[(c>>2)%16];if(c%4===0)nota(b,en,.3,.1);else a.forEach(m=>nota(m-12+0,en,.16,.045))}
  p.s++;p.t+=u}}};
