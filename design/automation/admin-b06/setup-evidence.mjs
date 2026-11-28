import fs from'node:fs';const d='design/automation/admin-b06/';
let t=fs.readFileSync('design/automation/admin-b05/master-evidence.mjs','utf8').replaceAll('admin-b05','admin-b06').replaceAll('approvedB04','approvedB05').replaceAll('currentB05','currentB06').replace("['approvedB05',12]","['approvedB05',15]");fs.writeFileSync(d+'master-evidence.mjs',t);
t=fs.readFileSync(d+'png-origin.ps1','utf8').replaceAll('B05','B06').replaceAll('A24-A27','A28-A33').replaceAll('B01-B04','B01-B05');fs.writeFileSync(d+'png-origin.ps1',t);
