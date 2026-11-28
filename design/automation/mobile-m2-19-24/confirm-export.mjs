import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24/';
const req=JSON.parse(fs.readFileSync(dir+'refine-request.json')).arguments.commands;
const res=JSON.parse(fs.readFileSync(dir+'refine-results.json'));
if(res[0].isError)throw new Error(JSON.stringify(res[0]));
const entries=JSON.parse(res[0].content[0].text), aliases={};
req.forEach((c,i)=>{if(c.as)aliases[c.as]=entries[i].id;});
const r=JSON.parse(fs.readFileSync(dir+'screen-ids-refine-pending.json'));
function resolve(x){if(Array.isArray(x))return x.map(resolve);if(x&&typeof x==='object'){if(x.$ref){if(!aliases[x.$ref])throw new Error(x.$ref);return aliases[x.$ref];}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));}return x;}
const out=resolve(r), base='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-19-24-v0.1/';
out.statusSheet.exportPath=base+'sheets/hi-01-booking-status.png';out.sheets.at(-1).exportPath=out.statusSheet.exportPath;
fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(out,null,2));
const calls=JSON.parse(fs.readFileSync(dir+'export-request.json'));
calls.splice(calls.length-3,0,{name:'export',arguments:{document:14,ids:[out.statusSheet.root],scale:2,path:out.statusSheet.exportPath}});
fs.writeFileSync(dir+'confirm-export-request.json',JSON.stringify(calls,null,2));
console.log({refineCommands:entries.length,statusSheet:out.statusSheet,calls:calls.length});
