import fs from 'node:fs';
const p='design/automation/mobile-m5-46-51-v02/',old='design/automation/mobile-m5-46-51/',m=JSON.parse(fs.readFileSync(old+'model-resolved.json')),r=JSON.parse(fs.readFileSync(old+'registry.json')),v=JSON.parse(fs.readFileSync(p+'revision-resolved.json'));
for(const group of ['main','states','sizes'])for(const[key,s]of Object.entries(m[group])){const fresh=v.updated.find(x=>x.root===s.root);if(fresh)m[group][key]=fresh;}
m.states['50-scanning']=v.scanning;m.states['50-manual-confirmed']=v.manual;m.sh['Bin exception']=v.reasons;m.sh['Confirm bin exception']=v.confirm;
r.screens=r.screens.map(s=>v.updated.find(x=>x.root===s.root)||s);r.screens.push(v.scanning,v.manual);r.sheets.push(v.reasons,v.confirm);
fs.writeFileSync(p+'model-resolved.json',JSON.stringify(m));fs.writeFileSync(p+'registry.json',JSON.stringify(r));
console.log(JSON.stringify({mains:Object.keys(m.main).length,states:Object.keys(m.states).length,sizes:Object.keys(m.sizes).length}));
