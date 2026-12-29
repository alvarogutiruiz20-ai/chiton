// Lo que pasa cuando algo falla: volver mientras conecta, recargar a mitad, quedarse sin internet y sala llena
import {createRequire} from 'module';import {execSync} from 'child_process';const r=createRequire(execSync('npm root -g').toString().trim()+'/x.js');const {chromium}=r('playwright');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),er=[];let mal=0;const ok=(n,x)=>{if(!x)mal++;console.log(x?'ok ':'MAL',n)};
const mk=async(u,ini)=>{const c=await b.newContext({viewport:{width:360,height:680}});if(ini)await c.addInitScript(ini);const p=await c.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>er.push(e.message));await p.goto(u);return p};
const fase=p=>p.evaluate(()=>document.querySelector('#app').className.match(/f-(\w+)/)?.[1]),ve=(p,t)=>p.waitForSelector('text='+t),U='http://localhost:9100/',lento=()=>{const d=crypto.subtle.digest.bind(crypto.subtle);crypto.subtle.digest=async(...a)=>{await new Promise(r=>setTimeout(r,900));return d(...a)}};
const entra=async(u,n,ini)=>{const p=await mk(u,ini);await p.fill('#nombre',n);await p.click('[data-a=entra]');return p};
const H=await mk(U);await H.click('[data-a="ve:crear"]');await H.fill('#nombre','Álvaro');await H.click('[data-a=crea]');await H.waitForSelector('.qr svg');const u=H.url();
// volver mientras conecta
const A=await entra(u,'Ana',lento);await ve(A,'Entrando');await A.click('#vuelta');ok('volver mientras conecta va al inicio',await fase(A)==='inicio');await A.waitForTimeout(2600);ok('y no te mete después',await fase(A)==='inicio'&&!A.url().includes('#')&&await H.locator('text=1 persona').count());
const C=await mk(U,lento);await C.click('[data-a="ve:crear"]');await C.fill('#nombre','C');await C.click('[data-a=crea]');await C.click('#vuelta');await C.waitForTimeout(2600);ok('creando, lo mismo',await fase(C)==='inicio');await C.click('[data-a="ve:crear"]');await C.click('[data-a=crea]');await C.waitForSelector('.qr svg');ok('y luego se puede crear',1);
// recargar a mitad
const L=await entra(u,'Luis'),M=await entra(u,'Marta');await ve(H,'3 personas');await H.click('[data-a=empieza]');await H.waitForTimeout(900);await H.click('[data-a=go]');await L.waitForSelector('.lead');const w=await H.innerText('.w');
await L.reload();await L.waitForSelector('.lead');ok('invitado recarga y sigue en la partida',await fase(L)==='actua');
await H.reload();await H.waitForSelector('[data-a=stop]');ok('quien la lleva recarga y sigue actuando con la misma',await H.innerText('.w')===w);
await L.context().setOffline(true);await ve(L,'Te has quedado sin internet');ok('avisa al invitado sin internet',1);await L.context().setOffline(false);await L.waitForFunction(()=>!document.querySelector('#net').textContent);ok('y vuelve solo',1);
await H.context().setOffline(true);await ve(H,'La partida sigue en cuanto lo recuperes');ok('avisa a quien la lleva',1);await H.context().setOffline(false);await H.waitForFunction(()=>!document.querySelector('#net').textContent);await H.click('[data-a=stop]');await L.waitForSelector('text=¡Adivinada!');ok('y la partida sigue para todos',1);
// se cae quien la lleva
await H.goto('about:blank');await ve(L,'Se ha perdido el móvil que lleva la partida');ok('avisa si se cae quien la lleva',1);await H.goto(u);await H.waitForSelector('.pick');await L.waitForFunction(()=>!document.querySelector('#net').textContent);ok('y sigue cuando vuelve',1);
// sala llena
const u2=C.url();await C.evaluate(()=>0);const G=[];for(let k=0;k<4;k++)G.push(...await Promise.all([0,1,2,3,4].map(i=>k*5+i<19?entra(u2,'J'+(k*5+i)):0)));await ve(C,'20 personas');
const X=await entra(u2,'Tarde');await ve(X,'La sala está llena');await X.waitForTimeout(400);await X.screenshot({path:'/tmp/re1.png'});ok('sala llena avisa',1);await G[3].click('#vuelta');await G[3].click('#dlg [data-a=salir]');await ve(X,'Estás en el reparto');ok('entra solo al quedar sitio',await C.locator('text=20 personas').count());
const Y=await entra(u2,'Otro');await ve(Y,'La sala está llena');await Y.click('#vuelta');ok('salir de la sala llena, sin pregunta',await fase(Y)==='inicio');
console.log('fallos',mal,'errores',er);await b.close();
