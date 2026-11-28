import fs from 'node:fs';import zlib from 'node:zlib';
export function zipEntry(file,name='document.json'){
 const fd=fs.openSync(file,'r'),size=fs.fstatSync(fd).size,len=Math.min(size,65557),tail=Buffer.alloc(len);fs.readSync(fd,tail,0,len,size-len);let e=len-22;while(e>=0&&tail.readUInt32LE(e)!==0x06054b50)e--;if(e<0)throw Error('ZIP directory missing');let at=tail.readUInt32LE(e+16);const count=tail.readUInt16LE(e+10);
 for(let i=0;i<count;i++){const h=Buffer.alloc(46);fs.readSync(fd,h,0,46,at);const n=h.readUInt16LE(28),x=h.readUInt16LE(30),c=h.readUInt16LE(32),b=Buffer.alloc(n);fs.readSync(fd,b,0,n,at+46);if(b.toString()===name){const off=h.readUInt32LE(42),local=Buffer.alloc(30);fs.readSync(fd,local,0,30,off);const start=off+30+local.readUInt16LE(26)+local.readUInt16LE(28),r={start,size:h.readUInt32LE(20),rawBytes:h.readUInt32LE(24),method:h.readUInt16LE(10)};fs.closeSync(fd);return r}at+=46+n+x+c;}fs.closeSync(fd);throw Error('ZIP entry absent '+name);
}
// Stream top-level native properties and one flat node at a time. No full document AST.
export async function scanNative(file,onNode,onTop){
 const e=zipEntry(file),input=fs.createReadStream(file,{start:e.start,end:e.start+e.size-1});const stream=e.method===8?input.pipe(zlib.createInflateRaw()):input;if(![0,8].includes(e.method))throw Error('Compression unsupported');stream.setEncoding('utf8');
 let state='topOpen',key='',keyRaw='',escaped=false,inString=false,depth=0,kind='',parts=[],capture=false,scope='top',count=0;
 const finish=()=>{const raw=parts.join('');parts=[];capture=false;if(scope==='node'){onNode(key,raw);count++;state='nodeAfter'}else{onTop(key,raw);state='topAfter'}};
 for await(const chunk of stream){let start=capture?0:-1;for(let i=0;i<chunk.length;i++){const c=chunk[i];
  if(capture){if(kind==='primitive'){if(c===','||c==='}'){parts.push(chunk.slice(start,i));start=-1;finish();i--;continue}}else if(inString){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"'){inString=false;if(kind==='string'&&depth===0){parts.push(chunk.slice(start,i+1));start=-1;finish()}}}else if(c==='"')inString=true;else if(c==='{'||c==='[')depth++;else if(c==='}'||c===']'){depth--;if(depth===0){parts.push(chunk.slice(start,i+1));start=-1;finish()}}continue;}
  if(/\s/.test(c))continue;
  if(state==='topOpen'){if(c!=='{')throw Error('Native root');state='topKey';continue}
  if(state==='topKey'||state==='nodeKey'){if(c==='}'){state=state==='nodeKey'?'topAfter':'done';continue}if(c!=='"')throw Error('Expected key '+state);keyRaw='"';escaped=false;state=state==='topKey'?'topKeyText':'nodeKeyText';continue}
  if(state==='topKeyText'||state==='nodeKeyText'){keyRaw+=c;if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"'){key=JSON.parse(keyRaw);state=state==='topKeyText'?'topColon':'nodeColon'}continue}
  if(state==='topColon'||state==='nodeColon'){if(c!==':')throw Error('Expected colon');state=state==='topColon'?'topValue':'nodeValue';continue}
  if(state==='topValue'||state==='nodeValue'){if(state==='topValue'&&key==='nodes'){if(c!=='{')throw Error('Nodes must be object');state='nodeKey';continue}scope=state==='nodeValue'?'node':'top';capture=true;parts=[];start=i;inString=c==='"';escaped=false;depth=c==='{'||c==='['?1:0;kind=depth?'container':inString?'string':'primitive';continue}
  if(state==='topAfter'||state==='nodeAfter'){if(c===','){state=state==='topAfter'?'topKey':'nodeKey';continue}if(c==='}'){state=state==='nodeAfter'?'topAfter':'done';continue}throw Error('Expected separator '+state)}
  if(state==='done')throw Error('Trailing native data');
 }if(capture&&start>=0)parts.push(chunk.slice(start));}
 if(state!=='done')throw Error('Incomplete scan '+state);return{nodes:count,rawBytes:e.rawBytes};
}
