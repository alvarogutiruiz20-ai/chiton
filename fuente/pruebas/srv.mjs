import {Aedes} from 'aedes';import {WebSocketServer,createWebSocketStream} from 'ws';import http from 'http';import fs from 'fs';
for(const p of [9101,9102]){const a=await Aedes.createBroker();const s=new WebSocketServer({port:p,handleProtocols:x=>[...x][0]});s.on('connection',w=>{const t=createWebSocketStream(w);t.on('error',()=>{});a.handle(t)})}
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync(process.env.HOME+'/m/out/index.html'))}).listen(9100)
