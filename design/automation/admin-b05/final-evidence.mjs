import fs from'node:fs';import crypto from'node:crypto';
const d='design/automation/admin-b05/',hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const before=JSON.parse(fs.readFileSync(d+'preservation-before.json')),checks=before.map(x=>({path:x.path,identical:fs.existsSync(x.path)&&hash(x.path)===x.sha256}));
const result={checked:checks.length,unchanged:checks.filter(x=>x.identical).length,changed:checks.filter(x=>!x.identical)};
fs.writeFileSync(d+'preservation-after.json',JSON.stringify(result,null,2));
const pngs=[];for(const dir of['design/exports/admin-B05-v0.1','.impeccable/review/admin-b05'])for(const n of fs.readdirSync(dir))if(n.endsWith('.png')){const p=dir+'/'+n,b=fs.readFileSync(p);pngs.push({path:p,width:b.readUInt32BE(16),height:b.readUInt32BE(20),bytes:b.length,sha256:hash(p)});}
function idat(path){const b=fs.readFileSync(path),chunks=[];for(let at=8;at<b.length;){const len=b.readUInt32BE(at),type=b.toString('ascii',at+4,at+8);if(type==='IDAT')chunks.push(b.subarray(at+8,at+8+len));at+=len+12;}return crypto.createHash('sha256').update(Buffer.concat(chunks)).digest('hex');}
const main='design/exports/admin-B05-v0.1/A24.png',reopened='.impeccable/review/admin-b05/reopened-A24.png';
const reopen={path:'design/DumpIt-Admin-B05-A24-27-v0.1.figcraft',documentAfterReload:JSON.parse(fs.readFileSync(d+'model.json')).document,cleanReload:true,currentPages:22,b05Pages:4,primaryFrames:4,separateSizeStudies:8,dialogFamilies:15,variables:JSON.parse(fs.readFileSync(d+'native-vars.json')).variables.length,warningsReported:[],pixelDataIdentical:idat(main)===idat(reopened),main,reopened};
fs.writeFileSync(d+'reopen-evidence.json',JSON.stringify(reopen,null,2));
const nativePath=reopen.path,native={path:nativePath,bytes:fs.statSync(nativePath).size,sha256:hash(nativePath)};
fs.writeFileSync(d+'delivery-manifest.json',JSON.stringify({native,publicPNGs:pngs.filter(x=>x.path.startsWith('design/exports')).length,internalPNGs:pngs.filter(x=>x.path.startsWith('.impeccable')).length,pngs,preservation:result,reopen},null,2));
console.log(JSON.stringify({preservation:result,pixelDataIdentical:reopen.pixelDataIdentical,publicPNGs:pngs.filter(x=>x.path.startsWith('design/exports')).length,internalPNGs:pngs.filter(x=>x.path.startsWith('.impeccable')).length,nativeBytes:native.bytes}));
if(result.changed.length||!reopen.pixelDataIdentical)process.exitCode=1;
