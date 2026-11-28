import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24-v02/',q=JSON.parse(fs.readFileSync(dir+'finish-layout-request.json'))[0].arguments.commands,zr=JSON.parse(fs.readFileSync(dir+'finish-layout-results.json'));
if(zr.some(x=>x.isError))throw Error('Finish layout failed');const z=JSON.parse(zr[0].content[0].text),by={};q.forEach((c,i)=>{if(c.as)by[c.as]=z[i];});
const r=JSON.parse(fs.readFileSync(dir+'screen-ids-final-pending.json'));for(const s of r.fullDetails){s.root=by[s.as].ids[0];s.map=by[s.as].map;}
r.documentId=JSON.parse(zr.at(-1).content[0].text).id;
const calls=JSON.parse(fs.readFileSync(dir+'export-request.json')),file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.2.figcraft';for(const c of calls)if(c.arguments.document!==undefined)c.arguments.document=file;
for(const s of r.fullDetails){s.exportPath='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-19-24-v0.2/focused/24-full-scroll-'+s.variant+'.png';calls.splice(calls.length-2,0,{name:'export',arguments:{document:file,ids:[s.root],scale:2,path:s.exportPath}});}
fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(r,null,2));fs.writeFileSync(dir+'confirmation-export-request.json',JSON.stringify(calls,null,2));
fs.writeFileSync(dir+'present-request.json',JSON.stringify({name:'run_command',arguments:{document:file,command:'proto.present',params:{start:r.gallery.root}}}));console.log({doc:r.documentId,previews:calls.length-2});
