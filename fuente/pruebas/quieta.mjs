// Que la página no se ensanche ni un momento: en Android eso aleja la vista y se mueve todo. Mira cada fotograma de una partida.  node quieta.mjs [ancho alto] [url]
import {createRequire} from 'module';import {execSync} from 'child_process';const r=createRequire(execSync('npm root -g').toString().trim()+'/x.js');const {chromium}=r('playwright');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),W=+process.argv[2]||393,A=+process.argv[3]||820,U=process.argv[4]||'http://localhost:9100/',er=[];let mal=0;
const mk=async u=>{const p=await(await b.newContext({viewport:{width:W,height:A},deviceScaleFactor:1,isMobile:true,hasTouch:true})).newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>er.push(e.message));
 await p.addInitScript(W=>{const q=window.__q={a:0,z:9,x:0,s:0,q:''};(function f(){if(document.body){q.a=Math.max(q.a,innerWidth-W);q.z=Math.min(q.z,visualViewport.scale);q.x=Math.max(q.x,scrollX,visualViewport.offsetLeft);const s=document.documentElement.scrollWidth-W;if(s>q.s){q.s=s;q.q=[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>W+1).slice(0,3).map(e=>e.tagName+'.'+(e.getAttribute('class')||e.id)).join(' | ')}}requestAnimationFrame(f)})()},W);await p.goto(u);return p};
const v=async(p,n,ms=1300)=>{await p.bringToFront();await p.waitForTimeout(ms);const q=await p.evaluate(()=>{const q={...__q};Object.assign(__q,{a:0,z:9,x:0,s:0,q:''});return q}),x=q.a>0||q.z<1||q.x>0||q.s>0;if(x)mal++;console.log(x?'MAL ':'bien',n,x?JSON.stringify(q):'')};
const H=await mk(U);await v(H,'portada',2500);await H.click('[data-a=reglas]');await v(H,'instrucciones 1');for(let i=2;i<6;i++){await H.evaluate(()=>document.querySelector('[data-a=pasa]').click());await v(H,'instrucciones '+i)}
await H.click('[data-a=extras]');for(let i=0;i<8;i++){await H.locator('.des>button').nth(i).click();await v(H,'extra '+(i+1),900)}await H.click('#vuelta');await H.click('#vuelta');await v(H,'volver');
await H.click('[data-a="ve:crear"]');await H.fill('#nombre','Alejandro José');await v(H,'ajustes');await H.click('[data-a=crea]');await H.waitForSelector('.qr svg');await v(H,'sala');const G=[];for(const n of['Mari Carmen','Luis','Javi']){const p=await mk(H.url());await p.fill('#nombre',n);await v(p,'entrar',400);await p.click('[data-a=entra]');G.push(p)}await H.waitForSelector('text=4 personas');await v(H,'sala llena');await v(G[0],'sala invitado');
await H.click('[data-a=empieza]');await v(H,'empieza');await v(G[0],'empieza, invitado');
const T=[H,...G],hay=(p,q)=>p.locator(q).count(),visto={};let tur=0;const uno=async(p,n,ms)=>{if(visto[n])return;visto[n]=1;await v(p,n,ms)};
for(let k=0;k<200&&!await hay(H,'[data-a=revancha]');k++){for(const p of T){
 if(await hay(p,'[data-a=go]')){const q=T.find(x=>x!==p);if(tur===1){await q.click('[data-a=absab]');await v(q,'elegir sabotaje',700);await q.locator('.chips [data-a^="sab:"]').first().click();await v(p,'me sabotean')}await p.waitForTimeout(750);await p.click('[data-a=go]',{force:true});await p.waitForSelector('[data-a=stop]');tur++;
  if(tur<3){await v(p,'actúa '+tur,900);await v(q,'mira '+tur,500);for(let i=0;i<8;i++)await q.evaluate(i=>document.querySelector(`[data-a="tira:${i%2}"]`)?.click(),i);await v(q,'tira tomates '+tur,1100);for(let i=0;i<8;i++)await q.evaluate(i=>document.querySelector(`[data-a="tira:${i%2}"]`)?.click(),i);await v(p,'le tiran '+tur,1100)}
  await p.click('[data-a=stop]');await p.waitForSelector('[data-a^="ok:"]');await uno(p,'¡adivinada!');await p.locator('.pick [data-a^="ok:"]').first().click()}
 if(await hay(p,'[data-a="cum:1"]')){await uno(p,'decidir sabotaje',600);await p.click('[data-a="cum:1"]')}
 if(await hay(p,'[data-a=vota]')){await uno(p,'votar');await p.click('[data-a=vota]')}
 if(await hay(p,'[data-a=sig]')){if(tur<3){await v(p,'nota '+tur,2500);await v(T.find(x=>x!==p),'nota vista '+tur,200)}await p.click('[data-a=sig]')}}
 await H.waitForTimeout(60)}
await v(H,'final',5000);await v(G[0],'final invitado',200);for(const p of G)await v(p,'todo lo demás',50);await H.evaluate(()=>scrollTo(0,9999));await v(H,'final abajo',400);
console.log(mal?mal+' mal':'todo bien',er);await b.close();
