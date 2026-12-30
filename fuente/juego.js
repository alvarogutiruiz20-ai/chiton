{
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const coma=n=>(Math.round(n*10)/10).toString().replace(".",",").replace("-","−");
const hex=b=>[...b].map(x=>x.toString(16).padStart(2,"0")).join(""),azar=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
/* En la app se guarda además fuera del navegador: su dirección puede cambiar de una vez a otra (si otra app usa ya el puerto) y se perdería todo. */
const CAJA=window.ChitonApp;
const lee=(k,d)=>{try{return JSON.parse(CAJA?.lee?.(k)||localStorage.getItem(k))??d}catch{return d}},guarda=(k,v)=>{const t=JSON.stringify(v);try{localStorage.setItem(k,t)}catch{}try{CAJA?.guarda?.(k,t)}catch{}},borra=k=>{localStorage.removeItem(k);try{CAJA?.guarda?.(k,"")}catch{}};
const mezcla=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Conexión: mensajes cifrados por dos servidores públicos a la vez ---------- */
const LOCAL=!window.ChitonApp&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const SERV=LOCAL?["ws://127.0.0.1:9101","ws://127.0.0.1:9102"]:["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
/* En la app de Android, el móvil que crea la partida puede hacer de servidor por wifi, sin internet.
   Los demás abren la página que sirve ese móvil, en /w. */
const APP=window.ChitonApp,WEB="https://alvarogutiruiz20-ai.github.io/chiton/",porWifi=()=>APP?!!P?.wifi:location.pathname==="/w";
function redWifi(sec,host,alLlegar){
 let w,vivo=true,t=0;
 const abre=()=>{w=new WebSocket(`ws://${location.host}/ws/${sec}/${host?"h":"c"}`);w.onopen=()=>host?emite():habla();
  w.onmessage=e=>{try{alLlegar(JSON.parse(e.data))}catch{}};w.onclose=()=>{if(vivo)t=setTimeout(abre,1200)}};
 abre();
 return{on:()=>w.readyState===1,fin(){vivo=false;clearTimeout(t);w.close();if(!P?.wifi)APP?.wifi(false)},di(o){if(w.readyState===1)w.send(JSON.stringify(o))}}}
async function red(sec,host,alLlegar){
 if(APP)APP.wifi(porWifi());
 if(porWifi())return redWifi(sec,host,alLlegar);
 const te=new TextEncoder,h=async s=>new Uint8Array(await crypto.subtle.digest("SHA-256",te.encode(s+sec)));
 const sala="chiton/"+hex(await h("sala:")).slice(0,32),key=await crypto.subtle.importKey("raw",await h("clave:"),"AES-GCM",false,["encrypt","decrypt"]);
 const oye=sala+(host?"/c":"/h"),dice=sala+(host?"/h":"/c");
 const cs=SERV.map(u=>{const c=mqtt.connect(u,{clientId:"ch"+azar(9),reconnectPeriod:2500,connectTimeout:9000,keepalive:12,reschedulePings:false,clean:true,queueQoSZero:false});
  c.on("connect",()=>{c.subscribe(oye,{qos:0});setTimeout(()=>tuTurno(),150)});c.on("error",()=>{});
  c.on("message",async(_,d)=>{try{d=new Uint8Array(d);alLlegar(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},key,d.slice(12)))))}catch{}});return c});
 let tuTurno=()=>host?emite():habla();
 return{on:()=>cs.some(c=>c.connected),fin(){cs.forEach(c=>c.end(true))},
  async di(o){const iv=crypto.getRandomValues(new Uint8Array(12)),e=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,te.encode(JSON.stringify(o)))),m=new Uint8Array(12+e.length);m.set(iv);m.set(e,12);for(const c of cs)if(c.connected)c.publish(dice,m,{qos:0})}}}

/* ---------- Estado ----------
 P: la partida tal y como la ven todos. La lleva el móvil que la crea.
 M: lo que quiere hacer este móvil. Se repite cada pocos segundos, así que da igual si un mensaje se pierde. */
const MAX=20;let yo=lee("ch_yo","");if(!yo){yo=azar(6);guarda("ch_yo",yo)}
let P=null,M={id:yo,n:lee("ch_n","")},H=null,net=null,sec="",host=false,v="inicio",visto=0,fin=0,echado=false,abreSab=false;
const EXTRAS=[
["jurado","Nota del jurado","Los demás puntúan la actuación con la barrita, hasta 2 puntos. Apagada, quien actúa suma 2 si se la adivinan."],
["rapido","Premio a la rapidez","1 punto más si la adivinan en el primer 30 % del tiempo."],
["doble","Doble o nada","Una vez por partida, te juegas que la vas a adivinar tú."],
["ocultas","Mímicas ocultas","Cada uno escribe las suyas en secreto antes de empezar."],
["sabotaje","Sabotaje","Una vez por partida, le pones un reto a quien actúa y decides si lo ha cumplido."],
["retos","Retos por ronda","Desde la segunda ronda, todos actúan con una pega."],
["duo","Mímica a dúo","De vez en cuando salen dos a la vez. Hacen falta cuatro personas."],
["tomates","Tomates y aplausos","El público los tira desde su móvil mientras alguien actúa."],
["final","Última ronda doble","Todos los puntos de la última ronda valen el doble."],
["sonido","Efectos de sonido","Claqueta, aplausos, tomatazos y fanfarrias en todos los móviles."],
["piano","Música","Un vals en la sala, piano mientras actúan y una persecución en los últimos 10 segundos. Suena en el móvil que lleva la partida."],
["cine","Animaciones de cine","Telón, película antigua, papelillos y un gancho que saca de escena a quien se queda sin tiempo. En todos los móviles."]];
const CLASICAS=["pelis","disney","sur","animales","oficios","acciones","objetos","personajes"],NUESTRAS=Object.keys(CARTAS).filter(k=>!CLASICAS.includes(k));
let O=Object.assign({s:60,R:2,...Object.fromEntries(EXTRAS.map(([k])=>[k,k!=="final"])),cats:Object.keys(CARTAS).filter(k=>!CARTAS[k].off),mias:[],usamias:true},lee("ch_o",{}));
O.cats=O.cats.filter(k=>CARTAS[k]);if(!O.cats.length)O.cats=[...CLASICAS];
// O: los ajustes de ahora. G: los guardados con «Guardar cambios». Las mímicas escritas se guardan siempre, sin botón.
let G={...O};
const guardaMias=()=>guarda("ch_o",{...G,mias:O.mias}),norma=o=>JSON.stringify(Object.keys(o).filter(k=>k!=="mias"&&o[k]).sort().map(k=>[k,k==="cats"?[...o[k]].sort():o[k]])),sucio=()=>norma(O)!==norma(G);
Son.mudo=lee("ch_mudo",false);
const pj=id=>P.pl.find(p=>p.id===id)||{n:"Alguien",id:""},N1=id=>esc(pj(id).n);
const actua=id=>id===P.a||id===P.a2,nom=()=>pj(P.a).n+(P.a2?" y "+pj(P.a2).n:""),votan=()=>P.pl.filter(p=>p.on&&!actua(p.id));
const limpia=s=>String(s||"").replace(/\s+/g," ").trim().slice(0,16),elReto=()=>P.sab?P.sab.n:P.reto;
const son=(...a)=>{if(!document.hidden&&(!P?.x||P.x.sonido))requestAnimationFrame(()=>setTimeout(()=>Son.toca(...a)))} // primero se ve y luego suena;
const cine=()=>(P?.x&&P.f!=="sala"?P.x.cine!==false:O.cine)&&!matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------- Mímicas guardadas ----------
 Todo lo que escribe cualquiera se queda en O.mias, en el móvil que lleva la partida, hasta que se quite a mano.
 H.nue apunta las que han entrado en esta partida: en los ajustes salen tapadas para que quien la lleva no las vea antes de tiempo. */
const mismo=(a,b)=>a.toLowerCase()===b.toLowerCase();
function anota(i,antes,l){H.nue??=[];
 for(const w of l)if(!antes.includes(w)&&!O.mias.some(x=>mismo(x,w))){O.mias.push(w);H.nue.push([i,w])}
 // Si la borra quien la ha escrito antes de empezar, tampoco se guarda. Salvo que la haya escrito también otra persona.
 for(const w of antes)if(!l.includes(w)&&H.nue.some(x=>x[0]===i&&x[1]===w)){H.nue=H.nue.filter(x=>x[1]!==w);const o=Object.keys(H.sec).find(k=>k!==i&&H.sec[k].some(x=>mismo(x,w)));o?H.nue.push([o,w]):O.mias=O.mias.filter(x=>x!==w)}
 guardaMias();navigator.storage?.persist?.().catch(()=>{})}
const amedias=()=>{const g=lee("ch_h");return g&&g.P.f!=="fin"&&Date.now()-g.k<216e5?g:null};
const tapadas=()=>((host&&P?H:amedias()?.H)?.nue||[]).filter(x=>x[0]!==yo).map(x=>x[1]);

/* ---------- Móvil que lleva la partida ---------- */
let eK=0,eT=0;
function emite(){if(!host||!P)return;const e=Date.now()-eK;if(e<170){eT||=setTimeout(()=>{eT=0;emite()},175-e);return}
 eK=P.k=Date.now();P.oc=O.ocultas;P.left=P.f==="actua"?Math.max(0,H.fin-eK):0;H.o={...O,mias:0};guarda("ch_h",{sec,P,H,k:P.k});net&&net.di(P)}
