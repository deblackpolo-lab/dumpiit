import fs from'node:fs';const p='design/automation/admin-b14/checks.mjs';let s=fs.readFileSync(p,'utf8');
s=s.replace("const permission=s=>", "const guardedConfirm=s=>{assert(!s.buttons().some(n=>n.name==='Confirm simulated import'));s.actions(Object.values(d.nodes).find(n=>n.name==='Confirm simulated import').interactions[0].actions);return s};\nconst permission=s=>");
s=s.replace("chain(make(73),'Validate dry run','Review import proposal','Confirm simulated import')","guardedConfirm(chain(make(73),'Validate dry run','Review import proposal'))");
s=s.replace("importReview(make(73,{importType:2})).press('Confirm simulated import')","guardedConfirm(importReview(make(73,{importType:2})))");
s=s.replace("importReview(make(73,{importType:3})).press('Confirm simulated import')","guardedConfirm(importReview(make(73,{importType:3})))");fs.writeFileSync(p,s);
