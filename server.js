// Hollow Tag online server: serves the game and relays player state + voice signaling between players in a room.
const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const PORT=process.env.PORT||3000, rooms=new Map();let nextId=1;
const server=http.createServer((req,res)=>{
  const f=path.join(__dirname,'public',req.url.split('?')[0]==='/'?'index.html':req.url.split('?')[0].replace(/\.\./g,''));
  fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end('Not found');return}
    res.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html; charset=utf-8':'text/plain'});res.end(d)})});
const wss=new WebSocketServer({server});
const send=(c,m)=>{if(c.ws.readyState===1)c.ws.send(JSON.stringify(m))};
wss.on('connection',(ws,req)=>{
  const room=(new URL(req.url,'http://x').searchParams.get('room')||'lobby').slice(0,40);
  if(!rooms.has(room))rooms.set(room,new Map());
  const r=rooms.get(room),id='p'+(nextId++),me={ws,presence:{}};r.set(id,me);send(me,{t:'hello',id});
  ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch(e){return}
    if(m.t==='presence'&&m.patch&&typeof m.patch==='object')Object.assign(me.presence,m.patch);
    else if(m.t==='emit')r.forEach((c,cid)=>{if(cid!==id)send(c,{t:'emit',topic:String(m.topic),data:m.data,peer:id})})});
  ws.on('close',()=>{r.delete(id);if(!r.size)rooms.delete(room)});
});
setInterval(()=>rooms.forEach(r=>{const peers={};r.forEach((c,id)=>peers[id]=c.presence);r.forEach(c=>send(c,{t:'state',peers}))}),50);
server.listen(PORT,()=>console.log('Hollow Tag online: http://localhost:'+PORT));
