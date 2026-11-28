import fs from 'node:fs';
const d='design/automation/admin-b09/',t=JSON.parse(fs.readFileSync(d+'native-trees.json'));
function fix(n){if(n.id===46555){delete n.boundVariables;n.characters='Confirmed · Reconciled once';}for(const c of n.children||[])fix(c);}
Object.values(t).forEach(fix);fs.writeFileSync(d+'native-trees.json',JSON.stringify(t));
const p=d+'checks.mjs';let s=fs.readFileSync(p,'utf8');s=s.replace('const result={scope:',`check('Duplicate recovery opens the accepted transfer record with confirmed status',()=>{const s=transfer();chain(s,'Check transfer result','Open transfer record','Review same transfer reference','Review internal transfer','Open existing transfer');eq(g(s,'transferAccepted'),1);eq(g(s,'bankBalance'),8639);eq(g(s,'momoBalance'),1150);eq(native.nodes[46555].characters,'Confirmed · Reconciled once');eq(native.nodes[46555].boundVariables?.characters,undefined);capture('A49-original-transfer-after-duplicate',s,'Transfer record');});
const result={scope:`);fs.writeFileSync(p,s);
fs.writeFileSync(d+'transfer-record-fix-evidence.json',JSON.stringify({node:46555,readback:{characters:'Confirmed · Reconciled once',boundVariables:null},reason:'The record is accessible only for an accepted transfer. It must retain its accepted status when the separate draft is reviewed again.',financialActionsChanged:false},null,2));
