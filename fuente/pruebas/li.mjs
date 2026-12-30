// Un móvil que va justo se aligera solo y lo recuerda; uno que va bien se queda igual
import {createRequire} from 'module';import {execSync} from 'child_process';const r=createRequire(execSync('npm root -g').toString().trim()+'/x.js');const {chromium}=r('playwright');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),er=[];let mal=0;const ok=(n,x)=>{if(!x)mal++;console.log(x?'ok ':'MAL',n)},U='http://localhost:9100/';
const mk=async(c,ini)=>{const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));if(ini)await p.addInitScript(ini);await p.goto(U);return p},cx=()=>b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2}),lig=p=>p.evaluate(()=>document.body.classList.contains('ligera'));
const flojo=()=>{(function f(){const t=performance.now();while(performance.now()-t<32);requestAnimationFrame(f)})()};
const a=await cx(),p=await mk(a);await p.waitForTimeout(3500);await p.click('[data-a=reglas]');await p.waitForTimeout(2200);ok('móvil normal: todo como siempre',!await lig(p));
const c=await cx(),q=await mk(c,flojo);await q.waitForTimeout(5500);ok('móvil justo: se aligera',await lig(q));await q.click('[data-a=reglas]');await q.waitForTimeout(500);ok('y sigue así al cambiar de pantalla',await lig(q));await q.close();const z=await mk(c);await z.waitForTimeout(900);ok('se acuerda al volver a abrir',await lig(z));await z.waitForTimeout(1500);await z.screenshot({path:'/tmp/li1.png'});await p.click('#vuelta');await p.waitForTimeout(2600);await p.screenshot({path:'/tmp/li2.png'});
console.log('fallos',mal,'errores',er);await b.close();