function cambio(){if(P.f==="actua")fin=H.fin;emite();pinta()}
// Las guardadas que pueden salir: las que alguien ha escrito para esta partida van aparte, como ocultas
const misCartas=()=>{const o=[...(H.nue||[]).map(x=>x[1]),...Object.values(H.sec||{}).flat()];return O.usamias?O.mias.filter(w=>!o.some(x=>mismo(x,w))):[]};
function carta(){P.de="";
 if(P.x.ocultas){const n=P.pl.filter(p=>p.on).length,q=Object.entries(H.sec||{}).flatMap(([i,l])=>l.map(w=>[i,w])).filter(([i,w])=>!actua(i)&&!H.sal.includes(i+w)&&votan().some(p=>p.id!==i));
  const quedan=Math.max(1,(P.R-P.r+1)*n-H.hechos.length+1);
  if(q.length&&Math.random()<Math.max(.25,Math.min(.85,q.length/quedan))){const[i,w]=q[Math.random()*q.length|0];H.sal.push(i+w);guarda("ch_us",[...new Set([...lee("ch_us",[]),w])]);P.w=w;P.cat="Mímica oculta";P.de=i;P.bets=P.bets.filter(x=>x!==i);return}}
 const g=O.cats.map(k=>CARTAS[k].c.map(w=>[w,CARTAS[k].n])),us=new Set(lee("ch_us",[])),mi=misCartas().filter(w=>!us.has(w));if(mi.length)g.push(mi.map(w=>[w,"De las vuestras"]));
 let m=g[Math.random()*g.length|0],l=m.filter(x=>!us.has(x[0]));
 if(!l.length){m.forEach(x=>us.delete(x[0]));l=m}
 const c=l[Math.random()*l.length|0];us.add(c[0]);guarda("ch_us",[...us]);[P.w,P.cat]=c}
function archiva(){if(P.re&&["nota","da"].includes(P.f)){const s=i=>Object.values(P.re).reduce((a,x)=>a+x[i],0);H.pub.push({q:nom(),w:P.w,o:s(0),a:s(1)})}}
function turno(){archiva();let q=P.pl.filter(p=>p.on&&!H.hechos.includes(p.id));
 if(!q.length){if(P.r>=P.R){P.pr=premios();P.f="fin";return cambio()}P.r++;H.hechos=[];P.reto=P.x.retos?H.retos[(P.r-2)%H.retos.length]:0;q=P.pl.filter(p=>p.on)}
 if(!q.length)return;P.a=q[0].id;H.hechos.push(P.a);P.toma=H.hechos.length;P.t++;P.f="lista";P.cam=2;P.v={};P.g="";P.tarde=P.rap=P.tr=false;P.bets=[];P.sab=null;P.re={};P.x2=P.x.final&&P.r===P.R?2:1;P.a2="";
 const o=P.pl.filter(p=>p.on&&p.id!==P.a);H.sin=(H.sin||0)+1;if(P.x.duo&&o.length>2&&H.sin>2&&Math.random()<H.sin*.09){P.a2=o[Math.random()*o.length|0].id;H.sin=0}
 carta();cambio()}
function empieza(){P.pl.forEach(p=>p.pts=0);H={sec:H.sec||{},nue:H.nue||[],sal:H.sal||[],hechos:[],hist:[],pub:[],retos:mezcla(RETOS.map((_,i)=>i).slice(1)),fin:0,ult:{}};
 P.r=1;P.R=O.R;P.s=O.s;P.x=Object.fromEntries(EXTRAS.map(([k])=>[k,!!O[k]]));P.re=null;P.uso=[];P.usoS=[];P.reto=0;P.pr=null;P.pl=P.pl.filter(p=>p.on);
 const mi=misCartas(),us=lee("ch_us",[]);if(mi.length&&mi.every(w=>us.includes(w)))guarda("ch_us",us.filter(w=>!mi.includes(w))); // ya han salido todas: vuelta a empezar
 turno()}
const vale=i=>(3+(P.rap?1:0))*(P.bets.includes(i)?2:1)*P.x2;
function cierra(){const vs=Object.values(P.v),m=vs.length?vs.reduce((a,x)=>a+x,0)/vs.length:0;P.seg=H.seg;P.m=Math.round(m*10)/10;P.tr=P.g===P.de;
 let pt=P.x.jurado?Math.round(m*2)/10:2;if(P.sab?.ok===true)pt+=1;if(P.sab?.ok===false)pt=0;P.pt=Math.round(pt*P.x2*10)/10;
 for(const i of[P.a,P.a2])if(i)pj(i).pts+=P.pt;
 if(P.tr){P.pg=-5;P.bets=[]}else P.pg=vale(P.g);
 pj(P.g).pts+=P.pg;P.uso.push(...P.bets);P.bets.forEach(i=>{if(i!==P.g)pj(i).pts-=2});
 H.hist.push({a:P.a,a2:P.a2,seg:H.seg,g:P.tr?"":P.g,m:P.m,w:P.w,v:P.v});P.f="nota";cambio()}
function nadie(tarde){P.uso.push(...P.bets);P.bets.forEach(i=>pj(i).pts-=2);P.g="";P.v={};P.tarde=tarde;P.f="nota";cambio()}
function completa(){if(P.f!=="da"||!P.g)return;if(P.sab&&P.sab.ok==null&&pj(P.sab.de).on)return;if(!P.x.jurado||votan().every(p=>p.id in P.v))cierra()}
function premios(){const r=[],n=id=>pj(id).n,d=x=>n(x.a)+(x.a2?" y "+n(x.a2):""),b=H.hist.filter(x=>Object.keys(x.v).length).sort((x,y)=>y.m-x.m);
 if(b[0])r.push(["Mejor interpretación",`${d(b[0])}, un ${coma(b[0].m)} con «${b[0].w}»`]);
 const f=H.hist.filter(x=>x.g&&x.seg>=0).sort((x,y)=>x.seg-y.seg)[0];if(f)r.push(["Mejor ojo",`${n(f.g)} pilló «${f.w}» en ${f.seg} s`]);
 const g={},j={};H.hist.forEach(x=>{if(x.g)g[x.g]=(g[x.g]||0)+1;for(const i in x.v)(j[i]??=[]).push(x.v[i])});
 const gs=Object.entries(g).sort((x,y)=>y[1]-x[1]);if(gs[0]&&gs[0][1]>1&&gs[0][1]!==gs[1]?.[1])r.push(["Mejor espectador",`${n(gs[0][0])}, ${gs[0][1]} acertadas`]);
 const ap=[...H.pub].sort((x,y)=>y.a-x.a)[0],to=[...H.pub].sort((x,y)=>y.o-x.o)[0];if(ap?.a>2)r.push(["Premio del público",`${ap.q}, ${ap.a} aplausos con «${ap.w}»`]);if(to?.o>2)r.push(["El más tomateado",`${to.q}, ${to.o} tomates con «${to.w}»`]);
 if(b.length>2&&b.at(-1).m<b[0].m)r.push(["Peor interpretación",`${d(b.at(-1))}, un ${coma(b.at(-1).m)} con «${b.at(-1).w}»`]);
 const js=Object.entries(j).map(([i,a])=>[i,a.reduce((x,y)=>x+y)/a.length]).sort((x,y)=>x[1]-y[1]);
 if(js.length>2){r.push(["La crítica más cruel",`${n(js[0][0])}, un ${coma(js[0][1])} de media`]);r.push(["La crítica más blanda",`${n(js.at(-1)[0])}, un ${coma(js.at(-1)[1])} de media`])}
 return r}
function recibe(m){ // llega lo que quiere hacer un móvil (el propio incluido)
 if(!P||!m.id||H.fuera?.includes(m.id))return;let p=P.pl.find(x=>x.id===m.id),c=false;
 if((H.ult[m.id]||0)>m.k)return;H.ult[m.id]=m.k;(H.vis??={})[m.id]=Date.now();
 if(m.adios){if(!p)return;const era=m.id===P.a&&(P.f==="lista"||P.f==="actua"||P.f==="da"&&!P.g);
  if(P.f==="sala"){P.pl=P.pl.filter(x=>x!==p);delete H.sec?.[m.id];P.nsec=Object.values(H.sec||{}).flat().length}else{p.on=false;H.vis[m.id]=0}
  if(era)return A.salta();cambio();return completa()}
 if(!p){if(!limpia(m.n)||P.pl.length>=MAX)return;p={id:m.id,n:limpia(m.n),pts:0,on:true};let i=2;const o=p.n;while(P.pl.some(x=>x.n===p.n))p.n=o+" "+i++;P.pl.push(p);c=true}
 if(!p.on){p.on=true;c=true}
 if(P.f==="sala"&&Array.isArray(m.sec)){const l=m.sec.slice(0,5).map(w=>String(w).trim().slice(0,60)).filter(Boolean);H.sec??={};if(JSON.stringify(H.sec[m.id]||[])!==JSON.stringify(l)){const an=H.sec[m.id]||[];H.sec[m.id]=l;anota(m.id,an,l);P.nsec=Object.values(H.sec).flat().length;c=true}}
 if(m.t===P.t&&P.x&&P.f!=="sala"&&P.f!=="fin"){const queda=P.f==="actua"?H.fin-Date.now():0;
  if(m.id===P.a){
   if(P.f==="lista"){if(m.cam>2-P.cam&&P.cam>0){P.cam--;carta();c=true}if(m.go){P.f="actua";H.fin=Date.now()+P.s*1000;c=true}}
   else if(P.f==="actua"&&m.stop){const q=P.s-queda/1000;H.seg=Math.max(1,Math.round(q));P.rap=P.x.rapido&&q<=P.s*.3;P.f="da";c=true}
   else if(P.f==="nota"&&P.tarde&&m.justo){P.bets.forEach(i=>pj(i).pts+=2);P.uso=P.uso.filter(i=>!P.bets.includes(i));H.seg=P.s;P.rap=P.tarde=false;P.f="da";c=true}
   else if(P.f==="da"&&!P.g&&m.ok!=null){if(!m.ok)return nadie(false);if(P.pl.some(x=>x.id===m.ok&&!actua(x.id))){P.g=m.ok;c=true}}
  }else if(m.id!==P.a2){
   if(P.f==="da"&&typeof m.v==="number"&&P.v[m.id]!==m.v){P.v[m.id]=Math.min(10,Math.max(0,m.v));c=true}
   if(P.x.doble&&P.x2===1&&typeof m.dob==="boolean"&&m.id!==P.de&&!P.uso.includes(m.id)){const b=P.bets.includes(m.id);if(P.f==="lista"&&b!==m.dob||P.f==="actua"&&m.dob&&!b&&queda>(P.s-7)*1000){P.bets=m.dob?[...P.bets,m.id]:P.bets.filter(i=>i!==m.id);c=true}}
   if(P.x.sabotaje&&RETOS[m.sab]&&m.sab>0&&!P.sab&&!P.usoS.includes(m.id)&&(P.f==="lista"||P.f==="actua"&&queda>P.s*480)){P.sab={de:m.id,n:m.sab,ok:null};P.usoS.push(m.id);c=true}
   if(P.f==="da"&&P.sab?.de===m.id&&P.sab.ok==null&&typeof m.cum==="boolean"){P.sab.ok=m.cum;c=true}
   if(P.x.tomates&&(m.o||m.ap)&&P.f!=="lista"){const[o,a]=P.re[m.id]||[0,0],o2=Math.min(200,Math.max(o,m.o|0)),a2=Math.min(200,Math.max(a,m.ap|0));if(o2!==o||a2!==a){P.re[m.id]=[o2,a2];c=true}}}}
 if(c)cambio();completa()}

