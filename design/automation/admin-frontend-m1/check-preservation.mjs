import fs from 'node:fs';
import {sha} from '../admin-acceptance/archive.mjs';
const baseline=JSON.parse(fs.readFileSync('design/automation/admin-remediation-v02/preservation-before.json','utf8'));
const records=baseline.filter(r=>/^design\/(?:assets\/|references\/|exports\/)/.test(r.path)||(/^design\//.test(r.path)&&r.path.endsWith('.figcraft')));
const changed=[];let checked=0;
for(const record of records){if(!fs.existsSync(record.path)){changed.push({path:record.path,reason:'missing'});continue;}const bytes=fs.readFileSync(record.path);if(bytes.length!==record.bytes||sha(bytes)!==record.sha256)changed.push({path:record.path,reason:'hash mismatch'});checked++;}
const result={checked,changed,scope:'Approved native documents, original assets, references and exports present in the preserved baseline. New frontend evidence is outside this baseline.',time:new Date().toISOString()};
fs.writeFileSync('docs/evidence/admin-frontend-m1/preservation.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
