import fs from 'node:fs';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import path from 'node:path';

const p='design/automation/mobile-m5-46-51/';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const readZip=(file,name)=>{
 const b=fs.readFileSync(file); let e=b.length-22;
 while(e>=Math.max(0,b.length-65557)&&b.readUInt32LE(e)!==0x06054b50)e--;
 if(e<0)throw Error('ZIP directory missing');
 let at=b.readUInt32LE(e+16);
 for(let n=0;n<b.readUInt16LE(e+10);n++){
  const method=b.readUInt16LE(at+10),size=b.readUInt32LE(at+20),len=b.readUInt16LE(at+28),extra=b.readUInt16LE(at+30),comment=b.readUInt16LE(at+32),offset=b.readUInt32LE(at+42),key=b.subarray(at+46,at+46+len).toString();
  if(key===name){const start=offset+30+b.readUInt16LE(offset+26)+b.readUInt16LE(offset+28),data=b.subarray(start,start+size);return method===8?zlib.inflateRawSync(data):data;}
  at+=46+len+extra+comment;
 }
 throw Error('ZIP entry missing: '+name);
};
const native='design/DumpIt-mobile-M5-46-51-v0.1.figcraft',baseline='design/DumpIt-mobile-M4-43-45-v0.3.figcraft';
const d=JSON.parse(readZip(native,'document.json')),old=JSON.parse(readZip(baseline,'document.json'));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const walk=(doc,id)=>[id,...(doc.nodes[id]?.children||[]).flatMap(x=>walk(doc,x))];
const previous=JSON.parse(fs.readFileSync('design/automation/customer-remediation-v03/final-audit.json'));
const preserved=[...previous.preserved,{path:baseline,expected:previous.sha256}].map(x=>({path:x.path,expected:x.expected,actual:sha(fs.readFileSync(x.path))})).map(x=>({...x,pass:x.expected===x.actual}));
const changedOriginal=Object.keys(old.nodes).filter(id=>!same(old.nodes[id],d.nodes[id])).map(id=>({id:Number(id),name:old.nodes[id].name}));
const permitted=[3336,1128,1192,44622,44912];
const defaults=Object.values(old.variables.variables).map(v=>({id:v.id,name:v.name,unchanged:same(v,d.variables.variables.find(x=>x.id===v.id))}));
const primaries=JSON.parse(fs.readFileSync('design/automation/customer-remediation-v03/primary-register.json')).map(x=>({number:x.number,root:x.root,unchanged:walk(old,x.root).every(id=>same(old.nodes[id],d.nodes[id]))}));
const held=[66,97].map(root=>({root,name:old.nodes[root].name,unchanged:walk(old,root).every(id=>same(old.nodes[id],d.nodes[id]))}));
const plan=JSON.parse(fs.readFileSync(p+'export-plan.json'));
const files=plan.plans.map(x=>{const b=fs.readFileSync(x.path);if(b.readUInt32BE(0)!==0x89504e47)throw Error('Not PNG '+x.path);return{key:x.key,root:x.id,path:path.relative(process.cwd(),x.path).replaceAll('\\','/'),bytes:b.length,width:b.readUInt32BE(16),height:b.readUInt32BE(20),sha256:sha(b)};});
const playback=fs.readdirSync(p+'playback').filter(x=>x.endsWith('.jpg')).map(file=>({path:p+'playback/'+file,sha256:sha(fs.readFileSync(p+'playback/'+file)),use:file.startsWith('01-')?'interrupted precheck, not pass evidence':'actual FigCraft UI capture'}));
const report={native,bytes:fs.statSync(native).size,sha256:sha(fs.readFileSync(native)),baselinePreserved:preserved.at(-1).pass,pages:d.pages.length,layers:Object.keys(d.nodes).length,embeddedImages:d.imageIndex.length??Object.keys(d.imageIndex).length,oldImageIndexUnchanged:same(old.imageIndex,d.imageIndex),stylesUnchanged:same(old.styles,d.styles),changedOriginal,onlyPermittedOriginalChanges:changedOriginal.every(x=>permitted.includes(x.id)),originalVariables:defaults.length,originalVariablesUnchanged:defaults.every(x=>x.unchanged),changedVariableDefaults:defaults.filter(x=>!x.unchanged),customerPrimaries:primaries,held,preserved,exports:files,playback,staticChecks:JSON.parse(fs.readFileSync(p+'static-checks.json'))};
if(fs.existsSync(p+'reopen-check.json'))report.reopened=JSON.parse(fs.readFileSync(p+'reopen-check.json'));
fs.writeFileSync(p+'final-audit.json',JSON.stringify(report,null,2));
fs.writeFileSync(p+'export-index.json',JSON.stringify(files,null,2));
console.log(JSON.stringify({native,bytes:report.bytes,sha256:report.sha256,pages:report.pages,images:report.embeddedImages,oldImageIndexUnchanged:report.oldImageIndexUnchanged,stylesUnchanged:report.stylesUnchanged,changedOriginal,onlyPermittedOriginalChanges:report.onlyPermittedOriginalChanges,originalVariables:report.originalVariables,originalVariablesUnchanged:report.originalVariablesUnchanged,customerPrimariesUnchanged:primaries.filter(x=>x.unchanged).length,held,preservedPass:preserved.filter(x=>x.pass).length,preservedTotal:preserved.length,exports:files.length,playback:playback.length},null,2));
if(!report.baselinePreserved||!report.stylesUnchanged||!report.oldImageIndexUnchanged||!report.originalVariablesUnchanged||!report.onlyPermittedOriginalChanges||primaries.some(x=>!x.unchanged)||held.some(x=>!x.unchanged)||preserved.some(x=>!x.pass))process.exitCode=1;
