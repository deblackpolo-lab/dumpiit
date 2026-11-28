import fs from 'node:fs';
import path from 'node:path';
const b='design/automation/mobile-m3-25-30/',r=JSON.parse(fs.readFileSync(b+'render-ids-pending.json')),q=JSON.parse(fs.readFileSync(b+'prepare-render-request.json')),z=JSON.parse(fs.readFileSync(b+'prepare-render-results.json'));if(z.isError)throw Error('Prepare render failed');const values=JSON.parse(z.content[0].text),aliases={};q.commands.forEach((c,i)=>{if(c.as)aliases[c.as]=values[i];});
for(const s of [...r.lowerStudies,...r.focused]){s.root=aliases[s.as].ids[0];s.map=aliases[s.as].map;}
fs.writeFileSync(b+'screen-ids.json',JSON.stringify(r,null,2));
const root='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M3-25-30-v0.1/',calls=[];
function exportIds(ids,name,scale=2){const target=root+name;fs.mkdirSync(path.dirname(target),{recursive:true});calls.push({name:'export',arguments:{document:r.documentPath,ids,path:target,scale}});}
for(const s of r.screens.filter(s=>s.group!=='overview')){const name=s.number+'-'+s.id.toLowerCase();exportIds([s.root],s.group==='main'?name+'.png':(s.group==='large'?'large-text':s.group)+'/'+name+'-'+s.variant+'.png');}
for(const group of ['overview','compact','large']){const a=r.screens.filter(s=>s.group===group),ids=a.flatMap(s=>[s.root,s.label,s.annotation]);if(group==='overview')ids.push(r.overviewHeading,r.overviewNote);exportIds(ids,group==='overview'?'M3-25-30-six-screen-overview.png':'M3-'+group+'-overview.png',1);}
for(const s of r.lowerStudies)exportIds([s.root],(s.group==='large'?'large-text':'compact')+'/'+s.number+'-'+s.id.toLowerCase()+'-lower-scroll.png');
for(const s of r.focused)exportIds([s.root],'focused/'+s.name+'.png');
for(const [i,s]of r.sheets.entries())exportIds([s.root],'sheets/'+String(i+1).padStart(2,'0')+'-'+s.name.toLowerCase().replaceAll(/[^a-z0-9]+/g,'-')+'.png');
for(const [key,name]of [['share','receipt-share-boundary'],['checkout','payment-simulation'],['held','31-and-later-held'],['policy','unresolved-policy-boundary'],['gallery','review-journeys'],['galleryPlans','plans-and-policy-journeys']])exportIds([r[key].root],'boundaries/'+name+'.png',1);
fs.writeFileSync(b+'export-request.json',JSON.stringify(calls));console.log({previews:calls.length,main:6,states:r.screens.filter(s=>s.group==='state').length,focused:r.focused.length});