/* ---------- Este móvil ---------- */
function habla(){if(!M.n||echado||!sec)return;if(P&&P.f==="sala")mis();M.k=Date.now();host?recibe({...M}):net&&net.di(M)}
function oye(p){if(!Array.isArray(p.pl)||P&&p.k<=P.k)return;visto=Date.now();
 if(p.fuera?.includes(yo)){echado=true;P=p;return pinta()}
 if(!P||p.t!==P.t)M={id:yo,n:M.n,t:p.t};
 if(p.cerrada){P=p;if(p.f!=="fin")p.f="cerrada";cierraDlg();suelta();return pinta()}
 P=p;if(p.f==="actua")fin=Date.now()+p.left;pinta()}
function quiero(o){if(M.t!==P.t)M={id:yo,n:M.n,t:P.t};Object.assign(M,o);habla();pinta()}
let wl;async function despierta(){try{if(P&&!document.hidden&&(!wl||wl.released))wl=await navigator.wakeLock.request("screen")}catch{}}
// Lo que suena y vuela cuando la partida cambia
let ya=null;
function lanza(d,c){const f=$("#fx"),z=Math.random(),x=P&&P.f==="actua"&&actua(yo)?z<.5?z*30:85+(z-.5)*30:12+z*76; // a quien actúa no le tapan la mímica
 while(f.childElementCount>24)f.firstChild.remove();f.insertAdjacentHTML("beforeend",dib(d,`class="${c}" style="left:${x}%;top:${14+Math.random()*56}%;--g:${Math.random()*70-35|0}deg"`));const e=f.lastElementChild;setTimeout(()=>e.remove(),2200)}
const tira=o=>{lanza(o?PLAF:ROSA,o?"to":"ro");son(o?"tomate":"aplauso");if(o&&cine()&&P&&actua(yo))setTimeout(()=>$("#app").animate([{translate:"0"},{translate:"-7px 3px"},{translate:"6px -2px"},{translate:"-3px 1px"},{translate:"0"}],260),130)};
const pon=(h,ms)=>{if(!cine())return;const f=$("#fx2");f.insertAdjacentHTML("beforeend",h);const e=f.lastElementChild;setTimeout(()=>e.remove(),ms)};
// Papelillos de colores que caen girando
function papelillos(n){if(!cine())return;if(ligera)n=n>>1;const f=$("#fx2");for(let i=0;i<n&&f.childElementCount<110;i++){const e=document.createElement("i"),x=Math.random()*100,d=1900+Math.random()*1900,g=Math.random()*720-360;e.className="pap";e.style.cssText=`left:${x}%;background:${["#a3182a","#c8a766","#f4ecdc","#d0344a","#8d8271"][i%5]};width:${6+Math.random()*7}px;height:${10+Math.random()*12}px`;f.append(e);
 e.animate([{transform:`translateY(-6vh) rotate(0) rotateX(0)`,opacity:1},{opacity:1,offset:.8},{transform:`translate(${Math.random()*24-12}vw,104vh) rotate(${g}deg) rotateX(${g*3}deg)`,opacity:.2}],{duration:d,delay:Math.random()*600,fill:"both",easing:"cubic-bezier(.3,.2,.7,1)"}).onfinish=()=>e.remove()}}
/* Si este móvil va a menos de 40 imágenes por segundo, se aligera solo y se acuerda para la próxima vez. */
let ligera=lee("ch_lig",0)>Date.now()-30*864e5,vigila=10,flojo=0,mirando=false;
function mira(){if(ligera||mirando||vigila<1||!cine()||document.hidden)return;mirando=true;vigila--;let n=0,t0=0;setTimeout(()=>requestAnimationFrame(function f(t){t0||=t;n++;if(document.hidden){mirando=false;return}if(t-t0<1100)return requestAnimationFrame(f);mirando=false;const fps=(n-1)/(t-t0)*1000;flojo=fps<40?flojo+1:0;if(flojo>1){ligera=true;guarda("ch_lig",Date.now());document.body.classList.add("ligera")}else if(flojo)mira()}),500)}
const claquetazo=()=>pon(`<div class="clap"><u></u><u></u></div>`,800),destello=()=>pon(`<div class="destello"></div>`,700);
function efectos(){const a=ya,re=P?.re||{};if(!P){ya=null;return}ya={f:P.f,t:P.t,n:P.pl.length,pts:P.f==="nota"?a?.pts||{}:Object.fromEntries(P.pl.map(p=>[p.id,p.pts||0])),sab:P.sab?.de,b:P.bets?.length||0,re:JSON.parse(JSON.stringify(re))};if(!a)return;
 if(a.t===P.t)for(const i in re)if(i!==yo)for(const k of[0,1]){const d=Math.min(6,re[i][k]-(a.re[i]?.[k]||0));for(let j=0;j<d;j++)setTimeout(()=>tira(!k),j*90)}
 if(a.f!==P.f||a.t!==P.t)$("#fx").textContent="";
 if(a.f!==P.f){if(P.f==="lista")entraToma();if(P.f==="actua"){son("claqueta");claquetazo()}if(P.f==="da"){son("flash");son("acierto");destello();papelillos(26)}
  if(P.f==="fin"){son("estreno");papelillos(70);P.pr?.forEach((_,i)=>setTimeout(()=>son("laurel",i),1500+i*260))}if(P.f==="cerrada")son("adios");
  if(P.f==="nota"){son(P.tarde?"tiempo":!P.g||P.tr?"trampa":"resultado");if(P.tarde)setTimeout(()=>son("gancho"),1150);else if(P.g){setTimeout(()=>son("cuenta"),500);if(P.g===yo&&!P.tr||actua(yo)&&P.m>=8){papelillos(40);setTimeout(()=>son("publico",6),900)}}if(P.tarde&&actua(yo))navigator.vibrate?.(400)}}
 else if(a.t!==P.t&&P.f==="lista")entraToma();
 if(P.f==="sala"&&host&&P.pl.length>a.n)son("entra");
 if(P.sab&&!a.sab){son("sabotaje");if(actua(yo))navigator.vibrate?.([200,80,200])}
 if(P.bets?.length>a.b&&a.t===P.t){son("apuesta");son("moneda");if(cine())lanza(DUCADO,"mo")}}
function entraToma(){son("proyector");setTimeout(()=>son("toma"),250);if(actua(yo)){son("maquina",Math.min(16,P.w.length));navigator.vibrate?.(70)}}
const sinRed=()=>{if(!net||net.on()&&(navigator.onLine!==false||porWifi())){corte=0;return false}corte||=Date.now();return Date.now()-corte>2500}; // un corte de un instante no molesta a nadie
/* Qué suena en cada momento. En la partida, solo en el móvil que la lleva: varios a la vez sonarían descuadrados. */
function toque(){const juega=v==="sala"&&P,f=juega?P.f:"";
 if(document.hidden||sec&&!host||v==="entrar"||v==="sala"&&!P||!(juega&&f!=="sala"?P.x.piano:O.piano))return Son.musica();
 if(f==="actua"){const q=(fin-Date.now())/1000;return q>10?Son.musica(P.t%2?"rag":"cancan",1,.8):Son.musica("montana",1+(10-Math.max(0,q))*.07,.05)}
 if(f==="da")return Son.musica("satie",1,1.6);if(f==="nota")return Son.musica("rag",.8,P.tarde?4.5:3.2);if(f==="fin")return Son.musica("danubio",1.12,3.8);if(f==="lista")return Son.musica();
 Son.musica("danubio",1,.5)}
let seg=-1,corte=0;setInterval(()=>{
 if(P&&P.f==="actua"&&v==="sala"){const ms=Math.max(0,fin-Date.now()),q=Math.ceil(ms/1000),e=$(".lead");
  if(e){e.style.setProperty("--a",360-(ms%1000)*.36+"deg");if(q!==seg){e.lastElementChild.textContent=q;e.classList.toggle("hot",q<=10)}
   const y=$("#apu");if(y)y.hidden=ms<(P.s-5)*1000&&!P.bets.includes(yo);const w=$("#sab");if(w&&ms<P.s*500){abreSab=false;w.hidden=true}
   const z=$("#rap"),l=Math.ceil(q-P.s*.7),t=l>0?`Premio a la rapidez: ${P.x2} ${P.x2>1?"puntos":"punto"} más durante ${l} s`:"";if(z&&z.textContent!==t)z.textContent=t}
  if(q!==seg){seg=q;document.body.classList.toggle("prisa",q<=10&&q>0);if(q&&q<=10){son("tic");if(q<=5)son("latido")}}
  if(host&&Date.now()>=H.fin)nadie(true)}
 toque();
 const espera=!host&&P&&!echado&&Date.now()-visto>9000,t=!sec||v!=="sala"?"":sinRed()?navigator.onLine===false&&!porWifi()?`Te has quedado sin internet. ${host?"La partida sigue":"Vuelves a entrar solo"} en cuanto lo recuperes.`:"Sin conexión. Buscando señal…":espera?"Se ha perdido el móvil que lleva la partida. Que mire si tiene internet y abra el juego. Si ya no jugáis, puedes salir.":host&&P&&P.f!=="sala"&&P.f!=="fin"&&P.pl.filter(p=>p.on).length<2?"No queda nadie más conectado. Mira si tienes internet.":"";
 if($("#net").textContent!==t)$("#net").textContent=t},60);
