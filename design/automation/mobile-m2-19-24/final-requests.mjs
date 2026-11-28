import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json'));
const requests=JSON.parse(fs.readFileSync(dir+'confirm-export-request.json'));
const reset=requests.splice(requests.length-3,1)[0];
// Restore ordinary B prototype defaults before final exports and save.
requests.unshift(reset);
fs.writeFileSync(dir+'final-export-request.json',JSON.stringify(requests,null,2));
fs.writeFileSync(dir+'reopen-request.json',JSON.stringify([{name:'open_file',arguments:{path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.1.figcraft',reload:true}},{name:'inspect_document',arguments:{allPages:true,depth:1,maxBytes:20000}}],null,2));
console.log({finalExportCalls:requests.length});
