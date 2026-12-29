import {createRequire} from 'module';import {execSync} from 'child_process';
const r=createRequire(execSync('npm root -g').toString().trim()+'/x.js');const {chromium}=r('playwright');
import fs from 'fs';fs.mkdirSync('/tmp/s'+(process.argv[2]||'')+'',{recursive:true});
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--autoplay-policy=no-user-gesture-required']});const errs=[];
const mk=async(u,w=390,h=780,ini)=>{const c=await b.newContext({viewport:{width:w,height:h}});if(ini)await c.addInitScript(ini);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));await p.goto(u);await p.waitForTimeout(300);return p};
const sh=(p,n)=>p.screenshot({path:'/tmp/s'+(process.argv[2]||'')+'/'+n+'.png'});
import jsQR from 'jsqr';import {PNG} from 'pngjs';
// Con APP=1 se prueba el modo por wifi de la app: el servidor de Android corre aparte y aquí se finge el puente.
const APP=process.env.APP;const H=await mk(APP?'http://127.0.0.1:8765/':'http://localhost:9100/',390,780,APP&&(()=>{window.ChitonApp={ip:()=>window.sinWifi?"":"192.168.77.1:8765",wifi(){},ajustes(){},comparte(){}}}));await sh(H,'01');await H.click('text=Crear partida');await H.fill('#nombre','Álvaro');if(APP){await H.click('[data-a="ex:wifi"]');await H.evaluate(()=>window.sinWifi=1)}await H.click('[data-a="op:s:30"]');await H.click('[data-a="ex:final"]');await sh(H,'02');await H.click('[data-a=crea]');if(APP){await H.waitForSelector('text=Falta la wifi');await sh(H,'02b');await H.evaluate(()=>window.sinWifi=0)}await H.waitForSelector('.qr');await H.waitForTimeout(900);
const im=PNG.sync.read(await H.screenshot()),u=APP?jsQR(new Uint8ClampedArray(im.data),im.width,im.height).data:H.url();console.log('enlace',u);const ps=[H];for(const n of ['Ana <b>','Luis','Ana <b>']){const p=await mk(u,360,640);if(ps.length==1)await sh(p,'03');await p.fill('#nombre',n);await p.click('[data-a=entra]');ps.push(p)}
await H.waitForSelector('text=4 personas');for(const p of ps)for(const w of ['uno','dos'].map(x=>x+' de '+ps.indexOf(p))){await p.fill('#ocu',w);await p.press('#ocu','Enter');await p.waitForTimeout(60)}
await ps[1].fill('#ocu','a medias');await H.waitForSelector('text=8 escritas');await ps[2].reload();await ps[2].waitForSelector('text=dos de 2');await H.waitForTimeout(200);console.log('conserva:',await ps[1].inputValue('#ocu'));await sh(ps[1],'33');await sh(H,'04');await H.click('[data-a=empieza]');
let shots=new Set,turns=0,drop=false;const ev=(p,s)=>p.locator(s).count();
for(let k=0;k<400;k++){ if(await ev(H,'[data-a=revancha]'))break;
 for(const p of ps){ if(p.isClosed())continue;
  if(await ev(p,'[data-a=go]')){if(!shots.has('a')){shots.add('a');await p.click('[data-a=cam]');await p.waitForSelector('text=(1)');await sh(p,'05');await sh(ps.find(x=>x!=p),'06')}if(turns<6)for(const q of ps)if(q!=p&&(turns+ps.indexOf(q))%2){const d=q.locator('[data-a=dob]');if(await d.count()&&await d.click({timeout:2500}).then(()=>1,()=>0)){await q.waitForSelector('text=/Te la juegas|has escrito tú/');console.log('apuesta',ps.indexOf(q),'turno',turns+1);await sh(q,'30-'+turns)}}
   if(await p.locator('text=¡A dúo!').count()){console.log('duo en',turns+1);await sh(p,'31');for(const q of ps)if(q!=p&&await q.locator('text=¡A dúo! Actuáis').count())await sh(q,'32')}if(turns==1){const q=ps.find(x=>x!=p);await q.click('[data-a=absab]');await sh(q,'40');await q.click('[data-a="sab:4"]');await p.waitForSelector('text=Sabotaje de');await sh(p,'41')}
   await p.waitForTimeout(800);await p.click('[data-a=go]');await p.waitForSelector('[data-a=stop]');turns++;
   if(turns==1||turns==6){for(const q of ps)if(q!=p&&await q.locator('[data-a="tira:1"]').count())for(let i=0;i<4;i++)await q.click('[data-a="tira:'+i%2+'"]');await p.waitForTimeout(330);await sh(p,'42-'+turns);await sh(ps.find(x=>x!=p),'43-'+turns)}
   if(turns==5){let q;for(const x of ps)if(x!=p&&await x.locator('[data-a=absab]').count())q??=x; // a dúo, quien acompaña no puede sabotear
   await q.click('[data-a=absab]');await q.locator('.chips [data-a^="sab:"]').last().click();await p.waitForSelector('text=Sabotaje de');console.log('sabotaje en plena actuación ok')}
   if(turns==2||turns==6){await p.waitForTimeout(400);await sh(p,'07-'+turns);await sh(ps.find(x=>x!=p),'08-'+turns)}
   if(turns==3&&!drop){drop=true;await H.reload();await H.waitForTimeout(1500);await ps[2].reload();await ps[2].waitForTimeout(1200)}
   if(turns==4){await p.waitForSelector('text=Se acabó el tiempo',{timeout:40000});await sh(p,'22');await sh(H,'23');if(process.argv[2]&&!APP){await p.click('[data-a=justo]')}else continue}else await p.click('[data-a=stop]');await p.waitForSelector('[data-a^="ok:"]');await sh(p,'20-'+turns);
   await p.locator('[data-a^="ok:"]').nth(turns%(await p.locator('.pick [data-a^="ok:"]').count())).click()}
  if(await ev(p,'[data-a="cum:1"]')){await sh(p,'44-'+turns);await p.click('[data-a="cum:'+(turns==2?0:1)+'"]',{timeout:4000}).catch(async e=>{for(const x of ps)console.log('>>',(await x.locator('#app').innerText()).replace(/\n+/g,' | ').slice(0,260));console.log(e.message.slice(0,300));process.exit(1)})}
  if(await ev(p,'[data-a=vota]')){const v=Math.round(Math.random()*20)/2;await p.locator('#barra').fill(String(v));if(turns<4)await sh(p,'10-'+turns+'-'+v);await p.click('[data-a=vota]')}
  if(await ev(p,'[data-a=sig]')){await sh(p,'11-'+turns);console.log(turns,(await p.locator('#app').innerText()).replace(/\n+/g,' | ').slice(0,420));await p.click('[data-a=sig]')}
 }await H.waitForTimeout(60)}