setInterval(()=>{if(!sec)return;habla();if(host&&P){let c=false;for(const p of P.pl){const on=p.id===yo||Date.now()-(H.vis?.[p.id]||0)<14000;if(p.on!==on){p.on=on;c=true}}
 if(c){cambio();completa()}else emite()}},2500);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){if(host&&H)for(const p of P.pl)(H.vis??={})[p.id]=Date.now();despierta();habla()}});

/* ---------- Pantallas ---------- */
const enlace=()=>(!APP?location.origin+location.pathname:P.wifi?`http://${APP.ip()}/w`:WEB)+"#"+sec;
let ipV="";setInterval(()=>{if(APP&&host&&P?.wifi&&P.f==="sala"&&v==="sala"&&ipV!==APP.ip())pinta()},1500);
let qrDe="",qrSvg="";const qr=()=>{if(!window.qrcode)return"";const e=enlace();if(e!==qrDe){const q=qrcode(0,"M");q.addData(e);q.make();qrDe=e;qrSvg=q.createSvgTag({cellSize:4,margin:0,scalable:true})}return qrSvg};
const seg3=(k,l,f=x=>x)=>`<div class="seg">${l.map(x=>`<button data-a="op:${k}:${x}" aria-pressed="${O[k]===x}">${f(x)}</button>`).join("")}</div>`;
const tu=p=>p.id===yo?" <small>(tú)</small>":"";
const tabla=()=>`<ul class="pl">${[...P.pl].sort((a,b)=>b.pts-a.pts).map(p=>`<li data-i="${p.id}" class="${p.on?"":"off"}"><span>${esc(p.n)}${tu(p)}</span><b>${coma(p.pts||0)}</b></li>`).join("")}</ul>`;
const reto=()=>P.sab?`<div class="reto sab"><b>Sabotaje de ${N1(P.sab.de)}: ${RETOS[P.sab.n].n.toLowerCase()}</b>${RETOS[P.sab.n].d}</div>`:P.reto?`<div class="reto"><b>Reto: ${RETOS[P.reto].n.toLowerCase()}</b>${RETOS[P.reto].d}</div>`:"";
const salta=t=>host?`<button class="txt" data-a="salta">${t}</button>`:"";
const mis=()=>M.sec??=lee("ch_sec",{})[sec+P.t]||[],guardaMis=l=>{guarda("ch_sec",{[sec+P.t]:l});quiero({sec:l})};
const oculta=()=>`<div class="card"><h3>Mímicas ocultas</h3><p style="margin-top:6px">Escribe hasta cinco. Nadie más las ve hasta que salgan. Luego se quedan guardadas para otras partidas.</p>${mis().length<5?`<form class="f" id="oculta"><input type="text" id="ocu" maxlength="60" autocomplete="off" placeholder="Escribe una mímica" aria-label="Escribe una mímica oculta"><button>Añadir</button></form>`:""}<div class="chips">${mis().map((w,i)=>`<button data-a="nosec:${i}" aria-label="Quitar ${esc(w)}">${esc(w)} ×</button>`).join("")}</div>${P.nsec?`<p style="margin-top:10px"><b>${P.nsec}</b> ${P.nsec===1?"escrita":"escritas"} entre todos.</p>`:""}</div>`;
const apuesta=()=>{if(!P.x.doble||P.x2>1||P.de===yo||P.uso.includes(yo))return"";const b=P.bets.includes(yo);return`<div id="apu"><button data-a="dob" style="width:100%;${b?"background:var(--i);color:var(--n)":""}">${b?"Te la juegas: doble si aciertas, o pierdes 2":"Doble o nada: sé que la acierto"}</button></div>`};
const osados=()=>{const l=P.bets.filter(i=>i!==yo).map(N1);return l.length?`<p><b>${l.join(", ")}</b> ${l.length>1?"van":"va"} a doble o nada.</p>`:""};
const callate=()=>P.de===yo?`<div class="reto sab"><b>¡Chitón! Esta la has escrito tú</b>No la digas: si te eligen como quien la ha adivinado, pierdes 5 puntos.</div>`:"";
const sabo=()=>!P.x.sabotaje||P.sab||P.usoS.includes(yo)?"":`<div id="sab">${abreSab?`<div class="card"><h3>¿Qué le obligas a hacer?</h3><div class="chips">${RETOS.map((r,i)=>i&&i!==P.reto?`<button data-a="sab:${i}">${r.n}</button>`:"").join("")}</div><button class="txt" data-a="absab">Mejor no</button></div>`:`<button data-a="absab" style="width:100%">Sabotear a ${esc(nom())}</button>`}</div>`;
const tiro=()=>P.x.tomates&&!actua(yo)?`<div class="tiro"><button data-a="tira:1">${dib(TOMATE)}Tomate</button><button data-a="tira:0">${dib(ROSA)}Aplauso</button></div>`:"";
const palabra=()=>`<div class="w ${P.w.length>18?"l":""}">${esc(P.w)}</div>`;
const rotulo=(p,q="")=>`<div class="card rot"><p>${p}</p>${palabra()}${q}</div>`;
const claq=()=>`<div class="claq" ${P.f==="lista"&&P.a===yo?`role="button" tabindex="0" data-a="go" aria-label="¡Acción! Empezar a actuar"`:""}><u></u><div><span><small>Ronda</small>${P.r} de ${P.R}</span><span><small>Toma</small>${P.toma}</span><span><small>Actúa</small>${esc(nom())}</span></div></div>${P.x2>1?`<p class="c"><b>Última ronda: todo vale el doble</b></p>`:""}`;
const mudo=()=>`<button id="mudo" data-a="mudo" aria-pressed="${!Son.mudo}" aria-label="${Son.mudo?"Activar el sonido de este móvil":"Silenciar este móvil"}">${NOTA(!Son.mudo)}</button>`;
const lau=(a,b)=>`<div class="lau">${laurel}<div><b>${esc(a)}</b><span>${esc(b)}</span></div>${laurel}</div>`;
const sw=([k,n,d])=>`<button class="sw" role="switch" aria-checked="${!!O[k]}" data-a="ex:${k}"><span>${n}<small>${k==="rapido"?d.replace("el primer 30 % del tiempo",`los primeros ${O.s*.3} segundos`):d}</small></span><i></i></button>`;
const cats=l=>`<div class="chips">${l.map(k=>`<button data-a="cat:${k}" aria-pressed="${O.cats.includes(k)}">${CARTAS[k].n}</button>`).join("")}</div>`;
const guardadas=()=>{const t=tapadas(),l=O.mias.map((w,i)=>[w,i]).filter(x=>!t.includes(x[0])).reverse(),n=t.filter(w=>O.mias.includes(w)).length;
 return`<div class="card g"><h3>Mímicas guardadas${l.length?` (${l.length})`:""}</h3><p style="color:var(--s);font-size:16px">Aquí se quedan las que añadas y las que escriban los demás en cada partida, hasta que tú las quites.</p>${sw(["usamias","Que salgan en la partida","Se mezclan con el resto como un tema más."])}
<form class="f" id="mia" style="margin:0"><input type="text" id="nueva" maxlength="70" autocomplete="off" placeholder="Escribe una mímica" aria-label="Escribe una mímica"><button>Añadir</button></form>${n?`<p><b>${n===1?"Hay 1 nueva tapada":`Hay ${n} nuevas tapadas`}.</b> ${n===1?"La han escrito para esta partida y se verá":"Las han escrito para esta partida y se verán"} aquí cuando acabe.</p>`:""}${l.length?`<ul class="pl guar">${l.map(([w,i])=>`<li data-i="${esc(w)}"><span>${esc(w)}</span><button data-a="quita:${i}" aria-label="Quitar ${esc(w)}">Quitar</button></li>`).join("")}</ul>`:n?"":`<p>Todavía no hay ninguna.</p>`}</div>`};
const nombreIn=()=>`<input type="text" id="nombre" maxlength="16" autocomplete="off" placeholder="Tu nombre" aria-label="Tu nombre" value="${esc(M.n)}">`;
/* ---------- Cómo se juega: se pasa tocando la pantalla, con una partida de ejemplo hecha con las piezas del juego ---------- */
let paso=0,deReglas="inicio",desp=-1,deExtras="reglas",yExtras=0;
const suma=(...l)=>`<ul class="pl suma">${l.map(([n,x,d=""])=>`<li><span>${n}${d&&` <small>${d}</small>`}</span><b class="${x[0]==="−"?"menos":""}">${x}</b></li>`).join("")}</ul>`,bocas=(...l)=>`<div class="bocas">${l.map((t,i)=>`<span class="${i===l.length-1?"si":""}">${t}</span>`).join("")}</div>`,carton=(p,w)=>`<div class="card rot"><p>${p}</p><div class="w l">${w}</div></div>`;
const BICI={b:"82,118 60,128 44,116|118,118 100,132 60,122",p:"92,176 66,196 78,226|108,176 82,204 98,238"};
// El juego de siempre, en cinco toques
const PASOS=[
[()=>`<div class="mia"><div class="claq"><u></u><div><span><small>Ronda</small>1 de 2</span><span><small>Toma</small>1</span><span><small>Actúa</small>Ana</span></div></div></div>`+carton("Solo lo ve Ana","Montar en bici"),"Te toca","Cada uno juega con su móvil y la mímica solo la ve quien actúa. Toca la pantalla y empieza el tiempo.","claqueta"],
[()=>mimo({...BICI,c:"rt9"})+bocas("¿Un burro?","¿Una moto?","¡Montar en bici!"),"Actúa sin hablar","Los demás van diciendo en voz alta lo que creen que es.","proyector"],
[()=>`<div class="pick"><div class="si">Luis</div><div>Paqui</div></div>`+suma(["Luis","+3","la ha adivinado"]),"¡Adivinada!","Ana elige en su móvil quién ha sido. Esa persona se lleva 3 puntos.","acierto"],
[()=>retrato(8)+`<input type="range" min="0" max="10" value="8" style="--p:80%" tabindex="-1" disabled>`+suma(["Ana","+1,6","un 8 de media"]),"La crítica","Los demás ponen nota con la barrita. La media le da a Ana hasta 2 puntos.","voto"],
[()=>gancho()+suma(["Todos","0"]),"¡Corten!","Si se acaba el tiempo, nadie puntúa. Al final gana quien más puntos tenga.","tiempo"]];
// Lo demás, en un desplegable
const DESP=[
[()=>`<div class="lead" style="--a:108deg"><b>47</b></div>`+suma(["Luis","+4","3 y 1 por rápido"]),"Premio a la rapidez","1 punto más si la adivinan en el primer 30 % del tiempo.","tic"],
[()=>dib(DUCADO,'class="duc"')+suma(["Si Luis acierta","+6"],["Si no","−2"]),"Doble o nada","Una vez por partida te juegas que la adivinas tú. Se elige antes de empezar o en los 5 primeros segundos.","moneda"],
[()=>carton("Mímica oculta, de Paqui","Luis aparcando")+suma(["Paqui","−5","si la dice ella"]),"Mímicas ocultas","Antes de empezar, cada uno escribe hasta cinco en secreto. Nunca te toca una tuya.","maquina"],
[()=>mimo(RETOS[1].f)+`<div class="reto sab"><b>Sabotaje de Paqui: con una sola mano</b></div>`+suma(["Si Ana lo cumple","+1"],["Si no","0","se queda sin su nota"]),"Sabotaje","Una vez por partida le pones un reto a quien actúa, hasta la mitad de su tiempo. Tú decides si lo ha cumplido.","sabotaje"],
[()=>mimo(RETOS[6].f)+`<div class="reto"><b>Reto: como un robot</b></div>`,"Retos por ronda","Desde la segunda ronda, todos actúan con la misma pega.","toma"],
[()=>`<div class="duo">${mimo(RETOS[9].f)}${mimo(RETOS[7].f)}</div>`,"Mímica a dúo","Si sois cuatro o más, a veces salen dos a la vez. La nota se la llevan los dos.","entra"],
[()=>`<div class="tiro"><div>${dib(TOMATE)}Tomate</div><div>${dib(ROSA)}Aplauso</div></div>`,"Tomates y aplausos","Se los tiras desde tu móvil a quien actúa. No dan puntos, pero duelen.",""],
[()=>suma(["Quien la adivina","+6"],["Quien actúa, hasta","+4"]),"Última ronda doble","En la última ronda todo vale el doble y no hay doble o nada. Viene apagada.","apuesta"]];
function suenaPaso(){const x=PASOS[paso];if(x[3])son(x[3])}
function suenaDesp(){const n=desp,x=DESP[n];if(!x)return;if(x[3])son(x[3]);if(x[1]==="Tomates y aplausos")for(const i of[0,1,2,3,4])setTimeout(()=>{if(v==="extras"&&desp===n)tira(i%2===0)},300+i*420)}
const dentro=()=>host||P.pl.some(p=>p.id===yo);
const V={
inicio(){const s=amedias();return["cover",telon(),`<h1>¡Chitón!</h1><p>Un juego de mímica en blanco, negro y silencio</p>${retrato(6,1,"foco")}<div class="end">${s?`<button class="go" data-a="sigue">Seguir la partida</button><button style="background:var(--n)" data-a="ve:crear">Partida nueva</button><button class="txt" data-a="olvida">Cancelar la partida a medias</button>`:`<button class="go" data-a="ve:crear">Crear partida</button>`}<button class="txt" data-a="reglas">Cómo se juega</button></div>`]},
reglas(){const[d,t,x]=PASOS[paso],fin=paso===PASOS.length-1;return["toca",`<div class="lam" aria-hidden="true">${d()}</div>`,`<h2 class="tit c">${t}</h2><p class="c expl">${x}</p>`,`<div class="puntos" role="img" aria-label="${paso+1} de ${PASOS.length}">${PASOS.map((_,i)=>`<i class="${i===paso?"on":""}"></i>`).join("")}</div>`,fin?`<button data-a="extras">Ver los extras</button>`:"",`<button class="txt" id="pasa" data-a="pasa">Toca para ${fin?"terminar":"seguir"}</button>`]},
extras(){return["",`<h2 class="tit">Los extras</h2><p>Se encienden y se apagan en los ajustes. Toca uno para ver cómo va.</p><div class="card desp">${DESP.map(([d,t,x],i)=>`<div class="des"><button data-a="desp:${i}" aria-expanded="${i===desp}"><span>${t}</span><i></i></button>${i===desp?`<div class="lam" aria-hidden="true">${d()}</div><p>${x}</p>`:""}</div>`).join("")}</div>`]},
crear(){return["",`<h2 class="tit">${P?"Ajustes":"Partida nueva"}</h2>${P?``:nombreIn()}${APP&&!P?`<div class="card solo">${sw(["wifi","Jugar sin internet","Este móvil conecta a los demás por wifi. Tenéis que estar todos en la misma, o en la zona wifi de este móvil."])}</div>`:""}
<div class="g"><div><b>Tiempo para adivinar</b>${seg3("s",[30,60,90,120],x=>x+" s")}</div><div><b>Rondas</b> (en cada una actuáis todos)${seg3("R",[1,2,3,5])}</div></div>
<div class="card g"><h3>Extras</h3><div class="seg" style="margin:0"><button data-a="pre:0">Mímica clásica</button><button data-a="pre:1">Todo encendido</button></div><p style="color:var(--s);font-size:16px">La clásica apaga todos los extras y los temas modernos. Luego puedes cambiar lo que quieras.</p><div>${EXTRAS.map(sw).join("")}</div><button class="txt" data-a="extras">Ver cómo funciona cada uno</button></div>
<div class="card g"><h3>Qué puede salir</h3><div><b>De toda la vida</b>${cats(CLASICAS)}</div><div><b>Para gente de veintipocos</b>${cats(NUESTRAS)}</div></div>
${guardadas()}
<p class="c nota2">Lo que cambies vale para esta partida. Guárdalo si lo quieres también en las próximas.</p><div class="end pega"><button class="guardo" data-a="guardaO" ${sucio()?"":"disabled"}>${sucio()?"Guardar cambios":"Cambios guardados"}</button>${P?"":`<button class="go" data-a="crea">Crear y sacar el QR</button>`}</div>`]},
entrar(){return["cover",telon(),`<h1>¡Chitón!</h1><p>Te esperan para empezar</p>${retrato(6,1,"foco")}<div class="end">${nombreIn()}<button class="go" data-a="entra">Entrar</button><button class="txt" data-a="reglas">Cómo se juega</button></div>`]},
sala(){if(P?.f==="cerrada")return["",`<div class="card rot">${retrato(2)}<h2 class="tit c">Partida cancelada</h2><p>${esc(P.pl[0]?.n)} la ha cerrado para todos.</p></div><div class="end"><button class="go" data-a="salir">Volver al inicio</button></div>`];
 if(echado)return["",`<h2 class="tit">Te han sacado de la partida</h2>`];
 if(P&&!dentro()&&P.pl.length>=MAX)return["",`<div class="card rot">${retrato(2)}<h2 class="tit c">La sala está llena</h2><p>Caben ${MAX} personas. Si alguien se sale, entras solo.</p></div>`];
 if(!P||!dentro())return["",`<div class="card rot">${retrato(5)}<div class="w l">Entrando…</div><p>Si tarda, comprueba que el móvil que lleva la partida está desbloqueado y con el juego abierto. Puede que hayan cancelado la partida.</p></div>`];
 return S[P.f]()}};
