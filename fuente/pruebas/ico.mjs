import {createRequire} from 'module';import {execSync} from 'child_process';
const r=createRequire(execSync('npm root -g').toString().trim()+'/x.js');const {chromium}=r('playwright');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:512,height:512}});await p.goto('http://localhost:9100/');
await p.evaluate(()=>{const s=document.querySelector('.foco').outerHTML.replace('viewBox="20 24 360 360"','viewBox="50 46 300 300"').replace('xMidYMax meet','xMidYMid slice');document.body.innerHTML='<style>body{background:#8d1424}svg{position:fixed;inset:0;width:512px;height:512px}</style>'+s});await p.screenshot({path:process.env.HOME+'/m/out/icono.png'});await b.close()
