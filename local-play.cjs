// Local test launcher. The actual release HTML remains byte-for-byte unchanged.
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const base=__dirname,game=path.join(base,'index.html'),data=path.join(base,'local-play-data');
const html=fs.readFileSync(game);
if(crypto.createHash('sha256').update(html).digest('hex')!=='40c641141c8e442722ee49f0645102760389b82d74b96c80e2001cc47df024eb')throw Error('Use the included r427 index.html.');
const port=Number(process.env.BM_LOCAL_PORT||3000);
if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Invalid local port.');
const url='http://127.0.0.1:'+port;
const local=Buffer.from(html.toString('latin1').replace('<head>', '<head><script>window.BM_SERVER_URL='+JSON.stringify(url)+';</script>'),'latin1');
if(html.equals(local))throw Error('Socket loader not found.');
const file=path.join(base,'play-r427-'+port+'.html');
if(fs.existsSync(file)){
 if(!fs.readFileSync(file).equals(local))throw Error('Preserve your existing edits by running from a fresh folder.');
}else fs.writeFileSync(file,local,{flag:'wx'});
fs.mkdirSync(data,{recursive:true,mode:0o700});
process.chdir(data);
Object.assign(process.env,{BM_BIND_HOST:'127.0.0.1',PORT:String(port),SUNCAT_AUTH_FILE:path.join(data,'auth.json'),SUNCAT_MEMORY_FILE:path.join(data,'memory.json'),BM_ONLINE_FILE:path.join(data,'world.json')});
console.log('After the server starts, open '+file+' in a separate browser profile. Press Ctrl+C here to stop.');
require('./server.js');