const invita=()=>{if(!P.wifi)return`<h2 class="tit c">Que escaneen esto</h2><div class="qr">${qr()}</div><button data-a="comparte">Mandar el enlace</button>`;
 ipV=APP.ip();if(!ipV)return`<h2 class="tit">Falta la wifi</h2><div class="card"><p>Enciende la zona wifi de este móvil, o conéctalo a una wifi. El QR sale solo en cuanto la encuentre.</p></div><button data-a="ajuswifi">Abrir los ajustes de wifi</button>`;
 return`<h2 class="tit c">Que escaneen esto</h2><div class="qr">${qr()}</div><p class="c"><b>Primero, todos a la misma wifi que este móvil</b>, o a su zona wifi. Si a alguien no le abre, que apague los datos móviles.</p>`};
const S={
sala(){return["",host?invita():`<h2 class="tit">Estás en el reparto</h2><p>Empezáis cuando ${esc(P.pl[0]?.n)} le dé.${P.oc?" Mientras, escribe alguna mímica.":""}</p>${P.oc?oculta():mimo(RETOS[0].f)}`,
`<div><h3>${P.pl.length} ${P.pl.length===1?"persona":"personas"}</h3><ul class="pl">${P.pl.map(p=>`<li class="${p.on?"":"off"}"><span>${esc(p.n)}${tu(p)}${p.on?"":" <small>sin conexión</small>"}</span>${host&&p.id!==yo?`<button data-a="echa:${p.id}" aria-label="Sacar a ${esc(p.n)}">Sacar</button>`:""}</li>`).join("")}</ul></div>`,
host&&O.ocultas?oculta():"",
host?"":`<button class="txt" data-a="reglas">Cómo se juega</button>`,
host?`<div class="end pega"><button data-a="ve:crear">Ajustes</button><button class="go" data-a="empieza" ${P.pl.filter(p=>p.on).length<2?"disabled":""}>${P.pl.length<2?"Falta gente":"Empezar"}</button></div>`:""]},
lista(){const duo=P.a2?`<p class="c"><b>¡A dúo!</b> Actuáis a la vez, tú y ${N1(P.a===yo?P.a2:P.a)}.</p>`:"";
 if(P.a===yo)return["mia",claq(),`<h2 class="tit c">Te toca, ${N1(yo)}</h2>${duo}`,rotulo(`${esc(P.cat)}. Que no la vean.`),reto(),`<div class="end"><p id="pista" class="c">Toca la pantalla y empieza el tiempo</p><button data-a="cam" ${P.cam?"":"disabled"}>Cambiar la mímica (${P.cam})</button></div>`];
 if(P.a2===yo)return["",claq(),`<h2 class="tit c">Te toca, ${N1(yo)}</h2>${duo}`,rotulo(`${esc(P.cat)}. Que no la vean.`),reto(),`<p class="c">Empezáis cuando ${N1(P.a)} toque su pantalla.</p>`];
 return["",claq(),`<h2 class="tit c">${P.a2?"¡A dúo! Les":"Le"} toca a ${esc(nom())}</h2><p class="c">Va de: <b>${esc(P.cat)}</b></p>`,callate(),reto(),mimo(RETOS[elReto()].f),apuesta(),sabo(),osados(),`<div class="end">${tabla()}${salta("No está, pasar al siguiente")}</div>`]},
actua(){return actua(yo)?["",`<div class="lead s"><b></b></div>`,rotulo(esc(P.cat)),reto(),`<div class="end pega">${P.a===yo?`<button class="go" data-a="stop">¡La han adivinado!</button>`:`<p class="c">Cuando la adivinen, que lo pulse ${N1(P.a)}.</p>`}</div>`]
 :["",`<h2 class="tit c">¿Qué ${P.a2?"hacen":"hace"} ${esc(nom())}?</h2><p class="c">Va de: <b>${esc(P.cat)}</b>${P.de===yo?"":`. Son ${3*P.x2} puntos.`}</p>`,callate(),`<div class="lead"><b></b></div>${P.x.rapido&&P.de!==yo?`<p id="rap" class="c" style="min-height:1.45em"></p>`:""}`,reto(),`<div class="end g">${tiro()}${apuesta()}${sabo()}${osados()}${salta("Saltar este turno")}</div>`]},
da(){const c=host&&P.g?`<button class="txt" data-a="cierra">Cerrar ya y seguir</button>`:"",a=N1(P.a),sal=P.g?"":salta("No contesta, pasar al siguiente"),J=P.x.jurado,cnt=J?`<p id="cnt" class="c"></p>`:"";
 const esp=P.sab&&P.sab.ok==null?`<p class="c">${N1(P.sab.de)} está decidiendo si se ha cumplido su sabotaje.</p>`:"";
 if(P.a2===yo)return["",`<h2 class="tit c">¡Adivinada!</h2>${retrato(4)}<p class="c">${J?"La crítica os está poniendo nota.":`${a} está eligiendo quién se lleva los puntos.`}</p>${cnt}${esp}<div class="end">${c}</div>`];
 if(P.a===yo)return P.g?["",`<h2 class="tit c">${N1(P.g)} la ha adivinado</h2>${retrato(4)}${J?`<p class="c">La crítica te está poniendo nota.</p>`:""}${cnt}${esp}<div class="end">${c}</div>`]
  :["",`<h2 class="tit">¡Adivinada!</h2><h3>¿Quién ha sido? Se lleva ${(P.rap?4:3)*P.x2} puntos${P.rap?", con premio a la rapidez":""}</h3>${osados()}<div class="pick">${P.pl.filter(p=>!actua(p.id)).map(p=>`<button data-a="ok:${p.id}">${esc(p.n)}</button>`).join("")}</div><div class="end">${cnt}<button data-a="ok:">Me he equivocado, no la han adivinado</button></div>`];
 if(P.sab?.de===yo&&P.sab.ok==null&&(M.cum==null||M.t!==P.t))return["",`<h2 class="tit c">Tu sabotaje</h2>`,`<div class="card rot"><p>${esc(nom())} tenía que actuar:</p><div class="w l">${RETOS[P.sab.n].n}</div><p>${RETOS[P.sab.n].d}</p></div><h3 class="c">¿Lo ha cumplido?</h3><div class="pick"><button data-a="cum:1">Sí<br><small>1 punto más</small></button><button data-a="cum:0">No<br><small>Se queda sin sus puntos</small></button></div>`];
 const q=`<p class="c">¡Adivinada! Era:</p><h2 class="tit c"><i>${esc(P.w)}</i></h2>`,quien=`<p class="c">${P.g?`La ha adivinado <b>${N1(P.g)}</b>.`:`${a} está eligiendo quién se lleva los puntos.`}</p>`;
 if(!J)return["",q,retrato(8),quien,esp,`<div class="end">${c}${sal}</div>`];
 if(typeof M.v==="number"&&M.t===P.t)return["",q,retrato(M.v),`<div class="nota">${coma(M.v)}</div>${cnt}`,quien,esp,`<div class="end"><button data-a="otra">Cambiar mi nota</button>${c}${sal}</div>`];
 return["",q,`<p class="c">¿Qué tal ${P.a2?"han":"ha"} actuado ${esc(nom())}?</p>${retrato(5,0,"face","cara")}<div class="nota" id="num"></div><p id="vale" class="c"></p><div><input type="range" id="barra" min="0" max="10" step="0.5" aria-label="Nota del 0 al 10"><div class="ends"><span>0, vaya malaje</span><span>10, qué arte</span></div></div><div class="end pega"><button class="go" data-a="vota">Poner nota</button></div>`]},
nota(){const sig=host?`<button class="go" data-a="sig">Siguiente</button>`:`<p class="c">${esc(P.pl[0]?.n)} pasa al siguiente.</p>`,a=N1(P.a),pi=P.bets.filter(i=>i!==P.g).map(N1),l=[];
 if(P.tr)l.push(`<b>${N1(P.g)}</b> había escrito esta mímica y la ha dicho: pierde 5 puntos.`);
 if(P.g&&P.rap&&!P.tr)l.push(`Con premio a la rapidez: la pilló en ${P.seg} s.`);
 if(P.g&&P.bets.includes(P.g))l.push("Se la jugó a doble o nada y le ha salido bien.");
 if(pi.length)l.push(`<b>${pi.join(" y ")}</b> se la ${pi.length>1?"jugaron":"jugó"} a doble o nada y ${pi.length>1?"pierden 2 puntos cada uno":"pierde 2 puntos"}.`);
 if(P.g&&P.sab?.ok===true)l.push(`Sabotaje de ${N1(P.sab.de)} cumplido: ${P.x2} ${P.x2>1?"puntos":"punto"} más.`);if(P.g&&P.sab?.ok===false)l.push(`Sabotaje de ${N1(P.sab.de)} sin cumplir: ${a} se queda sin puntos.`);
 if(P.g&&P.a2)l.push(`${N1(P.a2)}, por el dúo, suma lo mismo que ${a}.`);
 if(P.de&&!P.tr)l.push(`La mímica oculta era de <b>${N1(P.de)}</b>.`);
 const t=l.length?`<div class="g" style="gap:6px">${l.map(x=>`<p>${x}</p>`).join("")}</div>`:"";
 const pie=`<p id="pub" class="c"></p>${tiro()}<div><h3>Clasificación</h3>${tabla()}</div>`;
 if(!P.g)return["",`<h2 class="tit c">${P.tarde?"¡Corten! Se acabó el tiempo":"¡Corten!"}</h2>`,P.tarde?gancho():"",rotulo(`Nadie puntúa. ${esc(nom())} ${P.a2?"tenían":"tenía"} que hacer:`),t,pie,`<div class="end pega">${P.tarde&&P.a===yo?`<button data-a="justo">La han adivinado justo a tiempo</button>`:""}${sig}</div>`];
 return["",`<h2 class="tit">${P.tr?`${a} suma ${coma(P.pt)}`:`${N1(P.g)} suma ${P.pg} y ${a} suma ${coma(P.pt)}`}</h2>`,t,P.x.jurado?Object.keys(P.v).length?`<p>La crítica dice: <b>${coma(P.m)}</b> de media</p><div class="votes">${Object.entries(P.v).sort((x,y)=>y[1]-x[1]).map(([i,x])=>`<div><b>${coma(x)}</b>${N1(i)}</div>`).join("")}</div>`:"<p>No ha votado nadie.</p>":"",pie,`<div class="end pega">${sig}</div>`]},
fin(){const o=[...P.pl].sort((a,b)=>b.pts-a.pts),g=o.filter(p=>p.pts===o[0].pts);return["finc",telon(1),retrato(10),`<h2 class="tit c">${g.length>1?"Empate: "+g.map(p=>esc(p.n)).join(" y "):"Gana "+esc(o[0].n)}</h2>`,tabla(),P.pr?.length?`<h3 class="c" style="font-size:30px;margin-top:10px">Palmarés</h3><div class="g">${P.pr.map(([a,b])=>lau(a,b)).join("")}</div>`:"",`<p class="c" style="font:italic 500 44px Bodo,serif">Fin</p><div class="end pega">${host?`<button data-a="mas">Una ronda más</button><button class="go" data-a="revancha">Otra partida, misma gente</button>`:`<p class="c">${P.cerrada?`${esc(P.pl[0]?.n)} ha cerrado la partida.`:"Si hay otra partida, sigues dentro."}</p>`}</div>`]}};
let ant="",nb=5,desde=0;
// Lo que el juego va cambiando por su cuenta en la pantalla no se toca al parchear
const VIVO="#num,#vale,#cnt,#pub,#rap,#cara,#barra,.lead";
function parchea(a,b){const A=[...a.childNodes],B=[...b.childNodes];B.forEach((y,i)=>{const x=A[i];
  if(!x)a.append(y);else if(x.nodeName!==y.nodeName||x.id!==y.id||x.dataset?.i!==y.dataset?.i)x.replaceWith(y);
  else if(x.nodeType===3){if(x.data!==y.data)x.data=y.data}
  else if(x.nodeType===1&&!x.matches(VIVO)){for(const{name:n}of[...x.attributes])if(n!=="hidden"&&!y.hasAttribute(n))x.removeAttribute(n);for(const{name:n,value:w}of y.attributes)if(x.getAttribute(n)!==w)x.setAttribute(n,w);parchea(x,y)}});
 A.slice(B.length).forEach(x=>x.remove())}