await H.waitForTimeout(300);await H.screenshot({path:'/tmp/s'+(process.argv[2]||'')+'/12.png',fullPage:true});
console.log('turnos',turns,await H.locator('.pl').innerText());console.log(await Promise.all(ps.map(async p=>[await p.locator('h2').innerText(),await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)])));
const su=await H.evaluate(async()=>{const r=[];Son.mudo=false;Son.abre();await new Promise(r=>setTimeout(r,200));for(const n of Object.keys(Son).filter(k=>typeof Son[k]==='function'&&!['abre','sal','t','r','toca','hz','piano','cuerdas','pizz','campanil','musica'].includes(k)))try{Son[n]()}catch(e){r.push(n+': '+e.message)}const an=Son.x.createAnalyser();Son.sal().connect(an);let m=0;for(let i=0;i<12;i++){Son.musica('danubio');await new Promise(r=>setTimeout(r,50));const d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);m=Math.max(m,...d.map(Math.abs))}Son.musica();return[Son.x.state,Son.va,r,m]});console.log('sonido',su);
await H.click('[data-a=revancha]');await H.click('[data-a=empieza]');await ps[1].waitForSelector('text=/toca/');console.log('revancha',await ps[1].locator('h2').innerText());
console.log('errores',errs);await b.close();
