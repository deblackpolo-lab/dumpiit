import fs from 'node:fs';import zlib from 'node:zlib';import crypto from 'node:crypto';
export const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export function readZip(file,name='document.json'){
 const b=fs.readFileSync(file);let e=b.length-22;while(e>=Math.max(0,b.length-65557)&&b.readUInt32LE(e)!==0x06054b50)e--;if(e<0)throw Error('Missing ZIP directory: '+file);let at=b.readUInt32LE(e+16);
 for(let i=0;i<b.readUInt16LE(e+10);i++){const method=b.readUInt16LE(at+10),size=b.readUInt32LE(at+20),len=b.readUInt16LE(at+28),extra=b.readUInt16LE(at+30),comment=b.readUInt16LE(at+32),offset=b.readUInt32LE(at+42),key=b.subarray(at+46,at+46+len).toString();if(key===name){const start=offset+30+b.readUInt16LE(offset+26)+b.readUInt16LE(offset+28),data=b.subarray(start,start+size);if(method!==0&&method!==8)throw Error('Unsupported ZIP compression');return method===8?zlib.inflateRawSync(data):data;}at+=46+len+extra+comment;}throw Error('ZIP entry missing: '+name);
}
export const readNative=file=>JSON.parse(readZip(file));
export const ranges=[[1,6],[7,11],[12,17],[18,23],[24,27],[28,33],[34,39],[40,45],[46,49],[50,55],[56,59],[60,64],[65,69],[70,75]];
export const sources=ranges.map(([first,last],i)=>({batch:'B'+String(i+1).padStart(2,'0'),first,last,path:`design/DumpIt-Admin-B${String(i+1).padStart(2,'0')}-A${String(first).padStart(2,'0')}-${String(last).padStart(2,'0')}-v0.${[0,7].includes(i)?2:1}.figcraft`,evidence:`design/automation/admin-b${String(i+1).padStart(2,'0')}/`}));