// Los nombres largos encogen la letra en vez de romperse por la mitad o comerse la pantalla
function ajusta(){for(const[q,l,min]of[[".tit",2,26],[".claq span:last-child",2,15],[".pick button",2,15],[".votes div",3,13]])for(const e of document.querySelectorAll(q)){e.style.fontSize="";e.style.overflowWrap="normal";const c=getComputedStyle(e),h=parseFloat(c.lineHeight)/parseFloat(c.fontSize),o=parseFloat(c.paddingTop)+parseFloat(c.paddingBottom),alto=q===".tit"||q[1]==="c";let f=parseFloat(c.fontSize);
  const zo=e.currentCSSZoom||1,g=document.createRange(),an=e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);g.selectNodeContents(e);
  while(f>min&&([...g.getClientRects()].some(k=>k.width/zo>an-.5)||alto&&e.clientHeight-o>(l+(q===".tit"?0:.9))*f*h+4)){f=Math.max(min,f*.93);e.style.fontSize=f+"px"}e.style.overflowWrap=""}}
document.fonts?.ready.then(ajusta);addEventListener("resize",ajusta);
function pinta(){if((v==="reglas"||v==="extras")&&P&&(echado||P.f!=="sala"))v="sala"; // ha empezado la partida mientras leía
 arma();efectos();if(P&&P.f!=="lista"&&P.f!=="actua")abreSab=false;
 const[c,...h]=V[v](),vuelta=v==="inicio"||v==="sala"&&P?.f==="cerrada"?"":v!=="sala"||!P||echado||!dentro()?"Atrás":P.f==="fin"||!host?"Salir de la partida":"Cancelar la partida",x=c+vuelta+Son.mudo+h.join(""),a=$("#app");document.body.className=(v==="sala"&&P&&(P.f==="lista"||P.f==="sala")?"rojo":"")+(cine()?" cine":"")+(ligera?" ligera":"")+(v==="sala"&&P?.f==="actua"&&document.body.classList.contains("prisa")?" prisa":"");const tema=document.body.classList.contains("rojo")?"#4f0a14":"#0d0b0a",mt=$("meta[name=theme-color]");if(mt.content!==tema)mt.content=tema;
 if(x!==ant){const clave=v+(P?.f||"")+(P?.t||"")+(v==="reglas"?paso:""),t=document.createElement("template");ant=x;t.innerHTML=mudo()+(vuelta?`<button id="vuelta" data-a="atras"><i aria-hidden="true"></i>${vuelta}</button>`:"")+h.join("");
  if(clave===pinta.k)parchea(a,t.content);
  else{pinta.k=clave;desde=Date.now();a.className=c+" nuevo f-"+(v==="sala"?P?.f:v);a.replaceChildren(t.content);scrollTo(0,0);mira();if(v==="sala"&&P?.f==="nota")mueveTabla()}
  seg=-1;ajusta();if($("#barra")&&!$("#barra").dataset.ok){$("#barra").dataset.ok=1;$("#barra").value=nb;barra()}}
 if(P&&$("#cnt"))$("#cnt").textContent=`Han votado ${Object.keys(P.v).length} de ${votan().length}.`;
 if(P&&$("#pub")){const s=i=>Object.values(P.re||{}).reduce((a,x)=>a+x[i],0),o=s(0),ap=s(1),e=$("#pub");e.hidden=!(o+ap);e.textContent=`El público: ${ap} ${ap===1?"aplauso":"aplausos"} y ${o} ${o===1?"tomate":"tomates"}.`}}
