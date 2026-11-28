import fs from'node:fs';import crypto from'node:crypto';
const d='design/automation/admin-b06/',hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const before=JSON.parse(fs.readFileSync(d+'preservation-before.json')),checks=before.map(x=>({path:x.path,identical:fs.existsSync(x.path)&&hash(x.path)===x.sha256}));
const result={checked:checks.length,unchanged:checks.filter(x=>x.identical).length,changed:checks.filter(x=>!x.identical)};
fs.writeFileSync(d+'preservation-after.json',JSON.stringify(result,null,2));
const pngs=[];for(const dir of['design/exports/admin-B06-v0.1','.impeccable/review/admin-b06'])for(const n of fs.readdirSync(dir))if(n.endsWith('.png')){const p=dir+'/'+n,b=fs.readFileSync(p);pngs.push({path:p,width:b.readUInt32BE(16),height:b.readUInt32BE(20),bytes:b.length,sha256:hash(p)});}
function idat(path){const b=fs.readFileSync(path),chunks=[];for(let at=8;at<b.length;){const len=b.readUInt32BE(at),type=b.toString('ascii',at+4,at+8);if(type==='IDAT')chunks.push(b.subarray(at+8,at+8+len));at+=len+12;}return crypto.createHash('sha256').update(Buffer.concat(chunks)).digest('hex');}
const main='design/exports/admin-B06-v0.1/A28.png',reopened='.impeccable/review/admin-b06/reopened-A28.png';
const reopen={path:'design/DumpIt-Admin-B06-A28-33-v0.1.figcraft',documentAfterReload:JSON.parse(fs.readFileSync(d+'model.json')).document,cleanReload:true,currentPages:26,b06Pages:4,primaryFrames:6,separateSizeStudies:12,dialogFamilies:13,variables:JSON.parse(fs.readFileSync(d+'native-vars.json')).variables.length,warningsReported:[],earlierRecoveryWarning:'Earlier recovery open skipped oversized archival version versions/1a2049c2bb9.json; final saved document reload reported no warnings.',pixelDataIdentical:idat(main)===idat(reopened),main,reopened};
fs.writeFileSync(d+'reopen-evidence.json',JSON.stringify(reopen,null,2));
const nativePath=reopen.path,native={path:nativePath,bytes:fs.statSync(nativePath).size,sha256:hash(nativePath)};
fs.writeFileSync(d+'delivery-manifest.json',JSON.stringify({native,publicPNGs:pngs.filter(x=>x.path.startsWith('design/exports')).length,internalPNGs:pngs.filter(x=>x.path.startsWith('.impeccable')).length,pngs,preservation:result,reopen},null,2));
console.log(JSON.stringify({preservation:result,pixelDataIdentical:reopen.pixelDataIdentical,publicPNGs:pngs.filter(x=>x.path.startsWith('design/exports')).length,internalPNGs:pngs.filter(x=>x.path.startsWith('.impeccable')).length,nativeBytes:native.bytes}));
if(result.changed.length||!reopen.pixelDataIdentical)process.exitCode=1;
