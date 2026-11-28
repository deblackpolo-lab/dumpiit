import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24-v02/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-first-render.json')),commands=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(id,props)=>run('node.set',{ids:[id],props}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
const roots24=[...r.screens.filter(s=>s.number==='24').map(s=>s.root),...r.lowerStudies.filter(s=>s.number==='24').map(s=>s.root),...r.focused.filter(s=>s.name.startsWith('24-')).map(s=>s.root)];
for(const root of roots24)set(desc(root).find(n=>n.name==='Content').id,{gap:32});
const largeRoots=[...r.screens.filter(s=>s.large).map(s=>s.root),...r.lowerStudies.filter(s=>s.group==='large').map(s=>s.root),...r.fullReviews.filter(s=>s.group==='large').map(s=>s.root)];
for(const root of largeRoots)for(const n of desc(root)){
 if(n.type==='instance'&&n.component===r.lib.buttons.Text){set(n.id,{padding:[8,8]});for(const t of desc(n.id).filter(t=>t.type==='text'))set(t.id,{fontSize:20,lineHeight:28,width:n.width-16,textAutoResize:'height'});}
 if(['Photo 01','Video · 00:12'].includes(n.name)){set(n.id,{height:176});for(const b of desc(n.id).filter(t=>t.type==='instance'&&['Preview','Remove'].includes(t.name)))set(b.id,{y:112});}
}
for(const s of r.screens.filter(s=>s.number==='23'&&!s.live))for(const n of desc(s.root).filter(n=>n.name==='Service'&&d.nodes[n.parent]?.name==='Upcoming booking'))if(n.characters.includes('\nWashing'))set(n.id,{characters:n.characters.split('\n')[0]});
for(const s of r.lowerStudies.filter(s=>s.number==='23'))for(const n of desc(s.root).filter(n=>n.name==='Service'&&d.nodes[n.parent]?.name==='Upcoming booking'))if(n.characters.includes('\nWashing'))set(n.id,{characters:n.characters.split('\n')[0]});
// Rebuild the five affected text layers in the duplicated unsuccessful-return scene.
const failed=desc(r.failedReturn.root),wash=failed.find(n=>n.name==='Bin washing group'),returns=failed.find(n=>n.name==='Bin return group');let seq=0;
const fresh=(p,name,content,size,lh,weight='Regular',fill=r.C.Text)=>{run('node.create',{type:'text',parent:p,name,x:0,y:0,width:342,height:lh,text:content,props:{fontFamily:'Poppins',fontStyle:weight,fontSize:size,lineHeight:lh,fill,textAutoResize:'height'},select:false},'returnFresh'+seq++);};
for(const n of [...desc(wash.id),...desc(returns.id)].filter(n=>n.type==='text'))set(n.id,{visible:false});
fresh(wash.id,'Washing heading','Bin washing',16,24,'SemiBold');fresh(wash.id,'Originals','Medium · DMP-M01',14,20,'Regular',r.C.Supporting);fresh(wash.id,'Washing progress','Washed · ready for return',16,24);
fresh(returns.id,'Return heading','Bin return',16,24,'SemiBold');fresh(returns.id,'Return progress','Mon 30 Nov · 09:00–12:00\nUnsuccessful · access unavailable\nOriginal bin still owed\nContact support',16,24);
fs.writeFileSync(dir+'render-corrections-request.json',JSON.stringify([{name:'batch',arguments:{document:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.2.figcraft',label:'Batched first-render corrections · stage separation, enlarged action labels, return text',commands}},{name:'save_file',arguments:{document:15,path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.2.figcraft'}}],null,2));
console.log({commands:commands.length,detailRoots:roots24.length,largeRoots:largeRoots.length});
