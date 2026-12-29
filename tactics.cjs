// An optional game-only listener. It does not load the world server, an
// account database, a game save, or an external service.
'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http');
const {Server}=require('socket.io');
const args=process.argv.slice(2),lan=args.includes('--lan');
const choice=args.find(a=>a.startsWith('--address='))?.slice(10);
const privateAddress=a=>require('node:net').isIPv4(a)&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a);
function localAddress(){
 if(choice)return choice;
 try{return Object.values(os.networkInterfaces()).flat().find(a=>!a.internal&&privateAddress(a.address))?.address}
 catch{return undefined}
}
const host=lan?localAddress():'127.0.0.1',port=Number(process.env.BM_LOCAL_PORT||3015);
if(lan&&!privateAddress(host))throw Error('Supply --address= with your private IPv4 address for --lan.');
if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Invalid BM_LOCAL_PORT');
const address='http://'+host+':'+port,join='/'+require('node:crypto').randomBytes(12).toString('hex')+'/';
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const game=Buffer.from(source.replace('<head>', '<head><script>window.BM_SERVER_URL=location.origin;window.BM_PRACTICE_HOST405=true;</script>')
 .replace('autoConnect: navigator.onLine !== false,','autoConnect: false,'));
const server=http.createServer((req,res)=>{
 if(req.method!=='GET'||req.url!==join){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':game.length,'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'});
 res.end(game);
});
const io=new Server(server,{serveClient:false,maxHttpBufferSize:64000,allowRequest:(req,done)=>done(null,req.headers.host===host+':'+port&&(!req.headers.origin||req.headers.origin===address))});
io.use((s,next)=>next(new Error('Practice only')));
// Unranked two-device practice. Room sockets are deliberately separate from
// world sessions. The relay never accepts save state, account IDs or rewards.
function bindPractice414(io) {
 const ns=io.of('/tactics414'),rnd=require('node:crypto'),rooms=new Map(),keys=new Map();
 const num=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
 const pair=(p,pred)=>Array.isArray(p)&&p.length===2&&p.every(pred);
 const send=(r,event,data)=>r.seats.forEach(a=>a?.s?.emit(event,data));
 const joined=r=>r.seats.filter(a=>a?.s).length===2;
 const notices={quit:'The other player left.',timeout:'Room expired.',sync:'The boards disagree. Use the same game build on both devices.',cancel:'Room closed.'};
 function close(r,reason){
  if(!rooms.delete(r.code))return;
  send(r,'closed',notices[reason]);
  for(const a of r.seats)if(a){keys.delete(a.key);if(a.s)a.s.data.chair=null}
 }
 const reap=setInterval(()=>{
  const now=Date.now();for(const r of rooms.values())
   if(now-r.updated>(r.seats[1]?1800000:600000)||r.seats.some(a=>a&&!a.s&&now-a.away>90000))close(r,'timeout');
 },10000);
 reap.unref?.();
 const validPlan=p=>p&&['clear','captain'].includes(p.goal)&&num(p.seed,1000000)&&p.seed>0&&num(p.size,32)&&num(p.wing,3)&&
   typeof p.field==='string'&&/^[a-z0-9_]{1,24}$/.test(p.field)&&['shared','separate'].includes(p.rule)&&
   pair(p.forms,f=>['standard','line','guard','wedge','wings'].includes(f))&&
   pair(p.teams,team=>Array.isArray(team)&&team.length>0&&team.length<=10&&team.every(z=>Array.isArray(z)&&z.length===3&&num(z[0],10000000)&&num(z[1],64)&&num(z[2],64)));
 const copy=p=>({goal:p.goal,seed:p.seed,size:p.size,wing:p.wing,field:p.field,rule:p.rule,forms:p.forms.slice(),teams:p.teams.map(z=>z.map(c=>c.slice()))});
 function start(r,a){
  a.s.emit('seated',{code:r.code,key:a.key,seat:a.side});
  if(!r.seats[1])return;
  a.s.emit('play',{plan:r.plan,seed:r.seed,rev:r.rev,last:r.last});
 }
 function allow(r){
  if(!joined(r)||!r.ready[0]||!r.ready[1])return;
  const [a,b]=r.ready;
  if(a.side!==b.side||a.stamp!==b.stamp||a.legal.length!==b.legal.length||a.legal.some((x,i)=>x!==b.legal[i]))return close(r,'sync');
  if(a.side===2){send(r,'done',r.rev);close(r,'cancel');return}
  send(r,'turn',{rev:r.rev,side:a.side});
 }
 ns.on('connection',s=>{
  let tokens=36,at=Date.now();
  s.use((packet,next)=>{
   const now=Date.now();tokens=Math.min(36,tokens+(now-at)/100);at=now;
   if(--tokens<0)return s.disconnect(true);next();
  });
  const deny=reason=>s.emit('denied',reason);
  function seat(r,side){
   const a={s,key:rnd.randomBytes(24).toString('hex'),room:r,side};
   keys.set(a.key,a);s.data.chair=r.seats[side]=a;r.updated=Date.now();start(r,a);
  }
  s.on('host',p=>{
   if(s.data.chair||!validPlan(p))return deny('Choose a standard battlefield and victory rule.');
   if(rooms.size>=256)return deny('No free rooms. Try again later.');
   let code;do code=rnd.randomBytes(4).toString('hex').toUpperCase();while(rooms.has(code));
   const r={code,plan:copy(p),seed:rnd.randomBytes(4).readUInt32LE(),seats:[],rev:0,ready:[],last:null};
   rooms.set(code,r);seat(r,0);
  });
  s.on('enter',code=>{
   const r=rooms.get(code);
   if(s.data.chair||!r||r.seats[1]||!r.seats[0]?.s)return deny('Check the code. The room is full or unavailable.');
   seat(r,1);start(r,r.seats[0]);
  });
  s.on('resume',key=>{
   const a=keys.get(key);
   if(s.data.chair||!a||!a.s&&Date.now()-a.away>90000)return deny('This seat has expired. Create a new room.');
   if(a.s){a.s.data.chair=null;a.s.disconnect(true)}
   s.data.chair=a;a.s=s;const r=a.room;r.updated=Date.now();start(r,a);
   if(joined(r)){send(r,'back',r.rev);allow(r)}
  });
  s.on('report',m=>{
   const a=s.data.chair,r=a?.room;
   if(!r?.seats[1]||m?.rev!==r.rev||!num(m.side,3)||typeof m.stamp!=='string'||!/^[0-9a-f]{8}$/.test(m.stamp)||
      !Array.isArray(m.legal)||m.legal.length>4096||!m.legal.every(x=>num(x,6144))||r.ready[a.side])return;
   r.ready[a.side]={side:m.side,stamp:m.stamp,legal:m.legal};r.updated=Date.now();allow(r);
  });
  s.on('order',m=>{
   const a=s.data.chair,r=a?.room;
   if(!r||!joined(r)||!r.ready[0]||!r.ready[1]||m?.rev!==r.rev||a.side!==r.ready[0].side||
      !num(m.heading,4)||!r.ready[0].legal.includes(m.code))return s.emit('refused',r?.rev??-1);
   r.last={rev:r.rev++,code:m.code,heading:m.heading};r.ready=[];r.updated=Date.now();
   send(r,'apply',r.last);
  });
  s.on('leave',()=>{if(s.data.chair)close(s.data.chair.room,'quit')});
  s.on('disconnect',()=>{
   const a=s.data.chair;if(!a||a.s!==s)return;
   a.s=null;a.away=Date.now();send(a.room,'away',a.room.rev);
  });
 });
}
bindPractice414(io);

server.listen(port,host,()=>{
 console.log('Open this address on each device');
 console.log(address+join);
 console.log('Battle → Tactics → Two players. One player creates a room and the other enters the room code. Press Ctrl+C to stop.');
 if(lan)console.log('Local HTTP on a trusted network only. Do not forward this port.');
});
