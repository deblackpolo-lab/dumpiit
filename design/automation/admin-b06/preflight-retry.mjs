import fs from'node:fs';const p='design/automation/admin-b06/build.mjs';let t=fs.readFileSync(p,'utf8').replaceAll("crossAlign:'start'","crossAlign:'min'");
t=t.replaceAll("...seed(defaults),...seed(over),...hydrate", "...seed(defaults),...seed(over),...(over.b6Kind!==undefined?moveContext(over.b6Kind):[]),...hydrate");
t=t.replace("...(k===6?[e('b6Expected','b6BinID')]:[])","...(k===6?[e('b6Expected','b6BinID'),e('b6From','b6Custody')]:[])");
fs.writeFileSync(p,t);
