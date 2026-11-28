import fs from 'node:fs';
const dir='design/automation/admin-b01-v02/',d=JSON.parse(fs.readFileSync(dir+'saved.json','utf8'));
console.log(JSON.stringify({focus:Object.values(d.nodes).filter(n=>/focus/i.test(n.name)).map(n=>({id:n.id,name:n.name,y:n.transform?.[5],parent:n.parent})),requested:Object.values(d.nodes).filter(n=>n.type==='instance'&&/^Requested\d/.test(n.props?.Secondary||'')).map(n=>({id:n.id,props:n.props}))}));
fs.writeFileSync(dir+'simulate.mjs',fs.readFileSync('design/automation/admin-b01/simulate.mjs','utf8').replaceAll('design/automation/admin-b01/',dir));
fs.writeFileSync(dir+'check-model.mjs',fs.readFileSync('design/automation/admin-b01/check-model.mjs','utf8').replace("from'./fixtures.mjs'","from'../admin-b01/fixtures.mjs'").replace("fs.writeFileSync('design/automation/admin-b01/model-checks.json'","fs.writeFileSync('"+dir+"model-checks.json'"));