// La clasificación empieza como estaba y se recoloca con los puntos nuevos
function mueveTabla(){const l=[...document.querySelectorAll(".pl li")],an=ya?.pts;if(!cine()||!an||!l.length)return;const v0=[...l].sort((x,y)=>(an[y.dataset.i]||0)-(an[x.dataset.i]||0)),y=l.map(e=>e.offsetTop),E={duration:800,delay:1100,fill:"backwards",easing:"cubic-bezier(.5,0,.2,1)"};
 l.forEach((e,i)=>{const d=y[v0.indexOf(e)]-y[i],b=e.querySelector("b"),de=an[e.dataset.i]||0,a=pj(e.dataset.i).pts;if(d)e.animate([{transform:`translateY(${d}px)`},{transform:"none"}],E);
  if(de!==a){const t0=performance.now()+1100;b.textContent=coma(de);b.style.color=a>de?"var(--o)":"#ff8a78";const paso=t=>{const k=Math.min(1,Math.max(0,(t-t0)/800));if(!b.isConnected)return;b.textContent=coma(k<1?Math.round((de+(a-de)*k)*10)/10:a);if(k<1)requestAnimationFrame(paso)};requestAnimationFrame(paso);setTimeout(()=>b.textContent=coma(a),2300)}})}
function barra(){const b=$("#barra");nb=+b.value;b.style.setProperty("--p",nb*10+"%");$("#num").textContent=coma(nb);$("#vale").textContent=nb?`Vale ${coma(nb/5*P.x2)} ${nb*P.x2===5?"punto":"puntos"}`:"No vale nada";$("#cara").innerHTML=cara(nb)}
document.addEventListener("input",e=>{if(e.target.id==="barra")barra();if(e.target.id==="nombre")M.n=limpia(e.target.value)});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="oculta"){const c=$("#ocu"),w=c.value.trim();c.value="";if(w&&mis().length<5)guardaMis([...mis(),w]);$("#ocu")?.focus();return}const w=$("#nueva")?.value.trim();if(!w)return;$("#nueva").value="";if(!O.mias.some(x=>mismo(x,w))){O.mias.push(w);guardaMias();navigator.storage?.persist?.().catch(()=>{})}pinta();if($(".guar"))$(".guar").scrollTop=0});

/* ---------- Volver atrás ----------
 El botón de la pantalla, el de atrás del móvil y el gesto hacen lo mismo. En la web, el navegador necesita una página de más en el historial. */
if(!APP&&!history.state)history.replaceState({ch:0},"");
const direc=()=>location.pathname+(sec&&v!=="inicio"?"#"+sec:"");
function arma(){if(!APP&&v!=="inicio"&&history.state?.ch!==1)history.pushState({ch:1},"",direc())}
addEventListener("popstate",e=>{if(e.state?.ch===0&&atras())arma()});
const cierraDlg=()=>{const d=$("#dlg");if(d.hidden)return false;d.hidden=true;d.textContent="";$("#app").inert=false;return true};
function dialogo(t,p,no,si,a){$("#dlg").innerHTML=`<div class="card" role="dialog" aria-modal="true" aria-labelledby="dlgt"><h2 class="tit" id="dlgt">${t}</h2><p>${p}</p><button class="go" data-a="atras">${no}</button><button data-a="${a}">${si}</button></div>`;
 $("#app").inert=true;$("#dlg").hidden=false;ajusta();$("#dlg .go").focus({preventScroll:true})}
function pregunta(){const s=P.f==="sala";
 if(host)dialogo("¿Cancelar la partida?",s?"Se cierra para todos.":"Se cierra para todos y se pierden los puntos.","Seguir en la partida","Cancelar la partida","cancela");
 else dialogo("¿Salir de la partida?",`Los demás siguen jugando. ${s?"Puedes volver con el mismo QR.":"Si vuelves con el mismo QR, conservas tus puntos."}`,"Seguir en la partida","Salir","salir")}
/** Devuelve false si ya no hay adónde volver. */
function atras(){if(cierraDlg())return true;if(v==="inicio")return false;
 if(v==="crear"&&P&&!net)A.salir(); // la estaba creando y se arrepiente
 else if(v==="extras"){v=deExtras;pinta();scrollTo(0,v==="crear"?yExtras:0)}else if(v==="reglas")A.ve(P?"sala":deReglas);else if(v==="crear")A.ve(P?"sala":"inicio");
 else if(v==="sala"&&host&&P.f==="sala"&&P.pl.length<2){A.salir();A.ve("crear")}
 else if(v==="sala"&&P&&!echado&&dentro()&&P.f!=="cerrada"&&P.f!=="fin")pregunta();
 else A.salir();
 return true}
window.atras=atras;
document.addEventListener("keydown",e=>{if(e.key==="Escape")cierraDlg();if(v==="reglas"&&(e.key==="ArrowRight"||e.key==="ArrowLeft"))A.pasa(e.key==="ArrowRight"?1:-1);if((e.key==="Enter"||e.key===" ")&&e.target.matches?.(".claq[data-a]")){e.preventDefault();A.go()}});
/** Se despide varias veces, por si algún mensaje se pierde, y luego corta. */
function suelta(o){const n=net;net=null;sec="";sesion("");if(!n)return;if(!o)return n.fin();
 for(const t of[0,500,1500,3000,5000])setTimeout(()=>n.di(o),t);setTimeout(()=>n.fin(),5500)}
