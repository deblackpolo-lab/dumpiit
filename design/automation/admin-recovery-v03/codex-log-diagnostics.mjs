import fs from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
const out='design/automation/admin-recovery-v03/',db=new DatabaseSync('C:/Users/Nana Kwadwo/.codex/logs_2.sqlite',{readOnly:true});
const tables=db.prepare("SELECT name,sql FROM sqlite_master WHERE type='table'").all();
fs.writeFileSync(out+'codex-log-schema.json',JSON.stringify(tables,null,2));
console.log(JSON.stringify(tables));db.close();
