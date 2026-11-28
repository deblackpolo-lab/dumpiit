import fs from 'node:fs';
const d='design/automation/admin-b08/',m=JSON.parse(fs.readFileSync(d+'model.json')),t=JSON.parse(fs.readFileSync(d+'native-trees.json'));
const walk=n=>[n,...(n.children||[]).flatMap(walk)];
const node=walk(t['Order review']).find(n=>n.type==='TEXT'&&String(n.text||n.characters||'').includes('APR-PO-DEMO-02'));
if(!node)throw Error('Expected approval case text not found');
const evidence={id:node.id,variable:m.V.b8orderApproval,reason:'Fuel playback exposed a hardcoded new-bin approval reference. Bind evidence to the selected order source.'};
fs.writeFileSync(d+'approval-source-fix-meta.json',JSON.stringify(evidence,null,2));
fs.writeFileSync(d+'approval-source-fix-job.json',JSON.stringify({name:'batch',arguments:{document:m.document,label:'B08 · Keep approval evidence linked to its order',commands:[{command:'variable.bind',params:{ids:[node.id],field:'characters',variable:m.V.b8orderApproval}}],onError:'abort'}}));
console.log(JSON.stringify(evidence));
