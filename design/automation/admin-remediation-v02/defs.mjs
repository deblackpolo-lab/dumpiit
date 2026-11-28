import fs from'node:fs';
for(let x of [1,4,6,7,8,9,10,11,12,13,14]){const m=JSON.parse(fs.readFileSync('design/automation/admin-b'+String(x).padStart(2,'0')+'/model.json'));console.log('B'+x,JSON.stringify(Object.fromEntries(Object.entries(m.defaults||{}).filter(([k,v])=>!(/Text|Label|Money|Display|Title|Summary|Row|Hint|Active|Visible|Status|Choice|Headline|AmountText|can|Can/.test(k))))));}