const sesion=x=>{try{return x==null?sessionStorage.getItem("ch_d"):sessionStorage.setItem("ch_d",x)}catch{}};
/* Lo pesado se prepara a ratos sueltos cuando la portada ya se ha abierto: librerías, letras y sonido. Si hace falta antes, se trae en el momento. */
const libre=new Promise(r=>document.readyState==="loading"?addEventListener("DOMContentLoaded",r,{once:true}):r());
const trae=k=>{const e=$("#l-"+k);if(!e)return;const c=document.createElement("script");c.textContent=e.textContent;e.remove();document.head.append(c)};
libre.then(()=>setTimeout(()=>{const l=[()=>{for(const f of["500 20px Bodo","italic 500 20px Bodo","400 18px Jo","400 20px Lime"])document.fonts?.load(f).catch(()=>{})},...Son.prepara(),()=>{try{Son.x??=new AudioContext;Son.sal()}catch{}},()=>trae("qr"),()=>trae("red")],rato=window.requestIdleCallback?f=>requestIdleCallback(f,{timeout:1500}):f=>setTimeout(f,60);rato(function f(){l.shift()();if(l.length)rato(f)})},1900));
let vez=0;
async function conecta(){net?.fin();net=null;const s=sec,n=++vez;
 v="sala";if(host&&!P.pl.length)habla();else pinta(); // la pantalla cambia ya, y se conecta mientras
 history.replaceState(history.state,"","#"+sec);
 await libre;await new Promise(r=>setTimeout(r,30));if(n!==vez||sec!==s)return;trae("qr");trae("red");
 const x=await red(s,host,m=>{if(sec===s&&n===vez)(host?recibe:oye)(m)});if(n!==vez||sec!==s)return x.fin(); // ha vuelto atrás mientras conectaba
 net=x;if(!host)sesion(sec);v="sala";despierta();habla();ant="";pinta()}
// Al recuperar internet las conexiones viejas están muertas aunque no lo parezcan: se hacen nuevas
addEventListener("online",async()=>{if(!sec||!net||porWifi())return;const s=sec,n=vez,x=await red(s,host,m=>{if(sec===s&&n===vez)(host?recibe:oye)(m)});if(n!==vez||sec!==s||!net)return x.fin();net.fin();net=x;visto=Date.now();habla()});
const nombre=()=>{M.n=limpia(M.n);if(!M.n){$("#nombre").focus();return false}guarda("ch_n",M.n);return true};
let tT=0,quitar="";
const A={
guardaO(){G={...O};guardaMias();pinta()},
ve(x){v=x;pinta();scrollTo(0,0)},
reglas(){deReglas=v;paso=0;A.ve("reglas");suenaPaso()},
extras(){deExtras=v;yExtras=scrollY;desp=-1;A.ve("extras")},
desp(i){desp=desp===+i?-1:+i;pinta();suenaDesp();if(desp>=0)document.querySelectorAll(".des")[desp].scrollIntoView({block:"nearest",behavior:cine()?"smooth":"auto"})},
pasa(n=1){if(Date.now()-desde<250)return;const x=paso+n;if(x<0)return;if(x>=PASOS.length)return atras();paso=x;A.ve("reglas");suenaPaso()},
op(k,x){O[k]=+x;pinta()},
ex(k){O[k]=!O[k];if(host)emite();pinta()},
pre(x){const t=x==="1";for(const[k]of EXTRAS)O[k]=t;O.cats=t?Object.keys(CARTAS).filter(k=>!CARTAS[k].off||O.cats.includes(k)):[...CLASICAS];if(host)emite();pinta()},
cat(k){O.cats=O.cats.includes(k)?O.cats.filter(x=>x!==k):[...O.cats,k];if(!O.cats.length)O.cats=[k];pinta()},
quita(i){quitar=O.mias[i];dialogo("¿Quitar esta mímica?",`«${esc(quitar)}» no volverá a salir.`,"Que se quede","Quitar","borra")},
borra(){cierraDlg();O.mias=O.mias.filter(w=>w!==quitar);guardaMias();pinta()},
crea(){if(!nombre())return;vez++;sec=azar(8);host=true;H={sec:{},sal:[],ult:{},vis:{},hechos:[],hist:[],pub:[],fuera:[]};P={f:"sala",pl:[],t:0,fuera:[],v:{},wifi:!!(APP&&O.wifi)};conecta()},
sigue(){const g=lee("ch_h");sec=g.sec;P=g.P;H=g.H;host=true;if(H.o)O={...O,...H.o,mias:O.mias};for(const p of P.pl)(H.vis??={})[p.id]=Date.now();M={id:yo,n:M.n||pj(yo).n,t:P.t};if(P.f==="actua")fin=H.fin=Date.now()+P.left;return conecta()},
entra(){if(nombre())conecta()},
ajuswifi(){APP.ajustes()},
async comparte(){if(APP)return APP.comparte("Entra a la partida de mímica: "+enlace());try{await(navigator.share?navigator.share({title:"¡Chitón!",text:"Entra a la partida de mímica",url:enlace()}):navigator.clipboard.writeText(enlace()).then(()=>{const b=$("[data-a=comparte]");b.textContent="Enlace copiado"}))}catch{}},
echa(i){dialogo(`¿Sacar a ${N1(i)}?`,"No podrá volver a entrar en esta partida.","Que se quede","Sacar","fuera:"+i)},
fuera(i){cierraDlg();P.pl=P.pl.filter(p=>p.id!==i);P.fuera.push(i);if(H.sec)delete H.sec[i];H.fuera=P.fuera;cambio()},
empieza(){const f=P.fuera;H.vis??={};const vi=H.vis;empieza();H.fuera=f;H.vis=vi},
mudo(){Son.mudo=!Son.mudo;guarda("ch_mudo",Son.mudo);pinta()},
go(){if(Date.now()-desde>700)quiero({go:1})}, // un toque que venía de la pantalla anterior no arranca el tiempo
dob(){if(P.f==="lista")quiero({dob:!P.bets.includes(yo)});else if(P.f==="actua")quiero({dob:true})},
absab(){abreSab=!abreSab;pinta();if(abreSab)$("#sab")?.scrollIntoView({block:"center",behavior:cine()?"smooth":"auto"})},sab(i){abreSab=false;quiero({sab:+i})},cum(x){quiero({cum:x==="1"})},
tira(o){if(M.t!==P.t)M={id:yo,n:M.n,t:P.t};const k=o==="1"?"o":"ap";M[k]=(M[k]||0)+1;tira(o==="1");tT||=setTimeout(()=>{tT=0;habla()},220)},
nosec(i){guardaMis(mis().filter((_,j)=>j!=i))},
cam(){quiero({cam:(M.t===P.t&&M.cam||0)+1})},
stop(){quiero({stop:1})},ok(i){quiero({ok:i||""})},justo(){quiero({justo:1})},
vota(){nb=+$("#barra").value;const x=nb;son("voto");quiero({v:x})},
otra(){nb=M.v;M.v=null;pinta()},
cierra(){if(P.f==="da"&&P.g)cierra()},
salta(){if(["lista","actua","da"].includes(P.f)){if(P.sab)P.usoS=P.usoS.filter(i=>i!==P.sab.de);P.f="lista";turno()}},
sig(){nb=5;turno()},mas(){P.R++;turno()},
revancha(){P.f="sala";H.sec={};H.nue=[];P.nsec=0;cambio()},
atras,
cancela(){A.salir()},
async olvida(){await A.sigue();if(P.f==="sala"&&P.pl.length<2)A.salir();else pregunta()},
salir(){cierraDlg();const k=Math.max(Date.now(),(P?.k||0)+1);
 if(host){borra("ch_h");O={...G,mias:O.mias}}
 vez++;suelta(!P||echado||P.cerrada?null:host?{...P,cerrada:true,k}:{id:yo,n:M.n,k,adios:1});
 host=echado=false;P=null;H=null;M={id:yo,n:M.n};v="inicio";history.replaceState(history.state,"",direc());pinta();scrollTo(0,0)}};
let arrastra=false,x0=0;
document.addEventListener("pointerdown",e=>{Son.abre();x0=e.clientX;arrastra=false},true);
document.addEventListener("pointerup",e=>{const d=e.clientX-x0;if(v==="reglas"&&Math.abs(d)>50){arrastra=true;A.pasa(d<0?1:-1);setTimeout(()=>arrastra=false,60)}}); // deslizando también se pasa, y se vuelve a la anterior
document.addEventListener("click",e=>{Son.abre();const b=e.target.closest("[data-a]");if(!b){if(v==="reglas"&&$("#dlg").hidden)return arrastra?0:A.pasa();if(v==="sala"&&!echado&&P?.f==="lista"&&P.a===yo&&$("#dlg").hidden)A.go();return} // a quien le toca le vale tocar en cualquier sitio
 const[f,...x]=b.dataset.a.split(":");if(!["tira","vota","go","stop","pasa"].includes(f))son("toque");A[f](...x)});
setTimeout(()=>{const c=document.createElement("canvas"),g=c.getContext("2d");c.width=c.height=130;const d=g.createImageData(130,130);for(let i=0;i<d.data.length;i+=4){const k=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=k;d.data[i+3]=Math.random()*150}g.putImageData(d,0,0);$("#grano").style.backgroundImage=`url(${c.toDataURL()})`},250);
{const h=location.hash.slice(1);if(/^[0-9a-f]{16}$/.test(h)){if(lee("ch_h")?.sec===h)A.sigue();else{sec=h;v="entrar";if(M.n&&sesion()===h)conecta();else pinta()}}else pinta()}
addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(/^[0-9a-f]{16}$/.test(h)&&h!==sec)location.reload()});
}
