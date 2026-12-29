// Mímicas guardadas: lo que escribe cualquiera se queda en los ajustes de quien lleva la partida, tapado hasta que acaba
import {createRequire} from 'module';import {execSync} from 'child_process';const r=createRequire(execSync('npm root -g').toString().trim()+'/x.js');const {chromium}=r('playwright');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),er=[];let mal=0;const ok=(n,x)=>{if(!x)mal++;console.log(x?'ok ':'MAL',n)};
const mk=async(u,antes)=>{const c=await b.newContext({viewport:{width:360,height:680}});if(antes)await c.addInitScript(antes);const p=await c.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>er.push(e.message));await p.goto(u);return p};
const mias=p=>p.evaluate(()=>JSON.parse(localStorage.ch_o||'{}').mias||[]),lista=p=>p.locator('.guar li span').allInnerTexts(),oculta=async(p,w)=>{await p.fill('#ocu',w);await p.press('#ocu','Enter')};
const pasa=async p=>{for(const s of['[data-a=salta]','[data-a=go]','[data-a=stop]','[data-a="ok:"]','[data-a=sig]'])if(await p.locator(s).count())return p.click(s)};
const U='http://localhost:9100/';
// viene de la versión anterior, con una suya ya escrita
const H=await mk(U,()=>{if(!localStorage.ch_o)localStorage.ch_o=JSON.stringify({s:30,mias:['Antigua']})});
await H.click('[data-a="ve:crear"]');ok('conserva las de la versión anterior',(await lista(H)).join()==='Antigua');
await H.fill('#nombre','Álvaro');await H.fill('#nueva','antigua');await H.press('#nueva','Enter');ok('no se repite',(await mias(H)).length===1);
await H.fill('#nueva','Mía <b>: "rara"');await H.press('#nueva','Enter');await H.waitForSelector('text=Mímicas guardadas (2)');ok('la nueva sale arriba',(await lista(H))[0]==='Mía <b>: "rara"');
await H.click('[data-a=crea]');await H.waitForSelector('.qr');const A=await mk(H.url());await A.fill('#nombre','Ana');await A.click('[data-a=entra]');
await oculta(A,'Secreta uno');await oculta(A,'Secreta dos');await oculta(A,'Con falta');await H.waitForSelector('text=3 escritas');await oculta(H,'De Álvaro');await H.waitForSelector('text=4 escritas');
await A.click('[aria-label="Quitar Con falta"]');await H.waitForSelector('text=3 escritas');ok('si la borra quien la escribe, no se guarda',!(await mias(H)).includes('Con falta'));
ok('guardadas todas',(await mias(H)).length===5);
await H.click('[data-a="ve:crear"]');await H.waitForSelector('text=Hay 2 nuevas tapadas');ok('las de Ana no se ven, la suya sí',(await lista(H)).join('|')==='De Álvaro|Mía <b>: "rara"|Antigua'&&!(await H.innerText('#app')).includes('Secreta'));
await H.locator('.guar').scrollIntoViewIfNeeded();await H.waitForTimeout(1300);await H.screenshot({path:'/tmp/gu1.png'});
// Ana sale y vuelve: siguen tapadas
await A.click('[data-a=atras]');await A.click('#dlg [data-a=salir]');await H.waitForTimeout(400);await H.click('[data-a="ve:sala"]');await H.waitForSelector('text=1 persona');await A.goto(H.url());await A.waitForTimeout(800);if(await A.locator('[data-a=entra]').count())await A.click('[data-a=entra]');await H.waitForSelector('text=2 personas');await H.waitForSelector('text=3 escritas');
await H.click('[data-a="ve:crear"]');ok('siguen tapadas si Ana sale y vuelve',await H.locator('text=Hay 2 nuevas tapadas').count()&&(await mias(H)).length===5);await H.click('[data-a="ve:sala"]');
// se juega hasta el final sin acertar
await H.click('[data-a=empieza]');let n=0;const vistas=[];while(!await H.locator('[data-a=revancha]').count()&&n++<60){vistas.push(await H.evaluate(()=>{const p=JSON.parse(localStorage.ch_h).P;return[p.cat,p.w]}));
 await pasa(H);await H.waitForTimeout(250);if(n===1){await H.reload();await H.waitForTimeout(500)}}
ok('la partida llega al final',n>3&&n<60);
ok('ninguna de esta partida sale como «De las vuestras»',!vistas.some(([c,w])=>c==='De las vuestras'&&/Secreta|De Álvaro/.test(w)));
await H.click('[data-a=revancha]');await H.waitForSelector('.qr');await H.click('[data-a="ve:crear"]');ok('al acabar se destapan todas',(await lista(H)).length===5&&!await H.locator('text=tapada').count());
await H.reload();if(await H.locator('[data-a="ve:crear"]').count())await H.click('[data-a="ve:crear"]');ok('siguen ahí al recargar',(await mias(H)).length===5);
await H.click('[aria-label="Quitar Antigua"]');await H.click('#dlg .go');ok('pregunta antes de quitar',(await mias(H)).length===5);
await H.click('[aria-label="Quitar Antigua"]');await H.screenshot({path:'/tmp/gu2.png'});await H.click('#dlg [data-a=borra]');await H.waitForTimeout(200);ok('quitada solo esa',(await mias(H)).length===4&&!(await mias(H)).includes('Antigua'));
// partida cancelada sin empezar
await H.click('[data-a="ve:sala"]');await oculta(A,'Tercera');await H.waitForFunction(()=>JSON.parse(localStorage.ch_o).mias.includes('Tercera'));await H.click('[data-a=atras]');await H.click('#dlg [data-a=cancela]');await H.click('[data-a="ve:crear"]');ok('se queda aunque se cancele la partida',(await lista(H))[0]==='Tercera');
// qué sale: solo guardadas muy numerosas
const carta=async(usa)=>{const p=await mk(U,`localStorage.ch_o||=JSON.stringify({cats:["pelis"],ocultas:false,usamias:${usa},R:5,mias:Array.from({length:60},(_,i)=>"Guardada "+i)})`);await p.click('[data-a="ve:crear"]');await p.fill('#nombre','X');await p.click('[data-a=crea]');await p.waitForSelector('.qr');const q=await mk(p.url());await q.fill('#nombre','Y');await q.click('[data-a=entra]');await p.waitForSelector('text=2 personas');await p.click('[data-a=empieza]');const c={};for(let i=0;i<60&&Object.keys(c).length<10;i++){await p.waitForTimeout(220);const[t,w]=await p.evaluate(()=>{const p=JSON.parse(localStorage.ch_h).P;return[p.t,p.w]});c[t]=w;await pasa(p)}return Object.values(c).filter(w=>/^Guardada/.test(w))};
const[si,no]=await Promise.all([carta(true),carta(false)]);ok(`salen mezcladas (${si.length} de 10) y sin repetirse`,si.length>0&&new Set(si).size===si.length);ok('apagadas no salen',no.length===0);
const G=await mk(U,()=>{localStorage.ch_o=JSON.stringify({mias:Array.from({length:120},(_,i)=>i%7?'Una mímica cualquiera '+i:'Una mímica larguísima que ocupa más de una línea entera '+i)})});await G.click('[data-a="ve:crear"]');await G.locator('.guar').scrollIntoViewIfNeeded();ok('con 120 no se desborda',await G.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.guar').clientHeight<=341));await G.waitForTimeout(1300);await G.screenshot({path:'/tmp/gu3.png'});
console.log('fallos',mal,'errores',er);await b.close();
