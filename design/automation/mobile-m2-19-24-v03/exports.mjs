import fs from 'node:fs';
const b='design/automation/mobile-m2-19-24-v03/',r=JSON.parse(fs.readFileSync(b+'screen-ids-render-pending.json')),q=JSON.parse(fs.readFileSync(b+'prepare-render-request.json')),z=JSON.parse(fs.readFileSync(b+'prepare-render-results.json'));
if(z.isError)throw Error('Prepare render failed');const values=JSON.parse(z.content[0].text),aliases={};q.commands.forEach((c,i)=>{if(c.as)aliases[c.as]=values[i];});
for(const s of r.v03.receiptFocus){s.root=aliases[s.as].ids[0];s.map=aliases[s.as].map;}
const fixed=JSON.parse(JSON.stringify(r).replaceAll('/exports/mobile-M2-19-24-v0.2/','/exports/mobile-M2-19-24-v0.3/'));
fs.writeFileSync(b+'screen-ids.json',JSON.stringify(fixed,null,2));
const calls=JSON.parse(fs.readFileSync('design/automation/mobile-m2-19-24-v02/confirmation-export-request.json')).filter(c=>c.name==='export');
for(const c of calls){c.arguments.document=r.documentPath;c.arguments.path=c.arguments.path.replace('/mobile-M2-19-24-v0.2/','/mobile-M2-19-24-v0.3/');if(c.arguments.path.endsWith('/M2-19-24-six-screen-overview.png')){const d=JSON.parse(fs.readFileSync(b+'native-layout.json'));c.arguments.ids=[...r.overview.map(s=>s.root),...d.nodes[r.pages.overview].children.filter(id=>d.nodes[id].type==='text')];}}
for(const s of r.v03.receiptFocus)calls.push({name:'export',arguments:{document:r.documentPath,ids:[s.root],scale:2,path:s.exportPath}});
fs.writeFileSync(b+'export-request.json',JSON.stringify(calls));console.log({exports:calls.length});
