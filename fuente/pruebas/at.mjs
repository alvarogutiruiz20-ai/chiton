// Volver atrás, cancelar y salirse.  APP=1: con el servidor de Android y el puente fingido.
import {createRequire} from 'module';import {execSync} from 'child_process';
const r=createRequire(execSync('npm root -g').toString().trim()+'/x.js');const {chromium}=r('playwright');
const APP=process.env.APP,b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),er=[];let mal=0;const D='/tmp/at'+(APP||'');(await import('fs')).mkdirSync(D,{recursive:true});
const ok=(n,x)=>{if(!x)mal++;console.log(x?'ok ':'MAL',n)};
const mk=async(u,ini)=>{const c=await b.newContext({viewport:{width:360,height:680}});if(ini)await c.addInitScript(ini);const p=await c.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>er.push(e.message));await p.goto(u);return p};
const sh=(p,n)=>p.screenshot({path:D+'/'+n+'.png'}),ve=(p,t)=>p.waitForSelector('text='+t),hay=(p,s)=>p.locator(s).count();
const atras=p=>p.goBack({timeout:1500}).catch(()=>{}); // el botón del navegador
const fuera=async p=>APP?p.evaluate(()=>window.atras()):(await atras(p),true);
const H=await mk(APP?'http://127.0.0.1:8765/':'http://localhost:9100/',APP&&(()=>{window.ChitonApp={ip:()=>"192.168.77.1:8765",wifi(){},ajustes(){},comparte(){}}}));
if(APP)ok('en el inicio, atrás sale de la app',await H.evaluate(()=>window.atras())===false);
await H.click('[data-a=reglas]');await sh(H,'reglas');await fuera(H);await ve(H,'Crear partida');ok('reglas → inicio',1);
await H.click('[data-a="ve:crear"]');await sh(H,'crear');await fuera(H);await ve(H,'Crear partida');ok('ajustes → inicio',1);
const crea=async()=>{await H.click('[data-a="ve:crear"]');await H.fill('#nombre','Álvaro');if(APP&&await H.getAttribute('[data-a="ex:wifi"]','aria-checked')!=='true')await H.click('[data-a="ex:wifi"]');await H.click('[data-a=crea]');await H.waitForSelector('.qr')};
const enl=()=>APP?'http://192.168.77.1:8765/w'+new URL(H.url()).hash:H.url();
await crea();await sh(H,'sala');await H.click('[data-a=atras]');await H.waitForSelector('[data-a=crea]');await H.waitForTimeout(60);ok('sala sin nadie → ajustes',!H.url().includes('#'));await fuera(H);await ve(H,'Crear partida');ok('no queda partida guardada',!await hay(H,'[data-a=sigue]'));
await crea();const u=enl(),A=await mk(u),L=await mk(u);await sh(A,'entrar');
for(const[p,n]of[[A,'Ana'],[L,'Luis']]){await p.fill('#nombre',n);await p.click('[data-a=entra]')}await ve(H,'3 personas');
// Luis se sale de la sala y vuelve
await ve(L,'3 personas');await fuera(L);await ve(L,'¿Salir de la partida?');await sh(L,'salir');await fuera(L);ok('atrás cierra la pregunta',!await hay(L,'#dlg .card'));
await L.click('[data-a=atras]');await L.click('#dlg [data-a=salir]');await ve(L,'Crear partida');await ve(H,'2 personas');ok('invitado sale de la sala',1);
await L.goto('about:blank');await L.goto(u);await L.fill('#nombre','Luis');await L.click('[data-a=entra]');await ve(H,'3 personas');await H.waitForTimeout(3200);ok('vuelve y no lo echa una despedida vieja',await hay(H,'text=3 personas'));
await H.click('[data-a="ve:crear"]');await fuera(H);await H.waitForSelector('.qr');ok('ajustes con partida → sala',1);
await H.click('[data-a=empieza]');await H.waitForTimeout(800);await H.click('[data-a=go]');await A.waitForSelector('.lead');
await fuera(H);await ve(H,'¿Cancelar la partida?');await sh(H,'cancelar');await H.click('#dlg .go');ok('seguir en la partida',await hay(H,'[data-a=stop]'));
await sh(H,'actua');await sh(A,'mira');
await A.click('[data-a=atras]');await A.click('#dlg [data-a=salir]');await ve(A,'Crear partida');await H.waitForTimeout(400);ok('sigue sin Ana',await hay(H,'[data-a=stop]'));
await H.click('[data-a=stop]');await H.click('.pick button:has-text("Luis")');await L.click('[data-a=vota]');await H.click('[data-a=sig]');
await ve(L,'Te toca, Luis');await L.click('[data-a=atras]');await L.click('#dlg [data-a=salir]');await ve(H,'No queda nadie más conectado');ok('si se va quien actúa, pasa el turno',await hay(H,'text=Te toca, Álvaro'));await sh(H,'solo');
await A.goto('about:blank');await A.goto(u);await A.fill('#nombre','Ana');await A.click('[data-a=entra]');await ve(A,'Le toca a Álvaro');ok('Ana vuelve a mitad',1);await L.goto('about:blank');await L.goto(u);await L.fill('#nombre','Luis');await L.click('[data-a=entra]');await ve(L,'Le toca a');ok('Luis conserva sus puntos',/Luis \(tú\)\n+4/.test(await L.locator('.pl').innerText()));
await A.click('[data-a=atras]');await H.click('[data-a=atras]');await H.click('[data-a=cancela]');await ve(H,'Crear partida');for(const p of[A,L]){await ve(p,'Partida cancelada');ok('se entera, sin pregunta abierta',!await hay(p,'#dlg .card'))}await sh(L,'cancelada');ok('nada que seguir',!await hay(H,'[data-a=sigue]'));
await H.reload();ok('al recargar sigue cancelada',await hay(H,'text=Crear partida'));await L.click('.end [data-a=salir]');await ve(L,'Crear partida');ok('invitado limpio',!L.url().includes('#'));
// partida nueva justo después: los de la vieja no se cuelan
await crea();const u2=enl();await A.goto('about:blank');await A.goto(u2);await A.fill('#nombre','Ana');await A.click('[data-a=entra]');await ve(H,'2 personas');await H.waitForTimeout(5600);ok('partida nueva viva',await hay(A,'text=Estás en el reparto')&&await hay(H,'text=2 personas'));
// cierra la app a medias y la cancela desde el inicio
await H.click('[data-a=empieza]');await ve(A,'Le toca a');await H.goto('about:blank');await H.goto(APP?'http://127.0.0.1:8765/':'http://localhost:9100/');await H.waitForSelector('[data-a=olvida]');await sh(H,'inicio');await H.click('[data-a=olvida]');await H.click('[data-a=cancela]');await ve(A,'Partida cancelada');ok('cancela la que quedó a medias',1);
console.log('fallos',mal,'errores',er);await b.close();
