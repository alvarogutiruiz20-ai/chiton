// Fotogramas de las animaciones
import {createRequire} from 'module';import {execSync} from 'child_process';const r=createRequire(execSync('npm root -g').toString().trim()+'/x.js');const {chromium}=r('playwright');import fs from 'fs';
const D=process.argv[2]||'/tmp/fi';fs.mkdirSync(D,{recursive:true});const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),er=[];
const mk=async u=>{const p=await(await b.newContext({viewport:{width:360,height:680}})).newPage();p.on('pageerror',e=>er.push(e.message));if(u)await p.goto(u);return p};
const foto=(p,n)=>p.screenshot({path:`${D}/${n}.png`});
// congela las animaciones CSS en un instante y saca la foto
const en=async(p,n,ts)=>{for(const t of ts){await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),t);await foto(p,`${n}-${String(t).padStart(4,0)}`)}await p.evaluate(()=>document.getAnimations().forEach(a=>a.play()))};
const H=await mk();await H.goto('http://localhost:9100/',{waitUntil:'commit'});await H.waitForSelector('.cur');await en(H,'a-portada',[0,500,900,3000]);
await H.click('[data-a="ve:crear"]');await H.fill('#nombre','Álvaro');await H.click('[data-a="op:s:30"]');await H.click('[data-a=crea]');await H.waitForSelector('.qr');
const u=H.url(),A=await mk(u),L=await mk(u);for(const[p,n]of[[A,'Ana'],[L,'Luis']]){await p.fill('#nombre',n);await p.click('[data-a=entra]')}await H.waitForSelector('text=3 personas');await foto(H,'b-sala');
await H.click('[data-a=empieza]');await H.waitForSelector('.f-lista');await en(H,'c-lista',[250,450,900,2500]);await A.waitForSelector('[data-a=dob]');await A.click('[data-a=dob]');await foto(A,'d-espera');
await H.waitForTimeout(800);await H.click('[data-a=go]');await H.waitForSelector('.clap');await en(H,'e-accion',[0,300,650]);await A.click('[data-a="tira:1"]');await H.waitForTimeout(300);await foto(H,'e-tomate');
await H.click('[data-a=stop]');await A.waitForSelector('.destello');await en(A,'f-adivina',[60,400,1300]);await H.click('.pick button:has-text("Ana")');
for(const p of[A,L]){await p.locator('#barra').fill(p===A?'9':'8');await p.click('[data-a=vota]')}await A.waitForSelector('.f-nota');for(const[n,t]of[[1,500],[2,900],[3,1500]]){await A.waitForTimeout(t);await foto(A,'g-nota'+n)}
await H.click('[data-a=sig]');await A.waitForSelector('[data-a=go]');await A.waitForTimeout(800);await A.click('[data-a=go]');await L.waitForSelector('.prisa',{timeout:25000});await L.waitForTimeout(300);await foto(L,'h-prisa');await L.waitForSelector('.tirado',{timeout:14000});await en(L,'i-gancho',[1000,1850,2200,2500,3500]);
for(let i=0;i<9&&!await H.locator('.f-fin').count();i++){for(const p of[H,A,L]){if(await p.locator('[data-a=sig]').count())await p.click('[data-a=sig]');await p.waitForTimeout(150);if(await p.locator('[data-a=go]').count()){await p.waitForTimeout(800);await p.click('[data-a=go]');await p.click('[data-a=stop]');await p.locator('.pick button').first().click();await H.waitForTimeout(250);for(const q of[H,A,L])if(await q.locator('[data-a=vota]').count())await q.click('[data-a=vota]')}}await H.waitForTimeout(300)}
await en(H,'j-fin',[1200,3500]);console.log('errores',er);await b.close();
