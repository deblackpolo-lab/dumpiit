import fs from 'node:fs';
import crypto from 'node:crypto';
const dir='design/automation/admin-b08/';
const hash=path=>crypto.createHash('sha256').update(fs.readFileSync(path)).digest('hex');
const original='design/DumpIt-Admin-B08-A40-45-v0.1.figcraft';
const revision='design/DumpIt-Admin-B08-A40-45-v0.2.figcraft';
const expected='0978c0488b846292d950e64114454228a0573433aa399c69ccaed3ed0a3e4492';
const actual=hash(original);
const evidence={
  reason:'Reduce cumulative editor load while preserving the full-history checkpoint and approved original documents.',
  original:{path:original,bytes:fs.statSync(original).size,sha256:actual,expectedSha256:expected,preserved:actual===expected,pages:34},
  revision:{path:revision,bytes:fs.statSync(revision).size,sha256:hash(revision),pages:5,retained:['All34 shared component masters','B08 main screens','B08 size studies','B08 dialogs','B08 review scenarios']},
  copiedHistoricalPagesRemovedFromNewRevisionOnly:29,
  originalDocumentsAndAssetsDeleted:false,
  ownerSeparateWindowClosed:false,
  connection:'Same installed FigCraft0.18.1; attached port7979; no Codex settings changes.'
};
fs.writeFileSync(dir+'isolation-evidence.json',JSON.stringify(evidence,null,2));
console.log(JSON.stringify(evidence));
if(!evidence.original.preserved) process.exitCode=1;
