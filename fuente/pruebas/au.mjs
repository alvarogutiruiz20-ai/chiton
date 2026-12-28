// Nivel de cada pieza y de cada efecto: que suene, que no sature
import {createRequire} from 'module';import {execSync} from 'child_process';const r=createRequire(execSync('npm root -g').toString().trim()+'/x.js');const {chromium}=r('playwright');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--autoplay-policy=no-user-gesture-required']});const p=await(await b.newContext()).newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:9100/');
console.log(await p.evaluate(async()=>{const N=Object.keys(Son).filter(k=>typeof Son[k]==='function'&&!['abre','sal','t','r','toca','hz','piano','cuerdas','pizz','campanil','musica'].includes(k)),res=[];
 const mide=async(f,seg)=>{const x=new OfflineAudioContext(1,44100*seg,44100),S=Object.create(Son);let now=0;S.x=new Proxy(x,{get:(t,k)=>k==='state'?'running':k==='currentTime'?now:typeof t[k]==='function'?t[k].bind(t):t[k]});S.o=null;S.b=null;S.mz=null;S.mudo=false;const st=setTimeout;const pend=[];window.setTimeout=(g,ms)=>{pend.push([ms/1000,g])};
  try{f(S,t=>{now=t});for(const[t,g]of pend){now=t;g()}}finally{window.setTimeout=st}const d=(await x.startRendering()).getChannelData(0);let m=0,q=0;for(const v of d){m=Math.max(m,Math.abs(v));q+=v*v}return[m.toFixed(2),Math.sqrt(q/d.length).toFixed(3)]};
 for(const n of N)try{res.push(n+' '+await mide(S=>S[n](),3))}catch(e){res.push(n+' ERROR '+e.message)}
 for(const n in Son.PZ)try{res.push('♪ '+n+' '+await mide((S,ir)=>{for(let t=0;t<20;t+=.1){ir(t);S.musica(n)}},20))}catch(e){res.push(n+' ERROR '+e.message)}
 return res.join('\n')}));await b.close();
